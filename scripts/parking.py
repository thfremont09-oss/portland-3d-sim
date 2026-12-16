# Street parking spaces, from the city's 2017-2018 street sign survey and the street network.
# Run after export.py and calibrate.mjs. Needs raw/signs.geojson (fetch.py signs). Writes public/data/parking.json:
# [edge, side, type, area, hour limit, [metres along the street]]. Side 1 is to the right of the edge's own direction.
# Spaces are our estimate: one every 6.3 m where signs allow it, minus a guess for driveways.
import json,math,re,collections as C
net=json.load(open('public/data/net.json')); lots=json.load(open('public/data/parcels.json')); m=json.load(open('public/data/city.json'))['meta']
(LON0,LAT0),KX,KY=m['origin'],m['kx'],m['ky']; E=net['edges']
PARK=re.compile('PARK|HOUR')
signs=[]
for f in json.load(open('raw/signs.geojson'))['features']:
    p=f['properties']; legend=(p['SignLegend'] or '').strip().upper()
    if not f['geometry'] or not('Park' in (p['SignType'] or '') or 'Park' in (p['Symbol'] or '') or PARK.search(legend)): continue
    lon,lat=f['geometry']['coordinates'][:2]; signs.append(((lon-LON0)*KX,-(lat-LAT0)*KY,p['SignType'],legend))
skip=lambda e:e['cls']=='Interstate' or re.search('Ramp|Bridge|Route 77|Rinv|Rd Inv|Cut|Crossover',e['n'])
deg=C.Counter(); grid=C.defaultdict(list)
for i,e in enumerate(E):
    deg[e['a']]+=1; deg[e['b']]+=1
    P=e['P']=[(e['p'][k]/10,e['p'][k+1]/10) for k in range(0,len(e['p']),2)]; s=0
    for a,b in zip(P,P[1:]):
        L=math.hypot(b[0]-a[0],b[1]-a[1])
        if not skip(e):
            for gx in range(int(min(a[0],b[0])//40)-1,int(max(a[0],b[0])//40)+2):
                for gy in range(int(min(a[1],b[1])//40)-1,int(max(a[1],b[1])//40)+2): grid[gx,gy].append((i,a,b,s,L))
        s+=L
    e['L']=s
near=C.defaultdict(list)                        # signs by street side
for x,y,typ,legend in signs:
    best=None
    for i,a,b,s,L in grid.get((int(x//40),int(y//40)),[]):
        if not L: continue
        ux,uy=(b[0]-a[0])/L,(b[1]-a[1])/L; t=max(0,min(L,(x-a[0])*ux+(y-a[1])*uy)); dx,dy=x-a[0]-ux*t,y-a[1]-uy*t; d=math.hypot(dx,dy)
        if best is None or d<best[0]: best=(d,i,s+t,1 if -uy*dx+ux*dy>0 else -1)
    if best and best[0]<14: near[best[1],best[3]].append((round(best[2],1),typ,legend))
def kind(t,l):                                  # N none, S street sweeping, M pay, T time limit, L loading, P parking
    if re.search('BUS STOP|NO STOP',l): return 'N'
    if re.search('TUESDAY|WEDNESDAY|MONDAY|THURSDAY|FRIDAY|SNOW',l) and not re.search('HR|HOUR',l): return 'S'
    if re.search('METER|PAY',l): return 'M'
    if re.search(r'\b(1|2|3|4)\s*(HR|HOUR)',l): return 'T'
    if re.search('MIN|LOADING|DROP|RESERVED',l): return 'L'
    return 'N' if t=='No Parking' or 'NO PARKING' in l else 'P'
cell=C.defaultdict(list)
for i,p in enumerate(lots):
    if not p[0] or not p[0][0]: continue
    xs=[v/10 for v in p[0][0][::2]]; ys=[v/10 for v in p[0][0][1::2]]
    for gx in range(int(min(xs)//50),int(max(xs)//50)+1):
        for gy in range(int(min(ys)//50),int(max(ys)//50)+1): cell[gx,gy].append((i,xs,ys))
def zone(x,y):
    for i,xs,ys in cell.get((int(x//50),int(y//50)),[]):
        c=False; j=len(xs)-1
        for k in range(len(xs)):
            if (ys[k]>y)!=(ys[j]>y) and x<(xs[j]-xs[k])*(y-ys[k])/(ys[j]-ys[k])+xs[k]: c=not c
            j=k
        if c: return lots[i][10]
def at(e,s):
    t=0
    for a,b in zip(e['P'],e['P'][1:]):
        L=math.hypot(b[0]-a[0],b[1]-a[1])
        if s<=t+L and L: u=(s-t)/L; return a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,(b[0]-a[0])/L,(b[1]-a[1])/L
        t+=L
    return (*e['P'][-1],1,0)
chance=lambda x:(lambda t:t-math.floor(t))(math.sin(x*127.1+311.7)*43758.5453)
sig=set(net['signals']); out=[]; total=C.Counter()
for i,e in enumerate(E):
    L,w=e['L'],e['w']
    if skip(e) or L<22 or re.search('Cassidy|Z Rd|Z-Rd|Ent To|Ent$|Macmillan|Fore River|Tennis|Pier|Parking',e['n']): continue
    side={}
    for s in(1,-1):
        v=near.get((i,s),[]); k=C.Counter(kind(t,l) for _,t,l in v); posted=any(k[x] for x in 'MTPLS'); side[s]=(v,k,posted,bool(k) and not posted)
    room=w-(e['lf']+e['lb'])*2.7                # metres left once cars have their lanes
    for s in(1,-1):
        v,k,posted,banned=side[s]
        if banned: continue
        if not posted and (e['cls']!='Local' or room<(4.0 if side[-s][2] or s==-1 and not side[1][3] else 2.0)): continue
        if posted and room<1.6: continue
        zs=C.Counter()
        for f in(.2,.5,.8):
            x,y,ux,uy=at(e,L*f)
            for d in(6,14): zs[zone(x-uy*s*(w/2+d),y+ux*s*(w/2+d))]+=1
        zs.pop(None,None); z=zs.most_common(1)[0][0] if zs else ''
        area='d' if re.match('B-3|IS|WCZ|B-6|TOD',z) else 'b' if re.match('B-',z) else 'r'
        typ='M' if k['M'] else 'T' if k['T'] else 'L' if k['L'] and not k['S'] and not k['P'] else 'F'
        hrs=C.Counter(h.group(1) for _,t,l in v for h in [re.search(r'\b(\d)\s*(?:HR|HOUR)',l)] if h); lim=int(hrs.most_common(1)[0][0]) if hrs and typ in 'MT' else 0
        a0,b0=((10 if n in sig else 7 if deg[n]>2 else 3) for n in (e['a'],e['b'])); block=[]
        for q,t,l in v:
            if 'TO CORNER' in l: block.append((0,q) if q<L/2 else (q,L))
            elif 'BUS STOP' in l: block.append((q-12,q+12))
            elif kind(t,l)=='N': block.append((q-4,q+4))
        sp=[]; q=a0+3.1
        while q<L-b0-3:
            if not any(a-2.6<q<b+2.6 for a,b in block) and chance(i*31+s*7+q)>(.2 if area=='r' else .07): sp.append(round(q,1))
            q+=6.3
        if sp: out.append([i,s,typ,area,lim,sp]); total[typ]+=len(sp)
json.dump(out,open('public/data/parking.json','w'),separators=(',',':')); print('signs',len(signs),'street sides',len(out),'spaces',sum(total.values()),dict(total))
