import { describe, expect, it } from 'vitest';
import { Sim } from '../src/engine';
import { Network, type EdgeSpec, type NetworkSpec } from '../src/network';
import { planSignals, TIMING, webster } from '../src/timing';

describe('Webster timing', () => {
  it('gives more green to the busier phase and lengthens the cycle as demand grows', () => {
    const light = webster([0.2, 0.1]);
    const heavy = webster([0.45, 0.3]);
    expect(light.greens[0]! / light.greens[1]!).toBeCloseTo(2, 0);
    expect(heavy.cycle).toBeGreaterThan(light.cycle);
    expect(light.cycle).toBeGreaterThanOrEqual(TIMING.minCycle - 1e-9);
    expect(webster([0.6, 0.5]).cycle).toBeLessThanOrEqual(TIMING.maxCycle + 2 * TIMING.lostPerPhase);
  });
});

function corridor(): NetworkSpec {
  const xs = [0, 220, 440, 660, 880];
  const nodes = xs.map((x, i) => ({ id: i, x, z: 0 }));
  const edges: EdgeSpec[] = [];
  xs.slice(1).forEach((x, i) => edges.push({ id: i + 1, base: i + 1, from: i, to: i + 1, points: [[xs[i]!, 0], [x, 0]], lanes: 1, speed: 13, oneway: true, priority: 3 }));
  [1, 2, 3].forEach((n, k) => {
    nodes.push({ id: 10 + n, x: xs[n]!, z: -150 });
    edges.push({ id: 20 + k, base: 20 + k, from: 10 + n, to: n, points: [[xs[n]!, -150], [xs[n]!, 0]], lanes: 1, speed: 11, oneway: true, priority: 1 });
  });
  return { version: '0.5', nodes, edges, signals: [1, 2, 3].map((node) => ({ node, offset: 0, yellow: 3, phases: [] })) };
}

function stops(spec: NetworkSpec, depart: number): number {
  const s = new Sim(new Network(spec));
  s.addTrips([{ id: 1, depart, route: [1, 2, 3, 4] }]);
  let n = 0, moving = true;
  s.run(depart);
  for (let i = 0; i < 1000 && !s.finished.length; i++) {
    s.step();
    const c = s.byId.get(1);
    if (!c) continue;
    if (moving && c.v < 0.5 && c.s > 5) { n++; moving = false; }
    if (c.v > 3) moving = true;
  }
  return n;
}

describe('coordination', () => {
  it('sets a common cycle along an arterial and a green wave that saves stops', () => {
    const spec = corridor();
    const vol = (id: number) => (id < 20 ? 700 : 250);
    const plans = planSignals(spec, vol);
    const cycles = plans.map((p) => p.phases.reduce((t, ph) => t + ph.duration, 0));
    for (const c of cycles) expect(c).toBeCloseTo(cycles[0]!, 5);
    const coordinated = { ...spec, signals: plans };
    const flat = { ...spec, signals: plans.map((p) => ({ ...p, offset: 0 })) };
    const departs = Array.from({ length: 12 }, (_, i) => i * 6);
    const a = departs.reduce((t, d) => t + stops(coordinated, d), 0);
    const b = departs.reduce((t, d) => t + stops(flat, d), 0);
    expect(a).toBeLessThan(b);
    expect(a / departs.length).toBeLessThanOrEqual(1.1);
  });

  it('runs a quiet light twice for each cycle of a busy neighbour, never under the shortest cycle', () => {
    const cycles = (busy: number) => planSignals(corridor(), (id) => (id === 1 || id === 20 ? busy : 100)).map((p) => p.phases.reduce((t, ph) => t + ph.duration, 0));
    const [a, b] = cycles(760);
    expect(a!).toBeGreaterThan(2 * TIMING.minCycle);
    expect(b!).toBeCloseTo(a! / 2, 5);
    const [c, d] = cycles(400);
    expect(c!).toBeLessThan(2 * TIMING.minCycle);
    expect(d!).toBeCloseTo(c!, 5);
  });
});
