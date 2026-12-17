import csv
import datetime
import heapq
import io
import json
import math
import os
import sys
import zipfile
from collections import Counter, defaultdict

LON0, LAT0 = -70.2637, 43.6583
_l = math.radians(LAT0)
KX = math.cos(_l) * 111412.84 - 93.5 * math.cos(3 * _l)
KY = 111132.92 - 559.82 * math.cos(2 * _l)

SNAP_MAX = 40
SHAPE_BUFFER = 30
WRONG_WAY_COST = 10
DENSE_STEP = 10
WEEKDAY, SATURDAY, SUNDAY = 1, 2, 4
DAY_TYPES = [('weekday', WEEKDAY, 2), ('saturday', SATURDAY, 5), ('sunday', SUNDAY, 6)]
DAY_COLUMNS = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday']
SOURCES = {
    'schedule': 'published: Greater Portland METRO GTFS feed (routes, stops, trips, stop times, shapes, calendar), gtfs.gptd.cadavl.com; METRO says developers may use it without further permission',
    'network': 'measured: street edges of public/data/net.json; Interstate edges are not used by buses (our assumption)',
    'stopSnap': f'our estimate: a stop counts as on the map if a street buses can use is within {SNAP_MAX} m; it is placed on the nearest such edge',
    'side': 'our estimate: the side of the street is the travel direction of the trips along the route shape at the stop (majority over patterns); if the street is one-way, the allowed direction',
    'path': f'our estimate: shortest path by length between consecutive snapped stops over edges within {SHAPE_BUFFER} m of the published shape; plain shortest path where that fails (counted in stats.fallbacks)',
    'gates': 'our estimate: parts of a route before its first or after its last stop on the map enter or leave at the gate nearest the first off-map stop; the time at the gate is a straight-line interpolation between the two neighbouring stop times',
    'wrongWay': 'our estimate: where no legal path exists between two stops (the bus goes against a one-way street coded in net.json), the shortest path with wrong-way edges at 10 times their length; those segments and edges are counted in stats',
    'bridged': 'our estimate: off-map stops between two on-map stops are skipped and the bus follows the shortest path',
    'times': 'published: stop times are seconds after midnight of the service day, departure time (arrival if no departure), not wrapped past 24:00:00; blank times of untimed stops are interpolated by stop order (our estimate)',
    'service': 'our estimate: sv is a bitmask of the day types a trip runs on (1 weekday, 2 saturday, 4 sunday), read from calendar.txt and calendar_dates.txt on one representative date per type (stats.dates): a Wednesday, Saturday and Sunday in the second week of the newest service period, moved forward by weeks past any date with a calendar exception; if calendar.txt is empty, the earliest date the feed adds service on for each type, and a type with no such date has no trips',
}


def project(lon, lat):
    return (lon - LON0) * KX, -(lat - LAT0) * KY


def parse_time(s):
    s = (s or '').strip()
    if not s:
        return None
    h, m, sec = s.split(':')
    return int(h) * 3600 + int(m) * 60 + int(sec)


def parse_date(s):
    return datetime.date(int(s[:4]), int(s[4:6]), int(s[6:8]))


def read_gtfs(src):
    out = {}
    with zipfile.ZipFile(src) as z:
        for name in z.namelist():
            base = os.path.basename(name)
            if base.endswith('.txt'):
                with z.open(name) as raw:
                    out[base[:-4]] = list(csv.DictReader(io.TextIOWrapper(raw, encoding='utf-8-sig')))
    return out


def active_services(calendar, calendar_dates, day):
    on = set()
    for r in calendar:
        if parse_date(r['start_date']) <= day <= parse_date(r['end_date']) and r[DAY_COLUMNS[day.weekday()]] == '1':
            on.add(r['service_id'])
    for r in calendar_dates:
        if parse_date(r['date']) == day:
            if r['exception_type'] == '1':
                on.add(r['service_id'])
            else:
                on.discard(r['service_id'])
    return on


