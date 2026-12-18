import json
import os
import sys
import time
import urllib.parse
import urllib.request

OUT = 'raw/places'
OVERPASS = 'https://overpass-api.de/api/interpreter'
BOX = (43.6404, -70.2897, 43.6762, -70.2378)
AMENITIES = 'restaurant|cafe|bar|pub|fast_food|ice_cream|school|college|university|hospital|library|cinema|theatre|arts_centre|marketplace'
QUERY = f'''[out:json][timeout:90][bbox:{",".join(map(str, BOX))}];
(
  nwr[shop];
  nwr[amenity~"^({AMENITIES})$"];
);
out center tags;'''


def main():
    os.makedirs(OUT, exist_ok=True)
    path = os.path.join(OUT, 'osm.json')
    if os.path.exists(path) and '--force' not in sys.argv:
        return
    body = urllib.parse.urlencode({'data': QUERY}).encode()
    req = urllib.request.Request(OVERPASS, data=body, headers={'User-Agent': 'portland-twin/0.1'})
    with urllib.request.urlopen(req, timeout=180) as r:
        raw = r.read()
    data = json.loads(raw)
    with open(path, 'wb') as f:
        f.write(raw)
    json.dump({'fetched': time.strftime('%Y-%m-%d'), 'osm_base': data.get('osm3s', {}).get('timestamp_osm_base'), 'elements': len(data['elements'])}, open(os.path.join(OUT, 'fetched.json'), 'w'))
    print('osm.json', len(raw) // 1024, 'KB,', len(data['elements']), 'places')


if __name__ == '__main__':
    main()
