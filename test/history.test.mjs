import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { root } from './bundle.mjs';

const read = f => JSON.parse(readFileSync(join(root, 'public/data', f + '.json'))), H = read('history'), city = read('city'), net = read('net'), tall = read('heights');

test('history.json matches the city and streets it was made for', () => {
  assert.equal(H.count, city.buildings.length); assert.equal(H.edges, net.edges.length); assert.equal(H.streets.length, net.edges.length);
  city.buildings.forEach((_, i) => { if (tall.buildings[i] !== 0) assert.ok(H.buildings[i], `building ${i} has no entry; run scripts/history.py`); });
});
test('every year is one the slider can show, and every shaky one says how', () => {
  for (const [i, [y, how]] of Object.entries(H.buildings)) { assert.ok(y === 0 || y >= 1700 && y <= 2030, `building ${i}: ${y}`); assert.ok(how >= 0 && how <= 7, `building ${i}: how ${how}`); }
  for (const g of H.gone) assert.ok(g.from < g.to && g.p.length >= 4);
});
test('the Franklin Arterial and I-295 are not there before they were built', () => {
  net.edges.forEach((e, i) => { if (/Franklin/.test(e.n)) assert.ok(H.streets[i] >= 1967, `${e.n} in ${H.streets[i]}`); if (/^I-295/.test(e.n)) assert.ok(H.streets[i] >= 1971, `${e.n} in ${H.streets[i]}`); });
  assert.ok(H.gone.some(g => g.n === 'Franklin St' && g.from <= 1889 && g.to === 1967));
});
