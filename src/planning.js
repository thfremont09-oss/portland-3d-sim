// Height limits, allowed uses, and issues before the Planning Board or City Council.
// Limits come from the city's land use code (data/rules.json). Issues ship in data/issues.json, and
// people who can edit the page can add their own, saved in the page's database on claude.ai.
import * as THREE from 'three';
import { Mesh3, rgb, pts } from './city.js';
import { S, hooks, ready, redraw, $, esc, num, small, row, parcels, B, T, scene, cam, ctl, select, goTo, inspect } from './main.js';
import { load, clamp } from './parking.js';

const [rules, shipped] = await Promise.all([load('rules.json'), load('issues.json')]);
await ready;
const V = new THREE.Vector3();

// ---------------------------------------------------------------- height limits

const BINS = [[45, '#6fc1c0', '35 to 45 ft'], [55, '#b7cf94', '50 to 55 ft'], [65, '#8dc75a', '65 ft'], [85, '#f6dc4f', '75 to 85 ft'], [125, '#e08a45', '105 to 125 ft'], [180, '#c9829c', '180 ft'], [250, '#a476c0', '250 ft'], [999, '#614796', '325 ft']];
export function limit(i) {
  const p = parcels[i], z = rules.zones[p[10]], m = rules.lots[p[1]];
  if (m) return { ft: m[0], lo: m[1], hi: m[2], map: true, z };
  if (z) return { ft: z.ft, up: z.up, why: z.why, z };
  return { ft: 0, why: /^C\d/.test(p[10]) ? 'This lot has its own agreement with the city, which sets the rules.' : 'Not in the zoning tables.' };
}
hooks.lotColor = i => { const l = limit(i); return l.ft ? BINS.find(b => (l.up || l.ft) <= b[0])[1] : '#c3c8c9'; };
const key = (c, t) => `<li><i style="background:${c}"></i>${t}</li>`;
export const heightLegend = () => `<h2>Tallest building allowed</h2><ul>${BINS.map(b => key(b[1], b[2])).join('')}${key('#c3c8c9', 'Set another way')}</ul><p>City land use code, August 2026. Click a lot for exceptions.</p>`;

const uses = (t, l) => l?.length ? `<div><dt>${t}</dt><dd>${esc(l.join(', '))}</dd></div>` : '';
export function rulesCard(sel) {
  const at = $('#rules'); if (!at) return;
  const p = parcels[sel.p], l = limit(sel.p), z = l.z, home = /^RN-[1-4]/.test(p[10]);
  let more = l.why || '';
  if (l.map) more = `From the city's Height Map.${l.lo ? ` Part of the lot is ${l.lo} ft.` : ''}${l.hi ? ` Part of the lot is ${l.hi} ft.` : ''}${home || /^B-2/.test(p[10]) ? ' Lower next to some home zones.' : ''}`;
  if (/MMC IOZ/.test(p[11])) more += ' Maine Medical Center has its own height map.';
  if (/Fort Sumner/.test(p[11])) more += ' The Fort Sumner Park overlay also limits height to protect the view.';
  if (p[12]) more += ' New work here also gets historic review.';
  at.innerHTML = `<dl>${row('Tallest allowed', l.ft ? `${l.ft}${l.up ? ' to ' + l.up : ''} ft` : 'See the city map', l.ft ? 'c' : '', esc(more.trim()))}${uses('Allowed here', z?.uses?.yes)}${uses('Needs approval', z?.uses?.ask)}${uses('Not allowed', z?.uses?.no)}${z?.note ? `<div><dt>Uses</dt><dd>${esc(z.note)}</dd></div>` : ''}</dl>
    ${l.ft ? `<label class="check"><input type="checkbox" id="box" ${boxOn ? 'checked' : ''}> Show that height on the lot</label>` : ''}
    <p class="note">From the city's <a href="${rules.url}" target="_blank" rel="noopener">land use code</a>, revised August 24, 2026. Setbacks and lot coverage aren't in here, so a real building usually has to be smaller. Ask the city before relying on this.</p>`;
  const b = $('#box'); if (b) b.onchange = () => { boxOn = b.checked; ghosts(); };
}
export let boxOn = false;

// ---------------------------------------------------------------- shapes drawn on lots

