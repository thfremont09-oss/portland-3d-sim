import { describe, expect, it } from 'vitest';
import { LANES, Sim } from '../src/engine';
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

  it('where a divided street splits off a two-way street at a shallow angle', () => {
    const s = new Sim(new Network({
      version: '0.10',
      nodes: [{ id: 1, x: -400, z: 0 }, { id: 2, x: 0, z: 0 }, { id: 3, x: 400, z: -38 }, { id: 4, x: 400, z: 38 }],
      edges: [
        { id: 1, base: 1, from: 2, to: 1, points: [[0, 0], [-400, 0]], lanes: 1, speed: 13, oneway: false, priority: 3, width: 10 },
        { id: 2, base: 1, from: 1, to: 2, points: [[-400, 0], [0, 0]], lanes: 1, speed: 13, oneway: false, priority: 3, width: 10 },
        { id: 3, base: 2, from: 3, to: 2, points: [[400, -38], [0, 0]], lanes: 2, speed: 13, oneway: true, priority: 3, width: 8.8 },
        { id: 4, base: 3, from: 2, to: 4, points: [[0, 0], [400, 38]], lanes: 1, speed: 13, oneway: true, priority: 3, width: 5 },
      ],
      signals: [],
    }));
    const into = s.net.edge(3), from = s.net.edge(4);
    for (let l = 0; l < 2; l++) s.place(10 + l, [3, 1], 0, into.length - 1, 0, l);
    for (let k = 0; k < 4; k++) s.place(20 + k, [4], 0, 1 + k * 6, 0, 0);
    expect(drawnOverlaps(s)).toEqual([]);
  });

  it('when the car ahead starts moving over just past a junction', () => {
    const s = new Sim(new Network({
      version: '0.10',
      nodes: [{ id: 1, x: -300, z: 0 }, { id: 2, x: 0, z: 0 }, { id: 3, x: 50, z: 0 }, { id: 4, x: 350, z: 0 }, { id: 5, x: 50, z: 300 }],
      edges: [
        { id: 1, base: 1, from: 1, to: 2, points: [[-300, 0], [0, 0]], lanes: 2, speed: 13, oneway: true, priority: 3, width: 7 },
        { id: 2, base: 2, from: 2, to: 3, points: [[0, 0], [50, 0]], lanes: 2, speed: 13, oneway: true, priority: 3, width: 7 },
        { id: 3, base: 3, from: 3, to: 4, points: [[50, 0], [350, 0]], lanes: 2, speed: 13, oneway: true, priority: 3, width: 7 },
        { id: 4, base: 4, from: 3, to: 5, points: [[50, 0], [50, 300]], lanes: 1, speed: 13, oneway: true, priority: 3, width: 4 },
      ],
      signals: [],
    }));
    s.block(2, 0, 11, 20);
    s.place(1, [2, 4], 0, 5, 0.5, 0);
    Object.assign(s.byId.get(1)!, { from: 1, change: LANES.duration });
    s.place(2, [1, 2, 4], 0, s.net.edge(1).length - 10, 12, 1);
    let worst = 0;
    for (let i = 0; i < 100; i++) { s.step(); worst = Math.max(worst, drawnOverlaps(s).length); }
    expect(worst).toBe(0);
  });
});
