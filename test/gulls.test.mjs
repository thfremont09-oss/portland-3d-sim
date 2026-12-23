import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import { bundle } from './bundle.mjs';

let FLOCK, place;
before(async () => ({ FLOCK, place } = await import(await bundle('gulls', "export { FLOCK, place } from './src/gulls.js';"))));

test('there are only a few gulls', () => assert.ok(FLOCK.length >= 10 && FLOCK.length <= 20));

test('gulls stay high, near their spot, and fly at a believable speed', () => {
  for (const g of FLOCK) for (let t = 0; t < 900; t += 3.7) {
    const a = place(g, t), b = place(g, t + .1), v = Math.hypot(b.x - a.x, b.y - a.y, b.z - a.z) / .1;
    assert.ok(a.y >= 24 && a.y < 230, `height ${a.y}`); assert.ok(Math.hypot(a.x - g.x, a.z - g.z) < 130); assert.ok(v > 3 && v < 18, `speed ${v}`);
  }
});
