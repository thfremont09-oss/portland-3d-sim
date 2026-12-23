import { test } from 'node:test';
import assert from 'node:assert/strict';
import { layersOf, flip, modeOf, packView, readView } from '../src/layers.js';

const none = { land: null, street: null };

test('a land layer and a street layer can be on together', () => {
  const both = flip(flip(none, 'zoning'), 'traffic');
  assert.deepEqual(both, { land: 'zoning', street: 'traffic' });
  assert.equal(modeOf(both), 'traffic');
});

test('a second land layer replaces the first, and clicking again turns it off', () => {
  const on = flip(flip(none, 'zoning'), 'heights');
  assert.deepEqual(on, { land: 'heights', street: null });
  assert.deepEqual(flip(on, 'heights'), none);
  assert.equal(modeOf(none), 'model');
});

test('the old single map modes still work', () => {
  assert.deepEqual(layersOf('parking'), { land: null, street: 'parking' });
  assert.deepEqual(layersOf('model'), none);
});

test('the view survives a trip through the link', () => {
  for (const l of [none, { land: 'use', street: null }, { land: 'zoning', street: 'parking' }]) assert.deepEqual(readView('#b=x&' + packView('plan', l)), { tab: 'plan', layers: l });
  assert.equal(packView('city', none, false), '');
  assert.equal(readView('#' + packView('city', none, true) + '&b=x').tab, 'city');
});

test('links shared before the tabs existed open where they make sense', () => {
  assert.equal(readView('').tab, 'city');
  assert.deepEqual(readView('#b=025D009001~a~5'), { tab: 'plan', layers: none });
  assert.equal(readView('#s=20').tab, 'plan');
  assert.equal(readView('#b=x&v=1~2~3~4').tab, 'city');
  assert.equal(readView('#t=state~1').tab, 'city');
  assert.deepEqual(readView('#p=nonsense.zoning'), { tab: 'plan', layers: { land: 'zoning', street: null } });
});
