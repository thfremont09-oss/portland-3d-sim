// Sports fields, courts, stands, outfield walls and light towers, from data/fields.json (made by scripts/fields.py).
// Flat shapes are cut into small tiles and laid on the ground, so they follow any slope.
import * as THREE from 'three';
import { Mesh3, rgb, bytes } from './city.js';
import { lay, stripe, bar, quad } from './draw.js';

const C = Object.fromEntries(Object.entries({
  turf: '#2f6e40', grass: '#47793a', worn: '#8b8f58', dirt: '#97603f', clay: '#8f847a', sand: '#e2d2a4', asphalt: '#85898b', track: '#944033', 'court red': '#853628', 'court green': '#5a8a72', 'court blue': '#3c5e88',
  navy: '#1b2c4d', white: '#f6f6f0', lane: '#e9cfc6', faint: '#c5dcc4', yellow: '#ffe36b', green: '#3a6b50', net: '#dfe3e2', steel: '#dfe3e4', rise: '#aab2b5', pole: '#8f989b', lamp: '#f7f4e2', gold: '#e8c33c',
}).map(([k, v]) => [k, rgb(v)]));

export function makeFields(d, T) {
  const flat = new Mesh3(), up = new Mesh3(), two = r => { const o = []; for (let i = 0; i < r.length; i += 2) o.push([r[i] / 10, r[i + 1] / 10]); return o; };
  d.areas.forEach(([c, order, r]) => lay(flat, two(r), .1 + order * .03, C[c], T));
  d.lines.forEach(([c, w, r]) => stripe(flat, two(r), w / 100, .3, C[c], T));
  for (const [kind, p, height] of d.goals.map(g => [g[0], g.slice(1, -1), g[g.length - 1] / 100])) {
    const q = two(p.flat()), [a, b, back] = q, y = T.h(a[0], a[1]), mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    if (kind === 'soccer') { const dx = back[0] - mid[0], dz = back[1] - mid[1], P = s => [s[0], s[1]]; for (const s of [a, b]) { bar(up, [...P(s).slice(0, 1), y, s[1]], [s[0], y + height, s[1]], .09, C.white); bar(up, [s[0], y + height, s[1]], [s[0] + dx, y + .1, s[1] + dz], .05, C.white); } bar(up, [a[0], y + height, a[1]], [b[0], y + height, b[1]], .09, C.white); bar(up, [a[0] + dx, y + .1, a[1] + dz], [b[0] + dx, y + .1, b[1] + dz], .05, C.white); }
    if (kind === 'football') { bar(up, [mid[0], y, mid[1]], [mid[0], y + 3.05, mid[1]], .12, C.gold); bar(up, [a[0], y + 3.05, a[1]], [b[0], y + 3.05, b[1]], .09, C.gold); for (const s of [a, b]) bar(up, [s[0], y + 3.05, s[1]], [s[0], y + height, s[1]], .07, C.gold); }
    if (kind === 'hoop') { const ux = b[0] - a[0], uz = b[1] - a[1], l = Math.hypot(ux, uz), nx = -uz / l * .9, nz = ux / l * .9, e = [a[0] + ux * .75, a[1] + uz * .75]; bar(up, [a[0], y, a[1]], [a[0], y + 3.2, a[1]], .08, C.pole); bar(up, [a[0], y + 3.2, a[1]], [e[0], y + 3.3, e[1]], .06, C.pole); for (const s of [1, -1]) quad(up, [[e[0] - nx * s, y + 2.9, e[1] - nz * s], [e[0] + nx * s, y + 2.9, e[1] + nz * s], [e[0] + nx * s, y + 3.95, e[1] + nz * s], [e[0] - nx * s, y + 3.95, e[1] - nz * s]], [ux / l * s, 0, uz / l * s], C.white); }
  }
  for (const [r, lo, hi, rows] of d.stands) {    // bleachers: one step per row, at the slope the scan measured
    const [a0, a1, b1, b0] = two(r), at = (t, s) => { const p = a0[0] + (b0[0] - a0[0]) * t, q = a0[1] + (b0[1] - a0[1]) * t, u = a1[0] + (b1[0] - a1[0]) * t, v = a1[1] + (b1[1] - a1[1]) * t; return [p + (u - p) * s, q + (v - q) * s]; }, f = [a0[0] - b0[0], a0[1] - b0[1]], fl = Math.hypot(...f), n = [f[0] / fl, 0, f[1] / fl], g = Math.min(T.h(...a0), T.h(...a1), T.h(...b0), T.h(...b1)) - .5, y = k => lo / 100 + (hi - lo) / 100 * k / (rows - 1);
    for (let k = 0; k < rows; k++) { const t0 = k / rows, t1 = (k + 1) / rows, top = y(k), was = k ? y(k - 1) : g, A = at(t0, 0), B = at(t0, 1), D = at(t1, 0), E = at(t1, 1); quad(up, [[A[0], top, A[1]], [B[0], top, B[1]], [E[0], top, E[1]], [D[0], top, D[1]]], [0, 1, 0], C.steel); quad(up, [[A[0], was, A[1]], [B[0], was, B[1]], [B[0], top, B[1]], [A[0], top, A[1]]], n, C.rise); for (const [P, Q] of [[A, D], [B, E]]) quad(up, [[P[0], g, P[1]], [Q[0], g, Q[1]], [Q[0], top, Q[1]], [P[0], top, P[1]]], [n[2], 0, -n[0]], C.rise); }
    quad(up, [[b0[0], g, b0[1]], [b1[0], g, b1[1]], [b1[0], y(rows - 1) + 1, b1[1]], [b0[0], y(rows - 1) + 1, b0[1]]], [-n[0], 0, -n[2]], C.rise);
  }
  for (const [c, r] of d.fences) for (let i = 3; i < r.length; i += 3) { const [x0, z0, h0, x1, z1, h1] = r.slice(i - 3, i + 3).map(v => v / 10), l = Math.hypot(x1 - x0, z1 - z0) || 1, a = T.h(x0, z0) - .3, b = T.h(x1, z1) - .3; quad(up, [[x0, a, z0], [x1, b, z1], [x1, b + .3 + h1, z1], [x0, a + .3 + h0, z0]], [(z1 - z0) / l, 0, -(x1 - x0) / l], C[c]); }
  for (const [x, z, h, turn] of d.posts.map(p => [p[0] / 10, p[1] / 10, p[2] / 10, p[3] * Math.PI / 180])) {   // light towers, facing the field
    const y = T.h(x, z), nx = Math.cos(turn), nz = Math.sin(turn); bar(up, [x, y, z], [x, y + h, z], .28, C.pole);
    for (const k of [0, 1, 2]) { const w = 2.6, t = y + h - 1.7 * k, b = t - 1.3, P = (s, v) => [x + nx * .5 - nz * w * s, v, z + nz * .5 + nx * w * s]; quad(up, [P(-1, b), P(1, b), P(1, t), P(-1, t)], [nx, .2, nz], C.lamp); quad(up, [P(-1, b), P(1, b), P(1, t), P(-1, t)], [-nx, 0, -nz], C.pole); }
  }
  if (d.seats) {                                 // Hadlock's seating bowl: scan heights, colours from the aerial photo
    const S = d.seats, H = new Map(), K = (i, j) => i * 1000 + j, lin = v => { v /= 255; return v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; };
    for (const [i, j, h, c] of S.rows) { const a = bytes(h), b = bytes(c); for (let k = 0; k < a.length; k++) H.set(K(i, j + k), [S.base + a[k] / 12, [lin(b[k * 3]), lin(b[k * 3 + 1]), lin(b[k * 3 + 2])]]); }
    H.forEach(([y, c], key) => {                 // smooth slopes between neighbours, walls only where the height really jumps
      const i = Math.floor(key / 1000), j = key % 1000, x = S.x + j, z = S.z + i, near = (a, b) => { let s = 0, n = 0; for (const p of [a - 1, a]) for (const q of [b - 1, b]) { const o = H.get(K(p, q)); if (o && Math.abs(o[0] - y) < .9) { s += o[0]; n++; } } return n ? s / n : y; };
      const P = [[x, near(i, j), z], [x, near(i + 1, j), z + 1], [x + 1, near(i + 1, j + 1), z + 1], [x + 1, near(i, j + 1), z]], u = new THREE.Vector3(P[1][0] - P[0][0], P[1][1] - P[0][1], P[1][2] - P[0][2]), v = new THREE.Vector3(P[3][0] - P[0][0], P[3][1] - P[0][1], P[3][2] - P[0][2]), n = u.cross(v).normalize(); quad(up, P, [n.x, n.y, n.z], c);
      for (const [di, dj, a, b, e] of [[0, 1, 3, 2, [1, 0, 0]], [0, -1, 0, 1, [-1, 0, 0]], [1, 0, 1, 2, [0, 0, 1]], [-1, 0, 0, 3, [0, 0, -1]]]) { const o = H.get(K(i + di, j + dj)); if (o && o[0] > y - .9) continue; const low = o ? o[0] : T.h(x + .5 + dj, z + .5 + di) - .3; if (low < y - .05) quad(up, [[P[a][0], low, P[a][2]], [P[b][0], low, P[b][2]], P[b], P[a]], e, C.rise); }
    });
  }
  return { flat: flat.build(), up: up.build() };
}
