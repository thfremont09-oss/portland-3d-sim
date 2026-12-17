import type { Sim } from './engine';
import { Network } from './network';
import { Engine, type In, type Out } from './worker';

export interface Mirror { net: Network; t: number; clock: number; count: number }

export interface Host {
  readonly sim?: Sim | Mirror;
  send(m: In): void;
  step(seconds: number): void;
  pull(): void;
  time(): number;
}

const FRAME = 0.1;
const MOST = 0.5;
const LAG = 0.2;
const SILENT_MS = 8000;

export function inline(on: (m: Out) => void, onSpawn?: (id: number) => void): Host {
  const engine = new Engine(on);
  engine.onSpawn = onSpawn;
  let fresh = false;
  return {
    get sim() { return engine.sim; },
    send(m) { engine.receive(m); fresh = false; },
    step(seconds) { engine.advance(seconds); fresh = false; },
    pull() { if (!fresh && engine.sim) { fresh = true; on(engine.frame()); } },
    time: () => Infinity,
  };
}

export function remote(url: string | URL, on: (m: Out) => void, fail: () => void): Host {
  const worker = new Worker(url);
  let sim: Mirror | undefined, waiting = 0, owed = 0, view = 0, watch: ReturnType<typeof setTimeout> | undefined;
  const stop = () => { clearTimeout(watch); worker.terminate(); fail(); };
  const post = (m: In) => { if (m.type === 'init' || m.type === 'network' || m.type === 'step') waiting++; watch ??= setTimeout(stop, SILENT_MS); worker.postMessage(m); };
  const ask = () => { if (!waiting && owed >= FRAME) { post({ type: 'step', seconds: Math.min(owed, MOST) }); owed = 0; } };
  worker.onmessage = (e: MessageEvent<Out>) => {
    const m = e.data;
    clearTimeout(watch);
    if (m.type === 'frame') {
      if (sim) Object.assign(sim, { t: m.t, clock: m.clock, count: m.count });
      if (waiting && !--waiting) { view = m.t + owed; ask(); }
    }
    on(m);
  };
  worker.onerror = stop;
  return {
    get sim() { return sim; },
    send(m) {
      post(m);
      if (m.type === 'init' || m.type === 'network') sim = { t: 0, clock: 0, count: 0, ...sim, net: new Network(m.network) };
    },
    step(seconds) { view += seconds; owed += seconds; ask(); },
    pull() {},
    time: () => view - LAG,
  };
}
