import { readFileSync } from 'node:fs';
// @ts-expect-error untyped world-side module
import { buildGraph, assign } from '../../src/sim.js';
import { goreLanes } from '../src/gore';
import { CAR, FRAME_STRIDE, Sim, type Trip } from '../src/engine';
import { Network, type Point } from '../src/network';
import { TIMING } from '../src/timing';
import { RouteSampler, toSpec, turnVolumes, type TwinNet } from '../src/twin';

const arg = (name: string, fallback: number) => { const i = process.argv.indexOf(`--${name}`); return i > 0 ? Number(process.argv[i + 1]) : fallback; };
const N = arg('cars', 1600);
TIMING.rightOnRed = !process.argv.includes('--no-right-on-red');
TIMING.halfCycles = !process.argv.includes('--one-cycle');
let seed = arg('seed', 11);
const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const raw = JSON.parse(readFileSync('../public/data/net.json', 'utf8'));
goreLanes(raw, buildGraph(raw));
for (const e of raw.edges) { const P: Point[] = []; for (let i = 0; i < e.p.length; i += 2) P.push([e.p[i] / 10, e.p[i + 1] / 10]); e.P = P; }
const bytes = Buffer.from(raw.od, 'base64'), zn = raw.zones.length, od = new Float64Array(zn * zn);
for (let i = 0; i < zn * zn; i++) od[i] = (bytes[i * 2]! | (bytes[i * 2 + 1]! << 8)) / 20;
const g = buildGraph(raw); const res = await assign(g, raw.zones, od, { iters: 14 });
const flags = new Uint8Array(raw.edges.length); for (let a = 0; a < g.m; a++) flags[g.edge[a]] |= g.dir[a] > 0 ? 1 : 2;
const net = new Network(toSpec(g, { ...raw, signals: JSON.parse(readFileSync('../public/data/streets.json', 'utf8')).lights } as TwinNet, flags.map((b) => (b === 3 ? 1 : 0)), res.v, turnVolumes(g, raw.zones, od, res)));
const sim = new Sim(net);
const sampler = new RouteSampler(g, raw.zones, od, res, net);
let id = 1;
const fill = () => {
  const trips: Trip[] = [];
  while (sim.count + trips.length < N && trips.length < 40) {
    const r = sampler.route(rand); if (!r?.length) continue;
    trips.push({ id: id++, depart: sim.t, route: r, speedFactor: 0.85 + rand() * 0.3 });
  }
  sim.addTrips(trips);
};
for (let t = 0; t < 300; t += 1) { fill(); sim.run(1); }

const W = 1.8, L = CAR.length;
function corners(x: number, z: number, h: number): [number, number][] {
  const fx = Math.cos(h), fz = -Math.sin(h), rx = Math.sin(h), rz = Math.cos(h);
  return [[1, 1], [1, -1], [-1, -1], [-1, 1]].map(([a, b]) => [x + fx * a * L / 2 + rx * b * W / 2, z + fz * a * L / 2 + rz * b * W / 2]);
}
function sep(a: [number, number][], b: [number, number][]) {
  for (const poly of [a, b]) for (let i = 0; i < 4; i++) {
    const p = poly[i]!, q = poly[(i + 1) % 4]!, nx = q[1] - p[1], nz = p[0] - q[0];
    const pa = a.map(([x, z]) => x * nx + z * nz), pb = b.map(([x, z]) => x * nx + z * nz);
    if (Math.max(...pa) < Math.min(...pb) || Math.max(...pb) < Math.min(...pa)) return true;
  }
  return false;
}
const tally = new Map<string, number>();
let frames = 0, cars = 0;
for (let k = 0; k < 60; k++) {
  fill(); sim.run(0.5);
  const f = sim.frame(0);
  frames++;
  const n = f.length / FRAME_STRIDE; cars += n;
  const info = new Map<number, { edge: number; lane: number; s: number; change: number }>();
  for (const [eid, lanes] of sim.lanes) lanes.forEach((l, li) => l.forEach((c) => info.set(c.id, { edge: eid, lane: li, s: c.s, change: c.change })));
  const grid = new Map<string, number[]>();
  for (let i = 0; i < n; i++) { const key = `${Math.floor(f[i * 6 + 1]! / 8)},${Math.floor(f[i * 6 + 2]! / 8)}`; (grid.get(key) ?? grid.set(key, []).get(key)!).push(i); }
  const seen = new Set<string>();
  for (let i = 0; i < n; i++) {
    const gx = Math.floor(f[i * 6 + 1]! / 8), gz = Math.floor(f[i * 6 + 2]! / 8);
    for (let dx = -1; dx <= 1; dx++) for (let dz = -1; dz <= 1; dz++) for (const j of grid.get(`${gx + dx},${gz + dz}`) ?? []) {
      if (j <= i) continue;
      const a = corners(f[i * 6 + 1]!, f[i * 6 + 2]!, f[i * 6 + 3]!), b = corners(f[j * 6 + 1]!, f[j * 6 + 2]!, f[j * 6 + 3]!);
      if (sep(a, b)) continue;
      const A = info.get(f[i * 6]!)!, B = info.get(f[j * 6]!)!;
      const ea = net.edge(A.edge), eb = net.edge(B.edge);
      const nearEndA = Math.min(A.s, ea.length - A.s) < 15, nearEndB = Math.min(B.s, eb.length - B.s) < 15;
      let why: string;
      if (ea.connector || eb.connector) why = ea.connector && eb.connector ? 'inside a junction, both crossing' : 'junction path against a street';
      else if (A.edge === B.edge && A.lane === B.lane) why = 'same lane';
      else if (A.edge === B.edge) why = A.change > 0 || B.change > 0 ? 'lane change in progress' : 'neighbouring lanes too narrow';
      else if (ea.base === eb.base) why = 'opposite directions of one street';
      else if (nearEndA && nearEndB) why = 'at an intersection';
      else why = 'different streets drawn on top of each other';
      tally.set(why, (tally.get(why) ?? 0) + 1);
      const key = why + ':' + A.edge + ':' + B.edge;
      if (!seen.has(key) && process.argv.includes('--examples') && (tally.get(why) ?? 0) <= 3) { seen.add(key); console.log(why, `${ea.name}#${A.edge} s=${A.s.toFixed(1)}/${ea.length.toFixed(0)} lane ${A.lane}`, '|', `${eb.name}#${B.edge} s=${B.s.toFixed(1)}/${eb.length.toFixed(0)} lane ${B.lane}`); }
    }
  }
}
console.log(`detours ${sim.detours}, gave up ${sim.gaveUp}, finished ${sim.finished.length}`);
console.log(`${frames} frames, ${Math.round(cars / frames)} cars a frame. Overlapping pairs a frame:`);
for (const [k, v] of [...tally.entries()].sort((a, b) => b[1] - a[1])) console.log(`  ${k}: ${(v / frames).toFixed(1)}`);

