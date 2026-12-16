// Street parking. Spaces come from the city's 2017 and 2018 sign survey (see scripts/parking.py).
// How full they are is a typical daily pattern, so every parked car here is simulated, not live.
import * as THREE from 'three';
import { laneState } from './sim.js';
import { Mesh3, rgb } from './city.js';
import { Cars } from './cars.js';
import { S, hooks, ready, $, esc, num, small, row, ramp, net, cars, scene, paintRoads } from './main.js';

export const load = f => fetch('data/' + f).then(r => { if (!r.ok) throw Error(f + ' ' + r.status); return r.json(); });
export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const hash = i => { const t = Math.sin(i * 127.1 + 311.7) * 43758.5453; return t - Math.floor(t); };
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
  const E = net.edges[e], group = { e, side, type, area, limit, spots: [] };
  for (const s of at) {
    let v = 1;
    while (v < E.S.length - 1 && E.S[v] < s) v++;
    const a = E.P[v - 1], b = E.P[v], L = E.S[v] - E.S[v - 1] || 1, t = (s - E.S[v - 1]) / L;
    const ux = (b[0] - a[0]) / L, uz = (b[1] - a[1]) / L, off = side * (E.w / 2 - 1.15);
    const oneWay = !(E.lf && E.lb), forward = oneWay ? !!E.lf : side > 0;
    const spot = {
      i: spots.length, g: group, s, car: null, move: null, rank: hash(spots.length + 9),
      x: a[0] + ux * L * t - uz * off, z: a[1] + uz * L * t + ux * off, y: E.y[v - 1] + (E.y[v] - E.y[v - 1]) * t + .43,
      turn: Math.atan2(-uz, ux) + (forward ? 0 : Math.PI), nx: uz * side, nz: -ux * side, fx: forward ? ux : -ux, fz: forward ? uz : -uz,
    };
    spots.push(spot); group.spots.push(spot);
  }
  (byEdge.get(e) || byEdge.set(e, []).get(e)).push(group);
}

export const groups = [...byEdge.values()].flat();

export const parked = (() => {
  const b = new Mesh3(), box = (x0, x1, y0, y1, z, c, inset = 0) => {
    const P = [[x0, y0, -z], [x1, y0, -z], [x1, y0, z], [x0, y0, z], [x0 + inset, y1, -z + inset * .3], [x1 - inset, y1, -z + inset * .3], [x1 - inset, y1, z - inset * .3], [x0 + inset, y1, z - inset * .3]];
    for (const [f, n] of [[[4, 7, 6, 5], [0, 1, 0]], [[0, 4, 5, 1], [0, 0, -1]], [[2, 6, 7, 3], [0, 0, 1]], [[1, 5, 6, 2], [1, 0, 0]], [[3, 7, 4, 0], [-1, 0, 0]]]) {
      const v = f.map(k => b.v(...P[k], ...n, [c, c, c]));
      b.tri(v[0], v[1], v[2]); b.tri(v[0], v[2], v[3]);
    }
  };
  box(-2.2, 2.2, .25, .95, .9, 1); box(-1.5, 1.1, .95, 1.5, .78, .13, .42);
  const m = new THREE.InstancedMesh(b.build(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .45, metalness: .1 }), spots.length);
  m.frustumCulled = false; m.receiveShadow = true; m.castShadow = !small;
  scene.add(m);
  return m;
})();
const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), V = new THREE.Vector3(), Z = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0);
const gone = new THREE.Matrix4().makeScale(0, 0, 0), white = new THREE.Color('#fff');
function place(p, k = 0) { // k: 0 parked at the curb, 1 out in the lane
  if (!p.car) { parked.setMatrixAt(p.i, gone); return; }
  const E = net.edges[p.g.e], out = E.w / 2 - 1.15 - (E.lf && E.lb ? 1.55 : 0), dir = p.move?.dir || 1, steer = Math.sin(k * Math.PI) * dir * out;
  Q.setFromAxisAngle(UP, k ? Math.atan2(-(p.fz * 5 + p.nz * steer), p.fx * 5 + p.nx * steer) : p.turn);
  V.set(p.x + p.nx * out * k + p.fx * 5 * k * dir, p.y, p.z + p.nz * out * k + p.fz * 5 * k * dir);
  Z.setScalar(1); M.compose(V, Q, Z); parked.setMatrixAt(p.i, M);
}
const paint = p => parked.setColorAt(p.i, p.car || white);
for (const p of spots) { p.car = null; parked.setMatrixAt(p.i, gone); parked.setColorAt(p.i, white); }

