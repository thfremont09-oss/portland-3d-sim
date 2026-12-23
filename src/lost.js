// Buildings that are gone: the ones in public/data/lost.json (scripts/lost.py says where each comes from) and Union Station, which is
// shaped by hand below. They wear the same skin as today's buildings, and rise and sink with the year slider in history.js.
import * as THREE from 'three';
import { Mesh3, inRing, hash, rgb, streetFinder, frontWall, wallCode, edgeTrim, outward } from './city.js';
import { look, floorHeight, code, KIND, MAT } from './looks.js';
import { facade, risen } from './facade.js';

const PLAIN = [0, 0, -1, 0], SLATE = [0, 0, -1, 1], FLAT = [0, 0, -1, 2], MADE = [MAT.clapboard, MAT.brick, MAT.concrete, MAT.panel];
export const STATION = [1888, 1961];
const kindOf = (use, big) => /church|synagogue|mission/i.test(use) ? 'RELIGIOUS' : /house|flats|apartment|tenement|homes/.test(use) && !/warehouse|storehouse|store house|ice house|tool house|city|club/.test(use) ? (/store|bakery|restaurant/.test(use) ? 'MULTI-USE RESIDENTIAL' : /flats|apartment|tenement/.test(use) ? 'THREE FAMILY' : 'SINGLE FAMILY')
  : /store\b|stores|restaurant|office|block|school|city|club|printers/.test(use) ? 'RETAIL' : /building/.test(use) && !big ? 'SINGLE FAMILY' : 'WAREHOUSE';

// Draw a flat face, turned toward `to` (a direction it should roughly point).
function face(m, P, col, w, to) {
  const a = P[0], n = [0, 0, 0]; for (let i = 1; i < P.length - 1; i++) { const b = P[i], c = P[i + 1], u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]; n[0] += u[1] * v[2] - u[2] * v[1]; n[1] += u[2] * v[0] - u[0] * v[2]; n[2] += u[0] * v[1] - u[1] * v[0]; }
  const l = Math.hypot(...n) || 1, s = n[0] * to[0] + n[1] * to[1] + n[2] * to[2] < 0 ? -1 : 1, N = n.map(v => v * s / l), i = P.map((p, k) => m.v(...p, ...N, col, typeof w === 'function' ? w(k) : w)); for (let k = 2; k < i.length; k++) s > 0 ? m.tri(i[0], i[k - 1], i[k]) : m.tri(i[0], i[k], i[k - 1]);
}

export async function makeLost(net, history, T, uni, count) {
  const r = await fetch('data/lost.json'); if (!r.ok) throw new Error(r.status); const D = await r.json(); if (D.count !== count) throw new Error('lost.json does not match city.json. Run scripts/lost.py again.');
  const dm = P => P.flatMap(v => Math.round(v * 10)), edges = net.edges.filter((e, i) => history.streets[i] <= 1954).concat(history.gone.map(g => ({ n: g.n, cls: 'Local', p: dm(g.p) }))), faces = streetFinder({ edges }), list = [], group = new THREE.Group(), depth = risen(uni, true), skin = facade(uni, true);
  const put = (from, to, draw) => {              // one mesh, with the years of every building in it
    const m = new Mesh3(), first = list.length; draw(m); const n = m.count, span = new Float32Array(n * 4), low = new Float32Array(n), g = m.build(true); for (const b of list.slice(first)) { b.geo = g; for (let i = b.start; i < b.end; i++) { span.set(b.span, i * 4); low[i] = b.base; } }
    g.setAttribute('span', new THREE.BufferAttribute(span, 4)); g.setAttribute('low', new THREE.BufferAttribute(low, 1)); const o = new THREE.Mesh(g, skin); o.customDepthMaterial = depth; o.castShadow = o.receiveShadow = true; o.userData = { a: from - 1, b: to }; group.add(o);
  };
  const keep = (m, b, start, tri0) => { const xs = b.rings.flat().map(p => p[0]), zs = b.rings.flat().map(p => p[1]); list.push(Object.assign(b, { i: list.length, start, end: m.count, tris: [tri0, m.i.length], box: [Math.min(...xs), Math.min(...zs), Math.max(...xs), Math.max(...zs)] })); };
  for (const map of [1857, 1954]) { const L = D.buildings.filter(b => b[2] === map); put(Math.min(...L.map(b => b[3])), Math.max(...L.map(b => b[4])), m => L.forEach((b, i) => ordinary(m, b, i + map, T, faces, keep))); }
  put(...STATION, m => station(m, D.station, T, keep));
  const cells = new Map(), C = 25; list.forEach(b => { for (let x = Math.floor(b.box[0] / C); x <= b.box[2] / C; x++) for (let z = Math.floor(b.box[1] / C); z <= b.box[3] / C; z++) { const k = x * 10000 + z; (cells.get(k) || cells.set(k, []).get(k)).push(b); } });
  return { group, list, stood: (b, y) => b.span[0] <= y && y < b.span[1], count: y => list.reduce((n, b) => n + (b.span[0] <= y && y < b.span[1]), 0),
    at: (x, z, y, high = -1e9) => (cells.get(Math.floor(x / C) * 10000 + Math.floor(z / C)) || []).find(b => b.span[0] <= y && y < b.span[1] && b.rings.some((R, i) => high < b.tops[i] && inRing(R, x, z))) };
}

