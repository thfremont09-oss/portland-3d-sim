// Real streets and corners, from data/streets.json (made by scripts/streets.py): pavement, sidewalks, paint, signals, flashers, stop signs.
import * as THREE from 'three';
import { Mesh3, rgb } from './city.js';
import { lay, stripe, bar, quad, block } from './draw.js';

const C = Object.fromEntries(Object.entries({ road: '#777c7e', cobble: '#85796d', brick: '#7c5143', concrete: '#bdb9ae', tar: '#8f9293', curb: '#aaa9a3', white: '#eceae2', yellow: '#dfb33a', green: '#4f9a68', pole: '#59636a', dark: '#1d2427', post: '#8d9498', sign: '#d5dd2a', amber: '#8a5a14', back: '#9aa1a4' }).map(([k, v]) => [k, rgb(v)]));
const WALK = [C.brick, C.concrete, C.tar, C.cobble], ROAD = .36, SIDE = .5, PAINT = .42, RED = new THREE.Color('#ff3b2f'), AMBER = new THREE.Color('#ffb020'), GREEN = new THREE.Color('#2fe08a'), OFF = new THREE.Color('#2a2f31'), GO = new THREE.Color('#f4f7f2'), WAIT = new THREE.Color('#ff7a1f');
const two = r => { const o = []; for (let i = 0; i < r.length; i += 2) o.push([r[i] / 10, r[i + 1] / 10]); return o; }, deg = a => a * Math.PI / 180;

// Arrow shapes in metres: x to the right, y in the direction of travel.
const S_ = [[[-.1, -1.5], [.1, -1.5], [.1, .6], [-.1, .6]], [[-.4, .6], [.4, .6], [0, 1.6]]], side = k => [[[-.1, -1.5], [.1, -1.5], [.1, .55], [-.1, .55]], [[.1 * -k, .35], [.75 * k, .35], [.75 * k, .55], [.1 * -k, .55]], [[.75 * k, 0], [.75 * k, .9], [1.5 * k, .45]]], bike = [[[-.5, -.9], [-.1, -.9], [-.1, -.5], [-.5, -.5]], [[.1, .1], [.5, .1], [.5, .5], [.1, .5]], [[-.35, -.6], [-.2, -.7], [.35, .25], [.2, .35]]], chev = [[[-.5, .9], [0, 1.4], [0, 1.65], [-.5, 1.15]], [[.5, .9], [0, 1.4], [0, 1.65], [.5, 1.15]]];
const GLYPH = [side(-1), S_, side(1), [...S_, ...side(-1)], [...S_, ...side(1)], [...side(-1), ...side(1)], [...S_, ...side(-1), ...side(1)], bike, [...bike, ...chev], S_];

function plate(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }
const octagon = (g, r, w) => { g.beginPath(); for (let k = 0; k < 8; k++) g.lineTo(w / 2 + Math.cos(deg(22.5 + k * 45)) * r, w / 2 + Math.sin(deg(22.5 + k * 45)) * r); g.closePath(); g.fill(); };

