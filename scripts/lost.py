# Buildings that are gone, for the "Through the years" slider. Writes public/data/lost.json. Run after history.py.
#   buildings: [name, what it was, source, from, to, sure from, sure to, how it ended, made of, parts, first map, map before]
#     source: 1954 or 1857, the map it was traced from      how it ended: 0 published, 1 a later building or road stands there, 2 guess
#     It is drawn pale outside "sure from" to "sure to".     made of: 0 wood, 1 brick, 2 concrete block or stone, 3 metal
#     part: [floors, eaves dm, ridge dm or 0 for a flat roof, x, z, ...] with the outline in decimetres
#   station: Union Station, in metres. src/lost.js draws it.
#
# Shapes are in scripts/lost_traced.json, read by hand and by software off two old maps that are free of copyright:
#   buildings: Sanborn fire insurance map of Portland, 1909 corrected to 1954, sheets 11, 13, 15, 19, 65 and 86 (sheet number first).
#     Library of Congress, Geography and Map Division, Sanborn Maps Collection. It prints the use, floors and wall material of every building.
#     Sheets were lined up on street corners and buildings that still stand. Walls were snapped to the printed lines. Off by a metre or two.
#   first: for each of the buildings, [the oldest of the 1886, 1896 and 1909 Sanborn maps that shows it, the newest older one that doesn't]. 0 for none.
#     Same collection: 1886 sheets 4, 5, 11, 16, 17, 29, 30; 1896 sheets 18, 21, 27 to 30, 55; 1909 sheets 11, 13, 15, 19, 65. The sheets were lined up
#     with the 1954 ones by software, map to map. A building counts if a map has the same outline filled in, in the same spot. Software compared walls
#     and color, and about 160 weak or unclear cases were settled by eye. Small additions are ignored. A building that was rebuilt or made much bigger counts
#     from its new shape. The 1886 map doesn't reach Union Station or the outer end of Lancaster (then Lincoln) Street.
#   before: "Plan of Portland" on the 1857 Map of Cumberland County (Library of Congress), only inside the burned area. [name, 1 if solid black, outline]
#     Off by about 11 m typically, 30 at worst. The map prints no heights or materials. Solid black marks churches and public buildings.
#   fire: edge of the burned area, by eye off F. W. Bufford's 1866 map (Maine Historical Society), portlandlandmarks.org/great-fire-of-1866
# When they went: Vine, Deer and Chatham streets 1958, Franklin Street from 1967. en.wikipedia.org/wiki/Franklin_Street_(Portland,_Maine)
#   Union Station opened June 25, 1888 and came down August 31, 1961. en.wikipedia.org/wiki/Union_Station_(Portland,_Maine)
#   Its tower: 138 ft in the railroad historians' Bull Sheet, 188 ft on Wikipedia. The 1909 Detroit Publishing photo fits 138, so that is used.
import json,sys,collections
import numpy as np
from shapely.geometry import Polygon,LineString,Point,MultiPoint
from shapely.ops import unary_union
from shapely.strtree import STRtree
from shapely import affinity
D='public/data/'; B=json.load(open(D+'city.json'))['buildings']; H=json.load(open(D+'history.json')); net=json.load(open(D+'net.json')); tall=json.load(open(D+'heights.json'))['buildings']; T=json.load(open('scripts/lost_traced.json'))
MAP,OLD,CARS,LAST=1954,1867,1925,1975     # the map's year; when a building on the oldest map that reaches it is first shown, pale (the year after the fire, a guess);
                                          # the same for one for cars that no early map shows; when one is last shown if nothing says when it went
poly=lambda f,k=1.: Polygon(np.array(f,float).reshape(-1,2)*k).buffer(0)
now=[(i,poly(b[0][0],.1),H['buildings'][str(i)][0]) for i,b in enumerate(B) if tall.get(str(i))!=0]; tree=STRtree([g for _,g,_ in now])
def hits(g,pad=0):
    for j in tree.query(g.buffer(pad) if pad else g): yield now[j]
