import { test } from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { bundle, root } from './bundle.mjs';
import { THREE, Cars, loadNet, loadOd, flows } from './world.mjs';

const net = loadNet(), od = loadOd(net);
const cars = new Cars(new THREE.Scene(), net, 1800);
const f = await flows(net, od);
cars.both = [...f.both].map(b => b === 3 ? 1 : 0);
cars.setFlows(f.g, net.zones, od, f.r);
cars.setLevel(1);
for (let i = 0; i < 300; i++) cars.step(0.1);

let recalcs = 0, sel, html = '', buttons = [];
const S = { changes: new Map(), labels: [], undo: [], whole: false };
const section = {
  insertAdjacentHTML: (_, h) => {
    html = h;
    buttons = [...h.matchAll(/<button ([^>]*)>([^<]*)<\/button>/g)].map(m => {
      const attr = Object.fromEntries([...m[1].matchAll(/([\w-]+)="([^"]*)"/g)].map(a => [a[1], a[2]]));
      return { dataset: { live: attr['data-live'] }, pressed: attr['aria-pressed'] === 'true', disabled: /\bdisabled\b/.test(m[1].replace(/"[^"]*"/g, '')), text: m[2], onclick: null };
    });
  },
};
globalThis.document = {
  querySelector: s => s === '#info section' ? section : null,
  getElementById: id => id === 'live' ? { querySelectorAll: () => buttons } : null,
};
globalThis.__main = { S, hooks: { recalc: () => recalcs++ }, net, cars, inspect: () => live.card(sel) };
const live = await import(await bundle('card', `export * from ${JSON.stringify(join(root, 'src/live.js'))};`, { stubMain: true }));

const click = (key) => {
  const b = buttons.find(b => b.dataset.live === key);
  assert.ok(b, `no button ${key}; have ${buttons.map(b => b.dataset.live)}`);
  assert.ok(!b.disabled, `button ${key} is disabled`);
  b.onclick();
};
const open = (base) => { sel = { kind: 'street', e: base, x: net.edges[base].P[0][0], z: net.edges[base].P[0][1] }; live.card(sel); };
const twoWay = net.edges.findIndex(e => e.lf >= 2 && e.lb >= 2 && e.len > 120 && e.cls !== 'Interstate');

test('street card renders buttons for a two-way street', () => {
  open(twoWay);
  const keys = buttons.map(b => b.dataset.live);
  for (const k of ['f-', 'f+', 'b-', 'b+', 'xf', 'xb', `s${net.edges[twoWay].sp}`]) assert.ok(keys.includes(k), `missing ${k}; have ${keys}`);
});

test('lane minus button records an L change and one undo step', () => {
  open(twoWay);
  const undo = S.undo.length, recalc = recalcs;
  click('f-');
  assert.equal(S.changes.size, 1);
  const [[k, v]] = [...S.changes];
  assert.match(v, /^L\d+,\d+$/);
  const e = net.edges[k];
  assert.notEqual(v, `L${e.lf},${e.lb}`, 'lane counts unchanged');
  assert.equal(S.undo.length, undo + 1, 'expected one undo step');
  assert.equal(recalcs, recalc + 1, 'expected one recalculation');
});

test('speed button stores a limit', () => {
  S.changes.clear();
  open(twoWay);
  const mph = net.edges[twoWay].sp - 10;
  click(`s${mph}`);
  assert.equal(cars.live.limits.get(twoWay), mph);
  click(`s${net.edges[twoWay].sp}`);
  assert.equal(cars.live.limits.has(twoWay), false, 'posted limit should clear the stored limit');
});
