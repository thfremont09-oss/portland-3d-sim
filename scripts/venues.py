# Places people go out to, with opening hours, from OpenStreetMap. Run: python3 scripts/venues.py <raw/places folder> [--fetch]
import json, math, os, re, sys, urllib.parse, urllib.request

BOX = '43.6404,-70.2897,43.6762,-70.2378'
QUERY = f'''[out:json][timeout:60][bbox:{BOX}];(nwr[amenity~"^(nightclub|events_venue|music_venue)$"];nwr[tourism~"^(hotel|hostel|museum|gallery)$"];nwr[craft~"brewery|distillery|winery"];nwr[leisure~"^(bowling_alley)$"];);out center tags;'''
LON0, LAT0 = -70.2637, 43.6583
L = math.radians(LAT0)
KX = math.cos(L) * 111412.84 - 93.5 * math.cos(3 * L)
KY = 111132.92 - 559.82 * math.cos(2 * L)
AMENITY = {'restaurant': 'food', 'fast_food': 'quick', 'cafe': 'cafe', 'ice_cream': 'cafe', 'bar': 'bar', 'pub': 'bar', 'nightclub': 'club', 'cinema': 'show', 'theatre': 'show', 'events_venue': 'show', 'music_venue': 'show', 'marketplace': 'shop'}
GROCERY = {'supermarket', 'convenience', 'grocery', 'bakery', 'seafood', 'greengrocer', 'butcher', 'deli'}
SIZE = {'AURA': 1000, 'State Theatre': 1870, 'Merrill Auditorium': 1900}
# Open bars OpenStreetMap is missing, by street address. Checked December 22, 2026.
MISSING = [
    ('Room for Improvement', 41, 'Wharf St', 'https://theworlds50best.com/discovery/Establishments/US/Portland/Room-For-Improvement.html'),
    ('The Independent Ice Co', 52, 'Wharf St', 'https://joinpearl.co/bars/portland-united-states-maine/the-independent-ice-co'),
    ('Rathskeller on Wharf', 51, 'Wharf St', 'https://www.toasttab.com/local/portland-me-restaurants/best-bars-lounges-beer-wine-and-cocktails'),
    ('Bonfire Country Bar', 37, 'Wharf St', 'https://maine.com/restaurants/bonfire-country-bar'),
    ('Amigos', 9, 'Dana St', 'https://maine.com/restaurants/amigos-mexican-restaurant'),
    ("Andy's Old Port Pub", 94, 'Commercial St', 'https://visitmaine.com/organization/andys-old-port-pub/6681/'),
    ('Dock Fore', 336, 'Fore St', 'https://maine.com/restaurants/dock-fore'),
    ('The Teal Duck', 8, 'Exchange St', 'https://wcyy.com/portland-maine-teal-duck-bar-opening/'),
    ('Cocktail Mary', 30, 'Market St', 'https://kikipedia.app/bar/1463'),
]
MOVED = {'Cocktail Mary'}
DAYS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su']


def kind_of(t):
    if t.get('tourism') in ('hotel', 'hostel'):
        return 'hotel'
    if t.get('amenity') in AMENITY:
        return AMENITY[t['amenity']]
    if t.get('craft'):
        return 'brewery'
    if t.get('leisure') == 'bowling_alley':
        return 'bar'
    if t.get('tourism') in ('museum', 'gallery'):
        return 'museum'
    if t.get('shop') and t['shop'] not in ('vacant', 'no'):
        return 'grocery' if t['shop'] in GROCERY else 'shop'


def covers(days, day):
    if not days:
        return True
    for part in re.split(r'[,\s]+', days.strip(' ,')):
        if '-' in part:
            a, b = (DAYS.index(d) for d in part.split('-'))
            if (DAYS.index(day) - a) % 7 <= (b - a) % 7:
                return True
        elif part == day:
            return True
    return False


