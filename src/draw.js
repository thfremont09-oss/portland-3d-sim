// Small drawing helpers shared by fields.js and streets.js. All of them add shapes to a Mesh3.
import * as THREE from 'three';

function clip(P, side, at, keep) {               // keep the part of a polygon on one side of a line
  const o = []; for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length], A = keep(a[side], at), B = keep(b[side], at); if (A) o.push(a); if (A !== B) { const t = (at - a[side]) / (b[side] - a[side]); o.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); } } return o;
}
const more = (v, a) => v >= a, less = (v, a) => v <= a;
// Lay a flat shape on the ground: cut it into tiles so it follows the slope.
export function lay(m, ring, y, col, T, tile = 6) {
  const xs = ring.map(p => p[0]), zs = ring.map(p => p[1]), x1 = Math.max(...xs), z1 = Math.max(...zs), ox = T.x0, oz = T.z0;
  for (let x = ox + Math.floor((Math.min(...xs) - ox) / tile) * tile; x < x1; x += tile) {
    const strip = clip(clip(ring, 0, x, more), 0, x + tile, less); if (strip.length < 3) continue; let lo = 1e9, hi = -1e9; for (const p of strip) { lo = Math.min(lo, p[1]); hi = Math.max(hi, p[1]); }
    for (let z = oz + Math.floor((lo - oz) / tile) * tile; z < hi; z += tile) {
      const P = clip(clip(strip, 1, z, more), 1, z + tile, less); if (P.length < 3) continue; const at = m.count; P.forEach(p => m.v(p[0], T.h(p[0], p[1]) + y, p[1], 0, 1, 0, col));
      if (P.length === 4 && P.every(p => (p[0] === x || p[0] === x + tile) && (p[1] === z || p[1] === z + tile))) { const i = P.map((p, k) => [k, (p[0] > x ? 1 : 0) + (p[1] > z ? 2 : 0)]).sort((a, b) => a[1] - b[1]).map(k => at + k[0]); m.tri(i[0], i[2], i[1]); m.tri(i[1], i[2], i[3]); continue; }
      THREE.ShapeUtils.triangulateShape(P.map(p => new THREE.Vector2(p[0], p[1])), []).forEach(([a, b, c]) => { const A = P[a], Q = P[b], K = P[c]; (Q[0] - A[0]) * (K[1] - A[1]) - (Q[1] - A[1]) * (K[0] - A[0]) > 0 ? m.tri(at + a, at + c, at + b) : m.tri(at + a, at + b, at + c); });
    }
  }
}
// A painted line. `on` and `off` make it broken.
export function stripe(m, P, w, y, col, T, on = 0, off = 0) {
  let left = on, draw = true;
  for (let i = 1; i < P.length; i++) {
    const a = P[i - 1], b = P[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L < .01) continue; const ux = (b[0] - a[0]) / L, uz = (b[1] - a[1]) / L;
    const piece = (s, e) => { const n = Math.max(1, Math.ceil((e - s) / 5)), at = m.count; for (let k = 0; k <= n; k++) { const t = s + (e - s) * k / n; for (const g of [-1, 1]) { const x = a[0] + ux * t - uz * w / 2 * g, z = a[1] + uz * t + ux * w / 2 * g; m.v(x, T.h(x, z) + y, z, 0, 1, 0, col); } if (k) { const i = at + k * 2; m.tri(i - 2, i - 1, i); m.tri(i - 1, i + 1, i); } } };
    if (!on) { piece(-w / 2, L + w / 2); continue; } let s = 0; while (s < L) { const e = Math.min(L, s + left); if (draw) piece(s, e); left -= e - s; s = e; if (left <= .001) { draw = !draw; left = draw ? on : off; } }
  }
}
// A thin post or pipe between two points.
export function bar(m, a, b, r, col) {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A).normalize(), u = (Math.abs(d.y) > .9 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0)).cross(d).normalize(), v = d.clone().cross(u), at = m.count;
  for (let k = 0; k < 4; k++) { const t = k * 1.5708 + .785, n = u.clone().multiplyScalar(Math.cos(t)).addScaledVector(v, Math.sin(t)); for (const P of [A, B]) m.v(P.x + n.x * r, P.y + n.y * r, P.z + n.z * r, n.x, n.y, n.z, col); }
  for (let k = 0; k < 4; k++) { const i = at + k * 2, j = at + (k + 1) % 4 * 2; m.tri(i, i + 1, j + 1); m.tri(i, j + 1, j); }
}
export const quad = (m, P, n, col) => { const i = P.map(p => m.v(...p, ...n, col)); m.tri(i[0], i[1], i[2]); m.tri(i[0], i[2], i[3]); };
// A box turned to face direction (nx, nz): w across, h tall, d deep.
export function block(m, x, y, z, nx, nz, w, h, d, col) {
  const P = (s, v, f) => [x - nz * s * w / 2 + nx * f * d / 2, y + v * h / 2, z + nx * s * w / 2 + nz * f * d / 2];
  quad(m, [P(-1, -1, 1), P(1, -1, 1), P(1, 1, 1), P(-1, 1, 1)], [nx, 0, nz], col); quad(m, [P(-1, -1, -1), P(1, -1, -1), P(1, 1, -1), P(-1, 1, -1)], [-nx, 0, -nz], col);
  for (const s of [-1, 1]) quad(m, [P(s, -1, -1), P(s, -1, 1), P(s, 1, 1), P(s, 1, -1)], [-nz * s, 0, nx * s], col); quad(m, [P(-1, 1, -1), P(1, 1, -1), P(1, 1, 1), P(-1, 1, 1)], [0, 1, 0], col); quad(m, [P(-1, -1, -1), P(1, -1, -1), P(1, -1, 1), P(-1, -1, 1)], [0, -1, 0], col);
}
