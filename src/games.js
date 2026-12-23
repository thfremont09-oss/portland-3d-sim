// Game days, and what any change does to traffic, in plain words.
// Crowd sizes are sourced (see the About panel). How many fans drive is a guess people can change.
import * as THREE from 'three';
import { buildGraph, assign, K_PEAK } from './sim.js';
import { S, hooks, setBase, $, esc, num, small, prof, net, base, od as everydayTrips, T, cam, ctl, select, goTo, setMode, setTime, setSeason, change, refresh, useFlows, inspect } from './main.js';
import { spots, byEdge, groups, closed, fullAt } from './parking.js';
import { shown, ghosts, toggle } from './planning.js';

const V = new THREE.Vector3();

// Crowds, kickoff and parking spaces come from the sources on the About panel. Share driving and 2.5 people a car are assumptions.
const VENUES = {
  fitz: { name: 'Fitzpatrick Stadium', tag: 'now', x: -1042, z: 38, fans: 6240, away: .3, lots: [[84, 2], [86, 2], [88, 1.5], [89, 1.5], [103, 1], [101, 1], [87, 1]],
    where: 'About 3 in 10 cars are assumed to park at the USM garage, which is off the peninsula, so they are left out.' },
  cass: { name: 'Cassidy Point', tag: 'proposed', x: -1321, z: 1744, fans: 10000, away: 0, site: 250, near: 1500, lots: [[109, 3], [110, 1], [111, 1], [108, 3], [98, .6], [95, .6], [94, .6]],
    where: 'The club has talked about 250 spaces on site and about 1,500 in nearby lots. Nothing is final.' },
};
const KICK = 19, PER_CAR = 2.5, ARRIVE = .7, LEAVE = .85, WALK = 800;
let game = null; // 'fitz', 'cass' or null
let share = .7, sims = {}, peakAfter = null, phase = null, run = 0;
const peakBase = base, Z0 = net.zones.length, G0 = net.gates;
const phaseAt = h => !game ? null : h >= KICK - 1.5 && h < KICK + .1 ? 'arrive' : h >= KICK + .1 && h < KICK + 1.95 ? 'play' : h >= KICK + 1.95 && h < KICK + 3 ? 'leave' : null;
const PHASE = { arrive: [KICK - .6, 'Before', 'the hour before kickoff'], play: [KICK + 1, 'During', 'during the game'], leave: [KICK + 2.3, 'After', 'the hour after the game'] };

