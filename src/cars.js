// Moving cars. They follow routes from the traffic model, keep their distance and stop at real signal locations.
// This is an illustration of the modelled flows, not a recording of real vehicles.
import * as THREE from 'three';
import { linkTime } from './sim.js';

const PAINT = ['#e9ebea', '#c5cacc', '#8b9296', '#33393d', '#1f2427', '#8d2f2b', '#2f4f73', '#4f6a58', '#b9a37c', '#f4f2ea'];
const SPACING = 7.5, LANE = 3.1;

export class Cars {
  constructor(scene, net, max) {
    this.net = net; this.max = max; this.cars = []; this.scale = 1; this.clock = 0; this.night = { value: 0 };
    this.mesh = new THREE.InstancedMesh(carGeo(), this.material(), max); this.mesh.frustumCulled = false; this.mesh.castShadow = true; this.mesh.count = 0; scene.add(this.mesh);
    for (let i = 0; i < max; i++) this.mesh.setColorAt(i, Cars.paint());
    this.m = new THREE.Matrix4(); this.q = new THREE.Quaternion(); this.v = new THREE.Vector3(); this.s = new THREE.Vector3(); this.up = new THREE.Vector3(0, 1, 0);
  }
  static paint() { return new THREE.Color(PAINT[Math.random() ** 1.3 * PAINT.length | 0]); }
  material() {
    const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .45, metalness: .1 }), n = this.night;
    m.onBeforeCompile = s => { s.uniforms.uN = n; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float glow; varying float vG;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvG=glow;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vG; uniform float uN;').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\nif(vG>.5) totalEmissiveRadiance += (vG>1.5 ? vec3(1.6,.06,.04) : vec3(2.4,2.0,1.35))*(.12+uN);'); };
    return m;
  }
  setFlows(g, zones, od, res) {
    this.g = g; this.zones = zones; this.res = res; const n = zones.length, cum = new Float64Array(n * n); let s = 0; for (let i = 0; i < n * n; i++) { s += od[i]; cum[i] = s; } this.cum = cum; this.tot = s;
    this.q_ = Array.from({ length: g.m }, () => []); this.sigSet = new Set(this.net.signals); this.inDeg = new Uint8Array(g.n);
    this.phase = new Uint8Array(g.m); for (let a = 0; a < g.m; a++) { this.inDeg[g.to[a]]++; const e = this.net.edges[g.edge[a]], f = g.dir[a] > 0, k = f ? e.P.length - 1 : 0, j = f ? k - 1 : 1, ang = Math.atan2(e.P[k][1] - e.P[j][1], e.P[k][0] - e.P[j][0]); this.phase[a] = Math.abs(Math.sin(ang + .75)) > .7071 ? 1 : 0; }   // 0.75 rad squares the two phases to Portland's street grid
    this.cars = []; this.setLevel(this.level ?? 1, true);
  }
  setLevel(level, fresh) {                      // level 1 = busiest hour
    this.level = level; const { g, res } = this; if (!g) return; let onRoad = 0; this.speed = new Float32Array(g.m);
    for (let a = 0; a < g.m; a++) { const v = res.v[a] * level, t = linkTime(g, a, v), e = this.net.edges[g.edge[a]]; onRoad += v * t / 3600; this.speed[a] = Math.max(1.5, Math.min(e.sp * .447, e.sp * .447 * g.t0[a] / t)); }
    this.modelled = Math.round(onRoad); this.want = Math.min(this.max, this.modelled);
    let tries = this.want * 3; while (this.cars.length < this.want && tries-- > 0) this.spawn(true);
    while (this.cars.length > this.want) { const c = this.cars.pop(); const q = this.q_[c.a], i = q.indexOf(c); if (i >= 0) q.splice(i, 1); }
  }
  route() {
    const { cum, tot, zones, res, g } = this, r = Math.random() * tot; let lo = 0, hi = cum.length - 1; while (lo < hi) { const m = lo + hi >> 1; cum[m] < r ? lo = m + 1 : hi = m; }
    const n = zones.length, o = lo / n | 0, d = lo % n; if (o === d) return null; const p = res.trees[Math.random() * res.trees.length | 0][o], out = []; let u = zones[d]; while (u !== zones[o]) { const a = p[u]; if (a < 0) return null; out.push(a); u = g.from[a]; } return out.reverse();
  }
  spawn(any) {
    const r = this.route(); if (!r || !r.length) return; const g = this.g; let k = 0;
    if (any) { let T = 0; for (const a of r) T += this.res.t[a]; let x = Math.random() * T; while (k < r.length - 1 && (x -= this.res.t[r[k]]) > 0) k++; }
    const a = r[k], L = this.net.edges[g.edge[a]].L, c = { r, k, a, s: any ? Math.random() * L : 0, v: 0, ln: Math.random() * g.lanes[a] | 0, stuck: 0, big: Math.random() < .06, id: 0, color: Cars.paint() };   // the colour belongs to the car, not to its place in the list
    const q = this.q_[a]; if (q.some(o => o.ln === c.ln && Math.abs(o.s - c.s) < SPACING)) return; q.push(c); q.sort((x, y) => y.s - x.s); this.cars.push(c);
  }
  green(a, node) { if (!this.sigSet.has(node) || this.inDeg[node] < 3) return true; const t = (this.clock + node * 7.3) % 52; return this.phase[a] ? t < 23 : t > 26 && t < 49; }
  step(dt) {
    if (!this.g) return; dt = Math.min(dt, .1); this.clock += dt; const { g, q_, speed, net } = this, dead = [];
    for (let a = 0; a < g.m; a++) {
      const q = q_[a]; if (!q.length) continue; const L = net.edges[g.edge[a]].L, go = this.green(a, g.to[a]), stop = Math.max(1, L - Math.min(L * .4, 7)), last = {};
      for (let i = 0; i < q.length; i++) {
        const c = q[i]; let lim = Infinity; if (last[c.ln] !== undefined) lim = last[c.ln] - SPACING * (c.big ? 1.4 : 1);
        if (!go && c.s <= stop + .5) lim = Math.min(lim, stop);
        const want = Math.min(speed[a], Math.max(0, (lim - c.s) / .9)); c.v += Math.max(-7 * dt, Math.min(2.6 * dt, want - c.v)); if (c.v < .02) c.v = 0; c.s = Math.min(Math.max(c.s, Math.min(lim, c.s + c.v * dt)), c.s + c.v * dt); c.stuck = c.v < .2 ? c.stuck + dt : 0; last[c.ln] = c.s;
        if (c.s >= L) {
          if (c.k === c.r.length - 1) dead.push(c); else { const n = c.r[c.k + 1], nq = q_[n], ln = Math.min(g.lanes[n] - 1, c.ln), tail = nq.filter(o => o.ln === ln).reduce((m, o) => Math.min(m, o.s), Infinity); if (tail > SPACING * .8) { q.splice(i--, 1); c.k++; c.a = n; c.s = 0; c.ln = ln; nq.push(c); } else { c.s = L; c.v = 0; last[c.ln] = L; } }
        }
        if (c.stuck > 75) dead.push(c);
      }
    }
    if (dead.length) { const D = new Set(dead); for (const c of D) { const q = q_[c.a], i = q.indexOf(c); if (i >= 0) q.splice(i, 1); } this.cars = this.cars.filter(c => !D.has(c)); }
    for (let i = 0; i < 12 && this.cars.length < this.want; i++) this.spawn(i > 8);
  }
  draw(zoom) {
    const { g, net, m, q, v, s, up } = this; if (!g) return; const k = this.scale = Math.min(2.6, Math.max(1, zoom / 420)); let i = 0;
    for (const c of this.cars) {
      const e = net.edges[g.edge[c.a]], f = g.dir[c.a] > 0, S = f ? Math.min(c.s, e.L) : Math.max(0, e.L - c.s); let j = Math.min(e.P.length - 2, S / e.L * (e.P.length - 1) | 0); while (j > 0 && e.S[j] > S) j--; while (j < e.P.length - 2 && e.S[j + 1] < S) j++;
      const a = e.P[j], b = e.P[j + 1], t = Math.min(1, Math.max(0, (S - e.S[j]) / (e.S[j + 1] - e.S[j] || 1))), tot = g.lanes[c.a], two = net.edges[g.edge[c.a]], o = (this.both?.[g.edge[c.a]] ? (c.ln + .5) * Math.min(LANE, e.w / 2 / tot) : (c.ln + .5 - tot / 2) * Math.min(LANE, e.w / tot)) * (f ? 1 : -1), n = e.N[j];
      v.set(a[0] + (b[0] - a[0]) * t + n[0] * o, e.y[j] + (e.y[j + 1] - e.y[j]) * t + .45, a[1] + (b[1] - a[1]) * t + n[1] * o);
      q.setFromAxisAngle(up, Math.atan2(-(b[1] - a[1]), b[0] - a[0]) + (f ? 0 : Math.PI)); s.set(k * (c.big ? 1.7 : 1), k * (c.big ? 1.75 : 1), k * (c.big ? 1.25 : 1)); m.compose(v, q, s); this.mesh.setMatrixAt(i, m); this.mesh.setColorAt(i++, c.color);
    }
    this.mesh.count = i; this.mesh.instanceMatrix.needsUpdate = this.mesh.instanceColor.needsUpdate = true;
  }
}
function carGeo() {                               // body + cabin + lights, pointing +x
  const P = [], N = [], C = [], G = [], box = (x0, x1, y0, y1, z0, z1, c, g = 0, inset = 0) => { const a = [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], [x0 + inset, y1, z0 + inset * .3], [x1 - inset, y1, z0 + inset * .3], [x1 - inset, y1, z1 - inset * .3], [x0 + inset, y1, z1 - inset * .3]], f = (i, n) => [0, 1, 2, 0, 2, 3].forEach(k => { P.push(...a[i[k]]); N.push(...n); C.push(c, c, c); G.push(g); }); f([4, 7, 6, 5], [0, 1, 0]); f([0, 4, 5, 1], [0, 0, -1]); f([2, 6, 7, 3], [0, 0, 1]); f([1, 5, 6, 2], [1, 0, 0]); f([3, 7, 4, 0], [-1, 0, 0]); };
  box(-2.2, 2.2, .25, .95, -.9, .9, 1); box(-1.5, 1.1, .95, 1.5, -.78, .78, .13, 0, .42); box(2.15, 2.26, .5, .78, -.8, -.4, 1, 1); box(2.15, 2.26, .5, .78, .4, .8, 1, 1); box(-2.26, -2.15, .55, .8, -.8, -.4, 1, 2); box(-2.26, -2.15, .55, .8, .4, .8, 1, 2);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.setAttribute('glow', new THREE.Float32BufferAttribute(G, 1)); return g;
}
