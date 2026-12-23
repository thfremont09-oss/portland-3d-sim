// What the camera can see, and how closely. Cars and people outside the view are skipped, and far ones get simpler models.
import * as THREE from 'three';

const view = new THREE.Frustum(), M = new THREE.Matrix4(), ball = new THREE.Sphere(), eye = new THREE.Vector3();
let on = false;
export function look(cam) { cam.updateMatrixWorld(); view.setFromProjectionMatrix(M.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse)); eye.setFromMatrixPosition(cam.matrixWorld); on = true; }
// Distance from the camera in metres, or -1 when nothing within `reach` metres of the point is in view. `reach` leaves room for shadows that fall into view.
export function away(x, y, z, reach = 24) { if (!on) return 0; ball.center.set(x, y, z); ball.radius = reach; return view.intersectsSphere(ball) ? eye.distanceTo(ball.center) : -1; }
export const step = (d, limits) => { let i = 0; while (i < limits.length && d > limits[i]) i++; return i; };
export function send(attr, n) { if (!attr || !n) return; attr.clearUpdateRanges(); attr.addUpdateRange(0, n * attr.itemSize); attr.needsUpdate = true; }

// Lower the resolution a step at a time on computers that can't keep up. Below 28 frames a second it also drops the finishing effects.
export class Pace {
  constructor() { this.slow = this.crawl = 0; }
  tick(dt, ratio, effects) {
    if (dt >= .1) return null; this.slow = Math.max(0, this.slow + (dt > .022 ? 1 : -.5)); this.crawl = Math.max(0, this.crawl + (dt > .036 ? 1 : -.5));
    if (this.slow < 45) return null; const hard = this.crawl > 30; this.slow = this.crawl = 0;
    if (ratio > 1) return { ratio: Math.max(1, ratio * .8) }; if (!hard) return null; return effects ? { effects: false } : ratio > .75 ? { ratio: Math.max(.75, ratio * .85) } : null;
  }
}

// The square of ground that gets shadows: [half width, x, z]. It grows and moves in steps, so small camera moves keep the same shadows.
export function shadeBox(d, c) { const r = 1.12 ** Math.ceil(Math.log(Math.min(2900, Math.max(130, d * .62)) * 1.1) / Math.log(1.12)), g = r / 8; return [r, Math.round(c.x / g) * g, Math.round(c.z / g) * g]; }

// Draw near blocks before far ones, then streets, water, ground and sky, so hidden surfaces are never painted.
export function nearFirst(blocks) { for (const b of blocks) b.renderOrder = -2 + Math.min(1, b.geometry.boundingSphere.distanceToPoint(eye) * 1e-4); }

// Which way to look when you land on a sidewalk: the way asked for if it is open, else the nearest turn that is. `wall` gives the metres to a wall that way.
export function openWay(yaw, wall, want = 18) {
  let best = yaw, far = 0;
  for (const t of [0, .25, -.25, .5, -.5, Math.PI, Math.PI - .25, Math.PI + .25, .9, -.9, 1.4, -1.4, 1.9, -1.9, 2.4, -2.4]) { const d = wall(yaw + t); if (d >= want) return yaw + t; if (d > far) { far = d; best = yaw + t; } }
  return best;
}
