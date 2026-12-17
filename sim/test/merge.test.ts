import { describe, expect, it } from 'vitest';
import { Sim, type Trip } from '../src/engine';
import { Network, type NetworkSpec } from '../src/network';

function merge(): NetworkSpec {
  return {
    version: '0.6',
    nodes: [{ id: 1, x: -1500, z: 0 }, { id: 2, x: 0, z: 0 }, { id: 3, x: 1500, z: 0 }, { id: 4, x: -500, z: 200 }],
    edges: [
      { id: 1, base: 1, from: 1, to: 2, points: [[-1500, 0], [0, 0]], lanes: 2, speed: 29, oneway: true, priority: 5 },
      { id: 2, base: 2, from: 2, to: 3, points: [[0, 0], [1500, 0]], lanes: 2, speed: 29, oneway: true, priority: 5 },
      { id: 3, base: 3, from: 4, to: 2, points: [[-500, 200], [-150, 20], [0, 0]], lanes: 1, speed: 20, oneway: true, priority: 4 },
    ],
    signals: [],
  };
}

function rampFlow(mainPerHour: number, rampPerHour: number, seconds = 900) {
  const sim = new Sim(new Network(merge()));
  const trips: Trip[] = [];
  let id = 1;
  for (let t = 0; t < seconds; t += 3600 / mainPerHour) trips.push({ id: id++, depart: t, route: [1, 2] });
  const firstRamp = id;
  for (let t = 0; t < seconds; t += 3600 / rampPerHour) trips.push({ id: id++, depart: t, route: [3, 2] });
  sim.addTrips(trips);
  sim.run(seconds);
  const done = sim.finished.filter((f) => f.arrive > 120);
  const window = seconds - 120;
  const ramp = done.filter((f) => f.id >= firstRamp).length * 3600 / window;
  const main = done.filter((f) => f.id < firstRamp).length * 3600 / window;
  let overlap = false;
  for (const lanes of sim.lanes.values()) for (const l of lanes) for (let i = 1; i < l.length; i++) if (l[i - 1]!.s - l[i]!.s < 4.5 - 1e-6) overlap = true;
  return { ramp, main, overlap, queue: sim.lanes.get(3)![0]!.length };
}

describe('freeway on-ramp', () => {
  it('serves the ramp at heavy freeway flow without overlaps', () => {
    for (const [m, r] of [[1200, 600], [2400, 600]] as const) {
      const x = rampFlow(m, r);
      expect(x.overlap).toBe(false);
      expect(x.ramp).toBeGreaterThan(r * 0.9);
      expect(x.main).toBeGreaterThan(m * 0.95);
      expect(x.queue).toBeLessThan(10);
    }
  });

  it('keeps both the ramp and the freeway moving when demand reaches capacity', () => {
    const x = rampFlow(3000, 800);
    expect(x.overlap).toBe(false);
    expect(x.ramp).toBeGreaterThan(800 * 0.6);
    expect(x.ramp + x.main).toBeGreaterThan(3800 * 0.65);
  });

  it('finds the merge between the ramp and the freeway', () => {
    const net = new Network(merge());
    expect(net.edge(3).mergeInto?.id).toBe(1);
    expect(net.edge(1).merging).toBe(true);
    expect(net.edge(1).mergeInto).toBeUndefined();
  });
});
