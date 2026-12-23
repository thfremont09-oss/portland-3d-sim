// "See it from the sidewalk": the camera at eye height, on foot.
import { openWay, W, city, S, T, net, B, parcels, cam, ctl, $, hooks, goTo, show, setSeason, redraw, select, edgeAt, buildingAt, small } from './main.js';
import { inRing } from './city.js';
import { spots } from './parking.js';
import { spaces } from './lots.js';

const EYE = 1.65, KERB = .42, PACE = 5.5, TURN = 1.5, FAR = 90;
const me = { x: 0, z: 0, y: 0, yaw: 0, pitch: 0 }, held = new Set();
const NONE = { land: null, street: null };
let fov = cam.fov;

const solid = (x, z) => buildingAt(x, z).some(i => !hooks.built?.hides(B.list[i]) && inRing(B.list[i].ring, x, z)) || !!hooks.built?.covers(x, z);
function floor(x, z, from) {                     // street or bridge height if on one, else the ground
  const land = T.h(x, z), i = edgeAt(x, z, 4); if (i < 0) return land;
  const e = net.edges[i]; let best = land, bd = 1e9;
  for (let k = 1; k < e.P.length; k++) { const a = e.P[k - 1], b = e.P[k], dx = b[0] - a[0], dz = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz || 1))), d = Math.hypot(x - a[0] - dx * t, z - a[1] - dz * t); if (d < bd) { bd = d; best = e.y[k - 1] + (e.y[k] - e.y[k - 1]) * t; } }
  return from !== undefined && Math.abs(best - from) > 3 && Math.abs(land - from) < Math.abs(best - from) ? land : Math.max(best, land);
}
const wet = (x, z) => (T.h(x, z) < .4 || W(x, z)) && edgeAt(x, z, 3) < 0;
export const free = (x, z) => ![[0, 0], [.6, 0], [-.6, 0], [0, .6], [0, -.6]].some(([a, b]) => solid(x + a, z + b)) && !wet(x, z);

const HIGHWAY = /295|Ramp|Rinv|Rd Inv|Connector/i;
const trunks = Array.from({ length: city.trees.length / 4 }, (_, i) => ({ x: city.trees[i * 4] / 10, z: city.trees[i * 4 + 1] / 10 }));
export function spotFor(x, z, size, want = Math.max(16, size * .75 + 9)) {            // the sidewalk with the clearest view of a place, far enough back to see it
  const cars = [...spots, ...spaces, ...trunks].filter(q => Math.hypot(q.x - x, q.z - z) < 200); let best = null, top = 1e9;
  for (const e of net.edges) {
    if (HIGHWAY.test(e.n)) continue;
    for (let k = 1; k < e.P.length; k++) {
      const a = e.P[k - 1], b = e.P[k], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (!L || Math.hypot(a[0] - x, a[1] - z) > 130 + L) continue;
      for (let s = 0; s <= L; s += 6) for (const side of [-1, 1]) {
        const o = side * (e.w / 2 + 2.2), px = a[0] + (b[0] - a[0]) * s / L - (b[1] - a[1]) / L * o, pz = a[1] + (b[1] - a[1]) * s / L + (b[0] - a[0]) / L * o, d = Math.hypot(px - x, pz - z);
        let score = Math.abs(d - want) + (d < want * .6 ? 40 : 0); if (score >= top || !free(px, pz) || cars.some(q => Math.hypot(q.x - px, q.z - pz) < 3.1)) continue;
        for (let t = 2; t < d - size * .5; t += 2) if (solid(px + (x - px) * t / d, pz + (z - pz) * t / d)) { score += 60; break; }
        if (score < top) { top = score; best = { x: px, z: pz, yaw: want ? Math.atan2(px - x, pz - z) : Math.atan2(a[0] - b[0], a[1] - b[1]), pitch: want ? .1 : .04 }; }
      }
    }
  }
  return best;
}
const wall = (x, z) => yaw => Math.min(...[-.25, 0, .25].map(t => { let d = .5; while (d < 40 && !solid(x - Math.sin(yaw + t) * d, z - Math.cos(yaw + t) * d)) d += .5; return d; }));   // metres to the first wall, across the middle of the view
export const face = (s, yaw) => ({ ...s, yaw: openWay(yaw, wall(s.x, s.z)), pitch: .04 });
const spotOnStreet = sel => { const e = net.edges[sel.e], p = sel.x === undefined ? e.P[e.P.length >> 1] : [sel.x, sel.z], s = spotFor(p[0], p[1], 0); if (!s) return null; const a = e.P[0], b = e.P.at(-1); return face(s, Math.atan2(a[0] - b[0], a[1] - b[1])); };

