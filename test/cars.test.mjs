import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import { THREE, Cars, Router, drawnOverlaps, loadNet, loadOd, flows } from './world.mjs';

const net = loadNet(), od = loadOd(net);
let cars, base, street;

const use = (s) => { cars.both = [...s.both].map(b => b === 3 ? 1 : 0); cars.setFlows(s.g, net.zones, od, s.r); };
const run = (sec) => { for (let i = 0; i < sec * 10; i++) cars.step(0.1); };
const kept = () => cars.edit.kept / (cars.edit.kept + cars.edit.rerouted + cars.edit.dropped);
const speeds = () => [...cars.sim.net.edges.values()].filter(e => !e.connector && e.base === base).map(e => e.speed);
const onBase = (b) => [...cars.sim.byId.values()].filter(c => !c.route[c.idx].connector && c.route[c.idx].base === b);

before(async () => {
  cars = new Cars(new THREE.Scene(), net, 1800);
  use(await flows(net, od));
  cars.setLevel(1);
  const ranked = net.edges.map((e, i) => [e, i]).filter(([e]) => e.lf >= 2 && e.lb >= 2 && e.len > 120 && e.cls !== 'Interstate').sort((a, b) => b[0].v - a[0].v);
  [street, base] = ranked[0];
});

const OVERLAP = { longest: 5, total: 60 };

test('cars fill the real network, and no two stay drawn on top of each other', () => {
  let since = new Map(), longest = [0, ''], total = 0;
  for (let t = 1; t <= 240; t++) {
    run(1);
    const now = new Map();
    for (const [a, b] of drawnOverlaps(cars.sim)) { const k = `${Math.min(a, b)}:${Math.max(a, b)}`; now.set(k, (since.get(k) ?? 0) + 1); }
    for (const [k, n] of now) if (n > longest[0]) longest = [n, `cars ${k} at ${t} s`];
    total += now.size;
    since = now;
  }
  cars.draw(1000);
  assert.ok(cars.sim.count > 1000, `only ${cars.sim.count} cars after 4 minutes`);
  assert.ok(longest[0] <= OVERLAP.longest, `${longest[1]} overlapped for ${longest[0]} s`);
  assert.ok(total <= OVERLAP.total, `${total} overlapping pair-seconds in 4 minutes`);
});

test('crash cones keep cars out of the coned lane', () => {
  assert.ok(cars.canBlock(base, true), `cannot block ${street.n}`);
  assert.ok(cars.blockLane(base, true, null), 'first lane not blocked');
  assert.equal(cars.blockLane(base, true, null), false, 'second lane should be refused');
  const blk = [...cars.sim.work.values()][0];
  assert.ok(blk, 'no work zone created');
  let through = 0;
  for (let i = 0; i < 1800; i++) {
    cars.step(0.1);
    for (const c of cars.sim.lanes.get(blk.edge)[blk.lane]) if (c.s > blk.s0 + 0.6 && c.s - 4.5 < blk.s1 && c.change === 0) through++;
  }
  assert.equal(through, 0, `${through} car-steps inside the coned lane`);
  cars.draw(1000);
  assert.ok(cars.cones.count > 0, 'no cones drawn');
  cars.clearBlocks(base);
  assert.equal(cars.sim.work.size, 0, 'cones left after clearing');
  cars.draw(1000);
  assert.equal(cars.cones.count, 0, 'cones still drawn after clearing');
});

test('speed limit is obeyed and clearing restores the posted limit', () => {
  const mph = 0.44704;
  const posted = speeds();
  cars.setLimit(base, 15);
  assert.ok(speeds().every(v => Math.abs(v - 15 * mph) < 1e-6), 'limit not applied');
  run(90);
  const slow = onBase(base);
  assert.ok(slow.length > 0, 'no cars on the test street');
  const fast = slow.filter(c => c.v > 15 * mph * 1.16);
  assert.equal(fast.length, 0, `${fast.length} of ${slow.length} cars above 15 mph`);
  cars.setLimit(base, null);
  assert.equal(cars.live.limits.size, 0, 'limit not cleared');
  assert.deepEqual(speeds(), posted, 'posted limit not restored');
});

test('lane cut, closure and reversal carry cars over and avoid the closed street', async () => {
  cars.blockLane(base, true, null);
  use(await flows(net, od, new Map([[base, 'L1,1']])));
  const lanes = [...cars.sim.net.edges.values()].filter(e => !e.connector && e.base === base).map(e => e.lanes);
  assert.ok(lanes.length > 0 && lanes.every(n => n === 1), `lanes after cut: ${lanes}`);
  assert.ok(kept() > 0.6, `lane cut carried over ${JSON.stringify(cars.edit)}`);
  run(120);
  cars.clearBlocks(base);

  const ow = net.edges.map((e, i) => [e, i]).filter(([e]) => e.lf >= 1 && e.lb === 0 && e.cls !== 'Interstate' && !/Ramp/.test(e.n) && e.len > 80).sort((a, b) => b[0].v - a[0].v)[0];
  const closeIds = net.edges.flatMap((e, i) => e.n === street.n ? [i] : []);
  const ch = new Map([...closeIds.map(i => [i, 'closed']), [ow[1], 'rev']]);
  use(await flows(net, od, ch));
  assert.ok(kept() > 0.6, `closure carried over ${JSON.stringify(cars.edit)}`);
  run(180);
  const onClosed = [...cars.sim.byId.values()].filter(c => c.route.some(e => closeIds.includes(e.base))).length;
  assert.equal(onClosed, 0, `${onClosed} cars routed over the closed street`);
  const rev = [...cars.sim.net.edges.values()].filter(e => !e.connector && e.base === ow[1]).map(e => e.reversed);
  assert.ok(rev.length > 0 && rev.every(Boolean), `${ow[0].n} not reversed`);
  assert.ok(cars.sim.count > 500, `only ${cars.sim.count} cars left`);
});
