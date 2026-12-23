// Sky, haze, contact shading, glow and color grade. Looks only: nothing here moves or adds geography.
import * as THREE from 'three';

export const sky = { aHor: { value: new THREE.Color() }, aZen: { value: new THREE.Color() }, aGlow: { value: new THREE.Color() }, aSun: { value: new THREE.Vector3(0, 1, 0) }, aGround: { value: new THREE.Color() } };
export const SKY = `uniform vec3 aHor,aZen,aGlow,aSun,aGround;
vec3 skyAt(vec3 d){ float h=max(d.y,0.),m=max(dot(d,aSun),0.); vec3 c=mix(aHor,aZen,1.-exp(-h*4.2)); return c+aGlow*(pow(m,5.)*.3+pow(m,48.)*.55)*exp(-h*1.4); }`;
const TINTS = [
  [-14, '#0d1628', '#050a16', '#000000', '#0b1018'], [-7, '#333e5c', '#0f1a36', '#22181c', '#141826'], [-2, '#a59299', '#3a5078', '#4a2a18', '#2a2a30'], [2, '#e8b48c', '#4f6f98', '#9a5426', '#54483c'],
  [8, '#dfcdb6', '#5c8ab4', '#6e4a28', '#79705e'], [20, '#cbdbe2', '#4f8abc', '#2e2618', '#8a8474'], [60, '#c3d8e4', '#3f7fba', '#1c1a14', '#969080'],
].map(([a, ...c]) => [a, c.map(x => new THREE.Color(x))]);
export function setSky(altitude, dir) {
  let i = 0; while (i < TINTS.length - 2 && altitude > TINTS[i + 1][0]) i++; const [a, A] = TINTS[i], [b, B] = TINTS[i + 1], t = Math.min(1, Math.max(0, (altitude - a) / (b - a)));
  [sky.aHor, sky.aZen, sky.aGlow, sky.aGround].forEach((u, k) => u.value.lerpColors(A[k], B[k], t)); sky.aSun.value.copy(dir);
}
const CLOUD = `uniform float uT;float ch(vec2 p){p=fract(p*vec2(.1031,.1030)+.17);p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13+p.y);}
float cn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(ch(i),ch(i+vec2(1,0)),f.x),mix(ch(i+vec2(0,1)),ch(i+vec2(1,1)),f.x),f.y);}
float cf(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*cn(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}`;
const dome = (env, uni) => new THREE.ShaderMaterial({ side: 1, depthWrite: false, fog: false, toneMapped: !env, uniforms: env ? sky : { ...sky, uT: uni.time }, vertexShader: 'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader: `varying vec3 d;${SKY}${env ? '' : CLOUD}\nvoid main(){ vec3 n=normalize(d),c=skyAt(n); ${env ? 'c=mix(c,vec3(dot(c,vec3(.3,.5,.2))),.62)*vec3(1.03,1.,.99);c=mix(c,aGround,smoothstep(.02,-.12,n.y));' : 'if(n.y>.0){ vec2 p=n.xz/(n.y+.16)*1.5+uT*.0016; float a=cf(p),b=cf(p+aSun.xz*.22/(n.y+.3)),k=smoothstep(.5,.72,a)*smoothstep(.01,.16,n.y); vec3 lit=mix(aHor*1.02,vec3(dot(aHor,vec3(.33)))*1.3+aGlow*1.4,.7); c=mix(c,lit*mix(1.12,.74,smoothstep(.45,.78,b)),k*.85); } c+=aGlow*6.*smoothstep(.99985,.99993,dot(n,aSun))*step(0.,n.y);'} gl_FragColor=vec4(c,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}` });
export const makeSky = uni => { const m = new THREE.Mesh(new THREE.SphereGeometry(13000, 32, 20), dome(false, uni)); m.renderOrder = 9; m.frustumCulled = false; return m; };

export class SkyLight {                          // lights the city with the sky itself
  constructor(ren, scene) { this.gen = new THREE.PMREMGenerator(ren); this.scene = scene; this.room = new THREE.Scene(); this.room.add(new THREE.Mesh(new THREE.SphereGeometry(50, 24, 16), dome(true))); this.at = null; }
  update(altitude, dir) {
    if (this.at !== null && Math.abs(this.at - altitude) < .8 && this.dir.dot(dir) > .9995) return;
    this.at = altitude; this.dir = dir.clone(); const old = this.map; this.map = this.gen.fromScene(this.room, 0, 1, 100, { size: 64 }); this.scene.environment = this.map.texture; old?.dispose();
  }
}

const VERT = 'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}';
const DEPTH = `uniform sampler2D tDepth;uniform mat4 pInv;uniform vec2 clip;
float raw(vec2 u){return texture2D(tDepth,u).r;}
float lin(float z){return clip.x*clip.y/(clip.y-z*(clip.y-clip.x));}
vec3 viewAt(vec2 u){vec2 full=vec2(textureSize(tDepth,0));u=(floor(u*full+.25)+.5)/full;float z=raw(u);vec4 p=pInv*vec4(u*2.-1.,z*2.-1.,1.);return p.xyz/p.w;}`;
const AO = `varying vec2 vUv;uniform vec2 px;uniform float radius,scale;${DEPTH}
void main(){
  float z=raw(vUv); if(z>=1.){gl_FragColor=vec4(1.);return;}
  vec3 p=viewAt(vUv),r=viewAt(vUv+vec2(px.x,0.))-p,l=p-viewAt(vUv-vec2(px.x,0.)),t=viewAt(vUv+vec2(0.,px.y))-p,b=p-viewAt(vUv-vec2(0.,px.y));
  vec3 n=normalize(cross(abs(r.z)<abs(l.z)?r:l,abs(t.z)<abs(b.z)?t:b));
  float a=6.2832*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),reach=min(.12,radius*scale/-p.z),sum=0.;
  for(int i=0;i<14;i++){ float k=(float(i)+.5)/14.,g=a+float(i)*2.39996; vec2 o=vec2(cos(g),sin(g)*px.y/px.x)*sqrt(k)*reach; vec3 v=viewAt(vUv+o)-p; float d=dot(v,v); sum+=max(0.,dot(v,n)-.0012*-p.z)*max(0.,1.-d/(radius*radius))/(sqrt(d)*.6+radius*.08); }
  gl_FragColor=vec4(clamp(1.-sum*10./14.,0.,1.),0.,0.,1.);
}`;
const SOFTEN = `varying vec2 vUv;uniform sampler2D tMap;uniform vec2 step1;${DEPTH}
void main(){ float c=lin(raw(vUv)),s=0.,w=0.; for(int i=-3;i<=3;i++){ vec2 u=vUv+step1*float(i); float k=exp(-float(i*i)*.12)*max(0.,1.-abs(lin(raw(u))-c)/(c*.012+.4)); s+=texture2D(tMap,u).r*k; w+=k; } gl_FragColor=vec4(s/max(w,1e-4),0.,0.,1.); }`;
const BRIGHT = `varying vec2 vUv;uniform sampler2D tMap;uniform vec2 px;uniform float cut;
void main(){ vec3 s=vec3(0.); for(int i=0;i<4;i++){ vec3 c=min(texture2D(tMap,vUv+px*(vec2(float(i&1),float(i>>1))-.5)).rgb,vec3(6.)); float l=max(c.r,max(c.g,c.b)); s+=c*max(0.,l-cut)/max(l,1e-4); } gl_FragColor=vec4(s*.25,1.); }`;
const BLUR = `varying vec2 vUv;uniform sampler2D tMap;uniform vec2 step1;
void main(){ vec3 s=texture2D(tMap,vUv).rgb*.227; s+=(texture2D(tMap,vUv+step1*1.385).rgb+texture2D(tMap,vUv-step1*1.385).rgb)*.316; s+=(texture2D(tMap,vUv+step1*3.231).rgb+texture2D(tMap,vUv-step1*3.231).rgb)*.0703; gl_FragColor=vec4(s,1.); }`;
const FINISH = `varying vec2 vUv;uniform sampler2D tMap,tAO,b0,b1,b2;uniform mat4 view;uniform vec4 frame;uniform float exposure,range,look,bloom,night;${DEPTH}${SKY}
vec3 neutral(vec3 c){ float x=min(c.r,min(c.g,c.b)),o=x<.08?x-6.25*x*x:.04; c-=o; float p=max(c.r,max(c.g,c.b)); if(p<.76)return c; float n=1.-.0576/(p+.24-.76); c*=n/p; return mix(vec3(n),c,1./(.15*(p-n)+1.)); }
void main(){
  vec3 c=texture2D(tMap,vUv).rgb; float z=raw(vUv);
  if(z<1.){
    vec3 v=viewAt(vUv),w=(view*vec4(v,1.)).xyz,d=normalize((view*vec4(v,0.)).xyz); float ao=texture2D(tAO,vUv).r;
    c*=mix(vec3(1.),mix(vec3(.2,.21,.235),vec3(1.),ao),mix(.6,.85,look));
    float x=max(0.,length(v)-range*1.02)/5600.,far=1.-exp(-x*x*1.8-x*.2*look),off=max(abs(w.x-frame.x)-frame.z,abs(w.z-frame.y)-frame.w);
    c=mix(c,skyAt(normalize(vec3(d.x,.004,d.z))),max(far,smoothstep(-160.,1500.,off)*.96));
  } else { vec3 d=normalize((view*vec4(viewAt(vUv),0.)).xyz); if(d.y<0.)c=skyAt(normalize(vec3(d.x,.004,d.z))); }
  c+=(texture2D(b0,vUv).rgb*.5+texture2D(b1,vUv).rgb*.32+texture2D(b2,vUv).rgb*.18)*bloom;
  c=neutral(c*exposure); float l=dot(c,vec3(.2126,.7152,.0722));
  vec3 g=mix(vec3(l),c,1.08); g=mix(g,g*g*(3.-2.*g),.2*(1.-night*.6)); g*=mix(vec3(.985,1.,1.03),vec3(1.02,1.,.975),smoothstep(.05,.7,l)); vec2 q=vUv-.5; g*=1.-dot(q,q)*.22; c=mix(c,g,look);
  gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
  gl_FragColor.rgb+=(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/255.;
}`;

export class Finish {
  constructor(ren, [x0, z0, W, H]) {
    this.ren = ren; this.cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); this.scene = new THREE.Scene(); this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); this.quad.frustumCulled = false; this.scene.add(this.quad);
    this.depth = { tDepth: { value: null }, pInv: { value: new THREE.Matrix4() }, clip: { value: new THREE.Vector2() } };
    const mat = (fragmentShader, u, own = {}) => new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader, depthTest: false, depthWrite: false, toneMapped: false, uniforms: { ...own, ...u } }), v2 = () => ({ value: new THREE.Vector2() }), t = () => ({ value: null });
    this.ao = mat(AO, { px: v2(), radius: { value: 5 }, scale: { value: 1 } }, this.depth); this.soften = mat(SOFTEN, { tMap: t(), step1: v2() }, this.depth); this.bright = mat(BRIGHT, { tMap: t(), px: v2(), cut: { value: 1 } }); this.blur = mat(BLUR, { tMap: t(), step1: v2() });
    this.out = mat(FINISH, { tMap: t(), tAO: t(), b0: t(), b1: t(), b2: t(), view: { value: new THREE.Matrix4() }, frame: { value: new THREE.Vector4(x0 + W / 2, z0 + H / 2, W / 2, H / 2) }, exposure: { value: 1 }, range: { value: 1000 }, look: { value: 1 }, bloom: { value: .1 }, night: { value: 0 } }, { ...this.depth, ...sky });
    const rt = o => new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, depthBuffer: false, ...o }); this.main = rt({ depthBuffer: true, samples: 4 }); this.main.depthTexture = new THREE.DepthTexture(1, 1, THREE.FloatType); this.aoA = rt({ type: THREE.UnsignedByteType, format: THREE.RedFormat }); this.aoB = rt({ type: THREE.UnsignedByteType, format: THREE.RedFormat }); this.glow = [4, 8, 16].map(k => [k, rt(), rt()]);
  }
  size() { const s = this.ren.getDrawingBufferSize(new THREE.Vector2()); if (this.w === s.x && this.h === s.y) return; this.w = s.x; this.h = s.y; this.main.samples = this.ren.getPixelRatio() > 1.2 ? 2 : 4; this.main.dispose(); this.main.setSize(s.x, s.y); const z = k => [Math.max(1, s.x / k | 0), Math.max(1, s.y / k | 0)]; this.half = z(this.ren.getPixelRatio() > 1.2 ? 3 : 2); this.aoA.setSize(...this.half); this.aoB.setSize(...this.half); for (const [k, a, b] of this.glow) { a.setSize(...z(k)); b.setSize(...z(k)); } }
  draw(m, to) { this.quad.material = m; this.ren.setRenderTarget(to); this.ren.render(this.scene, this.cam); }
  render(scene, cam, { range, exposure, look, night }) {
    this.size(); const { ren, ao, soften, blur, out, main, aoA, aoB, half } = this, u = out.uniforms;
    ren.setRenderTarget(main); ren.render(scene, cam); const auto = ren.shadowMap.enabled; ren.shadowMap.enabled = false;
    this.depth.tDepth.value = main.depthTexture; this.depth.pInv.value.copy(cam.projectionMatrixInverse); this.depth.clip.value.set(cam.near, cam.far);
    ao.uniforms.px.value.set(1 / half[0], 1 / half[1]); ao.uniforms.radius.value = Math.min(26, Math.max(3.4, range * .013)); ao.uniforms.scale.value = cam.projectionMatrix.elements[0] * .5; this.draw(ao, aoA);
    soften.uniforms.tMap.value = aoA.texture; soften.uniforms.step1.value.set(1 / half[0], 0); this.draw(soften, aoB); soften.uniforms.tMap.value = aoB.texture; soften.uniforms.step1.value.set(0, 1 / half[1]); this.draw(soften, aoA);
    let from = main.texture; this.glow.forEach(([k, a, b], i) => { this.bright.uniforms.tMap.value = from; this.bright.uniforms.px.value.set(1 / a.width, 1 / a.height); this.bright.uniforms.cut.value = i ? 0 : night > .3 ? .55 : 1.15; this.draw(this.bright, a); blur.uniforms.tMap.value = a.texture; blur.uniforms.step1.value.set(1 / a.width, 0); this.draw(blur, b); blur.uniforms.tMap.value = b.texture; blur.uniforms.step1.value.set(0, 1 / a.height); this.draw(blur, a); from = a.texture; u['b' + i].value = a.texture; });
    u.tMap.value = main.texture; u.tAO.value = aoA.texture; u.view.value.copy(cam.matrixWorld); u.exposure.value = exposure; u.range.value = range; u.look.value = look; u.bloom.value = .22 + night * .6; u.night.value = night; this.draw(out, null); ren.shadowMap.enabled = auto;
  }
  dispose() { [this.main, this.aoA, this.aoB, ...this.glow.flatMap(g => g.slice(1))].forEach(r => r.dispose()); }
}

