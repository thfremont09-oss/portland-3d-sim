import type { EdgeSpec, NetworkSpec, SignalSpec } from '../src/network';

export function corridor(greenForCorridor: boolean): NetworkSpec {
  return {
    version: '0.1',
    nodes: [
      { id: 1, x: 0, z: 0 },
      { id: 2, x: 200, z: 0 },
      { id: 3, x: 400, z: 0 },
      { id: 4, x: 200, z: -100 },
    ],
    edges: [
      { id: 1, base: 1, from: 1, to: 2, points: [[0, 0], [200, 0]], lanes: 1, speed: 13, oneway: true },
      { id: 2, base: 2, from: 2, to: 3, points: [[200, 0], [400, 0]], lanes: 1, speed: 13, oneway: true },
      { id: 3, base: 3, from: 4, to: 2, points: [[200, -100], [200, 0]], lanes: 1, speed: 13, oneway: true },
    ],
    signals: [
      { node: 2, offset: 0, yellow: 3, phases: [{ duration: 1e6, green: greenForCorridor ? [1] : [3] }] },
    ],
  };
}

export function grid(n: number, spacing: number) {
  const nodeId = (i: number, j: number) => j * n + i + 1;
  const nodes = [];
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) nodes.push({ id: nodeId(i, j), x: i * spacing, z: j * spacing });
  const edges: EdgeSpec[] = [];
  const edgeId = new Map<string, number>();
  const link = (a: [number, number], b: [number, number], base: number) => {
    const id = edges.length + 1;
    edges.push({
      id, base, from: nodeId(...a), to: nodeId(...b),
      points: [[a[0] * spacing, a[1] * spacing], [b[0] * spacing, b[1] * spacing]],
      lanes: 2, speed: 11, oneway: false,
    });
    edgeId.set(`${a}|${b}`, id);
  };
  let base = 0;
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    if (i + 1 < n) { base++; link([i, j], [i + 1, j], base); link([i + 1, j], [i, j], base); }
    if (j + 1 < n) { base++; link([i, j], [i, j + 1], base); link([i, j + 1], [i, j], base); }
  }
  const signals: SignalSpec[] = [];
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const into = edges.filter((e) => e.to === nodeId(i, j));
    const ew = into.filter((e) => e.points[0]![1] === e.points[1]![1]).map((e) => e.id);
    const ns = into.filter((e) => e.points[0]![0] === e.points[1]![0]).map((e) => e.id);
    signals.push({ node: nodeId(i, j), offset: (i + j) * 7, yellow: 3, phases: [{ duration: 30, green: ew }, { duration: 30, green: ns }] });
  }
  const route = (cells: [number, number][]) =>
    cells.slice(1).map((c, k) => edgeId.get(`${cells[k]}|${c}`)!);
  const spec: NetworkSpec = { version: '0.1', nodes, edges, signals };
  return { spec, route };
}

export const ARM = { N: [0, -100], E: [100, 0], S: [0, 100], W: [-100, 0] } as const;
export type Arm = keyof typeof ARM;
export const IN: Record<Arm, number> = { N: 1, E: 2, S: 3, W: 4 };
export const OUT: Record<Arm, number> = { N: 11, E: 12, S: 13, W: 14 };

export function cross(priority: Partial<Record<Arm, number>> = {}, signal?: SignalSpec['phases'], west: Partial<EdgeSpec> = {}): NetworkSpec {
  const arms = Object.keys(ARM) as Arm[];
  const nodes = [{ id: 0, x: 0, z: 0 }, ...arms.map((a, i) => ({ id: i + 1, x: ARM[a][0], z: ARM[a][1] }))];
  const edges: EdgeSpec[] = arms.flatMap((a, i) => {
    const far: [number, number] = [ARM[a][0], ARM[a][1]];
    return [
      { id: IN[a], base: i + 1, from: i + 1, to: 0, points: [far, [0, 0]], lanes: 1, speed: 11, oneway: false, priority: priority[a] ?? 1, ...(a === 'W' ? west : {}) },
      { id: OUT[a], base: i + 1, from: 0, to: i + 1, points: [[0, 0], far], lanes: 1, speed: 11, oneway: false, priority: priority[a] ?? 1 },
    ];
  });
  return { version: '0.3', nodes, edges, signals: signal ? [{ node: 0, offset: 0, yellow: 3, phases: signal }] : [] };
}
