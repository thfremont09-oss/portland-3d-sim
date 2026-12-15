import json,math,re,base64,collections as C,hashlib
import numpy as np,tifffile
from shapely.geometry import shape,box,Polygon,Point,LineString,MultiPolygon
from shapely.ops import unary_union,transform
from shapely.strtree import STRtree
from shapely.validation import make_valid
L=lambda n:json.load(open(f'raw/{n}.geojson'))['features']
LON0,LAT0=-70.2637,43.6583
KX=math.cos(math.radians(LAT0))*111412.84-93.5*math.cos(3*math.radians(LAT0)); KY=111132.92-559.82*math.cos(2*math.radians(LAT0))
X=lambda lon:(lon-LON0)*KX
Z=lambda lat:-(lat-LAT0)*KY
def P(g): return transform(lambda x,y,z=None:(X(np.asarray(x)),Z(np.asarray(y))),g)
def polys(g):
    if g.is_empty: return []
    if g.geom_type=='Polygon': return [g]
    return [p for q in getattr(g,'geoms',[]) for p in polys(q)]
R=lambda v:int(round(v*10))
def ring(c): 
    o=[]; 
    for x,y in list(c)[:-1]: o+= [R(x),R(y)]
    return o
pen=P(make_valid(shape(L('peninsula')[0]['geometry']))); penb=pen.buffer(25)
minx,minz,maxx,maxz=pen.bounds; pad=420
x0,z0=minx-pad,minz-pad; W,H=maxx-minx+2*pad,maxz-minz+2*pad
frame=box(x0,z0,x0+W,z0+H)
# ---------- terrain
dem=tifffile.imread('raw/dem.tif').astype('f4'); px=6.22448979591912e-05
def demv(x,z):
    lon=x/KX+LON0; lat=-z/KY+LAT0
    c=(lon+70.296)/px-.5; r=(43.68825306122449-lat)/px-.5
    c=np.clip(c,0,dem.shape[1]-1.001); r=np.clip(r,0,dem.shape[0]-1.001)
    i=r.astype(int);j=c.astype(int);a=r-i;b=c-j
    return (dem[i,j]*(1-a)*(1-b)+dem[i+1,j]*a*(1-b)+dem[i,j+1]*(1-a)*b+dem[i+1,j+1]*a*b)
CELL=9.0; nx=int(W/CELL)+1; nz=int(H/CELL)+1
gx,gz=np.meshgrid(x0+np.arange(nx)*CELL,z0+np.arange(nz)*CELL); g=demv(gx,gz)
print('grid',nx,nz,'min/max',g.min(),g.max())
# ---------- ocean
oc=unary_union([P(make_valid(shape(f['geometry']))) for f in L('ocean')]).buffer(0).intersection(frame).simplify(.6)
land=frame.difference(oc)
ocean=[[ring(p.exterior.coords)]+[ring(i.coords) for i in p.interiors if Polygon(i).area>60] for p in polys(oc) if p.area>200]
penland=pen.difference(oc)
# ---------- zoning + overlays
zid={};zg=[];zz=[]
for f in L('zoning'):
    p=f['properties']
    if not f['geometry']: continue
    g_=P(make_valid(shape(f['geometry'])))
    if not g_.intersects(penb): continue
    z=(p['zone_recod'] or '').strip(); o=(p['overlayzoning'] or '').replace('<Null>','').strip(' ;')
    if p['IAS_PARCEL_ID'] and z: zid[p['IAS_PARCEL_ID']]=(z,o)
    zg.append(g_);zz.append((z,o))
zt=STRtree(zg)
def zone_at(pt):
    for i in zt.query(pt):
        if zg[i].covers(pt) and zz[i][0]: return zz[i]
    return (None,'')
