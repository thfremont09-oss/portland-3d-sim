// The city's street-tree inventory, drawn at three levels: branches and leaf cards up close, fewer cards farther off, simple crowns in the distance.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { hash } from './city.js';
import { LEAF_VERT, LEAF_HEAD, LEAF_COLOR, LEAF_NORMAL } from './light.js';

const UP = new THREE.Vector3(0, 1, 0), FALL = ['#8f4a38', '#a8713f', '#b39549', '#7a573d', '#6f7d4a', '#7f864f', '#9a6040', '#61734a'].map(x => new THREE.Color(x));
const LEAF = { winter: ['#7d8a5a', '#8a9464'], spring: ['#7f9a52', '#93ac60'], summer: ['#4c6b38', '#64803f'], fall: ['#b8632c', '#d39a35'] };
const tag = (g, leaf, shade = 1) => { g = g.index ? g.toNonIndexed() : g; const n = g.attributes.position.count; g.setAttribute('leaf', new THREE.Float32BufferAttribute(new Float32Array(n).fill(leaf), 1)); g.setAttribute('shade', new THREE.Float32BufferAttribute(new Float32Array(n).fill(shade), 1)); return g; };

function limb(a, b, r0, r1, sides, leaf = 0) {
  const d = b.clone().sub(a), g = new THREE.CylinderGeometry(r1, r0, d.length(), sides, 1, true); g.translate(0, d.length() / 2, 0);
  g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(UP, d.normalize())); g.translate(a.x, a.y, a.z); return tag(g, leaf);
}
function broad(cards, size, twigs, seed) {       // one unit tall and one unit wide; every tree is a scaled copy
  const parts = [], R = k => hash(seed * 131 + k), fork = new THREE.Vector3(.01, .3, 0), lobes = []; parts.push(limb(new THREE.Vector3(), fork, .03, .021, twigs ? 8 : 5));
  for (let i = 0; i < 9; i++) {
    const a = i * 2.4 + R(i), up = i / 8, out = Math.sin(.5 + up * 2.3) * .31, end = new THREE.Vector3(Math.cos(a) * out, .42 + up * .42, Math.sin(a) * out), from = fork.clone().lerp(new THREE.Vector3(0, .62, 0), up * .7), bend = from.clone().lerp(end, .5).add(new THREE.Vector3(0, -.03, 0));
    lobes.push([end, .15 + .07 * R(i + 20)]); parts.push(limb(from, bend, .014, .009, twigs ? 5 : 3), limb(bend, end, .009, .004, twigs ? 4 : 3));
    if (twigs) for (let j = 0; j < 5; j++) { const s = bend.clone().lerp(end, .15 + j * .2), t = new THREE.Vector3(R(i * 9 + j) - .5, R(i * 7 + j) * .55, R(i * 5 + j + 3) - .5).multiplyScalar(.26).add(s); parts.push(limb(s, t, .004, .0015, 3)); }
  }
  const mid = new THREE.Vector3(0, .6, 0), m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
  for (let i = 0; i < cards; i++) {
    const [c, r] = lobes[i % 9], y = 1 - 2 * ((i * .618034) % 1), a = i * 2.39996 + seed, s = Math.sqrt(1 - y * y), k = r * (.55 + .85 * R(i + 300)), p = new THREE.Vector3(Math.cos(a) * s * k, y * k * .85, Math.sin(a) * s * k).add(c), g = new THREE.PlaneGeometry(1, 1), w = size * (.75 + .5 * R(i + 700));
    q.setFromEuler(e.set((R(i + 40) - .5) * 1.9, R(i + 80) * 6.28, (R(i + 120) - .5) * 1.4)); g.applyMatrix4(m.compose(p, q, new THREE.Vector3(w, w, w))); const o = p.clone().sub(mid), depth = Math.min(1, o.length() / .42); o.normalize().lerp(p.clone().sub(c).normalize(), .45).normalize();
    const N = g.attributes.normal; for (let v = 0; v < 4; v++) N.setXYZ(v, o.x, o.y * .8 + .25, o.z); parts.push(tag(g, 1, (.42 + .58 * depth) * (.72 + .3 * Math.min(1, Math.max(0, (p.y - .3) / .5)))));
  }
  return mergeGeometries(parts);
}
function spruce(cards, size, seed) {
  const parts = [limb(new THREE.Vector3(), new THREE.Vector3(0, .97, 0), .022, .003, 6)], m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(0, 0, 0, 'YXZ');
  for (let i = 0; i < cards; i++) { const u = Math.pow((i + .5) / cards, 1.35), y = .1 + u * .86, r = (1 - u) * .27 + .015, a = i * 2.39996 + seed, g = new THREE.PlaneGeometry(1, 1), w = size * (1.15 - u * .75); q.setFromEuler(e.set(-1.15 - hash(i) * .35, -a + 1.5708, (hash(i + 9) - .5) * .5)); g.applyMatrix4(m.compose(new THREE.Vector3(Math.cos(a) * r * .62, y, Math.sin(a) * r * .62), q, new THREE.Vector3(w, w * 1.1, w))); const N = g.attributes.normal; for (let v = 0; v < 4; v++) N.setXYZ(v, Math.cos(a) * .8, .6, Math.sin(a) * .8); parts.push(tag(g, 2, .6 + .4 * hash(i + 60))); }
  return mergeGeometries(parts);
}
function leaves(needle) {                        // a sprig of leaves painted once and used on every card
  const S = 512, c = document.createElement('canvas'); c.width = c.height = S; const x = c.getContext('2d'); x.translate(S / 2, S / 2);
  for (let i = 0; i < (needle ? 420 : 340); i++) {
    const a = i * 2.39996, r = Math.sqrt((i + .5) / (needle ? 420 : 340)) * S * .45, v = 150 + hash(i) * 105 | 0; x.save(); x.fillStyle = `rgb(${v},${v},${v * .92 | 0})`;
    if (needle) { x.translate((hash(i + 3) - .5) * S * .9 * (1 - i / 500), (i / 420 - .5) * S * .92); x.rotate((hash(i + 5) - .5) * 1.4); x.fillRect(-2.6, -28, 5.2, 56); }
    else { x.translate(Math.cos(a) * r, Math.sin(a) * r); x.rotate(a + hash(i + 5) * 2.5); const l = 15 + hash(i + 8) * 10; x.beginPath(); x.moveTo(-l, 0); x.quadraticCurveTo(-l * .1, -l * .8, l, 0); x.quadraticCurveTo(-l * .1, l * .8, -l, 0); x.fill(); } x.restore();
  }
  const t = new THREE.CanvasTexture(c); t.anisotropy = 4; return t;
}
function crown(small) {
  const ico = new THREE.IcosahedronGeometry(.5, small ? 1 : 2), p = ico.attributes.position; for (let i = 0; i < p.count; i++) { const [X, Y, Z] = [p.getX(i), p.getY(i), p.getZ(i)], k = .84 + .16 * Math.sin(X * 9 + 1) * Math.sin(Y * 8 + 2) * Math.cos(Z * 9); p.setXYZ(i, X * k, Y * k * .8 + .62, Z * k); } ico.computeVertexNormals(); if (small) { const n = ico.attributes.normal, v = new THREE.Vector3(); for (let i = 0; i < n.count; i++) { v.set(p.getX(i), (p.getY(i) - .62) / .8, p.getZ(i)).normalize(); n.setXYZ(i, v.x, v.y, v.z); } }
  const parts = [tag(ico, 1), limb(new THREE.Vector3(), new THREE.Vector3(0, .35, 0), .032, .022, 5)]; for (let i = 0; i < (small ? 5 : 9); i++) { const a = i * 2.4, t = .35 + .55 * (i % 3) / 3, L = .42; parts.push(limb(new THREE.Vector3(0, .3, 0), new THREE.Vector3(Math.cos(a) * Math.sin(t) * L, .3 + Math.cos(t) * L, Math.sin(a) * Math.sin(t) * L), .014, .003, 3, .25)); }
  parts.forEach(g => g.deleteAttribute('uv')); return mergeGeometries(parts);
}

