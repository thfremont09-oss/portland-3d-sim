import { afterEach, describe, expect, it } from 'vitest';
import { JAM, Sim } from '../src/engine';
import { Network, type EdgeSpec, type NetworkSpec } from '../src/network';
import { drawnOverlaps } from './fixtures';

function ring(exit = true): NetworkSpec {
  const c: [number, number][] = [[0, 0], [100, 0], [100, 100], [0, 100]];
  const nodes = c.map(([x, z], i) => ({ id: i + 1, x, z }));
  const edges: EdgeSpec[] = c.map((p, i) => ({ id: i + 1, base: i + 1, from: i + 1, to: ((i + 1) % 4) + 1, points: [p, c[(i + 1) % 4]!], lanes: 1, speed: 10, oneway: true }));
  if (exit) {
    nodes.push({ id: 5, x: 200, z: 0 });
    edges.push({ id: 5, base: 5, from: 2, to: 5, points: [[100, 0], [200, 0]], lanes: 1, speed: 10, oneway: true });
  }
  return { version: '0.8', nodes, edges, signals: [] };
}

function gridlocked(exit = true) {
  const sim = new Sim(new Network(ring(exit)));
  let id = 1;
  for (let e = 1; e <= 4; e++) {
    const len = sim.net.edge(e).length;
    for (let k = 0; len - 1 - k * 5 > 0; k++) {
      const route = [e, (e % 4) + 1, ((e + 1) % 4) + 1, ((e + 2) % 4) + 1, ((e + 3) % 4) + 1];
      if (exit && route[route.length - 1] === 1) route.push(5);
      sim.place(id++, route, 0, len - 1 - k * 5, 0, 0, 1, 'car', 0);
    }
  }
  return sim;
}

const spaced = (sim: Sim) => {
  for (const lanes of sim.lanes.values()) for (const l of lanes) for (let i = 1; i < l.length; i++) expect(l[i - 1]!.s - l[i]!.s).toBeGreaterThanOrEqual(4.5 - 1e-6);
  expect(drawnOverlaps(sim)).toEqual([]);
};

describe('gridlock', () => {
  const saved = { ...JAM };
  afterEach(() => { Object.assign(JAM, saved); });

  it('a full one-way ring locks solid when nobody may detour or give up', () => {
    JAM.detour = Infinity;
    JAM.giveUp = Infinity;
    const sim = gridlocked();
    const before = sim.count;
    sim.run(600);
    expect(sim.finished.length).toBe(0);
    expect(sim.count).toBe(before);
    spaced(sim);
  });

  it('a stuck driver takes another open exit, which breaks the lock', () => {
    const sim = gridlocked();
    sim.run(600);
    expect(sim.detours).toBeGreaterThan(0);
    expect(sim.gaveUp).toBe(0);
    expect(sim.finished.length).toBeGreaterThan(0);
    spaced(sim);
  });

  it('a driver with no way out gives up and leaves the network', () => {
    const sim = gridlocked(false);
    sim.run(JAM.giveUp + 120);
    expect(sim.detours).toBe(0);
    expect(sim.gaveUp).toBeGreaterThan(0);
    spaced(sim);
  });
});
