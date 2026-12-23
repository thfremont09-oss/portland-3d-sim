# The years behind the "Through the years" slider. Writes public/data/history.json. Run after export.py, net.py and heights.py.
#   buildings: {building: [year, how, words]}, by building order like roofs.json. year 0 means no year on record.
#     how: 0 assessor's year, 1 the city's historic building research, 2 published (src/looks.js or PUBLISHED below), 3 about right,
#          4 the assessor wrote 1900, which looks like a stand-in for "old, not sure", 5 an extra building on the lot, given the main one's year,
#          6 no year, but it wasn't there for the 2020 laser scan, 7 moved later, because the map shows water where it stands
#     words: the city's own words where they say more than one year ("1903-1904", "c. 1880")
#   streets: year each street in net.json is first drawn, or 9999 if it is on none of the maps through 1975
#   gone: streets and bridges that aren't there now {n: name or "", from, to, w: width m, p: [x, z, ...] m}
#   water: {map year: [ring, ...]} land today that was water on that map, decimetres
#
# Building years: the city's own historic surveys (`--fetch` downloads them again into raw/historic_years.json), then the assessor.
# Only the lot number, street address, year, name and style are asked for. The layers also list owners: never ask for those fields.
#
# Streets and shoreline: scripts/history_traced.json, read by hand off US Geological Survey maps of Portland, free of copyright, from
# ngmdb.usgs.gov/topoview. Each map was put in the page's frame through its printed grid (NAD27, polyconic or transverse Mercator),
# then nudged until its streets sat on today's. Every one of today's streets was compared with each map by software, then by eye.
#   1891 sheet, surveyed 1889 (off by up to 100 m in places, so its shore is hand-placed against nearby streets)
#   1916 and 1941 sheets, surveyed 1914          1944 sheet, surveyed 1943-44 (Munjoy Hill is off its edge)
#   1956 sheet, photographed 1956, with changes in purple from photos taken in 1975 (Munjoy Hill is off its edge)
# A street or fill is dated to the first map that shows it, so the real date can be up to 30 years earlier. Dates with a better source:
#   Franklin: clearing began 1967, rebuilt as an arterial in the late 1960s (drawn from 1969). Vine, Deer and Chatham cleared 1958. en.wikipedia.org/wiki/Franklin_Street_(Portland,_Maine)
#   I-295: opened through Portland 1971. en.wikipedia.org/wiki/Interstate_295_(Maine)      Fore River Parkway: by 2007, same page
#   Tukey's Bridge: first 1796, today's 1960. en.wikipedia.org/wiki/Tukey%27s_Bridge
#   Vaughan's Bridge: first 1800, last taken down 1954. mainememory.net/record/20249       Veterans Bridge 1954, replaced 2012; Casco Bay Bridge 1997
import json,re,subprocess,sys,collections
import urllib.parse
P=json.load(open('public/data/parcels.json')); B=json.load(open('public/data/city.json'))['buildings']; E=json.load(open('public/data/net.json'))['edges']; tall=json.load(open('public/data/heights.json'))['buildings']; traced=json.load(open('scripts/history_traced.json'))
# The words are shown on the card. Lots whose outline is mostly newer than the year on record are here too.
PUBLISHED={'037  E006000':(1927,'')}                 # Eastland Hotel, en.wikipedia.org/wiki/The_Westin_Portland_Harborview
PUBLISHED.update({'039  B013001':(1983,'The McLellan House, from 1801, is part of this outline. Most of it is the museum building that opened in 1983.')})   # en.wikipedia.org/wiki/Portland_Museum_of_Art
BIG,EXTRA=1500,400   # m2: a stand-in year of 1900 isn't believed on a building bigger than BIG, nor the main building's year on an extra one bigger than EXTRA. Both would put the modern hospital in 1900.
def fetch():
    U='https://gis.portlandmaine.gov/maps/rest/services/HistoricResources/'; h='l2historic_designations_'; c='combineddistricts_'
    def get(u,flds):
        out=[]
        while True:
            q=urllib.parse.urlencode(dict(where='1=1',outFields=','.join(flds),returnGeometry='false',resultOffset=len(out),resultRecordCount=1000,f='json'))
            d=json.loads(subprocess.run(['curl','-sf','-m','40','-A','portland-twin/0.1',u+'/query?'+q],capture_output=True,check=True).stdout); fs=d.get('features',[]); out+=[[f['attributes'][k] for k in flds] for f in fs]
            if not fs or not d.get('exceededTransferLimit') and len(fs)<1000: return out
    json.dump({'designations':get(U+'Historic_Designations/MapServer/3',[h+x for x in('histori','histo_1','histo_2','histo_3','histo_4','histo_6','histo_9','hist_30')]),
        'noncontributing':get(U+'Noncontributing_Parcels/MapServer/10',[c+x for x in('ias_parcel_id','st_num','st_name','yrblt','name','contributing_','architectural')])},open('raw/historic_years.json','w'))
