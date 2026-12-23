import { allowedLanes, heading, laneOffset, lanePoint, Network, pointAt, wrapPi, type BridgeSpec, type Edge, type Turn } from './network';
import { Router } from './router';
import { lightFor, shouldStop, type Light } from './signal';

export interface Trip { id: number; depart: number; route: number[]; speedFactor?: number }

export interface Finished { id: number; depart: number; arrive: number; dist: number; stopped: number; origin: number; kind: Kind }

export interface EdgeStats { meters: number; delay: number; out: number; maxQueue: number }

export interface Car {
  id: number;
  depart: number;
  route: Edge[];
  idx: number;
  lane: number;
  s: number;
  v: number;
  a: number;
  speedFactor: number;
  hold: boolean;
  yield: boolean;
  waitingFor: number;
  stuck: number;
  from: number;
  change: number;
  dist: number;
  stopped: number;
  bx: number;
  bz: number;
  blend: number;
  glide: number;
  room: number;
  signal: number;
  redStop: number;
  kind: Kind;
  stops: RouteStop[];
  next: number;
  dwell: number;
}

export interface Stop { edge: number; s: number; dwell: number }

export interface Scheduled { id?: number; kind: Kind; route: number[]; depart: number; stops?: Stop[] }

export interface RouteStop { edge?: Edge; s: number; dwell: number }

export interface SimEvent { type: 'depart' | 'stop' | 'leave' | 'arrive'; id: number; stop?: number; clock: number }

interface Due { id: number; kind: Kind; route: Edge[]; depart: number; due: number; stops: RouteStop[] }

const NO_STOPS: RouteStop[] = [];

export const WAIT = { none: 0, clearing: -1, noRoom: -2, walkers: -3 } as const;

export interface Crossing { id: number; node: number; from: number; to: number; lane: number; t: number }

interface Candidate { c: Car; conn: Edge; eta: number; committed: boolean; rank: number }

export interface Vehicle { length: number; minGap: number; headway: number; accel: number; comfortDecel: number; maxDecel: number; jam: number }

export type Kind = 'car' | 'bus' | 'truck';

export const KINDS: Record<Kind, Vehicle> = {
  car: { length: 4.5, minGap: 1.5, headway: 1.0, accel: 2.5, comfortDecel: 2.5, maxDecel: 9, jam: 0.5 },
  bus: { length: 12, minGap: 1.5, headway: 1.0, accel: 0.9144, comfortDecel: 0.6096, maxDecel: 7, jam: 0.5 },
  truck: { length: 7.1, minGap: 1.5, headway: 1.0, accel: 1.3, comfortDecel: 4, maxDecel: 7, jam: 0.5 },
};

export const CAR = KINDS.car;

export const KIND_CODE: Record<Kind, number> = { car: 0, bus: 1, truck: 2 };

const kindOf = (c: Car) => KINDS[c.kind];
const lengthOf = (c: Car) => KINDS[c.kind].length;

export const YIELD = { lookahead: 60, gapCross: 4, gapMerge: 3, commitDecel: 4, clearance: 1, zipperWait: 1, zipperSpeed: 5, foresee: 1.5 };

export const RED = { line: 3, still: 0.3, forget: 10 };

export const WALKERS = { patience: 12, clear: 1, react: 0.7, decel: 2, creep: 2, link: 16 };

export const LANES = {
  duration: 2.5, politeness: 0.3, threshold: 0.2, safeDecel: 4, mandatorySafeDecel: 6,
  zone: 120, zoneSeconds: 15, aheadSeconds: 30, letIn: 25, letInDecel: 3, letInSpeed: 8, missAhead: 2, noWeave: 30, urge: 1, minGap: 1, waitAt: 25, giveUp: 20, everySteps: 5,
};

export const FRAME_STRIDE = 6;

export const MARK_STRIDE = 5;

export interface Block { id: number; edge: number; lane: number; s0: number; s1: number }

export const WORK = { spacing: 4, taper: 12, stop: 0.5 };

export const SLOW = 0.5;

export const JAM = { detour: 60, giveUp: 900, every: 25 };

export const TURN = { anticipate: 80 };

export const DAY = 86400;

export const STOP = { reach: 0.5, look: 250, firstId: 16_777_215 };

const ease = (u: number) => u * u * (3 - 2 * u);
const slope = (u: number) => (u > 0 && u < 1 ? 6 * u * (1 - u) : 0);

export const BEND = { near: 6, kink: 0.15 };
export const MERGE = { zone: 150, minGap: 1, safeDecel: 4, urgentDecel: 8, courtesy: 0.5, courtesyAhead: 150, maxSideways: 20, blend: 2, sideSpeed: 2, seek: 3, coopDecel: 2, coopAhead: 40, coopMinSpeed: 2, zipperAt: 5 };

export function gateLight(bridge: BridgeSpec, clock: number): Light {
  for (const o of bridge.openings) {
    const r = (((clock - o.at + bridge.warn) % DAY) + DAY) % DAY;
    if (r < bridge.warn) return 'yellow';
    if (r < bridge.warn + o.duration) return 'red';
  }
  return 'green';
}

function idm(k: Vehicle, v: number, v0: number, gap: number, dv: number): number {
  const { accel, comfortDecel, minGap, headway, maxDecel } = k;
  const free = 1 - (v / v0) ** 4;
  if (gap === Infinity) return accel * free;
  const desired = minGap + Math.max(0, v * headway + (v * dv) / (2 * Math.sqrt(accel * comfortDecel)));
  return Math.max(-maxDecel, accel * (free - (desired / Math.max(gap, 0.1)) ** 2));
}

function lanesAway(lane: number, mask: number): number {
  let best = Infinity;
  for (let l = 0; l < 31; l++) if (mask & (1 << l)) best = Math.min(best, Math.abs(l - lane));
  return best;
}

export class Sim {
  t = 0;
  count = 0;
  blocked = 0;
  laneChanges = 0;
  readonly finished: Finished[] = [];
  readonly lanes = new Map<number, Car[][]>();
  readonly byId = new Map<number, Car>();
  readonly work = new Map<number, Block>();
  private blocksOn = new Map<number, Block[]>();
  private leaving = new Map<number, Car[]>();
  private kinked = new Map<number, boolean>();
  private speed0 = new Map<number, number>();
  private blockSeq = 1;
  readonly stats = new Map<number, EdgeStats>();
  detours = 0;
  missed = 0;
  lost = 0;
  merges = 0;
  gaveUp = 0;
  crossings: Crossing[] | null = null;
  readonly events: SimEvent[] = [];
  onStop?: (vehicle: Car, stopIndex: number, clock: number) => number;
  private steps = 0;
  private pending: Trip[] = [];
  private time = 0;
  private timetable: Due[] = [];
  private timed = new Set<Car>();
  private nextId = STOP.firstId;
  private routerCache?: Router;
  private ramps = new Map<number, Edge[]>();

