// Guided stories: short tours that set up the city, one step at a time. Every number is read from the model as the step is shown.
import { S, T, net, cam, ctl, parcels, $, esc, num, small, goTo, select, setMode, setTime, setSeason, hooks } from './main.js';
import * as build from './build.js';
import * as foot from './foot.js';
import { peek } from './games.js';
import { shown, ghosts } from './planning.js';

const edges = n => net.edges.flatMap((e, i) => e.n === n ? [i] : []), daily = n => num(Math.round(Math.max(...edges(n).map(i => net.edges[i].v)) / 100) * 100);
const twoWay = () => ({ changes: ['State St', 'High St'].flatMap(edges).filter(i => !(net.edges[i].lf && net.edges[i].lb)).map(i => [i, 'two']), label: 'State and High two-way' });
const lot = parcels.findIndex(p => p[1].replace(/\s+/g, '_') === '025_D009001'), block = floors => ({ p: lot, use: 'apts', floors, spaces: 0, cars: 1, x: 235.9, z: -356.4, w: 35.3, d: 22, turn: .79 });
const money = n => n >= 1e6 ? `$${(n / 1e6).toFixed(1)} million` : `$${num(Math.round(n / 1000) * 1000)}`;
const says = (from = 0, to) => peek.story()?.p.slice(from, to).join(' ') || '';
const STREET = [[-60, 0, 480], small ? 1700 : 1250, .72, -.6], CITY = [[-300, 0, 350], small ? 3600 : 2500, .82, -.4], CORNER = [[236, 0, -340], small ? 330 : 300, .92, -.5];
const STATE = { x: -332.6, z: 289.6, yaw: -2.769, pitch: .04 }, EXCHANGE = { x: 662.3, z: 15.4, yaw: 0.876, pitch: .06 };

