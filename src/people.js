import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { away, step, send } from './sight.js';
import { DAY } from '../sim/src/engine.ts';
import { plansInSteps, PLANS } from '../sim/src/plans.ts';
import { decodePopulation } from '../sim/src/population.ts';
import { walkNet } from '../sim/src/walk.ts';
import { crowdInSteps, SEASONS } from '../sim/src/crowd.ts';

const SHIRTS = ['#2f4f73', '#8d2f2b', '#4f6a58', '#c5cacc', '#33393d', '#b9a37c', '#6b4f7a', '#d9893a', '#e9ebea', '#1f2427'].map(c => new THREE.Color(c));
const PANTS = ['#2b3a55', '#23262b', '#6f6350', '#4a4f57', '#8a8272', '#39465e'], HAIR = ['#1d1815', '#3b2619', '#6b4a2b', '#a98652', '#8d8b88', '#5a2f1c'], SKIN = ['#f0c9a8', '#dba884', '#b67d55', '#8a5a3a', '#5c3a26'];
const BODY = 0, SKINNED = 1, HAIRY = 2, LEG = 3, SHOE = 4, LONG = 5, BAG = 6, STRIDE = 1.45;
const pick = (k, n, salt) => Math.floor(((k * .754877 + salt) % 1) * n);
const rgbs = list => list.map(c => new THREE.Color(c));
const MAX = 9000, CLOSE = 220, FACE = 34, NEAR = [FACE, 90, 220], JUMP = 60, SIDEWALK = .5, SEEN = 2600;
const wrap = t => ((t % DAY) + DAY) % DAY;

