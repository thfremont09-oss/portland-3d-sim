// @ts-expect-error node built-in, no type definitions in this package
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { crowd, type Crowd, type VenueRow } from '../src/crowd';
import type { Point } from '../src/network';
import { walkNet, type WalkStreet } from '../src/walk';

const read = (f: string) => JSON.parse(readFileSync(new URL(`../../public/data/${f}`, import.meta.url), 'utf8'));
const net = read('net.json') as { nodes: Point[]; edges: { a: number; b: number; p: number[]; w: number; n: string; cls: string }[]; zones: number[]; gates: number };
const streets: WalkStreet[] = net.edges.map((e) => ({ ...e, P: Array.from({ length: e.p.length / 2 }, (_, i) => [e.p[2 * i]! / 10, e.p[2 * i + 1]! / 10] as Point) }));
const w = walkNet(net.nodes.map(([x, z]) => [x / 10, z / 10]), streets);
const rows = read('venues.json').venues as VenueRow[];
const homes = net.zones.slice(net.gates).map((n) => net.nodes[n]!.map((v) => v / 10) as Point);
const sat = crowd(rows, w, homes, 'saturday', streets.map((e) => e.n!)), week = crowd(rows, w, homes, 'weekday', streets.map((e) => e.n!));
const oldPort = ([x, z]: readonly number[]) => x! > 560 && x! < 1000 && z! > 0 && z! < 480;
const out = (c: Crowd, hour: number, where = (_: readonly number[]) => true) => {
  const t = hour * 3600;
  let walking = 0, standing = 0;
  for (const k of c.walks) { const gone = (((t - k.depart) % 86400) + 86400) % 86400 * 1.3; if (gone < k.length && where(w.points[w.links[k.links[k.links.length >> 1]!]!.from]!)) walking++; }
  c.venues.forEach((v, i) => { if (where([v.x, v.z])) standing += c.outside(i, hour); });
  return Math.round(walking + standing);
};

describe('crowds', () => {
  it('fills the Old Port on Saturday night and empties it after closing', () => {
    expect(out(sat, 23.5, oldPort)).toBeGreaterThan(out(sat, 15, oldPort));
    expect(out(sat, 23.5, oldPort)).toBeGreaterThan(3 * out(week, 23.5, oldPort));
    expect(out(sat, 1.1, oldPort)).toBeGreaterThan(out(sat, 23.5, oldPort));
    expect(out(sat, 4)).toBeLessThan(5);
  });
  it('closes every bar by 1 AM', () => {
    sat.venues.forEach((v, i) => { if (v.kind === 'bar' || v.kind === 'club') expect(sat.inside(i, 1.01)).toBe(0); });
  });
  it('puts doors on the street in their address', () => {
    for (const name of ['Room for Improvement', 'Bonfire Country Bar', 'The Independent Ice Co']) {
      const v = sat.venues.find((x) => x.name === name)!;
      expect(streets[w.links[v.door.link]!.street!]!.n).toBe('Wharf St');
    }
  });
  it('keeps posted hours', () => {
    const i = sat.venues.findIndex((v) => v.name === 'Oxbow Blending and Bottling');
    expect(sat.inside(i, 11.9)).toBe(0);
    expect(sat.inside(i, 22.9)).toBeGreaterThan(0);
  });
  it('walks connected paths of the stated length', () => {
    for (const k of sat.walks.filter((_, i) => i % 37 === 0)) {
      let at = k.start;
      for (const id of k.links) { const l = w.links[id]!; expect([l.from, l.to]).toContain(at); at = l.from === at ? l.to : l.from; }
      const full = k.links.reduce((m, id) => m + w.links[id]!.length, 0);
      expect(k.length + k.skip).toBeLessThanOrEqual(full + 1e-6);
      expect(k.skip).toBeLessThan(w.links[k.links[0]!]!.length + 1e-6);
    }
  });
});
