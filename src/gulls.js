import * as THREE from 'three';

// x, z, how many, lowest height in meters: Old Port wharves, Fish Pier, high over the harbor, ferry terminal, East End Beach, Back Cove
export const SPOTS = [[1070, 410, 4, 28], [903, 600, 3, 30], [1000, 380, 3, 200], [1266, 144, 3, 32], [1980, -1078, 2, 45], [-508, -1130, 2, 30]];
const rnd = (i, k) => { const s = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return s - Math.floor(s); };
export const FLOCK = SPOTS.flatMap(([x, z, n, low], s) => Array.from({ length: n }, (_, k) => {
  const i = s * 10 + k + 1, r = 26 + rnd(i, 1) * 44;
  return { x: x + (rnd(i, 2) - .5) * 70, z: z + (rnd(i, 3) - .5) * 70, y: low + rnd(i, 4) * 22, r, a: rnd(i, 5) * 6.283, w: (8 + rnd(i, 6) * 3) / r * (rnd(i, 7) < .5 ? -1 : 1), p: rnd(i, 8) * 6.283, size: .92 + rnd(i, 9) * .2 };
}));

export function place(g, t, out = {}) {
  const a = g.a + g.w * t, r = g.r * (1 + .22 * Math.sin(t * .07 + g.p));
  out.x = g.x + Math.cos(a) * r + Math.sin(t * .031 + g.p) * 30; out.z = g.z + Math.sin(a) * r * .8 + Math.cos(t * .027 + g.p) * 24; out.y = g.y + Math.sin(t * .16 + g.p) * 4;
  const busy = Math.sin(t * .42 + g.p * 3), k = Math.min(1, Math.max(0, (busy - .25) / .35)); out.flap = .13 + k * .5 * Math.sin(t * 15 + g.p); out.tip = -.16 * (1 - k) + k * .4 * Math.sin(t * 15 + g.p - 1.1);
  return out;
}

function shape() {
  const pos = [], col = [], WHITE = [.93, .94, .93], GREY = [.55, .6, .65], BLACK = [.05, .055, .06], BILL = [.85, .55, .08];
  const tri = (a, b, c, k) => { pos.push(...a, ...b, ...c); for (let i = 0; i < 3; i++) col.push(...k); }, quad = (a, b, c, d, k) => { tri(a, b, c, k); tri(a, c, d, k); };
  const rings = [[-.3, .02, .012], [-.2, .055, .05], [0, .085, .08], [.16, .07, .07], [.25, .05, .055], [.3, .018, .02]], at = ([z, w, h], j) => [Math.cos(j * 1.0472) * w, Math.sin(j * 1.0472) * h, z];
  for (let i = 0; i < rings.length - 1; i++) for (let j = 0; j < 6; j++) quad(at(rings[i], j), at(rings[i + 1], j), at(rings[i + 1], j + 1), at(rings[i], j + 1), WHITE);
  quad([-.02, 0, -.28], [.02, 0, -.28], [.085, 0, -.42], [-.085, 0, -.42], WHITE); tri([-.014, .01, .29], [.014, .01, .29], [0, -.005, .36], BILL);
  for (const s of [-1, 1]) {
    quad([s * .05, .03, .13], [s * .34, .03, .19], [s * .34, .03, -.03], [s * .05, .03, -.1], GREY);
    quad([s * .34, .03, .19], [s * .58, .03, .09], [s * .56, .03, -.06], [s * .34, .03, -.03], GREY); tri([s * .58, .03, .09], [s * .72, .03, -.08], [s * .56, .03, -.06], BLACK);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.computeVertexNormals(); return g;
}

export class Gulls {
  constructor(scene) {
    const n = FLOCK.length, geo = shape(), mat = new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: .8, flatShading: true });
    this.beat = new THREE.InstancedBufferAttribute(new Float32Array(n * 2), 2).setUsage(THREE.DynamicDrawUsage); geo.setAttribute('beat', this.beat);
    mat.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec2 beat;').replace('#include <begin_vertex>', '#include <begin_vertex>\nfloat span=max(0.,abs(position.x)-.05)*step(.029,position.y)*step(position.y,.031); transformed.y+=span*beat.x+max(0.,abs(position.x)-.34)*beat.y; transformed.x*=1.-.18*min(1.,abs(beat.x))*step(.001,span);'); };
    this.mesh = new THREE.InstancedMesh(geo, mat, n); this.mesh.frustumCulled = false; scene.add(this.mesh);
    this.o = new THREE.Object3D(); this.o.rotation.order = 'YXZ'; this.a = {}; this.b = {};
  }
  update(t, eye, out) {
    this.mesh.visible = out; if (!out) return; const { o, a, b } = this;
    FLOCK.forEach((g, i) => {
      place(g, t, a); place(g, t + .2, b); o.position.set(a.x, a.y, a.z); const d = o.position.distanceTo(eye), dx = b.x - a.x, dz = b.z - a.z;
      o.rotation.set(-Math.atan2(b.y - a.y, Math.hypot(dx, dz)), Math.atan2(dx, dz), Math.sign(g.w) * Math.min(.5, 11 / g.r)); o.scale.setScalar(g.size * Math.min(5, Math.max(1, d / 95))); o.updateMatrix(); this.mesh.setMatrixAt(i, o.matrix); this.beat.setXY(i, a.flap, a.tip);
    });
    this.mesh.instanceMatrix.needsUpdate = this.beat.needsUpdate = true;
  }
}
