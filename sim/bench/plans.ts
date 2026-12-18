import { readFileSync } from 'node:fs';
// @ts-expect-error untyped world-side module
import { buildGraph, assign } from '../../src/sim.js';
import { Sim } from '../src/engine';
import { goreLanes } from '../src/gore';
import { summarize } from '../src/metrics';
import { Network, type Point } from '../src/network';
import { dailyPlans, type PlacesFile, type PlannedCar } from '../src/plans';
import { decodePopulation, type PopulationFile } from '../src/population';
import { toSpec, type TwinNet } from '../src/twin';
import { walkNet } from '../src/walk';

const [FROM, TO] = (process.argv[2] ?? '7-9').split('-').map((h) => Number(h) * 3600) as [number, number];
const raw = JSON.parse(readFileSync('../public/data/net.json', 'utf8'));
for (const e of raw.edges) {
  const P: Point[] = [];
  for (let i = 0; i < e.p.length; i += 2) P.push([e.p[i] / 10, e.p[i + 1] / 10]);
  e.P = P;
}
const bytes = Buffer.from(raw.od, 'base64'), zn = raw.zones.length;
const od = new Float64Array(zn * zn);
for (let i = 0; i < zn * zn; i++) od[i] = (bytes[i * 2]! | (bytes[i * 2 + 1]! << 8)) / 20;
goreLanes(raw, buildGraph(raw));
const g = buildGraph(raw);
const res = await assign(g, raw.zones, od, { iters: 14 });
const flags = new Uint8Array(raw.edges.length);
for (let a = 0; a < g.m; a++) flags[g.edge[a]] |= g.dir[a] > 0 ? 1 : 2;
const net = new Network(toSpec(g, raw as TwinNet, flags.map((b) => (b === 3 ? 1 : 0)), res.v));

const people = decodePopulation(JSON.parse(readFileSync('../public/data/population.json', 'utf8')) as PopulationFile, raw.zones);
const places = JSON.parse(readFileSync('../public/data/places.json', 'utf8')) as PlacesFile;
const walk = walkNet(raw.nodes.map(([x, z]: number[]) => [x! / 10, z! / 10] as Point), raw.edges, raw.signals);
const plans = dailyPlans(people, places, net, walk, raw.zones.slice(0, raw.gates));
const inWindow = (c: PlannedCar) => c.depart >= FROM && c.depart < TO;
const count = (xs: { purpose: string }[]) => Object.entries(xs.reduce<Record<string, number>>((m, x) => ((m[x.purpose] = (m[x.purpose] ?? 0) + 1), m), {})).map(([k, n]) => `${k} ${n}`).join(', ');
console.log(`${FROM / 3600}:00 to ${TO / 3600}:00. Car trips: ${count(plans.cars.filter(inWindow))}. Walks: ${count(plans.walks.filter((w) => w.depart >= FROM && w.depart < TO))}. Unrouted all day: ${plans.unrouted}.`);

function run(cars: PlannedCar[]) {
  const sim = new Sim(net);
  sim.setClock(FROM);
  sim.schedule(cars.filter(inWindow));
  sim.run(TO - FROM);
  return sim;
}
const all = run(plans.cars), none = run(plans.cars.filter((c) => c.purpose !== 'school'));
for (const [label, sim] of [['With school trips', all], ['Without', none]] as const) {
  const r = summarize(sim, TO - FROM);
  console.log(`${label}: finished ${r.trips}, on the road ${r.onRoad}, average ${r.meanMph.toFixed(1)} mph, ${(r.shareStopped * 100).toFixed(0)}% of trip time stopped.`);
}

console.log('\n| School | Drop-off cars | Street to the school | Longest queue with / without school trips | Delay, car-minutes, with / without |\n| --- | ---: | --- | ---: | ---: |');
for (const school of places.schools) {
  const drops = plans.cars.filter((c) => c.place === school.place && c.stops && inWindow(c));
  const curbs = new Map<number, number>();
  for (const c of drops) curbs.set(c.stops![0]!.edge, (curbs.get(c.stops![0]!.edge) ?? 0) + 1);
  for (const [id, n] of [...curbs].sort((a, b) => b[1] - a[1]).slice(0, 2)) {
    const e = net.edge(id), w = all.stats.get(id)!, o = none.stats.get(id)!;
    console.log(`| ${places.places[school.place]!.name} | ${n} of ${drops.length} | ${e.name ?? 'Unnamed'} #${id} | ${w.maxQueue} / ${o.maxQueue} | ${(w.delay / 60).toFixed(0)} / ${(o.delay / 60).toFixed(0)} |`);
  }
}

const worse = [...all.stats].filter(([id]) => !net.edge(id).connector).map(([id, s]) => [id, (s.delay - (none.stats.get(id)?.delay ?? 0)) / 60] as const).sort((a, b) => b[1] - a[1]).slice(0, 8);
console.log('\n| Street with the most added delay from school trips | Car-minutes added |\n| --- | ---: |');
for (const [id, m] of worse) console.log(`| ${net.edge(id).name ?? 'Unnamed'} #${id} | ${m.toFixed(0)} |`);
