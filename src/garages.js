// Parking garages, listed in data/garages.json. Outline and height are measured; the 2022 aerial photo shows each one has parking on its roof.
// Guesses: the number of levels where none is published, the concrete, columns, stairs, entrance and where each space is.
import * as THREE from 'three';
import { rgb } from './looks.js';

const PLAIN = [0, 0, -1, 0], TOP = [0, 0, -1, 2], LIT = [0, 0, -1, 3], WALL = 48.5;   // wall numbers for facade.js
const TONES = ['#b9b4a8', '#c3bfb5', '#aeaba3', '#bdb3a2'].map(rgb), DECK = rgb('#a9a69e'), FLOOR = rgb('#5d5b57'), CEIL = rgb('#4b4946'), SPINE = rgb('#6f6c66'), CAP = rgb('#d2cfc6'), STEEL = rgb('#4a5054'), GLASS = rgb('#6d8288'), PANEL = rgb('#1f2c40'), BLUE = rgb('#1c4f9c'), WHITE = rgb('#f2f1ec'), YELLOW = rgb('#dcb548');
const SLAB = .5, RAIL = 1.0, LONG = 5.2, WIDE = 2.7, AISLE = 6.2;
export const inside = (R, x, z) => { let c = false; for (let i = 0, j = R.length - 1; i < R.length; j = i++) { const a = R[i], b = R[j]; if ((a[1] > z) !== (b[1] > z) && x < (b[0] - a[0]) * (z - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; };
const area = R => R.reduce((s, a, i) => { const q = R[(i + 1) % R.length]; return s + a[0] * q[1] - q[0] * a[1]; }, 0) / 2;
const off = (R, x, z) => R.reduce((d, a, i) => { const q = R[(i + 1) % R.length], dx = q[0] - a[0], dz = q[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz || 1))); return Math.min(d, Math.hypot(x - a[0] - dx * t, z - a[1] - dz * t)); }, 1e9);

export const storeys = (h, levels) => levels ? levels - 1 : Math.max(1, Math.round(h / 3.15));   // floors under the roof deck
export function deckHeight(pieces) {               // one height for a deck the scan saw as several sloping parts
  let base = 0, low = 0, over = 0, high = 0;
  for (const [floor, [r]] of pieces) { const P = [], n = r.length / 4; let y = 0; for (let i = 0; i < r.length; i += 4) { P.push([r[i] / 100, r[i + 1] / 100]); y += r[i + 2] / 100 / n; } const a = Math.abs(area(P)); if (floor === null) { base += a; low += a * y; } else { over += a; high += a * y; } }
  return ((base - over) * low / base + high) / base;
}
function frame(R) {                                // the tightest rectangle around the outline: its middle, directions and half sizes
  let best = null; for (let k = 0; k < 90; k++) { const a = k * Math.PI / 180, u = [Math.cos(a), Math.sin(a)], U = R.map(p => p[0] * u[0] + p[1] * u[1]), V = R.map(p => p[1] * u[0] - p[0] * u[1]), u0 = Math.min(...U), u1 = Math.max(...U), v0 = Math.min(...V), v1 = Math.max(...V), s = (u1 - u0) * (v1 - v0); if (!best || s < best.s) best = { s, u, u0, u1, v0, v1 }; }
  let { u, u0, u1, v0, v1 } = best, c = [(u0 + u1) / 2, (v0 + v1) / 2], o = [c[0] * u[0] - c[1] * u[1], c[0] * u[1] + c[1] * u[0]], a = (u1 - u0) / 2, b = (v1 - v0) / 2;
  if (b > a) { u = [-u[1], u[0]]; [a, b] = [b, a]; } return { o, u, v: [-u[1], u[0]], a, b };
}

// Adds one garage to `m`. Returns the top, the parked car spots [x, y, z, turn, on the roof] and the painted roof lines [x, z, x, z, y].
export function garage(m, ring, { mid, y0, h, levels, solar = 0, tone = 0, front, plain }) {
  const R = area(ring) > 0 ? ring : ring.slice().reverse(), n = storeys(h, levels), fh = h / n, col = TONES[Math.floor(tone * TONES.length) % TONES.length], F = frame(R), roof = mid + h, stalls = [], lines = []; let top = roof + RAIL;
  const poly = (q, N, c, w) => { const u = [0, 1, 2].map(k => q[1][k] - q[0][k]), v = [0, 1, 2].map(k => q[2][k] - q[0][k]), up = (u[1] * v[2] - u[2] * v[1]) * N[0] + (u[2] * v[0] - u[0] * v[2]) * N[1] + (u[0] * v[1] - u[1] * v[0]) * N[2], i = q.map((p, k) => m.v(...p, ...N, c, Array.isArray(w[0]) ? w[k] : w)); for (const [a, b] of [[1, 2], [2, 3]]) up > 0 ? m.tri(i[0], i[a], i[b]) : m.tri(i[0], i[b], i[a]); };
  const block = (x, z, u, a, b, lo, hi, c, w = PLAIN, lid = c, lidw = PLAIN) => {
    const v = [-u[1], u[0]], P = (s, t, y) => [x + u[0] * s * a + v[0] * t * b, y, z + u[1] * s * a + v[1] * t * b];
    for (const [d, k, L] of [[u, 1, b], [u, -1, b], [v, 1, a], [v, -1, a]]) { const e = d === u ? [[k, -1], [k, 1]] : [[-1, k], [1, k]], tell = w === WALL ? [[0, lo], [2 * L, lo], [2 * L, hi], [0, hi]].map(([s, y]) => [s, y - mid, 2 * L, WALL, [fh, hi - mid, 0, -9]]) : w; poly([P(...e[0], lo), P(...e[1], lo), P(...e[1], hi), P(...e[0], hi)], [d[0] * k, 0, d[1] * k], c, tell); }
    poly([P(-1, -1, hi), P(1, -1, hi), P(1, 1, hi), P(-1, 1, hi)], [0, 1, 0], lid, lidw); poly([P(-1, -1, lo), P(1, -1, lo), P(1, 1, lo), P(-1, 1, lo)], [0, -1, 0], c, PLAIN);
  };
  const caps = THREE.ShapeUtils.triangulateShape(R.map(p => new THREE.Vector2(...p)), []);
  const sheet = (y, up, c, w) => { const at = m.count; R.forEach(p => m.v(p[0], y, p[1], 0, up, 0, c, w)); for (const [a, b, d] of caps) { const s = (R[b][0] - R[a][0]) * (R[d][1] - R[a][1]) - (R[b][1] - R[a][1]) * (R[d][0] - R[a][0]); s * up > 0 ? m.tri(at + a, at + d, at + b) : m.tri(at + a, at + b, at + d); } };
  for (let k = 0; k < n; k++) { sheet(mid + k * fh + .02, 1, FLOOR, LIT); sheet(mid + (k + 1) * fh - SLAB, -1, CEIL, LIT); } sheet(roof, 1, DECK, TOP);

  const edges = R.map((a, i) => { const q = R[(i + 1) % R.length], L = Math.hypot(q[0] - a[0], q[1] - a[1]) || 1e-6, u = [(q[0] - a[0]) / L, (q[1] - a[1]) / L]; return { a, u, n: [u[1], -u[0]], L, x: (a[0] + q[0]) / 2, z: (a[1] + q[1]) / 2 }; }).filter(e => e.L > .05);
  const door = front && edges.reduce((b, e) => { const d = Math.hypot(e.x - front.x, e.z - front.z); return e.L > 9 && d < b.d ? { e, d } : b; }, { d: 12 }).e || edges.reduce((b, e) => e.L > b.L ? e : b), gate = 7.2;
  const strip = (e, s0, s1, lo, hi, out = 0, c = col) => { const at = (s, y, o = out) => [e.a[0] + e.u[0] * s + e.n[0] * o, y, e.a[1] + e.u[1] * s + e.n[1] * o], w = (s, y) => [s, y - mid, e.L, WALL, [fh, hi - mid, 0, -9]], N = [e.n[0], 0, e.n[1]], back = N.map(v => -v);
    poly([at(s0, lo), at(s1, lo), at(s1, hi), at(s0, hi)], N, c, [w(s0, lo), w(s1, lo), w(s1, hi), w(s0, hi)]); poly([at(s0, lo, out - .22), at(s1, lo, out - .22), at(s1, hi, out - .22), at(s0, hi, out - .22)], back, c, PLAIN); poly([at(s0, hi, out + .04), at(s1, hi, out + .04), at(s1, hi, out - .26), at(s0, hi, out - .26)], [0, 1, 0], CAP, PLAIN); };
  for (const e of edges) {
    const g = e === door ? [e.L / 2 - gate / 2, e.L / 2 + gate / 2] : null;
    for (const [s0, s1] of g ? [[0, g[0]], [g[1], e.L]] : [[0, e.L]]) strip(e, s0, s1, y0, mid + .85);
    if (g) strip(e, g[0], g[1], y0, mid + .03);
    for (let k = 1; k <= n; k++) strip(e, 0, e.L, mid + k * fh - SLAB, mid + k * fh + RAIL);
    const bays = Math.max(1, Math.round(e.L / 8.4)); if (e.L > 2.5) for (let k = 0; k <= bays; k++) { const s = Math.min(e.L - .3, Math.max(.3, e.L * k / bays)); if (g && s > g[0] - .3 && s < g[1] + .3) continue; block(e.a[0] + e.u[0] * s - e.n[0] * .12, e.a[1] + e.u[1] * s - e.n[1] * .12, e.u, .26, .3, y0, roof + RAIL + .05, col, PLAIN, CAP); }
  }
  {                                                // the way in: a lintel, a clearance bar and a sign
    const e = door, at = (s, o) => [e.a[0] + e.u[0] * s + e.n[0] * o, e.a[1] + e.u[1] * s + e.n[1] * o], c = e.L / 2, side = Math.min(e.L - .6, c + gate / 2 + .55);
    for (const s of [c - gate / 2, c + gate / 2]) block(...at(s, .05), e.u, .3, .4, y0, mid + fh + .3, CAP);
    block(...at(c, .3), e.u, gate / 2, .07, mid + 2.3, mid + 2.46, YELLOW); if (!plain) block(...at(c, -3), e.u, .16, 1.6, mid, mid + 1.1, YELLOW);
    const y = mid + fh + .5, S = 1.9; block(...at(side, 1.15), e.n, .85, .1, y, y + S, BLUE);
    for (const k of [-1, 1]) for (const [a, b, lo, hi] of [[-.42, -.18, .25, 1.65], [-.18, .34, 1.42, 1.65], [-.18, .34, .82, 1.05], [.2, .44, .94, 1.54]]) block(...at(side + k * .12, 1.15 + (a + b) / 2 * k), e.n, (b - a) / 2, .02, y + lo, y + hi, WHITE, LIT, WHITE, LIT);
  }
  const P = (s, t) => [F.o[0] + F.u[0] * s + F.v[0] * t, F.o[1] + F.u[1] * s + F.v[1] * t], stairs = [];
  const corners = R.map((p, i) => { const a = R[(i + R.length - 1) % R.length], q = R[(i + 1) % R.length], A = Math.hypot(a[0] - p[0], a[1] - p[1]), B = Math.hypot(q[0] - p[0], q[1] - p[1]), u = [(a[0] - p[0]) / A, (a[1] - p[1]) / A], v = [(q[0] - p[0]) / B, (q[1] - p[1]) / B]; return { p, u, v, A, B, square: Math.abs(u[0] * v[0] + u[1] * v[1]) < .25 }; }).filter(c => c.square && c.A > 12 && c.B > 12);
  const near = c => Math.hypot(c.p[0] - door.x, c.p[1] - door.z), first = corners.filter(c => near(c) > gate).sort((a, b) => near(a) - near(b))[0], last = first && corners.reduce((b, c) => { const d = Math.hypot(c.p[0] - first.p[0], c.p[1] - first.p[1]); return d > b.d ? { c, d } : b; }, { d: 30 }).c;
  for (const c of [first, last]) if (c) { const x = c.p[0] + (c.u[0] + c.v[0]) * 2.45, z = c.p[1] + (c.u[1] + c.v[1]) * 2.45; if (!inside(R, x, z)) continue; stairs.push([x, z]); block(x, z, c.u, 2.55, 2.55, y0, roof + 3.1, col, WALL, DECK, TOP); block(x, z, c.u, 2.75, 2.75, roof + 3.1, roof + 3.35, STEEL); for (let k = 0; k <= n; k++) block(x, z, c.u, 2.6, 1.1, mid + k * fh + .9, mid + k * fh + 2.5, GLASS, LIT, GLASS, LIT); top = roof + 3.35; }
  const spine = []; for (let s = -F.a + 9; s < F.a - 9; s += 3) { const [x, z] = P(s + 1.5, 0); if (off(R, x, z) > 8 && inside(R, x, z)) spine.push(s); }
  for (const s of spine) block(...P(s + 1.5, 0), F.u, 1.5, .12, mid, roof - SLAB, SPINE, LIT);

  const clearOf = (x, z) => stairs.every(s => Math.hypot(s[0] - x, s[1] - z) > 5.2);
  const put = (x, z, d, decks) => { for (const k of decks) stalls.push([x, k === n ? roof + .03 : mid + k * fh + .05, z, Math.atan2(-d[1], d[0]), k === n]); };
  const mark = (x, z, d, w) => { for (const s of [-1, 1]) { const a = [x + w[0] * s * WIDE / 2, z + w[1] * s * WIDE / 2]; lines.push([a[0] - d[0] * LONG / 2, a[1] - d[1] * LONG / 2, a[0] + d[0] * LONG / 2, a[1] + d[1] * LONG / 2, roof]); } };
  const every = [...Array(n + 1).keys()];
  for (const e of edges) { const room = e.L - 12, c = Math.floor(room / WIDE); for (let i = 0; i < c; i++) { const s = e.L / 2 + (i - (c - 1) / 2) * WIDE, x = e.a[0] + e.u[0] * s - e.n[0] * (LONG / 2 + .4), z = e.a[1] + e.u[1] * s - e.n[1] * (LONG / 2 + .4); if (!inside(R, x, z) || off(R, x, z) < 2.3 || !clearOf(x, z) || stalls.some(q => (q[0] - x) ** 2 + (q[2] - z) ** 2 < 6)) continue; put(x, z, e.n, e === door && Math.abs(s - e.L / 2) < gate / 2 + 1.4 ? every.slice(1) : every); mark(x, z, e.n, e.u); } }
  const half = F.b - LONG - .4 - AISLE, rows = Math.max(0, Math.floor((half * 2 + AISLE) / (LONG * 2 + AISLE))), gap = LONG * 2 + AISLE;
  for (let r = 0; r < rows; r++) for (const k of [-1, 1]) for (let s = -F.a + LONG + AISLE + WIDE; s < F.a - LONG - AISLE - WIDE / 2; s += WIDE) { const [x, z] = P(s, (r - (rows - 1) / 2) * gap + k * LONG / 2); if (!inside(R, x, z) || off(R, x, z) < LONG * 1.5 + AISLE * .8 || !clearOf(x, z)) continue; const d = F.v.map(v => v * k); put(x, z, d, [n]); mark(x, z, d, F.u); }

  if (solar) { const a = (F.a - 1.5) * Math.sqrt(solar), b = (F.b - 1.5) * Math.sqrt(solar), y = roof + 3; block(...P(0, 0), F.u, a, b, y, y + .18, STEEL, PLAIN, PANEL, PLAIN); for (let s = -a + 1; s <= a; s += 8.1) for (let t = -b + 1; t <= b; t += Math.max(6, (2 * b - 2) / Math.max(1, Math.round(b / 5)))) block(...P(s, t), F.u, .13, .13, roof, y, STEEL); if (!plain) for (let t = -b; t <= b + .01; t += b / Math.round(b / 2)) block(...P(0, t), F.u, a, .05, y + .18, y + .21, CAP); top = Math.max(top, y + .2); }
  else if (!plain) for (let s = -F.a + 14; s < F.a - 10; s += 22) { const [x, z] = P(s, 0); if (!inside(R, x, z) || off(R, x, z) < 6) continue; block(x, z, F.u, .09, .09, roof, roof + 6, STEEL); for (const k of [-1, 1]) block(x + F.v[0] * k * .8, z + F.v[1] * k * .8, F.v, .55, .16, roof + 5.9, roof + 6.05, WHITE, LIT, STEEL); }
  return { top, stalls, lines, n, fh };
}
// Only the roof is known to be parking: keep the building and use its top.
export function roofLot(ring, y) { const out = garage({ v: () => 0, tri() {}, count: 0 }, ring, { mid: y - 3, y0: y - 3, h: 3, levels: 2, plain: true }); return { stalls: out.stalls.filter(s => s[4]).map(s => [s[0], y + .03, s[2], s[3], true]), lines: out.lines.map(l => [...l.slice(0, 4), y]) }; }
