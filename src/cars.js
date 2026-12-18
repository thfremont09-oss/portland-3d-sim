// Moving cars, run by the simulation engine in sim/. Routes come from the traffic model. Lights and stop signs are at their real corners (data/streets.json); signal timing is a guess.
// This is an illustration of the modelled flows, not a recording of real vehicles.
import * as THREE from 'three';
import { linkTime } from './sim.js';
import { Sim, FRAME_STRIDE, MARK_STRIDE, KINDS, DAY } from '../sim/src/engine.ts';
import { Transit, busLanes } from '../sim/src/transit.ts';
import { Gates } from './bridge.js';
import { carGeo, truckGeo, busGeo } from './vehicles.js';
import { Network } from '../sim/src/network.ts';
import { lightFor } from '../sim/src/signal.ts';
import { toSpec, RouteSampler, streetEdge, edgeAlong, streetAlong } from '../sim/src/twin.ts';
import { StopSigns } from './stops.js';

const PAINT = ['#e9ebea', '#c5cacc', '#8b9296', '#33393d', '#1f2427', '#8d2f2b', '#2f4f73', '#4f6a58', '#b9a37c', '#f4f2ea'];
const DT = .2;
const TRUCKS = 0;                                 // share of page-placed vehicles that are box trucks. Off until the engine keeps long vehicles out of the next lane on bends and narrow streets.
const KIND = ['car', 'bus', 'truck'];             // the engine's kind codes
const BUS_PAINT = new THREE.Color('#e9ebea');
const MPH = .44704;
const CRASH = { length: 36, min: 40, edge: 15, cones: 800 };

export class Cars {
  constructor(scene, net, max) {
    this.net = net; this.max = max; this.info = new Map(); this.scale = 1; this.due = 0; this.nextId = 1; this.night = { value: 0 }; this.gates = new Gates(scene);
    const fleet = (geo, n) => { const m = new THREE.InstancedMesh(geo, this.material(), n); m.frustumCulled = false; m.castShadow = true; m.count = 0; scene.add(m); return m; };
    this.mesh = fleet(carGeo(), max); this.trucks = fleet(truckGeo(), Math.max(50, Math.ceil(max * TRUCKS * 2))); this.buses = fleet(busGeo(), 200);
    this.live = { blocks: [], limits: new Map() };
    const cone = new THREE.ConeGeometry(.24, .72, 10).translate(0, .36, 0);
    this.cones = new THREE.InstancedMesh(cone, new THREE.MeshStandardMaterial({ color: '#ff5a14', roughness: .6, emissive: '#5a1400' }), CRASH.cones); this.cones.frustumCulled = false; this.cones.castShadow = true; this.cones.count = 0; scene.add(this.cones);
    this.m = new THREE.Matrix4(); this.q = new THREE.Quaternion(); this.v = new THREE.Vector3(); this.s = new THREE.Vector3(); this.up = new THREE.Vector3(0, 1, 0);
  }
  // Which corners have lights and which have stop signs. The traffic model in sim.js keeps its own list.
  rules({ lights, stopArcs }) { this.lights = lights; this.stopAt = new Map(stopArcs); }
  get clock() { return this.sim?.t ?? 0; }
  static paint() { return new THREE.Color(PAINT[Math.random() ** 1.3 * PAINT.length | 0]); }
  static truckPaint() { return new THREE.Color(['#f4f2ea', '#f4f2ea', '#e9ebea', '#c5cacc', '#8d2f2b', '#2f4f73'][Math.random() * 6 | 0]); }
  material() {
    const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .45, metalness: .1 }), n = this.night;
    m.onBeforeCompile = s => { s.uniforms.uN = n; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float glow; varying float vG;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvG=glow;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vG; uniform float uN;').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\nif(vG>.5) totalEmissiveRadiance += (vG>1.5 ? vec3(1.6,.06,.04) : vec3(2.4,2.0,1.35))*(.12+uN);'); };
    return m;
  }
  get cars() { return this.sim ? [...this.sim.byId.values()] : []; }
  setFlows(g, zones, od, res) {
    this.g = g; this.res = res; this.flows = [g, zones, od, res];
    let spec = toSpec(g, { ...this.net, signals: this.lights ?? this.net.signals }, this.both, res.v); if (this.timetable) spec = busLanes(spec, this.timetable.stats.wrongWayEdges ?? []);
    const old = this.sim; this.sim = new Sim(new Network(spec), DT);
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
    while (this.due >= DT) { this.signs.step(DT); sim.step(); this.due -= DT; }
    for (const f of sim.finished) this.info.delete(f.id); sim.finished.length = 0;
    for (const c of sim.byId.values()) if (c.stuck > 75 && c.kind !== 'bus') this.drop(c.id);
    for (let i = 0; i < 12 && sim.count < this.want; i++) this.spawn(i > 8);
  }
  draw(zoom) {                                  // the engine sends each vehicle's front; the model is drawn half its length behind it, at real size at every zoom
    const { sim, net, m, q, v, s, up } = this; if (!sim) return; const k = this.scale = 1, f = sim.frame(this.due), kinds = sim.kinds(), meshes = [this.mesh, this.buses, this.trucks], used = [0, 0, 0];
    for (const x of meshes) x.material = this.mesh.material;
    for (let o = 0; o < f.length; o += FRAME_STRIDE) {
      const kc = kinds[o / FRAME_STRIDE], it = this.info.get(f[o]); if (!it && kc !== 1) continue;
      const mesh = meshes[kc] || this.mesh, i = used[kc] ?? 0; if (i >= mesh.instanceMatrix.count) continue;
      const h = f[o + 3], back = KINDS[KIND[kc] || 'car'].length / 2;
      v.set(f[o + 1] - Math.cos(h) * back, this.height(net.edges[f[o + 4]], f[o + 5]) + .24, f[o + 2] + Math.sin(h) * back); q.setFromAxisAngle(up, h); s.set(k, k, k); m.compose(v, q, s); mesh.setMatrixAt(i, m); mesh.setColorAt(i, it?.color || BUS_PAINT); used[kc] = i + 1;
    }
    meshes.forEach((x, j) => { x.count = used[j]; x.instanceMatrix.needsUpdate = true; if (x.instanceColor) x.instanceColor.needsUpdate = true; });
    const mk = sim.work.size ? sim.marks() : null; let n = 0; s.set(k, k, k);
    if (mk) for (let o = 0; o < mk.length && n < CRASH.cones; o += MARK_STRIDE) { v.set(mk[o], this.height(net.edges[mk[o + 3]], mk[o + 4]) + .24, mk[o + 1]); q.setFromAxisAngle(up, mk[o + 2]); m.compose(v, q, s); this.cones.setMatrixAt(n++, m); }
    if (n || this.cones.count) { this.cones.count = n; this.cones.instanceMatrix.needsUpdate = true; }
    this.gates.update(this);
  }
  height(e, S) {
    let j = Math.min(e.P.length - 2, S / e.L * (e.P.length - 1) | 0); while (j > 0 && e.S[j] > S) j--; while (j < e.P.length - 2 && e.S[j + 1] < S) j++;
    const t = Math.min(1, Math.max(0, (S - e.S[j]) / (e.S[j + 1] - e.S[j] || 1)));
    return e.y[j] + (e.y[j + 1] - e.y[j]) * t;
  }
}
