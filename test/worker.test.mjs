import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import vm from 'node:vm';
import { build } from 'esbuild';
import { bundle, root } from './bundle.mjs';
import { THREE, Cars, loadNet, loadOd, flows } from './world.mjs';

const { Engine, toSpec, edgeAlong } = await import(await bundle('engine', `
export { Engine } from ${JSON.stringify(join(root, 'sim/src/worker.ts'))};
export { toSpec, edgeAlong } from ${JSON.stringify(join(root, 'sim/src/twin.ts'))};
`));

const net = loadNet(), od = loadOd(net), base = await flows(net, od);
const both = (fl) => [...fl.both].map(b => b === 3 ? 1 : 0);
const spec = (fl) => toSpec(fl.g, net, both(fl), fl.r.v);
const flowsMsg = (fl) => ({ type: 'flows', graph: fl.g, zones: net.zones, od, assignment: fl.r });
const ids = (f) => Array.from({ length: f.count }, (_, i) => f.data[i * 6]);
const wide = net.edges.map((e, i) => [e, i]).filter(([e]) => e.lf >= 2 && e.lb >= 2 && e.len > 120 && e.cls !== 'Interstate').sort((a, b) => b[0].v - a[0].v)[0][1];

function engine() {
  const out = [], e = new Engine(m => out.push(m));
  const send = (m) => { e.receive(m); return out.splice(0); };
  const frame = (seconds = 0.1) => send({ type: 'step', seconds }).find(m => m.type === 'frame');
  send({ type: 'init', network: spec(base), dt: 0.2 });
  send(flowsMsg(base));
  return { e, send, frame };
}

test('network and flows in, frames out with ids, kinds, edges and times', () => {
  const { e, send, frame } = engine();
  assert.deepEqual(send({ type: 'fill', count: 800 }), []);
  const f = frame();
  assert.equal(f.type, 'frame');
  assert.ok(f.count > 700, `only ${f.count} cars after fill`);
  assert.equal(f.data.length, f.count * 6);
  assert.equal(f.kinds.length, f.count);
  assert.equal(f.edges.length, f.count);
  assert.equal(new Set(ids(f)).size, f.count, 'ids repeat');
  assert.ok(f.kinds.every(k => k === 0), 'page cars should be kind 0');
  for (let i = 0; i < f.count; i++) { const c = e.sim.byId.get(f.data[i * 6]); assert.equal(f.edges[i], c.route[c.idx].id); }
  assert.ok(Math.abs(f.t - 0.1) < 1e-9, `t ${f.t}`);
  assert.equal(f.marks.length, 0);
  const g = frame();
  assert.ok(Math.abs(g.t - 0.2) < 1e-9, `t ${g.t}`);
  let moved = 0;
  for (let i = 0; i < g.count; i++) { const o = f.data.indexOf(g.data[i * 6]); if (o >= 0 && o % 6 === 0 && Math.hypot(g.data[i * 6 + 1] - f.data[o + 1], g.data[i * 6 + 2] - f.data[o + 2]) > 0.01) moved++; }
  assert.ok(moved > g.count / 3, `only ${moved} cars moved between frames`);
});

test('block, unblock, speed and clock messages', () => {
  const { e, send, frame } = engine();
  send({ type: 'fill', count: 400 });
  const edge = [...e.sim.net.edges.values()].find(x => !x.connector && x.base === wide && x.lanes >= 2 && x.length > 60);
  const [blocked] = send({ type: 'block', edge: edge.id, lane: 0, s0: 20, s1: 50 });
  assert.equal(blocked.type, 'blocked');
  let f = frame();
  assert.ok(f.marks.length > 0 && f.marks.length % 5 === 0, `marks ${f.marks.length}`);
  for (let o = 0; o < f.marks.length; o += 5) assert.equal(f.marks[o + 3], wide);
  send({ type: 'unblock', id: blocked.id });
  assert.equal(frame().marks.length, 0, 'cones left after unblock');
  send({ type: 'block', edge: edge.id, lane: 0, s0: 20, s1: 50 });
  send({ type: 'block', edge: edge.id, lane: 1, s0: 20, s1: 50 });
  assert.equal(e.sim.work.size, 2);
  send({ type: 'unblock' });
  assert.equal(e.sim.work.size, 0, 'unblock without id should clear every block');
  const posted = edge.speed;
  send({ type: 'speed', edge: edge.id, speed: 5 });
  assert.equal(e.sim.net.edge(edge.id).speed, 5);
  send({ type: 'speed', edge: edge.id });
  assert.equal(e.sim.net.edge(edge.id).speed, posted);
  send({ type: 'clock', seconds: 8 * 3600 });
  f = frame(0.4);
  assert.ok(f.clock >= 8 * 3600 && f.clock < 8 * 3600 + 1, `clock ${f.clock}`);
});

