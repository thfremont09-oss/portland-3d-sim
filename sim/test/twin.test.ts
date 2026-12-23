import { describe, expect, it } from 'vitest';
import { Network } from '../src/network';
import { toSpec, type TwinGraph, type TwinNet } from '../src/twin';

const net: TwinNet = {
  nodes: [[0, 0], [1000, 0], [1000, -1000], [2000, 0]],
  edges: [
    { P: [[0, 0], [100, 0]], sp: 25, w: 10, cls: 'Minor Arterial' },
    { P: [[100, 0], [100, -100]], sp: 30, w: 6 },
    { P: [[100, 0], [200, 0]], sp: 25, w: 10 },
  ],
  signals: [1, 3],
};

const g: TwinGraph = {
  n: 4, m: 4,
  from: [0, 1, 2, 3], to: [1, 0, 1, 1], edge: [0, 0, 1, 2], dir: [1, -1, -1, -1], lanes: [1, 1, 2, 1],
};

describe('world-side graph to engine network', () => {
  const spec = toSpec(g, net, [1, 0, 0]);

  it('makes one engine edge per directed link, keeping the street as base', () => {
    expect(spec.edges.map((e) => [e.id, e.base, e.reversed])).toEqual([[0, 0, false], [1, 0, true], [2, 1, true], [3, 2, true]]);
    expect(spec.edges[1]!.points).toEqual([[100, 0], [0, 0]]);
    expect(spec.edges[0]!.speed).toBeCloseTo(11.176);
    expect(spec.edges.map((e) => e.oneway)).toEqual([false, false, true, true]);
    expect(spec.edges.map((e) => e.priority)).toEqual([3, 3, 1, 1]);
  });

  it('writes contract version 0.14', () => {
    expect(spec.version).toBe('0.14');
  });

  it('converts node positions from tenths of a meter', () => {
    expect(spec.nodes[1]).toEqual({ id: 1, x: 100, z: 0 });
  });

  it('puts signals only where three or more links arrive, splitting them into two phases', () => {
    expect(spec.signals.map((s) => s.node)).toEqual([1]);
    const [a, b] = spec.signals[0]!.phases;
    expect([...a!.green, ...b!.green].sort()).toEqual([0, 2, 3]);
    expect(a!.green).toContain(2);
    expect(b!.green).toEqual(expect.arrayContaining([0, 3]));
    expect(() => new Network(spec)).not.toThrow();
  });
});

describe('left-turn bays', () => {
  const split = (inFrom: [number, number]): ReturnType<typeof toSpec> => toSpec(
    { n: 5, m: 6, from: [1, 0, 0, 3, 0, 4], to: [0, 2, 3, 0, 4, 0], edge: [0, 1, 2, 2, 3, 3], dir: [1, 1, 1, -1, 1, -1], lanes: [2, 1, 1, 1, 1, 1] },
    {
      nodes: [[1000, 0], [inFrom[0] * 10, inFrom[1] * 10], [3000, 200], [1000, -1000], [1000, 1000]],
      edges: [
        { P: [inFrom, [100, 0]], sp: 25, w: 10.4 },
        { P: [[100, 0], [300, 20]], sp: 25, w: 8 },
        { P: [[100, 0], [100, -100]], sp: 25, w: 10 },
        { P: [[100, 0], [100, 100]], sp: 25, w: 10 },
      ],
      signals: [],
    },
    [0, 0, 1, 1],
  );

  it('gives a wide one-way street a bay before a junction', () => {
    expect(split([300, -150]).edges[0]!.bay).toBeGreaterThan(0);
  });

  it('leaves it out where the two halves of a divided street meet at a point', () => {
    expect(split([300, -20]).edges[0]!.bay).toBeUndefined();
  });
});

describe('the Casco Bay Bridge', () => {
  const twin: TwinNet = {
    nodes: [[0, 0], [3000, 0], [3000, 1000], [0, 1000]],
    edges: [
      { P: [[0, 0], [300, 0]], sp: 30, w: 12, n: 'Route 77 Sb' },
      { P: [[300, 100], [0, 100]], sp: 30, w: 12, n: 'Route 77 Nb' },
    ],
    signals: [],
  };
  const graph: TwinGraph = { n: 4, m: 2, from: [0, 2], to: [1, 3], edge: [0, 1], dir: [1, 1], lanes: [2, 2] };

  it('closes the southbound street where it leaves the map and holds the northbound one where it arrives', () => {
    const [b] = toSpec(graph, twin, [0, 0]).bridges!;
    expect(b!.name).toBe('Casco Bay Bridge');
    expect(b!.gates).toEqual([0]);
    expect(b!.landings).toEqual([1]);
    expect(b!.source).toBe('guess');
    expect(b!.openings.length).toBeGreaterThan(0);
  });

  it('is left out where the streets go on past it', () => {
    const on: TwinGraph = { n: 4, m: 3, from: [0, 2, 1], to: [1, 3, 2], edge: [0, 1, 1], dir: [1, 1, -1], lanes: [2, 2, 2] };
    expect(toSpec(on, twin, [0, 0]).bridges).toEqual([]);
  });
});

