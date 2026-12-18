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

  it('a driver who cannot reach a full exit drives on off the map instead of blocking the through lane', () => {
    const spec: NetworkSpec = {
      version: '0.8',
      nodes: [{ id: 1, x: 0, z: 0 }, { id: 2, x: 300, z: 0 }, { id: 3, x: 600, z: 0 }, { id: 4, x: 400, z: 100 }, { id: 5, x: 400, z: 300 }],
      edges: [
        { id: 1, base: 1, from: 1, to: 2, points: [[0, 0], [300, 0]], lanes: 2, speed: 25, oneway: true },
        { id: 2, base: 2, from: 2, to: 3, points: [[300, 0], [600, 0]], lanes: 2, speed: 25, oneway: true },
        { id: 3, base: 3, from: 2, to: 4, points: [[300, 0], [400, 100]], lanes: 1, speed: 15, oneway: true },
        { id: 4, base: 4, from: 4, to: 5, points: [[400, 100], [400, 300]], lanes: 1, speed: 15, oneway: true },
      ],
      signals: [],
    };
    const sim = new Sim(new Network(spec));
    sim.block(4, 0, 0, 200);
    const ramp = sim.net.edge(3).length, road = sim.net.edge(1).length;
    let id = 1;
    for (let s = ramp - 1; s > 3; s -= 6) sim.place(id++, [3, 4], 0, s, 0, 0, 1, 'car', 0);
    for (let s = road - 1; s > road - 100; s -= 6) sim.place(id++, [1, 3, 4], 0, s, 0, 0, 1, 'car', 0);
    const wrong = id++, through = id++;
    sim.place(wrong, [1, 3, 4], 0, road - 1, 0, 1, 1, 'car', 0);
    sim.place(through, [1, 2], 0, road - 7, 0, 1, 1, 'car', 0);
    sim.run(JAM.detour + 60);
    expect(sim.finished.map((f) => f.id)).toEqual(expect.arrayContaining([wrong, through]));
    expect(sim.gaveUp).toBe(0);
    spaced(sim);
  });
});