const HIDE = 'if((leaf>.5&&leaf<1.5&&uL<.5)||(leaf>.1&&leaf<.5&&uL>.5))transformed=vec3(0.,.1,0.);';
function cardMaterial(uni, map, shadow) {
  const m = shadow ? new THREE.MeshDepthMaterial({ side: 2 }) : new THREE.MeshStandardMaterial({ roughness: .8, side: 2, alphaToCoverage: true }); m.defines = { ...m.defines, USE_UV: '' };
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, { uL: uni.leaf, uT: uni.time, uS: uni.snow, uN: uni.night, sprig: { value: map } });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float leaf,shade;varying float vF,vD;varying vec2 vC;uniform float uL,uT;').replace('#include <begin_vertex>', `#include <begin_vertex>\nvF=leaf;vD=shade;vC=uv;${LEAF_VERT.replace('*leaf*', '*min(leaf,1.)*')}${HIDE}`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vF,vD;varying vec2 vC;uniform float uS,uN;uniform sampler2D sprig;')
      .replace(shadow ? '#include <map_fragment>' : '#include <color_fragment>', shadow ? 'if(vF>.5&&texture2D(sprig,vC).a<.4)discard;' : `#include <color_fragment>
vec4 lt=texture2D(sprig,vC); if(vF<.5){ diffuseColor.rgb=mix(vec3(.105,.08,.062),vec3(.4,.38,.36),uS*.35)*(.8+.4*fract(vC.x*7.)); }
else { float al=(lt.a-.4)/max(fwidth(lt.a),1e-3)+.5; if(al<=.02)discard; diffuseColor.a=clamp(al,0.,1.); diffuseColor.rgb*=lt.rgb*lt.rgb*1.5*vD; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.85,.89,.92),uS*step(1.5,vF)*.5*step(.62,lt.r)); }`)
      .replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\nif(vF>.5)normal=normalize(vNormal);').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\nif(vF>.5)totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.05,1.,.5)*.2*(1.-uN);');
  };
  return m;
}
function farMaterial(uni, k) {
  const m = new THREE.MeshStandardMaterial({ roughness: 1 });
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, { uL: uni.leaf, uT: uni.time, uS: uni.snow });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float leaf;varying float vF;varying vec3 vP;varying float vI;uniform float uL,uT;').replace('#include <begin_vertex>', `#include <begin_vertex>\nvF=leaf;vP=position;vI=fract(instanceMatrix[3].x*.137+instanceMatrix[3].z*.071)*40.;${LEAF_VERT}${k ? '' : HIDE}`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vF;varying vec3 vP;varying float vI;uniform float uL,uS;' + LEAF_HEAD).replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n' + LEAF_NORMAL).replace('#include <color_fragment>', `#include <color_fragment>\nif(vF<.5)diffuseColor.rgb=mix(vec3(.17,.13,.10),vec3(.42,.38,.35),uS*.4);else{ ${LEAF_COLOR} diffuseColor.rgb=mix(diffuseColor.rgb*.8,vec3(.85,.89,.92),uS*${k ? '.55' : '.25'}*step(.6,vP.y)); }`);
  };
  return m;
}

