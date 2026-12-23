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
test('lost buildings have sensible years, heights and outlines', () => {
  const L = read('lost'); assert.equal(L.count, city.buildings.length); assert.ok(L.buildings.length > 1000);
  for (const [name, use, map, from, to, sure, until, how, made, parts, seen, missing] of L.buildings) {
    assert.ok(use && (map === 1857 || map === 1954) && from < to && sure <= map && until <= to && until >= map, `${name}: ${from} to ${to}`); assert.ok(how >= 0 && how <= 2 && made >= 0 && made <= 3 && parts.length);
    if (map === 1954) { assert.ok([0, 1886, 1896, 1909].includes(seen) && [0, 1886, 1896, 1909].includes(missing) && (!seen || missing < seen)); assert.equal(sure, seen || 1954, 'proven from the first map that shows it'); assert.ok(from > missing, `${name}: shown in ${from}, but the ${missing} map doesn't have it`); }
    if (map === 1857) assert.equal(to, 1866, 'everything from the 1857 map is inside the burned area');
    for (const [floors, eave, ridge, ...p] of parts) { assert.ok(floors <= 6 && eave >= 20 && eave < 300 && (!ridge || ridge > eave)); assert.ok(p.length >= 6 && p.length % 2 === 0); if (ridge) assert.equal(p.length, 8, 'a pitched roof needs four corners'); }
  }
});
test('the names of householders printed on the 1857 map were left out', () => {
  for (const b of read('lost').buildings) if (b[2] === 1857) assert.match(b[0], /^$|[Cc]hurch$/);
});
