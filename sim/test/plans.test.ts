import { afterEach, describe, expect, it } from 'vitest';
import { Sim } from '../src/engine';
import { Network, type Point } from '../src/network';
import { dailyPlans, PLANS, type PlacesFile } from '../src/plans';
import { decodePopulation, type Person } from '../src/population';
import { Router } from '../src/router';
import { walkNet, type WalkNet } from '../src/walk';
import { grid } from './fixtures';
import { real } from './real';

const net = new Network(grid(4, 100).spec);
const bases = new Map(net.spec.edges.map((e) => [e.base, e]));
const walk = walkNet(net.spec.nodes.map((n) => [n.x, n.z] as Point), [...bases.values()].map((e) => ({ a: e.from - 1, b: e.to - 1, P: e.points, w: 10 })));
const file: PlacesFile = {
  version: '0.1', credit: '', license: '', kinds: ['food', 'grocery', 'school'], sources: {},
  places: [
    { osm: 'node/1', name: 'Diner', kind: 'food', x: 150, z: 105 },
    { osm: 'node/2', name: 'Market', kind: 'grocery', x: 290, z: 190 },
    { osm: 'node/3', name: 'School', kind: 'school', x: 300, z: 250 },
  ],
  schools: [{ place: 2, students: 100, start: 8 * 3600, end: 14.5 * 3600, source: {} }],
};
const people: Person[] = [
  { home: 1, work: 7, am: 7.5 * 3600, pm: 17 * 3600, mode: 'drive' },
  { home: 2, work: 7, am: 8 * 3600, pm: 16.5 * 3600, mode: 'walk' },
];
const router = new Router(net);
const timeOf = (route: number[]) => route.reduce((t, id) => t + router.cost(net.edge(id)), 0);
const connected = (w: WalkNet, links: number[]) => links.slice(1).every((id, i) => {
  const a = w.links[links[i]!]!, b = w.links[id]!;
  return [a.from, a.to].some((p) => p === b.from || p === b.to);
});

