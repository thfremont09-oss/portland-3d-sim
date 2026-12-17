import { DAY, STOP, type Car, type Scheduled, type Sim } from './engine';
import { busResults, type BusLog, type BusResults } from './metrics';
import { pointAt, type Edge, type EdgeSpec, type Network, type NetworkSpec, type Point } from './network';
import type { Person } from './population';
import { edgeAlong } from './twin';

export interface TransitFile {
  version: number;
  routes: { id: string; s: string; l: string; c: string; m: string }[];
  stops: { id: string; n: string; e: number; d: number; s: number }[];
  patterns: { r: number; dir: number; st: number[]; pi: number[]; e: number[]; d: number[]; gi: number; go: number }[];
  trips: [number, number, number, number, number[]][];
  stats: { wrongWayEdges?: number[] };
  sources?: Record<string, string>;
}

export type ServiceDay = 'weekday' | 'saturday' | 'sunday';

export const SERVICE: Record<ServiceDay, number> = { weekday: 1, saturday: 2, sunday: 4 };

export const BUS = { seats: 37, capacity: 74, door: 4, board: 3.5, alight: 2.1, standee: 0.5, walk: 400, wait: 3600, lead: 30, firstId: 16_000_000 };

export const RIDERS = { year2019: 2_100_000, share: 0.64, weekdays: 260, saturdays: 52, sundays: 52, seed: 11 };

export interface Line { pattern: number; name: string; route: number[]; edges: Edge[]; cum: number[]; at: { idx: number; s: number }[]; stops: number[]; gi: number; go: number }

export interface Run { trip: number; line: Line; times: number[]; tin: number; tout: number; start: number; end: number; want: Map<number, number[]>; boards: number[] }

interface Bus { run: Run; served: number[]; onboard: Map<number, number>; load: number; left: number }

export interface Placed { scheduled: number; placed: number; missed: number }

const head = (p: Point[]) => Math.atan2(p[p.length - 1]![1] - p[p.length - 2]![1], p[p.length - 1]![0] - p[p.length - 2]![0]);

export function busLanes(spec: NetworkSpec, bases: number[]): NetworkSpec {
  const edges = [...spec.edges];
  const signals = spec.signals.map((s) => ({ ...s, phases: s.phases.map((p) => ({ ...p, green: [...p.green] })) }));
  let id = edges.reduce((m, e) => Math.max(m, e.id), 0) + 1;
  for (const base of bases) {
    const same = edges.filter((e) => e.base === base);
    if (same.length !== 1) continue;
    const { bay: _, ...e } = same[0]!;
    edges[edges.indexOf(same[0]!)] = { ...same[0]!, oneway: false };
    const bus: EdgeSpec = { ...e, id: id++, from: e.to, to: e.from, points: [...e.points].reverse(), lanes: 1, oneway: false, reversed: !e.reversed, busOnly: true };
    edges.push(bus);
    const sig = signals.find((s) => s.node === bus.to);
    const near = edges.filter((x) => x.to === bus.to && x !== bus).sort((a, b) => Math.cos(head(b.points) - head(bus.points)) - Math.cos(head(a.points) - head(bus.points)))[0];
    if (sig && near) for (const ph of sig.phases) if (ph.green.includes(near.id)) ph.green.push(bus.id);
  }
  return { ...spec, edges, signals };
}

const wrap = (t: number) => ((((t + DAY / 2) % DAY) + DAY) % DAY) - DAY / 2;