export function makeCorners(d, T, small) {
  const ground = new Mesh3(), walks = new Mesh3(), paint = new Mesh3(), things = new Mesh3(), tile = small ? 18 : 9, group = new THREE.Group(), std = o => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .93, ...o });
  d.road.forEach(([k, r]) => lay(ground, two(r), ROAD, k ? C.cobble : C.road, T, tile));
  const raised = (ring, col) => { const P = two(ring); lay(walks, P, SIDE, col, T, tile); let A = 0; P.forEach((a, i) => { const b = P[(i + 1) % P.length]; A += a[0] * b[1] - b[0] * a[1]; }); P.forEach((a, i) => { let b = P[(i + 1) % P.length]; if (A < 0) [a, b] = [b, a]; const L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L < .2) return; const ya = T.h(...a), yb = T.h(...b); quad(walks, [[a[0], ya + .2, a[1]], [b[0], yb + .2, b[1]], [b[0], yb + SIDE, b[1]], [a[0], ya + SIDE, a[1]]], [(b[1] - a[1]) / L, 0, -(b[0] - a[0]) / L], C.curb); }); };
  d.walk.forEach(([k, r]) => raised(r, WALK[k])); d.median.forEach(r => raised(r, C.concrete));
  for (const [s, w, r] of d.lines) { const P = two(r), W = w / 100; if (s === 2) { for (const k of [-.12, .12]) stripe(paint, P.map((p, i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [p[0] - (b[1] - a[1]) / l * k, p[1] + (b[0] - a[0]) / l * k]; }), W, PAINT, C.yellow, T); } else stripe(paint, P, W, PAINT, s === 3 || s === 4 ? C.yellow : s === 5 ? C.green : C.white, T, s === 1 || s === 4 ? 3 : s === 5 ? 1.2 : 0, s === 1 || s === 4 ? 6 : s === 5 ? 1.2 : 0); }
  for (const r of d.cross) {                     // crosswalks: wide bars, laid in the direction cars drive
    const P = two(r); let at = .5; for (let i = 1; i < P.length; i++) { const a = P[i - 1], b = P[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / L, uz = (b[1] - a[1]) / L; for (; at < L - .2; at += 1.2) { const x = a[0] + ux * at, z = a[1] + uz * at; stripe(paint, [[x - uz * 1.2, z + ux * 1.2], [x + uz * 1.2, z - ux * 1.2]], .6, PAINT, C.white, T); } at -= L; }
  }
  d.bars.forEach(r => stripe(paint, two(r), .5, PAINT, C.white, T));
  for (const [k, x10, z10, az] of d.arrows) { const x = x10 / 10, z = z10 / 10, s = Math.sin(deg(az)), c = Math.cos(deg(az)), y = T.h(x, z) + PAINT + .01; for (const G of GLYPH[k]) { const at = paint.count; G.forEach(([u, v]) => { const X = x + u * c + v * s, Z = z + u * s - v * c; paint.v(X, T.h(X, Z) + PAINT + .01, Z, 0, 1, 0, C.white); }); const up = (G[1][0] - G[0][0]) * (G[2][1] - G[0][1]) - (G[1][1] - G[0][1]) * (G[2][0] - G[0][0]) > 0; for (let i = 2; i < G.length; i++) up ? paint.tri(at, at + i - 1, at + i) : paint.tri(at, at + i, at + i - 1); } }
  const add = (m, mat, cast) => { const o = new THREE.Mesh(m.build(), mat); o.receiveShadow = true; o.castShadow = !!cast; o.matrixAutoUpdate = false; group.add(o); return o; };
  const roads = add(ground, std()), sidewalks = add(walks, std()), marks = add(paint, std({ polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 }));

  // signals: a pole, an arm out to the furthest light, and a three-lamp head on each spot the city mapped
  const arms = new Map(), reach = new Set(), heads = [], foot = p => T.h(p[0], p[1]) + .4;
  for (const [x, z, turn, arc, node, px, pz, arm] of d.heads) { const p = [x / 10, z / 10], q = [px / 10, pz / 10], y = foot(q) + (arm ? 5.4 : 3.5); heads.push({ p, turn: deg(turn), arc, node, y }); if (arm) { const a = Math.round(Math.atan2(p[1] - q[1], p[0] - q[0]) * 4), k = `${px},${pz},${a}`, l = Math.hypot(p[0] - q[0], p[1] - q[1]); reach.add(`${px},${pz}`); if (!(arms.get(k)?.l > l)) arms.set(k, { p, q, l, arm }); } }
  for (const [x, z] of d.poles) { const p = [x / 10, z / 10], y = foot(p), tall = reach.has(`${x},${z}`); bar(things, [p[0], y - .3, p[1]], [p[0], y + (tall ? 6.6 : 4), p[1]], tall ? .15 : .09, C.pole); }
  arms.forEach(({ p, q, arm }) => { const y = foot(q) + 6.15; bar(things, [q[0], y - (arm === 1 ? .35 : 0), q[1]], [p[0], y, p[1]], arm === 1 ? .09 : .03, C.pole); });
  for (const h of heads) block(things, h.p[0], h.y + .05, h.p[1], Math.cos(h.turn), Math.sin(h.turn), .5, 1.35, .28, C.dark);
  const peds = d.peds.map(([x, z, turn, node]) => ({ p: [x / 10, z / 10], turn: deg(turn), node, y: foot([x / 10, z / 10]) + 2.5 })); for (const h of peds) block(things, h.p[0], h.y, h.p[1], Math.cos(h.turn), Math.sin(h.turn), .42, .42, .24, C.dark);
  const blink = [], stood = new Set(); for (const [k, x, z, turn, red, ax, az, bx, bz] of d.flash) {   // crosswalk, school and warning flashers. They are not traffic lights.
    const p = [x / 10, z / 10], nx = Math.cos(deg(turn)), nz = Math.sin(deg(turn)), from = [[ax, az], [bx, bz]].filter(q => q[0] !== undefined).map(q => [q[0] / 10, q[1] / 10]), y = foot(from[0] || p), up = from.length ? 5.2 : k === 2 ? 4.8 : k === 1 ? 3.5 : 2;
    if (!from.length) bar(things, [p[0], y - .3, p[1]], [p[0], y + (k === 2 ? 5 : 3.3), p[1]], .05, C.post);
    for (const q of from) { const id = q.join(), g = foot(q); if (!stood.has(id)) { stood.add(id); bar(things, [q[0], g - .3, q[1]], [q[0], g + 6.4, q[1]], .12, C.pole); } bar(things, [q[0], g + 6.1, q[1]], [p[0], y + up + .55, p[1]], from.length > 1 ? .025 : .07, C.pole); }
    if (from.length) bar(things, [p[0], y + up, p[1]], [p[0], y + up + .57, p[1]], .025, C.pole);
    if (k < 2) { const c = from.length ? up - .95 : 2.75, f = (s, e) => [p[0] + nx * .08 - nz * s, y + c + e, p[1] + nz * .08 + nx * s]; quad(things, [f(0, -.6), f(.6, 0), f(0, .6), f(-.6, 0)], [nx, 0, nz], C.sign); }
    block(things, p[0] + nx * .1, y + up, p[1] + nz * .1, nx, nz, k === 0 ? .7 : .42, k === 0 ? .16 : .42, .16, C.dark); blink.push({ k, red, p: [p[0] + nx * .2, p[1] + nz * .2], y: y + up, turn: deg(turn) });
  }
  for (const [x, z] of d.stops) { const p = [x / 10, z / 10], y = foot(p); bar(things, [p[0], y - .3, p[1]], [p[0], y + 2.35, p[1]], .04, C.post); }
  const gear = add(things, std({ roughness: .6, side: 2 }), true);

  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), V = new THREE.Vector3(), ONE = new THREE.Vector3(1, 1, 1), UP = new THREE.Vector3(0, 1, 0), many = (geo, mat, L, spot) => { const m = new THREE.InstancedMesh(geo, mat, L.length); L.forEach((o, i) => { const [x, y, z, turn] = spot(o); Q.setFromAxisAngle(UP, Math.PI / 2 - turn); m.setMatrixAt(i, M.compose(V.set(x, y, z), Q, ONE)); }); m.frustumCulled = false; group.add(m); return m; };
  const glow = new THREE.MeshBasicMaterial({ toneMapped: false }), lens = new THREE.CircleGeometry(.19, 12), three = heads.flatMap(h => [0, 1, 2].map(k => ({ h, k })));
  const lamps = many(lens, glow, three, ({ h, k }) => [h.p[0] + Math.cos(h.turn) * .16, h.y + .45 - k * .4, h.p[1] + Math.sin(h.turn) * .16, h.turn]), walk = many(new THREE.PlaneGeometry(.3, .3), glow, peds, h => [h.p[0] + Math.cos(h.turn) * .13, h.y, h.p[1] + Math.sin(h.turn) * .13, h.turn]), flash = many(new THREE.CircleGeometry(.15, 12), glow, blink, b => [b.p[0], b.y, b.p[1], b.turn]);
  three.forEach((_, i) => lamps.setColorAt(i, OFF)); peds.forEach((_, i) => walk.setColorAt(i, WAIT)); blink.forEach((_, i) => flash.setColorAt(i, OFF));
  // stop signs, a third bigger than life so they can be read
  const stopFace = plate(256, 256, (g, w) => { g.fillStyle = '#fff'; octagon(g, 128, w); g.fillStyle = '#b3171d'; octagon(g, 117, w); g.fillStyle = '#fff'; g.font = '700 84px "Highway Gothic", "Libre Franklin", Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('STOP', w / 2, w / 2 + 6); });
  const at = o => [o[0] / 10 + Math.cos(deg(o[2])) * .07, foot([o[0] / 10, o[1] / 10]) + 2.55, o[1] / 10 + Math.sin(deg(o[2])) * .07, deg(o[2])], oct = new THREE.CircleGeometry(.52, 8, deg(22.5)); many(oct, new THREE.MeshStandardMaterial({ map: stopFace, roughness: .6 }), d.stops, at); many(oct.clone().rotateY(Math.PI).translate(0, 0, -.14), new THREE.MeshStandardMaterial({ color: '#9aa1a4', roughness: .5 }), d.stops, at);
  ['', '4-WAY', 'ALL WAY', '3-WAY'].forEach((t, k) => { const L = d.stops.filter(s => s[3] === k); if (!k || !L.length) return; many(new THREE.PlaneGeometry(.78, .3), new THREE.MeshStandardMaterial({ map: plate(256, 98, (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.fillStyle = '#b3171d'; g.fillRect(6, 6, w - 12, h - 12); g.fillStyle = '#fff'; g.font = '700 58px "Highway Gothic", "Libre Franklin", Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, w / 2, h / 2 + 4); }), roughness: .6 }), L, o => { const p = at(o); p[1] -= .72; return p; }); });

  const real = sidewalks.material, plain = std({ vertexColors: false, color: '#d6d2c7', polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 4 }), pale = plain.clone(), drop = (o, y) => { o.position.y = y; o.updateMatrix(); }; let asphalt, tick = 0; pale.color.set('#c9ccca');   // brick and concrete colors would be mistaken for map colors, so they only show in the City view
  return {
    group, roads, marks, sidewalks, heads,
    show(dist, mode) { const flat = /traffic|parking/.test(mode); if (roads.material !== pale) asphalt = roads.material; roads.material = flat ? pale : asphalt; drop(roads, flat ? -.16 : 0); drop(sidewalks, flat ? -.26 : 0);   // the colored streets lie on top
      marks.visible = !flat && dist < 2400; sidewalks.material = mode === 'model' ? real : plain; const near = dist < 1500 && !/zoning|heights|use|value/.test(mode); group.children.forEach(c => { if (c !== roads && c !== marks && c !== sidewalks) c.visible = near; }); },
    night(v) { for (const [m, c, k] of [[real, '#e2c4a0', .04], [marks.material, '#ffe2bd', .16]]) { m.emissive.set(c); m.emissiveIntensity = v * k; } },
    update(cars) {                               // change the lamps with the same clock the cars obey
      if (!cars.g || tick++ % 10) return; const t = cars.clock;
      heads.forEach((h, i) => { const a = cars.arcOf?.get(h.arc), s = a === undefined ? 0 : cars.signal(a, h.node); for (const k of [0, 1, 2]) lamps.setColorAt(i * 3 + k, k === 0 && s === 0 ? RED : k === 1 && s === 1 ? AMBER : k === 2 && s === 2 ? GREEN : OFF); });
      peds.forEach((h, i) => walk.setColorAt(i, cars.crossing(h.node, h.turn) ? GO : WAIT)); blink.forEach((b, i) => flash.setColorAt(i, b.k === 2 ? (t % 1.4 < .7 ? (b.red ? RED : AMBER) : OFF) : b.k === 0 && (t + i * 37) % 90 < 12 ? (t % .5 < .25 ? AMBER : OFF) : OFF));
      lamps.instanceColor.needsUpdate = walk.instanceColor.needsUpdate = flash.instanceColor.needsUpdate = true;
    },
  };
}
