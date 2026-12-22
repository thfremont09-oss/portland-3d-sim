import type { Point } from './network';
import type { WalkNet } from './walk';

export type VenueRow = [name: string | null, kind: string, x: number, z: number, size: number, weekday: number[] | null, saturday: number[] | null, street?: string | null];
export type Day = 'weekday' | 'saturday';
export interface Door { link: number; s: number }
export interface Venue { name: string | null; kind: string; x: number; z: number; size: number; hours: [number, number] | null; busy: number; door: Door }
export interface CrowdWalk { depart: number; links: number[]; length: number; skip: number; start: number; group: number; mate: number; rank: number; from: number; to: number }
export interface Crowd { venues: Venue[]; walks: CrowdWalk[]; inside: (venue: number, hour: number) => number; outside: (venue: number, hour: number) => number }

type Curve = [hour: number, full: number][];
interface Kind { size: number; stay: number; outside: number; open: Record<Day, [number, number]>; full: Record<Day, Curve> }

const same = (open: [number, number], full: Curve): Pick<Kind, 'open' | 'full'> => ({ open: { weekday: open, saturday: open }, full: { weekday: full, saturday: full } });

// Rough guesses, except the 1 AM limit (Maine law, Title 28-A, section 4) and hours posted in OpenStreetMap.
export const KINDS: Record<string, Kind> = {
  food: { size: 60, stay: 1.25, outside: 0.07, open: { weekday: [11, 22], saturday: [10, 23] }, full: { weekday: [[11, 0.05], [12.5, 0.3], [15, 0.1], [18.5, 0.6], [20.5, 0.35], [22, 0.05]], saturday: [[10, 0.3], [12.5, 0.6], [15.5, 0.3], [18.5, 0.9], [20.5, 0.8], [22, 0.35], [23, 0.1]] } },
  quick: { size: 30, stay: 0.5, outside: 0.08, open: { weekday: [8, 22], saturday: [8, 26] }, full: { weekday: [[8, 0.1], [12.5, 0.5], [15, 0.15], [18, 0.4], [22, 0.05]], saturday: [[8, 0.1], [12.5, 0.6], [15, 0.3], [18.5, 0.5], [22, 0.4], [24.5, 0.7], [25.4, 1], [26, 0.2]] } },
  cafe: { size: 25, stay: 0.7, outside: 0.12, open: { weekday: [6.5, 17], saturday: [7, 17] }, full: { weekday: [[6.5, 0.2], [8.5, 0.7], [11, 0.4], [17, 0.1]], saturday: [[7, 0.2], [10, 1], [13, 0.7], [17, 0.15]] } },
  bar: { size: 100, stay: 1, outside: 0.22, open: { weekday: [15, 25], saturday: [12, 25] }, full: { weekday: [[11, 0.05], [15, 0.08], [17.5, 0.35], [20, 0.35], [22, 0.25], [24, 0.12], [25, 0.05]], saturday: [[11, 0.1], [15, 0.3], [18, 0.5], [20, 0.65], [22, 0.95], [24, 1], [24.75, 0.9], [25, 0.75]] } },
  club: { size: 280, stay: 1.75, outside: 0.2, open: { weekday: [20, 25], saturday: [20, 25] }, full: { weekday: [[20, 0], [23, 0.12], [25, 0.08]], saturday: [[20, 0.05], [22, 0.45], [23.5, 0.9], [24.75, 0.9], [25, 0.75]] } },
  brewery: { size: 80, stay: 1.25, outside: 0.15, open: { weekday: [12, 20], saturday: [12, 21] }, full: { weekday: [[12, 0.1], [17.5, 0.45], [20, 0.15]], saturday: [[12, 0.3], [15.5, 0.9], [19, 0.6], [21, 0.2]] } },
  show: { size: 150, stay: 2.4, outside: 0.03, open: { weekday: [18.5, 22.5], saturday: [18.5, 23] }, full: { weekday: [[18.5, 0], [19.75, 0.15], [22, 0.15], [22.5, 0]], saturday: [[18.5, 0.02], [19.9, 0.6], [22.4, 0.6], [23, 0]] } },
  museum: { size: 80, stay: 1.25, outside: 0.03, ...same([10, 17], [[10, 0.1], [13, 0.4], [17, 0.1]]) },
  grocery: { size: 25, stay: 0.4, outside: 0.02, ...same([7, 21], [[7, 0.15], [12, 0.45], [17.5, 0.6], [21, 0.1]]) },
  shop: { size: 14, stay: 0.35, outside: 0.03, open: { weekday: [10, 18], saturday: [10, 19] }, full: { weekday: [[10, 0.1], [13, 0.35], [18, 0.15]], saturday: [[10, 0.3], [14, 1], [17, 0.7], [19, 0.2]] } },
};