hd=[(P(make_valid(shape(f['geometry']))),f['properties']['name']) for f in L('histdist')]
lm={f['properties']['l8parcels_ias_parcel_id']:f['properties']['landmarks_landmark_name'] for f in L('landmarks')}
# ---------- parcels (grouped by identical shape; owner fields were never downloaded)
gp=C.OrderedDict()
for f in L('parcels'):
    if not f['geometry']: continue
    k=hashlib.md5(json.dumps(f['geometry']).encode()).hexdigest(); gp.setdefault(k,[f['geometry'],[]])[1].append(f['properties'])
num=lambda v:float(v) if v not in(None,'',' ') else 0
par=[];pg=[]
for geo,rs in gp.values():
    g_=P(make_valid(shape(geo)))
    if not penland.intersects(g_.representative_point()): continue
    r0=sorted(rs,key=lambda r:(r['LAND_USE'] or '')=='CONDO MASTER / COMMON ELEMENT')[0]
    lus=C.Counter(r['LAND_USE'] for r in rs if r['LAND_USE'] and 'MASTER' not in r['LAND_USE'])
    lu=lus.most_common(1)[0][0] if lus else r0['LAND_USE']
    condo=len(rs)>1 or 'CONDO' in (lu or '')
    st=[r['STORIES'] for r in rs if r['STORIES']]; yr=[r['YRBLT'] for r in rs if r['YRBLT'] and r['YRBLT']>1600]
    rp=g_.representative_point(); z=next((zid[r['IAS_PARCEL_ID']] for r in rs if r['IAS_PARCEL_ID'] in zid),None) or zone_at(rp)
    d=dict(id=r0['IAS_PARCEL_ID'],a=' '.join(x for x in [(r0['ST_NUM'] or '').strip(),(r0['ST_NAME'] or '').strip().title()] if x and x!='0'),lu=lu,
      lot=max(num(r['SQFT']) for r in rs),n=len(rs),u=int(sum(num(r['UNITS']) for r in rs)) or None,st=None if condo or not st else round(max(st),1),
      y=min(yr) if yr else None,vl=sum(num(r['CURRENT_LAND_VALUE']) for r in rs) or None,vb=sum(num(r['CURRENT_BLDG_VALUE']) for r in rs) or None,
      z=z[0],o=z[1],h=next((n for g2,n in hd if g2.covers(rp)),None),l=next((lm[r['IAS_PARCEL_ID']] for r in rs if r['IAS_PARCEL_ID'] in lm),None),condo=condo)
    par.append(d);pg.append(g_)
pt=STRtree(pg); print('parcels',len(par),'zone missing',sum(1 for p in par if not p['z']))
def par_at(pnt,area=None):
    c=[i for i in pt.query(pnt) if pg[i].covers(pnt)]
    return min(c,key=lambda i:pg[i].area) if c else -1
# ---------- buildings
B=[];bg=[]
for f in L('buildings'):
    if f['properties']['BLDGSTATUS']!='existing' or not f['geometry']: continue
    for p in polys(P(make_valid(shape(f['geometry'])))):
        if p.area<12 or not pen.buffer(30).covers(p.representative_point()): continue
        p=Polygon(p.exterior,[i for i in p.interiors if Polygon(i).area>15]).simplify(.35)
        B.append(p);bg.append(f['properties']['LABEL_NAME'] or '')
bp=[par_at(b.representative_point()) for b in B]
byp=C.defaultdict(list)
for i,p in enumerate(bp):
    if p>=0: byp[p].append(i)
SRC='published'
PUB={'201 Federal St':('The Casco',204.5,18),'389 Cumberland Ave':('Back Bay Tower',172,16),'477 Congress St':('Time and Temperature Building',170,14),'1 City Ctr':('One City Center',139,13),
 '84 Marginal Way':('84 Marginal Way',135,9),'465 Congress St':('Fidelity Trust Building',135,10),'389 Congress St':('Portland City Hall',130,4),'1 Monument Sq':('One Monument Square',110,10),'307 Congress St':('Cathedral of the Immaculate Conception',204,None),'61 Wilmot St':('Franklin Towers',175,16)}
