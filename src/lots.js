// Parking lots and driveways, from data/lots.json (made by scripts/lots.py).
// Outlines are the city's. Painted lines were found in the state's 2022 aerial photo. The parked cars are simulated.
import * as THREE from 'three';
import { Mesh3, rgb } from './city.js';
import { lay, stripe } from './draw.js';
import { Cars } from './cars.js';
import { useGroup } from './rules.js';
import { S, hooks, ready, T, B, scene, parcels, parcelAt, small, row, num, esc, uni, snowy, trunk } from './main.js';
import { load, fleets, parkedGeo, parkedFar, parkedMat, NEAR, FAR, around, flock, gather, hash } from './parking.js';

const data = await load('lots.json');
await ready;

// kinds in the file: 0 paved lot, 1 gravel lot, 2 driveway or alley, 3 gravel driveway, 4 private lane
const COL = ['#83888a', '#b3a994', '#8e9292', '#b9b09c', '#7f8587'].map(rgb), UP = [.3, .28, .24, .22, .26], WHITE = rgb('#e6e4dc'), YELLOW = rgb('#dcb548');
// Share of spaces full by hour in shop, office and other lots. A typical pattern, not a Portland count. Lots by homes use the pattern for home streets.
const WORK = [.1, .08, .07, .07, .08, .12, .22, .42, .64, .76, .8, .81, .8, .8, .78, .74, .66, .54, .44, .38, .31, .24, .18, .13], HOME = [.88, .9, .9, .9, .9, .87, .78, .62, .5, .45, .43, .43, .44, .44, .46, .52, .6, .7, .76, .8, .83, .85, .87, .88];
const share = (list, h) => { const i = Math.floor(h) % 24; return list[i] + (list[(i + 1) % 24] - list[i]) * (h - Math.floor(h)); };

export const spaces = [];
const group = new THREE.Group(), ground = new Mesh3(), lines = new Mesh3(), CELL = 260, cells = new Map(), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), V = new THREE.Vector3(), ONE = new THREE.Vector3(1, 1, 1), AXIS = new THREE.Vector3(0, 1, 0);
for (const [k, r] of data.ground) { const P = []; for (let i = 0; i < r.length; i += 2) P.push([r[i] / 10, r[i + 1] / 10]); lay(ground, P, UP[k], COL[k], T, small ? 18 : 9); }
for (const [paint, x10, z10, wx, wz, deg, n, dep, head] of data.rows) {
  const x = x10 / 10, z = z10 / 10, W = [wx / 100, wz / 100], a = deg / 10 * Math.PI / 180, D = [Math.cos(a), Math.sin(a)], L = dep / 10, col = paint === 2 ? YELLOW : WHITE;
  if (paint) { for (let k = 0; k <= n; k++) { const p = [x + W[0] * k, z + W[1] * k]; stripe(lines, [p, [p[0] + D[0] * L, p[1] + D[1] * L]], .12, .36, col, T); } if (head === 1) stripe(lines, [[x + D[0] * L, z + D[1] * L], [x + W[0] * n + D[0] * L, z + W[1] * n + D[1] * L]], .12, .36, col, T); }
  const here = parcelAt(x + W[0] * n / 2 + D[0] * L / 2, z + W[1] * n / 2 + D[1] * L / 2), home = here >= 0 && /home|apartment|resid|condo|family/i.test(useGroup(parcels[here][3]).name);
  for (let k = 0; k < n; k++) {
    const i = spaces.length, j = hash(i + 4000), sx = x + W[0] * (k + .5) + D[0] * (L / 2 + (j - .5) * .5), sz = z + W[1] * (k + .5) + D[1] * (L / 2 + (j - .5) * .5), y = T.h(sx, sz) + .3;
    // sit on the slope: turn the car, then tilt it to the ground under its nose and tail
    const out = hash(i + 9000) < .2 ? Math.PI : 0, rise = Math.atan2(T.h(sx + D[0] * 2, sz + D[1] * 2) - T.h(sx - D[0] * 2, sz - D[1] * 2), 4) * (out ? -1 : 1);
    Q.setFromAxisAngle(AXIS, -a + out + (j - .5) * .05).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), rise));
    const s = { x: sx, z: sz, p: here, home, painted: !!paint, rank: trunk(sx, sz, D[0], D[1]) ? 2 : hash(i + 77), m: M.compose(V.set(sx, y, sz), Q, ONE).toArray(), car: Cars.paint() }, key = `${Math.floor(sx / CELL)},${Math.floor(sz / CELL)}`;
    spaces.push(s); (cells.get(key) || cells.set(key, { x: (Math.floor(sx / CELL) + .5) * CELL, z: (Math.floor(sz / CELL) + .5) * CELL, all: [] }).get(key)).all.push(s);
  }
}
for (const { garage: g } of B.list) if (g) {
  for (const [ax, az, bx, bz, y] of g.lines) { const L = Math.hypot(bx - ax, bz - az), nx = (bz - az) / L * .06, nz = (ax - bx) / L * .06, i = [[ax + nx, az + nz], [bx + nx, bz + nz], [bx - nx, bz - nz], [ax - nx, az - nz]].map(q => lines.v(q[0], y + .03, q[1], 0, 1, 0, WHITE)); lines.tri(i[0], i[2], i[1]); lines.tri(i[0], i[3], i[2]); }
  for (const [x, y, z, turn, roof] of g.stalls) {
    if (small && !roof) continue; const car = Cars.paint(); car.body = roof ? car.body % 2 : 1; const j = hash(x * 7.3 + z * 3.1 + y), key = `${Math.floor(x / CELL)},${Math.floor(z / CELL)}${roof ? ',roof' : ',in'}`; Q.setFromAxisAngle(AXIS, turn + (j < .25 ? Math.PI : 0) + (j - .5) * .04);
    (cells.get(key) || cells.set(key, { x: (Math.floor(x / CELL) + .5) * CELL, z: (Math.floor(z / CELL) + .5) * CELL, inner: !roof, near: small ? NEAR : roof ? 210 : 140, all: [] }).get(key)).all.push({ x, z, home: false, rank: roof ? .25 + hash(j * 991) * .85 : hash(j * 991), m: M.compose(V.set(x, y, z), Q, ONE).toArray(), car });
  }
}
const mesh = (b, mat) => { const m = new THREE.Mesh(b.build(), mat); m.receiveShadow = true; group.add(m); return m; };
const tar = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .95 }), pale = new THREE.MeshStandardMaterial({ color: '#b2b8b8', roughness: .95 }); snowy(tar, .6, .2, 'lot');
const surface = mesh(ground, tar), marks = mesh(lines, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .9, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 }));
for (const c of cells.values()) c.meshes = parkedGeo.map((g, b) => { const all = c.all.filter(s => s.car.body === b), m = new THREE.InstancedMesh(g, parkedMat, all.length); m.all = all; m.body = b; m.count = 0; m.frustumCulled = false; m.receiveShadow = true; m.castShadow = !small && !c.inner; m.setColorAt(0, new THREE.Color()); if (all.length) { m.boundingSphere = around(all.map(s => s.m.slice(12, 15))); m.frustumCulled = true; group.add(m); } return m; }).filter(m => m.all.length);
for (const c of cells.values()) group.add(c.one = flock(c.all.length, around(c.all.map(s => s.m.slice(12, 15)))));
scene.add(group); for (const c of cells.values()) fleets.push(c.meshes); hooks.flats = () => [surface.geometry, marks.geometry];   // the stadium levels these where it stands

