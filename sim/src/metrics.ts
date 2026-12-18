import { Sim, type Trip } from './engine';
import { Network, type Edge, type NetworkSpec } from './network';
import { Router } from './router';

const MILE = 1609.344;

export interface StreetResult { base: number; name?: string; perHour: number; maxQueue: number; delayPerCar: number }

export interface Results {
  seconds: number;
  trips: number;
  meanMinutes: number;
  meanMph: number;
  shareStopped: number;
  vehicleMiles: number;
  onRoad: number;
  detours: number;
  gaveUp: number;
  streets: StreetResult[];
  busiest: StreetResult[];
  queues: StreetResult[];
  delays: StreetResult[];
}

export function summarize(sim: Sim, seconds: number, top = 10): Results {
  const done = sim.finished.filter((f) => f.kind !== 'bus');
  const buses = [...sim.byId.values()].filter((c) => c.kind === 'bus');
  let busMeters = buses.reduce((t, c) => t + c.dist, 0);
  for (const f of sim.finished) if (f.kind === 'bus') busMeters += f.dist;
  const time = done.reduce((t, f) => t + (f.arrive - f.depart), 0);
  const dist = done.reduce((t, f) => t + f.dist, 0);
  const stopped = done.reduce((t, f) => t + f.stopped, 0);
  const byBase = new Map<number, StreetResult & { delay: number; out: number }>();
  let meters = 0;
  for (const [id, st] of sim.stats) {
    meters += st.meters;
    const e = sim.net.edge(id);
    if (e.connector) continue;
    const r = byBase.get(e.base) ?? { base: e.base, name: e.name, perHour: 0, maxQueue: 0, delayPerCar: 0, delay: 0, out: 0 };
    r.out += st.out;
    r.delay += st.delay;
    r.maxQueue = Math.max(r.maxQueue, st.maxQueue);
    byBase.set(e.base, r);
  }
  const streets = [...byBase.values()].map(({ delay, out, ...r }) => ({
    ...r, perHour: (out * 3600) / Math.max(1, seconds), delayPerCar: out ? delay / out : 0,
  }));
  const rank = (k: keyof StreetResult) => [...streets].sort((a, b) => (b[k] as number) - (a[k] as number)).slice(0, top);
  return {
    seconds,
    trips: done.length,
    meanMinutes: done.length ? time / done.length / 60 : 0,
    meanMph: time ? dist / time * 3600 / MILE : 0,
    shareStopped: time ? stopped / time : 0,
    vehicleMiles: (meters - busMeters) / MILE,
    onRoad: sim.count - buses.length,
    detours: sim.detours,
    gaveUp: sim.gaveUp,
    streets,
    busiest: rank('perHour'),
    queues: rank('maxQueue'),
    delays: rank('delayPerCar'),
  };
}

export function retarget(trips: Trip[], from: Network, to: Network): Trip[] {
  const key = (e: Edge) => `${e.base}:${e.from}:${e.to}`;
  const now = new Map<string, Edge>();
  for (const e of to.edges.values()) now.set(key(e), e);
  const router = new Router(to);
  const out: Trip[] = [];
  for (const t of trips) {
    const old = t.route.map((id) => from.edge(id));
    const mapped = old.map((e) => now.get(key(e)));
    if (mapped.every((e, i) => e && (i === 0 || mapped[i - 1]!.to === e.from))) {
      out.push({ ...t, route: mapped.map((e) => e!.id) });
      continue;
    }
    const start = old[0]!.from, dest = old[old.length - 1]!.to;
    const path = router.path(start, dest);
    if (path?.length) out.push({ ...t, route: path });
  }
  return out;
}

export interface Comparison { before: Results; after: Results; lostTrips: number }

export function compare(before: NetworkSpec, after: NetworkSpec, trips: Trip[], seconds: number, warm = 0): Comparison {
  const a = new Network(before), b = new Network(after);
  const moved = retarget(trips, a, b);
  const run = (net: Network, list: Trip[]) => {
    const sim = new Sim(net);
    sim.addTrips(list);
    sim.run(warm);
    sim.finished.length = 0;
    sim.detours = 0;
    sim.gaveUp = 0;
    for (const st of sim.stats.values()) { st.meters = 0; st.delay = 0; st.out = 0; st.maxQueue = 0; }
    sim.run(seconds);
    return summarize(sim, seconds);
  };
  return { before: run(a, trips), after: run(b, moved), lostTrips: trips.length - moved.length };
}

export const ON_TIME = { early: 60, late: 360, bunched: 0.5 };

export interface Departure { line: string; stop: number; sched: number; late: number }

export interface BusLog { departures: Departure[]; dwell: number[]; boarded: number; left: number; peak: number; peakLine: string; buses: number }

export interface BusResults {
  buses: number;
  riders: number;
  leftBehind: number;
  peakLoad: number;
  peakLine: string;
  meanDwell: number;
  departures: number;
  meanLate: number;
  onTime: number;
  early: number;
  late: number;
  headways: number;
  headwayCv: number;
  bunched: number;
}

export function busResults(log: BusLog): BusResults {
  const d = log.departures, n = d.length || 1;
  const groups = new Map<string, Departure[]>();
  for (const x of d) groups.set(`${x.line}:${x.stop}`, [...(groups.get(`${x.line}:${x.stop}`) ?? []), x]);
  const dev: number[] = [], sched: number[] = [];
  let bunched = 0;
  for (const g of groups.values()) {
    g.sort((a, b) => a.sched - b.sched);
    for (let i = 1; i < g.length; i++) {
      const h = g[i]!.sched - g[i - 1]!.sched, actual = h + g[i]!.late - g[i - 1]!.late;
      if (h <= 0) continue;
      sched.push(h);
      dev.push(actual - h);
      if (actual < h * ON_TIME.bunched) bunched++;
    }
  }
  const mean = (a: number[]) => a.reduce((t, x) => t + x, 0) / (a.length || 1);
  const m = mean(dev);
  return {
    buses: log.buses,
    riders: log.boarded,
    leftBehind: log.left,
    peakLoad: log.peak,
    peakLine: log.peakLine,
    meanDwell: mean(log.dwell),
    departures: d.length,
    meanLate: mean(d.map((x) => x.late)) / 60,
    onTime: d.filter((x) => x.late > -ON_TIME.early && x.late < ON_TIME.late).length / n,
    early: d.filter((x) => x.late <= -ON_TIME.early).length / n,
    late: d.filter((x) => x.late >= ON_TIME.late).length / n,
    headways: sched.length,
    headwayCv: sched.length ? Math.sqrt(mean(dev.map((x) => (x - m) ** 2))) / mean(sched) : 0,
    bunched: sched.length ? bunched / sched.length : 0,
  };
}
