// Surveyed trees and stop signs that land on pavement or inside a building are moved to the nearest clear ground. No imports, so tests can run it.
const CELL = 30;
const inside = (R, x, z) => { let k = false; for (let i = 0, j = R.length - 1; i < R.length; j = i++) { const [a, b] = R[i], [p, q] = R[j]; if ((b > z) !== (q > z) && x < (p - a) * (z - b) / (q - b) + a) k = !k; } return k; };
const ring = r => { const o = []; for (let i = 0; i + 1 < r.length; i += 2) o.push([r[i] / 10, r[i + 1] / 10]); return o; };
const cellsOf = (R, put) => { let x0 = 1e9, z0 = 1e9, x1 = -1e9, z1 = -1e9; for (const [x, z] of R) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); z0 = Math.min(z0, z); z1 = Math.max(z1, z); } for (let x = Math.floor(x0 / CELL); x <= x1 / CELL; x++) for (let z = Math.floor(z0 / CELL); z <= z1 / CELL; z++) put(x + ',' + z); };
const push = (m, k, v) => (m.get(k) || m.set(k, []).get(k)).push(v);
function area(list) { const m = new Map(); for (const R of list) if (R.length > 2) cellsOf(R, k => push(m, k, R)); return (x, z) => !!m.get(Math.floor(x / CELL) + ',' + Math.floor(z / CELL))?.some(R => inside(R, x, z)); }

export function blocker(streets, buildings) {    // is this spot in the roadway or inside a building?
  const road = area(streets.road.map(r => ring(r[1]))), kerb = area([...streets.walk.map(r => ring(r[1])), ...streets.median.map(ring)]), wall = area(buildings.map(b => ring(b[0][0])));
  return (x, z) => wall(x, z) || road(x, z) && !kerb(x, z);
}
// The nearest clear spot, with room for a trunk around it, or null when there is none within `most` metres.
export function clear(blocked, x, z, most = 3, room = .35) {
  if (!blocked(x, z)) return [x, z]; const open = (a, b) => ![[0, 0], [room, 0], [-room, 0], [0, room], [0, -room]].some(([u, v]) => blocked(a + u, b + v));
  for (let r = .25; r <= most; r += .25) for (let k = 0; k < 24; k++) { const a = x + Math.cos(k * .2618) * r, b = z + Math.sin(k * .2618) * r; if (open(a, b)) return [a, b]; } return null;
}
export function settle(list, stride, blocked, most) {  // the same flat list of decimetres, with each item moved or left out
  const o = []; for (let i = 0; i < list.length; i += stride) { const p = clear(blocked, list[i] / 10, list[i + 1] / 10, most); if (p) o.push(Math.round(p[0] * 10), Math.round(p[1] * 10), ...list.slice(i + 2, i + stride)); } return o;
}
export function rooted(trees) {                  // is there a trunk inside a parked car at x, z facing (ux, uz)?
  const m = new Map(); for (let i = 0; i < trees.length; i += 4) { const p = [trees[i] / 10, trees[i + 1] / 10]; push(m, Math.floor(p[0] / 4) + ',' + Math.floor(p[1] / 4), p); }
  return (x, z, ux, uz) => { const X = Math.floor(x / 4), Z = Math.floor(z / 4); for (let a = X - 1; a <= X + 1; a++) for (let b = Z - 1; b <= Z + 1; b++) for (const p of m.get(a + ',' + b) || []) { const dx = p[0] - x, dz = p[1] - z; if (Math.abs(dx * ux + dz * uz) < 2.5 && Math.abs(dz * ux - dx * uz) < 1.1) return true; } return false; };
}