describe('daily plans', () => {
  const saved = { ...PLANS };
  afterEach(() => { Object.assign(PLANS, saved); });

  it('plans the same day for the same seed', () => {
    expect(dailyPlans(people, file, net, walk, [], 3)).toEqual(dailyPlans(people, file, net, walk, [], 3));
  });

  it('drops students off before the bell and picks them up after it', () => {
    const school = dailyPlans(people, file, net, walk, []).cars.filter((c) => c.purpose === 'school');
    expect(school).toHaveLength(Math.round(100 * PLANS.byCar) * 4);
    const drops = school.filter((c) => c.stops);
    expect(drops).toHaveLength(school.length / 2);
    for (const c of drops) {
      const arrive = c.depart + timeOf(c.route), [stop] = c.stops!;
      expect(net.edge(c.route.at(-1)!).to).toBe(12);
      expect(c.place).toBe(2);
      expect(stop!.edge).toBe(c.route.at(-1));
      expect(stop!.dwell).toBeGreaterThanOrEqual(PLANS.dropOff[0]!);
      expect(stop!.dwell).toBeLessThanOrEqual(PLANS.dropOff[1]!);
      if (arrive < 12 * 3600) expect(arrive).toBeLessThanOrEqual(8 * 3600 - PLANS.early[0]! + 1e-6);
      else expect(arrive).toBeGreaterThanOrEqual(14.5 * 3600 - 1e-6);
      const back = school.find((x) => !x.stops && x.depart >= arrive + stop!.dwell - 1e-6 && x.depart <= arrive + stop!.dwell + 1e-6);
      expect(net.edge(back!.route[0]!).from).toBe(12);
    }
  });

  it('walks to lunch near work and back after eating', () => {
    Object.assign(PLANS, { extra: 2, midday: 1 });
    const lunch = dailyPlans(people, file, net, walk, []).walks.filter((w) => w.purpose === 'lunch');
    expect(lunch).toHaveLength(4);
    for (const k of [0, 2]) {
      const out = lunch[k]!, back = lunch[k + 1]!;
      expect(out.depart).toBeGreaterThanOrEqual(PLANS.lunch[0]!);
      expect(out.depart).toBeLessThanOrEqual(PLANS.lunch[1]!);
      expect(back.depart - out.depart - out.length / PLANS.walkSpeed).toBeGreaterThanOrEqual(PLANS.lunchStay[0]! - 1e-6);
      expect(connected(walk, out.links) && connected(walk, back.links)).toBe(true);
      expect(out.length).toBeLessThanOrEqual(PLANS.walkReach * 1.6);
    }
  });

  it('walks a driver from where they park to work and back', () => {
    PLANS.extra = 0;
    const { cars, walks } = dailyPlans([people[0]!], { ...file, schools: [] }, net, walk, []);
    const [inbound, outbound] = walks, work = net.spec.nodes.find((n) => n.id === 7)!;
    expect(walks).toHaveLength(2);
    expect(inbound!.depart).toBeCloseTo(7.5 * 3600 + timeOf(cars[0]!.route));
    expect(outbound!.depart + outbound!.length / PLANS.walkSpeed).toBeCloseTo(17 * 3600);
    const start = walk.points[walk.links[inbound!.links[0]!]!.from]!, end = walk.points[walk.links[outbound!.links.at(-1)!]!.to]!;
    for (const p of [start, end]) expect(Math.hypot(p[0] - work.x, p[1] - work.z)).toBeLessThanOrEqual(PLANS.parkWalk[1]! + 50);
  });

  it('walks a bus rider between the nearest stop and home and work', () => {
    PLANS.extra = 0;
    const rider: Person = { home: 1, work: 7, am: 7.5 * 3600, pm: 17 * 3600, mode: 'transit' };
    const none = dailyPlans([rider], { ...file, schools: [] }, net, walk, []).walks;
    const walks = dailyPlans([rider], { ...file, schools: [] }, net, walk, [], 7, [[100, 0], [300, 200]]).walks;
    expect(none).toHaveLength(0);
    expect(walks).toHaveLength(4);
    expect(walks.every((w) => w.purpose === 'commute' && connected(walk, w.links))).toBe(true);
  });

  it('stops on the way home: a driver drives to the shop, then home', () => {
    Object.assign(PLANS, { extra: 1, midday: 0, errandKinds: ['grocery'] });
    const cars = dailyPlans([people[0]!], { ...file, schools: [] }, net, walk, []).cars;
    expect(cars.map((c) => c.purpose)).toEqual(['commute', 'errand', 'errand']);
    const [, there, home] = cars;
    expect(there!.depart).toBe(17 * 3600);
    expect(net.edge(there!.route.at(-1)!).to).toBe(net.edge(home!.route[0]!).from);
    expect(net.edge(home!.route.at(-1)!).to).toBe(1);
    expect(home!.depart - there!.depart - timeOf(there!.route)).toBeGreaterThanOrEqual(PLANS.errandStay[0]! - 1e-6);
  });

  it('pulls a drop-off car over at the school for its dwell, then lets it go home', () => {
    const drop = dailyPlans(people, file, net, walk, []).cars.find((c) => c.purpose === 'school' && c.stops)!;
    const sim = new Sim(net);
    sim.setClock(drop.depart - 1);
    const [id] = sim.schedule([drop]);
    sim.run(600);
    const seen = sim.events.filter((e) => e.id === id);
    expect(seen.map((e) => e.type)).toEqual(['depart', 'stop', 'leave', 'arrive']);
    expect(seen[2]!.clock - seen[1]!.clock).toBeCloseTo(drop.stops![0]!.dwell, 0);
  });
});

describe('daily plans for Portland', () => {
  const { raw, net: city, population, places } = real();
  const w = walkNet(raw.nodes.map(([x, z]) => [x / 10, z / 10] as Point), raw.edges, raw.signals);
  const plans = dailyPlans(decodePopulation(population, raw.zones), places, city, w, raw.zones.slice(0, raw.gates));

  it('routes nearly every leg of the real population, on connected streets and sidewalks', () => {
    expect(plans.unrouted / plans.cars.length).toBeLessThan(0.03);
    for (const c of plans.cars) for (let i = 1; i < c.route.length; i++) expect(city.edge(c.route[i - 1]!).to).toBe(city.edge(c.route[i]!).from);
    for (const x of plans.walks) expect(connected(w, x.links)).toBe(true);
    const students = places.schools.reduce((n, s) => n + Math.round(s.students * PLANS.byCar), 0);
    expect(plans.cars.filter((c) => c.purpose === 'school' && c.stops).length).toBeGreaterThanOrEqual(students * 2 * 0.99);
    }, 60_000);
});
