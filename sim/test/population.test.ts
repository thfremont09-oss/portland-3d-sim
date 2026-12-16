import { describe, expect, it } from 'vitest';
import { Network } from '../src/network';
import { commuteTrips, decodePopulation, type PopulationFile } from '../src/population';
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
    expect(morning.byMode).toEqual({ drive: 2, transit: 1, home: 1 });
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
});
