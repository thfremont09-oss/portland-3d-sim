// Traffic model: user-equilibrium assignment (method of successive averages) on the real street network.
// Shared by the calibration script and the page, so both always run the same model.
export const K_PEAK = 0.09;                       // share of a day's traffic in the busiest hour (planning rule of thumb, assumed)
const CLASS_T = { Local: 1.35, 'Major Collector': 1.12, 'Minor Arterial': 1.04 };
export function buildGraph(net, changes = new Map()) {
  const { edges, nodes, signals } = net, deg = new Uint8Array(nodes.length), sig = new Set(signals);
  for (const e of edges) { deg[e.a]++; deg[e.b]++; }
  const from = [], to = [], edge = [], dir = [], t0 = [], cap = [], lanes = [];
  const add = (i, e, a, b, d, ln, perLane) => {
    const mps = e.sp * 0.44704, free = e.len / mps * (CLASS_T[e.cls] || 1);
    const stop = sig.has(b) ? 11 : deg[b] > 2 ? (e.cls === 'Local' ? 6 : 2.5) : 0;
    from.push(a); to.push(b); edge.push(i); dir.push(d); lanes.push(ln);
    t0.push(free + (e.cls === 'Interstate' ? 0 : stop)); cap.push(Math.max(120, perLane * ln));
  };
  edges.forEach((e, i) => {
    const s = laneState(e, changes.get(i)), per = e.cap / Math.max(1, e.lf + e.lb);
    if (s.f) add(i, e, e.a, e.b, 1, s.f, per);
    if (s.b) add(i, e, e.b, e.a, -1, s.b, per);
  });
  const m = from.length, n = nodes.length, start = new Int32Array(n + 1), order = new Int32Array(m);
  for (const f of from) start[f + 1]++;
  for (let i = 0; i < n; i++) start[i + 1] += start[i];
  const fill = start.slice(); for (let k = 0; k < m; k++) order[fill[from[k]]++] = k;
  return { n, m, from: Int32Array.from(from), to: Int32Array.from(to), edge, dir, lanes, t0: Float64Array.from(t0), cap: Float64Array.from(cap), start, order };
}
export function laneState(e, c) {                 // lanes forward / backward after a change
  const tot = Math.max(1, e.lf + e.lb);
  if (!c) return { f: e.lf, b: e.lb };
  if (c === 'closed') return { f: 0, b: 0 };
  if (c === 'fwd') return { f: tot, b: 0 };
  if (c === 'rev') return { f: 0, b: tot };
  if (c[0] === 'L') { const [f, b] = c.slice(1).split(',').map(Number); return { f, b }; }
  return { f: Math.max(1, Math.ceil(tot / 2)), b: Math.max(1, Math.floor(tot / 2)) };  // two-way
}
export function dijkstra(g, t, src, dist, pred) {
  dist.fill(Infinity); pred.fill(-1); dist[src] = 0;
  const hn = [src], hd = [0];
  while (hn.length) {
    const u = hn[0], du = hd[0], ln = hn.pop(), ld = hd.pop();
    if (hn.length) { let i = 0; for (;;) { let c = 2 * i + 1; if (c >= hn.length) break; if (c + 1 < hn.length && hd[c + 1] < hd[c]) c++; if (hd[c] >= ld) break; hn[i] = hn[c]; hd[i] = hd[c]; i = c; } hn[i] = ln; hd[i] = ld; }
    if (du > dist[u]) continue;
    for (let k = g.start[u]; k < g.start[u + 1]; k++) {
      const a = g.order[k], v = g.to[a], d = du + t[a];
      if (d < dist[v] - 1e-9) { dist[v] = d; pred[v] = a; let i = hn.length; hn.push(v); hd.push(d); while (i) { const p = (i - 1) >> 1; if (hd[p] <= d) break; hn[i] = hn[p]; hd[i] = hd[p]; i = p; } hn[i] = v; hd[i] = d; }
    }
  }
}
export const linkTime = (g, a, v) => g.t0[a] * (1 + 0.15 * Math.min(40, (v / g.cap[a]) ** 4));
export async function assign(g, zones, od, { iters = 14, scale = 1, tick, keep = 3 } = {}) {
  const Zn = zones.length, v = new Float64Array(g.m), t = Float64Array.from(g.t0), dist = new Float64Array(g.n), pred = new Int32Array(g.n);
  const load = new Float64Array(g.n), trees = []; let lost = 0;
  for (let it = 1; it <= iters; it++) {
    const y = new Float64Array(g.m), tree = it > iters - keep ? [] : null; lost = 0;
    for (let o = 0; o < Zn; o++) {
      dijkstra(g, t, zones[o], dist, pred);
      if (tree) tree.push(pred.slice());
      for (let d = 0; d < Zn; d++) {
        const q = od[o * Zn + d] * scale; if (!q || d === o) continue;
        let u = zones[d]; if (dist[u] === Infinity) { lost += q; continue; }
        while (u !== zones[o]) { const a = pred[u]; y[a] += q; u = g.from[a]; }
      }
    }
    if (tree) trees.push(tree);
    const w = 1 / it; for (let a = 0; a < g.m; a++) { v[a] += w * (y[a] - v[a]); t[a] = linkTime(g, a, v[a]); }
    if (tick) await tick(it / iters);
  }
  let vht = 0, vkt = 0; for (let a = 0; a < g.m; a++) { vht += v[a] * t[a] / 3600; }
  return { v, t, trees, lost, vht };
}