function random(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export class Transit {
  readonly lines: (Line | null)[];
  readonly unroutable: number[] = [];
  readonly perRun: number;
  unassigned = 0;
  log: BusLog = Transit.empty();
  private days = new Map<ServiceDay, Run[]>();
  private live = new Map<number, Bus>();
  private sim?: Sim;
  private chained?: Sim['onStop'];
  private where: Point[];
  private people: Person[];
  private gates: number[];

  constructor(readonly file: TransitFile, readonly net: Network, opts: { people?: Person[]; gates?: number[]; perRun?: number } = {}) {
    this.people = opts.people ?? [];
    this.gates = opts.gates ?? [];
    const street = new Map<string, Edge>();
    for (const e of net.edges.values()) if (!e.connector) street.set(`${e.base}:${e.reversed ? 1 : 0}`, e);
    this.where = file.stops.map((p) => {
      const e = street.get(`${p.e}:${p.s}`);
      return e ? (pointAt(e, Math.max(0, Math.min(edgeAlong(e, p.d), e.length))).slice(0, 2) as Point) : [NaN, NaN];
    });
    this.lines = file.patterns.map((p, i) => {
      const edges = p.e.map((b, k) => street.get(`${b}:${p.d[k]}`));
      if (edges.some((e, k) => !e || (k > 0 && edges[k - 1]!.to !== e.from))) { this.unroutable.push(i); return null; }
      const route = edges as Edge[], cum = [0];
      for (const e of route) cum.push(cum[cum.length - 1]! + e.length);
      const at = p.pi.map((k, j) => ({ idx: k, s: Math.max(0, Math.min(edgeAlong(route[k]!, file.stops[p.st[j]!]!.d), route[k]!.length - STOP.reach)) }));
      const r = file.routes[p.r]!;
      return { pattern: i, name: `${r.s}:${p.dir}`, route: route.map((e) => e.id), edges: route, cum, at, stops: p.st, gi: p.gi, go: p.go };
    });
    const count = (m: number) => file.trips.filter((t) => t[1] & m && this.lines[t[0]]).length;
    this.perRun = opts.perRun ?? (RIDERS.year2019 * RIDERS.share) / (RIDERS.weekdays * count(SERVICE.weekday) + RIDERS.saturdays * count(SERVICE.saturday) + RIDERS.sundays * count(SERVICE.sunday));
  }

  static empty(): BusLog {
    return { departures: [], dwell: [], boarded: 0, left: 0, peak: 0, peakLine: '', buses: 0 };
  }

  runs(day: ServiceDay): Run[] {
    const hit = this.days.get(day);
    if (hit) return hit;
    const runs: Run[] = [];
    this.file.trips.forEach(([p, mask, tin, tout, times], trip) => {
      const line = this.lines[p];
      if (!line || !(mask & SERVICE[day])) return;
      const first = line.edges[0]!, last = times.length - 1;
      const start = line.gi >= 0 ? tin : times[0]! - (line.cum[line.at[0]!.idx]! + line.at[0]!.s) / first.speed - BUS.lead;
      runs.push({ trip, line, times, tin, tout, start, end: line.go >= 0 ? tout : times[last]!, want: new Map(), boards: [] });
    });
    this.assign(runs, day);
    this.days.set(day, runs);
    return runs;
  }

  private assign(runs: Run[], day: ServiceDay) {
    const nodes = new Map(this.net.spec.nodes.map((n) => [n.id, n]));
    const gate = new Set(this.gates);
    const entries = [...new Set(runs.map((r) => r.line.gi).filter((g) => g >= 0))], exits = [...new Set(runs.map((r) => r.line.go).filter((g) => g >= 0))];
    const nearest = (node: number, list: number[]) => {
      const a = nodes.get(node)!;
      return list.reduce((b, g) => (Math.hypot(nodes.get(g)!.x - a.x, nodes.get(g)!.z - a.z) < Math.hypot(nodes.get(b)!.x - a.x, nodes.get(b)!.z - a.z) ? g : b), list[0] ?? -1);
    };
    const near = new Map<number, Set<number>>();
    const around = (node: number) => {
      let s = near.get(node);
      if (!s) {
        const a = nodes.get(node)!;
        s = new Set(this.where.flatMap(([x, z], i) => (Math.hypot(x - a.x, z - a.z) <= BUS.walk ? [i] : [])));
        near.set(node, s);
      }
      return s;
    };
    let legs = 0;
    this.unassigned = 0;
    if (day === 'weekday') {
      for (const p of this.people) {
        if (p.mode !== 'transit') continue;
        for (const [t, from, to] of [[p.am, p.home, p.work], [p.pm, p.work, p.home]] as const) {
          const gin = gate.has(from) ? nearest(from, entries) : -1, gout = gate.has(to) ? nearest(to, exits) : -1;
          const O = gin < 0 ? around(from) : undefined, D = gout < 0 ? around(to) : undefined;
          let best: { run: Run; b: number; a: number; ta: number } | undefined;
          for (const run of runs) {
            const { line, times } = run, n = times.length;
            let b = -2, tb = 0;
            if (gin >= 0) { if (line.gi === gin) { b = -1; tb = run.tin; } }
            else for (let k = 0; k < n; k++) if (O!.has(line.stops[k]!) && times[k]! >= t) { b = k; tb = times[k]!; break; }
            if (b === -2 || tb < t || tb - t > BUS.wait) continue;
            let a = -2, ta = 0;
            if (gout >= 0) { if (line.go === gout) { a = n; ta = run.tout; } }
            else for (let k = b + 1; k < n; k++) if (D!.has(line.stops[k]!)) { a = k; ta = times[k]!; break; }
            if (a === -2 || (best && ta >= best.ta)) continue;
            best = { run, b, a, ta };
          }
          if (!best) { this.unassigned++; continue; }
          const list = best.run.want.get(best.b) ?? [];
          list.push(best.a);
          best.run.want.set(best.b, list);
          best.run.boards.push(best.b);
          legs++;
        }
      }
    }
    const others = Math.max(0, this.perRun - legs / Math.max(1, runs.length));
    for (const run of runs) {
      const rand = random(RIDERS.seed * 100_003 + run.trip), n = run.times.length;
      const points = [...(run.line.gi >= 0 ? [-1] : []), ...run.times.map((_, k) => k), ...(run.line.go >= 0 ? [n] : [])];
      const count = Math.floor(others) + (rand() < others % 1 ? 1 : 0);
      for (let i = 0; i < count && points.length > 1; i++) {
        const x = (rand() * points.length) | 0;
        let y = (rand() * (points.length - 1)) | 0;
        if (y >= x) y++;
        const [b, a] = [points[Math.min(x, y)]!, points[Math.max(x, y)]!];
        const list = run.want.get(b) ?? [];
        list.push(a);
        run.want.set(b, list);
      }
    }
  }

  serve(sim: Sim, day: ServiceDay, until: number): Placed {
    this.clear(sim);
    if (sim.onStop !== this.onStop) { this.chained = sim.onStop; sim.onStop = this.onStop; }
    this.sim = sim;
    const now = sim.clock, out: Placed = { scheduled: 0, placed: 0, missed: 0 };
    for (const run of this.runs(day)) {
      const id = BUS.firstId + run.trip;
      if (run.start <= now && now < run.end) {
        if (this.place(sim, run, id, now)) out.placed++;
        else out.missed++;
      } else if (run.start >= now && run.start < until) {
        const bus = this.bus(run, -Infinity);
        this.log.boarded += bus.load;
        this.log.left += bus.left;
        sim.schedule([{ id, kind: 'bus', route: run.line.route, depart: ((run.start % DAY) + DAY) % DAY, stops: this.stops(bus) }]);
        this.live.set(id, bus);
        out.scheduled++;
      }
    }
    this.log.buses = out.scheduled + out.placed;
    return out;
  }

  clear(sim: Sim) {
    sim.unschedule(this.live.keys());
    this.live.clear();
    this.log = Transit.empty();
  }

  measures(): BusResults {
    return busResults(this.log);
  }

  private dist(line: Line, k: number): number {
    const a = line.at[k]!;
    return line.cum[a.idx]! + a.s;
  }

  private bus(run: Run, upTo: number): Bus {
    const bus: Bus = { run, served: [], onboard: new Map(), load: 0, left: 0 };
    this.ride(bus, -1);
    for (let k = 0; k < run.times.length && this.dist(run.line, k) < upTo; k++) this.ride(bus, k);
    return bus;
  }

  private ride(bus: Bus, k: number): { on: number; off: number } {
    const off = bus.onboard.get(k) ?? 0;
    bus.onboard.delete(k);
    bus.load -= off;
    let on = 0;
    for (const j of bus.run.want.get(k) ?? []) {
      if (bus.load >= BUS.capacity) { bus.left++; continue; }
      bus.onboard.set(j, (bus.onboard.get(j) ?? 0) + 1);
      bus.load++;
      on++;
    }
    return { on, off };
  }

  private stops(bus: Bus, from = -Infinity): Scheduled['stops'] {
    const { line, want } = bus.run, alight = new Set([...want.values()].flat());
    bus.served = line.at.flatMap((_, k) => ((want.has(k) || alight.has(k) || (k === 0 && line.gi < 0)) && this.dist(line, k) >= from ? [k] : []));
    return bus.served.map((k) => ({ edge: line.route[line.at[k]!.idx]!, s: line.at[k]!.s, dwell: BUS.door }));
  }

  private place(sim: Sim, run: Run, id: number, now: number): boolean {
    const { line, times } = run;
    const marks: [number, number][] = [[run.start, 0], ...times.map((t, k) => [t, this.dist(line, k)] as [number, number])];
    if (line.gi >= 0) marks[0] = [run.tin, 0];
    if (line.go >= 0) marks.push([run.tout, line.cum[line.cum.length - 1]!]);
    let i = 0;
    while (i < marks.length - 2 && marks[i + 1]![0] <= now) i++;
    const [t0, d0] = marks[i]!, [t1, d1] = marks[i + 1] ?? marks[i]!;
    const at = d0 + (t1 > t0 ? ((now - t0) / (t1 - t0)) * (d1 - d0) : 0);
    for (const back of [0, 10, 20, 30, 45, 60, 80, 100]) {
      const d = Math.max(0, at - back);
      let idx = 0;
      while (idx < line.edges.length - 1 && line.cum[idx + 1]! <= d) idx++;
      const bus = this.bus(run, d);
      if (sim.enter({ id, kind: 'bus', route: line.route, depart: now, stops: this.stops(bus, d) }, idx, Math.min(d - line.cum[idx]!, line.edges[idx]!.length))) {
        bus.left = 0;
        this.live.set(id, bus);
        return true;
      }
    }
    return false;
  }

  private onStop = (v: Car, i: number): number => {
    const bus = this.live.get(v.id);
    if (!bus) return this.chained ? this.chained(v, i) : v.stops[i]!.dwell;
    const k = bus.served[i]!, { run } = bus, { line } = run;
    const left = bus.left, { on, off } = this.ride(bus, k);
    const log = this.log;
    log.boarded += on;
    log.left += bus.left - left;
    if (bus.load > log.peak) { log.peak = bus.load; log.peakLine = line.name; }
    const service = BUS.door + Math.max(on * (BUS.board + (bus.load > BUS.seats ? BUS.standee : 0)), off * BUS.alight);
    log.dwell.push(service);
    const clock = this.sim!.clock, sched = run.times[k]!;
    const dwell = k === 0 && line.gi < 0 ? Math.max(service, wrap(sched - clock)) : service;
    log.departures.push({ line: line.name, stop: line.stops[k]!, sched, late: wrap(clock + dwell - sched) });
    return dwell;
  };
}
