import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { look, away, step, shadeBox, Pace, openWay } from '../src/sight.js';

test('things behind the camera are skipped, with room left for shadows', () => {
  const cam = new THREE.PerspectiveCamera(32, 1.6, 1, 5000); cam.position.set(0, 10, 0); cam.lookAt(0, 10, -100); look(cam);
  assert.equal(Math.round(away(0, 10, -100)), 100); assert.equal(away(0, 10, 100), -1); assert.ok(away(0, 10, 15) > 0);
});
test('farther things get simpler models', () => { assert.deepEqual([10, 139, 141, 421].map(d => step(d, [140, 420])), [0, 0, 1, 2]); });
test('small camera moves keep the same shadows, and the shadows cover the view', () => {
  assert.deepEqual(shadeBox(1500, { x: 100, z: 50 }), shadeBox(1503, { x: 102, z: 51 }));
  for (const d of [150, 400, 900, 2500]) for (const x of [0, 333, 777]) { const [r, cx] = shadeBox(d, { x, z: 0 }); assert.ok(r - Math.abs(cx - x) >= Math.max(130, d * .62)); }
});
test('a slow computer drops to a lower resolution, and only a very slow one loses the effects', () => {
  const run = (dt, n, ratio = 1.35, effects = true) => { const p = new Pace(); for (let i = 0; i < n; i++) { const o = p.tick(dt, ratio, effects); if (o?.ratio) ratio = o.ratio; if (o && 'effects' in o) effects = false; } return [ratio, effects]; };
  assert.deepEqual(run(1 / 60, 2000), [1.35, true]); assert.deepEqual(run(1 / 30, 2000), [1, true]); assert.deepEqual(run(1 / 15, 2000), [.75, false]); assert.deepEqual(run(.5, 500), [1.35, true]);
});
test('landing on a sidewalk never leaves you facing a wall when there is an open way to look', () => {
  const shut = (from, to) => yaw => { const t = ((yaw % TAU) + TAU) % TAU; return t >= from && t <= to ? 2 : 40; }, TAU = Math.PI * 2;
  assert.equal(openWay(1, () => 40), 1);                                  // already open: don't turn
  for (const [yaw, wall] of [[1, shut(.9, 1.1)], [1, shut(.1, 1.9)], [1, shut(0, 3.5)]]) assert.ok(wall(openWay(yaw, wall)) >= 18);
  assert.equal(openWay(0, y => y === .5 ? 9 : 3), .5);                    // boxed in: take the longest view
});
