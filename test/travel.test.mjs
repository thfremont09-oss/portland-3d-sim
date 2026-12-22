import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { bundle, root } from './bundle.mjs';

const T = await import(await bundle('travel', `export * from ${JSON.stringify(join(root, 'src/travel.js'))};`));
const read = f => JSON.parse(readFileSync(join(root, 'public/data', f), 'utf8'));
const data = read('travel.json'), net = read('net.json'), zones = net.zones.map(i => net.nodes[i].map(v => v / 10));
const total = q => T.MODES.reduce((s, m) => s + q[m], 0);

test('shares add up to 1, and walking fades with distance', () => {
  let was = 1;
  for (const km of [.2, 1, 2, 5, 40]) {
    const q = T.choose(km, true, data.fit);
    assert.ok(Math.abs(total(q) - 1) < 1e-9);
    assert.ok(q.walk < was);
    was = q.walk;
  }
  assert.equal(T.choose(1, false, data.fit).bus, 0);
});

test('the fitted model matches the Census commuting shares', () => {
  for (const m of T.MODES) assert.ok(Math.abs(data.model[m] - data.survey[m]) < .002, m);
});

test('a building downtown by a bus stop needs fewer car trips than one at the edge with no bus', () => {
  const at = (x, z, stops) => T.split({ ...data }, zones, net.gates, stops, x, z, 'homes');
  const mid = at(500, 0, zones.slice(net.gates)), edge = at(1900, -900, []);
  for (const q of [mid, edge]) {
    assert.ok(Math.abs(total(q) - 1) < 1e-6);
    assert.ok(Math.abs(q.inside.reduce((a, b) => a + b) + q.far - q.car) < 1e-9);
  }
  assert.ok(mid.car < edge.car && mid.walk > edge.walk && edge.bus === 0);
});
