// Pickup games on the city's real fields and courts, and players and fans on game days.
// The fields are real. Who plays, when, and how many people watch are made up to bring the place to life. None of it feeds the traffic model.
// Players are the walkers' own figures (src/people.js). Every position is worked out from the time, so nothing drifts or piles up.
import * as THREE from 'three';
import { figure, closeUp, cloth } from './people.js';
import { S, hooks, ready, T, scene, cam, ctl, goTo, small, uni, setTime, setMode, $ } from './main.js';
import { load } from './parking.js';
import { stadium } from './planning.js';
import { SITE, at as onPitch } from './stadium.js';
import { Mesh3, rgb } from './city.js';
import { lay, bar, quad } from './draw.js';

const data = await load('fields.json');
await ready;

const TAU = Math.PI * 2, lerp = (a, b, t) => a + (b - a) * t, clamp = (v, a, b) => Math.min(b, Math.max(a, v)), ease = t => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); }, ramp = (h, a, b) => ease((h - a) / (b - a));
const rnd = (a, b = 0, c = 0) => { const t = Math.sin(a * 127.1 + b * 311.7 + c * 74.7 + 11.3) * 43758.5453; return t - Math.floor(t); };
const VISIT = Math.floor(Math.random() * 1e4);   // a different set of games each visit

// ---------------------------------------------------------------- where people play (centres and directions come from data/fields.json)
const FIELDS = [];
const field = (id, kinds, x, z, a, L, W, more = {}) => FIELDS.push({ id, kinds, x, z, a, c: Math.cos(a), s: Math.sin(a), L, W, i: FIELDS.length, ...more });
field('fitz', ['soccer', 'soccer', 'frisbee'], -1042.3, 38.7, -.803, 105, 60, { lit: 22.3, winter: 1, n: 7 });
field('fox', ['soccer', 'frisbee', 'soccer'], 579.5, -743.7, 2.427, 88, 52, { n: 6 });
field('oaks', ['frisbee', 'soccer'], -880.8, -137.7, -.652, 76, 42, { n: 5 });
field('west', ['soccer'], -352.4, 848.6, 2.186, 50, 30, { n: 4 });
field('hill', ['soccer', 'frisbee'], 912, -1424, 1.777, 44, 34, { n: 4 });
field('oaksball', ['baseball'], -535.5, -155.5, -1.544, 27.43, 18.44, { ball: 1 });
field('carter', ['baseball'], 1464.5, -1277.5, -1.938, 18.29, 14, { ball: 1 });
field('kiley', ['softball'], 1219.5, -1386.5, -2.047, 18.29, 13.1, { ball: 1 });
data.fences.filter(f => f[0] === 'net').forEach(([, r], i) => { const [x0, z0, , x1, z1] = r.map(v => v / 10); field('tennis' + i, i % 4 === 2 ? ['pickleball'] : i % 4 === 0 ? ['tennis', 'pickleball'] : ['tennis'], (x0 + x1) / 2, (z0 + z1) / 2, Math.atan2(z1 - z0, x1 - x0) + Math.PI / 2, 23.8, 8.2); });
const hoops = new Map(); for (const g of data.goals) if (g[0] === 'hoop') { const k = g[5] + ',' + g[6]; (hoops.get(k) || hoops.set(k, []).get(k)).push([(g[1] + (g[3] - g[1]) * .95) / 10, (g[2] + (g[4] - g[2]) * .95) / 10]); }
let nth = 0; for (const [k, l] of hoops) { const [x, z] = k.split(',').map(v => v / 10), a = Math.atan2(l[0][1] - z, l[0][0] - x), by = Math.hypot(x + 815, z + 197) < 24; field('hoops' + nth++, ['basketball'], x, z, a, Math.hypot(l[0][0] - x, l[0][1] - z) * 2, 13, { rims: l.length, lit: by ? 23.4 : 0, winter: 1, n: l.length > 1 ? 4 : 3 }); }
// The two sand courts sit either side of the light pole. The sand and the pole are real; where the nets go is a guess.
const SA = [.906, -.423], SB = [.423, .906], sand = (a, b) => [-796 + a * SA[0] + b * SB[0], -219 + a * SA[1] + b * SB[1]];
for (const [i, a] of [9.6, 23.4].entries()) field('sand' + i, ['volleyball'], ...sand(a, 16.5), Math.atan2(SB[1], SB[0]), 16, 8, { lit: 25, late: 1, n: i ? 3 : 2 });
const on = (g, u, v) => [g.x + u * g.c - v * g.s, g.z + u * g.s + v * g.c];

// Chance that a field is busy, by hour. A guess at when people play, not a count.
const POP = { soccer: [[7, .05], [10, .35], [13, .25], [17, .6], [19.5, .65], [22.3, .3]], frisbee: [[9, .1], [12, .3], [17, .5], [20, .4]], tennis: [[6.5, .3], [9, .6], [13, .35], [17, .7], [20, .5]], pickleball: [[6.5, .4], [9, .8], [13, .45], [17, .75], [20, .5]], baseball: [[9, .15], [12, .4], [17, .65], [20, .5]], softball: [[9, .15], [12, .35], [17.5, .75], [20, .6]], basketball: [[8, .1], [12, .35], [16, .6], [20, .65], [23.4, .3]], volleyball: [[10, .3], [14, .5], [17, .85], [22, .95], [24, .8], [25, .4]] };
const YEAR = { summer: 1, spring: .75, fall: .75, winter: .45 };
const along = (P, h) => { if (h < P[0][0] || h > P[P.length - 1][0] + 1.5) return 0; for (let i = 1; i < P.length; i++) if (h < P[i][0]) return lerp(P[i - 1][1], P[i][1], (h - P[i - 1][0]) / (P[i][0] - P[i - 1][0])); return P[P.length - 1][1]; };
export function playing(hour, season = S.season, weekend = S.weekend, dark = uni.night.value > .55, seed = VISIT, home = hooks.game?.()) {
  const h = hour < 5 ? hour + 24 : hour, out = [], rest = [];
  if (h < 6.5) return out;
  for (const g of FIELDS) {
    if (season === 'winter' && !g.winter || dark && !(g.lit && h < g.lit) || home === 'fitz' && g.id === 'fitz') continue;
    const slot = Math.floor((h + rnd(g.i, 3) * 1.5) / 1.5), kind = g.kinds[Math.floor(rnd(g.i, slot, seed) * g.kinds.length)], r = rnd(g.i, slot + 50, seed), p = along(POP[kind], h) * YEAR[season] * (weekend ? 1 : h < 16 ? .6 : 1) * (g.late ? 1 : small ? .6 : .78);
    (r < p ? out : rest).push({ g, kind, slot, r: r - p });
  }
  // From early morning to late evening there are always at least two games somewhere. Around midnight only the lit sand courts may still be going.
  rest.sort((a, b) => a.r - b.r); while (out.length < 2 && rest.length && h < 23.4) out.push(rest.shift());
  return out;
}

