import { readFileSync } from 'node:fs';
// @ts-expect-error untyped world-side module
import { buildGraph, assign, K_PEAK } from '../../src/sim.js';
// @ts-expect-error untyped world-side module
import { StopSigns } from '../../src/stops.js';
import { goreLanes } from '../src/gore';
import { Sim, WAIT, type Trip } from '../src/engine';
import { lightFor } from '../src/signal';
import { TIMING } from '../src/timing';
import { summarize } from '../src/metrics';
import { allowedLanes, Network, type Edge, type Point } from '../src/network';
import { RouteSampler, toSpec, turnVolumes, type TwinNet } from '../src/twin';

const arg = (name: string, fallback: number) => {
  const i = process.argv.indexOf(`--${name}`);
  return i > 0 ? Number(process.argv[i + 1]) : fallback;
};
TIMING.rightOnRed = !process.argv.includes('--no-right-on-red');
TIMING.leftsTogether = !process.argv.includes('--split-lefts');
const WARM = arg('warm', 1800);
const HOUR = 3600;
const SCALE = arg('scale', 1);
const SEED = arg('seed', 7);

function mulberry32(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const raw = JSON.parse(readFileSync('../public/data/net.json', 'utf8'));
const listed = process.argv.includes('--listed'), streets = JSON.parse(readFileSync('../public/data/streets.json', 'utf8'));
goreLanes(raw, buildGraph(raw));
for (const e of raw.edges) {
  const P: Point[] = [];
  for (let i = 0; i < e.p.length; i += 2) P.push([e.p[i] / 10, e.p[i + 1] / 10]);
  e.P = P;
}
const bytes = Buffer.from(raw.od, 'base64'), zn = raw.zones.length;
const od = new Float64Array(zn * zn);
for (let i = 0; i < zn * zn; i++) od[i] = (bytes[i * 2]! | (bytes[i * 2 + 1]! << 8)) / 20;
const g = buildGraph(raw);
const res = await assign(g, raw.zones, od, { iters: 14 });
const flags = new Uint8Array(raw.edges.length);
for (let a = 0; a < g.m; a++) flags[g.edge[a]] |= g.dir[a] > 0 ? 1 : 2;
const net = new Network(toSpec(g, (listed ? raw : { ...raw, signals: streets.lights }) as TwinNet, flags.map((b) => (b === 3 ? 1 : 0)), res.v, process.argv.includes('--no-turns') ? undefined : turnVolumes(g, raw.zones, od, res)));
const sampler = new RouteSampler(g, raw.zones, od, res, net);
if (process.env.LANES_OF) {
for (const id of (process.env.LANES_OF ?? '').split(',').filter(Boolean).map(Number)) {
  const e = net.edge(id);
  console.log(`\n#${id} ${e.name}: ${e.lanes} lanes${e.bayLane >= 0 ? ` + bay lane ${e.bayLane}` : ''}, heading ${(e.headingOut * 180 / Math.PI).toFixed(0)}`);
  const conns: Edge[] = [];
  for (const o of net.out.get(e.to) ?? []) {
    if (o.connector) continue;
    const m = allowedLanes(e, o) >>> 0;
    const lanes = [...Array(e.totalLanes).keys()].filter((l) => m & (1 << l));
    for (const l of lanes) conns.push(net.connector(e, l, o));
    console.log(`  -> ${o.name}#${o.id} heading ${(o.headingOut * 180 / Math.PI).toFixed(0)}: lanes ${lanes.join(',') || 'none'}, turn ${lanes.length ? net.connector(e, lanes[0]!, o).connector!.turn : '-'}, dst lanes ${lanes.map((l) => net.connector(e, l, o).connector!.dstLane).join(',')}`);
  }
  for (let i = 0; i < conns.length; i++) for (let j = i + 1; j < conns.length; j++) {
    const a = conns[i]!.connector!, b = conns[j]!.connector!, f = net.foe(conns[i]!, conns[j]!);
    if (f) console.log(`  conflict: lane ${a.srcLane ?? '?'}->${a.to.id} x lane ${b.srcLane ?? '?'}->${b.to.id}${f.merge ? ' (merge)' : ' (cross)'}`);
  }
}
process.exit(0);
}

const perHour = od.reduce((a, b) => a + b, 0) * SCALE;
const rand = mulberry32(SEED);
const trips: Trip[] = [];
let t = 0, id = 1;
while ((t += -Math.log(1 - rand()) / (perHour / HOUR)) < WARM + HOUR) {
  const r = sampler.route(rand);
  if (r?.length) trips.push({ id: id++, depart: t, route: r, speedFactor: 0.85 + rand() * 0.3 });
}

const sim = new Sim(net);
sim.addTrips(trips);
const signs = new StopSigns(sim, new Map(listed ? [] : streets.stopArcs));
const drive = (seconds: number) => { for (let k = Math.round(seconds / sim.dt); k > 0; k--) { sim.step(); signs.step(sim.dt); } };
const t0 = performance.now();
drive(WARM);
const before = new Map([...sim.stats].map(([k, s]) => [k, s.out]));
sim.finished.length = 0;
const detours = sim.detours, gaveUp = sim.gaveUp, lost = sim.lost;
drive(HOUR);
const ran = (performance.now() - t0) / 1000;

type Row = { a: number; name: string; target: number; macro: number; micro: number; measured: boolean; year: number };
const rows: Row[] = [];
for (const e of net.edges.values()) {
  if (e.connector) continue;
  const src = raw.edges[e.base];
  if (!src?.v) continue;
  rows.push({
    a: e.id, name: e.name ?? 'Unnamed', measured: !!src.m, year: src.lc,
    target: src.v * K_PEAK * (src.lf && src.lb ? 0.5 : 1),
    macro: res.v[e.id], micro: (sim.stats.get(e.id)?.out ?? 0) - (before.get(e.id) ?? 0),
  });
}

const geh = (m: number, c: number) => Math.sqrt((2 * (m - c) ** 2) / (m + c + 1e-9));
function fit(list: Row[], pick: (r: Row) => number) {
  const n = list.length, xs = list.map((r) => r.target), ys = list.map(pick);
  const mx = xs.reduce((a, b) => a + b, 0) / n, my = ys.reduce((a, b) => a + b, 0) / n;
  let sxy = 0, sx = 0, sy = 0, se = 0;
  xs.forEach((x, i) => { sxy += (x - mx) * (ys[i]! - my); sx += (x - mx) ** 2; sy += (ys[i]! - my) ** 2; se += (ys[i]! - x) ** 2; });
  return {
    segments: n,
    'GEH under 5': `${Math.round((100 * xs.filter((x, i) => geh(ys[i]!, x) < 5).length) / n)}%`,
    'RMSE': `${Math.round((100 * Math.sqrt(se / n)) / mx)}%`,
    'r²': (sxy * sxy / (sx * sy)).toFixed(2),
    'model ÷ counts': (my / mx).toFixed(2),
  };
}

const r = summarize(sim, HOUR);
const protectedLefts = net.spec.signals.filter((x) => x.phases.some((p) => p.green.length === 1 && x.phases.length > 2) || x.phases.filter((p) => p.green.length === 1).length >= 2).length;
const counted = rows.filter((x) => x.measured);
console.log(`Demand ${Math.round(perHour)} trips an hour (the traffic model's busiest hour${SCALE !== 1 ? ` x ${SCALE}` : ''}). Warm-up ${WARM / 60} min, then one hour measured. Ran in ${ran.toFixed(0)} s.`);
console.log(`In the measured hour: ${r.trips} trips finished, ${r.onRoad} on the road at the end, ${sim.missed} missed turns taken another way, ${sim.detours - detours} detours, ${sim.gaveUp - gaveUp} gave up, ${sim.lost - lost} drove off the map after a missed turn, average ${r.meanMph.toFixed(1)} mph, ${(r.shareStopped * 100).toFixed(0)}% of time stopped.`);
console.log(`Signals: ${net.spec.signals.length}, ${net.spec.signals.filter((x) => x.phases.some((p) => p.lefts)).length} with opposing lefts together, of which ${protectedLefts} give a direction its own phase for heavy left turns.`);
console.log(`Counts: MaineDOT 2025 AADT x ${K_PEAK} busiest-hour share (assumed), halved per direction on two-way streets. ${counted.length} engine segments on counted streets, ${rows.length - counted.length} on MaineDOT estimates.\n`);
console.log('| Compared with counted streets | Car-by-car engine | Friend\'s traffic model |\n| --- | ---: | ---: |');
const mi = fit(counted, (x) => x.micro), ma = fit(counted, (x) => x.macro);
for (const k of Object.keys(mi) as (keyof typeof mi)[]) console.log(`| ${k} | ${mi[k]} | ${ma[k]} |`);
const flow = (name: RegExp) => { const l = counted.filter((x) => name.test(x.name)); return l.length ? Math.round(100 * l.reduce((s, x) => s + x.micro, 0) / l.reduce((s, x) => s + x.target, 0)) : 0; };
console.log(`SUMMARY ${JSON.stringify({ seed: SEED, trips: r.trips, onRoad: r.onRoad, gaveUp: sim.gaveUp - gaveUp, lost: sim.lost - lost, r2: mi['r²'], geh5: mi['GEH under 5'], rmse: mi.RMSE, share: mi['model ÷ counts'], nb1110: rows.find((x) => x.a === 1110)?.micro, i295nb: flow(/295 Nb/i), i295sb: flow(/295 Sb/i), seconds: Math.round(ran) })}`);
console.log('\nTarget: GEH under 5 on at least 85% of counted streets (the usual calibration standard).');

const n = arg('misses', 15);
console.log(`\n| Biggest misses on counted streets | Count an hour | Engine | Traffic model | Engine's longest queue |\n| --- | ---: | ---: | ---: | ---: |`);
for (const x of counted.sort((p, q) => Math.abs(q.micro - q.target) - Math.abs(p.micro - p.target)).slice(0, n)) {
  console.log(`| ${x.name} #${x.a} | ${Math.round(x.target)} | ${x.micro} | ${Math.round(x.macro)} | ${sim.stats.get(x.a)?.maxQueue ?? 0} |`);
}

if (process.argv.includes('--why')) {
  const pending = (sim as unknown as { pending: Trip[] }).pending;
  const waiting = new Map<number, number>();
  for (const p of pending) if (p.depart <= sim.t) waiting.set(p.route[0]!, (waiting.get(p.route[0]!) ?? 0) + 1);
  console.log(`\nTrips due but not yet on the road: ${[...waiting.values()].reduce((a, b) => a + b, 0)}`);
  for (const [e, k] of [...waiting].sort((a, b) => b[1] - a[1]).slice(0, 8)) {
    const edge = net.edge(e), head = sim.lanes.get(e)?.flat().sort((p, q) => q.s - p.s)[0];
    console.log(`  ${k} waiting at ${edge.name} #${e} (${edge.lanes} lanes, ${edge.length.toFixed(0)} m, ${sim.lanes.get(e)?.map((l) => l.length).join('/')} cars; head v ${head?.v.toFixed(1)} wf ${head?.waitingFor} next ${head?.route[head.idx + 1]?.name}#${head?.route[head.idx + 1]?.id})`);
  }
  for (const id of (process.env.EDGE ?? '').split(',').filter(Boolean).map(Number)) {
    const e = net.edge(id);
    console.log(`\n#${id} ${e.name} ${e.lanes} lanes ${e.length.toFixed(0)} m from node ${e.from}: fed by ${(net.into.get(e.from) ?? []).map((x) => `${x.name}#${x.id} (${(sim.stats.get(x.id)?.out ?? 0) - (before.get(x.id) ?? 0)}/h)`).join(', ') || 'nothing (a city-edge gate)'}`);
  }
}

if (process.env.ROOT) {
  for (const start of process.env.ROOT.split(',').map(Number)) {
    let id = start;
    const seen: number[] = [];
    for (;;) {
      const e = net.edge(id);
      const lanes = sim.lanes.get(id) ?? [];
      const heads = lanes.map((l) => l[0]).filter((c) => c) as NonNullable<(typeof lanes)[0][0]>[];
      const desc = heads.map((h) => `lane ${h.lane}: v ${h.v.toFixed(1)} wf ${h.waitingFor} hold ${h.hold} stuck ${h.stuck.toFixed(0)} -> ${h.route[h.idx + 1]?.name}#${h.route[h.idx + 1]?.id} (allowed ${h.route[h.idx + 1] ? (allowedLanes(e, h.route[h.idx + 1]!) >>> 0).toString(2) : '-'})`).join('; ');
      console.log(`${seen.length ? '  ' : ''}${e.name}#${id} ${e.lanes}/${e.totalLanes} lanes ${e.length.toFixed(0)} m, ${lanes.map((l) => l.length).join('/')} cars, signal ${e.signal ? 'yes' : 'no'} | ${desc}`);
      if (seen.includes(id) || seen.length > 12) break;
      seen.push(id);
      for (const h of heads) if (h.v < 0.5 && !h.hold && !h.yield && h.waitingFor === 0 && h.stuck > 30) {
        const nx = h.route[h.idx + 1]!, k = net.connector(e, h.lane, nx);
        const kl = sim.lanes.get(k.id)?.[0] ?? [], dl = sim.lanes.get(nx.id)?.[k.connector!.dstLane] ?? [];
        console.log(`    STALLED car ${h.id}: s ${h.s.toFixed(2)}/${e.length.toFixed(2)} v ${h.v} a ${h.a.toFixed(2)} room ${h.room.toFixed(2)} change ${h.change} speedFactor ${h.speedFactor.toFixed(2)} route ${h.route.slice(h.idx, h.idx + 3).map((x) => x.id).join('>')} | connector #${k.id} len ${k.length.toFixed(1)} speed ${k.speed.toFixed(1)} dst lane ${k.connector!.dstLane} cars in it ${kl.map((c) => c.s.toFixed(1)).join(',') || 'none'} | dst lane rear ${dl.at(-1)?.s.toFixed(1) ?? 'none'} | ahead in lane: ${sim.lanes.get(id)![h.lane]!.slice(0, 3).map((c) => c.s.toFixed(1)).join(',')}`);
      }
      const stopped = heads.filter((h) => h.v < 0.5).sort((p, q) => q.stuck - p.stuck)[0];
      if (!stopped) break;
      const nx = stopped.waitingFor > 0 ? sim.byId.get(stopped.waitingFor)?.route.find((_, i, r) => r[i] === sim.byId.get(stopped.waitingFor)!.route[sim.byId.get(stopped.waitingFor)!.idx]) : stopped.route[stopped.idx + 1];
      if (!nx) break;
      id = nx.connector ? nx.connector.to.id : nx.id;
    }
  }
}

if (process.env.NODE_OF) {
  for (const id of process.env.NODE_OF.split(',').map(Number)) {
    const node = net.edge(id).to;
    const sig = net.edge(id).signal;
    console.log(`\nJunction at the end of #${id} (node ${node})${sig ? `, signal cycle ${sig.cycle.toFixed(0)} s, ${sig.source}: ${sig.phases.map((p) => `${p.duration.toFixed(0)} s green for ${p.green.map((g) => `#${g}`).join(' ')}`).join(' | ')}` : ''}`);
    const row = (e: typeof net extends Network ? ReturnType<Network['edge']> : never, dir: string) => {
      const x = rows.find((r) => r.a === e.id);
      console.log(`  ${dir} ${e.name} #${e.id} ${e.lanes} lanes: count ${x ? Math.round(x.target) + (x.measured ? '' : ' (estimate)') : '-'}, traffic model ${Math.round(res.v[e.id] ?? 0)}, engine ${(sim.stats.get(e.id)?.out ?? 0) - (before.get(e.id) ?? 0)}`);
    };
    for (const e of net.into.get(node) ?? []) row(e, 'in ');
    for (const e of net.out.get(node) ?? []) row(e, 'out');
  }
}

if (process.env.WATCH) {
  const id = Number(process.env.WATCH), e = net.edge(id);
  for (let k = 0; k < 60; k++) {
    sim.run(2);
    const light = e.signal ? lightFor(e.signal, e.id, sim.t) : 'none';
    const heads = (sim.lanes.get(id) ?? []).map((l) => l[0] ? `L${l[0].lane} s${(e.length - l[0].s).toFixed(0)} v${l[0].v.toFixed(1)} ${l[0].hold ? 'H' : ''}${l[0].yield ? 'Y' : ''} wf${l[0].waitingFor} ->${l[0].route[l[0].idx + 1]?.id} (${l.length})` : '-').join(' | ');
    const box = (net.junctions.get(e.to) ?? []).filter((k2) => sim.lanes.get(k2.id)?.[0]?.length).map((k2) => `${k2.connector!.from.id}>${k2.connector!.to.id}:${sim.lanes.get(k2.id)![0]!.map((c) => c.v.toFixed(0)).join(',')}`).join(' ');
    const outs = (net.out.get(e.to) ?? []).map((o) => `${o.id}:${sim.lanes.get(o.id)?.map((l) => l.length).join('/')}`).join(' ');
    console.log(`t${(sim.t % 120).toFixed(0).padStart(3)} ${light.padEnd(6)} ${heads} || box ${box} || outs ${outs}`);
    for (const l of sim.lanes.get(id) ?? []) {
      const w = l[0] && l[0].waitingFor > 0 ? sim.byId.get(l[0].waitingFor) : undefined;
      if (w) { const we = w.route[w.idx]!; console.log(`     waits for ${w.id}: on ${we.name}#${we.id} lane ${w.lane} ${(we.length - w.s).toFixed(1)} m from end, v ${w.v.toFixed(1)} hold ${w.hold} yield ${w.yield} wf ${w.waitingFor} stuck ${w.stuck.toFixed(0)} next ${w.route[w.idx + 1]?.name}#${w.route[w.idx + 1]?.id} allowed ${(allowedLanes(we, w.route[w.idx + 1]!) >>> 0).toString(2)} lanes ${we.lanes}`); }
    }
  }
}

if (process.env.CENSUS) {
  type C = NonNullable<ReturnType<typeof sim.byId.get>>;
  const at = (c: C) => c.route[c.idx]!;
  const tally = new Map<string, { n: number; queued: number }>();
  let total = 0;
  for (const [id, lanes] of sim.lanes) {
    const e0 = net.edge(id);
    if (e0.connector) continue;
    for (const list of lanes) {
      const h = list[0];
      if (!h || h.v > 0.5 || h.stuck < 60) continue;
      total++;
      let c: C = h, why = '', seen = new Set<number>();
      for (let hop = 0; ; hop++) {
        if (seen.has(c.id) || hop > 60) { why = 'loop'; break; }
        seen.add(c.id);
        const e = at(c);
        if (c.waitingFor > 0) { const y = sim.byId.get(c.waitingFor); if (!y) { why = 'gone'; break; } c = y; continue; }
        if (c.waitingFor === WAIT.noRoom) {
          const nx = c.route[c.idx + 1]!, k = net.connector(e, c.lane, nx), dl = sim.lanes.get(nx.id)?.[k.connector!.dstLane] ?? [];
          const head = dl[0];
          if (!head || head.v > 0.5) { why = 'room frees'; break; }
          c = head; continue;
        }
        if (c.waitingFor === WAIT.clearing) { why = 'box clearing'; break; }
        const list2 = sim.lanes.get(e.id)?.[c.lane] ?? [];
        if (list2[0] !== c) { c = list2[0]!; continue; }
        const nx = c.route[c.idx + 1];
        why = e.signal && lightFor(e.signal, e.id, sim.t) !== 'green' ? 'red light' : nx && !(allowedLanes(e, nx) & (1 << c.lane)) ? 'wrong lane' : 'stalled';
        break;
      }
      const e = at(c), base = e.connector ? e.connector.from : e;
      const key = `${base.name}#${base.id} -> node ${base.to} (${why})`;
      const t = tally.get(key) ?? { n: 0, queued: 0 };
      t.n++; t.queued += list.length; tally.set(key, t);
    }
  }
  console.log(`\nCensus: ${total} lane heads stopped over a minute. Where their waits end:`);
  for (const [k, t] of [...tally].sort((a, b) => b[1].queued - a[1].queued).slice(0, 25)) console.log(`  ${String(t.queued).padStart(5)} cars behind ${String(t.n).padStart(3)} heads: ${k}`);
}