const ghostGroup = new THREE.Group(); scene.add(ghostGroup);
const solid = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .8, side: 2 });
const glass = new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: .34, side: 2, depthWrite: false, toneMapped: false });
function block(p, ft, color, mat) {
  const b = new Mesh3(), c = rgb(color), ring = pts(p[0][0]), base = Math.min(...ring.map(q => T.h(...q))), top = base + ft * .3048;
  const tris = THREE.ShapeUtils.triangulateShape(ring.map(q => new THREE.Vector2(...q)), []);
  const start = b.count; ring.forEach(q => b.v(q[0], top, q[1], 0, 1, 0, c)); tris.forEach(t => b.tri(start + t[0], start + t[2], start + t[1]));
  ring.forEach((q, i) => {
    const r = ring[(i + 1) % ring.length], L = Math.hypot(r[0] - q[0], r[1] - q[1]); if (L < .05) return;
    const n = [(r[1] - q[1]) / L, 0, -(r[0] - q[0]) / L], v = [[q, base - .5], [r, base - .5], [r, top], [q, top]].map(([s, y]) => b.v(s[0], y, s[1], ...n, c));
    b.tri(v[0], v[1], v[2]); b.tri(v[0], v[2], v[3]);
  });
  const m = new THREE.Mesh(b.build(), mat); m.renderOrder = 4; m.castShadow = mat === solid;
  ghostGroup.add(m);
}
// A plain bowl with a marked field. A stand-in, not the club's design.
function stadium({ x, z, turn, w = 76, d = 54, ft = 45 }) {
  const b = new Mesh3(), N = 56, base = Math.max(T.h(x, z), 3) + .4, h = ft * .3048, co = Math.cos(turn), si = Math.sin(turn);
  const at = (u, v) => [x + u * co - v * si, z + u * si + v * co];
  const round = (k, a, c) => { const t = k / N * 6.28318, f = v => Math.sign(v) * Math.abs(v) ** .62; return at(a * f(Math.cos(t)), c * f(Math.sin(t))); };
  const band = (a0, c0, y0, a1, c1, y1, col) => {
    const c = rgb(col), st = b.count;
    for (let k = 0; k <= N; k++) { const p = round(k, a0, c0), q = round(k, a1, c1), nx = y1 === y0 ? 0 : (p[0] - x) / a0, nz = y1 === y0 ? 0 : (p[1] - z) / c0; b.v(p[0], base + y0, p[1], nx, .6, nz, c); b.v(q[0], base + y1, q[1], nx, .6, nz, c); if (k) { const i = st + k * 2; b.tri(i - 2, i - 1, i); b.tri(i, i - 1, i + 1); } }
  };
  band(w, d, -4, w, d, h, '#d9dcd8'); band(w, d, h, w - 3, d - 3, h, '#f3f2ec');
  for (let r = 0; r < 6; r++) { const f = r / 6, g = (r + 1) / 6, ia = 60, ic = 40; band(w - 3 + (ia - w + 3) * f, d - 3 + (ic - d + 3) * f, h * (1 - f) , w - 3 + (ia - w + 3) * g, d - 3 + (ic - d + 3) * g, h * (1 - g) + .4, r % 2 ? '#2f5d50' : '#3d7263'); }
  const quad = (u0, v0, u1, v1, y, col) => { const c = rgb(col), p = [[u0, v0], [u1, v0], [u1, v1], [u0, v1]].map(q => at(...q)).map(q => b.v(q[0], base + y, q[1], 0, 1, 0, c)); b.tri(p[0], p[2], p[1]); b.tri(p[0], p[3], p[2]); };
  band(60, 40, .3, .01, .01, .3, '#5f7f52');
  for (let i = 0; i < 10; i++) quad(-52.5 + i * 10.5, -34, -42 + i * 10.5, 34, .42, i % 2 ? '#5b9a45' : '#67a950');
  const line = (a, c, e, g) => quad(a, c, e, g, .5, '#f4f4ee');
  line(-52.5, -34, 52.5, -33.6); line(-52.5, 33.6, 52.5, 34); line(-52.5, -34, -52.1, 34); line(52.1, -34, 52.5, 34); line(-.2, -34, .2, 34);
  for (const s of [-1, 1]) { line(s * 36, -20, s * 36.4, 20); line(Math.min(s * 36, s * 52.5), -20, Math.max(s * 36, s * 52.5), -19.6); line(Math.min(s * 36, s * 52.5), 19.6, Math.max(s * 36, s * 52.5), 20); }
  for (let k = 0; k < 28; k++) { const t = k / 28 * 6.28318, u = Math.cos(t) * 9.1, v = Math.sin(t) * 9.1; line(u - .35, v - .35, u + .35, v + .35); }
  const m = new THREE.Mesh(b.build(), solid); m.castShadow = m.receiveShadow = true; ghostGroup.add(m);
}
const geo = B.geo.attributes.position, hidden = new Map();
const inStadium = (s, x, z) => { const dx = x - s.x, dz = z - s.z, c = Math.cos(s.turn), k = Math.sin(s.turn); return Math.abs(dx * c + dz * k) < 79 && Math.abs(dz * c - dx * k) < 57; };
function clearUnder(shape) { // buildings standing where a stand-in goes are hidden while it shows
  for (const [b, ys] of hidden) { for (let i = b.start; i < b.end; i++) geo.setY(i, ys[i - b.start]); }
  const had = hidden.size; hidden.clear();
  if (hooks.built?.any()) for (const b of B.list) if (hooks.built.hides(b)) { const ys = []; for (let i = b.start; i < b.end; i++) { ys.push(geo.getY(i)); geo.setY(i, -60); } hidden.set(b, ys); }
  for (const s of shape) for (const b of B.list) {
    const under = q => inStadium(s, q[0], q[1]);
    const hit = s.kind === 'stadium' ? b.ring.some(under) : b.p === s.p;
    if (!hit || hidden.has(b)) continue;
    const ys = []; for (let i = b.start; i < b.end; i++) { ys.push(geo.getY(i)); geo.setY(i, -60); }
    hidden.set(b, ys);
  }
  if (had || hidden.size) geo.needsUpdate = true;
}
export function ghosts() {
  for (const m of ghostGroup.children) m.geometry.dispose();
  ghostGroup.clear();
  const under = [];
  for (const it of issues) {
    if (!it.shape || !shown.has(it.id) || it.p < 0) continue;
    if (it.shape.kind === 'stadium') { stadium(it.shape); under.push(it.shape); }
    else if (it.shape.ft > 0) { block(parcels[it.p], it.shape.ft, '#c21583', glass); }
  }
  clearUnder(under); hooks.covered = under.length || hooks.built?.any() ? (x, z) => under.some(s => inStadium(s, x, z)) || hooks.built.covers(x, z) : null; hooks.ghosts?.();   // no parked cars on a stand-in's field
  if (boxOn && S.sel?.kind === 'lot' && S.sel.p >= 0) { const l = limit(S.sel.p); if (l.ft) block(parcels[S.sel.p], l.ft, '#0b7f8f', glass); }
  redraw();
}

