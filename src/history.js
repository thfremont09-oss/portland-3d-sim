// "Through the years": the City view with a year slider. Buildings rise in the year they were built, and streets and the shoreline
// step back to what old maps show. Lost buildings (lost.js) are in for three places only, and the panel says so.
// Data and sources: scripts/history.py and scripts/lost.py. While S.past is a year, the cars, people, parking and paint of today are hidden and paused.
import * as THREE from 'three';
import { S, $, esc, hooks, city, T, net, B, parcels, uni, scene, ground, trees, labels, blocks, R, goTo, select, redraw, tag, calm } from './main.js';
import { Mesh3, inRing, makeRail, pts, rgb } from './city.js';
import { risen } from './facade.js';
import { makeLost, STATION } from './lost.js';
import * as sound from './sound.js';

const FIRST = 1785, NOW = new Date().getFullYear(), body = document.body, panel = $('#past'), bar = $('#pyears'), playb = $('#pplay'), AWAY = 5;
const MAPS = { 1889: 'a map surveyed in 1889', 1914: 'a map surveyed in 1914', 1944: 'a map surveyed in 1943 and 1944', 1956: 'a map made from 1956 air photos', 1975: 'map changes made from 1975 air photos' };
const FRANKLIN = [[730, 0, -200], 1150, .78, -.35], FIRE = [[560, 0, 40], 1500, .8, -.35], DEPOT = [[-1262, 0, 690], 300, 1.08, 1.75];
const TOLD = [       // what the line under the slider says from each year on. Sources are in scripts/history.py and on the About panel.
  [0, 'The harbor still comes up to Fore Street, but we have no map this old. Streets and shore are from 1889, so they are too new for this year.'],
  [1853, 'Commercial Street is finished, on filled harbor. The other streets and the shore are from an 1889 map.'],
  [1857, 'An 1857 map shows the blocks that burned nine years later. Heights and looks there are guesses. Streets and shore are from an 1889 map.'],
  [1866, 'The Great Fire of July 4 destroys 1,500 to 1,800 buildings. About 600 of them could be traced, so they are gone from here on. Streets and shore are from an 1889 map.'],
  [1867, 'The years after the Great Fire. Pale buildings along Franklin Street are on maps from 1886 or 1896, but may be newer than this. Streets and shore are from 1889.'],
  [1886, 'An 1886 fire insurance map shows the buildings along Franklin Street that lasted until 1954. Streets and shore are from an 1889 map.'],
  [1889, 'Streets and shore are from a map surveyed in 1889. Back Cove still reaches into Bayside and Deering Oaks.'],
  [1896, 'Fire insurance maps from 1886, 1896 and 1909 date the lost buildings along Franklin Street. Streets and shore are from an 1889 map.'],
  [1914, 'Streets and shore are from a map surveyed in 1914. Part of Back Cove has been filled in. Pale buildings along Franklin Street went up between a 1909 map and a 1954 one.'],
  [1944, 'Streets and shore are from a map surveyed in 1943 and 1944. More of the cove is filled in.'],
  [1954, 'A 1954 fire insurance map shows the buildings along old Franklin Street, with their use, floors and walls.'],
  [1956, 'Streets are from a map made from 1956 air photos.'],
  [1958, 'The city clears Vine, Deer and Chatham streets: 92 homes and 27 businesses.'],
  [1960, 'Streets are from a map made from 1956 air photos. Old Franklin Street is still a narrow city street.'],
  [1961, 'Union Station comes down on August 31, a year after the last train.'],
  [1962, 'Streets are from a map made from 1956 air photos. Old Franklin Street is still a narrow city street.'],
  [1967, 'Clearing starts for the Franklin Arterial: 130 homes and businesses, and parts of Lancaster, Oxford, Federal and Newbury streets.'],
  [1969, 'The Franklin Arterial replaces the old, narrower Franklin Street.'],
  [1971, 'I-295 opens, partly on newly filled land in Back Cove.'],
  [1973, 'I-295 and the Franklin Arterial are both open.'],
  [1975, 'Air photos show the Spring Street extension in place of the west end of Middle Street.'],
  [1977, 'No map we use dates the streets added after 1975, so most of them wait until today.'],
  [1997, 'The Casco Bay Bridge replaces the Portland Bridge.'],
  [1999, 'No map we use dates the streets added after 1975, so most of them wait until today.'],
];
let H, lost = null, at = NOW, playing = 0, until = NOW, root, laid = [], shores = {}, depth, period = null, sweep = 0, wasLoud = false, count = [];
const has = (a, b, y) => a <= y && y < b, waterYear = y => y < 1914 ? 1889 : y < 1944 ? 1914 : y < 1971 ? 1944 : 0;
const since = y => y === 1889 ? 0 : y;           // the oldest map is all we have for anything earlier
const built = n => H.buildings[n] || [0, 0];