export const STORIES = [
  { id: 'state', name: 'Make State and High two-way', about: 'A change the city has endorsed', steps: [
    { title: 'Two one-way streets', view: STREET, mode: 'traffic', hour: 17, text: () => `State and High each run one way through the peninsula. Their busiest blocks carry about <b>${daily('State St')}</b> and <b>${daily('High St')}</b> cars a day, from state counts and estimates.` },
    { title: 'From the sidewalk', spot: STATE, hour: 17, text: () => 'This is State Street at 5 PM. Every lane goes the same way. Drag to look around.' },
    { title: 'Now make them two-way', ...twoWay(), view: STREET, mode: 'traffic', hour: 17, text: () => `The city endorsed this in October 2024. ${says(0, 2)} Pink streets get busier and teal streets get quieter.` },
    { title: 'Your turn', ...twoWay(), view: CITY, mode: 'traffic', hour: 17, text: () => 'This is an estimate, not a forecast. It assumes people make the same trips and pick the quickest way. After this story, click any street to change it yourself.' },
  ] },
  { id: 'game', name: 'Hearts of Pine game night', about: 'Today’s stadium and the proposed one', steps: [
    { title: 'A normal summer evening', view: CITY, mode: 'traffic', hour: 18.4, season: 'summer', weekend: true, text: () => 'Saturday, about half past six. No game tonight. Green streets are flowing freely.' },
    { title: 'Fans arrive', game: 'fitz', view: [[-900, 0, 100], small ? 2100 : 1500, .82, -.35], mode: 'traffic', hour: 18.4, season: 'summer', weekend: true, text: () => `A 7 PM game at Fitzpatrick Stadium. ${says(0, 1)} ${says(-1)}` },
    { title: 'What if it moved?', game: 'cass', view: [[-1100, 0, 1500], small ? 2300 : 1700, .8, -.35], mode: 'traffic', hour: 18.4, season: 'summer', weekend: true, text: () => `The same night at the stadium proposed for Cassidy Point. ${says(0, 1)} ${says(-1)}` },
    { title: 'Everyone leaves at once', game: 'cass', view: [[-1100, 0, 1500], small ? 2300 : 1700, .8, -.35], mode: 'traffic', hour: 21.3, season: 'summer', weekend: true, text: () => `${says(0, 1)} How many fans drive is a guess. After this story, you can change it under “Try a change”.` },
  ] },
  { id: 'homes', name: 'A parking lot becomes homes', about: 'A made-up building in Bayside', steps: [
    { title: 'A parking lot today', view: CORNER, hour: 14, text: () => `This lot on Chestnut Street is assessed at <b>${money(parcels[lot][8] + parcels[lot][9])}</b> (city records, April 2025).` },
    { title: 'Six floors of apartments', plan: 6, view: CORNER, hour: 14, text: b => `Say someone built this. It’s our example, not a real proposal. It would hold about <b>${num(b.homes)} homes</b> and add about <b>${num(Math.round(b.trips))} car trips</b> in the busiest hour. About ${Math.round(b.mix.walk * 100)}% of the people going to and from it would walk.` },
    { title: 'Where would they park?', plan: 6, view: CORNER, mode: 'parking', hour: 21, text: b => `At one car per home, a rough guess, <b>${num(Math.round(b.over))} cars</b> would look for street parking at night. Nearby streets would go from ${Math.round(b.curb.before / b.curb.all * 100)}% to <b>${Math.round((b.curb.before + b.curb.take) / b.curb.all * 100)}% full</b>.` },
    { title: 'What the city gets', plan: 6, view: CORNER, hour: 14, text: b => `Property tax here could go from about ${money(b.tax)} a year to somewhere between <b>${money(b.lo * build.MIL / 1000)}</b> and <b>${money(b.hi * build.MIL / 1000)}</b>. That range is a rough guess from similar buildings.` },
    { title: 'How big would it feel?', plan: 6, stand: true, hour: 14, text: () => 'Here it is from the sidewalk. Drag to look up. After this story, click any lot to build your own.' },
  ] },
  { id: 'exchange', name: 'A day on Exchange Street', about: 'One Old Port block, from the sidewalk', steps: [
    { title: 'Summer, noon', spot: EXCHANGE, hour: 12, season: 'summer', text: () => `Exchange Street runs downhill through the Old Port. ${small ? 'Drag to look around.' : 'Drag to look, and use the arrow keys to walk.'}` },
    { title: 'Fall, late afternoon', spot: EXCHANGE, hour: 16.6, season: 'fall', text: () => 'The same spot in fall. Low sun, long shadows.' },
    { title: 'Winter, after dark', spot: EXCHANGE, hour: 18, season: 'winter', text: () => 'And in winter, at 6 PM. The people and cars are simulated. The streets and building shapes come from public records.' },
  ] },
];

const box = document.createElement('section'); box.id = 'tour'; box.className = 'panel'; box.hidden = true; box.setAttribute('aria-label', 'Guided stories'); document.body.append(box);
let on = null, at = 0, kept = null, turn = 0;
const X = '<svg viewBox="0 0 20 20"><path d="M5 5l10 10M15 5L5 15"/></svg>';
const weekend = w => { if (S.weekend !== w) { const el = $('#wk'); el.value = w ? 'weekend' : 'weekday'; el.dispatchEvent(new Event('change')); } };
const address = () => `#t=${on.id}~${at + 1}`;

