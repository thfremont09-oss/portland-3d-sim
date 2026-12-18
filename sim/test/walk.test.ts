import { describe, expect, it } from 'vitest';
import type { Point } from '../src/network';
import { walkable, walkNet, walkPath, type WalkStreet } from '../src/walk';
import { real } from './real';

const nodes: Point[] = [[0, 0], [100, 0], [0, 100], [-100, 0], [0, -100]];
const plus: WalkStreet[] = [1, 2, 3, 4].map((b) => ({ a: 0, b, P: [[0, 0], nodes[b]!], w: 10, cls: 'Local' }));
const nearest = (w: ReturnType<typeof walkNet>, x: number, z: number) => w.points.reduce((best, p, i) => (Math.hypot(p[0] - x, p[1] - z) < Math.hypot(w.points[best]![0] - x, w.points[best]![1] - z) ? i : best), 0);

describe('walking network', () => {
  it('lays a sidewalk down the middle of each strip the page draws beside a street', () => {
    const w = walkNet([[0, 0], [100, 0]], [{ a: 0, b: 1, P: [[0, 0], [100, 0]], w: 10 }]);
    const sides = w.links.filter((l) => l.kind === 'side');
    expect(sides.map((l) => l.points[0]![1]).sort()).toEqual([-6.1, 6.1]);
    expect(sides.every((l) => Math.abs(l.length - 100) < 1e-9)).toBe(true);
    expect(w.links.filter((l) => l.kind === 'crossing')).toHaveLength(2);
  });

  it('joins the sidewalks around a four-way junction with corners and crosswalks', () => {
    const w = walkNet(nodes, plus, [0]);
    const at = (kind: string) => w.links.filter((l) => l.kind === kind && l.node === 0);
    expect(w.links.filter((l) => l.kind === 'side')).toHaveLength(8);
    expect(at('corner')).toHaveLength(4);
    expect(at('crossing')).toHaveLength(4);
    expect(at('crossing').every((l) => l.signal && Math.abs(l.length - 12.2) < 1e-9)).toBe(true);
    expect(at('corner').every((l) => l.length < 4)).toBe(true);
  });

  it('crosses twice to reach the opposite corner', () => {
    const w = walkNet(nodes, plus);
    const path = walkPath(w, nearest(w, 6, 6), nearest(w, -6, -6))!;
    expect(path.filter((id) => w.links[id]!.kind === 'crossing')).toHaveLength(2);
  });

  it('leaves out the interstate and the roads the page draws without sidewalks', () => {
    const w = walkNet(nodes, [
      { a: 0, b: 1, P: [[0, 0], [100, 0]], w: 10, cls: 'Interstate', n: 'I-295 Northbound' },
      { a: 0, b: 2, P: [[0, 0], [0, 100]], w: 5, n: 'Ramp On From Forest Ave' },
      { a: 0, b: 3, P: [[0, 0], [-100, 0]], w: 10, n: 'Route 77 Nb' },
    ]);
    expect(w.links).toEqual([]);
  });

  it('walks the whole real street map in one piece', () => {
    const { raw } = real();
    const streets = raw.edges;
    const w = walkNet(raw.nodes.map(([x, z]) => [x / 10, z / 10] as Point), streets, raw.signals);
    expect(w.links.filter((l) => l.kind === 'side')).toHaveLength(2 * streets.filter(walkable).length);
    const seen = new Uint8Array(w.points.length), stack = [0];
    seen[0] = 1;
    while (stack.length) for (const id of w.out[stack.pop()!]!) for (const q of [w.links[id]!.from, w.links[id]!.to]) if (!seen[q]) { seen[q] = 1; stack.push(q); }
    expect(seen.every((x) => x === 1)).toBe(true);
  });
});

