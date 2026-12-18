import { readFileSync } from 'node:fs';
// @ts-expect-error untyped world-side module
import { buildGraph, assign } from '../../src/sim.js';
import { goreLanes } from '../src/gore';
import { JAM, Sim, type Trip } from '../src/engine';
import { summarize, type Results } from '../src/metrics';
import { Network, type Point } from '../src/network';
import { commuteTrips, decodePopulation, type PopulationFile } from '../src/population';
import { BUS, busLanes, Transit, type TransitFile } from '../src/transit';
import { toSpec, type TwinNet } from '../src/twin';
import { bodyOverlaps } from '../test/fixtures';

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
const spec = toSpec(g, raw as TwinNet, flags.map((b) => (b === 3 ? 1 : 0)), res.v);
const file = JSON.parse(readFileSync('../public/data/transit.json', 'utf8')) as TransitFile;
const people = decodePopulation(JSON.parse(readFileSync('../public/data/population.json', 'utf8')) as PopulationFile, raw.zones);
const arcTime = res.t as ArrayLike<number>;
const cars = new Network(spec), withBuses = new Network(busLanes(spec, file.stats.wrongWayEdges ?? []));
const day = commuteTrips(people, cars, FROM, TO, { time: (e) => arcTime[e.id]!, gates: raw.zones.slice(0, raw.gates) });
const seconds = TO - FROM;
const isBus = (id: number) => id >= BUS.firstId && id < BUS.firstId + file.trips.length;

function run(net: Network, trips: Trip[], transit?: Transit) {
  const sim = new Sim(net);
  sim.setClock(FROM);
  const placed = transit?.serve(sim, 'weekday', TO);
  sim.addTrips(trips);
  const t0 = performance.now();
  let pairs = 0, busPairs = 0, longest = 0;
  for (let k = 0; k < seconds; k += 60) {
    sim.run(60);
    for (const [a, b] of bodyOverlaps(sim)) { pairs++; if (isBus(a) || isBus(b)) busPairs++; }
    for (const c of sim.byId.values()) if (c.kind === 'bus' && c.dwell <= 0) longest = Math.max(longest, c.stuck);
  }
  return { sim, placed, r: summarize(sim, seconds), secs: (performance.now() - t0) / 1000, pairs, busPairs, longest };
}

const base = run(cars, day.trips);
const shifted = run(cars, day.trips.map((t) => ({ ...t, depart: t.depart + 2 })));
const transit = new Transit(file, withBuses, { people, gates: raw.zones.slice(0, raw.gates) });
const both = run(withBuses, day.trips, transit);
const runs = transit.runs('weekday');
const matched = runs.reduce((t, r) => t + r.boards.length, 0);
const hhmm = (t: number) => `${Math.floor(t / 3600)}:${String(Math.floor((t % 3600) / 60)).padStart(2, '0')}`;

console.log(`${hhmm(FROM)} to ${hhmm(TO)} weekday. ${day.trips.length} commuter car trips. METRO: ${transit.lines.length} patterns, ${transit.unroutable.length} unroutable; ${runs.length} weekday bus trips.`);
console.log(`Riders: ${transit.perRun.toFixed(1)} a bus trip on average (our estimate from METRO's published ridership), ${runs.reduce((t, r) => t + [...r.want.values()].reduce((s, l) => s + l.length, 0), 0)} a weekday; ${matched} transit commuter legs matched to a bus, ${transit.unassigned} not (no single bus from a stop within ${BUS.walk} m, or needs a transfer).`);
console.log(`\n| Car measure | Cars only (npm run day) | Cars only, every trip 2 s later | Cars and buses |\n| --- | ---: | ---: | ---: |`);
const row = (name: string, f: (r: Results) => string) => console.log(`| ${name} | ${f(base.r)} | ${f(shifted.r)} | ${f(both.r)} |`);
row('Car trips finished', (r) => String(r.trips));
row('Still on the road', (r) => String(r.onRoad));
row('Average trip', (r) => `${r.meanMinutes.toFixed(1)} min`);
row('Average speed', (r) => `${r.meanMph.toFixed(1)} mph`);
row('Trip time stopped', (r) => `${(r.shareStopped * 100).toFixed(0)}%`);
row('Car miles', (r) => r.vehicleMiles.toFixed(0));
row('Detours', (r) => String(r.detours));
row('Gave up (all vehicles)', (r) => String(r.gaveUp));
console.log(`| Overlapping pairs, sampled each minute | ${base.pairs} | ${shifted.pairs} | ${both.pairs} |`);
console.log(`| Simulated in | ${base.secs.toFixed(0)} s | ${shifted.secs.toFixed(0)} s | ${both.secs.toFixed(0)} s |`);

const b = transit.measures(), sim = both.sim;
const departed = new Set(sim.events.filter((e) => e.type === 'depart').map((e) => e.id));
const arrived = new Set(sim.finished.filter((f) => f.kind === 'bus').map((f) => f.id));
const onRoad = [...sim.byId.values()].filter((c) => c.kind === 'bus');
const gone = [...departed].filter((id) => !arrived.has(id) && !sim.byId.has(id)).length;
const stuck = onRoad.filter((c) => c.dwell <= 0 && c.stuck >= JAM.detour).length;
console.log(`\nBuses: ${b.buses} (${both.placed!.placed} placed mid-route at ${hhmm(FROM)}, ${both.placed!.missed} could not be placed, ${both.placed!.scheduled} scheduled); ${arrived.size} finished, ${onRoad.length} still on the road, ${stuck} stuck a minute or more at the end, ${gone} gave up. Longest wait outside a stop: ${(both.longest / 60).toFixed(1)} min.`);
console.log(`Overlapping pairs with a bus, sampled each minute: ${both.busPairs}.`);
console.log(`\n| Bus measure | Value |\n| --- | ---: |`);
console.log(`| Riders carried | ${b.riders} |`);
console.log(`| Left behind (bus full) | ${b.leftBehind} |`);
console.log(`| Peak load (${BUS.seats} seats, ${BUS.capacity} most allowed) | ${b.peakLoad} on route ${b.peakLine} |`);
console.log(`| Average dwell at a served stop | ${b.meanDwell.toFixed(1)} s |`);
console.log(`| Stop departures timed | ${b.departures} |`);
console.log(`| Average lateness | ${b.meanLate.toFixed(1)} min |`);
console.log(`| On time (under 1 min early to under 6 min late, METRO's standard) | ${(b.onTime * 100).toFixed(0)}% |`);
console.log(`| Early / late | ${(b.early * 100).toFixed(0)}% / ${(b.late * 100).toFixed(0)}% |`);
console.log(`| Headway pairs / headway variation (CV) | ${b.headways} / ${b.headwayCv.toFixed(2)} |`);
console.log(`| Bunched (gap under half the scheduled gap) | ${(b.bunched * 100).toFixed(0)}% |`);
