// Street parking. Spaces come from the city's 2017 and 2018 sign survey (see scripts/parking.py).
// How full they are is a typical daily pattern, so every parked car here is simulated, not live.
import * as THREE from 'three';
import { laneState } from './sim.js';
import { rgb } from './city.js';
import { send } from './sight.js';
import { bodyGeo, farGeo, vehicleMaterial, CLOSE } from './vehicles.js';
import { Cars } from './cars.js';
import { inRing } from './city.js';
import { streets, S, hooks, ready, load, $, esc, num, small, row, ramp, net, B, cars, scene, cam, paintRoads, buildingAt, trunk } from './main.js';

export { load };
export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export const hash = i => { const t = Math.sin(i * 127.1 + 311.7) * 43758.5453; return t - Math.floor(t); };
const data = await load('parking.json');
await ready;


// Share of spaces that are full, by hour. d: downtown, b: neighborhood business, r: homes. Typical pattern, not a Portland count.
const FULL = {
  d: [.34, .28, .24, .22, .22, .25, .34, .5, .68, .8, .86, .89, .92, .91, .88, .86, .85, .86, .89, .88, .8, .68, .54, .42],
  b: [.5, .48, .47, .47, .47, .48, .5, .56, .64, .7, .74, .77, .8, .78, .75, .74, .75, .78, .8, .78, .72, .64, .57, .52],
  r: [.9, .91, .92, .92, .91, .88, .82, .72, .62, .57, .55, .54, .55, .55, .56, .6, .67, .74, .79, .82, .85, .87, .89, .9],
};
export const fullAt = (area, h) => {
  h = (h + 24) % 24;
  const a = FULL[area], i = h | 0, v = a[i] + (a[(i + 1) % 24] - a[i]) * (h - i);
  return S.weekend ? clamp(area === 'd' ? v * (h > 9 && h < 17 ? .9 : 1.04) : v * 1.03, 0, .97) : v;
};

export const spots = [], byEdge = new Map();
for (const [e, side, type, area, limit, at] of data) {
  const E = net.edges[e], group = { e, side, type, area, limit, spots: [] }, curb = streets.curb[`${e},${side}`] || [];
  for (const [n, s] of at.entries()) {
    if (curb[n] === 0) continue;               // a crosswalk, a corner, or no room
    let v = 1;
    while (v < E.S.length - 1 && E.S[v] < s) v++;
    const a = E.P[v - 1], b = E.P[v], L = E.S[v] - E.S[v - 1] || 1, t = (s - E.S[v - 1]) / L;
    const ux = (b[0] - a[0]) / L, uz = (b[1] - a[1]) / L, far = curb[n] > 0 ? curb[n] / 10 - 1.1 : E.w / 2 - 1.15, off = side * far;
    const oneWay = !(E.lf && E.lb), forward = oneWay ? !!E.lf : side > 0;
    const spot = {
      i: spots.length, g: group, s, far, car: null, move: null, rank: hash(spots.length + 9),
      x: a[0] + ux * L * t - uz * off, z: a[1] + uz * L * t + ux * off, y: E.y[v - 1] + (E.y[v] - E.y[v - 1]) * t + .37, tilt: Math.max(-.2, Math.min(.2, Math.atan2(E.y[v] - E.y[v - 1], L))) * (forward ? 1 : -1),
      turn: Math.atan2(-uz, ux) + (forward ? 0 : Math.PI), nx: uz * side, nz: -ux * side, fx: forward ? ux : -ux, fz: forward ? uz : -uz,
    };
    if (buildingAt(spot.x, spot.z).some(i => inRing(B.list[i].ring, spot.x, spot.z))) continue;   // the survey and the building outlines disagree here
    if (trunk(spot.x, spot.z, ux, uz)) continue;
    spots.push(spot); group.spots.push(spot);
  }
  if (!group.spots.length) continue;
  (byEdge.get(e) || byEdge.set(e, []).get(e)).push(group);
}

export const groups = [...byEdge.values()].flat();

