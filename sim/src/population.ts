import type { Trip } from './engine';
import type { Network } from './network';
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

export function commuteTrips(people: Person[], net: Network, from: number, to: number, modes = ['drive']): DayTrips {
  const router = new Router(net);
  const trips: Trip[] = [];
  const byMode: Record<string, number> = {};
  let unrouted = 0;
  people.forEach((p, i) => {
    for (const [t, a, b, leg] of [[p.am, p.home, p.work, 0], [p.pm, p.work, p.home, 1]] as const) {
      if (t < from || t >= to || a === b) continue;
      byMode[p.mode] = (byMode[p.mode] ?? 0) + 1;
      if (!modes.includes(p.mode)) continue;
      const route = router.path(a, b);
      if (!route?.length) { unrouted++; continue; }
      trips.push({ id: i * 2 + leg + 1, depart: t - from, route });
    }
  });
  trips.sort((x, y) => x.depart - y.depart);
  return { trips, unrouted, byMode };
}