line=lambda p,k=1.: LineString(np.array(p,float).reshape(-1,2)*k)
later=[(line(e['p'],.1).buffer(e.get('w',9)/2),y) for e,y in zip(net['edges'],H['streets']) if MAP<y<9999]
gone=[(g['n'],line(g['p']),g['from'],g['to'],g['w']) for g in H['gone']]
frank=unary_union([l for n,l,*_ in gone if n=='Franklin St']); node={}
for e in net['edges']:
    for k in('a','b'): node.setdefault(e[k],set()).add(e['n'])
corner=lambda a,b: tuple(np.mean([net['nodes'][n] for n,s in node.items() if any(x.startswith(a) for x in s) and any(x.startswith(b) for x in s)],0)/10)
art=unary_union([line(e['p'],.1).buffer(e.get('w',9)/2) for e,y in zip(net['edges'],H['streets']) if y==1969])   # the new road, on its own line in places
STRIP=40                                          # m from old Franklin Street that were cleared for the arterial. Published: about 130 homes and businesses. 40 m gives 151 without garages and sheds.
vine=unary_union([l for n,l,_,to,_ in gone if to==1958]).buffer(45)      # the blocks the city cleared in 1958
water={y:[poly(w[0],.1) for w in H['water'][y]] for y in H['water']}
def first(g,y):                                   # not before the ground it stands on was filled
    c=g.centroid
    for m,after in(('1889',1914),('1914',1944)):
        if y<after and any(w.contains(c) for w in water[m]): y=after
    return y
def end(g,sheet):                                 # (year it is gone, how we know)
    c=g.centroid
    if sheet==19 and vine.contains(c): return 1958,0
    over=[(y,1) for i,q,y in hits(g) if y>MAP and q.intersection(g).area>.08*g.area]+[(y,1) for q,y in later if q.intersection(g).area>.08*g.area]
    if frank.distance(c)<STRIP or art.intersection(g).area>.08*g.area: over.append((1967,0))
    if over: return min(over)
    side=[y for i,q,y in hits(g,30) if y>MAP and q.distance(g)<30]
    return (min(side),2) if side else (LAST,2)
dm=lambda v:int(round(v*10)); flat=lambda g:[dm(v) for p in list(g.exterior.coords)[:-1] for v in p]
MADE={'wood':0,'brick':1,'block':2,'metal':3}
def part(f,g,use,wood,floor=None):                # floors or feet as printed -> heights. 3 m a floor, an estimate
    work=any(w in use for w in('garage','filling','shed','shop','store','storage','warehouse','works','freight','yard','ice','heating','plant'))
    if f.endswith("'"): e=float(f[:-1])*.3048; n=0; half=False
    else: n=float(f); half=n%1>0; n=int(n); e=(3.6 if work else 3)*n+.6
    q=np.array(g.minimum_rotated_rectangle.exterior.coords)[:4]; r=0
    if half:
        a=np.hypot(*(q[1]-q[0]));b=np.hypot(*(q[2]-q[1]))
        if g.area>.86*a*b: g=Polygon(q if a>=b else np.roll(q,-1,0)); r=e+min(3.6,min(a,b)*.42)      # the long side first, so the ridge runs along it
        else: e+=1.2                              # an odd shape: too fiddly for a pitched roof, so the attic is a low top floor
    return [float(f) if not f.endswith("'") else 0,dm(e),dm(r),*flat(g.simplify(.15) if not r else g)]
out=[];same=[];proof={}
assert len(T['first'])==len(T['buildings'])
for (seen,missing),(sheet,name,use,parts) in zip(T['first'],T['buildings']):
    G=[(f,m,poly(p)) for f,m,p in parts]; G=[(f,m,g if g.geom_type=='Polygon' else max(g.geoms,key=lambda x:x.area)) for f,m,g in G if g.area>1]; all_=unary_union([g for *_,g in G])
    for i,q,y in hits(all_):                      # one of today's buildings, still here
        if y==0 and q.intersection(all_).area>.6*max(q.area,all_.area): proof[i]=name
    old=unary_union([q for i,q,y in hits(all_,1) if y<=MAP])
    keep=[(f,m,g) for f,m,g in G if g.intersection(old).area<.4*g.area]
    if sum(g.area for *_,g in keep)<.35*all_.area: same.append((sheet,name,use,round(all_.intersection(old).area/all_.area,2))); continue
    big=unary_union([g for *_,g in keep]); to,how=end(big,sheet); car=any(w in use for w in('garage','filling','freight')); sure=seen or MAP; a=min(sure,first(big,max(missing+1 if missing else OLD,CARS if car and not seen else 0)))   # a map that shows it beats the rough old shoreline
    if to<=MAP: continue
    made=MADE[max(keep,key=lambda k:k[2].area)[1]]
    out.append([name,use,1954,a,to,sure,to if how<2 else MAP+1,how,made,[part(f,g,use,m=='wood') for f,m,g in keep],seen,missing])
