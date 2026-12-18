import { describe, expect, it } from 'vitest';
import { Sim, type Trip } from '../src/engine';
import { allowedLanes, laneOffset, Network } from '../src/network';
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

describe('lane use without a straight exit', () => {
  it('turns share the lanes at a T and use every lane when only one turn exists', () => {
    const pts = (a: [number, number], b: [number, number]) => [a, b] as [number, number][];
    const mk = (outs: [number, number][]) => new Network({
      version: '0.6',
      nodes: [{ id: 1, x: -200, z: 0 }, { id: 2, x: 0, z: 0 }, ...outs.map(([x, z], i) => ({ id: 10 + i, x, z }))],
      edges: [
        { id: 1, base: 1, from: 1, to: 2, points: pts([-200, 0], [0, 0]), lanes: 3, speed: 11, oneway: true },
        ...outs.map(([x, z], i) => ({ id: 10 + i, base: 10 + i, from: 2, to: 10 + i, points: pts([0, 0], [x, z]), lanes: 1, speed: 11, oneway: true })),
      ],
      signals: [],
    });
    const t = mk([[0, 200], [0, -200]]);
    expect(allowedLanes(t.edge(1), t.edge(10))).toBe(0b011);
    expect(allowedLanes(t.edge(1), t.edge(11))).toBe(0b110);
    const only = mk([[0, 200]]);
    expect(allowedLanes(only.edge(1), only.edge(10))).toBe(0b111);
    const cross = mk([[0, 200], [0, -200], [200, 0]]);
    expect(allowedLanes(cross.edge(1), cross.edge(10))).toBe(0b001);
    expect(allowedLanes(cross.edge(1), cross.edge(11))).toBe(0b100);
  });
});

describe('lane use where a ramp leaves the freeway', () => {
  function fork(ramp: [number, number][]): Network {
    return new Network({
      version: '0.10',
      nodes: [{ id: 1, x: -600, z: 0 }, { id: 2, x: 0, z: 0 }, { id: 3, x: 600, z: 0 }, { id: 4, x: ramp.at(-1)![0], z: ramp.at(-1)![1] }],
      edges: [
        { id: 1, base: 1, from: 1, to: 2, points: [[-600, 0], [0, 0]], lanes: 2, speed: 22, oneway: true, priority: 5, width: 8.5 },
        { id: 2, base: 2, from: 2, to: 3, points: [[0, 0], [600, 0]], lanes: 2, speed: 22, oneway: true, priority: 5, width: 8.5 },
        { id: 3, base: 3, from: 2, to: 4, points: ramp, lanes: 1, speed: 15, oneway: true, priority: 4, width: 5 },
      ],
      signals: [],
    });
  }

  it('takes the exit from the right lane when the ramp leaves to the right', () => {
    const net = fork([[0, 0], [60, 8], [300, 80]]);
    expect(allowedLanes(net.edge(1), net.edge(3))).toBe(1);
  });

  it('drives on instead of waiting for a car stuck beside it at the end of the lane', () => {
    const net = fork([[0, 0], [60, 8], [300, 80]]), sim = new Sim(net), end = net.edge(1).length;
    sim.place(1, [1, 3], 0, end - 4, 0, 0);
    sim.place(2, [1, 3], 0, end - 0.5, 0, 1);
    for (let i = 0; i < 150; i++) sim.step();
    expect([1, 2].map((id) => sim.byId.get(id)?.route[sim.byId.get(id)!.idx]!.id ?? 'done')).not.toContain(1);
  });

  it('judges the side by where the ramp goes, not by its first few metres', () => {
    const net = fork([[0, 0], [30, -0.6], [70, 4.8], [300, 40]]);
    expect(allowedLanes(net.edge(1), net.edge(3))).toBe(1);
  });
});

describe('lane use where a road gains a lane from a side road', () => {
  const join = (z: number) => new Network({
    version: '0.10',
    nodes: [{ id: 1, x: -400, z: 0 }, { id: 2, x: 0, z: 0 }, { id: 3, x: 300, z: 0 }, { id: 4, x: -400, z }],
    edges: [
      { id: 1, base: 1, from: 1, to: 2, points: [[-400, 0], [0, 0]], lanes: 2, speed: 11, oneway: true, priority: 3, width: 8.8 },
      { id: 2, base: 2, from: 2, to: 3, points: [[0, 0], [300, 0]], lanes: 3, speed: 11, oneway: true, priority: 3, width: 12 },
      { id: 3, base: 3, from: 4, to: 2, points: [[-400, z], [0, 0]], lanes: 1, speed: 11, oneway: true, priority: 2, width: 5 },
    ],
    signals: [],
  });
  const lanes = (net: Network, from: number) => Array.from({ length: net.edge(from).lanes }, (_, l) => net.connector(net.edge(from), l, net.edge(2)).connector!.dstLane);

  it('gives a side road joining from the right the new right lane', () => {
    const net = join(60);
    expect(lanes(net, 3)).toEqual([0]);
    expect(lanes(net, 1)).toEqual([1, 2]);
  });

  it('gives a side road joining from the left the new left lane', () => {
    const net = join(-60);
    expect(lanes(net, 3)).toEqual([2]);
    expect(lanes(net, 1)).toEqual([0, 1]);
  });
});

