import json
import math
import os
import sys

LON0, LAT0 = -70.2637, 43.6583
_l = math.radians(LAT0)
KX = math.cos(_l) * 111412.84 - 93.5 * math.cos(3 * _l)
KY = 111132.92 - 559.82 * math.cos(2 * _l)

AMENITY = {
    'restaurant': 'food', 'fast_food': 'food', 'cafe': 'cafe', 'ice_cream': 'cafe', 'bar': 'drink', 'pub': 'drink',
    'school': 'school', 'college': 'school', 'university': 'school', 'hospital': 'hospital',
    'library': 'culture', 'cinema': 'culture', 'theatre': 'culture', 'arts_centre': 'culture', 'marketplace': 'market',
}
GROCERY = {'supermarket', 'convenience', 'grocery', 'bakery', 'seafood', 'greengrocer', 'butcher', 'deli'}
NOT_A_SHOP = {'vacant', 'no'}
KINDS = ['food', 'cafe', 'drink', 'grocery', 'shop', 'school', 'hospital', 'culture', 'market']

SCHOOLS = [
    {'name': 'Portland High School', 'students': 912, 'start': '8:00', 'end': '14:30',
     'source': {'students': 'measured: 2024-25 enrollment (SchoolDigger and Public School Review; ProPublica lists 910)',
                'times': 'published for 2016-17 (Portland Press Herald); current times not found'}},
    {'name': 'King Middle School', 'students': 434, 'start': '7:55', 'end': '14:25',
     'source': {'students': 'measured: 2025 enrollment (school data sites; others list 453 and 458)',
                'times': 'published for 2015-16 (The West End News); current times not found'}},
    {'name': 'Reiche School', 'students': 411, 'start': '8:30', 'end': '14:45',
     'source': {'students': 'measured, year not given (school data sites list 411 and 467)', 'times': 'rough guess'}},
    {'name': 'East End Community School', 'students': 432, 'start': '8:30', 'end': '14:45',
     'source': {'students': 'measured, year not given (school data sites list 410 and 432)', 'times': 'rough guess'}},
]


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


def rings_of(geojson):
    rings = []
    for f in geojson['features']:
        g = f['geometry']
        for poly in [g['coordinates']] if g['type'] == 'Polygon' else g['coordinates']:
            rings.extend([project(lon, lat) for lon, lat in ring] for ring in poly)
    return rings


def kind_of(tags):
    if tags.get('amenity') in AMENITY:
        return AMENITY[tags['amenity']]
    shop = tags.get('shop')
    if not shop or shop in NOT_A_SHOP:
        return None
    return 'grocery' if shop in GROCERY else 'shop'


def seconds(clock):
    h, m = clock.split(':')
    return int(h) * 3600 + int(m) * 60


def build(osm, fetched, rings):
    places = []
    for el in sorted(osm['elements'], key=lambda e: (e['type'], e['id'])):
        kind = kind_of(el.get('tags', {}))
        at = el if 'lat' in el else el.get('center')
        if not kind or not at:
            continue
        x, z = project(at['lon'], at['lat'])
        if not inside((x, z), rings):
            continue
        places.append({'osm': f"{el['type']}/{el['id']}", 'name': el['tags'].get('name'), 'kind': kind, 'x': round(x, 1), 'z': round(z, 1)})
    schools = []
    for s in SCHOOLS:
        hits = [i for i, p in enumerate(places) if p['name'] == s['name'] and p['kind'] == 'school']
        if len(hits) != 1:
            raise ValueError(f"{s['name']}: {len(hits)} places in OpenStreetMap by that name")
        schools.append({'place': hits[0], 'students': s['students'], 'start': seconds(s['start']), 'end': seconds(s['end']), 'source': s['source']})
    return {
        'version': '0.1',
        'osm': {'fetched': fetched['fetched'], 'base': fetched['osm_base']},
        'credit': '© OpenStreetMap contributors',
        'license': 'https://www.openstreetmap.org/copyright',
        'kinds': KINDS,
        'places': places,
        'schools': schools,
        'sources': {
            'places': f"measured: OpenStreetMap shops, places to eat and drink, schools, hospitals and cultural places inside the peninsula outline, data as of {fetched['osm_base']}",
            'kind': 'our grouping of OpenStreetMap amenity and shop tags',
        },
    }


def main(raw='raw/places', outline='raw/population/peninsula.geojson', out='public/data/places.json'):
    if not os.path.exists(outline):
        sys.exit(f'{outline} is missing: run pipeline/population/fetch.py first')
    osm = json.load(open(os.path.join(raw, 'osm.json')))
    fetched = json.load(open(os.path.join(raw, 'fetched.json')))
    data = build(osm, fetched, rings_of(json.load(open(outline))))
    json.dump(data, open(out, 'w'), separators=(',', ':'), ensure_ascii=False)
    counts = {k: sum(p['kind'] == k for p in data['places']) for k in KINDS}
    print(len(data['places']), 'places', counts, os.path.getsize(out) // 1024, 'KB')


if __name__ == '__main__':
    main()
