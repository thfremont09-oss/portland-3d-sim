import type { Scheduled } from './engine';
import { JUNCTION, type Network, type Point } from './network';
import { gateEnds, type Person } from './population';
import { Router } from './router';
import { walkPath, type WalkNet } from './walk';

export interface Place { osm: string; name: string | null; kind: string; x: number; z: number }
export interface School { place: number; students: number; start: number; end: number; source: Record<string, string> }
export interface PlacesFile { version: string; credit: string; license: string; kinds: string[]; places: Place[]; schools: School[]; sources: Record<string, string> }

export type Purpose = 'commute' | 'lunch' | 'errand' | 'school';
export interface PlannedCar extends Scheduled { purpose: Purpose; place?: number }
export interface WalkLeg { depart: number; links: number[]; length: number; purpose: Purpose; place?: number }
export interface Plans { cars: PlannedCar[]; walks: WalkLeg[]; unrouted: number }

export const PLANS = {
  extra: 0.38, midday: 0.5, near: 400, walkReach: 800, walkSpeed: 1.3,
  lunch: [41400, 48600], lunchStay: [1800, 3600], errandStay: [600, 1800], shopHours: [32400, 72000],
  byCar: 0.33, byFoot: 0.17, schoolWalk: 1600, early: [300, 1200], late: [0, 900], dropOff: [30, 90],
  lunchKinds: ['food', 'cafe'], errandKinds: ['grocery', 'shop', 'food', 'cafe', 'drink'],
  parkWalk: [60, 400], parkSpots: 6,
};

export function dailyPlans(...args: Parameters<typeof plansInSteps>): Plans {
  const work = plansInSteps(...args);
  for (;;) { const r = work.next(); if (r.done) return r.value; }
}

