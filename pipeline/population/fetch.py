import json
import os
import sys
import time
import urllib.parse
import urllib.request

YEAR_LODES = os.environ.get('LODES_YEAR', '2022')
YEAR_PUMS = os.environ.get('PUMS_YEAR', '2023')
OUT = 'raw/population'
LODES = f'https://lehd.ces.census.gov/data/lodes/LODES8/me'
FILES = {
    f'me_od_main_JT00_{YEAR_LODES}.csv.gz': f'{LODES}/od/me_od_main_JT00_{YEAR_LODES}.csv.gz',
    f'me_od_aux_JT00_{YEAR_LODES}.csv.gz': f'{LODES}/od/me_od_aux_JT00_{YEAR_LODES}.csv.gz',
    'me_xwalk.csv.gz': f'{LODES}/me_xwalk.csv.gz',
    f'csv_pme_{YEAR_PUMS}.zip': f'https://www2.census.gov/programs-surveys/acs/data/pums/{YEAR_PUMS}/1-Year/csv_pme.zip',
    f'PUMS_Data_Dictionary_{YEAR_PUMS}.csv': f'https://www2.census.gov/programs-surveys/acs/tech_docs/pums/data_dict/PUMS_Data_Dictionary_{YEAR_PUMS}.csv',
}
PENINSULA = 'https://gis.portlandmaine.gov/maps/rest/services/Boundaries/Peninsula_Outline/MapServer/24/query'


def download(url, path):
    for i in range(4):
        try:
            req = urllib.request.Request(url, headers={'User-Agent': 'portland-twin/0.1'})
            with urllib.request.urlopen(req, timeout=300) as r, open(path + '.part', 'wb') as f:
                while chunk := r.read(1 << 20):
                    f.write(chunk)
            os.replace(path + '.part', path)
            return
        except Exception as e:
            err = e
            time.sleep(2 * (i + 1))
    raise err


def main():
    os.makedirs(OUT, exist_ok=True)
    for name, url in FILES.items():
        path = os.path.join(OUT, name)
        if os.path.exists(path) and '--force' not in sys.argv:
            continue
        download(url, path)
        print(name, os.path.getsize(path) // 1024, 'KB', flush=True)
    path = os.path.join(OUT, 'peninsula.geojson')
    if not os.path.exists(path) or '--force' in sys.argv:
        q = urllib.parse.urlencode(dict(where='1=1', outFields='*', outSR=4326, f='geojson'))
        download(PENINSULA + '?' + q, path)
        print('peninsula.geojson', os.path.getsize(path) // 1024, 'KB')
    json.dump({'lodes': YEAR_LODES, 'pums': YEAR_PUMS, 'fetched': time.strftime('%Y-%m-%d')}, open(os.path.join(OUT, 'fetched.json'), 'w'))


if __name__ == '__main__':
    main()
