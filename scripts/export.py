import pickle,json,base64,math,collections as C,random,re
import numpy as np
src=open('scripts/build.py').read()
exec(src.split('# ---------- zoning + overlays')[0])
from shapely.affinity import rotate
S=pickle.load(open('raw/stage1.pkl','rb')); N=pickle.load(open('raw/net.pkl','rb')); par,pg,Bl,bp,hs=S['par'],S['pg'],S['B'],S['bp'],S['hs']
rnd=random.Random(7)
# terrain: int16 decimetres
t16=np.round(g*10).astype('<i2')
# buildings
M=['published','assessor','units','rough','value']
def gable(b,lu,h):
    if b.area>260 or h>12.5 or lu in('THREE FAMILY','FOUR FAMILY','5 TO 10 FAMILY') or (lu and not('FAMILY' in lu or lu=='CONDOMINIUMS' or lu=='BED & BREAKFAST')): return None
    r=b.minimum_rotated_rectangle
    if r.geom_type!='Polygon' or b.area/r.area<.72: return None
    c=list(r.exterior.coords)[:4]; a=math.dist(c[0],c[1]); d=math.dist(c[1],c[2])
    if min(a,d)<4: return None
    if a<d: c=c[1:]+c[:1]
    return [R(v) for p in c for v in p]
bl=[]
for i,b in enumerate(Bl):
    q=par[bp[i]] if bp[i]>=0 else {}; h,m,fl=hs[i]
    c=np.array(b.exterior.coords); e=demv(c[:,0],c[:,1])
    body=h; tower=0
    if q.get('nm')=='Portland City Hall': body,tower=18.0,h
    if q.get('nm')=='Cathedral of the Immaculate Conception': body,tower=21.0,h
    rr=gable(b,q.get('lu'),h)
    bl.append([[ring(b.exterior.coords)]+[ring(x.coords) for x in b.interiors],bp[i],R(float(e.min())),R(float(e.max())),R(body),m,fl or 0,rr or 0,R(tower)])
print('gables',sum(1 for x in bl if x[7]))
# parcels
pl=[]
for q,g_ in zip(par,pg):
    ps=[ring(p.simplify(.3).exterior.coords) for p in polys(g_) if p.area>3]
    pl.append([ps,q['id'],q['a'],q['lu'] or '',int(q['lot']),q['u'] or 0,q['st'] or 0,q['y'] or 0,int(q['vl'] or 0),int(q['vb'] or 0),q['z'] or '',q['o'],q['h'] or '',q.get('nm') or q['l'] or '',q['n'],round(g_.area*10.764)])
d=[abs(p[4]-p[15])/p[15] for p in pl if p[4] and p[15]]; print('lot sqft vs map polygon, median diff',round(float(np.median(d)),3))
# net
nodes=N['nodes']; E=[]
pv=C.defaultdict(list)
for f in L('pavement'):
    w=f['properties']['Width']
    if w and 12<w<90: pv[(f['properties']['St_Name'] or '').upper().replace(' AVE',' AV')].append(w)
for s in N['edges']:
    ln=LineString(s['c']); tot=s['lf']+s['lb']; w=pv.get(s['n'].upper())
    ramp=s['cls']=='Interstate' or 'RAMP' in s['n'] or 'RAMP' in s['n']
    wd=tot*3.5+1.5 if ramp else (float(np.median(w))*.3048 if w else tot*3.3+(3.4 if s['cls']=='Local' else 2.2))
    wd=max(wd,tot*2.9+.6)
    if s['ow'] and not ramp and w: wd=min(wd,tot*3.3+5)
    E.append(dict(a=s['a'],b=s['b'],p=[R(v) for q in s['c'] for v in q],n=re.sub(r'\bAv\b','Ave',s['n'].title()).replace('I 295 Nb','I-295 Northbound').replace('I 295 Sb','I-295 Southbound').replace('Marginal Wy','Marginal Way').replace('Pky','Pkwy'),cls=s['cls'],lf=s['lf'],lb=s['lb'],v=s['v'],m=int(s['meas']),lc=s['lc'] or 0,cap=s['cap'],sp=s['sp'],spm=int(s['spm']),len=round(ln.length,1),w=round(wd,1)))
sig=sorted({n for n,_,d in N['sig'] if d<=35}); sn={}
for n,l,d in N['sig']:
    if d<=35 and l: sn[n]=l
