import { waitLeft, LOAD } from './verse.js';
import * as THREE from 'three';
import { MapControls } from 'three/examples/jsm/controls/MapControls.js';
import { buildGraph, assign, linkTime, laneState, K_PEAK } from './sim.js';
import { goreLanes } from '../sim/src/gore.ts';
import { makeTerrain, makeGround, waterMask, makeBuildings, makeStreets, makeShore, wharves, makeRail, inRing, pts, rgb, bytes, hash, Mesh3 } from './city.js';
import { blocker, settle, rooted } from './place.js';
import { look, Pace, shadeBox, nearFirst, openWay } from './sight.js';
import { facade } from './facade.js';
import { Cars } from './cars.js';
import { Walkers } from './people.js';
import { makeFields } from './fields.js';
import { makeCorners } from './streets.js';
import { sky as air, setSky, makeSky, SkyLight, Finish, surface, makeWater } from './light.js';
import { Trees } from './trees.js';
import { makeSigns } from './signs.js';
import { makeLabels } from './labels.js';
import { layersOf, modeOf } from './layers.js';
import { PALETTES, zoneInfo, useGroup, HOURS } from './rules.js';

const $ = s => document.querySelector(s), esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';'), num = n => Math.round(n).toLocaleString('en-US'), usd = n => '$' + num(n);
const small = matchMedia('(max-width: 760px)').matches, calm = matchMedia('(prefers-reduced-motion: reduce)').matches, test = /shot/.test(location.hash);
const S = { hour: 16.4, play: false, weekend: false, season: 'fall', mode: 'model', tab: 'city', land: null, street: null, layers: { land: 'zoning', street: null }, sel: null, changes: new Map(), labels: [], view: 'after', live: !calm, past: null };   // past: the year on the History slider, null for today
// Filled in by parking.js, planning.js and games.js. main.js calls these when they exist.
const hooks = { k: 1 };
let trunk, city, parcels, net, tall, sports, streets, corners, T, G, W, B, R, cars, walkers, base, now, od, scene, cam, ren, ctl, sun, hemi, sky, glowing, finish, haze, labels, ground, water, bMat, roadMat, trees, hi, dirty = true, shadowDirty = true, pIndex, bIndex, eIndex;
const uni = { night: { value: 0 }, snow: { value: 0 }, plan: { value: 0 }, time: { value: 0 }, year: { value: 0 } };   // year is 0 today

// ---------------------------------------------------------------- load
async function once(u) {
  const r = await fetch(u); if (!r.ok) throw new Error(u + ' ' + r.status); if (!r.body) return r.json(); const rd = r.body.getReader(), out = []; for (;;) { const { done, value } = await rd.read(); if (done) break; out.push(value); json.got = (json.got || 0) + value.length; $('#bar').style.width = Math.min(92, json.got / LOAD * 92) + '%'; if (!json.quiet) $('#loadn').textContent = (json.got / 1e6).toFixed(1) + ' MB of map data'; }
  return JSON.parse(await new Blob(out).text());
}
const json = u => once(u).catch(() => new Promise(r => setTimeout(r, 900)).then(() => once(u)));   // one more try, for a shaky connection
// Files the controls can't work without. They start downloading right away, and the loading screen stays until they are in (see `begin`).
const early = {}, load = f => early[f] ||= json('data/' + f).catch(e => { fail(e); return new Promise(() => {}); });
['parking', 'lots', 'rules', 'issues', 'travel', 'transit'].forEach(f => load(f + '.json'));
const idle = () => new Promise(r => setTimeout(r));
async function boot() {
  let scan, bridges, worth, decks; [city, parcels, net, scan, sports, streets, bridges, worth, tall, decks] = await Promise.all(['city', 'parcels', 'net', 'roofs', 'fields', 'streets', 'bridges', 'values', 'heights', 'garages'].map(f => json(`data/${f}.json`)));
  goreLanes(net, buildGraph(net));
  if (scan.buildings !== city.buildings.length || tall.count !== city.buildings.length) throw new Error('roofs.json or heights.json does not match city.json. Run scripts/roofs.py and scripts/heights.py again.');
  json.quiet = true; $('#loadn').textContent = 'Raising 4,571 buildings'; await idle();
  const blocked = blocker(streets, city.buildings.filter((b, i) => tall.buildings[i] !== 0)); city.trees = settle(city.trees, 4, blocked); streets.stops = streets.stops.map(s => settle(s, s.length, blocked, 12)).filter(s => s.length); trunk = rooted(city.trees);
  T = makeTerrain(city, sports.terrain.concat(wharves(city, scan.roofs))); W = waterMask(city, T); setupScene();
  ground = makeGround({ ...city, buildings: city.buildings.filter((b, i) => tall.buildings[i] !== 0) }, parcels, T, small ? 2048 : 4096); ground.draw(); ren.initTexture?.(ground.tex);
  const tm = new THREE.MeshStandardMaterial({ map: ground.tex, alphaTest: .5, roughness: .95, polygonOffset: true, polygonOffsetFactor: .6, polygonOffsetUnits: 2 }); snowy(tm, .0, .2, true); old(add(new THREE.Mesh(T.geo, tm), 0, 1)).renderOrder = 8;
  add(new THREE.Mesh(makeShore(city, T), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .9, side: 2 })), 0, 1);
  B = makeBuildings(city, parcels, T, scan.roofs, net, small, tall.buildings, decks.garages); bMat = facade(uni); for (const g of tiles(B)) blocks.push(old(add(new THREE.Mesh(g, bMat), 1, 1))); json('data/venues.json').then(v => { add(makeSigns(v.venues, B, uni, small), 1, 1); dirty = shadowDirty = true; }).catch(e => console.warn('signs did not load', e)); await idle();
  R = makeStreets(net, T, W, streets.covered, bridges); roadMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .92 }); surface(roadMat, uni, 1, .26, true); const flat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .95 }); snowy(flat, .7, .2, true); Object.assign(flat, { polygonOffset: true, polygonOffsetFactor: .35, polygonOffsetUnits: 1 });
  R.walkMesh = add(new THREE.Mesh(R.walk, flat), 0, 1); R.mesh = add(new THREE.Mesh(R.road, roadMat), 0, 1); R.markMesh = add(new THREE.Mesh(R.mark, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .8 })), 0, 1); add(new THREE.Mesh(R.deck, new THREE.MeshStandardMaterial({ vertexColors: true, side: 2 })), 1, 1); add(new THREE.Mesh(makeRail(city, T), new THREE.MeshStandardMaterial({ vertexColors: true, side: 2 })), 0, 1);
  const F = makeFields(sports, T), paint = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .95 }); snowy(paint, .5); Object.assign(paint, { polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2 }); add(new THREE.Mesh(F.flat, paint), 0, 1); add(new THREE.Mesh(F.up, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .8, side: 2 })), 1, 1);
  corners = makeCorners(streets, { ...T, h: (x, z) => R.lift(x, z) ?? T.h(x, z) }, small); corners.roads.material = roadMat; snowy(corners.sidewalks.material, .7, .2, true); scene.add(corners.group);   // real pavement follows bridge decks
  trees = new Trees(scene, T, city, uni, small); trees.sets.flat().forEach(m => m && old(m)); hi = { g: old(new THREE.Group()) }; scene.add(hi.g);
  parcels.forEach((p, i) => { [p[8], p[9], p.net, p.homes] = worth.lots[i] || [0, 0, 0, 0]; }); indexAll(); const b = bytes(net.od), n = net.zones.length; od = new Float64Array(n * n); for (let i = 0; i < n * n; i++) od[i] = (b[i * 2] | b[i * 2 + 1] << 8) / 20;
  $('#loadn').textContent = 'Working out where traffic goes'; await idle();
  cars = new Cars(scene, net, small ? 700 : 1800); cars.rules(streets); cars.night = uni.night; cars.mesh.material = cars.material(); cars.ground = (x, z) => (R.lift(x, z) ?? T.h(x, z)) + .36; base = await solve(new Map()); now = base; useFlows(base); walkers = new Walkers(scene, T, uni.night); walkers.solid = (x, z) => buildingAt(x, z).some(i => inRing(B.list[i].ring, x, z)); load('transit.json').then(f => cars.useTimetable(f)).then(() => walkers.plan(net, cars)).catch(e => console.warn('buses or walkers did not load', e));
  labels = makeLabels($('#names'), net, parcels, B.list, T, covered);
  ui(); setTime(S.hour); setSeason(S.season); setMode('model'); home(true); if (!location.hash) { document.body.classList.add('menu'); goTo(MENU, true); } else if (!calm && !test) swoop();
}
function tiles({ geo, list }, side = 320) {      // one mesh per block of the city, so only the blocks in view are drawn
  const sets = new Map(), P = geo.attributes.position, I = geo.index;
  for (const b of list) { const k = `${Math.floor((b.box[0] + b.box[2]) / 2 / side)},${Math.floor((b.box[1] + b.box[3]) / 2 / side)}`; (sets.get(k) || sets.set(k, []).get(k)).push(b); }
  return [...sets.values()].map(set => {
    const at = new Uint32Array(set.reduce((s, b) => s + b.tris[1] - b.tris[0], 0)), box = new THREE.Box3(), v = new THREE.Vector3(); let n = 0;
    for (const b of set) { for (let i = b.tris[0]; i < b.tris[1]; i++) at[n++] = I.getX(i); for (let i = b.start; i < b.end; i++) box.expandByPoint(v.fromBufferAttribute(P, i)); }
    const g = new THREE.BufferGeometry(); for (const k in geo.attributes) g.setAttribute(k, geo.attributes[k]); g.setIndex(new THREE.BufferAttribute(at, 1)); g.boundingBox = box; g.boundingSphere = box.getBoundingSphere(new THREE.Sphere()); return g;
  });
}
const add = (m, cast, recv) => { m.castShadow = !!cast; m.receiveShadow = !!recv; m.matrixAutoUpdate = false; scene.add(m); return m; };
const blocks = [], old = m => { m.userData.old = true; return m; };   // `old` marks what history.js keeps on screen in past years

