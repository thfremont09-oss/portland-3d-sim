import os
import sys
import unittest

sys.path.insert(0, os.path.dirname(os.path.dirname(__file__)))
import build as B

FETCHED = {'fetched': '2026-12-18', 'osm_base': '2026-12-18T13:40:35Z'}
SQUARE = [[(-1000, -1000), (1000, -1000), (1000, 1000), (-1000, 1000)]]


def node(i, lon, lat, **tags):
    return {'type': 'node', 'id': i, 'lon': lon, 'lat': lat, 'tags': tags}


def osm(*elements):
    return {'elements': list(elements)}


def schools(name):
    return [dict(B.SCHOOLS[0], name=name)]


class Build(unittest.TestCase):
    def setUp(self):
        self.saved = B.SCHOOLS
        B.SCHOOLS = schools('Test High')

    def tearDown(self):
        B.SCHOOLS = self.saved

    def test_groups_tags_into_kinds(self):
        self.assertEqual(B.kind_of({'amenity': 'restaurant'}), 'food')
        self.assertEqual(B.kind_of({'amenity': 'pub'}), 'drink')
        self.assertEqual(B.kind_of({'shop': 'bakery'}), 'grocery')
        self.assertEqual(B.kind_of({'shop': 'books'}), 'shop')
        self.assertIsNone(B.kind_of({'shop': 'vacant'}))
        self.assertIsNone(B.kind_of({'amenity': 'parking'}))

    def test_keeps_places_inside_the_outline_and_nothing_but_name_kind_and_position(self):
        data = B.build(osm(
            node(1, B.LON0, B.LAT0, amenity='cafe', name='Bean', phone='555-0100', email='a@b.c', **{'addr:street': 'Main St'}),
            node(2, B.LON0 + 0.1, B.LAT0, amenity='cafe', name='Far'),
            {'type': 'way', 'id': 3, 'center': {'lon': B.LON0, 'lat': B.LAT0 + 0.001}, 'tags': {'amenity': 'school', 'name': 'Test High'}},
        ), FETCHED, SQUARE)
        self.assertEqual([p['name'] for p in data['places']], ['Bean', 'Test High'])
        self.assertEqual(set(data['places'][0]), {'osm', 'name', 'kind', 'x', 'z'})
        self.assertEqual(data['places'][1]['osm'], 'way/3')
        self.assertAlmostEqual(data['places'][1]['z'], -0.001 * B.KY, places=0)
        self.assertEqual(data['schools'][0]['place'], 1)
        self.assertEqual(data['schools'][0]['start'], 8 * 3600)

    def test_refuses_a_school_it_cannot_find(self):
        with self.assertRaises(ValueError):
            B.build(osm(node(1, B.LON0, B.LAT0, amenity='cafe', name='Bean')), FETCHED, SQUARE)


if __name__ == '__main__':
    unittest.main()
