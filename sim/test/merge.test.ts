import { describe, expect, it } from 'vitest';
import { Sim, type Trip } from '../src/engine';
import { Network, type NetworkSpec } from '../src/network';
import { drawnOverlaps } from './fixtures';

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

function shallow(): NetworkSpec {
  return {
    version: '0.10',
    nodes: [{ id: 1, x: -1500, z: 0 }, { id: 2, x: 0, z: 0 }, { id: 3, x: 1500, z: 0 }, { id: 4, x: -700, z: 60 }],
    edges: [
      { id: 1, base: 1, from: 1, to: 2, points: [[-1500, 0], [0, 0]], lanes: 2, speed: 22, oneway: true, priority: 5, width: 8.5 },
      { id: 2, base: 2, from: 2, to: 3, points: [[0, 0], [1500, 0]], lanes: 2, speed: 22, oneway: true, priority: 5, width: 8.5 },
      { id: 3, base: 3, from: 4, to: 2, points: [[-700, 60], [-250, 10.4], [0, 0]], lanes: 1, speed: 22, oneway: true, priority: 5, width: 5 },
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

  it('does not merge a wider street into a narrower off-ramp that joins it', () => {
    const net = new Network({
      version: '0.10',
      nodes: [{ id: 1, x: -300, z: 45 }, { id: 2, x: 0, z: 0 }, { id: 3, x: 300, z: 0 }, { id: 4, x: -300, z: -48 }],
      edges: [
        { id: 1, base: 1, from: 1, to: 2, points: [[-300, 45], [0, 0]], lanes: 2, speed: 13, oneway: true, priority: 3, width: 11.6 },
        { id: 2, base: 2, from: 2, to: 3, points: [[0, 0], [300, 0]], lanes: 2, speed: 13, oneway: true, priority: 3, width: 11.6 },
        { id: 3, base: 3, from: 4, to: 2, points: [[-300, -48], [0, 0]], lanes: 1, speed: 22, oneway: true, priority: 4, width: 5 },
      ],
      signals: [],
    });
    expect(net.edge(1).mergeInto).toBeUndefined();
    expect(net.edge(3).merging).toBe(false);
  });

  it('treats a road with fewer lanes that slides into the freeway at a shallow angle as a ramp', () => {
    const net = new Network(shallow());
    expect(net.edge(3).mergeInto?.id).toBe(1);
    expect(net.edge(1).merging).toBe(true);
  });

  it('merges cars from a shallow ramp instead of queueing them on top of the freeway', () => {
    const sim = new Sim(new Network(shallow())), trips: Trip[] = [];
    let id = 1;
    for (let t = 0; t < 600; t += 2) trips.push({ id: id++, depart: t, route: [1, 2] });
    const firstRamp = id;
    for (let t = 0; t < 600; t += 7) trips.push({ id: id++, depart: t, route: [3, 2] });
    sim.addTrips(trips);
    let pairs = 0;
    for (let k = 0; k < 600 / sim.dt; k++) {
      sim.step();
      pairs += drawnOverlaps(sim).length;
    }
    expect(pairs).toBe(0);
    expect(sim.merges).toBeGreaterThan(70);
    expect(sim.finished.filter((f) => f.id >= firstRamp).length).toBeGreaterThan(70);
  });

  it('has a slow freeway driver ease off for a ramp car waiting at the end of the ramp', () => {
    const spec = merge();
    spec.edges[1]!.speed = 3;
    const sim = new Sim(new Network(spec)), ramp = sim.net.edge(3), main = sim.net.edge(1);
    sim.place(1, [3, 2], 0, ramp.length - 2, 0, 0);
    sim.place(2, [1, 2], 1, 5, 3, 0);
    sim.place(3, [1, 2], 0, main.length - 7, 3, 0);
    sim.byId.get(1)!.stuck = 2;
    sim.step();
    expect(sim.byId.get(3)!.a).toBeLessThan(-1);
  });
});
