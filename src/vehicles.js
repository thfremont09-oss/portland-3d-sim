// Models for the engine's vehicle kinds (sim/src/engine.ts KINDS), each the engine's length, pointing +x, centred on the origin.
// Color 1 takes the vehicle's paint, smaller values are dark glass. Glow 1 is a headlight, 2 a tail light.
import * as THREE from 'three';

function model(parts) {
  const P = [], N = [], C = [], G = [];
  const box = (x0, x1, y0, y1, z0, z1, c, g = 0, inset = 0) => { const a = [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], [x0 + inset, y1, z0 + inset * .3], [x1 - inset, y1, z0 + inset * .3], [x1 - inset, y1, z1 - inset * .3], [x0 + inset, y1, z1 - inset * .3]], f = (i, n) => [0, 1, 2, 0, 2, 3].forEach(k => { P.push(...a[i[k]]); N.push(...n); C.push(c, c, c); G.push(g); }); f([4, 7, 6, 5], [0, 1, 0]); f([0, 4, 5, 1], [0, 0, -1]); f([2, 6, 7, 3], [0, 0, 1]); f([1, 5, 6, 2], [1, 0, 0]); f([3, 7, 4, 0], [-1, 0, 0]); };
  const lights = (x, y, half, w) => { box(x - .05, x + .06, y, y + .28, -half, -half + w, 1, 1); box(x - .05, x + .06, y, y + .28, half - w, half, 1, 1); };
  const tails = (x, y, half, w) => { box(x - .06, x + .05, y, y + .3, -half, -half + w, 1, 2); box(x - .06, x + .05, y, y + .3, half - w, half, 1, 2); };
  parts(box, lights, tails);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.setAttribute('glow', new THREE.Float32BufferAttribute(G, 1)); return g;
}

export const carGeo = () => model((box, lights, tails) => {      // 4.4 m: body and cabin
  box(-2.2, 2.2, .25, .95, -.9, .9, 1); box(-1.5, 1.1, .95, 1.5, -.78, .78, .13, 0, .42); lights(2.2, .5, .8, .4); tails(-2.2, .55, .8, .4);
});

export const truckGeo = () => model((box, lights, tails) => {    // 7.1 m box truck: cab in front, cargo box behind
  box(-3.55, 1.45, .45, 3.3, -1.2, 1.2, 1); box(-3.55, 3.55, .3, .55, -1.05, 1.05, .25);
  box(1.6, 3.55, .55, 1.55, -1.1, 1.1, 1); box(1.6, 3.2, 1.55, 2.45, -1.05, 1.05, 1, 0, .1); box(3.21, 3.3, 1.6, 2.35, -.95, .95, .13);
  lights(3.55, .7, 1.05, .35); tails(-3.55, .6, 1.1, .3);
});

export const busGeo = () => model((box, lights, tails) => {      // 12 m city bus: windows down both sides
  box(-6, 6, .35, 3.05, -1.27, 1.27, 1); box(-5.6, 5.4, 1.35, 2.45, -1.29, 1.29, .13); box(5.9, 6.03, .95, 2.65, -1.15, 1.15, .13);
  box(-6, 6, .25, .4, -1.2, 1.2, .25); lights(6, .6, 1.15, .4); tails(-6, .7, 1.15, .3);
});