// ---------------------------------------------------------------- load once, the first time it is opened
async function load() {
  if (H) return true;
  try { const r = await fetch('data/history.json'); if (!r.ok) throw new Error(r.status); const d = await r.json(); if (d.count !== city.buildings.length || d.edges !== net.edges.length) throw new Error('history.json does not match city.json or net.json. Run scripts/history.py again.'); H = d; }
  catch (e) { console.warn('history did not load', e); return false; }
  const P = B.geo.attributes.position.count, born = new Uint16Array(P * 2); count = new Array(NOW + 2).fill(0);
  for (const b of B.list) { const [y, how] = built(b.n), v = (y || 9999) * 2 + (how === 4 || how === 5 || how === 7 ? 1 : 0), lo = Math.round((b.base + 20) * 100); for (let i = b.start; i < b.end; i++) { born[i * 2] = v; born[i * 2 + 1] = lo; } if (y) count[Math.max(0, Math.min(NOW, y))]++; }
  for (let y = 1; y <= NOW; y++) count[y] += count[y - 1];
  const a = new THREE.BufferAttribute(born, 2); for (const m of blocks) m.geometry.setAttribute('born', a); depth = risen(uni);
  for (const l of labels.all) { if (l.b !== undefined) l.from = built(l.b)[0] || 9999; if (l.e !== undefined) l.from = since(H.streets[l.e]); }
  roads(); drawBars();
  try { lost = await makeLost(net, H, T, uni, city.buildings.length); root.add(lost.group); for (const t of trees.all) t.lost = lost.list.filter(b => t.x >= b.box[0] - 1 && t.x <= b.box[2] + 1 && t.z >= b.box[1] - 1 && t.z <= b.box[3] + 1); labels.all.push({ text: 'Union Station', kind: 'mark', x: -1312, z: 642, y: T.h(-1312, 642) + 44, rank: 5, from: STATION[0], to: STATION[1], old: true }); labels.all.sort((a, b) => a.rank - b.rank); } catch (e) { console.warn('lost buildings did not load', e); }
  return true;
}
function drawBars() {                            // how many of today's buildings went up in each five years
  const n = [], step = 5; for (let y = FIRST; y < NOW; y += step) n.push(count[Math.min(NOW, y + step - 1)] - count[y - 1]); const top = Math.max(...n), w = 100 / ((NOW - FIRST) / step);
  $('#pbars').setAttribute('d', n.map((v, i) => `M${(i * w + .12).toFixed(2)} 30V${(30 - v / top * 28).toFixed(2)}h${(w - .24).toFixed(2)}V30z`).join(''));
}

