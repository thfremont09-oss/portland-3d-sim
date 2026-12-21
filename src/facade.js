// The skin of every building, drawn by the graphics card: wall material, windows, doors, shop fronts and roof texture.
// What to draw comes from looks.js. Window and door positions are illustrative, not surveyed.
// wall = [distance along the wall, height above ground, wall length (-1 for anything that isn't a wall), code from looks.js]
// cut  = [height of one floor, top of the wall here, how fast that top rises along the wall, bottom of the wall]
import * as THREE from 'three';

const HEAD = `
varying vec4 vL; varying vec4 vC; varying float vUp; varying vec3 vWP; flat varying float vK; uniform float uN,uS,uP; vec3 gE; float gW;
float h2(vec2 p){ p=fract(p*vec2(.1031,.1030)+.17); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x*7.13+p.y); }
float n2(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y); }
float rect(vec2 d,vec2 h,float a){ return clamp((h.x-d.x)/a+.5,0.,1.)*clamp((h.y-d.y)/a+.5,0.,1.); }
float bar(float d,float w,float a){ return clamp((w-abs(d))/a+.5,0.,1.)*min(1.,w*2./a); }
`;

const PAINT = `
gE=vec3(0.); gW=0.; float real=1.-uP;
if(vL.z<0.){                                              // roofs and trim
  if(vK>1.5){ float g=n2(vWP.xz*.35)*.6+n2(vWP.xz*1.7)*.4; diffuseColor.rgb*=mix(1.,.84+.3*g,real); }
  else if(vK>.5){ float px=fwidth(vWP.y)/.17; float r=vWP.y/.17; vec2 q=vec2(floor((vWP.x+vWP.z)*2.6+floor(r)*.5),floor(r)); float near=1.-smoothstep(.2,.6,px); diffuseColor.rgb*=mix(1.,(.9+.2*n2(vWP.xz*.6))*mix(1.,(.9+.2*h2(q))*(1.-.22*step(fract(r),.2)),near),real); }
  if(vUp>.35) diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.88,.91,.94),uS*.92);
} else {
  float K=floor(vK),seed=fract(vK)/.9,side=floor(K/320.); K-=side*320.; float era=floor(K/64.); K-=era*64.; float mat=floor(K/8.),kind=K-mat*8.;
  float x=vL.x,y=vL.y,L=vL.z,fh=vC.x,top=vC.y; float ax=max(fwidth(x),1e-3),ay=max(fwidth(y),1e-3),a=max(ax,ay);
  bool wood=mat<.5||(mat>2.5&&mat<3.5),brick=mat>.5&&mat<1.5,stone=mat>1.5&&mat<2.5,glassy=mat>4.5&&mat<5.5;
  vec3 base=diffuseColor.rgb,trim=wood?(era>3.5&&seed>.5?vec3(.05,.065,.07):vec3(.84,.82,.76)):stone?base*1.12:brick&&era<2.5?vec3(.58,.54,.46):vec3(.2,.215,.22);
  float t=1.;
  // ---- what the wall is made of
  if(mat<.5){ float r=y/.2,f=1.-smoothstep(.16,.42,ay/.2); t*=1.-.24*f*smoothstep(.6,1.,1.-fract(r)); }
  else if(mat>2.5&&mat<3.5){ float r=y/.22; vec2 q=vec2(floor(x/.24+.5*mod(floor(r),2.)),floor(r)); float f=1.-smoothstep(.16,.5,a/.22); t*=mix(1.,(.86+.24*h2(q+seed*9.))*(1.-.25*step(fract(r),.14)),f); }
  else if(brick){ float r=y/.075; vec2 q=vec2(floor(x/.21+.5*mod(floor(r),2.)),floor(r)); float f=1.-smoothstep(.3,1.,ay/.075); t*=mix(1.,.84+.3*h2(q),f); t*=mix(1.,1.18,f*step(fract(r),.16)); t*=.93+.14*n2(vec2(x*1.6,y*3.)+seed*50.); }
  else if(stone){ float r=y/.55; float u=x/1.1+.5*mod(floor(r),2.); float f=1.-smoothstep(.12,.5,a/.55); t*=mix(1.,(.93+.14*h2(vec2(floor(u),floor(r))+seed*7.))*(1.-.28*max(step(fract(r),.06),step(fract(u),.03))),f); }
  else if(mat>3.5&&mat<4.5){ float w=kind>3.5?.45:1.5,f=1.-smoothstep(.2,.7,ax/w); t*=1.-.2*f*step(fract(x/w),.07); if(kind<3.5)t*=1.-.2*(1.-smoothstep(.1,.4,ay/fh*2.))*step(fract(y/fh*2.),.03); }
  else if(mat>5.5){ t*=.94+.12*n2(vec2(x*.4,y*.25)+seed*30.); float j=1.-smoothstep(.1,.5,a/fh); t*=1.-.16*j*step(fract(y/fh),.03); }
  t*=mix(.74,1.,smoothstep(-.8,2.2,y))*(1.-.1*smoothstep(1.4,0.,top-y));     // grime near the ground, shade under the eaves
  diffuseColor.rgb=base*mix(mix(.8,1.,smoothstep(-1.,4.,y)),t,real);
  if(kind>.5&&!glassy&&real>.5){                           // stone foundation, corner boards, board under the roof
    float f0=1.-smoothstep(-.5*ay,.5*ay,y-(kind<1.5?.5:.35)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.3,.29,.275),f0*.9);
    if(wood&&L>2.6){ float c=max(clamp((.15-x)/ax+.5,0.,1.),clamp((.15-(L-x))/ax+.5,0.,1.)); c=max(c,clamp((.3-(top-y))/ay+.5,0.,1.)); diffuseColor.rgb=mix(diffuseColor.rgb,trim,c*(1.-f0)*.92); }
    else if(brick&&era<2.5&&L>5.){ float c=bar(top-y-.75,.09,ay); diffuseColor.rgb=mix(diffuseColor.rgb,trim,c*.75); }
  }
  // ---- windows
  if(kind>.5&&L>1.3){
    float cw=kind<1.5?2.6:kind>4.5?4.4:kind>3.5?4.6:era<.5?2.7:era<2.5?2.6:era<3.5?3.2:3.; if(glassy)cw=1.6;
    float n=max(1.,floor((L-.9)/(side>1.5&&kind<4.5?2.6:cw))),bw=(L-.9)/n,cx=clamp(floor((x-.45)/bw),0.,n-1.),row=floor(y/fh); vec2 id=vec2(cx,row);
    float X=x-(.45+(cx+.5)*bw),Y=y-row*fh; vec2 hw=era<.5?vec2(.44,.76):era<1.5?vec2(.42,.9):era<2.5?vec2(.5,.8):era<3.5?vec2(.8,.62):vec2(.66,.8);
    if(kind>1.5){ hw=era<1.5?vec2(.52,1.02):era<2.5?vec2(.66,.98):era<3.5?vec2(bw*.47,.72):vec2(bw*.36,.92); }
    float mid=fh*.56; bool shop=kind>2.5&&kind<3.5&&row<.5&&side>.5,door=side>1.5&&row<.5&&cx==(n<2.5?floor(seed*.999*n):floor(n*.5)),church=kind>4.5,works=kind>3.5&&kind<4.5;
    if(glassy){ hw=vec2(bw*.475,fh*.46); mid=fh*.5; }
    if(works){ hw=era<2.5?vec2(bw*.36,fh*.3):vec2(bw*.42,.45); mid=era<2.5?fh*.55:fh*.8; if(side>.5&&row<.5&&mod(cx+floor(seed*5.),3.)<.5){ hw=vec2(1.5,1.6); mid=1.6; } }
    if(church){ hw=vec2(.62,fh*.29); mid=fh*.5; }
    if(shop){ hw=vec2(bw*.45,1.12); mid=1.68; }
    if(door&&!shop){ hw=vec2(.5,1.08); mid=1.13; }
    hw.x=min(hw.x,bw*.5-(kind>1.5&&era>1.5?.08:.22)); hw.y=min(hw.y,fh*.5-.22);
    vec2 d=vec2(abs(X),abs(Y-mid)); float up=Y-mid; bool arch=church||(brick&&era>.5&&era<1.5&&seed>.35&&!shop&&!door);
    vec2 h=hw; if(arch&&up>0.)h.y-=(church?1.5:.42)*min(hw.x,.8)*pow(abs(X)/hw.x,church?1.15:2.2);
    float room=min(top+vC.z*(-X-hw.x),top+vC.z*(-X+hw.x))-(row*fh+mid+hw.y); float ok=step(.16,room)*step(vC.w-.3,row*fh+mid-hw.y)*step(-.5,row)*step(.25,hw.x)*step(.3,hw.y);
    float px=a*1.1,far=smoothstep(.45,1.3,a/(hw.x*2.)),near=1.-smoothstep(.05,.16,a),win=rect(d,h,px);
    if(works&&hw.y>1.5){ vec3 g=mix(vec3(.55,.56,.54),vec3(.34,.37,.38),seed); diffuseColor.rgb=mix(diffuseColor.rgb,g*(1.-.25*near*step(fract(Y/.5),.08)),win*ok*real); win=0.; }
    // frames, sills, caps and shutters
    float fr=wood?.13:era>2.5?.06:.05; float frame=rect(d,h+fr,px); vec3 fc=wood?trim:era<2.5?vec3(.8,.78,.72):vec3(.13,.14,.145);
    diffuseColor.rgb=mix(diffuseColor.rgb,fc,frame*ok*real*(1.-far)*.95);
    if(era<2.5&&!shop&&!church&&!glassy&&!works){ float cap=rect(vec2(d.x,abs(up-hw.y-(wood?.2:.16))),vec2(hw.x+.2,wood?.08:.15),px)*(arch?0.:1.),sill=rect(vec2(d.x,abs(up+hw.y+.12)),vec2(hw.x+.17,.07),px); if(door)sill=0.; diffuseColor.rgb=mix(diffuseColor.rgb,wood?trim*1.02:trim,max(cap,sill)*ok*real*(1.-far)); diffuseColor.rgb*=1.-.35*ok*real*near*rect(vec2(d.x,abs(up+hw.y+.25)),vec2(hw.x+.15,.05),px); }
    if(era<1.5&&kind<1.5&&seed>.62&&!door&&bw>2.1){ float s=rect(vec2(abs(d.x-hw.x-fr-.2),d.y),vec2(.18,hw.y),px); vec3 sc=seed>.86?vec3(.03,.06,.045):seed>.74?vec3(.035,.04,.045):vec3(.05,.065,.1); diffuseColor.rgb=mix(diffuseColor.rgb,sc*(1.-.3*near*step(fract(Y/.09),.35)),s*ok*real*(1.-far)); }
    if(shop&&wood==false){ float sb=rect(vec2(0.,abs(Y-3.22)),vec2(1.,.27),px)*step(3.6,fh); vec3 sc=seed<.2?vec3(.035,.07,.06):seed<.4?vec3(.2,.035,.03):seed<.6?vec3(.03,.045,.09):seed<.8?vec3(.03):vec3(.5,.46,.37); diffuseColor.rgb=mix(diffuseColor.rgb,sc,sb*real*ok); }
    // glass: sky reflection, blinds, a shadow under the top of the frame, and the bars between panes
    vec3 V=normalize(cameraPosition-vWP),N=normalize(cross(dFdx(vWP),dFdy(vWP))); if(dot(N,V)<0.)N=-N; vec3 Rf=reflect(-V,N); float fres=.1+.9*pow(1.-max(dot(N,V),0.),4.); float wob=n2(vec2(id*3.7+seed*40.)+vWP.xz*.02);
    vec3 sky=mix(vec3(.16,.17,.16),mix(vec3(.62,.7,.75),vec3(.27,.42,.6),clamp(Rf.y*1.6,0.,1.)),smoothstep(-.12,.12,Rf.y+(wob-.5)*.2)); vec3 glass=mix(vec3(.028,.04,.048),sky*(1.-uN*.93),clamp(fres+(glassy||era>3.5?.22:.08),0.,1.));
    float r1=h2(id+seed*91.),r2=h2(id.yx*1.7+seed*37.); if(!shop&&!church&&!glassy&&!door&&r1>.45){ float drop=hw.y*(1.-r2*1.5); glass=mix(glass,vec3(.5,.48,.42)*(1.-uN*.8),.62*clamp((up-drop)/px+.5,0.,1.)); }
    glass*=1.-.55*near*clamp((up-(h.y-.14))/px+.5,0.,1.);
    float m=0.; if(door&&!shop){ vec3 dc=seed<.25?vec3(.23,.03,.025):seed<.5?vec3(.03,.06,.05):seed<.7?vec3(.035,.05,.1):seed<.85?vec3(.03):vec3(.45,.27,.12); float pane=rect(vec2(abs(X),abs(up-.62)),vec2(.32,.25),px); glass=mix(dc,glass,pane); }
    else if(shop){ m=max(bar(d.x,.04,px),bar(up-.62,.04,px)); if(cx==floor(n*.5)&&side>1.5)m=max(m,bar(d.x-.48,.05,px)); }
    else if(glassy){ m=0.; }
    else if(church){ m=max(bar(d.x,.05,px),bar(fract(Y/.9)-.5,.03,px)); glass=mix(glass,vec3(.09,.07,.12)+.12*vec3(r1,r2,h2(floor(vec2(X*3.,Y*2.)))),.5); }
    else if(works){ m=max(bar((fract(X/.6+.5)-.5)*.6,.025,px),bar((fract(Y/.5)-.5)*.5,.025,px)); }
    else { m=era<2.5?bar(up,.045,px):0.; if(era<.5)m=max(m,max(bar(d.x-hw.x/3.,.018,px),bar(d.y-hw.y*.5,.018,px))); else if(era<1.5)m=max(m,bar(d.x,.02,px)); else if(era<2.5&&kind>1.5)m=max(m,bar(d.x,.05,px)); else if(era>2.5)m=max(m,kind>1.5&&era<3.5?bar((fract(X/1.1+.5)-.5)*1.1,.04,px):bar(d.x,.03,px)); }
    glass=mix(glass,fc,m*.9);
    float cover=min(1.,hw.x*hw.y*4./(bw*fh)); win=mix(win,cover,far)*ok*mix(.35,1.,real); diffuseColor.rgb=mix(diffuseColor.rgb,glass,win); gW=win*(1.-m)*(door&&!shop?.2:1.);
    if(!door||shop){ float lit=shop?step(.3,r2):step(r1,kind>1.5?.42:.5); lit=mix(lit,.45,far); gE=mix(vec3(1.,.67,.32),vec3(1.,.86,.62),r2)*lit*win*(1.-m)*uN*1.15; }
  }
}`;

export function facade(uni) {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .9 });
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, { uN: uni.night, uS: uni.snow, uP: uni.plan });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 wall,cut;varying vec4 vL,vC;varying float vUp;varying vec3 vWP;flat varying float vK;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvL=wall;vC=cut;vUp=normal.y;vK=wall.w;vWP=(modelMatrix*vec4(position,1.)).xyz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>' + HEAD).replace('#include <color_fragment>', '#include <color_fragment>' + PAINT)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.22,gW);').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=gE;');
  };
  return m;
}