async function simulate(changes, od, k) {
  const g = buildGraph(net, changes), r = await assign(g, net.zones, od, { iters: 14, scale: k }), n = net.edges.length;
  const ev = new Float64Array(n), cp = new Float64Array(n), both = new Uint8Array(n);
  for (let i = 0; i < g.m; i++) { r.v[i] /= k; ev[g.edge[i]] += r.v[i]; cp[g.edge[i]] += g.cap[i]; both[g.edge[i]] |= g.dir[i] > 0 ? 1 : 2; }
  return { g, r, ev, cp, both, vht: r.vht, lost: r.lost, vmt: net.edges.reduce((s, e, i) => s + ev[i] * k * e.len, 0) / 1609.34, od, k };
}
const curbNear = v => groups.map(g => ({ g, d: Math.hypot(g.spots[0].x - v.x, g.spots[0].z - v.z) })).filter(o => o.d < WALK).sort((a, b) => a.d - b.d);
function crowd(id) { // where the cars go, and how many curb spaces they take
  const v = VENUES[id], cars = v.fans * share / PER_CAR, here = cars * (1 - v.away), near = curbNear(v);
  for (const p of spots) p.game = 0;
  const free = near.flatMap(o => closed(o.g.e) ? [] : o.g.spots).filter(p => p.rank >= fullAt(p.g.area, KICK)), take = Math.min(Math.round(free.length * .94), Math.round(here * .5));
  free.slice(0, take).forEach((p, i) => p.game = .05 + .95 * i / take);
  const all = near.reduce((n, o) => n + (closed(o.g.e) ? 0 : o.g.spots.length), 0);
  return { v, cars, here, take, all, before: all - free.length, off: Math.max(0, here - take - (v.site || 0)) };
}
function trips(c, id, way) { // extra trips, as a zone-to-zone table for the hour
  const v = c.v, od = (hooks.trips?.() || everydayTrips).slice(), k = prof(way === 'arrive' ? KICK - .6 : KICK + 2.3) / 9, hour = way === 'arrive' ? ARRIVE : LEAVE, spotsAt = new Float64Array(Z0);
  const node = z => net.nodes[net.zones[z]].map(q => q / 10);
  for (const o of curbNear(v)) { // curb parkers head for the zone nearest their space
    const n = o.g.spots.filter(p => p.game).length; if (!n) continue;
    let best = -1, bd = 1e9; for (let z = G0; z < Z0; z++) { const q = node(z), d = Math.hypot(q[0] - o.g.spots[0].x, q[1] - o.g.spots[0].z); if (d < bd) { bd = d; best = z; } }
    spotsAt[best] += n;
  }
  if (v.site) spotsAt[112] += Math.min(v.site, c.here);
  const w = v.lots.reduce((s, l) => s + l[1], 0); v.lots.forEach(([z, q]) => spotsAt[z] += c.off * q / w);
  const ends = new Float64Array(Z0); let gates = 0, inside = 0;
  for (let z = 0; z < Z0; z++) { let s = 0; for (let j = 0; j < Z0; j++) s += way === 'arrive' ? everydayTrips[z * Z0 + j] : everydayTrips[j * Z0 + z]; ends[z] = s; z < G0 ? gates += s : inside += s; }
  for (let z = 0; z < Z0; z++) {
    const f = z < G0 ? .9 * ends[z] / gates : .1 * ends[z] / inside;
    if (f) for (let p = G0; p < Z0; p++) if (spotsAt[p] && p !== z) od[way === 'arrive' ? z * Z0 + p : p * Z0 + z] += f * spotsAt[p] * hour / k;
  }
  return { od, k };
}
const gameCache = new Map();
async function gameSim(id, changes) {
  const key = [id, share, S.weekend, [...changes].join(), hooks.planLink?.()].join('|');
  const c = crowd(id);
  if (gameCache.has(key)) return { ...gameCache.get(key), c };
  const out = {};
  for (const way of ['arrive', 'leave']) {
    const { od, k } = trips(c, id, way), bk = 'base' + k;
    const base = gameCache.get(bk) || await simulate(new Map(), everydayTrips, k); gameCache.set(bk, base);
    out[way] = { base, after: await simulate(changes, od, k), k };
  }
  gameCache.set(key, out);
  return { ...out, c };
}
async function recalc() {
  const id = ++run;
  $('#plan').classList.add('busy'); if (S.tab === 'plan' && !S.story && !small) toggle('plan');
  await new Promise(r => setTimeout(r));
  if (!game) for (const p of spots) p.game = 0;
  const extra = hooks.trips?.(), next = S.changes.size || extra ? await simulate(S.changes, extra || everydayTrips, 1) : null;
  const other = game === 'cass' ? await gameSim('fitz', new Map()) : null;
  const mine = game ? await gameSim(game, S.changes) : {};
  if (id !== run) return;
  peakAfter = next; sims = { ...mine, other };
  $('#plan').classList.remove('busy');
  apply();
}
hooks.recalc = recalc;
function apply() {
  phase = phaseAt(S.hour);
  const s = sims[phase];
  setBase(s ? s.base : peakBase); S.after = s ? s.after : peakAfter;
  hooks.k = s ? s.k : 1;
  hooks.now = s ? [phase === 'arrive' ? 'Normal, 6 PM' : 'Normal, 9 PM', 'Cars an hour at this time without a game', 'Game day'] : null;
  if (!S.after && S.view === 'diff') S.view = 'after';
  if (S.after && S.want) { S.view = S.want; S.want = null; }
  useFlows(S.view === 'before' && S.tab === 'plan' || !S.after ? base : S.after);
  refresh(); panel();
}
let raised = false; // did a game day put the Cassidy Point stadium on the map?
let usual = null; // the clock, day and season to go back to
const setDay = w => { if ((w === 'weekend') !== S.weekend) { $('#wk').value = w; $('#wk').dispatchEvent(new Event('change')); } };
function setGame(id) {
  if (id && !game) usual = { hour: S.hour, day: S.weekend ? 'weekend' : 'weekday', season: S.season, mode: S.mode };
  const was = game; game = id; sims = {};
  if (id !== 'cass' && raised) { raised = false; shown.delete('cassidy'); ghosts(); }
  if (id) {
    if (!was) { setDay('weekend'); if (/winter|fall/.test(S.season)) setSeason('summer'); }
    if (phaseAt(S.hour) === null) setTime(PHASE.arrive[0]);
    S.want = 'diff'; setMode('traffic');
    if (id === 'cass' && !shown.has('cassidy')) { raised = true; shown.add('cassidy'); ghosts(); }
    const v = VENUES[id];
    goTo([[v.x + (small ? 0 : 60), 0, v.z - (id === 'cass' ? 180 : 0)], small ? 2100 : 1500, .82, -.35]);
  } else if (usual) {
    setSeason(usual.season); setDay(usual.day); setTime(usual.hour);
    if (!S.changes.size) setMode(usual.mode);
    usual = null;
  }
  panel(); recalc();
  if (S.sel?.kind === 'lot') inspect();
}

