import base64
import csv
import io
import os
import sys
import unittest
import zipfile
from array import array

sys.path.insert(0, os.path.dirname(os.path.dirname(__file__)))
import build as B


def net():
    nodes = [[-8000, 0], [8000, 0], [0, -8000], [-2000, 0], [2000, 0]]
    edges = [
        {'a': 0, 'b': 3, 'v': 3000}, {'a': 1, 'b': 4, 'v': 1000}, {'a': 2, 'b': 3, 'v': 1000}, {'a': 3, 'b': 4, 'v': 500},
    ]
    return {'nodes': nodes, 'edges': edges, 'zones': [0, 1, 2, 3, 4], 'gates': 3}


SQUARE = [[(-700, -500), (700, -500), (700, 500), (-700, 500)]]


def dict_csv(tmp):
    path = os.path.join(tmp, 'dict.csv')
    rows = [
        ['NAME', 'JWDP', 'C', '3', 'Time of departure for work'],
        ['VAL', 'JWDP', 'C', '3', 'bbb', 'bbb', 'N/A (not a worker)'],
        ['VAL', 'JWDP', 'C', '3', '001', '001', '7:00 a.m. to 7:04 a.m.'],
        ['VAL', 'JWDP', 'C', '3', '002', '002', '11:30 p.m. to 12:29 a.m.'],
        ['VAL', 'JWTRNS', 'C', '2', '01', '01', 'Car, truck, or van'],
        ['VAL', 'JWTRNS', 'C', '2', '02', '02', 'Bus'],
        ['VAL', 'JWTRNS', 'C', '2', '10', '10', 'Walked'],
        ['VAL', 'JWTRNS', 'C', '2', '11', '11', 'Worked from home'],
    ]
    with open(path, 'w', newline='') as f:
        csv.writer(f).writerows(rows)
    return path


def pums_zip(tmp, rows):
    path = os.path.join(tmp, 'pums.zip')
    buf = io.StringIO()
    w = csv.DictWriter(buf, fieldnames=['PWGTP', 'JWDP', 'JWMNP', 'JWTRNS', 'JWRIP', 'WKHP'])
    w.writeheader()
    w.writerows(rows)
    with zipfile.ZipFile(path, 'w') as z:
        z.writestr('psam_p23.csv', buf.getvalue())
    return path


def decode(pop):
    a = array('H')
    a.frombytes(base64.b64decode(pop['data']))
    n = len(pop['fields'])
    return [tuple(a[i:i + n]) for i in range(0, len(a), n)]


class Tests(unittest.TestCase):
    def setUp(self):
        import tempfile
        self.tmp = tempfile.mkdtemp()

    def test_time_labels(self):
        self.assertEqual(B.time_range('7:00 a.m. to 7:04 a.m.'), (420, 425))
        self.assertEqual(B.time_range('12:00 p.m. to 12:29 p.m.'), (720, 750))
        self.assertEqual(B.time_range('11:30 p.m. to 12:29 a.m.'), (1410, 1470))
        self.assertIsNone(B.time_range('N/A (not a worker)'))

    def test_modes_from_labels(self):
        self.assertEqual(B.mode_of('Car, truck, or van'), 'drive')
        self.assertEqual(B.mode_of('Worked from home'), 'home')
        self.assertEqual(B.mode_of('Long-distance train or commuter rail'), 'transit')
        self.assertEqual(B.mode_of('Bicycle'), 'bike')

    def test_pums_reads_workers_and_skips_non_workers(self):
        labels = B.dictionary(dict_csv(self.tmp))
        z = pums_zip(self.tmp, [
            {'PWGTP': 10, 'JWDP': '001', 'JWMNP': 20, 'JWTRNS': '01', 'JWRIP': 1, 'WKHP': 40},
            {'PWGTP': 5, 'JWDP': '', 'JWMNP': '', 'JWTRNS': '11', 'JWRIP': '', 'WKHP': 40},
            {'PWGTP': 7, 'JWDP': '', 'JWMNP': '', 'JWTRNS': '', 'JWRIP': '', 'WKHP': ''},
        ])
        workers, cum = B.pums_workers(z, labels)
        self.assertEqual([w[0] for w in workers], ['drive', 'home'])
        self.assertEqual(cum, [10, 15])

    def test_point_in_peninsula(self):
        self.assertTrue(B.inside((0, 0), SQUARE))
        self.assertFalse(B.inside((900, 0), SQUARE))

    def test_build_assigns_zones_gates_and_times(self):
        workers = [('drive', 1, (420, 425), 20, 40)]
        coords = {'in_a': (-150, 0), 'in_b': (150, 0), 'west': (-30000, 500), 'east': (30000, 0)}
        od = [('in_a', 'in_b', 3), ('west', 'in_b', 40), ('in_a', 'east', 2), ('west', 'east', 99)]
        pop = B.build(net(), SQUARE, iter(od), coords, (0, 0), workers, [1])
        rows = decode(pop)
        self.assertEqual(pop['count'], 45)
        self.assertEqual(pop['stats'], {'jobs_read': 144, 'persons': 45, 'internal': 3, 'inbound': 40, 'outbound': 2})
        inbound = [r for r in rows if r[0] < 3]
        self.assertEqual({r[0] for r in inbound}, {0})
        self.assertEqual({r[1] for r in inbound}, {4})
        outbound = [r for r in rows if r[1] < 3]
        self.assertEqual({r[1] for r in outbound}, {1})
        internal = [r for r in rows if r[0] >= 3 and r[1] >= 3]
        for h, w, am, pm, mode in internal:
            self.assertEqual((h, w), (3, 4))
            self.assertTrue(420 * 6 <= am <= 425 * 6)
            self.assertAlmostEqual((pm - am) * B.UNIT, 20 * 60 + 8.5 * 3600, delta=10)
            self.assertEqual(B.MODES[mode], 'drive')
        for r in inbound:
            self.assertGreater(r[2], 425 * 6)

    def test_one_way_gates_only_serve_their_direction(self):
        n = net()
        n['edges'][0].update(lf=0, lb=1)
        workers = [('drive', 1, (420, 425), 20, 40)]
        coords = {'in': (150, 0), 'west': (-30000, 0)}
        rows = decode(B.build(n, SQUARE, iter([('west', 'in', 30), ('in', 'west', 30)]), coords, (0, 0), workers, [1]))
        self.assertNotIn(0, {r[0] for r in rows if r[1] == 4})
        self.assertEqual({r[1] for r in rows if r[0] == 4}, {0})

    def test_carpool_riders_drive_in_proportion(self):
        workers = [('drive', 4, (420, 425), 20, 40)]
        coords = {'a': (-150, 0), 'b': (150, 0)}
        pop = B.build(net(), SQUARE, iter([('a', 'b', 4000)]), coords, (0, 0), workers, [1])
        drivers = sum(1 for r in decode(pop) if B.MODES[r[4]] == 'drive')
        self.assertAlmostEqual(drivers / 4000, 0.25, delta=0.03)


if __name__ == '__main__':
    unittest.main()
