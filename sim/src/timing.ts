import type { EdgeSpec, NetworkSpec, Point, SignalSpec } from './network';

export const TIMING = {
  saturationPerLane: 1800,
  yellow: 3,
  lostPerPhase: 4,
  minCycle: 50,
  maxCycle: 120,
  minGreen: 7,
  sameAxis: 0.5,
  arterialPriority: 3,
  maxLink: 600,
  leftsTogether: true,
  rightOnRed: true,
};

export const LEFT = { turn: 0.5, minVolume: 120, product: [50_000, 90_000, 110_000] };

const heading = (a: Point, b: Point) => Math.atan2(-(b[1] - a[1]), b[0] - a[0]);
const endHeading = (e: EdgeSpec) => heading(e.points[e.points.length - 2]!, e.points[e.points.length - 1]!);
const startHeading = (e: EdgeSpec) => heading(e.points[0]!, e.points[1]!);
const sameAxis = (a: number, b: number) => Math.abs(Math.sin(a - b)) < TIMING.sameAxis;

function length(e: EdgeSpec): number {
  let l = 0;
  for (let i = 1; i < e.points.length; i++) l += Math.hypot(e.points[i]![0] - e.points[i - 1]![0], e.points[i]![1] - e.points[i - 1]![1]);
  return l;
}

export interface Plan extends SignalSpec { flowRatio: number }

interface Phase { green: EdgeSpec[]; lefts?: EdgeSpec[]; ratio: number }

export function webster(phaseRatios: number[]): { cycle: number; greens: number[] } {
  const Y = Math.min(0.9, phaseRatios.reduce((s, y) => s + y, 0));
  const lost = phaseRatios.length * TIMING.lostPerPhase;
  const cycle = Math.min(TIMING.maxCycle, Math.max(TIMING.minCycle, (1.5 * lost + 5) / (1 - Y)));
  const usable = cycle - lost;
  const total = phaseRatios.reduce((s, y) => s + Math.max(y, 0.01), 0);
  const greens = phaseRatios.map((y) => Math.max(TIMING.minGreen, (usable * Math.max(y, 0.01)) / total));
  return { cycle: greens.reduce((s, g) => s + g, 0) + lost, greens };
}

const wrapPi = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));

function phasesFor(group: EdgeSpec[], outs: EdgeSpec[], volume: (id: number) => number, turn: (a: number, b: number) => number): Phase[] {
  const ratio = (e: EdgeSpec) => volume(e.id) / (TIMING.saturationPerLane * e.lanes);
  const together = { green: group, ratio: Math.max(...group.map(ratio)) };
  if (group.length !== 2) return [together];
  const [a, b] = group as [EdgeSpec, EdgeSpec];
  if (Math.cos(endHeading(a) - endHeading(b)) > -0.5) return [together];
  const left = (e: EdgeSpec) => outs.filter((o) => o.base !== e.base && wrapPi(startHeading(o) - endHeading(e)) > LEFT.turn).reduce((s, o) => s + turn(e.id, o.id), 0);
  const needs = (e: EdgeSpec, against: EdgeSpec) => {
    const l = left(e);
    return l >= LEFT.minVolume && l * volume(against.id) >= LEFT.product[Math.min(against.lanes, 3) - 1]!;
  };
  const na = needs(a, b), nb = needs(b, a);
  if (na && nb && a.bay && b.bay && TIMING.leftsTogether) {
    const lefts = Math.max(left(a), left(b)) / TIMING.saturationPerLane;
    if (lefts + together.ratio < ratio(a) + ratio(b)) return [{ green: [], lefts: [a, b], ratio: lefts }, together];
  }
  if (na && nb) return [{ green: [a], ratio: ratio(a) }, { green: [b], ratio: ratio(b) }];
  const lead = na ? a : nb ? b : undefined;
  if (!lead) return [together];
  return [{ green: [lead], ratio: left(lead) / TIMING.saturationPerLane }, together];
}