// ---------------------------------------------------------------- what changed, in plain words

const round = n => n >= 1000 ? Math.round(n / 50) * 50 : n >= 95 ? Math.round(n / 10) * 10 : Math.round(n / 5) * 5;
const pct = (a, b) => a > 20 ? Math.round((b / a - 1) * 100) : null;
const words = p => p === null ? '' : Math.abs(p) < 1 ? 'about the same' : p >= 95 && p < 115 ? 'about double' : p >= 115 ? `${(p / 100 + 1).toFixed(1)} times normal` : `${Math.abs(p)}% ${p > 0 ? 'more' : 'less'}`;
hooks.delta = (a, b) => { const d = round(Math.abs(b - a)); return d < 5 ? 'About the same' : `${num(d)} ${b > a ? 'more' : 'fewer'}${pct(a, b) === null ? '' : ', ' + words(pct(a, b))}`; };
function compare(base, after) { // biggest block-level change on each named street
  const k = after.k || 1, by = {}, f = (i, t) => Math.max(0, net.edges[i].v * K_PEAK + (t === base ? 0 : t.ev[i] - base.ev[i])) * (t.cp[i] ? 1 : 0) * k;
  net.edges.forEach((e, i) => {
    if (e.L < 20 || /Ramp|Rinv|Rd Inv|Cut|Unnamed|295|Crossover|Z.Rd/.test(e.n)) return;
    const a = f(i, base), b = f(i, after), d = b - a, o = by[e.n] ??= { n: e.n, up: 0, dn: 0 };
    if (d > o.up) Object.assign(o, { up: d, ua: a, ub: b, ui: i });
    if (d < o.dn) Object.assign(o, { dn: d, da: a, db: b, di: i });
  });
  const all = Object.values(by), big = (a, d) => Math.abs(d) >= 25 && Math.abs(d) >= a * .04;
  const up = all.filter(o => o.up >= -o.dn && big(o.ua, o.up)).map(o => ({ n: o.n, d: o.up, a: o.ua, b: o.ub, i: o.ui })).sort((x, y) => y.d - x.d);
  const down = all.filter(o => -o.dn > o.up && big(o.da, o.dn)).map(o => ({ n: o.n, d: o.dn, a: o.da, b: o.db, i: o.di })).sort((x, y) => x.d - y.d);
  return { up, down, secs: slower(base, after), lost: after.lost };
}
// Seconds added to an ordinary trip: the same everyday trips, timed with and without the change.
function times(s) {
  if (s.times) return s.times;
  const { g, r } = s, tree = r.trees[r.trees.length - 1], out = new Float64Array(Z0 * Z0).fill(-1);
  for (let a = 0; a < Z0; a++) for (let b = 0; b < Z0; b++) {
    if (!everydayTrips[a * Z0 + b] || a === b) continue;
    let n = net.zones[b], t = 0;
    while (n !== net.zones[a]) { const i = tree[a][n]; if (i < 0) { t = -1; break; } t += r.t[i]; n = g.from[i]; }
    out[a * Z0 + b] = t;
  }
  return s.times = out;
}
function slower(base, after) {
  const a = times(base), b = times(after); let sum = 0, n = 0;
  for (let i = 0; i < a.length; i++) if (a[i] >= 0 && b[i] >= 0) { sum += everydayTrips[i] * (b[i] - a[i]); n += everydayTrips[i]; }
  return sum / n;
}
const secsText = s => { const a = Math.abs(s); return a < 60 ? `${Math.round(a)} seconds` : `${(a / 60).toFixed(a < 600 ? 1 : 0)} minutes`; };
function verdict(c, gameOn) {
  if (gameOn) return c.secs > 12 ? ['more', 'More traffic across the peninsula'] : c.up.length ? ['more', 'More traffic near the stadium'] : ['same', 'No real change'];
  const s = c.secs, busy = c.up.length, quiet = c.down.length;
  if (s > 3) return ['more', s > 25 ? 'A lot more traffic' : 'More traffic'];
  if (s < -3) return ['less', 'Less traffic'];
  if (!S.changes.size && (busy || quiet)) return busy > quiet ? ['more', 'A bit more traffic nearby'] : ['less', 'Some streets get quieter'];
  return ['same', busy || quiet ? 'About the same overall, but it moves around' : 'No real change'];
}
function story() {
  const s = sims[phase], out = [], list = a => a.length > 1 ? a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1] : a[0] || '';
  const st = o => `<b>${esc(o.n)}</b>`;
  if (!S.after) {
    if (game && phase === 'play') return { v: ['same', 'Roads are close to normal'], p: ['Most fans are in their seats, so few extra cars are moving.', curbText()] };
    if (game) return { v: ['same', 'No game traffic right now'], p: [`Kickoff is at 7 PM. Cars start arriving around 5:30 and are mostly gone by 10.`] };
    return null;
  }
  const c = compare(base, S.after), v = verdict(c, !!s), same = Math.abs(c.secs) < 3;
  if (s) out.push(`In ${PHASE[phase][2]}, about <b>${num(round(sims.c.here * (phase === 'arrive' ? ARRIVE : LEAVE)))} extra cars</b> ${phase === 'arrive' ? 'head for' : 'leave'} ${esc(sims.c.v.name)}.`);
  const built = hooks.plans?.().reduce((t, l) => t + l.trips, 0) || 0; if (!s && Math.abs(built) >= 1) out.push(`New buildings ${built > 0 ? 'add' : 'remove'} about <b>${num(Math.round(Math.abs(built)))} car trip${Math.round(Math.abs(built)) === 1 ? '' : 's'}</b> in the busiest hour.`);
  const cut = hooks.shift?.cut() || 0; if (!s && cut) out.push(`About <b>${num(round(cut))} short drives</b> become walks, bike rides or bus trips.`);
  if (!same) out.push(`An ordinary trip takes about ${secsText(c.secs)} ${c.secs > 0 ? 'longer' : 'less'}.`);
  else if (s) out.push('Away from the stadium, an ordinary trip takes about as long as usual.');
  else if (c.up.length || c.down.length) out.push(S.changes.size ? 'Drivers find other ways around, so the average trip takes about as long as before.' : 'The average trip takes about as long as before.');
  if (c.up[0]) out.push(`${st(c.up[0])} gets the busiest bump: about ${num(round(c.up[0].d))} more cars an hour${pct(c.up[0].a, c.up[0].b) === null ? '' : ` (${words(pct(c.up[0].a, c.up[0].b))})`}.`);
  if (c.down[0] && !s) out.push(`${list(c.down.slice(0, 2).map(st))} ${c.down.length > 1 ? 'get' : 'gets'} quieter.`);
  if (c.lost > 1) out.push(`About ${num(round(c.lost))} trips an hour can't get where they're going by car.`);
  const shut = [...S.changes.keys()].filter(closed).flatMap(e => byEdge.get(e) || []).reduce((n, g) => n + g.spots.length, 0);
  if (shut) out.push(`About ${num(round(shut))} curb parking spaces are lost.`);
  if (s) out.push(curbText());
  return { v, p: out, c };
}
function curbText() {
  const c = sims.c; if (!c) return '';
  const a = Math.round(c.before / c.all * 100), b = Math.round((c.before + c.take) / c.all * 100);
  return `Street parking within a 10-minute walk goes from ${a}% to <b>${b}% full</b>. About ${num(round(c.off))} more cars need a lot or garage.${c.v.near && c.off > c.v.near * 1.05 ? ` That is about ${num(round(c.off - c.v.near))} more than the 1,500 nearby spaces the club has talked about.` : ''}`;
}
function versus() { // same crowd share, three evenings side by side
  if (game !== 'cass' || !sims.other || !sims.arrive) return '';
  const f = compare(sims.other.arrive.base, sims.other.arrive.after), c = compare(sims.arrive.base, sims.arrive.after);
  const row = (t, x, q) => `<tr><th scope="row">${t}</th><td>${num(round(q.here * ARRIVE))}</td><td>${x.secs < 3 ? 'Almost none' : '+' + secsText(x.secs).replace(' seconds', ' sec').replace(' minutes', ' min')}</td><td>${esc((x.up[0]?.n || 'None'))}</td></tr>`;
  return `<h3>Hour before kickoff, side by side</h3><table class="vs"><thead><tr><th></th><th>Extra cars</th><th>Added to a trip</th><th>Hit hardest</th></tr></thead><tbody><tr><th scope="row">No game</th><td>0</td><td>None</td><td>None</td></tr>${row('Fitzpatrick, now', f, sims.other.c)}${row('Cassidy Point', c, sims.c)}</tbody></table>`;
}

