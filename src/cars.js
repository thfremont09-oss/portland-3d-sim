// Moving cars, run by the simulation engine in sim/. Routes come from the traffic model. Lights and stop signs are at their real corners (data/streets.json); signal timing is a guess.
// This is an illustration of the modelled flows, not a recording of real vehicles.
import * as THREE from 'three';
import { linkTime } from './sim.js';
import { Sim, FRAME_STRIDE, MARK_STRIDE, KINDS, DAY } from '../sim/src/engine.ts';
import { Transit, busLanes } from '../sim/src/transit.ts';
import { Gates } from './bridge.js';
import { away, step, send } from './sight.js';
import { bodyGeo, farGeo, BODY, truckGeo, busGeo, newCar, vehicleMaterial } from './vehicles.js';
import { Network } from '../sim/src/network.ts';
import { lightFor } from '../sim/src/signal.ts';
import { toSpec, turnVolumes, RouteSampler, streetEdge, edgeAlong, streetAlong } from '../sim/src/twin.ts';
import { StopSigns } from './stops.js';

const DT = .2;
const TRUCKS = 0;                                 // share of page-placed vehicles that are box trucks. Off until the engine keeps long vehicles out of the next lane on bends and narrow streets.
const KIND = ['car', 'bus', 'truck'];             // the engine's kind codes
const BUS_PAINT = new THREE.Color('#e9ebea');
const MPH = .44704;
const FAR = [140, 420];                          // metres from the camera where a car gets simpler, then simplest
const CRASH = { length: 36, min: 40, edge: 15, cones: 800 };

