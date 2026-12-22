# Heights for the buildings roofs.py could not measure, mostly because they are newer than the 2020 laser scan.
# Run after roofs.py. Needs raw/lidar/*.laz. Writes public/data/heights.json, keyed by building order like roofs.json:
#   buildings: {building: [height dm, floors or 0, how, note number or -1, 1 if it wasn't there in 2020, use if the record's is no help]}, or 0 for an outline whose building is gone
#   how: 0 published or approved height, 1 assessor's floors, 6 published floors, 7 scan (one roof height), 8 like similar buildings, 9 our estimate, explained in its note
#   notes: [[words for the card, web address, number of homes if the city's record is off], ...]
# In this order: a published fact from scripts/known_buildings.json, then roof points in the scan, then the assessor's floors,
# then the middle height of similar buildings the scan did measure (same kind, size and age).
# Fields in known_buildings.json: lot, m2 (footprint, where a lot has several buildings), floors, ft (height in approved plans), height (m),
# counted (true: our estimate), by, note, says, src, url, homes, use, scan (use the scan's roof), skip (the scan saw something else on this spot).
import json,re,glob,collections as C,numpy as np,laspy
from shapely.geometry import shape
from shapely.strtree import STRtree
from pyproj import Transformer
from shapely.geometry import Polygon
from shapely import contains_xy
city=json.load(open('public/data/city.json')); lots=json.load(open('public/data/parcels.json')); roofs=json.load(open('public/data/roofs.json'))['roofs']; B=city['buildings']
m=city['meta']; (LON0,LAT0),KX,KY=m['origin'],m['kx'],m['ky']; back=Transformer.from_crs('EPSG:4269','EPSG:26919',always_xy=True)
FLOOR,EXTRA=3.2,2.5    # m per floor, plus a taller ground floor and the roof edge. Fits buildings with a published floor count that the scan measured: 62 India St (4, 16.5 m), 89 Anderson St (4, 15.1), 158 Fore St (6, 21.9), 201 Federal St (18, 62)
ring=lambda i:np.array(B[i][0][0],float).reshape(-1,2)/10
def poly(i): X=ring(i); return Polygon(np.c_[back.transform(X[:,0]/KX+LON0,LAT0-X[:,1]/KY)])
P={i:poly(i) for i in range(len(B))}; A={i:g.area for i,g in P.items()}; todo=[i for i in P if str(i) not in roofs]
# ---------- what we know
facts={}
for f in json.load(open('scripts/known_buildings.json')):
    mine=[i for i in todo if B[i][1]>=0 and lots[B[i][1]][1]==f['lot']]
    if 'm2' in f: mine=[i for i in mine if abs(A[i]-f['m2'])<.04*A[i]]
    if mine: facts[min(mine,key=lambda i:abs(A[i]-f['m2']) if 'm2' in f else -A[i])]=f
    else: print('no unmeasured building on',f['lot'])
# ---------- outlines the city drew or changed since the scan
SCAN=1583020800000; NEW=[f for f in json.load(open('raw/new_outlines.geojson'))['features'] if f['geometry']]; W=[shape(f['geometry']) for f in NEW]; tr=STRtree(W); LL={i:Polygon(np.c_[ring(i)[:,0]/KX+LON0,LAT0-ring(i)[:,1]/KY]) for i in todo}
added=set(); changed=set()
for i,g in LL.items():
    for j in tr.query(g,predicate='intersects'):
        if W[j].intersection(g).area>.6*g.area: (added if (NEW[j]['properties']['CreaterDate'] or 0)>=SCAN else changed).add(i)
# ---------- roof points inside each unmeasured outline
pts={i:[] for i in todo}; inner={i:P[i].buffer(-.6) for i in todo}
for f in sorted(glob.glob('raw/lidar/*.laz')):
    with laspy.open(f) as r: h=r.header; b=(*h.mins[:2],*h.maxs[:2])
    mine=[i for i in todo if not inner[i].is_empty and inner[i].bounds[2]>b[0] and inner[i].bounds[0]<b[2] and inner[i].bounds[3]>b[1] and inner[i].bounds[1]<b[3]]
    if not mine: continue
    p=laspy.read(f); k=~np.isin(np.asarray(p.classification),(7,18)); x,y,z,one,rn=(np.asarray(v)[k] for v in (p.x,p.y,p.z,p.number_of_returns,p.return_number)); o=np.argsort(x); last=(one==rn)[o]; x,y,z,one=x[o],y[o],z[o],one[o]==1
    for i in mine:
        g=inner[i]; a,d=np.searchsorted(x,[g.bounds[0],g.bounds[2]]); s=contains_xy(g,x[a:d],y[a:d]); pts[i].append(np.c_[z[a:d][s]-(B[i][2]+B[i][3])/20,one[a:d][s],last[a:d][s]])
pts={i:np.concatenate(v) if v else np.zeros((0,3)) for i,v in pts.items()}
built=lambda i:(lots[B[i][1]][7] or 0) if B[i][1]>=0 else 0
def level(i):                                      # height of one flat roof most clean hits agree on, even a very low one
    h=pts[i][pts[i][:,1]>0,0]; b=np.arange(0,60,.25)
    if len(h)<12: return None
    n=(np.abs(h[:,None]-b)<=.6).sum(0); t=b[n.argmax()]; return float(np.median(h[np.abs(h-t)<=.6])) if t>=.5 and n.max()>=.5*len(h) and n.max()>=.36*len(pts[i]) else None
def seen(i):                                       # was there a solid roof here in 2020?
    v=pts[i]; return i not in added and (level(i) is not None or len(v)>=40 and (v[:,0]>2.5).mean()>=.9 and v[:,1].mean()>=.8)