function ordinary(m, [name, use, map, from, to, sure, until, how, made, parts, seen, missing], seed, T, faces, keep) {
  const start = m.count, tri0 = m.i.length, rings = parts.map(p => { const R = []; for (let i = 3; i < p.length; i += 2) R.push([p[i] / 10, p[i + 1] / 10]); return outward(R) > 0 ? R : R.slice().reverse(); }), all = rings.flat(), hs = all.map(p => T.h(...p)), base = hs.reduce((a, b) => a + b, 0) / hs.length, y0 = Math.min(...hs) - .8, r = hash(seed + 1), tops = [];
  const high = Math.max(...parts.map(p => p[1])) / 10, church = /^church/.test(use), what = kindOf(use, high > 9), car = /garage|filling|freight/.test(use), k = look({ use: what, year: map === 1857 ? 1850 : car && !seen ? 1930 : seen ? seen - 8 : 1920, h: high, core: false, old: '', name: '', tilted: parts.some(p => p[2]), made: church ? r < .5 ? MAT.brick : MAT.clapboard : MADE[made], r1: r, r2: hash(seed * 3.7 + 9), r3: hash(seed * 1.9 + 4) }), front = frontWall(rings, faces);
  parts.forEach(([floors, eave, ridge], n) => {
    const R = rings[n], mid = base, top = mid + eave / 10, peak = mid + ridge / 10, fh = floorHeight(k, eave / 10, Math.floor(floors)), f = { k, r, fh, front, faces, eave: k.wood ? .25 : .35, drop: .3 }, gable = ridge > eave; tops.push(Math.max(top, peak));
    const L = R.map((a, i) => Math.hypot(R[(i + 1) % R.length][0] - a[0], R[(i + 1) % R.length][1] - a[1])), long = gable && L[0] < L[1] ? 1 : 0, dir = [(R[(long + 1) % R.length][0] - R[long][0]) / L[long], (R[(long + 1) % R.length][1] - R[long][1]) / L[long]];
    R.forEach((a, i) => {
      const q = R[(i + 1) % R.length], l = L[i]; if (l < .05) return; const nx = (q[1] - a[1]) / l, nz = -(q[0] - a[0]) / l, tell = wallCode(f, a, q, nx, nz), w = (u, y) => [u, y - mid, l, tell, [fh, top - mid, 0, -9]], A = m.v(a[0], y0, a[1], nx, 0, nz, k.col, w(0, y0)), E = m.v(q[0], y0, q[1], nx, 0, nz, k.col, w(l, y0)), C = m.v(q[0], top, q[1], nx, 0, nz, k.col, w(l, top)), F = m.v(a[0], top, a[1], nx, 0, nz, k.col, w(0, top)); m.tri(A, F, C); m.tri(A, C, E);
      if (!gable) edgeTrim(m, f, a, q, top, top, nx, nz, l, k.flat); else if (i % 2 !== long) face(m, [[a[0], top, a[1]], [q[0], top, q[1]], [(a[0] + q[0]) / 2, peak, (a[1] + q[1]) / 2]], k.col, PLAIN, [nx, 0, nz]);
    });
    if (gable) for (const s of [0, 2]) {         // the two slopes, with a small overhang
      const a = R[long + s], b = R[(long + s + 1) % 4], c = R[(long + s + 2) % 4], d = R[(long + s + 3) % 4], g = s ? -1 : 1, e = [dir[0] * .3 * g, dir[1] * .3 * g], half = L[1 - long] / 2, out = [(b[1] - a[1]) / L[long], -(b[0] - a[0]) / L[long]], y = top - (peak - top) / half * .3, up = .06;
      face(m, [[a[0] - e[0] + out[0] * .3, y + up, a[1] - e[1] + out[1] * .3], [b[0] + e[0] + out[0] * .3, y + up, b[1] + e[1] + out[1] * .3], [(b[0] + c[0]) / 2 + e[0], peak + up, (b[1] + c[1]) / 2 + e[1]], [(a[0] + d[0]) / 2 - e[0], peak + up, (a[1] + d[1]) / 2 - e[1]]], k.slope, SLATE, [0, 1, 0]);
    } else { const V = R.map(p => new THREE.Vector2(...p)); for (const t of THREE.ShapeUtils.triangulateShape(V, [])) face(m, t.map(i => [R[i][0], top, R[i][1]]), k.flat, FLAT, [0, 1, 0]); }
  });
  keep(m, { name, use, map, seen, missing, made: map === 1954 ? made : -1, floors: parts.map(p => p[0]), feet: parts.length && !parts[0][0], how, span: [from, to, sure, until], rings, tops, base }, start, tri0);
}

