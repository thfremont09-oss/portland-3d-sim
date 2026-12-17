import { describe, expect, it } from 'vitest';
import { DAY, FRAME_STRIDE, KINDS, Sim, type Trip } from '../src/engine';
import { Network } from '../src/network';
import { corridor, bodyOverlaps } from './fixtures';

const spaced = (sim: Sim) => {
  for (const lanes of sim.lanes.values()) for (const l of lanes) for (let i = 1; i < l.length; i++) {
    expect(l[i - 1]!.s - l[i]!.s).toBeGreaterThanOrEqual(KINDS[l[i - 1]!.kind].length - 1e-6);
  }
  expect(bodyOverlaps(sim)).toEqual([]);
};

describe('vehicle kinds', () => {
  it('keeps the car values for cars, TxDOT transit rates for buses and the SUMO class values for trucks', () => {
    expect(KINDS.car).toEqual({ length: 4.5, minGap: 1.5, headway: 1.0, accel: 2.5, comfortDecel: 2.5, maxDecel: 9, jam: 0.5 });
    expect([KINDS.bus.length, KINDS.bus.accel, KINDS.bus.comfortDecel, KINDS.bus.maxDecel]).toEqual([12, 0.9144, 0.6096, 7]);
    expect([KINDS.truck.length, KINDS.truck.accel, KINDS.truck.comfortDecel]).toEqual([7.1, 1.3, 4]);
  });

  for (const green of [false, true]) {
    it(`a 12 m bus with cars ahead and behind never overlaps them (${green ? 'green' : 'red'} light)`, () => {
      const sim = new Sim(new Network(corridor(green)));
      expect(sim.place(100, [1, 2], 0, 150, 8)).toBe(true);
      expect(sim.place(101, [1, 2], 0, 150 - 4.5 - 1.5 + 1, 8, undefined, 1, 'bus')).toBe(false);
      expect(sim.place(101, [1, 2], 0, 120, 8, undefined, 1, 'bus')).toBe(true);
      expect(sim.place(102, [1, 2], 0, 120 - 12 - 1.5 + 1, 8)).toBe(false);
      const trips: Trip[] = Array.from({ length: 15 }, (_, i) => ({ id: i + 1, depart: i * 1.5, route: [1, 2] }));
      sim.addTrips(trips);
      for (let i = 0; i < 900; i++) {
        sim.step();
        if (i % 5 === 0) spaced(sim);
      }
      if (green) expect(sim.finished.length).toBe(17);
      else expect(sim.lanes.get(1)![0]!.map((c) => c.kind).filter((k) => k === 'bus')).toHaveLength(1);
    });
  }
});

describe('kinds in output', () => {
  it('lines kinds() up with frame()', () => {
    const sim = new Sim(new Network(corridor(true)));
    sim.place(1, [1, 2], 0, 20, 5, undefined, 1, 'truck');
    sim.place(2, [1, 2], 0, 60, 5, undefined, 1, 'bus');
    sim.place(3, [1, 2], 0, 100, 5);
    sim.place(4, [1, 2], 1, 30, 5, undefined, 1, 'bus');
    sim.run(3);
    const f = sim.frame(), k = sim.kinds();
    expect(k).toHaveLength(sim.count);
    const byId = new Map<number, number>();
    for (let i = 0; i < k.length; i++) byId.set(f[i * FRAME_STRIDE]!, k[i]!);
    expect(Object.fromEntries(byId)).toEqual({ 1: 2, 2: 1, 3: 0, 4: 1 });
  });
});

describe('clock', () => {
  it('advances with step and wraps at midnight while t keeps counting', () => {
    const sim = new Sim(new Network(corridor(true)));
    expect(sim.clock).toBe(0);
    sim.setClock(DAY - 1);
    sim.run(2);
    expect(sim.clock).toBeCloseTo(1, 6);
    expect(sim.t).toBeCloseTo(2, 6);
    sim.setClock(-60);
    expect(sim.clock).toBe(DAY - 60);
    sim.setClock(DAY + 30);
    expect(sim.clock).toBe(30);
  });

  it('carries the clock over to an edited network', () => {
    const sim = new Sim(new Network(corridor(true)));
    sim.setClock(7 * 3600);
    sim.run(10);
    const next = new Sim(new Network(corridor(true)));
    next.carryOver(sim);
    expect(next.clock).toBeCloseTo(7 * 3600 + 10, 6);
  });
});