const PRE = [
  ['Make State and High two-way', 'The city endorsed this in October 2024', e => /^(State St|High St)$/.test(e.n) && !(e.lf && e.lb), 'two', 'State and High two-way'],
  ['Close Commercial Street', 'See where waterfront traffic goes', e => e.n === 'Commercial St', 'closed', 'Commercial St closed'],
  ['Close Exchange Street', 'An Old Port block for walking only', e => e.n === 'Exchange St', 'closed', 'Exchange St closed'],
];
export function panel() {
  const box = $('#planbody'), mine = hooks.plans?.() || [], switched = hooks.shift?.get() || 0, n = S.labels.length + mine.length + (switched ? 1 : 0) + (game ? 1 : 0);
  $('#count').textContent = n || ''; $('#count').hidden = !n; $('#mine').hidden = !n; $('#mine').textContent = `This city includes your ${n === 1 ? 'change' : n + ' changes'}`;
  const busy = ((S.changes.size || mine.length || switched) && !peakAfter) || (game && !sims.arrive), t = !busy && story();
  const seg = (attr, list, on) => `<div class="seg" role="group">${list.map(([k, l]) => `<button data-${attr}="${k}" aria-pressed="${k === on}">${l}</button>`).join('')}</div>`;
  const bar = (o, top) => `<li><button data-street="${o.i}"><span>${esc(o.n)}</span><i><u class="${o.d > 0 ? 'up' : 'dn'}" style="width:${Math.max(4, Math.abs(o.d) / top * 100)}%"></u></i><b>${num(round(Math.abs(o.d)))} ${o.d > 0 ? 'more' : 'fewer'}</b></button></li>`;
  const c = t?.c, top = c ? Math.max(1, c.up[0]?.d || 0, -(c.down[0]?.d || 0)) : 1;
  const pick = `<h3>Hearts of Pine game day</h3>${seg('game', [['', 'No game'], ['fitz', 'Fitzpatrick'], ['cass', 'Cassidy Pt']], game || '')}`;
  box.innerHTML = `
    ${game ? pick + seg('phase', Object.entries(PHASE).map(([k, v]) => [k, v[1]]), phase) : ''}
    ${game ? '<button class="add" id="watch" style="margin-bottom:10px">Watch the game</button>' : ''}
    ${mine.length ? `<ul class="chgs">${mine.map((l, i) => `<li><button class="go2" data-plan="${i}">${esc(l.text)}</button><button data-unplan="${i}" aria-label="Remove ${esc(l.text)}"><svg viewBox="0 0 20 20"><path d="M5 5l10 10M15 5L5 15"/></svg></button></li>`).join('')}</ul>` : ''}
    ${S.labels.length ? `<ul class="chgs">${S.labels.map((l, i) => `<li>${esc(l.text)}<button data-rm="${i}" aria-label="Remove ${esc(l.text)}"><svg viewBox="0 0 20 20"><path d="M5 5l10 10M15 5L5 15"/></svg></button></li>`).join('')}</ul>` : ''}
    ${busy ? '<p class="lead" role="status">Rerouting traffic…</p>' : ''}
    ${t ? `<div class="story ${t.v[0]}" role="status"><h3>${t.v[0] === 'more' ? '▲ ' : t.v[0] === 'less' ? '▼ ' : ''}${t.v[1]}</h3>${t.p.filter(Boolean).map(x => `<p>${x}</p>`).join('')}</div>` : ''}
    ${S.after && !busy ? `${seg('view', [['before', 'Normal'], ['after', game ? 'Game day' : 'With change'], ['diff', 'Difference']], S.view)}
      ${c.up.length ? `<h3>Busier streets</h3><ul class="bars2">${c.up.slice(0, 5).map(o => bar(o, top)).join('')}</ul>` : ''}${c.down.length ? `<h3>Quieter streets</h3><ul class="bars2">${c.down.slice(0, 4).map(o => bar(o, top)).join('')}</ul>` : ''}
      ${c.up.length || c.down.length ? `<small>Cars an hour on the block that changes most, ${sims[phase] ? PHASE[phase][2] : 'at the busiest time of day'}.</small>` : ''}` : ''}
    ${game ? `${busy ? '' : versus()}<label class="rng">Fans who come by car <b>${Math.round(share * 100)}%</b><input type="range" id="share" min="20" max="95" step="5" value="${Math.round(share * 100)}"></label>
      <p class="note">${game === 'fitz' ? 'A sold-out game as things are today, with 6,240 fans.' : 'A full house of 10,000 at the proposed stadium. On days without a game, a stadium adds almost no cars.'} ${VENUES[game].where} Nobody has published how many fans drive, so that slider is a guess. Backups at lights and crowds crossing streets aren't modeled, so real delays could be longer.</p>`
      : `${pick}${S.labels.length ? '' : '<p class="lead">Compare a normal night with a game today, or at the proposed stadium.</p>'}`}
    ${S.labels.length ? '' : `<h3>New buildings</h3><p class="lead">Click any lot, then “Put a building here”.</p><h3>Short drives</h3><label class="rng">Drives under a mile that switch to walking, biking or the bus <b id="v-shift">${switched}%</b><input type="range" id="shift" min="0" max="50" step="5" value="${switched}"></label><p class="lead">About ${Math.round((hooks.shift?.share || 0) * 100)}% of busiest-hour drives in this model are that short.</p><h3>Street changes</h3><p class="lead">Pick one, or click any street.</p><ul class="pre">${PRE.map((p, i) => `<li><button data-pre="${i}"><strong>${p[0]}</strong><span>${p[1]}</span></button></li>`).join('')}</ul>`}
    ${S.after ? `<p class="note"><strong>An estimate, not a forecast.</strong> It assumes ${switched ? 'everyone else still drives' : 'people still make the same trips by car'} and take${switched ? 's' : ''} the quickest way.${mine.length ? ' For new buildings, some people walk, bike or take the bus, at Census commuting rates.' : ''}</p>` : ''}`;
  const on = (q, f) => box.querySelectorAll(q).forEach(b => b.onclick = () => f(b));
  on('[data-pre]', b => { const p = PRE[b.dataset.pre]; S.want = 'diff'; change(net.edges.flatMap((e, i) => p[2](e) ? [i] : []), p[3], p[4]); setMode('traffic'); });
  const sh = $('#shift'); if (sh) { sh.oninput = () => { $('#v-shift').textContent = sh.value + '%'; }; sh.onchange = () => { S.want = 'diff'; hooks.shift.set(+sh.value); }; }
  on('[data-plan]', b => mine[b.dataset.plan].open()); on('[data-unplan]', b => mine[b.dataset.unplan].remove());
  on('[data-rm]', b => { const l = S.labels[b.dataset.rm]; S.undo = (S.undo || []).concat([[new Map(S.changes), S.labels.slice()]]); l.ids.forEach(e => S.changes.delete(e)); S.labels = S.labels.filter(x => x !== l); S.want = S.view === 'diff' ? 'diff' : null; recalc(); });
  on('[data-view]', b => { S.view = b.dataset.view; if (S.mode !== 'traffic') setMode('traffic'); apply(); });
  if (game) $('#watch').onclick = () => hooks.watch(game);
  on('[data-game]', b => setGame(b.dataset.game || null));
  on('[data-phase]', b => { S.want = 'diff'; setTime(PHASE[b.dataset.phase][0]); if (phaseAt(S.hour) === phase) apply(); });
  on('[data-street]', b => { const e = +b.dataset.street, P = net.edges[e].P, m = P[P.length >> 1]; select({ kind: 'street', e }); goTo([[m[0], 0, m[1]], 700, .9, ctl.getAzimuthalAngle()]); });
  const r = $('#share'); if (r) { r.oninput = () => r.previousElementSibling.textContent = r.value + '%'; r.onchange = () => { share = r.value / 100; S.want = S.view === 'diff' ? 'diff' : null; recalc(); }; }
  tags(c);
}
hooks.panel = panel; hooks.reapply = apply;

// "240 more" labels on the map itself, for the streets that change most
let tagged = [];
function tags(c) {
  const el = $('#tags'), on = c && S.view === 'diff' && S.mode === 'traffic';
  tagged = on ? [...c.up.slice(0, 4), ...c.down.slice(0, 3)] : [];
  if (game && S.mode === 'traffic') { const v = VENUES[game]; tagged.unshift({ here: [v.x, v.z], n: v.name }); }
  el.innerHTML = tagged.map(o => o.here ? `<span class="here"><b>${esc(o.n)}</b>Kickoff 7 PM</span>` : `<span class="${o.d > 0 ? 'up' : 'dn'}"><b>${o.d > 0 ? '▲' : '▼'} ${num(round(Math.abs(o.d)))} ${o.d > 0 ? 'more' : 'fewer'}</b>${esc(o.n)}</span>`).join('');
}
function tagFrame() {
  const el = $('#tags'); el.hidden = !tagged.length || S.mode !== 'traffic';
  if (el.hidden) return;
  const used = [];
  tagged.forEach((o, n) => {
    const e = net.edges[o.i], m = e ? e.P.length >> 1 : 0, b = el.children[n];
    if (o.here) V.set(o.here[0], T.h(...o.here) + 16, o.here[1]); else V.set(e.P[m][0], e.y[m] + 4, e.P[m][1]);
    V.project(cam);
    const x = (V.x + 1) / 2 * innerWidth, y = (1 - V.y) / 2 * innerHeight;
    const ok = V.z < 1 && Math.abs(V.x) < 1 && Math.abs(V.y) < 1 && !used.some(u => Math.abs(u[0] - x) < 118 && Math.abs(u[1] - y) < 44);
    b.style.visibility = ok ? '' : 'hidden';
    if (ok) { used.push([x, y]); b.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-100%)`; }
  });
}
// curb spaces that fans fill, nearest first
hooks.gameParking = (p, h) => game && p.game > 0 && (h >= KICK - 1.5 && h < KICK + 1.95 ? (h - KICK + 1.5) / 1.4 > p.game : h >= KICK + 1.95 && h < KICK + 2.8 && (h - KICK - 1.95) / .8 < p.game);

hooks.game = () => game;
hooks.setGame = setGame;
export function gameFrame() { // the clock moved into or out of game time
  if (game && phaseAt(S.hour) !== phase && !$('#plan').classList.contains('busy') && sims.arrive) { if (S.view === 'after' || !S.after) S.want = 'diff'; apply(); }
  tagFrame();
}
$('#wk').addEventListener('change', () => { if (game && sims.arrive) recalc(); });
document.querySelectorAll('[data-mode]').forEach(b => b.addEventListener('click', () => S.after && panel()));
export const peek = { compare, simulate, setGame, story, get game() { return game; }, get sims() { return sims; } }; // for testing from the console
