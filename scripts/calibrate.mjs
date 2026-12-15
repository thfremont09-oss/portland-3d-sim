import fs from 'fs'; import {buildGraph,assign,K_PEAK} from '../site/src/sim.js';
const raw=JSON.parse(fs.readFileSync('site/data/net0.json')); const net={...raw,nodes:raw.nodes};
const g=buildGraph(net),Z=net.zones,n=Z.length,zw=net.zw;
// target flow per arc at the busiest hour
const T=new Float64Array(g.m),W=new Float64Array(g.m);
for(let a=0;a<g.m;a++){const e=net.edges[g.edge[a]];T[a]=e.v*K_PEAK*(e.lf&&e.lb?.5:1);W[a]=e.v>0?(e.m?1:.4):0;}
// which gateways can trips start from / end at
const out=Z.map(z=>g.start[z+1]-g.start[z]>0),inn=Z.map(z=>{for(let a=0;a<g.m;a++)if(g.to[a]===z)return true;return false});
const gv=Z.map((z,i)=>{if(i>=net.gates)return 0;const e=net.edges.find(e=>e.a===z||e.b===z);return e.v*K_PEAK*(e.lf&&e.lb?.5:1)});
let P=zw.map((w,i)=>i<net.gates?(out[i]?gv[i]:0):w[0]*.35+w[1]*.5+3),A=zw.map((w,i)=>i<net.gates?(inn[i]?gv[i]:0):w[0]*.25+w[1]*.8+3);
const xy=Z.map(z=>net.nodes[z].map(v=>v/10)); const OD=new Float64Array(n*n); const As=A.reduce((a,b)=>a+b);
for(let o=0;o<n;o++)for(let d=0;d<n;d++)if(o!==d){const L=Math.hypot(xy[o][0]-xy[d][0],xy[o][1]-xy[d][1]);const imp=o<net.gates&&d<net.gates?.8:Math.exp(-L/2600)*(L<250?.2:1);OD[o*n+d]=P[o]*A[d]/As*imp;}
const stat=(v,f)=>{let s=0,t=0,c=0,r=0,m=0;const xs=[],ys=[];for(let a=0;a<g.m;a++){const e=net.edges[g.edge[a]];if(!f(e)||!T[a])continue;xs.push(T[a]);ys.push(v[a]);s+=(v[a]-T[a])**2;t+=T[a];c++}
 const mx=xs.reduce((a,b)=>a+b)/c,my=ys.reduce((a,b)=>a+b)/c;let sxy=0,sx=0,sy=0;xs.forEach((x,i)=>{sxy+=(x-mx)*(ys[i]-my);sx+=(x-mx)**2;sy+=(ys[i]-my)**2});
 const geh=xs.filter((x,i)=>Math.sqrt(2*(x-ys[i])**2/(x+ys[i]+1e-9))<5).length/c;return{n:c,rmse:+(100*Math.sqrt(s/c)/(t/c)).toFixed(1),r2:+(sxy*sxy/sx/sy).toFixed(3),geh5:+(100*geh).toFixed(0),ratio:+(my/mx).toFixed(2)}};
let best=null;
for(let it=0;it<90;it++){
  const r=await assign(g,Z,OD,{iters:8,keep:2}); const F=new Float64Array(n*n),C=new Float64Array(n*n);
  const lr=new Float64Array(g.m);for(let a=0;a<g.m;a++)lr[a]=W[a]*Math.max(-1.2,Math.min(1.2,Math.log((T[a]+4)/(r.v[a]+4))));
  for(const tree of r.trees)for(let o=0;o<n;o++){const p=tree[o];for(let d=0;d<n;d++){if(o===d||!OD[o*n+d])continue;let u=Z[d],s=0,w=0;while(u!==Z[o]){const a=p[u];if(a<0){s=0;w=0;break}s+=lr[a];w+=W[a];u=g.from[a]}if(w){F[o*n+d]+=s/w;C[o*n+d]++}}}
  const damp=it<50?.55:.3; for(let i=0;i<n*n;i++)if(C[i])OD[i]*=Math.exp(damp*F[i]/C[i]);
  if(it%15===14||it===89){const q=await assign(g,Z,OD,{iters:14});const s=stat(q.v,e=>e.m);console.log(it+1,'measured',JSON.stringify(s),'all',JSON.stringify(stat(q.v,()=>true)),'trips/h',Math.round(OD.reduce((a,b)=>a+b)),'lost',Math.round(q.lost));if(!best||s.rmse<best.s.rmse)best={s,all:stat(q.v,()=>true),OD:OD.slice(),v:q.v}}
}
let k=0;const enc=new Uint16Array(n*n);for(let i=0;i<n*n;i++){enc[i]=Math.min(65535,Math.round(best.OD[i]*20));if(enc[i])k++}
const od2=Float64Array.from(enc,x=>x/20),t0=Date.now(),q=await assign(g,Z,od2,{iters:14});console.log('assign ms',Date.now()-t0,'nonzero',k,JSON.stringify(stat(q.v,e=>e.m)));
raw.od=Buffer.from(enc.buffer).toString('base64');raw.fit={measured:stat(q.v,e=>e.m),all:stat(q.v,()=>true),trips:Math.round(od2.reduce((a,b)=>a+b))};
fs.writeFileSync('site/data/net.json',JSON.stringify(raw));
const big=[...T.keys()].filter(a=>net.edges[g.edge[a]].m).sort((a,b)=>Math.abs(q.v[b]-T[b])-Math.abs(q.v[a]-T[a])).slice(0,12).map(a=>[net.edges[g.edge[a]].n,Math.round(T[a]),Math.round(q.v[a])]);console.log(JSON.stringify(big));
