# Sports fields, courts, stadium stands, fences and light towers.
# Outlines: OpenStreetMap (raw/fields_osm.json). Markings: read by eye from the state's 2022 aerial photo. Heights: the 2020 laser scan.
# Run after roofs.py, from the repo folder. Writes public/data/fields.json. Nothing is drawn that the photo or the scan doesn't show.
import json,math,base64,os,sys,urllib.parse,urllib.request
import numpy as np
from PIL import Image
from shapely.geometry import Polygon,LineString,Point,MultiPolygon
from shapely.ops import unary_union
from shapely import contains_xy
from scipy.spatial import cKDTree
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from roofs import near,city,lots,LON0,LAT0,KX,KY,fwd,back
IMG='https://gis.maine.gov/image/rest/services/Coastal/orthoCoastalCascoBay2022/ImageServer/exportImage'
QUERY='[out:json][timeout:60][bbox:43.6366,-70.2949,43.6800,-70.2325];(way["leisure"~"^(pitch|track|stadium)$"];way["building"="grandstand"];);out tags geom;'
def get(u,d,f):
    if not os.path.exists(f): open(f,'wb').write(urllib.request.urlopen(urllib.request.Request(u,data=d,headers={'User-Agent':'portland-twin/0.1'}),timeout=120).read())
get('https://overpass-api.de/api/interpreter',urllib.parse.urlencode({'data':QUERY}).encode(),'raw/fields_osm.json')
O={e['id']:(e['tags'],Polygon([((q['lon']-LON0)*KX,-(q['lat']-LAT0)*KY) for q in e['geometry']]).buffer(0)) for e in json.load(open('raw/fields_osm.json'))['elements'] if len(e.get('geometry') or [])>3}
class Photo:                                     # a square photo centred on a spot; turns photo pixels into model positions and back
    def __init__(s,x,z,size,px,name):
        s.x,s.z,s.k=x,z,size/px; s.n=px; e,n=back.transform(x/KX+LON0,-z/KY+LAT0); s.e,s.no=e,n
        f=f'raw/photo_{name}.png'; get(IMG+'?'+urllib.parse.urlencode(dict(bbox=f'{e-size/2},{n-size/2},{e+size/2},{n+size/2}',bboxSR=26919,imageSR=26919,size=f'{px},{px}',format='png24',f='image')),None,f); s.im=np.asarray(Image.open(f).convert('RGB')).astype(float)
    def at(s,px,py): lon,lat=fwd.transform(s.e+(px-s.n/2)*s.k,s.no-(py-s.n/2)*s.k); return np.array([(lon-LON0)*KX,-(lat-LAT0)*KY])
    def color(s,x,z):
        e,n=back.transform(np.asarray(x)/KX+LON0,-np.asarray(z)/KY+LAT0); i=np.clip(((s.no-n)/s.k+s.n/2).astype(int),1,s.n-2); j=np.clip(((e-s.e)/s.k+s.n/2).astype(int),1,s.n-2)
        c=sum(s.im[i+a,j+b] for a in(-1,0,1) for b in(-1,0,1))/9; return np.clip((c-[52,66,66])*1.32,0,255)      # take the blue haze out
out=dict(source='OpenStreetMap contributors; Maine GeoLibrary 2022 aerial photo; USGS 2020 laser scan',places=[],areas=[],lines=[],goals=[],posts=[],stands=[],fences=[],terrain=[],seats=None)
R=lambda p:[int(round(v*10)) for q in p for v in q]
def area(color,order,g):
    for p in (g.geoms if hasattr(g,'geoms') else [g]):
        if p.geom_type=='Polygon' and p.area>.3: out['areas'].append([color,order,R(list(p.exterior.coords)[:-1])])
def line(color,w,pts):
    if len(pts)>1: out['lines'].append([color,round(w*100),R(pts)])
def ring(color,w,g): line(color,w,list(g.exterior.coords))
def arc(c,r,a0,a1,n=24): return [(c[0]+r*math.cos(a0+(a1-a0)*i/n),c[1]+r*math.sin(a0+(a1-a0)*i/n)) for i in range(n+1)]
unit=lambda v:np.array(v)/math.hypot(*v)
def scan(g): q=near(*g.bounds); return q[contains_xy(g,q[:,0],q[:,1])]
def level(g):                                    # lay the ground flat where the scan says the field is flat
    q=scan(g.buffer(-2)); q=q[q[:,3]>0]
    if len(q)<60: return None
    c=q[:,:2].mean(0); k,*_=np.linalg.lstsq(np.c_[q[:,:2]-c,np.ones(len(q))],q[:,2],rcond=None); x0,z0,W,H=city['meta']['frame']; nx,nz,S=city['meta']['grid']; b=g.buffer(5).bounds
    for j in range(max(0,int((b[1]-z0)/S)),min(nz-1,int((b[3]-z0)/S)+1)+1):
        for i in range(max(0,int((b[0]-x0)/S)),min(nx-1,int((b[2]-x0)/S)+1)+1):
            x,z=x0+i*S,z0+j*S
            if g.buffer(5).contains(Point(x,z)): out['terrain']+=[int(j*nx+i),int(round((k[0]*(x-c[0])+k[1]*(z-c[1])+k[2])*10))]
    return float(k[2])
