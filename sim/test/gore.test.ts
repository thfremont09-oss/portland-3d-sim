import { describe, expect, it } from 'vitest';
import { Sim, type Trip } from '../src/engine';
import { goreLanes } from '../src/gore';
import { Network, type Point } from '../src/network';
import { toSpec } from '../src/twin';
import { drawnOverlaps } from './fixtures';
import { twinGraph, type Raw } from './real';

const pack = (P: Point[]) => P.flatMap(([x, z]) => [x * 10, z * 10]);
const unpack = (p: number[]): Point[] => Array.from({ length: p.length / 2 }, (_, i) => [p[2 * i]! / 10, p[2 * i + 1]! / 10]);
const road = (a: number, b: number, P: Point[], lanes: number, w: number) => ({ a, b, p: pack(P), P, lf: lanes, lb: 0, w, sp: 50, cls: 'Interstate', n: '' });

function freeway(ramp: Point[], from: 'ramp' | 'main'): Raw {
  const main = [road(0, 1, [[-1500, 0], [0, 0]], 2, 8.5), road(1, 2, [[0, 0], [1500, 0]], 2, 8.5)];
  const r = from === 'ramp' ? road(3, 1, ramp, 1, 5) : road(1, 3, ramp, 1, 5);
  return { nodes: [[-15000, 0], [0, 0], [15000, 0], [ramp[from === 'ramp' ? 0 : ramp.length - 1]![0] * 10, ramp[from === 'ramp' ? 0 : ramp.length - 1]![1] * 10]], edges: [...main, r], signals: [], zones: [], gates: 0 };
}

const onRamp: Point[] = [[-700, 60], [-250, 10.4], [0, 0]];

function settle(raw: Raw) {
  const g = twinGraph(raw);
  goreLanes(raw, g);
  for (const e of raw.edges) e.P = unpack(e.p);
  return new Network(toSpec(g, raw, g.both));
}

describe('gore lanes', () => {
  it('moves a ramp that slides into the freeway beside it as an acceleration lane with a taper', () => {
    const raw = freeway(onRamp, 'ramp');
    expect(goreLanes(raw, twinGraph(raw))).toBe(1);
    const P = unpack(raw.edges[2]!.p);
    expect(P[0]).toEqual(onRamp[0]);
    expect(P.at(-1)).toEqual([0, 0]);
    const beside = P.filter(([x]) => x > -120 && x < -70).map(([, z]) => z);
    expect(beside.length).toBeGreaterThan(5);
    for (const z of beside) expect(z).toBeCloseTo(4.8, 1);
    const taper = P.find(([x]) => x > -33 && x < -27)!;
    expect(taper[1]).toBeGreaterThan(1.8);
    expect(taper[1]).toBeLessThan(3);
    expect(raw.edges[0]!.p).toEqual(pack([[-1500, 0], [0, 0]]));
  });

  it('starts an off-ramp that peels away slowly with a short taper and a deceleration lane', () => {
    const raw = freeway([[0, 0], [250, 10.4], [700, 60]], 'main');
    expect(goreLanes(raw, twinGraph(raw))).toBe(1);
    const P = unpack(raw.edges[2]!.p);
    expect(P[0]).toEqual([0, 0]);
    for (const [, z] of P.filter(([x]) => x > 40 && x < 120)) expect(z).toBeCloseTo(4.8, 1);
  });

  it('leaves a ramp that meets the freeway at a real angle alone', () => {
    const raw = freeway([[-500, 200], [-150, 60], [0, 0]], 'ramp');
    expect(goreLanes(raw, twinGraph(raw))).toBe(0);
  });

  it('drives ramp cars along the acceleration lane without drawing them on freeway cars', () => {
    const sim = new Sim(settle(freeway(onRamp, 'ramp'))), trips: Trip[] = [];
    expect(sim.net.edge(2).mergeInto?.id).toBe(0);
    let id = 1;
    for (let t = 0; t < 600; t += 2) trips.push({ id: id++, depart: t, route: [0, 1] });
    const first = id;
    for (let t = 0; t < 600; t += 7) trips.push({ id: id++, depart: t, route: [2, 1] });
    sim.addTrips(trips);
    let pairs = 0, slide = 0;
    for (let k = 0; k < 600 / sim.dt; k++) {
      sim.step();
      pairs += drawnOverlaps(sim).length;
      for (const c of sim.byId.values()) if (c.blend > 0) slide = Math.max(slide, Math.hypot(c.bx, c.bz));
    }
    expect(pairs).toBe(0);
    expect(slide).toBeLessThan(5);
    expect(sim.finished.filter((f) => f.id >= first).length).toBeGreaterThan(70);
  });
});
