# Bridge decks from the USGS 2020 laser scan (ME_SouthCoastal_2020_A20), which marks deck points as class 17.
# The terrain is bare earth, so without this every bridge dips down to the road it crosses.
# Run after export.py. Needs raw/lidar/*.laz (see CLAUDE.md). Writes public/data/bridges.json:
#   edges: {net edge: [[start m along the edge, step m, [deck height dm, ...]], ...]} for streets that run on a deck
#   lift:  [cell x, cell z, height dm, ...] in 2 m cells, where the city's real pavement lies on one of those decks
import json,glob,base64,numpy as np,laspy
from pyproj import Transformer
from shapely.geometry import LineString,Point
from scipy.spatial import cKDTree
from scipy.ndimage import median_filter

STEP, NEAR, MIN_PTS, MIN_RUN, CELL = 2.0, 2.5, 4, 8.0, 2.0   # m between stations, m search radius, deck points needed, shortest deck, cell size
city=json.load(open('public/data/city.json')); m=city['meta']; (LON0,LAT0),KX,KY=m['origin'],m['kx'],m['ky']
x0,z0,W,H=m['frame']; nx,nz,cell=m['grid']; G=np.frombuffer(base64.b64decode(city['terrain']),dtype=np.int16).reshape(nz,nx)/10
def terrain(x,z):                                  # same as makeTerrain in src/city.js
    u=min(nx-1.001,max(0,(x-x0)/cell)); v=min(nz-1.001,max(0,(z-z0)/cell)); i,j=int(u),int(v); a,b=u-i,v-j; p,q,r,s=G[j,i],G[j,i+1],G[j+1,i],G[j+1,i+1]
    return p+(q-p)*a+(r-p)*b if a+b<=1 else s+(r-s)*(1-a)+(q-s)*(1-b)
fwd=Transformer.from_crs('EPSG:26919','EPSG:4269',always_xy=True)
deck=[];ground=[]
for f in sorted(glob.glob('raw/lidar/*.laz')):
    p=laspy.read(f); c=np.asarray(p.classification)
    for cl,out,keep in ((17,deck,1.),(2,ground,.15)):
        k=(c==cl)&(np.random.default_rng(1).random(len(c))<keep)
        lon,lat=fwd.transform(np.asarray(p.x)[k],np.asarray(p.y)[k]); out.append(np.c_[(lon-LON0)*KX,-(lat-LAT0)*KY,np.asarray(p.z)[k]])
deck=np.concatenate(deck); ground=np.concatenate(ground); td=cKDTree(deck[:,:2]); tg=cKDTree(ground[:,:2])
print(f'{len(deck):,} deck points')
def deck_at(x,z):
    i=td.query_ball_point([x,z],NEAR); return float(np.percentile(deck[i,2],25)) if len(i)>=MIN_PTS else None   # low end: cars and railings sit above the road
def ground_at(x,z):
    i=tg.query_ball_point([x,z],3); return float(np.median(ground[i,2])) if len(i)>=3 else None