// ---------------------------------------------------------------- scene
function setupScene() {
  ren = new THREE.WebGLRenderer({ canvas: $('#c'), antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: test }); ren.setPixelRatio(Math.min(devicePixelRatio, 1.35, Math.max(1, Math.sqrt(4e6 / (innerWidth * innerHeight))))); ren.shadowMap.enabled = true; ren.shadowMap.type = THREE.PCFShadowMap; ren.shadowMap.autoUpdate = false; ren.toneMapping = THREE.NeutralToneMapping;
  scene = new THREE.Scene(); haze = scene.fog = new THREE.Fog('#cfd9dc', 3500, 11000); cam = new THREE.PerspectiveCamera(32, 1, 4, 16000);
  ctl = new MapControls(cam, $('#c')); Object.assign(ctl, { enableDamping: true, dampingFactor: .09, maxPolarAngle: 1.46, minDistance: 70, maxDistance: 7200, screenSpacePanning: false, zoomToCursor: true, zoomSpeed: 1.3 }); ctl.addEventListener('change', () => { dirty = true; }); ctl.addEventListener('start', () => { fly = null; });
  hemi = new THREE.HemisphereLight('#dfeaf0', '#8c866f', 1.3); sun = new THREE.DirectionalLight('#fff', 3); sun.castShadow = true; sun.shadow.mapSize.set(small ? 2048 : 4096, small ? 2048 : 4096); sun.shadow.bias = -.0004; sun.shadow.normalBias = .6; scene.add(hemi, sun, sun.target);
  sky = old(makeSky(uni)); scene.add(sky); glowing = new SkyLight(ren, scene); if (!small) finish = new Finish(ren, city.meta.frame);
  water = new THREE.Mesh(new THREE.CircleGeometry(12500, 48).rotateX(-Math.PI / 2), makeWater(uni)); water.position.y = .55; water.receiveShadow = true; water.renderOrder = 7; scene.add(old(water)); addEventListener('resize', size); size();
  $('#c').addEventListener('webglcontextrestored', relight);
}
// A phone can throw away the graphics when you switch apps. The city comes back by itself, but the light from the sky has to be made again.
function relight() { scene.environment = null; glowing = new SkyLight(ren, scene); if (finish) { finish.dispose(); finish = new Finish(ren, city.meta.frame); } setTime(S.hour); redraw(); }
const shift = { x: 0, y: 0 };
function frameView(ease = 1) {
  const w = innerWidth, h = innerHeight, on = drafting(), x = S.menu && w > 760 ? w * -.1 : !on || w <= 760 ? 0 : S.sel ? w <= 980 ? 176 : 0 : -176, y = on && S.sel && w <= 760 ? h * .22 : 0;
  shift.x += (x - shift.x) * ease; shift.y += (y - shift.y) * ease; if (Math.abs(x - shift.x) + Math.abs(y - shift.y) < .5) Object.assign(shift, { x, y });
  shift.x || shift.y ? cam.setViewOffset(w, h, shift.x, shift.y, w, h) : cam.view?.enabled && cam.clearViewOffset();
}
function size() { const w = innerWidth, h = innerHeight; ren.setSize(w, h, false); cam.aspect = w / h; frameView(); cam.updateProjectionMatrix(); dirty = true; }
const snowy = (m, bare, grain, pave) => surface(m, uni, bare, grain, pave);

