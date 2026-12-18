import { readFileSync } from 'node:fs';
// @ts-expect-error untyped world-side module
import { buildGraph, assign } from '../../src/sim.js';
import { goreLanes } from '../src/gore';
import { Sim } from '../src/engine';
import { summarize } from '../src/metrics';
import { Network, type Point } from '../src/network';
import { commuteTrips, decodePopulation, type PopulationFile } from '../src/population';
import { toSpec, type TwinNet } from '../src/twin';

const [FROM, TO] = (process.argv[2] ?? '7-9').split('-').map((h) => Number(h) * 3600) as [number, number];
const raw = JSON.parse(readFileSync('../public/data/net.json', 'utf8'));
goreLanes(raw, buildGraph(raw));
for (const e of raw.edges) {
  const P: Point[] = [];
  for (let i = 0; i < e.p.length; i += 2) P.push([e.p[i] / 10, e.p[i + 1] / 10]);
  e.P = P;
}
const bytes = Buffer.from(raw.od, 'base64'), zn = raw.zones.length;
const od = new Float64Array(zn * zn);
for (let i = 0; i < zn * zn; i++) od[i] = (bytes[i * 2]! | (bytes[i * 2 + 1]! << 8)) / 20;
const g = buildGraph(raw);
const res = await assign(g, raw.zones, od, { iters: 14 });
const flags = new Uint8Array(raw.edges.length);
for (let a = 0; a < g.m; a++) flags[g.edge[a]] |= g.dir[a] > 0 ? 1 : 2;
const net = new Network(toSpec(g, raw as TwinNet, flags.map((b) => (b === 3 ? 1 : 0)), res.v));

const file = JSON.parse(readFileSync('../public/data/population.json', 'utf8')) as PopulationFile;
const people = decodePopulation(file, raw.zones);
const arcTime = res.t as ArrayLike<number>;
const day = commuteTrips(people, net, FROM, TO, process.argv[3] === 'free' ? { variants: 1, spread: 0, gates: raw.zones.slice(0, raw.gates) } : { time: (e) => arcTime[e.id]!, gates: raw.zones.slice(0, raw.gates) });
const hours = (TO - FROM) / 3600;
console.log(`${people.length} people. ${FROM / 3600}:00 to ${TO / 3600}:00: ${Object.entries(day.byMode).map(([m, n]) => `${m} ${n}`).join(', ')}. Car trips ${day.trips.length}, unroutable ${day.unrouted}.`);
console.log(`Commuter car trips an hour: ${Math.round(day.trips.length / hours)}; the traffic model's busiest-hour table holds ${Math.round(od.reduce((a, b) => a + b, 0))} trips an hour of every purpose.`);
const sim = new Sim(net);
sim.addTrips(day.trips);
const t0 = performance.now();
sim.run(TO - FROM);
const r = summarize(sim, TO - FROM);
console.log(`Simulated in ${((performance.now() - t0) / 1000).toFixed(1)} s. Finished ${r.trips}, still on the road ${r.onRoad}, detours ${r.detours}, gave up ${r.gaveUp}, ramp merges ${sim.merges}, average trip ${r.meanMinutes.toFixed(1)} min at ${r.meanMph.toFixed(1)} mph, ${(r.shareStopped * 100).toFixed(0)}% of trip time stopped.`);
console.log('\n| Busiest street segment | Cars an hour |\n| --- | ---: |');
for (const s of r.busiest.slice(0, 8)) console.log(`| ${s.name ?? 'Unnamed'} | ${Math.round(s.perHour)} |`);
if (process.argv.includes('--why')) {
  const why = new Map<string, number>();
  const at = new Map<number, number>();
  for (const c of sim.byId.values()) {
    if (c.v > 0.5) continue;
    const e = c.route[c.idx]!;
    const k = c.waitingFor === -2 ? 'next street full' : c.waitingFor === -1 ? 'box not clear' : c.waitingFor > 0 ? 'yielding to a car' : c.hold ? 'red or wrong lane' : 'queued behind';
    why.set(k, (why.get(k) ?? 0) + 1);
    if (c === sim.lanes.get(e.id)![c.lane]![0]) at.set(e.id, (at.get(e.id) ?? 0) + sim.lanes.get(e.id)!.reduce((n, l) => n + l.length, 0));
  }
  console.log('\nStopped cars by reason', Object.fromEntries(why));
  console.log('\n| Head of a queue | Reason | Cars on street | Next street |\n| --- | --- | ---: | --- |');
  for (const [id, n] of [...at.entries()].sort((a, b) => b[1] - a[1]).slice(0, 12)) {
    const e = net.edge(id), c = sim.lanes.get(id)!.flat().sort((a, b) => b.s - a.s)[0]!;
    const nx = c.route[c.idx + 1];
    console.log(`| ${e.name} #${id} (${e.priority}) | ${c.waitingFor === -2 ? 'next full' : c.waitingFor === -1 ? 'box' : c.waitingFor > 0 ? 'yield' : c.hold ? 'red/lane' : 'other'} | ${n} | ${nx ? `${nx.name} #${nx.id} (${nx.priority}) ${sim.lanes.get(nx.id)!.map((l) => l.length).join('/')} of ~${Math.floor(nx.length / 6.5)}/lane` : 'end'} |`);
  }
}
if (process.argv.includes('--root')) {
  const ends = new Map<string, number>();
  for (const start of (process.env.START ?? '811').split(',').map(Number)) {
    let id = start;
    const path: number[] = [];
    let end = '';
    for (;;) {
      if (path.includes(id)) { end = `cycle: ${path.slice(path.indexOf(id)).map((x) => `${net.edge(x).name}#${x}`).join(' > ')}`; break; }
      path.push(id);
      const e = net.edge(id);
      const head = sim.lanes.get(id)!.flat().sort((a, b) => b.s - a.s)[0];
      if (!head || head.v > 0.5) { end = `free: ${e.name}#${id}`; break; }
      const nx = head.route[head.idx + 1];
      if (!nx) { end = `trip end on ${e.name}#${id}`; break; }
      if (head.waitingFor > 0) { const y = sim.byId.get(head.waitingFor)!; id = y.route[y.idx]!.id; continue; }
      id = nx.id;
    }
    console.log(`${net.edge(start).name}#${start}: ${path.length} streets -> ${end}`);
  }
}
