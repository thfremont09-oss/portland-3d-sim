import { describe, expect, it } from 'vitest';
import { Sim } from '../src/engine';
import { Network, type NetworkSpec } from '../src/network';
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
