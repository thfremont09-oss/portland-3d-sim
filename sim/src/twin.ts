import type { BridgeSpec, Edge, EdgeSpec, Network, NetworkSpec, Point } from './network';
import { planSignals } from './timing';

export interface TwinGraph {
  n: number;
  m: number;
  from: ArrayLike<number>;
  to: ArrayLike<number>;
  edge: ArrayLike<number>;
  dir: ArrayLike<number>;
  lanes: ArrayLike<number>;
}

export interface TwinEdge { P: Point[]; sp: number; w: number; cls?: string; n?: string }

export interface TwinNet { nodes: [number, number][]; edges: TwinEdge[]; signals: number[] }

export interface TwinAssignment { t: ArrayLike<number>; trees: Int32Array[][] }

const MPH = 0.44704;
const CYCLE = 52;
const YELLOW = 3;
const NODE_OFFSET = 7.3;
const GRID_TURN = 0.75;
const BAY_LANE_MIN = 2.8;
const BAY_MIN_STREET = 40;
const BAY_MAX = 45;
const BAY_SHARE = 0.4;
const MEDIAN_SIN = 0.26;
export const AUTHORIZED_ONLY = /\bCrossover\b/i;
const CASCO_BAY = { name: 'Casco Bay Bridge', gate: 'Route 77 Sb', landing: 'Route 77 Nb', warn: 10, closed: 420, hours: [5, 13, 21] };
const PRIORITY: Record<string, number> = {
  Interstate: 5, 'Other Freeway or Expressway': 5, 'Other Principal Arterial': 4,
  'Minor Arterial': 3, 'Major Collector': 2, Local: 1,
};

export function toSpec(g: TwinGraph, net: TwinNet, both?: ArrayLike<number>, volume?: ArrayLike<number>, turns?: Map<number, number>): NetworkSpec {
  const inDeg = new Uint8Array(g.n), outDeg = new Uint8Array(g.n);
  for (let a = 0; a < g.m; a++) { inDeg[g.to[a]!]!++; outDeg[g.from[a]!]!++; }
  const leaving: number[][] = Array.from({ length: g.n }, () => []);
  for (let a = 0; a < g.m; a++) leaving[g.from[a]!]!.push(a);
  const start = (a: number) => { const P = net.edges[g.edge[a]!]!.P; return g.dir[a]! > 0 ? [P[0]!, P[1]!] : [P[P.length - 1]!, P[P.length - 2]!]; };
  const splits = (a: number, back: number) => leaving[g.to[a]!]!.some((b) => {
    if (g.edge[b] === g.edge[a] || both?.[g.edge[b]!]) return false;
    const [p, q] = start(b), d = Math.atan2(q![1] - p![1], q![0] - p![0]) - back;
    return Math.cos(d) > 0 && Math.abs(Math.sin(d)) < MEDIAN_SIN;
  });
  const edges: EdgeSpec[] = [];
  const phase: number[] = [];
  for (let a = 0; a < g.m; a++) {
    const base = g.edge[a]!, e = net.edges[base]!, forward = g.dir[a]! > 0;
    if (AUTHORIZED_ONLY.test(e.n ?? '')) continue;
    const points = forward ? e.P : e.P.slice().reverse();
    const p = points[points.length - 1]!, q = points[points.length - 2]!;
    let length = 0;
    for (let i = 1; i < points.length; i++) length += Math.hypot(points[i]![0] - points[i - 1]![0], points[i]![1] - points[i - 1]![1]);
    const oneway = !both?.[base], lanes = g.lanes[a]!;
    const room = e.w / (oneway ? lanes + 1 : 2 * (lanes + 1));
    const bay = room >= BAY_LANE_MIN && length >= BAY_MIN_STREET && outDeg[g.to[a]!]! >= 3 && !(oneway && splits(a, Math.atan2(q[1] - p[1], q[0] - p[0]))) ? Math.min(BAY_MAX, length * BAY_SHARE) : 0;
    edges.push({
      id: a, base, from: g.from[a]!, to: g.to[a]!, points, lanes: g.lanes[a]!,
      speed: e.sp * MPH, oneway, width: e.w, reversed: !forward, priority: (PRIORITY[e.cls ?? ''] ?? 1) - (/\bRamp\b/i.test(e.n ?? '') ? 1 : 0), ...(bay ? { bay } : {}), ...(e.n ? { name: e.n } : {}),
    });
    phase[a] = Math.abs(Math.sin(Math.atan2(p[1] - q[1], p[0] - q[0]) + GRID_TURN)) > Math.SQRT1_2 ? 1 : 0;
  }
  const signals = net.signals.filter((node) => inDeg[node]! >= 3).map((node) => {
    const into = edges.filter((e) => e.to === node);
    return {
      node, offset: -node * NODE_OFFSET, yellow: YELLOW, source: 'guess' as const,
      phases: [1, 0].map((k) => ({ duration: CYCLE / 2, green: into.filter((e) => phase[e.id] === k).map((e) => e.id) })),
    };
  });
  const gates = edges.filter((e) => e.name === CASCO_BAY.gate && !outDeg[e.to]).map((e) => e.id);
  const landings = edges.filter((e) => e.name === CASCO_BAY.landing && !inDeg[e.from]).map((e) => e.id);
  const bridges: BridgeSpec[] = gates.length && landings.length ? [{ name: CASCO_BAY.name, gates, landings, warn: CASCO_BAY.warn, openings: CASCO_BAY.hours.map((h) => ({ at: h * 3600, duration: CASCO_BAY.closed })), source: 'guess' }] : [];
  const spec: NetworkSpec = { version: '0.11', nodes: net.nodes.map(([x, z], id) => ({ id, x: x / 10, z: z / 10 })), edges, signals, bridges };
  if (volume) spec.signals = planSignals(spec, (id) => volume[id] ?? 0, turns && ((a, b) => turns.get(turnKey(a, b)) ?? 0));
  return spec;
}