// ---------------------------------------------------------------- time, season
const SEASON = { winter: [15], spring: [110], summer: [196], fall: [288] };
const drafting = () => S.tab === 'plan' && !S.foot && !S.story && !S.menu;
function setTime(h) {
  S.hour = (h + 24) % 24; const flat = drafting(), day = SEASON[flat ? 'summer' : S.season][0], lat = .7622, dec = -.4093 * Math.cos(2 * Math.PI * (day + 10) / 365), dst = day > 66 && day < 305 ? 1 : 0, ha = ((flat ? 14 : S.hour) - dst + .316 - 12) * Math.PI / 12;
  const alt = Math.asin(Math.sin(lat) * Math.sin(dec) + Math.cos(lat) * Math.cos(dec) * Math.cos(ha)), az = Math.atan2(Math.sin(ha), Math.cos(ha) * Math.sin(lat) - Math.tan(dec) * Math.cos(lat)), dir = new THREE.Vector3(-Math.sin(az) * Math.cos(alt), Math.sin(alt), Math.cos(az) * Math.cos(alt)), deg = alt * 57.3;
  const day01 = THREE.MathUtils.smoothstep(deg, -5, 9), gold = THREE.MathUtils.smoothstep(deg, -6, 2) * (1 - THREE.MathUtils.smoothstep(deg, 6, 24)), C = (a, b, t) => new THREE.Color(a).lerp(new THREE.Color(b), t); S.dir = dir; if (deg < -3) S.dir = new THREE.Vector3(.45, .8, .35).normalize();
  const up = THREE.MathUtils.smoothstep(deg, -1.5, 14);
  sun.color = deg < -3 ? new THREE.Color('#8fb0e0') : C('#fff4e2', '#ff9a55', gold); sun.intensity = deg < -3 ? .3 : 4.5 * up + .12; hemi.intensity = .16 + .3 * day01; hemi.color = C('#31456b', '#dbe8f0', day01); hemi.groundColor = C('#1a2130', '#a8a290', day01);
  setSky(deg, dir); glowing.update(deg, dir); scene.environmentIntensity = 1.45 + .3 * (1 - day01); haze.color = air.aHor.value.clone();
  water.material.color = C('#081a24', '#1f5c68', day01); uni.night.value = 1 - THREE.MathUtils.smoothstep(deg, -5, 7); if (roadMat) { roadMat.emissive.set('#e6c8a4'); roadMat.emissiveIntensity = uni.night.value * (S.mode === 'traffic' ? 0 : .055); } corners?.night(uni.night.value); ren.toneMappingExposure = flat ? .84 : 1.1 + uni.night.value * .7; shadowDirty = dirty = true;
  cars?.setHour(S.hour, S.weekend ? 'saturday' : 'weekday');
  const lv = level(); if (cars && (Math.abs(lv - (S.lv ?? -1)) > .02)) { S.lv = lv; cars.setLevel(lv); if (S.mode === 'traffic') paintRoads(); } drawClock();
}
const prof = h => { const p = HOURS[S.weekend ? 'weekend' : 'weekday'], i = Math.floor(h) % 24, f = h - Math.floor(h); return p[i] * (1 - f) + p[(i + 1) % 24] * f; }, level = () => prof(S.hour) / (K_PEAK * 100);
function dress() { const s = drafting() ? 'summer' : S.season; uni.snow.value = s === 'winter' ? 1 : 0; uni.leaf.value = s === 'winter' ? 0 : 1; trees.season(s); }
function setSeason(s) { S.season = s; if (walkers) walkers.at = undefined; dress(); document.querySelectorAll('[data-season]').forEach(b => b.setAttribute('aria-pressed', b.dataset.season === s)); setTime(S.hour); }

// ---------------------------------------------------------------- camera
let fly = null; const PLACES = { home: [[60, 0, 260], 3350, .93, -.5], 'Old Port': [[620, 0, 190], 560, 1.0, -.9], Downtown: [[120, 0, 10], 720, 1.02, -.35], 'West End': [[-1020, 0, 690], 720, .95, .35], 'Munjoy Hill': [[1420, 0, -900], 820, .98, -.8], Bayside: [[250, 0, -560], 760, .95, 2.5], Waterfront: [[330, 0, 620], 640, 1.12, -.2] };
const MENU = small ? [[600, 0, 60], 1350, 1.4, .9] : [[560, 0, 110], 1020, 1.405, .9];
function goTo([t, d, pol, az], fast) { const to = new THREE.Vector3(t[0], T.h(t[0], t[2]), t[2]), p = new THREE.Vector3().setFromSphericalCoords(d, pol, az).add(to); if (fast || calm || test) { fly = null; ctl.target.copy(to); cam.position.copy(p); ctl.update(); dirty = shadowDirty = true; return; } fly = { t: 0, a: ctl.target.clone(), b: to, p: cam.position.clone(), q: p, dur: 1.5 }; }
const home = f => goTo(small ? [[60, 0, 200], 5200, .8, -.5] : PLACES.home, f);
function swoop() { const [t, d, p, a] = small ? [[60, 0, 200], 5200, .8, -.5] : PLACES.home; goTo([t, d * 1.5, p * .72, a - .5], true); fly = null; goTo([t, d, p, a]); cam.position.setFromSphericalCoords(d * 1.5, p * .72, a - .5).add(ctl.target); fly = { t: 0, a: ctl.target.clone(), b: ctl.target.clone(), p: cam.position.clone(), q: new THREE.Vector3().setFromSphericalCoords(d, p, a).add(ctl.target), dur: 3 }; }

// ---------------------------------------------------------------- traffic
async function solve(ch, tick) { const g = buildGraph(net, ch), r = await assign(g, net.zones, od, { iters: 14, tick }), ev = new Float64Array(net.edges.length), cp = new Float64Array(net.edges.length), both = new Uint8Array(net.edges.length); for (let a = 0; a < g.m; a++) { ev[g.edge[a]] += r.v[a]; cp[g.edge[a]] += g.cap[a]; both[g.edge[a]] |= g.dir[a] > 0 ? 1 : 2; } let vkt = 0; net.edges.forEach((e, i) => vkt += ev[i] * e.len); return { g, r, ev, cp, both, vht: r.vht, lost: r.lost, vmt: vkt / 1609.34 }; }
function useFlows(s) { now = s; cars.both = s.both.map(b => b === 3 ? 1 : 0); cars.setFlows(s.g, net.zones, s.od || od, s.r); cars.arcOf = new Map(); for (let a = 0; a < s.g.m; a++) cars.arcOf.set(s.g.edge[a] * 2 + (s.g.dir[a] > 0 ? 1 : 0), a); S.lv = -1; setTime(S.hour); }
// Busiest-hour volume on a street: the state's figure, shifted by what the model says the change does.
const vol = (i, s) => Math.max(0, net.edges[i].v * K_PEAK + (s === base ? 0 : s.ev[i] - base.ev[i])) * (s.cp[i] ? 1 : 0);
const rerun = () => hooks.recalc?.();           // games.js works out the new traffic
const change = (ids, v, label) => { const before = new Map(S.changes); ids.forEach(i => { const e = net.edges[i], now = laneState(e), same = v === 'reset' || (v === 'two' && now.f && now.b) || (v === 'fwd' && now.f && !now.b); same ? S.changes.delete(i) : S.changes.set(i, v); }); S.undo = (S.undo || []).concat([[before, S.labels.slice()]]).slice(-20); S.labels = S.labels.filter(l => !l.ids.some(i => ids.includes(i))); const left = ids.filter(i => S.changes.has(i)); if (left.length) S.labels.push({ ids: left, text: label }); rerun(); };

