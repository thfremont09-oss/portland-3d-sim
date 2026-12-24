// Turns the data files into meshes. Units are metres; x = east, y = up, z = south. Files store decimetres.
import * as THREE from 'three';
import { BUILT, rgb, look, floorHeight, code, KIND } from './looks.js';
import { dress, porches } from './detail.js';
import { winterStreet } from './townhomes.js';
import { garage, roofLot, deckHeight } from './garages.js';

export const bytes = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
const dm = v => v / 10;
export const pts = r => { const o = []; for (let i = 0; i < r.length; i += 2) o.push([r[i] / 10, r[i + 1] / 10]); return o; };
export const inRing = (p, x, z) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const a = p[i], b = p[j]; if ((a[1] > z) !== (b[1] > z) && x < (b[0] - a[0]) * (z - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; };
export const hash = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };

// The scan's bare ground leaves out wharf decks, so between the shoreline and the harbor floor there was only water. This puts them back:
// inside the city's shoreline along the harbor, low ground gets the height the same scan measured at the foot of the nearest building.
const HARBOR = [400, 100, 1500, 1150], DECK = 20;     // x0, z0, x1, z1 in metres, and decimetres: a deck is never lower than this
export function wharves(city, roofs) {
  const [x0, z0] = city.meta.frame, [nx, , cell] = city.meta.grid, g = new Int16Array(bytes(city.terrain).buffer), land = city.pen.map(pts), feet = [], out = new Map();
  city.buildings.forEach((b, i) => { const s = roofs[i], [x, z] = pts(b[0][0])[0]; if (s && s[0] >= DECK && s[0] < 40 && x > HARBOR[0] - 100 && x < HARBOR[2] + 100 && z > HARBOR[1] - 100 && z < HARBOR[3] + 100) feet.push([x, z, s[0]]); });
  const col = v => Math.floor((v - x0) / cell), row = v => Math.floor((v - z0) / cell);
  for (let j = row(HARBOR[1]); j < row(HARBOR[3]); j++) for (let i = col(HARBOR[0]); i < col(HARBOR[2]); i++) {
    const on = [.5, 2.5, 4.5, 6.5, 8.5].some(a => [.5, 2.5, 4.5, 6.5, 8.5].some(b => land.some(p => inRing(p, x0 + i * cell + a, z0 + j * cell + b)))); if (!on) continue;
    for (const k of [j * nx + i, j * nx + i + 1, (j + 1) * nx + i, (j + 1) * nx + i + 1]) {      // corners past the edge are raised too, so the deck stays flat. The water there is cut out of the ground picture
      if (g[k] >= DECK || out.has(k)) continue; const x = x0 + k % nx * cell, z = z0 + Math.floor(k / nx) * cell; let best = 1e9, h = 0;
      for (const f of feet) { const d = Math.hypot(f[0] - x, f[1] - z); if (d < best) { best = d; h = f[2]; } } out.set(k, h);
    }
  }
  return [...out].flat();
}

// `level` lists ground heights to correct: the scan says sports fields are flat, but the hills use one height every 9 metres.
export function makeTerrain(city, level = []) {
  const [x0, z0, W, H] = city.meta.frame, [nx, nz, cell] = city.meta.grid, g = new Int16Array(bytes(city.terrain).buffer); for (let i = 0; i < level.length; i += 2) g[level[i]] = level[i + 1];
  const h = (x, z) => {
    const u = Math.min(nx - 1.001, Math.max(0, (x - x0) / cell)), v = Math.min(nz - 1.001, Math.max(0, (z - z0) / cell));
    const i = u | 0, j = v | 0, a = u - i, b = v - j, k = j * nx + i, p = g[k], q = g[k + 1], r = g[k + nx], s = g[k + nx + 1];
    return (a + b <= 1 ? p + (q - p) * a + (r - p) * b : s + (r - s) * (1 - a) + (q - s) * (1 - b)) / 10;   // same split as the mesh
  };
  const pos = new Float32Array(nx * nz * 3), uv = new Float32Array(nx * nz * 2), idx = new Uint32Array((nx - 1) * (nz - 1) * 6);
  for (let j = 0, k = 0; j < nz; j++) for (let i = 0; i < nx; i++, k++) { pos.set([x0 + i * cell, g[k] / 10, z0 + j * cell], k * 3); uv.set([i * cell / W, 1 - j * cell / H], k * 2); }
  let n = 0; for (let j = 0; j < nz - 1; j++) for (let i = 0; i < nx - 1; i++) { const a = j * nx + i; idx.set([a, a + nx, a + 1, a + 1, a + nx, a + nx + 1], n); n += 6; }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); geo.setIndex(new THREE.BufferAttribute(idx, 1)); geo.computeVertexNormals();
  return { geo, h, x0, z0, W, H };
}

// ---------- ground picture: lots, parks, soft contact shadows. Water is left transparent.
export function makeGround(city, parcels, T, size) {
  const c = document.createElement('canvas'); c.width = c.height = size; const x = c.getContext('2d'), sx = size / T.W, sz = size / T.H;
  const path = r => { x.moveTo((dm(r[0]) - T.x0) * sx, (dm(r[1]) - T.z0) * sz); for (let i = 2; i < r.length; i += 2) x.lineTo((dm(r[i]) - T.x0) * sx, (dm(r[i + 1]) - T.z0) * sz); x.closePath(); };
  const fill = (rings, col) => { x.fillStyle = col; x.beginPath(); rings.forEach(path); x.fill('evenodd'); };
  const draw = (lotColor, old) => {              // old: how the ground looked before today, from history.js
    x.globalCompositeOperation = 'source-over'; x.fillStyle = '#e8dcb4'; x.fillRect(0, 0, size, size);
    fill(city.pen, lotColor ? '#dcdcd4' : old ? '#b2b494' : '#c6c7b8');
    parcels.forEach((p, i) => fill(p[0], lotColor ? lotColor(p, i) : old ? '#aeb18d' : groundTone(p)));
    if (!lotColor) city.parks.forEach(r => fill(r, '#86aa60'));
    x.lineWidth = Math.max(.6, .5 * sx); x.strokeStyle = lotColor ? 'rgba(255,255,255,.75)' : 'rgba(60,60,45,.14)'; x.beginPath(); parcels.forEach(p => p[0].forEach(path)); x.stroke();
    if (!old) { x.save(); x.shadowColor = 'rgba(20,24,28,.5)'; x.shadowBlur = 4.5 * sx; x.fillStyle = 'rgba(40,42,44,.55)'; x.beginPath(); city.buildings.forEach(b => path(b[0][0])); x.fill(); x.restore(); }
    x.globalCompositeOperation = 'destination-out'; city.ocean.concat(old?.water || []).forEach(r => fill(r, '#000')); x.globalCompositeOperation = 'source-over';
  };
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  return { tex, draw: (f, old) => { draw(f, old); tex.needsUpdate = true; } };
}
function groundTone(p) {
  const u = p[3]; if (/PARKING/.test(u)) return '#a3a7a6'; if (/FAMILY|ROOMING|BED/.test(u)) return '#a3b580'; if (/VACANT|LAND BANK/.test(u)) return '#a5aa7b';
  if (/CONDO/.test(u)) return '#b4b99a'; return '#c8c5b7';
}

