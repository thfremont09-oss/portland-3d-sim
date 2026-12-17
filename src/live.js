import { S, hooks, net, cars, inspect } from './main.js';
import { laneState } from './sim.js';

const WAY = ['east', 'southeast', 'south', 'southwest', 'west', 'northwest', 'north', 'northeast'];
const way = (x, z) => WAY[Math.round(Math.atan2(z, x) / Math.PI * 4 + 8) % 8];
const ends = e => { const p = e.P, a = p[0], b = p[p.length - 1]; return [b[0] - a[0], b[1] - a[1]]; };
const MAX_LANE = 3;
const sameStreet = i => net.edges.flatMap((e, k) => e.n === net.edges[i].n ? [k] : []);

function along(e, x, z) {
  let best = Infinity, at = e.L / 2;
  for (let j = 0; j < e.P.length - 1; j++) {
    const [ax, az] = e.P[j], [bx, bz] = e.P[j + 1], dx = bx - ax, dz = bz - az, L2 = dx * dx + dz * dz || 1;
    const t = Math.min(1, Math.max(0, ((x - ax) * dx + (z - az) * dz) / L2)), d = (ax + dx * t - x) ** 2 + (az + dz * t - z) ** 2;
    if (d < best) { best = d; at = e.S[j] + Math.sqrt(L2) * t; }
  }
  return at;
}

const lanesText = (n, w) => `${n} lane${n > 1 ? 's' : ''} ${w}`;

function setLanes(i, forward, d) {
  const e = net.edges[i], ids = S.whole ? sameStreet(i) : [i], X = ends(e), [fw, bw] = [way(...X), way(-X[0], -X[1])];
  S.undo = (S.undo || []).concat([[new Map(S.changes), S.labels.slice()]]).slice(-20);
  for (const k of ids) {
    const q = ends(net.edges[k]), mine = (q[0] * X[0] + q[1] * X[1] >= 0) === forward, st = laneState(net.edges[k], S.changes.get(k)), now = laneState(net.edges[k]);
    const f = mine ? st.f && Math.min(MAX_LANE, Math.max(1, st.f + d)) : st.f, b = mine ? st.b : st.b && Math.min(MAX_LANE, Math.max(1, st.b + d));
    if (f === st.f && b === st.b) continue;
    f === now.f && b === now.b ? S.changes.delete(k) : S.changes.set(k, `L${f},${b}`);
  }
  const st = laneState(e, S.changes.get(i)), n = forward ? st.f : st.b, w = forward ? fw : bw;
  const text = S.whole && ids.length > 1 ? `${e.n}: ${lanesText(n, w)} along the street` : `${e.n}: ${!st.b ? lanesText(st.f, fw) : !st.f ? lanesText(st.b, bw) : st.f === st.b ? `${lanesText(st.f, 'each way')}` : `${st.f} ${fw}, ${st.b} ${bw}`}${ids.length === 1 && sameStreet(i).length > 1 ? ' (one block)' : ''}`;
  S.labels = S.labels.filter(l => !l.ids.some(k => ids.includes(k)));
  if (ids.some(k => S.changes.has(k))) S.labels.push({ ids: ids.filter(k => S.changes.has(k)), text });
  hooks.recalc?.();
}

export function card(sel) {
  const i = sel.e, e = net.edges[i], el = document.querySelector('#info section'), c = cars;
  if (!el || !c?.sim) return;
  const st = laneState(e, S.changes.get(i)), X = ends(e), dirs = [[true, way(...X), st.f], [false, way(-X[0], -X[1]), st.b]].filter(d => d[2] > 0);
  if (!dirs.length) return;
  const room = Math.max(e.lf + e.lb, Math.min(2 * MAX_LANE, Math.floor(e.w / 3.2)));
  const b = (k, t, on, off, label) => `<button data-live="${k}" aria-pressed="${!!on}"${label ? ` aria-label="${label}"` : ''}${off ? ' disabled' : ''}>${t}</button>`;
  const lanes = dirs.map(([fw, w, n]) => `<span>${lanesText(n, w)}</span>` + b(`${fw ? 'f' : 'b'}-`, '−', false, n <= 1, `One fewer lane heading ${w}`) + b(`${fw ? 'f' : 'b'}+`, '+', false, n >= MAX_LANE || st.f + st.b >= room, `One more lane heading ${w}`)).join('');
  const crash = dirs.map(([fw, w]) => { const on = c.blocked(i, fw), more = c.canBlock(i, fw); return b(`x${fw ? 'f' : 'b'}`, `${on ? more ? 'Close another lane' : 'Lane closed' : 'Close a lane'} heading ${w}`, on, !more); }).join('');
  const blocked = dirs.some(([fw]) => c.blocked(i, fw)), coneable = dirs.some(([fw]) => c.canBlock(i, fw)) || blocked, lim = c.live.limits.get(i), posted = e.sp;
  const speeds = [...new Set([posted - 10, posted - 5, posted, posted + 5, posted + 10].filter(v => v >= 10 && v <= 70))];
  el.insertAdjacentHTML('afterend', `<div id="live"><section><h3>Lanes</h3><div class="opts" style="grid-template-columns:minmax(0,1fr) 52px 52px;align-items:center">${lanes}</div></section>
<section><h3>Crash or roadwork</h3><div class="opts" style="grid-template-columns:1fr">${crash}</div>${blocked ? '<button class="link" data-live="clear">Clear the cones</button>' : ''}<small style="margin-top:6px">${coneable ? 'Only cars already driving react. Their routes stay the same.' : 'Cones need a block with two lanes one way. Use Closed instead.'}</small></section>
<section><h3>Speed limit <span>Posted ${posted} mph</span></h3><div class="opts" style="grid-template-columns:repeat(${speeds.length},1fr)">${speeds.map(v => b(`s${v}`, `${v}`, (lim || posted) === v, false, `${v} mph`)).join('')}</div></section></div>`);
  const live = document.getElementById('live'), xz = sel.x == null ? null : along(e, sel.x, sel.z);
  live.querySelectorAll('[data-live]').forEach(btn => btn.onclick = () => {
    const k = btn.dataset.live;
    if (k === 'clear') c.clearBlocks(i);
    else if (k[0] === 'x') c.blockLane(i, k[1] === 'f', xz);
    else if (k[0] === 's') c.setLimit(i, +k.slice(1) === posted ? null : +k.slice(1));
    else { setLanes(i, k[0] === 'f', k[1] === '+' ? 1 : -1); return; }
    inspect();
  });
}
