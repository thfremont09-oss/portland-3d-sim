# Real street surfaces and corners: pavement, sidewalks, crosswalks, stop bars, lane lines, arrows, signals, flashers and stop signs.
# Run after parking.py, from the repo folder. Needs the raw/*.geojson layers that fetch.py saves. Writes public/data/streets.json.
# The city's "signal intersections" layer also lists crosswalk, school and warning flashers. Only type TrafficSignal is a traffic light.
import json,math,os,urllib.parse,urllib.request,collections as C
import numpy as np
from shapely.geometry import shape,LineString,Point,Polygon,box
from shapely.ops import unary_union
from shapely.strtree import STRtree
import shapely
net=json.load(open('public/data/net.json')); m=json.load(open('public/data/city.json')); pen_=[Polygon([(r[i]/10,r[i+1]/10) for i in range(0,len(r),2)]).buffer(0) for r in m['pen']]; m=m['meta']; (LON0,LAT0),KX,KY=m['origin'],m['kx'],m['ky']
keep=unary_union(pen_).buffer(70); KEEP=shapely.prepared.prep(keep); E=net['edges']
to=lambda g:shapely.transform(shape(g),lambda c:np.c_[(c[:,0]-LON0)*KX,-(c[:,1]-LAT0)*KY])
def layer(n): return [(to(f['geometry']),f['properties']) for f in json.load(open(f'raw/{n}.geojson'))['features'] if f['geometry']]
flat=lambda g:[g] if g.geom_type in('Polygon','LineString') else [q for p in getattr(g,'geoms',[]) for q in flat(p)]
R=lambda c:[int(round(v*10)) for p in c for v in p[:2]]
line=[LineString([(e['p'][i]/10,e['p'][i+1]/10) for i in range(0,len(e['p']),2)]) for e in E]; tree=STRtree(line)
out=dict(road=[],walk=[],median=[],lines=[],cross=[],bars=[],arrows=[],lights=[],poles=[],heads=[],peds=[],flash=[],stops=[],stopArcs=[],covered=[],curb={})
# ---------- surfaces
def solid(p):                                    # the page draws polygons without holes: cut through any hole
    p=p.simplify(.12).buffer(0); o=[]
    for q in flat(p):
        big=[h for h in q.interiors if Polygon(h).area>6]; q=Polygon(q.exterior,big)
        if not big: o.append(q); continue
        x0,y0,x1,y1=q.bounds; xs=[x0-1]+sorted(Polygon(h).centroid.x for h in big)+[x1+1]
        for a,b in zip(xs,xs[1:]): o+=[Polygon(r.exterior) for r in flat(q.intersection(box(a,y0-1,b,y1+1))) if r.area>.5]
    return o
pave=[(g.buffer(0),p) for g,p in layer('pave_poly') if KEEP.intersects(g)]; U=unary_union([g for g,_ in pave]); shapely.prepare(U)
for g,p in pave: out['road']+=[[1 if p['Surface_type']=='Cobble' else 0,R(q.exterior.coords[:-1])] for q in solid(g.intersection(keep))]
MAT={'Brick':0,'Herringbone Brick':0,'Portland Concrete w/ Brick Accent':1,'Concrete':1,'Asphalt':2,'Cobblestone/Pavers':3}
for g,p in layer('sidewalks'):
    if not KEEP.intersects(g): continue
    g=g.buffer(0)
    if g.area and g.intersection(U).area>.6*g.area: continue                    # an old corner the street has since paved over
    out['walk']+=[[MAT.get((p['SWK_MATL'] or '').strip(),1),R(q.exterior.coords[:-1])] for q in solid(g.difference(U)) if q.area>1]
for g,p in layer('mk_polys'):
    if p['FType']=='RaisedMedian' and KEEP.intersects(g): out['median']+=[R(q.exterior.coords[:-1]) for q in solid(g.buffer(0))]