def place(name,sport,g): c=g.centroid; out['places'].append([name,sport,round(c.x),round(c.y)])
def frame(c,u): v=np.array([-u[1],u[0]]); return lambda a,b:tuple(c+u*a+v*b)
def soccer(c,u,L,W,color,w=.3):
    f=frame(c,u); line(color,w,[f(-L/2,-W/2),f(L/2,-W/2),f(L/2,W/2),f(-L/2,W/2),f(-L/2,-W/2)]); line(color,w,[f(0,-W/2),f(0,W/2)]); line(color,w,arc(c,9.15,0,6.2832,40)); t=math.atan2(u[1],u[0])
    for s in(-1,1):
        for d,h in((16.5,20.16),(5.5,9.16)): line(color,w,[f(s*L/2,-h),f(s*(L/2-d),-h),f(s*(L/2-d),h),f(s*L/2,h)])
        o=f(s*(L/2-11),0); a=math.acos(5.5/9.15); m_=t+(math.pi if s>0 else 0); line(color,w,arc(o,9.15,m_-a,m_+a,14)); out['goals'].append(['soccer',*R([f(s*L/2,-3.66),f(s*L/2,3.66),f(s*(L/2+2),0)]),244])
def football(c,u,color,w=.16,ends=None,posts=True):
    f=frame(c,u); W=48.77/2
    for s in(-1,1):
        if ends: area(ends,4,Polygon([f(s*45.72,-W),f(s*54.86,-W),f(s*54.86,W),f(s*45.72,W)]))
        if posts: out['goals'].append(['football',*R([f(s*54.86,-2.82),f(s*54.86,2.82),f(s*57,0)]),900])
    line(color,w*2.2,[f(-54.86,-W),f(54.86,-W),f(54.86,W),f(-54.86,W),f(-54.86,-W)])
    for k in range(-10,11): line(color,w*(1.8 if abs(k)==10 else 1),[f(k*4.572,-W),f(k*4.572,W)])
def diamond(home,u,g,base,mound,reach,skinned=False,dirt='dirt',bump='clay'):
    u=unit(u); t=math.atan2(u[1],u[0]); f=frame(np.array(home),u); q=base/math.sqrt(2); H=Point(home); M=Point(f(mound,0)); far=400
    wedge=Polygon([f(-2.2,0),tuple(np.array(f(-2.2,0))+far*np.array([math.cos(t-.7854),math.sin(t-.7854)])),f(far*1.5,0),tuple(np.array(f(-2.2,0))+far*np.array([math.cos(t+.7854),math.sin(t+.7854)]))])
    sand=unary_union([M.buffer(reach,32).intersection(wedge),H.buffer(4 if base>20 else 3)]).intersection(g.buffer(1)); sq=Polygon([home,f(q,q),f(2*q,0),f(q,-q)]); inn=sq.buffer(-1.6,join_style=2)
    if not skinned: inn=inn.difference(unary_union([Point(p).buffer(base*.145) for p in (home,f(q,q),f(2*q,0),f(q,-q))]))
    # the dirt: base paths all the way round, and the skinned infield behind the bases
    area(dirt,3,unary_union([sand,sq.buffer(1)]).intersection(g.buffer(.5)))
    if not skinned: area('grass' if g.area>5000 else 'worn',4,inn)
    area(bump,5,M.buffer(2.75 if base>20 else 1.6))
    for s in(-1,1):
        l=LineString([home,tuple(np.array(home)+far*np.array([math.cos(t+s*.7854),math.sin(t+s*.7854)]))]).intersection(g); l=max(l.geoms,key=lambda v:v.length) if hasattr(l,'geoms') and len(l.geoms) else l
        if l.geom_type=='LineString' and l.length>base: line('white',.22,list(l.coords))
    for p in (f(q,q),f(2*q,0),f(q,-q)): area('white',6,Point(p).buffer(.42,1))
    area('white',6,Point(home).buffer(.42,1))