export function* plansInSteps(people: Person[], file: PlacesFile, net: Network, walk: WalkNet, gates: Iterable<number>, seed = 7, stops: Point[] = []): Generator<void, Plans> {
  let s = seed >>> 0;
  const rand = () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const between = ([a, b]: number[]) => a! + (b! - a!) * rand();
  const outside = new Set(gates), router = new Router(net), end = gateEnds(net, outside);
  const at = new Map(net.spec.nodes.map((n) => [n.id, [n.x, n.z] as Point]));
  const dist = (a: Point, b: Point) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  const nearest = (p: Point, of: Point[]) => of.reduce((best, q, i) => (dist(p, q) < dist(p, of[best]!) ? i : best), 0);
  const street = [...at.keys()].filter((id) => [net.out.get(id), net.into.get(id)].every((es) => es?.some((e) => !e.connector && !e.busOnly && e.speed < JUNCTION.mergeSpeed)));
  const streetAt = street.map((id) => at.get(id)!);
  const spot = (p: Point) => ({ node: street[nearest(p, streetAt)]!, point: nearest(p, walk.points) });
  const spots: ReturnType<typeof spot>[] = [];
  for (const p of file.places) { spots.push(spot([p.x, p.z])); if (spots.length % 10 === 0) yield; }
  const walkAt = new Map<number, number>();
  const pointOf = (node: number) => walkAt.get(node) ?? walkAt.set(node, nearest(at.get(node)!, walk.points)).get(node)!;
  const cars: PlannedCar[] = [], walks: WalkLeg[] = [];
  let unrouted = 0;

  const trips = new Map<string, { route: number[]; time: number } | undefined>();
  const trip = (from: number, to: number) => {
    const key = `${from}>${to}`;
    if (!trips.has(key)) {
      const route = from === to ? undefined : router.path(end(from, true), end(to, false));
      trips.set(key, route?.length ? { route, time: route.reduce((t, id) => t + router.cost(net.edge(id)), 0) } : undefined);
    }
    return trips.get(key);
  };
  const drive = (from: number, to: number, depart: number, purpose: Purpose, place?: number, dwell = 0, arrive = false): number | undefined => {
    if (from === to) return undefined;
    const found = trip(from, to);
    if (!found) { unrouted++; return undefined; }
    const { route, time } = found, last = net.edge(route.at(-1)!);
    cars.push({ kind: 'car', route, depart: arrive ? depart - time : depart, purpose, ...(place === undefined ? {} : { place }), ...(dwell ? { stops: [{ edge: last.id, s: last.length / 2, dwell }] } : {}) });
    return arrive ? dwell : time + dwell;
  };
  const paths = new Map<string, number[] | undefined>();
  const stroll = (from: number, to: number, depart: number, purpose: Purpose, place?: number, arrive = false): number | undefined => {
    const key = `${from}>${to}`;
    if (!paths.has(key)) paths.set(key, from === to ? undefined : walkPath(walk, from, to));
    const links = paths.get(key);
    if (!links?.length) return undefined;
    const length = links.reduce((m, id) => m + walk.links[id]!.length, 0), time = length / PLANS.walkSpeed;
    walks.push({ depart: arrive ? depart - time : depart, links, length, purpose, ...(place === undefined ? {} : { place }) });
    return arrive ? 0 : time;
  };
  const nearby = new Map<string, { place: number; w: number }[]>();
  const pick = (node: number, kinds: string[]): number | undefined => {
    const key = `${node}:${kinds.join()}`;
    let list = nearby.get(key);
    if (!list) {
      const here = at.get(node)!;
      list = file.places.flatMap((p, place) => {
        const d = dist(here, [p.x, p.z]);
        return kinds.includes(p.kind) && d <= PLANS.walkReach ? [{ place, w: Math.exp(-d / PLANS.near) }] : [];
      });
      nearby.set(key, list);
    }
    let r = rand() * list.reduce((t, x) => t + x.w, 0);
    return list.find((x) => (r -= x.w) < 0)?.place;
  };

  const lots = new Map<number, number[]>();
  const lot = (node: number): number | undefined => {
    let list = lots.get(node);
    if (!list) {
      const here = at.get(node)!, [lo, hi] = PLANS.parkWalk as [number, number];
      const ring = walk.points.flatMap((q, i) => (dist(here, q) >= lo && dist(here, q) <= hi ? [i] : []));
      list = ring.length ? Array.from({ length: PLANS.parkSpots }, () => ring[Math.floor(rand() * ring.length)]!) : [];
      lots.set(node, list);
    }
    return list.length ? list[Math.floor(rand() * list.length)] : undefined;
  };
  const stopAt = new Map<number, number | undefined>();
  const stop = (node: number) => {
    if (!stopAt.has(node)) stopAt.set(node, stops.length ? nearest(stops[nearest(at.get(node)!, stops)]!, walk.points) : undefined);
    return stopAt.get(node);
  };

  const pMidday = (PLANS.extra * PLANS.midday) / 2, pErrand = PLANS.extra * (1 - PLANS.midday);
  let done = 0;
  for (const p of people) {
    if (++done % 10 === 0) yield;
    if (p.mode === 'home') continue;
    const atWork = !outside.has(p.work), atHome = !outside.has(p.home);
    if (atWork && rand() < pMidday) {
      const place = pick(p.work, PLANS.lunchKinds);
      if (place !== undefined) {
        const out = between(PLANS.lunch), there = stroll(pointOf(p.work), spots[place]!.point, out, 'lunch', place);
        if (there !== undefined) stroll(spots[place]!.point, pointOf(p.work), out + there + between(PLANS.lunchStay), 'lunch', place);
      }
    }
    const open = p.pm >= PLANS.shopHours[0]! && p.pm < PLANS.shopHours[1]!;
    const errand = atWork && open && rand() < pErrand && (p.mode === 'drive' || (p.mode === 'walk' && atHome)) ? pick(p.work, PLANS.errandKinds) : undefined;
    const shop = errand === undefined ? undefined : spots[errand]!;
    if (p.mode === 'drive' || p.mode === 'passenger') {
      const go = p.mode === 'drive' ? drive(p.home, p.work, p.am, 'commute') : trip(p.home, p.work)?.time;
      const parked = atWork ? lot(p.work) : undefined;
      if (parked !== undefined) {
        if (go !== undefined) stroll(parked, pointOf(p.work), p.am + go, 'commute');
        stroll(pointOf(p.work), parked, p.pm, 'commute', undefined, true);
      }
    }
    if (p.mode === 'transit') {
      const ride = trip(p.home, p.work)?.time, home = atHome ? stop(p.home) : undefined, work = atWork ? stop(p.work) : undefined;
      if (home !== undefined) {
        stroll(pointOf(p.home), home, p.am, 'commute');
        if (ride !== undefined) stroll(home, pointOf(p.home), p.pm + ride, 'commute');
      }
      if (work !== undefined) {
        if (ride !== undefined) stroll(work, pointOf(p.work), p.am + ride, 'commute');
        stroll(pointOf(p.work), work, p.pm, 'commute');
      }
    }
    if (p.mode === 'drive') {
      const there = shop && drive(p.work, shop.node, p.pm, 'errand', errand);
      if (!shop || there === undefined) drive(p.work, p.home, p.pm, 'commute');
      else drive(shop.node, p.home, p.pm + there + between(PLANS.errandStay), 'errand', errand);
    } else if (p.mode === 'walk' && atWork && atHome) {
      stroll(pointOf(p.home), pointOf(p.work), p.am, 'commute');
      const there = shop && stroll(pointOf(p.work), shop.point, p.pm, 'errand', errand);
      if (!shop || there === undefined) stroll(pointOf(p.work), pointOf(p.home), p.pm, 'commute');
      else stroll(shop.point, pointOf(p.home), p.pm + there + between(PLANS.errandStay), 'errand', errand);
    }
  }

  const homes = people.filter((p) => p.mode !== 'home' && !outside.has(p.home)).map((p) => p.home);
  for (const school of file.schools) {
    const place = file.places[school.place]!, where = spots[school.place]!, here: Point = [place.x, place.z];
    for (let k = Math.round(school.students * PLANS.byCar); k > 0 && homes.length; k--) {
      if (k % 10 === 0) yield;
      const home = homes[Math.floor(rand() * homes.length)]!;
      for (const arrive of [school.start - between(PLANS.early), school.end + between(PLANS.late)]) {
        const wait = drive(home, where.node, arrive, 'school', school.place, between(PLANS.dropOff), true);
        if (wait !== undefined) drive(where.node, home, arrive + wait, 'school', school.place);
      }
    }
    const walkers = homes.filter((h) => dist(at.get(h)!, here) <= PLANS.schoolWalk);
    for (let k = Math.round(school.students * PLANS.byFoot); k > 0 && walkers.length; k--) {
      if (k % 10 === 0) yield;
      const from = pointOf(walkers[Math.floor(rand() * walkers.length)]!);
      if (stroll(from, where.point, school.start - between(PLANS.early), 'school', school.place, true) !== undefined) stroll(where.point, from, school.end + between(PLANS.late), 'school', school.place);
    }
  }
  return { cars, walks, unrouted };
}