test('an edit carries cars over, keeps their ids and spawns on the new flows', async () => {
  const { send, frame } = engine();
  send({ type: 'fill', count: 1200 });
  for (let i = 0; i < 300; i++) frame();
  const before = new Set(ids(frame())), cut = await flows(net, od, new Map([[wide, 'L1,1']]));
  const out = send({ type: 'network', network: spec(cut) }), edited = out.find(m => m.type === 'edited'), f = out.find(m => m.type === 'frame');
  assert.ok(edited && f, `got ${out.map(m => m.type)}`);
  assert.ok(edited.kept / (edited.kept + edited.rerouted + edited.dropped) > 0.6, JSON.stringify(edited));
  assert.ok(ids(f).filter(id => before.has(id)).length > before.size * 0.6, 'ids not carried over');
  send(flowsMsg(cut));
  send({ type: 'fill', count: 1300 });
  assert.ok(frame().count > f.count, 'no new cars on the edited network');
});

test('join places a car with a new id and remove takes it away', () => {
  const { e, send, frame } = engine();
  send({ type: 'fill', count: 600 });
  const f = frame(), edge = [...e.sim.net.edges.values()].find(x => !x.connector && x.length > 50 && !f.edges.includes(x.id));
  const [joined] = send({ type: 'join', edge: edge.id, s: 10 });
  assert.equal(joined.type, 'joined');
  assert.ok(joined.id > 0, 'join refused on an empty street');
  const g = frame(0);
  assert.ok(ids(g).includes(joined.id), 'joined car missing from the frame');
  const id = ids(g)[0];
  send({ type: 'remove', id });
  assert.ok(!ids(frame(0)).includes(id), 'removed car still in the frame');
});

test('the built worker bundle answers messages inside a worker scope', async () => {
  const outfile = join(mkdtempSync(join(tmpdir(), 'worker-build-')), 'worker.js');
  await build({ entryPoints: [join(root, 'sim/src/worker.ts')], bundle: true, minify: true, format: 'iife', outfile, logLevel: 'silent', absWorkingDir: root });
  class WorkerGlobalScope {}
  const self = new WorkerGlobalScope(), got = [];
  self.postMessage = (m, transfer) => got.push([m, transfer]);
  vm.runInNewContext(readFileSync(outfile, 'utf8'), { self, WorkerGlobalScope, setInterval, clearInterval });
  self.onmessage({ data: { type: 'init', network: spec(base) } });
  self.onmessage({ data: flowsMsg(base) });
  self.onmessage({ data: { type: 'fill', count: 300 } });
  self.onmessage({ data: { type: 'step', seconds: 0.1 } });
  const [m, transfer] = got.at(-1);
  assert.equal(m.type, 'frame');
  assert.ok(m.count > 250, `only ${m.count} cars`);
  assert.equal(transfer.length, 4, 'frame arrays should be transferred');
});

class FakeWorker {
  static fail = false;
  constructor() {
    this.engine = new Engine(m => setImmediate(() => this.dead || this.onmessage?.({ data: m })));
    if (FakeWorker.fail) setImmediate(() => this.onerror?.({}));
  }
  postMessage(m) { const copy = structuredClone(m); setImmediate(() => this.dead || this.engine.receive(copy)); }
  terminate() { this.dead = true; }
}

const settle = () => new Promise(r => setTimeout(r, 5));
async function page(cars, frames) { for (let i = 0; i < frames; i++) { cars.step(1 / 60); cars.draw(1000); await settle(); } }

