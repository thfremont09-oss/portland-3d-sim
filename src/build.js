// "Put a building here": shape a new building on a lot, then see what it does to traffic, parking and property value.
// Plans live in the web address (#b=...), so a link carries them. Nothing is sent to a server.
import { packView } from './layers.js';
import * as THREE from 'three';
import { inRing, blockOf } from './city.js';
import { facade } from './facade.js';
import { S, hooks, uni, scene, cam, ctl, T, B, net, parcels, od as everyday, small, goTo, $, esc, num, row, select, inspect, redraw } from './main.js';
import { groups, closed, fullAt, load } from './parking.js';
import { spaces } from './lots.js';
import { ghosts, toggle } from './planning.js';
import { split, MODES } from './travel.js';
import { USES, area, corners, inside, fit, grow, height, tripsOf, pack, unpack, clamp } from './plan.js';

const FT = 3.2808, SQ = 10.764, MIL = 12.58, WALK = 400, MOST = 12, PARK = 2;
const place = p => parcels[p][2] || parcels[p][13] || 'lot ' + parcels[p][1], tidyId = p => parcels[p][1].replace(/\s+/g, '_');
const about = n => n >= 1000 ? Math.round(n / 50) * 50 : n >= 100 ? Math.round(n / 10) * 10 : Math.round(n);
const pct = v => `${Math.round(v * 100)}%`, rest = m => `${100 - ['walk', 'bus', 'bike'].reduce((s, k) => s + Math.round(m[k] * 100), 0)}%`;
const money = n => n >= 1e6 ? `$${(n / 1e6).toFixed(n < 1e7 ? 1 : 0)} million` : `$${num(Math.round(n / 1000) * 1000)}`;

export const plans = [];
const twins = p => parcels[p].twins ??= parcels.flatMap((q, i) => q[15] === parcels[p][15] && q.box.every((v, k) => Math.abs(v - parcels[p].box[k]) < .3) ? [i] : []);
const planOn = p => plans.find(x => twins(x.p).includes(p));


// ---------------------------------------------------------------- what it holds and what it does

