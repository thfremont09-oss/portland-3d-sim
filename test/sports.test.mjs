import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { root } from './bundle.mjs';

const src = readFileSync(join(root, 'src/sports.js'), 'utf8');
const SHAPE = new Function(`return ${src.match(/const SHAPE = (\{.*\});/)[1]}`)();

test('every team size has a place for each player', () => {
  const fields = [...src.matchAll(/^field\('(\w+)', \[([^\]]+)\].*\bn: (\d+)/gm)];
  assert.ok(fields.length >= 5);
  for (const [, id, kinds, n] of fields) for (const kind of new Set(kinds.match(/\w+/g))) {
    const out = kind === 'soccer' ? n - 1 : +n;
    assert.equal(SHAPE[out]?.length, out, `${kind} at ${id} needs a layout for ${out}`);
  }
});