  constructor(readonly net: Network, readonly dt = 0.2) {
    for (const e of net.edges.values()) if (e.mergeInto) this.ramps.set(e.mergeInto.id, [...(this.ramps.get(e.mergeInto.id) ?? []), e]);
    for (const e of net.edges.values()) {
      this.lanes.set(e.id, Array.from({ length: e.totalLanes }, () => []));
      this.stats.set(e.id, { meters: 0, delay: 0, out: 0, maxQueue: 0 });
    }
  }

  addTrips(trips: Trip[]) {
    for (const trip of trips) {
      if (trip.route.length === 0) throw new Error(`trip ${trip.id} has no route`);
      if (trip.route.some((id) => this.net.edge(id).busOnly)) throw new Error(`trip ${trip.id} uses a bus-only street`);
      for (let i = 1; i < trip.route.length; i++) {
        if (this.net.edge(trip.route[i - 1]!).to !== this.net.edge(trip.route[i]!).from) {
          throw new Error(`trip ${trip.id} route is not connected at position ${i}`);
        }
      }
    }
    this.pending.push(...trips);
    this.pending.sort((a, b) => a.depart - b.depart);
  }

  run(seconds: number) {
    const end = this.t + seconds - 1e-9;
    while (this.t < end) this.step();
  }

  step() {
    this.spawn();
    this.serve();
    this.control();
    this.changeLanes();
    this.merge();
    this.accelerate();
    this.move();
    this.transfer();
    if (this.steps % JAM.every === 0) this.detour();
    this.t += this.dt;
    this.time += this.dt;
    if (this.time >= DAY) this.time -= DAY;
    this.steps++;
  }

  get clock(): number {
    return this.time;
  }

  setClock(seconds: number) {
    this.time = ((seconds % DAY) + DAY) % DAY;
    for (const p of this.timetable) if (p.due > this.t) p.due = this.dueAt(p.depart);
    this.timetable.sort((a, b) => a.due - b.due);
  }

  schedule(entries: Scheduled[]): number[] {
    const ids: number[] = [];
    for (const x of entries) {
      const { route, stops } = this.prepare(x, ids.length);
      const id = x.id ?? this.nextId--;
      ids.push(id);
      this.timetable.push({ id, kind: x.kind, route, depart: x.depart, due: this.dueAt(x.depart), stops });
    }
    this.timetable.sort((a, b) => a.due - b.due);
    return ids;
  }

  enter(x: Scheduled & { id: number }, idx: number, s: number, v = 0): boolean {
    const { stops } = this.prepare(x, x.id);
    if (!this.place(x.id, x.route, idx, s, v, undefined, 1, x.kind)) return false;
    const c = this.byId.get(x.id)!;
    c.stops = stops;
    this.timed.add(c);
    this.events.push({ type: 'depart', id: c.id, clock: this.time });
    return true;
  }

  unschedule(ids: Iterable<number>) {
    const drop = new Set(ids);
    this.timetable = this.timetable.filter((p) => !drop.has(p.id));
    for (const id of drop) this.remove(id);
  }

  private prepare(x: Scheduled, n: number): { route: Edge[]; stops: RouteStop[] } {
    const name = `scheduled vehicle ${x.id ?? n}`;
    if (x.route.length === 0) throw new Error(`${name} has no route`);
    const route = x.route.map((id) => this.net.edge(id));
    for (let i = 1; i < route.length; i++) if (route[i - 1]!.to !== route[i]!.from) throw new Error(`${name} route is not connected at position ${i}`);
    const stops = (x.stops ?? []).map((p, i) => {
      const edge = this.net.edge(p.edge);
      if (!route.includes(edge)) throw new Error(`${name} stop ${i} is not on its route`);
      return { edge, s: Math.max(0, Math.min(p.s, edge.length - STOP.reach)), dwell: p.dwell };
    });
    return { route, stops };
  }

  private dueAt(depart: number): number {
    return this.t + ((((depart - this.time) % DAY) + DAY) % DAY);
  }

  frame(ahead = 0): Float32Array {
    const out = new Float32Array(this.count * FRAME_STRIDE);
    let k = 0;
    for (const [id, lanes] of this.lanes) {
      const edge = this.net.edge(id);
      for (const list of lanes) {
        for (const c of list) {
          const s = Math.min(edge.length, c.s + c.v * ahead);
          const to = laneOffset(edge, c.lane), shift = laneOffset(edge, c.from) - to;
          const u = c.change > 0 ? Math.min(1, Math.max(0, c.change - ahead) / LANES.duration) : 0;
          const [x, z, lh] = edge.connector ? pointAt(edge, s) : lanePoint(edge, s, to + shift * ease(u));
          const w = c.blend > 0 ? Math.min(1, Math.max(0, c.blend - ahead) / c.glide) : 0, b = ease(w);
          const gx = -c.bx * slope(w) / c.glide, gz = -c.bz * slope(w) / c.glide;
          const side = -shift * slope(u) / LANES.duration + gx * Math.sin(lh) + gz * Math.cos(lh);
          const h = lh - Math.atan2(side, Math.max(c.v, 2));
          const host = edge.connector?.from ?? edge;
          const along = edge.connector ? host.length : s;
          out[k++] = c.id;
          out[k++] = x + c.bx * b;
          out[k++] = z + c.bz * b;
          out[k++] = h;
          out[k++] = host.base;
          out[k++] = host.reversed ? host.fullLength - host.trimStart - along : host.trimStart + along;
        }
      }
    }
    return out;
  }

  kinds(): Uint8Array {
    const out = new Uint8Array(this.count);
    let k = 0;
    for (const lanes of this.lanes.values()) for (const list of lanes) for (const c of list) out[k++] = KIND_CODE[c.kind];
    return out;
  }

  place(id: number, routeIds: number[], idx: number, s: number, v: number, lane?: number, speedFactor = 1, kind: Kind = 'car', gap = KINDS[kind].minGap): boolean {
    if (this.byId.has(id)) return false;
    const route = routeIds.map((r) => this.net.edge(r));
    const edge = route[idx];
    if (!edge || s < 0 || s > edge.length || (kind !== 'bus' && route.some((e) => e.busOnly))) return false;
    const l = lane ?? this.laneOn(edge, route[idx + 1]);
    if (l < 0 || l >= edge.totalLanes || (l === edge.bayLane && s < edge.bayStart)) return false;
    const list = this.lanesOf(edge)[l]!;
    const i = this.slot(list, s);
    const ahead = list[i - 1], behind = list[i];
    if ((ahead && ahead.s - s < lengthOf(ahead) + gap) || (behind && s - behind.s < KINDS[kind].length + gap) || (gap > 0 && this.crowded(edge, l, s, KINDS[kind].length))) return false;
    list.splice(i, 0, this.car(id, this.t, route, idx, l, s, Math.min(v, edge.speed * speedFactor), speedFactor, kind));
    return true;
  }

  private crowded(edge: Edge, lane: number, s: number, length: number): boolean {
    const reach = length + KINDS.bus.length;
    const near = (node: number) => {
      const [x, z] = lanePoint(edge, s, laneOffset(edge, lane));
      for (const k of this.net.junctions.get(node) ?? []) {
        for (const c of this.lanes.get(k.id)?.[0] ?? []) {
          const [cx, cz] = pointAt(k, c.s);
          if (Math.hypot(cx - x, cz - z) < length + lengthOf(c)) return true;
        }
      }
      return false;
    };
    return (s < reach && near(edge.from)) || (edge.length - s < reach && near(edge.to));
  }