const gross = b => b.w * b.d * b.floors * SQ, floorsOf = (b, i) => Math.max(1, b.floors || Math.round(b.h / 3.3));
const like = {};
function compare(use) {                          // building value per square foot of floor, middle half of the peninsula's lots of this kind
  if (like[use]) return like[use]; const floor = new Map(), seen = new Set(), out = [], size = [];
  for (const b of B.list) if (b.p >= 0) floor.set(b.p, (floor.get(b.p) || 0) + area(b.ring) * SQ * floorsOf(b));
  parcels.forEach((p, i) => { const k = p.box.join(); if (!USES[use].like.test(p[3]) || seen.has(k) || !p[9]) return; seen.add(k); const f = twins(i).reduce((s, t) => s + (floor.get(t) || 0), 0); if (f < 400) return; out.push(p[9] / f); if (p.homes > 3) size.push(f / p.homes); });
  const at = (l, q) => l.sort((a, b) => a - b)[Math.floor(l.length * q)]; return like[use] = { lo: at(out, .25), hi: at(out, .75), n: out.length, size: at(size, .5) || 1050 };
}
const homesFor = b => !USES[b.use].homes ? 0 : Math.max(1, Math.floor(b.w * b.d * (b.floors - (USES[b.use].shop ? 1 : 0)) * SQ / compare('apts').size));
const homesIn = b => USES[b.use].homes && b.floors > (USES[b.use].shop ? 1 : 0) ? b.homes ?? homesFor(b) : 0;
const shopsIn = b => b.use === 'shops' ? gross(b) / 1000 : USES[b.use].shop ? b.w * b.d * SQ / 1000 : 0, officeIn = b => b.use === 'office' ? gross(b) / 1000 : 0;
const within = (b, ring) => { const C = corners(b); return ring.some(q => inRing(C, q[0], q[1])) || C.some(q => inRing(ring, q[0], q[1])) || inRing(ring, b.x, b.z); };
const replaced = b => B.list.filter(o => twins(b.p).includes(o.p) && within(b, o.ring));
function gone(b) {                               // homes, offices and shops in the buildings it replaces, as a share of the lot's floor space
  const on = B.list.filter(o => twins(b.p).includes(o.p)), out = replaced(b), f = l => l.reduce((s, o) => s + area(o.ring) * floorsOf(o), 0), p = parcels[b.p], share = on.length ? f(out) / f(on) : 0, k = f(out) * SQ / 1000;
  return { n: out.length, share, homes: Math.round((p.homes || p[5] || 0) * share), office: /^OFFICE/.test(p[3]) ? k : 0, shops: /^RETAIL|^MULTI-USE COM/.test(p[3]) ? k / (p[5] ? 3 : 1) : 0 };
}
const [travel, metro] = await Promise.all(['travel.json', 'transit.json'].map(load));
const spot = net.zones.map(i => [net.nodes[i][0] / 10, net.nodes[i][1] / 10]), stops = metro.stops.map(s => { const e = net.edges[s.e]; let k = 1; while (k < e.S.length - 1 && e.S[k] < s.d) k++; const t = (s.d - e.S[k - 1]) / (e.S[k] - e.S[k - 1] || 1), a = e.P[k - 1], c = e.P[k]; return [a[0] + (c[0] - a[0]) * t, a[1] + (c[1] - a[1]) * t]; });
const ways = (b, kind) => split(travel, spot, net.gates, stops, b.x, b.z, kind);
function people(b, g) {                          // [kind, arriving, leaving, how they travel], new minus replaced
  const net2 = (a, c) => [a[0] - c[0], a[1] - c[1]], h = net2(tripsOf(homesIn(b), 0, 0), tripsOf(g.homes, 0, 0)), w = net2(tripsOf(0, officeIn(b), shopsIn(b)), tripsOf(0, g.office, g.shops));
  return [['homes', ...h, ways(b, 'homes')], ['jobs', ...w, ways(b, 'jobs')]];
}
function mix(b) {                                // how people get to and from the new building itself
  const h = tripsOf(homesIn(b), 0, 0), w = tripsOf(0, officeIn(b), shopsIn(b)), H = h[0] + h[1], W = w[0] + w[1], a = ways(b, 'homes'), c = ways(b, 'jobs'); return Object.fromEntries(MODES.map(m => [m, (a[m] * H + c[m] * W) / (H + W || 1)]));
}
function effect(b) {
  const g = gone(b), parts = people(b, g), cars = parts.reduce((t, [, i, o, q]) => t + (i + o) * q.car, 0), p = parcels[b.p], v = compare(b.use), C = corners(b);
  const lost = spaces.filter(s => inRing(C, s.x, s.z)).length, night = homesIn(b) * b.cars, day = (officeIn(b) + shopsIn(b)) * PARK, when = night >= day ? 21 : 12, over = Math.max(0, (when === 21 ? night : day) - b.spaces);
  const land = p[8] || 0, keep = (p[9] || 0) * (1 - g.share), now = land + (p[9] || 0), f = gross(b);
  return { g, parts, trips: cars, mix: mix(b), lost, night, day, when, over, now, lo: land + keep + f * v.lo, hi: land + keep + f * v.hi, tax: (p.net || 0) * MIL / 1000, v, acres: p[15] / 43560 };
}
function curb(b, e) {                            // spill onto the street, nearest open spaces first
  const near = groups.filter(g => !closed(g.e)).map(g => ({ g, d: Math.hypot(g.spots[0].x - b.x, g.spots[0].z - b.z) })).filter(o => o.d < WALK).sort((a, c) => a.d - c.d), all = near.flatMap(o => o.g.spots), full = q => q.rank < fullAt(q.g.area, e.when) || q.plan && q.plan.b !== b && q.plan.when === e.when, before = all.filter(full).length, free = all.filter(q => !full(q)), take = Math.min(free.length, Math.round(e.over));
  return { all: all.length, before, take, free, none: Math.round(e.over) - take };
}
const zoneNear = b => { let best = net.gates, bd = 1e9; for (let z = net.gates; z < net.zones.length; z++) { const n = net.nodes[net.zones[z]], d = Math.hypot(n[0] / 10 - b.x, n[1] / 10 - b.z); if (d < bd) { bd = d; best = z; } } return best; };
let shift = 0; const MILE = 1.609, short = [];   // trips under a mile that stay on the peninsula
for (let a = net.gates; a < net.zones.length; a++) for (let c = net.gates; c < net.zones.length; c++) if (a !== c && Math.hypot(spot[a][0] - spot[c][0], spot[a][1] - spot[c][1]) * travel.detour / 1000 < MILE) short.push(a * net.zones.length + c);
const shorts = short.reduce((s, i) => s + everyday[i], 0);
hooks.shift = { get: () => shift, set: v => { shift = clamp(Math.round(v) || 0, 0, 50); save(); hooks.recalc?.(); }, cut: () => shorts * shift / 100, share: shorts / everyday.reduce((s, v) => s + v, 0) };
export function trips() {                        // everyday trips plus the new ones, spread like today's trips to and from the peninsula
  if (!plans.length && !shift) return null; const Z = net.zones.length, table = everyday.slice(), to = new Float64Array(Z), from = new Float64Array(Z);
  for (let a = 0; a < Z; a++) for (let b = 0; b < Z; b++) { const q = everyday[a * Z + b]; from[a] += q; to[b] += q; }
  if (shift) for (const i of short) table[i] *= 1 - shift / 100;
  let gate = [0, 0]; for (let g = 0; g < net.gates; g++) gate = [gate[0] + from[g], gate[1] + to[g]];
  for (const b of plans) {
    const h = zoneNear(b); for (const [, come, go, q] of effect(b).parts) for (let z = 0; z < Z; z++) {
      if (z === h) continue; const g = z < net.gates;
      table[z * Z + h] = Math.max(0, table[z * Z + h] + come * (g ? q.far * from[z] / gate[0] : q.inside[z])); table[h * Z + z] = Math.max(0, table[h * Z + z] + go * (g ? q.far * to[z] / gate[1] : q.inside[z]));
    }
  }
  return table;
}
hooks.trips = trips; hooks.plans = () => plans.map(b => ({ text: `${title(b)}, ${place(b.p)}`, trips: effect(b).trips, remove: () => remove(b), open: () => select({ kind: 'lot', p: b.p, b: -1 }, true) }));
const title = b => `${b.floors}-floor ${USES[b.use].name.toLowerCase()}`;
function park() {
  for (const g of groups) for (const q of g.spots) q.plan = null;
  for (const b of plans) { const e = effect(b), c = curb(b, e); c.free.slice(0, c.take).forEach(q => q.plan = { b, when: e.when }); }
}
hooks.newParking = (q, h) => q.plan && (q.plan.when === 21 ? h >= 18 || h < 8 : h >= 9 && h < 17);