export function streetEdge(net: Network, base: number, forward: boolean): Edge | undefined {
  for (const e of net.edges.values()) if (!e.connector && e.base === base && !e.reversed === forward) return e;
  return undefined;
}

export const edgeAlong = (e: Edge, S: number) => (e.reversed ? e.fullLength - e.trimStart - S : S - e.trimStart);

export const streetAlong = (e: Edge, s: number) => (e.reversed ? e.fullLength - e.trimStart - s : e.trimStart + s);

export const turnKey = (from: number, to: number) => from * 100_000 + to;

export function turnVolumes(g: TwinGraph, zones: number[], od: ArrayLike<number>, res: TwinAssignment): Map<number, number> {
  const out = new Map<number, number>(), n = zones.length, share = 1 / res.trees.length;
  for (const tree of res.trees) {
    for (let o = 0; o < n; o++) {
      const pred = tree[o]!;
      for (let d = 0; d < n; d++) {
        const flow = od[o * n + d]! * share;
        if (!flow || o === d) continue;
        let u = zones[d]!, next = -1;
        while (u !== zones[o]) {
          const a = pred[u]!;
          if (a < 0) break;
          if (next >= 0) out.set(turnKey(a, next), (out.get(turnKey(a, next)) ?? 0) + flow);
          next = a;
          u = g.from[a]!;
        }
      }
    }
  }
  return out;
}

export class RouteSampler {
  private readonly cum: Float64Array;
  private readonly tot: number;

  constructor(private readonly g: TwinGraph, private readonly zones: number[], od: ArrayLike<number>, private readonly res: TwinAssignment, private readonly net?: Network) {
    this.cum = new Float64Array(od.length);
    let s = 0;
    for (let i = 0; i < od.length; i++) { s += od[i]!; this.cum[i] = s; }
    this.tot = s;
  }

  route(rand: () => number): number[] | null {
    const { cum, zones, res, g } = this;
    const r = rand() * this.tot;
    let lo = 0, hi = cum.length - 1;
    while (lo < hi) { const m = (lo + hi) >> 1; if (cum[m]! < r) lo = m + 1; else hi = m; }
    const n = zones.length, o = (lo / n) | 0, d = lo % n;
    if (o === d) return null;
    const pred = res.trees[(rand() * res.trees.length) | 0]![o]!;
    const out: number[] = [];
    let u = zones[d]!;
    while (u !== zones[o]) { const a = pred[u]!; if (a < 0 || (this.net && !this.net.edges.has(a))) return null; out.push(a); u = g.from[a]!; }
    return out.reverse();
  }

  startOn(route: number[], rand: () => number): number {
    let total = 0;
    for (const a of route) total += this.res.t[a]!;
    let x = rand() * total, k = 0;
    while (k < route.length - 1 && (x -= this.res.t[route[k]!]!) > 0) k++;
    return k;
  }
}