// ---------------------------------------------------------------- planning issues

const STAGES = { board: 'Before the Planning Board', council: 'Up to the City Council', yes: 'Approved', no: 'Turned down' };
const OPEN = new Set(['board', 'council']);
const lotOf = new Map(parcels.map((p, i) => [p[1].replace(/\s+/g, ' '), i]));
let saved = {}, db = null, canSave = false;
export let issues = [];
export const shown = new Set(shipped.filter(i => i.shape && i.show).map(i => i.id));
const safeUrl = u => /^https:\/\//.test(u || '') ? u : '';
export function merge() {
  const all = new Map(shipped.map(i => [i.id, i]));
  for (const id in saved) { if (saved[id].gone) all.delete(id); else all.set(id, { ...(all.get(id) || {}), ...saved[id], id, mine: !shipped.some(s => s.id === id) }); }
  issues = [...all.values()].map(i => ({ ...i, p: lotOf.get(String(i.lot || '').replace(/\s+/g, ' ')) ?? -1 }));
  issues.sort((a, b) => OPEN.has(b.stage) - OPEN.has(a.stage) || String(b.date || '').localeCompare(String(a.date || '')));
  for (const i of issues) if (i.p >= 0) { const r = pts(parcels[i.p][0][0]), n = r.length; i.at = i.shape?.x ? [i.shape.x, i.shape.z] : [r.reduce((s, q) => s + q[0], 0) / n, r.reduce((s, q) => s + q[1], 0) / n]; }
  list(); pins(); ghosts();
  if (S.sel?.kind === 'lot') inspect();
}
const when = d => { const t = new Date(d + 'T12:00'); return isNaN(t) ? esc(d || '') : t.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }); };
function list() {
  const row = i => `<li><button data-issue="${esc(i.id)}"><strong>${esc(i.title)}</strong><span><b class="st ${esc(i.stage)}">${STAGES[i.stage] || ''}</b> ${i.date ? when(i.date) : ''}</span></button></li>`;
  const open = issues.filter(i => OPEN.has(i.stage)), done = issues.filter(i => !OPEN.has(i.stage));
  $('#icount').textContent = open.length || ''; $('#icount').hidden = !open.length;
  $('#issuebody').innerHTML = `${open.length ? `<h3>Still being decided</h3><ul class="pre">${open.map(row).join('')}</ul>` : '<p class="lead">Nothing is waiting on a decision.</p>'}${done.length ? `<h3>Decided lately</h3><ul class="pre">${done.map(row).join('')}</ul>` : ''}<button class="add" id="addissue">Add an issue</button>`;
  $('#issuebody').querySelectorAll('[data-issue]').forEach(b => b.onclick = () => go(b.dataset.issue));
  $('#addissue').onclick = () => edit();
}
function go(id) {
  const i = issues.find(x => x.id === id); if (!i) return;
  if (i.p < 0) { edit(i); return; }
  const b = B.list.filter(b => b.p === i.p).sort((a, c) => c.top - a.top)[0];
  select({ kind: 'lot', p: i.p, b: b ? b.i : -1 });
  goTo([[i.at[0], 0, i.at[1]], i.shape?.kind === 'stadium' ? 520 : 300, .95, ctl.getAzimuthalAngle()]);
  if (small) toggle(null);
}
export function issueCard(sel) {
  const here = issues.filter(i => i.p === sel.p); if (!here.length) return;
  const li = (t, l) => l?.length ? `<h3>${t}</h3><ul class="pts">${l.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : '';
  $('#info header').insertAdjacentHTML('afterend', here.map(i => `<section class="issue"><h3>${esc(i.title)}</h3><p><b class="st ${esc(i.stage)}">${STAGES[i.stage] || ''}</b></p>${i.what ? `<p>${esc(i.what)}</p>` : ''}
    ${i.steps?.length ? `<ol class="steps">${i.steps.map(s => `<li><b>${when(s[0])}</b> ${esc(s[1])}</li>`).join('')}</ol>` : ''}${i.next ? `<p><b>Next:</b> ${esc(i.next)}</p>` : ''}
    ${i.shape?.kind === 'stadium' ? `<h3>See the traffic</h3><div class="seg two-up"><button data-day="" aria-pressed="${hooks.game?.() !== 'cass'}">No game</button><button data-day="cass" aria-pressed="${hooks.game?.() === 'cass'}">Game day</button></div>` : ''}
    ${li('Reasons given for it', i.pro)}${li('Reasons given against it', i.con)}
    ${i.shape ? `<label class="check"><input type="checkbox" data-show="${esc(i.id)}" ${shown.has(i.id) ? 'checked' : ''}> Show a stand-in on the map</label><p class="note">${esc(i.shape.note || `A plain block ${i.shape.ft} ft tall that fills the whole lot. A real building would be smaller.`)}</p>` : ''}
    <p class="src">${(i.links || []).filter(l => safeUrl(l[1])).map(l => `<a href="${esc(l[1])}" target="_blank" rel="noopener">${esc(l[0])}</a>`).join('')}<button class="link" data-edit="${esc(i.id)}">Edit</button></p></section>`).join(''));
  $('#info').querySelectorAll('[data-show]').forEach(c => c.onchange = () => { c.checked ? shown.add(c.dataset.show) : shown.delete(c.dataset.show); ghosts(); });
  $('#info').querySelectorAll('[data-day]').forEach(b => b.onclick = () => { hooks.setGame(b.dataset.day || null); toggle('plan'); inspect(); });
  $('#info').querySelectorAll('[data-edit]').forEach(b => b.onclick = () => edit(issues.find(i => i.id === b.dataset.edit)));
}

// pins
const layer = $('#pins');
function pins() {
  layer.innerHTML = issues.filter(i => i.p >= 0).map(i => `<button class="pin ${esc(i.stage)}" data-pin="${esc(i.id)}"><i></i><span>${esc(i.short || i.title)}</span></button>`).join('');
  layer.querySelectorAll('[data-pin]').forEach(b => b.onclick = () => go(b.dataset.pin));
}
export function pinFrame() {
  const on = S.mode !== 'traffic' || $('#issues').classList.contains('open');
  layer.hidden = !on; if (!on) return;
  for (const b of layer.children) {
    const i = issues.find(x => x.id === b.dataset.pin); if (!i) continue;
    const roof = i.roof ??= Math.max(T.h(...i.at), ...B.list.filter(q => q.p === i.p).map(q => q.top));
    V.set(i.at[0], roof + 6, i.at[1]).project(cam);
    const ok = V.z < 1 && Math.abs(V.x) < 1.02 && Math.abs(V.y) < 1.02;
    b.style.visibility = ok ? '' : 'hidden';
    if (ok) b.style.transform = `translate(${((V.x + 1) / 2 * innerWidth).toFixed(1)}px,${((1 - V.y) / 2 * innerHeight).toFixed(1)}px)`;
  }
}

// add or edit
const dlg = $('#issued'), F = id => $('#if-' + id);
let editing = null, lotPick = -1;
const addr = i => i < 0 ? '' : parcels[i][2] || parcels[i][1];
function edit(i) {
  editing = i || null;
  $('#ifh').textContent = i ? 'Edit this issue' : 'Add an issue';
  lotPick = i ? i.p : S.sel?.kind === 'lot' ? S.sel.p : -1;
  if (i || !F('title').value) {
    F('title').value = i?.title || ''; F('what').value = i?.what || ''; F('stage').value = i?.stage || 'board'; F('next').value = i?.next || '';
    F('link').value = i?.links?.[0]?.[1] || ''; F('ft').value = i?.shape?.kind === 'block' ? i.shape.ft : '';
  }
  F('lot').value = addr(lotPick) || F('lot').value; F('ft').closest('label').hidden = i?.shape?.kind === 'stadium';
  $('#ifdel').hidden = !i; $('#iferr').textContent = canSave ? '' : 'Heads up: this view can\'t save, so changes last only until you reload.';
  dlg.showModal();
}
F('lot').oninput = () => {
  const q = F('lot').value.trim().toLowerCase(); lotPick = -1;
  $('#iflots').innerHTML = q.length < 2 ? '' : parcels.filter(p => p[2].toLowerCase().startsWith(q)).slice(0, 8).map(p => `<option value="${esc(p[2])}">`).join('');
  const n = parcels.findIndex(p => p[2].toLowerCase() === q); if (n >= 0) lotPick = n;
};
$('#issuef').onsubmit = async ev => {
  ev.preventDefault();
  const say = t => $('#iferr').textContent = t, title = F('title').value.trim(), link = F('link').value.trim();
  if (!title) return say('Give it a name first.');
  if (lotPick < 0) { const q = F('lot').value.trim().toLowerCase(); lotPick = parcels.findIndex(p => p[2].toLowerCase() === q); }
  if (lotPick < 0) return say('Pick an address from the list, or close this and click the lot on the map first.');
  if (link && !safeUrl(link)) return say('The link has to start with https://');
  const ft = clamp(+F('ft').value || 0, 0, 600), old = editing, id = old?.id || 'i' + Date.now().toString(36);
  const keep = old?.shape?.kind === 'stadium' ? old.shape : ft ? { kind: 'block', ft } : null;
  const doc = { title, what: F('what').value.trim(), stage: F('stage').value, next: F('next').value.trim(), lot: parcels[lotPick][1], shape: keep, date: old?.date || new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10), links: link ? [[old?.links?.[0]?.[1] === link ? old.links[0][0] : 'Source', link], ...(old?.links || []).slice(1)] : [] };
  if (old?.stage && old.stage !== doc.stage) doc.date = new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
  if (old && old.title !== title) doc.short = title;
  if (!await put(id, { ...(saved[id] || {}), ...doc })) return say('That didn\'t save. Only people who can edit this page can add issues.');
  if (keep) shown.add(id);
  $('#issuef').reset(); dlg.close(); merge(); go(id);
};
$('#ifdel').onclick = async () => {
  if ($('#ifdel').dataset.sure !== '1') { $('#ifdel').dataset.sure = '1'; $('#ifdel').textContent = 'Click again to remove it'; return; }
  if (!await put(editing.id, { gone: true })) { $('#iferr').textContent = 'That didn\'t save. Only people who can edit this page can remove issues.'; return; }
  shown.delete(editing.id); $('#issuef').reset(); dlg.close(); merge();
};
dlg.addEventListener('close', () => { delete $('#ifdel').dataset.sure; $('#ifdel').textContent = 'Remove'; });
$('#ifx').onclick = () => dlg.close();
async function put(id, data) {
  if (canSave) { try { await db.doc('issues/' + id).set(data); } catch (e) { console.warn(e); return false; } }
  saved = { ...saved, [id]: data };
  return true;
}
(async () => { // saved issues, when the page runs on claude.ai for someone signed in
  db = await window.claude?.use?.('db'); if (!db) return;
  canSave = true;
  db.collection('issues').onSnapshot(s => { const next = {}; s.docs.forEach(d => next[d.id] = d.data()); saved = next; merge(); }, e => console.warn(e));
})().catch(e => console.warn(e));

// Two left-hand panels take turns being open.
const panels = { plan: $('#plan'), issues: $('#issues') };
export function toggle(name) { for (const k in panels) { const on = k === name; panels[k].classList.toggle('open', on); panels[k].firstElementChild.setAttribute('aria-expanded', on); } }
$('#planb').onclick = () => toggle(panels.plan.classList.contains('open') ? null : 'plan');
$('#issueb').onclick = () => toggle(panels.issues.classList.contains('open') ? null : 'issues');
