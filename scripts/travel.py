# How people in Portland, South Portland and Westbrook get to work: walk, bike, bus or car, by distance and nearness to a bus stop.
# Writes public/data/travel.json. python3 scripts/travel.py <raw folder>   (raw/population and raw/transit from the pipelines)
# Distances are home to work from Census LEHD LODES 2022. Shares and trip times are from the Census ACS 2023 sample for the same three cities.
# The model has two numbers each for walking and biking (how appealing, how fast it fades with distance) and one for the bus,
# set so that it matches the survey's shares and its average walking and biking times.
import sys,csv,gzip,io,json,math,zipfile,base64,collections
import numpy as np
RAW=sys.argv[1]; CITIES=('Portland city','South Portland city','Westbrook city'); PUMA='01000'; STOP=400; DETOUR=1.3; SPEED={'walk':80,'bike':240}   # metres a minute
csvgz=lambda f:csv.DictReader(io.TextIOWrapper(gzip.open(f'{RAW}/population/{f}')))
place={}; town={}
for r in csvgz('me_xwalk.csv.gz'): place[r['tabblk2020']]=(float(r['blklatdd']),float(r['blklondd'])); town[r['tabblk2020']]=r['ctycsubname']
local={k for k,v in town.items() if any(v.startswith(c) for c in CITIES)}; print('blocks',len(local))
xy=lambda k:((place[k][1]+70.2637)*111320*math.cos(math.radians(43.6583)),-(place[k][0]-43.6583)*110950)
z=zipfile.ZipFile(sys.argv[2]); S=[((float(r['stop_lon'])+70.2637)*111320*math.cos(math.radians(43.6583)),-(float(r['stop_lat'])-43.6583)*110950) for r in csv.DictReader(io.TextIOWrapper(z.open('stops.txt'),encoding='utf-8-sig'))]; S=np.array(S)
near={}
def served(k):
    if k not in near: p=xy(k); near[k]=bool((np.hypot(S[:,0]-p[0],S[:,1]-p[1])<STOP).any())
    return near[k]
km=[];bus=[];n=[]
for r in csvgz('me_od_main_JT00_2022.csv.gz'):
    h,w=r['h_geocode'],r['w_geocode']
    if h not in local or w not in place: continue
    a,b=xy(h),xy(w); km.append(math.hypot(a[0]-b[0],a[1]-b[1])/1000*DETOUR); bus.append(served(h) and served(w)); n.append(int(r['S000']))
km=np.array(km); bus=np.array(bus); n=np.array(n,float); print('jobs held by residents',int(n.sum()),'median km',round(float(np.median(np.repeat(km,n.astype(int)))),1),'bus at both ends',round(float(n[bus].sum()/n.sum()),2))
T=collections.Counter(); M=collections.defaultdict(lambda:[0,0]); occ=[0,0]
for r in csv.DictReader(io.TextIOWrapper(zipfile.ZipFile(f'{RAW}/population/csv_pme_2023.zip').open('psam_p23.csv'))):
    if r['PUMA']!=PUMA or not r['JWTRNS']: continue
    m={1:'car',2:'bus',9:'bike',10:'walk',11:None}.get(int(r['JWTRNS']),'other'); w=int(r['PWGTP'])
    if not m: continue
    T[m]+=w
    if m=='car': occ[0]+=w; occ[1]+=w/int(r['JWRIP'] or 1)
    if m in SPEED: M[m][0]+=w*int(r['JWMNP']); M[m][1]+=w
tot=sum(T[m] for m in('car','walk','bike','bus')); want={m:T[m]/tot for m in('car','walk','bike','bus')}; mins={m:M[m][0]/M[m][1] for m in M}; print('survey',{k:round(v,3) for k,v in want.items()},'minutes',mins)
P={'walk':[1.,1.],'bike':[-1.,.3],'bus':-1.}
def model():
    e={'car':np.ones_like(km),'walk':np.exp(P['walk'][0]-P['walk'][1]*km),'bike':np.exp(P['bike'][0]-P['bike'][1]*km),'bus':np.where(bus,np.exp(P['bus']),0)}; t=sum(e.values()); return {m:v/t for m,v in e.items()}
for step in range(4000):
    q=model(); s={m:float((q[m]*n).sum()/n.sum()) for m in q}; P['bus']+=.5*math.log(want['bus']/s['bus'])
    for m in SPEED:
        t=float((q[m]*n*km).sum()/(q[m]*n).sum())*1000/SPEED[m]; P[m][1]=max(.01,P[m][1]*(t/mins[m])**.1); P[m][0]+=.5*math.log(want[m]/s[m])
q=model(); got={m:float((q[m]*n).sum()/n.sum()) for m in q}; gm={m:float((q[m]*n*km).sum()/(q[m]*n).sum())*1000/SPEED[m] for m in SPEED}; print('model ',{k:round(v,3) for k,v in got.items()},'minutes',gm,P)
net=json.load(open('public/data/net.json')); zones=len(net['zones']); gates=net['gates']; d=json.load(open('public/data/population.json')); v=np.frombuffer(base64.b64decode(d['data']),'<u2').reshape(-1,5); home,work=v[:,0].astype(int),v[:,1].astype(int)
inH,inW=home>=gates,work>=gates; both=inH&inW; jobs=np.bincount(work[both],minlength=zones); homes=np.bincount(home[both],minlength=zones)
N=[(a[0]/10,a[1]/10) for a in (net['nodes'][i] for i in net['zones'])]; Z=np.array(N)
pen=lambda p:np.hypot(Z[gates:,0]-p[0],Z[gates:,1]-p[1]).min()<450
far={'out':[[],[],[]],'in':[[],[],[]]}
for r in csvgz('me_od_main_JT00_2022.csv.gz'):
    h,w=r['h_geocode'],r['w_geocode']
    if h not in place or w not in place or not(h in local or w in local): continue
    a,b=xy(h),xy(w); A,B=h in local and pen(a),w in local and pen(b)
    if A==B: continue
    L=far['out' if A else 'in']; L[0].append(math.hypot(a[0]-b[0],a[1]-b[1])/1000*DETOUR); L[1].append(served(w if A else h)); L[2].append(int(r['S000']))
def bins(L):
    k,b,c=map(np.array,L); out=[]
    for lo,hi in((0,1.5),(1.5,3),(3,5),(5,8),(8,15),(15,999)):
        for on in(False,True):
            i=(k>=lo)&(k<hi)&(b==on)
            if c[i].sum(): out.append([round(float((k[i]*c[i]).sum()/c[i].sum()),2),int(on),round(float(c[i].sum()/c.sum()),4)])
    return out
R=lambda x:round(x,4)
out={'year':'2022-2023','stop':STOP,'detour':DETOUR,'occupancy':R(occ[0]/occ[1]),'fit':{'walk':[R(x) for x in P['walk']],'bike':[R(x) for x in P['bike']],'bus':R(P['bus'])},'survey':{k:R(x) for k,x in want.items()},'model':{k:R(x) for k,x in got.items()},
 'homes':{'inside':R(float(both.sum()/inH.sum())),'to':jobs.tolist(),'far':bins(far['out'])},'jobs':{'inside':R(float(both.sum()/inW.sum())),'to':homes.tolist(),'far':bins(far['in'])}}
json.dump(out,open('public/data/travel.json','w'),separators=(',',':')); print({k:x for k,x in out.items() if k not in('homes','jobs')},out['homes']['inside'],out['jobs']['inside'],out['homes']['far'])