export const closed = e => { const f = laneState(net.edges[e], S.changes.get(e)); return !f.f && !f.b; };
const wants = (p, shut) => !shut && (p.rank < fullAt(p.g.area, S.hour) || !!hooks.gameParking?.(p, S.hour));
const moving = new Set();
export function settle() { // jump straight to the right number of parked cars, used when the clock is dragged
  for (const groups of byEdge.values()) {
    const shut = closed(groups[0].e);
    for (const g of groups) for (const p of g.spots) {
      const w = wants(p, shut);
      p.move = null;
      if (w !== !!p.car) { p.car = w ? Cars.paint() : null; paint(p); }
      place(p);
    }
  }
  moving.clear();
  parked.instanceMatrix.needsUpdate = parked.instanceColor.needsUpdate = true;
}

// A space opens up: the parked car pulls out and joins traffic. A space fills: a passing car leaves traffic and pulls in.
const arcs = p => [1, 0].map(d => cars.arcOf.get(p.g.e * 2 + d)).filter(a => a !== undefined);
const lane = p => { const a = arcs(p), g = cars.g; return a.find(i => (g.dir[i] > 0) === (p.g.side > 0)) ?? a[0]; };
function leave(p) { p.move = { dir: 1, t: 0, d: 1.5 }; moving.add(p); }
function join(p) {
  const a = lane(p), c = cars;
  if (a !== undefined && c.q_?.[a]) {
    const L = net.edges[p.g.e].L, s = clamp((c.g.dir[a] > 0 ? p.s : L - p.s) + 5, 0, L - 1), q = c.q_[a];
    if (!q.some(o => Math.abs(o.s - s) < 7)) {
      const like = c.cars.find(o => o.r.indexOf(a, o.k) >= 0), r = like ? like.r.slice(like.r.indexOf(a, like.k)) : [a];
      const car = { r, k: 0, a, s, v: 1.5, ln: 0, stuck: 0, big: false, id: 0, color: p.car };
      q.push(car); q.sort((x, y) => y.s - x.s); c.cars.push(car);
    }
  }
  p.car = null;
}
function arrive(p) {
  const a = lane(p), c = cars, q = a === undefined ? null : c.q_?.[a];
  let paintIt = null;
  if (q) {
    const L = net.edges[p.g.e].L, s = c.g.dir[a] > 0 ? p.s : L - p.s, k = q.findIndex(o => !o.big && Math.abs(o.s - s) < 12);
    if (k >= 0) { const o = q.splice(k, 1)[0]; paintIt = o.color; c.cars.splice(c.cars.indexOf(o), 1); }
  }
  if (!paintIt && a !== undefined && Math.random() > .25) return false; // wait for a passing car
  p.car = paintIt || Cars.paint(); paint(p);
  p.move = { dir: -1, t: 0, d: 1.7 }; moving.add(p);
  return true;
}

let lastHour = -9, lastWeekend, tick = 0, cursor = 0;
export function parkingFrame(dt, dist) {
  const show = /model|traffic|parking/.test(S.mode) && dist < 3600;
  parked.visible = show;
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
  if (touched) parked.instanceMatrix.needsUpdate = parked.instanceColor.needsUpdate = true;
  if ((slow += dt) > 2) { slow = 0; afterParking(); }
}
let slow = 0;

export const tally = list => { let all = 0, full = 0; for (const g of list) { all += g.spots.length; for (const p of g.spots) if (p.car && p.move?.dir !== 1) full++; } return { all, full }; };
const PARK = ['#3f9e86', '#8fb35a', '#d9b92f', '#dd7a2e', '#ab2038'].map(rgb), NOPARK = rgb('#a9aeb0');
hooks.paintParking = colors => {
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