export const around = P => { const s = new THREE.Sphere().setFromPoints(P.map(p => new THREE.Vector3(...p))); s.radius += 9; return s; };   // 9 m covers a car and one pulling out
export const FAR = 700;                           // metres: past this, a block's parked cars share one shape and are drawn together
export function flock(n, ball) { const m = new THREE.InstancedMesh(parkedFar[0], parkedMat, n); m.boundingSphere = ball; m.receiveShadow = true; m.castShadow = !small; m.count = 0; m.visible = false; m.setColorAt(0, new THREE.Color()); return m; }
export function gather(one, meshes) { let n = 0; for (const m of meshes) { one.instanceMatrix.array.set(m.instanceMatrix.array.subarray(0, m.count * 16), n * 16); one.instanceColor.array.set(m.instanceColor.array.subarray(0, m.count * 3), n * 3); n += m.count; } one.count = n; send(one.instanceMatrix, n); send(one.instanceColor, n); }
// One mesh per car shape in each block of the city. A space takes the next free row when a car arrives and gives it back when the car leaves.
class Lot {
  constructor(geos, mat, list) { const n = list.length; this.ball = around(list.map(p => [p.x, p.y, p.z])); this.own = geos.map(() => []); this.meshes = geos.map(g => { const m = new THREE.InstancedMesh(g, mat, n); m.boundingSphere = this.ball; m.receiveShadow = true; m.castShadow = !small; m.count = 0; m.setColorAt(0, new THREE.Color()); scene.add(m); return m; }); this.one = flock(n, this.ball); scene.add(this.one); }
  put(p, matrix) { this.dirty = true; const b = p.car.body ?? 1, L = this.own[b], m = this.meshes[b]; if (p.at && p.at[0] !== b) this.free(p); if (!p.at) { p.at = [b, L.length]; L.push(p); m.count = L.length; } m.setMatrixAt(p.at[1], matrix); m.setColorAt(p.at[1], p.car); }
  free(p) { if (!p.at) return; this.dirty = true; const [b, i] = p.at, L = this.own[b], m = this.meshes[b], last = L.pop(); p.at = null; if (last !== p) { L[i] = last; last.at[1] = i; m.instanceMatrix.array.copyWithin(i * 16, L.length * 16, L.length * 16 + 16); m.instanceColor.array.copyWithin(i * 3, L.length * 3, L.length * 3 + 3); } m.count = L.length; }
  sync() { if (!this.dirty) return; this.dirty = false; for (const m of this.meshes) { send(m.instanceMatrix, m.count); send(m.instanceColor, m.count); } gather(this.one, this.meshes); }
  show(v) { const d = this.ball.distanceToPoint(cam.position), g = d < NEAR ? parkedGeo : parkedFar; this.one.visible = v && d > FAR && this.one.count > 0; this.meshes.forEach((m, b) => { m.visible = v && d <= FAR && m.count > 0; m.geometry = g[b]; }); }
}
export const NEAR = small ? 160 : 380;           // metres: past this, parked cars switch to the simple shape
export const parkedGeo = bodyGeo(false), parkedFar = farGeo(), eye = { value: new THREE.Vector3(1e9, 0, 0) }, parkedMat = vehicleMaterial(null, small ? null : eye), fleets = [];
const cells = new Map(); for (const p of spots) { const k = `${Math.floor(p.x / 260)},${Math.floor(p.z / 260)}`; (cells.get(k) || cells.set(k, []).get(k)).push(p); }
const lots = [...cells.values()].map(list => { const lot = new Lot(parkedGeo, parkedMat, list); for (const p of list) p.lot = lot; fleets.push(lot.meshes); return lot; });
const detailed = small ? [] : bodyGeo(true).map(g => { const m = new THREE.InstancedMesh(g, vehicleMaterial(), 160); m.setColorAt(0, new THREE.Color()); m.count = 0; m.frustumCulled = false; m.castShadow = m.receiveShadow = true; scene.add(m); return m; });
let since = 0;
function detail(dt, show) {
  if (!detailed.length || (since += dt) < .25 && eye.value.distanceToSquared(cam.position) < 4) return; since = 0; eye.value.copy(cam.position); for (const m of detailed) m.count = 0; if (!show) return; const { x, y, z } = cam.position;
  for (const list of fleets) list.forEach((m, b) => { if (!m.visible || m.boundingSphere?.distanceToPoint(cam.position) > CLOSE) return; const A = m.instanceMatrix.array, d = detailed[m.body ?? b]; for (let i = 0; i < m.count && d.count < 160; i++) { const o = i * 16; if ((A[o + 12] - x) ** 2 + (A[o + 13] - y) ** 2 + (A[o + 14] - z) ** 2 >= CLOSE * CLOSE) continue; const n = d.count++; d.instanceMatrix.array.set(A.subarray(o, o + 16), n * 16); d.instanceColor.array.set(m.instanceColor.array.subarray(i * 3, i * 3 + 3), n * 3); } });
  for (const m of detailed) { m.visible = m.count > 0; send(m.instanceMatrix, m.count); send(m.instanceColor, m.count); }
}
const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), V = new THREE.Vector3(), Z = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0), NOSE = new THREE.Vector3(0, 0, 1), TIP = new THREE.Quaternion();
function place(p, k = 0) { // k: 0 parked at the curb, 1 out in the lane
  if (!p.car) { p.lot.free(p); return; }
  const E = net.edges[p.g.e], out = p.far - (E.lf && E.lb ? 1.55 : 0), dir = p.move?.dir || 1, steer = Math.sin(k * Math.PI) * dir * out;
  Q.setFromAxisAngle(UP, k ? Math.atan2(-(p.fz * 5 + p.nz * steer), p.fx * 5 + p.nx * steer) : p.turn);
  V.set(p.x + p.nx * out * k + p.fx * 5 * k * dir, p.y, p.z + p.nz * out * k + p.fz * 5 * k * dir);
  Q.multiply(TIP.setFromAxisAngle(NOSE, p.tilt)); Z.setScalar(1); M.compose(V, Q, Z); p.lot.put(p, M);
}
for (const p of spots) p.car = null;