// ---------------------------------------------------------------- colouring
function paintBuildings(f) { const a = B.geo.attributes.color.array; if (!f) a.set(B.base); else for (const b of B.list) { const c = f(b); for (let i = b.start; i < b.end; i++) { a[i * 3] = c[0] * 255; a[i * 3 + 1] = c[1] * 255; a[i * 3 + 2] = c[2] * 255; } } B.geo.attributes.color.needsUpdate = true; uni.plan.value = f ? 1 : 0; dirty = shadowDirty = true; }
const ramp = (st, t) => { t = Math.min(.9999, Math.max(0, t)) * (st.length - 1); const i = t | 0, a = st[i], b = st[i + 1] || a; return a.map((v, k) => v + (b[k] - v) * (t - i)); };
const CONG = ['#3f9e86', '#8fb35a', '#d9b92f', '#dd7a2e', '#ab2038'].map(rgb), DIFF = ['#0b7f8f', '#86bcc2', '#8b9092', '#e08fbf', '#b5157a'].map(rgb), VAL = ['#f3e7c3', '#e7c27d', '#d08c4a', '#9c4a3c', '#54233b'].map(rgb), IDLE = rgb('#8b9092');
function paintRoads() {
  const a = R.road.attributes.color.array; if (S.mode !== 'traffic') { a.set(R.base); if (S.mode === 'parking') hooks.paintParking?.(a, R.nodeR); } else { const set = ([s, e], c) => { for (let i = s; i < e; i++) { a[i * 3] = c[0] * 255; a[i * 3 + 1] = c[1] * 255; a[i * 3 + 2] = c[2] * 255; } }, nc = new Map(), diff = S.after && S.view === 'diff', cur = S.view === 'before' ? base : S.after || base, lv = level(); net.edges.forEach((e, i) => { const d = diff ? vol(i, S.after) - vol(i, base) : 0, c = diff ? ramp(DIFF, .5 + Math.sign(d) * Math.min(.5, Math.sqrt(Math.abs(d) / 600) * .5)) : !cur.cp[i] ? rgb('#1f2a2e') : ramp(CONG, vol(i, cur) * lv / cur.cp[i] / 1.05); set(e.r, c); const w = diff ? Math.abs(d) : vol(i, cur) / (cur.cp[i] || 1); for (const n of [e.a, e.b]) if (!(nc.get(n)?.[0] >= w)) nc.set(n, [w, c]); }); R.nodeR.forEach((r, n) => r && set(r, nc.get(n)?.[1] || IDLE)); }
  R.road.attributes.color.needsUpdate = true; R.markMesh.visible = S.mode !== 'traffic'; roadMat.emissiveIntensity = S.mode === 'traffic' ? 0 : uni.night.value * .055; dirty = true;
}
function setMode(m) { const l = layersOf(m); if (drafting()) { S.layers = l; hooks.saveLink?.(); } show(l); }
function show(l) {
  Object.assign(S, l); const m = S.mode = modeOf(l), k = l.land || (l.street ? 'street' : 'model'); R.road.setIndex(/traffic|parking/.test(m) ? R.all : R.part); document.querySelectorAll('[data-mode]').forEach(b => b.setAttribute('aria-pressed', b.dataset.mode === l.land || b.dataset.mode === l.street)); const P = p => parcels[p], grey = rgb('#e4e3dc');
  const lot = { model: null, zoning: p => zoneInfo(p[10]).soft, use: p => useGroup(p[3]).soft, value: p => { const v = (p[8] + p[9]) / (p[15] || 1); return v ? '#' + new THREE.Color(...ramp(VAL, Math.log2(v / 45 + 1) / 5)).lerp(new THREE.Color('#fff'), .45).getHexString() : '#dedede'; }, street: () => '#dfe0da', heights: (p, i) => hooks.lotColor?.(i) || '#dedede' }[k];
  ground.draw(lot, S.past && hooks.oldGround()); paintBuildings({ model: null, zoning: b => b.p < 0 ? grey : rgb(zoneInfo(P(b.p)[10]).color), use: b => b.p < 0 ? grey : rgb(useGroup(P(b.p)[3]).color), value: b => { const p = P(b.p), v = p && (p[8] + p[9]) / (p[15] || 1); return v ? ramp(VAL, Math.log2(v / 45 + 1) / 5) : grey; }, street: () => rgb('#eeece4'), heights: b => b.p < 0 ? grey : rgb(hooks.lotColor?.(b.p) || '#dedede') }[k]); paintRoads(); trees.on = m === 'model'; legend(); mark(); hooks.layout?.();
}
function legend() {
  const L = $('#legend'), sw = (c, t) => `<li><i style="background:${c}"></i>${esc(t)}</li>`, grad = (st, a, b) => `<div class="grad" style="background:linear-gradient(90deg,${st})"></div><div class="ends"><span>${a}</span><span>${b}</span></div>`; L.hidden = S.mode === 'model';
  const keys = { model: '', parking: hooks.legend?.('parking') || '', heights: hooks.legend?.('heights') || '', zoning: `<h2>Zoning</h2><ul>${PALETTES.zones.map(z => sw(z.color, z.name)).join('')}</ul><p>City zoning map, May 1, 2026.</p>`, use: `<h2>Land use</h2><ul>${PALETTES.uses.map(z => sw(z.color, z.name)).join('')}</ul><p>City assessor records.</p>`, value: `<h2>Assessed value per square foot of land</h2>${grad('#f3e7c3,#e7c27d,#d08c4a,#9c4a3c,#54233b', '$0', '$1,395 or more')}<p>City assessor records, as of April 1, 2025. Not a sale price.</p>`,
    traffic: S.after && S.view === 'diff' ? `<h2>More or less traffic?</h2>${grad('#0b7f8f,#86bcc2,#8b9092,#e08fbf,#b5157a', 'Less', 'More')}<p>Our estimate. Pink streets get busier. Teal streets get quieter. The strongest colors mean about 600 cars an hour.</p>` : `<h2>How full each street is</h2>${grad('#3f9e86,#8fb35a,#d9b92f,#dd7a2e,#ab2038', 'Flowing', 'Full')}<p>State traffic figures for 2025, shaped to this hour with a typical daily pattern.</p>` };
  L.innerHTML = S.story ? keys[S.mode] : ''; document.querySelectorAll('[data-key]').forEach(e => { const k = e.dataset.key; e.hidden = S.story || k !== S.land && k !== S.street; e.innerHTML = e.hidden ? '' : keys[k]; });
}