// ---------------------------------------------------------------- how each game moves
// Every game answers two questions for a moment t: where is player i, and where is the ball ([u, v, height]).
const swing = (t, s, a, b) => Math.sin(t * a + s * 7.3) * .66 + Math.sin(t * b + s * 3.1) * .34;
const bump = x => Math.abs(x) >= 1.3 ? 0 : .5 + .5 * Math.cos(Math.PI * x / 1.3);
const SHAPE = { 3: [[-.12, 0], [-.3, .3], [-.3, -.3]], 4: [[-.1, .05], [-.24, .32], [-.24, -.32], [-.38, 0]], 5: [[-.05, 0], [-.2, .32], [-.2, -.32], [-.36, .15], [-.36, -.18]], 6: [[-.05, .12], [-.12, -.28], [-.2, .34], [-.26, -.05], [-.38, .22], [-.38, -.24]], 10: [[-.03, .12], [-.05, -.14], [-.17, .36], [-.2, .1], [-.2, -.12], [-.17, -.36], [-.34, .36], [-.37, .12], [-.37, -.12], [-.34, -.36]] };

function invade(g, kind, seed, n) {              // soccer, frisbee and basketball: two teams share the space and pass
  const hoop = kind === 'basketball', keeper = kind === 'soccer', half = hoop && g.rims < 2, out = keeper ? n - 1 : n, shape = SHAPE[out] || SHAPE[5], beat = hoop ? 1.15 : kind === 'soccer' ? 1.5 : 1.9, turn = hoop ? 8 : 6, L = g.L, W = g.W;
  const side = k => half ? 0 : Math.floor(k / turn) % 2, goal = k => side(k) ? -1 : 1;                    // team with the ball, and the end it attacks
  const focus = t => { const v = swing(t, seed + 1, .19, .37) * W * .3; if (!hoop) return [swing(t, seed, .1, .23) * L * .34, v]; const k = t / beat / turn, i = Math.floor(k), a = goal(i * turn - 1), b = goal(i * turn); return [lerp(a, b, ease((k - i) * 3.2)) * L * .3, v * .5]; };
  const spot = (i, t) => {
    const team = i < n ? 0 : 1, j = i % n, F = focus(t), d = team ? -1 : 1;
    if (keeper && j === n - 1) return [-d * L * .47 + d * Math.max(0, F[0] * d) * .1, F[1] * .22 + swing(t, i, .6, 1.1) * .8];
    const p = shape[j], s = rnd(i, seed); let u, v;
    if (hoop) { const e = half ? 1 : Math.sign(F[0]) || 1; u = F[0] + e * L * (.02 - (j % 3) * .07) - e * (team === side(Math.floor(t / beat)) ? .9 : -.9); v = p[1] * W * 1.1 + (half ? team * 1.2 - .6 : 0) + swing(t, s * 9, .7, 1.3) * 1.3; }
    else { u = p[0] * L * d + F[0] * .62 + d * L * .06; v = p[1] * W * 1.15 + F[1] * .4; const dx = F[0] - u, dz = F[1] - v, pull = .5 * Math.exp(-(dx * dx + dz * dz) / (W * W * .09)); u += dx * pull; v += dz * pull; u += swing(t, s * 9, .5, .9) * 2.6; v += swing(t, s * 5 + 2, .45, .8) * 2.4; }
    return [clamp(u, -L * .49, L * .49), clamp(v, -W * .48, W * .48)];
  };
  const cache = new Map(), shot = k => hoop ? k % turn === turn - 1 : keeper && k % 24 === 23, holder = k => {
    if (cache.has(k)) return cache.get(k); if (cache.size > 60) cache.clear(); const team = side(k), t = k * beat, F = focus(t);
    if (keeper && k % 24 === 0 && k) { const who = side(k - 1) ? n - 1 : n * 2 - 1; cache.set(k, who); return who; }
    const near = shape.slice(0, out).map((_, j) => { const i = team * n + j, p = spot(i, t); return [Math.hypot(p[0] - F[0], p[1] - F[1]) + rnd(k, j, seed) * W * .22 + (j === Math.floor(rnd(k - 1, seed) * out) ? 9 : 0), i]; }).sort((a, b) => a[0] - b[0]); cache.set(k, near[0][1]); return near[0][1];
  };
  const hand = hoop ? 1 : kind === 'frisbee' ? 1.15 : .12;
  return {
    n: n * 2, spot, team: i => i < n ? 0 : 1, keeper: i => keeper && i % n === n - 1, scored: t => { const k = Math.floor(t / beat); return keeper && k % 24 === 0 && k > 0 && rnd(k, seed) < .45; },
    ball(t) {
      const k = Math.floor(t / beat), x = t / beat - k, a = spot(holder(k), Math.min(t, (k + .45) * beat)), b = shot(k) ? [goal(k) * L * (hoop ? .5 : .505), keeper ? (rnd(k, seed) - .5) * 6 : 0] : spot(holder(k + 1), (k + 1) * beat), f = clamp((x - .42) / .58, 0, 1), far = Math.hypot(b[0] - a[0], b[1] - a[1]);
      if (!f) return [a[0] + .4, a[1] + .25, hoop ? Math.abs(Math.cos(t * 7)) * .95 : hand];
      const top = shot(k) ? hoop ? 3.05 : rnd(k, seed) * 1.8 : hand, arc = hoop ? shot(k) ? 1.9 : .3 : kind === 'frisbee' ? far * .07 : far > 17 ? far * .13 : 0; return [lerp(a[0], b[0], f), lerp(a[1], b[1], f), lerp(hand, top, f) + 4 * arc * f * (1 - f)];
    },
  };
}