# ---------- Fitzpatrick Stadium
ph=Photo(-1042,38,170,1360,'fitz'); A=ph.at; turf=O[462034523][1]; quad=Polygon([A(840,190),A(1180,525),A(518,1190),A(180,855)]); turf=turf.union(quad).buffer(.1); ds=[O[i][1] for i in(1230209722,1230209723)]
out['fitz']=level(O[1230209729][1]); place('Fitzpatrick Stadium','Soccer, football and track',turf)
inner=unary_union([turf,*ds]).buffer(.6).buffer(-.6); d=unit(A(518,1190)-A(1180,525)); side=unit(A(1180,525)-A(840,190)); p0,p1=A(1180,525)-d*14,A(518,1190)+d*20
home=Polygon([p0-side*.3,p1-side*.3,p1+side*8.6,p0+side*8.6]); track=unary_union([inner.buffer(6.75,32),home]); area('track',0,track); [area('court red',1,g.buffer(.3)) for g in ds]; area('turf',2,turf)
for k in range(7): ring('lane',.12,(inner.buffer(.15+k*1.07,32)))
for k in range(7,9): line('lane',.12,[p0+side*(.15+k*1.07-.05),p1+side*(.15+k*1.07-.05)])
c=(A(849,238)+A(1132,517)+A(510,1145)+A(230,862))/4; u=unit(A(849,238)+A(1132,517)-A(510,1145)-A(230,862)); football(c,u,'faint',ends='navy'); q=[A(805,250),A(1117,560),A(555,1130),A(240,825)]
soccer(sum(q)/4,u,float(np.linalg.norm(q[0]+q[1]-q[2]-q[3])/2),float(np.linalg.norm(q[1]+q[2]-q[0]-q[3])/2),'yellow')
def stand(g,towards,rows):                       # a straight grandstand: lowest row nearest the field, slope from the scan
    r=np.array(g.minimum_rotated_rectangle.exterior.coords)[:4]; e=[(r[i],r[(i+1)%4]) for i in range(4)]; long=sorted(e,key=lambda s:-math.dist(*s))[:2]; f=min(long,key=lambda s:math.dist((s[0]+s[1])/2,towards)); b=[s for s in long if s is not f][0]; a0,a1=f; b1,b0=b
    n=unit((b0+b1)/2-(a0+a1)/2); D=math.dist((b0+b1)/2,(a0+a1)/2); q=scan(g); q=q[q[:,4]>0]; t=(q[:,:2]-a0)@n; w=(t>.5)&(t<D-.5)&(q[:,3]==0); k=np.polyfit(t[w],q[w,2],1); r_=np.abs(np.polyval(k,t)-q[:,2])<.6; k=np.polyfit(t[w&r_],q[w&r_,2],1)
    out['stands'].append([R([a0,a1,b1,b0]),round(np.polyval(k,0)*100),round(np.polyval(k,D)*100),max(3,round(D/.78))]); return round(float(np.polyval(k,D)-np.polyval(k,0)),1)
print('Fitzpatrick stands rise (m):',stand(O[462034525][1],c,14),stand(O[29194092][1],c,19))
# ---------- Hadlock Field
ph=Photo(-1165,160,190,1330,'hadlock'); A=ph.at; g=O[462032443][1]; st=O[1230209730][1]; out['hadlock']=hz=level(g); place('Hadlock Field','Baseball',g); area('dirt',0,g); area('grass',1,g.buffer(-5.2).buffer(3).buffer(-.2)); diamond(A(558,960),A(589,837)-A(558,960),g,27.43,18.44,28.96)
b={i:Polygon([(r[k]/10,r[k+1]/10) for k in range(0,len(r),2)]).buffer(.2) for i,r in ((i,q[0][0]) for i,q in enumerate(city['buildings']))}; hit=[v for v in b.values() if v.intersects(st)]
T_=lambda *p:Polygon([A(p[i],p[i+1]) for i in range(0,len(p),2)]).buffer(0)      # seating, traced from the photo
zone=unary_union([T_(127,690,150,800,180,920,215,1030,265,1110,330,1165,420,1215,530,1245,640,1238,735,1205,720,1150,800,1080,830,1010,765,950,700,1010,640,1050,560,1060,490,1030,440,975,410,900,395,850,375,760,345,640,270,640),T_(112,500,230,480,248,600,125,618),T_(1090,435,1175,400,1265,560,1185,605)]).difference(unary_union([g.buffer(.1),*hit])); X0,Z0,X1,Z1=[math.floor(v) for v in zone.bounds]; W,H=X1-X0+2,Z1-Z0+2; gx,gz=np.meshgrid(X0+np.arange(W)+.5,Z0+np.arange(H)+.5); ok=contains_xy(zone,gx,gz)
q=near(X0-2,Z0-2,X1+3,Z1+3); gr=q[q[:,3]>0]; up=q[(q[:,3]==0)&(q[:,4]>0)]; flo=gr[cKDTree(gr[:,:2]).query(np.c_[gx.ravel(),gz.ravel()])[1],2].reshape(H,W); T=cKDTree(q[(q[:,4]>0)|(q[:,3]>0)][:,:2]); V=q[(q[:,4]>0)|(q[:,3]>0)][:,2]; h=np.zeros((H,W))
for i,j in zip(*np.nonzero(ok)): w=T.query_ball_point((gx[i,j],gz[i,j]),.95); z=V[w] if len(w) else np.array([flo[i,j]]); h[i,j]=min(np.median(z),flo[i,j]+13)
h=np.where(ok,h,np.nan); col=ph.color(gx,gz); rows=[]
for i in range(H):
    j=0
    while j<W:
        if ok[i,j]:
            e=j
            while e<W and ok[i,e]: e+=1
            rows.append([i,j,base64.b64encode(np.clip(np.round((np.nan_to_num(h[i,j:e],nan=hz)-hz+2)*12),0,255).astype(np.uint8).tobytes()).decode(),base64.b64encode(col[i,j:e].astype(np.uint8).tobytes()).decode()]); j=e
        else: j+=1
