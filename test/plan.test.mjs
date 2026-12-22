import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { bundle, root } from './bundle.mjs';

const P = await import(await bundle('plan', `export * from ${JSON.stringify(join(root, 'src/plan.js'))};`));
const read = f => JSON.parse(readFileSync(join(root, 'public/data', f), 'utf8'));
const lots = read('parcels.json'), values = read('values.json').lots;
const rings = lots.map(p => p[0].map(r => { const o = []; for (let i = 0; i < r.length; i += 2) o.push([r[i] / 10, r[i + 1] / 10]); return o; }));

test('a new building starts inside its lot, and survives a trip through a link', () => {
  let placed = 0, tried = 0;
  for (let i = 0; i < lots.length; i += 6) {
    tried++;
    const box = P.fit(rings[i]);
    if (!box) continue;
    placed++;
    assert.ok(P.inside(rings[i], box), lots[i][2]);
    const back = P.unpack(P.pack({ ...box, use: 'apts', floors: 4, spaces: 3, cars: .7 }, 'x'));
    assert.ok(Math.abs(back.w - box.w) < .06 && Math.abs(back.x - box.x) < .06 && back.floors === 4 && back.spaces === 3 && back.cars === .7);
  }
  assert.ok(placed / tried > .95, `${placed} of ${tried} lots`);
});

test('a building cannot be stretched past the lot', () => {
  const lot = [[[0, 0], [30, 0], [30, 20], [0, 20]]], b = { x: 15, z: 10, w: 28, d: 18, turn: 0 };
  assert.ok(P.inside(lot, b));
  assert.ok(!P.inside(lot, P.grow(b, 'w', 1, 4)));
  assert.ok(!P.inside(lot, { ...b, x: 40 }));
});

test('trips follow the published rates', () => {
  const [i, o] = P.tripsOf(100, 0, 0);
  assert.ok(Math.abs(i + o - 39) < 1e-9 && i > o);
  assert.ok(Math.abs(P.tripsOf(0, 10, 0).reduce((a, b) => a + b) - 14.4) < 1e-9);
  assert.deepEqual(P.tripsOf(0, 0, 0), [0, 0]);
});

test('bad links are refused and wild numbers are held to limits', () => {
  for (const t of ['', 'zzz', 'a~constructor~1~~1~1~1~1~1~1~1', 'a~apts~x~~0~1~0~0~100~100~0', 'a~apts~1~~0~1~0~0~100~100']) assert.equal(P.unpack(t), null, t);
  const b = P.unpack('a~apts~9999~99999~9999~50~0~0~99999~99999~0');
  assert.deepEqual([b.floors, b.homes, b.spaces, b.cars, b.w, b.d], [25, 2000, 300, 2, 120, 120]);
});

test('every lot has a row of values and no owner details', () => {
  assert.equal(values.length, lots.length);
  assert.ok(values.every(v => v === 0 || v.length === 4 && v.every(n => Number.isInteger(n) && n >= 0)));
  assert.ok(values.filter(Boolean).length > 4700);
});
