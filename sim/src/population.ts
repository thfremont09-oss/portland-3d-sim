import type { Trip } from './engine';
import type { Edge, Network } from './network';
import { Router } from './router';

export interface PopulationFile {
  version: string;
  fields: string[];
  unit: number;
  modes: string[];
  gates: number;
  count: number;
  data: string;
  sources?: Record<string, string>;
}

export interface Person { home: number; work: number; am: number; pm: number; mode: string }

export function decodePopulation(file: PopulationFile, zones: ArrayLike<number>): Person[] {
  const bin = Uint8Array.from(atob(file.data), (c) => c.charCodeAt(0));
  const v = new Uint16Array(bin.buffer, bin.byteOffset, bin.byteLength / 2);
  const n = file.fields.length;
  const at = (k: string) => file.fields.indexOf(k);
  const [h, w, am, pm, m] = ['home', 'work', 'am', 'pm', 'mode'].map(at) as [number, number, number, number, number];
  const out: Person[] = [];
  for (let i = 0; i < v.length; i += n) {
    out.push({ home: zones[v[i + h]!]!, work: zones[v[i + w]!]!, am: v[i + am]! * file.unit, pm: v[i + pm]! * file.unit, mode: file.modes[v[i + m]!]! });
  }
  return out;
}

export interface DayTrips { trips: Trip[]; unrouted: number; byMode: Record<string, number> }

export interface RouteOptions { modes?: string[]; time?: (e: Edge) => number; variants?: number; spread?: number; seed?: number; gates?: Iterable<number> }

export function gateEnds(net: Network, gates: Iterable<number>): (node: number, start: boolean) => number {
  const list = [...gates], at = new Map(net.spec.nodes.map((n) => [n.id, n])), memo = new Map<string, number>();
  const usable = (n: number, start: boolean) => (start ? net.out : net.into).get(n)?.some((e) => !e.connector && !e.busOnly) ?? false;
  return (node, start) => {
    if (usable(node, start) || !list.includes(node)) return node;
    const key = `${node}:${start}`, p = at.get(node)!;
    if (!memo.has(key)) memo.set(key, list.filter((g) => usable(g, start)).reduce((best, g) => (best === node || Math.hypot(at.get(g)!.x - p.x, at.get(g)!.z - p.z) < Math.hypot(at.get(best)!.x - p.x, at.get(best)!.z - p.z) ? g : best), node));
    return memo.get(key)!;
  };
}

export function commuteTrips(people: Person[], net: Network, from: number, to: number, opts: RouteOptions = {}): DayTrips {
  const { modes = ['drive'], time, variants = 8, spread = 0.35, seed = 7, gates = [] } = opts;
  const end = gateEnds(net, gates);
  const base = new Router(net, time);
  const routers = Array.from({ length: variants }, (_, k) => {
    const noise = new Map<number, number>();
    let s = seed * 9973 + k * 7919 + 1;
    const rand = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    for (const id of net.edges.keys()) noise.set(id, Math.exp(spread * Math.sqrt(-2 * Math.log(rand() || 1e-9)) * Math.cos(2 * Math.PI * rand())));
    return new Router(net, (e) => base.cost(e) * noise.get(e.id)!);
  });
  const trips: Trip[] = [];
  const byMode: Record<string, number> = {};
  let unrouted = 0;
  people.forEach((p, i) => {
    for (const [t, a, b, leg] of [[p.am, p.home, p.work, 0], [p.pm, p.work, p.home, 1]] as const) {
      if (p.mode === 'home' || t < from || t >= to || a === b) continue;
      byMode[p.mode] = (byMode[p.mode] ?? 0) + 1;
      if (!modes.includes(p.mode)) continue;
      const route = routers[i % variants]!.path(end(a, true), end(b, false));
      if (!route?.length) { unrouted++; continue; }
      trips.push({ id: i * 2 + leg + 1, depart: t - from, route });
    }
  });
  trips.sort((x, y) => x.depart - y.depart);
  return { trips, unrouted, byMode };
}
