import json
import os
import sys
import time
import urllib.request

OUT = 'raw/transit'
URL = 'https://gtfs.gptd.cadavl.com/GPTD/GTFS/GTFS_GPTD.zip'
NAME = 'metro.zip'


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
    path = os.path.join(OUT, NAME)
    if os.path.exists(path) and '--force' not in sys.argv:
        return
    download(URL, path)
    print(NAME, os.path.getsize(path) // 1024, 'KB', flush=True)
    json.dump({'url': URL, 'fetched': time.strftime('%Y-%m-%d')}, open(os.path.join(OUT, 'fetched.json'), 'w'))


if __name__ == '__main__':
    main()
