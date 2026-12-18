import { describe, expect, it } from 'vitest';
import { Sim } from '../src/engine';
import { Network } from '../src/network';
import { cross, drawnOverlaps, IN, OUT } from './fixtures';

function seeded(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function watch(s: Sim, seconds: number) {
  const seen = new Set<string>();
  for (let t = 0; t < seconds / s.dt; t++) {
    s.step();
    for (const [a, b] of drawnOverlaps(s)) seen.add(`${a}-${b}`);
  }
  return [...seen];
}

describe('cars never overlap', () => {
  it('while changing lanes on a busy two-lane approach', () => {
    for (const seed of [1, 2, 3, 4, 5]) {
      const rnd = seeded(seed), s = new Sim(new Network(cross({}, undefined, { lanes: 2, oneway: true, points: [[-600, 0], [0, 0]] })));
      const exits = [OUT.N, OUT.E, OUT.S];
      for (let id = 1; id <= 40; id++) s.place(id, [IN.W, exits[Math.floor(rnd() * 3)]!], 0, 8 + id * 13, 6 + rnd() * 8, Math.floor(rnd() * 2), 0.3 + rnd() * 0.9);
      expect(watch(s, 120), `seed ${seed}`).toEqual([]);
    }
  });

  it('when a queue stops on the inside of a sharp bend', () => {
    const s = new Sim(new Network(cross({}, undefined, { lanes: 2, oneway: true, points: [[-260, 60], [-60, 0], [0, 0]] })));
    s.place(1, [IN.W, OUT.E], 0, 248, 0, 0, 0.001);
    s.place(2, [IN.W, OUT.E], 0, 248, 0, 1, 0.001);
    for (let id = 3; id <= 40; id++) s.place(id, [IN.W, OUT.E], 0, 240 - id * 5, 8, id % 2);
    expect(watch(s, 90)).toEqual([]);
  });

  it('when a new car is placed where a car is still crossing the junction', () => {
    const s = new Sim(new Network(cross()));
    s.place(1, [IN.W, OUT.E], 0, s.net.edge(IN.W).length - 3, 8, 0);
    while (!s.byId.get(1)!.route[s.byId.get(1)!.idx]!.connector) s.step();
    expect(s.place(2, [OUT.E], 0, 0, 5)).toBe(false);
    expect(s.place(3, [OUT.S], 0, 60, 5)).toBe(true);
    expect(drawnOverlaps(s)).toEqual([]);
  });
});
