import type { Signal } from './network';

export type Light = 'green' | 'yellow' | 'red';

export function lightFor(signal: Signal, edgeId: number, t: number, left = false): Light {
  let r = (((t - signal.offset) % signal.cycle) + signal.cycle) % signal.cycle;
  for (const phase of signal.phases) {
    if (r < phase.duration) {
      if (!phase.green.includes(edgeId) && !(left && phase.lefts?.includes(edgeId))) return 'red';
      return r >= phase.duration - signal.yellow ? 'yellow' : 'green';
    }
    r -= phase.duration;
  }
  return 'red';
}

export function shouldStop(light: Light, distToLine: number, v: number, comfortDecel: number): boolean {
  // TODO(human): decide when a car stops for a yellow light
  return light !== 'green';
}
