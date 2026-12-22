# Real building heights and roof shapes from the USGS 2020 laser scan (ME_SouthCoastal_2020_A20).
# Run after export.py. Needs raw/lidar/*.laz (see CLAUDE.md) and: pip install -r scripts/requirements.txt
# Writes public/data/roofs.json. Each building becomes one or more roof pieces; each piece is a flat or tilted polygon with a real elevation.
# Half of the laser points shape the roof. The other half only score it, so the reported error is a fair test.
import json,glob,math,sys,collections as C
import numpy as np, laspy
from pyproj import Transformer
from shapely.geometry import Polygon,MultiPolygon,box,LineString,Point
from shapely.ops import unary_union,polygonize
from shapely.strtree import STRtree
from shapely import points as shp_points
import multiprocessing as mp
from shapely import contains_xy,affinity
from scipy.spatial import cKDTree
from scipy import ndimage as nd
FT=3.28084
city=json.load(open('public/data/city.json')); lots=json.load(open('public/data/parcels.json')); m=city['meta']; (LON0,LAT0),KX,KY=m['origin'],m['kx'],m['ky']
fwd=Transformer.from_crs('EPSG:26919','EPSG:4269',always_xy=True); back=Transformer.from_crs('EPSG:4269','EPSG:26919',always_xy=True)
SKIP=[f for f in json.load(open('scripts/known_buildings.json')) if f.get('skip')]     # the scan saw something else on this spot
# ---------- points
parts=[];boxes=[]
for f in sorted(glob.glob('raw/lidar/*.laz')):
    p=laspy.read(f); ok=np.isin(p.classification,(1,2)); h=p.header; boxes.append((*h.mins[:2],*h.maxs[:2]))
    lon,lat=fwd.transform(np.asarray(p.x)[ok],np.asarray(p.y)[ok]); parts.append(np.c_[(lon-LON0)*KX,-(lat-LAT0)*KY,np.asarray(p.z)[ok],np.asarray(p.classification)[ok]==2,np.asarray(p.number_of_returns)[ok]==1,np.asarray(p.return_number)[ok]==np.asarray(p.number_of_returns)[ok]])