export const CROWD = {
  speed: 1.3, step: 0.25, reach: 700, park: [60, 400], spots: 14, hop: 300, hopping: 0.35, hotel: 0.12, home: 0.18,
  cluster: 180, clusterFull: 6, quiet: 0.45, together: [0.25, 0.7, 0.85, 1], spill: 0.45, linger: 0.4, lunch: 0.5,
};
export const SEASONS: Record<string, number> = { summer: 1, fall: 0.85, spring: 0.75, winter: 0.6 };
const NIGHT = new Set(['bar', 'club']);

export const along = (curve: Curve, h: number): number => {
  if (h <= curve[0]![0]) return h === curve[0]![0] ? curve[0]![1] : 0;
  for (let i = 1; i < curve.length; i++) {
    const [a, x] = curve[i - 1]!, [b, y] = curve[i]!;
    if (h <= b) return x + ((y - x) * (h - a)) / (b - a);
  }
  return curve.at(-1)![1];
};
const lateHour = (h: number) => (h < 5 ? h + 24 : h);

export function doorOf(w: WalkNet, x: number, z: number, on?: Set<number>): Door {
  let best: Door = { link: -1, s: 0 }, top = Infinity;
  for (const l of w.links) {
    if (l.kind !== 'side' || (on && !on.has(l.street!))) continue;
    let run = 0;
    for (let i = 1; i < l.points.length; i++) {
      const [ax, az] = l.points[i - 1]!, [bx, bz] = l.points[i]!, dx = bx - ax, dz = bz - az, L2 = dx * dx + dz * dz || 1, len = Math.sqrt(L2);
      const u = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / L2)), d = Math.hypot(ax + dx * u - x, az + dz * u - z);
      if (d < top) { top = d; best = { link: l.id, s: Math.max(0.5, Math.min(l.length - 0.5, run + len * u)) }; }
      run += len;
    }
  }
  return on && top > 45 ? doorOf(w, x, z) : best;
}

export interface Tree { dist: Float64Array; via: Int32Array }
export function treeFrom(w: WalkNet, door: Door, reach: number): Tree {
  const dist = new Float64Array(w.points.length).fill(Infinity), via = new Int32Array(w.points.length).fill(-1), l = w.links[door.link]!;
  const heap: [number, number][] = [];
  const push = (d: number, p: number) => {
    heap.push([d, p]);
    for (let i = heap.length - 1; i > 0;) { const j = (i - 1) >> 1; if (heap[j]![0] <= heap[i]![0]) break; [heap[i], heap[j]] = [heap[j]!, heap[i]!]; i = j; }
  };
  const pop = () => {
    const top = heap[0]!, last = heap.pop()!;
    if (heap.length) {
      heap[0] = last;
      for (let i = 0; ;) { const a = 2 * i + 1, b = a + 1; let m = i; if (a < heap.length && heap[a]![0] < heap[m]![0]) m = a; if (b < heap.length && heap[b]![0] < heap[m]![0]) m = b; if (m === i) break; [heap[i], heap[m]] = [heap[m]!, heap[i]!]; i = m; }
    }
    return top;
  };
  dist[l.from] = door.s; push(door.s, l.from);
  if (l.length - door.s < dist[l.to]!) { dist[l.to] = l.length - door.s; push(l.length - door.s, l.to); }
  while (heap.length) {
    const [d, p] = pop();
    if (d > dist[p]!) continue;
    for (const id of w.out[p]!) {
      const k = w.links[id]!, q = k.from === p ? k.to : k.from, e = d + k.length;
      if (id !== door.link && e < dist[q]! && e <= reach) { dist[q] = e; via[q] = id; push(e, q); }
    }
  }
  return { dist, via };
}