def hours(text, day):
    if not text:
        return None
    if text == '24/7':
        return [0, 24]
    if re.search(r'[A-Z][a-z]{2}|\[|PH|"', text):
        return None
    span = None
    for rule in re.split(r';|,\s*(?=[A-Z][a-z][-, ])(?=[^;]*?\d)', text):
        m = re.match(r'^\s*((?:(?:Mo|Tu|We|Th|Fr|Sa|Su)[-, ]*)*)(.*)$', rule)
        if not covers(m[1].strip(), day):
            continue
        times = [(int(a) + int(b) / 60, int(c) + int(d) / 60) for a, b, c, d in re.findall(r'(\d\d?):(\d\d)\s*-\s*(\d\d?):(\d\d)', m[2])]
        if times:
            a, b = times[0][0], times[-1][1]
            span = [round(a, 2), round(b + 24 if b <= a else b, 2)]
        elif 'off' in m[2]:
            span = []
    return span


def street_of(text):
    return re.sub(r'\bStreet$', 'St', re.sub(r'\bAvenue$', 'Ave', (text or '').strip())) or None


def spot(number, street, parcels):
    lots = {}
    for p in parcels:
        m = re.match(r'(\d+)\S* (.+)$', p[2])
        if m and m[2] == street:
            ring = json.loads(p[0])[0] if isinstance(p[0], str) else p[0][0]
            lots[int(m[1])] = (sum(ring[::2]) / len(ring) * 2 / 10, sum(ring[1::2]) / len(ring) * 2 / 10)
    below, above = max((n for n in lots if n <= number), default=min(lots)), min((n for n in lots if n >= number), default=max(lots))
    (ax, az), (bx, bz) = lots[below], lots[above]
    u = (number - below) / (above - below) if above > below else 0
    return ax + (bx - ax) * u, az + (bz - az) * u


def main(raw):
    path = os.path.join(raw, 'night.json')
    if '--fetch' in sys.argv:
        req = urllib.request.Request('https://overpass-api.de/api/interpreter', data=urllib.parse.urlencode({'data': QUERY}).encode(), headers={'User-Agent': 'portland-twin/0.1'})
        open(path, 'wb').write(urllib.request.urlopen(req, timeout=120).read())
    seen, out = set(), []
    for f in ('night.json', 'osm.json'):
        for e in json.load(open(os.path.join(raw, f)))['elements']:
            t, at, key = e.get('tags', {}), e.get('center', e), (e['type'], e['id'])
            kind = kind_of(t)
            if not kind or key in seen or 'lat' not in at:
                continue
            seen.add(key)
            x, z = (at['lon'] - LON0) * KX, -(at['lat'] - LAT0) * KY
            name = t.get('name')
            if name in MOVED:
                continue
            if any(o[0] == name and name and math.hypot(o[2] - x, o[3] - z) < 60 for o in out):
                continue
            out.append([name, kind, round(x, 1), round(z, 1), SIZE.get(name, 0), hours(t.get('opening_hours'), 'We'), hours(t.get('opening_hours'), 'Sa'), street_of(t.get('addr:street'))])
    parcels = json.load(open('public/data/parcels.json'))
    for name, number, street, _ in MISSING:
        x, z = spot(number, street, parcels)
        out.append([name, 'bar', round(x, 1), round(z, 1), 0, None, None, street])
    out.sort(key=lambda v: (v[1], v[2]))
    json.dump({'credit': '© OpenStreetMap contributors', 'license': 'https://www.openstreetmap.org/copyright', 'added': [[n, f'{a} {s}', u] for n, a, s, u in MISSING], 'fields': ['name', 'kind', 'x', 'z', 'size', 'weekday', 'saturday', 'street'], 'venues': out}, open('public/data/venues.json', 'w'), separators=(',', ':'), ensure_ascii=False)
    print(len(out), {k: sum(v[1] == k for v in out) for k in sorted({v[1] for v in out})}, 'with hours', sum(v[6] is not None for v in out), os.path.getsize('public/data/venues.json'))


main(sys.argv[1])
