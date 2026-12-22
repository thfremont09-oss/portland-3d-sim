// The numbers and shapes behind "Put a building here". No drawing and no page here, so tests can use it.
import { inRing } from './city.js';

// trips: car trips in the busiest evening hour, and the share arriving. Office, shops and apartments are Institute of Transportation Engineers averages (Trip Generation Manual, 11th edition).
export const USES = {
  apts: { name: 'Apartments', use: '21 PLUS FAMILY', like: /^(5 TO 10|11 TO 20|21 PLUS) FAMILY$/, story: 3.1, homes: true },
  condos: { name: 'Condos', use: 'CONDOMINIUMS', like: /^CONDO/, story: 3.2, homes: true },
  mixed: { name: 'Homes over shops', use: 'MULTI-USE COMMERCIAL', like: /^MULTI-USE/, story: 3.3, homes: true, shop: true },
  office: { name: 'Offices', use: 'OFFICE BUSINESS', like: /^OFFICE/, story: 3.8 },
  shops: { name: 'Shops', use: 'RETAIL SERVICES', like: /^RETAIL/, story: 4.2 },
};
export const RATE = { home: [.39, .61], office: [1.44, .17], shops: [6.59, .5] };

export const area = r => Math.abs(r.reduce((s, a, i) => { const b = r[(i + 1) % r.length]; return s + a[0] * b[1] - b[0] * a[1]; }, 0)) / 2;
export const corners = ({ x, z, w, d, turn }) => { const c = Math.cos(turn), s = Math.sin(turn); return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => [x + a * w / 2 * c - b * d / 2 * s, z + a * w / 2 * s + b * d / 2 * c]); };
export function inside(R, b) {
  const C = corners(b), ok = q => R.some(r => inRing(r, q[0], q[1]));
  return C.every((a, i) => { const q = C[(i + 1) % 4], n = Math.ceil(Math.hypot(q[0] - a[0], q[1] - a[1]) / 2) + 1; for (let k = 0; k <= n; k++) if (!ok([b.x + (a[0] + (q[0] - a[0]) * k / n - b.x) * .985, b.z + (a[1] + (q[1] - a[1]) * k / n - b.z) * .985])) return false; return true; });
}
export function fit(R) {                         // the biggest box that fits, lined up with one of the lot's longer sides
  if (!R.length) return null; const ring = R.reduce((a, r) => area(r) > area(a) ? r : a), sides = ring.map((a, i) => { const q = ring[(i + 1) % ring.length]; return [Math.hypot(q[0] - a[0], q[1] - a[1]), Math.atan2(q[1] - a[1], q[0] - a[0])]; }).sort((a, b) => b[0] - a[0]).slice(0, 3), X = R.flat().map(q => q[0]), Z = R.flat().map(q => q[1]), x0 = Math.min(...X), x1 = Math.max(...X), z0 = Math.min(...Z), z1 = Math.max(...Z);
  let best = null;
  for (const [, turn] of sides) for (let i = 1; i < 10; i++) for (let j = 1; j < 10; j++) {
    const b = { x: x0 + (x1 - x0) * i / 10, z: z0 + (z1 - z0) * j / 10, w: 3, d: 3, turn }; if (!inside(R, b)) continue;
    for (let step = 8; step >= .5; step /= 2) for (let on = true; on;) { on = false; for (const [k, s] of [['w', 1], ['w', -1], ['d', 1], ['d', -1]]) { const t = grow(b, k, s, step); if (t[k] <= 90 && inside(R, t)) { Object.assign(b, t); on = true; } } }
    if (!best || b.w * b.d > best.w * best.d) best = b;
  }
  return best && { ...best, w: Math.max(3, best.w - 2), d: Math.max(3, best.d - 2) };
}
export function grow(b, k, side, by) { const a = b.turn + (k === 'd' ? Math.PI / 2 : 0); return { ...b, [k]: b[k] + by, x: b.x + Math.cos(a) * side * by / 2, z: b.z + Math.sin(a) * side * by / 2 }; }
export const height = b => b.floors * USES[b.use].story + (USES[b.use].shop ? 1.1 : 0) + .6;
export const tripsOf = (homes, office, shops) => [[homes, RATE.home], [office, RATE.office], [shops, RATE.shops]].reduce((t, [n, [r, i]]) => [t[0] + n * r * i, t[1] + n * r * (1 - i)], [0, 0]);

const FIELDS = 11;
export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export const pack = (b, id) => [id, b.use, b.floors, b.set ? b.homes : '', b.spaces, b.cars, ...[b.x, b.z, b.w, b.d].map(v => Math.round(v * 10)), Math.round(b.turn * 1000)].join('~');
export function unpack(text) {                   // null unless every part makes sense
  const f = text.split('~'), n = f.slice(2).map(Number); if (f.length !== FIELDS || !Object.hasOwn(USES, f[1]) || n.some(v => !Number.isFinite(v))) return null;
  const b = { id: f[0], use: f[1], floors: clamp(Math.round(n[0]), 1, 25), spaces: clamp(Math.round(n[2]), 0, 300), cars: clamp(n[3], 0, 2), x: n[4] / 10, z: n[5] / 10, w: clamp(n[6] / 10, 3, 120), d: clamp(n[7] / 10, 3, 120), turn: n[8] / 1000 };
  if (f[3] !== '') { b.set = true; b.homes = clamp(Math.round(n[1]), 1, 2000); } return b;
}