export interface Way { links: number[]; length: number; skip: number; start: number; back: number; last: number }
export function wayTo(w: WalkNet, tree: Tree, door: Door, point: number, end?: Door): Way | undefined {
  if (!Number.isFinite(tree.dist[point]!)) return undefined;
  const mid: number[] = [], first = w.links[door.link]!;
  let p = point;
  while (tree.via[p]! >= 0) { const l = w.links[tree.via[p]!]!; mid.push(l.id); p = l.from === p ? l.to : l.from; }
  const links = [door.link, ...mid.reverse()], skip = p === first.to ? door.s : first.length - door.s, start = p === first.to ? first.from : first.to;
  let length = tree.dist[point]!, back = 0, last = point;
  if (end) {
    const l = w.links[end.link]!, go = l.from === point ? end.s : l.length - end.s;
    links.push(l.id); length += go; back = l.length - go; last = l.from === point ? l.to : l.from;
  }
  return { links, length, skip, start, back, last };
}
const reverse = (x: Way): Way => ({ links: [...x.links].reverse(), length: x.length, skip: x.back, start: x.last, back: x.skip, last: x.start });

export function crowd(rows: VenueRow[], w: WalkNet, homes: Point[], day: Day, names: string[] = [], seed = 11): Crowd {
  const work = crowdInSteps(rows, w, homes, day, names, seed);
  for (;;) { const r = work.next(); if (r.done) return r.value; }
}