out['seats']=dict(x=X0,z=Z0,base=round(hz-2,2),rows=rows); print('Hadlock seating cells',int(ok.sum()))
# outfield wall: its height every few metres, from the scan
Q=near(*g.buffer(5).bounds); Q=Q[Q[:,3]==0]; rg=g.exterior; hs=[]; n=int(rg.length/3)
for k in range(n+1):
    p=rg.interpolate(k*rg.length/n); w=Q[np.hypot(Q[:,0]-p.x,Q[:,1]-p.y)<2.6]; w=w[[rg.distance(Point(v))<.9 for v in w[:,:2]]] if len(w) else w; w=w[w[:,2]<hz+16.5] if len(w) else w; hs.append((p.x,p.y,float(np.percentile(w[:,2],70)-hz) if len(w)>3 else 0))
v=np.array([x[2] for x in hs]); v=np.array([np.median(v[max(0,i-2):i+3]) for i in range(len(v))]); big=float(np.median(v[v>8.5]))
v=np.where(v>8.5,big,np.where(v>5.4,float(np.median(v[(v>5.4)&(v<=8.5)])),np.where(v>3.2,float(np.median(v[(v>3.2)&(v<=5.4)])),v))); run=[]      # real walls are level: use one height per stretch
for (x,z,_),y in zip(hs,v):
    if y>1.1 and not(z>150 and x>-1225 and y<2.6): run.append((x,z,y))
    else:
        if len(run)>1: out['fences'].append(['green',[int(round(t*10)) for r_ in run for t in r_]])
        run=[]
if len(run)>1: out['fences'].append(['green',[int(round(t*10)) for r_ in run for t in r_]])
print('Hadlock wall, tallest (ft):',round(float(v.max())*3.28),'| left field typical (ft):',round(float(np.median([y for (x,z,_),y in zip(hs,v) if x<-1165 and z<125 and y>5]))*3.28))
# ---------- light towers: tall, thin and solid in the scan
Z=near(-1250,-90,-930,290); gr=Z[Z[:,3]>0]; hh=Z[:,2]-gr[cKDTree(gr[:,:2]).query(Z[:,:2])[1],2]; w=(hh>17)&(Z[:,3]==0); T_,th=Z[w],hh[w]; t=cKDTree(T_[:,:2]); lab=np.full(len(T_),-1); n=0
for i in range(len(T_)):
    if lab[i]<0:
        todo=[i]; lab[i]=n
        while todo:
            for j in t.query_ball_point(T_[todo.pop(),:2],2.5):
                if lab[j]<0: lab[j]=n; todo.append(j)
        n+=1
for k in range(n):
    w=lab==k; s=float(np.ptp(T_[w,:2],axis=0).max())
    if 23.5<th[w].max()<34 and w.sum()<=40 and s<9:
        a=T_[w,:2].mean(0); e=turf.centroid if min(turf.distance(Point(a)),g.distance(Point(a)))==turf.distance(Point(a)) else g.centroid; out['posts'].append([int(round(a[0]*10)),int(round(a[1]*10)),int(round(th[w].max()*10)),int(round(math.degrees(math.atan2(e.y-a[1],e.x-a[0]))))])
