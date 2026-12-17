import { describe, expect, it } from 'vitest';
import { type Trip } from '../src/engine';
import { type NetworkSpec } from '../src/network';
import { compare } from '../src/metrics';
import { grid } from './fixtures';

function demand() {
  const { spec, route } = grid(4, 150);
  const trips: Trip[] = [];
  for (let k = 0; k < 160; k++) {
    const row = k % 4;
    trips.push({ id: k + 1, depart: k * 1.5, route: route([[0, row], [1, row], [2, row], [3, row]]) });
  }
  return { spec, trips };
}

describe('results', () => {
  it('the same demand on the same network gives identical results', () => {
    const { spec, trips } = demand();
    const r = compare(spec, spec, trips, 400, 60);
    expect(r.after).toEqual(r.before);
    expect(r.before.trips).toBeGreaterThan(100);
    expect(r.before.vehicleMiles).toBeGreaterThan(0);
    expect(r.before.meanMph).toBeGreaterThan(5);
  });

  it('closing a street moves its traffic to the streets beside it and slows trips', () => {
    const { spec, trips } = demand();
    const closedBase = spec.edges.find((e) => e.points[0]![1] === 150 && e.points[0]![0] === 150 && e.points[1]![0] === 300)!.base;
    const closed: NetworkSpec = {
      ...spec,
      edges: spec.edges.filter((e) => e.base !== closedBase),
      signals: spec.signals.map((s) => ({ ...s, phases: s.phases.map((p) => ({ ...p, green: p.green.filter((id) => spec.edges.find((e) => e.id === id)!.base !== closedBase) })) })),
    };
    const r = compare(spec, closed, trips, 400, 60);
    expect(r.lostTrips).toBe(0);
    const flow = (res: typeof r.before, base: number) => res.busiest.concat(res.queues, res.delays).find((s) => s.base === base)?.perHour ?? 0;
    expect(flow(r.after, closedBase)).toBe(0);
    expect(r.after.meanMinutes).toBeGreaterThanOrEqual(r.before.meanMinutes);
  });
});
