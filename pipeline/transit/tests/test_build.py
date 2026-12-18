import csv
import datetime
import io
import json
import os
import sys
import unittest
import zipfile

sys.path.insert(0, os.path.dirname(os.path.dirname(__file__)))
import build as B


def line(*pts):
    return [int(round(v * 10)) for p in pts for v in p]


def net():
    pts = {0: (-600, 0), 1: (0, 0), 2: (500, 0), 3: (1000, 0), 4: (500, 300)}
    edges = [
        {'a': 0, 'b': 1, 'p': line((-600, 0), (0, 0)), 'cls': 'Local', 'lf': 1, 'lb': 1},
        {'a': 1, 'b': 2, 'p': line((0, 0), (500, 0)), 'cls': 'Local', 'lf': 1, 'lb': 1},
        {'a': 2, 'b': 3, 'p': line((500, 0), (1000, 0)), 'cls': 'Local', 'lf': 1, 'lb': 1},
        {'a': 1, 'b': 4, 'p': line((0, 0), (0, 300), (500, 300)), 'cls': 'Local', 'lf': 1, 'lb': 1},
        {'a': 4, 'b': 3, 'p': line((500, 300), (1000, 300), (1000, 0)), 'cls': 'Local', 'lf': 1, 'lb': 1},
        {'a': 1, 'b': 3, 'p': line((0, 0), (500, -30), (1000, 0)), 'cls': 'Interstate', 'lf': 1, 'lb': 1},
    ]
    return {'nodes': [[int(pts[i][0] * 10), int(pts[i][1] * 10)] for i in range(5)], 'edges': edges, 'zones': [0, 1, 2, 3, 4], 'gates': 1}


def ll(x, z):
    return B.LON0 + x / B.KX, B.LAT0 - z / B.KY


def gtfs_zip(stops, shape, stop_times, calendar=None, calendar_dates=None):
    files = {
        'routes.txt': [['route_id', 'route_short_name', 'route_long_name', 'route_color', 'route_type'], ['R1', '1', 'Test Line', '0000FF', '3'], ['F1', 'F', 'Ferry', '', '4']],
        'stops.txt': [['stop_id', 'stop_name', 'stop_lat', 'stop_lon']] + [[k, k, ll(*v)[1], ll(*v)[0]] for k, v in stops.items()],
        'trips.txt': [['route_id', 'service_id', 'trip_id', 'direction_id', 'shape_id'], ['R1', 'WK', 'T1', '0', 'S1'], ['R1', 'WK', 'T2', '0', 'S1'], ['R1', 'SU', 'T3', '0', 'S1']],
        'stop_times.txt': [['trip_id', 'stop_sequence', 'stop_id', 'arrival_time', 'departure_time']] + stop_times,
        'calendar.txt': calendar or CALENDAR,
        'calendar_dates.txt': calendar_dates or [['service_id', 'date', 'exception_type']],
    }
    if shape:
        files['shapes.txt'] = [['shape_id', 'shape_pt_lat', 'shape_pt_lon', 'shape_pt_sequence']] + [['S1', ll(*p)[1], ll(*p)[0], i] for i, p in enumerate(shape)]
    buf = io.BytesIO()
    with zipfile.ZipFile(buf, 'w') as z:
        for name, rows in files.items():
            s = io.StringIO()
            csv.writer(s).writerows(rows)
            z.writestr(name, s.getvalue())
    buf.seek(0)
    return buf