// ---------------------------------------------------------------- picking
function indexAll() {
  const grid = (items, boxOf, cell) => { const m = new Map(); items.forEach((it, i) => { const b = boxOf(it, i); for (let x = Math.floor(b[0] / cell); x <= Math.floor(b[2] / cell); x++) for (let z = Math.floor(b[1] / cell); z <= Math.floor(b[3] / cell); z++) { const k = x * 4096 + z; (m.get(k) || m.set(k, []).get(k)).push(i); } }); return (x, z) => m.get(Math.floor(x / cell) * 4096 + Math.floor(z / cell)) || []; };
  const then = (at, test) => (x, z) => S.past ? at(x, z).filter(i => hooks[test](i)) : at(x, z);   // only what stood in the year shown
  bIndex = then(grid(B.list, b => b.box, 30), 'stood'); const bx = P => { const a = P.map(p => p[0]), c = P.map(p => p[1]); return [Math.min(...a), Math.min(...c), Math.max(...a), Math.max(...c)]; }; parcels.forEach(p => { p.R = p[0].map(pts); p.box = bx(p.R.flat()); }); pIndex = grid(parcels, p => p.box, 60); eIndex = then(grid(net.edges, e => { const b = bx(e.P); return [b[0] - 30, b[1] - 30, b[2] + 30, b[3] + 30]; }, 60), 'laid');
}
const parcelAt = (x, z) => { let best = -1, s = 1e12; for (const i of pIndex(x, z)) if (parcels[i].R.some(r => inRing(r, x, z)) && parcels[i][15] < s) { best = i; s = parcels[i][15]; } return best; };
const buildingAt = (x, z) => bIndex(x, z);
function edgeAt(x, z, tol) { let best = -1, bd = 1e9; for (const i of eIndex(x, z)) { const e = net.edges[i]; for (let k = 1; k < e.P.length; k++) { const a = e.P[k - 1], b = e.P[k], dx = b[0] - a[0], dz = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz || 1))), d = Math.hypot(x - a[0] - dx * t, z - a[1] - dz * t) - e.w / 2; if (d < bd) { bd = d; best = i; } } } return bd < tol ? best : -1; }
function covered(x, y, z, eye) {                 // does a building stand between this point and the camera?
  const dx = eye.x - x, dy = eye.y - y, dz = eye.z - z, L = Math.hypot(dx, dy, dz), end = Math.min(L, L * 75 / Math.max(1, dy));
  for (let t = 3; t < end; t += 3) { const X = x + dx * t / L, Y = y + dy * t / L, Z = z + dz * t / L; for (const i of bIndex(X, Z)) { const b = B.list[i]; if (Y < b.top && inRing(b.ring, X, Z)) return true; } } return false;
}
function pick(cx, cy) {
  const r = new THREE.Raycaster(); r.setFromCamera(new THREE.Vector2(cx / innerWidth * 2 - 1, 1 - cy / innerHeight * 2), cam); const o = r.ray.origin, d = r.ray.direction; if (d.y > -.01) return null; let t = Math.max(0, (70 - o.y) / d.y); const road = S.street && !S.land;
  for (let n = 0; n < 6000; n++, t += .8) { const x = o.x + d.x * t, y = o.y + d.y * t, z = o.z + d.z * t; if (y < -1) break; const mine = S.past ? hooks.lostHit(x, y, z) : hooks.hit?.(x, y, z); if (mine) return mine; if (!road) for (const i of bIndex(x, z)) { const b = B.list[i]; if (y < b.top && inRing(b.ring, x, z)) return { kind: 'lot', b: i, p: b.p }; } if (y <= Math.max(.5, T.h(x, z)) + .2) { const e = edgeAt(x, z, road ? 14 + t * .004 : S.street ? 5 : 1.5); if (e >= 0) return { kind: 'street', e, x, z }; if (S.past) return hooks.oldAt(x, z); const p = parcelAt(x, z); return p >= 0 ? { kind: 'lot', b: -1, p } : null; } } return null;
}
const MAG = rgb('#c21583'); function select(s, zoom) { S.sel = s; mark(); inspect(); if (zoom && s) { const c = s.kind === 'lot' ? parcels[s.p].box : (() => { const p = net.edges[s.e].P, m = p[p.length >> 1]; return [m[0], m[1], m[0], m[1]]; })(); goTo([[(c[0] + c[2]) / 2, 0, (c[1] + c[3]) / 2], s.kind === 'lot' ? 330 : 520, .95, ctl.getAzimuthalAngle()]); } }
function mark() {
  for (const m of hi.g.children) m.geometry.dispose(); hi.g.clear(); const put = (m, o = 1) => { const g = m.build(), k = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: 2, transparent: o < 1, opacity: o, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 })); k.renderOrder = 3; hi.g.add(k); }, street = (i, o) => { const m = new Mesh3(), e = net.edges[i], h = e.w / 2 + .6; R.ribbon(m, e, -h, h, .62, MAG); put(m, o); };
  const over = (geo, [from, to]) => { const m = new Mesh3(), P = geo.attributes.position, I = geo.index, at = new Map(), v = k => { if (!at.has(k)) at.set(k, m.v(P.getX(k), P.getY(k), P.getZ(k), 0, 1, 0, MAG)); return at.get(k); }; for (let k = from; k < to; k += 3) m.tri(v(I.getX(k)), v(I.getX(k + 1)), v(I.getX(k + 2))); put(m, .42); };
  if (S.tab === 'city' && !S.story); else if (S.mode === 'traffic') { const m = new Mesh3(); S.changes.forEach((_, i) => { const e = net.edges[i], h = e.w / 2; R.ribbon(m, e, -h - 3.4, -h - 1.2, .7, MAG); R.ribbon(m, e, h + 1.2, h + 3.4, .7, MAG); }); if (m.count) put(m); } else S.changes.forEach((_, i) => street(i, .55)); const s = S.sel; if (s?.kind === 'street') (S.whole ? sameStreet(s.e) : [s.e]).forEach(i => street(i, .9)); if (s?.kind === 'lost') { const b = hooks.lost(s.i); over(b.geo, b.tris); } if (s?.kind === 'lot') {
    const line = (P, y, w, up) => { const m = new Mesh3(); P.forEach((a, i) => { const b = P[(i + 1) % P.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (!L) return; const n = Math.max(1, Math.ceil(L / 5)), ox = -(b[1] - a[1]) / L * w, oz = (b[0] - a[0]) / L * w; for (let k = 0; k < n; k++) { const q = [k / n, (k + 1) / n].map(t => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]), s0 = m.count; for (const p of q) for (const g of [-1, 1]) m.v(p[0] + ox * g, up ?? T.h(p[0], p[1]) + y, p[1] + oz * g, 0, 1, 0, MAG); m.tri(s0, s0 + 1, s0 + 2); m.tri(s0 + 1, s0 + 3, s0 + 2); } }); put(m); };
    if (s.p >= 0) parcels[s.p].R.forEach(r => line(r, .7, .55)); if (s.b >= 0) over(B.geo, B.list[s.b].tris); } dirty = true;
}
const sameStreet = i => { const n = net.edges[i].n, out = []; net.edges.forEach((e, k) => e.n === n && out.push(k)); return out; };

