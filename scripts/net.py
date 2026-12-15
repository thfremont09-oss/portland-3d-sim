# Street network from MaineDOT's 2025 AADT layer (measured + estimated volumes), with posted speeds from the city copy of MDOT_Public_Roads
import json,math,pickle,collections as C,re
import numpy as np
from shapely.geometry import shape,LineString,Point
from shapely.strtree import STRtree
exec(open('scripts/build.py').read().split('# ---------- terrain')[0])
S=pickle.load(open('raw/stage1.pkl','rb')); keep=pen.buffer(60)
sp=[];sg=[]
for f in L('roads'): sp.append(f['properties']);sg.append(P(shape(f['geometry'])))
st=STRtree(sg)
DEF={'Local':25,'Major Collector':25,'Minor Arterial':25,'Other Principal Arterial':30,'Interstate':50,'Other Freeway or Expressway':40}
segs=[]
for f in L('aadt'):
    g=P(shape(f['geometry'])); p=f['properties']
    for l in ([g] if g.geom_type=='LineString' else list(g.geoms)):
        if l.length<2 or not keep.intersects(l): continue
        if not keep.covers(l):
            l2=l.intersection(pen.buffer(330)); l=max([l2] if l2.geom_type=='LineString' else l2.geoms,key=lambda q:q.length)
        s=p['thrulanexsp'] or ''; r=s.count('RTL'); q=s.count('LTL'); c=list(l.coords)
        ow=0 if (r and q) or not(r or q) else 1
        if ow and not r: c=c[::-1]
        m=l.interpolate(.5,True); near=[i for i in st.query(m.buffer(12)) if sg[i].distance(m)<12]
        same=[i for i in near if (sp[i]['strtname'] or '')[:5].upper()==(p['streetname'] or '')[:5].upper()] or near
        posted=next((sp[i]['speed_lim'] for i in sorted(same,key=lambda i:sg[i].distance(m)) if sp[i]['speed_lim']),0)
        segs.append(dict(c=[(round(x,1),round(y,1)) for x,y in c],n=p['streetname'] or 'Unnamed',cls=p['fedfunccls'] or 'Local',ow=ow,lf=r if (r and not ow) or (ow and r) else q if ow else max(r,1),lb=0 if ow else max(q,1),
           v=int(p['aadt'] or 0),meas=p['aadtty']=='A',lc=p['last_counted'],cap=p['capacity'] or 1000,sp=posted or DEF.get(p['fedfunccls'],25),spm=bool(posted)))
print('segs',len(segs),'oneway',sum(s['ow'] for s in segs),'measured',sum(s['meas'] for s in segs),'posted speeds',sum(s['spm'] for s in segs))
# split where endpoints touch mid-segment, then snap nodes
ends=[Point(s['c'][k]) for s in segs for k in(0,-1)]; et=STRtree(ends)
out=[]
for s in segs:
    l=LineString(s['c']); cuts=set()
    for i in et.query(l.buffer(1.2)):
        d=l.project(ends[i])
        if 4<d<l.length-4 and l.distance(ends[i])<1.2: cuts.add(round(d,1))
    cs=sorted(cuts); cs=[d for k,d in enumerate(cs) if k==0 or d-cs[k-1]>3]
    from shapely.ops import substring
    for a,b in zip([0]+cs,cs+[l.length]):
        q=substring(l,a,b)
        if q.length>1.5: out.append({**s,'c':[(round(x,1),round(y,1)) for x,y in q.coords]})
nodes=[];gridn=C.defaultdict(list)
def node(p):
    k=(int(p[0]//4),int(p[1]//4))
    for a in(-1,0,1):
        for b in(-1,0,1):
            for i in gridn[(k[0]+a,k[1]+b)]:
                if math.hypot(nodes[i][0]-p[0],nodes[i][1]-p[1])<2.6: return i
    nodes.append(p);gridn[k].append(len(nodes)-1);return len(nodes)-1
for s in out: s['a']=node(s['c'][0]);s['b']=node(s['c'][-1])
# grade separation: interstate/ramps only join at shared endpoints (already true). Merge degree-2 chains of the same street
def mergeable(s,t): return all(s[k]==t[k] for k in('n','ow','lf','lb','v','meas','cls','sp'))
ch=True
while ch:
    ch=False; inc=C.defaultdict(list)
    for i,s in enumerate(out):
        if s: inc[s['a']].append(i);inc[s['b']].append(i)
    for n,ii in inc.items():
        if len(ii)!=2 or ii[0]==ii[1]: continue
        s,t=out[ii[0]],out[ii[1]]
        if not s or not t or not mergeable(s,t): continue
        if s['b']!=n: s,t=t,s
        if s['b']!=n or t['a']!=n:
            if s['ow']: continue
            if s['b']!=n: continue
            t={**t,'c':t['c'][::-1],'a':t['b'],'b':t['a']}
            if t['a']!=n: continue
        if s['a']==t['b']: continue
        out[ii[0]]={**s,'c':s['c']+t['c'][1:],'b':t['b']}; out[ii[1]]=None; ch=True; break
    out=[s for s in out if s]
# largest weakly connected component + report the rest
adj=C.defaultdict(set)
for s in out: adj[s['a']].add(s['b']);adj[s['b']].add(s['a'])
seen={};comp=0
for n in range(len(nodes)):
    if n in seen or n not in adj: continue
    q=[n];seen[n]=comp
    while q:
        u=q.pop()
        for v in adj[u]:
            if v not in seen: seen[v]=comp;q.append(v)
    comp+=1
sz=C.Counter(seen.values()); main=sz.most_common(1)[0][0]; print('components',sz.most_common(6),'edges',len(out))
for s in out: s['main']=seen[s['a']]==main
print('dropped names',C.Counter(s['n'] for s in out if not s['main']).most_common(12))
deg=C.Counter(); 
for s in out: deg[s['a']]+=1;deg[s['b']]+=1
sig=[]
for f in L('signals'):
    p=P(shape(f['geometry']))
    if not keep.covers(p): continue
    c=sorted((math.hypot(nodes[i][0]-p.x,nodes[i][1]-p.y),i) for i in deg if deg[i]>2)[0]
    sig.append((c[1],f['properties']['LOCATION'],round(c[0],1)))
print('signals',len(sig),'far',[s for s in sig if s[2]>25][:10])
pickle.dump(dict(edges=out,nodes=nodes,sig=sig),open('raw/net.pkl','wb'))