// ---------------------------------------------------------------- streets and bridges, one mesh for each pair of first and last years
function roads() {
  root = new THREE.Group(); root.userData.old = true; root.visible = false; scene.add(root); const sets = new Map(), set = (a, b) => { const k = a + '-' + b; return sets.get(k) || sets.set(k, { a, b, m: new Mesh3() }).get(k); };
  const TOP = rgb('#8f8c84'), SIDE = rgb('#a19c90'), up = [0, 1, 0];
  const lay = (m, e, dy) => {
    const h = e.w / 2, n = e.P.length; R.ribbon(m, e, -h, h, dy, TOP);
    for (const k of [0, n - 1]) { const [x, z] = e.P[k], y = e.y[k] + dy - .01, s = m.count; m.v(x, y, z, ...up, TOP); for (let i = 0; i <= 12; i++) { const t = i / 12 * 6.2832; m.v(x + Math.cos(t) * h, y, z + Math.sin(t) * h, ...up, TOP); if (i) m.tri(s, s + i + 1, s + i); } }
    for (let i = 1; i < n; i++) {                // sides wherever it stands clear of the ground
      const p = e.P[i - 1], q = e.P[i]; if (Math.max(e.y[i - 1] - T.h(...p), e.y[i] - T.h(...q)) < 1.2) continue;
      for (const s of [-1, 1]) { const o = s * h, N = [e.N[i][0] * s, 0, e.N[i][1] * s], v = [[p, i - 1, -1.2], [q, i, -1.2], [q, i, .9], [p, i - 1, .9]].map(([c, j, y]) => m.v(c[0] + e.N[j][0] * o, e.y[j] + y, c[1] + e.N[j][1] * o, ...N, SIDE)); m.tri(v[0], v[1], v[2]); m.tri(v[0], v[2], v[3]); }
      if (e.piers && i % 5 === 0) { const c = e.N[i], d = [c[1], -c[0]], k = [[-h, -1], [h, -1], [h, 1], [-h, 1]].map(([a, b]) => [q[0] + c[0] * a + d[0] * b, q[1] + c[1] * a + d[1] * b]); k.forEach((a, j) => { const b = k[(j + 1) % 4], L = Math.hypot(b[0] - a[0], b[1] - a[1]), N = [(b[1] - a[1]) / L, 0, -(b[0] - a[0]) / L], v = [m.v(a[0], -2, a[1], ...N, SIDE), m.v(b[0], -2, b[1], ...N, SIDE), m.v(b[0], e.y[i], b[1], ...N, SIDE), m.v(a[0], e.y[i], a[1], ...N, SIDE)]; m.tri(v[0], v[1], v[2]); m.tri(v[0], v[2], v[3]); }); }
    }
  };
  net.edges.forEach((e, i) => { const y = H.streets[i]; if (y < 9999) lay(set(since(y), 9999).m, e, .37 + i % 5 * .008); });
  H.gone.forEach((g, i) => {
    const raw = []; for (let k = 0; k < g.p.length; k += 2) raw.push([g.p[k], g.p[k + 1]]); const P = [raw[0]], bridge = /Bridge/.test(g.n);
    for (let k = 1; k < raw.length; k++) { const a = raw[k - 1], b = raw[k], n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 6)); for (let j = 1; j <= n; j++) P.push([a[0] + (b[0] - a[0]) * j / n, a[1] + (b[1] - a[1]) * j / n]); }
    const N = P.map((p, k) => { const a = P[Math.max(0, k - 1)], b = P[Math.min(P.length - 1, k + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; });
    const e = { P, N, w: g.w, y: P.map(p => Math.max(T.h(...p), bridge ? 5 : 1.6)), piers: bridge }; if (bridge) for (let n = 0; n < 12; n++) e.y = e.y.map((y, k) => Math.max(y, ((e.y[k - 1] ?? y) + (e.y[k + 1] ?? y)) / 2));   // ease onto the banks
    laid[i] = { ...g, P, from: since(g.from) }; lay(set(since(g.from), g.to).m, e, .42 + i % 4 * .008);
    if (g.n) { const k = P.length >> 1, a = P[k - 1], b = P[k], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, main = /Franklin|Middle|Bridge/.test(g.n); for (const j of P.length > 90 && !bridge ? [P.length >> 2, P.length * 3 >> 2] : [k]) labels.all.push({ text: g.n, kind: main ? 'main' : 'side', x: P[j][0], z: P[j][1], y: e.y[j] + 1, dx: (b[0] - a[0]) / l, dz: (b[1] - a[1]) / l, rank: main ? 4 : 6, from: since(g.from), to: g.to, old: true }); }
  });
  labels.all.sort((a, b) => a.rank - b.rank);
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .95, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -.5, polygonOffsetUnits: -1 });
  for (const { a, b, m } of sets.values()) { const o = new THREE.Mesh(m.build(), mat); o.receiveShadow = true; o.userData = { a, b }; root.add(o); }
}