  remove(id: number): Car | undefined {
    const c = this.byId.get(id);
    if (!c) return undefined;
    const list = this.lanesOf(c.route[c.idx]!)[c.lane]!;
    list.splice(list.indexOf(c), 1);
    this.byId.delete(id);
    this.held.delete(id);
    this.timed.delete(c);
    this.count--;
    return c;
  }

  block(edgeId: number, lane: number, s0: number, s1: number): number {
    const e = this.net.edge(edgeId), id = this.blockSeq++;
    const b = { id, edge: edgeId, lane, s0: Math.max(0, Math.min(s0, s1)), s1: Math.min(e.length, Math.max(s0, s1)) };
    this.work.set(id, b);
    this.blocksOn.set(edgeId, [...(this.blocksOn.get(edgeId) ?? []), b]);
    return id;
  }

  unblock(id: number) {
    const b = this.work.get(id);
    if (!b) return;
    this.work.delete(id);
    const rest = this.blocksOn.get(b.edge)!.filter((x) => x !== b);
    if (rest.length) this.blocksOn.set(b.edge, rest);
    else this.blocksOn.delete(b.edge);
  }

  setSpeed(edgeId: number, speed?: number) {
    const e = this.net.edge(edgeId);
    if (!this.speed0.has(edgeId)) this.speed0.set(edgeId, e.speed);
    e.speed = speed ?? this.speed0.get(edgeId)!;
  }

  marks(): Float32Array {
    const out: number[] = [];
    for (const b of this.work.values()) {
      const e = this.net.edge(b.edge), off = laneOffset(e, b.lane), half = e.laneWidth / 2;
      const inner = b.lane === e.totalLanes - 1 && b.lane > 0 ? half : -half;
      const put = (s: number, o: number) => {
        const [x, z, h] = lanePoint(e, s, o);
        out.push(x, z, h, e.base, e.reversed ? e.fullLength - e.trimStart - s : e.trimStart + s);
      };
      const taper = Math.min(WORK.taper, b.s0), n = Math.max(1, Math.round(taper / WORK.spacing));
      for (let i = 0; i < n; i++) put(b.s0 - taper * (1 - i / n), off - inner + 2 * inner * (i / n));
      for (let s = b.s0; s <= b.s1 + 0.01; s += WORK.spacing) put(s, off + inner);
    }
    return Float32Array.from(out);
  }

  private blockAhead(edge: Edge, lane: number, s: number): Block | undefined {
    let best: Block | undefined;
    for (const b of this.blocksOn.get(edge.id) ?? []) if (b.lane === lane && b.s0 > s - 1 && (!best || b.s0 < best.s0)) best = b;
    return best;
  }

  private blockedLanes(edge: Edge, s: number, look: number, length: number): number {
    let m = 0;
    for (const b of this.blocksOn.get(edge.id) ?? []) if (b.s1 + length >= s && b.s0 <= s + look) m |= 1 << b.lane;
    return m;
  }

  private obstacle(c: Car, edge: Edge, v0: number) {
    const b = this.blockAhead(edge, c.lane, c.s);
    if (!b) return;
    const gap = b.s0 - c.s;
    c.a = Math.min(c.a, idm(kindOf(c), c.v, v0, Math.max(0.1, gap), c.v));
    c.room = Math.min(c.room, Math.max(0, gap - WORK.stop));
  }

  carryOver(from: Sim): { kept: number; rerouted: number; dropped: number } {
    const key = (e: Edge) => `${e.base}:${e.from}:${e.to}`;
    const now = new Map<string, Edge>();
    for (const e of this.net.edges.values()) if (!e.connector) now.set(key(e), e);
    const router = new Router(this.net);
    this.t = from.t;
    this.time = from.time;
    this.onStop ??= from.onStop;
    this.events.push(...from.events);
    let kept = 0, rerouted = 0, dropped = 0;
    const cars = [...from.byId.values()].sort((a, b) => b.s - a.s);
    for (const c of cars) {
      const onBox = !!c.route[c.idx]!.connector;
      const streets = c.route.slice(c.idx + (onBox ? 1 : 0)).filter((e) => !e.connector);
      const here = now.get(key(streets[0]!));
      if (!here) { dropped++; continue; }
      const rest = streets.slice(1).map((e) => now.get(key(e)));
      let route: number[] | null = [here.id, ...rest.map((e) => e?.id ?? -1)];
      const intact = rest.every((e, i) => e && e.from === (i ? rest[i - 1]! : here).to);
      if (!intact) {
        const dest = c.route[c.route.length - 1]!.to;
        const tail = router.closest(here.to, dest);
        route = tail ? [here.id, ...tail] : null;
      }
      if (!route) { dropped++; continue; }
      const k = onBox ? c.route[c.idx]!.connector! : undefined;
      const prior = k && now.get(key(k.from));
      if (k && prior) route = [this.net.connector(prior, k.srcLane, here).id, ...route];
      const lane = k ? (prior ? 0 : k.dstLane) : Math.min(c.lane, here.totalLanes - 1);
      const ok = this.place(c.id, route, 0, k ? (prior ? Math.min(c.s, this.net.edge(route[0]!).length) : 0) : Math.min(c.s, here.length), c.v, lane === here.bayLane && c.s < here.bayStart ? 0 : lane, c.speedFactor, c.kind, 0);
      if (!ok) { dropped++; continue; }
      const car = this.byId.get(c.id)!;
      car.depart = c.depart;
      car.dist = c.dist;
      car.stopped = c.stopped;
      if (from.timed.has(c)) {
        car.stops = this.remap(c.stops, now, key);
        car.next = c.next;
        car.dwell = c.dwell;
        this.timed.add(car);
      }
      if (intact) kept++;
      else rerouted++;
    }
    for (const p of from.timetable) {
      const r = p.route.map((e) => now.get(key(e)));
      let route = r.every((e, i) => e && (!i || r[i - 1]!.to === e.from)) ? (r as Edge[]) : null;
      if (!route && r[0]) {
        const tail = router.closest(r[0].to, p.route[p.route.length - 1]!.to);
        route = tail && [r[0], ...tail.map((id) => this.net.edge(id))];
      }
      if (route) this.timetable.push({ ...p, route, stops: this.remap(p.stops, now, key) });
    }
    this.nextId = Math.min(this.nextId, from.nextId);
    return { kept, rerouted, dropped };
  }

  private remap(stops: RouteStop[], now: Map<string, Edge>, key: (e: Edge) => string): RouteStop[] {
    return stops.map((p) => {
      const edge = p.edge && now.get(key(p.edge));
      return { ...p, edge, s: edge ? Math.max(0, Math.min(p.s, edge.length - STOP.reach)) : p.s };
    });
  }

