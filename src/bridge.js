import * as THREE from 'three';
import { gateLight } from '../sim/src/engine.ts';

const RED = new THREE.Color('#ff2a1a'), OFF = new THREE.Color('#3a1a18'), UP = 1.4;

export class Gates {
  constructor(scene) { this.group = new THREE.Group(); scene.add(this.group); this.list = []; }
  build(cars) {
    this.group.clear(); this.list = []; const sim = cars.sim; if (!sim) return;
    const post = new THREE.MeshStandardMaterial({ color: '#d8d6cf', roughness: .6 }), white = new THREE.MeshStandardMaterial({ color: '#f4f2ea', roughness: .5 }), red = new THREE.MeshStandardMaterial({ color: '#c8261c', roughness: .5 });
    for (const bridge of sim.net.spec.bridges ?? []) for (const id of [...bridge.gates, ...bridge.landings]) {
      const e = sim.net.edge(id), P = e.points, end = bridge.gates.includes(id), [a, b] = end ? [P.at(-2), P.at(-1)] : [P[1], P[0]];
      const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, dx = (b[0] - a[0]) / l, dz = (b[1] - a[1]) / l, nx = -dz, nz = dx, half = (e.width ?? e.lanes * 3.3) / 2 + .8;
      const x = b[0] + nx * half, z = b[1] + nz * half, y = this.ground(cars, e, b);
      const g = new THREE.Group(); g.position.set(x, y, z); this.group.add(g);
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(.12, .14, 1.3, 10), post); pole.position.y = .65; g.add(pole);
      const pivot = new THREE.Group(); pivot.position.y = 1.1; pivot.rotation.y = Math.atan2(nz, -nx); g.add(pivot);
      const arm = new THREE.Group(); pivot.add(arm); const len = half * 2 - .6;
      for (let k = 0; k < len; k += .6) { const bar = new THREE.Mesh(new THREE.BoxGeometry(Math.min(.6, len - k), .1, .1), (k / .6) % 2 ? red : white); bar.position.x = k + Math.min(.6, len - k) / 2; arm.add(bar); }
      const lamps = [-.18, .18].map(s => { const m = new THREE.Mesh(new THREE.SphereGeometry(.11, 10, 8), new THREE.MeshBasicMaterial({ color: OFF, toneMapped: false })); m.position.set(dx * -.15 + nx * s, 1.55, dz * -.15 + nz * s); g.add(m); return m; });
      arm.rotation.z = UP; this.list.push({ bridge, arm, lamps });
    }
  }
  ground(cars, e, p) {
    const pe = cars.net.edges[e.base]; if (!pe?.P) return 0; let best = 0, d = Infinity;
    pe.P.forEach((q, i) => { const k = Math.hypot(q[0] - p[0], q[1] - p[1]); if (k < d) { d = k; best = i; } });
    return pe.y[best] + .36;
  }
  update(cars) {
    if (!this.list.length || !cars.sim) return; const t = cars.sim.clock;
    for (const g of this.list) {
      const light = gateLight(g.bridge, t), down = light !== 'green';
      g.arm.rotation.z += ((down ? 0 : UP) - g.arm.rotation.z) * .06;
      g.lamps.forEach((m, i) => m.material.color.copy(down && Math.floor(t * 1.5) % 2 === i ? RED : OFF));
    }
  }
}
