import { Sim, type Scheduled, type Trip } from './engine';
import { Network, type NetworkSpec } from './network';

type In =
  | { type: 'init'; network: NetworkSpec; dt?: number }
  | { type: 'network'; network: NetworkSpec }
  | { type: 'trips'; trips: Trip[] }
  | { type: 'run'; speed: number }
  | { type: 'pause' }
  | { type: 'block'; edge: number; lane: number; s0: number; s1: number }
  | { type: 'unblock'; id: number }
  | { type: 'speed'; edge: number; speed?: number }
  | { type: 'clock'; seconds: number }
  | { type: 'schedule'; entries: Scheduled[] };

const FRAME_MS = 100;
const ctx = self as unknown as DedicatedWorkerGlobalScope;

let sim: Sim | undefined;
let timer: ReturnType<typeof setInterval> | undefined;
let due = 0;

function stop() {
  if (timer !== undefined) clearInterval(timer);
  timer = undefined;
}

function post() {
  if (!sim) return;
  const data = sim.frame(), marks = sim.marks(), kinds = sim.kinds(), events = sim.events.splice(0);
  ctx.postMessage({ type: 'frame', t: sim.t, clock: sim.clock, count: sim.count, data, marks, kinds, events }, [data.buffer, marks.buffer, kinds.buffer]);
}

ctx.onmessage = (e: MessageEvent<In>) => {
  const m = e.data;
  switch (m.type) {
    case 'init':
      stop();
      sim = new Sim(new Network(m.network), m.dt);
      post();
      break;
    case 'network': {
      if (!sim) break;
      const next = new Sim(new Network(m.network), sim.dt);
      const result = next.carryOver(sim);
      sim = next;
      ctx.postMessage({ type: 'edited', ...result });
      post();
      break;
    }
    case 'trips':
      sim?.addTrips(m.trips);
      break;
    case 'run':
      stop();
      due = 0;
      timer = setInterval(() => {
        if (!sim) return;
        due += (m.speed * FRAME_MS) / 1000;
        while (due >= sim.dt) { sim.step(); due -= sim.dt; }
        post();
      }, FRAME_MS);
      break;
    case 'pause':
      stop();
      break;
    case 'block':
      if (sim) ctx.postMessage({ type: 'blocked', id: sim.block(m.edge, m.lane, m.s0, m.s1) });
      break;
    case 'unblock':
      sim?.unblock(m.id);
      break;
    case 'speed':
      sim?.setSpeed(m.edge, m.speed);
      break;
    case 'clock':
      sim?.setClock(m.seconds);
      break;
    case 'schedule':
      if (sim) ctx.postMessage({ type: 'scheduled', ids: sim.schedule(m.entries) });
      break;
  }
};