def gone(i):                                       # an old outline with only ground inside it
    v=pts[i]; v=v[v[:,2]>0]; return i not in added and i not in changed and built(i)<2019 and len(v)>=12 and (v[:,0]<.7).mean()>.65
def new(i): v=pts[i]; return built(i)>=2019 or (len(v)>=20 and (v[:,0]>2.5).mean()<.5)
def roof(i): return max(1.,level(i) or float(np.percentile(pts[i][:,0],90 if B[i][7] else 75)))
# ---------- similar buildings
big=C.defaultdict(float)
for i in A: big[B[i][1]]=max(big[B[i][1]],A[i])
def kind(i):
    u=facts.get(i,{}).get('use') or (lots[B[i][1]][3] if B[i][1]>=0 else '')
    return 'home' if re.search('CONDO MASTER|CONDOMINIUMS|FAMILY|APART|ROOMING|BED',u) else 'works' if re.search('WAREHOUSE|MANUF|AUXIL|TRANSPORT|WHOLES|INDUST',u) else 'other'
def keys(i):
    s=int(np.searchsorted([30,60,100,160,300,600,1200],A[i])); y=built(i); e=2 if (i in pts and new(i)) or y>=2000 else 0 if y<1945 else 1; main=A[i]>=.6*big[B[i][1]]; return [(kind(i),s,e,main),(kind(i),s,main),(s,main),(s,)]
like=C.defaultdict(list)
for i in A:
    if str(i) in roofs:
        for k in keys(i): like[k].append((i,roofs[str(i)][1]/10))
def similar(i):
    for n,k in enumerate(keys(i)):
        v=[h for j,h in like[k] if j!=i]
        if len(v)>=8 or n==3: return float(np.median(v))
tall=C.defaultdict(list)                           # measured height of homes by the assessor's floor count
for i in A:
    if str(i) in roofs and B[i][5]==1 and B[i][6] and kind(i)=='home' and A[i]>=.99*big[B[i][1]]: tall[B[i][6]].append(roofs[str(i)][1]/10)
def by_floors(i): return float(np.median(tall[B[i][6]])) if i not in facts and B[i][5]==1 and A[i]>=.99*big[B[i][1]] and kind(i)=='home' and len(tall[B[i][6]])>=8 else None
# ---------- put it together
out={}; notes=[]
for i in todo:
    f=facts.get(i,{}); n=B[i][6]
    if 'ft' in f: f['height']=f['ft']*.3048
    if gone(i) and not f: out[i]=0; continue
    if ('floors' in f or 'height' in f) and not f.get('scan'):
        how=9 if f.get('counted') else 0 if 'ft' in f or 'floors' not in f else 6; h=f.get('height') or f['floors']*FLOOR+EXTRA; n=f.get('floors',0)
        by=f.get('by') or (f"The city approved {f['ft']:g} feet"+(f", drawn as {n} floors" if 'says' in f else '') if 'ft' in f else 'Published floor count'+(f", {f['says']}, drawn as {n}" if 'says' in f else '') if n else 'Published')
        notes.append([by+'. '+(f['note']+' ' if 'note' in f else '')+'Source: '+f['src'],f['url'],*([f['homes']] if 'homes' in f else [])]); out[i]=[round(h*10),n,how,len(notes)-1]
    elif B[i][5]==0: continue                      # already has a published height
    elif f.get('scan') or seen(i):
        out[i]=[round(roof(i)*10),f.get('floors',0),7,-1]
        if 'src' in f: notes.append([f"One roof height from a 2020 laser scan. The permit says {f['floors']} floors. Source: "+f['src'],f['url']]); out[i][3]=len(notes)-1
    elif by_floors(i): out[i]=[round(by_floors(i)*10),B[i][6],1,-1]
    else: out[i]=[round(similar(i)*10),0,8,-1]
for i,v in out.items():                            # so the page doesn't dress a new building with no year on record as an old one
    if not v: continue
    f=facts.get(i,{}); v+=[int(bool(new(i) or i in added))]+([f['use']] if 'use' in f else [])
json.dump({'source':'scripts/heights.py: published facts, the 2020 USGS laser scan, and similar measured buildings','count':len(B),'notes':notes,'buildings':{str(i):v for i,v in sorted(out.items())}},open('public/data/heights.json','w'),separators=(',',':'))
print(len(todo),'buildings without a measured shape:',C.Counter('gone' if not v else {0:'published height',1:'assessor floors',6:'published floors',7:'one roof height from the scan',8:'like similar buildings',9:'our estimate, with a note'}[v[2]] for v in out.values()))
# test: guess the height of every measured building as if it had none, the old way and this way
for name,sel in (('all measured',[i for i in A if str(i) in roofs]),('built since 2000, over 100 m2',[i for i in A if str(i) in roofs and built(i)>=2000 and A[i]>100])):
    t=np.array([roofs[str(i)][1]/10 for i in sel]); a=np.array([B[i][4]/10 for i in sel]); b=np.array([similar(i) for i in sel])
    print(f'{name}: {len(sel)}. Old guess: typical miss {np.median(abs(a-t)):.1f} m, on average {np.mean(a-t):+.1f}. This one: {np.median(abs(b-t)):.1f} m, {np.mean(b-t):+.1f}')
for i in sorted(out,key=lambda i:-A[i])[:48]: p=lots[B[i][1]] if B[i][1]>=0 else [0]*9; print(f'{A[i]:6.0f} m2  {p[2]} | {p[3]} {p[7]} | was {B[i][4]/10} now {out[i] and out[i][0]/10} how {out[i] and out[i][2]}')
