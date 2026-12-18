import { readFileSync } from 'node:fs';
// @ts-expect-error untyped world-side module
import { buildGraph, assign } from '../../src/sim.js';
import { goreLanes } from '../src/gore';
import { type Trip } from '../src/engine';
import { compare, type Results } from '../src/metrics';
import { type Point } from '../src/network';
import { Network } from '../src/network';
import { RouteSampler, toSpec, type TwinNet } from '../src/twin';

const STREET = process.argv[3] ?? 'Commercial St';
const WARM = 900, MEASURE = 1800;

function mulberry32(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const raw = JSON.parse(readFileSync(process.argv[2] ?? '../public/data/net.json', 'utf8'));
goreLanes(raw, buildGraph(raw));
for (const e of raw.edges) {
  const P: Point[] = [];
  for (let i = 0; i < e.p.length; i += 2) P.push([e.p[i] / 10, e.p[i + 1] / 10]);
  e.P = P;
}
const bytes = Buffer.from(raw.od, 'base64'), zn = raw.zones.length;
const od = new Float64Array(zn * zn);
for (let i = 0; i < zn * zn; i++) od[i] = (bytes[i * 2]! | (bytes[i * 2 + 1]! << 8)) / 20;

async function network(closed: Set<number>) {
  const changes = new Map([...closed].map((i) => [i, 'closed']));
  const g = buildGraph(raw, changes);
  const res = await assign(g, raw.zones, od, { iters: 14 });
  const flags = new Uint8Array(raw.edges.length);
  for (let a = 0; a < g.m; a++) flags[g.edge[a]] |= g.dir[a] > 0 ? 1 : 2;
  return { g, res, spec: toSpec(g, raw as TwinNet, flags.map((b) => (b === 3 ? 1 : 0)), res.v) };
}

const closed = new Set<number>(raw.edges.flatMap((e: { n: string }, i: number) => (e.n === STREET ? [i] : [])));
const base = await network(new Set());
const edited = await network(closed);
const perHour = od.reduce((a, b) => a + b, 0);
const sampler = new RouteSampler(base.g, raw.zones, od, base.res, new Network(base.spec));
const rand = mulberry32(7);
const trips: Trip[] = [];
const total = Math.round((perHour * (WARM + MEASURE)) / 3600);
for (let k = 0; k < total; k++) {
  const r = sampler.route(rand);
  if (r?.length) trips.push({ id: k + 1, depart: (k * (WARM + MEASURE)) / total, route: r, speedFactor: 0.85 + rand() * 0.3 });
}
const t0 = performance.now();
const r = compare(base.spec, edited.spec, trips, MEASURE, WARM);
const ms = performance.now() - t0;

const row = (label: string, f: (x: Results) => number, d = 1) => `| ${label} | ${f(r.before).toFixed(d)} | ${f(r.after).toFixed(d)} | ${(f(r.after) - f(r.before)).toFixed(d)} |`;
console.log(`Closing ${STREET}: ${closed.size} segments. ${trips.length} trips over ${(WARM + MEASURE) / 60} simulated minutes at the busiest-hour rate (${Math.round(perHour)} an hour); first ${WARM / 60} minutes warm-up. Both runs in ${(ms / 1000).toFixed(1)} s. Trips with no route after the closure: ${r.lostTrips}.\n`);
console.log('| | Before | After | Change |\n| --- | ---: | ---: | ---: |');
console.log(row('Trips finished', (x) => x.trips, 0));
console.log(row('Average trip, minutes', (x) => x.meanMinutes, 2));
console.log(row('Average speed, mph', (x) => x.meanMph, 1));
console.log(row('Share of trip time stopped', (x) => x.shareStopped * 100, 1) + ' (percentage points)');
console.log(row('Vehicle miles', (x) => x.vehicleMiles, 0));
console.log(row('Cars on the road at the end', (x) => x.onRoad, 0));
const flows = (x: Results) => new Map(x.streets.map((s) => [s.base, s]));
const [fb, fa] = [flows(r.before), flows(r.after)];
const byName = new Map<string, { before: number; after: number }>();
for (const [b, s] of fb) {
  const name = s.name ?? 'Unnamed';
  const e = byName.get(name) ?? { before: 0, after: 0 };
  e.before = Math.max(e.before, s.perHour);
  e.after = Math.max(e.after, fa.get(b)?.perHour ?? 0);
  byName.set(name, e);
}
const changed = [...byName.entries()].filter(([n]) => n !== STREET).sort((a, b) => Math.abs(b[1].after - b[1].before) - Math.abs(a[1].after - a[1].before)).slice(0, 10);
console.log('\nStreets whose busiest segment changed most, cars an hour\n\n| Street | Before | After |\n| --- | ---: | ---: |');
for (const [n, e] of changed) console.log(`| ${n} | ${Math.round(e.before)} | ${Math.round(e.after)} |`);
console.log('\nLongest queues before the change, cars\n\n| Street | Longest queue in one lane | Delay per car passing, s | Cars an hour |\n| --- | ---: | ---: | ---: |');
for (const q of r.before.queues.slice(0, 10)) console.log(`| ${q.name ?? 'Unnamed'} | ${q.maxQueue} | ${q.delayPerCar.toFixed(0)} | ${Math.round(q.perHour)} |`);
