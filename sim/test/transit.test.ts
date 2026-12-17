import { describe, expect, it } from 'vitest';
import { Sim } from '../src/engine';
import { summarize } from '../src/metrics';
import { Network, type NetworkSpec } from '../src/network';
import { Router } from '../src/router';
import { BUS, busLanes, Transit, type TransitFile } from '../src/transit';
import { bodyOverlaps } from './fixtures';
import { real } from './real';

const T0 = 8 * 3600;

const street: NetworkSpec = {
  version: '0.9',
  nodes: [0, 1, 2, 3].map((i) => ({ id: i, x: i * 300, z: 0 })),
  edges: [0, 1, 2].map((i) => ({ id: i, base: i, from: i, to: i + 1, points: [[i * 300, 0], [i * 300 + 300, 0]], lanes: 1, speed: 13, oneway: true })),
  signals: [],
};

const file = (times: number[][]): TransitFile => ({
  version: 1,
  routes: [{ id: 'T', s: 'T', l: 'Test', c: '000000', m: 'bus' }],
  stops: [0, 1, 2].map((e) => ({ id: `s${e}`, n: `Stop ${e}`, e, d: 150, s: 0 })),
  patterns: [{ r: 0, dir: 0, st: [0, 1, 2], pi: [0, 1, 2], e: [0, 1, 2], d: [0, 0, 0], gi: -1, go: -1 }],
  trips: times.map((t) => [0, 1, -1, -1, t]),
  stats: {},
});

function line(want: [number, number[]][], clock = T0 - 120) {
  const sim = new Sim(new Network(street));
  const transit = new Transit(file([[T0, T0 + 50, T0 + 100]]), sim.net, { perRun: 0 });
  for (const [k, to] of want) transit.runs('weekday')[0]!.want.set(k, to);
  sim.setClock(clock);
  const placed = transit.serve(sim, 'weekday', T0 + 3600);
  return { sim, transit, placed };
}

const finish = (sim: Sim) => {
  for (let i = 0; i < 5000 && !sim.events.some((e) => e.type === 'arrive'); i++) sim.step();
};

const dwells = (sim: Sim) => {
  const at = new Map<number, number>();
  for (const e of sim.events) if (e.type === 'stop') at.set(e.stop!, e.clock); else if (e.type === 'leave') at.set(e.stop!, e.clock - at.get(e.stop!)!);
  return at;
};

describe('METRO buses', () => {
  it('run their stops in order on the timetable, holding at the first stop until its time', () => {
    const { sim, transit, placed } = line([[0, [1, 2]], [1, [2]]]);
    expect(placed).toEqual({ scheduled: 1, placed: 0, missed: 0 });
    finish(sim);
    const leave = sim.events.filter((e) => e.type === 'leave');
    expect(leave.map((e) => e.stop)).toEqual([0, 1, 2]);
    expect(leave[0]!.clock).toBeGreaterThanOrEqual(T0 - 1e-6);
    expect(leave[0]!.clock).toBeLessThanOrEqual(T0 + sim.dt + 1e-6);
    const b = transit.measures();
    expect([b.departures, b.onTime, b.riders, b.peakLoad]).toEqual([3, 1, 3, 2]);
    expect(Math.abs(b.meanLate)).toBeLessThan(0.5);
  });

  it('dwell at a stop is door time plus boarding time per rider, more with standees', () => {
    const at = (riders: number) => {
      const { sim } = line([[1, Array(riders).fill(2)]]);
      finish(sim);
      return dwells(sim).get(1)!;
    };
    const [one, ten, forty] = [at(1), at(10), at(40)];
    expect(one).toBeCloseTo(BUS.door + BUS.board, 0);
    expect(ten).toBeCloseTo(BUS.door + 10 * BUS.board, 0);
    expect(forty).toBeCloseTo(BUS.door + 40 * (BUS.board + BUS.standee), 0);
    expect(ten).toBeGreaterThan(one);
  });

  it('never carries more than a bus holds and counts the riders left behind', () => {
    const { sim, transit } = line([[0, Array(100).fill(2)], [1, Array(10).fill(2)]]);
    finish(sim);
    const b = transit.measures();
    expect([b.peakLoad, b.riders, b.leftBehind]).toEqual([BUS.capacity, BUS.capacity, 100 - BUS.capacity + 10]);
    expect(dwells(sim).get(2)).toBeCloseTo(BUS.door + BUS.capacity * BUS.alight, 0);
  });

  it('are placed mid-route where the timetable puts them after a clock jump, with their riders on board', () => {
    const { sim, transit, placed } = line([[0, [2, 2]], [1, [2]]], T0 + 75);
    expect(placed).toEqual({ scheduled: 0, placed: 1, missed: 0 });
    const bus = sim.byId.get(BUS.firstId)!, l = transit.lines[0]!;
    const want = (l.cum[l.at[1]!.idx]! + l.at[1]!.s + l.cum[l.at[2]!.idx]! + l.at[2]!.s) / 2;
    expect(l.cum[bus.idx]! + bus.s).toBeCloseTo(want, 0);
    finish(sim);
    expect(sim.events.filter((e) => e.type === 'stop')).toHaveLength(1);
    expect(transit.measures().departures).toBe(1);
    expect(dwells(sim).get(0)).toBeCloseTo(BUS.door + 3 * BUS.alight, 0);
    sim.setClock(T0 - 600);
    expect(transit.serve(sim, 'weekday', T0 + 3600)).toEqual({ scheduled: 1, placed: 0, missed: 0 });
    sim.events.length = 0;
    sim.run(900);
    expect(sim.events.filter((e) => e.type === 'depart').map((e) => e.id)).toEqual([BUS.firstId]);
  });

  it('stay out of the car trip measures', () => {
    const { sim } = line([[0, [2]]]);
    sim.addTrips([{ id: 1, depart: 0, route: [0, 1, 2] }]);
    finish(sim);
    sim.run(120);
    const r = summarize(sim, sim.t);
    const car = sim.finished.find((f) => f.id === 1)!;
    expect(sim.finished.map((f) => f.kind).sort()).toEqual(['bus', 'car']);
    expect([r.trips, r.onRoad]).toEqual([1, 0]);
    expect(r.meanMinutes).toBeCloseTo((car.arrive - car.depart) / 60, 6);
    expect(r.vehicleMiles * 1609.344).toBeCloseTo(car.dist, 3);
  });
});

