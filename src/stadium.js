// The stadium the Portland Hearts of Pine propose for Cassidy Point, modeled by hand from the club's own drawings
// (SMRT and Gensler, December 2026, "conceptual and subject to change", heartsofpine.com/cassidypoint).
// Where it sits was worked out from their aerial view: lining it up with three real buildings nearby puts the field at 107 by 64 m.
// The heights are our estimate from the same picture. None have been published.
import * as THREE from 'three';
import { Mesh3, rgb } from './city.js';
import { lay, stripe, bar } from './draw.js';

export const SITE = { x: -1321.3, z: 1743.8, turn: 1.2257, y: 4.6, L: 105, W: 65 };
const co = Math.cos(SITE.turn), si = Math.sin(SITE.turn);
// u runs along the field toward the clubhouse, e runs across it, away from the river
export const at = (u, e) => [SITE.x + u * co + e * si, SITE.z + u * si - e * co];
const local = (x, z) => [(x - SITE.x) * co + (z - SITE.z) * si, (x - SITE.x) * si - (z - SITE.z) * co];
export const onSite = (x, z) => { const [u, e] = local(x, z); return u > -90 && u < 98 && e > -82 && e < 80; };
const dug = (x, z) => { const [u, e] = local(x, z); return u > -90 && u < 99 && e > -67 && e < 60; };

const NAVY = '#141f33', CREAM = '#d8d2c2', SEAT = ['#22314d', '#1b2840'], STEP = '#a9adab', BRICK = '#5b3a30', DARK = '#2b2d30', PAVE = '#b9b3a6', WARM = '#ffb469';

function sign(text, w, h, back, ink, size = .62) {
  const c = document.createElement('canvas'), k = Math.min(64, 2048 / w); c.width = Math.round(w * k); c.height = Math.round(h * k); const g = c.getContext('2d');
  g.fillStyle = back; g.fillRect(0, 0, c.width, c.height); g.fillStyle = ink; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `800 ${Math.round(c.height * size)}px system-ui, sans-serif`;
  const n = text.length; text.forEach((t, i) => g.fillText(t, c.width * (i + .5) / n, c.height * .53, c.width / n * .94));
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}