export function waterMask(city, T) {           // is this point over water?
  const n = 1024, c = document.createElement('canvas'); c.width = c.height = n; const x = c.getContext('2d', { willReadFrequently: true });
  x.beginPath(); for (const rings of city.ocean) for (const r of rings) { for (let i = 0; i < r.length; i += 2) x[i ? 'lineTo' : 'moveTo']((dm(r[i]) - T.x0) / T.W * n, (dm(r[i + 1]) - T.z0) / T.H * n); x.closePath(); } x.fill('evenodd');
  const d = x.getImageData(0, 0, n, n).data; return (px, pz) => { const i = (px - T.x0) / T.W * n | 0, j = (pz - T.z0) / T.H * n | 0; return i < 0 || j < 0 || i >= n || j >= n || d[(j * n + i) * 4 + 3] > 127; };
}

// ---------- a small growable mesh writer
export class Mesh3 {
  constructor() { this.p = []; this.n = []; this.c = []; this.w = []; this.k = []; this.cut = [3, 0, 0, 0]; this.i = []; }
  v(x, y, z, nx, ny, nz, col, w) { this.p.push(x, y, z); this.n.push(nx, ny, nz); this.c.push(col[0], col[1], col[2]); if (w) { this.w.push(w[0], w[1], w[2], w[3]); const k = w[4] || this.cut; this.k.push(k[0], k[1], k[2], k[3]); } return this.p.length / 3 - 1; }
  tri(a, b, c) { this.i.push(a, b, c); }
  get count() { return this.p.length / 3; }
  build(extra) {
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3));
    g.setAttribute('color', new THREE.BufferAttribute(new Uint8Array(this.c.map(v => Math.round(v * 255))), 3, true)); if (extra) { g.setAttribute('wall', new THREE.Float32BufferAttribute(this.w, 4)); g.setAttribute('cut', new THREE.Float32BufferAttribute(this.k, 4)); }
    g.setIndex(this.i); return g;
  }
}
export { rgb };

const BRICKS = rgb('#84604f'), FLUE = [0, 0, -1, 0], ROOF = { slope: [0, 0, -1, 1], flat: [0, 0, -1, 2] };   // wall numbers for parts that aren't walls: plain, shingled, flat roof

// Landmarks built by hand from scan measurements. Rings are [radius, height above ground, colour], in metres, from the bottom up.
const RED = rgb('#8a4236'), WHITE = rgb('#eeebe2'), DARK = rgb('#4a4f52');
const LANDMARKS = {
  'Portland Observatory': { sides: 8, height: 27, rings: [[5.5, 0, RED], [4.45, 5, RED], [4.05, 8, RED], [3.6, 11, RED], [3.1, 15, RED], [2.45, 19.8, RED], [2.9, 20.3, WHITE], [2.9, 21.5, WHITE], [1.65, 21.5, WHITE], [1.65, 24, WHITE], [1.9, 24.1, DARK], [.5, 26.2, DARK], [.12, 27, DARK]] },
};

// Buildings drawn from published plans, by city lot number.
const DRAWN = { '045  D001051': winterStreet };

