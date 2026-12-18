// Stop signs for the moving cars. The engine in sim/ knows traffic lights and right of way, but not stop signs.
// So each approach with a stop sign gets its own "light": red until the car at the line has stopped and had its turn.
// After that the engine decides when there is a gap, the same way it does at any other corner.
const NEAR = 4, STILL = .5, PAUSE = 1, TURN = 1.7, WATCH = 15;   // m, m/s, s, s between cars at an all-way stop, m

export class StopSigns {
  constructor(sim, stopAt) {
    this.sim = sim; this.corners = new Map();
    for (const e of sim.net.edges.values()) {
      const all = e.connector || e.signal ? undefined : stopAt.get(e.base * 2 + (e.reversed ? 0 : 1)); if (all === undefined) continue;
      const phase = { duration: 1, green: [] }; e.signal = { node: e.to, offset: 0, yellow: 0, cycle: 1, phases: [phase] };
      if (!this.corners.has(e.to)) this.corners.set(e.to, { next: 0, signs: [] }); this.corners.get(e.to).signs.push({ e, all, phase, wait: new Map(), ok: new Set() });
    }
  }
  step(dt) {
    const { sim } = this;
    for (const corner of this.corners.values()) {
      const queue = [];
      for (const s of corner.signs) {
        const first = []; for (const list of sim.lanes.get(s.e.id)) { const c = list[0]; if (c && c.idx < c.route.length - 1 && s.e.length - c.s < WATCH) first.push(c); }
        for (const id of s.wait.keys()) if (!first.some(c => c.id === id)) { s.wait.delete(id); s.ok.delete(id); }
        for (const c of first) { if (s.ok.has(c.id)) continue; const still = s.e.length - c.s < NEAR && c.v < STILL, w = still ? (s.wait.get(c.id) || 0) + dt : 0; s.wait.set(c.id, w); if (w >= PAUSE) queue.push({ s, c, w }); }
        s.first = first;
      }
      queue.sort((a, b) => b.w - a.w);          // whoever stopped first goes first
      for (const { s, c } of queue) { if (s.all) { if (sim.t < corner.next) continue; corner.next = sim.t + TURN; } s.ok.add(c.id); }
      for (const s of corner.signs) s.phase.green = s.first.length && s.first.every(c => s.ok.has(c.id)) ? [s.e.id] : [];
    }
  }
}