export function enter(spot) {
  if (!spot) return false; hooks.leavePast?.(); hooks.leaveMenu(); Object.assign(me, spot); me.y = floor(me.x, me.z); if (!S.foot) fov = cam.fov;
  S.foot = true; ctl.enabled = false; select(null); show(NONE); document.body.classList.add('foot'); hooks.layout(); setSeason(S.season); bar.hidden = false; said.textContent = ''; aim(); $('#f-on').focus({ preventScroll: true }); return true;
}
export function leave() {
  if (!S.foot) return; S.foot = false; held.clear(); ctl.enabled = true; cam.fov = fov; bar.hidden = true; document.body.classList.remove('foot'); if (!S.story) { show(S.tab === 'plan' ? S.layers : NONE); hooks.layout(); setSeason(S.season); } hooks.saveLink?.();
  goTo([[me.x - Math.sin(me.yaw) * 20, 0, me.z - Math.cos(me.yaw) * 20], 260, .95, me.yaw]);
}
function aim() { cam.fov = innerWidth < innerHeight ? 72 : 56; cam.rotation.order = 'YXZ'; redraw(); }
hooks.foot = dt => {                             // moves the camera; returns the distance used for how much detail to draw
  const go = (held.has('on') ? 1 : 0) - (held.has('back') ? 1 : 0), spin = (held.has('left') ? 1 : 0) - (held.has('right') ? 1 : 0);
  me.yaw += spin * TURN * dt;
  if (go) {
    const step = go * PACE * dt, dx = -Math.sin(me.yaw) * step, dz = -Math.cos(me.yaw) * step;
    if (free(me.x + dx, me.z + dz)) { me.x += dx; me.z += dz; } else if (free(me.x + dx, me.z)) me.x += dx; else if (free(me.x, me.z + dz)) me.z += dz;
  }
  const y = floor(me.x, me.z, me.y); me.y += (y - me.y) * Math.min(1, dt * 8); if (go || spin) redraw();
  cam.position.set(me.x, me.y + KERB + EYE, me.z); cam.rotation.set(me.pitch, me.yaw, 0, 'YXZ');
  ctl.target.set(me.x - Math.sin(me.yaw) * 45, me.y, me.z - Math.cos(me.yaw) * 45); return FAR;
};
hooks.walking = () => held.has('on') || held.has('back');
export const where = () => ({ ...me });

