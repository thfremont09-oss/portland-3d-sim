import { allowedLanes, conflicts, laneOffset, Network, pointAt, turnBetween, type Edge } from './network';
import { Router } from './router';
import { lightFor, shouldStop } from './signal';

export interface Trip { id: number; depart: number; route: number[]; speedFactor?: number }

export interface Finished { id: number; depart: number; arrive: number; dist: number; stopped: number; origin: number }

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
}

export const WAIT = { none: 0, clearing: -1, noRoom: -2 } as const;

export interface Crossing { id: number; node: number; from: number; to: number; lane: number; t: number }

interface Candidate { c: Car; from: Edge; to: Edge; lane: number; eta: number; committed: boolean; rank: number }

interface Reservation { from: Edge; to: Edge; lane: number; at: number }

export const CAR = { length: 4.5, minGap: 1.5, headway: 1.0, accel: 2.5, comfortDecel: 2.5, maxDecel: 9 };

export const YIELD = { lookahead: 60, gapCross: 4, gapMerge: 3, clear: 1.5, clearMerge: 0.8, commitDecel: 4 };

export const LANES = {
  duration: 2.5, politeness: 0.3, threshold: 0.2, safeDecel: 4, mandatorySafeDecel: 6,
  zone: 120, noWeave: 30, urge: 1, minGap: 1, waitAt: 25, giveUp: 20, everySteps: 5,
};

export const FRAME_STRIDE = 6;

export const SLOW = 0.5;

export const JAM = { teleport: 180, every: 25 };

export const MERGE = { zone: 150, minGap: 1, safeDecel: 4, urgentDecel: 8, courtesy: 0.5, courtesyAhead: 150 };

