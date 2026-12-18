import { describe, expect, it } from 'vitest';
import { Network } from '../src/network';
import { commuteTrips, decodePopulation, gateEnds, type PopulationFile } from '../src/population';
import { grid } from './fixtures';

function file(rows: number[][]): PopulationFile {
  const v = new Uint16Array(rows.flat());
  return { version: '0.1', fields: ['home', 'work', 'am', 'pm', 'mode'], unit: 10, modes: ['drive', 'passenger', 'transit', 'walk', 'bike', 'home', 'other'], gates: 0, count: rows.length, data: btoa(String.fromCharCode(...new Uint8Array(v.buffer))) };
}

describe('population', () => {
  const zones = [1, 16, 4, 13];
  const people = decodePopulation(file([
    [0, 1, 2700, 5940, 0],
    [2, 3, 2880, 6120, 0],
    [0, 3, 2900, 6000, 2],
    [1, 2, 2950, 6100, 5],
  ]), zones);

  it('decodes zone indices to network nodes and units to seconds', () => {
    expect(people[0]).toEqual({ home: 1, work: 16, am: 27000, pm: 59400, mode: 'drive' });
    expect(people[3]!.mode).toBe('home');
  });

  it('makes connected car trips for drivers in the window, morning and evening legs', () => {
    const net = new Network(grid(4, 100).spec);
    const morning = commuteTrips(people, net, 7 * 3600, 9 * 3600);
    expect(morning.trips.map((t) => t.id)).toEqual([1, 3]);
    expect(morning.byMode).toEqual({ drive: 2, transit: 1 });
    expect(morning.trips[0]!.depart).toBe(27000 - 7 * 3600);
    for (const t of morning.trips) {
      for (let i = 1; i < t.route.length; i++) expect(net.edge(t.route[i - 1]!).to).toBe(net.edge(t.route[i]!).from);
    }
    expect(net.edge(morning.trips[0]!.route[0]!).from).toBe(1);
    expect(net.edge(morning.trips[0]!.route.at(-1)!).to).toBe(16);
    const evening = commuteTrips(people, net, 16 * 3600, 18 * 3600);
    expect(evening.trips.map((t) => t.id)).toEqual([2, 4]);
    expect(net.edge(evening.trips[0]!.route[0]!).from).toBe(16);
  });

  it('sends a commuter home through the nearest gate going the right way when theirs is one-way', () => {
    const spec = grid(4, 100).spec, far = spec.edges.length;
    spec.nodes.push({ id: 17, x: -100, z: 0 }, { id: 18, x: -100, z: 20 }, { id: 19, x: -100, z: 300 });
    spec.edges.push(
      { id: far + 1, base: far + 1, from: 17, to: 1, points: [[-100, 0], [0, 0]], lanes: 1, speed: 11, oneway: true },
      { id: far + 2, base: far + 2, from: 1, to: 18, points: [[0, 0], [-100, 20]], lanes: 1, speed: 11, oneway: true },
      { id: far + 3, base: far + 3, from: 13, to: 19, points: [[0, 300], [-100, 300]], lanes: 1, speed: 11, oneway: true },
    );
    const net = new Network(spec), end = gateEnds(net, [17, 18, 19]);
    expect([end(17, true), end(17, false), end(18, false), end(18, true), end(6, false)]).toEqual([17, 18, 18, 17, 6]);
    const inbound = [{ home: 17, work: 16, am: 7 * 3600, pm: 17 * 3600, mode: 'drive' }];
    expect(commuteTrips(inbound, net, 16 * 3600, 18 * 3600).unrouted).toBe(1);
    const home = commuteTrips(inbound, net, 16 * 3600, 18 * 3600, { gates: [17, 18, 19] });
    expect(net.edge(home.trips[0]!.route.at(-1)!).to).toBe(18);
  });
});
