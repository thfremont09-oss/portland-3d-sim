import { readFileSync } from 'node:fs';
// @ts-expect-error untyped
import { buildGraph } from '/Users/omaribrent/portland-3d-sim/src/sim.js';
import { Network, laneOffset, lanePoint, type Point } from '/Users/omaribrent/portland-3d-sim/sim/src/network';
import { toSpec, type TwinNet } from '/Users/omaribrent/portland-3d-sim/sim/src/twin';
const raw = JSON.parse(readFileSync('/Users/omaribrent/portland-3d-sim/public/data/net.json', 'utf8'));
for (const e of raw.edges) { const P: Point[] = []; for (let i = 0; i < e.p.length; i += 2) P.push([e.p[i] / 10, e.p[i + 1] / 10]); e.P = P; }
const g = buildGraph(raw);
const flags = new Uint8Array(raw.edges.length); for (let a = 0; a < g.m; a++) flags[g.edge[a]] |= g.dir[a] > 0 ? 1 : 2;
const net = new Network(toSpec(g, raw as TwinNet, flags.map((b) => (b === 3 ? 1 : 0))));
const f = (p: readonly number[]) => `(${p[0]!.toFixed(1)},${p[1]!.toFixed(1)})`;
const [a, b] = process.argv.slice(2).map(Number);
const A = net.edge(a!), B = net.edge(b!);
for (const e of [A, B]) console.log(`#${e.id} ${e.name} ${e.from}->${e.to} lanes ${e.lanes} oneway ${e.oneway} width ${e.width} len ${e.length.toFixed(1)}/${e.fullLength.toFixed(1)} trimStart ${e.trimStart.toFixed(1)} pts ${e.points.map(f).join(' ')}`);
console.log('node', A.to, 'in', (net.into.get(A.to) ?? []).map((x) => x.id), 'out', (net.out.get(A.to) ?? []).map((x) => x.id));
const k = net.connector(A, 0, B);
console.log('conn', k.id, k.connector!.turn, k.length.toFixed(1), 'P0', f(lanePoint(A, A.length, laneOffset(A, 0))), 'P3', f(lanePoint(B, 0, laneOffset(B, k.connector!.dstLane))), 'pts', k.points.filter((_, i) => i % 2 === 0).map(f).join(' '));
