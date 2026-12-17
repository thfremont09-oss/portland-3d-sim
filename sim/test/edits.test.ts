import { describe, expect, it } from 'vitest';
import { MARK_STRIDE, Sim, type Trip } from '../src/engine';
import { Network, type NetworkSpec } from '../src/network';
import { Router } from '../src/router';
import { cross, grid, IN, OUT } from './fixtures';

function busy() {
  const { spec, route } = grid(4, 120);
  const sim = new Sim(new Network(spec));
  const paths: [number, number][][] = [
    [[0, 0], [1, 0], [2, 0], [3, 0], [3, 1], [3, 2]],
    [[3, 3], [2, 3], [1, 3], [1, 2], [1, 1], [1, 0]],
    [[0, 3], [0, 2], [1, 2], [2, 2], [3, 2]],
    [[2, 0], [2, 1], [2, 2], [2, 3]],
  ];
  const trips: Trip[] = Array.from({ length: 200 }, (_, k) => ({ id: k + 1, depart: k * 0.8, route: route(paths[k % paths.length]!) }));
  sim.addTrips(trips);
  sim.run(90);
  return { sim, spec };
}

const without = (spec: NetworkSpec, base: number): NetworkSpec => ({
  ...spec,
  edges: spec.edges.filter((e) => e.base !== base),
  signals: spec.signals.map((s) => ({ ...s, phases: s.phases.map((p) => ({ ...p, green: p.green.filter((id) => spec.edges.find((e) => e.id === id)!.base !== base) })) })),
});

describe('router', () => {
  it('finds a connected path and avoids a closed street', () => {
    const { spec } = grid(3, 100);
    const r = new Router(new Network(spec));
    const net = new Network(spec);
    const p = r.path(1, 9)!;
    for (let i = 1; i < p.length; i++) expect(net.edge(p[i - 1]!).to).toBe(net.edge(p[i]!).from);
    expect(net.edge(p[p.length - 1]!).to).toBe(9);
    const closed = net.edge(p[0]!).base;
    const p2 = new Router(new Network(without(spec, closed))).path(1, 9)!;
    expect(p2.map((id) => net.edge(id).base)).not.toContain(closed);
  });
});

describe('editing a running network', () => {
  it('closing a street keeps every other car where it was and reroutes the ones that used it', () => {
    const { sim, spec } = busy();
    const closed = sim.net.edge([...sim.lanes.entries()].find(([, l]) => l.some((x) => x.length))![0]).base;
    const before = new Map([...sim.byId.values()].map((c) => [c.id, { s: c.s, base: c.route[c.idx]!.base, lane: c.lane, box: !!c.route[c.idx]!.connector }]));
    const next = new Sim(new Network(without(spec, closed)));
    const r = next.carryOver(sim);
    expect(r.kept + r.rerouted + r.dropped).toBe(before.size);
    expect(r.dropped).toBeGreaterThan(0);
    expect(next.t).toBe(sim.t);
    for (const c of next.byId.values()) {
      expect(c.route.map((e) => e.base)).not.toContain(closed);
      const was = before.get(c.id)!;
      if (!was.box) {
        expect(c.route[0]!.base).toBe(was.base);
        expect(c.s).toBeCloseTo(was.s);
      }
      const streets = c.route.filter((e) => !e.connector);
      for (let i = 1; i < streets.length; i++) expect(streets[i - 1]!.to).toBe(streets[i]!.from);
    }
    next.run(300);
    for (const lanes of next.lanes.values()) for (const l of lanes) for (let i = 1; i < l.length; i++) expect(l[i - 1]!.s - l[i]!.s).toBeGreaterThanOrEqual(4.5 - 1e-6);
  });

  it('cutting a street to one lane keeps its cars without overlaps', () => {
    const { sim, spec } = busy();
    const narrowed: NetworkSpec = { ...spec, edges: spec.edges.map((e) => ({ ...e, lanes: 1 })) };
    const next = new Sim(new Network(narrowed));
    const r = next.carryOver(sim);
    expect(r.kept + r.rerouted).toBeGreaterThan(sim.count * 0.6);
    for (const lanes of next.lanes.values()) {
      expect(lanes).toHaveLength(1);
      const l = lanes[0]!;
      for (let i = 1; i < l.length; i++) expect(l[i - 1]!.s - l[i]!.s).toBeGreaterThanOrEqual(4.5 - 1e-6);
    }
  });

  it('a speed limit change keeps every car', () => {
    const { sim, spec } = busy();
    const next = new Sim(new Network({ ...spec, edges: spec.edges.map((e) => ({ ...e, speed: e.speed * 0.6 })) }));
    const r = next.carryOver(sim);
    expect(r.kept).toBe(sim.count);
  });
});

function road(lanes: number): NetworkSpec {
  return {
    version: '0.8',
    nodes: [{ id: 1, x: 0, z: 0 }, { id: 2, x: 800, z: 0 }],
    edges: [{ id: 1, base: 1, from: 1, to: 2, points: [[0, 0], [800, 0]], lanes, speed: 15, oneway: true }],
    signals: [],
  };
}

describe('live street events', () => {
  it('cars leave a blocked lane before the cones, never drive through them, and keep flowing', () => {
    const sim = new Sim(new Network(road(2)));
    sim.addTrips(Array.from({ length: 200 }, (_, k) => ({ id: k + 1, depart: k * 3, route: [1] })));
    sim.run(60);
    const id = sim.block(1, 0, 300, 340);
    for (let t = 0; t < 700 / sim.dt; t++) {
      sim.step();
      for (const c of sim.lanes.get(1)![0]!) expect(c.s > 300 + 0.6 && c.s - 4.5 < 340 && c.change === 0).toBe(false);
    }
    expect(sim.finished.length).toBeGreaterThanOrEqual(195);
    sim.unblock(id);
    expect(sim.work.size).toBe(0);
    expect(sim.marks()).toHaveLength(0);
  });

  it('draws a taper and a line of cones for each block', () => {
    const sim = new Sim(new Network(road(2)));
    sim.block(1, 0, 300, 340);
    const m = sim.marks();
    expect(m.length % MARK_STRIDE).toBe(0);
    expect(m.length / MARK_STRIDE).toBeGreaterThanOrEqual(11 + 3);
    expect([...m].every(Number.isFinite)).toBe(true);
  });

  it('a live speed limit slows the cars on the street, and putting it back restores it', () => {
    const sim = new Sim(new Network(road(1)));
    sim.addTrips(Array.from({ length: 60 }, (_, k) => ({ id: k + 1, depart: k * 4, route: [1] })));
    sim.run(30);
    sim.setSpeed(1, 6);
    sim.run(60);
    for (const c of sim.byId.values()) expect(c.v).toBeLessThanOrEqual(6 + 0.05);
    sim.setSpeed(1);
    expect(sim.net.edge(1).speed).toBe(15);
  });

  it('cars slow down in the junction before a street whose limit was lowered', () => {
    const sim = new Sim(new Network(cross({ W: 3, E: 3 })));
    sim.net.connector(sim.net.edge(IN.W), 0, sim.net.edge(OUT.E));
    sim.setSpeed(OUT.E, 5);
    sim.place(1, [IN.W, OUT.E], 0, 40, 12);
    let entry = 0;
    for (let i = 0; i < 400 && !entry; i++) { sim.step(); const c = sim.byId.get(1); if (c?.route[c.idx]!.id === OUT.E) entry = c.v; }
    expect(entry).toBeGreaterThan(0);
    expect(entry).toBeLessThanOrEqual(5 * 1.05);
  });
});
