import { describe, expect, it } from 'vitest';
import { Sim, type Trip } from '../src/engine';
import { laneOffset, Network } from '../src/network';
import { cross, IN, OUT } from './fixtures';

const wide = (extra = {}) => new Network(cross({}, undefined, { lanes: 2, oneway: true, points: [[-400, 0], [0, 0]], ...extra }));

describe('lane changes', () => {
  it('a car in the wrong lane moves into the left lane before turning left', () => {
    const s = new Sim(wide());
    s.crossings = [];
    s.place(1, [IN.W, OUT.N], 0, 20, 8, 0);
    s.run(60);
    expect(s.crossings.find((c) => c.id === 1)?.lane).toBe(1);
  });

  it('a car stuck behind a slow car overtakes it', () => {
    const s = new Sim(wide());
    s.place(1, [IN.W, OUT.E], 0, 60, 4, 0, 0.35);
    s.place(2, [IN.W, OUT.E], 0, 20, 10, 0);
    s.run(120);
    const order = s.finished.map((f) => f.id);
    expect(order.indexOf(2)).toBeLessThan(order.indexOf(1));
    expect(s.laneChanges).toBeGreaterThan(0);
  });

  it('only left-turning cars use the turn bay, and only along the bay', () => {
    const net = wide({ bay: 60 });
    const w = net.edge(IN.W);
    expect(w.totalLanes).toBe(3);
    const s = new Sim(net);
    s.crossings = [];
    const dests = [OUT.N, OUT.E, OUT.S];
    const trips: Trip[] = Array.from({ length: 60 }, (_, k) => ({ id: k + 1, depart: k * 2.5, route: [IN.W, dests[k % 3]!] }));
    s.addTrips(trips);
    for (let i = 0; i < 3000; i++) {
      s.step();
      for (const c of s.lanes.get(IN.W)![w.bayLane]!) {
        expect(c.route[1]!.id).toBe(OUT.N);
        expect(c.s).toBeGreaterThanOrEqual(w.bayStart - 1e-6);
      }
      for (const list of s.lanes.get(IN.W)!) for (let k = 1; k < list.length; k++) {
        expect(list[k - 1]!.s - list[k]!.s).toBeGreaterThanOrEqual(4.5 - 1e-6);
      }
    }
    expect(s.finished).toHaveLength(60);
    const lefts = s.crossings.filter((c) => c.to === OUT.N);
    expect(lefts.filter((c) => c.lane === w.bayLane).length).toBeGreaterThan(lefts.length / 2);
  });

  it('numbers lanes from the right, with the bay nearest the middle', () => {
    const w = wide({ bay: 60 }).edge(IN.W);
    expect(laneOffset(w, 0)).toBeGreaterThan(laneOffset(w, 1));
    expect(laneOffset(w, 1)).toBeGreaterThan(laneOffset(w, w.bayLane));
  });
});