export class Cars {
  constructor(scene, net, max) {
    this.net = net; this.max = max; this.info = new Map(); this.scale = 1; this.due = 0; this.nextId = 1; this.night = { value: 0 }; this.gates = new Gates(scene);
    const fleet = (geo, n) => { const m = new THREE.InstancedMesh(geo, this.material(), n); m.frustumCulled = false; m.castShadow = true; m.count = 0; m.stop = new THREE.InstancedBufferAttribute(new Float32Array(n), 1); geo.setAttribute('stop', m.stop); scene.add(m); return m; };
    this.tiers = [bodyGeo(true), bodyGeo(false), farGeo(true)].map(t => t.map(g => fleet(g, max))); this.bodies = this.tiers[0]; this.mesh = this.bodies[0]; this.trucks = fleet(truckGeo(), Math.max(50, Math.ceil(max * TRUCKS * 2))); this.buses = fleet(busGeo(), 200); this.pose = new Map(); this.ground = null;
    this.live = { blocks: [], limits: new Map() };
    const cone = new THREE.ConeGeometry(.24, .72, 10).translate(0, .36, 0);
    this.cones = new THREE.InstancedMesh(cone, new THREE.MeshStandardMaterial({ color: '#ff5a14', roughness: .6, emissive: '#5a1400' }), CRASH.cones); this.cones.frustumCulled = false; this.cones.castShadow = true; this.cones.count = 0; scene.add(this.cones);
    this.m = new THREE.Matrix4(); this.q = new THREE.Quaternion(); this.v = new THREE.Vector3(); this.s = new THREE.Vector3(); this.up = new THREE.Vector3(0, 1, 0);
  }
  // Which corners have lights and which have stop signs. The traffic model in sim.js keeps its own list.
  rules({ lights, stopArcs }) { this.lights = lights; this.stopAt = new Map(stopArcs); }
  get clock() { return this.sim?.t ?? 0; }
  static paint() { return newCar(); }
  static truckPaint() { return new THREE.Color(['#f4f2ea', '#f4f2ea', '#e9ebea', '#c5cacc', '#8d2f2b', '#2f4f73'][Math.random() * 6 | 0]); }
  material() { return vehicleMaterial(this.night); }
  get cars() { return this.sim ? [...this.sim.byId.values()] : []; }
  setFlows(g, zones, od, res) {
    this.g = g; this.res = res; this.flows = [g, zones, od, res];
    let spec = toSpec(g, { ...this.net, signals: this.lights ?? this.net.signals }, this.both, res.v, turnVolumes(g, zones, od, res)); if (this.timetable) spec = busLanes(spec, this.timetable.stats.wrongWayEdges ?? []);
    const old = this.sim; this.sim = new Sim(new Network(spec), DT); this.was = this.is = null;
    this.transit = this.timetable && new Transit(this.timetable, this.sim.net, { gates: this.net.zones.slice(0, this.net.gates) });
    this.plans = new Map(); for (const e of this.sim.net.edges.values()) if (e.signal) this.plans.set(e.to, e.signal);
    this.signs = new StopSigns(this.sim, this.stopAt ?? new Map());
    this.routes = new RouteSampler(g, zones, od, res, this.sim.net);
    this.applyLive();
    if (old) { this.edit = this.sim.carryOver(old); for (const id of this.info.keys()) if (!this.sim.byId.has(id)) this.info.delete(id); } else { this.due = 0; this.info.clear(); if (this.hour !== undefined) this.sim.setClock(this.hour * 3600); }
    this.serve(); this.gates.build(this);
    this.setLevel(this.level ?? 1, true);
  }
  useTimetable(file) { this.timetable = file; if (this.flows) this.setFlows(...this.flows); }
  setHour(h, day) {
    this.hour = h; const sim = this.sim, changed = day !== this.day; this.day = day; if (!sim) return;
    const off = Math.abs(((h * 3600 - sim.clock) % DAY + DAY * 1.5) % DAY - DAY / 2);
    if (off > 900 || changed) { sim.setClock(h * 3600); this.serve(); }
  }
  serve() { if (this.transit) this.transit.serve(this.sim, this.day ?? 'weekday', DAY + 7200); }
  applyLive() {
    const { sim, live } = this; if (!sim) return;
    for (const id of [...sim.work.keys()]) sim.unblock(id);
    for (const b of live.blocks) { const e = streetEdge(sim.net, b.base, b.forward); if (!e || b.lane >= e.lanes - 1) continue; sim.block(e.id, b.lane, edgeAlong(e, b.S0), edgeAlong(e, b.S1)); }
    for (const e of sim.net.edges.values()) if (!e.connector) sim.setSpeed(e.id, live.limits.has(e.base) ? live.limits.get(e.base) * MPH : undefined);
  }
  blocked(base, forward) { return this.live.blocks.filter(b => b.base === base && b.forward === forward).length; }
  canBlock(base, forward) { const e = this.sim && streetEdge(this.sim.net, base, forward); return !!e && e.length >= CRASH.min && this.blocked(base, forward) < e.lanes - 1; }
  blockLane(base, forward, at) {
    if (!this.canBlock(base, forward)) return false;
    const e = streetEdge(this.sim.net, base, forward), mine = this.live.blocks.filter(b => b.base === base && b.forward === forward);
    let lane = 0; while (mine.some(b => b.lane === lane)) lane++;
    let S0, S1;
    if (mine.length) ({ S0, S1 } = mine[0]);
    else {
      const len = Math.min(CRASH.length, e.length * .5), mid = Math.min(e.length - len / 2 - 2, Math.max(CRASH.edge + len / 2, at == null ? e.length / 2 : edgeAlong(e, at)));
      S0 = streetAlong(e, mid - len / 2); S1 = streetAlong(e, mid + len / 2);
    }
    this.live.blocks.push({ base, forward, lane, S0, S1 }); this.applyLive(); return true;
  }
  clearBlocks(base) { this.live.blocks = this.live.blocks.filter(b => b.base !== base); this.applyLive(); }
  setLimit(base, mph) { mph ? this.live.limits.set(base, mph) : this.live.limits.delete(base); this.applyLive(); }
  setLevel(level) {
    this.level = level; const { g, res, sim } = this; if (!g) return; let onRoad = 0;
    for (let a = 0; a < g.m; a++) { const v = res.v[a] * level; onRoad += v * linkTime(g, a, v) / 3600; }
    this.modelled = Math.round(onRoad); this.want = Math.min(this.max, this.modelled);
    let tries = this.want * 3; while (sim.count < this.want && tries-- > 0) this.spawn(true);
    for (const id of sim.byId.keys()) { if (sim.count <= this.want) break; this.drop(id); }
  }
  spawn(any) {
    const r = this.routes.route(Math.random); if (!r || !r.length) return; const k = any ? this.routes.startOn(r, Math.random) : 0;
    const e = this.sim.net.edge(r[k]), id = this.nextId++;
    const kind = TRUCKS && Math.random() < TRUCKS ? 'truck' : 'car';
    if (this.sim.place(id, r, k, any ? Math.random() * e.length : 0, e.speed * .5, undefined, .85 + Math.random() * .3, kind)) this.info.set(id, { color: kind === 'truck' ? Cars.truckPaint() : Cars.paint(), kind });
  }
  cast(on) { for (const m of [...this.tiers.flat(), this.buses, this.trucks]) m.castShadow = on; }   // off when shadows stand still, or a car leaves its shadow behind
  drop(id) { this.sim.remove(id); this.info.delete(id); }
  join(a, s, color) {
    const e = this.sim.net.edges.get(a); if (!e) return false;
    s = Math.min(e.length, Math.max(0, s - e.trimStart));
    let r = [a]; for (const c of this.sim.byId.values()) { const i = c.route.findIndex((e, j) => j >= c.idx && e.id === a); if (i >= 0) { r = c.route.slice(i).map(e => e.id); break; } }
    const id = this.nextId++; if (this.sim.place(id, r, 0, s, 1.5, 0)) { this.info.set(id, { color, kind: 'car' }); return true; } return false;
  }
  takeNear(a, s, range) {
    for (const list of this.sim.lanes.get(a) || []) for (const c of list) { const it = this.info.get(c.id); if (it && it.kind === 'car' && Math.abs(c.s - s) < range) { this.drop(c.id); return it.color; } }
    return null;
  }
  green(a, node) { const e = this.sim?.net.edges.get(a); return !e?.signal || e.to !== node || lightFor(e.signal, a, this.sim.t) !== 'red'; }
  signal(a, node) { const e = this.sim?.net.edges.get(a); return !e?.signal || e.to !== node ? 2 : { red: 0, yellow: 1, green: 2 }[lightFor(e.signal, a, this.sim.t)]; }
  crossing(node, turn) {                        // people walk while the cars beside them have a green
    const s = this.plans?.get(node); if (!s) return false; let t = (((this.sim.t - s.offset) % s.cycle) + s.cycle) % s.cycle;
    for (const p of s.phases) { if (t < p.duration) return t < p.duration * .6 && p.green.length > 0 && p.green.every(a => Math.abs(Math.sin(this.sim.net.edge(a).headingOut + turn)) < .7071); t -= p.duration; }
    return false;
  }
  step(dt) {
    const sim = this.sim; if (!sim) return; this.due += Math.min(dt, .1);
    while (this.due >= DT) { if (this.due < DT * 2) this.was = this.snap(); this.signs.step(DT); sim.step(); this.due -= DT; this.is = null; }
    for (const f of sim.finished) this.info.delete(f.id); sim.finished.length = 0;
    for (const c of sim.byId.values()) if (c.stuck > 75 && c.kind !== 'bus') this.drop(c.id);
    for (let i = 0; i < 12 && sim.count < this.want; i++) this.spawn(i > 8);
  }
  snap() {                                      // where every car is right now, with its speed and which row each car is in
    const { sim } = this, f = sim.frame(0), row = new Map(), N = f.length / FRAME_STRIDE, v = new Float32Array(N), road = new Float32Array(N), rise = new Float32Array(N);
    for (let o = 0, n = 0; o < f.length; o += FRAME_STRIDE, n++) { const c = sim.byId.get(f[o]); row.set(f[o], o); v[n] = c.v; this.deck(c.route[c.idx], c.s, n, road, rise); }
    return { f, row, v, road, rise, kinds: sim.kinds(), t: sim.t };
  }
  deck(edge, s, n, road, rise) {                // height and slope of the street under a car. Inside a junction, slide from one street's height to the next one's.
    const at = (e, along) => { const b = this.net.edges[e.base], S = Math.min(b.L, Math.max(0, e.reversed ? e.fullLength - e.trimStart - along : e.trimStart + along)); return this.height(b, S) + (b.hwy ? .46 : .37); };
    if (edge.connector) { const { from, to } = edge.connector, a = at(from, from.length), b = at(to, 0), t = Math.min(1, s / (edge.length || 1)); road[n] = a + (b - a) * t; rise[n] = (b - a) / Math.max(4, edge.length); return; }
    const s0 = Math.max(0, s - 3), s1 = Math.min(edge.length, s + 3); road[n] = at(edge, s); rise[n] = (at(edge, s1) - at(edge, s0)) / Math.max(.5, s1 - s0);
  }
  // The engine moves cars five times a second. Each car is drawn gliding from its last spot to its newest one, a fifth of a second behind.
  // Guessing ahead instead made cars freeze at the end of a block and then jump into the junction.
  // The engine sends each vehicle's front; the model is drawn half its length behind it, at real size at every zoom.
  draw(zoom) {
    const { sim, net, m, q, v, s, up } = this; if (!sim) return; const k = this.scale = 1, now = this.is ??= this.snap(), was = this.was, u = was && Math.abs(now.t - was.t - DT) < .01 ? Math.min(1, this.due / DT) : 1, f = now.f, w = was?.f, kinds = now.kinds, kindsOf = this.bodies.length, meshes = [...this.tiers.flat(), this.buses, this.trucks], used = new Array(meshes.length).fill(0), nb = this.tiers.length * kindsOf;
    const clock = now.t + this.due, dt = Math.min(1, Math.max(0, clock - (this.drawnAt ?? clock))), soft = 1 - Math.exp(-dt * 9), softer = 1 - Math.exp(-dt * 6); this.drawnAt = clock; const e = this.e ??= new THREE.Euler(0, 0, 0, 'YXZ');
    if (this.pose.size > f.length / FRAME_STRIDE * 2 + 200) for (const id of this.pose.keys()) if (!now.row.has(id)) this.pose.delete(id);
    for (const x of meshes) x.material = this.mesh.material;
    for (let o = 0, n = 0; o < f.length; o += FRAME_STRIDE, n++) {
      const kc = kinds[n], id = f[o], it = this.info.get(id); if (!it && kc !== 1) continue;
      const body = it?.color?.body ?? 1;
      let x = f[o + 1], z = f[o + 2], h = f[o + 3], road = now.road[n]; const p = u < 1 ? was.row.get(id) : undefined;
      if (p !== undefined && Math.hypot(w[p + 1] - x, w[p + 2] - z) < 12) { x = w[p + 1] + (x - w[p + 1]) * u; z = w[p + 2] + (z - w[p + 2]) * u; const r = was.road[p / FRAME_STRIDE]; road = r + (road - r) * u; h -= Math.atan2(Math.sin(h - w[p + 3]), Math.cos(h - w[p + 3])) * (1 - u); }
      let a = this.pose.get(id); const fresh = !a; if (fresh) this.pose.set(id, a = { h, y: null, tilt: 0, v: now.v[n], stop: 0 });
      a.h += Math.atan2(Math.sin(h - a.h), Math.cos(h - a.h)) * (fresh || dt === 0 ? 0 : soft); h = a.h;
      const len = kc === 1 || kc === 2 ? KINDS[KIND[kc]].length : BODY[body].length, cx = Math.cos(h), cz = -Math.sin(h), [y, tilt] = this.lie(road, now.rise[n], net.edges[f[o + 4]].hwy, x, z, cx, cz, len);
      if (a.y === null || Math.abs(y - a.y) > 4) { a.y = y; a.tilt = tilt; } else { a.y += (y - a.y) * softer; a.tilt += (tilt - a.tilt) * softer; }
      if (dt > 0) { const slow = (a.v - now.v[n]) / DT; if (a.t !== now.t) { a.braking = now.v[n] < .4 || slow > .5; a.v = now.v[n]; a.t = now.t; } a.stop += ((a.braking ? 1 : 0) - a.stop) * soft; }
      v.set(x - cx * len / 2, a.y, z - cz * len / 2); const D = away(v.x, v.y, v.z); if (D < 0) continue; const j = kc === 1 ? nb : kc === 2 ? nb + 1 : step(D, FAR) * kindsOf + body, mesh = meshes[j], i = used[j]; if (i >= mesh.instanceMatrix.count) continue;
      q.setFromEuler(e.set(0, h, a.tilt)); s.set(k, k, k); m.compose(v, q, s); mesh.setMatrixAt(i, m); mesh.setColorAt(i, it?.color || BUS_PAINT); mesh.stop.array[i] = a.stop; used[j] = i + 1;
    }
    meshes.forEach((x, j) => { x.count = used[j]; x.visible = used[j] > 0; for (const b of [x.instanceMatrix, x.instanceColor, x.stop]) send(b, used[j]); });
    let n = 0; s.set(k, k, k);
    const mk = sim.work.size ? sim.marks() : null;
    if (mk) for (let o = 0; o < mk.length && n < CRASH.cones; o += MARK_STRIDE) { v.set(mk[o], this.height(net.edges[mk[o + 3]], mk[o + 4]) + .24, mk[o + 1]); q.setFromAxisAngle(up, mk[o + 2]); m.compose(v, q, s); this.cones.setMatrixAt(n++, m); }
    if (n || this.cones.count) { this.cones.count = n; this.cones.instanceMatrix.needsUpdate = true; }
    this.gates.update(this);
  }
  // Height of the road under the middle of a car and how much the car tips. On real pavement and in junctions it follows the ground; on bridges and highways, the street's own height.
  lie(road, rise, hwy, x, z, cx, cz, len) {
    const mx = x - cx * len / 2, mz = z - cz * len / 2, r = len * .3, tip = a => Math.max(-.2, Math.min(.2, a));
    if (this.ground && !hwy && Math.abs(this.ground(mx, mz) - road) < 1.4) { const a = this.ground(mx + cx * r, mz + cz * r), b = this.ground(mx - cx * r, mz - cz * r); return [(a + b) / 2, tip(Math.atan2(a - b, r * 2))]; }
    return [road, tip(Math.atan(rise))];
  }
  height(e, S) {
    let j = Math.min(e.P.length - 2, S / e.L * (e.P.length - 1) | 0); while (j > 0 && e.S[j] > S) j--; while (j < e.P.length - 2 && e.S[j + 1] < S) j++;
    const t = Math.min(1, Math.max(0, (S - e.S[j]) / (e.S[j + 1] - e.S[j] || 1)));
    return e.y[j] + (e.y[j + 1] - e.y[j]) * t;
  }
}