function idm(v: number, v0: number, gap: number, dv: number): number {
  const { accel, comfortDecel, minGap, headway, maxDecel } = CAR;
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
  readonly stats = new Map<number, EdgeStats>();
  teleports = 0;
  merges = 0;
  jammedOut = 0;
  crossings: Crossing[] | null = null;
  private steps = 0;
  private pending: Trip[] = [];
  private reservations = new Map<number, Reservation[]>();

  constructor(readonly net: Network, readonly dt = 0.2) {
    for (const e of net.edges.values()) {
      this.lanes.set(e.id, Array.from({ length: e.totalLanes }, () => []));
      this.stats.set(e.id, { meters: 0, delay: 0, out: 0, maxQueue: 0 });
    }
  }

  addTrips(trips: Trip[]) {
    for (const trip of trips) {
      if (trip.route.length === 0) throw new Error(`trip ${trip.id} has no route`);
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
    this.control();
    this.changeLanes();
    this.merge();
    this.accelerate();
    this.move();
    this.transfer();
    if (this.steps % JAM.every === 0) this.unjam();
    this.t += this.dt;
    this.steps++;
  }

  frame(ahead = 0): Float32Array {
    const out = new Float32Array(this.count * FRAME_STRIDE);
    let k = 0;
    for (const [id, lanes] of this.lanes) {
      const edge = this.net.edge(id);
      for (const list of lanes) {
        for (const c of list) {
          const s = Math.min(edge.length, c.s + c.v * ahead);
          const [x, z, h] = pointAt(edge, s);
          const to = laneOffset(edge, c.lane);
          const f = c.change > 0 ? Math.min(1, Math.max(0, c.change - ahead) / LANES.duration) : 0;
          const off = to + (laneOffset(edge, c.from) - to) * f;
          out[k++] = c.id;
          out[k++] = x + Math.sin(h) * off;
          out[k++] = z + Math.cos(h) * off;
          out[k++] = h;
          out[k++] = edge.base;
          out[k++] = edge.reversed ? edge.length - s : s;
        }
      }
    }
    return out;
  }

  place(id: number, routeIds: number[], idx: number, s: number, v: number, lane?: number, speedFactor = 1, room = CAR.length + CAR.minGap): boolean {
    if (this.byId.has(id)) return false;
    const route = routeIds.map((r) => this.net.edge(r));
    const edge = route[idx];
    if (!edge || s < 0 || s > edge.length) return false;
    const l = lane ?? this.laneOn(edge, route[idx + 1]);
    if (l < 0 || l >= edge.totalLanes || (l === edge.bayLane && s < edge.bayStart)) return false;
    const list = this.lanes.get(edge.id)![l]!;
    const i = this.slot(list, s);
    const ahead = list[i - 1], behind = list[i];
    if ((ahead && ahead.s - s < room) || (behind && s - behind.s < room)) return false;
    list.splice(i, 0, this.car(id, this.t, route, idx, l, s, Math.min(v, edge.speed * speedFactor), speedFactor));
    return true;
  }

  remove(id: number): Car | undefined {
    const c = this.byId.get(id);
    if (!c) return undefined;
    const list = this.lanes.get(c.route[c.idx]!.id)![c.lane]!;
    list.splice(list.indexOf(c), 1);
    this.byId.delete(id);
    this.count--;
    return c;
  }

  carryOver(from: Sim): { kept: number; rerouted: number; dropped: number } {
    const key = (e: Edge) => `${e.base}:${e.from}:${e.to}`;
    const now = new Map<string, Edge>();
    for (const e of this.net.edges.values()) now.set(key(e), e);
    const router = new Router(this.net);
    this.t = from.t;
    let kept = 0, rerouted = 0, dropped = 0;
    const cars = [...from.byId.values()].sort((a, b) => b.s - a.s);
    for (const c of cars) {
      const here = now.get(key(c.route[c.idx]!));
      if (!here) { dropped++; continue; }
      const rest = c.route.slice(c.idx + 1).map((e) => now.get(key(e)));
      let route: number[] | null = [here.id, ...rest.map((e) => e?.id ?? -1)];
      const intact = rest.every((e, i) => e && e.from === (i ? rest[i - 1]! : here).to);
      if (!intact) {
        const dest = c.route[c.route.length - 1]!.to;
        const tail = router.path(here.to, dest);
        route = tail ? [here.id, ...tail] : null;
      }
      if (!route) { dropped++; continue; }
      const lane = Math.min(c.lane, here.totalLanes - 1);
      const ok = this.place(c.id, route, 0, Math.min(c.s, here.length), c.v, lane === here.bayLane && c.s < here.bayStart ? 0 : lane, c.speedFactor, CAR.length);
      if (!ok) { dropped++; continue; }
      const car = this.byId.get(c.id)!;
      car.depart = c.depart;
      car.dist = c.dist;
      car.stopped = c.stopped;
      if (intact) kept++;
      else rerouted++;
    }
    return { kept, rerouted, dropped };
  }

  laneOn(edge: Edge, after?: Edge): number {
    const mask = allowedLanes(edge, after);
    const lanes = this.lanes.get(edge.id)!;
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

  private car(id: number, depart: number, route: Edge[], idx: number, lane: number, s: number, v: number, speedFactor: number): Car {
    const car: Car = {
      id, depart, route, idx, lane, s, v, a: 0, speedFactor,
      hold: false, yield: false, waitingFor: WAIT.none, stuck: 0, from: lane, change: 0, dist: 0, stopped: 0,
    };
    this.byId.set(id, car);
    this.count++;
    return car;
  }

  private slot(list: Car[], s: number): number {
    let i = 0;
    while (i < list.length && list[i]!.s >= s) i++;
    return i;
  }

  private spawn() {
    let i = 0;
    while (i < this.pending.length && this.pending[i]!.depart <= this.t) {
      const trip = this.pending[i]!;
      const route = trip.route.map((id) => this.net.edge(id));
      const first = route[0]!;
      const lane = this.laneOn(first, route[1]);
      const list = this.lanes.get(first.id)![lane]!;
      const rear = list[list.length - 1];
      if (rear && rear.s < CAR.length + CAR.minGap) { i++; continue; }
      const factor = trip.speedFactor ?? 1;
      list.push(this.car(trip.id, trip.depart, route, 0, lane, 0, rear ? Math.min(rear.v, first.speed * factor) : first.speed * factor, factor));
      this.pending.splice(i, 1);
    }
  }

  private stopsFor(c: Car, edge: Edge): boolean {
    return !!edge.signal && shouldStop(lightFor(edge.signal, edge.id, this.t), edge.length - c.s, c.v, CAR.comfortDecel);
  }

  private hasRoom(edge: Edge, after?: Edge): boolean {
    const target = this.lanes.get(edge.id)![this.laneOn(edge, after)]!;
    const rear = target[target.length - 1];
    return !rear || rear.s >= CAR.length + CAR.minGap;
  }

  private clash(aFrom: Edge, aTo: Edge, aLane: number, bFrom: Edge, bTo: Edge, bLane: number): boolean {
    if (aFrom.id === bFrom.id) return false;
    if (aTo.id === bTo.id) return aLane === bLane;
    return conflicts(aFrom, aTo, bFrom, bTo);
  }

  private reserve(from: Edge, to: Edge, lane: number, c: Car) {
    const list = this.reservations.get(from.to) ?? [];
    list.push({ from, to, lane, at: this.t });
    this.reservations.set(from.to, list);
    this.crossings?.push({ id: c.id, node: from.to, from: from.id, to: to.id, lane: c.lane, t: this.t });
  }

  private control() {
    for (const [node, ins] of this.net.into) {
      const cands: Candidate[] = [];
      for (const from of ins) {
        for (const list of this.lanes.get(from.id)!) {
          const c = list[0];
          if (!c) continue;
          c.yield = false;
          c.waitingFor = WAIT.none;
          if (c.idx === c.route.length - 1) continue;
          const dist = from.length - c.s;
          if (dist > YIELD.lookahead || this.stopsFor(c, from)) continue;
          const to = c.route[c.idx + 1]!;
          if (!this.hasRoom(to, c.route[c.idx + 2])) {
            if ((c.v * c.v) / (2 * YIELD.commitDecel) <= dist) { c.yield = true; c.waitingFor = WAIT.noRoom; }
            continue;
          }
          cands.push({
            c, from, to, lane: this.laneOn(to, c.route[c.idx + 2]), eta: dist / Math.max(c.v, 2),
            committed: (c.v * c.v) / (2 * YIELD.commitDecel) > dist,
            rank: from.priority * 2 + (turnBetween(from, to) === 'left' ? 0 : 1),
          });
        }
      }
      let held = this.reservations.get(node);
      if (held) {
        held = held.filter((r) => r.at + YIELD.clear > this.t);
        if (held.length) this.reservations.set(node, held);
        else { this.reservations.delete(node); held = undefined; }
      }
      if (cands.length < 2 && !held) continue;
      cands.sort((x, y) => Number(y.committed) - Number(x.committed) || y.rank - x.rank || x.eta - y.eta || x.c.id - y.c.id);
      cands.forEach((x, i) => {
        if (x.committed) return;
        if (held?.some((r) => (r.to.id !== x.to.id || r.at + YIELD.clearMerge > this.t) && this.clash(x.from, x.to, x.lane, r.from, r.to, r.lane))) {
          x.c.yield = true;
          x.c.waitingFor = WAIT.clearing;
          return;
        }
        const y = cands.slice(0, i).find((y) =>
          this.clash(x.from, x.to, x.lane, y.from, y.to, y.lane) &&
          y.eta < x.eta + (x.to.id === y.to.id ? YIELD.gapMerge : YIELD.gapCross));
        x.c.yield = !!y;
        if (y) x.c.waitingFor = y.c.id;
      });
    }
  }

  private changeLanes() {
    for (const [id, lanes] of this.lanes) {
      const edge = this.net.edge(id);
      if (edge.totalLanes < 2) continue;
      for (const list of lanes) {
        for (const c of [...list]) {
          if (c.change > 0 || c.s < 3) continue;
          const next = c.route[c.idx + 1];
          let mask = next ? allowedLanes(edge, next) : (1 << edge.lanes) - 1;
          if (edge.bayLane >= 0 && c.s >= edge.bayStart && mask & (1 << edge.bayLane)) mask = 1 << edge.bayLane;
          const dist = edge.length - c.s;
          const zone = Math.min(edge.length, LANES.zone);
          const here = lanesAway(c.lane, mask);
          const mandatory = here > 0 && dist < zone;
          if (!mandatory && (c.id + this.steps) % LANES.everySteps !== 0) continue;
          if (!mandatory && dist < LANES.noWeave) continue;
          let best = -1, bestGain = LANES.threshold;
          for (const d of [1, -1]) {
            const tl = c.lane + d;
            if (tl < 0 || tl >= edge.totalLanes) continue;
            if (tl === edge.bayLane && (c.s < edge.bayStart || !(mask & (1 << tl)))) continue;
            const away = lanesAway(tl, mask);
            if (dist < zone && away > here) continue;
            if (mandatory && away >= here) continue;
            const target = lanes[tl]!;
            const i = this.slot(target, c.s);
            const ahead = target[i - 1], behind = target[i];
            if (ahead && ahead.s - CAR.length - c.s < LANES.minGap) continue;
            if (behind && c.s - CAR.length - behind.s < LANES.minGap) continue;
            const v0 = edge.speed * c.speedFactor;
            const front = ahead ? undefined : this.gapAhead(c, edge, tl);
            const gained = ahead
              ? idm(c.v, v0, ahead.s - CAR.length - c.s, c.v - ahead.v)
              : idm(c.v, v0, front!.gap, front!.dv);
            let gain = gained - c.a;
            if (edge.merging && dist < MERGE.zone + MERGE.courtesyAhead) gain += tl === 0 ? -MERGE.courtesy : c.lane === 0 ? MERGE.courtesy : 0;
            if (behind) {
              const forced = idm(behind.v, edge.speed * behind.speedFactor, c.s - CAR.length - behind.s, behind.v - c.v);
              if (forced < -(mandatory ? LANES.mandatorySafeDecel : LANES.safeDecel)) continue;
              gain += LANES.politeness * (forced - behind.a);
            }
            if (mandatory) gain = Math.max(gain, 0) + LANES.urge * (2 - dist / zone);
            if (gain > bestGain) { bestGain = gain; best = tl; }
          }
          if (best < 0) continue;
          list.splice(list.indexOf(c), 1);
          const target = lanes[best]!;
          target.splice(this.slot(target, c.s), 0, c);
          c.from = c.lane;
          c.lane = best;
          c.change = LANES.duration;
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
          const v0 = (edge.mergeInto && edge.length - c.s <= MERGE.zone ? Math.max(edge.speed, edge.mergeInto.speed) : edge.speed) * c.speedFactor;
          const lead = list[i - 1];
          if (lead) {
            c.hold = false;
            c.a = idm(c.v, v0, lead.s - CAR.length - c.s, c.v - lead.v);
            return;
          }
          const { gap, dv, hold } = this.gapAhead(c, edge, c.lane);
          c.hold = hold;
          c.a = idm(c.v, v0, gap, dv);
        });
      }
    }
  }

  private gapAhead(c: Car, edge: Edge, lane: number): { gap: number; dv: number; hold: boolean } {
    if (c.idx === c.route.length - 1) return { gap: Infinity, dv: 0, hold: false };
    const dist = edge.length - c.s;
    const next = c.route[c.idx + 1]!;
    const wrongLane = !(allowedLanes(edge, next) & (1 << lane)) && dist < LANES.waitAt && c.stuck < LANES.giveUp;
    if (this.stopsFor(c, edge) || (lane === c.lane && c.yield) || wrongLane) return { gap: dist, dv: c.v, hold: true };
    const target = this.lanes.get(next.id)![this.laneOn(next, c.route[c.idx + 2])]!;
    const rear = target[target.length - 1];
    if (!rear) return { gap: Infinity, dv: 0, hold: false };
    return { gap: dist + rear.s - CAR.length, dv: c.v - rear.v, hold: false };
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
          if (lead && s > lead.s - CAR.length) { s = lead.s - CAR.length; c.v = Math.min(c.v, lead.v); }
          if (!lead && c.hold && s > edge.length) { s = edge.length; c.v = 0; }
          st.meters += s - c.s;
          c.dist += s - c.s;
          c.s = s;
          c.stuck = c.v < 0.2 ? c.stuck + dt : 0;
          c.change = Math.max(0, c.change - dt);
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
          if (s < CAR.length) continue;
          const safe = MERGE.safeDecel + (MERGE.urgentDecel - MERGE.safeDecel) * (1 - dist / MERGE.zone);
          const i = this.slot(target, s);
          const ahead = target[i - 1], behind = target[i];
          const v0 = main.speed * c.speedFactor;
          if (ahead) {
            const gap = ahead.s - CAR.length - s;
            if (gap < MERGE.minGap || idm(c.v, v0, gap, c.v - ahead.v) < -safe) continue;
          } else {
            const next = c.route[c.idx + 1]!;
            const rear = this.lanes.get(next.id)![this.laneOn(next, c.route[c.idx + 2])]!.at(-1);
            if (rear && idm(c.v, v0, main.length - s + rear.s - CAR.length, c.v - rear.v) < -safe) continue;
          }
          if (behind) {
            const gap = s - CAR.length - behind.s;
            if (gap < MERGE.minGap || idm(behind.v, main.speed * behind.speedFactor, gap, behind.v - c.v) < -safe) continue;
          }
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

  private unjam() {
    for (const [id, lanes] of this.lanes) {
      for (const list of lanes) {
        const c = list[0];
        if (!c || c.stuck < JAM.teleport || c.idx === c.route.length - 1) continue;
        list.shift();
        this.stats.get(id)!.out++;
        this.teleports++;
        let placed = false;
        for (let k = c.idx + 1; k < c.route.length && !placed; k++) {
          const e = c.route[k]!;
          const lane = this.laneOn(e, c.route[k + 1]);
          const target = this.lanes.get(e.id)![lane]!;
          const rear = target[target.length - 1];
          if (rear && rear.s < CAR.length + CAR.minGap) continue;
          Object.assign(c, { idx: k, lane, from: lane, s: 0, v: 0, a: 0, stuck: 0, change: 0, hold: false, yield: false, waitingFor: WAIT.none });
          target.push(c);
          placed = true;
        }
        if (!placed) {
          this.byId.delete(c.id);
          this.count--;
          this.jammedOut++;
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
          if (c.idx === c.route.length - 1) {
            list.shift();
            this.byId.delete(c.id);
            this.count--;
            this.stats.get(id)!.out++;
            this.finished.push({ id: c.id, depart: c.depart, arrive: this.t + this.dt, dist: c.dist, stopped: c.stopped, origin: c.route[0]!.base });
            continue;
          }
          const next = c.route[c.idx + 1]!;
          const lane = this.laneOn(next, c.route[c.idx + 2]);
          const target = this.lanes.get(next.id)![lane]!;
          const rear = target[target.length - 1];
          const s = c.s - edge.length;
          if (rear && rear.s - CAR.length < s) { c.s = edge.length; c.v = 0; this.blocked++; break; }
          list.shift();
          this.stats.get(id)!.out++;
          this.reserve(edge, next, lane, c);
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