  laneOn(edge: Edge, after?: Edge): number {
    const mask = allowedLanes(edge, after);
    const lanes = this.lanesOf(edge);
    let best = 0;
    let room = -1;
    for (let i = 0; i < edge.lanes; i++) {
      if (!(mask & (1 << i))) continue;
      const list = lanes[i]!;
      const r = list.length ? list[list.length - 1]!.s : Infinity;
      if (r > room) { room = r; best = i; }
    }
    return best;
  }

  private car(id: number, depart: number, route: Edge[], idx: number, lane: number, s: number, v: number, speedFactor: number, kind: Kind = 'car'): Car {
    const car: Car = {
      id, depart, route, idx, lane, s, v, a: 0, speedFactor,
      hold: false, yield: false, waitingFor: WAIT.none, stuck: 0, from: lane, change: 0, dist: 0, stopped: 0, bx: 0, bz: 0, blend: 0, glide: 1, room: Infinity, signal: -1, redStop: -1, kind, stops: NO_STOPS, next: 0, dwell: 0,
    };
    this.byId.set(id, car);
    this.count++;
    return car;
  }

  private findLeaving() {
    this.leaving.clear();
    for (const c of this.byId.values()) if (c.change > 0 && c.from !== c.lane) this.leaver(c.route[c.idx]!.id, c);
  }

  private leaver(id: number, c: Car) {
    const list = this.leaving.get(id);
    if (list) list.push(c); else this.leaving.set(id, [c]);
  }

  private crossing(id: number, lane: number, c: Car): boolean {
    const out = this.leaving.get(id);
    if (!out) return false;
    for (const x of out) {
      if (x === c || x.change <= 0 || x.from !== lane) continue;
      if ((x.s > c.s ? x.s - lengthOf(x) - c.s : c.s - lengthOf(c) - x.s) < LANES.minGap) return true;
    }
    return false;
  }

  private gapTo(edge: Edge, c: Car, lead: Car): number {
    const gap = lead.s - lengthOf(lead) - c.s;
    if (gap >= BEND.near || !this.kinks(edge)) return gap;
    const off = edge.connector ? 0 : laneOffset(edge, c.lane), [x0, z0] = lanePoint(edge, c.s, off), [x1, z1] = lanePoint(edge, lead.s, off);
    return Math.min(gap, Math.hypot(x1 - x0, z1 - z0) - lengthOf(lead));
  }

  private kinks(edge: Edge): boolean {
    let k = this.kinked.get(edge.id);
    if (k === undefined) {
      const p = edge.points;
      k = false;
      for (let i = 2; i < p.length && !k; i++) k = Math.abs(wrapPi(heading(p[i - 1]!, p[i]!) - heading(p[i - 2]!, p[i - 1]!))) > BEND.kink;
      this.kinked.set(edge.id, k);
    }
    return k;
  }

  private aside(c: Car, edge: Edge, v0: number) {
    const out = this.leaving.get(edge.id);
    if (out) {
      let x: Car | undefined;
      for (const y of out) if (y !== c && y.change > 0 && y.from === c.lane && y.s > c.s && (!x || y.s < x.s)) x = y;
      if (x) this.brakeFor(c, x, v0);
    }
    if (c.change > 0 && c.from !== c.lane) {
      const old = this.lanes.get(edge.id)![c.from], y = old?.[this.slot(old, c.s) - 1];
      if (y && y !== c) this.brakeFor(c, y, v0);
    }
  }

  private brakeFor(c: Car, x: Car, v0: number) {
    c.a = Math.min(c.a, idm(kindOf(c), c.v, v0, x.s - lengthOf(x) - c.s, c.v - x.v));
  }



  private slot(list: Car[], s: number): number {
    let i = 0;
    while (i < list.length && list[i]!.s >= s) i++;
    return i;
  }

  private spawn() {
    const waiting = new Set<Edge>();
    for (let i = 0; i < this.timetable.length && this.timetable[i]!.due <= this.t;) {
      const p = this.timetable[i]!, first = p.route[0]!, k = KINDS[p.kind];
      const lane = this.laneOn(first, p.route[1]);
      const list = this.lanesOf(first)[lane]!;
      const rear = list[list.length - 1];
      if (waiting.has(first) || this.raised(first) || this.byId.has(p.id) || (rear && rear.s < lengthOf(rear) + k.minGap) || this.arriving(first, lane, k.length)) { waiting.add(first); i++; continue; }
      const c = this.car(p.id, this.t, p.route, 0, lane, 0, rear ? Math.min(rear.v, first.speed) : first.speed, 1, p.kind);
      c.stops = p.stops;
      list.push(c);
      this.timed.add(c);
      this.timetable.splice(i, 1);
      this.events.push({ type: 'depart', id: c.id, clock: this.time });
    }
    let i = 0;
    while (i < this.pending.length && this.pending[i]!.depart <= this.t) {
      const trip = this.pending[i]!;
      const route = trip.route.map((id) => this.net.edge(id));
      const first = route[0]!;
      const lane = this.laneOn(first, route[1]);
      const list = this.lanes.get(first.id)![lane]!;
      const rear = list[list.length - 1];
      if (this.raised(first) || (rear && rear.s < lengthOf(rear) + CAR.minGap) || this.arriving(first, lane, CAR.length)) { i++; continue; }
      const factor = trip.speedFactor ?? 1;
      list.push(this.car(trip.id, trip.depart, route, 0, lane, 0, rear ? Math.min(rear.v, first.speed * factor) : first.speed * factor, factor));
      this.pending.splice(i, 1);
    }
  }

  private serve() {
    for (const c of this.timed) {
      if (c.dwell > 0) {
        c.dwell -= this.dt;
        if (c.dwell <= 1e-9) this.leave(c);
        continue;
      }
      if (this.nextStop(c) !== c.idx || c.v > Math.min(SLOW, kindOf(c).comfortDecel * this.dt) || c.stops[c.next]!.s - c.s > STOP.reach) continue;
      this.events.push({ type: 'stop', id: c.id, stop: c.next, clock: this.time });
      c.dwell = this.onStop ? this.onStop(c, c.next, this.time) : c.stops[c.next]!.dwell;
      if (!(c.dwell > 0)) this.leave(c);
    }
  }

  private leave(c: Car) {
    c.dwell = 0;
    this.events.push({ type: 'leave', id: c.id, stop: c.next, clock: this.time });
    c.next++;
  }

  private nextStop(c: Car): number {
    for (; c.next < c.stops.length; c.next++) {
      const p = c.stops[c.next]!;
      if (!p.edge) continue;
      if (c.route[c.idx] === p.edge && c.s <= p.s + STOP.reach) return c.idx;
      const j = c.route.indexOf(p.edge, c.idx + 1);
      if (j >= 0) return j;
    }
    return -1;
  }

  private halt(c: Car) {
    if (c.dwell > 0) { c.a = Math.min(c.a, 0); c.room = 0; return; }
    const j = this.nextStop(c);
    if (j < 0) return;
    let d = c.stops[c.next]!.s - c.s;
    for (let i = c.idx; i < j; i++) d += c.route[i]!.length;
    const k = kindOf(c), v2 = c.v * c.v;
    if (d > Math.max(STOP.look, v2 / k.comfortDecel)) return;
    if (v2 / (2 * Math.max(d - c.v * this.dt, 0.01)) >= k.comfortDecel) c.a = Math.min(c.a, -Math.min(k.maxDecel, v2 / (2 * Math.max(d, 0.01))));
    if (j === c.idx) c.room = Math.min(c.room, Math.max(0, d));
  }

