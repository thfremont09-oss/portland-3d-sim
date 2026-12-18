// @ts-expect-error node built-in, no type definitions in this package
import { readFileSync } from 'node:fs';
import { Network, type Point } from '../src/network';
import type { PlacesFile } from '../src/plans';
import type { PopulationFile } from '../src/population';
import { goreLanes } from '../src/gore';
import { busLanes, type TransitFile } from '../src/transit';
import { toSpec, type TwinGraph, type TwinNet } from '../src/twin';

const data = (name: string) => JSON.parse(readFileSync(new URL(`../../public/data/${name}`, import.meta.url), 'utf8'));

export interface Raw extends TwinNet { edges: (TwinNet['edges'][number] & { a: number; b: number; lf: number; lb: number; p: number[] })[]; zones: number[]; gates: number }

export function twinGraph(raw: Raw): TwinGraph & { both: number[] } {
  const from: number[] = [], to: number[] = [], edge: number[] = [], dir: number[] = [], lanes: number[] = [];
  raw.edges.forEach((e, i) => {
    if (e.lf) { from.push(e.a); to.push(e.b); edge.push(i); dir.push(1); lanes.push(e.lf); }
    if (e.lb) { from.push(e.b); to.push(e.a); edge.push(i); dir.push(-1); lanes.push(e.lb); }
  });
  return { n: raw.nodes.length, m: from.length, from, to, edge, dir, lanes, both: raw.edges.map((e) => (e.lf && e.lb ? 1 : 0)) };
}

export function real() {
  const raw = data('net.json') as Raw;
  goreLanes(raw, twinGraph(raw));
  for (const e of raw.edges) {
    const P: Point[] = [];
    for (let i = 0; i < e.p.length; i += 2) P.push([e.p[i]! / 10, e.p[i + 1]! / 10]);
    e.P = P;
  }
  const transit = data('transit.json') as TransitFile;
  const g = twinGraph(raw);
  const net = new Network(busLanes(toSpec(g, raw, g.both), transit.stats.wrongWayEdges ?? []));
  return { raw, g, net, transit, population: data('population.json') as PopulationFile, places: data('places.json') as PlacesFile };
}