export function menu() {
  box.hidden = false; box.innerHTML = `<header><h2>Take a tour</h2><button class="x" aria-label="Close">${X}</button></header><div class="pre">${STORIES.map(s => `<button data-story="${s.id}"><strong>${esc(s.name)}</strong><span>${esc(s.about)}</span></button>`).join('')}</div>`;
  box.querySelector('.x').onclick = () => { box.hidden = true; $('#tourb').focus(); }; box.querySelectorAll('[data-story]').forEach(b => { b.onclick = () => start(b.dataset.story, 0); }); box.querySelector('[data-story]').focus({ preventScroll: true });
}
export function start(id, step = 0) {
  const s = STORIES.find(x => x.id === id); if (!s) return false;
  if (!on) { const o = cam.position.clone().sub(ctl.target), r = o.length(); kept = { changes: new Map(S.changes), labels: S.labels.slice(), undo: (S.undo || []).slice(), built: build.keep(), shown: new Set(shown), game: peek.game, hour: S.hour, season: S.season, weekend: S.weekend, mode: S.mode, play: S.play, view: S.foot ? null : [ctl.target.toArray(), r, Math.acos(o.y / r), Math.atan2(o.x, o.z)] }; }
  if (S.foot) foot.leave(); on = s; S.story = true; if (S.play) $('#play').click(); document.body.classList.add('story'); select(null); return go(Math.max(0, Math.min(s.steps.length - 1, step)));
}
const above = ([t, d, pol, az]) => small ? [[t[0] + d * .2 * Math.sin(az), 0, t[2] + d * .2 * Math.cos(az)], d, pol, az] : [t, d, pol, az];
async function stage(p) {
  if (S.foot) foot.leave(); S.changes = new Map(p.changes || []); S.labels = p.labels || (p.changes ? [{ ids: p.changes.map(c => c[0]), text: p.label }] : []);
  build.put(p.built || { list: p.plan ? [block(p.plan)] : [], shift: 0 }); if ((peek.game || null) !== (p.game || null)) peek.setGame(p.game || null);
  weekend(!!p.weekend); if (S.season !== (p.season || 'fall')) setSeason(p.season || 'fall'); setTime(p.hour); setMode(p.mode || 'model');
  if (p.view) goTo(on ? above(p.view) : p.view); if (p.spot) foot.enter(p.spot); if (p.stand) foot.enter(foot.spotFor(block(1).x, block(1).z, 36)); S.want = 'diff'; await hooks.recalc();
}
async function go(i) {
  at = i; const mine = ++turn, p = on.steps[i]; history.replaceState(null, '', address());
  const last = i === on.steps.length - 1;
  box.hidden = false; box.innerHTML = `<header><div><p>${esc(on.name)}, ${i + 1} of ${on.steps.length}</p><h2 tabindex="-1">${esc(p.title)}</h2></div><button class="x" aria-label="Leave the story">${X}</button></header><p class="say" aria-live="polite">Working it out…</p><footer><button class="link" data-link>Copy link</button><span role="status"></span><button class="back" ${i ? '' : 'disabled'}>Back</button><button class="add">${last ? 'Finish' : 'Next'}</button></footer>`;
  box.querySelector('.x').onclick = leave; box.querySelector('.back').onclick = () => go(i - 1); box.querySelector('.add').onclick = () => last ? leave() : go(i + 1);
  box.querySelector('[data-link]').onclick = async () => { const s = box.querySelector('[role=status]'); try { await navigator.clipboard.writeText(location.href); s.textContent = 'Copied'; } catch { s.textContent = 'Copy the address above'; } };
  box.querySelector('h2').focus({ preventScroll: true });
  await stage(p); if (mine !== turn || !on) return false;
  box.querySelector('.say').innerHTML = p.text(p.plan ? build.look() : null); return true;
}
export async function leave() {
  if (!on) return; const k = kept; turn++; on = kept = null; box.hidden = true; document.body.classList.remove('story');
  await stage({ ...k, changes: [...k.changes], hour: k.hour }); S.story = false; shown.clear(); k.shown.forEach(v => shown.add(v)); ghosts(); S.undo = k.undo; hooks.saveLink?.(); hooks.changed?.(); if (k.view) goTo(k.view); if (k.play) $('#play').click();
}
export const where = () => on && [on.id, at];
export function read(hash) { const m = /[#&]t=([a-z]+)~(\d)(?:&|$)/.exec(hash); return m && STORIES.some(s => s.id === m[1]) ? [m[1], m[2] - 1] : null; }
export function open() { const t = read(location.hash); if (t) start(...t); }
addEventListener('hashchange', () => { if (read(location.hash)) open(); });
addEventListener('keydown', e => { if (e.key === 'Escape' && (on || !box.hidden)) { e.stopPropagation(); on ? leave() : box.hidden = true; } }, true);
$('#top').insertAdjacentHTML('beforeend', '<button class="link" id="tourb">Take a tour</button>'); $('#tourb').onclick = menu;