CALENDAR = [
    ['service_id', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday', 'start_date', 'end_date'],
    ['WK', '1', '1', '1', '1', '1', '0', '0', '20260105', '20260630'],
    ['SU', '0', '0', '0', '0', '0', '0', '1', '20260105', '20260630'],
]


def rows3(trip, items):
    return [[trip, i + 1, s, a, a] for i, (s, a) in enumerate(items)]


class TestTimes(unittest.TestCase):
    def test_parse(self):
        self.assertEqual(B.parse_time('08:15:00'), 29700)
        self.assertEqual(B.parse_time(' 7:00:00'), 25200)
        self.assertEqual(B.parse_time('25:10:05'), 90605)
        self.assertIsNone(B.parse_time(''))

    def test_fill_blank_times(self):
        rows = [{'arrival_time': '10:00:00', 'departure_time': '10:00:00'}, {'arrival_time': '', 'departure_time': ''}, {'arrival_time': '10:10:00', 'departure_time': ''}]
        self.assertEqual(B.fill_times(rows), [36000, 36300, 36600])


class TestService(unittest.TestCase):
    def test_dates_and_masks(self):
        cal = [dict(zip(CALENDAR[0], r)) for r in CALENDAR[1:]]
        exc = [{'service_id': 'WK', 'date': '20260114', 'exception_type': '2'}]
        dates = B.representative_dates(cal, exc, datetime.date(2026, 1, 12))
        self.assertEqual(dates['weekday'], datetime.date(2026, 1, 21))
        self.assertEqual(dates['saturday'], datetime.date(2026, 1, 17))
        self.assertEqual(dates['sunday'], datetime.date(2026, 1, 18))
        masks = B.service_masks(cal, exc, dates)
        self.assertEqual(masks['WK'], B.WEEKDAY)
        self.assertEqual(masks['SU'], B.SUNDAY)

    def test_exception_adds_service(self):
        cal = [dict(zip(CALENDAR[0], r)) for r in CALENDAR[1:]]
        exc = [{'service_id': 'SU', 'date': '20260117', 'exception_type': '1'}]
        self.assertEqual(B.active_services(cal, exc, datetime.date(2026, 1, 17)), {'SU'})


class TestNetwork(unittest.TestCase):
    def test_snap_skips_interstate(self):
        n = B.Network(net())
        s = n.snap((250, -25))
        self.assertEqual(s['edge'], 1)
        self.assertAlmostEqual(s['dist'], 250, 3)
        self.assertAlmostEqual(s['off'], 25, 3)

    def test_snap_too_far(self):
        self.assertIsNone(B.Network(net()).snap((250, -200)))

    def test_side(self):
        n = B.Network(net())
        s = n.snap((250, 5))
        self.assertEqual(B.heading_side(s, (1, 0)), 0)
        self.assertEqual(B.heading_side(s, (-1, 0)), 1)


STOPS = {'A': (-300, 5), 'B': (250, 5), 'C': (1005, 150), 'W': (-3000, 0)}


def run(stops, shape, seqs, **kw):
    st = []
    for trip, seq in seqs.items():
        st += rows3(trip, seq)
    return B.build(net(), B.read_gtfs(gtfs_zip(stops, shape, st, **kw)), datetime.date(2026, 1, 12))


class TestPatterns(unittest.TestCase):
    seq = {'T1': [('A', '08:00:00'), ('C', '08:10:00')], 'T2': [('A', '09:00:00'), ('C', '09:10:00')], 'T3': [('A', '10:00:00'), ('C', '10:10:00')]}

    def test_path_follows_shape(self):
        out = run(STOPS, [(-300, 0), (0, 0), (0, 300), (500, 300), (1000, 300), (1000, 0)], self.seq)
        p = out['patterns'][0]
        self.assertEqual(p['e'], [0, 3, 4])
        self.assertEqual(p['d'], [0, 0, 0])
        self.assertEqual(p['pi'], [0, 2])
        self.assertEqual(out['stats']['fallbacks'], 0)

    def test_without_shape_takes_shortest(self):
        out = run(STOPS, None, self.seq)
        self.assertEqual(out['patterns'][0]['e'], [0, 1, 2, 4])
        self.assertEqual(out['stats']['patternsWithoutShape'], 1)

    def test_fallback_counted(self):
        out = run(STOPS, [(-300, 0), (0, 0), (0, 300)], self.seq)
        self.assertEqual(out['stats']['fallbacks'], 1)
        self.assertEqual(out['patterns'][0]['e'][0], 0)

    def test_one_way_side(self):
        n = net()
        n['edges'][0]['lb'] = 0
        shape = [(0, 0), (-300, 0)]
        st = rows3('T1', [('A', '08:00:00'), ('B', '08:05:00')])
        out = B.build(n, B.read_gtfs(gtfs_zip(STOPS, shape, st)), datetime.date(2026, 1, 12))
        self.assertEqual(out['stops'][0]['s'], 0)

    def test_wrong_way_counted(self):
        n = net()
        for i in (0, 1, 3):
            n['edges'][i]['lb'] = 0
        stops = {'A': (-300, 5), 'B': (-500, 5)}
        st = rows3('T1', [('A', '08:00:00'), ('B', '08:05:00')])
        out = B.build(n, B.read_gtfs(gtfs_zip(stops, [(-300, 0), (-500, 0)], st)), datetime.date(2026, 1, 12))
        self.assertEqual(out['stats']['wrongWayEdges'], [0])
        self.assertEqual(out['stats']['wrongWaySegments'], 1)
        self.assertEqual(out['patterns'][0]['d'], [0, 1, 0])

    def test_side_from_shape_direction(self):
        stops = {'B': (250, 5), 'A': (100, 5)}
        out = run(stops, [(500, 0), (0, 0)], {'T1': [('B', '08:00:00'), ('A', '08:01:00')]})
        self.assertEqual([s['s'] for s in out['stops']], [1, 1])
        self.assertEqual(out['patterns'][0]['d'], [1])
        self.assertEqual(out['patterns'][0]['pi'], [0, 0])

    def test_gate_entry(self):
        seq = {'T1': [('W', '08:00:00'), ('B', '08:10:00')]}
        out = run(STOPS, [(-3000, 0), (-600, 0), (0, 0), (250, 0)], seq)
        p = out['patterns'][0]
        self.assertEqual(p['gi'], 0)
        self.assertEqual(p['go'], -1)
        self.assertEqual(p['e'], [0, 1])
        self.assertEqual(p['st'], [0])
        trip = out['trips'][0]
        self.assertEqual(out['stops'][0]['id'], 'B')
        self.assertTrue(28800 < trip[2] < 29400)
        self.assertEqual(trip[4], [29400])


class TestOutput(unittest.TestCase):
    def test_schema(self):
        seq = TestPatterns.seq
        out = run(STOPS, [(-300, 0), (0, 0), (0, 300), (500, 300), (1000, 300), (1000, 0)], seq)
        json.dumps(out)
        self.assertEqual(sorted(out), ['patterns', 'routes', 'sources', 'stats', 'stops', 'trips', 'version'])
        self.assertEqual(out['routes'], [{'id': 'R1', 's': '1', 'l': 'Test Line', 'c': '0000FF', 'm': 'bus'}])
        self.assertEqual(out['stats']['routesNotBus'], 1)
        self.assertEqual(set(out['patterns'][0]), {'r', 'dir', 'st', 'pi', 'e', 'd', 'gi', 'go'})
        self.assertEqual([t[1] for t in out['trips']], [1, 1, 4])
        self.assertEqual(out['trips'][0], [0, 1, -1, -1, [28800, 29400]])
        self.assertEqual(out['stops'][1]['e'], 4)

    def test_times_past_midnight(self):
        seq = {'T1': [('A', '24:30:00'), ('C', '25:10:00')]}
        out = run(STOPS, None, seq)
        self.assertEqual(out['trips'][0][4], [88200, 90600])


if __name__ == '__main__':
    unittest.main()
