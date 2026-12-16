# Real building heights and roof shapes from the USGS 2020 laser scan (ME_SouthCoastal_2020_A20).
# Run after export.py. Needs raw/lidar/*.laz (see CLAUDE.md) and: pip install -r scripts/requirements.txt
# Writes public/data/roofs.json. Each building becomes one or more roof pieces; each piece is a flat or tilted polygon with a real elevation.
# Half of the laser points shape the roof. The other half only score it, so the reported error is a fair test.
import json,glob,math,sys,collections as C
import numpy as np, laspy
from pyproj import Transformer
from shapely.geometry import Polygon,MultiPolygon,box,LineString,Point
from shapely.ops import unary_union
from shapely import contains_xy,affinity
from scipy.spatial import cKDTree
from scipy import ndimage as nd
FT=3.28084
city=json.load(open('public/data/city.json')); lots=json.load(open('public/data/parcels.json')); m=city['meta']; (LON0,LAT0),KX,KY=m['origin'],m['kx'],m['ky']
fwd=Transformer.from_crs('EPSG:26919','EPSG:4269',always_xy=True); back=Transformer.from_crs('EPSG:4269','EPSG:26919',always_xy=True)
# ---------- points
parts=[];boxes=[]
for f in sorted(glob.glob('raw/lidar/*.laz')):
    p=laspy.read(f); ok=np.isin(p.classification,(1,2)); h=p.header; boxes.append((*h.mins[:2],*h.maxs[:2]))
    lon,lat=fwd.transform(np.asarray(p.x)[ok],np.asarray(p.y)[ok]); parts.append(np.c_[(lon-LON0)*KX,-(lat-LAT0)*KY,np.asarray(p.z)[ok],np.asarray(p.classification)[ok]==2,np.asarray(p.number_of_returns)[ok]==1])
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
def planes(P,rng,tol=.16,most=7):                # peel off flat pieces of roof, largest first
    left=np.ones(len(P),bool); out=[]; least=max(14,.05*len(P))
    while left.sum()>=least and len(out)<most:
        Q=P[left]; t=cKDTree(Q[:,:2]); best=None
        for _ in range(110):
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
    H=Q[(Q[:,3]==0)&contains_xy(g.buffer(1),Q[:,0],Q[:,1])&(Q[:,2]>roof+3)]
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
# ---------- go
rng=np.random.default_rng(7); out={}; stat=C.Counter(); E=[]; note=[]; note2=[]
for bi,b in enumerate(city['buildings']):
    rs=[[(r[i]/10,r[i+1]/10) for i in range(0,len(r),2)] for r in b[0]]; g=Polygon(rs[0],rs[1:]).buffer(0)
    if g.geom_type!='Polygon' or not covered(g.bounds): continue
    stat['in area']+=1; lot=lots[b[1]] if b[1]>=0 else None; Q=near(g.bounds[0]-6,g.bounds[1]-6,g.bounds[2]+6,g.bounds[3]+6); xy=Q[:,:2]; ground=Q[:,3]>0
    ring=g.buffer(6).difference(g.buffer(.8)); gr=Q[ground&contains_xy(ring,xy[:,0],xy[:,1]),2]; inside=contains_xy(g.buffer(-.35) if g.area>30 else g,xy[:,0],xy[:,1])
    if len(gr)<6: stat['no ground nearby']+=1; continue
    base=float(np.median(gr)); up=inside&~ground&(Q[:,2]>base+1.7); solid=up&(Q[:,4]>0); low=int((inside&ground).sum())
    if solid.sum()<14 or low>.45*(low+up.sum()) or (lot and lot[7]>2020): stat['newer than the scan, or too few points']+=1; note.append((bi,lot and lot[2],lot and lot[7],int(solid.sum()),low)); continue
    if solid.sum()<.45*up.sum(): stat['hidden by trees']+=1; continue
    P=Q[solid][:,:3]; lo,hi=np.percentile(P[:,2],[.5,99.7]); P=P[(P[:,2]>=lo-.2)&(P[:,2]<=hi+.3)]
    if len(P)>9000: P=P[rng.permutation(len(P))[:9000]]
    w=rng.permutation(len(P)); A,T=P[w[::2]],P[w[1::2]]
    if len(A)<24: A=P
    flat=[(g,np.array([0,0,float(np.median(A[:,2]))]))]; opt=[(err(z_of(flat,T[:,:2]),T[:,2]),'flat',flat)]
    pl=planes(A,rng); ks=tent(A,pl) if g.area<2600 else None
    if ks is not None:
        pc=tent_pieces(g,ks)
        if pc and sum(p.area for p,_ in pc)>.97*g.area and max((np.array(p.exterior.coords)@k[:2]+k[2]).max() for p,k in pc)<hi+1.5 and min((np.array(p.exterior.coords)@k[:2]+k[2]).min() for p,k in pc)>base+1.2: opt.append((err(z_of(pc,T[:,:2]),T[:,2])+.02,'pitched',pc))
    st=steps(A,g,heading(g)) if g.area>45 else None
    if st and len(st)>1: own=with_slopes(st,A,rng); sp=[(p,k) for p,k,_,_ in own]; opt.append((err(z_of(sp,T[:,:2]),T[:,2])+.06,'stepped',sp))
    opt.sort(key=lambda t:t[0]); pick=opt[0]
    if pick[1]!='flat':                          # keep it simple unless the detail clearly helps
        f=[q for q in opt if q[1]=='flat'][0]
        if f[0]<pick[0]+.07: pick=f
    kind,pc=pick[1],pick[2]; z=z_of(pc,T[:,:2]); mid=(b[2]+b[3])/20; e_new=np.abs(z-T[:,2]); e_old=np.abs(old_surface(b,T[:,:2],mid)-T[:,2]); E.append((bi,kind,g.area,np.median(e_old),np.median(e_new),(e_old<.91).mean(),(e_new<.91).mean(),b[5]))
    F=[]
    for n,(p,k) in enumerate(pc):
        ow=own[n] if kind=='stepped' else None; fl=None if ow is None or ow[2] is None else int(round((st[0][1]-3)*10)); edge=g.boundary if fl is None else ow[3].boundary; rr=[]
        for r in [p.exterior,*p.interiors]:
            c=np.array(r.coords)[:-1]; c=c if r.is_ccw else c[::-1]; q=[]
            for a,(x_,y_) in enumerate(c):
                nx,ny=c[(a+1)%len(c)]; wall=1 if edge.distance(Point((x_+nx)/2,(y_+ny)/2))<.12 else 0
                q+=[int(round(x_*10)),int(round(y_*10)),int(round((x_*k[0]+y_*k[1]+k[2])*10)),wall]
            rr.append(q)
        F.append([fl,rr])
    top=float(np.percentile(T[:,2],98)); tw=tower(Q,g,max((np.array(p.exterior.coords)@k[:2]+k[2]).max() for p,k in pc),base); rec=[round(base*10),round(((tw[4] if tw else top)-base)*10),{'flat':0,'pitched':1,'stepped':2}[kind],F]
    if tw: rec.append([round(v*10) for v in tw[:5]]+[round(heading(g))]); stat['with a tower']+=1; note2.append((lot and (lot[13] or lot[2]),round((tw[4]-base)*FT),round((top-base)*FT),round(tw[2]*2*FT),round(tw[5],2)))
    out[bi]=rec; stat[kind]+=1
