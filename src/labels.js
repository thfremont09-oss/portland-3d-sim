// Names on the map. Water, neighborhoods and parks are placed where OpenStreetMap puts them (looked up December 22, 2026).
// Streets come from the state's road records and landmarks from the city's lot records.
import * as THREE from 'three';

const AREAS = [
  ['Back Cove', 'water', -378, -1525], ['Portland Harbor', 'water', 1863, 80], ['Fore River', 'water', 1102, 900],
  ['Old Port', 'hood', 812, 255], ['West End', 'hood', -871, 851], ['Munjoy Hill', 'hood', 1299, -870], ['East Bayside', 'hood', 661, -824], ['Bayside', 'hood', 210, -478], ['Parkside', 'hood', -454, 223],
  ['Deering Oaks', 'park', -660, -38], ['Lincoln Park', 'park', 740, -179], ['Western Promenade', 'park', -1039, 1156],
];
const SHOW = { water: [500, 7200], hood: [950, 6500], park: [350, 2600], mark: [0, 1150], main: [0, 2300], side: [0, 620] };
const SKIP = /Rd Inv|Rinv|Ramp|Unnamed|^Cut|Crossover|Slip|Route 77|Bridge/;

export function makeLabels(layer, net, parcels, list, T, hidden) {
  const all = [], v = new THREE.Vector3(), pool = [], seen = new Set(); let was = '';
  AREAS.forEach(([text, kind, x, z]) => all.push({ text, kind, x, z, y: kind === 'water' ? 1 : T.h(x, z) + 22, rank: { water: 0, hood: 1, park: 2 }[kind] }));
  const tall = new Map(); list.forEach(b => { const p = parcels[b.p], name = p?.[13]?.trim(); if (!name || /^\d/.test(name) || name.length > 34) return; if (!(tall.get(name)?.top > b.top)) tall.set(name, b); });
  tall.forEach((b, text) => all.push({ text, kind: 'mark', b: b.n, x: (b.box[0] + b.box[2]) / 2, z: (b.box[1] + b.box[3]) / 2, y: b.top + 3, rank: 3 - Math.min(.9, b.h / 100) }));
  net.edges.forEach((e, i) => {
    if (SKIP.test(e.n) || e.len < 55) return; const key = e.n + (Math.round((e.P[0][0] + e.P.at(-1)[0]) / 60)) + ',' + Math.round((e.P[0][1] + e.P.at(-1)[1]) / 60); if (seen.has(key)) return; seen.add(key);
    let half = 0; const seg = []; for (let i = 1; i < e.P.length; i++) { const a = e.P[i - 1], b = e.P[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]); seg.push([half, l, a, b]); half += l; } half /= 2;
    const at = seg.find(s => half <= s[0] + s[1]) || seg.at(-1), t = (half - at[0]) / (at[1] || 1), dx = (at[3][0] - at[2][0]) / (at[1] || 1), dz = (at[3][1] - at[2][1]) / (at[1] || 1), x = at[2][0] + dx * at[1] * t, z = at[2][1] + dz * at[1] * t, main = e.cls !== 'Local';
    all.push({ text: e.n, kind: main ? 'main' : 'side', e: i, x, z, y: T.h(x, z) + 1, dx, dz, rank: main ? 5 - Math.min(.9, e.v / 30000) : 7 - Math.min(.9, e.len / 400) });
  });
  all.sort((a, b) => a.rank - b.rank);
  const state = { on: true }, put = (x, y, z, cam) => { v.set(x, y, z).project(cam); return v.z < 1 ? [(v.x * .5 + .5) * innerWidth, (.5 - v.y * .5) * innerHeight] : null; };
  return {
    toggle() { state.on = !state.on; was = ''; return state.on; },
    all,
    update(cam, d, tilt, mode, year) {           // year is null today. history.js sets `from` and `to` on names
      const p = cam.position, key = [state.on, mode, year, p.x.toFixed(1), p.y.toFixed(1), p.z.toFixed(1), d.toFixed(0), tilt.toFixed(3), innerWidth, innerHeight].join(); if (key === was) return; was = key; layer.hidden = !state.on; if (!state.on) return;
      const taken = [...document.querySelectorAll('.panel:not([hidden]),.pin i,#top')].map(e => e.getBoundingClientRect()).map(r => [r.left, r.top, r.right, r.bottom]), names = new Map(); let n = 0, marks = 0;
      for (const l of all) {
        if (n >= 70) break; if (year ? l.from > year || l.to <= year : l.old) continue; const [lo, hi] = SHOW[l.kind]; if (d < lo || d > hi || l.kind === 'mark' && (marks > 11 || mode !== 'model')) continue; const street = l.dx !== undefined; if (street && tilt > 1.27) continue;
        const c = put(l.x, l.y, l.z, cam); if (!c || c[0] < 20 || c[1] < 16 || c[0] > innerWidth - 20 || c[1] > innerHeight - 20) continue; if (p.distanceTo(v.set(l.x, l.y, l.z)) > Math.max(420, d * 2.1)) continue;
        const size = { water: 17, hood: 17, park: 14, mark: 13, main: 13, side: 12 }[l.kind], long = l.text.length * size * (l.kind === 'water' ? .66 : .53) + 6; let turn = 0, w = long, h = size * 1.3;
        if (street) { const q = put(l.x + l.dx * 12, l.y, l.z + l.dz * 12, cam); if (!q) continue; turn = Math.atan2(q[1] - c[1], q[0] - c[0]); if (turn > Math.PI / 2) turn -= Math.PI; if (turn <= -Math.PI / 2) turn += Math.PI; w = Math.abs(Math.cos(turn)) * long + Math.abs(Math.sin(turn)) * h; h = Math.abs(Math.sin(turn)) * long + Math.abs(Math.cos(turn)) * h; }
        const box = [c[0] - w / 2 - 5, c[1] - h / 2 - 3, c[0] + w / 2 + 5, c[1] + h / 2 + 3]; if (box[0] < 4 || box[2] > innerWidth - 4 || taken.some(b => box[0] < b[2] && box[2] > b[0] && box[1] < b[3] && box[3] > b[1])) continue;
        const same = names.get(l.text); if (same?.some(s => Math.hypot(s[0] - c[0], s[1] - c[1]) < 420)) continue; if ((street || l.kind === 'mark') && hidden(l.x, l.y, l.z, p)) continue; names.set(l.text, [...same || [], c]); taken.push(box); if (l.kind === 'mark') marks++;
        const el = pool[n] ||= layer.appendChild(document.createElement('span')); n++; if (el.textContent !== l.text) el.textContent = l.text; el.className = l.kind; el.hidden = false; el.style.transform = `translate(${c[0].toFixed(1)}px,${c[1].toFixed(1)}px) translate(-50%,-50%) rotate(${turn.toFixed(3)}rad)`;
      }
      for (let i = n; i < pool.length; i++) pool[i].hidden = true;
    },
  };
}
