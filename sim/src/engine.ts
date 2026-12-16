import { conflicts, Network, pointAt, turnBetween, type Edge } from './network';
import { lightFor, shouldStop } from './signal';

export interface Trip { id: number; depart: number; route: number[] }

export interface Finished { id: number; depart: number; arrive: number }

export interface Car {
  id: number;
  depart: number;
  route: Edge[];
  idx: number;
  lane: number;
  s: number;
  v: number;
  a: number;
  hold: boolean;
  yield: boolean;
  waitingFor: number;
  stuck: number;
}

export const WAIT = { none: 0, clearing: -1, noRoom: -2 } as const;

export interface Crossing { id: number; node: number; from: number; to: number; t: number }

interface Candidate { c: Car; from: Edge; to: Edge; eta: number; committed: boolean; rank: number }

interface Reservation { from: Edge; to: Edge; until: number }

export const CAR = { length: 4.5, minGap: 2, headway: 1.2, accel: 1.5, comfortDecel: 2.5, maxDecel: 9 };

export const YIELD = { lookahead: 60, gapCross: 4, gapMerge: 3, clear: 1.5, commitDecel: 4 };

export const FRAME_STRIDE = 6;

function idm(v: number, v0: number, gap: number, dv: number): number {
  const { accel, comfortDecel, minGap, headway, maxDecel } = CAR;
  const free = 1 - (v / v0) ** 4;
  if (gap === Infinity) return accel * free;
  const desired = minGap + Math.max(0, v * headway + (v * dv) / (2 * Math.sqrt(accel * comfortDecel)));
  return Math.max(-maxDecel, accel * (free - (desired / Math.max(gap, 0.1)) ** 2));
}

export class Sim {
  t = 0;
  count = 0;
  readonly finished: Finished[] = [];
  readonly lanes = new Map<number, Car[][]>();
  readonly byId = new Map<number, Car>();
  crossings: Crossing[] | null = null;
  blocked = 0;
  private pending: Trip[] = [];
  private reservations = new Map<number, Reservation[]>();

  constructor(readonly net: Network, readonly dt = 0.2) {
    for (const e of net.edges.values()) this.lanes.set(e.id, Array.from({ length: e.lanes }, () => []));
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
    this.accelerate();
    this.move();
    this.transfer();
    this.t += this.dt;
  }