out['covered']=[i for i,e in enumerate(E) if e['cls']!='Interstate' and line[i].length and line[i].intersection(U).length/line[i].length>.7]
# ---------- paint. styles: 0 white, 1 broken white, 2 double yellow, 3 yellow, 4 broken yellow, 5 green
STY={'LELDblSolid':(2,.12),'LELSolid':(3,.12),'LELBroken':(4,.12),'LELDashS':(2,.12),'LELDblDash':(4,.12),'LLBroken':(1,.14),'LLDotted':(1,.14),'RELBroken':(1,.12),'BikeLaneD':(1,.14)}
land=unary_union(pen_); shapely.prepare(land); beside=unary_union([l.buffer(40) for l in line]); shapely.prepare(beside)
stray=lambda q:q.intersection(beside).length<q.length/2 and not land.contains(q)   # the city's paint layer also traces the shoreline and streets off the peninsula
for g,p in layer('mk_lines'):
    if not KEEP.intersects(g): continue
    s=STY.get(p['FType'],(3 if p['Color']=='Yellow' else 0,.13)); out['lines']+=[[s[0],round(s[1]*100),R(q.simplify(.1).coords)] for q in flat(g) if q.length>.6 and not stray(q)]
for g,p in layer('mk_cross'):
    if not KEEP.intersects(g): continue
    k=p['FType'] or ''
    for q in flat(g):
        if k=='CWBlocks':
            if q.length>2.5: out['cross'].append(R(q.simplify(.2).coords))
        elif k=='Stopbar': out['bars'].append(R([q.coords[0],q.coords[-1]]))
        elif q.length>.4: out['lines'].append([3 if k in('HatchY','GoreY') else 5 if k=='BikeConflict' else 0,30 if 'Hatch' in k or 'Gore' in k else 13,R(q.simplify(.1).coords)])
ARR={'Arrow L':0,'Arrow S':1,'Arrow R':2,'Arrow LS':3,'Arrow RS':4,'Arrow LR':5,'Arrow LRS':6,'Symbol Bike':7,'SymbolBikeShar':8,'SymboBikeSharr':8,'Arrow BikeLn':9}
for g,p in layer('mk_arrows'):
    if p['FType'] in ARR and p['RotationAngle'] is not None and KEEP.intersects(g): out['arrows'].append([ARR[p['FType']],*R([(g.x,g.y)]),round(p['RotationAngle'])])
# ---------- which corners have lights
N=[(x/10,y/10) for x,y in net['nodes']]; inc=C.defaultdict(list)
for i,e in enumerate(E): inc[e['a']].append(i); inc[e['b']].append(i)
D=lambda p,q:math.hypot(p[0]-q[0],p[1]-q[1]); name=lambda i:' & '.join(sorted({E[k]['n'] for k in inc[i]}))
heads=[((g.x,g.y),p) for g,p in layer('sig_heads')]; poles={p['FACILITYID']:((g.x,g.y),p) for g,p in layer('sig_poles')}; real=[h for h in heads if h[1]['FEATURETYPE']=='TrafficSignal']
sig=[(g.x,g.y) for g,p in layer('sig_int') if p['FEATURETYPE']=='TrafficSignal']
lights={i for i in net['signals'] if any(D(N[i],s)<40 for s in sig) or sum(D(N[i],h[0])<32 for h in real)>=3}
for s in sig:                                    # a real signal the street network had missed
    if KEEP.contains(Point(s)) and not any(D(N[i],s)<40 for i in lights):
        i=min((i for i in inc if len(inc[i])>2),key=lambda i:D(N[i],s))
        if D(N[i],s)<35: lights.add(i)
if not os.path.exists('raw/osm_control.json'):
    q='[out:json][timeout:60][bbox:43.6366,-70.2949,43.6800,-70.2325];node["highway"~"^(traffic_signals|stop|give_way)$"];out;'
    open('raw/osm_control.json','wb').write(urllib.request.urlopen(urllib.request.Request('https://overpass-api.de/api/interpreter',data=urllib.parse.urlencode({'data':q}).encode(),headers={'User-Agent':'portland-twin/0.1'}),timeout=120).read())