function rally(g, kind, seed, n) {               // tennis, pickleball and volleyball: the ball goes back and forth over a net
  const volley = kind === 'volleyball', beat = volley ? 1.05 : kind === 'tennis' ? 1.2 : .82, L = kind === 'pickleball' ? 13.4 : g.L, W = kind === 'pickleball' ? 6.1 : g.W, long = volley ? 15 : 11, rest = 3;
  const side = k => volley ? Math.floor(k / 3) % 2 : k % 2, who = k => side(k) * n + (volley ? (k % 3 === 1 ? 1 + Math.floor(k / 3) % (n - 1) : (Math.floor(k / 6) + (k % 3 ? 0 : 0)) % n) % n : Math.floor(rnd(k, seed) * n));
  const live = k => k % (long + rest) < long, home = i => { const d = i < n ? -1 : 1, j = i % n; return [d * L * (volley ? [.3, .22, .4][j] : kind === 'pickleball' ? .3 : n > 1 && j ? .28 : .46), n > 1 ? (j - (n - 1) / 2) * W * .5 : 0]; };
  const touch = k => { const d = side(k) ? 1 : -1, h = home(who(k)), r = rnd(k, seed, 1), q = rnd(k, seed, 2) - .5; return volley ? [d * L * [.32, .16, .09][k % 3] + d * r, h[1] * .6 + q * 2.4] : [d * L * (.34 + r * .16), n > 1 ? h[1] + q * W * .4 : q * W * .85]; };
  const high = k => volley ? [.75, 1.9, 2.45][k % 3] : .8;
  return {
    n: n * 2, team: i => i < n ? 0 : 1, keeper: () => 0, scored: () => 0,
    spot(i, t) { const k0 = Math.floor(t / beat), h = home(i), p = [h[0] + swing(t, i + seed, 1.1, 1.9) * .35, h[1] + swing(t, i + seed + 4, .9, 1.7) * .4]; for (let k = k0 - 1; k <= k0 + 2; k++) if (k >= 0 && live(k) && who(k) === i) { const q = touch(k), w = bump(t / beat - k); p[0] += (q[0] - h[0]) * w; p[1] += (q[1] - h[1]) * w; } return p; },
    ball(t) {
      const k = Math.floor(t / beat), x = t / beat - k; if (!live(k + 1) || !live(k)) { const m = k - k % (long + rest) + long + rest, h = home(who(m)); return [h[0] + .35, h[1] + .2, volley ? 1.1 : Math.abs(Math.cos(t * 5)) * .9]; }
      const a = touch(k), b = touch(k + 1), u = lerp(a[0], b[0], x), v = lerp(a[1], b[1], x); if (volley) return [u, v, lerp(high(k), high(k + 1), x) + [2.6, 2.4, .5][k % 3] * 4 * x * (1 - x)];
      const c = .74, up = kind === 'tennis' ? .95 : .75; return [u, v, x < c ? .8 * (1 - x / c) + up * 4 * (x / c) * (1 - x / c) + .05 : .05 + Math.sin((x - c) / (1 - c) * 1.6) * .75];
    },
  };
}

function diamond(g, kind, seed) {                // baseball and softball: pitch, hit, throw to first, run
  const q = g.L / Math.SQRT2, big = g.L > 20 ? 1 : .66, cyc = 13, D = [[g.W, 0], [-1.3, 0], [q + 1, q - 1.5], [1.75 * q, q * .42], [1.75 * q, -q * .42], [q + 1, 1.5 - q], [74 * big, 36 * big], [84 * big, 0], [74 * big, -36 * big]];
  const play = c => { const hit = rnd(c, seed) < .72, f = 2 + Math.floor(rnd(c, seed, 1) * 7), p = D[f], r = f < 6 ? 3 : 9; return { hit, f, at: [p[0] + (rnd(c, seed, 2) - .5) * r, p[1] + (rnd(c, seed, 3) - .5) * r], fly: f > 5 ? 2.6 : 1.1 }; }, first = [q, -q], bench = i => [3 + (i - 9) * 1.1, 9 * big + 3];
  return {
    n: 14, team: i => i < 9 ? 0 : 1, keeper: () => 0, scored: () => 0,
    spot(i, t) {
      const c = Math.floor(t / cyc), x = t - c * cyc, p = play(c), h = 3 + p.fly;
      if (i < 9) { const b = D[i], s = [b[0] + swing(t, i, .3, .5) * .5, b[1] + swing(t, i + 5, .3, .6) * .5]; if (!p.hit || x < 3) return s; const w = i === p.f ? ease((x - 3) / p.fly) * (1 - ease((x - h - 1.8) / 3)) : 0, k = i === 5 && p.f !== 5 ? ease((x - 3) / 1.4) * (1 - ease((x - h - 2.6) / 2)) : 0; return [s[0] + (p.at[0] - s[0]) * w + (first[0] - s[0]) * k, s[1] + (p.at[1] - s[1]) * w + (first[1] - s[1]) * k]; }
      const up = 9 + c % 5, was = 9 + (c + 4) % 5, box = [.2, .95], b = bench(i);
      if (i === up) { if (x < 1.4) return [lerp(b[0], box[0], ease(x / 1.4)), lerp(b[1], box[1], ease(x / 1.4))]; if (!p.hit || x < 3.2) return x > 9 ? [lerp(box[0], b[0], ease((x - 9) / 3)), lerp(box[1], b[1], ease((x - 9) / 3))] : box; const r = clamp((x - 3.2) / (g.L / 6.2), 0, 1); return [lerp(box[0], first[0] + .6, r), lerp(box[1], first[1] - .6, r)]; }
      if (i === was && play(c - 1).hit && x < 7) return [lerp(first[0], b[0], ease(x / 7)), lerp(first[1] - 1, b[1], ease(x / 7))]; return b;
    },
    ball(t) {
      const c = Math.floor(t / cyc), x = t - c * cyc, p = play(c), hold = 3 + p.fly + .7, go = (a, b, s, len, h0, h1, arc) => { const f = clamp((x - s) / len, 0, 1); return [lerp(a[0], b[0], f), lerp(a[1], b[1], f), lerp(h0, h1, f) + 4 * arc * f * (1 - f)]; };
      if (x < 2.4) return [g.W - .3, .3, 1.1]; if (x < 3) return go([g.W - .5, 0], [0, 0], 2.4, .6, 1.7, .9, .15); if (!p.hit) return x < 5 ? [-1, 0, .7] : go([-1, 0], [g.W, 0], 5, 1.3, 1.2, 1.2, 1); if (x < hold) return go([0, 0], p.at, 3, p.fly, .9, p.f > 5 ? 1.6 : .3, p.f > 5 ? 11 * big : .5);
      const thr = p.f > 5 ? 1.9 : .9; if (x < hold + thr + .5) return go(p.at, first, hold, thr, 1.6, 1.3, p.f > 5 ? 3 : .6); return go(first, [g.W, 0], hold + thr + .5, 1.2, 1.5, 1.2, 1.2);
    },
  };
}