def representative_dates(calendar, calendar_dates, base=None):
    if not calendar:
        added = sorted({parse_date(r['date']) for r in calendar_dates if r['exception_type'] == '1'})
        picks = {name: next((d for d in added if d.weekday() == weekday or (name == 'weekday' and d.weekday() < 5)), None) for name, bit, weekday in DAY_TYPES}
        return {k: v for k, v in picks.items() if v}
    if base is None:
        starts = [parse_date(r['start_date']) for r in calendar] or [parse_date(r['date']) for r in calendar_dates]
        base = max(starts) + datetime.timedelta(days=7)
    ends = [parse_date(r['end_date']) for r in calendar] or [parse_date(r['date']) for r in calendar_dates]
    last = max(ends)
    exceptions = {parse_date(r['date']) for r in calendar_dates}
    out = {}
    for name, bit, weekday in DAY_TYPES:
        first = base + datetime.timedelta(days=(weekday - base.weekday()) % 7)
        day = first
        while day in exceptions and day <= last:
            day += datetime.timedelta(days=7)
        out[name] = first if day > last else day
    return out


def service_masks(calendar, calendar_dates, dates):
    masks = defaultdict(int)
    for name, bit, weekday in DAY_TYPES:
        if name in dates:
            for sid in active_services(calendar, calendar_dates, dates[name]):
                masks[sid] |= bit
    return masks


def densify(pts, step=DENSE_STEP):
    out = [pts[0]]
    for (x1, z1), (x2, z2) in zip(pts, pts[1:]):
        n = max(1, math.ceil(math.hypot(x2 - x1, z2 - z1) / step))
        for i in range(1, n + 1):
            out.append((x1 + (x2 - x1) * i / n, z1 + (z2 - z1) * i / n))
    return out