const level = s => share(s.home ? HOME : WORK, S.hour) * (S.weekend && !s.home ? .72 : 1);
let was = '', now = null;
export function fillLots() {                     // put cars in the right share of spaces for this hour
  for (const c of cells.values()) for (const m of c.meshes) {
    let n = 0; for (const s of m.all) if (s.rank < level(s) && !hooks.covered?.(s.x, s.z)) { m.instanceMatrix.array.set(s.m, n * 16); s.car.toArray(m.instanceColor.array, n * 3); n++; }
    m.count = n; m.instanceMatrix.needsUpdate = m.instanceColor.needsUpdate = true;
  }
  for (const c of cells.values()) gather(c.one, c.meshes);
}
export function lotsFrame(dist, cam) {
  const key = `${Math.round(S.hour * 8)},${S.weekend}`; if (key !== was) { was = key; fillLots(); }
  if (now !== S.mode) { now = S.mode; surface.material = S.mode === 'model' ? tar : pale; }
  const show = /model|traffic|parking/.test(S.mode); surface.visible = show; marks.visible = show && dist < 1500; const near = show && dist < 3600, far = small ? 900 : 2600;
  for (const c of cells.values()) { const away = Math.hypot(c.x - cam.x, cam.y - T.h(c.x, c.z), c.z - cam.z), on = near && away < (c.inner ? 480 : far + dist * .4 + 400), g = away < (c.near || NEAR) ? parkedGeo : parkedFar; for (const m of c.meshes) { m.visible = on && away <= FAR && m.count > 0; m.geometry = g[m.body]; } c.one.visible = on && away > FAR && c.one.count > 0; }
  tar.emissive.set('#e2c4a0'); tar.emissiveIntensity = uni.night.value * .03;
}
export function lotParking(p) {                  // a line for the lot card
  const g = B.list.filter(b => b.p === p && b.garage).map(({ garage: g }) => row('Parking garage', esc(g.name), '', g.spaces ? '' : 'We found no published count of its spaces') + (g.spaces ? row('Garage spaces', `About ${num(g.spaces)}`, 'p', `Source: <a href="${esc(g.url)}" target="_blank" rel="noopener">${esc(g.by)}</a>`) : '')).join('');
  const L = spaces.filter(s => s.p === p); if (!L.length) return g;
  const seen = L.some(s => s.painted); return g + row('Parking spaces off the street', `About ${num(L.length)}`, 'o', seen ? 'Counted from lines in the 2022 aerial photo' : 'A guess from the size of the lot. No painted lines show in the photo');
}
