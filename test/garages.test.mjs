import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { makeBuildings, inRing } from '../src/city.js';
import { storeys } from '../src/garages.js';

const data = f => JSON.parse(readFileSync(new URL(`../public/data/${f}.json`, import.meta.url), 'utf8')), city = data('city'), parcels = data('parcels'), { garages } = data('garages');
const B = makeBuildings(city, parcels, { h: () => 10 }, data('roofs').roofs, data('net'), true, data('heights').buildings, garages), built = B.list.filter(b => b.garage);

test('every garage is the building on its city lot, and every published count has a source', () => {
  assert.equal(garages.length, 18); assert.equal(built.length, 18);
  for (const g of garages) { assert.equal(parcels[city.buildings[g.b][1]][1], g.lot, g.name); assert.equal(!!g.spaces, !!(g.by && /^https:/.test(g.url)), g.name); }
});
test('levels are a height a car can use', () => {
  for (const { garage: g } of built) if (!g.roof) assert.ok(g.fh > 2.5 && g.fh < 4, `${g.name}: ${g.fh}`);
  assert.equal(storeys(19.9, 7), 6); assert.equal(storeys(9.5), 3);
});
test('parked cars stay inside the walls and off each other', () => {
  for (const { garage: g, ring } of built) {
    assert.ok(g.stalls.length > 40, g.name);
    for (const s of g.stalls) assert.ok(inRing(ring, s[0], s[2]) || g.deck !== undefined, g.name);
    for (const [i, a] of g.stalls.entries()) for (const b of g.stalls.slice(i + 1)) if (Math.abs(a[1] - b[1]) < 1) assert.ok(Math.hypot(a[0] - b[0], a[2] - b[2]) > 2.4, `${g.name} at ${a}`);
  }
});
test('the shapes are sound', () => { const p = B.geo.attributes.position.array; for (let i = 0; i < p.length; i++) if (!Number.isFinite(p[i])) assert.fail(`bad point ${i}`); });