async function inSlices(work, t = performance.now()) { for (;;) { const r = work.next(); if (r.done) return r.value; if (performance.now() - t > 6) { await new Promise(go => setTimeout(go)); t = performance.now(); } } }
export function figure(far) {
  const parts = [], add = (g, part, x, y, z, swing = 0) => {
    g = g.toNonIndexed().translate(x, y, z); g.deleteAttribute('uv'); const n = g.attributes.position.count;
    g.setAttribute('part', new THREE.BufferAttribute(new Float32Array(n).fill(part), 1)); g.setAttribute('swing', new THREE.BufferAttribute(new Float32Array(n).fill(swing), 1)); parts.push(g);
  };
  const tube = (top, low, h, seg = 7, rows = 1) => new THREE.CylinderGeometry(top, low, h, far ? 4 : seg, rows, far);
  add(tube(.2, .155, .5, 8).scale(.64, 1, 1.08), BODY, 0, 1.17, 0); add(new THREE.SphereGeometry(.2, far ? 4 : 8, far ? 1 : 3, 0, 6.2832, 0, 1.5708).scale(.64, .4, 1.08), BODY, 0, 1.42, 0);
  add(tube(.155, .15, .16, 8).scale(.7, 1, 1.05), LEG, 0, .88, 0);
  add(tube(.05, .06, .1, 6), SKINNED, 0, 1.52, 0); add(new THREE.SphereGeometry(.105, far ? 5 : 9, far ? 4 : 7).scale(1, 1.2, .88), SKINNED, .01, 1.65, 0);
  add(new THREE.SphereGeometry(.116, far ? 5 : 9, far ? 2 : 4, 0, 6.2832, 0, 1.6).scale(1, 1.15, .92).rotateZ(.32), HAIRY, -.008, 1.665, 0); add(tube(.09, .11, .24, 7).scale(.55, 1, 1), LONG, -.075, 1.56, 0);
  add(new THREE.BoxGeometry(.13, .36, .27), BAG, -.18, 1.22, 0);
  for (const side of [-1, 1]) {
    add(tube(.085, .055, .82, 7, 2), LEG, 0, .47, side * .088, side); add(new THREE.BoxGeometry(.25, .08, .095), SHOE, .045, .04, side * .088, side);
    add(tube(.055, .042, .52, 6), BODY, 0, 1.16, side * .245, -side * 2); if (!far) add(new THREE.SphereGeometry(.045, 5, 4), SKINNED, 0, .87, side * .245, -side * 2);
  }
  return mergeGeometries(parts);
}
export function speck() {                              // a few flat shapes, for people only a dozen pixels tall
  const parts = [], add = (g, part, swing = 0) => { g = g.index ? g.toNonIndexed() : g; g.deleteAttribute('uv'); const n = g.attributes.position.count; g.setAttribute('part', new THREE.BufferAttribute(new Float32Array(n).fill(part), 1)); g.setAttribute('swing', new THREE.BufferAttribute(new Float32Array(n).fill(swing), 1)); parts.push(g); };
  add(new THREE.CylinderGeometry(.19, .15, .62, 4, 1, true).scale(.7, 1, 1.1).translate(0, 1.13, 0), BODY); add(new THREE.OctahedronGeometry(.125).scale(1, 1.25, .95).translate(.01, 1.62, 0), SKINNED); add(new THREE.OctahedronGeometry(.13).scale(1, .9, 1).translate(-.02, 1.7, 0), HAIRY);
  for (const s of [-1, 1]) { add(new THREE.CylinderGeometry(.085, .06, .86, 3, 1, true).translate(0, .43, s * .088), LEG, s); add(new THREE.CylinderGeometry(.055, .042, .56, 3, 1, true).translate(0, 1.12, s * .245), BODY, -s * 2); }
  return mergeGeometries(parts);
}
export function closeUp() {                             // the same person with a shaped body and a face, for anyone near the camera
  const parts = [], add = (g, part, swing = 0) => { g = g.index ? g.toNonIndexed() : g; g.deleteAttribute('uv'); const n = g.attributes.position.count; g.setAttribute('part', new THREE.BufferAttribute(new Float32Array(n).fill(part), 1)); g.setAttribute('swing', new THREE.BufferAttribute(new Float32Array(n).fill(swing), 1)); parts.push(g); };
  const lathe = (P, seg, sx, sz) => { const g = new THREE.LatheGeometry(P.map(([r, y]) => new THREE.Vector2(r, y)), seg); g.scale(sx, 1, sz); g.computeVertexNormals(); return g; }, ball = (r, x, y, z, a, b, c, seg = 10) => new THREE.SphereGeometry(r, seg, Math.max(5, seg * .7 | 0)).scale(a, b, c).translate(x, y, z);
  const tube = (P, seg = 9) => { const c = new THREE.CatmullRomCurve3(P.map(p => new THREE.Vector3(p[0], p[1], p[2]))), g = new THREE.TubeGeometry(c, 8, 1, seg, false), q = g.attributes.position, n = seg + 1; for (let i = 0; i <= 8; i++) { const o = c.getPointAt(i / 8), t = i / 8 * (P.length - 1), k = Math.min(P.length - 2, t | 0), r = P[k][3] + (P[k + 1][3] - P[k][3]) * (t - k); for (let j = 0; j < n; j++) { const v = i * n + j; q.setXYZ(v, o.x + (q.getX(v) - o.x) * r, o.y + (q.getY(v) - o.y) * r, o.z + (q.getZ(v) - o.z) * r); } } return g; };
  add(lathe([[.13, .845], [.158, .835], [.16, .9], [.14, 1.02], [.15, 1.14], [.168, 1.27], [.165, 1.36], [.125, 1.425], [.06, 1.46], [.056, 1.485]], 16, .68, 1.12), BODY); add(lathe([[.001, .76], [.115, .78], [.138, .85], [.13, .93]], 14, .7, 1.1), LEG);
  add(lathe([[.05, 1.44], [.046, 1.5], [.05, 1.56]], 10, 1, 1), SKINNED); add(ball(.1, .006, 1.655, 0, .98, 1.22, .8, 16), SKINNED); add(ball(.06, .036, 1.585, 0, .95, .75, .85), SKINNED); add(ball(.016, .108, 1.645, 0, 1, 1.5, .8, 6), SKINNED);
  for (const s of [-1, 1]) {
    add(ball(.02, .0, 1.65, s * .08, .7, 1.3, .5, 6), SKINNED); add(ball(.0095, .093, 1.672, s * .031, .6, 1, 1.35, 6), SHOE); add(new THREE.BoxGeometry(.008, .007, .032).translate(.097, 1.695, s * .032), HAIRY);
    add(ball(.066, 0, 1.375, s * .178, .95, .85, 1, 9), BODY, -s * 2); add(tube([[0, 1.385, s * .19, .054], [-.012, 1.24, s * .225, .05], [0, 1.1, s * .238, .042], [.045, .98, s * .236, .037], [.09, .885, s * .226, .031]]), BODY, -s * 2); add(ball(.04, .105, .845, s * .224, .75, 1.35, .5, 8), SKINNED, -s * 2);
    add(tube([[0, .9, s * .078, .09], [.008, .72, s * .086, .08], [.012, .5, s * .09, .061], [-.008, .3, s * .092, .056], [0, .08, s * .092, .047]], 10), LEG, s); add(ball(.1, .055, .045, s * .092, 1.42, .47, .5, 10), SHOE, s); add(new THREE.BoxGeometry(.27, .022, .092).translate(.055, .012, s * .092), SHOE, s);
  }
  add(new THREE.SphereGeometry(.108, 16, 9, 0, 6.2832, 0, 1.72).scale(1.02, 1.2, .86).rotateZ(.5).translate(-.012, 1.672, 0), HAIRY); add(ball(.095, -.045, 1.56, 0, .75, 1.75, .95, 10), LONG); add(ball(.12, -.17, 1.2, 0, .62, 1.55, 1.15, 10), BAG);
  return mergeGeometries(parts);
}
export function cloth(shade, night) {
  const m = shade ? new THREE.MeshDepthMaterial() : new THREE.MeshStandardMaterial({ roughness: .85 });
  m.onBeforeCompile = s => {
    if (!shade) s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float night;').replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance += (vColor.rgb * .8 + .06) * vec3(1., .78, .52) * night * .42;');
    Object.assign(s.uniforms, { night, pants: { value: rgbs(PANTS) }, hairs: { value: rgbs(HAIR) }, skins: { value: rgbs(SKIN) } });
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
      attribute float part, swing; attribute vec4 look; attribute vec2 gait; uniform vec3 pants[${PANTS.length}], hairs[${HAIR.length}], skins[${SKIN.length}];
      vec2 turn(vec2 v, float a) { float c = cos(a), s = sin(a); return vec2(v.x * c - v.y * s, v.x * s + v.y * c); }
      void pose(inout vec3 p, inout vec3 n) {
        if (swing == 0.) return; float side = sign(swing), beat = gait.x + side * 1.5708;
        if (abs(swing) < 1.5) {
          float knee = -max(0., cos(beat)) * .75 * gait.y;
          if (p.y < .46) { p.xy = turn(p.xy - vec2(0., .47), knee) + vec2(0., .47); n.xy = turn(n.xy, knee); }
          float hip = sin(beat) * .46 * gait.y; p.xy = turn(p.xy - vec2(0., .88), hip) + vec2(0., .88); n.xy = turn(n.xy, hip);
        } else { float arm = .06 + sin(beat) * .4 * gait.y; p.xy = turn(p.xy - vec2(0., 1.4), arm) + vec2(0., 1.4); n.xy = turn(n.xy, arm); }
      }`)
      .replace(shade ? 'none' : '#include <beginnormal_vertex>', `#include <beginnormal_vertex>
        vec3 posed = position; pose(posed, objectNormal);`)
      .replace('#include <begin_vertex>', `${shade ? 'vec3 posed = position, unused = vec3(0.); pose(posed, unused);' : ''} vec3 transformed = posed; transformed.y += abs(cos(gait.x)) * .025 * gait.y;
        if ((part == ${LONG}. && look.w < 1.) || (part == ${BAG}. && mod(look.w, 2.) < 1.)) transformed = vec3(0., 1.3, 0.);`)
      .replace(shade ? 'none' : '#include <color_vertex>', `#include <color_vertex>
        if (part == ${SKINNED}.) vColor.rgb = skins[int(look.y)]; else if (part == ${HAIRY}. || part == ${LONG}.) vColor.rgb = hairs[int(look.z)];
        else if (part == ${LEG}.) vColor.rgb = pants[int(look.x)]; else if (part == ${SHOE}.) vColor.rgb = vec3(.035); else if (part == ${BAG}.) vColor.rgb = pants[int(look.z)] * .7;`);
  };
  return m;
}

export class Walkers {
  constructor(scene, T, night) {
    this.T = T; this.active = []; this.stand = []; this.sets = {}; this.day = 'weekday'; this.season = 'fall'; this.walks = []; this.next = 0; this.at = undefined;
    const skin = cloth(false, night), shade = cloth(true, night), each = (max, n) => new THREE.InstancedBufferAttribute(new Float32Array(max * n), n).setUsage(THREE.DynamicDrawUsage);
    this.tiers = [[closeUp(), CLOSE], [figure(false), 1500], [figure(true), 3000], [speck(), MAX]].map(([g, max], i) => { g.setAttribute('look', each(max, 4)); g.setAttribute('gait', each(max, 2)); const o = new THREE.InstancedMesh(g, skin, max); o.customDepthMaterial = shade; o.frustumCulled = false; o.castShadow = true; o.receiveShadow = !i; o.setColorAt(0, SHIRTS[0]); o.count = 0; scene.add(o); return o; });
    this.m = new THREE.Matrix4(); this.q = new THREE.Quaternion(); this.v = new THREE.Vector3(); this.size = new THREE.Vector3(1, 1, 1); this.up = new THREE.Vector3(0, 1, 0);
  }
  cast(on) { for (const o of this.tiers) o.castShadow = on; }
  async plan(net, cars) {
    const [population, places, venues] = await Promise.all(['population', 'places', 'venues'].map(f => fetch(`data/${f}.json`).then(r => r.json())));
    this.w = walkNet(net.nodes.map(([x, z]) => [x / 10, z / 10]), net.edges, [...(cars.plans?.keys() ?? [])]); this.clear(net);
    const plans = await inSlices(plansInSteps(decodePopulation(population, net.zones), places, cars.sim.net, this.w, net.zones.slice(0, net.gates), 7, (cars.transit?.where ?? []).filter(([x]) => Number.isFinite(x))));
    this.work = plans.walks.map((x, k) => ({ ...x, k, depart: wrap(x.depart), skip: 0, start: this.startOf(x.links) }));
    this.homes = net.zones.slice(net.gates).map(n => [net.nodes[n][0] / 10, net.nodes[n][1] / 10]); this.names = net.edges.map(e => e.n); this.rows = venues.venues; await this.use(this.day); this.sets.saturday ??= this.fill('saturday');
  }
  clear(net) {                                   // where a street is narrower than recorded, move its sidewalk out of the buildings
    this.moved = 0;
    for (const l of this.w.links) {
      if (l.kind !== 'side') continue; const mid = net.edges[l.street].P, half = net.edges[l.street].w / 2 + 1.1; let need = 0;
      for (let s = 1; s < l.length; s += 3) {
        const [x, z] = this.on(l.points, s); let best = 1e9, to; for (let k = 1; k < mid.length; k++) { const [ax, az] = mid[k - 1], dx = mid[k][0] - ax, dz = mid[k][1] - az, u = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1))), px = ax + dx * u, pz = az + dz * u, d = Math.hypot(px - x, pz - z); if (d < best) { best = d; to = [(px - x) / (d || 1), (pz - z) / (d || 1)]; } }
        while (need < half - .6 && this.solid(x + to[0] * (need - .9), z + to[1] * (need - .9))) need += .3;
      }
      if (!need) continue; this.moved++; const n = l.points.length, shift = l.points.map((p, i) => { const a = l.points[Math.max(0, i - 1)], b = l.points[Math.min(n - 1, i + 1)], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, x = -(b[1] - a[1]) / L, z = (b[0] - a[0]) / L, m = mid.reduce((c, q) => Math.hypot(q[0] - p[0], q[1] - p[1]) < Math.hypot(c[0] - p[0], c[1] - p[1]) ? q : c), sign = (m[0] - p[0]) * x + (m[1] - p[1]) * z >= 0 ? 1 : -1; return [x * sign * need, z * sign * need]; });
      l.points.forEach((p, i) => { p[0] += shift[i][0]; p[1] += shift[i][1]; });
    }
  }
  async use(day) {
    this.day = day; if (!this.rows) return; this.walks = []; this.active = []; this.stand = []; this.crowd = null;
    const c = await (this.sets[day] ??= this.fill(day)); if (this.day === day) { this.crowd = c; this.walks = c.walks; this.at = undefined; }
  }
  async fill(day) {
    const work = crowdInSteps(this.rows, this.w, this.homes, day, this.names); let r, t = performance.now();
    const rest = async () => { if (performance.now() - t > 8) { await new Promise(go => setTimeout(go)); t = performance.now(); } };
    while (!(r = work.next()).done) await rest();
    const c = r.value, hours = Array.from({ length: 24 }, () => []); let k = 0;
    for (const x of c.walks) { x.k = k++; x.depart = wrap(x.depart); hours[Math.floor(x.depart / 3600)].push(x); if (k % 2000 === 0) await rest(); }
    if (day === 'weekday') for (const x of this.work) hours[Math.floor(x.depart / 3600)].push(x);
    c.walks = []; for (const list of hours) { list.sort((a, b) => a.depart - b.depart); for (const x of list) c.walks.push(x); await rest(); }
    c.stand = this.standers(c); return c;
  }
  standers(c) {
    return c.venues.map((v, i) => {
      const l = this.w.links[v.door.link], most = Math.ceil(Math.max(...Array.from({ length: 256 }, (_, h) => c.outside(i, (5 + h / 12) % 24)))), out = [];
      for (let k = 0, g = 0; k < most; g++) {
        const n = 2 + (i * 7 + g * 5) % 3, step = (g + 1 >> 1) * (g % 2 ? 1 : -1) * 1.9, at = Math.min(l.length - .4, Math.max(.4, v.door.s + step + ((i + g) * .37 % 1 - .5))), [x, z, h] = this.on(l.points, at), side = ((i * .31 + g * .618) % 1 - .5) * .7;
        for (let j = 0; j < n && k < most; j++, k++) { const a = j / n * 6.2832 + i + g, r = n > 2 ? .5 : .38, px = x - Math.sin(h) * side + Math.cos(a) * r, pz = z + Math.cos(h) * side + Math.sin(a) * r; out.push({ x: px, z: pz, h: a + Math.PI, y: this.T.h(px, pz) + SIDEWALK, who: this.person(i * 97 + k) }); }
      }
      return out;
    });
  }
  on(P, s) {
    for (let k = 1; k < P.length; k++) { const a = P[k - 1], b = P[k], d = Math.hypot(b[0] - a[0], b[1] - a[1]); if (s <= d || k === P.length - 1) { const u = d ? Math.min(1, s / d) : 0; return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, Math.atan2(b[1] - a[1], b[0] - a[0])]; } s -= d; }
  }
  person(k) { return { shirt: SHIRTS[k % SHIRTS.length], look: [pick(k, PANTS.length, .1), pick(k * 3, SKIN.length, .3), pick(k * 5, HAIR.length, .5), pick(k * 7, 4, .7)], tall: .92 + pick(k * 11, 16, .9) / 100 }; }
  get people() { return this.active.length + this.stand.length; }
  startOf(links) {
    const a = this.w.links[links[0]], b = this.w.links[links[1]];
    return !b || a.to === b.from || a.to === b.to ? a.from : a.to;
  }
  place(walk, gone) {
    const mate = walk.group === undefined ? 0 : walk.mate, p = { walk, who: this.person(walk.k), lane: walk.group === undefined ? ((walk.k * .618034) % 1 - .5) * 1.4 : ((walk.group * .618034) % 1 - .5) * .6 + (mate % 2 ? .4 : -.4), i: 0, s: 0, from: walk.start, gone: gone + walk.skip }; if (walk.group !== undefined && walk.rank > SEASONS[this.season]) return null;
    for (let left = gone + walk.skip + (mate > 1 ? .9 : 0); p.i < walk.links.length; p.i++) {
      const l = this.w.links[walk.links[p.i]]; if (left < l.length) { p.s = left; return p; }
      left -= l.length; p.from = l.from === p.from ? l.to : l.from;
    }
    return null;
  }
  sync(clock) {
    this.active = []; this.next = 0;
    for (const walk of this.walks) {
      const gone = wrap(clock - walk.depart) * PLANS.walkSpeed;
      if (gone < walk.length) { const p = this.place(walk, gone); if (p) this.active.push(p); }
    }
    this.next = this.walks.findIndex(x => x.depart > clock); if (this.next < 0) this.next = this.walks.length;
  }
  step(dt, cars, away) {
    const day = away ? 'saturday' : 'weekday'; if (day !== this.day) this.use(day);
    if (!this.crowd || !cars.sim) return; const clock = cars.sim.clock;
    this.stand = this.crowd.stand.flatMap((list, i) => list.slice(0, Math.round(this.crowd.outside(i, clock / 3600) * SEASONS[this.season])));
    if (this.at === undefined || Math.abs(wrap(clock - this.at + DAY / 2) - DAY / 2) > JUMP) this.sync(clock);
    else {
      if (clock < this.at) this.next = 0;
      while (this.next < this.walks.length && this.walks[this.next].depart <= clock && this.active.length < MAX) { const p = this.place(this.walks[this.next++], 0); if (p) this.active.push(p); }
    }
    this.at = clock;
    this.active = this.active.filter(p => {
      p.still = false;
      for (let move = dt * PLANS.walkSpeed; move > 0;) {
        const l = this.w.links[p.walk.links[p.i]];
        if (p.s === 0 && l.kind === 'crossing' && (l.signal && !cars.crossing(l.node, this.angle(l, p.from)) || !cars.sim.mayCross(l.node, l.street))) { p.still = true; return true; }
        const take = Math.min(move, l.length - p.s); p.s += take; p.gone += take; move -= take;
        if (p.s >= l.length - 1e-6) { p.from = l.from === p.from ? l.to : l.from; p.i++; p.s = 0; if (p.i >= p.walk.links.length) return false; }
        if (p.gone >= p.walk.length + p.walk.skip) return false;
      }
      return true;
    });
    const on = new Map(); for (const p of this.active) { const l = this.w.links[p.walk.links[p.i]]; if (l.kind === 'crossing' && p.s > 0) (on.get(l.node) || on.set(l.node, new Set()).get(l.node)).add(l.street); }
    cars.sim.crosswalks = on;
  }
  angle(l, from) { const [a, b] = l.from === from ? [l.points[0], l.points.at(-1)] : [l.points.at(-1), l.points[0]]; return Math.atan2(b[1] - a[1], b[0] - a[0]); }
  spot(p) {
    const l = this.w.links[p.walk.links[p.i]], P = l.from === p.from ? l.points : [...l.points].reverse();
    let s = p.s;
    for (let k = 1; k < P.length; k++) {
      const a = P[k - 1], b = P[k], d = Math.hypot(b[0] - a[0], b[1] - a[1]);
      if (s <= d || k === P.length - 1) { const u = d ? Math.min(1, s / d) : 0, o = d ? p.lane / d : 0; return [a[0] + (b[0] - a[0]) * u - (b[1] - a[1]) * o, a[1] + (b[1] - a[1]) * u + (b[0] - a[0]) * o, Math.atan2(b[1] - a[1], b[0] - a[0]), l.kind === 'crossing']; }
      s -= d;
    }
  }
  draw(dist, mode) {
    const { tiers, m, q, v, size, up, T } = this; for (const o of tiers) o.count = 0; if (dist > SEEN || !/model/.test(mode)) { for (const o of tiers) o.visible = false; return; }
    const big = Math.min(2.6, Math.max(1, dist / 220));
    const put = (who, beat, moving) => { const D = away(v.x, v.y, v.z, 14); if (D < 0) return; let j = step(D, NEAR); while (j < 3 && tiers[j].count >= tiers[j].instanceMatrix.count) j++; const o = tiers[j]; if (o.count >= o.instanceMatrix.count) return; const n = o.count++, w = .9 + who.look[3] * .06; size.set(big * who.tall * w, big * who.tall, big * who.tall * w); o.setMatrixAt(n, m.compose(v, q, size)); o.setColorAt(n, who.shirt); o.geometry.attributes.look.set(who.look, n * 4); o.geometry.attributes.gait.setXY(n, beat, moving); };
    for (const p of this.active) {
      const at = this.spot(p); if (!at) continue; const [x, z, h, road] = at;
      v.set(x, T.h(x, z) + (road ? .38 : SIDEWALK), z); q.setFromAxisAngle(up, -h); put(p.who, p.gone / STRIDE * 6.2832 % 6.2832, p.still ? 0 : 1);
    }
    for (const p of this.stand) { v.set(p.x, p.y, p.z); q.setFromAxisAngle(up, -p.h); put(p.who, 0, 0); }
    for (const o of tiers) { o.visible = o.count > 0; for (const b of [o.instanceMatrix, o.instanceColor, o.geometry.attributes.look, o.geometry.attributes.gait]) send(b, o.count); }
  }
}
