// Street sound, made in the browser from what the model is doing near you. No recordings.
import { S, T, cam, ctl, cars, $, hooks, uni } from './main.js';
import { KINDS } from '../sim/src/crowd.ts';
import { FRAME_STRIDE } from '../sim/src/engine.ts';

let ctx = null, on = false, out, beds, next = { gull: 0, step: 0 }, look = 0;
const RATE = 22050, clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), ear = {};
const ICON = '<svg viewBox="0 0 20 20"><path d="M3 8v4h3l4 3.5v-11L6 8z"/><path class="w" d="M13 7.5a3.5 3.5 0 010 5M15.2 5a7 7 0 010 10"/><path class="m" d="M13.5 8l4 4M17.5 8l-4 4"/></svg>';
for (const [id, spot] of [['#nav', 'beforeend'], ['#foot', 'afterbegin']]) $(id).insertAdjacentHTML(spot, `<button data-sound aria-pressed="false" aria-label="Street sound" title="Street sound">${ICON}</button>`);
const buttons = [...document.querySelectorAll('[data-sound]')];

export function voices(count, seconds, seed) {   // many people talking at once: buzzing pitches shaped by vowels, in short syllables
  const n = RATE * seconds, sum = new Float32Array(n); let s = seed;
  const rand = () => (s = (s * 16807) % 2147483647) / 2147483647, VOWELS = [[730, 1090], [530, 1840], [390, 1990], [570, 840], [440, 1020], [640, 1190]];
  for (let k = 0; k < count; k++) {
    const pitch = rand() < .5 ? 95 + rand() * 45 : 170 + rand() * 70, size = pitch > 160 ? 1.16 : 1, loud = .4 + rand() * .6; let at = Math.floor(rand() * RATE), ph = 0;
    while (at < n) {
      const words = 2 + Math.floor(rand() * 9);
      for (let w = 0; w < words && at < n; w++) {
        const len = Math.floor((.09 + rand() * .16) * RATE), v = VOWELS[Math.floor(rand() * VOWELS.length)], f = pitch * (1.12 - w * .025 + rand() * .12); let a1 = 0, a2 = 0, b1 = 0, b2 = 0;
        const res = (hz, wide) => { const r = Math.exp(-Math.PI * wide / RATE); return [2 * r * Math.cos(2 * Math.PI * hz * size / RATE), -r * r]; }, [c1, d1] = res(v[0], 90), [c2, d2] = res(v[1], 130), hiss = rand() < .3 ? .5 : .04;
        for (let i = 0; i < len && at + i < n; i++) {
          ph += f / RATE; if (ph > 1) ph -= 1; const src = (ph < .1 ? 1 - ph * 10 : 0) - .05 + (rand() - .5) * hiss * (i < len * .25 ? 1 : .1), env = Math.sin(Math.PI * i / len) ** .7;
          const y1 = src + c1 * a1 + d1 * a2; a2 = a1; a1 = y1; const y2 = src + c2 * b1 + d2 * b2; b2 = b1; b1 = y2; sum[at + i] += (y1 + y2 * .6) * env * loud;
        }
        at += Math.floor(len * (.95 + rand() * .3));
      }
      at += Math.floor((.3 + rand() * 1.8) * RATE);
    }
  }
  return level(blend(sum, .4));
}
function blend(d, sec) { const f = Math.floor(sec * RATE), n = d.length - f, o = d.slice(0, n); for (let i = 0; i < f; i++) { const u = i / f; o[i] = d[i] * Math.sqrt(u) + d[n + i] * Math.sqrt(1 - u); } return o; }
function level(d, to = .12) { let e = 0; for (const v of d) e += v * v; const k = to / Math.sqrt(e / d.length || 1); for (let i = 0; i < d.length; i++) d[i] = Math.tanh(d[i] * k); return d; }
export function rumble(seconds, soft) { const d = new Float32Array(RATE * seconds); let a = 0; for (let i = 0; i < d.length; i++) { a = a * soft + (Math.random() * 2 - 1) * (1 - soft); d[i] = a; } return level(blend(d, .5)); }
export function beat() {                         // what a dance floor sounds like through a wall: just the low end
  const step = 60 / 122, n = Math.floor(RATE * step * 16), d = new Float32Array(n), notes = [41.2, 41.2, 49, 41.2, 55, 55, 49, 36.7];
  for (let b = 0; b < 16; b++) { const at = Math.floor(b * step * RATE); let ph = 0; for (let i = 0; i < RATE * .28 && at + i < n; i++) { const t = i / RATE; ph += (46 + 90 * Math.exp(-t * 34)) / RATE; d[at + i] += Math.sin(ph * 6.2832) * Math.exp(-t * 11); } const half = at + Math.floor(step * RATE / 2), f = notes[b >> 1]; for (let i = 0; i < RATE * step * .45 && half + i < n; i++) d[half + i] += Math.sin(i / RATE * f * 2 * 6.2832) * .5 * Math.sin(Math.PI * i / (RATE * step * .45)); }
  return level(d, .16);
}
function loop(data, freq, type = 'lowpass') {
  const b = ctx.createBuffer(1, data.length, RATE); b.copyToChannel(data, 0); const src = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(), p = ctx.createStereoPanner(); src.buffer = b; src.loop = true; f.type = type; f.frequency.value = freq; g.gain.value = 0;
  src.connect(f).connect(g).connect(p).connect(out); src.start(0, Math.random() * b.duration); return { g: g.gain, p: p.pan, f: f.frequency };
}
function start() {
  ctx = new (window.AudioContext || window.webkitAudioContext)(); out = ctx.createGain(); out.gain.value = 0; const lim = ctx.createDynamicsCompressor(); lim.threshold.value = -12; out.connect(lim).connect(ctx.destination);
  beds = { few: loop(voices(4, 14, 71), 3200), many: loop(voices(26, 11, 1207), 2400), road: loop(rumble(9, .93), 700), town: loop(rumble(11, .985), 260), music: loop(beat(), 190), water: loop(rumble(13, .8), 900) };
}
function blip(make, dur, vol, pan) { const g = ctx.createGain(), p = ctx.createStereoPanner(), t = ctx.currentTime; p.pan.value = pan; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + dur * .2); g.gain.exponentialRampToValueAtTime(.0001, t + dur); g.connect(p).connect(out); make(g, t); }
function gull() {
  const calls = 2 + Math.floor(Math.random() * 4), pan = Math.random() * 1.6 - .8, base = 1050 + Math.random() * 350;
  for (let k = 0; k < calls; k++) setTimeout(() => on && blip((g, t) => { for (const [m, v] of [[1, .6], [2, .3], [3, .12]]) { const o = ctx.createOscillator(), a = ctx.createGain(); o.type = 'triangle'; a.gain.value = v; o.frequency.setValueAtTime(base * m * .8, t); o.frequency.linearRampToValueAtTime(base * m * 1.25, t + .07); o.frequency.exponentialRampToValueAtTime(base * m * .72, t + .32); o.connect(a).connect(g); o.start(t); o.stop(t + .4); } }, .36, .05, pan), k * 330 + Math.random() * 60);
}
function footstep() { blip((g, t) => { const o = ctx.createOscillator(); o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(55, t + .06); o.connect(g); o.start(t); o.stop(t + .1); }, .09, .16, (Math.random() - .5) * .3); }

