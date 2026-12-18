import type { Edge, Network } from './network';

export const ROUTE = { signalDelay: 15 };

export class Router {
  private trees = new Map<number, Int32Array>();

  constructor(private readonly net: Network, private readonly weight?: (e: Edge) => number, readonly bus = false) {}

  private usable(e: Edge): boolean {
    return this.bus || !e.busOnly;
  }

  cost(e: Edge): number {
    return this.weight ? this.weight(e) : e.length / e.speed + (e.signal ? ROUTE.signalDelay : 0);
  }

  private toward(dest: number): Int32Array {
    let next = this.trees.get(dest);
    if (next) return next;
    const dist = new Map<number, number>([[dest, 0]]);
    next = new Int32Array(this.net.spec.nodes.length + 1).fill(-1);
    const heap = new Heap();
    heap.push(0, dest);
    while (heap.size) {
      const [d, u] = heap.pop();
      if (d > (dist.get(u) ?? Infinity)) continue;
      for (const e of this.net.into.get(u) ?? []) {
        if (!this.usable(e)) continue;
        const nd = d + this.cost(e);
        if (nd < (dist.get(e.from) ?? Infinity)) {
          dist.set(e.from, nd);
          next[e.from] = e.id;
          heap.push(nd, e.from);
        }
      }
    }
    this.trees.set(dest, next);
    return next;
  }

  closest(from: number, dest: number): number[] | null {
    const exact = this.path(from, dest);
    if (exact) return exact;
    const at = new Map(this.net.spec.nodes.map((n) => [n.id, n]));
    const d = at.get(dest);
    if (!d) return null;
    const via = new Map<number, number>([[from, -1]]), queue = [from];
    let best = from, bestD = Infinity;
    for (let i = 0; i < queue.length; i++) {
      const u = queue[i]!, n = at.get(u)!, k = (n.x - d.x) ** 2 + (n.z - d.z) ** 2;
      if (k < bestD) { bestD = k; best = u; }
      for (const e of this.net.out.get(u) ?? []) if (!e.connector && this.usable(e) && !via.has(e.to)) { via.set(e.to, e.id); queue.push(e.to); }
    }
    return best === from ? null : this.path(from, best);
  }

  exit(from: number): number[] | null {
    const seen = new Set([from]), queue = [from];
    for (let i = 0; i < queue.length; i++) {
      const u = queue[i]!, outs = (this.net.out.get(u) ?? []).filter((e) => !e.connector && this.usable(e));
      if (!outs.length) return this.path(from, u);
      for (const e of outs) if (!seen.has(e.to)) { seen.add(e.to); queue.push(e.to); }
    }
    return null;
  }

  path(from: number, dest: number): number[] | null {
    if (from === dest) return [];
    const next = this.toward(dest);
    const out: number[] = [];
    let u = from;
    while (u !== dest) {
      const id = next[u];
      if (id === undefined || id < 0 || out.length > 10000) return null;
      out.push(id);
      u = this.net.edge(id).to;
    }
    return out;
  }
}

class Heap {
  private keys: number[] = [];
  private vals: number[] = [];

  get size() { return this.keys.length; }

  push(k: number, v: number) {
    const { keys, vals } = this;
    let i = keys.length;
    keys.push(k);
    vals.push(v);
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (keys[p]! <= k) break;
      keys[i] = keys[p]!;
      vals[i] = vals[p]!;
      i = p;
    }
    keys[i] = k;
    vals[i] = v;
  }

  pop(): [number, number] {
    const { keys, vals } = this;
    const top: [number, number] = [keys[0]!, vals[0]!];
    const k = keys.pop()!, v = vals.pop()!;
    if (keys.length) {
      let i = 0;
      for (;;) {
        let c = 2 * i + 1;
        if (c >= keys.length) break;
        if (c + 1 < keys.length && keys[c + 1]! < keys[c]!) c++;
        if (keys[c]! >= k) break;
        keys[i] = keys[c]!;
        vals[i] = vals[c]!;
        i = c;
      }
      keys[i] = k;
      vals[i] = v;
    }
    return top;
  }
}