// ---------------------------------------------------------------- on the map

const group = new THREE.Group(), skin = facade(uni), edge = new THREE.LineBasicMaterial({ color: '#c21583', toneMapped: false }); scene.add(group);
function draw() {
  for (const m of group.children) m.geometry.dispose(); group.clear();
  for (const b of plans) {
    const C = corners(b), low = Math.min(...C.map(q => T.h(...q))), base = C.reduce((s, q) => s + T.h(...q), 0) / 4, top = base + height(b), m = new THREE.Mesh(blockOf(C, low - .8, base, top, b.floors, { use: USES[b.use].use, h: height(b) }, b.p, net), skin);
    m.castShadow = m.receiveShadow = true; b.low = low; b.top = top; b.ring = C; group.add(m);
    const L = []; C.forEach((a, i) => { const q = C[(i + 1) % 4]; L.push(a[0], top + .15, a[1], q[0], top + .15, q[1], a[0], low, a[1], a[0], top + .15, a[1], a[0], T.h(...a) + .5, a[1], q[0], T.h(...q) + .5, q[1]); });
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(L, 3)); group.add(new THREE.LineSegments(g, edge));
  }
  ghosts();
}
hooks.built = { hides: o => plans.some(b => twins(b.p).includes(o.p) && within(b, o.ring)), any: () => plans.length > 0, covers: (x, z) => plans.some(b => inRing(b.ring || corners(b), x, z)) };
hooks.hit = (x, y, z) => { const b = plans.find(q => q.ring && y < q.top && inRing(q.ring, x, z)); return b ? { kind: 'lot', p: b.p, b: -1 } : null; };

// ---------------------------------------------------------------- handles on the map

