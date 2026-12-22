// Winter Street Townhomes, 39 to 55 Winter St: nine homes finished in 2024, after the laser scan. Built from the architect's
// floor plans and street view on the developer's site (Ryan Senatore Architecture, November 2021;
// https://www.redfernproperties.com/home/mercy-redevelopment-nednz).
// From the plans: widths, depths, bays, doors, garages, decks and the rooftop rooms. Read off the street view, about: heights and colors.
// A guess: the back and end walls, which no published picture shows (listings say brick, clapboard and fiber cement).
const rgb = h => { const n = parseInt(h.slice(1), 16), f = v => { v /= 255; return v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }; return [f(n >> 16), f(n >> 8 & 255), f(n & 255)]; };
const TAN = rgb('#c6b8a1'), SILL = rgb('#d8cfbd'), CHAR = rgb('#484a52'), TRIM = rgb('#33353b'), BOARD = rgb('#8d8c87'), DECK = rgb('#9b8871'), ROOF = rgb('#8e8f8c'), GLASS = rgb('#5e7078'), GATE = rgb('#73757a'), NOOK = rgb('#a79b88'), STEP = rgb('#b9b6ae');
// Wall textures from facade.js: kind 0 has no painted-on windows, so every window here is a real one.
const PLAIN = [0, 0, -1, 0], FLAT = [0, 0, -1, 2], BRICK = 8 + 256, PANEL = 32 + 256, CLAP = 256, PANE = 1 + 40 + 256;
const BAY_RIGHT = [1, 0, 1, 1, 0, 1, 1, 0, 1];     // looking at the plan with Winter St at the top, from the far end to Spring St
const FLOOR = 3.4, ROOFTOP = 10.2, LOUNGE = 13.3, FRONT = .3, BACK = FRONT + 14.38, DECKS = BACK + 3.05;   // metres

