// Built-out details: cornice brackets, window hoods and sills, bay windows, porches. Their positions match the windows drawn in facade.js.
// Styles follow each building's age and use. Which house gets a bay or a porch is a guess.
import { quad, box, doorAt } from './city.js';
import { KIND, code } from './looks.js';

const PLAIN = [0, 0, -1, 0], pad = L => L < 2.6 ? .3 : .9;
const at = (w, u, out, y) => [w.x + w.ux * u + w.nx * out, y, w.z + w.uz * u + w.nz * out];
const slab = (m, w, u, out, y, wide, tall, deep, col) => { const [x, , z] = at(w, u, out, y); box(m, x, y, z, wide, tall, deep, col, PLAIN, Math.atan2(w.uz, w.ux)); };

function openings(k, L, side, r, fh, top) {       // same layout as the shader
  const era = k.style, home = k.kind === KIND.home, n = Math.max(1, Math.floor((L - pad(L)) / (side > 1 ? 2.6 : era === 0 ? 2.7 : 2.6))), bw = (L - pad(L)) / n, size = home ? [[.44, .76], [.42, .9], [.5, .8]][era] : era < 2 ? [.52, 1.02] : [.66, .98];
  const w = Math.min(size[0], bw / 2 - (!home && era > 1 ? .08 : .22)), h = Math.min(size[1], fh / 2 - .22), mid = fh * .56, out = [], door = n < 3 ? Math.floor(r * .999 * n) : Math.floor(n / 2);
  for (let row = 0; row * fh + mid + h + .16 < top; row++) { if (row === 0 && k.kind === KIND.shops) continue; for (let i = 0; i < n; i++) if (w > .25 && !(row === 0 && side > 1 && i === door)) out.push([pad(L) / 2 + (i + .5) * bw - L / 2, row * fh + mid, w, h]); }
  return out;
}
export function dress(m, face, a, q, top, mid, nx, nz, L, tell) {
  const k = face.k, side = Math.floor(tell / 320), stone = k.trim; if (!side || k.wood || k.style > 2 || k.kind > KIND.shops || L < 3) return;
  const w = { x: (a[0] + q[0]) / 2, z: (a[1] + q[1]) / 2, ux: (q[0] - a[0]) / L, uz: (q[1] - a[1]) / L, nx, nz }, high = top - mid, arched = k.mat === 1 && k.style === 1 && face.r > .35;
  const free = (u, y) => !face.buried(w.x + w.ux * u + nx * .14, w.z + w.uz * u + nz * .14, y), holes = openings(k, L, side, face.r, face.fh, high).filter(o => free(o[0], mid + o[1])), space = high - Math.max(0, ...holes.map(o => o[1] + o[3])) - .42;
  if (high > 5 && face.eave > .3 && high > face.tall - 1.2 && space > .55) {
    const gap = k.style === 1 ? 1.05 : .62, n = Math.floor((L - .5) / gap), o = face.eave, d = Math.min(.44, space - .5);
    for (let i = 0; i <= n; i++) { const u = (i - n / 2) * gap; if (!free(u, top - .3)) continue; k.style === 1 && d > .15 ? (slab(m, w, u, o * .42, top - .55 - d, .17, d, o * .84, stone), space > 1.25 && slab(m, w, u, o * .22, top - .86 - d, .13, .34, o * .44, stone)) : slab(m, w, u, o * .36, top - .71, .22, .16, o * .72, stone); }
    if (space > 1.5 && free(0, top - .3)) slab(m, w, 0, .07, top - 1.42, L, .13, .14, stone);
  }
  if (k.kind === KIND.shops && face.fh > 3.5 && free(0, mid + 2)) slab(m, w, 0, .17, mid + 3.46, L, .17, .34, stone);
  for (const [u, y, hw, hh] of holes) {
    slab(m, w, u, .06, mid + y - hh - .17, hw * 2 + .34, .13, .12, stone);
    if (!arched) { slab(m, w, u, .06, mid + y + hh, hw * 2 + .4, .3, .12, stone); if (k.style === 1) slab(m, w, u, .1, mid + y + hh + .3, hw * 2 + .56, .09, .2, stone); continue; }
    const P = [-1, -.5, 0, .5, 1].map(t => [t * (hw + .07), y + hh - .42 * hw * Math.abs(t) ** 2.2]), pt = (p, up, out) => at(w, u + p[0], out, mid + p[1] + up);
    for (let i = 0; i < 4; i++) { const A = P[i], B = P[i + 1]; quad(m, [pt(A, 0, .1), pt(A, .24, .1), pt(B, .24, .1), pt(B, 0, .1)], [nx, 0, nz], stone, PLAIN); quad(m, [pt(A, .24, 0), pt(B, .24, 0), pt(B, .24, .1), pt(A, .24, .1)], [0, 1, 0], stone, PLAIN); quad(m, [pt(A, 0, .1), pt(B, 0, .1), pt(B, 0, 0), pt(A, 0, 0)], [0, -1, 0], stone, PLAIN); }
    slab(m, w, u, .08, mid + y + hh - .02, .2, .36, .16, stone);
  }
}
export function porches(m, face, mid, eave, room) {
  const f = face.front, k = face.k; if (!f || !k.wood || k.kind !== KIND.home || k.style < 1 || k.style > 2 || f.L < 5.4 || room < 8.5) return false;
  const w = { ...f, ux: -f.nz, uz: f.nx }, door = doorAt(f.L, face.r) - f.L / 2, levels = Math.max(1, Math.floor(eave / face.fh + .15)), s = (face.r * 7.3) % 1, stack = face.three && eave > 7.2 && f.L > 6.8 && s < .55 ? levels : 0;
  if (stack || s > .8) {
    const n = Math.min(levels, stack || 1), wide = stack ? Math.min(3.4, f.L - 1) : 2.6, deep = 1.7, u = Math.max(-f.L / 2 + wide / 2, Math.min(f.L / 2 - wide / 2, door)), rise = face.fh;
    for (let i = 0; i < n; i++) {
      const y = mid + i * rise + (i ? -.05 : .1); slab(m, w, u, deep / 2, y - (i ? .2 : 1.2), wide, i ? .22 : 1.22, deep, k.trim); for (const e of [-1, 1]) slab(m, w, u + e * (wide / 2 - .1), deep - .1, y, .15, rise - .2, .15, k.trim);
      if (i) { slab(m, w, u, deep - .1, y + .98, wide - .2, .07, .08, k.trim); for (let b = 0; b < 11; b++) slab(m, w, u + (b - 5) * (wide - .4) / 10, deep - .1, y + .1, .04, .9, .04, k.trim); }
    }
    slab(m, w, u, deep / 2 + .05, mid + n * rise - .25, wide + .3, .3, deep + .25, k.trim);
  }
  const spot = door > 0 ? -f.L / 2 + 2 : f.L / 2 - 2; if (eave < 6.6 || f.L < 6.4 || s > .72 && !stack || Math.abs(spot - door) < 2.7 + (stack ? .8 : 0)) return !!(stack || s > .8);
  const P = [[-1.8, 0], [-.85, .95], [.85, .95], [1.8, 0]].map(([u, o]) => at(w, spot + u, o, 0)), high = eave - .12;
  for (let i = 0; i < 3; i++) {
    const a = P[i], b = P[i + 1], dx = b[0] - a[0], dz = b[2] - a[2], L = Math.hypot(dx, dz), n = [-dz / L, dx / L], out = n[0] * f.nx + n[1] * f.nz > 0 ? n : [-n[0], -n[1]], tell = code(k, 1, face.r), v = (p, u, y) => m.v(p[0], mid + y, p[2], out[0], 0, out[1], k.col, [u, y, L, tell, [face.fh, high, 0, -9]]), A = v(a, 0, -.8), B = v(b, L, -.8), C = v(b, L, high), D = v(a, 0, high); m.tri(A, C, B); m.tri(A, D, C); m.tri(A, B, C); m.tri(A, C, D);
  }
  slab(m, w, spot, .5, mid + high, 3.2, .2, 1.3, k.trim); return !!(stack || s > .8);
}
