import { describe, expect, it } from 'vitest';
import { Sim } from '../src/engine';
import { Network, type NetworkSpec } from '../src/network';
import { lightFor } from '../src/signal';
import { planSignals } from '../src/timing';
import { cross, drawnOverlaps, IN, OUT } from './fixtures';

const redForSouth = (rightOnRed: boolean): NetworkSpec => {
  const spec = cross({}, [{ duration: 1e6, green: [IN.E, IN.W] }]);
  spec.signals[0]!.rightOnRed = rightOnRed;
  return spec;
};
const before = (s: Sim, id: number, m: number) => s.net.edge(id).length - m;

describe('right turn on red', () => {
  it('stops, then turns right while the light is red', () => {
    const s = new Sim(new Network(redForSouth(true)));
    s.place(1, [IN.S, OUT.E], 0, before(s, IN.S, 50), 10);
    let slowest = Infinity;
    while (s.t < 40 && s.byId.get(1)?.route[s.byId.get(1)!.idx]?.id === IN.S) { slowest = Math.min(slowest, s.byId.get(1)!.v); s.step(); }
    expect(slowest).toBeLessThan(0.3);
    expect(s.t).toBeLessThan(20);
  });

  it('waits for green where the turn is not allowed, and for every other movement', () => {
    for (const [allowed, out] of [[false, OUT.E], [true, OUT.N], [true, OUT.W]] as const) {
      const s = new Sim(new Network(redForSouth(allowed)));
      s.place(1, [IN.S, out], 0, before(s, IN.S, 50), 10);
      s.run(60);
      expect(s.byId.get(1)!.route[s.byId.get(1)!.idx]!.id).toBe(IN.S);
    }
  });

  it('lets cars with the green go first', () => {
    const s = new Sim(new Network(redForSouth(true)));
    s.place(1, [IN.S, OUT.E], 0, before(s, IN.S, 2), 0);
    for (let k = 0; k < 4; k++) s.place(10 + k, [IN.W, OUT.E], 0, before(s, IN.W, 12 + k * 18), 11);
    s.crossings = [];
    for (let k = 0; k < 200; k++) { s.step(); expect(drawnOverlaps(s)).toEqual([]); }
    expect(s.crossings.map((x) => x.id)[0]).toBe(10);
    expect(s.crossings.some((x) => x.id === 1)).toBe(true);
    expect(Math.min(...s.crossings.filter((x) => x.id >= 10).map((x) => x.exit - x.enter))).toBeLessThan(4);
  });

  it('waits for people on the crosswalk', () => {
    const s = new Sim(new Network(redForSouth(true)));
    s.place(1, [IN.S, OUT.E], 0, before(s, IN.S, 2), 0);
    s.crosswalks.set(0, new Set([s.net.edge(IN.S).base]));
    s.run(20);
    expect(s.byId.get(1)!.route[s.byId.get(1)!.idx]!.id).toBe(IN.S);
    s.crosswalks.clear();
    s.run(5);
    expect(s.byId.get(1)!.route[s.byId.get(1)!.idx]!.id).not.toBe(IN.S);
  });
});

describe('opposing left turns together', () => {
  const plan = (bay?: number) => {
    const spec = cross({ N: 2, S: 2 }, []);
    spec.signals = [{ node: 0, offset: 0, yellow: 3, phases: [] }];
    if (bay) for (const e of spec.edges) if (e.id === IN.N || e.id === IN.S) e.bay = bay;
    const lefts = new Map([[`${IN.N},${OUT.E}`, 200], [`${IN.S},${OUT.W}`, 200]]);
    return planSignals(spec, (id) => (id === IN.N || id === IN.S ? 700 : 100), (a, b) => lefts.get(`${a},${b}`) ?? 0)[0]!;
  };

  it('runs both heavy lefts at once where each has its own lane', () => {
    const p = plan(30), first = p.phases[0]!;
    expect([...first.lefts!].sort()).toEqual([IN.N, IN.S]);
    expect(first.green).toEqual([]);
    const signal = { ...p, offset: 0, cycle: p.phases.reduce((t, x) => t + x.duration, 0) };
    expect(lightFor(signal, IN.N, 1, true)).toBe('green');
    expect(lightFor(signal, IN.N, 1)).toBe('red');
  });

  it('gives each side its own green where lefts share a lane', () => {
    expect(plan().phases.some((x) => x.lefts)).toBe(false);
    expect(plan().phases.slice(0, 2).map((x) => x.green.length)).toEqual([1, 1]);
  });
});
