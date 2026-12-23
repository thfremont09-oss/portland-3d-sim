import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { blocker, clear, settle, rooted } from '../src/place.js';
const read = f => JSON.parse(fs.readFileSync(new URL(`../public/data/${f}.json`, import.meta.url)));
const box = (x0, z0, x1, z1) => [x0, z0, x1, z0, x1, z1, x0, z1].map(v => v * 10);
const toy = { road: [[0, box(0, 0, 100, 10)]], walk: [[1, box(0, 8, 100, 12)]], median: [box(40, 4, 60, 6)] };

test('clear ground stays put, and the road, walls and curbs are told apart', () => {
  const b = blocker(toy, [[[box(0, 20, 10, 30)]]]);
  assert.ok(b(20, 5)); assert.ok(b(5, 25)); assert.ok(!b(20, 9)); assert.ok(!b(50, 5)); assert.ok(!b(50, 40)); assert.deepEqual(clear(b, 20, 9), [20, 9]);
});
test('a trunk in the road moves to the nearest side with room around it, or is left out', () => {
  const b = blocker(toy, []), [x, z] = clear(b, 20, 1); assert.ok(Math.abs(x - 20) < .5 && z <= -.35); assert.equal(clear(b, 20, 4), null);
  assert.deepEqual(settle([200, 40, 1, 9, 200, 90, 2, 8], 4, b), [200, 90, 2, 8]);
});
test('no real tree or stop sign is left in a road or a building', () => {
  const s = read('streets'), c = read('city'), h = read('heights').buildings, b = blocker(s, c.buildings.filter((_, i) => h[i] !== 0)), T = settle(c.trees, 4, b); let bad = 0;
  for (let i = 0; i < T.length; i += 4) if (b(T[i] / 10, T[i + 1] / 10)) bad++; assert.equal(bad, 0); assert.ok(c.trees.length / 4 - T.length / 4 < 30, `${(c.trees.length - T.length) / 4} trees left out`);
  const stops = s.stops.map(q => settle(q, q.length, b, 12)).filter(q => q.length); assert.ok(stops.every(q => !b(q[0] / 10, q[1] / 10))); assert.equal(stops.length, s.stops.length);
});
test('a trunk inside a parked car is noticed', () => { const r = rooted([100, 100, 1, 9]); assert.ok(r(10, 11, 0, 1)); assert.ok(!r(10, 14, 0, 1)); assert.ok(!r(12, 10, 0, 1)); });