osm=[(to(dict(type='Point',coordinates=[e['lon'],e['lat']])),e['tags']['highway']) for e in json.load(open('raw/osm_control.json'))['elements']]
shown=lambda i,d:any(h=='traffic_signals' and D((g.x,g.y),N[i])<d for g,h in osm)
lights={i for i in lights if any(D(N[i],h[0])<32 for h in real) or shown(i,45)}     # listed, but no signal heads on record and none on OpenStreetMap: taken out
extra=set()                                      # on OpenStreetMap but not the city's list. Checked by eye on the 2022 photo: Washington Ave at Fox and at Walnut
for g,h in osm:
    if h=='traffic_signals' and KEEP.contains(g) and not any(D(N[i],(g.x,g.y))<80 for i in lights) and not any(D(s,(g.x,g.y))<60 for s in sig):
        i=min((i for i in inc if len(inc[i])>2),key=lambda i:D(N[i],(g.x,g.y)))
        if D(N[i],(g.x,g.y))<30: extra.add(i)
lights|=extra; out['lights']=sorted(lights)
arcs=C.defaultdict(list)                         # ways into each corner: edge, direction, where it ends, travel direction
for i,e in enumerate(E):
    c=list(line[i].coords)
    if e['lf']: p,q=c[-1],line[i].interpolate(max(0,line[i].length-9)); arcs[e['b']].append((i,1,p,np.array([p[0]-q.x,p[1]-q.y])))
    if e['lb']: p,q=c[0],line[i].interpolate(min(line[i].length,9)); arcs[e['a']].append((i,0,p,np.array([p[0]-q.x,p[1]-q.y])))
unit=lambda v:v/(math.hypot(*v) or 1)
def facing(p,node):                              # the approach this light is for: ahead of the stop line and closest to being straight ahead
    best=None
    for i,d,end,v in arcs[node]:
        u=unit(v); w=np.array(p)-np.array(end); a=w@u; l=u[0]*w[1]-u[1]*w[0]; s=abs(l-2.5)+(0 if a>2 else (2-a)*1.6)+.12*abs(a)
        if best is None or s<best[0]: best=(s,i,d,u)
    return best
used=set(); face=C.Counter()
for (x,y),p in real:
    if not KEEP.contains(Point(x,y)) or not lights: continue
    n=min(lights,key=lambda i:D(N[i],(x,y)))
    if D(N[n],(x,y))>48: continue
    f=facing((x,y),n)
    if not f: continue
    q=poles.get(p['ATTACHID']); far=D(q[0],(x,y)) if q else 0; arm=1 if 1.5<far<19 else 2 if far>=19 else 0; pole=q[0] if q else (x,y); used.add(p['ATTACHID']); az=math.degrees(math.atan2(-f[3][1],-f[3][0]))
    out['heads'].append([*R([(x,y)]),round(az),f[1]*2+f[2],n,*R([pole]),arm]); face[(n,f[1],f[2])]+=1
for n in lights:                                 # no signal heads on record: one at the far right curb for each way in
    if any(h[4]==n for h in out['heads']): continue
    for i,d,end,v in arcs[n]:
        u=unit(v); q=np.array(end)+u*9+np.array([-u[1],u[0]])*5; g=Point(q)
        if U.contains(g): g=U.boundary.interpolate(U.boundary.project(g))
        out['heads'].append([*R([(g.x,g.y)]),round(math.degrees(math.atan2(-u[1],-u[0]))),i*2+d,n,*R([(g.x,g.y)]),0]); out['poles'].append([*R([(g.x,g.y)]),0]); face[(n,i,d)]+=1
for k,(p,a) in poles.items():
    if not KEEP.contains(Point(p)): continue
    if k in used: out['poles'].append([*R([p]),1])
    elif a['POLE_USE'] in('PedLight','TrafficSignal') and any(D(N[i],p)<45 for i in lights): out['poles'].append([*R([p]),0])