if '--fetch' in sys.argv: fetch()
rows=json.load(open('raw/historic_years.json')); lot=lambda s:re.sub(r'[^0-9A-Z]','',str(s or '').upper())
found={}
for r in rows['designations']+rows['noncontributing']:
    if r[3] and re.search(r'\d{4}',r[3]) and r[5]!='Landscape': found.setdefault(lot(r[0]),r[3].strip())
def read(t):                                      # "c. 1880 (House); 1924 (Garage)" -> [(year, roughly, label, words), ...]
    out=[]
    for part in t.split(';'):
        y=[int(v) for v in re.findall(r'1[6-9]\d\d|20[0-2]\d',part)]
        if y: out.append((y[-1] if len(y)>1 and 0<=y[-1]-y[0]<=8 else y[0],bool(re.search(r'c\.|by|<|>|post|pre|\d0s|unknown|\?',part,re.I)) or len(y)>1 and y[-1]-y[0]>8,(re.findall(r'\(([^)]*)\)',part) or [''])[0],re.sub(r'\s*\([^)]*\)','',part).strip()))
    return out
BUILT={k:int(v) for k,v in re.findall(r"""['"]([^'"]+(?:'s [^'"]+)?)['"]: (\d{4})""",re.search(r'export const BUILT = \{(.*?)\};',open('src/looks.js').read(),re.S)[1])}
SMALL=re.compile(r'garage|shed|barn|carriage|rear|storage|stable',re.I)
def size(b): r=b[0][0]; return abs(sum(r[i]*r[(i+3)%len(r)]-r[(i+2)%len(r)]*r[i+1] for i in range(0,len(r),2)))/200
on=collections.defaultdict(list)
for i,b in enumerate(B):
    if tall.get(str(i))!=0: on[b[1]].append(i)
out={}
fresh=lambda i:(tall.get(str(i)) or [0]*5)[4]==1        # wasn't there for the 2020 scan, whatever its lot's record says
for p,ids in on.items():
    late=[i for i in ids if fresh(i)]; ids=[i for i in ids if not fresh(i)]; out.update({i:[max(2021,P[p][7]) if 0<=p<len(P) else 2021,6] for i in late})
    if not ids: continue
    if p<0 or p>=len(P): out.update({i:[0,0] for i in ids}); continue
    q=P[p]; ids=sorted(ids,key=lambda i:-size(B[i])); t=found.get(lot(q[1])); parts=read(t) if t else []; side=[x for x in parts if SMALL.search(x[2])]; first=([x for x in parts if x not in side] or parts or [None])[0]
    if q[1] in PUBLISHED: main=[PUBLISHED[q[1]][0],2]+[w for w in PUBLISHED[q[1]][1:] if w]
    elif BUILT.get(q[13].strip()) or BUILT.get(q[2]): main=[BUILT.get(q[13].strip()) or BUILT[q[2]],2]
    elif 'Cemetery' in q[13]: main=[0,0]           # the year is the cemetery's, not the building's
    elif first: main=[first[0],3 if first[1] else 1]+([first[3]] if not re.fullmatch(r'\d{4}',first[3]) else [])
    elif q[7] and not (q[7]==1900 and size(B[ids[0]])>BIG): main=[q[7],4 if q[7]==1900 else 0]
    else: main=[0,0]
    out[ids[0]]=main
    for n,i in enumerate(ids[1:]):
        out[i]=[side[n][0],3 if side[n][1] else 1] if n<len(side) and len(side)==len(ids)-1 else [main[0],5] if main[0] and size(B[i])<EXTRA else [0,0]
def inside(r,x,z):
    c=False
    for i in range(0,len(r),2):
        a,b,d,e=r[i],r[i+1],r[i-2],r[i-1]
        if (b>z)!=(e>z) and x<(d-a)*(z-b)/(e-b)+a: c=not c
    return c
for i,v in out.items():
    r=B[i][0][0]; x,z=sum(r[::2])/(len(r)/2),sum(r[1::2])/(len(r)/2)
    for m,after in((1889,1914),(1914,1944),(1944,1971)):
        if 0<v[0]<=m and any(inside(w[0],x,z) for w in traced['water'][str(m)]): v[:]=[after,7]
assert [e['n'] for e in E]==[n for n,_ in traced['streets']],'net.json changed: the years in history_traced.json no longer line up'
json.dump({'count':len(B),'edges':len(E),'buildings':{str(i):out[i] for i in sorted(out)},'streets':[y for _,y in traced['streets']],'gone':traced['gone'],'water':traced['water']},open('public/data/history.json','w'),separators=(',',':'),ensure_ascii=False)
n=collections.Counter(v[1] if v[0] else 'none' for v in out.values()); print(len(out),'buildings',dict(n)); ys=sorted(v[0] for v in out.values() if v[0]); print('first',ys[:20]); print({y:sum(v<=y for v in ys) for y in range(1780,2030,20)},{y:sum(v<=y for v in ys) for y in(1889,1900,1914)})