export const closed = e => { const f = laneState(net.edges[e], S.changes.get(e)); return !f.f && !f.b; };
const wants = (p, shut) => !shut && (p.rank < fullAt(p.g.area, S.hour) || !!hooks.gameParking?.(p, S.hour) || !!hooks.newParking?.(p, S.hour));
const moving = new Set();
export function settle() { // jump straight to the right number of parked cars, used when the clock is dragged
  for (const groups of byEdge.values()) {
    const shut = closed(groups[0].e);
    for (const g of groups) for (const p of g.spots) {
      const w = wants(p, shut);
      p.move = null;
      if (w !== !!p.car) p.car = w ? Cars.paint() : null;
      place(p);
    }
  }
  moving.clear();
  for (const l of lots) l.sync();
}

// A space opens up: the parked car pulls out and joins traffic. A space fills: a passing car leaves traffic and pulls in.
const arcs = p => [1, 0].map(d => cars.arcOf.get(p.g.e * 2 + d)).filter(a => a !== undefined);
const lane = p => { const a = arcs(p), g = cars.g; return a.find(i => (g.dir[i] > 0) === (p.g.side > 0)) ?? a[0]; };
function leave(p) { p.move = { dir: 1, t: 0, d: 1.5 }; moving.add(p); }
function join(p) {
  const a = lane(p), c = cars;
  if (a !== undefined && c.sim) { const L = net.edges[p.g.e].L; c.join(a, clamp((c.g.dir[a] > 0 ? p.s : L - p.s) + 5, 0, L - 1), p.car); }
  p.car = null;
}
function arrive(p) {
  const a = lane(p), c = cars;
  let paintIt = null;
  if (a !== undefined && c.sim) { const L = net.edges[p.g.e].L; paintIt = c.takeNear(a, c.g.dir[a] > 0 ? p.s : L - p.s, 12); }
  if (!paintIt && a !== undefined && Math.random() > .25) return false; // wait for a passing car
  p.car = paintIt || Cars.paint();
  p.move = { dir: -1, t: 0, d: 1.7 }; moving.add(p);
  return true;
}

