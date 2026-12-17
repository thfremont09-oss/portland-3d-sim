import { describe, expect, it } from 'vitest';
import { CAR, FRAME_STRIDE, Sim, type Trip } from '../src/engine';
import { Network } from '../src/network';
import { lightFor } from '../src/signal';
import { corridor, grid } from './fixtures';

const queueTrips = (n: number): Trip[] =>
  Array.from({ length: n }, (_, i) => ({ id: i + 1, depart: i * 2, route: [1, 2] }));

function assertNoOverlap(sim: Sim) {
  for (const lanes of sim.lanes.values()) {
    for (const list of lanes) {
      for (let i = 1; i < list.length; i++) {
        expect(list[i - 1]!.s - list[i]!.s).toBeGreaterThanOrEqual(CAR.length - 1e-6);
      }
    }
  }
}

describe('signals', () => {
  it('cycles green, yellow, red on a fixed plan', () => {
    const net = new Network(grid(2, 100).spec);
    const signal = net.edge(1).signal!;
    const t0 = signal.offset;
    expect(lightFor(signal, 1, t0)).toBe('green');
    expect(lightFor(signal, 1, t0 + 28)).toBe('yellow');
    expect(lightFor(signal, 1, t0 + 40)).toBe('red');
    expect(lightFor(signal, 1, t0 + 60)).toBe('green');
    expect(lightFor(signal, 1, t0 - 1)).toBe('red');
  });
});

describe('queuing', () => {
  it('holds a queue behind a red light without anyone crossing', () => {
    const sim = new Sim(new Network(corridor(false)));
    sim.addTrips(queueTrips(12));
    sim.run(180);
    const queue = sim.lanes.get(1)![0]!;
    expect(queue).toHaveLength(12);
    expect(sim.lanes.get(2)![0]).toHaveLength(0);
    expect(queue[0]!.s).toBeLessThanOrEqual(200);
    expect(queue[0]!.s).toBeGreaterThan(190);
    for (const c of queue) expect(c.v).toBeLessThan(0.05);
    for (let i = 1; i < queue.length; i++) {
      expect(queue[i - 1]!.s - queue[i]!.s).toBeGreaterThanOrEqual(CAR.length + CAR.minGap - 0.5);
    }
  });

  it('lets the queue through on green', () => {
    const sim = new Sim(new Network(corridor(true)));
    sim.addTrips(queueTrips(12));
    sim.run(180);
    expect(sim.finished).toHaveLength(12);
    expect(sim.count).toBe(0);
  });
});

describe('no car passes through another', () => {
  it('keeps every lane ordered with full car lengths between cars', () => {
    const { spec, route } = grid(4, 120);
    const sim = new Sim(new Network(spec));
    const paths: [number, number][][] = [
      [[0, 0], [1, 0], [2, 0], [3, 0], [3, 1], [3, 2]],
      [[3, 3], [2, 3], [1, 3], [1, 2], [1, 1], [1, 0]],
      [[0, 3], [0, 2], [1, 2], [2, 2], [3, 2]],
      [[2, 0], [2, 1], [2, 2], [2, 3]],
      [[3, 1], [2, 1], [1, 1], [0, 1], [0, 0]],
    ];
    const trips: Trip[] = [];
    for (let k = 0; k < 400; k++) trips.push({ id: k + 1, depart: k * 0.9, route: route(paths[k % paths.length]!) });
    sim.addTrips(trips);
    for (let i = 0; i < 4000; i++) {
      sim.step();
      if (i % 10 === 0) assertNoOverlap(sim);
    }
    expect(sim.finished.length).toBeGreaterThan(300);
  });
});

describe('lanes and frames', () => {
  it('takes the leftmost lane before a left turn and the rightmost before a right', () => {
    const { spec, route } = grid(3, 100);
    const sim = new Sim(new Network(spec));
    const [first, left] = route([[0, 1], [1, 1], [1, 0]]).map((id) => sim.net.edge(id));
    const [, right] = route([[0, 1], [1, 1], [1, 2]]).map((id) => sim.net.edge(id));
    expect(sim.laneOn(first!, left)).toBe(1);
    expect(sim.laneOn(first!, right)).toBe(0);
  });

  it('writes id, x, z, heading and base edge for each car, right of the centerline', () => {
    const { spec, route } = grid(2, 100);
    const sim = new Sim(new Network(spec));
    const r = route([[0, 0], [1, 0]]);
    sim.addTrips([{ id: 7, depart: 0, route: r }]);
    sim.step();
    const f = sim.frame();
    expect(f).toHaveLength(FRAME_STRIDE);
    expect(f[0]).toBe(7);
    expect(f[2]).toBeGreaterThan(0);
    expect(f[3]).toBeCloseTo(0);
    expect(f[4]).toBe(sim.net.edge(r[0]!).base);
    expect(f[5]).toBeGreaterThan(0);
  });

  it('measures position along the base street when an edge runs against it', () => {
    const spec = corridor(true);
    spec.edges[0] = { ...spec.edges[0]!, reversed: true };
    const sim = new Sim(new Network(spec));
    sim.place(1, [1, 2], 0, 50, 0);
    expect(sim.frame()[5]).toBeCloseTo(150);
  });

  it('narrows lanes to the drawn street width', () => {
    const spec = corridor(true);
    spec.edges[0] = { ...spec.edges[0]!, width: 2.4 };
    const sim = new Sim(new Network(spec));
    sim.place(1, [1, 2], 0, 50, 0);
    expect(sim.frame()[2]).toBeCloseTo(0);
    expect(sim.net.edge(1).laneWidth).toBeCloseTo(2.4);
  });
});

describe('placing and removing cars', () => {
  it('places a car mid-route only where there is room', () => {
    const sim = new Sim(new Network(corridor(true)));
    expect(sim.place(1, [1, 2], 0, 100, 10)).toBe(true);
    expect(sim.place(2, [1, 2], 0, 97, 10)).toBe(false);
    expect(sim.place(3, [1, 2], 0, 140, 10)).toBe(true);
    expect(sim.place(1, [1, 2], 1, 50, 10)).toBe(false);
    expect(sim.lanes.get(1)![0]!.map((c) => c.id)).toEqual([3, 1]);
    expect(sim.count).toBe(2);
  });

  it('removes a car by id and finishes placed cars normally', () => {
    const sim = new Sim(new Network(corridor(true)));
    sim.place(1, [1, 2], 1, 10, 10);
    sim.place(2, [1, 2], 0, 10, 10);
    expect(sim.remove(2)?.id).toBe(2);
    expect(sim.remove(2)).toBeUndefined();
    sim.run(60);
    expect(sim.finished.map((f) => f.id)).toEqual([1]);
    expect(sim.count).toBe(0);
  });

  it('counts how long a car has been stopped', () => {
    const sim = new Sim(new Network(corridor(false)));
    sim.place(1, [1, 2], 0, 190, 0);
    sim.run(30);
    expect(sim.byId.get(1)!.stuck).toBeGreaterThan(20);
  });
});
