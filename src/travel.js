// Who drives, walks, bikes or takes the bus. Fitted by scripts/travel.py to Census home and job locations and the Census commuting survey.
export const MODES = ['car', 'walk', 'bus', 'bike'];
export function choose(km, bus, fit) {           // shares for one trip, adding up to 1
  const e = { car: 1, walk: Math.exp(fit.walk[0] - fit.walk[1] * km), bus: bus ? Math.exp(fit.bus) : 0, bike: Math.exp(fit.bike[0] - fit.bike[1] * km) }, all = e.car + e.walk + e.bus + e.bike;
  return { car: e.car / all, walk: e.walk / all, bus: e.bus / all, bike: e.bike / all };
}
export function split(data, zones, gates, stops, x, z, kind) {   // everyone going to or from one building, and where its drivers go
  const D = data[kind], near = (a, b) => stops.some(s => Math.hypot(s[0] - a, s[1] - b) < data.stop), here = near(x, z), all = D.to.reduce((s, v) => s + v, 0);
  const sum = { car: 0, walk: 0, bus: 0, bike: 0 }, inside = new Float64Array(zones.length); let far = 0;
  const add = (w, q) => { for (const m of MODES) sum[m] += w * q[m]; return w * q.car; };
  data.near ??= zones.map(q => near(q[0], q[1]));
  D.to.forEach((v, i) => { if (v && i >= gates) inside[i] = add(D.inside * v / all, choose(Math.max(.2, Math.hypot(zones[i][0] - x, zones[i][1] - z) * data.detour / 1000), here && data.near[i], data.fit)); });
  const F = D.far.reduce((s, f) => s + f[2], 0); for (const [km, bus, w] of D.far) far += add((1 - D.inside) * w / F, choose(km, here && !!bus, data.fit));
  return { ...sum, inside, far };
}
