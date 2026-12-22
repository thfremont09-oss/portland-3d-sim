# Heights for the buildings roofs.py could not measure, mostly because they are newer than the 2020 laser scan.
# Run after roofs.py. Needs raw/lidar/*.laz. Writes public/data/heights.json, keyed by building order like roofs.json:
#   buildings: {building: [height dm, floors or 0, how, note number or -1, 1 if it wasn't there in 2020, use if the record's is no help]}   how: 0 published height, 6 published floors, 7 scan (one roof height), 8 like similar buildings, 9 floors we counted from published home numbers
#   notes: [[words for the card, web address, number of homes if the city's record is off], ...]
# In this order: a published fact from scripts/known_buildings.json, then roof points in the scan, then the middle height
# of similar buildings the scan did measure (same kind, size and age).
import json,re,glob,collections as C,numpy as np,laspy
from pyproj import Transformer
from shapely.geometry import Polygon
from shapely import contains_xy
city=json.load(open('public/data/city.json')); lots=json.load(open('public/data/parcels.json')); roofs=json.load(open('public/data/roofs.json'))['roofs']; B=city['buildings']
m=city['meta']; (LON0,LAT0),KX,KY=m['origin'],m['kx'],m['ky']; back=Transformer.from_crs('EPSG:4269','EPSG:26919',always_xy=True)
FLOOR,EXTRA=3.2,2.5    # m per floor, plus a taller ground floor and the roof edge. Fits buildings with a published floor count that the scan measured: 62 India St (4, 16.5 m), 89 Anderson St (4, 15.1), 158 Fore St (6, 21.9), 201 Federal St (18, 62)
ring=lambda i:np.array(B[i][0][0],float).reshape(-1,2)/10
def poly(i): X=ring(i); return Polygon(np.c_[back.transform(X[:,0]/KX+LON0,LAT0-X[:,1]/KY)])
P={i:poly(i) for i in range(len(B))}; A={i:g.area for i,g in P.items()}; todo=[i for i in P if str(i) not in roofs]
# ---------- roof points inside each unmeasured outline
pts={i:[] for i in todo}; inner={i:P[i].buffer(-.6) for i in todo}
for f in sorted(glob.glob('raw/lidar/*.laz')):
    with laspy.open(f) as r: h=r.header; b=(*h.mins[:2],*h.maxs[:2])
    mine=[i for i in todo if not inner[i].is_empty and inner[i].bounds[2]>b[0] and inner[i].bounds[0]<b[2] and inner[i].bounds[3]>b[1] and inner[i].bounds[1]<b[3]]
    if not mine: continue
    p=laspy.read(f); k=~np.isin(np.asarray(p.classification),(7,18)); x,y,z,one=(np.asarray(v)[k] for v in (p.x,p.y,p.z,p.number_of_returns)); o=np.argsort(x); x,y,z,one=x[o],y[o],z[o],one[o]==1
    for i in mine:
        g=inner[i]; a,d=np.searchsorted(x,[g.bounds[0],g.bounds[2]]); s=contains_xy(g,x[a:d],y[a:d]); pts[i].append(np.c_[z[a:d][s]-(B[i][2]+B[i][3])/20,one[a:d][s]])
pts={i:np.concatenate(v) if v else np.zeros((0,2)) for i,v in pts.items()}
built=lambda i:(lots[B[i][1]][7] or 0) if B[i][1]>=0 else 0
def seen(i):                                       # was there a solid roof here in 2020?
    v=pts[i]; return len(v)>=40 and (v[:,0]>2.5).mean()>=.9 and v[:,1].mean()>=.8
def new(i): v=pts[i]; return built(i)>=2019 or (len(v)>=20 and (v[:,0]>2.5).mean()<.5)
def roof(i): return float(np.percentile(pts[i][:,0],90 if B[i][7] else 75))
# ---------- similar buildings
big=C.defaultdict(float)
for i in A: big[B[i][1]]=max(big[B[i][1]],A[i])
def kind(i):
    u=lots[B[i][1]][3] if B[i][1]>=0 else ''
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
# ---------- put it together
facts={}
for f in json.load(open('scripts/known_buildings.json')):
    mine=[i for i in todo if B[i][1]>=0 and lots[B[i][1]][1]==f['lot']]
    if mine: facts[max(mine,key=lambda i:A[i])]=f
    else: print('no unmeasured building on',f['lot'])
out={}; notes=[]
for i in todo:
    f=facts.get(i,{}); n=B[i][6]
    if 'floors' in f or 'height' in f:
        how=0 if 'height' in f and 'floors' not in f else 9 if f.get('counted') else 6; h=f.get('height') or f['floors']*FLOOR+EXTRA; n=f.get('floors',0)
        by=f.get('by') or ('Published floor count'+(f", {f['says']}, drawn as {n}" if 'says' in f else '') if n else 'Published')
        notes.append([by+'. '+(f['note']+' ' if 'note' in f else '')+'Source: '+f['src'],f['url'],*([f['homes']] if 'homes' in f else [])]); out[i]=[round(h*10),n,how,len(notes)-1]
    elif B[i][5]==0: continue                      # already has a published height
    elif f.get('scan') or seen(i): out[i]=[round(max(roof(i),2.4)*10),0,7,-1]
    else: out[i]=[round(similar(i)*10),0,8,-1]
for i,v in out.items():                            # so the page doesn't dress a new building with no year on record as an old one
    f=facts.get(i,{}); v+=[int(bool(new(i)))]+([f['use']] if 'use' in f else [])
json.dump({'source':'scripts/heights.py: published facts, the 2020 USGS laser scan, and similar measured buildings','count':len(B),'notes':notes,'buildings':{str(i):v for i,v in sorted(out.items())}},open('public/data/heights.json','w'),separators=(',',':'))
print(len(todo),'buildings without a measured shape:',C.Counter({0:'published height',6:'published floors',7:'one roof height from the scan',8:'like similar buildings',9:'floors counted from home numbers'}[v[2]] for v in out.values()))
# test: guess the height of every measured building as if it had none, the old way and this way
for name,sel in (('all measured',[i for i in A if str(i) in roofs]),('built since 2000, over 100 m2',[i for i in A if str(i) in roofs and built(i)>=2000 and A[i]>100])):
    t=np.array([roofs[str(i)][1]/10 for i in sel]); a=np.array([B[i][4]/10 for i in sel]); b=np.array([similar(i) for i in sel])
    print(f'{name}: {len(sel)}. Old guess: typical miss {np.median(abs(a-t)):.1f} m, on average {np.mean(a-t):+.1f}. This one: {np.median(abs(b-t)):.1f} m, {np.mean(b-t):+.1f}')
for i in sorted(out,key=lambda i:-A[i])[:48]: p=lots[B[i][1]] if B[i][1]>=0 else [0]*9; print(f'{A[i]:6.0f} m2  {p[2]} | {p[3]} {p[7]} | was {B[i][4]/10} now {out[i][0]/10} how {out[i][2]}')
