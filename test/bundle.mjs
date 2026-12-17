import { build } from 'esbuild';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

export const root = join(dirname(fileURLToPath(import.meta.url)), '..');

const stub = `const M = globalThis.__main;
export const S = M.S, hooks = M.hooks, net = M.net, inspect = (...a) => M.inspect(...a);
export let cars = M.cars;
`;

export async function bundle(name, source, { stubMain = false } = {}) {
  const dir = mkdtempSync(join(tmpdir(), 'page-test-'));
  const stubPath = join(dir, 'main-stub.js');
  writeFileSync(stubPath, stub);
  const outfile = join(dir, `${name}.mjs`);
  await build({
    stdin: { contents: source, resolveDir: root, loader: 'js' }, outfile, bundle: true, platform: 'node', format: 'esm', logLevel: 'silent',
    absWorkingDir: root,
    plugins: stubMain ? [{ name: 'stub', setup(b) { b.onResolve({ filter: /^\.\/main\.js$/ }, a => a.importer.endsWith('live.js') ? { path: stubPath } : undefined); } }] : [],
  });
  return pathToFileURL(outfile).href;
}