// ---------------------------------------------------------------- controls
const bar = document.createElement('section'); bar.id = 'foot'; bar.className = 'panel'; bar.hidden = true; bar.setAttribute('aria-label', 'Walk around');
const arrow = d => `<svg viewBox="0 0 20 20"><path d="${d}"/></svg>`;
bar.innerHTML = `<button id="f-left" data-go="left" aria-label="Turn left">${arrow('M12 4l-6 6 6 6')}</button><button id="f-on" data-go="on" aria-label="Walk forward">${arrow('M4 12l6-6 6 6')}</button><button id="f-back" data-go="back" aria-label="Walk back">${arrow('M4 8l6 6 6-6')}</button><button id="f-right" data-go="right" aria-label="Turn right">${arrow('M8 4l6 6-6 6')}</button><p>${small ? 'Hold a button to walk. Drag to look.' : 'Arrow keys walk. Drag to look.'}<span role="status" id="f-said"></span></p><button class="link" id="f-time" aria-expanded="false" aria-controls="day">Time</button><button class="link" id="f-link">Copy link</button><button class="add" id="f-out">Leave</button>`;
document.body.append(bar); const said = $('#f-said');
bar.querySelectorAll('[data-go]').forEach(b => { b.onpointerdown = e => { e.preventDefault(); b.setPointerCapture(e.pointerId); held.add(b.dataset.go); }; b.onpointerup = b.onpointercancel = b.onlostpointercapture = () => held.delete(b.dataset.go); b.oncontextmenu = e => e.preventDefault(); });
$('#f-out').onclick = leave;
const pack = () => 'v=' + [me.x * 10, me.z * 10, me.yaw * 1000, me.pitch * 1000].map(Math.round).join('~');
$('#f-link').onclick = async () => { const plan = hooks.planLink?.(); history.replaceState(null, '', '#' + [plan, pack()].filter(Boolean).join('&')); try { await navigator.clipboard.writeText(location.href); said.textContent = ' Link copied.'; } catch { said.textContent = ' Copy the address at the top of your browser.'; } };
export function read(hash) {
  const m = /[#&]v=([-\d]+)~([-\d]+)~([-\d]+)~([-\d]+)(?:&|$)/.exec(hash); if (!m) return null; const [x, z, yaw, pitch] = m.slice(1).map(Number); if (![x, z, yaw, pitch].every(Number.isFinite)) return null;
  const s = { x: x / 10, z: z / 10, yaw: yaw / 1000, pitch: Math.max(-1, Math.min(1.2, pitch / 1000)) }; return Math.abs(s.x) < 6000 && Math.abs(s.z) < 6000 && free(s.x, s.z) ? s : null;
}
const KEYS = { ArrowUp: 'on', KeyW: 'on', ArrowDown: 'back', KeyS: 'back', ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right' };
addEventListener('keydown', e => {
  if (!S.foot || e.metaKey || e.ctrlKey || e.altKey) return; if (e.key === 'Escape') { e.stopPropagation(); return leave(); }
  if (KEYS[e.code] && !/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) { e.preventDefault(); held.add(KEYS[e.code]); }
}, true);
addEventListener('keyup', e => { if (KEYS[e.code]) held.delete(KEYS[e.code]); }); addEventListener('blur', () => held.clear()); addEventListener('resize', () => { if (S.foot) aim(); });
let look = null; const c = $('#c');
c.addEventListener('pointerdown', e => { if (S.foot) { look = [e.clientX, e.clientY]; c.setPointerCapture(e.pointerId); } });
c.addEventListener('pointermove', e => { if (!S.foot || !look) return; me.yaw += (e.clientX - look[0]) * .0035; me.pitch = Math.max(-1, Math.min(1.2, me.pitch + (e.clientY - look[1]) * .003)); look = [e.clientX, e.clientY]; redraw(); });
for (const k of ['pointerup', 'pointercancel']) c.addEventListener(k, () => { look = null; });

export function card(sel) {
  const b = $('#newb'), html = '<button class="back" id="stand">Stand here</button>';
  if (b) { b.insertAdjacentHTML('afterend', html); b.parentElement.classList.add('do'); } else $('#info header').insertAdjacentHTML('afterend', `<section class="do one">${html}</section>`);
  $('#stand').onclick = () => lookAt(sel);
}
export function lookAt(sel) {
  const b = hooks.planAt?.(sel.p), box = sel.kind === 'lot' && parcels[sel.p].box, one = !b && sel.b >= 0 && B.list[sel.b], r = one && one.box;
  return enter(sel.kind === 'street' ? spotOnStreet(sel) : b ? spotFor(b.x, b.z, Math.max(b.w, b.d)) : (q => spotFor((q[0] + q[2]) / 2, (q[1] + q[3]) / 2, Math.max(q[2] - q[0], q[3] - q[1])))(r || box));
}
export function open() { const s = read(location.hash); if (s) enter(s); }
addEventListener('hashchange', () => { if (read(location.hash)) open(); });