// ---------------------------------------------------------------- panels
const SRC = { m: ['Measured', 'ok'], e: ['State estimate', ''], o: ['Our estimate', 'est'], c: ['City record', 'ok'], p: ['Published', 'ok'], g: ['Rough guess', 'est'] }, tag = k => `<b class="tag ${SRC[k][1]}">${SRC[k][0]}</b>`, sec = (t, src) => `<h3>${t}${src ? `<span>${src}</span>` : ''}</h3>`, row = (a, b, t, note) => b === '' || b == null ? `<div><dt>${a}</dt><dd class="none">Not in the city's data</dd></div>` : `<div><dt>${a}</dt><dd>${b}${t && t !== 'c' && t !== 's' ? ' ' + tag(t) : ''}${note ? `<small>${note}</small>` : ''}</dd></div>`;
const HM = [['p', 'Published height'], ['o', "From the assessor's floor count"], ['o', 'From the number of homes'], ['g', 'Typical for this kind of building'], ['o', 'From assessed building value'], ['m', 'From a 2020 laser scan'], ['o', 'From a published floor count'], ['m', 'One roof height from a 2020 laser scan'], ['o', 'Like similar buildings the 2020 laser scan measured'], ['o', 'Our estimate']];
const cite = b => tall.notes[b.note] && `${esc(tall.notes[b.note][0])} <a href="${esc(tall.notes[b.note][1])}" target="_blank" rel="noopener">See it</a>`;
const tidy = s => s ? s[0] + s.slice(1).toLowerCase().replace(/ w- adu/, ' with small second unit') : '';
function inspect() { drawCard(); if (S.tab === 'plan') hooks.card?.(S.sel); }
function drawCard() {
  const el = $('#info'), s = S.sel; el.hidden = !s; document.body.classList.toggle('picked', !!s); if (!s) return; if (S.tab === 'city') return hooks.place?.(s); const head = (t, sub) => `<header><div><h2>${esc(t)}</h2><p>${sub}</p></div><button class="x" id="close" aria-label="Close details"><svg viewBox="0 0 20 20"><path d="M5 5l10 10M15 5L5 15"/></svg></button></header>`;
  if (s.kind === 'lot') {
    const b = B.list[s.b], p = parcels[s.p], bh = b && `<section>${sec('Building', 'City records unless marked')}<dl>${row('Height', num(b.h * 3.2808) + ' ft', HM[b.method][0], cite(b) || (b.method ? HM[b.method][1] : ''))}${b.floors ? row(b.garage?.n ? 'Levels, with the roof' : 'Floors', b.floors, b.counted, b.counted === 'o' ? b.method === 9 ? 'See the note above' : 'Worked out from the height' : '') : ''}${row('Footprint', num(area(b.ring) * 10.764) + ' sq ft', 'c')}${p ? row('Built', p[7] || '', 'c') : ''}${b.fact ? row('Walls', b.fact[1], 'p', 'Source: ' + b.fact[2]) : ''}</dl></section>`;
    if (!p) el.innerHTML = head('Building', 'No matching tax lot') + bh; else { const z = zoneInfo(p[10]), tot = p[8] + p[9];
      el.innerHTML = head(p[13] || p[2] || 'Lot without an address', esc(p[13] ? p[2] : tidy(p[3]))) + `<section>${sec('Lot', 'City records')}<dl>${row('Current use', esc(tidy(p[3])), 'c')}${row('Lot size', p[4] ? num(p[4]) + ' sq ft' : num(p[15]) + ' sq ft', p[4] ? 'c' : 'o')}${b && tall.notes[b.note]?.[2] ? row('Homes', tall.notes[b.note][2], 'p', `The city's record says ${p[5]}`) : row('Homes', p[5] || '', 'c')}${row('Assessed value', tot ? usd(tot) : '', 'c', tot ? `Land ${usd(p[8])}, building ${usd(p[9])}, as of April 1, 2025` : '')}${row('City lot number', esc(p[1]), '')}</dl></section>${bh || ''}<section>${sec('Rules that apply here', 'City maps')}<dl>${row('Zone', `<i class="dot" style="background:${z.color}"></i>${esc(p[10])} <small>${esc(z.name)}</small>`, 'c')}${row('Extra rules', esc(p[11].split(';').filter(Boolean).join(', ')) || 'None mapped', 'c')}${row('Historic district', p[12] ? esc(p[12]) : 'No', 'c')}</dl><div id="rules"></div></section>`; }
  } else {
    const e = net.edges[s.e], st = laneState(e, S.changes.get(s.e)), cur = S.after || base, v0 = vol(s.e, base) * hooks.k, v1 = vol(s.e, cur) * hooks.k, ch = S.changes.has(s.e), all = sameStreet(s.e), was = laneState(e), d = e.P, dx = d[d.length - 1][0] - d[0][0], dz = d[d.length - 1][1] - d[0][1], comp = (x, z) => ['east', 'southeast', 'south', 'southwest', 'west', 'northwest', 'north', 'northeast'][Math.round(Math.atan2(z, x) / Math.PI * 4 + 8) % 8], f = comp(dx, dz), bk = comp(-dx, -dz), dirText = !st.f && !st.b ? 'Closed' : st.f && st.b ? 'Two-way' : 'One-way ' + (st.f ? f : bk), btn = (v, t, on) => `<button data-set="${v}" aria-pressed="${on}">${t}</button>`;
    el.innerHTML = head(e.n, e.cls === 'Local' ? 'Local street' : esc({ 'Major Collector': 'Busy connecting street', 'Minor Arterial': 'Main street', 'Other Principal Arterial': 'Main road', Interstate: 'Interstate highway' }[e.cls] || e.cls)) + `<section><h3>Change this street</h3><label class="check"><input type="checkbox" id="whole" ${S.whole ? 'checked' : ''}> All of ${esc(e.n)}</label><div class="opts${ch ? ' ch' : ''}">${btn('two', 'Two-way', !!(st.f && st.b))}${btn('fwd', 'One-way ' + f, !!(st.f && !st.b))}${btn('rev', 'One-way ' + bk, !!(!st.f && st.b))}${btn('closed', 'Closed', !st.f && !st.b)}</div>${ch ? '<button class="link" data-set="reset">Put it back to how it is today</button>' : ''}</section><section><h3>Traffic</h3><dl>${row('Cars per day', num(e.v), e.m ? 'm' : 'e', `2025 figure${e.lc ? `, last counted in ${e.lc}` : ', no count on record'}`)}${row(hooks.now?.[0] || 'Busiest hour', num(v0), 'o', hooks.now?.[1] || '9% of the day, a common planning rule')}${S.after ? row(hooks.now?.[2] || 'With your changes', `${num(v1)}<small class="chg">${hooks.delta?.(v0, v1) || ''}</small>`, 'o') : ''}</dl></section><section>${sec('Street', 'State records unless marked')}<dl>${row('Direction', dirText)}${row('Lanes', st.f + st.b || '0')}${row('Speed limit', e.sp + ' mph', e.spm ? 'c' : 'g', e.spm ? '' : 'No posted limit in the data')}${row('Can carry', cur.cp[s.e] ? num(cur.cp[s.e]) + ' cars an hour' : '0')}</dl></section>`;
    $('#whole').onchange = ev => { S.whole = ev.target.checked; mark(); }; el.querySelectorAll('[data-set]').forEach(b => b.onclick = () => { const v = b.dataset.set, ids = S.whole ? all : [s.e]; let set = v; if (S.whole && (v === 'fwd' || v === 'rev')) { const X = v === 'fwd' ? [dx, dz] : [-dx, -dz]; const before = new Map(S.changes); S.undo = (S.undo || []).concat([[before, S.labels.slice()]]); ids.forEach(i => { const q = net.edges[i].P, a = q[0], c = q[q.length - 1], k = (c[0] - a[0]) * X[0] + (c[1] - a[1]) * X[1] >= 0 ? 'fwd' : 'rev', l = laneState(net.edges[i]); (k === 'fwd' ? l.f && !l.b : !l.f && l.b) ? S.changes.delete(i) : S.changes.set(i, k); }); S.labels = S.labels.filter(l => !l.ids.some(i => ids.includes(i))); S.labels.push({ ids, text: `${e.n} one-way ${v === 'fwd' ? f : bk}` }); rerun(); return; } change(ids, set, `${e.n} ${v === 'two' ? 'two-way' : v === 'closed' ? 'closed' : 'one-way ' + (v === 'fwd' ? f : bk)}${S.whole || all.length === 1 ? '' : ' (one block)'}`); });
  }
  $('#close').onclick = () => select(null);
}
const area = r => Math.abs(r.reduce((s, a, i) => { const b = r[(i + 1) % r.length]; return s + a[0] * b[1] - b[0] * a[1]; }, 0) / 2);
const planUI = () => hooks.panel?.();           // games.js draws the Changes panel
function refresh() { if (S.want && S.after) { S.view = S.want; S.want = null; planUI(); } if (S.mode === 'traffic') paintRoads(); legend(); mark(); if (S.sel?.kind === 'street') inspect(); hooks.changed?.(); $('#undo').hidden = !(S.undo?.length); }
function drawClock() { const h = Math.floor(S.hour), m = Math.floor((S.hour - h) * 60 / 5) * 5; $('#clock').textContent = $('#clock2').textContent = `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`; const t = $('#time'); if (document.activeElement !== t || S.play) t.value = S.hour; t.setAttribute('aria-valuetext', $('#clock').textContent); if (cars) $('#carn').textContent = `${num(cars.modelled)} cars${walkers?.people ? `, ${num(walkers.people)} people` : ' moving'}`; const x = S.hour / 24 * 100; $('#nowline').setAttribute('x1', x); $('#nowline').setAttribute('x2', x); }
function drawProfile() { const p = HOURS[S.weekend ? 'weekend' : 'weekday']; $('#prof').setAttribute('d', 'M0 30 ' + Array.from({ length: 49 }, (_, i) => { const h = i / 2; return `L${(h / 24 * 100).toFixed(1)} ${(30 - prof(h % 24) / 9 * 26).toFixed(1)}`; }).join(' ') + ' L100 30Z'); }
function ui() {
  document.querySelectorAll('[data-season]').forEach(b => b.onclick = () => setSeason(b.dataset.season)); $('#time').oninput = e => setTime(+e.target.value); $('#wk').onchange = e => { S.weekend = e.target.value === 'weekend'; drawProfile(); S.lv = -1; setTime(S.hour); };
  $('#play').onclick = () => { S.play = !S.play; $('#play').setAttribute('aria-pressed', S.play); $('#play').setAttribute('aria-label', S.play ? 'Pause the day' : 'Play the day'); }; $('#undo').onclick = () => { const u = S.undo.pop(); if (u) { S.changes = u[0]; S.labels = u[1]; rerun(); } }; $('#homeb').onclick = () => home(); $('#nameb').onclick = () => $('#nameb').setAttribute('aria-pressed', labels.toggle()); for (const [id, k] of [['#zin', .62], ['#zout', 1.6]]) $(id).onclick = () => { const d = cam.position.clone().sub(ctl.target), l = Math.min(7000, Math.max(80, d.length() * k)); fly = { t: 0, a: ctl.target.clone(), b: ctl.target.clone(), p: cam.position.clone(), q: d.setLength(l).add(ctl.target), dur: .4 }; };
  document.addEventListener('click', e => { const b = e.target.closest('[data-about]'), box = e.target.closest('.page'); if (b) { const d = $('#' + b.dataset.about); d.showModal(); d.scrollTop = 0; } else if (box && (e.target === box || e.target.closest('.x'))) box.close(); }); $('#fit').textContent = `The model's busiest-hour flows explain ${Math.round(net.fit.measured.r2 * 100)}% of the variation in ${net.fit.measured.n} measured street directions, with a typical error of ${Math.round(net.fit.measured.rmse)}%. It was tuned to those same counts, so this shows fit, not proof that it predicts the future.`;
  const c = $('#c'); let dn = null; c.addEventListener('pointerdown', e => dn = [e.clientX, e.clientY, performance.now()]); c.addEventListener('pointerup', e => { if (!S.foot && dn && Math.hypot(e.clientX - dn[0], e.clientY - dn[1]) < 6 && performance.now() - dn[2] < 600 && e.button === 0) { select(pick(e.clientX, e.clientY)); } dn = null; }); addEventListener('keydown', e => { if (e.key === 'Escape' && !dlg.open) { $('#hits').hidden = true; select(null); } });
  const streets = [...new Set(net.edges.map(e => e.n))].filter(n => !/Rd Inv|Rinv|Ramp|Unnamed|^Cut|Crossover/.test(n)), q = $('#q'), hits = $('#hits'); let list = [], at = -1; const show = () => { hits.innerHTML = list.map((h, i) => `<li role="option" id="h${i}" aria-selected="${i === at}">${esc(h.t)}<span>${esc(h.s)}</span></li>`).join('') || '<li class="none">Nothing on the peninsula matches. Try a street name.</li>'; hits.hidden = false; q.setAttribute('aria-expanded', true); q.setAttribute('aria-activedescendant', at >= 0 ? 'h' + at : ''); }, go = h => { hooks.close?.(); hits.hidden = true; q.setAttribute('aria-expanded', false); q.value = h.t; q.blur(); if (h.at) { select(null); goTo([h.at, 330, .95, ctl.getAzimuthalAngle()]); } else select(h.sel, true); };
  q.oninput = () => { const v = q.value.trim().toLowerCase(); at = -1; if (v.length < 2) { hits.hidden = true; return; } const a = streets.filter(n => n.toLowerCase().includes(v)).slice(0, 4).map(n => ({ t: n, s: 'Street', sel: { kind: 'street', e: net.edges.reduce((m, e, i) => e.n === n && (m < 0 || e.v > net.edges[m].v) ? i : m, -1) } })), b = []; for (let i = 0; i < parcels.length && b.length < 6; i++) { const p = parcels[i]; if (p[2].toLowerCase().startsWith(v) || p[13].toLowerCase().includes(v)) b.push({ t: p[13] || p[2], s: p[13] ? p[2] : tidy(p[3]), sel: { kind: 'lot', p: i, b: B.list.filter(x => x.p === i).sort((x, y) => y.top - x.top)[0]?.i ?? -1 } }); } list = sports.places.filter(p => p[0].toLowerCase().includes(v)).slice(0, 3).map(p => ({ t: p[0], s: p[1], at: [p[2], 0, p[3]] })).concat(a, b).slice(0, 8); show(); };
  q.onkeydown = e => { if (hits.hidden) return; if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); at = (at + (e.key === 'ArrowDown' ? 1 : -1) + list.length) % list.length; show(); } if (e.key === 'Enter' && list.length) go(list[Math.max(0, at)]); }; hits.onpointerdown = e => { const li = e.target.closest('[role=option]'); if (li) { e.preventDefault(); go(list[+li.id.slice(1)]); } }; q.onblur = () => setTimeout(() => hits.hidden = true, 150);
  drawProfile(); planUI();
}