// ---------------------------------------------------------------- players on the ground
const MAX = 1400, SEEN = 3000, up = new THREE.Vector3(0, 1, 0), m = new THREE.Matrix4(), q = new THREE.Quaternion(), v = new THREE.Vector3(), size = new THREE.Vector3(), near = figure(false), far = figure(true), each = k => new THREE.InstancedBufferAttribute(new Float32Array(MAX * k), k).setUsage(THREE.DynamicDrawUsage), look = each(4), gait = each(2);
for (const g of [near, far]) { g.setAttribute('look', look); g.setAttribute('gait', gait); }
const people = new THREE.InstancedMesh(near, cloth(false, uni.night), MAX); people.customDepthMaterial = cloth(true, uni.night); people.frustumCulled = false; people.castShadow = true; people.setColorAt(0, new THREE.Color()); people.count = 0;
const balls = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 8, 6), new THREE.MeshStandardMaterial({ roughness: .6, emissive: '#fff', emissiveIntensity: 0 }), 90); balls.frustumCulled = false; balls.castShadow = true; balls.setColorAt(0, new THREE.Color()); balls.count = 0;
const CLOSE = 120, FACE = 34, face = closeUp(), own = k => new THREE.InstancedBufferAttribute(new Float32Array(CLOSE * k), k).setUsage(THREE.DynamicDrawUsage); face.setAttribute('look', own(4)); face.setAttribute('gait', own(2));   // the detailed figure, for anyone right by the camera
const closer = new THREE.InstancedMesh(face, people.material, CLOSE); closer.customDepthMaterial = people.customDepthMaterial; closer.frustumCulled = false; closer.castShadow = true; closer.setColorAt(0, new THREE.Color()); closer.count = 0;
scene.add(people, closer, balls);
const C = l => l.map(c => new THREE.Color(c)), TEES = C(['#2f4f73', '#8d2f2b', '#4f6a58', '#c5cacc', '#b9a37c', '#d9893a', '#e9ebea', '#6b4f7a', '#3f7d86', '#33393d']), PAIRS = C(['#2c5f9e', '#e8e8e4', '#b5382f', '#2d3136', '#d98a2b', '#2f6a4a']), HEARTS = C(['#17233c', '#f0eee6', '#d9702b', '#3e9a63', '#e6d23f']), BALL = Object.fromEntries(Object.entries({ soccer: [.11, '#fbfbf7'], frisbee: [.14, '#ffffff'], basketball: [.12, '#c9682c'], tennis: [.05, '#dcf05a'], pickleball: [.05, '#e6f25c'], volleyball: [.11, '#f7f0d2'], baseball: [.05, '#ffffff'], softball: [.06, '#e2ee5e'] }).map(([k, [r, c]]) => [k, [r, new THREE.Color(c)]]));
const make = kind => /soccer|frisbee|basketball/.test(kind) ? invade : /ball$/.test(kind) && /base|soft/.test(kind) ? diamond : rally;
const about = (k, bag = 0) => [Math.floor(rnd(k, 1) * 6), Math.floor(rnd(k, 2) * 5), Math.floor(rnd(k, 3) * 6), (rnd(k, 4) < .4 ? 2 : 0) + (rnd(k, 5) < bag ? 1 : 0)];
function start(o) {                              // people for one pickup game, plus a few watching
  const { g, kind, slot } = o, seed = g.i * 13 + slot * 7 + VISIT % 97, two = g.id.startsWith('tennis') ? rnd(seed, 8) < (kind === 'tennis' ? .4 : .85) ? 2 : 1 : g.n, play = make(kind)(g, kind, seed, two), pair = Math.floor(rnd(seed, 1) * 3) * 2, wide = g.ball ? 0 : g.W / 2;
  const P = Array.from({ length: play.n }, (_, i) => ({ shirt: g.ball && i > 8 || play.n > 5 && !g.ball ? PAIRS[pair + play.team(i)].clone().lerp(TEES[(i * 3 + slot) % 10], .18) : g.ball ? PAIRS[pair] : TEES[Math.floor(rnd(seed, i, 2) * 10)], look: about(seed * 31 + i), tall: .93 + rnd(seed, i, 3) * .14, step: 0, h: rnd(i, seed) * 6 }));
  const see = Array.from({ length: Math.floor(rnd(seed, 6) * (g.lit || g.ball ? 9 : 5)) }, (_, i) => { const u = g.ball ? 4 + i * 1.7 : (rnd(seed, i, 7) - .5) * Math.min(g.L, 40), w = g.ball ? -(11 + u * .9 + rnd(i, seed) * 2) : (wide + 2.2 + rnd(i, seed)) * (rnd(seed, 9) < .5 ? 1 : -1), p = on(g, u, w); return { x: p[0], z: p[1], h: Math.atan2(g.z - p[1], g.x - p[0]) + (rnd(i, 4) - .5) * .7, shirt: TEES[Math.floor(rnd(seed, i, 5) * 10)], look: about(seed * 17 + i, .3), tall: .93 + rnd(i, seed) * .14 }; });
  return { ...o, play, P, see, y: (x, z) => T.h(x, z) + .3, place: (a, b) => on(g, a, b), t0: rnd(seed, 3) * 400 };
}

