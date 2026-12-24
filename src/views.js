import { S, hooks, $, esc, num, PLACES, HM, tag, T, net, B, parcels, cam, ctl, goTo, select, inspect, show, dress, setTime, edgeAt, drafting } from './main.js';
import * as THREE from 'three';
import { flip, layersOf, packView, readView } from './layers.js';
import { enter, face, lookAt, spotFor } from './foot.js';
import { menu } from './stories.js';
import { BINS, ghosts, toggle } from './planning.js';
import { PALETTES } from './rules.js';
import { findGame } from './sports.js';

const NONE = layersOf('model'), body = document.body;

// ---------------------------------------------------------------- the two tabs
hooks.tab = function setTab(tab, layers, loading) {
  if (layers) S.layers = layers;
  if (tab === S.tab && !layers) return;
  close(); hooks.leavePast?.(); S.tab = tab; body.dataset.tab = tab; document.querySelectorAll('#views [data-tab]').forEach(b => b.setAttribute('aria-pressed', b.dataset.tab === tab));
  $(tab === 'plan' ? '#dockfind' : '#gofind').append($('#find'));
  if (tab === 'city' && S.play === false && S.view === 'before') { S.view = 'after'; hooks.reapply(); }
  if (S.story || S.foot) return;
  show(tab === 'plan' ? S.layers : NONE); dress(); setTime(S.hour); ghosts(); inspect(); if (!loading) hooks.saveLink();
};
hooks.layout = () => {
  if (drafting()) $('#day').hidden = !S.street; else if (!open?.isConnected || open !== $('#day')) $('#day').hidden = true;
};
document.querySelectorAll('#views [data-tab]').forEach(b => b.onclick = () => hooks.tab(b.dataset.tab));
$('#mine').onclick = () => { hooks.tab('plan'); toggle('plan'); $('#planb').focus(); };

// ---------------------------------------------------------------- map layers
const some = (list, at) => at.map(i => list[i].color).join(), CONG = '#3f9e86,#d9b92f,#dd7a2e,#ab2038';
const LAYERS = {
  land: [['zoning', 'Zoning', 'What the rules let people build', some(PALETTES.zones, [0, 1, 4, 8])], ['heights', 'Height limits', 'How tall a building can be', some(BINS.map(b => ({ color: b[1] })), [0, 2, 4, BINS.length - 1])], ['use', 'Land use', 'What is there today', some(PALETTES.uses, [0, 1, 3, 4])], ['value', 'Value', 'Assessed dollars per square foot of land', '#f3e7c3,#e7c27d,#d08c4a,#9c4a3c']],
  street: [['traffic', 'Traffic', 'How full each street is', CONG], ['parking', 'Parking', 'How hard it is to find a space', CONG]],
};
const bands = c => c.split(',').map((x, i, a) => `${x} ${i / a.length * 100}% ${(i + 1) / a.length * 100}%`).join(',');
for (const k in LAYERS) {
  $(`[data-layers=${k}]`).innerHTML = LAYERS[k].map(([m, name, about, c]) => `<button class="layer" data-mode="${m}" aria-pressed="false" title="${about}"><i style="background:linear-gradient(90deg,${bands(c)})"></i>${name}</button>`).join('');
  $('#keys').insertAdjacentHTML('beforeend', LAYERS[k].map(([m]) => `<div class="key" data-key="${m}" hidden></div>`).join(''));
}
document.querySelectorAll('[data-mode]').forEach(b => b.onclick = () => { S.layers = flip(S.layers, b.dataset.mode); show(S.layers); hooks.saveLink(); });

// ---------------------------------------------------------------- pop-ups: one at a time
let open = null, from = null;
const POPS = [['#gob', '#goto'], ['#timeb', '#day'], ['#f-time', '#day'], ['#tourb', '#tour']];
function close(back) {
  if (!open) return;
  open.hidden = true; from.setAttribute('aria-expanded', false); if (back) from.focus(); open = from = null;
}
hooks.close = () => { hooks.leavePast?.(); close(true); };
for (const [b, p] of POPS) $(b).onclick = () => {
  const again = from === $(b); close(); if (again) return;
  if (S.sel) select(null);
  open = $(p); from = $(b); from.setAttribute('aria-expanded', true); if (p === '#tour') menu(); else open.hidden = false;
};
$('#c').addEventListener('pointerdown', () => close());
addEventListener('keydown', e => { if (e.key === 'Escape' && open && !$('#about').open) { e.stopPropagation(); close(true); } }, true);