let lastHour = -9, lastWeekend, tick = 0, cursor = 0;
export function parkingFrame(dt, dist) {
  const show = /model|traffic|parking/.test(S.mode) && dist < 3600;
  for (const l of lots) l.show(show); detail(dt, show);
  const jump = Math.abs(S.hour - lastHour), far = Math.min(jump, 24 - jump) > .12 || lastWeekend !== S.weekend;
  lastHour = S.hour; lastWeekend = S.weekend;
  if (far || !S.live) { if (far) { settle(); afterParking(); } return; }
  let touched = false;
  for (const p of moving) {
    p.move.t += dt / p.move.d;
    const t = Math.min(1, p.move.t), e = t * t * (3 - 2 * t);
    place(p, p.move.dir > 0 ? e : 1 - e);
    touched = true;
    if (t >= 1) {
      if (p.move.dir > 0) join(p);
      p.move = null; place(p); moving.delete(p);
    }
  }
  tick += dt;
  if (tick > .12) {
    tick = 0;
    // drift toward the right number for this hour, a few spaces at a time
    for (let n = 0; n < 500; n++) {
      const p = spots[cursor = (cursor + 1) % spots.length], w = wants(p, closed(p.g.e));
      if (p.move || w === !!p.car || moving.size > 60) continue;
      if (w) arrive(p); else leave(p);
    }
    // everyday turnover: two spaces on a block trade places
    const g = groups[Math.random() * groups.length | 0], full = g.spots.filter(p => p.car && !p.move), free = g.spots.filter(p => !p.car && !p.move);
    if (full.length && free.length && moving.size < 40 && Math.random() < (g.area === 'r' ? .3 : .9)) {
      const a = full[Math.random() * full.length | 0], b = free[Math.random() * free.length | 0];
      [a.rank, b.rank] = [b.rank, a.rank]; leave(a); arrive(b);
    }
    touched = true;
  }
  if (touched) for (const l of lots) l.sync();
  if ((slow += dt) > 2) { slow = 0; afterParking(); }
}
let slow = 0;

export const tally = list => { let all = 0, full = 0; for (const g of list) { all += g.spots.length; for (const p of g.spots) if (p.car && p.move?.dir !== 1) full++; } return { all, full }; };
const PARK = ['#3f9e86', '#8fb35a', '#d9b92f', '#dd7a2e', '#ab2038'].map(rgb), NOPARK = rgb('#a9aeb0');
hooks.paintParking = (colors, corners) => {
  corners.forEach(r => { if (r) for (let k = r[0]; k < r[1]; k++) for (let j = 0; j < 3; j++) colors[k * 3 + j] = NOPARK[j] * 255; });
  net.edges.forEach((e, i) => {
    const g = byEdge.get(i), n = g && tally(g), c = n && !closed(i) ? ramp(PARK, (n.full / n.all - .4) / .58) : NOPARK;
    for (let k = e.r[0]; k < e.r[1]; k++) for (let j = 0; j < 3; j++) colors[k * 3 + j] = c[j] * 255;
  });
};
export function afterParking() {
  if (S.mode === 'parking') { paintRoads(); const n = $('#parkn'); if (n) n.textContent = parkLine(); }
  const s = $('#parkhere'); if (s && S.sel?.kind === 'street') s.innerHTML = streetParking(S.sel.e);
}
export const parkLine = () => { const n = tally(groups.filter(g => !closed(g.e))); return `About ${num(n.full)} of ${num(n.all)} spaces full at this hour.`; };
const LIMIT = { M: 'Pay to park', T: 'Time limit', L: 'Mostly loading or short stops', F: 'No time limit signs' };
export function streetParking(e) {
  const name = net.edges[e].n, ids = S.whole ? net.edges.flatMap((x, i) => x.n === name ? [i] : []) : [e];
  const g = ids.flatMap(i => byEdge.get(i) || []), open = g.filter(x => !closed(x.e)), n = tally(open);
  if (!g.length) return row('Spaces', 'None', '', 'Signs say no parking, or the street is too narrow or too busy');
  if (!open.length) return row('Spaces', 'None while closed');
  const kinds = {};
  for (const x of open) { const k = LIMIT[x.type] + (x.limit ? `, ${x.limit} hour${x.limit > 1 ? 's' : ''}` : ''); kinds[k] = (kinds[k] || 0) + x.spots.length; }
  const top = Object.entries(kinds).sort((a, b) => b[1] - a[1]);
  return row('Spaces', num(n.all), 'o') + row('Full at this hour', `${Math.round(n.full / n.all * 100)}%`, 'o') + row('Rules', esc(top[0][0]), 'c', top[1] ? 'Also: ' + esc(top.slice(1, 3).map(k => k[0].toLowerCase()).join('; ')) : '');
}
export const parkingLegend = () => `<h2>How full street parking is</h2><div class="grad" style="background:linear-gradient(90deg,#3f9e86,#8fb35a,#d9b92f,#dd7a2e,#ab2038)"></div><div class="ends"><span>Easy to find</span><span>Full</span></div><p id="parkn">${parkLine()}</p><p><b>Simulated, not live.</b> Where you can park comes from the city's 2017 and 2018 sign survey. How full it gets is our estimate. Gray streets have no curb parking.</p>`;