// Union Station, 1888 to 1961. The ground plan is the 1954 Sanborn map's, sheet 65. Heights: eaves as printed there (18 ft), the tower
// 138 ft (scripts/lost.py says why), and everything else judged against the tower in the Detroit Publishing photo of 1909 (public domain).
// The train shed's roof height and the backs of things are guesses.
function station(m, S, T, keep) {
  const start = m.count, tri0 = m.i.length, P = a => { const o = []; for (let i = 0; i < a.length; i += 2) o.push([a[i], a[i + 1]]); return o; }, hall = P(S.hall), shed = P(S.shed), tower = P(S.tower), yard = P(S.platform), hs = hall.map(p => T.h(...p)), base = hs.reduce((a, b) => a + b, 0) / 4, y0 = Math.min(...hs, ...shed.map(p => T.h(...p))) - 1;
  const GRANITE = rgb('#b99c8c'), TRIM = rgb('#e6dfd2'), ROOF = rgb('#6a6c6e'), WOOD = rgb('#cfc6b0'), POST = rgb('#5b5348'), GLASS = rgb('#f3efe2'), INK = rgb('#26282b'), len = Math.hypot(hall[1][0] - hall[0][0], hall[1][1] - hall[0][1]), ux = (hall[1][0] - hall[0][0]) / len, uz = (hall[1][1] - hall[0][1]) / len, mid2 = [(hall[0][0] + hall[3][0]) / 2, (hall[0][1] + hall[3][1]) / 2];
  const fx = tower[0][0] - tower[3][0], fz = tower[0][1] - tower[3][1], fl = Math.hypot(fx, fz), F = [fx / fl, fz / fl], at = (c, u, v) => [c[0] + ux * u + F[0] * v, c[1] + uz * u + F[1] * v], big = { kind: KIND.block, mat: MAT.stone, front: MAT.stone, style: 1 }, slits = { ...big, kind: KIND.church }, blank = { ...big, kind: KIND.plain };
  const walls = (R, lo, hi, k, col, fh, side = 1) => { const Q = outward(R) > 0 ? R : R.slice().reverse(); Q.forEach((a, i) => { const q = Q[(i + 1) % Q.length], l = Math.hypot(q[0] - a[0], q[1] - a[1]), n = [(q[1] - a[1]) / l, 0, -(q[0] - a[0]) / l], w = (u, y) => [u, y - base, l, code(k, side, .4), [fh, hi - base, 0, lo - base < 1 ? -9 : lo - base]]; face(m, [[a[0], lo, a[1]], [q[0], lo, q[1]], [q[0], hi, q[1]], [a[0], hi, a[1]]], col, i => w(i === 1 || i === 2 ? l : 0, i > 1 ? hi : lo), n); }); };
  const grow = (R, d) => { const c = R.reduce((s, p) => [s[0] + p[0] / R.length, s[1] + p[1] / R.length], [0, 0]); return R.map(p => { const x = p[0] - c[0], z = p[1] - c[1], a = x * ux + z * uz, b = x * F[0] + z * F[1]; return at(p, Math.sign(a) * d, Math.sign(b) * d); }); };
  const band = (R, y, h, d, col) => { const Q = grow(R, d); walls(Q, y, y + h, blank, col, 9); face(m, Q.map(p => [p[0], y + h, p[1]]), col, PLAIN, [0, 1, 0]); face(m, Q.map(p => [p[0], y, p[1]]), col, PLAIN, [0, -1, 0]); };
  const spire = (R, y, top, col) => { const c = R.reduce((s, p) => [s[0] + p[0] / R.length, s[1] + p[1] / R.length], [0, 0]); R.forEach((a, i) => { const q = R[(i + 1) % R.length]; face(m, [[a[0], y, a[1]], [q[0], y, q[1]], [c[0], top, c[1]]], col, SLATE, [(a[0] + q[0]) / 2 - c[0], 1, (a[1] + q[1]) / 2 - c[1]]); }); return c; };
  const round = (c, r, n = 14) => Array.from({ length: n }, (_, i) => [c[0] + Math.cos(i / n * 6.2832) * r, c[1] + Math.sin(i / n * 6.2832) * r]), stick = (c, w, lo, hi, col) => walls([at(c, -w, -w), at(c, w, -w), at(c, w, w), at(c, -w, w)], lo, hi, blank, col, 9);
  const dormer = (c, out, w, y, h, deep, col) => {   // c is the middle of its front, out points away from the roof
    const s = [-out[1], out[0]], q = (u, v) => [c[0] + s[0] * u - out[0] * v, c[1] + s[1] * u - out[1] * v], R = [q(-w, 0), q(w, 0), q(w, deep), q(-w, deep)], t = y + h, pk = t + w * 1.1, a = q(0, -.15), b = q(0, deep); walls(R, y, t, blank, col, 9); face(m, [[...R[0]], [...R[1]], q(0, 0)].map((p, i) => [p[0], i < 2 ? t : pk, p[1]]), col, PLAIN, [out[0], 0, out[1]]);
    for (const g of [-1, 1]) { const e = q(g * (w + .25), -.15), f = q(g * (w + .25), deep); face(m, [[e[0], t - .2, e[1]], [f[0], t - .2, f[1]], [b[0], pk + .1, b[1]], [a[0], pk + .1, a[1]]], ROOF, SLATE, [s[0] * g, 1, s[1] * g]); }
    const g = [q(-w * .5, -.05), q(w * .5, -.05)]; face(m, [[g[0][0], y + .5, g[0][1]], [g[1][0], y + .5, g[1][1]], [g[1][0], t - .1, g[1][1]], [g[0][0], t - .1, g[0][1]]], INK, PLAIN, [out[0], 0, out[1]]);
  };
  // the long stone building, with a steep hipped roof
  const eave = base + 5.5, ridge = base + 12.4, wide = Math.hypot(hall[3][0] - hall[0][0], hall[3][1] - hall[0][1]), over = grow(hall, .6), r0 = at(mid2, wide * .45, 0), r1 = at(mid2, len - wide * .45, 0), pt = (p, y) => [p[0], y, p[1]]; walls(hall, y0, eave, big, GRANITE, 5.5); band(hall, eave - .45, .4, .35, TRIM);
  face(m, [pt(over[0], eave - .1), pt(over[1], eave - .1), pt(r1, ridge), pt(r0, ridge)], ROOF, SLATE, [0, 1, 0]); face(m, [pt(over[2], eave - .1), pt(over[3], eave - .1), pt(r0, ridge), pt(r1, ridge)], ROOF, SLATE, [0, 1, 0]); face(m, [pt(over[1], eave - .1), pt(over[2], eave - .1), pt(r1, ridge)], ROOF, SLATE, [0, 1, 0]); face(m, [pt(over[3], eave - .1), pt(over[0], eave - .1), pt(r0, ridge)], ROOF, SLATE, [0, 1, 0]);
  for (const u of [8, 36.2 + 14, 84, 97, 110, 123]) dormer(at(hall[0], u, -.9), F, 1.9, eave + .7, 2.8, 5, GRANITE);
  // the clock tower: slits, a clock on each side, a cornice, big dormers and a steep slate roof
  const tw = 7.75, corn = base + 27.6, tip = base + 42.1, c = tower.reduce((s, p) => [s[0] + p[0] / 4, s[1] + p[1] / 4], [0, 0]); walls(tower, y0, corn, slits, GRANITE, 11); band(tower, base + 11.8, .4, .2, TRIM); band(tower, base + 20.6, .4, .2, TRIM); band(tower, corn - .5, .7, .65, TRIM); spire(grow(tower, .75), corn + .2, base + 38, ROOF); stick(c, .09, base + 37.3, tip, INK);
  for (const o of [F, [-F[0], -F[1]], [ux, uz], [-ux, -uz]]) {
    const s = [-o[1], o[0]], disc = (r, d, col) => face(m, Array.from({ length: 24 }, (_, i) => { const a = i / 24 * 6.2832; return [c[0] + o[0] * (tw / 2 + d) + s[0] * Math.cos(a) * r, base + 24.2 + Math.sin(a) * r, c[1] + o[1] * (tw / 2 + d) + s[1] * Math.cos(a) * r]; }), col, PLAIN, [o[0], 0, o[1]]); disc(1.75, .06, TRIM); disc(1.5, .1, INK); disc(1.38, .14, GLASS);
    const hand = (a, l, w) => { const d = [Math.sin(a), Math.cos(a)], q = (u, v) => [c[0] + o[0] * (tw / 2 + .18) + s[0] * (d[0] * u + d[1] * v), base + 24.2 + d[1] * u - d[0] * v, c[1] + o[1] * (tw / 2 + .18) + s[1] * (d[0] * u + d[1] * v)]; face(m, [q(-.15, -w), q(l, -w), q(l, w), q(-.15, w)], INK, PLAIN, [o[0], 0, o[1]]); }; hand(-5.24, .8, .07); hand(1.0472, 1.2, .05);
    dormer([c[0] + o[0] * (tw / 2 + .25), c[1] + o[1] * (tw / 2 + .25)], o, 1.7, corn + .2, 3.7, 3.4, GRANITE);
  }
  // two round turrets, the wooden porch between them, and the round bay at the back
  for (const t of P(S.turrets.flat())) { const R = round(t, 3.4); walls(R, y0, base + 9, slits, GRANITE, 9); spire(round(t, 3.85), base + 8.9, base + 14.8, ROOF); stick(t, .06, base + 14.5, base + 17.8, INK); }
  const bay = round(P(S.bay)[0], 3.7); walls(bay, y0, base + 5.2, blank, GRANITE, 7);
  for (const [R, h] of [[P(S.porch), 4.2], [P(S.entry), 4.6]]) { band(R, base + h - .5, .5, .3, WOOD); const n = Math.max(1, Math.round(Math.hypot(R[1][0] - R[0][0], R[1][1] - R[0][1]) / 3.6)); for (let i = 0; i <= n; i++) stick([R[0][0] + (R[1][0] - R[0][0]) * i / n, R[0][1] + (R[1][1] - R[0][1]) * i / n], .16, y0, base + h - .4, WOOD); }
  // the open train shed: posts and a wide slate roof. The canopy over the platform beyond it
  const cover = (R, lo, hi, step) => { const [a, b, c2, d] = R, h = (p, q, t = .5) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t], g = h(a, d), e = h(b, c2), n = Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / step);
    for (const [p, q] of [[a, b], [d, c2]]) { face(m, [pt(p, lo), pt(q, lo), pt(e, hi), pt(g, hi)], ROOF, SLATE, [0, 1, 0]); face(m, [pt(p, lo - .3), pt(q, lo - .3), pt(e, hi - .3), pt(g, hi - .3)], POST, PLAIN, [0, -1, 0]); for (let i = 0; i <= n; i++) stick(h(p, q, i / n), .17, y0, lo, POST); }
    for (const [p, q, t, s] of [[a, d, g, -1], [b, c2, e, 1]]) face(m, [pt(p, lo), pt(q, lo), pt(t, hi)], WOOD, PLAIN, [ux * s, 0, uz * s]); };
  cover(shed, base + 5.6, base + 11.6, 9); cover(yard, base + 4.2, base + 5.4, 8);
  keep(m, { name: 'Union Station', use: 'station', map: 1954, made: 0, floors: [], how: 0, span: [...STATION, ...STATION], rings: [tower, hall, shed, yard, ...P(S.turrets.flat()).map(t => round(t, 3.4)), P(S.porch), P(S.entry)], tops: [base + 38, base + 11, base + 9, base + 5, base + 12, base + 12, base + 4, base + 4.5], base }, start, tri0);
}