net=json.load(open('public/data/net.json')); covered=set(json.load(open('public/data/streets.json'))['covered'])
L=[LineString([(e['p'][i]/10,e['p'][i+1]/10) for i in range(0,len(e['p']),2)]) for e in net['edges']]
runs={}                                            # edge: [(s0, heights)]
for k,l in enumerate(L):
    n=int(l.length//STEP)+1; S=np.arange(n)*STEP; ys=[deck_at(*l.interpolate(s).coords[0]) for s in S]; i=0
    while i<n:
        if ys[i] is None: i+=1; continue
        j=i
        while j+1<n and (ys[j+1] is not None or (j+2<n and ys[j+2] is not None)): j+=1
        if S[j]-S[i]>=MIN_RUN:
            h=np.array([ys[t] if ys[t] is not None else np.nan for t in range(i,j+1)]); h=np.where(np.isnan(h),np.interp(np.arange(len(h)),np.flatnonzero(~np.isnan(h)),h[~np.isnan(h)]),h)
            runs.setdefault(k,[]).append([S[i],median_filter(h,5,mode='nearest')])
        i=j+1
# On top or underneath? Just past the end of a deck, the street on top is back on the ground at deck height.
# The street underneath keeps going far below the deck.
def verdict(k,s0,h):
    l=L[k]; out=[]
    for s,y in ((s0-4,h[0]),(s0+STEP*(len(h)-1)+4,h[-1])):
        if 0<=s<=l.length: g=ground_at(*l.interpolate(s).coords[0]); out.append(None if g is None else g-y)
    near=[d for d in out if d is not None]
    return None if not near else ('top' if any(-3<=d<=2 for d in near) and not any(d<-4 for d in near) else 'under')
top={}; open_=[]
for k,rs in runs.items():
    for s0,h in rs:
        v=verdict(k,s0,h)
        if v=='top': top.setdefault(k,[]).append([s0,h])
        elif v is None: open_.append((k,s0,h))
# A street that runs on the deck end to end: on top if a street it meets at either end is on top there.
def ends(k,s0,h):                                # the corners a deck run reaches
    e=net['edges'][k]; return ([e['a']] if s0<=STEP else [])+([e['b']] if s0+STEP*(len(h)-1)>=L[k].length-STEP else [])
for _ in range(5):
    at={n for k,rs in top.items() for s0,h in rs for n in ends(k,s0,h)}
    for t in list(open_):
        if set(ends(*t))&at: top.setdefault(t[0],[]).append([t[1],t[2]]); open_.remove(t)
GAP=40                                             # m: two decks this close on one street are one bridge with a span the scan missed
for k,rs in top.items():
    rs.sort(key=lambda r:r[0]); out=[rs[0]]
    for s0,h in rs[1:]:
        p0,ph=out[-1]; end=p0+STEP*(len(ph)-1)
        if s0-end<=GAP: n=int(round((s0-end)/STEP)); out[-1]=[p0,np.concatenate([ph,np.linspace(ph[-1],h[0],n+1)[1:-1],h])]
        else: out.append([s0,h])
    top[k]=out
edges={str(k):[[round(s0,1),STEP,[round(y*10) for y in h]] for s0,h in rs] for k,rs in sorted(top.items())}

# Cells where the city's real pavement and sidewalks lie on a deck: within the street's width plus sidewalks,
# and nearer that street than any other street with real pavement.
samples=[(L[k].interpolate(s).coords[0],k) for k in covered for s in np.arange(0,L[k].length+1,2.)]
ct=cKDTree([xy for xy,k in samples]); owner=[k for xy,k in samples]
lift={}
for k,rs in top.items():
    if k not in covered: continue
    l=L[k]; half=net['edges'][k]['w']/2+9   # the street plus its sidewalks
    for s0,h in rs:
        s1=s0+STEP*(len(h)-1); a,b,c,d=l.buffer(half).bounds
        for i in range(int(a//CELL),int(c//CELL)+1):
            for j in range(int(b//CELL),int(d//CELL)+1):
                q=Point((i+.5)*CELL,(j+.5)*CELL); s=l.project(q)
                if not s0-2<=s<=s1+2 or l.distance(q)>half: continue
                if owner[ct.query([q.x,q.y])[1]]!=k: continue
                lift[(i,j)]=round(float(np.interp(s,s0+np.arange(len(h))*STEP,h))*10)
out={'source':'USGS 3DEP laser scan 2020, ME_SouthCoastal_2020_A20, class 17 (bridge deck)','edges':edges,'cell':CELL,'lift':[v for (i,j),y in sorted(lift.items()) for v in (i,j,y)]}
json.dump(out,open('public/data/bridges.json','w'),separators=(',',':'))
for k,rs in sorted(top.items()):
    for s0,h in rs:
        l=L[k]; S=s0+np.arange(len(h))*STEP; above=max(y-terrain(*l.interpolate(s).coords[0]) for s,y in zip(S,h))
        print(f"on a deck: {net['edges'][k]['n']:<34} edge {k:<5} {S[-1]-S[0]:5.0f} m long, up to {above:4.1f} m above the ground model{'  (real pavement)' if k in covered else ''}")
print('undecided runs, left on the ground:',[(net['edges'][k]['n'],round(s0)) for k,s0,h in open_])
print(f'{len(lift)} pavement cells lifted')