// ---------------------------------------------------------------- game day
const KICK = 19, ground = id => id === 'cass' ? { place: (u, w) => onPitch(u, w), L: SITE.L, W: SITE.W, y: () => SITE.y + .08 } : { place: (u, w) => on(FIELDS[0], u, w), L: 106, W: 62, y: (x, z) => T.h(x, z) + .3 };
export const fullness = h => h < 17.4 ? 0 : h < 19.1 ? .04 + .95 * ramp(h, 17.5, 19.05) : h < 20.95 ? h > 19.83 && h < 20.08 ? .82 : 1 : h < 21.8 ? 1 - ramp(h, 20.95, 21.65) : 0;
const onField = h => h >= 18.2 && h < 18.88 ? 'warm' : h >= KICK - .02 && h < 19.82 || h >= 20.08 && h < 20.93 ? 'play' : h >= 20.93 && h < 21.1 ? 'thanks' : null;
let match = null;
function bigGame(id) {
  const G = ground(id), play = invade({ L: G.L, W: G.W }, 'soccer', 5, 11), P = Array.from({ length: 25 }, (_, i) => ({ shirt: HEARTS[i > 21 ? 4 : play.keeper(i) ? 2 + play.team(i) : play.team(i)], look: [i > 21 || play.team(i) === 0 ? 1 : 4, Math.floor(rnd(i, 2) * 5), Math.floor(rnd(i, 3) * 6), i % 3 ? 0 : 2], tall: .97 + rnd(i, 3) * .1, step: 0, h: 0 }));
  const subs = Array.from({ length: 20 }, (_, i) => { const u = (i < 10 ? -1 : 1) * (6 + (i % 10) * 1.05), p = G.place(u, -(G.W / 2 + 2.3)), f = G.place(u, 0); return { x: p[0], z: p[1], h: Math.atan2(f[1] - p[1], f[0] - p[0]), shirt: HEARTS[i < 10 ? 0 : 1], look: about(i + 900), tall: 1 }; });
  return { id, ...G, play, P, subs, warm(i, t) { const s = i < 11 ? -1 : 1, a = (i % 11) / 11 * TAU + t * .12; return [s * G.L * .24 + Math.cos(a) * (8 + Math.sin(t * .8 + i) * 2), Math.sin(a) * (10 + Math.cos(t * .7 + i * 2) * 2)]; }, staff(i, t) { const b = play.ball(t - .8); return i === 22 ? [b[0] * .85 - 6, b[1] * .7 + 7] : [clamp(b[0], i === 23 ? 0 : -G.L / 2, i === 23 ? G.L / 2 : 0), (i === 23 ? 1 : -1) * (G.W / 2 + .8)]; } };
}