  private arriving(edge: Edge, lane: number, length: number): boolean {
    for (const k of this.net.junctions.get(edge.from) ?? []) {
      if (k.connector!.to === edge && k.connector!.dstLane === lane && this.lanes.get(k.id)?.[0]?.length) return true;
    }
    for (const from of this.net.into.get(edge.from) ?? []) {
      for (const list of this.lanes.get(from.id)!) {
        const c = list[0];
        if (c && from.length - c.s < length + kindOf(c).minGap + kindOf(c).jam && c.route[c.idx + 1] === edge) return true;
      }
    }
    return false;
  }

  private stopsFor(c: Car, edge: Edge): boolean {
    const dist = edge.length - c.s, decel = kindOf(c).comfortDecel;
    return (!!edge.signal && shouldStop(lightFor(edge.signal, edge.id, this.t, this.turnOf(c, edge) === 'left'), dist, c.v, decel) && !this.onRed(c, edge)) || (!!edge.gate && shouldStop(gateLight(edge.gate, this.time), dist, c.v, decel));
  }

  private turnOf(c: Car, edge: Edge): Turn | undefined {
    const next = c.route[c.idx + 1];
    return c.route[c.idx] === edge && next && !next.connector && allowedLanes(edge, next) & (1 << c.lane) ? this.net.connector(edge, c.lane, next).connector!.turn : undefined;
  }

  private onRed(c: Car, edge: Edge): boolean {
    const dist = edge.length - c.s;
    if (dist > RED.forget) c.redStop = -1;
    if (!edge.signal!.rightOnRed || c.lane !== 0 || dist > RED.forget || lightFor(edge.signal!, edge.id, this.t) !== 'red') return false;
    if (dist < RED.line && c.v < RED.still) c.redStop = edge.id;
    return c.redStop === edge.id && this.turnOf(c, edge) === 'right';
  }

  private raised(edge: Edge): boolean {
    return !!edge.landing && gateLight(edge.landing, this.time) === 'red';
  }

  private lanesOf(e: Edge): Car[][] {
    let l = this.lanes.get(e.id);
    if (!l) {
      l = Array.from({ length: e.totalLanes }, () => []);
      this.lanes.set(e.id, l);
      this.stats.set(e.id, { meters: 0, delay: 0, out: 0, maxQueue: 0 });
    }
    return l;
  }

  private router(): Router {
    return (this.routerCache ??= new Router(this.net));
  }

  crosswalks = new Map<number, Set<number>>();
  private held = new Map<number, number>();

  mayCross(node: number, base: number): boolean {
    for (const k of this.occupied(node)) if (k.connector!.from.base === base || k.connector!.to.base === base) return false;
    for (const to of this.net.out.get(node) ?? []) {
      if (to.base === base && this.lanes.get(to.id)!.some((list) => list.length && list.at(-1)!.s - lengthOf(list.at(-1)!) < WALKERS.clear)) return false;
    }
    return !(this.net.into.get(node) ?? []).some((from) => this.coming(from, from, base, 0));
  }

  private coming(on: Edge, last: Edge, base: number, beyond: number): boolean {
    for (const list of this.lanes.get(on.id)!) for (const c of list) {
      const dist = on.length - c.s + beyond;
      if (dist > YIELD.lookahead) break;
      const at = c.route.indexOf(last, c.idx), to = c.route[at + 1];
      if (at < 0 || at > c.idx + 2 || !to || (last.base !== base && to.base !== base)) continue;
      if (c.v > 0.3 && c.v * WALKERS.react + (c.v * c.v) / (2 * WALKERS.decel) > dist) return true;
      if (this.t - (this.held.get(c.id) ?? this.t) > WALKERS.patience) return true;
    }
    if (on !== last || on.length > WALKERS.link) return false;
    return [...(this.net.into.get(on.from) ?? []), ...this.occupied(on.from)].some((e) => this.coming(e, last, base, on.length));
  }

  private walkersAhead(c: Car, from: Edge, to: Edge, node: number): boolean {
    let a = from, b: Edge | undefined = to, n = node;
    for (let k = c.idx + 2; b; k++) {
      const on = this.crosswalks.get(n);
      if (on && (on.has(a.base) || on.has(b.base))) return true;
      if (b.length > WALKERS.link) return false;
      a = b; n = b.to; b = c.route[k];
    }
    return false;
  }

  private occupied(node: number): Edge[] {
    return (this.net.junctions.get(node) ?? []).filter((k) => this.lanes.get(k.id)?.[0]?.length);
  }

  private roomAfter(conn: Edge, box: Edge[], c: Car): boolean {
    const { to, dstLane } = conn.connector!;
    const rear = this.lanesOf(to)[dstLane]!.at(-1);
    let space = rear ? rear.s - lengthOf(rear) + rear.v * YIELD.foresee : to.length;
    for (const k of box) {
      if (k.connector!.to !== to || k.connector!.dstLane !== dstLane) continue;
      let used = 0;
      for (const x of this.lanes.get(k.id)![0]!) used += lengthOf(x) + kindOf(x).minGap;
      space -= used;
    }
    return space >= Math.min(lengthOf(c) + kindOf(c).minGap, to.length);
  }

  private blocks(k: Edge, conn: Edge): boolean {
    if (k === conn) return false;
    const f = this.net.foe(k, conn);
    if (!f) return false;
    const last = this.lanes.get(k.id)![0]!.at(-1);
    return !!last && last.s - lengthOf(last) < f.outA + YIELD.clearance;
  }

