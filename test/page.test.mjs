import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { root } from './bundle.mjs';

const html = readFileSync(join(root, 'public/index.html'), 'utf8'), src = readdirSync(join(root, 'src')).filter(f => f.endsWith('.js')).map(f => readFileSync(join(root, 'src', f), 'utf8')).join('\n');
const has = id => html.includes(`id="${id}"`) || src.includes(`id="${id}"`) || src.includes(`.id = '${id}'`) || src.includes('id="b-${') && /^b-/.test(id);

test('every element the code looks up exists', () => {
  const ids = new Set([...src.matchAll(/\$\('#([\w-]+)'\)/g)].map(m => m[1]));
  assert.ok(ids.size > 40);
  assert.deepEqual([...ids].filter(id => !has(id)), []);
});

test('ids are unique, and every control that opens something names a real target', () => {
  const ids = [...html.matchAll(/\sid="([\w-]+)"/g)].map(m => m[1]);
  assert.deepEqual(ids.filter((id, i) => ids.indexOf(id) !== i), []);
  for (const [, id] of html.matchAll(/aria-(?:controls|labelledby)="([\w-]+)"/g)) assert.ok(has(id), id);
});

test('the opening menu offers the three ways in', () => {
  const menu = html.slice(html.indexOf('id="menu"'), html.indexOf('</section>', html.indexOf('id="menu"')));
  assert.deepEqual([...menu.matchAll(/data-start="(\w+)"/g)].map(m => m[1]), ['city', 'plan', 'tour']);
  assert.match(menu, /data-about/);
});
