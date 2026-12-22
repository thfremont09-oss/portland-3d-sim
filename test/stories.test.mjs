import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { root } from './bundle.mjs';

const read = f => readFileSync(join(root, f), 'utf8');

test('the streets and the lot used in stories exist', () => {
  const net = JSON.parse(read('public/data/net.json')), parcels = read('public/data/parcels.json');
  for (const n of ['State St', 'High St']) assert.ok(net.edges.some(e => e.n === n && !(e.lf && e.lb)), n);
  assert.match(parcels, /"025\s+D009001"/);
});

test('model results are never typed into a story', () => {
  const said = [...read('src/stories.js').matchAll(/<b>([^<]*)<\/b>/g)].map(m => m[1]);
  assert.ok(said.length > 5);
  for (const s of said) assert.match(s, /\$\{/);
});