const last = new Map<number, [number, number, number]>();
const jumps = new Map<string, number>();
const speed = new Map<number, number>();
let samples = 0;
const where = (id: number) => {
  const c = sim.byId.get(id);
  if (!c) return 'gone';
  const e = c.route[c.idx]!;
  return e.connector ? 'in a junction' : c.change > 0 ? 'changing lanes' : c.s < 6 ? 'just left a junction' : 'on a street';
};
for (let k = 0; k < 150; k++) {
  sim.step();
  const f = sim.frame(0), n = f.length / FRAME_STRIDE;
  for (let i = 0; i < n; i++) {
    const id = f[i * 6]!, x = f[i * 6 + 1]!, z = f[i * 6 + 2]!, h = f[i * 6 + 3]!;
    const p = last.get(id);
    last.set(id, [x, z, h]);
    if (!p) continue;
    samples++;
    const v = Math.max(sim.byId.get(id)?.v ?? 0, speed.get(id) ?? 0);
    speed.set(id, sim.byId.get(id)?.v ?? 0);
    const off = Math.hypot(x - p[0], z - p[1]) - v * sim.dt;
    const turn = Math.abs(Math.atan2(Math.sin(h - p[2]), Math.cos(h - p[2])));
    if (off > 1) {
      jumps.set(`moved ${where(id)}`, (jumps.get(`moved ${where(id)}`) ?? 0) + 1);
      const c = sim.byId.get(id);
      if (process.argv.includes('--moves') && c && Math.random() < 0.3) {
        const e = c.route[c.idx]!, prev = c.route[c.idx - 1];
        console.log(`move ${off.toFixed(2)} v ${c.v.toFixed(1)} on ${e.name}#${e.id} s ${c.s.toFixed(1)}/${e.length.toFixed(1)} lane ${c.lane} change ${c.change.toFixed(2)} blend ${c.blend.toFixed(2)} prev ${prev?.name}#${prev?.id} merge ${prev?.mergeInto?.id ?? ''}`);
      }
    }
    if (turn > 0.5) {
      jumps.set(`spun ${where(id)}`, (jumps.get(`spun ${where(id)}`) ?? 0) + 1);
      const c = sim.byId.get(id);
      if (process.argv.includes('--spins') && c && Math.random() < 0.08) {
        const e = c.route[c.idx]!, prev = c.route[c.idx - 1];
        console.log(`spin ${turn.toFixed(2)} v ${c.v.toFixed(1)} on ${e.name}#${e.id} s ${c.s.toFixed(1)}/${e.length.toFixed(1)} ${e.connector ? `turn ${e.connector.turn} lanes ${e.connector.srcLane}>${e.connector.dstLane}` : `lane ${c.lane}`} prev ${prev?.name}#${prev?.id} ${prev?.connector ? `turn ${prev.connector.turn} len ${prev.length.toFixed(1)}` : ''} h ${p[2].toFixed(2)}->${h.toFixed(2)}`);
      }
    }
  }
}
console.log(`${samples} car steps checked for visible jumps (more than 1 m beyond its speed, or a turn of more than 30 degrees in 0.2 s):`);
for (const [k, v] of [...jumps.entries()].sort((a, b) => b[1] - a[1])) console.log(`  ${k}: ${v} (${((v / samples) * 1e4).toFixed(1)} per 10,000)`);