export function* crowdInSteps(rows: VenueRow[], w: WalkNet, homes: Point[], day: Day, names: string[] = [], seed = 11): Generator<void, Crowd> {
  let s = seed >>> 0;
  const rand = () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const some = <T,>(list: T[]): T => list[Math.floor(rand() * list.length)]!;
  const near = (a: { x: number; z: number }, b: { x: number; z: number }) => Math.hypot(a.x - b.x, a.z - b.z);
  const hotels = rows.filter((r) => r[1] === 'hotel').map(([, , x, z]) => ({ x, z, door: doorOf(w, x, z) }));
  const flat = homes.map(([x, z]) => ({ x, z, door: doorOf(w, x, z) }));
  const nights = rows.filter((r) => NIGHT.has(r[1])).map(([, , x, z]) => ({ x, z }));
  yield;
  const venues: Venue[] = [], byName = new Map<string, Set<number>>();
  names.forEach((n, i) => (byName.get(n) ?? byName.set(n, new Set()).get(n)!).add(i));
  for (const [name, kind, x, z, size, weekday, saturday, street] of rows) {
    if (!KINDS[kind]) continue;
    const K = KINDS[kind]!, posted = day === 'saturday' ? saturday : weekday, around = nights.filter((n) => near(n, { x, z }) < CROWD.cluster).length;
    const hours = posted ? (posted.length ? [posted[0]!, Math.min(posted[1]!, NIGHT.has(kind) ? 25 : 28)] as [number, number] : null) : K.open[day];
    venues.push({ name, kind, x, z, size: size || K.size, hours, busy: CROWD.quiet + (1 - CROWD.quiet) * Math.min(1, around / CROWD.clusterFull), door: doorOf(w, x, z, street ? byName.get(street) : undefined) });
    if (venues.length % 10 === 0) yield;
  }
  const inside = (v: number, hour: number) => {
    const o = venues[v]!, h = lateHour(hour);
    return !o.hours || h < o.hours[0] || h >= o.hours[1] ? 0 : o.size * o.busy * along(KINDS[o.kind]!.full[day], h);
  };
  const outside = (v: number, hour: number) => {
    const o = venues[v]!, h = lateHour(hour), now = inside(v, hour) * KINDS[o.kind]!.outside;
    if (!NIGHT.has(o.kind) || !o.hours || h < o.hours[1] || h > o.hours[1] + CROWD.linger) return now;
    return o.size * o.busy * along(KINDS[o.kind]!.full[day], o.hours[1] - 0.01) * CROWD.spill * (1 - (h - o.hours[1]) / CROWD.linger);
  };

  const walks: CrowdWalk[] = [], spread = (lo: number, hi: number, x: number, z: number) => w.points.flatMap((p, i) => { const d = Math.hypot(p[0] - x, p[1] - z); return d >= lo && d <= hi ? [i] : []; });
  let group = 0;
  for (const [i, v] of venues.entries()) {
    if (!v.hours) continue;
    yield;
    const K = KINDS[v.kind]!, tree = treeFrom(w, v.door, CROWD.reach), at = (d: Door): Way | undefined => {
      const l = w.links[d.link]!;
      if (d.link === v.door.link) return undefined;
      return wayTo(w, tree, v.door, tree.dist[l.from]! + d.s < tree.dist[l.to]! + l.length - d.s ? l.from : l.to, d);
    };
    const reach = (list: (Way | undefined)[]) => list.filter((x): x is Way => !!x && x.length > 3);
    const ring = spread(CROWD.park[0]!, CROWD.park[1]!, v.x, v.z), parked = reach(ring.length ? Array.from({ length: CROWD.spots }, () => wayTo(w, tree, v.door, some(ring))) : []);
    const hops = venues.flatMap((o, j) => (j !== i && near(v, o) < CROWD.hop && KINDS[o.kind]!.outside >= 0.05 ? [{ j, way: at(o.door) }] : [])).filter((x): x is { j: number; way: Way } => !!x.way && x.way.length > 3);
    const beds = reach(hotels.filter((h) => near(h, v) < CROWD.reach).map((h) => at(h.door)));
    const own = reach(flat.filter((h) => near(h, v) < CROWD.reach).map((h) => at(h.door)));
    const send = (people: number, hour: number, arriving: boolean) => {
      let left = Math.floor(people + rand());
      while (left > 0) {
        const r = rand(), n = Math.min(left, 1 + CROWD.together.findIndex((q) => r <= q)), t = rand(), open = hops.filter((o) => inside(o.j, hour) > 0);
        left -= n;
        let from = -1, way: Way | undefined;
        if (arriving && t < CROWD.hopping && open.length) { const o = some(open); from = o.j; way = o.way; }
        else if (t > 1 - CROWD.hotel && beds.length) way = some(beds);
        else if (t > 1 - CROWD.hotel - CROWD.home && own.length) way = some(own);
        else if (parked.length) way = some(parked);
        if (!way) continue;
        const x = arriving ? reverse(way) : way, depart = (hour + rand() * CROWD.step) * 3600 - (arriving ? way.length / CROWD.speed : 0), rank = rand();
        for (let mate = 0; mate < n; mate++) walks.push({ depart, links: x.links, length: x.length, skip: x.skip, start: x.start, group, mate, rank, from: arriving ? from : i, to: arriving ? i : -1 });
        group++;
      }
    };
    for (let h = Math.max(5, v.hours[0]); h < v.hours[1] + 0.001; h += CROWD.step) {
      const now = inside(i, h % 24), next = h + CROWD.step >= v.hours[1] ? 0 : inside(i, (h + CROWD.step) % 24), quiet = day === 'weekday' && h > 11 && h < 14 ? CROWD.lunch : 1;
      const churn = Math.min(now, (now / K.stay) * CROWD.step), out = next === 0 ? now : churn + Math.max(0, now - next - churn), into = next === 0 ? 0 : Math.max(0, next - now + out);
      send(into * quiet, h, true);
      if (next === 0) for (let k = 0; k < 4; k++) send(out * [0.45, 0.3, 0.15, 0.1][k]! * quiet, h + CROWD.step * (NIGHT.has(v.kind) ? 0.6 : 0.2) + k * 0.12, false);
      else send(out * (1 - CROWD.hopping) * quiet, h, false);
    }
  }
  return { venues, walks, inside, outside };
}
