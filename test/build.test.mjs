import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { build } from 'esbuild';
import { root } from './bundle.mjs';

test('the page bundle builds', async () => {
  const outfile = join(mkdtempSync(join(tmpdir(), 'page-build-')), 'app.js');
  await build({ entryPoints: [join(root, 'src/index.js')], bundle: true, minify: true, format: 'esm', outfile, logLevel: 'silent', absWorkingDir: root });
  assert.ok(statSync(outfile).size > 100000, 'bundle is suspiciously small');
});