  private control() {
    for (const [node, ins] of this.net.into) {
      const cands: Candidate[] = [];
      let box: Edge[] | undefined;
      for (const from of ins) {
        for (const list of this.lanes.get(from.id)!) {
          const c = list[0];
          if (!c) continue;
          c.yield = false;
          c.waitingFor = WAIT.none;
          if (c.idx === c.route.length - 1) continue;
          if (c.next < c.stops.length && (c.dwell > 0 || this.nextStop(c) === c.idx)) continue;
          const dist = from.length - c.s;
          if (dist > YIELD.lookahead || this.stopsFor(c, from)) continue;
          let to = c.route[c.idx + 1]!;
          if (!(allowedLanes(from, to) & (1 << c.lane))) {
            if (dist < Math.max(LANES.waitAt, c.v * LANES.missAhead) && this.reroute(c, from)) { this.missed++; to = c.route[c.idx + 1]!; }
            else if (c.stuck < LANES.giveUp) continue;
          }
          const conn = this.net.connector(from, c.lane, to);
          box ??= this.occupied(node);
          if (!this.roomAfter(conn, box, c)) { c.yield = true; c.waitingFor = WAIT.noRoom; continue; }
          const committed = (c.v * c.v) / (2 * YIELD.commitDecel) > dist;
          if (this.crosswalks.size && !(committed && c.v > WALKERS.creep) && this.walkersAhead(c, from, to, node)) { c.yield = true; c.waitingFor = WAIT.walkers; if (!this.held.has(c.id)) this.held.set(c.id, this.t); continue; }
          this.held.delete(c.id);
          cands.push({
            c, conn, eta: dist / Math.max(c.v, 2),
            committed,
            rank: this.onRed(c, from) ? -1 : from.priority * 2 + (conn.connector!.turn === 'left' ? 0 : 1),
          });
        }
      }
      if (!cands.length) continue;
      for (const x of cands) {
        if (x.c.stuck < YIELD.zipperWait || x.rank < 0) continue;
        const rivals = cands.filter((y) => y !== x && this.net.foe(x.conn, y.conn));
        if (rivals.length && rivals.every((y) => this.net.foe(x.conn, y.conn)!.merge && (y.c.v < YIELD.zipperSpeed || !y.committed) && y.c.stuck < x.c.stuck)) x.rank = Infinity;
      }
      cands.sort((x, y) => Number(y.committed) - Number(x.committed) || y.rank - x.rank || x.eta - y.eta || x.c.id - y.c.id);
      const granted: Candidate[] = [], claims: Candidate[] = [];
      for (const x of cands) {
        if (box!.some((k) => this.blocks(k, x.conn))) {
          x.c.yield = true;
          x.c.waitingFor = WAIT.clearing;
          if (x.rank === Infinity) claims.push(x);
          continue;
        }
        const z = x.committed ? undefined : claims.find((z) => this.net.foe(x.conn, z.conn));
        if (z) { x.c.yield = true; x.c.waitingFor = z.c.id; continue; }
        const y = granted.find((y) => {
          const f = this.net.foe(x.conn, y.conn);
          return f && y.eta < x.eta + (f.merge ? YIELD.gapMerge : YIELD.gapCross);
        });
        if (y) { x.c.yield = true; x.c.waitingFor = y.c.id; continue; }
        granted.push(x);
      }
    }
  }

  private laterLanes(c: Car, edge: Edge, dist: number): { mask: number; dist: number } | undefined {
    const look = Math.max(LANES.zone, edge.speed * LANES.aheadSeconds), all = (1 << edge.lanes) - 1;
    for (let j = c.idx + 1; dist < look && j < c.route.length - 1; j++) {
      const f = c.route[j]!, g = c.route[j + 1]!;
      if (f.connector) continue;
      const regular = (1 << f.lanes) - 1, m = allowedLanes(f, g) & regular;
      if (m && m !== regular) {
        let k = 0;
        if (m & 1) { while (m & (1 << k)) k++; return { mask: (1 << Math.min(k, edge.lanes)) - 1, dist }; }
        for (let b = m; b; b &= b - 1) k++;
        return { mask: all & ~((1 << Math.max(0, edge.lanes - k)) - 1), dist };
      }
      dist += f.length;
    }
    return undefined;
  }

  private changeLanes() {
    this.findLeaving();
    for (const [id, lanes] of this.lanes) {
      const edge = this.net.edge(id);
      if (edge.totalLanes < 2) continue;
      for (const list of lanes) {
        for (const c of [...list]) {
          if (c.change > 0 || c.s < 3 || c.dwell > 0) continue;
          const next = c.route[c.idx + 1];
          let mask = next ? allowedLanes(edge, next) : (1 << edge.lanes) - 1;
          if (edge.bayLane >= 0 && c.s >= edge.bayStart && mask & (1 << edge.bayLane)) mask = 1 << edge.bayLane;
          let dist = edge.length - c.s;
          let zone = Math.min(edge.length, Math.max(LANES.zone, edge.speed * LANES.zoneSeconds));
          const look = Math.max(LANES.zone, edge.speed * LANES.zoneSeconds);
          const blocked = this.blocksOn.has(edge.id) ? this.blockedLanes(edge, c.s, look, lengthOf(c)) : 0;
          if (blocked) {
            const free = ((1 << edge.totalLanes) - 1) & ~blocked, b = blocked & (1 << c.lane) ? this.blockAhead(edge, c.lane, c.s) : undefined;
            if (b && free) { mask = mask & free || free; dist = b.s0 - c.s; zone = look; }
            else if (mask & free) mask &= free;
          }
          const stop = c.next < c.stops.length && this.nextStop(c) === c.idx;
          if (stop) { mask = 1; dist = c.stops[c.next]!.s - c.s; }
          else if (!lanesAway(c.lane, mask)) {
            const later = this.laterLanes(c, edge, dist);
            if (later && later.mask & mask) { mask &= later.mask; dist = later.dist; zone = Math.max(LANES.zone, edge.speed * LANES.zoneSeconds); }
          }
          const here = lanesAway(c.lane, mask);
          const mandatory = here > 0 && dist < zone;
          if (!mandatory) c.signal = -1;
          if (!mandatory && (c.id + this.steps) % LANES.everySteps !== 0) continue;
          if (!mandatory && dist < LANES.noWeave) continue;
          let best = -1, bestGain = LANES.threshold;
          for (const d of [1, -1]) {
            const tl = c.lane + d;
            if (tl < 0 || tl >= edge.totalLanes || blocked & (1 << tl)) continue;
            if (tl === edge.bayLane && (c.s < edge.bayStart || !(mask & (1 << tl)))) continue;
            const away = lanesAway(tl, mask);
            if (dist < zone && away > here) continue;
            if (mandatory && away >= here) continue;
            const target = lanes[tl]!;
            const i = this.slot(target, c.s);
            const ahead = target[i - 1], behind = target[i];
            if (ahead && ahead.s - lengthOf(ahead) - c.s < LANES.minGap) continue;
            if (behind && c.s - lengthOf(c) - behind.s < LANES.minGap) continue;
            if (this.crossing(id, tl, c)) continue;
            const v0 = edge.speed * c.speedFactor;
            const front = ahead ? undefined : this.gapAhead(c, edge, tl);
            const gained = ahead
              ? idm(kindOf(c), c.v, v0, ahead.s - lengthOf(ahead) - c.s, c.v - ahead.v)
              : idm(kindOf(c), c.v, v0, front!.gap, front!.dv);
            let gain = gained - c.a;
            if (edge.merging && dist < MERGE.zone + MERGE.courtesyAhead) gain += tl === 0 ? -MERGE.courtesy : c.lane === 0 ? MERGE.courtesy : 0;
            if (behind) {
              const forced = idm(kindOf(behind), behind.v, edge.speed * behind.speedFactor, c.s - lengthOf(c) - behind.s, behind.v - c.v);
              if (forced < -(mandatory ? LANES.mandatorySafeDecel : LANES.safeDecel)) continue;
              gain += LANES.politeness * (forced - behind.a);
            }
            if (mandatory) gain = Math.max(gain, 0) + LANES.urge * (2 - dist / zone);
            if (gain > bestGain) { bestGain = gain; best = tl; }
          }
          if (best < 0) {
            if (mandatory) c.signal = c.lane + (mask & ((1 << c.lane) - 1) ? -1 : 1);
            continue;
          }
          c.signal = -1;
          list.splice(list.indexOf(c), 1);
          const target = lanes[best]!;
          target.splice(this.slot(target, c.s), 0, c);
          c.from = c.lane;
          c.lane = best;
          c.change = LANES.duration;
          this.leaver(id, c);
          this.laneChanges++;
        }
      }
    }
  }

