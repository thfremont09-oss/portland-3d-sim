import { readFileSync } from 'node:fs';
import os from 'node:os';
// @ts-expect-error untyped world-side module
import { buildGraph, assign } from '../../src/sim.js';
import { goreLanes } from '../src/gore';
import { CAR, Sim, YIELD } from '../src/engine';
import { Network, type Point } from '../src/network';
import { RouteSampler, toSpec, type TwinNet } from '../src/twin';

const DT = 0.2;
const WARM_S = 60;
const MEASURE_S = 120;
const STUCK_S = 75;
const SPAWN_PER_STEP = 12;
const SIZES = (process.argv[3] ?? '1000,5000,20000').split(',').map(Number);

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

const tAssign = performance.now();
const g = buildGraph(raw);
const res = await assign(g, raw.zones, od, { iters: 14 });
const assignMs = performance.now() - tAssign;

const flags = new Uint8Array(raw.edges.length);
for (let a = 0; a < g.m; a++) flags[g.edge[a]] |= g.dir[a] > 0 ? 1 : 2;
const both = flags.map((b) => (b === 3 ? 1 : 0));
const spec = toSpec(g, raw as TwinNet, both, res.v);
const net = new Network(spec);
const sampler = new RouteSampler(g, raw.zones, od, res, net);

let jam = 0;
for (const e of net.edges.values()) jam += (e.length * e.lanes) / (CAR.length + CAR.minGap);

function run(target: number) {
  const sim = new Sim(net, DT);
  const rand = mulberry32(target);
  let id = 1, stuck = 0, finished = 0;
  const place = (mid: boolean) => {
    const r = sampler.route(rand);
    if (!r || !r.length) return;
    const k = mid ? sampler.startOn(r, rand) : 0;
    const e = net.edge(r[k]!);
    sim.place(id++, r, k, mid ? rand() * e.length : 0, e.speed * 0.5);
  };
  for (let tries = target * 5; sim.count < target && tries > 0; tries--) place(true);
  const placed = sim.count;
  const tick = () => {
    sim.step();
    finished += sim.finished.length;
    sim.finished.length = 0;
    for (const c of sim.byId.values()) if (c.stuck > STUCK_S) { sim.remove(c.id); stuck++; }
    for (let i = 0; i < SPAWN_PER_STEP && sim.count < target; i++) place(false);
  };
  for (let i = 0; i < WARM_S / DT; i++) tick();
  let onRoad = 0, stepMs = 0;
  sim.blocked = 0;
  const steps = MEASURE_S / DT;
  finished = 0;
  stuck = 0;
  for (let i = 0; i < steps; i++) {
    const t0 = performance.now();
    tick();
    stepMs += performance.now() - t0;
    onRoad += sim.count;
  }
  const f0 = performance.now();
  for (let i = 0; i < 20; i++) sim.frame(0.1);
  const frameMs = (performance.now() - f0) / 20;
  const msPerSimSecond = stepMs / MEASURE_S;
  return {
    target, placed, onRoad: Math.round(onRoad / steps), msPerSimSecond,
    realtime: 1000 / msPerSimSecond, frameMs, finished, stuck, blocked: sim.blocked,
  };
}

const cpu = os.cpus()[0]?.model ?? 'unknown';
console.log(`Machine: ${cpu}, ${os.cpus().length} cores, Node ${process.version}`);
console.log(`Network: ${net.edges.size} directed links, ${spec.signals.length} signals, room for about ${Math.round(jam)} cars bumper to bumper`);
console.log(`Traffic model (14 iterations): ${assignMs.toFixed(0)} ms`);
console.log(`Warm-up ${WARM_S} s, then ${MEASURE_S} simulated seconds measured, step ${DT} s\n`);
const lookahead = YIELD.lookahead;
for (const yielding of [true, false]) {
  YIELD.lookahead = yielding ? lookahead : 0;
  console.log(`\nIntersection yielding ${yielding ? 'on' : 'off'}\n`);
  console.log('| Target | Placed | Avg on road | ms per sim second | x real time | frame() ms | Trips finished | Removed as stuck | Stopped dead at a full street |');
  console.log('| ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |');
  for (const n of SIZES) {
    const r = run(n);
    console.log(`| ${r.target} | ${r.placed} | ${r.onRoad} | ${r.msPerSimSecond.toFixed(2)} | ${r.realtime.toFixed(0)} | ${r.frameMs.toFixed(2)} | ${r.finished} | ${r.stuck} | ${r.blocked} |`);
  }
}
YIELD.lookahead = lookahead;