// ---------------------------------------------------------------- frame
let last = 0, shT = 0, shL = 0, shAt = '', tally = 0; const pace = new Pace(); function frame(dt) {
  if (S.foot) fly = null; if (S.menu && !fly && !calm) { const [, r, p, a] = MENU; cam.position.setFromSphericalCoords(r, p, a + Math.sin((S.sway = (S.sway || 0) + dt) * .06) * .16).add(ctl.target); dirty = true; } if (fly) { fly.t = Math.min(1, fly.t + dt / fly.dur); const e = 1 - (1 - fly.t) ** 4; ctl.target.lerpVectors(fly.a, fly.b, e); cam.position.lerpVectors(fly.p, fly.q, e); if (fly.t >= 1) fly = null; }
  const walk = S.foot && hooks.foot(dt); if (!walk) ctl.update(); const d = walk || cam.position.distanceTo(ctl.target); cam.near = walk ? .35 : Math.max(2, d * .03); cam.far = d + 14000; frameView(walk || calm ? 1 : Math.min(1, dt * 7)); cam.updateProjectionMatrix(); haze.near = d + 2200; haze.far = d + 9500; sky.position.copy(cam.position); water.position.x = cam.position.x; water.position.z = cam.position.z;
  const gy = T.h(cam.position.x, cam.position.z) + 6; if (!walk && cam.position.y < gy) cam.position.y = gy; look(cam); nearFirst(blocks);
  hooks.years?.(dt); if (S.play) setTime(S.hour + dt * .4); if (S.past) { if (S.live) uni.time.value += dt; } else { if (S.live) { uni.time.value += dt; cars.step(dt); if (walkers) { walkers.season = S.season; walkers.step(dt, cars, S.weekend); if ((tally += dt) > .5) { tally = 0; drawClock(); } } } cars.draw(d); walkers?.draw(d, S.mode); hooks.frame?.(dt, d); corners.show(d, S.mode); corners.update(cars); R.markMesh.visible = S.mode !== 'traffic' && d < 2200; }
  const live = d < 700 && !S.lite; if (live !== S.live) { S.live = live; cars?.cast(live); walkers?.cast(live); shadowDirty = true; }
  shT += dt; shL += dt; const box = shadeBox(d, ctl.target), at = box.join();   // shadows depend on the sun, not the camera, so turning around redraws nothing
  if ((shadowDirty || at !== shAt) && shT > .06 || !live && d < 700 && shT > 2 || test) { shT = shL = 0; shadowDirty = false; shAt = at; const [r, x, z] = box, sc = sun.shadow.camera, st = r * 2 / sun.shadow.mapSize.x; sc.left = sc.bottom = -r; sc.right = sc.top = r; sc.near = 10; sc.far = 9000; sc.updateProjectionMatrix(); sun.shadow.bias = -Math.min(3.6, .08 + st * 1.6) / 8990; sun.shadow.normalBias = Math.min(.6, .03 + st * .8); sun.target.position.set(x, 0, z); sun.position.copy(sun.target.position).addScaledVector(S.dir, 4200); sun.target.updateMatrixWorld(); sun.updateMatrixWorld(); ren.shadowMap.needsUpdate = true; } else if (live && shL > (d < 250 ? .03 : .06)) { shL = 0; ren.shadowMap.needsUpdate = true; }
  if (trees.update(cam, d)) shadowDirty = true; labels.update(cam, d, ctl.getPolarAngle(), S.mode, S.past);
  if (finish) { scene.fog = null; finish.render(scene, cam, { range: d, exposure: ren.toneMappingExposure * (walk ? 1 + uni.night.value * .9 : 1), look: S.mode === 'model' ? 1 : 0, night: uni.night.value }); } else ren.render(scene, cam);
}
function loop(t) { const dt = Math.min(.1, (t - last) / 1000 || .016); last = t; if (!test && !document.hidden) { frame(dt); const less = pace.tick(dt, ren.getPixelRatio(), !!finish); if (less) { if (less.ratio) { ren.setPixelRatio(less.ratio); size(); } else { finish.dispose(); finish = null; scene.fog = haze; } S.lite = !finish; } } if (!test) requestAnimationFrame(loop); }
window.twin = { S, goTo, PLACES, setMode, setTime, setSeason, select, pick, frame, step: (n, dt = .1) => { for (let i = 0; i < n; i++) cars.step(dt); }, get cars() { return cars; }, get walkers() { return walkers; }, get net() { return net; }, get parcels() { return parcels; }, get B() { return B; }, change, hooks, get after() { return S.after; }, get base() { return base; } };
const verse = { done: false, skip: false }, shown = () => performance.getEntriesByName('first-contentful-paint')[0]?.startTime ?? performance.now();
function lift() { verse.done = true; const left = waitLeft(performance.now(), shown(), verse.skip, !!location.hash); left ? setTimeout(() => document.body.classList.add('ready'), left) : document.body.classList.add('ready'); }
for (const e of ['pointerdown', 'keydown']) addEventListener(e, () => { verse.skip = true; if (verse.done) document.body.classList.add('ready'); }, { once: true });
let begun = false;
function fail(e) { console.error(e); if (begun) return; begun = true; $('#load').innerHTML = `<h1>The city didn't load</h1><p>${/WebGL/i.test(e?.message) ? 'This browser has 3D graphics turned off. Try Chrome or Safari on a computer.' : 'Some map data didn\'t arrive. Check your connection and reload the page.'}</p>`; }
addEventListener('error', e => { if (!begun && e.error && /app\.js/.test(e.filename)) fail(e.error); });
const ready = boot().catch(e => { fail(e); return new Promise(() => {}); });
// index.js calls this once every control is connected, so nothing on screen is ever dead.
function begin() { if (begun) return; begun = true; $('#bar').style.width = '100%'; requestAnimationFrame(t => { loop(t); lift(); }); }

const redraw = () => { dirty = shadowDirty = true; }, setBase = s => { base = s; };
export { trunk, load, begin, openWay, W, calm, MENU, PLACES, SRC, tag, HM, show, drafting, dress, city, uni, snowy, parcelAt, edgeAt, buildingAt, streets, S, hooks, ready, redraw, setBase, $, esc, num, small, row, sec, ramp, prof, parcels, net, B, T, cars, base, od, scene, cam, ctl, select, goTo, setMode, setTime, setSeason, change, inspect, paintRoads, useFlows, refresh, ground, trees, labels, blocks, R };
