import base64
import bisect
import csv
import gzip
import io
import json
import math
import os
import random
import re
import sys
import zipfile
from array import array

LON0, LAT0 = -70.2637, 43.6583
_l = math.radians(LAT0)
KX = math.cos(_l) * 111412.84 - 93.5 * math.cos(3 * _l)
KY = 111132.92 - 559.82 * math.cos(2 * _l)

MODES = ['drive', 'passenger', 'transit', 'walk', 'bike', 'home', 'other']
UNIT = 10
GATE_SHARPNESS = 6
OUTSIDE_SPEED = 13.4
ROAD_FACTOR = 1.3
DWELL_MIN, DWELL_MAX, DWELL_EXTRA = 3, 12, 0.5
SEED = 7


def project(lon, lat):
    return (lon - LON0) * KX, -(lat - LAT0) * KY


def inside(pt, rings):
    x, z = pt
    hit = False
    for ring in rings:
        for (x1, z1), (x2, z2) in zip(ring, ring[1:] + ring[:1]):
            if (z1 > z) != (z2 > z) and x < x1 + (z - z1) * (x2 - x1) / (z2 - z1):
                hit = not hit
    return hit


def peninsula_rings(geojson):
    rings = []
    for f in geojson['features']:
        g = f['geometry']
        polys = [g['coordinates']] if g['type'] == 'Polygon' else g['coordinates']
        for poly in polys:
            for ring in poly:
                rings.append([project(lon, lat) for lon, lat in ring])
    return rings


def time_range(label):
    m = re.findall(r'(\d{1,2}):(\d{2}) ?([ap])\.m\.', label)
    if len(m) != 2:
        return None
    out = []
    for h, mi, ap in m:
        h = int(h) % 12 + (12 if ap == 'p' else 0)
        out.append(h * 60 + int(mi))
    a, b = out
    return a, (b if b >= a else b + 1440) + 1


def mode_of(label):
    s = label.lower()
    if 'home' in s:
        return 'home'
    if 'car' in s or 'truck' in s or 'van' in s or 'motorcycle' in s:
        return 'drive'
    if any(k in s for k in ('bus', 'subway', 'train', 'rail', 'ferry', 'trolley', 'streetcar')):
        return 'transit'
    if 'bicycle' in s:
        return 'bike'
    if 'walk' in s:
        return 'walk'
    return 'other'


def dictionary(path):
    labels = {}
    with open(path, newline='', encoding='utf-8-sig') as f:
        for row in csv.reader(f):
            if len(row) >= 7 and row[0] == 'VAL':
                labels.setdefault(row[1], {})[row[4]] = row[6]
    return labels


def pums_workers(zip_path, labels):
    jwdp = {k: time_range(v) for k, v in labels['JWDP'].items()}
    jwtrns = {k: mode_of(v) for k, v in labels['JWTRNS'].items()}
    out, weights = [], []
    with zipfile.ZipFile(zip_path) as z:
        name = next(n for n in z.namelist() if re.match(r'psam_p\d+\.csv$', os.path.basename(n)))
        with z.open(name) as raw:
            for r in csv.DictReader(io.TextIOWrapper(raw, encoding='utf-8')):
                t = r.get('JWTRNS', '').strip()
                if not t or t not in jwtrns:
                    continue
                mode = jwtrns[t]
                rng = jwdp.get(r.get('JWDP', '').strip().zfill(3)) if mode != 'home' else None
                if mode != 'home' and not rng:
                    continue
                riders = int(r.get('JWRIP') or 1)
                minutes = int(r.get('JWMNP') or 0)
                hours = int(r.get('WKHP') or 40)
                out.append((mode, riders, rng, minutes, hours))
                weights.append(int(r['PWGTP']))
    cum, t = [], 0
    for w in weights:
        t += w
        cum.append(t)
    return out, cum


def od_rows(*paths):
    for p in paths:
        with gzip.open(p, 'rt', newline='') as f:
            for r in csv.DictReader(f):
                yield r['h_geocode'], r['w_geocode'], int(r['S000'])


class Zoning:
    def __init__(self, net, rings):
        nodes = [(x / 10, z / 10) for x, z in net['nodes']]
        self.rings = rings
        self.gates = net['gates']
        self.zones = net['zones']
        self.points = [nodes[n] for n in self.zones]
        internal = self.points[self.gates:]
        self.center = (sum(p[0] for p in internal) / len(internal), sum(p[1] for p in internal) / len(internal))
        vol, enter, leave = {}, set(), set()
        for e in net['edges']:
            for n in (e['a'], e['b']):
                vol[n] = max(vol.get(n, 0), e.get('v', 0))
            if e.get('lf', 1) > 0:
                enter.add(e['a'])
                leave.add(e['b'])
            if e.get('lb', 1) > 0:
                enter.add(e['b'])
                leave.add(e['a'])
        self.gate_bearing = [math.atan2(p[1] - self.center[1], p[0] - self.center[0]) for p in self.points[:self.gates]]
        self.gate_volume = [vol.get(n, 1) for n in self.zones[:self.gates]]
        self.gate_in = [n in enter for n in self.zones[:self.gates]]
        self.gate_out = [n in leave for n in self.zones[:self.gates]]

    def internal(self, pt):
        if not inside(pt, self.rings):
            return None
        best = min(range(self.gates, len(self.points)), key=lambda i: (self.points[i][0] - pt[0]) ** 2 + (self.points[i][1] - pt[1]) ** 2)
        return best

    def gate_weights(self, pt, inbound):
        ok = self.gate_in if inbound else self.gate_out
        b = math.atan2(pt[1] - self.center[1], pt[0] - self.center[0])
        w = [v * max(0.0, math.cos(b - g)) ** GATE_SHARPNESS if k else 0.0 for v, g, k in zip(self.gate_volume, self.gate_bearing, ok)]
        s = sum(w)
        if s:
            return [x / s for x in w]
        base = [v if k else 0 for v, k in zip(self.gate_volume, ok)]
        return [x / sum(base) for x in base]

    def outside_seconds(self, pt, gate):
        g = self.points[gate]
        return math.hypot(pt[0] - g[0], pt[1] - g[1]) * ROAD_FACTOR / OUTSIDE_SPEED