CAP={'5 TO 10 FAMILY':4,'11 TO 20 FAMILY':5,'21 PLUS FAMILY':8,'CONDOMINIUMS':6,'FOUR FAMILY':3,'MULTI-USE COMMERCIAL':8,'MULTI-USE RESIDENTIAL':6}
RES={'SINGLE FAMILY':2,'SINGLE FAMILY W- ADU':2,'TWO FAMILY':2,'TWO FAMILY W- ADU':2,'THREE FAMILY':3,'THREE FAMILY W- ADU':3,'FOUR FAMILY':3,'5 TO 10 FAMILY':3,'11 TO 20 FAMILY':4,'21 PLUS FAMILY':5,'ROOMING HOUSES':3,'BED & BREAKFAST':2.5,'APARTMENT ROOMS':3,'MULTI-USE RESIDENTIAL':3}
FL=3.1
found=[]
def height(i):
    b=B[i];p=bp[i];a=b.area
    if p<0: return (4.5 if a<60 else 8.0,3,None)          # 3 = rough guess
    q=par[p];sib=byp[p];big=max(sib,key=lambda j:B[j].area);foot=sum(B[j].area for j in sib if B[j].area>=60) or a
    if i!=big and a<70: return (3.6,3,1)
    if q['a'] in PUB and i==big and a>500:
        n,ft,fl=PUB[q['a']]; found.append(q['a']); q['nm']=n; return (ft*.3048,0,fl)     # 0 published
    if q['st']: return (q['st']*FL+1.6,1,q['st'])            # 1 assessor storeys
    lu=q['lu'] or ''
    if q['u'] and q['u']>3 and ('FAMILY' in lu or 'CONDOMINIUMS'==lu or 'MULTI-USE' in lu):
        f=min(CAP.get(lu,6),max(2,math.ceil(q['u']*70/(foot*.82)))); return (f*FL+1.2,2,f)              # 2 from unit count
    if lu in RES: f=RES[lu]; return (f*FL+1.4,3,f)
    if q['vb'] and a>80:
        f=min(10 if q['z'] in('B-3','B-5','B-6','IS-FBC') else 5,2 if lu=='GOVERNMENTAL' and q['z']!='B-3' else 10,max(1,round(q['vb']/(foot*10.764*95)))); return (f*3.7+1,4,f)           # 4 from assessed value
    f={'B-3':4,'B-5':3,'RN-6':3}.get(q['z'],2); return (f*3.7+1,3,f)
hs=[height(i) for i in range(len(B))]
# Franklin Towers: find the large public building at Franklin & Cumberland
ft=[i for i,b in enumerate(B) if bp[i]>=0 and re.search('CUMBERLAND',par[bp[i]]['a'].upper()) and (par[bp[i]]['y'] or 0) in range(1965,1973)]
print('franklin candidates',[(par[bp[i]]['a'],par[bp[i]]['lu'],par[bp[i]]['y'],round(B[i].area),round(B[i].centroid.x),round(B[i].centroid.y)) for i in ft]); print('published found',found)
print('height methods',C.Counter(h[1] for h in hs),'n',len(B))
val=[(par[bp[i]]['a'],h[2],par[bp[i]]['vb'] and round(par[bp[i]]['vb']/(B[i].area*10.764*95),1)) for i,h in enumerate(hs) if h[1]==0]; print('value check',val)
print('tall est',sorted([(round(h[0]),h[1],par[bp[i]]['a'],par[bp[i]]['lu'],par[bp[i]]['u']) for i,h in enumerate(hs) if h[0]>22 and h[1]],reverse=True)[:25])
def baseY(b):
    c=np.array(b.exterior.coords); v=demv(c[:,0],c[:,1]); return float(v.min()),float(v.max())
out=[]
import pickle; pickle.dump(dict(B=B,bp=bp,hs=hs,par=par,pg=pg,pen=pen,oc=oc,penland=penland,bg=bg,frame=(x0,z0,W,H),grid=(nx,nz,CELL)),open('raw/stage1.pkl','wb'))
