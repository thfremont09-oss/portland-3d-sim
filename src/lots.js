// Parking lots and driveways, from data/lots.json (made by scripts/lots.py).
// Outlines are the city's. Painted lines were found in the state's 2022 aerial photo. The parked cars are simulated.
import * as THREE from 'three';
import { Mesh3, rgb } from './city.js';
import { lay, stripe } from './draw.js';
import { Cars } from './cars.js';
import { useGroup } from './rules.js';
import { S, hooks, ready, T, scene, parcels, parcelAt, small, row, num, uni, snowy } from './main.js';
import { load, parked, hash } from './parking.js';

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
    const i = spaces.length, j = hash(i + 4000), sx = x + W[0] * (k + .5) + D[0] * (L / 2 + (j - .5) * .5), sz = z + W[1] * (k + .5) + D[1] * (L / 2 + (j - .5) * .5), y = T.h(sx, sz) + .28;
    // sit on the slope: turn the car, then tilt it to the ground under its nose and tail
    const out = hash(i + 9000) < .2 ? Math.PI : 0, rise = Math.atan2(T.h(sx + D[0] * 2, sz + D[1] * 2) - T.h(sx - D[0] * 2, sz - D[1] * 2), 4) * (out ? -1 : 1);
    Q.setFromAxisAngle(AXIS, -a + out + (j - .5) * .05).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), rise));
    const s = { x: sx, z: sz, p: here, home, painted: !!paint, rank: hash(i + 77), m: M.compose(V.set(sx, y, sz), Q, ONE).toArray(), c: Cars.paint().toArray() }, key = `${Math.floor(sx / CELL)},${Math.floor(sz / CELL)}`;
    spaces.push(s); (cells.get(key) || cells.set(key, { x: (Math.floor(sx / CELL) + .5) * CELL, z: (Math.floor(sz / CELL) + .5) * CELL, all: [] }).get(key)).all.push(s);
  }
}
const mesh = (b, mat) => { const m = new THREE.Mesh(b.build(), mat); m.receiveShadow = true; group.add(m); return m; };
const tar = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .95 }), pale = new THREE.MeshStandardMaterial({ color: '#b2b8b8', roughness: .95 }); snowy(tar, .6);
const surface = mesh(ground, tar), marks = mesh(lines, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .9, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 }));
for (const c of cells.values()) { c.mesh = new THREE.InstancedMesh(parked.geometry, parked.material, c.all.length); c.mesh.frustumCulled = false; c.mesh.receiveShadow = true; c.mesh.castShadow = !small; c.mesh.setColorAt(0, new THREE.Color()); group.add(c.mesh); }
scene.add(group);

const level = s => share(s.home ? HOME : WORK, S.hour) * (S.weekend && !s.home ? .72 : 1);
let was = '', now = null;
export function fillLots() {                     // put cars in the right share of spaces for this hour
  for (const c of cells.values()) {
    let n = 0; for (const s of c.all) if (s.rank < level(s) && !hooks.covered?.(s.x, s.z)) { c.mesh.instanceMatrix.array.set(s.m, n * 16); c.mesh.instanceColor.array.set(s.c, n * 3); n++; }
    c.mesh.count = n; c.mesh.instanceMatrix.needsUpdate = c.mesh.instanceColor.needsUpdate = true;
  }
}
export function lotsFrame(dist, cam) {
  const key = `${Math.round(S.hour * 8)},${S.weekend}`; if (key !== was) { was = key; fillLots(); }
  if (now !== S.mode) { now = S.mode; surface.material = S.mode === 'model' ? tar : pale; }
  const show = /model|traffic|parking/.test(S.mode); surface.visible = show; marks.visible = show && dist < 1500; const near = show && dist < 3600, far = small ? 900 : 2600;
  for (const c of cells.values()) c.mesh.visible = near && Math.hypot(c.x - cam.x, c.z - cam.z) < far + dist * .4;
  tar.emissive.set('#b98552'); tar.emissiveIntensity = uni.night.value * .07;
}
export function lotParking(p) {                  // a line for the lot card
  const L = spaces.filter(s => s.p === p); if (!L.length) return '';
  const seen = L.some(s => s.painted); return row('Parking spaces off the street', `About ${num(L.length)}`, 'o', seen ? 'Counted from lines in the 2022 aerial photo' : 'A guess from the size of the lot. No painted lines show in the photo');
}
