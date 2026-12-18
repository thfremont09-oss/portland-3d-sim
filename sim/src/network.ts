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
  busOnly?: boolean;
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
  through?: Edge;
  branchLanes?: Map<number, number>;
  mergeInto?: Edge;
  merging: boolean;
  fullLength: number;
  trimStart: number;
  connector?: Connector;
  signal?: Signal;
}

export interface Connector { node: number; from: Edge; to: Edge; srcLane: number; dstLane: number; turn: Turn }

export interface Foe { inA: number; outA: number; inB: number; outB: number; merge: boolean }

export const LANE_WIDTH = 3.2;

export const EXIT = { left: 1, straight: 2, right: 4 } as const;

export const JUNCTION = { mergeSpeed: 20, mergeLength: 60, shortLink: 50, throughBend: 1.3, maxSetback: 25, floor: 3, bend: 2, margin: 1, minSin: 0.26, armSample: 8, keep: 8, lateral: 2, fork: 40, minTurn: 3, near: 2.2, step: 0.5, firstId: 10_000_000 };

export const heading = (a: Point, b: Point) => Math.atan2(-(b[1] - a[1]), b[0] - a[0]);

const TAU = 2 * Math.PI;
const wrap = (a: number) => ((a % TAU) + TAU) % TAU;
export const wrapPi = (a: number) => wrap(a + Math.PI) - Math.PI;

function cumulative(p: Point[]): number[] {
  const cum = [0];
  for (let i = 1; i < p.length; i++) cum.push(cum[i - 1]! + Math.hypot(p[i]![0] - p[i - 1]![0], p[i]![1] - p[i - 1]![1]));
  return cum;
}

function at(p: Point[], cum: number[], s: number): Point {
  let i = 1;
  while (i < cum.length - 1 && cum[i]! < s) i++;
  const seg = cum[i]! - cum[i - 1]!, f = seg > 0 ? Math.min(1, Math.max(0, (s - cum[i - 1]!) / seg)) : 0;
  return [p[i - 1]![0] + (p[i]![0] - p[i - 1]![0]) * f, p[i - 1]![1] + (p[i]![1] - p[i - 1]![1]) * f];
}

function cut(p: Point[], a: number, b: number): Point[] {
  const cum = cumulative(p), end = cum[cum.length - 1]! - b;
  if (a <= 0 && b <= 0) return p;
  const out: Point[] = [at(p, cum, a)];
  for (let i = 1; i < p.length - 1; i++) if (cum[i]! > a && cum[i]! < end) out.push(p[i]!);
  out.push(at(p, cum, end));
  return out;
}