export class Trees {
  constructor(scene, T, city, uni, small) {
    uni.leaf = { value: 1 }; this.on = true; this.reach = small ? [0, 45] : [42, 230]; const a = city.trees, q = new THREE.Quaternion(), M = new THREE.Matrix4();
    this.all = Array.from({ length: a.length / 4 }, (_, i) => { const k = a[i * 4 + 2] === 5 ? 1 : 0, x = a[i * 4] / 10, z = a[i * 4 + 1] / 10, r = hash(i), h = (k ? 5 : 4) + a[i * 4 + 3] * .34 + r * 2.2, w = h * (k ? 1 : .78 + r * .25), y = T.h(x, z) - .1; return { i, k, x, y, z, m: M.compose(new THREE.Vector3(x, y, z), q.setFromAxisAngle(UP, r * 6.28), new THREE.Vector3(w, h, w)).toArray(), c: new THREE.Color() }; });
    const sprig = leaves(false), needle = leaves(true), n = [this.all.filter(t => !t.k).length, this.all.filter(t => t.k).length];
    const make = (geo, mat, depth, max) => { const m = new THREE.InstancedMesh(geo, mat, max); m.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(max * 3), 3); m.count = 0; m.castShadow = m.receiveShadow = true; m.frustumCulled = false; if (depth) m.customDepthMaterial = depth; scene.add(m); return m; };
    const leafy = [[sprig], [needle]].map(([t]) => [cardMaterial(uni, t), cardMaterial(uni, t, true)]), hide = new THREE.MeshDepthMaterial(); hide.onBeforeCompile = s => { s.uniforms.uL = uni.leaf; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float leaf;uniform float uL;').replace('#include <begin_vertex>', '#include <begin_vertex>\n' + HIDE); };
    const cone = tag(new THREE.ConeGeometry(.27, .9, 7).translate(0, .55, 0), 1); cone.deleteAttribute('uv');
    this.sets = [[small ? null : make(broad(620, .15, true, 1), ...leafy[0], 160), small ? null : make(broad(620, .15, true, 2), ...leafy[0], 160), make(broad(small ? 110 : 150, .29, false, 3), ...leafy[0], 1500), make(crown(small), farMaterial(uni, 0), hide, n[0]), small ? null : make(crown(true), farMaterial(uni, 0), hide, n[0])], [small ? null : make(spruce(420, .2, 1), ...leafy[1], 60), null, make(spruce(110, .32, 2), ...leafy[1], 300), make(cone, farMaterial(uni, 1), null, n[1])]];
    this.at = new THREE.Vector3(1e9, 0, 0); this.to = new THREE.Vector3(); this.dir = new THREE.Vector3();
  }
  season(s) {
    const A = new THREE.Color(LEAF[s][0]), B = new THREE.Color(LEAF[s][1]), pine = [new THREE.Color('#2f5238'), new THREE.Color('#466a45')];
    for (const t of this.all) { const r = hash(t.i + 5); t.k ? t.c.copy(pine[0]).lerp(pine[1], r) : s === 'fall' ? t.c.copy(FALL[r * 8 | 0]).multiplyScalar(.9 + hash(t.i) * .35) : t.c.copy(A).lerp(B, r).multiplyScalar(.85 + hash(t.i) * .3); } this.at.x = 1e9;
  }
  update(cam, d0 = 0) {             // true when the set of trees changed enough to need new shadows
    const wide = d0 > 700, turned = wide !== this.wide || this.on !== this.was, gap = wide ? d0 * .25 : Math.max(3, d0 * .02);
    cam.getWorldDirection(this.dir); if (!turned && this.at.distanceToSquared(cam.position) < gap * gap && (wide || this.dir.dot(this.to) > .992)) return false; this.wide = wide; this.was = this.on; this.at.copy(cam.position); this.to.copy(this.dir);
    const [near, mid] = this.reach, { x, y, z } = cam.position, d = this.dir; for (const set of this.sets) for (const m of set) if (m) m.count = 0;
    for (const t of this.all) {
      if (t.off) continue; const dx = t.x - x, dy = t.y + 4 - y, dz = t.z - z, D = Math.hypot(dx, dy, dz), ahead = dx * d.x + dy * d.y + dz * d.z, set = this.sets[t.k]; if (!wide && D > 70 && ahead < D * (D > 300 ? .6 : .35) && D < mid * 3) continue;
      let m = D < near && set[t.k ? 0 : t.i % 2]; if (!m || m.count >= m.instanceMatrix.count) m = D < mid ? set[2] : D > 600 && set[4] || set[3]; if (m.count >= m.instanceMatrix.count) m = set[3]; const j = m.count++; m.instanceMatrix.array.set(t.m, j * 16); m.instanceColor.setXYZ(j, t.c.r, t.c.g, t.c.b);
    }
    for (const set of this.sets) for (const m of set) if (m) { m.visible = this.on && m.count > 0; for (const b of [m.instanceMatrix, m.instanceColor]) { b.clearUpdateRanges(); b.addUpdateRange(0, m.count * b.itemSize); b.needsUpdate = true; } }
    return turned;
  }
}