export function makeStadium(T, small, snowy) {
  const group = new THREE.Group(), body = new Mesh3(), glow = new Mesh3(), ground = new Mesh3(), land = new Mesh3(), seats = [], stand = [], lit = { value: 0 }, Y = SITE.y;
  const A = new THREE.Vector3(), B = new THREE.Vector3(), P = (u, e, y) => { const p = at(u, e); return [p[0], Y + y, p[1]]; };
  const face = (m, pts, col) => {                // any flat shape, corners as [u, e, height]
    const q = pts.map(p => P(...p)), n = A.set(q[1][0] - q[0][0], q[1][1] - q[0][1], q[1][2] - q[0][2]).cross(B.set(q[2][0] - q[0][0], q[2][1] - q[0][1], q[2][2] - q[0][2])).normalize(), c = rgb(col), i = q.map(p => m.v(...p, n.x, n.y, n.z, c));
    for (let k = 2; k < i.length; k++) m.tri(i[0], i[k - 1], i[k]);
  };
  const box = (u0, u1, e0, e1, y0, y1, col, top = col, m = body) => {
    face(m, [[u0, e0, y1], [u0, e1, y1], [u1, e1, y1], [u1, e0, y1]].reverse(), top);
    for (const [a, b] of [[[u0, e0], [u1, e0]], [[u1, e0], [u1, e1]], [[u1, e1], [u0, e1]], [[u0, e1], [u0, e0]]]) face(m, [[...a, y0], [...b, y0], [...b, y1], [...a, y1]], col);
  };
  const flat = (u0, u1, e0, e1, y, col, m = ground) => face(m, [[u0, e0, y], [u1, e0, y], [u1, e1, y], [u0, e1, y]], col);
  const label = (tex, from, to, y0, y1, bright = false) => {   // left to right as you read it
    const g = new THREE.BufferGeometry(), q = [P(...from, y0), P(...to, y0), P(...to, y1), P(...from, y1)]; g.setAttribute('position', new THREE.Float32BufferAttribute(q.flat(), 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 1, 0, 1, 1, 0, 1], 2)); g.setIndex([0, 1, 2, 0, 2, 3]); g.computeVertexNormals();
    const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: tex, roughness: .8, emissiveMap: tex, emissive: '#fff', emissiveIntensity: 0 })); m.userData.bright = bright ? .9 : .35; group.add(m);
  };

  // Rows of seats climbing away from the field. `dir` is which way they climb. Stairs are left clear of people.
  const rake = (axis, a0, a1, from, y0, rows, deep, rise, dir, stairs, standing = false) => {
    const p = (a, d, y) => axis === 'u' ? [a, from + dir * d, y] : [from + dir * d, a, y], len = a1 - a0, gap = len / stairs, turn = axis === 'u' ? Math.atan2(co * dir, -si * dir) : Math.atan2(-si * dir, -co * dir);
    for (let r = 0; r < rows; r++) {
      const d = r * deep, y = y0 + r * rise; face(body, [p(a0, d, y), p(a1, d, y), p(a1, d + deep, y), p(a0, d + deep, y)], standing ? STEP : SEAT[r % 2]); face(body, [p(a0, d, y - rise), p(a1, d, y - rise), p(a1, d, y), p(a0, d, y)], STEP);
      for (let s = 0; s <= stairs; s++) { const a = Math.min(a1 - .6, Math.max(a0 + .6, a0 + s * gap)); face(body, [p(a - .6, d - .02, y + .03), p(a + .6, d - .02, y + .03), p(a + .6, d + deep, y + .03), p(a - .6, d + deep, y + .03)], '#d3d1c8'); }
      const step = standing ? .5 : .54; for (let a = a0 + .3; a < a1; a += step) { const near = Math.abs((a - a0) / gap - Math.round((a - a0) / gap)) * gap; if (near < .85) continue; const q = P(...p(a, d + deep * .55, y)); (standing ? stand : seats).push([q[0], q[1], q[2], turn]); }
    }
    const end = rows * deep, top = y0 + (rows - 1) * rise; for (const a of [a0, a1]) face(body, [p(a, 0, y0 - rise), p(a, end, y0 - rise), p(a, end, top), p(a, 0, y0)], CREAM);
    return { end: from + dir * end, top };
  };

  // the platform it all stands on
  flat(-86, 97, -64, 57, 0, PAVE); for (const [a, b] of [[[-86, -64], [97, -64]], [[97, -64], [97, 57]], [[-86, 57], [-86, -64]], [[97, 57], [-86, 57]]]) face(body, [[...a, -6], [...b, -6], [...b, 0], [...a, 0]], '#a39d91');
  // field
  const { L, W } = SITE, hl = L / 2, hw = W / 2; flat(-hl - 4.5, hl + 4.5, -hw - 3.4, hw + 3.4, .05, '#3f7a35'); for (let i = 0; i < 18; i++) flat(-hl + i * L / 18, -hl + (i + 1) * L / 18, -hw, hw, .08, i % 2 ? '#4f9a3f' : '#62b04b');
  const line = (u0, u1, e0, e1) => flat(u0, u1, e0, e1, .11, '#f6f6f0'), w = .16; line(-hl, hl, -hw, -hw + w); line(-hl, hl, hw - w, hw); line(-w / 2, w / 2, -hw, hw);
  for (const s of [-1, 1]) {
    const R = (a, b, c, d) => line(Math.min(s * a, s * b), Math.max(s * a, s * b), c, d), arc = (u, r, from, to, e = 0) => { for (let k = 0; k < 16; k++) { const t = from + (to - from) * k / 16, v = from + (to - from) * (k + 1) / 16, q = (a, o) => [u + Math.cos(a) * o, e + Math.sin(a) * o, .11]; face(ground, [q(t, r - w), q(t, r), q(v, r), q(v, r - w)], '#f6f6f0'); } };
    R(hl - w, hl, -hw, hw); for (const [d, h] of [[16.5, 20.16], [5.5, 9.16]]) { R(hl - d, hl - d + w, -h, h); R(hl - d, hl, -h, -h + w); R(hl - d, hl, h - w, h); }
    arc(s * (hl - 11), 9.15, s > 0 ? Math.PI - .925 : -.925, s > 0 ? Math.PI + .925 : .925); arc(0, 9.15, s > 0 ? 0 : Math.PI, s > 0 ? Math.PI : 2 * Math.PI); arc(s * (hl - 11), .25, 0, 6.28);
    const g = s * hl, back = s * (hl + 2), C = rgb('#ffffff'); bar(body, P(g, -3.66, 0), P(g, -3.66, 2.44), .08, C); bar(body, P(g, 3.66, 0), P(g, 3.66, 2.44), .08, C); bar(body, P(g, -3.66, 2.44), P(g, 3.66, 2.44), .08, C); for (const e of [-3.66, 3.66]) bar(body, P(g, e, 2.44), P(back, e, .1), .04, C); bar(body, P(back, -3.66, .1), P(back, 3.66, .1), .04, C);
    for (const e of [-hw, hw]) bar(body, P(g, e, 0), P(g, e, 1.5), .03, rgb('#e8b53c'));
  }
  // boards round the field
  const words = n => sign(Array(n).fill('LEAD WITH YOUR HEART'), n * 16, 1, NAVY, '#f3efe4', .7), long = words(6), short = words(3), be = hw + 3.4, bu = hl + 4.5;
  label(long, [-48, be - .05], [48, be - .05], .1, 1.05); label(long, [48, -be + .05], [-48, -be + .05], .1, 1.05); label(short, [-bu + .05, -24], [-bu + .05, 24], .1, 1.05); label(short, [bu - .05, 24], [bu - .05, -24], .1, 1.05);
  box(-48, 48, be, be + .15, 0, 1.05, NAVY); box(-48, 48, -be - .15, -be, 0, 1.05, NAVY); box(-bu - .15, -bu, -24, 24, 0, 1.05, NAVY); box(bu, bu + .15, -24, 24, 0, 1.05, NAVY);

  // east stand, the big one: a low tier, a walkway with tunnels, then a steep upper tier
  rake('u', -50, 50, 39, 1, 8, .85, .4, 1, 8); flat(-52, 52, 45.8, 52, 3.8, PAVE, body); face(body, [[-50, 52, 3.8], [52, 52, 3.8], [52, 52, 6], [-50, 52, 6]], CREAM);
  for (let i = 0; i < 9; i++) { const u = -44 + i * 11.3; flat(u - 1.4, u + 1.4, 51.85, 51.95, 3.82, DARK, body); face(glow, [[u - 1.2, 51.9, 3.85], [u + 1.2, 51.9, 3.85], [u + 1.2, 51.9, 5.7], [u - 1.2, 51.9, 5.7]], '#d98f4b'); }
  const E = rake('u', -50, 52, 52, 6, 30, .92, .43, 1, 8); face(body, [[-50, E.end, -4], [52, E.end, -4], [52, E.end, E.top + 1.1], [-50, E.end, E.top + 1.1]], NAVY); for (const u of [-50, 52]) face(body, [[u, 46, -2], [u, E.end, -2], [u, E.end, 5.6], [u, 46, 3.8]], CREAM);
  // west stand, by the river: a low row the length of the field, and a shorter deck over an open concourse
  rake('u', -48, 48, -39, 1, 5, .85, .4, -1, 8); flat(-46, 46, -60, -43.2, .06, '#c9b99c', body); face(body, [[-48, -43.3, 0], [48, -43.3, 0], [48, -43.3, 2.7], [-48, -43.3, 2.7]], CREAM);
  const D = rake('u', -43, 37, -45.5, 5, 14, .98, .47, -1, 6); face(body, [[-43, -45.5, 4], [37, -45.5, 4], [37, -45.5, 5], [-43, -45.5, 5]], CREAM); flat(-43, 37, -59.5, -45.5, 4.2, '#6d5a45', body);
  face(body, [[-43, -60, 4.6], [37, -60, 4.6], [37, -60, 12.7], [-43, -60, 12.7]], NAVY); for (const u of [-43.06, 37.06]) face(body, [[u, -45.5, 4.2], [u, -60, 4.2], [u, -60, 12.7], [u, -45.5, 5]], NAVY);
  label(sign(['CASSIDY POINT STADIUM'], 62, 6, NAVY, '#f3efe4', .8), [-34, -60.12], [28, -60.12], 5.7, 11.7, true);
  for (let i = 0; i < 11; i++) { const u = -42.5 + i * 7.9; for (const e of [-59.5, -46]) box(u - .22, u + .22, e - .22, e + .22, 0, 4.6, '#55585a'); if (i < 10) { face(glow, [[u + .6, -46.2, .3], [u + 7.3, -46.2, .3], [u + 7.3, -46.2, 3.6], [u + .6, -46.2, 3.6]], i % 3 === 1 ? '#8a4b28' : WARM); } }
  for (const u of [-24, 18]) for (let k = 0; k < 8; k++) box(u - 3, u + 3, -62.6 - k * .45, -62.15 - k * .45, -3, -k * .18, '#c4bdae');
  box(-14, 11, -59.6, -55.4, 11.2, 14.9, '#e7e4da', '#c9ccca'); face(glow, [[-13.4, -55.35, 12.3], [10.4, -55.35, 12.3], [10.4, -55.35, 14.2], [-13.4, -55.35, 14.2]], '#c7a36c');
  // supporters' end: standing steps, a banner, and the big screen behind
  const N = rake('e', -20, 27, -61, .8, 18, .92, .36, -1, 4, true); face(body, [[N.end, -20, -1], [N.end, 27, -1], [N.end, 27, N.top + 1.1], [N.end, -20, N.top + 1.1]], NAVY); label(sign(['WELCOME TO MAINE'], 36, 1.6, '#f3efe4', NAVY, .8), [-60.9, -14], [-60.9, 21], -.1, 1.5);
  for (const e of [-7, 14]) box(-81.4, -80.7, e - .35, e + .35, 0, 9, DARK); box(-82, -80.8, -9, 16, 8.6, 17, DARK); label(sign(['HEARTS OF PINE'], 24, 7.6, '#0f1a2e', '#ff9a4d', .34), [-80.7, -8.5], [-80.7, 15.5], 9, 16.6, true);
  // clubhouse and standing terrace at the other end
  for (let k = 0; k < 5; k++) { const u = 61.5 + k * 1.2; box(u, u + 1.2, -30, 26, 0, .3 + k * .3, STEP, k % 2 ? '#c9c5ba' : '#bdb8ab'); for (let e = -29; e < 25; e += .8) { const q = P(u + .5, e + (k % 2) * .4, .3 + k * .3); stand.push([q[0], q[1], q[2], Math.atan2(-si, -co)]); } }
  box(73, 93, -32, 27, 0, 9.6, BRICK, '#6f716f'); box(75, 91, -29, 24, 9.6, 10.3, '#8b8d8a', '#7b7d7a'); box(71.4, 73, -32, 27, 4.4, 4.9, DARK);
  const window = (a, b, y) => face(glow, [[...a, y], [...b, y], [...b, y + 2.7], [...a, y + 2.7]], WARM); for (let e = -30.5; e < 25; e += 4.6) for (const y of [.8, 5.7]) { window([72.92, e], [72.92, e + 3.3], y); window([93.08, e], [93.08, e + 3.3], y); } for (let u = 74.5; u < 91; u += 4.6) for (const y of [.8, 5.7]) { window([u, -32.08], [u + 3.3, -32.08], y); window([u, 27.08], [u + 3.3, 27.08], y); }
  box(72, 77, -38, -32, 0, 14, DARK); label(sign(['THE SOCCER', 'CLUB OF MAINE'], 12, 2, '#1b1d20', '#ffcf9a', .5), [71.92, -32.2], [71.92, -37.8], 11.2, 12.4, true); label(sign(['THE SOCCER CLUB OF MAINE'], 6, 2, '#1b1d20', '#ffcf9a', .3), [72.1, -38.08], [76.9, -38.08], 10.6, 13, true);
  // main gate: two brick blocks, a roof between them, and a paved sunburst in front
  const g0 = [65.7, 98.8], g1 = [80, 75.4], gl = Math.hypot(g1[0] - g0[0], g1[1] - g0[1]), ax = [(g1[0] - g0[0]) / gl, (g1[1] - g0[1]) / gl], out = [-ax[1], ax[0]], G = (a, o) => [g0[0] + ax[0] * a + out[0] * o, g0[1] + ax[1] * a + out[1] * o];
  const slab = (a0, a1, o0, o1, y0, y1, col, top = col) => { const c = [G(a0, o0), G(a1, o0), G(a1, o1), G(a0, o1)]; face(body, c.map(p => [...p, y1]), top); c.forEach((p, i) => { const q = c[(i + 1) % 4]; face(body, [[...p, y0], [...q, y0], [...q, y1], [...p, y1]], col); }); };
  slab(-3, 6.5, -4, 4, -2, 6.4, BRICK, '#777a78'); slab(gl - 6.5, gl + 3, -4, 4, -2, 6.4, BRICK, '#777a78'); slab(5.5, gl - 5.5, -4.6, 5, 5.1, 6.9, DARK); { const a = G(gl - 6, 5.06), b = G(6, 5.06); label(sign(['CASSIDY POINT STADIUM'], 15, 1.5, '#1b1d20', '#ffcf9a', .62), out[0] > 0 ? a : b, out[0] > 0 ? b : a, 5.25, 6.75, true); }
  const [cu, ce] = G(gl / 2, 14), round = (r0, r1, n, cols, y) => { for (let k = 0; k < n; k++) { const a = k / n * 6.28318, b = (k + 1) / n * 6.28318, q = (t, r) => [cu + Math.cos(t) * r, ce + Math.sin(t) * r, y]; face(ground, [q(a, r0), q(a, r1), q(b, r1), q(b, r0)], cols[k % cols.length]); } }; round(3, 11, 32, ['#cfc8b8', '#a89f8f'], .12); round(0, 3, 20, ['#a5382e'], .13);
  // small public court by the river, and two tents
  box(73.5, 92.5, -76, -49, -5, .12, '#7a4b3a'); flat(75, 91, -74.5, -51, .16, '#2d5b86'); for (const [a, b, c, d] of [[75, 91, -74.5, -74.35], [75, 91, -51.15, -51], [75, 75.15, -74.5, -51], [90.85, 91, -74.5, -51], [75, 91, -62.85, -62.7]]) flat(a, b, c, d, .2, '#f6f6f0'); for (let k = 0; k < 4; k++) box(73.5, 92.5, -49 + k * .8, -48.2 + k * .8, 0, .4 + k * .4, '#a9794f');
  const terrain = (u, e) => T.h(...at(u, e)) - Y, tent = (u, e) => { const y = Math.max(0, terrain(u, e)), t = [u, e, y + 5]; for (const [a, b] of [[-5, -4], [5, -4], [5, 4], [-5, 4]]) bar(body, P(u + a, e + b, y - 1), P(u + a, e + b, y + 2.8), .07, rgb('#e9ebea')); const c = [[-5, -4], [5, -4], [5, 4], [-5, 4]].map(([a, b]) => [u + a, e + b, y + 2.8]); c.forEach((p, i) => face(body, [p, c[(i + 1) % 4], t], '#f7f6f1')); }; tent(-51, -57); tent(43, -57);
  for (const [u, e, c] of [[60, 47, '#c9552f'], [60, 53, '#3f7d86'], [-72, 38, '#e0b03c'], [-72, 45, '#7c9a55']]) { box(u, u + 6.5, e, e + 2.4, .45, 3.1, c, '#e8e6de'); box(u + 6.5, u + 8, e, e + 2.4, .45, 2.2, '#e8e6de'); face(glow, [[u + 1, e - .03, 1.4], [u + 4.4, e - .03, 1.4], [u + 4.4, e - .03, 2.5], [u + 1, e - .03, 2.5]], WARM); }
  // light masts. Six show in the drawing; two more on the river side match them
  const masts = [[-62, 34, 29], [-24, 81, 24], [36, 81, 24], [66, 38, 29], [60, -44, 29], [-58, -44, 29], [-26, -61, 22], [22, -61, 22]];
  for (const [u, e, h] of masts) { bar(body, P(u, e, -3), P(u, e, h), .3, rgb('#8f989b')); const l = Math.hypot(u, e), n = [-u / l, -e / l], s = [-n[1], n[0]]; for (let r = 0; r < 3; r++) { const q = (k, y) => [u + n[0] * .5 + s[0] * k, e + n[1] * .5 + s[1] * k, y], y = h - r * 1.4; face(glow, [q(-2.4, y - 1.1), q(2.4, y - 1.1), q(2.4, y), q(-2.4, y)], '#fff6dc'); } }

  // riverside lawn, brick path, pines and the parking lot, which follow the ground
  const ring = p => p.map(q => at(...q)); lay(land, ring([[-88, -64.5], [97, -64.5], [97, -78], [28, -78], [-50, -84], [-76, -76], [-88, -60]]), .34, rgb('#5f8a42'), T); const path = ring([[-88, -40], [-79, -72], [-53, -80], [27, -74.5], [70, -80], [126, -79]]); stripe(land, path, 3.6, .4, rgb('#a4705a'), T); stripe(land, path, 2.8, .44, rgb('#cfc7b6'), T);
  lay(land, ring([[105, 19], [142, 16], [135, -60], [105, -64]]), .36, rgb('#6f7476'), T); for (const u of [107, 121, 135]) for (let e = -56; e < 15; e += 2.7) stripe(land, ring([[u, e], [u + 5, e]]), .12, .42, rgb('#e6e4dc'), T);
  const pine = new Mesh3(), trees = []; for (let i = 0; i < 46; i++) { const r = Math.sin(i * 12.9898) * 43758.5453, f = r - Math.floor(r), k = i / 46; trees.push(i < 18 ? [-84 + i * 10.4, -70 - f * 6] : i < 26 ? [100 + f * 3, -58 + (i - 18) * 10] : i < 34 ? [-88 - f * 5, -34 + (i - 26) * 11] : i < 40 ? [57 + (i - 34) * 1.5, 62 + (i - 34) * 5 * f + 6] : [146 + f * 3, -55 + (i - 40) * 12]); }
  for (const [i, [u, e]] of trees.entries()) { const [x, z] = at(u, e); if (T.h(x, z) < 1.2) continue; const y = Math.max(T.h(x, z), dug(x, z) && e > -64 ? Y : 0), h = 6 + i * 7 % 5; bar(pine, [x, y - .5, z], [x, y + h * .3, z], .16, rgb('#5d4634')); for (let t = 0; t < 3; t++) { const r = h * (.24 - t * .055), y0 = y + h * (.16 + t * .24), y1 = y0 + h * .4; for (let k = 0; k < 7; k++) { const a = k / 7 * 6.28318, b = (k + 1) / 7 * 6.28318, c = rgb(t % 2 ? '#2f5236' : '#36603d'), n = [Math.cos((a + b) / 2) * .85, .5, Math.sin((a + b) / 2) * .85], q = [[x + Math.cos(a) * r, y0, z + Math.sin(a) * r], [x, y1, z], [x + Math.cos(b) * r, y0, z + Math.sin(b) * r]].map(p => pine.v(...p, ...n, c)); pine.tri(...q); } } }

  const night = m => { m.onBeforeCompile = s => { s.uniforms.lit = lit; s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float lit;').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += vColor.rgb * vec3(1.,.97,.9) * lit;'); }; return m; };
  const solid = night(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .85, side: 2 })), grass = night(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .95, side: 2, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2 })), soil = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .95, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2 }), lamp = new THREE.MeshBasicMaterial({ vertexColors: true, side: 2 }); snowy(soil, .5);
  for (const [m, mat, cast] of [[body, solid, 1], [pine, soil.clone(), 1], [ground, grass, 0], [land, soil, 0], [glow, lamp, 0]]) { const o = new THREE.Mesh(m.build(), mat); o.castShadow = !!cast; o.receiveShadow = m !== glow; group.add(o); }

  // The hills are made of 9 m squares, so level the ones under the field while the stadium shows, then put them back.
  const kept = [];
  const dig = geos => { fill(); for (const g of geos) { const p = g.attributes.position, a = p.array, was = []; for (let i = 0; i < a.length; i += 3) if (a[i + 1] > Y - .3 && Math.abs(a[i] - SITE.x) < 130 && Math.abs(a[i + 2] - SITE.z) < 130 && dug(a[i], a[i + 2])) { was.push(i + 1, a[i + 1]); a[i + 1] = Y - .3; } if (was.length) { p.needsUpdate = true; kept.push([p, was]); } } };
  const fill = () => { for (const [p, was] of kept) { for (let i = 0; i < was.length; i += 2) p.array[was[i]] = was[i + 1]; p.needsUpdate = true; } kept.length = 0; };
  const light = (dark, on) => { lit.value = dark * (on ? .5 : .1); lamp.color.setScalar(.5 + dark * (on ? 1.3 : .5)); for (const m of group.children) if (m.userData.bright) m.material.emissiveIntensity = dark * m.userData.bright * (on ? 1 : .6); };
  return { group, seats, stand, dig, fill, light };
}