export function heard(range) {                   // loudness of each sound at the listener, 0 to 1
  const foot = S.foot, e = foot ? cam.position : ctl.target, spread = foot ? 12 : 30, turn = Math.atan2(cam.matrixWorld.elements[2], cam.matrixWorld.elements[0]), w = hooks.walkers(), h = S.hour;
  const near = foot ? 1 : clamp(1 - (range - 120) / 1100) ** 2, far = foot ? 90 : 220, side = (x, z, v, a) => { a[0] += v; a[1] += v * clamp(((x - e.x) * Math.cos(turn) + (z - e.z) * -Math.sin(turn)) / 25, -1, 1); }, fall = (x, z) => { const d = Math.hypot(x - e.x, z - e.z); return d > far ? 0 : 1 / (1 + (d / spread) ** 2); };
  const talk = [0, 0], road = [0, 0], music = [0, 0];
  for (const p of w.stand) { const v = fall(p.x, p.z); if (v) side(p.x, p.z, v, talk); } for (const p of w.active) { const at = w.spot(p); if (!at) continue; const v = fall(at[0], at[1]) * .35; if (v) side(at[0], at[1], v, talk); }
  const f = cars.sim?.frame(0) || []; for (let i = 0; i < f.length; i += FRAME_STRIDE) { const v = fall(f[i + 1], f[i + 2]) * (.25 + (cars.sim.byId.get(f[i])?.v || 0) / 9); if (v) side(f[i + 1], f[i + 2], v, road); }
  w.crowd?.venues.forEach((o, i) => { if (o.kind !== 'bar' && o.kind !== 'club') return; const v = fall(o.x, o.z) * w.crowd.inside(i, h) / KINDS[o.kind].size * (o.kind === 'club' ? 1.6 : .7) * (h > 19 || h < 2 ? 1 : .15); if (v) side(o.x, o.z, v, music); });
  let shore = 1e9; for (let k = 0; k < 16; k++) for (const r of [30, 70, 130, 220]) if (T.h(e.x + Math.cos(k * .3927) * r, e.z + Math.sin(k * .3927) * r) < .5) shore = Math.min(shore, r);
  const mix = a => clamp(1 - Math.exp(-a[0] * .22)) * near, pan = a => a[0] ? clamp(a[1] / a[0], -.8, .8) : 0;
  return { talk: mix(talk), talkPan: pan(talk), crowd: talk[0], road: mix(road), roadPan: pan(road), music: mix(music), musicPan: pan(music), water: clamp(1 - shore / 260) * near, near, shore };
}
export function tick(dt, range) {
  if (!on || !ctx) return; look -= dt; const t = ctx.currentTime;
  if (look <= 0) {
    look = .2; Object.assign(ear, heard(range)); const set = (p, v) => p.setTargetAtTime(v, t, .35), big = clamp(ear.crowd / 14);
    set(beds.few.g, ear.talk * (1 - big) * .8); set(beds.many.g, ear.talk * big * 1.3); set(beds.few.p, ear.talkPan); set(beds.many.p, ear.talkPan * .5); set(beds.road.g, ear.road * .7); set(beds.road.p, ear.roadPan); set(beds.music.g, ear.music * .9); set(beds.music.p, ear.musicPan);
    set(beds.town.g, .16 * (.4 + .6 * clamp(1 - uni.night.value * .6))); set(beds.water.g, ear.water * (.16 + .08 * Math.sin(t * .8)));
  }
  next.gull -= dt; if (next.gull <= 0) { next.gull = 5 + Math.random() * 14; if (ear.shore < 230 && ear.near > .15 && uni.night.value < .5) gull(); }
  if (S.foot && hooks.walking?.()) { next.step -= dt; if (next.step <= 0) { next.step = .5; footstep(); } } else next.step = 0;
}
export const state = () => ({ on, ...ear });
export function toggle(v = !on) {
  on = v; buttons.forEach(b => b.setAttribute('aria-pressed', on)); if (on && !ctx) start(); if (!ctx) return; if (on) ctx.resume(); out.gain.setTargetAtTime(on ? .9 : 0, ctx.currentTime, .15); if (!on) setTimeout(() => on || ctx.suspend(), 700);
}
buttons.forEach(b => { b.onclick = () => toggle(); }); document.addEventListener('visibilitychange', () => { if (ctx && on) document.hidden ? ctx.suspend() : ctx.resume(); });
