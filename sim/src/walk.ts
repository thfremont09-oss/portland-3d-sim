import type { Point } from './network';

export interface WalkStreet { a: number; b: number; P: Point[]; w: number; cls?: string; n?: string }

export interface WalkLink { id: number; from: number; to: number; kind: 'side' | 'corner' | 'crossing'; length: number; points: Point[]; street?: number; node?: number; signal?: boolean }

export interface WalkNet { points: Point[]; links: WalkLink[]; out: number[][] }

export const WALK = { strip: 2.2, disc: 2 };

const NO_SIDEWALK = /Ramp|Bridge|Route 77/;

export const walkable = (e: WalkStreet) => e.cls !== 'Interstate' && !NO_SIDEWALK.test(e.n ?? '');

function along(P: Point[], d: number, off: number): Point {
  let i = 0;
  while (i < P.length - 2 && Math.hypot(P[i + 1]![0] - P[i]![0], P[i + 1]![1] - P[i]![1]) < d) {
    d -= Math.hypot(P[i + 1]![0] - P[i]![0], P[i + 1]![1] - P[i]![1]);
    i++;
  }
  const [ax, az] = P[i]!, [bx, bz] = P[i + 1]!, l = Math.hypot(bx - ax, bz - az) || 1, u = Math.min(1, d / l);
  return [ax + (bx - ax) * u - ((bz - az) / l) * off, az + (bz - az) * u + ((bx - ax) / l) * off];
}

function offset(P: Point[], from: number, to: number, off: number): Point[] {
  const out: Point[] = [along(P, from, off)];
  let s = 0;
  for (let i = 1; i < P.length - 1; i++) {
    s += Math.hypot(P[i]![0] - P[i - 1]![0], P[i]![1] - P[i - 1]![1]);
    if (s <= from || s >= to) continue;
    const [px, pz] = P[i - 1]!, [x, z] = P[i]!, [nx, nz] = P[i + 1]!;
    const l1 = Math.hypot(x - px, z - pz) || 1, l2 = Math.hypot(nx - x, nz - z) || 1;
    const rx = -((z - pz) / l1 + (nz - z) / l2), rz = (x - px) / l1 + (nx - x) / l2, r = Math.hypot(rx, rz) || 1;
    out.push([x + (rx / r) * off, z + (rz / r) * off]);
  }
  out.push(along(P, to, off));
  return out;
}

const lengthOf = (P: Point[]) => P.reduce((t, p, i) => (i ? t + Math.hypot(p[0] - P[i - 1]![0], p[1] - P[i - 1]![1]) : 0), 0);

export function walkNet(nodes: Point[], streets: WalkStreet[], signals: number[] = []): WalkNet {
  const deg = new Uint16Array(nodes.length), wide = new Float64Array(nodes.length);
  for (const e of streets) for (const n of [e.a, e.b]) { deg[n]!++; wide[n] = Math.max(wide[n]!, e.w); }
  const lit = new Set(signals), points: Point[] = [], links: WalkLink[] = [];
  const arms = new Map<number, { right: number; left: number; angle: number; street: number }[]>();
  const link = (from: number, to: number, kind: WalkLink['kind'], pts: Point[], extra: Partial<WalkLink> = {}) => links.push({ id: links.length, from, to, kind, length: lengthOf(pts), points: pts, ...extra });
  streets.forEach((e, i) => {
    if (!walkable(e) || e.a === e.b) return;
    const off = e.w / 2 + WALK.strip / 2, len = lengthOf(e.P);
    const cut = (n: number) => (deg[n]! > 1 ? Math.sqrt(Math.max(0, (wide[n]! / 2 + WALK.disc) ** 2 - off ** 2)) : 0);
    let ca = cut(e.a), cb = cut(e.b);
    if (ca + cb > len * 0.9) { const k = (len * 0.9) / (ca + cb); ca *= k; cb *= k; }
    const ends: Record<string, number> = {};
    for (const [side, o] of [['R', off], ['L', -off]] as const) {
      const pts = offset(e.P, ca, len - cb, o);
      ends[`a${side}`] = points.push(pts[0]!) - 1;
      ends[`b${side}`] = points.push(pts[pts.length - 1]!) - 1;
      link(ends[`a${side}`]!, ends[`b${side}`]!, 'side', pts, { street: i });
    }
    const [a0, a1] = [e.P[0]!, e.P[1]!], [b0, b1] = [e.P[e.P.length - 1]!, e.P[e.P.length - 2]!];
    (arms.get(e.a) ?? arms.set(e.a, []).get(e.a)!).push({ street: i, right: ends.aR!, left: ends.aL!, angle: Math.atan2(a1[1] - a0[1], a1[0] - a0[0]) });
    (arms.get(e.b) ?? arms.set(e.b, []).get(e.b)!).push({ street: i, right: ends.bL!, left: ends.bR!, angle: Math.atan2(b1[1] - b0[1], b1[0] - b0[0]) });
  });
  for (const [node, list] of arms) {
    list.sort((p, q) => p.angle - q.angle);
    if (list.length === 1) { const [x] = list; link(x!.right, x!.left, 'crossing', [points[x!.right]!, points[x!.left]!], { node, street: x!.street }); continue; }
    list.forEach((x, k) => {
      const y = list[(k + 1) % list.length]!;
      link(x.right, y.left, 'corner', [points[x.right]!, points[y.left]!], { node });
      if (list.length >= 3) link(x.right, x.left, 'crossing', [points[x.right]!, points[x.left]!], { node, street: x.street, ...(lit.has(node) ? { signal: true } : {}) });
    });
  }
  const out: number[][] = points.map(() => []);
  for (const l of links) { out[l.from]!.push(l.id); out[l.to]!.push(l.id); }
  return { points, links, out };
}

export function walkPath(w: WalkNet, from: number, to: number): number[] | undefined {
  const dist = new Float64Array(w.points.length).fill(Infinity), via = new Int32Array(w.points.length).fill(-1), done = new Uint8Array(w.points.length);
  const heap: [number, number][] = [[0, from]];
  dist[from] = 0;
  const push = (d: number, p: number) => {
    heap.push([d, p]);
    for (let i = heap.length - 1; i > 0;) { const j = (i - 1) >> 1; if (heap[j]![0] <= heap[i]![0]) break; [heap[i], heap[j]] = [heap[j]!, heap[i]!]; i = j; }
  };
  const pop = () => {
    const top = heap[0]!, last = heap.pop()!;
    if (heap.length) {
      heap[0] = last;
      for (let i = 0; ;) { const l = 2 * i + 1, r = l + 1; let m = i; if (l < heap.length && heap[l]![0] < heap[m]![0]) m = l; if (r < heap.length && heap[r]![0] < heap[m]![0]) m = r; if (m === i) break; [heap[i], heap[m]] = [heap[m]!, heap[i]!]; i = m; }
    }
    return top;
  };
  while (heap.length) {
    const [d, p] = pop();
    if (done[p]) continue;
    done[p] = 1;
    if (p === to) break;
    for (const id of w.out[p]!) {
      const l = w.links[id]!, q = l.from === p ? l.to : l.from;
      if (d + l.length < dist[q]!) { dist[q] = d + l.length; via[q] = id; push(dist[q]!, q); }
    }
  }
  if (!done[to]) return undefined;
  const path: number[] = [];
  for (let p = to; p !== from;) { const l = w.links[via[p]!]!; path.push(l.id); p = l.from === p ? l.to : l.from; }
  return path.reverse();
}