PT=np.concatenate(parts); CELL=10.; key=(np.floor(PT[:,0]/CELL).astype(np.int64)+5000)*20000+np.floor(PT[:,1]/CELL).astype(np.int64)+5000; o=np.argsort(key,kind='stable'); PT=PT[o]; key=key[o]
def near(x0,y0,x1,y1):
    out=[]
    for i in range(int(x0//CELL),int(x1//CELL)+1):
        r=(i+5000)*20000+5000; a=np.searchsorted(key,r+int(y0//CELL)); b=np.searchsorted(key,r+int(y1//CELL),side='right'); out.append(PT[a:b])
    return np.concatenate(out)
def covered(b):
    e,n=back.transform(np.array([b[0]-6,b[2]+6])/KX+LON0,-np.array([b[1]-6,b[3]+6])/KY+LAT0)
    return all(any(a+1<x<c-1 and b_+1<y<d-1 for a,b_,c,d in boxes) for x in e for y in n)
# ---------- shapes
def polys(g,least=1.): 
    if g.is_empty: return []
    return [g] if g.geom_type=='Polygon' and g.area>=least else [q for p in getattr(g,'geoms',[]) for q in polys(p,least)]
def heading(g):                                  # direction most of the walls run in
    c=np.array(g.exterior.coords); d=np.diff(c,axis=0); L=np.hypot(*d.T); a=np.degrees(np.arctan2(d[:,1],d[:,0]))%90; h=np.zeros(90)
    for k,l in zip(a,L): h[int(k)%90]+=l; h[(int(k)+1)%90]+=l*.5; h[(int(k)-1)%90]+=l*.5
    return float(np.argmax(h))
def fit(P): A=np.c_[P[:,:2],np.ones(len(P))]; return np.linalg.lstsq(A,P[:,2],rcond=None)[0]
def planes(P,rng,tol=.16,most=7,share=.05,tries=110):                # peel off flat pieces of roof, largest first
    left=np.ones(len(P),bool); out=[]; least=max(10,share*len(P))
    while left.sum()>=least and len(out)<most:
        Q=P[left]; t=cKDTree(Q[:,:2]); best=None
        for _ in range(tries):
            q=Q[rng.integers(len(Q))]; nb=t.query_ball_point(q[:2],2.6)
            if len(nb)<7: continue
            k=fit(Q[nb]-[*q[:2],0]); 
            if math.hypot(*k[:2])>2.4: continue
            r=np.abs((Q[:,:2]-q[:2])@k[:2]+k[2]-Q[:,2])<tol; s=int(r.sum())
            if best is None or s>best[0]: best=(s,r)
        if best is None or best[0]<least: break
        k=fit(Q[best[1]]); r=np.abs(Q[:,:2]@k[:2]+k[2]-Q[:,2])<tol*1.3; out.append((int(r.sum()),k)); w=np.flatnonzero(left); left[w[r]]=False
    return out
def err(z,s): return float(np.minimum(np.abs(z-s),3).mean())
def tent(P,pl):                                  # gable, hip, mansard: the lowest of several planes at every spot
    if len(pl)<2: return None
    Z=np.array([P[:,:2]@k[:2]+k[2] for _,k in pl]); use=[]; best=9.
    while len(use)<6:
        c=[(err(Z[use+[i]].min(0),P[:,2]),i) for i in range(len(pl)) if i not in use]
        if len(use)==0: c=[(min(err(np.minimum(Z[i],Z[j]),P[:,2]) for j in range(len(pl)) if j!=i),i) for _,i in c]
        if not c: break
        e,i=min(c)
        if len(use)>=2 and e>best-.025: break
        use.append(i); best=e if len(use)>1 else 9.
    for _ in range(3):                           # refit each plane on the spots where it is the roof
        Z=np.array([P[:,:2]@pl[i][1][:2]+pl[i][1][2] for i in use]); w=Z.argmin(0); new=[]
        for n,i in enumerate(use):
            s=(w==n)&(np.abs(Z[n]-P[:,2])<.6); new.append((int(s.sum()),fit(P[s]) if s.sum()>12 else pl[i][1]))
        pl=new; use=list(range(len(pl)))
    return [k for _,k in pl]
def tent_pieces(g,ks):
    out=[]; B=max(g.bounds[2]-g.bounds[0],g.bounds[3]-g.bounds[1])*4+50; cx,cy=g.centroid.coords[0]
    for i,k in enumerate(ks):
        q=g
        for j,l in enumerate(ks):
            if i==j: continue
            a,b=k[0]-l[0],k[1]-l[1]; c=k[2]-l[2]+a*cx+b*cy; n=math.hypot(a,b)
            if n<1e-6:
                if c>0: q=Polygon()
                continue
            ux,uy=a/n,b/n; d=-c/n; px,py=cx+ux*d,cy+uy*d      # keep the side where plane i is the lower one
            q=q.intersection(Polygon([(px-uy*B,py+ux*B),(px+uy*B,py-ux*B),(px+uy*B-ux*B*2,py-ux*B-uy*B*2),(px-uy*B-ux*B*2,py+ux*B-uy*B*2)]))
            if q.is_empty: break
        out+=[(p,k) for p in polys(q,.6)]
    return out
def steps(P,g,ang):                              # flat roofs at several levels, cut along the building's own direction
    c=g.centroid; co,si=math.cos(math.radians(-ang)),math.sin(math.radians(-ang)); X=(P[:,0]-c.x)*co-(P[:,1]-c.y)*si; Y=(P[:,0]-c.x)*si+(P[:,1]-c.y)*co
    S=1.; x0,y0=X.min()-5,Y.min()-5; i=((X-x0)/S).astype(int); j=((Y-y0)/S).astype(int); W,H=i.max()+6,j.max()+6; G=np.full((H,W),np.nan)
    f=j*W+i; o=np.lexsort((P[:,2],f)); fs=f[o]; st=np.r_[0,np.flatnonzero(np.diff(fs))+1]; n=np.diff(np.r_[st,len(fs)]); G[fs[st]//W,fs[st]%W]=P[o,2][st+n//2]
    miss=np.isnan(G)
    if miss.all(): return None
    G=G[tuple(nd.distance_transform_edt(miss,return_distances=False,return_indices=True))]; G=nd.median_filter(G,3)
    v=np.sort(G[~miss]); lv=[]; a=0                           # split where heights jump
    hist,ed=np.histogram(v,bins=np.arange(v[0]-.25,v[-1]+.75,.5))
    if len(hist)<3: return None
    sm=np.convolve(hist,[.25,.5,.25],'same'); pk=[q for q in range(len(sm)) if sm[q]>=max(4,.02*len(v)) and sm[q]==sm[max(0,q-2):q+3].max()]
    for q in pk:
        z=(ed[q]+ed[q+1])/2
        if lv and z-lv[-1][0]<1.6: 
            if sm[q]>lv[-1][1]: lv[-1]=(z,sm[q])
        else: lv.append((z,sm[q]))
    if not lv: return None
    Lz=np.array([z for z,_ in lv]); lab=np.abs(G[...,None]-Lz).argmin(-1); out=[]; low=0
    main=[(lab==q)&~miss for q in range(len(Lz))]; Lz=np.array([np.median(G[w]) if w.any() else z for w,z in zip(main,Lz)])
    out.append((None,float(Lz[0]),g))
    for q in range(1,len(Lz)):                                # everything at least this high
        w=nd.binary_opening(lab>=q,np.ones((2,2))); t,n=nd.label(w)
        for r in range(1,n+1):
            jj,ii=np.nonzero(t==r)
            if (~miss[jj,ii]).sum()<max(7,.015*g.area): continue
            u=unary_union([box(x0+a_*S-.02,y0+b_*S-.02,x0+(a_+1)*S+.02,y0+(b_+1)*S+.02) for a_,b_ in zip(ii,jj)]).buffer(1.05,join_style=2).buffer(-2.1,join_style=2).buffer(1.05,join_style=2)
            if u.is_empty: continue
            u=affinity.translate(affinity.rotate(u.simplify(.9),ang,origin=(0,0)),c.x,c.y).buffer(0)
            rest=g.difference(u); slim=unary_union([p for p in polys(rest,.01) if p.buffer(-.9).is_empty]); u=u.union(slim.buffer(.02)).intersection(g)   # no slivers along the walls
            for p in polys(u.buffer(0),6): out.append((q,float(Lz[q]),p))
    return out
def tidy(k,c,ang):                               # make roofs square with the house: level the nearly flat, turn slopes to face a wall
    k=np.array(k,float); z=k[:2]@c+k[2]; s=math.hypot(*k[:2])
    if s<.07: k[:2]=0
    else:
        a=math.degrees(math.atan2(k[1],k[0])); t=round((a-ang)/90)*90+ang
        if abs((a-t+180)%360-180)<11: t=math.radians(t); k[:2]=[s*math.cos(t),s*math.sin(t)]
    k[2]=z-k[:2]@c; return k
def mosaic(P,g,ang,rng):
    # Detailed roofs. Find every separate surface, draw all the lines where the roof could change (ridges, valleys, the
    # sides of each surface, and the house's own inside corners), cut the outline along them, then give each bit its best surface.
    pl=planes(P,rng,tol=.14,most=14,share=.022,tries=160)
    if not pl: return None
    S=[];R=[]; left=np.ones(len(P),bool)
    for _,k in pl:
        w=np.flatnonzero(left&(np.abs(P[:,:2]@k[:2]+k[2]-P[:,2])<.2)); 
        if len(w)<9: continue
        t=cKDTree(P[w,:2]); seen=np.full(len(w),-1); n=0                  # one surface per connected patch
        for i in range(len(w)):
            if seen[i]<0:
                todo=[i]; seen[i]=n
                while todo:
                    for j in t.query_ball_point(P[w[todo.pop()],:2],1.7):
                        if seen[j]<0: seen[j]=n; todo.append(j)
                n+=1
        for q in range(n):
            v=w[seen==q]
            if len(v)<max(9,.012*len(P)): continue
            c=P[v,:2].mean(0); k2=tidy(fit(P[v]),c,ang); S.append(k2); R.append(P[v]); left[v]=False
    if not S: return None
    keep=[]
    for i in np.argsort([-len(v) for v in R]):                           # drop repeats of the same plane
        if not any(np.abs(R[i][:,:2]@S[j][:2]+S[j][2]-R[i][:,2]).mean()<.13 for j in keep): keep.append(i)
    S=[S[i] for i in keep]; R=[R[i] for i in keep]; n=len(S); B=math.hypot(g.bounds[2]-g.bounds[0],g.bounds[3]-g.bounds[1])+4; L=[]
    def add(p,d,w,gap=.45):
        d=np.array(d)/math.hypot(*d); p=np.array(p)
        for q,e,_ in L:
            if abs(d[0]*e[1]-d[1]*e[0])<.07 and abs((p-q)@[-e[1],e[0]])<gap: return
        L.append((p,d,w))
    c=np.array(g.exterior.coords)[:-1]; c=c if g.exterior.is_ccw else c[::-1]; m_=len(c)
    for i in range(m_):                                                 # inside corners: where an ell or porch meets the house
        a,b,d=c[i-1],c[i],c[(i+1)%m_]; u,v=b-a,d-b
        if u[0]*v[1]-u[1]*v[0]<-.05*math.hypot(*u)*math.hypot(*v):
            if math.hypot(*u)>1: add(b,u,3)
            if math.hypot(*v)>1: add(b,v,3)
    for i in range(n):
        t=cKDTree(R[i][:,:2])
        for j in range(i):
            a=S[i]-S[j]; h=math.hypot(a[0],a[1])
            if h<.12: continue
            d,_=t.query(R[j][:,:2]); near_=R[j][d<2.2]
            if len(near_)<3: continue
            q=near_[:,:2].mean(0); q=q-a[:2]*(a[:2]@q+a[2])/h**2
            if math.hypot(*(q-near_[:,:2].mean(0)))<2.5: add(q,(-a[1],a[0]),2,.25)
    co,si=math.cos(math.radians(ang)),math.sin(math.radians(ang)); ax=(np.array([co,si]),np.array([-si,co])); walls=[LineString([a,b]) for a,b in zip(c,np.roll(c,-1,0))]
    for i in range(n):                                                  # the sides of each surface
        for e,f_ in (ax,ax[::-1]):
            t=R[i][:,:2]@e; lo,hi=np.percentile(t,[2,98]); mid=R[i][:,:2].mean(0)
            for v in (lo-.25,hi+.25):
                p=mid+e*(v-mid@e)
                if g.exterior.distance(Point(p))<.6 and not g.buffer(-.6).contains(Point(p)): continue
                add(p,f_,1,.6)
    L.sort(key=lambda l:-l[2]); L=L[:30]
    cells=[q for q in polygonize(unary_union([g.boundary]+[LineString([p-d*B,p+d*B]).intersection(g) for p,d,_ in L])) if g.contains(q.representative_point())]
    if not cells or len(cells)>400: return None
    tr=STRtree(cells); ci,_=None,None; a,b=tr.query(shp_points(P[:,:2]),predicate='intersects'); at=np.full(len(P),-1); at[a]=b; ok=at>=0
    Z=np.abs(np.stack([P[:,:2]@k[:2]+k[2] for k in S])-P[:,2]).clip(max=1.5); D=np.zeros((len(cells),n)); np.add.at(D,at[ok],Z[:,ok].T)
    edges=C.defaultdict(list)
    for i,q in enumerate(cells):
        for r_ in [q.exterior,*q.interiors]:
            e=np.round(np.array(r_.coords),4)
            for u,v in zip(e[:-1],e[1:]): edges[tuple(sorted((tuple(u),tuple(v))))].append(i)
    nb=C.defaultdict(list); dens=len(P)/g.area
    for (u,v),w in edges.items():
        if len(w)==2 and w[0]!=w[1]:
            u,v=np.array(u),np.array(v); l=math.hypot(*(v-u)); za=np.array([[k[:2]@u+k[2],k[:2]@v+k[2]] for k in S]); gap=np.abs(za[:,None]-za[None]).mean(-1).clip(max=1.); pen=dens*l*(.10+.16*gap); np.fill_diagonal(pen,0); nb[w[0]].append((w[1],pen)); nb[w[1]].append((w[0],pen))
    lab=D.argmin(1); cnt=np.bincount(at[ok],minlength=len(cells)); big=np.argsort(-cnt)
    def local(group,now):
        e=D[group].sum(0).copy(); s_=set(group)
        for i in group:
            for j,pen in nb[i]:
                if j not in s_: e+=pen[:,now[j]]
        return e
    for _ in range(12):
        ch=0
        for i in big[::-1]:
            e=local([i],lab); q=int(e.argmin())
            if q!=lab[i] and e[q]<e[lab[i]]-1e-9: lab[i]=q; ch+=1
        seen=set()                                                      # also try repainting whole patches at once
        for i in range(len(cells)):
            if i in seen: continue
            grp=[i]; seen.add(i); todo=[i]
            while todo:
                for j,_p in nb[todo.pop()]:
                    if j not in seen and lab[j]==lab[i]: seen.add(j); grp.append(j); todo.append(j)
            e=local(grp,lab); ar=sum(cells[j].area for j in grp)
            if ar<1.6: e=e.copy(); e[lab[i]]+=1e6                       # too small to be a real part of the roof
            q=int(e.argmin())
            if q!=lab[i]:
                around={lab[j] for k_ in grp for j,_p in nb[k_] if j not in grp}
                if ar<1.6 and around: q=min(around,key=lambda o_:e[o_])
                lab[grp]=q; ch+=1
        if not ch: break
    out=[]
    for q in sorted(set(lab.tolist())):
        u=unary_union([cells[i] for i in np.flatnonzero(lab==q)]); w=np.flatnonzero(ok&(lab[at]==q)); w=w[np.abs(P[w,:2]@S[q][:2]+S[q][2]-P[w,2])<.35]
        k=S[q]
        for p in polys(u.buffer(0),.2): out.append((p,k))
    return out
def with_slopes(st,A,rng):                       # a stepped roof whose parts may themselves be pitched
    pc=[]; tops=[p for q,_,p in st if q is not None]
    for n,(q,z,p) in enumerate(st):
        higher=unary_union([o for m_,(r,h,o) in enumerate(st) if m_!=n and h>z+.1 and o.intersects(p)]) if len(st)>1 else Polygon(); own=p.difference(higher.buffer(.6)) if not higher.is_empty else p
        flat=[(p,np.array([0,0,z]),q,p)]
        I=A[contains_xy(own.buffer(-.4),A[:,0],A[:,1])] if own.area>35 else A[:0]
        if len(I)>=40:
            z0=float(np.median(I[:,2])); flat=[(p,np.array([0,0,z0]),q,p)]; e0=err(z0,I[:,2]); ks=tent(I,planes(I,rng)) if e0>.35 else None
            if ks is not None:
                t=tent_pieces(p,ks)
                if t and sum(a.area for a,_ in t)>.97*p.area:
                    hs=[(np.array(a.exterior.coords)@k[:2]+k[2]) for a,k in t]
                    if max(h.max() for h in hs)<I[:,2].max()+1.2 and min(h.min() for h in hs)>I[:,2].min()-2.5 and err(z_of(t,I[:,:2]),I[:,2])<.6*e0: flat=[(a,k,q,p) for a,k in t]
        pc+=flat
    return pc
def tower(Q,g,roof,base):                        # a clock tower or spire: x, z, half width, top of the shaft, tip, direction
    if g.area<200 or roof-base<8: return None
    H=Q[(Q[:,3]==0)&contains_xy(g.buffer(-.4),Q[:,0],Q[:,1])&(Q[:,2]>roof+3)]
    if len(H)<12: return None
    t=cKDTree(H[:,:2]); lab=np.full(len(H),-1); n=0
    for i in range(len(H)):
        if lab[i]<0:
            todo=[i]; lab[i]=n
            while todo:
                for j in t.query_ball_point(H[todo.pop(),:2],2.2):
                    if lab[j]<0: lab[j]=n; todo.append(j)
            n+=1
    H=max((H[lab==k] for k in range(n)),key=lambda h:h[:,2].max()-roof+min(len(h),60)/20); tip=float(H[:,2].max())
    if len(H)<12 or tip-roof<6 or np.ptp(H[:,0])>17 or np.ptp(H[:,1])>17: return None
    c=(H[:,:2].min(0)+H[:,:2].max(0))/2; d=np.abs(H[:,:2]-c).max(1); low=H[:,2]<roof+3+.35*(tip-roof-3); w=float(np.percentile(d[low],90)) if low.sum()>5 else float(np.percentile(d,90))
    if not 1.2<w<5.4 or (H[:,4]>0).mean()<.5: return None     # flagpole, next-door building, or a tree: leaves give scattered hits, masonry gives solid ones
    shaft=roof+3
    for z in np.arange(roof+3,tip,1.5):
        q=d[(H[:,2]>=z)&(H[:,2]<z+3)]
        if len(q)>2 and np.percentile(q,90)<.62*w: break
        shaft=z+1.5
    return [float(c[0]),float(c[1]),w,float(min(shaft,tip-.5)),tip,float((H[:,4]>0).mean())]
def z_of(pieces,xy):
    z=np.full(len(xy),-1e9)
    for p,k in pieces: w=contains_xy(p.buffer(.01),xy[:,0],xy[:,1]); z[w]=np.maximum(z[w],xy[w]@k[:2]+k[2])
    return z
def old_surface(b,xy,mid):                       # what the model drew before
    h=b[4]/10; top=mid+h
    if not b[7]: return np.full(len(xy),top)
    R=np.array(b[7]).reshape(4,2)/10; hw=math.dist(R[2],R[1])/2; rise=min(3.4,hw*.85); eave=top-rise*.75; u=(R[2]-R[1])/(2*hw); d=np.abs((xy-(R[0]+R[3])/2)@u); return eave+rise*np.clip(1-d/hw,0,1)
# ---------- one building at a time
def sane(pc,g,I,base):                           # no spikes: a surface may not shoot past the points it came from
    out=[]
    for p,k in pc:
        w=contains_xy(p.buffer(.3),I[:,0],I[:,1]); z=np.array(p.exterior.coords)@k[:2]+k[2]; lo,hi=(I[w,2].min(),I[w,2].max()) if w.sum()>3 else (I[:,2].min(),I[:,2].max())
        if z.max()>hi+1.1 or z.min()<max(lo-1.6,base+1.2): k=np.array([0,0,float(np.median(I[w,2])) if w.sum()>3 else float(np.clip(np.median(z),lo,hi))])
        out.append((p,k))
    return out
def ways(A,T,g,ang,rng,base,only=None):          # every way of drawing this roof, with its error on points it hasn't seen
    o=[]; e=lambda pc:err(z_of(pc,T[:,:2]),T[:,2])
    flat=[(g,np.array([0,0,float(np.median(A[:,2]))]))]
    if only in(None,'flat'): o.append((e(flat),'flat',flat,None))
    hi=A[:,2].max()
    if only in(None,'pitched') and g.area<2600:
        ks=tent(A,planes(A,rng))
        if ks is not None:
            pc=tent_pieces(g,[tidy(k,np.array(g.centroid.coords[0]),ang) for k in ks]); z=[np.array(p.exterior.coords)@k[:2]+k[2] for p,k in pc]
            if pc and sum(p.area for p,_ in pc)>.97*g.area and max(v.max() for v in z)<hi+1 and min(v.min() for v in z)>base+1.2: o.append((e(pc)+.02,'pitched',pc,None))
    if only in(None,'detailed') and g.area<1100:
        pc=mosaic(A,g,ang,rng)
        if pc and sum(p.area for p,_ in pc)>.97*g.area: pc=sane(pc,g,A,base); o.append((e(pc)+.015+.002*len(pc),'detailed',pc,None))
    if only in(None,'stepped') and g.area>45:
        st=steps(A,g,ang)
        if st and len(st)>1: own=with_slopes(st,A,rng); pc=[(p,k) for p,k,_,_ in own]; o.append((e(pc)+(.06 if g.area>=1100 else .12),'stepped',pc,(own,st[0][1])))
    return sorted(o,key=lambda t:t[0])
def walls_for(pc,g):                             # which edges need a wall: the outside, and wherever this surface stands above its neighbour
    tr=STRtree([p for p,_ in pc]); out=[]
    def flags(i,c):
        p,k=pc[i]; fl=[]
        for a in range(len(c)):
            u,v=c[a],c[(a+1)%len(c)]; d=v-u; l=math.hypot(*d); w=0
            if l<.02: fl.append(0); continue
            for t in (.12,.5,.88):
                q=u+d*t; hit=False
                for side in (1,-1):
                    e=q+np.array([d[1],-d[0]])/l*.07*side
                    if p.contains(Point(e)): continue
                    for j in tr.query(Point(e),predicate='intersects'):
                        if j!=i: hit=True; w|=int(q@k[:2]+k[2]>q@pc[j][1][:2]+pc[j][1][2]+.1)
                if not hit: w=1
                if w: break
            fl.append(w)
        return fl
    return flags
def leaves(Q,up):                                # hits on a tree over the roof: most pulses nearby split, and some got through to something much lower
    U=Q[up]; t=cKDTree(U[:,:2]); out=np.zeros(len(Q),bool); w=np.flatnonzero(up)
    out[w]=[(U[n,4]==0).mean()>.3 and z-U[n,2].min()>1.8 for z,n in zip(U[:,2],t.query_ball_point(U[:,:2],1.2))]
    return out
def one(bi):
    b=city['buildings'][bi]; rs=[[(r[i]/10,r[i+1]/10) for i in range(0,len(r),2)] for r in b[0]]; g=Polygon(rs[0],rs[1:]).buffer(0)
    if g.geom_type!='Polygon' or not covered(g.bounds): return bi,None,None,None
    if any(f['lot']==lots[b[1]][1] and abs(f['m2']-g.area)<.04*g.area for f in SKIP if b[1]>=0): return bi,'newer than the scan, or too few points',None,None
    lot=lots[b[1]] if b[1]>=0 else None; rng=np.random.default_rng(bi); Q=near(g.bounds[0]-6,g.bounds[1]-6,g.bounds[2]+6,g.bounds[3]+6); xy=Q[:,:2]; ground=Q[:,3]>0
    ring=g.buffer(6).difference(g.buffer(.8)); gr=Q[ground&contains_xy(ring,xy[:,0],xy[:,1]),2]; inside=contains_xy(g.buffer(-.25) if g.area>30 else g,xy[:,0],xy[:,1])
    if len(gr)<6: return bi,'no ground nearby',None,None
    base=float(np.median(gr)); up=inside&~ground&(Q[:,2]>base+1.7); solid=up&(Q[:,4]>0); low=int((inside&ground).sum())
    if solid.sum()<14 or low>.45*(low+up.sum()) or (lot and lot[7]>2020): return bi,'newer than the scan, or too few points',None,None
    leafy=solid.sum()<.45*up.sum()
    if leafy: solid=up&(Q[:,5]>0)                # under trees: the last echo is the one that reached the roof
    if (Q[up,4]==0).mean()>.1:
        solid&=~leaves(Q,up); last=inside&(Q[:,5]>0)
        if (Q[last,2]<=base+1.7).mean()>.45: return bi,'hidden by trees',None,None     # only leaves are up there
    if solid.sum()<14: return bi,'hidden by trees',None,None
    P=Q[solid][:,:3]; lo,hi=np.percentile(P[:,2],[.5,99.7]); P=P[(P[:,2]>=lo-.2)&(P[:,2]<=hi+.3)]
    if len(P)>9000: P=P[rng.permutation(len(P))[:9000]]
    w=rng.permutation(len(P)); A,T=P[w[::2]],P[w[1::2]]; ang=heading(g)
    if len(A)<24: A=P
    opt=ways(A,T,g,ang,rng,base); pick=opt[0]; f=[q for q in opt if q[1]=='flat'][0]
    if f[0]<pick[0]+.06: pick=f                  # keep it simple unless the detail clearly helps
    z=z_of(pick[2],T[:,:2]); e_new=np.abs(z-T[:,2])
    if leafy and (e_new<.5).mean()<.5: return bi,'hidden by trees',None,None
    mid=(b[2]+b[3])/20; e_old=np.abs(old_surface(b,T[:,:2],mid)-T[:,2]); kind=pick[1]
    score=(bi,kind,g.area,float(np.median(e_old)),float(np.median(e_new)),float((e_old<.91).mean()),float((e_new<.91).mean()),float((e_new<.3).mean()),bool(b[7]) or g.area<450)
    full=ways(P,P,g,ang,rng,base,only=kind); best=full[0] if full and err(z_of(full[0][2],P[:,:2]),P[:,2])<err(z_of(pick[2],P[:,:2]),P[:,2])+.03 else pick     # the final shape uses every point
    pc,extra=best[2],best[3]; ox,oy=round(g.bounds[0]*10),round(g.bounds[1]*10); flags=walls_for(pc,g) if kind=='detailed' else None; F=[]
    for n,(p,k) in enumerate(pc):
        p=p.simplify(.03); ow=extra[0][n] if extra else None; fl=None if ow is None or ow[2] is None else int(round((extra[1]-3-base)*100)); edge=g.boundary if fl is None else ow[3].boundary; rr=[]
        for r in [p.exterior,*p.interiors]:
            c=np.array(r.coords)[:-1]; c=c if r.is_ccw else c[::-1]
            if len(c)<3: continue
            fw=flags(n,c) if flags else [int(edge.distance(Point((c[a]+c[(a+1)%len(c)])/2))<.12) for a in range(len(c))]; q=[]
            for (x_,y_),w_ in zip(c,fw): q+=[int(round((x_-ox/10)*100)),int(round((y_-oy/10)*100)),int(round((x_*k[0]+y_*k[1]+k[2]-base)*100)),w_]
            rr.append(q)
        if rr: F.append([fl,rr])
    top=float(np.percentile(z_of(pc,P[:,:2]),98)); tw=None if leafy else tower(Q,g,max((np.array(p.exterior.coords)@k[:2]+k[2]).max() for p,k in pc),base)
    if tw and tw[4]-tw[3]<3.5 and not(lot and (lot[13] or any(v in lot[3] for v in ('RELIG','GOVERN','BENEV','LITERARY')))): tw=None     # no point on top, and not a church or public building: a tree or a chimney
    slope=sum(p.area for p,k in pc if math.hypot(*k[:2])>.12)/g.area; rec=[round(base*10),round(((tw[4] if tw else top)-base)*10),1 if slope>.4 else 0 if kind=='flat' else 2,ox,oy,F]
    if tw: rec.append([round(v*10) for v in tw[:5]]+[round(ang)])
    return bi,kind,rec,(score,tw and (lot and (lot[13] or lot[2]),round((tw[4]-base)*FT),round((top-base)*FT)))
if __name__=='__main__':
    ids=[int(v) for v in sys.argv[1].split(',')] if len(sys.argv)>1 else range(len(city['buildings']))
    with mp.get_context('fork').Pool(max(1,mp.cpu_count()-2)) as pool: got=pool.map(one,ids,chunksize=8)
    out={};stat=C.Counter();E=[];tall=[]
    for bi,why,rec,more in got:
        if why: stat[why]+=1
        if rec: out[bi]=rec; E.append(more[0]); tall+= [more[1]] if more[1] else []
    json.dump(dict(source='USGS 3DEP laser scan, 2020',buildings=len(city['buildings']),roofs=out),open('public/data/roofs.json','w'),separators=(',',':'))
    print('in area',sum(stat.values()),'measured',len(out),dict(stat),'| towers',len(tall)); U=lambda q,i:np.array([r[i] for r in q]); Y=lambda t,q:print(f'{t:26} n={len(q):4}  typical miss {np.median(U(q,3))*FT:4.1f} -> {np.median(U(q,4))*FT:.2f} ft   within 3 ft {100*np.average(U(q,5),weights=U(q,2)):.0f}% -> {100*np.average(U(q,6),weights=U(q,2)):.0f}%   within 1 ft now {100*np.average(U(q,7),weights=U(q,2)):.0f}%')
    Y('all',E); Y('houses (under 450 m2)',[r for r in E if r[8]]); [Y('  '+k,[r for r in E if r[1]==k]) for k in ('flat','pitched','detailed','stepped') if any(r[1]==k for r in E)]
    print('pieces per detailed roof',round(np.mean([len(out[r[0]][5]) for r in E if r[1]=='detailed']),1)); print('weakest houses:',[(lots[city['buildings'][r[0]][1]][2],r[1],round(r[2]),f'{100*r[6]:.0f}%') for r in sorted([r for r in E if r[8] and r[2]>60],key=lambda r:r[6])[:14]])