const layer = document.createElement('div'); layer.id = 'grips'; layer.hidden = true; $('#names').after(layer);
const GRIPS = [['move', 'Move the building'], ['w', 'Right side', 1], ['w', 'Left side', -1], ['d', 'Back side', 1], ['d', 'Front side', -1], ['turn', 'Turn the building']];
let cur = null; const ray = new THREE.Raycaster(), plane = new THREE.Plane(), hit = new THREE.Vector3(), V = new THREE.Vector3();
const spotOf = (b, [k, , s]) => { const c = Math.cos(b.turn), n = Math.sin(b.turn); return k === 'w' ? [b.x + c * s * b.w / 2, b.z + n * s * b.w / 2] : k === 'd' ? [b.x - n * s * b.d / 2, b.z + c * s * b.d / 2] : k === 'turn' ? [b.x + c * b.w / 2 - n * b.d / 2, b.z + n * b.w / 2 + c * b.d / 2] : [b.x, b.z]; };
const attempt = t => { if (t.w < 3 || t.d < 3 || t.w > 120 || t.d > 120 || !inside(parcels[t.p].R, t)) return false; Object.assign(cur, { x: t.x, z: t.z, w: t.w, d: t.d, turn: t.turn }); if (!cur.set) cur.homes = undefined; draw(); numbers(); return true; };
const pull = (k, s, by) => k === 'turn' ? attempt({ ...cur, turn: cur.turn + by * .05 }) : attempt(grow(cur, k, s, by));
GRIPS.forEach(g => {
  const el = layer.appendChild(document.createElement('button')); el.className = g[0]; el.setAttribute('aria-label', `${g[1]}. Drag, or use the arrow keys.`);
  el.onpointerdown = e => {
    e.preventDefault(); el.setPointerCapture(e.pointerId); el.focus(); const from = { ...cur }, at = ground(e); if (!at) return;
    el.onpointermove = m => {
      const q = ground(m); if (!q) return; const dx = q[0] - at[0], dz = q[1] - at[1], a = from.turn + (g[0] === 'd' ? Math.PI / 2 : 0);
      if (g[0] === 'move') attempt({ ...from, x: from.x + dx, z: from.z + dz }); else if (g[0] === 'turn') attempt({ ...from, turn: from.turn + Math.atan2(q[1] - from.z, q[0] - from.x) - Math.atan2(at[1] - from.z, at[0] - from.x) }); else attempt(grow(from, g[0], g[2], (dx * Math.cos(a) + dz * Math.sin(a)) * g[2]));
    };
    el.onpointerup = el.onpointercancel = () => { el.onpointermove = el.onpointerup = el.onpointercancel = null; settle(); };
  };
  el.onkeydown = e => {
    const v = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] }[e.key]; if (!v) return; e.preventDefault(); e.stopPropagation();
    if (g[0] === 'move') { const a = ctl.getAzimuthalAngle(), c = Math.cos(a), n = Math.sin(a); attempt({ ...cur, x: cur.x + v[0] * c + v[1] * n, z: cur.z - v[0] * n + v[1] * c }); } else pull(g[0], g[2], v[0] - v[1]); clearTimeout(el.wait); el.wait = setTimeout(settle, 500);
  };
});
function ground(e) { ray.setFromCamera(new THREE.Vector2(e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2), cam); plane.set(V.set(0, 1, 0), -(cur.top ?? T.h(cur.x, cur.z))); return ray.ray.intersectPlane(plane, hit) ? [hit.x, hit.z] : null; }
export function gripFrame() {
  const on = cur && S.sel?.kind === 'lot' && planOn(S.sel.p) === cur; layer.hidden = !on || S.tab !== 'plan'; if (layer.hidden) return;
  GRIPS.forEach((g, i) => { const [x, z] = spotOf(cur, g); V.set(x, cur.top + .3, z).project(cam); const el = layer.children[i], ok = V.z < 1 && Math.abs(V.x) < 1 && Math.abs(V.y) < 1; el.style.visibility = ok ? '' : 'hidden'; if (ok) el.style.transform = `translate(${((V.x + 1) / 2 * innerWidth).toFixed(1)}px,${((1 - V.y) / 2 * innerHeight).toFixed(1)}px) translate(-50%,-50%)`; });
}

// ---------------------------------------------------------------- the card