// `roofs` holds shapes measured by the 2020 laser scan (scripts/roofs.py). Buildings without one keep an estimated height and shape.
// `net` says which walls face a street, for front doors and shop windows. `plain` leaves out trim, for phones.
// `heights` (scripts/heights.py) has a better height for each building the scan missed: [decimetres, floors, how, note].
export function makeBuildings(city, parcels, T, roofs = {}, net = { edges: [] }, plain = false, heights = {}, decks = []) {
  const m = new Mesh3(), B = [], faces = streetFinder(net), garages = new Map(decks.map(g => [g.b, g]));
  const cells = new Map(), outlines = city.buildings.map((b, i) => heights[i] === 0 ? null : pts(b[0][0])), cell = (x, z) => Math.floor(x / 25) * 10000 + Math.floor(z / 25);
  outlines.forEach((R, i) => { if (!R) return; const xs = R.map(p => p[0]), zs = R.map(p => p[1]); for (let x = Math.floor(Math.min(...xs) / 25); x <= Math.max(...xs) / 25; x++) for (let z = Math.floor(Math.min(...zs) / 25); z <= Math.max(...zs) / 25; z++) (cells.get(x * 10000 + z) || cells.set(x * 10000 + z, []).get(x * 10000 + z)).push(i); });
  city.buildings.forEach((b, bi) => {
    if (heights[bi] === 0) return;               // an old outline: the scan and the 2022 photo show no building there
    let [rings, pi, lo, hi, hd, guess, floors, gab, tower] = b; const scan = roofs[bi], known = scan ? null : heights[bi], counted = floors > 0 && (guess === 1 || guess === 0); if (known) [hd, floors, guess] = known; const method = scan ? 5 : guess, p = parcels[pi], use = p ? p[3] : '', r1 = hash(bi + 1), r2 = hash(bi * 3.7 + 9), h = dm(scan ? scan[1] : hd), tri0 = m.i.length, y0 = dm(lo) - .8, mid = scan ? dm(scan[0]) : lo < 0 ? Math.max(dm(lo + hi) / 2, T.h(...pts(rings[0]).reduce((s, q, _, a) => [s[0] + q[0] / a.length, s[1] + q[1] / a.length], [0, 0]))) : dm(lo + hi) / 2, start = m.count;
    const outer = pts(rings[0]), core = p && (/^B-3|IS-FBC|WCZ|B-5/.test(p[10]) || p[12]), tilted = scan ? scan[2] === 1 : !!gab, r3 = hash(bi * 1.9 + 4);
    const k = look({ use: known?.[5] || use, year: BUILT[p?.[13]?.trim()] || BUILT[p?.[2]] || p?.[7] || known?.[4] && 2022, h, core: p && /^B-3|IS-FBC|WCZ|B-5/.test(p[10]), old: p?.[12], name: p?.[13] || '', tilted, r1, r2, r3 }), { col, home: house } = k, roofCol = tilted ? k.slope : k.flat;
    const eave = scan ? eaves(scan) : gab ? Math.max(2.4, h - 1.8) : h, fh = known?.[5] ? eave : floorHeight(k, eave, floors), open = (x, z, nx, nz) => [5, 9].some(d => (cells.get(cell(x + nx * d, z + nz * d)) || []).some(i => i !== bi && inRing(outlines[i], x + nx * d, z + nz * d))) ? 0 : faces(x, z, nx, nz), ground = scan ? footprint(scan) : gab ? pts(gab) : outer, front = frontWall(ground, open) || frontWall(ground, faces);
    const shape = scan ? scan[5].map(([, [r]]) => { const o = []; let high = -1e9; for (let i = 0; i < r.length; i += 4) { o.push([scan[3] / 10 + r[i] / 100, scan[4] / 10 + r[i + 1] / 100]); high = Math.max(high, mid + r[i + 2] / 100); } return [o, high]; }) : [];
    const face = { buried: (x, z, y) => (cells.get(cell(x, z)) || []).some(i => i !== bi && inRing(outlines[i], x, z)) || shape.some(([r, high]) => high > y + .2 && inRing(r, x, z)), k, r: r1, fh, front, tall: eave, faces, three: /THREE|FOUR/.test(use), trim: !plain && h > 3, eave: tilted ? .32 : k.style < 3 && !k.wood && k.kind !== KIND.works ? .5 : k.style < 3 ? .35 : .1, drop: tilted ? .24 : k.style < 3 ? .6 : .3 };
    const walls = (ring, top, flip) => {
      let area = 0; for (let i = 0; i < ring.length; i++) { const a = ring[i], q = ring[(i + 1) % ring.length]; area += a[0] * q[1] - q[0] * a[1]; }
      const rs = (area > 0) !== !!flip ? ring : ring.slice().reverse();
      for (let i = 0; i < rs.length; i++) {
        const a = rs[i], q = rs[(i + 1) % rs.length], dx = q[0] - a[0], dz = q[1] - a[1], L = Math.hypot(dx, dz); if (L < .05) continue;
        const nx = dz / L, nz = -dx / L, tell = wallCode(face, a, q, nx, nz), w = (u, y) => [u, y - mid, L, tell, [fh, top - mid, 0, -9]];
        const A = m.v(a[0], y0, a[1], nx, 0, nz, col, w(0, y0)), B_ = m.v(q[0], y0, q[1], nx, 0, nz, col, w(L, y0)), C = m.v(q[0], top, q[1], nx, 0, nz, col, w(L, top)), D = m.v(a[0], top, a[1], nx, 0, nz, col, w(0, top));
        m.tri(A, D, C); m.tri(A, C, B_); if (face.trim && !gab) { edgeTrim(m, face, a, q, top, top, nx, nz, L, roofCol); dress(m, face, a, q, top, mid, nx, nz, L, tell); }
      }
    };
    const NO = FLUE, TILE = tilted ? ROOF.slope : ROOF.flat; let top = mid + h;
    const mark = p && LANDMARKS[p[13]], drawn = p && DRAWN[p[1]], deck = garages.get(bi); let park = null;
    if (mark) { const c = outer.reduce((s, q) => [s[0] + q[0] / outer.length, s[1] + q[1] / outer.length], [0, 0]); top = turned(m, c, mid, y0, mark, Math.atan2(outer[0][1] - c[1], outer[0][0] - c[0])); }
    else if (drawn && !scan) top = drawn(m, outer, T, plain);
    else if (deck && !deck.roof) {
      const own = deck.deck === undefined ? scan?.[5] : [[null, scan[5][deck.deck][1]]], ringOf = q => { const o = []; for (let i = 0; i < q.length; i += 4) o.push([scan[3] / 10 + q[i] / 100, scan[4] / 10 + q[i + 1] / 100]); return o; }, [c0, c1] = deck.cut || [];
      park = garage(m, deck.deck !== undefined ? ringOf(own[0][1][0]) : deck.cut ? outer.filter((_, i) => i <= c0 || i >= c1) : outer, { ...deck, mid, y0, h: deck.height || deckHeight(own), tone: r1, front, plain }); top = park.top;
      const rest = deck.rest ? deck.rest.map(i => [null, scan[5][i][1]]) : deck.cut ? [[null, [outer.slice(c0, c1 + 1).flatMap(q => [(q[0] - scan[3] / 10) * 100, (q[1] - scan[4] / 10) * 100, h * 100, 1])]]] : null; if (rest) top = Math.max(top, measured(m, [0, 0, 0, scan[3], scan[4], rest], y0, mid, col, roofCol, k.slope, face));
    }
    else if (scan) top = measured(m, scan, y0, mid, col, roofCol, k.slope, face);
    else if (gab) {
      const R = pts(gab), hw = Math.hypot(R[2][0] - R[1][0], R[2][1] - R[1][1]) / 2, rise = Math.min(3.4, hw * .85), eave = top - rise * .75; walls(R, eave); top = eave + rise;
      const ux = (R[1][0] - R[0][0]), uz = (R[1][1] - R[0][1]), ul = Math.hypot(ux, uz), ex = ux / ul * .35, ez = uz / ul * .35, vx = (R[2][0] - R[1][0]) / (2 * hw) * .35, vz = (R[2][1] - R[1][1]) / (2 * hw) * .35;
      const P = [[R[0][0] - ex - vx, R[0][1] - ez - vz], [R[1][0] + ex - vx, R[1][1] + ez - vz], [R[2][0] + ex + vx, R[2][1] + ez + vz], [R[3][0] - ex + vx, R[3][1] - ez + vz]], g0 = [(P[0][0] + P[3][0]) / 2, (P[0][1] + P[3][1]) / 2], g1 = [(P[1][0] + P[2][0]) / 2, (P[1][1] + P[2][1]) / 2], e = eave - .18;
      const slope = (a, b, c, d) => { const A = new THREE.Vector3(a[0], e, a[1]), q = new THREE.Vector3(b[0], e, b[1]), C = new THREE.Vector3(c[0], top, c[1]), n = q.clone().sub(A).cross(C.clone().sub(A)).normalize(); const s = n.y < 0 ? -1 : 1; n.multiplyScalar(s); const i = [[a, e], [b, e], [c, top], [d, top]].map(([k, y]) => m.v(k[0], y, k[1], n.x, n.y, n.z, roofCol, TILE)); s > 0 ? (m.tri(i[0], i[1], i[2]), m.tri(i[0], i[2], i[3])) : (m.tri(i[0], i[2], i[1]), m.tri(i[0], i[3], i[2])); };
      slope(P[0], P[1], g1, g0); slope(P[3], P[2], g1, g0);
      for (const [a, b, sgn] of [[R[0], R[3], -1], [R[1], R[2], 1]]) { const n = [ux / ul * sgn, 0, uz / ul * sgn], c = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], i = [m.v(a[0], eave, a[1], ...n, col, NO), m.v(b[0], eave, b[1], ...n, col, NO), m.v(c[0], top - .1, c[1], ...n, col, NO)]; m.tri(...i); m.tri(i[0], i[2], i[1]); }
      if (r2 > .45) box(m, g0[0] * .72 + g1[0] * .28, top - 1, g0[1] * .72 + g1[1] * .28, .8, 1.9, .8, BRICKS, NO);
    } else {
      const holes = rings.slice(1).map(pts); walls(outer, top); holes.forEach(r => walls(r, top, true));
      const V = r => r.map(p => new THREE.Vector2(p[0], p[1])), f = THREE.ShapeUtils.triangulateShape(V(outer), holes.map(V)), all = outer.concat(...holes), base = m.count; all.forEach(p => m.v(p[0], top, p[1], 0, 1, 0, roofCol, TILE));
      f.forEach(([a, b, c]) => { const A = all[a], Q = all[b], C = all[c]; (Q[0] - A[0]) * (C[1] - A[1]) - (Q[1] - A[1]) * (C[0] - A[0]) > 0 ? m.tri(base + a, base + c, base + b) : m.tri(base + a, base + b, base + c); });
      if (!house && h > 9) { const cx = outer.reduce((s, p) => s + p[0], 0) / outer.length, cz = outer.reduce((s, p) => s + p[1], 0) / outer.length; let L = 0, an = 0; outer.forEach((a, i) => { const q = outer[(i + 1) % outer.length], l = Math.hypot(q[0] - a[0], q[1] - a[1]); if (l > L) { L = l; an = Math.atan2(q[1] - a[1], q[0] - a[0]); } }); if (inRing(outer, cx, cz)) box(m, cx, top, cz, 5 + r1 * 4, 2.4, 4 + r2 * 3, rgb('#b9b7b0'), NO, an); }
    }
    if (scan && !mark) { const t = scan[6]; if (t) { const [x, z, w, shaft, tip] = t.map(dm), from = top - 4; box(m, x, from, z, w * 2, shaft - from, w * 2, col, NO, t[5] * Math.PI / 180); if (tip > shaft + 1) cone(m, x, shaft, z, w * 1.05, tip - shaft, roofCol, NO); } }
    else if (tower) { const c = outer.reduce((s, p) => [s[0] + p[0] / outer.length, s[1] + p[1] / outer.length], [0, 0]), t = dm(tower); if (p[13].startsWith('Cath')) { box(m, c[0], top, c[1], 8, t * .42, 8, col, NO); cone(m, c[0], top + t * .42, c[1], 5.6, mid + t - top - t * .42, roofCol, NO); } else { box(m, c[0], top, c[1], 10, (mid + t - top) * .62, 10, rgb('#d6d0c2'), NO); cone(m, c[0], top + (mid + t - top) * .62, c[1], 5, (mid + t - top) * .38, rgb('#6f9a8d'), NO); } top = mid + t; }
    if (deck?.roof) park = roofLot(outer, top);
    if (scan && !mark && !plain && (!deck || deck.roof)) { face.porch = porches(m, face, mid, Math.min(eave, front?.high ?? 0), front ? faces(front.x, front.z, front.nx, front.nz) : 0); extras(m, face, scan, mid, h, tilted, house); }
    const xs = outer.map(p => p[0]), zs = outer.map(p => p[1]);
    B.push({ garage: deck && { ...deck, ...park }, i: B.length, n: bi, front, p: pi, ring: outer, top, base: mid, h: mark ? mark.height : tower && !scan ? dm(tower) : h, method: mark ? 5 : method, floors: park?.n ? park.n + 1 : counted && !known || known?.[1] ? floors : k.kind === KIND.church || k.kind === KIND.works || k.kind === KIND.plain ? 0 : Math.max(1, Math.round(eave / fh)), counted: park?.n ? deck.levels ? 'p' : 'o' : known?.[2] === 9 ? 'o' : known?.[1] || counted && b[5] === 0 ? 'p' : counted && !known ? 'c' : 'o', note: known?.[3] ?? -1, fact: k.fact, start, end: m.count, tris: [tri0, m.i.length], box: [Math.min(...xs), Math.min(...zs), Math.max(...xs), Math.max(...zs)] });
  });
  const geo = m.build(true); return { geo, list: B, base: geo.attributes.color.array.slice() };
}
function turned(m, c, mid, y0, { sides, rings }, turn) {   // a many-sided tower that changes width as it rises
  for (let i = 1; i < rings.length; i++) { const [r0, h0] = rings[i - 1], [r1, h1, col] = rings[i], a0 = i === 1 ? y0 : mid + h0, up = h1 - h0, lean = r0 - r1;
    for (let k = 0; k < sides; k++) { const s = turn + k / sides * 6.28319, t = turn + (k + 1) / sides * 6.28319, n = new THREE.Vector3(Math.cos((s + t) / 2) * Math.max(up, .01), lean, Math.sin((s + t) / 2) * Math.max(up, .01)).normalize(), v = (r, a, y) => m.v(c[0] + Math.cos(a) * r, y, c[1] + Math.sin(a) * r, n.x, n.y, n.z, col, [0, 0, -1, 0]), A = v(r0, s, a0), Q = v(r0, t, a0), C = v(r1, t, mid + h1), D = v(r1, s, mid + h1); m.tri(A, D, C); m.tri(A, C, Q); } }
  return mid + rings[rings.length - 1][1];
}
// Draw a building from its measured roof pieces. Each piece is [floor, rings]. Ring points are x, z, height, wall flag, in centimetres
// from the building's corner and its ground level.
function measured(m, [, , , ox, oz, pieces], y0, mid, col, roofCol, slate, face) {
  let high = -1e9;
  for (const [floor, rings] of pieces) {
    const R = rings.map(r => { const o = []; for (let i = 0; i < r.length; i += 4) o.push([ox / 10 + r[i] / 100, oz / 10 + r[i + 1] / 100, mid + r[i + 2] / 100, r[i + 3]]); return o; }), from = floor === null ? y0 : mid + floor / 100;
    R.forEach((r, hole) => r.forEach((p, i) => {
      if (!p[3]) return; const n = r[(i + 1) % r.length], [a, q] = hole ? [n, p] : [p, n], dx = q[0] - a[0], dz = q[1] - a[1], L = Math.hypot(dx, dz); if (L < .05) return;
      const nx = dz / L, nz = -dx / L, tell = wallCode(face, a, q, nx, nz), tilt = (q[2] - a[2]) / L, v = (s, u, y) => m.v(s[0], y, s[1], nx, 0, nz, col, [u, y - mid, L, tell, [face.fh, s[2] - mid, tilt, floor === null ? -9 : floor / 100]]), A = v(a, 0, from), B = v(q, L, from), C = v(q, L, q[2]), D = v(a, 0, a[2]); m.tri(A, D, C); m.tri(A, C, B); if (face.trim) { edgeTrim(m, face, a, q, a[2], q[2], nx, nz, L, roofCol); if (floor === null && Math.abs(q[2] - a[2]) < .3) dress(m, face, a, q, Math.min(a[2], q[2]), mid, nx, nz, L, tell); }
    }));
    const V = r => r.map(p => new THREE.Vector2(p[0], p[1])), all = R.flat(), N = [0, 0, 0], r = R[0]; r.forEach((a, i) => { const b = r[(i + 1) % r.length]; N[0] += (a[2] - b[2]) * (a[1] + b[1]); N[1] += (a[1] - b[1]) * (a[0] + b[0]); N[2] += (a[0] - b[0]) * (a[2] + b[2]); });
    const l = Math.hypot(...N) || 1, s = N[1] < 0 ? -1 / l : 1 / l, at = m.count; all.forEach(p => { m.v(p[0], p[2], p[1], N[0] * s, N[1] * s, N[2] * s, Math.abs(N[1] * s) < .996 ? slate : roofCol, Math.abs(N[1] * s) < .996 ? ROOF.slope : ROOF.flat); high = Math.max(high, p[2]); });
    THREE.ShapeUtils.triangulateShape(V(r), R.slice(1).map(V)).forEach(([a, b, c]) => { const A = all[a], Q = all[b], C = all[c]; (Q[0] - A[0]) * (C[1] - A[1]) - (Q[1] - A[1]) * (C[0] - A[0]) > 0 ? m.tri(at + a, at + c, at + b) : m.tri(at + a, at + b, at + c); });
  }
  return high;
}
// ---------- the skin: which walls face a street, trim along the roof edge, front steps, awnings and chimneys
export function streetFinder(net) {                     // nearest point on a street, within about 40 m
  const C = 20, grid = new Map(), key = (i, j) => i * 4096 + j;
  net.edges.forEach(e => { if (e.cls === 'Interstate' || /Ramp|Bridge/.test(e.n)) return; const P = pts(e.p); for (let i = 1; i < P.length; i++) { const a = P[i - 1], b = P[i], n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 5)); for (let t = 0; t <= n; t++) { const q = [a[0] + (b[0] - a[0]) * t / n, a[1] + (b[1] - a[1]) * t / n], c = key(Math.floor(q[0] / C) + 2048, Math.floor(q[1] / C) + 2048); (grid.get(c) || grid.set(c, []).get(c)).push(q); } } });
  return (x, z, nx, nz) => { let best = 42; const i = Math.floor(x / C) + 2048, j = Math.floor(z / C) + 2048; for (let a = -2; a <= 2; a++) for (let b = -2; b <= 2; b++) for (const q of grid.get(key(i + a, j + b)) || []) { const dx = q[0] - x, dz = q[1] - z, d = Math.hypot(dx, dz); if (d < best && (dx * nx + dz * nz) > d * .82) best = d; } return best < 42 ? best : 0; };
}
export const outward = R => { let s = 0; R.forEach((a, i) => { const q = R[(i + 1) % R.length]; s += a[0] * q[1] - q[0] * a[1]; }); return s > 0 ? 1 : -1; };
const footprint = ([, , , ox, oz, pieces]) => pieces.filter(p => p[0] === null).map(([, [r]]) => { const o = []; for (let i = 0; i < r.length; i += 4) o.push([ox / 10 + r[i] / 100, oz / 10 + r[i + 1] / 100, r[i + 3], r[i + 2] / 100]); return o; });
export function frontWall(shape, faces) {               // the ground-floor wall that most looks like the front: long, and close to a street
  let best = null, top = 0; for (const R of Array.isArray(shape[0]?.[0]) ? shape : [shape]) { const s = outward(R); R.forEach((a, i) => { if (a[2] === 0) return; const q = R[(i + 1) % R.length], dx = q[0] - a[0], dz = q[1] - a[1], L = Math.hypot(dx, dz); if (L < 2.4) return; const nx = dz / L * s, nz = -dx / L * s, x = (a[0] + q[0]) / 2, z = (a[1] + q[1]) / 2, d = faces(x, z, nx, nz); if (!d) return; const v = Math.min(L, 14) / (d + 6); if (v > top) { top = v; best = { x, z, nx, nz, L, high: a[3] === undefined ? 99 : Math.min(a[3], q[3]) }; } }); }
  return best;
}
function eaves([, , , , , pieces]) {              // height where most of the outside wall stops
  const L = []; for (const [floor, [r]] of pieces) { if (floor !== null) continue; for (let i = 0; i < r.length; i += 4) { if (!r[i + 3]) continue; const j = (i + 4) % r.length, l = Math.hypot(r[j] - r[i], r[j + 1] - r[i + 1]) / 100; if (l > .8) L.push([Math.min(r[i + 2], r[j + 2]) / 100, l]); } }
  L.sort((a, b) => a[0] - b[0]); let all = 0, run = 0; for (const e of L) all += e[1]; for (const e of L) if ((run += e[1]) >= all * .55) return Math.max(2.4, e[0]); return 3;
}
export function wallCode(face, a, q, nx, nz) {
  const f = face.front, x = (a[0] + q[0]) / 2, z = (a[1] + q[1]) / 2, same = f && Math.hypot(x - f.x, z - f.z) < .3;
  return code(face.k, same ? 2 : f && nx * f.nx + nz * f.nz > .9 || face.k.kind === KIND.shops && face.faces(x, z, nx, nz) ? 1 : 0, face.r);
}
export function quad(m, P, n, c, w) { const i = P.map(p => m.v(p[0], p[1], p[2], n[0], n[1], n[2], c, w)); m.tri(i[0], i[1], i[2]); m.tri(i[0], i[2], i[3]); }
export function edgeTrim(m, face, a, q, ya, yq, nx, nz, L, roofCol) {   // cornice or eaves: a board that sticks out along the top of a wall
  if (L < 1.4) return; const o = face.eave, d = face.drop, ux = (q[0] - a[0]) / L, uz = (q[1] - a[1]) / L, level = Math.abs(yq - ya) / L < .08, ea = level || ya < yq ? o * .92 : 0, eq = level || yq < ya ? o * .92 : 0, tilt = (yq - ya) / L;
  const A = [a[0] - ux * ea, a[1] - uz * ea], Q = [q[0] + ux * eq, q[1] + uz * eq], ha = ya + .05 - tilt * ea, hq = yq + .05 + tilt * eq, X = nx * o, Z = nz * o;
  quad(m, [[A[0] + X, ha - d, A[1] + Z], [A[0] + X, ha, A[1] + Z], [Q[0] + X, hq, Q[1] + Z], [Q[0] + X, hq - d, Q[1] + Z]], [nx, 0, nz], face.k.trim, FLUE);
  quad(m, [[A[0], ha, A[1]], [Q[0], hq, Q[1]], [Q[0] + X, hq, Q[1] + Z], [A[0] + X, ha, A[1] + Z]], [0, 1, 0], face.k.wood ? roofCol : face.k.trim, FLUE);
}
export const doorAt = (L, r) => { const n = Math.max(1, Math.floor((L - .9) / 2.6)), i = n < 3 ? Math.floor(r * .999 * n) : Math.floor(n / 2); return .45 + (i + .5) * (L - .9) / n; };   // same spot as the shader's door
const AWNING = ['#2f4a45', '#7b2f2c', '#2d3f5a', '#3b3b3a', '#8a7f6a', '#4b5b3c'].map(rgb), STEP = rgb('#a5a29a');
function extras(m, face, scan, mid, h, tilted, house) {
  const f = face.front, k = face.k, r = hash(face.r * 977 + 3), s = hash(face.r * 331 + 8);
  if (face.porch) ; else if (f && house && h > 4 && f.L > 2.6) {         // front steps and a small hood over the door
    const t = doorAt(f.L, face.r) - f.L / 2, ux = -f.nz, uz = f.nx, x = f.x + ux * t, z = f.z + uz * t, an = Math.atan2(uz, ux), y = mid;
    box(m, x + f.nx * .55, y - 1.2, z + f.nz * .55, 1.7, 1.45, 1.1, STEP, FLUE, an); if (k.style < 3) box(m, x + f.nx * .45, y + 2.62, z + f.nz * .45, 1.8, .2, .9, k.trim, FLUE, an);
  } else if (f && k.kind === KIND.shops && k.style < 4 && face.eave > .3 && f.L > 4 && r < .45) {   // awning over a shop front
    const y = mid + 2.75, c = AWNING[s * AWNING.length | 0], w = Math.min(f.L - 1, 9) / 2, ux = -f.nz, uz = f.nx, P = (u, o, d) => [f.x + ux * u + f.nx * o, y + d, f.z + uz * u + f.nz * o], n = [f.nx * .55, .83, f.nz * .55];
    quad(m, [P(-w, 0, .55), P(w, 0, .55), P(w, 1.25, 0), P(-w, 1.25, 0)], n, c, FLUE); quad(m, [P(-w, 1.25, -.25), P(-w, 1.25, 0), P(w, 1.25, 0), P(w, 1.25, -.25)], [f.nx, 0, f.nz], c, FLUE);
  }
  if (house && tilted && k.style < 3 && h > 5) {  // a chimney beside the ridge
    let hi = null, cx = 0, cz = 0, n = 0; for (const [, [q]] of scan[5]) for (let i = 0; i < q.length; i += 4) { cx += q[i]; cz += q[i + 1]; n++; if (!hi || q[i + 2] > hi[2]) hi = [q[i], q[i + 1], q[i + 2]]; } const u = .3 + s * .25, x = scan[3] / 10 + (hi[0] * (1 - u) + cx / n * u) / 100, z = scan[4] / 10 + (hi[1] * (1 - u) + cz / n * u) / 100, y = mid + hi[2] / 100;
    const f0 = footprint(scan)[0]; if (scan[5].some(([, [q]]) => { const o = []; for (let i = 0; i < q.length; i += 4) o.push([scan[3] / 10 + q[i] / 100, scan[4] / 10 + q[i + 1] / 100]); return q[2] > hi[2] * .55 && inRing(o, x, z); }) && f0) box(m, x, y - 2.6, z, .75, 3.4, .95, BRICKS, FLUE, Math.atan2(f0[1][1] - f0[0][1], f0[1][0] - f0[0][0]));
  }
}
// A plain flat-roofed building with a real skin, for the building tool.
export function blockOf(ring, y0, mid, top, floors, about, seed, net) {
  const m = new Mesh3(), r = hash(seed + 1), k = look({ ...about, year: 2026, r1: r, r2: hash(seed * 3.7 + 9), r3: hash(seed * 1.9 + 4) }), faces = streetFinder(net), out = outward(ring) > 0 ? ring : ring.slice().reverse(), fh = (top - mid - .6) / floors;
  const face = { k, r, fh, front: frontWall(ring, faces), faces, trim: true, eave: .1, drop: .3 };
  out.forEach((a, i) => { const q = out[(i + 1) % out.length], dx = q[0] - a[0], dz = q[1] - a[1], L = Math.hypot(dx, dz), nx = dz / L, nz = -dx / L, tell = wallCode(face, a, q, nx, nz), v = (p, u, y) => m.v(p[0], y, p[1], nx, 0, nz, k.col, [u, y - mid, L, tell, [fh, top - mid, 0, -9]]), A = v(a, 0, y0), E = v(q, L, y0), C = v(q, L, top), D = v(a, 0, top); m.tri(A, D, C); m.tri(A, C, E); edgeTrim(m, face, a, q, top, top, nx, nz, L, k.flat); });
  const at = out.map(p => m.v(p[0], top, p[1], 0, 1, 0, k.flat, ROOF.flat)); for (let i = 2; i < at.length; i++) m.tri(at[0], at[i], at[i - 1]);
  return m.build(true);
}
export function box(m, x, y, z, w, h, d, c, e, an = 0) {
  const C = Math.cos(an), S = Math.sin(an), X = [x - w / 2, x + w / 2], Z = [z - d / 2, z + d / 2], f = (n, q) => { const i = q.map(p => { const a = p[0] - x, b = p[2] - z; return m.v(x + a * C - b * S, p[1], z + a * S + b * C, n[0] * C - n[2] * S, n[1], n[0] * S + n[2] * C, c, e); }); m.tri(i[0], i[1], i[2]); m.tri(i[0], i[2], i[3]); };
  f([0, 1, 0], [[X[0], y + h, Z[0]], [X[0], y + h, Z[1]], [X[1], y + h, Z[1]], [X[1], y + h, Z[0]]]); f([1, 0, 0], [[X[1], y, Z[1]], [X[1], y, Z[0]], [X[1], y + h, Z[0]], [X[1], y + h, Z[1]]]); f([-1, 0, 0], [[X[0], y, Z[0]], [X[0], y, Z[1]], [X[0], y + h, Z[1]], [X[0], y + h, Z[0]]]);
  f([0, 0, 1], [[X[0], y, Z[1]], [X[1], y, Z[1]], [X[1], y + h, Z[1]], [X[0], y + h, Z[1]]]); f([0, 0, -1], [[X[1], y, Z[0]], [X[0], y, Z[0]], [X[0], y + h, Z[0]], [X[1], y + h, Z[0]]]);
}
function cone(m, x, y, z, r, h, c, e) { for (let i = 0; i < 8; i++) { const a = i / 8 * 6.2832, b = (i + 1) / 8 * 6.2832, k = (a + b) / 2, n = [Math.cos(k) * .95, .3, Math.sin(k) * .95]; m.tri(m.v(x + Math.cos(a) * r, y, z + Math.sin(a) * r, ...n, c, e), m.v(x, y + h, z, ...n, c, e), m.v(x + Math.cos(b) * r, y, z + Math.sin(b) * r, ...n, c, e)); } }

