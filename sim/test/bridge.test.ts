import { describe, expect, it } from 'vitest';
import { gateLight, Sim, type Trip } from '../src/engine';
import { Network, type BridgeSpec, type NetworkSpec } from '../src/network';
import { drawnOverlaps } from './fixtures';

const bridge: BridgeSpec = { name: 'Test', gates: [1], landings: [2], warn: 10, openings: [{ at: 60, duration: 120 }], source: 'guess' };

function harbor(): NetworkSpec {
  return {
    version: '0.14',
    nodes: [{ id: 1, x: 0, z: 0 }, { id: 2, x: 400, z: 0 }, { id: 3, x: 400, z: 30 }, { id: 4, x: 0, z: 30 }],
    edges: [
      { id: 1, base: 1, from: 1, to: 2, points: [[0, 0], [400, 0]], lanes: 2, speed: 13, oneway: true, priority: 3, width: 7, name: 'Out' },
      { id: 2, base: 2, from: 3, to: 4, points: [[400, 30], [0, 30]], lanes: 2, speed: 13, oneway: true, priority: 3, width: 7, name: 'In' },
    ],
    signals: [],
    bridges: [bridge],
  };
}

function run(route: number[]) {
  const sim = new Sim(new Network(harbor()));
  sim.setClock(0);
  const trips: Trip[] = [];
  for (let t = 0, id = 1; t < 300; t += 3, id++) trips.push({ id, depart: t, route });
  sim.addTrips(trips);
  const entered = new Map<number, number>();
  let overlaps = 0, queue = 0;
  for (let k = 0; k < 360 / sim.dt; k++) {
    sim.step();
    for (const lane of sim.lanes.get(route[0]!) ?? []) for (const c of lane) if (!entered.has(c.id)) entered.set(c.id, sim.t);
    overlaps += drawnOverlaps(sim).length;
    queue = Math.max(queue, sim.count);
  }
  return { sim, entered: [...entered.values()], overlaps, queue };
}

describe('a drawbridge', () => {
  it('tells warning, closed and open apart, across midnight too', () => {
    expect(gateLight(bridge, 49)).toBe('green');
    expect(gateLight(bridge, 55)).toBe('yellow');
    expect(gateLight(bridge, 61)).toBe('red');
    expect(gateLight(bridge, 179)).toBe('red');
    expect(gateLight(bridge, 181)).toBe('green');
    const late = { ...bridge, openings: [{ at: 86390, duration: 120 }] };
    expect(gateLight(late, 30)).toBe('red');
    expect(gateLight(late, 120)).toBe('green');
  });

  it('stops traffic at the gates while the span is up, then lets it go', () => {
    const { sim, overlaps, queue } = run([1]);
    const arrived = sim.finished.map((f) => f.arrive);
    expect(arrived.filter((t) => t > 65 && t < 180)).toEqual([]);
    expect(arrived.filter((t) => t >= 180).length).toBeGreaterThan(40);
    expect(queue).toBeGreaterThan(30);
    expect(overlaps).toBe(0);
  });

  it('lets no traffic off the bridge while the span is up, then lets the backlog off', () => {
    const { entered, overlaps } = run([2]);
    expect(entered.filter((t) => t > 60 && t < 180)).toEqual([]);
    expect(entered.filter((t) => t >= 180).length).toBeGreaterThan(40);
    expect(overlaps).toBe(0);
  });
});