function see(b) { if (!small) return; const a = ctl.getAzimuthalAngle(); goTo([[b.x + Math.sin(a) * 45, 0, b.z + Math.cos(a) * 45], 300, .8, a]); }   // clear of the card on a phone
function settle() { park(); save(); hooks.changed?.(); numbers(); hooks.recalc?.(); }
function add(p) {
  if (plans.length >= MOST) return; const box = fit(parcels[p].R); if (!box) return $('#nofit').hidden = false;
  cur = { p, use: 'apts', floors: 4, spaces: 0, cars: 1, ...box }; plans.push(cur); draw(); settle(); inspect(); if (!small) toggle('plan'); see(cur); S.want = 'diff';
}
function remove(b) { plans.splice(plans.indexOf(b), 1); if (cur === b) cur = null; draw(); settle(); if (S.sel?.kind === 'lot') inspect(); }
export function card(sel) {
  const b = planOn(sel.p); cur = b || null;
  if (!b) { const can = parcels[sel.p].R.length && plans.length < MOST; $('#info header').insertAdjacentHTML('afterend', `<section class="new"><button class="add" id="newb" ${can ? '' : 'disabled'}>Put a building here</button><p class="note" id="nofit" hidden>This lot is too narrow for a building.</p></section>`); $('#newb').onclick = () => add(sel.p); return; }
  const range = (id, label, min, max, step, v) => `<label class="rng">${label} <b id="v-${id}"></b><input type="range" id="b-${id}" min="${min}" max="${max}" step="${step}" value="${v}"></label>`, h = USES[b.use].homes;
  $('#info header').insertAdjacentHTML('afterend', `<section class="new"><h3>Your building<span>A what-if, not a real proposal</span></h3>
    <label class="pickuse">What it's for<select id="b-use">${Object.entries(USES).map(([k, u]) => `<option value="${k}" ${k === b.use ? 'selected' : ''}>${u.name}</option>`).join('')}</select></label>
    ${range('floors', 'Floors', 1, 25, 1, b.floors)}${h ? range('homes', 'Homes', 1, Math.max(2, homesFor(b) * 2), 1, homesIn(b)) : ''}${range('spaces', 'Parking spaces built', 0, 300, 1, b.spaces)}${h ? range('cars', 'Cars per home', 0, 2, .1, b.cars) : ''}
    <p class="lead">Drag the dots on the map to move, stretch or turn it.</p><dl id="b-out"></dl>
    <div class="two"><button class="add" id="b-link">Copy link</button><button class="link" id="b-rm">Remove</button></div><p class="note" id="b-said" role="status"></p></section>`);
  $('#b-use').onchange = e => { b.use = e.target.value; b.homes = undefined; b.set = false; draw(); settle(); inspect(); };
  for (const k of ['floors', 'homes', 'spaces', 'cars']) { const el = $('#b-' + k); if (!el) continue; el.oninput = () => { b[k] = +el.value; if (k === 'homes') b.set = true; if (k === 'floors') { if (!b.set) b.homes = undefined; draw(); } numbers(); }; el.onchange = settle; }
  $('#b-rm').onclick = () => remove(b);
  $('#b-link').onclick = async () => { save(); try { await navigator.clipboard.writeText(location.href); $('#b-said').textContent = 'Link copied. Anyone who opens it sees your buildings.'; } catch { $('#b-said').textContent = 'Copy the address at the top of your browser. It holds your buildings.'; } };
  numbers();
}
function numbers() {
  const b = cur, out = $('#b-out'); if (!b || !out) return; const e = effect(b), c = curb(b, e), put = (id, t) => { const el = $('#v-' + id); if (el) el.textContent = t; }, h = homesIn(b), n = $('#b-homes');
  if (n) { n.max = Math.max(2, homesFor(b) * 2, h); n.value = h; } put('floors', `${b.floors}, about ${Math.round(height(b) * FT)} ft`); put('homes', h); put('spaces', b.spaces); put('cars', b.cars.toFixed(1));
  const p = parcels[b.p], sg = Math.round(e.trips), taxLo = e.lo * MIL / 1000, taxHi = e.hi * MIL / 1000, pc = k => c.all ? Math.round(k / c.all * 100) : 0, per = v => money(v / e.acres);
  out.innerHTML = row('Floor space', `${num(about(gross(b)))} sq ft`, 'o', `${Math.round(b.w * FT)} by ${Math.round(b.d * FT)} ft`)
    + (e.g.n ? row('Replaces', `${e.g.n} building${e.g.n > 1 ? 's' : ''}${e.g.homes ? `, ${e.g.homes} home${e.g.homes > 1 ? 's' : ''}` : ''}`, 'o') : '')
    + row('Car trips, busiest hour', `${sg > 0 ? '+' : ''}${num(sg)}`, 'o', 'National averages, cut to the share of people who would drive from here.')
    + row('How people travel', `${rest(e.mix)} drive`, 'o', `${pct(e.mix.walk)} walk, ${pct(e.mix.bus)} take the bus, ${pct(e.mix.bike)} bike. From distances to real homes and jobs, matched to how Greater Portland commutes.`)
    + row('Cars needing a space', `${num(Math.round(Math.max(e.night, e.day)))} ${e.when === 21 ? 'at night' : 'at midday'}`, 'g', `${b.spaces ? `${num(b.spaces)} fit on site. ` : ''}${e.over >= 1 ? `${num(c.take)} would park on the street.${c.none > 0 ? ` ${num(c.none)} would find no space within a 5-minute walk.` : ''}` : 'All of them fit on site.'}${e.lost ? ` It removes about ${num(e.lost)} parking spaces.` : ''}`)
    + (c.all ? row('Street parking nearby', `${pc(c.before)}% → ${pc(c.before + c.take)}% full`, 'o', `${num(c.all)} spaces within a 5-minute walk, at ${e.when === 21 ? '9 PM' : 'noon'}`) : row('Street parking nearby', 'None mapped', '', ''))
    + (p[8] + p[9] ? row('Property value', `${money(e.lo)} to ${money(e.hi)}`, 'g', `${money(e.now)} today. The range is the middle half of ${num(e.v.n)} similar lots on the peninsula. New buildings are often worth more.`)
      + row('Property tax a year', `${money(taxLo)} to ${money(taxHi)}`, 'g', `${e.tax ? `About ${money(e.tax)} today` : 'No tax today'}, at $${MIL} per $1,000. Leaves out any tax breaks.`)
      + row('Value per acre', `${per(e.lo)} to ${per(e.hi)}`, 'g', `${per(e.now)} today`) : row('Property value', '', ''));
}

