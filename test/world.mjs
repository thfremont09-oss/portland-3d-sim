import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { bundle, root } from './bundle.mjs';

let seed = 12345;
Math.random = () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const src = join(root, 'src');
const modules = await import(await bundle('world', `
import * as THREE from 'three';
export { THREE };
export { Cars } from ${JSON.stringify(join(src, 'cars.js'))};
export { buildGraph, assign } from ${JSON.stringify(join(src, 'sim.js'))};
export { Router } from ${JSON.stringify(join(root, 'sim/src/router.ts'))};
export { goreLanes } from ${JSON.stringify(join(root, 'sim/src/gore.ts'))};
export { drawnOverlaps } from ${JSON.stringify(join(root, 'sim/test/fixtures.ts'))};
`));
export const { THREE, Cars, buildGraph, assign, Router, drawnOverlaps, goreLanes } = modules;

export function loadNet() {
  const net = JSON.parse(readFileSync(join(root, 'public/data/net.json'), 'utf8'));
  goreLanes(net, buildGraph(net));
  for (const e of net.edges) {
    e.P = [];
    for (let i = 0; i < e.p.length; i += 2) e.P.push([e.p[i] / 10, e.p[i + 1] / 10]);
    e.S = [0];
    for (let i = 1; i < e.P.length; i++) e.S.push(e.S[i - 1] + Math.hypot(e.P[i][0] - e.P[i - 1][0], e.P[i][1] - e.P[i - 1][1]));
    e.L = e.S.at(-1);
    e.y = e.P.map(() => 0);
  }
  return net;
}

export function loadOd(net) {
  const bytes = Buffer.from(net.od, 'base64'), zn = net.zones.length, od = new Float64Array(zn * zn);
  for (let i = 0; i < zn * zn; i++) od[i] = (bytes[i * 2] | (bytes[i * 2 + 1] << 8)) / 20;
  return od;
}

export async function flows(net, od, changes = new Map()) {
  const g = buildGraph(net, changes), r = await assign(g, net.zones, od, { iters: 14 }), both = new Uint8Array(net.edges.length);
  for (let a = 0; a < g.m; a++) both[g.edge[a]] |= g.dir[a] > 0 ? 1 : 2;
  return { g, r, both };
}