# ---------- the burned area. Positions on this map are loose, so houses are slid up to 9 m to get them out of the streets and off each other.
fire=poly(T['fire']); road=[line(e['p'],.1).buffer(e.get('w',9)/2) for e,y in zip(net['edges'],H['streets']) if y<=1889]+[l.buffer(w/2) for _,l,a,_,w in gone if a<=1889]; RT=STRtree(road)
stood=[(i,q) for i,q,y in now if 0<y<1866]; ST=STRtree([q for _,q in stood]); done=[]; moved=[]; lost57=0
B4=[(n,s,poly(p)) for n,s,p in T['before']]; B4=[(n,s,g if g.geom_type=='Polygon' else max(g.geoms,key=lambda x:x.area)) for n,s,g in B4]
B4.sort(key=lambda b:-b[2].area); STEP=[(0,0)]+[(r*np.cos(t),r*np.sin(t)) for r in(1.5,3,4.5,6,7.5,9) for t in np.arange(8)*np.pi/4]
grid=collections.defaultdict(list)
for n,solid,g in B4:
    c=g.centroid
    if g.area<30 or not fire.buffer(5).contains(c): continue
    near=[road[j].intersection(g.buffer(14)) for j in RT.query(g.buffer(10))]+[q for k in((c.x//60+a,c.y//60+b) for a in(-1,0,1) for b in(-1,0,1)) for q in grid[k] if q.distance(g)<10]; near=[q for q in near if not q.is_empty]
    bad=unary_union(near) if near else Polygon(); best=min(STEP,key=lambda s:affinity.translate(g,*s).intersection(bad).area/g.area+.012*np.hypot(*s)); g=affinity.translate(g,*best); over=g.intersection(bad).area/g.area
    if over>.02: g=g.difference(bad.buffer(.3)); g=max(g.geoms,key=lambda x:x.area) if g.geom_type=='MultiPolygon' else g
    if g.is_empty or g.area<28 or any(stood[j][1].intersection(g).area>.3*g.area for j in ST.query(g)): lost57+=1; continue
    moved.append(np.hypot(*best)); g=g.simplify(.4); grid[(g.centroid.x//60,g.centroid.y//60)].append(g); grown=g.area>420
    f='2' if solid else '3' if grown else '2.5' if g.area/g.minimum_rotated_rectangle.area>.86 and g.area<260 else '2'
    p=part(f,g,'church' if solid else '',True)
    if solid: p[1]=90; q=np.array(g.minimum_rotated_rectangle.exterior.coords)[:4]; q=q if np.hypot(*(q[1]-q[0]))>=np.hypot(*(q[2]-q[1])) else np.roll(q,-1,0); p=[0,90,145,*flat(Polygon(q))]
    out.append([n,'church or public building' if solid else 'block' if grown else 'building',1857,1857,1866,1857,1866,0,1 if solid or grown else 0,[p]])
json.dump({'count':len(B),'buildings':out,'station':T['station']},open(D+'lost.json','w'),separators=(',',':'),ensure_ascii=False)
a=[o for o in out if o[2]==1954]; print(len(a),'from 1954,',len(out)-len(a),'from 1857, not placed',lost57,'slid',np.round(np.percentile(moved,[50,90]),1)); print('still here, left out',len(same)); n67=[o for o in a if o[4]==1967 and o[7]==0]; print('cleared for the arterial',len(n67),'without garages and sheds',sum(not any(w in o[1] for w in('garage','shed','storage')) for o in n67)); print('gone',sorted(collections.Counter((o[4],o[7]) for o in a).items())); print('undated today, on the 1954 map',proof); print('on the maps',sorted(collections.Counter((o[10],o[11]) for o in a).items())); print('first shown',sorted(collections.Counter(o[3] for o in a).items()))
if '-v' in sys.argv: print(*same,sep='\n')