test('Cars runs through a worker: frames, smooth drawing, cones, clock, parking and edits', async () => {
  globalThis.Worker = FakeWorker;
  globalThis.twin = { S: { hour: 7.5 } };
  try {
    const cars = new Cars(new THREE.Scene(), net, 1800);
    cars.both = both(base); cars.setFlows(base.g, net.zones, od, base.r); cars.setLevel(1);
    assert.ok(cars.sim && !cars.sim.byId, 'expected the worker host');
    await page(cars, 90);
    assert.ok(cars.mesh.count > 1000, `only ${cars.mesh.count} cars drawn`);
    assert.equal(cars.frames.length, 3);
    const [a, b, c] = cars.frames;
    assert.ok(Math.abs(c.t - b.t - 0.1) < 0.02 && Math.abs(b.t - a.t - 0.1) < 0.02, `frame times ${a.t} ${b.t} ${c.t}`);
    assert.ok(cars.sim.clock >= 7.5 * 3600 && cars.sim.clock < 7.5 * 3600 + 5, `clock ${cars.sim.clock}`);
    assert.ok(cars.cars.length === c.count && cars.cars[0].edge >= 0, 'cars getter should read the latest frame');

    const drawn = () => cars.mesh.instanceMatrix.array.slice(0, cars.mesh.count * 16);
    let still = 0, prev = drawn();
    for (let i = 0; i < 5; i++) { cars.step(1 / 60); cars.draw(1000); const now = drawn(); if (now.every((x, k) => x === prev[k])) still++; prev = now; }
    assert.equal(still, 0, 'cars should keep moving between frames');

    assert.ok(cars.blockLane(wide, true, null), 'lane not blocked');
    await page(cars, 30);
    assert.ok(cars.cones.count > 0, 'no cones drawn');
    cars.clearBlocks(wide);
    await page(cars, 30);
    assert.equal(cars.cones.count, 0, 'cones still drawn after clearing');

    const f = cars.frames.at(-1), i = [...f.edges.keys()].find(i => { const it = cars.info.get(f.data[i * 6]), e = cars.sim.net.edges.get(f.edges[i]); return it && !it.big && e && !e.connector; });
    const id = f.data[i * 6], edge = cars.sim.net.edges.get(f.edges[i]), color = cars.info.get(id).color;
    assert.equal(cars.takeNear(edge.id, edgeAlong(edge, f.data[i * 6 + 5]), 1), color);
    const paint = new THREE.Color('#123456'), empty = [...cars.sim.net.edges.values()].find(e => !e.connector && e.length > 50 && !f.edges.includes(e.id));
    assert.ok(cars.join(empty.id, empty.trimStart + 10, paint));
    await page(cars, 30);
    assert.ok(!ids(cars.frames.at(-1)).includes(id), 'taken car still driving');
    assert.ok([...cars.info.values()].some(it => it.color === paint), 'joined car missing or repainted');

    const cut = await flows(net, od, new Map([[wide, 'L1,1']]));
    cars.both = both(cut); cars.setFlows(cut.g, net.zones, od, cut.r);
    await page(cars, 30);
    assert.ok(cars.edit && cars.edit.kept / (cars.edit.kept + cars.edit.rerouted + cars.edit.dropped) > 0.6, JSON.stringify(cars.edit));
    assert.ok(cars.mesh.count > 1000, `only ${cars.mesh.count} cars after the edit`);
  } finally { delete globalThis.Worker; delete globalThis.twin; }
});

test('Cars falls back to the inline engine when the worker fails', async () => {
  globalThis.Worker = FakeWorker; FakeWorker.fail = true;
  try {
    const cars = new Cars(new THREE.Scene(), net, 1800);
    cars.both = both(base); cars.setFlows(base.g, net.zones, od, base.r); cars.setLevel(1);
    await page(cars, 5);
    assert.ok(cars.sim.byId, 'expected the inline engine after the worker failed');
    assert.ok(cars.sim.count > 1000 && cars.mesh.count > 1000, `only ${cars.sim.count} cars`);
  } finally { delete globalThis.Worker; FakeWorker.fail = false; }
});