function rails(k) {                              // today's tracks, minus the parts over open water
  const keep = []; for (const r of city.rail) { let run = []; const end = () => { if (run.length > 2) keep.push(run); run = []; }; for (let i = 0; i < r.length; i += 2) T.h(r[i] / 10, r[i + 1] / 10) < .5 || inWater(k, r[i] / 10, r[i + 1] / 10) || i && inWater(k, (r[i] + r[i - 2]) / 20, (r[i + 1] + r[i - 1]) / 20) ? end() : run.push(r[i], r[i + 1]); end(); }
  return makeRail({ rail: keep }, T);
}

// ---------------------------------------------------------------- old shoreline
const inWater = (k, x, z) => !!k && H.water[k].some(r => inRing(r.R ||= pts(r[0]), x, z));
function shore(k) {                              // today's edge, minus the parts that were open water, plus the old edge
  if (shores[k]) return shores[k]; const m = new Mesh3(), c = rgb('#8d8a80'), lip = v => v[0] <= T.x0 + 1 || v[1] <= T.z0 + 1 || v[0] >= T.x0 + T.W - 1 || v[1] >= T.z0 + T.H - 1;
  const edge = (r, old) => r.forEach((a, i) => {
    const b = r[(i + 1) % r.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (!L || lip(a) && lip(b)) return; const n = Math.ceil(L / 8), N = [(b[1] - a[1]) / L, 0, -(b[0] - a[0]) / L];
    for (let j = 0; j < n; j++) { const [p, q, mid] = [j / n, (j + 1) / n, (j + .5) / n].map(t => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); if (old ? T.h(...mid) < .5 : [[0, 0], [14, 0], [-14, 0], [0, 14], [0, -14]].some(o => inWater(k, mid[0] + o[0], mid[1] + o[1]))) continue; const v = [[p, -2], [q, -2], [q, Math.max(.9, T.h(...q)) + .1], [p, Math.max(.9, T.h(...p)) + .1]].map(([w, y]) => m.v(w[0], y, w[1], ...N, c)); m.tri(v[0], v[1], v[2]); m.tri(v[0], v[2], v[3]); }
  });
  city.ocean.flat().forEach(r => edge(pts(r), false)); if (k) H.water[k].forEach(r => edge(pts(r[0]), true));
  const o = new THREE.Mesh(m.build(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .9, side: THREE.DoubleSide })); o.receiveShadow = true; o.visible = false; o.add(new THREE.Mesh(rails(k), new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide }))); root.add(o); return shores[k] = o;
}
hooks.oldGround = () => ({ water: H.water[waterYear(S.past)] || [] });