export function winterStreet(m, ring, T, plain) {
  const [A, , C, D] = ring, L = Math.hypot(C[0] - D[0], C[1] - D[1]), W = Math.hypot(A[0] - D[0], A[1] - D[1]), S = [(C[0] - D[0]) / L, (C[1] - D[1]) / L], B = [(A[0] - D[0]) / W, (A[1] - D[1]) / W];
  const P = (s, t) => [D[0] + S[0] * s + B[0] * t, D[1] + S[1] * s + B[1] * t], U = L / 9;   // s runs along Winter St toward Spring St, t runs back from the street
  let y0 = 0, seed = .5, high = 0;
  const poly = (q, n, col, w) => {
    const u = [0, 1, 2].map(k => q[1][k] - q[0][k]), v = [0, 1, 2].map(k => q[2][k] - q[0][k]), up = (u[1] * v[2] - u[2] * v[1]) * n[0] + (u[2] * v[0] - u[0] * v[2]) * n[1] + (u[0] * v[1] - u[1] * v[0]) * n[2];
    const i = q.map((p, k) => m.v(p[0], p[1], p[2], n[0], n[1], n[2], col, Array.isArray(w) && Array.isArray(w[0]) ? w[k] : w)); if (up > 0) { m.tri(i[0], i[1], i[2]); m.tri(i[0], i[2], i[3]); } else { m.tri(i[0], i[2], i[1]); m.tri(i[0], i[3], i[2]); }
  };
  // A wall is an origin (s, t), a direction along it and the way it faces, all in plan directions.
  const front = t => ({ o: [0, t], a: [1, 0], n: [0, -1] }), back = t => ({ o: [0, t], a: [1, 0], n: [0, 1] }), left = s => ({ o: [s, 0], a: [0, 1], n: [-1, 0] }), right = s => ({ o: [s, 0], a: [0, 1], n: [1, 0] });
  const rect = (F, u0, u1, a, b, col, tex, out = 0) => {
    const at = (u, y) => { const p = P(F.o[0] + F.a[0] * u + F.n[0] * out, F.o[1] + F.a[1] * u + F.n[1] * out); return [p[0], y0 + y, p[1]]; }, n = [S[0] * F.n[0] + B[0] * F.n[1], 0, S[1] * F.n[0] + B[1] * F.n[1]], len = Math.abs(u1 - u0);
    const w = tex == null ? PLAIN : tex === PANE ? [[.75, .3], [1.95, .3], [1.95, 2.7], [.75, 2.7]].map(([x, y]) => [x, y, 2.7, PANE + seed * .9, [3, 99, 0, -9]]) : [[0, a], [len, a], [len, b], [0, b]].map(([x, y]) => [x + 3, y, 20, tex + seed * .9, [FLOOR, 20, 0, -9]]);
    poly([at(u0, a), at(u1, a), at(u1, b), at(u0, b)], n, col, w); high = Math.max(high, y0 + b);
  };
  const flat = (s0, s1, t0, t1, y, col, tex = PLAIN, up = 1) => poly([[s0, t0], [s1, t0], [s1, t1], [s0, t1]].map(([s, t]) => { const p = P(s, t); return [p[0], y0 + y, p[1]]; }), [0, up, 0], col, tex);
  const slab = (s0, s1, t0, t1, a, b, col, tex, top = PLAIN, under) => { if (s1 < s0) [s0, s1] = [s1, s0]; rect(front(t0), s0, s1, a, b, col, tex); rect(back(t1), s0, s1, a, b, col, tex); rect(left(s0), t0, t1, a, b, col, tex); rect(right(s1), t0, t1, a, b, col, tex); flat(s0, s1, t0, t1, b, col, top); if (under) flat(s0, s1, t0, t1, a, col, PLAIN, -1); };
  const window_ = (F, c, w, y, h, { halves = 1, sill, bar = true } = {}) => {
    seed = (seed * 7.31 + .137) % 1; rect(F, c - w / 2 - .07, c + w / 2 + .07, y - .07, y + h + .07, TRIM, null, .03);
    for (let k = 0; k < halves; k++) { const g = w / halves, a = c - w / 2 + g * k + (k ? .04 : 0), b = c - w / 2 + g * (k + 1) - (k < halves - 1 ? .04 : 0); rect(F, a, b, y, y + h, GLASS, PANE, .05); if (bar) rect(F, a, b, y + h * .5 - .03, y + h * .5 + .03, TRIM, null, .065); }
    if (sill) rect(F, c - w / 2 - .16, c + w / 2 + .16, y - .2, y - .06, SILL, null, .07);
  };
  const rail = (s0, s1, t0, t1, y) => { const len = Math.hypot(s1 - s0, t1 - t0), n = Math.max(1, Math.round(len / 1.7)), r = .025; for (const h of plain ? [1.02] : [1.02, .76, .5, .24]) slab(Math.min(s0, s1) - r, Math.max(s0, s1) + r, Math.min(t0, t1) - r, Math.max(t0, t1) + r, y + h, y + h + (h > 1 ? .07 : .03), TRIM, null, PLAIN, true); for (let k = 0; k <= n; k++) { const s = s0 + (s1 - s0) * k / n, t = t0 + (t1 - t0) * k / n; slab(s - .03, s + .03, t - .03, t + .03, y, y + 1.02, TRIM, null); } };

  // Homes that share a front step share a floor level; the row steps down the hill.
  const ground = BAY_RIGHT.map((_, i) => T.h(...P((i + .5) * U, FRONT - 1.2))), level = [[0], [1, 2], [3], [4, 5], [6], [7, 8]].flatMap(g => g.map(() => g.reduce((s, i) => s + ground[i], 0) / g.length + .15));
  BAY_RIGHT.forEach((r, i) => {
    y0 = level[i]; seed = (i * .618 + .21) % 1; const s0 = i * U, s1 = s0 + U, X = v => r ? s1 - v : s0 + v, span = (a, b) => r ? [s1 - b, s1 - a] : [s0 + a, s0 + b], F = front(FRONT), R = back(BACK), low = -1.6;
    // front: brick, with a recessed door on one side and a three-story bay on the other
    const [d0, d1] = span(3.9, 6.4), [b0, b1] = span(.79, 3.14);
    rect(F, s0, d0, low, 2.75, TAN, BRICK); rect(F, d1, s1, low, 2.75, TAN, BRICK); rect(F, s0, s1, 2.75, ROOFTOP, TAN, BRICK); rect(F, d0, d1, low, .0, STEP, null);
    rect(right(d0), FRONT, FRONT + 1.2, 0, 2.75, NOOK, null); rect(left(d1), FRONT, FRONT + 1.2, 0, 2.75, NOOK, null); rect(front(FRONT + 1.2), d0, d1, 0, 2.75, NOOK, null); flat(d0, d1, FRONT, FRONT + 1.2, 2.75, NOOK, PLAIN, -1); flat(d0, d1, FRONT - .9, FRONT + 1.2, .02, STEP);
    const door = front(FRONT + 1.2), dc = X(5.15); rect(door, dc - .56, dc + .56, 0, 2.7, TRIM, null, .02); rect(door, dc - .46, dc + .46, 2.28, 2.62, GLASS, PANE, .04); rect(door, dc - .3, dc + .3, 1.05, 2.0, GLASS, PANE, .04);
    slab(...span(3.62, 6.62), FRONT - .6, FRONT, 2.98, 3.2, CHAR, null, PLAIN, true);
    for (const f of [1, 2]) for (const v of [4.36, 5.9]) window_(F, X(v), .82, f * FLOOR + .5, 2.37, { sill: true });
    slab(b0, b1, FRONT - .91, FRONT, low, ROOFTOP + .2, CHAR, PANEL); for (const f of [0, 1, 2]) window_(front(FRONT - .91), (b0 + b1) / 2, 1.7, f * FLOOR + .75, 2.08, { halves: 2 });
    if (!plain) for (const f of [1, 2]) for (const k of [-1, 1]) rect(front(FRONT - .91), (b0 + b1) / 2 + k * .44 - .36, (b0 + b1) / 2 + k * .44 + .36, f * FLOOR - .32, f * FLOOR + .42, TRIM, null, .02);
    slab(b0 - .28, b1 + .28, FRONT - 1.19, FRONT - .3, ROOFTOP + .2, ROOFTOP + .95, TRIM, null, PLAIN, true); slab(s0, s1, FRONT - .3, FRONT + .35, ROOFTOP, ROOFTOP + .8, TRIM, null, PLAIN, true);
    // sides, back and roof. The garage takes both cars from the lane behind.
    rect(left(s0), FRONT, BACK, low, ROOFTOP, TAN, BRICK); rect(right(s1), FRONT, BACK, low, ROOFTOP, TAN, BRICK); rect(R, s0, s1, low, ROOFTOP, BOARD, CLAP); flat(s0, s1, FRONT, BACK, ROOFTOP, ROOF, FLAT);
    const g = (s0 + s1) / 2; rect(R, g - 2.52, g + 2.52, -.1, 2.52, TRIM, null, .02); rect(R, g - 2.42, g + 2.42, -.1, 2.42, GATE, null, .04); if (!plain) for (const h of [.55, 1.15, 1.75]) rect(R, g - 2.42, g + 2.42, h, h + .04, TRIM, null, .05);
    window_(R, X(1.62), .75, FLOOR + 1.0, 1.35, { bar: false }); window_(R, X(4.95), 1.95, FLOOR + .1, 2.3, { halves: 2, bar: false }); for (const v of [1.72, 4.95]) window_(R, X(v), 2.1, 2 * FLOOR + .85, 1.5, { halves: 2, bar: false });
    // the deck off the kitchen, over the garage doors, with a wall between neighbours
    slab(s0, s1, BACK, DECKS, FLOOR - .3, FLOOR - .02, TRIM, null, PLAIN, true); flat(s0, s1, BACK, DECKS, FLOOR, DECK); for (const s of [s0 + .2, s1 - .2]) slab(s - .14, s + .14, DECKS - .34, DECKS - .06, low, FLOOR - .3, TRIM, null);
    rail(s0 + .12, s1 - .12, DECKS - .06, DECKS - .06, FLOOR); for (const s of i ? [s1] : [s0, s1]) slab(s - .1, s + .1, BACK, DECKS, FLOOR - .3, FLOOR + 1.9, BOARD, CLAP);
    // the roof: a deck toward the street, then a room and the stairs, set back so they hardly show from the sidewalk
    flat(s0 + .1, s1 - .1, FRONT + 1.03, FRONT + 8.1, ROOFTOP + .06, DECK); rail(s0 + .1, s1 - .1, FRONT + 1.03, FRONT + 1.03, ROOFTOP); for (const s of i ? [s1] : [s0, s1]) slab(s - .09, s + .09, FRONT + 1.03, FRONT + 5.4, ROOFTOP, ROOFTOP + 1.15, TRIM, null);
    const t1 = FRONT + 8.1, t2 = FRONT + 13.7, [e0, e1] = span(3.8, U); slab(s0 + .05, s1 - .05, t1, t2, ROOFTOP, LOUNGE, BOARD, CLAP); slab(e0 + .05, e1 - .05, FRONT + 5.4, t1, ROOFTOP, LOUNGE, BOARD, CLAP);
    slab(s0, s1, t1 - .25, t2 + .25, LOUNGE, LOUNGE + .25, TRIM, null, FLAT, true); slab(e0, e1, FRONT + 5.2, t1 - .25, LOUNGE, LOUNGE + .25, TRIM, null, FLAT, true); flat(s0, s1, t1 - .25, t2 + .25, LOUNGE + .27, ROOF, FLAT); flat(e0, e1, FRONT + 5.2, t1 - .25, LOUNGE + .27, ROOF, FLAT);
    window_(front(t1), X(2.62), 1.95, ROOFTOP + .12, 2.3, { halves: 2, bar: false }); window_(front(t1), X(.98), .75, ROOFTOP + .8, 1.5, { bar: false }); window_(back(t2), X(3.3), 3, ROOFTOP + .85, 1.5, { halves: 3, bar: false });
  });
  // the two ends of the row
  y0 = level[8]; const E = right(L), N = left(0); slab(L, L + .72, FRONT + 6.2, FRONT + 9.6, FLOOR - .4, ROOFTOP + .2, CHAR, PANEL, PLAIN, true); slab(L, L + .95, FRONT + 5.95, FRONT + 9.85, ROOFTOP + .2, ROOFTOP + .8, TRIM, null, PLAIN, true);
  for (const f of [1, 2]) { window_(right(L + .72), FRONT + 7.9, 2.4, f * FLOOR + .7, 2.05, { halves: 2 }); for (const t of [2, 4.5, 12.4]) window_(E, FRONT + t, .82, f * FLOOR + .5, 2.37, { sill: true }); } for (const t of [2, 4.5]) window_(E, FRONT + t, .82, .7, 1.9, { sill: true }); window_(E, FRONT + 11, 1.5, ROOFTOP + .8, 1.5, { halves: 2, bar: false });
  y0 = level[0]; for (const f of [0, 1, 2]) for (const t of [2.2, 11]) window_(N, FRONT + t, .82, f * FLOOR + (f ? .5 : .9), f ? 2.37 : 1.7, { sill: true });
  return high;
}
