import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { root } from './bundle.mjs';
import { HOLD, waitLeft } from '../src/verse.js';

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
  assert.deepEqual([...menu.matchAll(/data-about="(\w+)"/g)].map(m => m[1]), ['about', 'credits']); assert.match(html, /<dialog id="about" class="page"/); assert.match(html, /<dialog id="credits" class="page"/);
});

test('shared links carry a preview picture of the stated size', () => {
  const og = k => html.match(new RegExp(`property="og:${k}" content="([^"]+)"`))?.[1], url = new URL(og('image')), jpg = readFileSync(join(root, 'public', url.pathname.split('/').pop()));
  assert.equal(url.protocol, 'https:'); assert.ok(og('title') && og('description') && og('image:alt'));
  let i = 2; while (!(jpg[i + 1] >= 0xc0 && jpg[i + 1] <= 0xc2)) i += 2 + jpg.readUInt16BE(i + 2);
  assert.deepEqual([jpg.readUInt16BE(i + 7), jpg.readUInt16BE(i + 5)], [+og('image:width'), +og('image:height')]);
});

test('the poem stays up long enough to read, but never blocks a shared link or a click', () => {
  assert.match(html, /Often I think of the beautiful town<\/span><span>That is seated by the sea;/);
  assert.equal(waitLeft(1000, 400, false, false), HOLD - 600);
  assert.equal(waitLeft(9000, 400, false, false), 0);
  assert.equal(waitLeft(1000, 400, true, false), 0); assert.equal(waitLeft(1000, 400, false, true), 0);
});

test('map credit is visible without opening the source list', () => {
  const about = html.slice(html.indexOf('id="about"')), at = about.indexOf('OpenStreetMap contributors');
  assert.ok(at > 0 && at < about.indexOf('<details'));
});

test('the credits name both makers, with working links', () => {
  const at = html.indexOf('id="credits"'), c = html.slice(at, html.indexOf('</dialog>', at)); assert.ok(at > 0); assert.equal(html.split('Tobey Fremont and Omari Brent').length, 2);
  for (const s of ['Tobey Fremont and Omari Brent', 'Claude Opus 5.6', 'https://www.linkedin.com/in/omari-brent"', 'https://www.linkedin.com/in/lila-f-6b7055451/"', 'mailto:ohutchb@gmail.com"', 'mailto:thfremont09@gmail.com"']) assert.ok(c.includes(s), s);
});