json.dump(dict(source='USGS 3DEP laser scan, 2020',buildings=len(city['buildings']),roofs=out),open('public/data/roofs.json','w'),separators=(',',':'))
print(dict(stat)); a=np.array([r[2] for r in E]); eo=np.array([r[3] for r in E])*FT; en=np.array([r[4] for r in E])*FT; so=np.array([r[5] for r in E]); sn=np.array([r[6] for r in E])
print(f'typical roof miss per building, feet: before {np.median(eo):.1f}, now {np.median(en):.1f}'); print(f'roof area within 3 ft of the scan: before {100*(so*a).sum()/a.sum():.0f}%, now {100*(sn*a).sum()/a.sum():.0f}%'); print(f'buildings off by 10+ ft: before {100*(eo>10).mean():.0f}%, now {100*(en>10).mean():.1f}%')
for k in ('flat','pitched','stepped'): w=[r[1]==k for r in E]; print(f'  {k:8} {sum(w):4}  within 3 ft: before {100*so[w].mean():.0f}% now {100*sn[w].mean():.0f}%')
bad=sorted(E,key=lambda r:r[6])[:12]; print('weakest fits:',[(lots[city['buildings'][r[0]][1]][2],r[1],round(r[2]),f'{100*r[6]:.0f}%') for r in bad]); print('skipped:',note[:14])
print('towers (name, tip ft, roof ft, width ft, solid share):',note2)
