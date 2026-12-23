import { S, $, MENU, cam, ctl, calm, goTo, select, show, setSeason, setTime, hooks } from './main.js';
import { layersOf } from './layers.js';

const NONE = layersOf('model'), rows = [...document.querySelectorAll('[data-start]')];
let kept = { hour: S.hour, season: S.season }, wait, seen = 'model';

function dawn(first) { S.menu = true; ctl.enabled = false; document.body.classList.add('menu'); show(NONE); seen = 'model'; setSeason('fall'); setTime(8.2); goTo(MENU, first); $('#menu').focus({ preventScroll: true }); }
export function openMenu() {
  if (S.menu) return; hooks.close(); select(null); if (S.play) $('#play').click();
  const o = cam.position.clone().sub(ctl.target), r = o.length(); kept = { hour: S.hour, season: S.season, view: [ctl.target.toArray(), r, Math.acos(o.y / r), Math.atan2(o.x, o.z)] }; dawn();
}
hooks.leaveMenu = () => {
  if (!S.menu) return; clearTimeout(wait); S.menu = false; ctl.enabled = true; document.body.classList.remove('menu');
  show(S.tab === 'plan' ? S.layers : NONE); setSeason(kept.season); setTime(kept.hour);
};
const begin = { city: () => hooks.tab('city'), plan: () => hooks.tab('plan'), tour: () => { hooks.tab('city'); $('#tourb').click(); } };
function start(way) { hooks.leaveMenu(); begin[way](); kept.view ? goTo(kept.view) : $('#homeb').click(); if (way !== 'tour') $(`#views [data-tab=${way}]`).focus({ preventScroll: true }); }
function preview(m) { clearTimeout(wait); wait = setTimeout(() => { if (S.menu && m !== seen) { seen = m; show(layersOf(m)); } }, 160); }
for (const b of rows) { b.onclick = () => start(b.dataset.start); b.onfocus = b.onpointerenter = () => preview(b.dataset.start === 'plan' ? 'zoning' : 'model'); }
$('#menu').onkeydown = e => {
  const d = { ArrowDown: 1, ArrowUp: -1 }[e.key], i = rows.indexOf(document.activeElement);
  if (d) { e.preventDefault(); rows[i < 0 ? 0 : (i + d + rows.length) % rows.length].focus(); } if (e.key === 'Escape') { e.stopPropagation(); start(S.tab); }
};
$('#menub').onclick = openMenu;
addEventListener('hashchange', () => { if (location.hash) hooks.leaveMenu(); });
export const open = () => { if (!location.hash) dawn(true); };