document.querySelectorAll('[data-place]').forEach(b => b.onclick = () => { close(true); goTo(PLACES[b.dataset.place]); });
$('#gameb').onclick = () => { close(true); findGame(); };
const named = B.list.filter(b => b.p >= 0 && parcels[b.p][13]);
$('#luckyb').onclick = () => { close(true); const b = named[Math.floor(Math.random() * named.length)]; select({ kind: 'lot', p: b.p, b: b.i ?? B.list.indexOf(b) }, true); };

// ---------------------------------------------------------------- walk: click, or drag the figure onto a street
let quiet; function say(t) { const el = $('#say'); el.textContent = t; el.hidden = false; clearTimeout(quiet); quiet = setTimeout(() => { el.hidden = true; }, 3500); }
const drop = p => { close(); const s = p && spotFor(p[0], p[1], 0, 0); if (!s) return say('No sidewalk there. Try closer to a street.'); const a = ctl.getAzimuthalAngle(); enter(face(s, Math.cos(s.yaw - a) < 0 ? s.yaw + Math.PI : s.yaw)); };
const ray = new THREE.Raycaster();
function ground(x, y) {
  ray.setFromCamera(new THREE.Vector2(x / innerWidth * 2 - 1, 1 - y / innerHeight * 2), cam); const { origin: o, direction: d } = ray.ray; if (d.y > -.01) return null;
  for (let t = Math.max(0, (70 - o.y) / d.y), n = 0; n < 4000; n++, t += 1) if (o.y + d.y * t <= T.h(o.x + d.x * t, o.z + d.z * t) + .2) return [o.x + d.x * t, o.z + d.z * t];
  return null;
}
const walk = $('#walkb'), man = $('#man'); let held = null, dragged = false;
walk.onpointerdown = e => { held = [e.clientX, e.clientY]; dragged = false; walk.setPointerCapture(e.pointerId); };
walk.onpointermove = e => {
  if (!held || !dragged && Math.hypot(e.clientX - held[0], e.clientY - held[1]) < 8) return;
  dragged = true; close(); man.hidden = false; man.style.transform = `translate(${e.clientX}px,${e.clientY}px)`;
  const g = ground(e.clientX, e.clientY), i = g ? edgeAt(g[0], g[1], 25) : -1; man.classList.toggle('no', i < 0); man.firstChild.textContent = i < 0 ? 'Drop me on a street' : net.edges[i].n;
};
walk.onpointerup = e => { const go = dragged; held = null; man.hidden = true; if (go) drop(ground(e.clientX, e.clientY)); };
walk.onpointercancel = () => { held = null; man.hidden = true; };
walk.onclick = () => { if (dragged) { dragged = false; return; } drop([ctl.target.x, ctl.target.z]); };

// ---------------------------------------------------------------- the small card in City
hooks.place = s => {
  close(); if (S.past) return hooks.pastCard(s); const p = s.kind === 'lot' && parcels[s.p], b = s.kind === 'lot' && B.list[s.b], e = s.kind === 'street' && net.edges[s.e], line = (t, k) => `<p>${t} ${tag(k)}</p>`;
  const name = e ? e.n : b?.garage ? b.garage.name : p ? p[13] || p[2] || 'Lot without an address' : 'Building', facts = hooks.planAt?.(s.p) ? '<p class="chg">Your what-if building</p>' : e ? line(`About ${num(Math.round(e.v / 100) * 100)} cars a day`, e.m ? 'm' : 'e') : (p?.[7] ? line(`Built in ${p[7]}`, 'c') : '') + (b ? line(`${num(b.h * 3.2808)} feet tall`, HM[b.method][0]) : '') + (b?.garage?.spaces ? line(`About ${num(b.garage.spaces)} parking spaces`, 'p') : '');
  $('#info').innerHTML = `<header><div><h2>${esc(name)}</h2>${p && p[13] ? `<p>${esc(p[2])}</p>` : ''}</div><button class="x" id="close" aria-label="Close"><svg viewBox="0 0 20 20"><path d="M5 5l10 10M15 5L5 15"/></svg></button></header><div class="facts">${facts}</div><div class="do">${p || e ? `<button class="add" id="here">Stand here</button><button class="back" id="more">${e ? 'Change this street' : 'Plan this lot'}</button>` : ''}</div>`;
  $('#close').onclick = () => select(null); if (!p && !e) return;
  $('#here').onclick = () => lookAt(s) || say('No clear sidewalk near here.'); $('#more').onclick = () => hooks.tab('plan');
};

export function start() { $('#gofind').append($('#find')); const v = readView(location.hash); if (v.tab === 'plan') hooks.tab('plan', v.layers, true); }
addEventListener('hashchange', () => { const v = readView(location.hash); if (v.tab !== S.tab || v.layers && packView('plan', v.layers) !== packView('plan', S.layers)) hooks.tab(v.tab, v.layers); });