const NOISE = `float gh(vec2 p){p=fract(p*vec2(.1031,.1030)+.17);p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13+p.y);}
float gn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(gh(i),gh(i+vec2(1,0)),f.x),mix(gh(i+vec2(0,1)),gh(i+vec2(1,1)),f.x),f.y);}`;
// Fine texture for pavement, concrete and grass, in place of flat paint. Hidden in the map-color views.
const PAVE = `{
#ifdef USE_COLOR
vec3 pb=vColor.rgb;
#else
vec3 pb=diffuseColor.rgb;
#endif
float w=max(fwidth(vG.x),fwidth(vG.z)),near=1.-smoothstep(.018,.09,w),mid1=1.-smoothstep(.1,.5,w),rb=pb.r/max(pb.b,.001); vec2 p=mat2(0.664,-0.748,0.748,0.664)*vG.xz; float real=(1.-uP);
#ifndef USE_COLOR
if(rb>1.38)rb=1.4;
#endif
if(rb>2.6){ vec2 q=p/vec2(.1,.2); q.y+=.5*mod(floor(q.x),2.); vec2 i=floor(q),f=abs(fract(q)-.5); float j=max(smoothstep(.40,.47,f.x),smoothstep(.45,.485,f.y)); vec3 b=diffuseColor.rgb*mix(vec3(.62,.6,.66),vec3(1.3,1.12,1.),gh(i)); diffuseColor.rgb=mix(diffuseColor.rgb,mix(b,vec3(.2,.17,.14),j*.75),near*real); diffuseColor.rgb*=1.-.28*smoothstep(.5,.85,gn(vG.xz*.6))*real; gG=(vec2(gh(i),gh(i+7.))-.5)*.16*near+sign(fract(q)-.5)*j*.14*near; }

#ifdef USE_COLOR
else if(rb>1.42){ vec2 q=p/vec2(.15,.27); q.y+=.5*mod(floor(q.x),2.)+.2*gh(vec2(floor(q.x),3.)); vec2 i=floor(q),f=fract(q)-.5; float d=length(max(abs(f)-vec2(.28,.36),0.))*4.5; diffuseColor.rgb=mix(diffuseColor.rgb,mix(diffuseColor.rgb*(.72+.6*gh(i)),vec3(.075,.068,.06),smoothstep(.35,.8,d)),mid1*real); gG=f*.75*near; }

#endif
else if(rb>1.02&&rb<1.38&&pb.r>.3&&pb.r+.02>pb.g){ vec2 q=p/1.52,f=abs(fract(q)-.5)*1.52; float j=smoothstep(.74,.755,max(f.x,f.y)); diffuseColor.rgb*=mix(1.,(1.-.5*j)*(.9+.2*gh(floor(q)))*(.93+.14*gh(floor(vG.xz*90.))),near*real)*(1.-.2*smoothstep(.5,.8,gn(vG.xz*.8))*real); }
else if(rb<1.){ float sp=gh(floor(vG.xz*70.)),c1=abs(gn(vG.xz*.55+gn(vG.xz*2.3)*.5)-.5),c2=abs(gn(vG.xz*1.3+9.+gn(vG.xz*4.)*.4)-.5),worn=smoothstep(.45,.7,gn(vG.xz*.05)); vec2 pc=floor(p/vec2(3.1,7.3)); float patch1=step(.86,gh(pc)); float crack=max(smoothstep(.007,.002,c1)*smoothstep(.5,.62,gn(vG.xz*.035+4.)),smoothstep(.006,.001,c2)*worn)*(1.-patch1);
diffuseColor.rgb*=mix(1.,(.8+.4*sp),near*real)*mix(1.,(1.-.2*patch1)*(.9+.2*gn(vG.xz*.21)),real); diffuseColor.rgb*=1.-.38*crack*mid1*real; gG=(vec2(sp,gh(floor(vG.xz*70.)+5.))-.5)*.22*near; } gG*=real*(1.-uS); }
`;
export function surface(m, uni, bare, grain = .2, pave = false) {
  m.customProgramCacheKey = () => `surface ${bare} ${grain} ${pave}`;
  m.onBeforeCompile = s => {
    s.uniforms.uS = uni.snow; s.uniforms.uP = uni.plan; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vG;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvG=(modelMatrix*vec4(position,1.)).xyz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vG;uniform float uS,uP;vec2 gG=vec2(0.);${NOISE}`).replace('#include <color_fragment>', `#include <color_fragment>
{ float f=max(fwidth(vG.x),fwidth(vG.z)),fine=1.-smoothstep(.06,.4,f),mid=1.-smoothstep(.4,2.5,f),grass=smoothstep(.02,.12,diffuseColor.g-max(diffuseColor.r,diffuseColor.b));
  float t=(gn(vG.xz*.055)-.5)*.8+(gn(vG.xz*.42)-.5)*.6*mid+(gn(vG.xz*mix(9.,5.,grass))-.5)*.9*fine;
  diffuseColor.rgb*=1.+t*(${grain.toFixed(2)}+grass*.3)*(1.-uP); diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.16,1.04,.72),grass*gn(vG.xz*.03+7.)*.55*(1.-uP)); float gl=dot(diffuseColor.rgb,vec3(.3,.6,.1)); diffuseColor.rgb=mix(diffuseColor.rgb,gl*vec3(.92,.98,.5)*mix(.62,.82,gn(vG.xz*.4)),grass*.72*(1.-uP)); }