// ---------- streets: ribbons draped on the terrain, with decks over water and over other roads
// `real` lists the blocks whose true pavement is in data/streets.json. Their ribbon only shows in the Traffic and Parking views.
// `bridges` (data/bridges.json, from the 2020 laser scan) gives the deck height along streets that run on a bridge,
// and `lift` gives the same height for the real pavement on those decks. The terrain itself is bare earth, with bridges taken out.
export function makeStreets(net, T, wet, real = [], bridges = {}) {
  real.forEach(i => { net.edges[i].real = true; }); const bare = new Uint8Array(net.nodes.length); net.edges.forEach(e => { if (!e.real) bare[e.a] = bare[e.b] = 1; });
  const ny = net.nodes.map(([a, b]) => wet(dm(a), dm(b)) ? Math.max(9, T.h(dm(a), dm(b))) : T.h(dm(a), dm(b)));
  net.edges.forEach((e, k) => {
    const raw = pts(e.p), P = []; for (let i = 0; i < raw.length - 1; i++) { const a = raw[i], b = raw[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.ceil(L / 6)); for (let k = 0; k < n; k++) P.push([a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n]); } P.push(raw[raw.length - 1]);
    const S = [0]; for (let i = 1; i < P.length; i++) S.push(S[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); const len = S[S.length - 1] || 1;
    const over = P.some(p => wet(p[0], p[1])); e.y = P.map((p, i) => { const f = S[i] / len; return over ? Math.max(wet(p[0], p[1]) ? -9 : T.h(p[0], p[1]), ny[e.a] * (1 - f) + ny[e.b] * f + Math.sin(f * Math.PI) * Math.min(3, len * .01)) : T.h(p[0], p[1]); });
    e.lift = null; for (const [s0, step, ys] of bridges.edges?.[k] || []) {   // measured deck heights
      const s1 = s0 + step * (ys.length - 1); e.lift ??= new Uint8Array(P.length);
      P.forEach((p, i) => { if (S[i] < s0 - .01 || S[i] > s1 + .01) return; const f = Math.min(ys.length - 1.001, (S[i] - s0) / step), j = f | 0, y = (ys[j] + (ys[j + 1] - ys[j]) * (f - j)) / 10; if (y > e.y[i]) e.y[i] = y; if (e.y[i] - T.h(p[0], p[1]) > 1.5) e.lift[i] = 1; });
      if (s0 <= step) ny[e.a] = Math.max(ny[e.a], ys[0] / 10); if (s1 >= len - step) ny[e.b] = Math.max(ny[e.b], ys[ys.length - 1] / 10);
    }
    e.P = P; e.S = S; e.L = len; e.N = P.map((p, i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; });   // N points to the right of travel
  });
  const up = [0, 1, 0], ribbon = (m, e, a, b, dy, col) => { const s = m.count; e.P.forEach((p, i) => { const n = e.N[i]; for (const o of [a, b]) m.v(p[0] + n[0] * o, e.y[i] + dy, p[1] + n[1] * o, ...up, col); if (i) { const k = s + i * 2; m.tri(k - 2, k - 1, k); m.tri(k, k - 1, k + 1); } }); return [s, m.count]; };
  const disc = (m, x, y, z, r, col) => { const s = m.count; m.v(x, y, z, ...up, col); for (let i = 0; i <= 14; i++) { const a = i / 14 * 6.2832; m.v(x + Math.cos(a) * r, y, z + Math.sin(a) * r, ...up, col); if (i) m.tri(s, s + i + 1, s + i); } return [s, m.count]; };
  const road = new Mesh3(), walk = new Mesh3(), mark = new Mesh3(), ASPH = rgb('#777c7e'), HWY = rgb('#84898b'), WALK = rgb('#d6d2c7'), YEL = rgb('#e2b93b'), WHT = rgb('#eceae2'), wide = new Float32Array(net.nodes.length), deg = new Uint8Array(net.nodes.length), isHwy = e => e.cls === 'Interstate' || /Ramp|Bridge|Route 77/.test(e.n);
  net.edges.forEach(e => { e.hwy = isHwy(e); deg[e.a]++; deg[e.b]++; wide[e.a] = Math.max(wide[e.a], e.w); wide[e.b] = Math.max(wide[e.b], e.w); });
  net.edges.forEach((e, i) => {                  // slightly different heights, so streets that overlap at a corner don't flicker
    const h = e.w / 2; e.r = ribbon(road, e, -h, h, e.hwy ? .46 : .37 + i % 5 * .008, e.hwy ? HWY : ASPH); if (e.real) return; if (!e.hwy) ribbon(walk, e, -h - 2.2, h + 2.2, .1, WALK);
    if (e.cls !== 'Local' && e.L > 14) { const two = e.lf && e.lb; if (two) { const c = (e.lb - e.lf) * .5 * (e.w / (e.lf + e.lb)); ribbon(mark, e, c - .3, c - .12, .56, YEL); ribbon(mark, e, c + .12, c + .3, .56, YEL); } else if (e.lf > 1) dash(mark, e, e.w, e.lf); }
  });
  function dash(m, e, w, n) { for (let l = 1; l < n; l++) { const o = -w / 2 + w * l / n; for (let i = 0; i < e.P.length - 1; i += 2) { const s = m.count; for (const k of [i, i + 1]) for (const q of [o - .1, o + .1]) m.v(e.P[k][0] + e.N[k][0] * q, e.y[k] + .56, e.P[k][1] + e.N[k][1] * q, ...up, WHT); m.tri(s, s + 1, s + 2); m.tri(s + 2, s + 1, s + 3); } } }
  const nodeR = net.nodes.map(([a, b], i) => { const x = dm(a), z = dm(b), hw = net.edges; return deg[i] > 1 ? disc(road, x, ny[i] + .41, z, wide[i] / 2, ASPH) : null; });
  net.nodes.forEach(([a, b], i) => deg[i] > 1 && bare[i] && disc(walk, dm(a), ny[i] + .09, dm(b), wide[i] / 2 + 2, WALK));
  const deck = new Mesh3(), CON = rgb('#a9aaa5'); net.edges.forEach(e => { e.P.forEach((p, i) => { if (!i) return; const q = e.P[i - 1]; const water = wet(p[0], p[1]) || wet(q[0], q[1]); if (!water && !(e.lift?.[i] && e.lift[i - 1])) return; for (const s of [-1, 1]) { const o = s * (e.w / 2 + (e.hwy ? .5 : 2.4)), A = [q[0] + e.N[i - 1][0] * o, q[1] + e.N[i - 1][1] * o], C = [p[0] + e.N[i][0] * o, p[1] + e.N[i][1] * o], n = [e.N[i][0] * s, 0, e.N[i][1] * s], k = [deck.v(A[0], e.y[i - 1] - 1.3, A[1], ...n, CON), deck.v(C[0], e.y[i] - 1.3, C[1], ...n, CON), deck.v(C[0], e.y[i] + 1, C[1], ...n, CON), deck.v(A[0], e.y[i - 1] + 1, A[1], ...n, CON)]; deck.tri(k[0], k[1], k[2]); deck.tri(k[0], k[2], k[3]); } if (water && i % 5 === 0) box(deck, p[0], -2, p[1], 2, e.y[i] + .6, 2, CON); }); });   // over land the scan doesn't say where the piers stand, so none are drawn
  const geo = road.build(), skip = new Uint8Array(road.count), hide = r => { if (r) skip.fill(1, r[0], r[1]); }; net.edges.forEach(e => e.real && hide(e.r)); nodeR.forEach((r, i) => !bare[i] && hide(r)); const some = []; for (let i = 0; i < road.i.length; i += 3) if (!skip[road.i[i]]) some.push(road.i[i], road.i[i + 1], road.i[i + 2]);
  const C = bridges.cell || 2, cells = new Map(), key = (i, j) => (i + 40000) * 80000 + j + 40000; for (let i = 0, L = bridges.lift || []; i < L.length; i += 3) cells.set(key(L[i], L[i + 1]), L[i + 2] / 10);
  const lift = (x, z) => cells.get(key(Math.floor(x / C), Math.floor(z / C))) ?? null;   // height of the real pavement on a deck, or null
  return { lift, road: geo, all: geo.index, part: new THREE.BufferAttribute(new Uint32Array(some), 1), walk: walk.build(), mark: mark.build(), deck: deck.build(), nodeR, base: geo.attributes.color.array.slice(), ny, ribbon };
}

export function makeShore(city, T) {          // granite edge where land meets water
  const m = new Mesh3(), c = rgb('#8d8a80'); for (const rings of city.ocean) for (const r of rings) { const p = pts(r); for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (!L) continue; const e = v => v[0] <= T.x0 + 1 || v[1] <= T.z0 + 1 || v[0] >= T.x0 + T.W - 1 || v[1] >= T.z0 + T.H - 1; if (e(a) && e(b)) continue; const n = [(b[1] - a[1]) / L, 0, -(b[0] - a[0]) / L], k = [[a, -2], [b, -2], [b, Math.max(.9, T.h(...b)) + .1], [a, Math.max(.9, T.h(...a)) + .1]].map(([q, y]) => m.v(q[0], y, q[1], ...n, c)); m.tri(k[0], k[1], k[2]); m.tri(k[0], k[2], k[3]); } } return m.build();
}
export function makeRail(city, T) { const m = new Mesh3(), c = rgb('#8d8275'); city.rail.forEach(r => { const p = pts(r); for (let i = 0; i < p.length - 1; i++) { const a = p[i], b = p[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (!L) continue; const n = Math.ceil(L / 8), ox = -(b[1] - a[1]) / L, oz = (b[0] - a[0]) / L; for (let k = 0; k < n; k++) { const q = [k, k + 1].map(t => [a[0] + (b[0] - a[0]) * t / n, a[1] + (b[1] - a[1]) * t / n]), s = m.count; for (const e of q) for (const o of [-1.3, 1.3]) m.v(e[0] + ox * o, Math.max(1, T.h(...e)) + .22, e[1] + oz * o, 0, 1, 0, c); m.tri(s, s + 2, s + 1); m.tri(s + 2, s + 3, s + 1); } } }); return m.build(); }
