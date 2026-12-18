import { Sim, type Scheduled, type SimEvent, type Trip } from './engine';
import { Network, type NetworkSpec } from './network';
import { RouteSampler, type TwinAssignment, type TwinGraph } from './twin';

export type In =
  | { type: 'init'; network: NetworkSpec; dt?: number }
  | { type: 'network'; network: NetworkSpec }
  | { type: 'trips'; trips: Trip[] }
  | { type: 'run'; speed: number }
  | { type: 'pause' }
  | { type: 'step'; seconds: number }
  | { type: 'block'; edge: number; lane: number; s0: number; s1: number }
  | { type: 'unblock'; id?: number }
  | { type: 'speed'; edge: number; speed?: number }
  | { type: 'clock'; seconds: number }
  | { type: 'schedule'; entries: Scheduled[] }
  | { type: 'flows'; graph: TwinGraph; zones: number[]; od: ArrayLike<number>; assignment: TwinAssignment }
  | { type: 'fill'; count: number }
  | { type: 'join'; edge: number; s: number }
  | { type: 'remove'; id: number };

export interface Frame { type: 'frame'; t: number; clock: number; count: number; data: Float32Array; marks: Float32Array; kinds: Uint8Array; edges: Int32Array; events: SimEvent[] }

export type Out =
  | Frame
  | { type: 'edited'; kept: number; rerouted: number; dropped: number }
  | { type: 'blocked'; id: number }
  | { type: 'scheduled'; ids: number[] }
  | { type: 'joined'; id: number };

const FRAME_MS = 100;
const STUCK = 75;
const SPAWN = 12;
const SPAWN_ANYWHERE = 8;

export class Engine {
  sim?: Sim;
  onSpawn?: (id: number) => void;
  private routes?: RouteSampler;
  private want = 0;
  private due = 0;
  private nextId = 1;
  private timer?: ReturnType<typeof setInterval>;

  constructor(private readonly post: (m: Out, transfer?: Transferable[]) => void) {}

  receive(m: In) {
    const sim = this.sim;
    switch (m.type) {
      case 'init':
        this.stop();
        this.sim = new Sim(new Network(m.network), m.dt);
        this.routes = undefined;
        this.due = 0;
        this.send();
        break;
      case 'network':
        if (!sim) break;
        this.sim = new Sim(new Network(m.network), sim.dt);
        this.routes = undefined;
        this.post({ type: 'edited', ...this.sim.carryOver(sim) });
        this.send();
        break;
      case 'trips':
        sim?.addTrips(m.trips);
        break;
      case 'run':
        this.stop();
        this.timer = setInterval(() => { this.advance((m.speed * FRAME_MS) / 1000); this.send(); }, FRAME_MS);
        break;
      case 'pause':
        this.stop();
        break;
      case 'step':
        this.advance(m.seconds);
        this.send();
        break;
      case 'block':
        if (sim) this.post({ type: 'blocked', id: sim.block(m.edge, m.lane, m.s0, m.s1) });
        break;
      case 'unblock':
        if (m.id !== undefined) sim?.unblock(m.id);
        else if (sim) for (const id of [...sim.work.keys()]) sim.unblock(id);
        break;
      case 'speed':
        sim?.setSpeed(m.edge, m.speed);
        break;
      case 'clock':
        sim?.setClock(m.seconds);
        break;
      case 'schedule':
        if (sim) this.post({ type: 'scheduled', ids: sim.schedule(m.entries) });
        break;
      case 'flows':
        if (sim) this.routes = new RouteSampler(m.graph, m.zones, m.od, m.assignment, sim.net);
        break;
      case 'fill':
        this.fill(m.count);
        break;
      case 'join':
        this.post({ type: 'joined', id: this.join(m.edge, m.s) });
        break;
      case 'remove':
        sim?.remove(m.id);
        break;
    }
  }

  advance(seconds: number) {
    const sim = this.sim;
    if (!sim) return;
    this.due += seconds;
    while (this.due >= sim.dt) { sim.step(); this.due -= sim.dt; }
    if (!this.routes) return;
    sim.finished.length = 0;
    for (const c of sim.byId.values()) if (c.stuck > STUCK) sim.remove(c.id);
    for (let i = 0; i < SPAWN && sim.count < this.want; i++) this.spawn(i > SPAWN_ANYWHERE);
  }

  frame(): Frame {
    const sim = this.sim!, edges = new Int32Array(sim.count);
    let k = 0;
    for (const [id, lanes] of sim.lanes) for (const list of lanes) edges.fill(id, k, (k += list.length));
    return {
      type: 'frame', t: sim.t + this.due, clock: sim.clock, count: sim.count, data: sim.frame(this.due),
      marks: sim.work.size ? sim.marks() : new Float32Array(0), kinds: sim.kinds(), edges, events: sim.events.splice(0),
    };
  }

  private send() {
    if (!this.sim) return;
    const f = this.frame();
    this.post(f, [f.data.buffer, f.marks.buffer, f.kinds.buffer, f.edges.buffer]);
  }

  private stop() {
    if (this.timer !== undefined) clearInterval(this.timer);
    this.timer = undefined;
  }

  private spawn(anywhere: boolean) {
    const sim = this.sim!, routes = this.routes!, r = routes.route(Math.random);
    if (!r || !r.length) return;
    const k = anywhere ? routes.startOn(r, Math.random) : 0, e = sim.net.edge(r[k]!), id = this.nextId++;
    if (sim.place(id, r, k, anywhere ? Math.random() * e.length : 0, e.speed * 0.5, undefined, 0.85 + Math.random() * 0.3)) this.onSpawn?.(id);
  }

  private fill(count: number) {
    const sim = this.sim;
    this.want = count;
    if (!sim || !this.routes) return;
    let tries = count * 3;
    while (sim.count < count && tries-- > 0) this.spawn(true);
    for (const c of sim.byId.values()) {
      if (sim.count <= count) break;
      if (c.kind === 'car') sim.remove(c.id);
    }
  }

  private join(edge: number, s: number): number {
    const sim = this.sim;
    if (!sim?.net.edges.has(edge)) return 0;
    let route = [edge];
    for (const c of sim.byId.values()) {
      const i = c.route.findIndex((e, j) => j >= c.idx && e.id === edge);
      if (i >= 0) { route = c.route.slice(i).map((e) => e.id); break; }
    }
    const id = this.nextId++;
    return sim.place(id, route, 0, s, 1.5, 0) ? id : 0;
  }
}

if (typeof WorkerGlobalScope !== 'undefined' && self instanceof WorkerGlobalScope) {
  const ctx = self as unknown as DedicatedWorkerGlobalScope;
  const engine = new Engine((m, transfer) => ctx.postMessage(m, transfer ?? []));
  ctx.onmessage = (e: MessageEvent<In>) => engine.receive(e.data);
}