  private accelerate() {
    for (const [id, lanes] of this.lanes) {
      const edge = this.net.edge(id);
      for (const list of lanes) {
        list.forEach((c, i) => {
          let v0 = (edge.mergeInto && edge.length - c.s <= MERGE.zone ? Math.max(edge.speed, edge.mergeInto.speed) : edge.speed) * c.speedFactor;
          if (edge.mergeInto && edge.length - c.s <= MERGE.zone) {
            const along = edge.mergeInto.length - (edge.length - c.s);
            let ahead: Car | undefined, behind: Car | undefined;
            for (const x of this.lanesOf(edge.mergeInto)[0]!) {
              if (x.s >= along) ahead = x;
              else { behind = x; break; }
            }
            const room = ahead ? ahead.s - lengthOf(ahead) - along : Infinity, back = behind ? along - lengthOf(c) - behind.s : Infinity;
            if (ahead && room < back) v0 = Math.max(1, Math.min(v0, ahead.v - MERGE.seek));
            else if (ahead) v0 = Math.max(1, Math.min(v0, ahead.v + MERGE.seek));
          }
          const lead = list[i - 1];
          const coop = Math.min((c.lane === 0 && edge.merging ? this.cooperate(c, edge, v0) : 0) || Infinity, this.letIn(c, edge, v0) || Infinity);
          if (lead) {
            c.hold = false;
            c.room = Infinity;
            c.a = Math.min(idm(kindOf(c), c.v, v0, this.gapTo(edge, c, lead), c.v - lead.v), coop);
            this.aside(c, edge, v0);
            if (this.blocksOn.has(edge.id)) this.obstacle(c, edge, v0);
            if (c.next < c.stops.length) this.halt(c);
            return;
          }
          const { gap, dv, hold } = this.gapAhead(c, edge, c.lane);
          c.hold = hold;
          c.room = hold ? gap : gap - kindOf(c).jam;
          c.a = Math.min(idm(kindOf(c), c.v, v0, gap, dv), coop);
          const dist = edge.length - c.s;
          if (c.idx < c.route.length - 1 && dist < TURN.anticipate) {
            const next = c.route[c.idx + 1]!, vt = (edge.connector ? next.speed : this.net.connector(edge, c.lane, next).speed) * c.speedFactor;
            if (c.v > vt) c.a = Math.min(c.a, Math.max(-kindOf(c).maxDecel, (vt * vt - c.v * c.v) / (2 * Math.max(dist, 1))));
          }
          this.aside(c, edge, v0);
          if (this.blocksOn.has(edge.id)) this.obstacle(c, edge, v0);
          if (c.next < c.stops.length) this.halt(c);
        });
      }
    }
  }

  private letIn(c: Car, edge: Edge, v0: number): number {
    if (edge.connector || c.signal >= 0 || c.v > LANES.letInSpeed) return 0;
    const lanes = this.lanes.get(edge.id)!;
    let x: Car | undefined;
    for (const d of [-1, 1]) {
      for (const y of lanes[c.lane + d] ?? []) {
        if (y.s <= c.s + 0.5) break;
        if (y.signal === c.lane && y.s < c.s + LANES.letIn && !(y.hold && y.s - lengthOf(y) < c.s) && (!x || y.s < x.s)) x = y;
      }
    }
    return x ? Math.max(-LANES.letInDecel, idm(kindOf(c), c.v, v0, x.s - lengthOf(x) - c.s, c.v - x.v)) : 0;
  }

  private cooperate(c: Car, edge: Edge, v0: number): number {
    let a = 0;
    for (const ramp of this.ramps.get(edge.id) ?? []) {
      for (const list of this.lanesOf(ramp)) {
        for (const r of list) {
          const dist = ramp.length - r.s;
          if (dist > MERGE.zone) break;
          const along = edge.length - dist;
          const zipper = dist < MERGE.zipperAt && r.stuck >= YIELD.zipperWait && c.v < YIELD.zipperSpeed;
          if ((r.v < MERGE.coopMinSpeed && !zipper) || r.waitingFor === c.id || along <= c.s + lengthOf(r) || along > c.s + MERGE.coopAhead) continue;
          const want = Math.max(-MERGE.coopDecel, idm(kindOf(c), c.v, v0, along - lengthOf(r) - c.s, c.v - r.v));
          a = a ? Math.min(a, want) : want;
        }
      }
    }
    return a;
  }

  private rearOf(edge: Edge, lane: number): Car | undefined {
    let rear = this.lanesOf(edge)[lane]!.at(-1);
    for (const x of this.leaving.get(edge.id) ?? []) if (x.change > 0 && x.from === lane && (!rear || x.s < rear.s)) rear = x;
    return rear;
  }

  private gapAhead(c: Car, edge: Edge, lane: number): { gap: number; dv: number; hold: boolean } {
    const dist = edge.length - c.s;
    if (c.idx === c.route.length - 1) return edge.gate && this.stopsFor(c, edge) ? { gap: dist, dv: c.v, hold: true } : { gap: Infinity, dv: 0, hold: false };
    const next = c.route[c.idx + 1]!;
    if (edge.connector) {
      const rear = this.rearOf(next, edge.connector.dstLane);
      return rear ? { gap: dist + rear.s - lengthOf(rear), dv: c.v - rear.v, hold: false } : { gap: Infinity, dv: 0, hold: false };
    }
    const wrongLane = !(allowedLanes(edge, next) & (1 << lane)) && dist < LANES.waitAt && c.stuck < LANES.giveUp;
    const k = wrongLane ? undefined : this.net.connector(edge, lane, next);
    const inBox = k && this.lanesOf(k)[0]!.at(-1);
    if (this.stopsFor(c, edge) || (lane === c.lane && c.yield) || wrongLane) return { gap: inBox ? Math.min(dist, dist + inBox.s - lengthOf(inBox)) : dist, dv: c.v, hold: true };
    if (inBox) return { gap: dist + inBox.s - lengthOf(inBox), dv: c.v - inBox.v, hold: false };
    const rear = this.rearOf(next, k!.connector!.dstLane);
    if (!rear) return { gap: Infinity, dv: 0, hold: false };
    return { gap: dist + k!.length + rear.s - lengthOf(rear), dv: c.v - rear.v, hold: false };
  }