${pave ? pave === 'lot' ? PAVE.replace('rb>1.42', 'rb>9.') : PAVE : ''}diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.89,.92),uS*${(1 - bare).toFixed(2)}*.82);`).replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nnormal=normalize(normal+(viewMatrix*vec4(gG.x,0.,gG.y,0.)).xyz);');
  };
}
// Leaf clumps, dappling and ragged edges on the tree inventory's trees, plus a light sway.
export const LEAF_VERT = 'transformed.xz+=vec2(sin(uT*1.1+instanceMatrix[3].x*.07+position.y*2.),cos(uT*.9+instanceMatrix[3].z*.08+position.y*3.))*.011*leaf*smoothstep(.2,1.,position.y);';
export const LEAF_HEAD = `float t3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float l3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(t3(i),t3(i+vec3(1,0,0)),f.x),mix(t3(i+vec3(0,1,0)),t3(i+vec3(1,1,0)),f.x),f.y),mix(mix(t3(i+vec3(0,0,1)),t3(i+vec3(1,0,1)),f.x),mix(t3(i+vec3(0,1,1)),t3(i+vec3(1,1,1)),f.x),f.y),f.z);}`;
export const LEAF_COLOR = `float lf=1.-smoothstep(.012,.05,max(fwidth(vP.x),fwidth(vP.y))),lc=l3(vP*8.+vI),ll=l3(vP*34.+vI);
diffuseColor.rgb*=mix(.92,(.5+.62*lc+.42*(ll-.5)*lf),.9)*(.62+.55*smoothstep(.15,1.05,vP.y));
if(lf>0.&&abs(dot(normalize(vNormal),normalize(vViewPosition)))<.62*ll*lf)discard;`;
export const LEAF_NORMAL = `if(vF>.5){ vec3 q=vP*8.+vI; float c=l3(q),fl=1.-smoothstep(.05,.2,fwidth(vP.y)); vec3 g=vec3(l3(q+vec3(.4,0.,0.))-c,l3(q+vec3(0.,.4,0.))-c,l3(q+vec3(0.,0.,.4))-c); normal=normalize(normal-(viewMatrix*vec4(g,0.)).xyz*1.7*fl); }`;
export function makeWater(uni) {
  const m = new THREE.MeshStandardMaterial({ color: '#1d5663', roughness: .1, metalness: 0, envMapIntensity: 1.15, polygonOffset: true, polygonOffsetFactor: 3, polygonOffsetUnits: 12 });
  m.onBeforeCompile = s => {
    s.uniforms.uT = uni.time; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvW=(modelMatrix*vec4(position,1.)).xyz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vW;uniform float uT;${NOISE}
vec2 swell(vec2 p,float f){ vec2 g=vec2(0.); float w=.012,a=1.; for(int i=0;i<5;i++){ float keep=1.-smoothstep(.12,.55,f*w); if(keep<=0.)break; vec2 q=p*w+vec2(uT*.05,-uT*.034)*(1.+float(i)*.7)*(i%2==0?1.:-1.); float e=.12,c=gn(q); g+=vec2(gn(q+vec2(e,0.))-c,gn(q+vec2(0.,e))-c)/e*a*keep; p=mat2(.8,.6,-.6,.8)*p; w*=2.9; a*=.82; } return g; }`)
      .replace('#include <color_fragment>', '#include <color_fragment>\nfloat wf=max(length(dFdx(vW.xz)),length(dFdy(vW.xz)));diffuseColor.rgb*=.86+.28*gn(vW.xz*.0021+uT*.004);')
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor=mix(.1,.3,smoothstep(.1,9.,wf));')
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n{vec2 g=swell(vW.xz,wf)*.045;normal=normalize((viewMatrix*vec4(normalize(vec3(-g.x,1.,-g.y)),0.)).xyz);}');
  };
  return m;
}