function buildEdge(spec: EdgeSpec, trimA = 0, trimB = 0): Edge {
  if (spec.points.length < 2) throw new Error(`edge ${spec.id} needs at least two points`);
  const full = cumulative(spec.points), fullLength = full[full.length - 1]!;
  const p = cut(spec.points, trimA, trimB);
  const cum = cumulative(p);
  const length = cum[cum.length - 1]!;
  const hasBay = (spec.bay ?? 0) > 0;
  const total = spec.lanes + (hasBay ? 1 : 0);
  return {
    ...spec,
    points: p,
    cum,
    length,
    fullLength,
    trimStart: trimA,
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

const armKey = (base: number, far: number) => `${base}>${far}`;

function setbacks(spec: NetworkSpec): Map<string, number> {
  const arms = new Map<number, Map<string, { angle: number; width: number; side: number; flow: number }>>();
  for (const e of spec.edges) {
    const width = e.width ?? e.lanes * LANE_WIDTH * (e.oneway ? 1 : 2);
    const side = ((e.lanes - 1) * Math.min(LANE_WIDTH, width / (e.oneway ? e.lanes : 2 * e.lanes))) / 2;
    for (const [node, far, pts, flow] of [[e.from, e.to, e.points, 2], [e.to, e.from, [...e.points].reverse(), 1]] as const) {
      const q = at(pts, cumulative(pts), JUNCTION.armSample);
      const angle = heading(pts[0]!, q);
      const m = arms.get(node) ?? new Map();
      arms.set(node, m);
      const key = armKey(e.base, far), was = m.get(key);
      m.set(key, { angle, width: Math.max(was?.width ?? 0, width), side: Math.max(was?.side ?? 0, side), flow: (was?.flow ?? 0) | flow });
    }
  }
  const out = new Map<string, number>();
  for (const [node, m] of arms) {
    for (const [base, a] of m) {
      let d = 0;
      for (const [other, b] of m) {
        if (other === base) continue;
        const phi = Math.abs(wrapPi(b.angle - a.angle)), sin = Math.sin(phi);
        if (sin < JUNCTION.minSin) {
          if (Math.cos(phi) > 0 && a.flow !== 3 && b.flow !== 3 && a.flow !== b.flow) d = Math.max(d, (JUNCTION.near + a.side + b.side) / Math.max(sin, 1e-3));
          continue;
        }
        d = Math.max(d, (b.width / 2 + (a.width / 2) * Math.cos(phi)) / sin);
      }
      d = Math.max(d, m.size >= 3 ? JUNCTION.floor : m.size === 2 ? JUNCTION.bend : 0);
      out.set(`${node}:${base}`, d > 0 ? Math.min(JUNCTION.maxSetback, d + JUNCTION.margin) : 0);
    }
  }
  return out;
}

export class Network {
  readonly edges = new Map<number, Edge>();
  readonly out = new Map<number, Edge[]>();
  readonly into = new Map<number, Edge[]>();
  readonly junctions = new Map<number, Edge[]>();
  private connectors = new Map<string, Edge>();
  private foes = new Map<string, Foe | null>();
  private added = new Map<number, Map<number, number> | null>();
  private nextId = JUNCTION.firstId;

  constructor(readonly spec: NetworkSpec) {
    const back = setbacks(spec);
    for (const e of spec.edges) {
      const full = cumulative(e.points);
      const len = full[full.length - 1]!;
      let a = back.get(`${e.from}:${armKey(e.base, e.to)}`) ?? 0, b = back.get(`${e.to}:${armKey(e.base, e.from)}`) ?? 0;
      const room = len - JUNCTION.keep;
      if (room <= 0) a = b = 0;
      else if (a + b > room) { const k = room / (a + b); a *= k; b *= k; }
      const edge = buildEdge(e, a, b);
      this.edges.set(e.id, edge);
      const list = this.out.get(e.from) ?? [];
      list.push(edge);
      this.out.set(e.from, list);
      const inList = this.into.get(e.to) ?? [];
      inList.push(edge);
      this.into.set(e.to, inList);
    }
    for (const edge of this.edges.values()) {
      const outs = (this.out.get(edge.to) ?? []).filter((o) => o.base !== edge.base && !o.busOnly);
      if (!outs.length || outs.some((o) => turnBetween(edge, o) === 'straight')) continue;
      const same = outs.filter((o) => o.name && o.name === edge.name);
      const pool = same.length ? same : outs.filter((o) => o.priority >= edge.priority);
      const best = pool.sort((a, b) => Math.abs(deflection(edge, a)) - Math.abs(deflection(edge, b)))[0];
      if (best && Math.abs(deflection(edge, best)) < JUNCTION.throughBend) edge.through = best;
    }
    for (const edge of this.edges.values()) {
      for (const o of this.out.get(edge.to) ?? []) if (o.base !== edge.base && !o.busOnly) edge.exits |= EXIT[turnBetween(edge, o)];
      const straight = (this.out.get(edge.to) ?? []).filter((o) => o.base !== edge.base && !o.busOnly && turnBetween(edge, o) === 'straight');
      if (straight.length < 2 || edge.lanes < 2) continue;
      const main = straight.reduce((a, b) => (b.priority * 100 + b.lanes > a.priority * 100 + a.lanes ? b : a));
      for (const o of straight) {
        if (o === main || o.priority >= main.priority) continue;
        const k = Math.max(1, Math.min(o.lanes, edge.lanes - 1)), all = (1 << edge.lanes) - 1;
        const right = rightOf(main, o);
        (edge.branchLanes ??= new Map()).set(o.id, right ? (1 << k) - 1 : all & ~((1 << (edge.lanes - k)) - 1));
      }
    }
    for (const r of this.edges.values()) {
      const outs = (this.out.get(r.to) ?? []).filter((o) => o.base !== r.base && !o.busOnly);
      if (r.busOnly || outs.length !== 1) continue;
      const o = outs[0]!;
      const mains = (this.into.get(r.to) ?? []).filter((m) => m !== r && !m.busOnly && (m.priority > r.priority || (m.priority === r.priority && m.lanes > r.lanes && Math.abs(Math.sin(r.headingOut - m.headingOut)) < JUNCTION.minSin)) && turnBetween(m, o) === 'straight' && allowedLanes(m, o) & 1);
      const m = mains[0];
      if (mains.length === 1 && Math.max(m!.speed, r.speed) >= JUNCTION.mergeSpeed && m!.length >= JUNCTION.mergeLength) { r.mergeInto = m; m!.merging = true; }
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

  private addedLanes(to: Edge): Map<number, number> | null {
    if (this.added.has(to.id)) return this.added.get(to.id)!;
    const feeds = (this.into.get(to.from) ?? []).filter((e) => !e.connector && e.base !== to.base && !e.mergeInto && turnBetween(e, to) === 'straight');
    const lanes = feeds.map((e) => { let n = 0; for (let m = allowedLanes(e, to); m; m &= m - 1) n++; return n; });
    let first: Map<number, number> | null = null;
    if (feeds.length > 1 && lanes.reduce((a, b) => a + b, 0) <= to.lanes) {
      const [tx, tz, h] = pointAt(to, 0), side = (e: Edge) => { const [x, z] = pointAt(e, e.length); return (x - tx) * Math.sin(h) + (z - tz) * Math.cos(h); };
      first = new Map();
      let next = 0;
      for (const i of feeds.map((_, i) => i).sort((a, b) => side(feeds[b]!) - side(feeds[a]!))) { first.set(feeds[i]!.id, next); next += lanes[i]!; }
    }
    this.added.set(to.id, first);
    return first;
  }

  connector(from: Edge, lane: number, to: Edge): Edge {
    const key = `${from.id}:${lane}:${to.id}`;
    const hit = this.connectors.get(key);
    if (hit) return hit;
    const turn = from.base === to.base ? 'left' : turnBetween(from, to);
    const mask = allowedLanes(from, to);
    const legal: number[] = [];
    for (let l = 0; l < from.totalLanes; l++) if (mask & (1 << l)) legal.push(l);
    const r = legal.indexOf(lane), m = to.lanes;
    const lo = Math.min(0, m - legal.length), hi = Math.max(0, m - legal.length);
    const shift = Math.max(lo, Math.min(hi, Math.round((laneOffset(to, 0) - laneOffset(from, legal[0] ?? 0)) / to.laneWidth)));
    const dstLane = r < 0 ? (turn === 'left' ? m - 1 : 0)
      : turn === 'left' ? Math.min(m - 1, Math.max(0, m - legal.length + r))
      : turn === 'straight' ? Math.min(m - 1, Math.max(0, r + (this.addedLanes(to)?.get(from.id) ?? shift)))
      : Math.min(r, m - 1);
    const [x0, z0] = lanePoint(from, from.length, laneOffset(from, lane));
    const [x3, z3] = lanePoint(to, 0, laneOffset(to, dstLane));
    const h0 = from.headingOut, h3 = to.headingIn;
    const chord = Math.hypot(x3 - x0, z3 - z0);
    const k = from.base === to.base ? Math.max(6, chord * 0.6) : chord * (turn === 'straight' ? 0.33 : 0.45);
    const c1: Point = [x0 + Math.cos(h0) * k, z0 - Math.sin(h0) * k], c2: Point = [x3 - Math.cos(h3) * k, z3 + Math.sin(h3) * k];
    const n = Math.max(8, Math.ceil((chord + 2 * k) / 0.75));
    const points: Point[] = [];
    for (let i = 0; i <= n; i++) {
      const t = i / n, u = 1 - t;
      points.push([u * u * u * x0 + 3 * u * u * t * c1[0] + 3 * u * t * t * c2[0] + t * t * t * x3, u * u * u * z0 + 3 * u * u * t * c1[1] + 3 * u * t * t * c2[1] + t * t * t * z3]);
    }
    if (chord < 0.3) points.splice(1, points.length - 1, [x0 + Math.cos(h0) * 0.5, z0 - Math.sin(h0) * 0.5]);
    const bend = Math.abs(wrapPi(h3 - h0));
    const top = Math.min(from.speed, to.speed);
    const speed = bend < 0.25 ? top : Math.min(top, Math.max(JUNCTION.minTurn, Math.sqrt(JUNCTION.lateral * Math.max(1, chord / (2 * Math.sin(bend / 2))))));
    const id = this.nextId++;
    const edge = buildEdge({ id, base: from.base, from: from.to, to: from.to, points, lanes: 1, speed, oneway: true, width: LANE_WIDTH, priority: from.priority, name: `${from.name ?? ''} to ${to.name ?? ''}` });
    edge.connector = { node: from.to, from, to, srcLane: lane, dstLane, turn };
    this.edges.set(id, edge);
    this.connectors.set(key, edge);
    const list = this.junctions.get(from.to) ?? [];
    list.push(edge);
    this.junctions.set(from.to, list);
    return edge;
  }

  foe(a: Edge, b: Edge): Foe | null {
    const swap = a.id > b.id;
    const key = swap ? `${b.id}:${a.id}` : `${a.id}:${b.id}`;
    let f = this.foes.get(key);
    if (f === undefined) {
      f = swap ? findFoe(b, a) : findFoe(a, b);
      this.foes.set(key, f);
    }
    return f && swap ? { inA: f.inB, outA: f.outB, inB: f.inA, outB: f.outA, merge: f.merge } : f;
  }
}

function nearZone(a: Edge, b: Edge): [number, number] | null {
  let first = -1, last = -1;
  for (let s = 0; s <= a.length + 1e-9; s += JUNCTION.step) {
    const [x, z] = pointAt(a, s);
    let d = Infinity;
    for (let i = 1; i < b.points.length; i++) {
      const p = b.points[i - 1]!, q = b.points[i]!;
      const dx = q[0] - p[0], dz = q[1] - p[1], len2 = dx * dx + dz * dz;
      const t = len2 > 0 ? Math.min(1, Math.max(0, ((x - p[0]) * dx + (z - p[1]) * dz) / len2)) : 0;
      d = Math.min(d, Math.hypot(x - p[0] - dx * t, z - p[1] - dz * t));
    }
    if (d < JUNCTION.near) { if (first < 0) first = s; last = s; }
  }
  return first < 0 ? null : [first, Math.min(a.length, last + JUNCTION.step)];
}

function findFoe(a: Edge, b: Edge): Foe | null {
  const A = a.connector!, B = b.connector!;
  const merge = A.to === B.to && A.dstLane === B.dstLane;
  const za = nearZone(a, b), zb = nearZone(b, a);
  if (merge) return { inA: za?.[0] ?? a.length, outA: a.length, inB: zb?.[0] ?? b.length, outB: b.length, merge };
  if (!za || !zb) return null;
  return { inA: za[0], outA: za[1], inB: zb[0], outB: zb[1], merge };
}

export function lanePoint(edge: Edge, s: number, off: number): [number, number, number] {
  const { points: p, cum } = edge;
  let i = 1;
  while (i < cum.length - 1 && cum[i]! < s) i++;
  const a = p[i - 1]!, b = p[i]!;
  const seg = cum[i]! - cum[i - 1]!;
  const f = seg > 0 ? Math.min(1, Math.max(0, (s - cum[i - 1]!) / seg)) : 0;
  let h = heading(a, b);
  const J = Math.min(4, seg / 2);
  if (J > 0 && i > 1 && s - cum[i - 1]! < J) h = blend(heading(p[i - 2]!, a), h, 0.5 + 0.5 * (s - cum[i - 1]!) / J);
  else if (J > 0 && i < cum.length - 1 && cum[i]! - s < J) h = blend(h, heading(b, p[i + 1]!), 0.5 - 0.5 * (cum[i]! - s) / J);
  const x = a[0] + (b[0] - a[0]) * f, z = a[1] + (b[1] - a[1]) * f;
  return [x + Math.sin(h) * off, z + Math.cos(h) * off, h];
}

const blend = (a: number, b: number, t: number) => a + wrapPi(b - a) * t;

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

function deflection(a: Edge, b: Edge): number {
  return wrapPi(b.headingIn - a.headingOut);
}

function rightOf(main: Edge, o: Edge): boolean {
  const [x, z] = pointAt(o, Math.min(o.length, JUNCTION.fork));
  let best = Infinity, side = 0;
  for (let s = 0; s <= Math.min(main.length, JUNCTION.fork * 3); s += JUNCTION.step * 4) {
    const [mx, mz, h] = pointAt(main, s), d = Math.hypot(x - mx, z - mz);
    if (d < best) { best = d; side = (x - mx) * Math.sin(h) + (z - mz) * Math.cos(h); }
  }
  return side > 0;
}

export function turnBetween(a: Edge, b: Edge): Turn {
  if (a.through === b) return 'straight';
  const d = deflection(a, b);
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
  const branch = edge.branchLanes?.get(next.id);
  if (branch) return branch;
  if (edge.exits === EXIT[turn] || edge.length < JUNCTION.shortLink) return regular | (turn === 'left' ? bay : 0);
  if (!(edge.exits & EXIT.straight) && edge.lanes > 1) {
    const half = Math.ceil(edge.lanes / 2);
    if (turn === 'right') return (1 << half) - 1;
    if (turn === 'left') return (regular & ~((1 << (edge.lanes - half)) - 1)) | bay;
  }
  if (turn === 'left') return (1 << (edge.lanes - 1)) | bay;
  if (turn === 'right') return 1;
  return regular;
}