// Fans in the seats: one simple shape each, thousands in a single drawing call. A seat's place never changes, only how many are filled.
const fanShape = () => { const b = (x, y, z, w, h, d, part) => { const g = new THREE.BoxGeometry(w, h, d).toNonIndexed().translate(x, y, z); g.deleteAttribute('uv'); g.setAttribute('part', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count).fill(part), 1)); return g; }, L = [b(.16, .24, 0, .34, .46, .34, 2), b(-.02, .72, 0, .26, .54, .44, 0), b(0, 1.13, 0, .2, .26, .19, 1)], n = L.reduce((s, g) => s + g.attributes.position.count, 0), g = new THREE.BufferGeometry(); for (const [k, w] of [['position', 3], ['normal', 3], ['part', 1]]) { const a = new Float32Array(n * w); let o = 0; for (const p of L) { a.set(p.attributes[k].array, o); o += p.attributes[k].array.length; } g.setAttribute(k, new THREE.BufferAttribute(a, w)); } return g; };
const pulse = { time: { value: 0 }, cheer: { value: 0 }, glow: { value: 0 } };
const fanCloth = new THREE.MeshLambertMaterial(); fanCloth.onBeforeCompile = s => {
  Object.assign(s.uniforms, pulse); s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
    attribute float part; attribute vec2 fan; uniform float time, cheer;`).replace('#include <begin_vertex>', `float upright = max(fan.x, step(fan.y, cheer)); vec3 transformed = position;
    if (part == 2.) { transformed.x = mix(position.x, position.x * .5 - .04, upright); transformed.y *= 1. + upright * .8; } else transformed.y += upright * .38;
    transformed.y += (fan.x * .05 + cheer * upright * .16) * abs(sin(time * (5. + fan.y * 2.) + fan.y * 40.)); if (part != 2.) transformed.z += sin(time * .9 + fan.y * 60.) * .035;`)
    .replace('#include <color_vertex>', `#include <color_vertex>
    if (part == 1.) vColor.rgb = mix(vec3(.72,.46,.3), vec3(.16,.085,.05), fract(fan.y * 7.3) * fract(fan.y * 3.1)); else if (part == 2.) vColor.rgb = mix(vec3(.02,.03,.06), vec3(.09,.08,.07), fract(fan.y * 11.));`);
  s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float glow;').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += vColor.rgb * glow;');
};
const FAN = C(['#17233c', '#17233c', '#1f2f50', '#e9e6dc', '#c9cdd0', '#2f6a4a', '#8d2f2b', '#c4833f', '#5d6b78', '#3a3f45', '#d8d3c4', '#4d7ea8']);
function seatFans(list, standing) {
  const N = list.length, order = list.map((_, i) => i).sort((a, b) => rnd(a, 77) - rnd(b, 77)), mesh = new THREE.InstancedMesh(fanShape(), fanCloth, N), fan = new Float32Array(N * 2);
  order.forEach((i, n) => { const [x, y, z, h] = list[i], r = rnd(i, 5), st = standing || r < .04 ? 1 : 0; v.set(x + (rnd(i, 6) - .5) * .12, y, z + (rnd(i, 7) - .5) * .12); q.setFromAxisAngle(up, -h + (rnd(i, 8) - .5) * .5); size.setScalar(.92 + rnd(i, 9) * .16); mesh.setMatrixAt(n, m.compose(v, q, size)); mesh.setColorAt(n, FAN[Math.floor(rnd(i, 10) * (standing ? 5 : FAN.length))]); fan[n * 2] = st; fan[n * 2 + 1] = rnd(i, 11); });
  mesh.geometry.setAttribute('fan', new THREE.InstancedBufferAttribute(fan, 2)); mesh.computeBoundingSphere(); mesh.receiveShadow = !small; mesh.count = 0; mesh.all = N; scene.add(mesh); return mesh;
}
const bleachers = () => data.stands.flatMap(([r, lo, hi, rows]) => { const P = [0, 1, 2, 3].map(i => [r[i * 2] / 10, r[i * 2 + 1] / 10]), [a0, a1, b1, b0] = P, len = Math.hypot(a1[0] - a0[0], a1[1] - a0[1]), h = Math.atan2(a0[1] - b0[1], a0[0] - b0[0]), out = []; for (let k = 0; k < rows; k++) for (let s = .4; s < len - .3; s += .455) { if (s % 12.5 < 1.1) continue; const t = (k + .45) / rows, f = s / len, x = lerp(lerp(a0[0], b0[0], t), lerp(a1[0], b1[0], t), f), z = lerp(lerp(a0[1], b0[1], t), lerp(a1[1], b1[1], t), f); out.push([x, lo / 100 + (hi - lo) / 100 * k / (rows - 1), z, h]); } return out; });
const fans = {}, FANS = { fitz: 6240, cass: 10000 };
const crowdFor = id => fans[id] ??= id === 'fitz' ? [seatFans(bleachers())] : [seatFans(stadium().seats), seatFans(stadium().stand, true)];

// People walking in and out: they follow a few paths, more of them when it is busy.
const WAYS = { cass: [[[92, 106], [79, 92], [70, 76], [62, 58], [54, 49], [20, 49]], [[79, 92], [66, 70], [57, 52], [-10, 49], [-46, 49]], [[128, -12], [104, -36], [97, -44], [70, -44], [58, -36]], [[128, -12], [104, -42], [70, -45], [44, -53], [0, -53], [-40, -53]], [[-86, 48], [-70, 34], [-62, 29], [-57, 20]]].map(l => l.map(p => onPitch(...p))),
  fitz: data.stands.flatMap(([r]) => { const [a0, a1, b1, b0] = [0, 1, 2, 3].map(i => [r[i * 2] / 10, r[i * 2 + 1] / 10]), n = [(a0[0] - b0[0]), (a0[1] - b0[1])], l = Math.hypot(...n), f = (p, d) => [p[0] + n[0] / l * d, p[1] + n[1] / l * d], u = [(a1[0] - a0[0]) / 96, (a1[1] - a0[1]) / 96]; return [[f([a0[0] - u[0] * 14, a0[1] - u[1] * 14], 1.8), f(a0, 1.8), f(a1, 1.8)], [f([a1[0] + u[0] * 14, a1[1] + u[1] * 14], 2.8), f(a1, 2.8), f(a0, 2.8)]]; }) };
const long = p => p.reduce((s, a, i) => i ? s + Math.hypot(a[0] - p[i - 1][0], a[1] - p[i - 1][1]) : 0, 0);
const follow = (P, s) => { for (let k = 1; k < P.length; k++) { const a = P[k - 1], b = P[k], d = Math.hypot(b[0] - a[0], b[1] - a[1]); if (s <= d || k === P.length - 1) { const f = Math.min(1, s / d); return [lerp(a[0], b[0], f), lerp(a[1], b[1], f), Math.atan2(b[1] - a[1], b[0] - a[0])]; } s -= d; } };

// ---------------------------------------------------------------- lights
// Deering Oaks has a ring of lamps on a pole in the middle of the sand (21.5 m in the 2020 scan) and a second pole by the basketball courts (its height is a guess).
const poles = new Mesh3(), heads = new Mesh3(), W = rgb('#fff6dc'), GREY = rgb('#8f989b');
{ const [x, z] = [-774.6, -210.9], y = T.h(x, z); bar(poles, [x, y, z], [x, y + 21.5, z], .22, GREY); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU, c = Math.cos(a), s = Math.sin(a), X = x + c * 1.15, Z = z + s * 1.15; bar(poles, [x, y + 21.2, z], [X, y + 21.2, Z], .06, GREY); quad(heads, [[X - s * .32, y + 20.8, Z + c * .32], [X + s * .32, y + 20.8, Z - c * .32], [X + s * .32 + c * .3, y + 21.4, Z - c * .32 + s * .3], [X - s * .32 + c * .3, y + 21.4, Z + c * .32 + s * .3]], [c, -.6, s], W); } }
{ const [x, z] = [-796.6, -208.4], y = T.h(x, z); bar(poles, [x, y, z], [x, y + 18, z], .2, GREY); for (let i = 0; i < 5; i++) { const k = (i - 2) * .75, X = x - .5 + .42 * k, Z = z + .9 * k; quad(heads, [[X, y + 17.2, Z - .3], [X, y + 17.2, Z + .3], [X - .25, y + 17.9, Z + .3], [X - .25, y + 17.9, Z - .3]], [-1, -.5, 0], W); } }
const headLight = new THREE.MeshBasicMaterial({ vertexColors: true, side: 2 }), wood = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .8, side: 2 });
scene.add(new THREE.Mesh(poles.build(), wood), new THREE.Mesh(heads.build(), headLight));
const nets = new Mesh3(); for (const g of FIELDS) if (g.late) { const a = on(g, 0, -4.6), b = on(g, 0, 4.6), y = T.h(g.x, g.z) + .2; for (const p of [a, b]) bar(nets, [p[0], y - .2, p[1]], [p[0], y + 2.45, p[1]], .06, GREY); for (const [y0, y1] of [[1.5, 1.56], [2.36, 2.43], [1.78, 1.8], [2.07, 2.09]]) quad(nets, [[a[0], y + y0, a[1]], [b[0], y + y0, b[1]], [b[0], y + y1, b[1]], [a[0], y + y1, a[1]]], [g.c, 0, g.s], rgb('#f3f1e8')); for (const [p, r] of [[[-8, -4], [8, -4]], [[-8, 4], [8, 4]], [[-8, -4], [-8, 4]], [[8, -4], [8, 4]]].map(l => l.map(e => on(g, ...e)))) bar(nets, [p[0], y + .13, p[1]], [r[0], y + .13, r[1]], .03, rgb('#3c6fb0')); }
const netMesh = new THREE.Mesh(nets.build(), wood); scene.add(netMesh);
const SAND = [[-795.6, -219.1], [-787.3, -203.2], [-781.8, -192.8], [-773.5, -191.7], [-757.6, -200.7], [-755.1, -207.4], [-757, -211.5], [-766.9, -232.5]];   // from data/fields.json
const pools = new Map(), wash = g => { const key = g.late ? 'sand' : g; if (pools.has(key)) return pools.get(key); const b = new Mesh3(), e = 6, r = g.late ? SAND : [[-g.L / 2 - e, -g.W / 2 - e], [g.L / 2 + e, -g.W / 2 - e], [g.L / 2 + e, g.W / 2 + e], [-g.L / 2 - e, g.W / 2 + e]].map(p => on(g, ...p)); lay(b, r, .5, rgb(g.late ? '#ffe2ab' : g.id === 'fitz' ? '#bfe6b0' : '#dff0dc'), T); const M = new THREE.Mesh(b.build(), new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -6 })); scene.add(M); pools.set(key, M); return M; };

// ---------------------------------------------------------------- every frame
let t = 0, games = [], key = '', n = 0, nb = 0, cheer = 0, was = null;
export const now = () => games.map(o => ({ sport: o.kind, field: o.g.id, x: o.g.x, z: o.g.z }));
export const count = () => ({ people: people.count + closer.count, fans: Object.values(fans).flat().reduce((s, f) => s + (f.visible ? f.count : 0), 0), games: games.length });
function person(p, x, y, z, h, big, phase, amount) {
  v.set(x, y, z); const by = closer.count < CLOSE && v.distanceToSquared(cam.position) < FACE * FACE, o = by ? closer : people; if (!by && n >= MAX) return; const i = by ? closer.count++ : n++, a = o.geometry.attributes;
  q.setFromAxisAngle(up, -h); size.setScalar(big * p.tall); o.setMatrixAt(i, m.compose(v, q, size)); o.setColorAt(i, p.shirt); a.look.set(p.look, i * 4); a.gait.setXY(i, phase, amount);
}
function runner(p, a, b, ball, o, big, dt) {     // a is now, b is a moment later: the difference gives the speed and which way to face
  const A = o.place(a[0], a[1]), B = o.place(b[0], b[1]), dx = B[0] - A[0], dz = B[1] - A[1], sp = Math.hypot(dx, dz) / .12, to = o.place(ball[0], ball[1]), want = sp > .9 ? Math.atan2(dz, dx) : Math.atan2(to[1] - A[1], to[0] - A[0]); p.h += (((want - p.h) % TAU + TAU * 1.5) % TAU - Math.PI) * Math.min(1, dt * 7); p.step = (p.step + Math.min(sp, 8) * dt / (1.2 + sp * .16) * TAU / 1.25) % TAU; person(p, A[0], o.y(A[0], A[1]), A[1], p.h, big, p.step, sp < .35 ? 0 : Math.min(1.7, .45 + sp * .24));
}
function kick(kind, b, o, big) { if (nb >= 90) return; const [r, c] = BALL[kind], p = o.place(b[0], b[1]), s = r * Math.max(1.25, big * 1.7); v.set(p[0], o.y(p[0], p[1]) + b[2] * (1 + (big - 1) * .6) + s, p[1]); q.identity(); size.set(s, kind === 'frisbee' ? s * .25 : s, s); balls.setMatrixAt(nb, m.compose(v, q, size)); balls.setColorAt(nb++, c); }

export function sportsFrame(dt, dist) {
  if (S.live) t += dt; pulse.time.value = t; const dark = uni.night.value, home = hooks.game?.() || null, arena = stadium(), id = home === 'cass' && !arena ? null : home, h = S.hour < 5 ? S.hour + 24 : S.hour, seen = /model|traffic|parking/.test(S.mode) && dist < SEEN;
  const k = `${Math.floor(S.hour * 6)},${S.season},${S.weekend},${dark > .55},${home}`; if (k !== key) { key = k; const next = playing(S.hour); games = next.map(o => games.find(g => g.g === o.g && g.kind === o.kind && g.slot === o.slot) || start(o)); }
  n = nb = closer.count = 0; const eye = S.foot ? cam.position : ctl.target, big = clamp(dist / 170, 1, 2.2);
  if (seen) for (const o of games) {
    if (Math.hypot(o.g.x - eye.x, o.g.z - eye.z) > dist * 2.2 + 300) continue; const tt = t + o.t0, ball = o.play.ball(tt); o.P.forEach((p, i) => runner(p, o.play.spot(i, tt), o.play.spot(i, tt + .12), ball, o, big, dt)); for (const p of o.see) person(p, p.x, o.y(p.x, p.z), p.z, p.h, big, 0, 0); kick(o.kind, ball, o, big);
  }
  // game day
  if (id !== was) { was = id; match = id ? bigGame(id) : null; cheer = 0; }
  const fill = id ? fullness(h) : 0, stage = id && onField(h); cheer = Math.max(0, cheer - dt * .16); if (stage === 'play' && match.play.scored(t)) cheer = 1; if (stage === 'thanks') cheer = Math.max(cheer, .45); pulse.cheer.value = stage ? Math.min(1, cheer * 1.6) : 0; pulse.glow.value = lerp(.05, .5, dark);
  if (seen && match) {
    if (stage === 'play') { const ball = match.play.ball(t); match.P.forEach((p, i) => { const f = i > 21 ? match.staff : match.play.spot; runner(p, f(i, t), f(i, t + .12), ball, match, big, dt); }); kick('soccer', ball, match, big); }
    if (stage === 'warm') { match.P.slice(0, 22).forEach((p, i) => runner(p, match.warm(i, t), match.warm(i, t + .12), [Math.sign(i - 10.5) * match.L * .24, 0], match, big, dt)); for (let i = 0; i < 6; i++) { const s = i < 3 ? 0 : 11, k = Math.floor(t / 1.4 + i * .3), x = t / 1.4 + i * .3 - k, a = match.warm(s + (k * 5 + i * 3) % 11, t), b = match.warm(s + (k * 5 + 5 + i * 3) % 11, t); kick('soccer', [lerp(a[0], b[0], x), lerp(a[1], b[1], x), .1], match, big); } }
    if (stage === 'thanks') match.P.slice(0, 22).forEach((p, i) => { const s = i < 11 ? -1 : 1, q = [s * 8 + (i % 11 - 5) * 1.6, match.W * .3 + Math.sin(t * .3 + i) * .6]; runner(p, q, q, [q[0], match.W], match, big, dt); });
    if (stage) for (const p of match.subs) person(p, p.x, match.y(p.x, p.z), p.z, p.h, big, 0, 0);
    const flow = h < KICK + .1 ? ramp(h, 17.4, 18.3) * (1 - ramp(h, 18.95, 19.1)) : h > 20.9 ? ramp(h, 20.9, 21) * (1 - ramp(h, 21.6, 21.95)) : h > 19.8 && h < 20.1 ? .35 : .04, each = Math.round((id === 'cass' ? 150 : 95) * flow * (small || S.lite ? .5 : 1)), back = h > 20;
    WAYS[id].forEach((P, w) => { const len = long(P); for (let i = 0; i < each; i++) { const s = (rnd(i, w) * len + t * 1.3 * (.85 + rnd(i, w, 3) * .3)) % len, f = follow(P, back ? len - s : s), o = (rnd(i, w, 5) - .5) * 3, x = f[0] - Math.sin(f[2]) * o, z = f[1] + Math.cos(f[2]) * o; person({ shirt: FAN[(i * 7 + w) % FAN.length], look: about(i + w * 200), tall: .93 + rnd(i, 2) * .14 }, x, id === 'cass' ? Math.max(SITE.y, T.h(x, z) + .4) : T.h(x, z) + .3, z, back ? f[2] + Math.PI : f[2], big, s / 1.45 * TAU, 1); } });
  }
  for (const f in fans) for (const x of fans[f]) x.visible = false;
  if (fill && seen) { const list = crowdFor(id), all = list.reduce((s, f) => s + f.all, 0), share = Math.min(1, FANS[id] / all) * fill * (small ? .5 : S.lite ? .6 : 1); for (const f of list) { f.count = Math.round(f.all * share); f.visible = true; } }
  if (closer.count) for (const b of [closer.instanceMatrix, closer.instanceColor, face.attributes.look, face.attributes.gait]) b.needsUpdate = true;
  people.geometry = dist > 160 ? far : near; people.count = n; balls.count = nb; if (n) { people.instanceMatrix.needsUpdate = people.instanceColor.needsUpdate = look.needsUpdate = gait.needsUpdate = true; } if (nb) balls.instanceMatrix.needsUpdate = balls.instanceColor.needsUpdate = true; balls.material.emissiveIntensity = dark * .5; people.castShadow = dist < 900;
  // lights
  const lit = dark > .3; arena?.light(dark, id === 'cass' && fill > 0); const oaks = lit && games.some(o => o.g.late || o.g.lit === 23.4); headLight.color.setScalar(oaks ? 3 : .55); netMesh.visible = S.season !== 'winter' && dist < 1800;
  for (const [, p] of pools) p.visible = false; if (lit && seen) { for (const o of games) if (o.g.lit) { const p = wash(o.g); p.visible = true; p.material.opacity = dark * (o.g.id === 'fitz' ? .16 : .3); } if (id === 'fitz' && fill) { const p = wash(FIELDS[0]); p.visible = true; p.material.opacity = dark * .24; } }
}

// "Go to… a pickup game" in the places menu, a different one each time
let nextUp = 0;
export function findGame() { if (!games.length) { setTime(18); playing(18); key = ''; sportsFrame(0, 500); } const o = games[nextUp++ % games.length]; if (!/model|traffic|parking/.test(S.mode)) setMode('model'); goTo([[o.g.ball ? on(o.g, o.g.L, 0)[0] : o.g.x, 0, o.g.ball ? on(o.g, o.g.L, 0)[1] : o.g.z], o.g.ball ? 130 : clamp(o.g.L * 1.7, 75, 150), .95, ctl.getAzimuthalAngle()]); return o; }
$('#place').addEventListener('change', e => { if (e.target.value === 'A pickup game') findGame(); }, true);
export function watch(id) { if (!onField(S.hour)) setTime(KICK + .4); setMode('model'); const G = ground(id), c = G.place(0, 0); goTo([[c[0], 0, c[1]], small ? 230 : 190, .98, id === 'cass' ? -1.9 : 2.35]); }
