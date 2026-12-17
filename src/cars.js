// Moving cars, run by the simulation engine in sim/. Routes come from the traffic model; signal timing is a guess at real signal locations.
// This is an illustration of the modelled flows, not a recording of real vehicles.
import * as THREE from 'three';
import { linkTime } from './sim.js';
import { Sim, FRAME_STRIDE } from '../sim/src/engine.ts';
import { Network } from '../sim/src/network.ts';
import { lightFor } from '../sim/src/signal.ts';
import { toSpec, RouteSampler } from '../sim/src/twin.ts';

const PAINT = ['#e9ebea', '#c5cacc', '#8b9296', '#33393d', '#1f2427', '#8d2f2b', '#2f4f73', '#4f6a58', '#b9a37c', '#f4f2ea'];
const DT = .2;

export class Cars {
  constructor(scene, net, max) {
    this.net = net; this.max = max; this.info = new Map(); this.scale = 1; this.due = 0; this.nextId = 1; this.night = { value: 0 };
    this.mesh = new THREE.InstancedMesh(carGeo(), this.material(), max); this.mesh.frustumCulled = false; this.mesh.castShadow = true; this.mesh.count = 0; scene.add(this.mesh);
    this.m = new THREE.Matrix4(); this.q = new THREE.Quaternion(); this.v = new THREE.Vector3(); this.s = new THREE.Vector3(); this.up = new THREE.Vector3(0, 1, 0);
  }
  static paint() { return new THREE.Color(PAINT[Math.random() ** 1.3 * PAINT.length | 0]); }
  material() {
    const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .45, metalness: .1 }), n = this.night;
    m.onBeforeCompile = s => { s.uniforms.uN = n; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float glow; varying float vG;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvG=glow;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vG; uniform float uN;').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\nif(vG>.5) totalEmissiveRadiance += (vG>1.5 ? vec3(1.6,.06,.04) : vec3(2.4,2.0,1.35))*(.12+uN);'); };
    return m;
  }
  get cars() { return this.sim ? [...this.sim.byId.values()] : []; }
  setFlows(g, zones, od, res) {
    this.g = g; this.res = res;
    const old = this.sim; this.sim = new Sim(new Network(toSpec(g, this.net, this.both, res.v)), DT);
    this.routes = new RouteSampler(g, zones, od, res, this.sim.net);
    if (old) { this.edit = this.sim.carryOver(old); for (const id of this.info.keys()) if (!this.sim.byId.has(id)) this.info.delete(id); } else { this.due = 0; this.info.clear(); }
    this.setLevel(this.level ?? 1, true);
  }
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
    if (this.sim.place(id, r, k, any ? Math.random() * e.length : 0, e.speed * .5, undefined, .85 + Math.random() * .3)) this.info.set(id, { color: Cars.paint(), big: Math.random() < .06 });
  }
  drop(id) { this.sim.remove(id); this.info.delete(id); }
  join(a, s, color) {
    const e = this.sim.net.edges.get(a); if (!e) return false;
    s = Math.min(e.length, Math.max(0, s - e.trimStart));
    let r = [a]; for (const c of this.sim.byId.values()) { const i = c.route.findIndex((e, j) => j >= c.idx && e.id === a); if (i >= 0) { r = c.route.slice(i).map(e => e.id); break; } }
    const id = this.nextId++; if (this.sim.place(id, r, 0, s, 1.5, 0)) { this.info.set(id, { color, big: false }); return true; } return false;
  }
  takeNear(a, s, range) {
    for (const list of this.sim.lanes.get(a) || []) for (const c of list) { const it = this.info.get(c.id); if (it && !it.big && Math.abs(c.s - s) < range) { this.drop(c.id); return it.color; } }
    return null;
  }
  green(a, node) { const e = this.sim?.net.edges.get(a); return !e?.signal || e.to !== node || lightFor(e.signal, a, this.sim.t) !== 'red'; }
  step(dt) {
    const sim = this.sim; if (!sim) return; this.due += Math.min(dt, .1);
    while (this.due >= DT) { sim.step(); this.due -= DT; }
    for (const f of sim.finished) this.info.delete(f.id); sim.finished.length = 0;
    for (const c of sim.byId.values()) if (c.stuck > 75) this.drop(c.id);
    for (let i = 0; i < 12 && sim.count < this.want; i++) this.spawn(i > 8);
  }
  draw(zoom) {
    const { sim, net, m, q, v, s, up } = this; if (!sim) return; const k = this.scale = Math.min(2.6, Math.max(1, zoom / 420)), f = sim.frame(this.due); let i = 0;
    for (let o = 0; o < f.length && i < this.max; o += FRAME_STRIDE) {
      const it = this.info.get(f[o]); if (!it) continue; const e = net.edges[f[o + 4]], S = f[o + 5]; let j = Math.min(e.P.length - 2, S / e.L * (e.P.length - 1) | 0); while (j > 0 && e.S[j] > S) j--; while (j < e.P.length - 2 && e.S[j + 1] < S) j++;
      const t = Math.min(1, Math.max(0, (S - e.S[j]) / (e.S[j + 1] - e.S[j] || 1)));
      v.set(f[o + 1], e.y[j] + (e.y[j + 1] - e.y[j]) * t + .45, f[o + 2]); q.setFromAxisAngle(up, f[o + 3]); s.set(k * (it.big ? 1.7 : 1), k * (it.big ? 1.75 : 1), k * (it.big ? 1.25 : 1)); m.compose(v, q, s); this.mesh.setMatrixAt(i, m); this.mesh.setColorAt(i++, it.color);
    }
    this.mesh.count = i; this.mesh.instanceMatrix.needsUpdate = true; if (this.mesh.instanceColor) this.mesh.instanceColor.needsUpdate = true;
  }
}
function carGeo() {                               // body + cabin + lights, pointing +x
  const P = [], N = [], C = [], G = [], box = (x0, x1, y0, y1, z0, z1, c, g = 0, inset = 0) => { const a = [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], [x0 + inset, y1, z0 + inset * .3], [x1 - inset, y1, z0 + inset * .3], [x1 - inset, y1, z1 - inset * .3], [x0 + inset, y1, z1 - inset * .3]], f = (i, n) => [0, 1, 2, 0, 2, 3].forEach(k => { P.push(...a[i[k]]); N.push(...n); C.push(c, c, c); G.push(g); }); f([4, 7, 6, 5], [0, 1, 0]); f([0, 4, 5, 1], [0, 0, -1]); f([2, 6, 7, 3], [0, 0, 1]); f([1, 5, 6, 2], [1, 0, 0]); f([3, 7, 4, 0], [-1, 0, 0]); };
  box(-2.2, 2.2, .25, .95, -.9, .9, 1); box(-1.5, 1.1, .95, 1.5, -.78, .78, .13, 0, .42); box(2.15, 2.26, .5, .78, -.8, -.4, 1, 1); box(2.15, 2.26, .5, .78, .4, .8, 1, 1); box(-2.26, -2.15, .55, .8, -.8, -.4, 1, 2); box(-2.26, -2.15, .55, .8, .4, .8, 1, 2);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.setAttribute('glow', new THREE.Float32BufferAttribute(G, 1)); return g;
}
