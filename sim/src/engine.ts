import { LANE_WIDTH, Network, pointAt, turnBetween, type Edge } from './network';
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
}

export const CAR = { length: 4.5, minGap: 2, headway: 1.2, accel: 1.5, comfortDecel: 2.5, maxDecel: 9 };

export const FRAME_STRIDE = 5;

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
  private pending: Trip[] = [];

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
    this.accelerate();
    this.move();
    this.transfer();
    this.t += this.dt;
  }

  frame(): Float32Array {
    const out = new Float32Array(this.count * FRAME_STRIDE);
    let k = 0;
    for (const [id, lanes] of this.lanes) {
      const edge = this.net.edge(id);
      const base = edge.oneway ? (edge.lanes * LANE_WIDTH) / 2 : 0;
      for (const list of lanes) {
        for (const c of list) {
          const [x, z, h] = pointAt(edge, c.s);
          const off = (c.lane + 0.5) * LANE_WIDTH - base;
          out[k++] = c.id;
          out[k++] = x + Math.sin(h) * off;
          out[k++] = z + Math.cos(h) * off;
          out[k++] = h;
          out[k++] = edge.base;
        }
      }
    }
    return out;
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
      list.push({
        id: trip.id, depart: trip.depart, route, idx: 0, lane, s: 0,
        v: rear ? Math.min(rear.v, first.speed) : first.speed, a: 0, hold: false,
      });
      this.count++;
      this.pending.splice(i, 1);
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
    if (edge.signal && shouldStop(lightFor(edge.signal, edge.id, this.t), dist, c.v, CAR.comfortDecel)) {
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
            this.count--;
            this.finished.push({ id: c.id, depart: c.depart, arrive: this.t + this.dt });
            continue;
          }
          const next = c.route[c.idx + 1]!;
          const lane = this.laneOn(next, c.route[c.idx + 2]);
          const target = this.lanes.get(next.id)![lane]!;
          const rear = target[target.length - 1];
          const s = c.s - edge.length;
          if (rear && rear.s - CAR.length < s) { c.s = edge.length; c.v = 0; break; }
          list.shift();
          c.idx++;
          c.lane = lane;
          c.s = s;
          target.push(c);
        }
      }
    }
  }
}