// ---------------------------------------------------------------- what is on screen in a given year
const near = (P, x, z, r) => { for (let i = 1; i < P.length; i++) { const a = P[i - 1], b = P[i], dx = b[0] - a[0], dz = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz || 1))); if (Math.hypot(x - a[0] - dx * t, z - a[1] - dz * t) < r) return true; } return false; };
function away(hide) {                            // camera layers hide things without touching the `visible` their own files keep changing
  for (const o of scene.children) if (!o.userData.old && !o.isLight) o.traverse(c => { if (hide) { c.layers.set(AWAY); c.userData.away = true; } else if (c.userData.away) { c.layers.set(0); c.userData.away = false; } });
}
hooks.stood = i => { const y = built(B.list[i].n)[0]; return y > 0 && y <= S.past; };
hooks.laid = i => since(H.streets[i]) <= S.past;
let treesFor = '';
function plant(y) {                              // today's trees, minus any standing in old water or an old street
  const k = waterYear(y), live = laid.map((g, i) => has(g.from, g.to, y) ? i : -1).filter(i => i >= 0), key = k + ':' + live + ':' + (lost?.count(y) || 0); if (key === treesFor) return; treesFor = key;
  for (const t of trees.all) t.off = inWater(k, t.x, t.z) || live.some(i => near(laid[i].P, t.x, t.z, laid[i].w / 2 + .5)) || !!t.lost?.some(b => lost.stood(b, y)); trees.at.x = 1e9;
}
function apply(y) {
  const past = y < NOW ? Math.floor(y) : null, was = S.past; S.past = past; uni.year.value = past === null ? 0 : y;
  if (past === null) {
    if (was !== null) { away(false); root.visible = false; for (const m of blocks) m.customDepthMaterial = undefined; for (const t of trees.all) t.off = false; treesFor = ''; trees.at.x = 1e9; period = null; ground.draw(null); body.classList.remove('past'); if (wasLoud) sound.toggle(true); wasLoud = false; }
  } else {
    if (was === null) { away(true); root.visible = true; for (const m of blocks) m.customDepthMaterial = depth; body.classList.add('past'); wasLoud = sound.state().on; if (wasLoud) sound.toggle(false); }
    if (past !== was) { for (const o of root.children) if (o.userData.a !== undefined) o.visible = has(o.userData.a, o.userData.b, past); for (const o of lost?.group.children || []) o.visible = has(o.userData.a, o.userData.b, past); plant(past); }
    const k = waterYear(past); if (k !== period) { period = k; shore(k); for (const j in shores) shores[j].visible = +j === k; ground.draw(null, hooks.oldGround()); }
  }
  if (S.sel && past !== was) select(null); redraw();
}

// ---------------------------------------------------------------- the panel
const num = n => n.toLocaleString('en-US');
function say() {
  const y = Math.floor(at), today = y >= NOW, n = count[Math.min(y, NOW)], none = B.list.length - count[NOW]; if (+bar.value !== y) bar.value = y; $('#pyear').textContent = today ? 'Today' : y; bar.setAttribute('aria-valuetext', today ? 'Today' : `${y}, ${num(n)} buildings`);
  $('#pcount').textContent = today ? `${num(B.list.length)} buildings` : `${num(n)} of today’s ${num(B.list.length)} buildings${lost?.count(y) ? `, and ${num(lost.count(y))} now gone` : ''}`;
  const told = today ? `Everything is back, with today’s traffic. ${num(none)} buildings show only here, because no record says when they were built.` : TOLD.findLast(t => t[0] <= y)[1]; if ($('#ptold').textContent !== told) $('#ptold').textContent = told;
  document.querySelectorAll('[data-year]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.year === y || b.dataset.year === 'now' && today));
}
function link() { if (!panel.hidden) window.history.replaceState(null, '', '#y=' + Math.floor(at)); }
function set(y, live) { at = Math.max(FIRST, Math.min(NOW, y)); apply(at); say(); if (!live) link(); }
function play(speed, to = NOW) { playing = speed; until = to; playb.setAttribute('aria-pressed', !!speed); playb.setAttribute('aria-label', speed ? 'Pause' : 'Play the years'); }
hooks.years = dt => {
  if (S.past !== null && (sweep += dt) > 1) { sweep = 0; away(true); }   // things that finish loading, or are added, while a past year is showing
  if (!playing) return; const y = Math.min(until, at + playing * Math.min(dt, .1)); set(y, true); if (y >= until) { play(0); link(); }
};
export async function open(y = read(location.hash)) {
  if (y === null) return; const b = $('#pastb'); b.disabled = true; const ok = await load(); b.disabled = false; if (!ok) { b.hidden = true; $('#say').textContent = 'The old maps didn’t load. Try reloading the page.'; $('#say').hidden = false; return; }
  hooks.close(); if (S.tab !== 'city') hooks.tab('city'); if (S.sel) select(null); panel.hidden = false; body.classList.add('years'); set(y); bar.focus({ preventScroll: true });
}
hooks.leavePast = () => { if (panel.hidden) return; play(0); panel.hidden = true; body.classList.remove('years'); at = NOW; apply(NOW); hooks.saveLink?.(); };
export function read(hash) { const m = /^#y=(\d{4})$/.exec(hash); return m ? Math.max(FIRST, Math.min(NOW, +m[1])) : null; }

$('#pastb').onclick = () => open(1889);
$('#pastx').onclick = () => { hooks.leavePast(); $('#pastb').focus(); };
bar.min = FIRST; bar.max = NOW; bar.oninput = () => { play(0); set(+bar.value, true); }; bar.onchange = link;
playb.onclick = () => { if (playing) { play(0); return set(Math.floor(at)); } if (at >= NOW) set(FIRST, true); play(calm ? 4 : 8); };
document.querySelectorAll('[data-year]').forEach(b => b.onclick = () => { play(0); set(b.dataset.year === 'now' ? NOW : +b.dataset.year); });
$('#pfrank').onclick = () => { play(0); set(1964, true); goTo(FRANKLIN); play(1.1, 1976); };
$('#pfire').onclick = () => { play(0); set(1864, true); goTo(FIRE); play(.6, 1867); };
$('#pstation').onclick = () => { play(0); set(1950); goTo(DEPOT); };
addEventListener('hashchange', () => { const y = read(location.hash); if (y !== null && y !== Math.floor(at)) open(y); else if (y === null && location.hash) hooks.leavePast(); });
addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.hidden && !S.sel && !$('#about').open) { e.stopPropagation(); hooks.leavePast(); $('#pastb').focus(); } }, true);

