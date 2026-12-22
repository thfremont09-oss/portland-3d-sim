# Assessed values after the April 1, 2025 revaluation, one row per lot in public/data/parcels.json.
# python3 scripts/values.py <FY26 Real Estate Commitment Book.xlsx> <city Tax_Parcels as geoparquet>
# The book is at https://www.portlandmaine.gov/commitment-books. It also lists owners, so columns are read by name to leave them out.
import json,sys,collections
import pandas as pd, geopandas as gpd
KEEP=('PARCEL ID','LAND USE','LAND VALUE','BLDG VALUE','NET ASSESSMENT'); key=lambda s:' '.join(str(s).split())
book=pd.read_excel(sys.argv[1],usecols=lambda c:str(c).strip() in KEEP); book.columns=[str(c).strip() for c in book.columns]; book=book[book['LAND USE'].notna()]
V=collections.defaultdict(lambda:[0,0,0])
for i,l,b,n in zip(book['PARCEL ID'],book['LAND VALUE'],book['BLDG VALUE'],book['NET ASSESSMENT']):
    v=V[key(i)]; v[0]+=int(l); v[1]+=int(b); v[2]+=int(n)
shapes=gpd.read_parquet(sys.argv[2],columns=['IAS_PARCEL_ID','UNITS','geometry']); shapes=shapes[shapes.geometry.notna()].to_crs(32619)
stack=collections.defaultdict(set); spot={}; homes=collections.Counter(); done=set()
for i,u,g in zip(shapes['IAS_PARCEL_ID'].map(key),shapes['UNITS'],shapes.geometry):
    c=g.centroid; s=(round(c.x),round(c.y),round(g.area/5)); stack[s].add(i); spot[i]=s; homes[s]+=0 if (i,s) in done else int(u) if u==u and u else 0; done.add((i,s))
lots=json.load(open('public/data/parcels.json')); out=[]; total={}   # some condo properties appear as several overlapping lots: each gets the whole property's figures
for p in lots:
    s=spot.get(key(p[1])); ids=stack.get(s,{key(p[1])}); have=[V[i] for i in ids if i in V]
    out.append([sum(v[k] for v in have) for k in range(3)]+[homes[s] if s else p[5]] if have else 0); total[s or p[1]]=out[-1]
json.dump({'year':'FY26','asOf':'April 1, 2025','lots':out},open('public/data/values.json','w'),separators=(',',':'))
T=[t for t in total.values() if t]; print('lots with values',sum(bool(o) for o in out),'of',len(out),'| separate properties',len(T),'land',sum(t[0] for t in T),'building',sum(t[1] for t in T),'taxable',sum(t[2] for t in T),'homes',sum(t[3] for t in T))