  private move() {
    const dt = this.dt;
    for (const [id, lanes] of this.lanes) {
      const edge = this.net.edge(id);
      const st = this.stats.get(id)!;
      for (const list of lanes) {
        let lead: Car | undefined;
        let queue = 0;
        for (const c of list) {
          const v = Math.max(0, c.v + c.a * dt);
          let s = c.s + ((c.v + v) / 2) * dt;
          c.v = v;
          const byLead = lead ? lead.s - lengthOf(lead) - kindOf(c).jam : Infinity, byRoom = c.s + c.room;
          if (s > Math.min(byLead, byRoom)) {
            s = Math.max(c.s, Math.min(byLead, byRoom));
            c.v = byLead <= byRoom ? Math.min(c.v, lead!.v) : Math.min(c.v, (s - c.s) / dt);
          }
          st.meters += s - c.s;
          c.dist += s - c.s;
          c.s = s;
          c.stuck = c.v < 0.2 && c.dwell <= 0 ? c.stuck + dt : 0;
          c.change = Math.max(0, c.change - dt);
          c.blend = Math.max(0, c.blend - dt);
          if (c.v < SLOW) { c.stopped += dt; st.delay += dt; queue++; }
          lead = c;
        }
        if (queue > st.maxQueue) st.maxQueue = queue;
      }
    }
  }

  private merge() {
    for (const [id, lanes] of this.lanes) {
      const ramp = this.net.edge(id), main = ramp.mergeInto;
      if (!main) continue;
      const target = this.lanes.get(main.id)![0]!;
      for (const list of lanes) {
        for (const c of [...list]) {
          const dist = ramp.length - c.s;
          if (dist > MERGE.zone) break;
          if (c.route[c.idx + 1]?.from !== ramp.to) continue;
          const s = main.length - dist;
          if (s < lengthOf(c)) continue;
          const safe = MERGE.safeDecel + (MERGE.urgentDecel - MERGE.safeDecel) * (1 - dist / MERGE.zone);
          const i = this.slot(target, s);
          const ahead = target[i - 1], behind = target[i];
          const v0 = main.speed * c.speedFactor;
          if (ahead) {
            const gap = ahead.s - lengthOf(ahead) - s;
            if (gap < MERGE.minGap || idm(kindOf(c), c.v, v0, gap, c.v - ahead.v) < -safe) continue;
          } else {
            const next = c.route[c.idx + 1]!;
            const rear = this.lanesOf(next)[this.laneOn(next, c.route[c.idx + 2])]!.at(-1);
            if (rear && idm(kindOf(c), c.v, v0, main.length - s + rear.s - lengthOf(rear), c.v - rear.v) < -safe) continue;
          }
          if (behind) {
            const gap = s - lengthOf(c) - behind.s;
            if (gap < MERGE.minGap || idm(kindOf(behind), behind.v, main.speed * behind.speedFactor, gap, behind.v - c.v) < -safe) continue;
          }
          const [ox, oz] = lanePoint(ramp, c.s, laneOffset(ramp, c.lane));
          const [nx, nz] = lanePoint(main, s, laneOffset(main, 0));
          if (Math.hypot(ox - nx, oz - nz) > MERGE.maxSideways) continue;
          c.bx = ox - nx;
          c.bz = oz - nz;
          c.blend = c.glide = Math.max(MERGE.blend, Math.hypot(c.bx, c.bz) / MERGE.sideSpeed);
          list.splice(list.indexOf(c), 1);
          target.splice(i, 0, c);
          this.stats.get(id)!.out++;
          c.route = [...c.route.slice(0, c.idx + 1), main, ...c.route.slice(c.idx + 1)];
          c.idx++;
          Object.assign(c, { s, lane: 0, from: 0, change: 0, stuck: 0, hold: false, yield: false, waitingFor: WAIT.none });
          this.merges++;
        }
      }
    }
  }

  private reroute(c: Car, from: Edge, box?: Edge[], away = false): boolean {
    const dest = c.route[c.route.length - 1]!.to, planned = c.route[c.idx + 1]!;
    const router = this.router();
    let best: Edge[] | undefined, cost = Infinity;
    for (const o of this.net.out.get(from.to) ?? []) {
      if (o === planned || o.base === from.base || (o.busOnly && c.kind !== 'bus') || !(allowedLanes(from, o) & (1 << c.lane))) continue;
      if (box && !this.roomAfter(this.net.connector(from, c.lane, o), box, c)) continue;
      const path = o.to === dest ? [] : away ? router.exit(o.to) : router.path(o.to, dest);
      if (!path) continue;
      const edges = path.map((id) => this.net.edge(id));
      const total = edges.reduce((t, e) => t + router.cost(e), router.cost(o));
      if (total < cost) { cost = total; best = [o, ...edges]; }
    }
    if (!best) return false;
    c.route = [...c.route.slice(0, c.idx + 1), ...best];
    return true;
  }

  private detour() {
    for (const [node, ins] of this.net.into) {
      let box: Edge[] | undefined;
      for (const from of ins) {
        for (const list of this.lanes.get(from.id)!) {
          const c = list[0];
          if (!c || c.stuck < JAM.detour || c.idx === c.route.length - 1) continue;
          if (c.stuck >= JAM.giveUp) { this.remove(c.id); this.gaveUp++; continue; }
          if (c.waitingFor !== WAIT.noRoom) continue;
          box ??= this.occupied(node);
          if (!this.reroute(c, from, box)) {
            if (!this.reroute(c, from, box, true)) continue;
            this.lost++;
          }
          c.stuck = 0;
          c.waitingFor = WAIT.none;
          this.detours++;
        }
      }
    }
  }

  private transfer() {
    for (const [id, lanes] of this.lanes) {
      const edge = this.net.edge(id);
      for (const list of lanes) {
        while (list.length && list[0]!.s >= edge.length) {
          const c = list[0]!;
          if (c.hold && !edge.connector) { c.s = edge.length; c.v = 0; break; }
          if (c.idx === c.route.length - 1) {
            list.shift();
            this.byId.delete(c.id);
            this.count--;
            this.stats.get(id)!.out++;
            this.finished.push({ id: c.id, depart: c.depart, arrive: this.t + this.dt, dist: c.dist, stopped: c.stopped, origin: c.route[0]!.base, kind: c.kind });
            if (this.timed.delete(c)) this.events.push({ type: 'arrive', id: c.id, clock: (this.time + this.dt) % DAY });
            continue;
          }
          const next = c.route[c.idx + 1]!;
          const into = edge.connector ? next : this.net.connector(edge, c.lane, next);
          const lane = edge.connector ? edge.connector.dstLane : 0;
          const target = this.lanesOf(into)[lane]!;
          const rear = target[target.length - 1];
          const s = c.s - edge.length;
          let free = rear ? rear.s - lengthOf(rear) : Infinity;
          if (!rear && into.connector) {
            const out = this.lanesOf(next)[into.connector.dstLane]!.at(-1);
            if (out) free = into.length + out.s - lengthOf(out);
          }
          if (free - s < kindOf(c).jam) { c.s = edge.length; c.v = 0; this.blocked++; break; }
          list.shift();
          this.stats.get(id)!.out++;
          if (!edge.connector) {
            c.route.splice(c.idx + 1, 0, into);
            this.crossings?.push({ id: c.id, node: edge.to, from: edge.id, to: next.id, lane: c.lane, t: this.t });
          }
          c.idx++;
          c.lane = lane;
          c.from = lane;
          c.change = 0;
          c.s = s;
          target.push(c);
        }
      }
    }
  }
}
