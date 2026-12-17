import { describe, expect, it } from 'vitest';
import { Sim, type Crossing, type Trip } from '../src/engine';
import { conflicts, Network } from '../src/network';
import { cross, IN, OUT, type Arm, drawnOverlaps } from './fixtures';

const net = new Network(cross());
const move = (from: Arm, to: Arm) => [net.edge(IN[from]), net.edge(OUT[to])] as const;
const clash = (a: readonly [ReturnType<typeof net.edge>, ReturnType<typeof net.edge>], b: typeof a) =>
  conflicts(a[0], a[1], b[0], b[1]);

describe('conflict geometry, right-hand traffic', () => {
  it('a left turn crosses oncoming traffic going straight', () => {
    expect(clash(move('S', 'W'), move('N', 'S'))).toBe(true);
  });
  it('a right turn does not cross oncoming traffic', () => {
    expect(clash(move('S', 'E'), move('N', 'S'))).toBe(false);
  });
  it('opposing through movements do not cross', () => {
    expect(clash(move('S', 'N'), move('N', 'S'))).toBe(false);
  });
  it('perpendicular through movements cross', () => {
    expect(clash(move('S', 'N'), move('W', 'E'))).toBe(true);
  });
  it('two movements into the same street conflict', () => {
    expect(clash(move('S', 'E'), move('W', 'E'))).toBe(true);
  });
  it('opposing left turns pass in front of each other', () => {
    expect(clash(move('S', 'W'), move('N', 'E'))).toBe(false);
  });
  it('opposing right turns do not meet', () => {
    expect(clash(move('S', 'E'), move('N', 'W'))).toBe(false);
  });
  it('cars from the same street never conflict with each other', () => {
    expect(clash(move('S', 'N'), move('S', 'W'))).toBe(false);
  });
  it('is symmetric', () => {
    const arms: Arm[] = ['N', 'E', 'S', 'W'];
    for (const a of arms) for (const b of arms) for (const c of arms) for (const d of arms) {
      if (a === b || c === d) continue;
      expect(clash(move(a, b), move(c, d))).toBe(clash(move(c, d), move(a, b)));
    }
  });
});


function sim(spec = cross()) {
  const s = new Sim(new Network(spec));
  s.crossings = [];
  return s;
}
const through = (c: Crossing[], id: number) => c.find((x) => x.id === id)!;
const before = (s: Sim, id: number, m: number) => s.net.edge(id).length - m;

describe('yielding', () => {
  const major = { E: 2, W: 2 };

  it('a minor-street car waits for a major-street car arriving within the gap', () => {
    const s = sim(cross(major));
    s.place(1, [IN.S, OUT.N], 0, before(s, IN.S, 3), 0);
    s.place(2, [IN.W, OUT.E], 0, before(s, IN.W, 60), 11);
    s.run(30);
    const [minor, main] = [through(s.crossings!, 1), through(s.crossings!, 2)];
    expect(main.t).toBeLessThan(minor.t);
    expect(minor.t - main.t).toBeGreaterThanOrEqual(0.5);
  });

  it('a minor-street car goes first when the major-street car is far enough away', () => {
    const s = sim(cross(major));
    s.place(1, [IN.S, OUT.N], 0, before(s, IN.S, 3), 0);
    s.place(2, [IN.W, OUT.E], 0, 0, 9);
    s.run(30);
    expect(through(s.crossings!, 1).t).toBeLessThan(through(s.crossings!, 2).t);
  });

  it('a major-street car does not yield to a minor-street car', () => {
    const s = sim(cross(major));
    s.place(1, [IN.S, OUT.N], 0, before(s, IN.S, 20), 8);
    s.place(2, [IN.W, OUT.E], 0, before(s, IN.W, 25), 8);
    s.run(30);
    expect(through(s.crossings!, 2).t).toBeLessThan(through(s.crossings!, 1).t);
  });

  it('merges two equal streams like a zipper', () => {
    const s = sim();
    const trips: Trip[] = [];
    for (let k = 0; k < 15; k++) {
      trips.push({ id: 100 + k, depart: k * 2, route: [IN.W, OUT.E] });
      trips.push({ id: 200 + k, depart: k * 2 + 0.6, route: [IN.S, OUT.E] });
    }
    s.addTrips(trips);
    s.run(240);
    expect(s.finished).toHaveLength(30);
    const order = s.crossings!.filter((x) => x.to === OUT.E).map((x) => (x.id < 200 ? 'W' : 'S'));
    const switches = order.slice(1).filter((o, i) => o !== order[i]).length;
    expect(switches).toBeGreaterThanOrEqual(12);
  });

  it('clears a busy four-way stop without deadlock and no two cars ever overlap in the box', () => {
    const s = sim();
    const routes: [number, number][] = [[IN.N, OUT.S], [IN.E, OUT.W], [IN.S, OUT.N], [IN.W, OUT.E], [IN.N, OUT.E], [IN.S, OUT.W]];
    const trips: Trip[] = [];
    for (let k = 0; k < 36; k++) trips.push({ id: k + 1, depart: k * 1.5, route: routes[k % routes.length]! });
    s.addTrips(trips);
    for (let t = 0; t < 3000 && s.finished.length < 36; t++) {
      s.step();
      expect(drawnOverlaps(s)).toEqual([]);
    }
    expect(s.finished).toHaveLength(36);
  });

  it('stops waiting cars at a stop line before the junction, not in it', () => {
    const s = sim(cross({}, [{ duration: 1e6, green: [IN.N, IN.S] }]));
    s.place(1, [IN.W, OUT.E], 0, before(s, IN.W, 40), 11);
    s.run(20);
    const c = s.byId.get(1)!;
    expect(c.route[c.idx]!.id).toBe(IN.W);
    const [x] = s.frame(0).slice(1, 2);
    expect(x).toBeLessThan(-4);
  });

  it('turning cars follow a curve through the junction and slow for it', () => {
    const s = sim();
    s.place(1, [IN.S, OUT.E], 0, before(s, IN.S, 50), 11);
    let inBox = 0, slowest = Infinity;
    const headings: number[] = [];
    for (let k = 0; k < 200; k++) {
      s.step();
      const c = s.byId.get(1);
      if (!c) break;
      if (c.route[c.idx]!.connector) { inBox++; slowest = Math.min(slowest, c.v); headings.push(s.frame(0)[3]!); }
    }
    expect(inBox).toBeGreaterThan(3);
    expect(slowest).toBeLessThan(7);
    expect(new Set(headings.map((h) => h.toFixed(1))).size).toBeGreaterThan(2);
  });

  it('a left turn on green waits for oncoming traffic', () => {
    const s = sim(cross({}, [{ duration: 1e6, green: [IN.N, IN.S] }]));
    s.place(1, [IN.S, OUT.W], 0, before(s, IN.S, 3), 0);
    s.place(2, [IN.N, OUT.S], 0, before(s, IN.N, 45), 11);
    s.run(30);
    expect(through(s.crossings!, 2).t).toBeLessThan(through(s.crossings!, 1).t);
  });

  it('a right turn on green does not wait for oncoming traffic', () => {
    const s = sim(cross({}, [{ duration: 1e6, green: [IN.N, IN.S] }]));
    s.place(1, [IN.S, OUT.E], 0, before(s, IN.S, 3), 0);
    s.place(2, [IN.N, OUT.S], 0, before(s, IN.N, 45), 11);
    s.run(30);
    expect(through(s.crossings!, 1).t).toBeLessThan(through(s.crossings!, 2).t);
  });
});