print('light towers',len(out['posts']),'heights ft',sorted(round(p[2]*.328) for p in out['posts']))
# ---------- other fields on the peninsula
def simple(i,color,name,sport,order=1): g=O[i][1]; place(name,sport,g) if name else None; area(color,order,g); return g
ph=Photo(-560,-190,170,640,'oaks'); g=simple(29194113,'grass','Deering Oaks Baseball Field','Baseball'); level(g); diamond(ph.at(409,449),ph.at(413,382)-ph.at(409,449),g,27.43,18.44,28.96)
ph=Photo(1441,-1315,110,560,'carter'); g=simple(134475089,'worn','Carter Field','Baseball'); diamond(ph.at(399,470),ph.at(371,403)-ph.at(399,470),g,18.29,14.0,16.2)
ph=Photo(1193,-1434,130,560,'kiley'); g=simple(30105000,'worn','Kiley Softball Field','Softball'); h0=ph.at(390,487); diamond(h0,unit(unit(ph.at(510,155)-h0)+unit(ph.at(45,365)-h0)),g,18.29,13.1,18.3,skinned=True)
g=simple(1230318062,'grass','Deering Oaks Football Field','Football'); level(g); r=np.array(g.minimum_rotated_rectangle.exterior.coords)[:4]; e=max((r[1]-r[0],r[2]-r[1]),key=lambda v:math.hypot(*v)); football(np.array(g.centroid.coords[0]),unit(e),'faint',posts=False)
simple(408873692,'grass','Fox Street Field','Soccer and football'); simple(1302372486,'worn',None,''); simple(30104998,'worn',None,''); simple(460918278,'sand','Deering Oaks Volleyball Court','Volleyball')
def box(g): r=np.array(g.minimum_rotated_rectangle.exterior.coords)[:4]; a,b_=r[1]-r[0],r[2]-r[1]; a,b_=(a,b_) if math.hypot(*a)>math.hypot(*b_) else (b_,a); return r.mean(0),unit(a),math.hypot(*a),math.hypot(*b_)
pen=unary_union([Polygon([(r[i]/10,r[i+1]/10) for i in range(0,len(r),2)]).buffer(0) for r in city['pen']]); nt=nb=0
for i,(t,g) in O.items():
    if not pen.contains(g.centroid): continue
    if t.get('sport')=='tennis':
        c,u,L,W=box(g); f=frame(c,u); nt+=1; area('court green',1,g.buffer(.4)); area('court blue',2,Polygon([f(-11.89,-5.49),f(11.89,-5.49),f(11.89,5.49),f(-11.89,5.49)]))
        line('white',.16,[f(-11.89,-5.49),f(11.89,-5.49),f(11.89,5.49),f(-11.89,5.49),f(-11.89,-5.49)]); [line('white',.12,[f(-11.89,s*4.115),f(11.89,s*4.115)]) for s in(-1,1)]; [line('white',.12,[f(s*6.4,-4.115),f(s*6.4,4.115)]) for s in(-1,1)]; line('white',.12,[f(-6.4,0),f(6.4,0)]); out['fences'].append(['net',R([(*f(0,-6),1.0),(*f(0,6),1.0)])])
    elif t.get('sport')=='basketball' and t.get('leisure')=='pitch':
        c,u,L,W=box(g); f=frame(c,u); nb+=1; oaks=i in(1238926779,1238926780); area('court green' if oaks else 'asphalt',1,g); l,w=min(L-1.5,28.65)/2,min(W-1.2,15.24)/2; line('white',.14,[f(-l,-w),f(l,-w),f(l,w),f(-l,w),f(-l,-w)]); two=t.get('hoops') in(None,'2','4') and L>19
        if two: line('white',.14,[f(0,-w),f(0,w)]); line('white',.14,arc(c,1.83,0,6.2832,20))
        for s in((-1,1) if two else (1,)):
            if oaks: area('court blue',2,Polygon([f(s*l,-1.83),f(s*(l-5.8),-1.83),f(s*(l-5.8),1.83),f(s*l,1.83)]))
            line('white',.14,[f(s*l,-1.83),f(s*(l-5.8),-1.83),f(s*(l-5.8),1.83),f(s*l,1.83)]); out['goals'].append(['hoop',*R([f(s*(l+.3),0),f(s*(l-1),0),f(0,0)]),305])
print('tennis courts',nt,'basketball courts',nb,'| places',len(out['places']),'areas',len(out['areas']),'lines',len(out['lines']))
json.dump(out,open('public/data/fields.json','w'),separators=(',',':')); print('KB',os.path.getsize('public/data/fields.json')//1024)
