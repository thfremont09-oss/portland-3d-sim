import { afterEach, describe, expect, it } from 'vitest';
import { JAM, Sim } from '../src/engine';
import { Network, type EdgeSpec, type NetworkSpec } from '../src/network';

function ring(): NetworkSpec {
  const c: [number, number][] = [[0, 0], [100, 0], [100, 100], [0, 100]];
  const nodes = c.map(([x, z], i) => ({ id: i + 1, x, z }));
  const edges: EdgeSpec[] = c.map((p, i) => ({ id: i + 1, base: i + 1, from: i + 1, to: ((i + 1) % 4) + 1, points: [p, c[(i + 1) % 4]!], lanes: 1, speed: 10, oneway: true }));
  nodes.push({ id: 5, x: 200, z: 0 });
  edges.push({ id: 5, base: 5, from: 2, to: 5, points: [[100, 0], [200, 0]], lanes: 1, speed: 10, oneway: true });
  return { version: '0.6', nodes, edges, signals: [] };
}

function gridlocked() {
  const sim = new Sim(new Network(ring()));
  let id = 1;
  for (let e = 1; e <= 4; e++) {
    for (let k = 0; k < 22; k++) {
      const route = [e, (e % 4) + 1, ((e + 1) % 4) + 1, ((e + 2) % 4) + 1, ((e + 3) % 4) + 1];
      if (route[route.length - 1] === 1) route.push(5);
      sim.place(id++, route, 0, 99 - k * 4.5, 0, 0, 1, 4.5);
    }
  }
  return sim;
}

describe('gridlock', () => {
  const saved = JAM.teleport;
  afterEach(() => { JAM.teleport = saved; });

  it('a full one-way ring locks solid without teleports', () => {
    JAM.teleport = Infinity;
    const sim = gridlocked();
    sim.run(600);
    expect(sim.finished.length).toBe(0);
    expect(sim.teleports).toBe(0);
  });

  it('teleporting the stuck head of a queue breaks the lock and is counted', () => {
    const sim = gridlocked();
    sim.run(600);
    expect(sim.teleports).toBeGreaterThan(0);
    expect(sim.finished.length).toBeGreaterThan(0);
    for (const lanes of sim.lanes.values()) for (const l of lanes) for (let i = 1; i < l.length; i++) expect(l[i - 1]!.s - l[i]!.s).toBeGreaterThanOrEqual(4.5 - 1e-6);
  });
});
