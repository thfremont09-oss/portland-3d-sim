import { describe, expect, it } from 'vitest';
import { DAY, KINDS, Sim, STOP } from '../src/engine';
import { Network, type NetworkSpec } from '../src/network';
import { drawnOverlaps } from './fixtures';

function road(lanes: number): NetworkSpec {
  return {
    version: '0.9',
    nodes: [{ id: 1, x: 0, z: 0 }, { id: 2, x: 600, z: 0 }, { id: 3, x: 800, z: 0 }],
    edges: [
      { id: 1, base: 1, from: 1, to: 2, points: [[0, 0], [600, 0]], lanes, speed: 13, oneway: true },
      { id: 2, base: 2, from: 2, to: 3, points: [[600, 0], [800, 0]], lanes, speed: 13, oneway: true },
    ],
    signals: [],
  };
}

const spaced = (sim: Sim) => {
  for (const lanes of sim.lanes.values()) for (const l of lanes) for (let i = 1; i < l.length; i++) {
    expect(l[i - 1]!.s - l[i]!.s).toBeGreaterThanOrEqual(KINDS[l[i - 1]!.kind].length - 1e-6);
  }
  expect(drawnOverlaps(sim)).toEqual([]);
};

function ride(onStop?: Sim['onStop']) {
  const sim = new Sim(new Network(road(1)));
  sim.onStop = onStop;
  sim.setClock(8 * 3600);
  sim.schedule([{ id: 500, kind: 'bus', route: [1, 2], depart: 8 * 3600, stops: [{ edge: 1, s: 300, dwell: 20 }] }]);
  let hardest = 0, prev: number | undefined;
  const held = new Set<number>();
  for (let i = 0; i < 1500 && !sim.events.some((e) => e.type === 'arrive'); i++) {
    sim.step();
    const c = sim.byId.get(500);
    if (c && prev !== undefined) hardest = Math.max(hardest, (prev - c.v) / sim.dt);
    prev = c?.v;
    if (c && c.dwell > 0) held.add(c.s);
  }
  return { sim, hardest, held: [...held] };
}

describe('scheduled vehicles', () => {
  it('enters when the clock passes its departure time, across midnight', () => {
    const sim = new Sim(new Network(road(1)));
    sim.setClock(DAY - 20);
    const [id] = sim.schedule([{ kind: 'bus', route: [1, 2], depart: 10 }]);
    expect(id).toBe(STOP.firstId);
    sim.run(29);
    expect(sim.byId.has(id!)).toBe(false);
    sim.run(2);
    expect(sim.byId.get(id!)?.kind).toBe('bus');
    expect(sim.events).toHaveLength(1);
    expect(sim.events[0]).toMatchObject({ type: 'depart', id });
    expect(sim.events[0]!.clock).toBeGreaterThanOrEqual(10 - 1e-6);
    expect(sim.events[0]!.clock).toBeLessThanOrEqual(10 + sim.dt + 1e-6);
  });

  it('brakes to a halt at its stop, waits the dwell time, then goes on', () => {
    const { sim, hardest, held } = ride();
    expect(sim.events.map((e) => [e.type, e.id, e.stop])).toEqual([['depart', 500, undefined], ['stop', 500, 0], ['leave', 500, 0], ['arrive', 500, undefined]]);
    const [, stop, leave] = sim.events;
    expect(leave!.clock - stop!.clock).toBeGreaterThanOrEqual(20 - 1e-6);
    expect(leave!.clock - stop!.clock).toBeLessThanOrEqual(20 + sim.dt + 1e-6);
    expect(held).toHaveLength(1);
    expect(held[0]).toBeGreaterThan(300 - STOP.reach);
    expect(held[0]).toBeLessThanOrEqual(300);
    expect(hardest).toBeLessThanOrEqual(KINDS.bus.comfortDecel);
    expect(sim.finished.map((f) => f.id)).toEqual([500]);
  });

  it('takes its dwell time from onStop when set', () => {
    const calls: [number, number][] = [];
    const { sim } = ride((v, i) => { calls.push([v.id, i]); return 5; });
    expect(calls).toEqual([[500, 0]]);
    const [, stop, leave] = sim.events;
    expect(leave!.clock - stop!.clock).toBeCloseTo(5, 0);
  });

  for (const lanes of [2, 1]) {
    it(`cars ${lanes === 2 ? 'pass a stopped bus on a two-lane street' : 'queue behind a stopped bus on a one-lane street'}`, () => {
      const sim = new Sim(new Network(road(lanes)));
      sim.schedule([{ id: 500, kind: 'bus', route: [1, 2], depart: 0, stops: [{ edge: 1, s: 250, dwell: 90 }] }]);
      sim.addTrips(Array.from({ length: 12 }, (_, i) => ({ id: i + 1, depart: 10 + i * 3, route: [1, 2] })));
      for (let i = 0; i < 100 / sim.dt; i++) {
        sim.step();
        if (i % 5 === 0) spaced(sim);
      }
      const bus = sim.byId.get(500)!;
      expect(bus.dwell).toBeGreaterThan(0);
      expect(bus.s).toBeCloseTo(250, 0);
      const passed = [...sim.byId.values()].filter((c) => c !== bus && (c.idx > 0 || c.s > bus.s)).length + sim.finished.length;
      if (lanes === 2) {
        expect(sim.laneChanges).toBeGreaterThan(0);
        expect(passed).toBe(12);
      } else {
        expect(passed).toBe(0);
        const queue = sim.lanes.get(1)![0]!;
        expect(queue.map((c) => c.id)).toEqual([500, ...Array.from({ length: 12 }, (_, i) => i + 1)]);
        expect(queue[1]!.v).toBeLessThan(0.1);
      }
    });
  }

  it('survives a network edit, dwelling or not yet departed', () => {
    const spec = road(1);
    const sim = new Sim(new Network(spec));
    sim.schedule([
      { id: 500, kind: 'bus', route: [1, 2], depart: 0, stops: [{ edge: 1, s: 250, dwell: 30 }] },
      { id: 501, kind: 'truck', route: [1, 2], depart: 200 },
    ]);
    while (!((sim.byId.get(500)?.dwell ?? 0) > 0)) sim.step();
    sim.events.length = 0;
    const next = new Sim(new Network(spec));
    expect(next.carryOver(sim)).toEqual({ kept: 1, rerouted: 0, dropped: 0 });
    const bus = next.byId.get(500)!;
    expect([bus.kind, bus.next, bus.dwell > 0, bus.stops[0]!.edge]).toEqual(['bus', 0, true, next.net.edge(1)]);
    next.run(300);
    expect(next.events.map((e) => [e.type, e.id])).toEqual([['leave', 500], ['arrive', 500], ['depart', 501], ['arrive', 501]]);
  });
});
