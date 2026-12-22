import { describe, expect, it } from 'vitest';
import { Sim, WAIT, WALKERS } from '../src/engine';
import { Network } from '../src/network';
import { cross, IN, OUT } from './fixtures';
import { walkNet } from '../src/walk';
import type { Point } from '../src/network';

const NODE = new Network(cross()).edge(IN.S).to;
const make = () => { const s = new Sim(new Network(cross())); return s; };
const base = (s: Sim, id: number) => s.net.edge(id).base;
const cars = (s: Sim) => { const c = s.byId.get(1); return c ? [c] : []; };

describe('people on a crosswalk', () => {
  it('stop a car that has room to stop, on the way in and on the way out', () => {
    for (const street of [IN.S, OUT.N]) {
      const s = make();
      s.place(1, [IN.S, OUT.N], 0, s.net.edge(IN.S).length - 50, 9);
      s.crosswalks = new Map([[NODE, new Set([base(s, street)])]]);
      s.run(20);
      const [c] = cars(s);
      expect(c!.idx).toBe(0);
      expect(c!.v).toBeLessThan(0.2);
      expect(c!.waitingFor).toBe(WAIT.walkers);
      s.crosswalks = new Map();
      s.run(20);
      expect(cars(s)[0]?.idx ?? 1).toBe(1);
    }
  });

  it('do not hold a car that crosses neither end of its turn', () => {
    const s = make();
    s.place(1, [IN.S, OUT.N], 0, s.net.edge(IN.S).length - 50, 9);
    s.crosswalks = new Map([[NODE, new Set([base(s, IN.W)])]]);
    s.run(20);
    expect(cars(s)[0]?.idx ?? 1).toBe(1);
  });

  it('look before stepping out: not in front of a car too close to stop', () => {
    const s = make();
    s.place(1, [IN.S, OUT.N], 0, s.net.edge(IN.S).length - 6, 10);
    expect(s.mayCross(NODE, base(s, IN.S))).toBe(false);
    expect(s.mayCross(NODE, base(s, IN.W))).toBe(true);
    s.run(20);
    expect(s.mayCross(NODE, base(s, IN.S))).toBe(true);
  });

  it('see a fast car behind one that turns away', () => {
    const s = make(), L = s.net.edge(IN.S).length;
    s.place(1, [IN.S, OUT.E], 0, L - 4, 0);
    s.place(2, [IN.S, OUT.N], 0, L - 20, 11);
    expect(s.mayCross(NODE, base(s, OUT.N))).toBe(false);
  });

  it('take turns, so a steady stream of people cannot hold a car forever', () => {
    const s = make(), street = base(s, IN.S);
    s.place(1, [IN.S, OUT.N], 0, s.net.edge(IN.S).length - 50, 9);
    let left = 0, t = 0;
    for (; t < 60 && (cars(s)[0]?.idx ?? 1) === 0; t++) {
      if (s.mayCross(NODE, street)) left = 6;
      s.crosswalks = left-- > 0 ? new Map([[NODE, new Set([street])]]) : new Map();
      s.run(1);
    }
    expect(t).toBeGreaterThan(WALKERS.patience);
    expect(t).toBeLessThan(40);
  });

  it('are seen past a short link between two close corners', () => {
    const line = [0, 100, 108, 208];
    const net = new Network({
      version: '0.1',
      nodes: line.map((x, i) => ({ id: i + 1, x, z: 0 })),
      edges: [0, 1, 2].map((i) => ({ id: i + 1, base: i + 1, from: i + 1, to: i + 2, points: [[line[i]!, 0], [line[i + 1]!, 0]] as Point[], lanes: 1, speed: 13, oneway: true })),
      signals: [],
    });
    const s = new Sim(net);
    s.place(1, [1, 2, 3], 0, 88, 11);
    expect(s.mayCross(3, 3)).toBe(false);
    s.remove(1);
    s.place(1, [1, 2, 3], 0, 50, 11);
    expect(s.mayCross(3, 3)).toBe(true);
    s.crosswalks = new Map([[3, new Set([3])]]);
    s.run(20);
    expect(cars(s)[0]!.v).toBeLessThan(0.2);
    expect(cars(s)[0]!.idx).toBe(0);
  });

  it('every crosswalk knows its street', () => {
    const nodes: Point[] = [[0, 0], [100, 0], [0, 100], [-100, 0]];
    const w = walkNet(nodes, [1, 2, 3].map((b) => ({ a: 0, b, P: [[0, 0], nodes[b]!], w: 10, cls: 'Local' })));
    const at = w.links.filter((l) => l.kind === 'crossing' && l.node === 0);
    expect(at.map((l) => l.street).sort()).toEqual([0, 1, 2]);
  });
});
