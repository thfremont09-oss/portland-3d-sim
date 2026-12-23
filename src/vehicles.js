// Models for the engine's vehicle kinds (sim/src/engine.ts KINDS), pointing +x, centred on the origin, wheels at y = 0.
// Cars come in seven everyday shapes. Which car is which shape or color is a guess at a typical mix, not a Portland count.
// `part` says how a face is colored: 0 the vehicle's paint, 1 headlight, 2 tail light, 3 glass, 4 tire, 5 wheel, 6 dark plastic.
import * as THREE from 'three';
import { toCreasedNormals } from 'three/addons/utils/BufferGeometryUtils.js';

function shape(build, fine = false) {
  const P = [], N = [], G = [], u = new THREE.Vector3(), v = new THREE.Vector3();
  const face = (q, g, out) => {                  // flat polygon, turned to face away from the point `out`
    u.set(q[1][0] - q[0][0], q[1][1] - q[0][1], q[1][2] - q[0][2]); v.set(q[2][0] - q[0][0], q[2][1] - q[0][1], q[2][2] - q[0][2]); const n = u.cross(v).normalize(), c = [0, 1, 2].map(k => q.reduce((s, p) => s + p[k], 0) / q.length), flip = n.x * (c[0] - out[0]) + n.y * (c[1] - out[1]) + n.z * (c[2] - out[2]) < 0; if (flip) n.negate();
    for (let i = 1; i < q.length - 1; i++) for (const k of flip ? [0, i + 1, i] : [0, i, i + 1]) { P.push(...q[k]); N.push(n.x, n.y, n.z); G.push(g); }
  };
  // A body made of slices from back to front. Each slice is [x, bottom, shoulder, top, half width at the shoulder, half width at the top].
  const hull = (S, g = 0) => {
    const mix = (a, b, t) => a + (b - a) * t; if (fine) S = S.flatMap((s, i) => i === S.length - 1 ? [s] : [s, s.map((v, k) => { const l = (v + S[i + 1][k]) / 2, c = (9 * (v + S[i + 1][k]) - (S[i - 1] || s)[k] - (S[i + 2] || S[i + 1])[k]) / 16; return k ? l + Math.max(-.03, Math.min(.03, c - l)) : l; })]);
    const ring = ([x, y0, ys, y1, w, wt]) => { if (!fine) return [[x, y0, w * .94], [x, ys, w], [x, y1, wt], [x, y1, -wt], [x, ys, -w], [x, y0, -w * .94]]; const R = [[y0, w * .9], [y0 + .1, w * .98], [ys, w], [mix(ys, y1, .6), mix(w, wt, .3)], [mix(ys, y1, .93), mix(w, wt, .8)], [y1, wt - .06]]; return [...R.map(([y, z]) => [x, y, z]), [x, y1 + .018, 0], ...R.reverse().map(([y, z]) => [x, y, -z])]; };
    for (let i = 1; i < S.length; i++) { const a = ring(S[i - 1]), b = ring(S[i]), c = [(S[i - 1][0] + S[i][0]) / 2, (S[i][1] + S[i][3]) / 2, 0]; for (let k = 0; k < a.length - 1; k++) face([a[k], b[k], b[k + 1], a[k + 1]], g, c); }
    const m = S[S.length >> 1], c = [m[0], (m[1] + m[3]) / 2, 0]; face(ring(S[0]), g, c); face(ring(S[S.length - 1]), g, c);
  };
  const box = (x0, x1, y0, y1, z0, z1, g = 0) => { const c = [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2]; for (const q of [[[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], [[x1, y0, z0], [x1, y0, z1], [x1, y1, z1], [x1, y1, z0]], [[x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]]]) face(q, g, c); };
  // The cabin: a painted roof on pillars with glass between. xs = [rear glass bottom, rear glass top, windshield top, windshield bottom].
  const cabin = (xs, y0, y1, w0, w1, posts = []) => {
    const [a, b, c, d] = xs, mid = [(b + c) / 2, (y0 + y1) / 2, 0], at = (t, y) => { const k = (y - y0) / (y1 - y0); return [a + (b - a) * k + (d + (c - d) * k - a - (b - a) * k) * t, y, w0 + (w1 - w0) * k]; };
    for (const s of [1, -1]) face([[a, y0, w0 * s], [d, y0, w0 * s], [c, y1, w1 * s], [b, y1, w1 * s]], 0, mid);
    face([[b, y1, w1], [c, y1, w1], [c, y1, -w1], [b, y1, -w1]], 0, mid); face([[a, y0, w0], [b, y1, w1], [b, y1, -w1], [a, y0, -w0]], 0, mid); face([[d, y0, w0], [c, y1, w1], [c, y1, -w1], [d, y0, -w0]], 0, mid);
    const lift = .015, k0 = y0 + (y1 - y0) * .06, k1 = y1 - (y1 - y0) * .13, cut = [.05, ...posts, .95];
    for (let i = 1; i < cut.length; i++) { const g = .014, q = [at(cut[i - 1] + (i > 1 ? g : 0), k0), at(cut[i] - (i < cut.length - 1 ? g : 0), k0), at(cut[i] - (i < cut.length - 1 ? g : 0), k1), at(cut[i - 1] + (i > 1 ? g : 0), k1)]; for (const s of [1, -1]) face(q.map(p => [p[0], p[1], (p[2] + lift) * s]), 3, mid); }
    for (const [x0, x1, o] of [[a, b, -lift], [d, c, lift]]) { const f = y => x0 + (x1 - x0) * (y - y0) / (y1 - y0) + o, w = y => (w0 + (w1 - w0) * (y - y0) / (y1 - y0)) * .9; face([[f(k0), k0, w(k0)], [f(k1), k1, w(k1)], [f(k1), k1, -w(k1)], [f(k0), k0, -w(k0)]], 3, mid); }
  };
  const wheel = (x, r, w, n) => { for (const s of [1, -1]) { const z = w * s, c = [x, r, z - .3 * s], ring = (q, o) => Array.from({ length: n }, (_, i) => { const a = (i + .5) / n * 6.28319; return [x + Math.cos(a) * q, r + Math.sin(a) * q, z + o * s]; }), R = ring(r, 0); face(R, 4, c); face(ring(r * .6, .012), 5, c); for (let i = 0; i < n; i++) { const p = R[i], q = R[(i + 1) % n]; if (p[1] + q[1] < r * 1.3) face([p, q, [q[0], q[1], q[2] - .2 * s], [p[0], p[1], p[2] - .2 * s]], 4, [x, r, z]); } } };
  build({ hull, box, cabin, wheel, face });
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('part', new THREE.Float32BufferAttribute(G, 1)); return fine ? toCreasedNormals(g, .62) : g;
}

// Everything below is in metres. `near` adds the parts you only notice up close.
function car(o, near) {
  const { L, W, wheels: [rx, fx], r = .33, belt, hood, deck, nose = .62, tail = .7, base = .2, cab, roof, w1 = .62, posts, bed, rails } = o, b = -L / 2, f = L / 2, w = W / 2;
  return shape(({ hull, box, cabin, wheel, face }) => {
    const s = belt * .72;
    if (bed) {                                    // pickup: cab and hood, then an open bed
      hull([[bed[1], base, s, belt, w, w - .04], [cab[3], base, s, belt - .02, w, w - .05], [f - .35, base, s * .95, hood, w, w - .1], [f - .02, base + .08, s * .85, hood - .1, w * .94, w * .84]]);
      box(b + .04, bed[1], base + .08, .72, -w * .96, w * .96); for (const k of [1, -1]) box(b + .04, bed[1], .72, belt, k > 0 ? w - .13 : -w, k > 0 ? w : -w + .13); box(b + .04, b + .16, .72, belt, -w, w); box(b + .16, bed[1], .72, .735, -w + .13, w - .13, 6);
    } else hull([[b + .02, base + .1, s * .95, Math.min(deck, belt) - .06, w * .93, w * .84], [b + .3, base, s, deck, w, w - .1], [cab[0] + .1, base, s, belt, w, w - .07], [cab[3], base, s, belt - .01, w, w - .07], [f - .4, base, s * .95, hood, w * .99, w - .12], [f - .02, base + .08, s * .8, nose, w * .9, w * .78]]);
    cabin(cab, belt - .02, roof, w - .07, w1, posts);
    wheel(rx, r, w + .005, near ? 18 : 6); wheel(fx, r, w + .005, near ? 18 : 6);
    const ly = nose - .06; for (const k of [1, -1]) { const z = k * w * .68; box(f - .1, f + .005, ly - .08, ly + .07, z - .2, z + .2, 1); box(b - .005, b + .1, tail - (bed || o.tall ? .2 : .08), tail + .08, z - .12 + k * .08, z + .12 + k * .08, 2); }
    if (!near) return; for (const x of [rx, fx]) for (const k of [1, -1]) { const c = [x, r, 0], n = 16; face(Array.from({ length: n + 1 }, (_, i) => { const a = -.25 + i / n * 3.64; return [x + Math.cos(a) * r * 1.16, r + Math.sin(a) * r * 1.16, k * (w + .003)]; }), 6, c); }
    for (const x of [cab[3] - .22, (cab[2] + cab[0]) / 2 + .35]) for (const k of [1, -1]) box(x - .006, x + .006, base + .12, belt - .05, k * w - .006, k * w + .006, 6);
    box(f - .06, f + .02, base + .06, base + .3, -w * .6, w * .6, 6); box(b - .02, b + .06, base + .06, base + .24, -w * .7, w * .7, 6);   // grille and rear bumper
    box(b - .012, b + .02, tail - .16, tail - .02, -.17, .17, 5);                                                                          // plate
    for (const k of [1, -1]) { const z = k * (w + .08); box(cab[3] - .5, cab[3] - .32, belt + .02, belt + .17, z - .09, z + .09, 0); box(rx + .4, fx - .42, base - .03, base + .06, k * w * .97 - .03, k * w * .97 + .03, 6); if (rails) box(cab[1] + .1, cab[2] - .15, roof + .01, roof + .07, k * (w1 - .06) - .025, k * (w1 - .06) + .025, 6); }
  }, near);
}
const BODIES = [                                  // [share of cars, shape]. Shares are our guess at an everyday mix.
  [.3, { L: 4.5, W: 1.84, wheels: [-1.33, 1.35], r: .36, belt: 1.05, hood: .98, deck: 1.03, nose: .8, tail: .95, base: .26, cab: [-2.12, -1.75, .3, 1.02], roof: 1.66, w1: .64, posts: [.24, .6], rails: 1, tall: 1 }],       // small SUV
  [.2, { L: 4.6, W: 1.8, wheels: [-1.36, 1.4], belt: .93, hood: .86, deck: .96, nose: .68, tail: .78, cab: [-1.72, -.95, .3, 1.12], roof: 1.44, w1: .58, posts: [.5] }],                                                    // sedan
  [.17, { L: 4.85, W: 1.94, wheels: [-1.55, 1.55], r: .39, belt: 1.12, hood: 1.08, nose: .92, tail: 1, base: .34, cab: [-.82, -.72, .52, 1.08], roof: 1.8, w1: .7, posts: [.46], bed: [-2.4, -.82] }],                      // pickup
  [.1, { L: 4.7, W: 1.84, wheels: [-1.38, 1.42], r: .35, belt: .99, hood: .92, deck: .98, nose: .74, tail: .9, base: .25, cab: [-2.22, -1.8, .3, 1.08], roof: 1.58, w1: .62, posts: [.27, .62], rails: 1, tall: 1 }],     // wagon
  [.09, { L: 4.85, W: 1.96, wheels: [-1.48, 1.48], r: .39, belt: 1.14, hood: 1.1, deck: 1.12, nose: .92, tail: 1.05, base: .3, cab: [-2.36, -2.14, .4, .98], roof: 1.84, w1: .72, posts: [.28, .62], rails: 1, tall: 1 }],  // large SUV
  [.08, { L: 4.05, W: 1.74, wheels: [-1.24, 1.28], r: .32, belt: .95, hood: .88, deck: .95, nose: .68, tail: .85, cab: [-1.92, -1.45, .2, 1.05], roof: 1.48, w1: .58, posts: [.3, .58], tall: 1 }],                        // hatchback
  [.06, { L: 4.85, W: 1.96, wheels: [-1.5, 1.52], r: .35, belt: 1.02, hood: .95, deck: 1, nose: .76, tail: 1, base: .22, cab: [-2.36, -2.16, .72, 1.6], roof: 1.76, w1: .72, posts: [.32, .64], tall: 1 }],                // minivan
];
export const BODY = BODIES.map(([, o]) => ({ length: o.L }));
export const bodyGeo = near => BODIES.map(([, o]) => car(o, near));
// The same shapes with only a body, glass and roof, for the thousands of parked cars seen from far away.
export const farGeo = lights => BODIES.map(([, { L, W, belt, roof, cab, w1, bed, base = .2, nose = .62, tail = .7 }]) => shape(({ box, face }) => {
  const w = W / 2, [a, b, c, d] = cab, m = [(b + c) / 2, belt, 0], v = w - .07; box(-L / 2, L / 2, base, bed ? belt - .1 : belt, -w, w);
  for (const s of [1, -1]) face([[a, belt, v * s], [d, belt, v * s], [c, roof, w1 * s], [b, roof, w1 * s]], 3, m); face([[a, belt, v], [b, roof, w1], [b, roof, -w1], [a, belt, -v]], 3, m); face([[d, belt, v], [c, roof, w1], [c, roof, -w1], [d, belt, -v]], 3, m); face([[b, roof, w1], [c, roof, w1], [c, roof, -w1], [b, roof, -w1]], 0, m);
  if (lights) for (const k of [1, -1]) for (const [x, y, g] of [[L / 2 + .02, nose - .06, 1], [-L / 2 - .02, tail, 2]]) face([[x, y - .1, k * w * .68 - .2], [x, y - .1, k * w * .68 + .2], [x, y + .1, k * w * .68 + .2], [x, y + .1, k * w * .68 - .2]], g, [0, y, k * w * .68]);
}));
const PAINT = [['#eceded', .24], ['#16181a', .2], ['#6f7579', .19], ['#b4b9bc', .12], ['#2c4766', .09], ['#7e2723', .07], ['#3f4a44', .04], ['#8a8172', .03], ['#40566b', .02]];
const choose = (L, w) => { let r = Math.random() * L.reduce((s, x) => s + w(x), 0); return Math.max(0, L.findIndex(x => (r -= w(x)) < 0)); };
// One car's looks: a color that also remembers its shape, so a car keeps both when it parks or pulls out.
export function newCar() { const c = new THREE.Color(PAINT[choose(PAINT, p => p[1])][0]); c.body = choose(BODIES, b => b[0]); return c; }

export const truckGeo = () => shape(({ box, hull, cabin, wheel }) => {    // 7.1 m box truck: cab in front, cargo box behind
  box(-3.55, 1.45, .75, 3.35, -1.2, 1.2); box(-3.5, 3.3, .5, .75, -.9, .9, 6);
  hull([[1.6, .5, 1.1, 1.5, 1.08, 1.04], [3.2, .5, 1.1, 1.45, 1.08, 1.02], [3.55, .55, 1, 1.3, 1.02, .94]]); cabin([1.6, 1.62, 2.75, 3.25], 1.45, 2.45, 1.03, .95);
  wheel(-2.1, .45, 1.1, 12); wheel(2.5, .45, 1.1, 12); for (const k of [1, -1]) { box(3.48, 3.57, .8, 1.05, k * .8 - .18, k * .8 + .18, 1); box(-3.57, -3.48, .6, .85, k * 1.02 - .1, k * 1.02 + .1, 2); }
});
export const busGeo = () => shape(({ box, wheel }) => {                    // 12 m city bus
  box(-6, 6, .35, 3.05, -1.27, 1.27); for (let i = 0; i < 7; i++) box(-5.6 + i * 1.5, -4.22 + i * 1.5, 1.35, 2.5, -1.285, 1.285, 3); box(5.9, 6.03, 1.05, 2.75, -1.15, 1.15, 3); box(-5.2, -2.6, 3.05, 3.3, -.8, .8, 6);
  wheel(-3.4, .48, 1.28, 14); wheel(3.3, .48, 1.28, 14); for (const k of [1, -1]) { box(5.95, 6.04, .6, .85, k * .95 - .2, k * .95 + .2, 1); box(-6.04, -5.95, .75, 1.1, k * 1.05 - .12, k * 1.05 + .12, 2); }
});

// `night` turns the lights on. Without it (parked cars) they stay dark. `stop` is 1 while a car is braking.
// `eye` hides cars within CLOSE metres of the camera, where parking.js draws a detailed copy instead.
export const CLOSE = 42;
export function vehicleMaterial(night, eye) {
  const m = new THREE.MeshStandardMaterial({ roughness: .24, metalness: .1 }), off = { value: 0 }; m.customProgramCacheKey = () => `vehicle ${!!eye}`;
  m.onBeforeCompile = s => {
    s.uniforms.uN = night || off; if (eye) s.uniforms.eye = eye;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float part,stop;' + (eye ? 'uniform vec3 eye;' : '') + ' varying float vG,vB; varying vec3 vO;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvG=part;vB=stop;vO=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;' + (eye ? `if(distance(instanceMatrix[3].xyz,eye)<${CLOSE}.)transformed=vec3(0.);` : ''));
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vG,vB; varying vec3 vO; uniform float uN;')
      .replace('#include <color_fragment>', `#include <color_fragment>
int g=int(vG+.5); if(g>0){ diffuseColor.rgb=g==1?vec3(.8,.82,.84):g==2?vec3(.34,.012,.01):g==3?vec3(.022,.03,.036):g==4?vec3(.012):g==5?vec3(.42,.43,.45):vec3(.025,.027,.029); }
if(g==0||g==3){ vec3 V=normalize(cameraPosition-vO),N=normalize(cross(dFdx(vO),dFdy(vO))); if(dot(N,V)<0.)N=-N; vec3 R=reflect(-V,N); float f=(g==3?.16:.03)+.6*pow(1.-max(dot(N,V),0.),4.); diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.17,.17,.16),vec3(.5,.6,.68),smoothstep(-.1,.35,R.y)),f); }`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nif(g>3)roughnessFactor=.85;').replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\nif(g>3&&g!=5)metalnessFactor=0.;')
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>\nif(g==1) totalEmissiveRadiance+=vec3(2.4,2.,1.35)*uN;\nif(g==2) totalEmissiveRadiance+=vec3(1.6,.06,.04)*(uN*.55+vB*.9);`);
  };
  return m;
}
