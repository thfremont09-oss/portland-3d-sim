// Moving cars, run by the simulation engine in sim/. Routes come from the traffic model; signal timing is a guess at real signal locations.
// This is an illustration of the modelled flows, not a recording of real vehicles.
import * as THREE from 'three';
import { linkTime } from './sim.js';
import { FRAME_STRIDE, MARK_STRIDE } from '../sim/src/engine.ts';
import { lightFor } from '../sim/src/signal.ts';
import { toSpec, streetEdge, edgeAlong, streetAlong } from '../sim/src/twin.ts';
import { inline, remote } from '../sim/src/host.ts';

const PAINT = ['#e9ebea', '#c5cacc', '#8b9296', '#33393d', '#1f2427', '#8d2f2b', '#2f4f73', '#4f6a58', '#b9a37c', '#f4f2ea'];
const DT = .2;
const MPH = .44704;
const CRASH = { length: 36, min: 40, edge: 15, cones: 800 };
const TAU = Math.PI * 2;

export class Cars {
  constructor(scene, net, max) {
    this.net = net; this.max = max; this.info = new Map(); this.scale = 1; this.night = { value: 0 }; this.frames = []; this.joins = []; this.limited = new Set(); this.host = this.connect();
    this.mesh = new THREE.InstancedMesh(carGeo(), this.material(), max); this.mesh.frustumCulled = false; this.mesh.castShadow = true; this.mesh.count = 0; scene.add(this.mesh);
    this.live = { blocks: [], limits: new Map() };
    const cone = new THREE.ConeGeometry(.24, .72, 10).translate(0, .36, 0);
    this.cones = new THREE.InstancedMesh(cone, new THREE.MeshStandardMaterial({ color: '#ff5a14', roughness: .6, emissive: '#5a1400' }), CRASH.cones); this.cones.frustumCulled = false; this.cones.castShadow = true; this.cones.count = 0; scene.add(this.cones);
    this.m = new THREE.Matrix4(); this.q = new THREE.Quaternion(); this.v = new THREE.Vector3(); this.s = new THREE.Vector3(); this.up = new THREE.Vector3(0, 1, 0);
  }
  static paint() { return new THREE.Color(PAINT[Math.random() ** 1.3 * PAINT.length | 0]); }
  material() {
    const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .45, metalness: .1 }), n = this.night;
    m.onBeforeCompile = s => { s.uniforms.uN = n; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float glow; varying float vG;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvG=glow;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vG; uniform float uN;').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\nif(vG>.5) totalEmissiveRadiance += (vG>1.5 ? vec3(1.6,.06,.04) : vec3(2.4,2.0,1.35))*(.12+uN);'); };
    return m;
  }
  connect(local) {
    const on = m => this.receive(m);
    if (!local && typeof Worker !== 'undefined' && !/shot|inline/.test(globalThis.location?.hash ?? '')) try { return remote(new URL('worker.js', import.meta.url), on, () => this.fallback()); } catch {}
    return inline(on, id => this.paintNew(id));
  }
  fallback() { this.host = this.connect(true); this.joins = []; if (this.flows) this.setFlows(...this.flows); }
  paintNew(id) { this.info.set(id, { color: Cars.paint(), big: Math.random() < .06 }); }
  receive(m) {
    if (m.type === 'frame') this.seen(m);
    else if (m.type === 'edited') this.edit = m;
    else if (m.type === 'joined') { const color = this.joins.shift(); if (m.id) this.info.set(m.id, { color, big: false }); }
  }
  seen(f) {
    f.at = new Map();
    for (let o = 0; o < f.data.length; o += FRAME_STRIDE) { const id = f.data[o]; f.at.set(id, o); if (!this.info.has(id)) this.paintNew(id); }
    for (const id of this.info.keys()) if (!f.at.has(id)) this.info.delete(id);
    this.frames = [...this.frames.slice(-2), f];
  }
  get sim() { return this.host.sim; }
  get cars() {
    const f = this.frames.at(-1); if (this.sim?.byId) return [...this.sim.byId.values()]; if (!f) return [];
    return Array.from(f.kinds, (kind, i) => { const d = f.data, o = i * FRAME_STRIDE; return { id: d[o], kind, edge: f.edges[i], x: d[o + 1], z: d[o + 2], heading: d[o + 3], base: d[o + 4], s: d[o + 5] }; });
  }
  setFlows(g, zones, od, res) {
    this.g = g; this.res = res; this.flows = [g, zones, od, res];
    const network = toSpec(g, this.net, this.both, res.v), init = !this.sim; if (init) { this.frames = []; this.hour = undefined; }
    this.limited.clear(); this.host.send(init ? { type: 'init', network, dt: DT } : { type: 'network', network });
    this.host.send({ type: 'flows', graph: g, zones, od, assignment: res });
    this.applyLive();
    this.setLevel(this.level ?? 1, true);
  }
  applyLive() {
    const { sim, live, host, limited } = this; if (!sim) return;
    host.send({ type: 'unblock' });
    for (const b of live.blocks) { const e = streetEdge(sim.net, b.base, b.forward); if (!e || b.lane >= e.lanes - 1) continue; host.send({ type: 'block', edge: e.id, lane: b.lane, s0: edgeAlong(e, b.S0), s1: edgeAlong(e, b.S1) }); }
    for (const e of sim.net.edges.values()) { const mph = !e.connector && live.limits.get(e.base); if (mph || limited.has(e.id)) host.send({ type: 'speed', edge: e.id, speed: mph ? mph * MPH : undefined }); mph ? limited.add(e.id) : limited.delete(e.id); }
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
    this.level = level; const { g, res } = this; if (!g) return; let onRoad = 0;
    for (let a = 0; a < g.m; a++) { const v = res.v[a] * level; onRoad += v * linkTime(g, a, v) / 3600; }
    this.modelled = Math.round(onRoad); this.want = Math.min(this.max, this.modelled);
    this.host.send({ type: 'fill', count: this.want });
  }
  drop(id) { const it = this.info.get(id); if (it) it.gone = true; this.host.send({ type: 'remove', id }); }
  join(a, s, color) {
    const e = this.sim?.net.edges.get(a); if (!e) return false;
    this.joins.push(color); this.host.send({ type: 'join', edge: a, s: Math.min(e.length, Math.max(0, s - e.trimStart)) }); return true;
  }
  takeNear(a, s, range) {
    const f = this.frames.at(-1), e = this.sim?.net.edges.get(a); if (!f || !e) return null;
    for (let i = 0; i < f.count; i++) { if (f.edges[i] !== a) continue; const o = i * FRAME_STRIDE, it = this.info.get(f.data[o]); if (it && !it.big && !it.gone && Math.abs(edgeAlong(e, f.data[o + 5]) - s) < range) { this.drop(f.data[o]); return it.color; } }
    return null;
  }
  green(a, node) { const e = this.sim?.net.edges.get(a); return !e?.signal || e.to !== node || lightFor(e.signal, a, this.sim.t) !== 'red'; }
  setClock(hour) { this.hour = hour; this.host.send({ type: 'clock', seconds: hour * 3600 }); }
  step(dt) {
    if (!this.sim) return; const hour = globalThis.twin?.S.hour;
    if (hour != null && hour !== this.hour) this.setClock(hour);
    this.host.step(Math.min(dt, .1));
  }
  draw(zoom) {
    this.host.pull(); const { frames, net, m, q, v, s, up } = this; if (!frames.length) return;
    const k = this.scale = Math.min(2.6, Math.max(1, zoom / 420)), d = this.host.time(); let j = frames.length - 1, i = 0; while (j > 0 && frames[j - 1].t >= d) j--;
    const f = frames[j], p = frames[j - 1], u = p && d < f.t ? (d - p.t) / (f.t - p.t) : 1, F = f.data, P = p?.data;
    for (let o = 0; o < F.length && i < this.max; o += FRAME_STRIDE) {
      const it = this.info.get(F[o]); if (!it || it.gone) continue;
      let x = F[o + 1], z = F[o + 2], h = F[o + 3], S = F[o + 5]; const b = u < 1 ? p.at.get(F[o]) : undefined;
      if (b !== undefined) { const turn = h - P[b + 3]; x = P[b + 1] + (x - P[b + 1]) * u; z = P[b + 2] + (z - P[b + 2]) * u; h = P[b + 3] + (turn - Math.round(turn / TAU) * TAU) * u; if (P[b + 4] === F[o + 4]) S = P[b + 5] + (S - P[b + 5]) * u; }
      v.set(x, this.height(net.edges[F[o + 4]], S) + .45, z); q.setFromAxisAngle(up, h); s.set(k * (it.big ? 1.7 : 1), k * (it.big ? 1.75 : 1), k * (it.big ? 1.25 : 1)); m.compose(v, q, s); this.mesh.setMatrixAt(i, m); this.mesh.setColorAt(i++, it.color);
    }
    this.mesh.count = i; this.mesh.instanceMatrix.needsUpdate = true; if (this.mesh.instanceColor) this.mesh.instanceColor.needsUpdate = true;
    const mk = f.marks; let n = 0; s.set(k, k, k);
    for (let o = 0; o < mk.length && n < CRASH.cones; o += MARK_STRIDE) { v.set(mk[o], this.height(net.edges[mk[o + 3]], mk[o + 4]) + .02, mk[o + 1]); q.setFromAxisAngle(up, mk[o + 2]); m.compose(v, q, s); this.cones.setMatrixAt(n++, m); }
    if (n || this.cones.count) { this.cones.count = n; this.cones.instanceMatrix.needsUpdate = true; }
  }
  height(e, S) {
    let j = Math.min(e.P.length - 2, S / e.L * (e.P.length - 1) | 0); while (j > 0 && e.S[j] > S) j--; while (j < e.P.length - 2 && e.S[j + 1] < S) j++;
    const t = Math.min(1, Math.max(0, (S - e.S[j]) / (e.S[j + 1] - e.S[j] || 1)));
    return e.y[j] + (e.y[j + 1] - e.y[j]) * t;
  }
}
function carGeo() {                               // body + cabin + lights, pointing +x
  const P = [], N = [], C = [], G = [], box = (x0, x1, y0, y1, z0, z1, c, g = 0, inset = 0) => { const a = [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], [x0 + inset, y1, z0 + inset * .3], [x1 - inset, y1, z0 + inset * .3], [x1 - inset, y1, z1 - inset * .3], [x0 + inset, y1, z1 - inset * .3]], f = (i, n) => [0, 1, 2, 0, 2, 3].forEach(k => { P.push(...a[i[k]]); N.push(...n); C.push(c, c, c); G.push(g); }); f([4, 7, 6, 5], [0, 1, 0]); f([0, 4, 5, 1], [0, 0, -1]); f([2, 6, 7, 3], [0, 0, 1]); f([1, 5, 6, 2], [1, 0, 0]); f([3, 7, 4, 0], [-1, 0, 0]); };
  box(-2.2, 2.2, .25, .95, -.9, .9, 1); box(-1.5, 1.1, .95, 1.5, -.78, .78, .13, 0, .42); box(2.15, 2.26, .5, .78, -.8, -.4, 1, 1); box(2.15, 2.26, .5, .78, .4, .8, 1, 1); box(-2.26, -2.15, .55, .8, -.8, -.4, 1, 2); box(-2.26, -2.15, .55, .8, .4, .8, 1, 2);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.setAttribute('glow', new THREE.Float32BufferAttribute(G, 1)); return g;
}