export function planSignals(spec: NetworkSpec, volume: (edgeId: number) => number, turns?: (from: number, to: number) => number): Plan[] {
  const into = new Map<number, EdgeSpec[]>(), from = new Map<number, EdgeSpec[]>();
  for (const e of spec.edges) {
    into.set(e.to, [...(into.get(e.to) ?? []), e]);
    from.set(e.from, [...(from.get(e.from) ?? []), e]);
  }
  const plans: Plan[] = [];
  for (const s of spec.signals) {
    const ins = into.get(s.node) ?? [];
    if (!ins.length) continue;
    const lead = ins.reduce((a, b) => ((b.priority ?? 0) * 1e4 + volume(b.id) > (a.priority ?? 0) * 1e4 + volume(a.id) ? b : a));
    const axis = endHeading(lead);
    const outs = from.get(s.node) ?? [];
    const turn = turns ?? ((a: number, b: number) => {
      const exits = outs.filter((o) => o.base !== spec.edges.find((e) => e.id === a)?.base);
      const total = exits.reduce((t, o) => t + volume(o.id), 0);
      return total ? (volume(a) * volume(b)) / total : 0;
    });
    const groups = [ins.filter((e) => sameAxis(endHeading(e), axis)), ins.filter((e) => !sameAxis(endHeading(e), axis))].filter((g) => g.length);
    const phases = groups.flatMap((g) => phasesFor(g, outs, volume, turn));
    const { greens } = webster(phases.map((p) => p.ratio));
    plans.push({
      node: s.node, offset: 0, yellow: TIMING.yellow, source: 'estimated', rightOnRed: TIMING.rightOnRed,
      flowRatio: phases.reduce((a, p) => a + p.ratio, 0),
      phases: phases.map((p, i) => ({ duration: greens[i]! + TIMING.lostPerPhase, green: p.green.map((e) => e.id), ...(p.lefts ? { lefts: p.lefts.map((e) => e.id) } : {}) })),
    });
  }
  coordinate(spec, plans);
  return plans;
}

function phaseStart(p: Plan, serves: (edgeId: number) => boolean): number {
  let t = 0;
  for (const ph of p.phases) {
    if (ph.green.some(serves)) return t;
    t += ph.duration;
  }
  return 0;
}

function stretch(p: Plan, cycle: number) {
  const now = p.phases.reduce((s, ph) => s + ph.duration, 0);
  const lost = p.phases.length * TIMING.lostPerPhase;
  const k = (cycle - lost) / Math.max(1, now - lost);
  p.phases = p.phases.map((ph) => ({ ...ph, duration: (ph.duration - TIMING.lostPerPhase) * k + TIMING.lostPerPhase }));
}

function coordinate(spec: NetworkSpec, plans: Plan[]) {
  const byNode = new Map(plans.map((p) => [p.node, p]));
  const edges = new Map(spec.edges.map((e) => [e.id, e]));
  const out = new Map<number, EdgeSpec[]>();
  for (const e of spec.edges) out.set(e.from, [...(out.get(e.from) ?? []), e]);
  const links = new Map<number, { to: number; time: number; first: EdgeSpec; last: EdgeSpec }[]>();
  for (const p of plans) {
    for (const first of out.get(p.node) ?? []) {
      if ((first.priority ?? 0) < TIMING.arterialPriority) continue;
      let e: EdgeSpec | undefined = first, dist = 0, time = 0;
      const seen = new Set<number>();
      while (e && dist < TIMING.maxLink && !seen.has(e.id)) {
        seen.add(e.id);
        const l = length(e);
        dist += l;
        time += l / e.speed;
        if (byNode.has(e.to) && e.to !== p.node) {
          links.set(p.node, [...(links.get(p.node) ?? []), { to: e.to, time, first, last: e }]);
          break;
        }
        const h = endHeading(e), cur: EdgeSpec = e;
        e = (out.get(e.to) ?? []).find((n) => n.base !== cur.base && (n.priority ?? 0) >= TIMING.arterialPriority && Math.cos(startHeading(n) - h) > Math.cos(TIMING.sameAxis));
      }
    }
  }
  const done = new Set<number>();
  for (const root of [...plans].sort((a, b) => b.flowRatio - a.flowRatio)) {
    if (done.has(root.node)) continue;
    done.add(root.node);
    const cycle = root.phases.reduce((s, ph) => s + ph.duration, 0);
    const queue = [root];
    while (queue.length) {
      const p = queue.shift()!;
      for (const l of links.get(p.node) ?? []) {
        const child = byNode.get(l.to)!;
        if (done.has(child.node)) continue;
        done.add(child.node);
        stretch(child, cycle);
        const dir = startHeading(l.first);
        const leave = phaseStart(p, (id) => sameAxis(endHeading(edges.get(id)!), dir));
        const arrive = phaseStart(child, (id) => id === l.last.id);
        child.offset = p.offset + leave + l.time - arrive;
        queue.push(child);
      }
    }
  }
}