for (x,y),p in heads:
    t=p['FEATURETYPE']
    if not KEEP.contains(Point(x,y)): continue
    if t=='PedLight' and any(D(N[i],(x,y))<45 for i in lights):
        n=min(lights,key=lambda i:D(N[i],(x,y))); v=unit(np.array(N[n])-np.array((x,y))); out['peds'].append([*R([(x,y)]),round(math.degrees(math.atan2(v[1],v[0]))),n])
    elif t in('RRFB','PedFlasher','SchoolFlasher','TrafficFlasher'):
        i=tree.nearest(Point(x,y)); s=line[i].project(Point(x,y)); a,b=line[i].interpolate(max(0,s-2)),line[i].interpolate(s+2); u=unit(np.array([b.x-a.x,b.y-a.y])); side=u[0]*(y-a.y)-u[1]*(x-a.x); w=-u if side>0 else u
        out['flash'].append([{'RRFB':0,'PedFlasher':0,'SchoolFlasher':1,'TrafficFlasher':2}[t],*R([(x,y)]),round(math.degrees(math.atan2(w[1],w[0])))])
# ---------- stop signs, from the city's 2017-2018 sign survey
S=layer('signs'); plate=[((g.x,g.y),(a['SignLegend'] or '').replace(' ','')) for g,a in S if a['MUTCD']=='R1-3P']; signs=[(g.x,g.y) for g,a in S if a['MUTCD']=='R1-1' and KEEP.contains(g)]
CODE=lambda t:1 if '4' in t else 3 if '3' in t else 2
control={}; allway={}
for p in signs:
    cand=[]
    for n in inc:
        if D(N[n],p)>30 or n in lights: continue
        for i,d,end,v in arcs[n]:
            u=unit(v); w=np.array(p)-np.array(end); a=w@u; l=u[0]*w[1]-u[1]*w[0]
            if -24<a<6 and .8<l<15: cand.append((abs(a+6)+abs(l-5)*1.4,n,i,d,u))
    pl=[t for q,t in plate if D(q,p)<3.5]; g=Point(p)
    if cand:
        s,n,i,d,u=min(cand,key=lambda t:t[0]); control[(i,d)]=n
        if pl: allway.setdefault(n,CODE(pl[0]))
        az=math.degrees(math.atan2(-u[1],-u[0]))
    else:
        if any(D(N[i],p)<26 for i in lights): continue                        # replaced by a light, or a slip lane at one
        i=tree.nearest(g); s=line[i].project(g); a,b=line[i].interpolate(max(0,s-2)),line[i].interpolate(s+2); u=unit(np.array([b.x-a.x,b.y-a.y])); w=np.array([p[0]-a.x,p[1]-a.y]); u=u if u[0]*w[1]-u[1]*w[0]>0 else -u; az=math.degrees(math.atan2(-u[1],-u[0]))
    if U.contains(g):                                                          # the survey car logged some signs out in the road
        q=U.boundary.interpolate(U.boundary.project(g))
        if D((q.x,q.y),p)<6: v=unit(np.array([q.x-p[0],q.y-p[1]])); p=(q.x+v[0]*.5,q.y+v[1]*.5)
    out['stops'].append([*R([p]),round(az),CODE(pl[0]) if pl else 0])
for n in allway:
    for i,d,_,_ in arcs[n]: control[(i,d)]=n                                   # every way in stops, even if the survey missed a sign
