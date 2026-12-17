export type Point = [number, number];

export interface NodeSpec { id: number; x: number; z: number }

export interface EdgeSpec {
  id: number;
  base: number;
  from: number;
  to: number;
  points: Point[];
  lanes: number;
  speed: number;
  oneway: boolean;
  width?: number;
  reversed?: boolean;
  priority?: number;
  bay?: number;
  name?: string;
  defaulted?: string[];
}

export interface PhaseSpec { duration: number; green: number[] }

export interface SignalSpec { node: number; offset: number; yellow: number; phases: PhaseSpec[]; source?: 'measured' | 'estimated' | 'guess' }

export interface NetworkSpec { version: string; nodes: NodeSpec[]; edges: EdgeSpec[]; signals: SignalSpec[] }

export interface Signal extends SignalSpec { cycle: number }

export interface Edge extends EdgeSpec {
  length: number;
  cum: number[];
  headingIn: number;
  headingOut: number;
  laneWidth: number;
  totalLanes: number;
  bayLane: number;
  bayStart: number;
  priority: number;
  inAngle: number;
  outAngle: number;
  exits: number;
  mergeInto?: Edge;
  merging: boolean;
  signal?: Signal;
}

export const LANE_WIDTH = 3.2;

export const EXIT = { left: 1, straight: 2, right: 4 } as const;

const heading = (a: Point, b: Point) => Math.atan2(-(b[1] - a[1]), b[0] - a[0]);

const TAU = 2 * Math.PI;
const wrap = (a: number) => ((a % TAU) + TAU) % TAU;

function buildEdge(spec: EdgeSpec): Edge {
  const p = spec.points;
  if (p.length < 2) throw new Error(`edge ${spec.id} needs at least two points`);
  const cum = [0];
  for (let i = 1; i < p.length; i++) {
    const a = p[i - 1]!, b = p[i]!;
    cum.push(cum[i - 1]! + Math.hypot(b[0] - a[0], b[1] - a[1]));
  }
  const length = cum[cum.length - 1]!;
  const hasBay = (spec.bay ?? 0) > 0;
  const total = spec.lanes + (hasBay ? 1 : 0);
  return {
    ...spec,
    cum,
    length,
    headingIn: heading(p[0]!, p[1]!),
    headingOut: heading(p[p.length - 2]!, p[p.length - 1]!),
    priority: spec.priority ?? 0,
    inAngle: wrap(heading(p[p.length - 2]!, p[p.length - 1]!) + Math.PI),
    outAngle: wrap(heading(p[0]!, p[1]!)),
    exits: 0,
    merging: false,
    laneWidth: spec.width ? Math.min(LANE_WIDTH, spec.width / (spec.oneway ? total : 2 * total)) : LANE_WIDTH,
    totalLanes: total,
    bayLane: hasBay ? spec.lanes : -1,
    bayStart: hasBay ? length - Math.min(spec.bay!, length) : Infinity,
  };
}

export class Network {
  readonly edges = new Map<number, Edge>();
  readonly out = new Map<number, Edge[]>();
  readonly into = new Map<number, Edge[]>();

  constructor(readonly spec: NetworkSpec) {
    for (const e of spec.edges) {
      const edge = buildEdge(e);
      this.edges.set(e.id, edge);
      const list = this.out.get(e.from) ?? [];
      list.push(edge);
      this.out.set(e.from, list);
      const inList = this.into.get(e.to) ?? [];
      inList.push(edge);
      this.into.set(e.to, inList);
    }
    for (const edge of this.edges.values()) {
      for (const o of this.out.get(edge.to) ?? []) if (o.base !== edge.base) edge.exits |= EXIT[turnBetween(edge, o)];
    }
    for (const r of this.edges.values()) {
      const outs = (this.out.get(r.to) ?? []).filter((o) => o.base !== r.base);
      if (outs.length !== 1) continue;
      const o = outs[0]!;
      const mains = (this.into.get(r.to) ?? []).filter((m) => m !== r && m.priority > r.priority && turnBetween(m, o) === 'straight' && allowedLanes(m, o) & 1);
      if (mains.length === 1) { r.mergeInto = mains[0]; mains[0]!.merging = true; }
    }
    for (const s of spec.signals) {
      const signal: Signal = { ...s, cycle: s.phases.reduce((t, ph) => t + ph.duration, 0) };
      for (const edge of this.edges.values()) if (edge.to === s.node) edge.signal = signal;
    }
  }

  edge(id: number): Edge {
    const e = this.edges.get(id);
    if (!e) throw new Error(`unknown edge ${id}`);
    return e;
  }
}

export function pointAt(edge: Edge, s: number): [number, number, number] {
  const { points, cum } = edge;
  let i = 1;
  while (i < cum.length - 1 && cum[i]! < s) i++;
  const a = points[i - 1]!, b = points[i]!;
  const seg = cum[i]! - cum[i - 1]!;
  const f = seg > 0 ? Math.min(1, Math.max(0, (s - cum[i - 1]!) / seg)) : 0;
  return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, heading(a, b)];
}

export type Turn = 'left' | 'right' | 'straight';

export function turnBetween(a: Edge, b: Edge): Turn {
  let d = b.headingIn - a.headingOut;
  while (d > Math.PI) d -= 2 * Math.PI;
  while (d < -Math.PI) d += 2 * Math.PI;
  if (d > 0.5) return 'left';
  if (d < -0.5) return 'right';
  return 'straight';
}

const SIDE = 0.05;

function between(x: number, from: number, to: number): boolean {
  const span = wrap(to - from), d = wrap(x - from);
  return d > 0 && d < span;
}

export function conflicts(aIn: Edge, aOut: Edge, bIn: Edge, bOut: Edge): boolean {
  if (aIn.id === bIn.id) return false;
  if (aOut.id === bOut.id) return true;
  const p = wrap(aIn.inAngle + SIDE), q = wrap(aOut.outAngle - SIDE);
  return between(wrap(bIn.inAngle + SIDE), p, q) !== between(wrap(bOut.outAngle - SIDE), p, q);
}

export function laneOffset(edge: Edge, lane: number): number {
  const total = edge.totalLanes;
  return (edge.oneway ? total / 2 - lane - 0.5 : total - lane - 0.5) * edge.laneWidth;
}

export function allowedLanes(edge: Edge, next?: Edge): number {
  const regular = (1 << edge.lanes) - 1;
  if (!next) return regular;
  const turn = turnBetween(edge, next);
  const bay = edge.bayLane >= 0 ? 1 << edge.bayLane : 0;
  if (edge.exits === EXIT[turn]) return regular | (turn === 'left' ? bay : 0);
  if (!(edge.exits & EXIT.straight) && edge.lanes > 1) {
    const half = Math.ceil(edge.lanes / 2);
    if (turn === 'right') return (1 << half) - 1;
    if (turn === 'left') return (regular & ~((1 << (edge.lanes - half)) - 1)) | bay;
  }
  if (turn === 'left') return (1 << (edge.lanes - 1)) | bay;
  if (turn === 'right') return 1;
  return regular;
}
