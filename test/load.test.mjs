import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import { LOAD } from '../src/verse.js';
import { makeTerrain, wharves, inRing, pts } from '../src/city.js';

const read = f => readFileSync(new URL('../' + f, import.meta.url), 'utf8'), main = read('src/main.js');

test('the loading bar is scaled to the files the page really waits for', () => {
  const boot = /Promise\.all\(\[('city'[^\]]+)\]/.exec(main)[1], soon = /\[('parking'[^\]]+)\]\.forEach/.exec(main)[1];
  const bytes = `${boot},${soon}`.match(/\w+/g).reduce((s, f) => s + statSync(new URL(`../public/data/${f}.json`, import.meta.url)).size, 0);
  assert.ok(Math.abs(bytes / LOAD - 1) < .06, `${bytes} bytes, but LOAD is ${LOAD}`);
});
test('the page opens only after every control is connected', () => {
  assert.match(read('src/index.js'), /menu\.open\(\); begin\(\);/);
  assert.equal(main.match(/lift\(\);/g).length, 1); assert.match(main, /function begin\(\) \{[^\n]*lift\(\);/);
});
test('files the controls need are all fetched by the loader that retries and reports a failure', () => {
  for (const f of ['parking', 'lots', 'sports', 'planning', 'build']) assert.doesNotMatch(read(`src/${f}.js`), /fetch\(/);
});
const data = f => JSON.parse(read(`public/data/${f}.json`)), city = data('city'), roofs = data('roofs').roofs, mid = r => pts(r).reduce((s, q, _, a) => [s[0] + q[0] / a.length, s[1] + q[1] / a.length], [0, 0]);
test('wharf buildings stand on a deck, and the tidal flats up the Fore River stay flats', () => {
  const before = makeTerrain(city), T = makeTerrain(city, wharves(city, roofs)), ring = pts(city.ocean[0][0]); let fixed = 0;
  city.buildings.forEach((b, i) => {
    const [x, z] = mid(b[0][0]); if (x < 400 || x > 1500 || z < 100 || z > 1150 || inRing(ring, x, z)) return;
    assert.ok(T.h(x, z) >= 1.9, `building ${i} at ${x | 0}, ${z | 0} stands over water`); if (before.h(x, z) < .6) fixed++;
    if (before.h(x, z) < .6 && roofs[i]?.[0] >= 20 && roofs[i][0] < 40) assert.ok(Math.abs(T.h(x, z) - roofs[i][0] / 10) < 1.6, `building ${i}: deck ${T.h(x, z)}, scan ${roofs[i][0] / 10}`);
  });
  assert.ok(fixed > 30); for (const [x, z] of [[-1800, 1200], [-1600, 1400], [300, -1900], [1700, -1500]]) assert.equal(T.h(x, z), before.h(x, z));
});
test('road paint stays with the streets, not along the shoreline', () => {
  const edges = data('net').edges.flatMap(e => { const p = pts(e.p); return p.slice(1).map((b, i) => [p[i], b]); }), land = city.pen.map(pts);
  for (const [, , r] of data('streets').lines) {
    const P = pts(r), at = P[P.length >> 1], ok = land.some(p => inRing(p, ...at)) || edges.some(([a, b]) => { const dx = b[0] - a[0], dz = b[1] - a[1], t = Math.max(0, Math.min(1, ((at[0] - a[0]) * dx + (at[1] - a[1]) * dz) / (dx * dx + dz * dz || 1))); return Math.hypot(at[0] - a[0] - dx * t, at[1] - a[1] - dz * t) < 60; });
    assert.ok(ok, `paint at ${at}`);
  }
});
