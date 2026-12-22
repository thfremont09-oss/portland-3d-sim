# Parking lots and driveways. Run after streets.py, from the repo folder. Writes public/data/lots.json.
# Outlines: the city's paved-surface map, plus newer lots from OpenStreetMap. Space lines: found in the state's 2022 aerial photo.
# Where no painted lines can be seen, the rows are our guess and the page draws no lines there.
import json,math,os,sys,subprocess,collections as C
from multiprocessing import Pool
import numpy as np, shapely
from PIL import Image
from scipy.ndimage import map_coordinates,uniform_filter1d
from shapely.geometry import shape,Polygon,LineString,Point,box
from shapely.ops import unary_union
from shapely.strtree import STRtree
from pyproj import Transformer
city=json.load(open('public/data/city.json')); m=city['meta']; (LON0,LAT0),KX,KY=m['origin'],m['kx'],m['ky']
UTM=Transformer.from_crs(4326,26919,always_xy=True)
to=lambda g:shapely.transform(shape(g),lambda c:np.c_[(c[:,0]-LON0)*KX,-(c[:,1]-LAT0)*KY])
utm=lambda x,z:UTM.transform(np.asarray(x)/KX+LON0,LAT0-np.asarray(z)/KY)
two=lambda r:[(r[i]/10,r[i+1]/10) for i in range(0,len(r),2)]
flat=lambda g:[g] if g.geom_type=='Polygon' else [q for p in getattr(g,'geoms',[]) for q in flat(p)]
PX=.15; tiles={}
def photo(X,Y,gray=False):                                # colors of the aerial photo at UTM points
    out=np.zeros(X.shape if gray else X.shape+(3,),np.float32); I,J=(X//300).astype(int),(Y//300).astype(int)
    for i,j in {(a,b) for a,b in zip(I.ravel()[::97],J.ravel()[::97])}|{(I.flat[k],J.flat[k]) for k in(0,-1,I.shape[1]-1,-I.shape[1])}:
        k=(I==i)&(J==j)
        if not k.any(): continue
        if (i,j) not in tiles:
            f=f'raw/photo/{i}_{j}.jpg'
            if len(tiles)>6: tiles.clear()
            tiles[i,j]=np.asarray(Image.open(f).convert('RGB'),np.float32) if os.path.exists(f) else None
        t=tiles[i,j]
        if t is None: continue
        r=(300-(Y[k]-j*300))/PX-.5; c=(X[k]-i*300)/PX-.5
        if gray: out[k]=map_coordinates((t[...,0]+t[...,1])/2 if (i,j,0) not in tiles else tiles[i,j,0],[r,c],order=1,mode='nearest'); continue
        for b in range(3): out[k,b]=map_coordinates(t[...,b],[r,c],order=1,mode='nearest')
    return out
PITCH=np.arange(2.4,3.01,.05)
def view(g,deg):                                 # the photo turned so space lines run up the picture. u runs along a row, v along the lines
    a=math.radians(deg); V=np.array([math.cos(a),math.sin(a)]); Uu=np.array([-V[1],V[0]]); c=np.array(g.exterior.coords); pu,pv=c@Uu,c@V
    u=np.arange(pu.min()-1,pu.max()+1,PX); v=np.arange(pv.min()-1,pv.max()+1,PX); uu,vv=np.meshgrid(u,v); x=uu*Uu[0]+vv*V[0]; z=uu*Uu[1]+vv*V[1]
    return u,v,x,z,Uu,V
def ridge(G):                                    # thin bright lines, and nothing else: brighter than the ground on both sides
    s=3; L=np.roll(G,s,1); Rr=np.roll(G,-s,1); r=np.clip(np.minimum(G-L,G-Rr),-6,30); r[:,:s]=0; r[:,-s:]=0; return r
def scan(g,deg):
    u,v,x,z,Uu,V=view(g,deg)
    if len(u)<40 or len(v)<20: return None
    G=photo(*utm(x,z),gray=True); ins=shapely.contains_xy(GROW[id(g)],x,z); return u,v,x,z,Uu,V,np.where(ins,ridge(G),0)
GROW={}; WIN=int(3.9/PX); long=lambda r:uniform_filter1d(r,WIN,axis=0,mode='constant')
def slant(r,t,step=1):                                  # slide columns so a slanted row lies flat. t: metres along the line per metre along the row
    if not t: return r[::step]
    H,W=r.shape; return r[(np.arange(0,H,step)[:,None]+np.round(t*np.arange(W)).astype(int))%H,np.arange(W)]
def comb(R,pitches=PITCH):                                     # how strongly each spot looks like the middle of five evenly spaced lines
    best=np.full(R.shape,-9.,np.float32); bp=np.zeros(R.shape,np.float32)
    for p in pitches:
        n=p/PX; sh=lambda d:np.roll(R,-int(round(d*n)),1)
        T=np.stack([sh(k) for k in(-2,-1,0,1,2)]); teeth=(T.sum(0)-T.min(0))/4; gap=np.maximum.reduce([sum(sh(k+o) for k in(-2,-1,0,1))/4 for o in(.33,.5,.67)]); s=teeth-gap
        k=s>best; best[k]=s[k]; bp[k]=p
    return best,bp
def grow(r,u,i0,p,thr):                          # follow the row both ways from its best line, allowing lines hidden by shade or cars
    n=p/PX; at={0:i0}
    for d in(1,-1):
        pos=float(i0); miss=0; k=0
        while miss<4:
            k+=d; pos+=d*n; a=int(round(pos))
            if a<3 or a>=len(r)-3: break
            w=r[a-2:a+3]; j=int(w.argmax())
            if w[j]>thr: at[k]=a-2+j; pos=a-2+j; miss=0
            else: miss+=1
    return at
GONE=[(-44.2,838.8),(-39.7,842.2)]                # painted in the 2022 photo, but they'd block the garage doors of the Winter Street Townhomes, built since
def rows(g):
    g=g.buffer(0); GROW[id(g)]=G4=g.buffer(.4); shapely.prepare(G4); found=[]; S=[]
    for deg in range(0,180,3):
        q=scan(g,deg)
        if q is None: continue
        A=long(q[6])
        for t in(0,-.5,.5,-1,1): S.append((float(comb(slant(A,t,9),PITCH[::2])[0].max())*(1 if t==0 else .8),deg,t))
    S.sort(reverse=True); angles=[]; cand=[]
    for sc,deg,t in S:
        if sc<THR or len(angles)>=8: break
        if all(min(abs(deg-d)%180,180-abs(deg-d)%180)>4 or abs(t-e)>.3 for d,e in angles): angles.append((deg,t))
    for deg0,t0 in angles:                       # fine angle and slant
        best=(0,0,0)
        for d in(-2,-1,0,1,2):
            q=scan(g,(deg0+d)%180)
            if q is None: continue
            A=long(q[6])
            for t in((0,) if t0==0 else (t0-.3,t0-.2,t0-.1,t0,t0+.1,t0+.2)): best=max(best,(float(comb(slant(A,t,9),PITCH[::2])[0].max()),deg0+d,t))
        cand.append(best)
    for sc,deg,t in sorted(cand,reverse=True):   # then take rows one at a time, strongest first. tidy() settles rows that cross
        if sc<THR: continue
        u,v,x,z,Uu,V,raw=scan(g,deg%180); raw=raw.copy(); H=len(v); at_v=lambda i,c:(i+int(round(t*c)))
        r=slant(raw,t).copy(); R=long(r); b,p=comb(R[::3])
        for _ in range(150):
            i,j=np.unravel_index(b.argmax(),b.shape)
            top=float(b[i,j])
            if top<THR: break
            i*=3; pit=float(p[i//3,j]); a0=j+int(np.argmax(R[i,max(0,j-2):j+3]))-min(2,j); at=grow(R[i],u,a0,pit,THR*.8); ks=np.array(sorted(at)); us=np.array([u[at[k]] for k in ks])
            def wipe(a=i-6,e=i+7,c=j-15,g_=j+16): b[max(0,a//3):max(0,e//3+1),max(0,c):max(0,g_)]=-9
            if len(ks)<3 or (len(ks)<4 and top<THR*1.5): wipe(); continue
            pitch,u0=np.polyfit(ks,us,1); fit=abs(us-(pitch*ks+u0)).max()
            prof=uniform_filter1d(np.mean([r[:,np.clip(at[k]+np.arange(-1,2),0,len(u)-1)].max(1) for k in ks],0),5); lev=max(THR*.55,.4*np.percentile(prof[max(0,i-9):i+10],70)); lo=hi=i; gap=0
            while lo>0 and gap<5: lo-=1; gap=0 if prof[lo]>lev else gap+1
            lo+=gap; gap=0
            while hi<H-1 and gap<5: hi+=1; gap=0 if prof[hi]>lev else gap+1
            hi-=gap; L=(hi-lo)*PX; k0,k1=int(ks[0]),int(ks[-1]); c0,c1=[int(round((u0+pitch*k-u[0])/PX)) for k in(k0,k1)]; wrap=at_v(i,c0)//H
            P0=Uu*(u0+pitch*k0)+V*(v[0]+PX*(at_v(lo,c0)-wrap*H)); W=Uu*pitch+V*pitch*t; n=k1-k0
            solid_=float(np.median([(r[lo+3:hi-2,max(0,at[k]-2):at[k]+3].max(1)>2.5).mean() for k in ks])) if hi-lo>12 else 0   # paint is unbroken, car edges are patchy
            e=int(pitch/PX); R[max(0,lo-9):hi+10,max(0,c0-3):c1+4]=0; wipe(); wipe(lo-9,hi+10,c0-e,c1+e)
            if not 3.2<L<13 or fit>.9 or at_v(i,c1)//H!=wrap or n<2: continue
            d=[]                                 # white paint or yellow?
            for k in ks:
                q=P0+W*(k-k0); s_=np.linspace(.6,L-.6,12); X=q[0]+V[0]*s_; Z=q[1]+V[1]*s_; d.append((photo(*utm(X[None],Z[None]))-photo(*utm((X+Uu[0]*.9)[None],(Z+Uu[1]*.9)[None])))[0].mean(0))
            d=np.mean(d,0); found.append(dict(p=P0.tolist(),W=W.tolist(),V=V.tolist(),n=n,seen=len(ks),L=float(L),yellow=bool(d[2]<.62*(d[0]+d[1])/2),score=top,solid=solid_))
    return found
THR=3.2
def tidy(L,g):                                   # drop stray matches, give every space a normal length, and stop rows from overlapping
    ang=lambda r:math.degrees(math.atan2(r['V'][1],r['V'][0]))%180; mid=lambda r:np.array(r['p'])+np.array(r['W'])*r['n']/2; wide=lambda r:abs(r['W'][0]*r['V'][1]-r['W'][1]*r['V'][0])
    share=lambda r:r['seen']/(r['n']+1); L=[r for r in L if share(r)>=.6 and r['solid']>=.58]; strong=[r for r in L if r['seen']>=5 and r['score']>THR*1.6 and 2.35<wide(r)<3.1]; out=[]; used=[]; inside=g.buffer(.9); shapely.prepare(inside)
    for r in sorted(L,key=lambda r:-r['seen']*min(r['score'],15)*r['seen']/(r['n']+1)*min(r['L'],10.4)**.5):
        if not 2.35<wide(r)<3.1: continue
        if not any(q is r for q in strong):
            near=any(np.hypot(*(mid(q)-mid(r)))<50 and min(abs(ang(q)-ang(r)),180-abs(ang(q)-ang(r)))<5 for q in strong)
            if r['score']<THR*1.15 or (r['seen']<4 and (not near or share(r)<.75 or r['score']<THR*2 or r['solid']<.75)) or (not near and r['score']<THR*1.6): continue
        p,W,V=(np.array(r[k]) for k in('p','W','V')); c=r['L']/2
        for a,b,head in ([(c-5.2,c,1),(c,c+5.2,-1)] if r['L']>8.2 else [(c-2.6,c+2.6,0)]):
            run=[]
            for k in range(r['n']+1):
                fits=False
                if k<r['n']:
                    q=Polygon([tuple(p+W*x+V*y) for x,y in((k+.06,a+.2),(k+.94,a+.2),(k+.94,b-.2),(k+.06,b-.2))]); fits=inside.contains(q) and not any(q.intersects(t) and q.intersection(t).area>1.2 for t in used)
                if fits: run.append((k,q)); continue
                if len(run)>1: used+=[q for _,q in run]; out.append(dict(src=r,p=(p+W*run[0][0]+V*a).tolist(),W=r['W'],V=r['V'],n=len(run),depth=b-a,paint=2 if r['yellow'] else 1,head=head))
                run=[]
    return out,used
def guess(g):                                    # no lines to be seen: cars along the edges, where there is room to back out
    out=[]; used=[]; ring=np.array(g.exterior.simplify(.8).coords); inside=g.buffer(.25); shapely.prepare(inside)
    if not g.exterior.is_ccw: ring=ring[::-1]
    for i in sorted(range(len(ring)-1),key=lambda i:-np.hypot(*(ring[i+1]-ring[i]))):
        a,b=ring[i],ring[i+1]; L=np.hypot(*(b-a))
        if L<5.6 or len(used)>60: continue
        u=(b-a)/L; v=np.array([-u[1],u[0]]); n=int((L-.4)//2.75); s=(L-n*2.75)/2; run=[]; runs=[]
        for k in range(n+1):
            fits=False
            if k<n:
                B=lambda x0,x1,y0,y1:Polygon([tuple(a+u*x+v*y) for x,y in((x0,y0),(x1,y0),(x1,y1),(x0,y1))]); x=s+k*2.75; q=B(x+.1,x+2.65,.3,5.3); lane=B(x,x+2.75,5.3,10.3); fits=inside.contains(q) and g.intersection(lane).area>.8*lane.area and not any(q.intersects(t) or lane.intersects(t) for t in used)
            if fits: run.append((k,q))
            elif run: runs.append(run); run=[]
        for run in runs:
            used+=[q for _,q in run]; p=a+u*(s+run[0][0]*2.75)+v*.2; out.append(dict(p=p.tolist(),W=(u*2.75).tolist(),V=v.tolist(),n=len(run),depth=5.1,paint=0,head=0))
    return out
def work(a):
    i,wkb=a; g=shapely.from_wkb(wkb)
    try: L=rows(g)
    except Exception as e: return i,None,repr(e)
    return i,L,0
def build():
    net=json.load(open('public/data/net.json')); st=json.load(open('public/data/streets.json')); land=lambda n:[(to(f['geometry']).buffer(0),f['properties']['Layer']) for f in json.load(open(f'raw/{n}.geojson'))['features'] if f['geometry']]
    pen=unary_union([Polygon(two(r)).buffer(0) for r in city['pen']]).buffer(70); shapely.prepare(pen); F=[(g,l) for g,l in land('imperv') if pen.intersects(g)]
    B=unary_union([Polygon(two(b[0][0])).buffer(0) for b in city['buildings']]).buffer(.25); road=unary_union([Polygon(two(r)).buffer(.02) for _,r in st['road']]+[Polygon(two(r)).buffer(.02) for r in st['median']]); walk=unary_union([Polygon(two(r)).buffer(.02) for _,r in st['walk']])
    cov=set(st['covered']); rib=unary_union([LineString(two(e['p'])).buffer(e['w']/20+.3,cap_style='flat') for i,e in enumerate(net['edges']) if i not in cov]); cut=unary_union([B,road,walk,rib])
    lots=[(g,0 if 'Paved' in l else 1) for g,l in F if l.startswith('Parking')]; U=unary_union([g for g,_ in lots]); extra=0
    for e in json.load(open('raw/osm_parking.json'))['elements']:                # lots built since the city drew its map
        t=e['tags']
        if t.get('amenity')!='parking' or e['type']!='way' or len(e['geometry'])<4 or t.get('parking') in('multi-storey','underground','street_side'): continue
        g=to(dict(type='Polygon',coordinates=[[(q['lon'],q['lat']) for q in e['geometry']]])).buffer(0)
        if pen.intersects(g) and g.intersection(U).area<.3*g.area: lots.append((g.difference(U),1 if t.get('surface') in('dirt','unpaved','compacted','gravel') else 0)); extra+=1
    return F,lots,cut,extra,pen
R=lambda c:[int(round(v*10)) for p in c for v in p[:2]]
def solid(p,tol=.15):                            # the page draws shapes without holes: cut through any hole
    o=[]
    for q in flat(p.simplify(tol).buffer(0)):
        big=[h for h in q.interiors if Polygon(h).area>5]; q=Polygon(q.exterior,big)
        if not big: o.append(q); continue
        x0,y0,x1,y1=q.bounds; xs=[x0-1]+sorted(Polygon(h).centroid.x for h in big)+[x1+1]
        for a,b in zip(xs,xs[1:]): o+=[Polygon(r.exterior) for r in flat(q.intersection(box(a,y0-1,b,y1+1))) if r.area>.5]
    return o
def grass(g):                                    # share of a lot that looks green in the photo
    x0,z0,x1,z1=g.bounds; gx,gz=np.meshgrid(np.arange(x0,x1,.8),np.arange(z0,z1,.8)); k=shapely.contains_xy(g,gx,gz)
    if not k.any(): return 0
    c=photo(*utm(gx,gz))[k]; return float((c[:,1]-(c[:,0]+c[:,2])/2>9).mean())
def fetch_photo():                               # the state's 2022 photo, in 300 m squares, only where there are lots
    import pip._vendor.certifi as cert
    lots=build()[1]; need=set()
    for g,_ in lots:
        a,b,c,d=g.buffer(8).bounds; X,Y=utm([a,a,c,c],[b,d,b,d])
        need|={(i,j) for i in range(int(min(X)//300),int(max(X)//300)+1) for j in range(int(min(Y)//300),int(max(Y)//300)+1)}
    os.makedirs('raw/photo',exist_ok=True)
    for i,j in sorted(need):
        f=f'raw/photo/{i}_{j}.jpg'
        if not os.path.exists(f): subprocess.run(['curl','-sS','--retry','3','-o',f,f'https://gis.maine.gov/image/rest/services/Coastal/orthoCoastalCascoBay2022/ImageServer/exportImage?bbox={i*300},{j*300},{i*300+300},{j*300+300}&bboxSR=26919&imageSR=26919&size=2000,2000&format=jpg&compressionQuality=92&f=image'],check=True)
if __name__=='__main__':
    if not os.path.exists('raw/osm_parking.json'): subprocess.run(['curl','-sS','-A','portland-twin/0.1','--data-urlencode','data=[out:json][timeout:90][bbox:43.6366,-70.2949,43.6800,-70.2325];way["amenity"="parking"];out geom;','-o','raw/osm_parking.json','https://overpass-api.de/api/interpreter'],check=True)
    fetch_photo(); F,lots,cut,extra,pen=build(); out=dict(ground=[],rows=[]); smooth=lambda g:g.buffer(.3).buffer(-.6).buffer(.3)
    paved=unary_union([g for g,k in lots if k==0]).difference(cut); gravel=unary_union([g for g,k in lots if k]).difference(cut).difference(paved); pieces=[]; gone=0
    for k,U in((0,paved),(1,gravel)):
        for g in flat(smooth(U)):
            if g.area<40: continue
            if grass(g)>.75: gone+=1; continue
            pieces.append((k,g))
    jobs=[]                                      # big lots are searched in parts
    for i,(k,g) in enumerate(pieces):
        a,b,c,d=g.bounds; n=110 if g.area>9000 or max(c-a,d-b)>150 else 1e6
        for x in np.arange(a,c,n):
            for z in np.arange(b,d,n): jobs+=[(i,q) for q in flat(g.intersection(box(x,z,x+n,z+n))) if q.area>35]
    cache='raw/lot_rows.json'; raw=json.load(open(cache)) if os.path.exists(cache) and '--again' not in sys.argv else None
    if not raw or len(raw)!=len(jobs):
        raw=[None]*len(jobs); fail=0; done=0
        with Pool(8) as P:
            for j,L,err in P.imap_unordered(work,sorted(((j,shapely.to_wkb(q)) for j,(_,q) in enumerate(jobs)),key=lambda a:-len(a[1])),chunksize=1):
                raw[j]=L or []; fail+=bool(err); done+=1
                if err: print('failed',j,err,flush=True)
                if done%200==0: print(done,'of',len(jobs),flush=True)
        json.dump(raw,open(cache,'w'))
    by=C.defaultdict(list); stat=C.Counter()
    for (i,_),L in zip(jobs,raw): by[i]+=L
    core=unary_union([Polygon(two(r)).buffer(0) for r in city['pen']]); shapely.prepare(core); near=STRtree([Polygon(two(b[0][0])).buffer(0) for b in city['buildings']]); lone=0
    for i,(k,g) in enumerate(pieces):
        if not core.contains(g.centroid) and not len(near.query(g,predicate='dwithin',distance=30)): lone+=1; pieces[i]=None; continue   # off the peninsula, where the page has no buildings
        L,_=tidy(by[i],g) if by[i] else ([],[]); how='photo'
        if not L and g.area<2500: L=guess(g); how='guess' if L else 'none'
        elif not L: how='open'
        stat[how]+=1; stat['spaces '+how]+=sum(r['n'] for r in L); out['ground']+=[[k,R(q.exterior.coords[:-1])] for q in solid(g)]
        for r in L:
            if any(math.dist(r['p'],q)<1 for q in GONE): continue
            out['rows'].append([r['paint'],*(int(round(v*10)) for v in r['p']),*(int(round(v*100)) for v in r['W']),int(round(math.degrees(math.atan2(r['V'][1],r['V'][0]))*10)),r['n'],int(round(r['depth']*10)),r['head']])
    pieces=[p for p in pieces if p]; allp=unary_union([g for _,g in pieces]).buffer(.05); rest=lambda *w:unary_union([g for g,l in F if l in w]).difference(cut).difference(allp)
    drive=rest('Driveway Paved','Alley','Pavement'); gdrive=rest('Driveway Gravel','Alley Unpaved').difference(drive); lane=rest('Road').difference(drive).buffer(-1.1).buffer(1.1)
    for k,U in((2,drive),(3,gdrive),(4,lane)):
        for g in flat(smooth(U)):
            if g.area>6 and pen.intersects(g): out['ground']+=[[k,R(q.exterior.coords[:-1])] for q in solid(g,.2)]
    json.dump(out,open('public/data/lots.json','w'),separators=(',',':'))
    print('lots',len(pieces),'added from OpenStreetMap',extra,'now grass, left out',gone,'off the map',lone,dict(stat)); print('rows',len(out['rows']),'shapes',C.Counter(g[0] for g in out['ground']),'KB',os.path.getsize('public/data/lots.json')//1024)