out['stopArcs']=[[i*2+d,1 if n in allway else 0] for (i,d),n in sorted(control.items())]
# ---------- flashers that hang over the road: find the city's pole they hang from. Red if it faces drivers who have a stop sign (a guess: the city doesn't list the color)
fp=[(to(f['geometry']),f['properties']['POLE_USE']) for f in json.load(open('raw/sig_poles.geojson'))['features']] ; fp=[((g.x,g.y),u) for g,u in fp]; USE={1:'SchoolFlasher',2:'TrafficFlasher'}; stopping=dict(out['stopArcs']); hang=0
for f in out['flash']:
    p=(f[1]/10,f[2]/10); f.append(0)
    if f[0]==2:
        c=[(g[1]/10,g[2]/10) for g in out['flash'] if g[0]==2 and D(p,(g[1]/10,g[2]/10))<1.6]; m=np.mean(c,axis=0)
        if len(c)>2 and D(p,m)>.1: f[3]=round(math.degrees(math.atan2(p[1]-m[1],p[0]-m[0])))
        n=min(arcs,key=lambda n:D(N[n],p)); way=[(abs((math.degrees(math.atan2(-v[1],-v[0]))-f[3]+540)%360-180),i*2+d) for i,d,end,v in arcs[n]] if D(N[n],p)<20 else []
        if way and min(way)[1] in stopping: f[4]=1
    if f[0]==0 or not U.contains(Point(p)): continue
    near=sorted((D(p,q),q) for q,u in fp if u==USE[f[0]] and D(p,q)<25)
    if not near or near[0][0]<1: continue
    a=near[0][1]; f+=R([a]); hang+=1
    for _,q in near[1:]:                         # a second pole on the other side: it hangs on a wire between the two
        if (a[0]-p[0])*(q[0]-p[0])+(a[1]-p[1])*(q[1]-p[1])<-.5*D(p,a)*D(p,q): f+=R([q]); break
print('flashers',len(out['flash']),'hanging over the road',hang,'red',sum(f[4] for f in out['flash']))
# ---------- where the curb really is at each parking space. 0 means a car can't fit there: a crosswalk, a corner, or too narrow
X=STRtree([LineString([(r[k]/10,r[k+1]/10) for k in range(0,len(r),2)]).buffer(4.2,cap_style='flat') for r in out['cross']]); drop=0; total=0
for i,s,_,_,_,spots in json.load(open('public/data/parking.json')):
    l=line[i]; real=i in set(out['covered']); row=[]
    for at in spots:
        a=l.interpolate(at); b=l.interpolate(min(l.length,at+1)) if at+1<l.length else a; c=a if at+1<l.length else l.interpolate(max(0,at-1)); u=unit(np.array([b.x-c.x,b.y-c.y])); q=np.array([-u[1],u[0]])*s; v=[]
        for k in(-2,0,2):                        # the curb at the front, middle and back of the car
            p=(a.x+u[0]*k,a.y+u[1]*k); r=LineString([p,(p[0]+q[0]*15,p[1]+q[1]*15)]).intersection(U); h=[g for g in flat(r) if g.distance(Point(p))<.5]; v.append(h[0].length if h else 0)
        w=min(v); fits=3.1<w<13.5 and max(v)-w<2.2; p=Point(a.x+q[0]*(w-1.1),a.y+q[1]*(w-1.1)); fits=fits and not len(X.query(p,predicate='intersects')); row.append(int(round(w*10)) if fits else 0 if real else -1); total+=1; drop+=row[-1]==0
    out['curb'][f'{i},{s}']=row
print('parking spaces',total,'taken out',drop)
json.dump(out,open('public/data/streets.json','w'),separators=(',',':'))
print('KB',os.path.getsize('public/data/streets.json')//1024,{k:len(v) for k,v in out.items()})
print('corners with real lights',len(lights),'(was',len(net['signals']),')  all-way stops',len(allway),' other stop corners',len(set(control.values())-set(allway)))
far=[name(i) for i in lights if not any(h=='traffic_signals' and D((g.x,g.y),N[i])<40 for g,h in osm)]; miss=C.Counter(name(n) for g,h in osm if h=='traffic_signals' and KEEP.contains(g) for n in [min(inc,key=lambda i:D(N[i],(g.x,g.y)))] if D(N[n],(g.x,g.y))<30 and not any(D(N[i],(g.x,g.y))<45 for i in lights))
print('added from OpenStreetMap after checking the photo:',[name(i) for i in extra]); print('lights OpenStreetMap does not show:',far); print('lights only OpenStreetMap shows:',dict(miss)); print('lights with an approach no signal faces:',[(name(n),len([1 for i,d,_,_ in arcs[n] if not face[(n,i,d)]]),'of',len(arcs[n])) for n in lights if any(not face[(n,i,d)] for i,d,_,_ in arcs[n])][:12])