def build(net, rings, od, coords, out_of_state, workers, cum, seed=SEED):
    rand = random.Random(seed)
    zoning = Zoning(net, rings)
    total = cum[-1]
    where = {}

    def locate(block):
        if block not in where:
            pt = coords.get(block, out_of_state)
            where[block] = (pt, zoning.internal(pt))
        return where[block]

    rows = []
    stats = {'jobs_read': 0, 'persons': 0, 'internal': 0, 'inbound': 0, 'outbound': 0}
    for h, w, n in od:
        stats['jobs_read'] += n
        (hp, hz), (wp, wz) = locate(h), locate(w)
        if hz is None and wz is None:
            continue
        for _ in range(n):
            mode, riders, rng, minutes, hours = workers[bisect.bisect_right(cum, rand.random() * total)]
            if mode == 'drive' and riders > 1 and rand.random() > 1 / riders:
                mode = 'passenger'
            home, work, lead_am, lead_pm = hz, wz, 0.0, 0.0
            if hz is None:
                home = rand.choices(range(zoning.gates), zoning.gate_weights(hp, True))[0]
                lead_am = zoning.outside_seconds(hp, home)
                stats['inbound'] += 1
            elif wz is None:
                work = rand.choices(range(zoning.gates), zoning.gate_weights(wp, False))[0]
                lead_pm = zoning.outside_seconds(wp, work)
                stats['outbound'] += 1
            else:
                stats['internal'] += 1
            if rng:
                depart = (rng[0] + rand.random() * (rng[1] - rng[0])) * 60
            else:
                depart = 0
            dwell = (min(DWELL_MAX, max(DWELL_MIN, hours / 5)) + DWELL_EXTRA) * 3600
            am = depart + lead_am
            pm = depart + minutes * 60 + dwell + lead_pm
            rows.append((home, work, round(am / UNIT), round(pm / UNIT), MODES.index(mode)))
    stats['persons'] = len(rows)
    rows.sort(key=lambda r: r[2])
    flat = array('H', [v for r in rows for v in r])
    if sys.byteorder != 'little':
        flat.byteswap()
    return {
        'version': '0.1',
        'fields': ['home', 'work', 'am', 'pm', 'mode'],
        'unit': UNIT,
        'modes': MODES,
        'gates': net['gates'],
        'count': len(rows),
        'stats': stats,
        'data': base64.b64encode(flat.tobytes()).decode(),
    }


SOURCES = {
    'people': 'measured: one person per job in Census LEHD LODES8 origin-destination data (all jobs, JT00) where home or work is on the peninsula',
    'home_work_zone': 'our estimate: nearest zone to each Census block centroid on the peninsula; homes and jobs off the peninsula use a road out of town chosen by direction and road volume',
    'out_of_state_homes': 'rough guess: homes outside Maine are placed at the average York County block',
    'departure_mode_travel_time': 'state estimate: sampled from ACS PUMS Maine workers, weighted (departure time, means of transport, riders, minutes to work, usual weekly hours)',
    'time_off_peninsula': 'our estimate: straight-line distance x1.3 at 30 mph between the home or job and its road out of town',
    'evening_departure': 'our estimate: usual weekly hours / 5 (3 to 12 hours) plus 30 minutes after arriving',
}


def main(raw='raw/population', net_path='public/data/net.json', out='public/data/population.json'):
    meta = json.load(open(os.path.join(raw, 'fetched.json')))
    net = json.load(open(net_path))
    rings = peninsula_rings(json.load(open(os.path.join(raw, 'peninsula.geojson'))))
    labels = dictionary(os.path.join(raw, f"PUMS_Data_Dictionary_{meta['pums']}.csv"))
    workers, cum = pums_workers(os.path.join(raw, f"csv_pme_{meta['pums']}.zip"), labels)
    od_paths = [os.path.join(raw, f"me_od_{k}_JT00_{meta['lodes']}.csv.gz") for k in ('main', 'aux')]
    needed = set()
    for h, w, _ in od_rows(*od_paths):
        needed.add(h)
        needed.add(w)
    all_blocks = {}
    york = []
    with gzip.open(os.path.join(raw, 'me_xwalk.csv.gz'), 'rt', newline='') as f:
        for r in csv.DictReader(f):
            pt = project(float(r['blklondd']), float(r['blklatdd']))
            if r['tabblk2020'] in needed:
                all_blocks[r['tabblk2020']] = pt
            if r['cty'] == '23031':
                york.append(pt)
    out_of_state = (sum(p[0] for p in york) / len(york), sum(p[1] for p in york) / len(york))
    pop = build(net, rings, od_rows(*od_paths), all_blocks, out_of_state, workers, cum)
    pop['years'] = {'lodes': meta['lodes'], 'pums': meta['pums']}
    pop['sources'] = SOURCES
    json.dump(pop, open(out, 'w'), separators=(',', ':'))
    print(json.dumps(pop['stats']), os.path.getsize(out) // 1024, 'KB')


if __name__ == '__main__':
    main()