  frame(ahead = 0): Float32Array {
    const out = new Float32Array(this.count * FRAME_STRIDE);
    let k = 0;
    for (const [id, lanes] of this.lanes) {
      const edge = this.net.edge(id);
      const w = edge.laneWidth;
      const base = edge.oneway ? (edge.lanes * w) / 2 : 0;
      for (const list of lanes) {
        for (const c of list) {
          const s = Math.min(edge.length, c.s + c.v * ahead);
          const [x, z, h] = pointAt(edge, s);
          const off = (c.lane + 0.5) * w - base;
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

  place(id: number, routeIds: number[], idx: number, s: number, v: number): boolean {
    if (this.byId.has(id)) return false;
    const route = routeIds.map((r) => this.net.edge(r));
    const edge = route[idx];
    if (!edge || s < 0 || s > edge.length) return false;
    const lane = this.laneOn(edge, route[idx + 1]);
    const list = this.lanes.get(edge.id)![lane]!;
    let i = 0;
    while (i < list.length && list[i]!.s >= s) i++;
    const room = CAR.length + CAR.minGap;
    const ahead = list[i - 1], behind = list[i];
    if ((ahead && ahead.s - s < room) || (behind && s - behind.s < room)) return false;
    const car: Car = { id, depart: this.t, route, idx, lane, s, v: Math.min(v, edge.speed), a: 0, hold: false, yield: false, waitingFor: WAIT.none, stuck: 0 };
    list.splice(i, 0, car);
    this.byId.set(id, car);
    this.count++;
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

  laneOn(edge: Edge, after?: Edge): number {
    if (edge.lanes === 1) return 0;
    if (after) {
      const turn = turnBetween(edge, after);
      if (turn === 'left') return edge.lanes - 1;
      if (turn === 'right') return 0;
    }
    const lanes = this.lanes.get(edge.id)!;
    let best = 0;
    let room = -1;
    lanes.forEach((list, i) => {
      const r = list.length ? list[list.length - 1]!.s : Infinity;
      if (r > room) { room = r; best = i; }
    });
    return best;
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
      const car: Car = {
        id: trip.id, depart: trip.depart, route, idx: 0, lane, s: 0,
        v: rear ? Math.min(rear.v, first.speed) : first.speed, a: 0, hold: false, yield: false, waitingFor: WAIT.none, stuck: 0,
      };
      list.push(car);
      this.byId.set(car.id, car);
      this.count++;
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

  private reserve(from: Edge, to: Edge, id: number) {
    const list = this.reservations.get(from.to) ?? [];
    list.push({ from, to, until: this.t + YIELD.clear });
    this.reservations.set(from.to, list);
    this.crossings?.push({ id, node: from.to, from: from.id, to: to.id, t: this.t });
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
            c, from, to, eta: dist / Math.max(c.v, 2),
            committed: (c.v * c.v) / (2 * YIELD.commitDecel) > dist,
            rank: from.priority * 2 + (turnBetween(from, to) === 'left' ? 0 : 1),
          });
        }
      }
      let held = this.reservations.get(node);
      if (held) {
        held = held.filter((r) => r.until > this.t);
        if (held.length) this.reservations.set(node, held);
        else { this.reservations.delete(node); held = undefined; }
      }
      if (cands.length < 2 && !held) continue;
      cands.sort((x, y) => Number(y.committed) - Number(x.committed) || y.rank - x.rank || x.eta - y.eta || x.c.id - y.c.id);
      cands.forEach((x, i) => {
        if (x.committed) return;
        if (held?.some((r) => conflicts(x.from, x.to, r.from, r.to))) {
          x.c.yield = true;
          x.c.waitingFor = WAIT.clearing;
          return;
        }
        const y = cands.slice(0, i).find((y) =>
          conflicts(x.from, x.to, y.from, y.to) &&
          y.eta < x.eta + (x.to.id === y.to.id ? YIELD.gapMerge : YIELD.gapCross));
        x.c.yield = !!y;
        if (y) x.c.waitingFor = y.c.id;
      });
    }
  }

  private accelerate() {
    for (const [id, lanes] of this.lanes) {
      const edge = this.net.edge(id);
      for (const list of lanes) {
        list.forEach((c, i) => {
          c.hold = false;
          const lead = list[i - 1];
          if (lead) {
            c.a = idm(c.v, edge.speed, lead.s - CAR.length - c.s, c.v - lead.v);
            return;
          }
          const { gap, dv } = this.gapAhead(c, edge);
          c.a = idm(c.v, edge.speed, gap, dv);
        });
      }
    }
  }

  private gapAhead(c: Car, edge: Edge): { gap: number; dv: number } {
    if (c.idx === c.route.length - 1) return { gap: Infinity, dv: 0 };
    const dist = edge.length - c.s;
    if (this.stopsFor(c, edge)) {
      c.hold = true;
      return { gap: dist, dv: c.v };
    }
    if (c.yield) {
      c.hold = true;
      return { gap: dist, dv: c.v };
    }
    const next = c.route[c.idx + 1]!;
    const target = this.lanes.get(next.id)![this.laneOn(next, c.route[c.idx + 2])]!;
    const rear = target[target.length - 1];
    if (!rear) return { gap: Infinity, dv: 0 };
    return { gap: dist + rear.s - CAR.length, dv: c.v - rear.v };
  }

  private move() {
    const dt = this.dt;
    for (const [id, lanes] of this.lanes) {
      const edge = this.net.edge(id);
      for (const list of lanes) {
        let lead: Car | undefined;
        for (const c of list) {
          const v = Math.max(0, c.v + c.a * dt);
          let s = c.s + ((c.v + v) / 2) * dt;
          c.v = v;
          if (lead && s > lead.s - CAR.length) { s = lead.s - CAR.length; c.v = Math.min(c.v, lead.v); }
          if (!lead && c.hold && s > edge.length) { s = edge.length; c.v = 0; }
          c.s = s;
          c.stuck = c.v < 0.2 ? c.stuck + dt : 0;
          lead = c;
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
            this.finished.push({ id: c.id, depart: c.depart, arrive: this.t + this.dt });
            continue;
          }
          const next = c.route[c.idx + 1]!;
          const lane = this.laneOn(next, c.route[c.idx + 2]);
          const target = this.lanes.get(next.id)![lane]!;
          const rear = target[target.length - 1];
          const s = c.s - edge.length;
          if (rear && rear.s - CAR.length < s) { c.s = edge.length; c.v = 0; this.blocked++; break; }
          list.shift();
          this.reserve(edge, next, c.id);
          c.idx++;
          c.lane = lane;
          c.s = s;
          target.push(c);
        }
      }
    }
  }
}
