// The page's own street rules, run on the engine: the real traffic lights and the stop signs from data/streets.json.
import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { root } from './bundle.mjs';
import { THREE, Cars, loadNet, loadOd, flows } from './world.mjs';

const net = loadNet(), od = loadOd(net), streets = JSON.parse(readFileSync(join(root, 'public/data/streets.json'), 'utf8'));
let cars, signs;

before(async () => {
  cars = new Cars(new THREE.Scene(), net, 1800);
  cars.rules(streets);
  const s = await flows(net, od);
  cars.both = [...s.both].map(b => b === 3 ? 1 : 0);
  cars.setFlows(s.g, net.zones, od, s.r);
  cars.setLevel(1);
  signs = new Map();
  for (const corner of cars.signs.corners.values()) for (const x of corner.signs) signs.set(x.e.id, x);
});

const red = (e, t) => {
  const s = e.signal; let r = (((t - s.offset) % s.cycle) + s.cycle) % s.cycle;
  for (const p of s.phases) { if (r < p.duration) return !p.green.includes(e.id); r -= p.duration; }
  return true;
};

test('the engine runs the real lights from streets.json, not every corner on the city list', () => {
  const real = new Set(streets.lights), listed = net.signals.filter(n => !real.has(n));
  assert.ok(listed.length > 20, 'net.json signals should include flashers that are not lights');
  assert.ok(cars.plans.size >= 55, `only ${cars.plans.size} lights running`);
  for (const n of cars.plans.keys()) assert.ok(real.has(n), `corner ${n} runs a light but streets.json has none there`);
  assert.ok(signs.size > 400, `only ${signs.size} approaches with stop signs`);
});

test('drivers stop at every stop sign and nobody runs a red light', () => {
  const sim = cars.sim, seen = new Map(), far = new Set();
  sim.crossings = [];
  const lit = [...sim.net.edges.values()].filter(e => e.signal?.rightOnRed && !signs.has(e.id)), paused = new Map();
  let k = 0, stops = 0, rolled = 0, lights = 0, reds = 0, rights = 0;
  for (let i = 0; i < 2400; i++) {
    cars.step(0.1);
    for (const e of lit) { const c = sim.lanes.get(e.id)[0][0], key = c && `${e.id}:${c.id}`; if (c && e.length - c.s < 3) paused.set(key, Math.min(paused.get(key) ?? Infinity, c.v)); }
    for (const [id, x] of signs) for (const list of sim.lanes.get(id)) for (const c of list) {
      const d = x.e.length - c.s;
      if (d > 15) far.add(`${id}:${c.id}`);
      else if (d < 5) seen.set(`${id}:${c.id}`, Math.min(seen.get(`${id}:${c.id}`) ?? Infinity, c.v));
    }
    for (; k < sim.crossings.length; k++) {
      const x = sim.crossings[k], e = sim.net.edges.get(x.from), key = `${x.from}:${x.id}`;
      if (signs.has(x.from)) { if (far.has(key)) { stops++; if (!(seen.get(key) < 0.6)) rolled++; } }
      else if (e.signal) {
        const turn = sim.net.connector(e, x.lane, sim.net.edge(x.to)).connector.turn; lights++;
        if (red(e, x.t)) { if (turn === 'right' && x.lane === 0 && paused.get(key) < 0.3) rights++; else reds++; }
      }
    }
  }
  assert.ok(stops > 300, `only ${stops} cars went through a stop sign in 4 minutes`);
  assert.equal(rolled, 0, `${rolled} of ${stops} cars rolled through a stop sign`);
  assert.ok(lights > 1000, `only ${lights} cars went through a light`);
  assert.equal(reds, 0, `${reds} of ${lights} cars ran a red light`);
  assert.ok(rights > 20, `only ${rights} cars turned right on red after stopping`);
  assert.ok(sim.count > 1000, `only ${sim.count} cars after 4 minutes: stop signs may be jamming traffic`);
});