// ---------------------------------------------------------------- clicking something in a past year
hooks.lostHit = (x, y, z) => { const b = lost?.at(x, z, S.past, y); return b ? { kind: 'lost', i: b.i } : null; };
hooks.lost = i => lost.list[i];
const WALLS = ['wood', 'brick', 'concrete block', 'metal'], cap = s => s[0].toUpperCase() + s.slice(1), few = n => n % 1 ? `${n - .5} and a half` : `${n}`;
function lostCard(b) {                           // [name, line under it, facts, note]
  const p = (t, k) => `<p>${esc(t)} ${tag(k)}</p>`, to = b.span[1];
  if (b.use === 'station') return ['Union Station', 'Railroad station, by Bradlee, Winslow & Wetherell', p('Opened June 25, 1888', 'p') + p('Taken down August 31, 1961', 'p') + p('Clock tower about 138 feet', 'p'), 'The outline is from a 1954 fire insurance map. The tower’s height is from a railroad history. Another source says 188 feet, but a 1909 photo fits 138. Other heights and the details are our estimate, judged from that photo.'];
  if (b.map === 1857) return [b.name || (b.use === 'block' ? 'Business block' : b.use === 'building' ? 'Building' : 'Church or public building'), 'Lost in the Great Fire', p('On a map from 1857', 'p') + p('Burned July 4, 1866', 'o'), 'It is inside the burned area drawn on an 1866 map. Its spot can be off by 10 to 30 meters. The map gives no heights, walls or build years, so its looks are a guess.'];
  const n = [...new Set(b.floors.filter(Boolean))].sort((a, c) => c - a)[0], what = `${n ? `${few(n)} ${n === 1 ? 'floor' : 'floors'}, ` : ''}${WALLS[b.made]} walls`;
  const age = b.seen && !b.missing ? `It was there by ${b.seen} and could be older. No earlier map we use shows this spot this clearly, so it is pale before that.` : `It was built, or rebuilt in this shape, between ${b.missing || 1909} and ${b.seen || 1954}, so it is pale until ${b.seen || 1954}.`;
  return [b.name || cap(b.use), b.name ? cap(b.use) : '', p(cap(what), 'p') + p(b.seen ? `On a map from ${b.seen}${b.missing ? `, not on the ${b.missing} one` : ''}` : 'On a map from 1954, not on the 1909 one', 'p') + (b.how === 0 ? p(to === 1958 ? 'Cleared in 1958' : 'Cleared from 1967 for a wider road', to === 1958 ? 'p' : 'o') : b.how === 1 ? p(`Gone by ${to}, when something newer went up here`, 'o') : p(`Gone by about ${to}`, 'g')), `From fire insurance maps. The shape and use are from 1954. ${age} Height, windows and colors are our estimate.`];
}
hooks.oldAt = (x, z) => {
  const g = laid.findIndex(g => has(g.from, g.to, S.past) && near(g.P, x, z, g.w / 2 + 1)); if (g >= 0) return { kind: 'gone', g };
  if (inWater(waterYear(S.past), x, z)) return { kind: 'water' }; const p = parcels.findIndex(p => x >= p.box[0] && x <= p.box[2] && z >= p.box[1] && z <= p.box[3] && p.R.some(r => inRing(r, x, z))); return p >= 0 ? { kind: 'empty', p } : null;
};
const HOW = [   // [sentence, tag, note], by the code in history.json
  y => [`Built in ${y}`, 'c', 'From the city assessor.'], (y, w) => [`Built ${w ? w.replace(/^c\. ?/, 'about ') : 'in ' + y}`, 'c', 'From the city’s historic building survey.'], (y, w) => [`Built in ${y}`, 'p', w || ''],
  (y, w) => [`Built ${w ? w.replace(/^c\. ?/, 'about ') : 'about ' + y}`, 'c', 'From the city’s historic building survey, which isn’t sure of the year.'], () => ['Built about 1900', 'g', 'The assessor wrote 1900, which often stands for “old, not sure”.'],
  y => [`Shown from ${y}`, 'g', 'There is more than one building on this lot. This one gets the main one’s year.'], () => ['Built since 2020', 'm', 'It wasn’t there when the laser scan was flown.'], y => [`Shown from ${y}`, 'o', 'The record is older, but old maps show water here.'],
];
const SOURCED = { 1853: 'Finished in 1853', 1954: 'Opened in 1954', 1969: 'Rebuilt in the late 1960s', 1971: 'Opened in 1971', 1997: 'Opened in 1997', 2007: 'Open by 2007' };
hooks.pastCard = s => {
  let name, sub = '', line, note = ''; const p = parcels[s.p], today = p && (p[13] || p[2]);
  if (s.kind === 'lost') [name, sub, line, note] = lostCard(lost.list[s.i]);
  else if (s.kind === 'lot') { const [y, how, w] = built(B.list[s.b].n), [t, k, n] = HOW[how](y, w); name = today || 'Building'; sub = p?.[13] ? p[2] : ''; line = `<p>${esc(t)} ${tag(k)}</p>`; note = n; if (p?.[13]) note += ' The name is today’s.'; }
  else if (s.kind === 'street') { const y = H.streets[s.e]; name = net.edges[s.e].n; line = `<p>${SOURCED[y] || (y === 1889 ? 'On the oldest map, from 1889' : `First seen on the ${y === 1944 ? '1943-44' : y} map`)} ${tag(SOURCED[y] ? 'p' : 'o')}</p>`; if (!SOURCED[y]) note = `Compared with ${MAPS[y]}. It may be older. Small lanes were often left off.`; }
  else if (s.kind === 'gone') { const g = H.gone[s.g]; name = g.n || 'A street that is gone'; line = `<p>Gone by ${g.to} ${tag([1967, 1958, 1954, 1997, 1969].includes(g.to) ? 'p' : 'o')}</p>`; note = g.n ? 'Its line was traced from an old map, so it can be off by a house or so.' : 'Traced from an old map that doesn’t give its name.'; }
  else if (s.kind === 'water') { name = 'Water'; line = `<p>Filled in later ${tag('o')}</p>`; note = `Traced from ${MAPS[waterYear(S.past)]}. The edge can be off by 50 meters or more.`; }
  else { name = today || 'Lot'; line = '<p>Nothing from this year still stands here</p>'; note = 'There may have been a building that is gone now. We have those only for old Franklin Street, Union Station and the 1866 fire.'; }
  $('#info').innerHTML = `<header><div><h2>${esc(name)}</h2>${sub ? `<p>${esc(sub)}</p>` : ''}</div><button class="x" id="close" aria-label="Close"><svg viewBox="0 0 20 20"><path d="M5 5l10 10M15 5L5 15"/></svg></button></header><div class="facts">${line}${note ? `<small>${esc(note.trim())}</small>` : ''}</div>`;
  $('#close').onclick = () => select(null);
};