// ---------------------------------------------------------------- links

const link = () => [plans.length && 'b=' + plans.map(b => encodeURIComponent(pack(b, tidyId(b.p)))).join('!'), shift && 's=' + shift].filter(Boolean).join('&');
function save() { if (location.hash === '#shot' || S.story) return; const h = [link(), packView(S.tab, S.layers, !!link())].filter(Boolean).join('&'); history.replaceState(null, '', h ? '#' + h : location.pathname + location.search); }
hooks.planLink = link; hooks.saveLink = save; hooks.planAt = p => p >= 0 ? planOn(p) : null;
export function read(hash) {
  const text = /[#&]b=([^&]*)/.exec(hash)?.[1]; if (!text) return []; const ids = new Map(parcels.map((_, i) => [tidyId(i), i])), out = [];
  for (const part of text.split('!').slice(0, MOST)) {
    let b; try { b = unpack(decodeURIComponent(part)); } catch { continue; } const p = b && ids.get(b.id); if (p === undefined || p === null) continue; delete b.id; b.p = p;
    if (!inside(parcels[p].R, b)) { b.w -= .4; b.d -= .4; }   // links round to 10 cm
    if (inside(parcels[p].R, b) && !out.some(o => twins(o.p).includes(p))) out.push(b);
  }
  return out;
}
export { MIL };
export const keep = () => ({ list: plans.map(b => ({ ...b })), shift });
export function put(k) { plans.splice(0, plans.length, ...k.list.map(b => ({ ...b }))); shift = k.shift; cur = null; draw(); park(); hooks.changed?.(); }
export const look = () => { const b = plans[0], e = effect(b); return { ...e, homes: homesIn(b), curb: curb(b, e) }; };
const readShift = hash => clamp(Number(/[#&]s=(\d{1,2})(?:&|$)/.exec(hash)?.[1]) || 0, 0, 50);
export function open() {
  const list = read(location.hash); shift = readShift(location.hash); if (!list.length) { if (shift) { S.want = 'diff'; hooks.recalc?.(); } return; } plans.splice(0, plans.length, ...list); draw(); park(); hooks.changed?.(); hooks.recalc?.(); if (!small) toggle('plan'); S.want = 'diff'; select({ kind: 'lot', p: list[0].p, b: -1 }, true); see(list[0]);
}
addEventListener('hashchange', () => { plans.length = 0; cur = null; shift = 0; const list = read(location.hash); if (list.length || readShift(location.hash)) open(); if (!list.length) { draw(); park(); hooks.changed?.(); hooks.recalc?.(); if (S.sel?.kind === 'lot') inspect(); } });
