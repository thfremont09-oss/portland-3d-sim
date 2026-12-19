import * as THREE from 'three';
import { DAY } from '../sim/src/engine.ts';
import { dailyPlans, PLANS } from '../sim/src/plans.ts';
import { decodePopulation } from '../sim/src/population.ts';
import { walkNet } from '../sim/src/walk.ts';

const SHIRTS = ['#2f4f73', '#8d2f2b', '#4f6a58', '#c5cacc', '#33393d', '#b9a37c', '#6b4f7a', '#d9893a', '#e9ebea', '#1f2427'].map(c => new THREE.Color(c));
const MAX = 6000, JUMP = 60, SIDEWALK = .5, SEEN = 2600;
const wrap = t => ((t % DAY) + DAY) % DAY;

export class Walkers {
  constructor(scene, T) {
    this.T = T; this.active = []; this.walks = []; this.next = 0; this.at = undefined;
    const body = new THREE.CapsuleGeometry(.22, 1.15, 3, 8).translate(0, .8, 0);
    this.mesh = new THREE.InstancedMesh(body, new THREE.MeshStandardMaterial({ roughness: .8 }), MAX); this.mesh.frustumCulled = false; this.mesh.castShadow = true; this.mesh.count = 0; scene.add(this.mesh);
    this.m = new THREE.Matrix4(); this.q = new THREE.Quaternion(); this.v = new THREE.Vector3(); this.size = new THREE.Vector3(1, 1, 1); this.up = new THREE.Vector3(0, 1, 0);
  }
  async plan(net, cars) {
    const [population, places] = await Promise.all(['population', 'places'].map(f => fetch(`data/${f}.json`).then(r => r.json())));
    this.w = walkNet(net.nodes.map(([x, z]) => [x / 10, z / 10]), net.edges, [...(cars.plans?.keys() ?? [])]);
    const plans = dailyPlans(decodePopulation(population, net.zones), places, cars.sim.net, this.w, net.zones.slice(0, net.gates), 7, (cars.transit?.where ?? []).filter(([x]) => Number.isFinite(x)));
    this.walks = plans.walks.map((x, k) => ({ ...x, depart: wrap(x.depart), shirt: SHIRTS[k % SHIRTS.length], lane: ((k * .618034) % 1 - .5) * 1.4, start: this.startOf(x.links) })).sort((a, b) => a.depart - b.depart);
    this.at = undefined;
  }
  startOf(links) {
    const a = this.w.links[links[0]], b = this.w.links[links[1]];
    return !b || a.to === b.from || a.to === b.to ? a.from : a.to;
  }
  place(walk, gone) {
    const p = { walk, i: 0, s: 0, from: walk.start };
    for (let left = gone; p.i < walk.links.length; p.i++) {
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
  step(dt, cars) {
    if (!this.walks.length || !cars.sim) return; const clock = cars.sim.clock;
    if (this.at === undefined || Math.abs(wrap(clock - this.at + DAY / 2) - DAY / 2) > JUMP) this.sync(clock);
    else {
      if (clock < this.at) this.next = 0;
      while (this.next < this.walks.length && this.walks[this.next].depart <= clock && this.active.length < MAX) { const p = this.place(this.walks[this.next++], 0); if (p) this.active.push(p); }
    }
    this.at = clock;
    this.active = this.active.filter(p => {
      for (let move = dt * PLANS.walkSpeed; move > 0;) {
        const l = this.w.links[p.walk.links[p.i]];
        if (p.s === 0 && l.signal && !cars.crossing(l.node, this.angle(l, p.from))) return true;
        const take = Math.min(move, l.length - p.s); p.s += take; move -= take;
        if (p.s >= l.length - 1e-6) { p.from = l.from === p.from ? l.to : l.from; p.i++; p.s = 0; if (p.i >= p.walk.links.length) return false; }
      }
      return true;
    });
  }
  angle(l, from) { const [a, b] = l.from === from ? [l.points[0], l.points.at(-1)] : [l.points.at(-1), l.points[0]]; return Math.atan2(b[1] - a[1], b[0] - a[0]); }
  spot(p) {
    const l = this.w.links[p.walk.links[p.i]], P = l.from === p.from ? l.points : [...l.points].reverse();
    let s = p.s;
    for (let k = 1; k < P.length; k++) {
      const a = P[k - 1], b = P[k], d = Math.hypot(b[0] - a[0], b[1] - a[1]);
      if (s <= d || k === P.length - 1) { const u = d ? Math.min(1, s / d) : 0, o = d ? p.walk.lane / d : 0; return [a[0] + (b[0] - a[0]) * u - (b[1] - a[1]) * o, a[1] + (b[1] - a[1]) * u + (b[0] - a[0]) * o, Math.atan2(b[1] - a[1], b[0] - a[0]), l.kind === 'crossing']; }
      s -= d;
    }
  }
  draw(dist, mode, hidden) {
    const { mesh, m, q, v, size, up, T } = this;
    if (hidden || dist > SEEN || !/model/.test(mode)) { mesh.count = 0; return; }
    let n = 0; size.setScalar(Math.min(2.6, Math.max(1, dist / 220)));
    for (const p of this.active) {
      if (n >= MAX) break; const at = this.spot(p); if (!at) continue; const [x, z, h, road] = at;
      v.set(x, T.h(x, z) + (road ? .38 : SIDEWALK), z); q.setFromAxisAngle(up, -h); m.compose(v, q, size); mesh.setMatrixAt(n, m); mesh.setColorAt(n, p.walk.shirt); n++;
    }
    mesh.count = n; mesh.instanceMatrix.needsUpdate = true; if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }
}