describe('bus-only street', () => {
  const square: NetworkSpec = {
    version: '0.9',
    nodes: [[0, 0], [200, 0], [200, 200], [0, 200]].map(([x, z], id) => ({ id, x: x!, z: z! })),
    edges: [
      { id: 0, base: 0, from: 0, to: 1, points: [[0, 0], [200, 0]], lanes: 1, speed: 13, oneway: true, width: 8.3 },
      ...[[1, 2], [2, 3], [3, 0]].flatMap(([a, b], i) => {
        const p: [number, number][] = [[a === 1 || a === 2 ? 200 : 0, a! >= 2 ? 200 : 0], [b === 1 || b === 2 ? 200 : 0, b! >= 2 ? 200 : 0]];
        return [
          { id: 1 + 2 * i, base: 1 + i, from: a!, to: b!, points: p, lanes: 1, speed: 13, oneway: false },
          { id: 2 + 2 * i, base: 1 + i, from: b!, to: a!, points: [p[1]!, p[0]!], lanes: 1, speed: 13, oneway: false, reversed: true },
        ];
      }),
    ],
    signals: [],
  };
  const net = new Network(busLanes(square, [0]));
  const lane = [...net.edges.values()].find((e) => e.busOnly)!;

  it('adds a bus lane against the one-way street, beside the car lane', () => {
    expect([lane.id, lane.base, lane.from, lane.to, lane.reversed, lane.oneway, net.edge(0).oneway]).toEqual([7, 0, 1, 0, true, false, false]);
  });

  it('lets buses drive it, while cars never route on it', () => {
    expect(new Router(net).path(1, 0)).toEqual([1, 3, 5]);
    expect(new Router(net, undefined, true).path(1, 0)).toEqual([7]);
    const sim = new Sim(net);
    expect(() => sim.addTrips([{ id: 1, depart: 0, route: [7] }])).toThrow(/bus-only/);
    expect(sim.place(2, [7], 0, 50, 0)).toBe(false);
    const transit = new Transit({
      ...file([[T0 + 60]]),
      stops: [{ id: 's', n: 'Wrong way', e: 0, d: 120, s: 1 }],
      patterns: [{ r: 0, dir: 1, st: [0], pi: [0], e: [0], d: [1], gi: -1, go: -1 }],
    }, net, { perRun: 0 });
    expect(transit.unroutable).toEqual([]);
    sim.setClock(T0);
    transit.serve(sim, 'weekday', T0 + 600);
    sim.addTrips(Array.from({ length: 8 }, (_, i) => ({ id: i + 1, depart: 20 + i * 6, route: [0, 1] })));
    for (let i = 0; i < 1500 && !sim.events.some((e) => e.type === 'arrive'); i++) {
      sim.step();
      expect(bodyOverlaps(sim)).toEqual([]);
    }
    expect(sim.events.map((e) => e.type)).toEqual(['depart', 'stop', 'leave', 'arrive']);
    expect(sim.finished.find((f) => f.kind === 'bus')!.origin).toBe(0);
  });
});

describe('METRO on the real network', () => {
  const { net, transit } = real();
  const t = new Transit(transit, net);

  it('loads transit.json with every pattern routable, Route 8 using the bus lane', () => {
    expect(t.unroutable).toEqual([]);
    expect(transit.stats.wrongWayEdges).toEqual([310]);
    const lane = [...net.edges.values()].filter((e) => e.busOnly);
    expect(lane.map((e) => e.base)).toEqual([310]);
    t.lines.forEach((l, i) => {
      const p = transit.patterns[i]!;
      for (let k = 1; k < l!.edges.length; k++) expect(l!.edges[k - 1]!.to).toBe(l!.edges[k]!.from);
      if (p.gi >= 0) expect(l!.edges[0]!.from).toBe(p.gi);
      if (p.go >= 0) expect(l!.edges.at(-1)!.to).toBe(p.go);
      for (const a of l!.at) expect(a.s).toBeLessThanOrEqual(l!.edges[a.idx]!.length);
    });
    expect(t.lines.filter((l) => l!.edges.includes(lane[0]!)).map((l) => l!.name.split(':')[0])).toEqual(['8']);
    expect(new Router(net).path(lane[0]!.from, lane[0]!.to) ?? []).not.toContain(lane[0]!.id);
    expect(new Router(net, undefined, true).path(lane[0]!.from, lane[0]!.to)).toEqual([lane[0]!.id]);
  });

  it('puts the morning buses on the street and serves their stops', () => {
    const sim = new Sim(net);
    sim.setClock(7 * 3600);
    const placed = t.serve(sim, 'weekday', 8 * 3600);
    expect(placed.placed).toBeGreaterThan(5);
    expect(placed.missed).toBe(0);
    sim.run(600);
    expect(t.measures().departures).toBeGreaterThan(20);
  });
});