class Grid:
    def __init__(self, pts, cell):
        self.cell = cell
        self.cells = defaultdict(list)
        for p in pts:
            self.cells[(int(p[0] // cell), int(p[1] // cell))].append(p)

    def near(self, p, dist):
        cx, cz = int(p[0] // self.cell), int(p[1] // self.cell)
        d2 = dist * dist
        for i in (-1, 0, 1):
            for j in (-1, 0, 1):
                for q in self.cells.get((cx + i, cz + j), ()):
                    if (q[0] - p[0]) ** 2 + (q[1] - p[1]) ** 2 <= d2:
                        return True
        return False


class Network:
    def __init__(self, net):
        self.nodes = [(x / 10, z / 10) for x, z in net['nodes']]
        self.edges = net['edges']
        self.pts = [[(e['p'][i] / 10, e['p'][i + 1] / 10) for i in range(0, len(e['p']), 2)] for e in self.edges]
        self.cum = []
        for pts in self.pts:
            c = [0.0]
            for (x1, z1), (x2, z2) in zip(pts, pts[1:]):
                c.append(c[-1] + math.hypot(x2 - x1, z2 - z1))
            self.cum.append(c)
        self.drivable = [i for i, e in enumerate(self.edges) if e['cls'] != 'Interstate' and (e.get('lf', 1) > 0 or e.get('lb', 1) > 0)]
        self.adj = defaultdict(list)
        for i in self.drivable:
            e = self.edges[i]
            if e.get('lf', 1) > 0:
                self.adj[e['a']].append((e['b'], i, 0, self.cum[i][-1]))
            if e.get('lb', 1) > 0:
                self.adj[e['b']].append((e['a'], i, 1, self.cum[i][-1]))
        self.wrong = defaultdict(list)
        for i in self.drivable:
            e = self.edges[i]
            if e.get('lf', 1) == 0:
                self.wrong[e['a']].append((e['b'], i, 0, self.cum[i][-1] * WRONG_WAY_COST))
            if e.get('lb', 1) == 0:
                self.wrong[e['b']].append((e['a'], i, 1, self.cum[i][-1] * WRONG_WAY_COST))
        self.gates = [net['zones'][g] for g in range(net['gates'])]

    def snap(self, pt):
        best = None
        for i in self.drivable:
            pts, cum = self.pts[i], self.cum[i]
            for k, ((x1, z1), (x2, z2)) in enumerate(zip(pts, pts[1:])):
                dx, dz = x2 - x1, z2 - z1
                ln = dx * dx + dz * dz
                t = 0 if ln == 0 else max(0, min(1, ((pt[0] - x1) * dx + (pt[1] - z1) * dz) / ln))
                d = math.hypot(pt[0] - (x1 + t * dx), pt[1] - (z1 + t * dz))
                if best is None or d < best[0]:
                    seg = math.sqrt(ln) or 1
                    best = (d, i, cum[k] + t * math.sqrt(ln), (dx / seg, dz / seg))
        if best is None or best[0] > SNAP_MAX:
            return None
        return {'edge': best[1], 'dist': best[2], 'off': best[0], 'dir': best[3]}

    def route(self, src, dst, allowed=None, wrong=False):
        if src == dst:
            return []
        dist = {src: 0}
        prev = {}
        heap = [(0, src)]
        while heap:
            d, u = heapq.heappop(heap)
            if u == dst:
                break
            if d > dist[u]:
                continue
            for v, e, dr, ln in list(self.adj.get(u, ())) + (self.wrong.get(u, []) if wrong else []):
                if allowed is not None and e not in allowed:
                    continue
                nd = d + ln
                if nd < dist.get(v, math.inf):
                    dist[v] = nd
                    prev[v] = (u, e, dr)
                    heapq.heappush(heap, (nd, v))
        if dst not in prev:
            return None
        path = []
        n = dst
        while n != src:
            u, e, dr = prev[n]
            path.append((e, dr))
            n = u
        return path[::-1]

    def near_shape(self, dense):
        grid = Grid(dense, SHAPE_BUFFER)
        out = set()
        for i in self.drivable:
            pts = self.pts[i]
            samples = pts + [((x1 + x2) / 2, (z1 + z2) / 2) for (x1, z1), (x2, z2) in zip(pts, pts[1:])]
            if all(grid.near(p, SHAPE_BUFFER) for p in samples):
                out.add(i)
        return out

    def start_node(self, edge, side):
        e = self.edges[edge]
        return e['b'] if side else e['a']

    def end_node(self, edge, side):
        e = self.edges[edge]
        return e['a'] if side else e['b']


def heading_side(snap, heading):
    return 0 if snap['dir'][0] * heading[0] + snap['dir'][1] * heading[1] >= 0 else 1


def shape_heading(dense, pt):
    i = min(range(len(dense)), key=lambda k: (dense[k][0] - pt[0]) ** 2 + (dense[k][1] - pt[1]) ** 2)
    a, b = dense[max(i - 1, 0)], dense[min(i + 1, len(dense) - 1)]
    return b[0] - a[0], b[1] - a[1]


def fill_times(rows):
    t = [parse_time(r['departure_time']) if parse_time(r['departure_time']) is not None else parse_time(r['arrival_time']) for r in rows]
    if t[0] is None or t[-1] is None:
        return None
    known = [i for i, v in enumerate(t) if v is not None]
    for a, b in zip(known, known[1:]):
        for i in range(a + 1, b):
            t[i] = round(t[a] + (t[b] - t[a]) * (i - a) / (b - a))
    return t


def between(t0, t1, d0, d1):
    return round(t0 + (t1 - t0) * (d0 / (d0 + d1) if d0 + d1 else 0))


def build(net_json, gtfs, base=None):
    net = Network(net_json)
    dates = representative_dates(gtfs.get('calendar', []), gtfs.get('calendar_dates', []), base)
    masks = service_masks(gtfs.get('calendar', []), gtfs.get('calendar_dates', []), dates)
    stats = Counter()
    routes_in = {r['route_id']: r for r in gtfs['routes'] if r['route_type'].strip() == '3'}
    stats['routesInFeed'] = len(gtfs['routes'])
    stats['routesNotBus'] = len(gtfs['routes']) - len(routes_in)
    stop_xy = {s['stop_id']: project(float(s['stop_lon']), float(s['stop_lat'])) for s in gtfs['stops']}
    stop_name = {s['stop_id']: s['stop_name'] for s in gtfs['stops']}
    shapes = defaultdict(list)
    for r in gtfs.get('shapes', []):
        shapes[r['shape_id']].append((int(r['shape_pt_sequence']), project(float(r['shape_pt_lon']), float(r['shape_pt_lat']))))
    shape_pts = {k: [p for _, p in sorted(v)] for k, v in shapes.items()}
    times = defaultdict(list)
    for r in gtfs['stop_times']:
        times[r['trip_id']].append(r)
    groups = defaultdict(list)
    shape_votes = defaultdict(Counter)
    for t in gtfs['trips']:
        if t['route_id'] not in routes_in:
            continue
        stats['tripsInFeed'] += 1
        rows = sorted(times.get(t['trip_id'], []), key=lambda r: int(r['stop_sequence']))
        if len(rows) < 2 or any(r['stop_id'] not in stop_xy for r in rows):
            stats['tripsDroppedNoStops'] += 1
            continue
        mask = masks.get(t['service_id'], 0)
        if not mask:
            stats['tripsDroppedNotOnRepresentativeDays'] += 1
            continue
        ts = fill_times(rows)
        if ts is None:
            stats['tripsDroppedNoTimes'] += 1
            continue
        direction = int(t['direction_id']) if t.get('direction_id', '').strip() else -1
        key = (t['route_id'], direction, tuple(r['stop_id'] for r in rows))
        groups[key].append((mask, ts))
        shape_votes[key][t.get('shape_id', '')] += 1
    used = {s for key in groups for s in key[2]}
    snaps = {s: net.snap(stop_xy[s]) for s in used}
    stats['stopsInFeed'] = len(gtfs['stops'])
    stats['stopsUnused'] = len(gtfs['stops']) - len(used)
    stats['stopsDroppedOffMap'] = sum(1 for s in snaps.values() if s is None)
    dense = {}
    votes = defaultdict(lambda: [0, 0])
    for key in groups:
        sid = shape_votes[key].most_common(1)[0][0]
        d = densify(shape_pts[sid]) if sid in shape_pts else None
        dense[key] = d
        seq = key[2]
        for i, s in enumerate(seq):
            if snaps[s] is None:
                continue
            if d:
                h = shape_heading(d, stop_xy[s])
            elif i + 1 < len(seq):
                h = (stop_xy[seq[i + 1]][0] - stop_xy[s][0], stop_xy[seq[i + 1]][1] - stop_xy[s][1])
            else:
                h = (stop_xy[s][0] - stop_xy[seq[i - 1]][0], stop_xy[s][1] - stop_xy[seq[i - 1]][1])
            votes[s][heading_side(snaps[s], h)] += 1
    side = {}
    for s, v in votes.items():
        e = net.edges[snaps[s]['edge']]
        side[s] = 1 if v[1] > v[0] else 0
        if side[s] == 0 and e.get('lf', 1) == 0:
            side[s] = 1
        if side[s] == 1 and e.get('lb', 1) == 0:
            side[s] = 0
    gate_xy = [net.nodes[g] for g in net.gates]
    stats['fallbacks'] = 0
    out_routes, route_index = [], {}
    out_stops, stop_index = [], {}
    out_patterns, out_trips = [], []

    wrong_edges = set()

    def seg(src, dst, allowed, wrong=False):
        stats['segments'] += 1
        r = net.route(src, dst, allowed) if allowed is not None else None
        if r is None:
            r = net.route(src, dst)
            if allowed is not None and r is not None:
                stats['fallbacks'] += 1
        if r is None and wrong:
            r = net.route(src, dst, allowed, True) if allowed is not None else None
            if r is None:
                r = net.route(src, dst, None, True)
            if r is not None:
                stats['wrongWaySegments'] += 1
                wrong_edges.update(e for e, dr in r if net.edges[e].get('lb' if dr else 'lf', 1) == 0)
        return r

    for key, members in groups.items():
        rid, direction, seq = key
        on = [i for i, s in enumerate(seq) if snaps[s]]
        if not on:
            stats['patternsDroppedOffMap'] += 1
            stats['tripsDroppedOffMap'] += len(members)
            continue
        first, last = on[0], on[-1]
        stats['stopsBridged'] += sum(1 for i in range(first, last + 1) if not snaps[seq[i]])
        d = dense[key]
        allowed = net.near_shape(d) | {snaps[seq[i]]['edge'] for i in on} if d else None
        if d is None:
            stats['patternsWithoutShape'] += 1
        stop_list = [seq[i] for i in on]
        path = [(snaps[stop_list[0]]['edge'], side[stop_list[0]])]
        at = [0]
        failed = False
        for prev_s, s in zip(stop_list, stop_list[1:]):
            a, b = snaps[prev_s], snaps[s]
            sa, sb = side[prev_s], side[s]
            if a['edge'] == b['edge'] and sa == sb and ((sb == 0 and b['dist'] >= a['dist']) or (sb == 1 and b['dist'] <= a['dist'])):
                at.append(len(path) - 1)
                continue
            r = seg(net.end_node(a['edge'], sa), net.start_node(b['edge'], sb), allowed, True)
            if r is None:
                failed = True
                break
            path += r + [(b['edge'], sb)]
            at.append(len(path) - 1)
        if failed:
            stats['patternsDroppedUnroutable'] += 1
            stats['tripsDroppedUnroutable'] += len(members)
            continue
        gate_in = gate_out = -1
        if first > 0 and gate_xy:
            ref = stop_xy[seq[first - 1]]
            for g in sorted(range(len(gate_xy)), key=lambda k: (gate_xy[k][0] - ref[0]) ** 2 + (gate_xy[k][1] - ref[1]) ** 2):
                r = seg(net.gates[g], net.start_node(*path[0]), allowed)
                if r is not None:
                    path = r + path
                    at = [i + len(r) for i in at]
                    gate_in = g
                    break
            if gate_in < 0:
                stats['gateEntryFailed'] += 1
        if last < len(seq) - 1 and gate_xy:
            ref = stop_xy[seq[last + 1]]
            for g in sorted(range(len(gate_xy)), key=lambda k: (gate_xy[k][0] - ref[0]) ** 2 + (gate_xy[k][1] - ref[1]) ** 2):
                r = seg(net.end_node(*path[-1]), net.gates[g], allowed)
                if r is not None:
                    path += r
                    gate_out = g
                    break
            if gate_out < 0:
                stats['gateExitFailed'] += 1
        if rid not in route_index:
            r = routes_in[rid]
            route_index[rid] = len(out_routes)
            out_routes.append({'id': rid, 's': r.get('route_short_name', ''), 'l': r.get('route_long_name', ''), 'c': r.get('route_color', ''), 'm': 'bus'})
        for s in stop_list:
            if s not in stop_index:
                stop_index[s] = len(out_stops)
                sn = snaps[s]
                out_stops.append({'id': s, 'n': stop_name[s], 'e': sn['edge'], 'd': round(sn['dist'], 1), 's': side[s]})
        p = len(out_patterns)
        out_patterns.append({
            'r': route_index[rid], 'dir': direction, 'st': [stop_index[s] for s in stop_list], 'pi': at,
            'e': [e for e, _ in path], 'd': [x for _, x in path],
            'gi': net.gates[gate_in] if gate_in >= 0 else -1, 'go': net.gates[gate_out] if gate_out >= 0 else -1,
        })
        for mask, ts in members:
            ti = to = -1
            if gate_in >= 0:
                g = gate_xy[gate_in]
                ti = between(ts[first - 1], ts[first], math.dist(stop_xy[seq[first - 1]], g), math.dist(g, stop_xy[seq[first]]))
            if gate_out >= 0:
                g = gate_xy[gate_out]
                to = between(ts[last], ts[last + 1], math.dist(stop_xy[seq[last]], g), math.dist(g, stop_xy[seq[last + 1]]))
            out_trips.append([p, mask, ti, to, [ts[i] for i in on]])
    out_trips.sort(key=lambda t: t[4][0])
    stats['routes'] = len(out_routes)
    stats['stops'] = len(out_stops)
    stats['patterns'] = len(out_patterns)
    stats['trips'] = len(out_trips)
    stats['wrongWayEdges'] = sorted(wrong_edges)
    stats['dates'] = {k: v.isoformat() for k, v in dates.items()}
    return {
        'version': 1,
        'routes': out_routes,
        'stops': out_stops,
        'patterns': out_patterns,
        'trips': out_trips,
        'stats': dict(stats),
        'sources': SOURCES,
    }


def main(raw='raw/transit', net_path='public/data/net.json', out='public/data/transit.json'):
    base = None
    if '--date' in sys.argv:
        base = parse_date(sys.argv[sys.argv.index('--date') + 1])
    net = json.load(open(net_path))
    gtfs = read_gtfs(os.path.join(raw, 'metro.zip'))
    result = build(net, gtfs, base)
    json.dump(result, open(out, 'w'), separators=(',', ':'))
    print(json.dumps(result['stats']), os.path.getsize(out) // 1024, 'KB')


if __name__ == '__main__':
    main()