# zones: gateways + internal zones
deg=C.defaultdict(list)
for i,e in enumerate(E): deg[e['a']].append(i);deg[e['b']].append(i)
gate=[]
for n,ii in deg.items():
    p=Point(nodes[n])
    if len(ii)==1 and E[ii[0]]['v']>=900 and not S['penland'].buffer(-45).contains(p): gate.append(n)
print('gateways',[(E[deg[n][0]]['n'],E[deg[n][0]]['v'],E[deg[n][0]]['lf'],E[deg[n][0]]['lb']) for n in gate])
cell=C.defaultdict(lambda:[0,0,C.Counter()])
import scipy.spatial as ss
ok=[n for n in deg if n not in gate and any(E[i]['cls']!='Interstate' and 'Ramp' not in E[i]['n'] for i in deg[n])]
tree=ss.cKDTree([nodes[n] for n in ok])
for q,g_ in zip(par,pg):
    c=g_.representative_point(); n=ok[tree.query((c.x,c.y))[1]]; k=(int(nodes[n][0]//260),int(nodes[n][1]//260))
    cell[k][0]+=q['u'] or (1 if 'FAMILY' in (q['lu'] or '') else 0)
    if not('FAMILY' in (q['lu'] or '') or q['lu']=='CONDOMINIUMS'): cell[k][1]+=(q['vb'] or 0)/1e5+(q['vl'] or 0)/4e5
    cell[k][2][n]+=1
zones=list(gate);zw=[[0,0,1] for _ in gate]
for k,(u,a,cn) in cell.items():
    if u+a<6: continue
    zones.append(cn.most_common(1)[0][0]); zw.append([round(u),round(a,1),0])
print('zones',len(zones))
# parks, rail, water, trees
parks=[]
for q,g_ in zip(par,pg):
    if (q['z'] or '').startswith('OS') and g_.area>300: parks.append([ring(p.simplify(.5).exterior.coords) for p in polys(g_.intersection(S['penland'])) if p.area>60])
rail=[]
for f in L('rail'):
    l=P(shape(f['geometry'])).intersection(pen.buffer(60))
    for q in ([l] if l.geom_type=='LineString' else getattr(l,'geoms',[])):
        if q.length>8: rail.append([R(v) for p in q.simplify(.4).coords for v in p])
blt=STRtree(Bl); tr=[];kinds={'Maple':0,'Linden':1,'Oak':2,'Elm':1,'Honeylocust':3,'Apple':4,'Pear':4,'Cherry':4,'Pine':5,'Spruce':5,'Hemlock':5,'Fir':5,'Ash':1}
for f in L('trees'):
    p=f['properties']
    if not f['geometry'] or p['TreeStatus'] in('Stump','Empty Tree Well','Planned Planting'): continue
    q=P(shape(f['geometry']))
    if not S['penland'].covers(q) or len(blt.query(q,predicate='within')): continue
    k=next((v for a,v in kinds.items() if a in (p['CommonName'] or '')),1)
    try: dbh=float(p['DBH'] or 8)
    except: dbh=8
    tr+= [R(q.x),R(q.y),k,int(min(40,max(3,dbh)))]
print('trees',len(tr)//4,'parks',len(parks),'rail',len(rail))
hdj=[[f['properties']['name'],[ring(p.simplify(1).exterior.coords) for p in polys(P(make_valid(shape(f['geometry']))))]] for f in L('histdist')]
meta=dict(frame=[round(v,2) for v in S['frame']],grid=S['grid'],origin=[LON0,LAT0],kx=KX,ky=KY)
city=dict(meta=meta,terrain=base64.b64encode(t16.tobytes()).decode(),ocean=ocean,pen=[ring(p.exterior.coords) for p in polys(S['penland']) if p.area>400],buildings=bl,parks=parks,rail=rail,trees=tr,hist=hdj)
json.dump(city,open('public/data/city.json','w'),separators=(',',':'),default=lambda o:o.item())
json.dump(pl,open('public/data/parcels.json','w'),separators=(',',':'),default=lambda o:o.item())
net=dict(nodes=[[R(a),R(b)] for a,b in nodes],edges=E,signals=sig,signalNames=sn,zones=zones,zw=zw,gates=len(gate))
json.dump(net,open('raw/net0.json','w'),separators=(',',':'),default=lambda o:o.item())
import os; print({f:os.path.getsize('public/data/'+f)//1024 for f in os.listdir('public/data')})
