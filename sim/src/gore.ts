import { JUNCTION, Network, heading, laneOffset, type Edge, type Point } from './network';
import { toSpec, type TwinGraph, type TwinNet } from './twin';

export const GORE_LANE = { taper: 60, splay: 30, blend: 30, step: 6, reach: 400 };

interface RawEdge { p: number[]; lf: number; lb: number; w: number; sp: number; cls?: string; n?: string }
interface RawNet { nodes: [number, number][]; edges: RawEdge[]; signals: number[] }

const unpack = (p: number[]): Point[] => {
  const out: Point[] = [];
  for (let i = 0; i < p.length; i += 2) out.push([p[i]! / 10, p[i + 1]! / 10]);
  return out;
};
const pack = (P: Point[]) => P.flatMap(([x, z]) => [Math.round(x * 10), Math.round(z * 10)]);

function cumulative(P: Point[]): number[] {
  const c = [0];
  for (let i = 1; i < P.length; i++) c.push(c[i - 1]! + Math.hypot(P[i]![0] - P[i - 1]![0], P[i]![1] - P[i - 1]![1]));
  return c;
}

function pointOn(P: Point[], cum: number[], s: number): [number, number, number] {
  let i = 1;
  while (i < cum.length - 1 && cum[i]! < s) i++;
  const a = P[i - 1]!, b = P[i]!, seg = cum[i]! - cum[i - 1]!, f = seg > 0 ? Math.min(1, Math.max(0, (s - cum[i - 1]!) / seg)) : 0;
  return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, heading(a, b)];
}

function project(P: Point[], cum: number[], x: number, z: number): { u: number; side: number } {
  let best = Infinity, u = 0, side = 0;
  for (let i = 1; i < P.length; i++) {
    const a = P[i - 1]!, b = P[i]!, dx = b[0] - a[0], dz = b[1] - a[1], len2 = dx * dx + dz * dz;
    if (len2 <= 0) continue;
    const t = Math.min(1, Math.max(0, ((x - a[0]) * dx + (z - a[1]) * dz) / len2)), d = Math.hypot(x - a[0] - dx * t, z - a[1] - dz * t);
    if (d < best) { best = d; u = cum[i - 1]! + t * Math.sqrt(len2); side = ((z - a[1]) * dx - (x - a[0]) * dz) / Math.sqrt(len2); }
  }
  return { u, side };
}

const ease = (t: number) => { const k = Math.min(1, Math.max(0, t)); return k * k * (3 - 2 * k); };

function beside(M: Point[], mc: number[], u: number, off: number): Point {
  const [x, z, h] = pointOn(M, mc, u);
  return [x + Math.sin(h) * off, z + Math.cos(h) * off];
}

function targets(r: Edge, m: Edge) {
  return {
    need: ((m.width ?? m.lanes * 3.2) + (r.width ?? r.lanes * 3.2)) / 2,
    lane: laneOffset(m, 0) + (r.laneWidth + m.laneWidth) / 2 - laneOffset(r, r.lanes - 1),
  };
}

function onRamp(R: Point[], M: Point[], r: Edge, m: Edge): Point[] | undefined {
  const rc = cumulative(R), mc = cumulative(M), lr = rc.at(-1)!, lm = mc.at(-1)!;
  const { need, lane } = targets(r, m);
  let touch = -1;
  for (let s = lr; s >= Math.max(0, lr - GORE_LANE.reach); s -= 1) {
    const [x, z] = pointOn(R, rc, s), { side } = project(M, mc, x, z);
    if (side < -1) return undefined;
    if (side >= need) { touch = s; break; }
  }
  if (touch < 0) return undefined;
  const [tx, tz] = pointOn(R, rc, touch), { u: u0 } = project(M, mc, tx, tz);
  const room = lm - u0;
  if (u0 <= 0 || room < GORE_LANE.step * 3) return undefined;
  const taper = Math.min(GORE_LANE.taper, room / 3), blend = Math.min(GORE_LANE.blend, room / 3);
  const off = (u: number) => u > lm - taper ? lane * (lm - u) / taper : need + (lane - need) * ease((u - u0) / blend);
  const out: Point[] = R.filter((_, i) => rc[i]! < touch);
  out.push([tx, tz]);
  for (let u = u0 + GORE_LANE.step; u < lm - 1e-6; u += GORE_LANE.step) out.push(beside(M, mc, u, off(u)));
  out.push(R.at(-1)!);
  return out;
}

function offRamp(R: Point[], O: Point[], r: Edge, o: Edge): Point[] | undefined {
  const rc = cumulative(R), oc = cumulative(O), lr = rc.at(-1)!;
  const { need, lane } = targets(r, o);
  let apart = -1;
  for (let s = 0; s <= Math.min(lr, GORE_LANE.reach); s += 1) {
    const [x, z] = pointOn(R, rc, s), { side } = project(O, oc, x, z);
    if (side < -1) return undefined;
    if (side >= need) { apart = s; break; }
  }
  if (apart < 0) return undefined;
  const [ax, az] = pointOn(R, rc, apart), { u: u1 } = project(O, oc, ax, az);
  if (u1 < GORE_LANE.step * 3) return undefined;
  const splay = Math.min(GORE_LANE.splay, u1 / 3), blend = Math.min(GORE_LANE.blend, u1 / 3);
  const off = (u: number) => u < splay ? lane * u / splay : need + (lane - need) * ease((u1 - u) / blend);
  const out: Point[] = [R[0]!];
  for (let u = GORE_LANE.step; u < u1 - 1e-6; u += GORE_LANE.step) out.push(beside(O, oc, u, off(u)));
  out.push([ax, az]);
  for (let i = 0; i < R.length; i++) if (rc[i]! > apart) out.push(R[i]!);
  return out;
}

function exitFrom(net: Network, r: Edge): Edge | undefined {
  const outs = (net.out.get(r.from) ?? []).filter((o) => o !== r && !o.busOnly && o.base !== r.base && Math.cos(o.headingIn - r.headingIn) > 0 && Math.abs(Math.sin(o.headingIn - r.headingIn)) < JUNCTION.minSin);
  const o = outs[0];
  if (outs.length !== 1 || !o!.oneway || !(o!.priority > r.priority || (o!.priority === r.priority && o!.lanes > r.lanes))) return undefined;
  return Math.max(o!.speed, r.speed) >= JUNCTION.mergeSpeed ? o : undefined;
}

export function goreLanes(net: RawNet, g: TwinGraph): number {
  const twin: TwinNet = { ...net, edges: net.edges.map((e) => ({ ...e, P: unpack(e.p) })) };
  const both = net.edges.map((e) => (e.lf > 0 && e.lb > 0 ? 1 : 0));
  const roads = new Network(toSpec(g, twin, both));
  const full = new Map(roads.spec.edges.map((e) => [e.id, e.points]));
  const moved = new Map<number, Point[]>();
  for (const r of roads.edges.values()) {
    if (r.connector || r.busOnly || !r.oneway || moved.has(r.base)) continue;
    const m = r.mergeInto, o = exitFrom(roads, r);
    let P = full.get(r.id)!;
    const a = m && onRamp(P, full.get(m.id)!, r, m);
    if (a) P = a;
    const b = o && offRamp(P, full.get(o.id)!, r, o);
    if (b) P = b;
    if (a || b) moved.set(r.base, r.reversed ? [...P].reverse() : P);
  }
  for (const [base, P] of moved) net.edges[base]!.p = pack(P);
  return moved.size;
}
