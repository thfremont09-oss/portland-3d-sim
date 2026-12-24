// The skin of every building, drawn by the graphics card: wall material, windows, doors, shop fronts and roof texture.
// What to draw comes from looks.js. Window and door positions are illustrative, not surveyed.
// wall = [distance along the wall, height above ground, wall length (-1 for anything that isn't a wall), code from looks.js]
// cut  = [height of one floor, top of the wall here, how fast that top rises along the wall, bottom of the wall]
import * as THREE from 'three';
import { sky, SKY } from './light.js';

const HEAD = `
varying vec4 vL; varying vec4 vC; varying float vUp; varying vec3 vWP; flat varying float vK; varying vec3 vNw; uniform float uN,uS,uP; vec3 gE; float gW,gM; vec2 gB;
${SKY}
float h2(vec2 p){ p=fract(p*vec2(.1031,.1030)+.17); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x*7.13+p.y); }
float n2(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y); }
float rect(vec2 d,vec2 h,float a){ return clamp((h.x-d.x)/a+.5,0.,1.)*clamp((h.y-d.y)/a+.5,0.,1.); }
float bar(float d,float w,float a){ return clamp((w-abs(d))/a+.5,0.,1.)*min(1.,w*2./a); }
vec3 inside3(vec2 o,vec3 r,vec3 box,vec2 id,float kindOf){       // look through the glass into an imagined room: o on the glass, r the line of sight, box half-width, height, depth
  r.x+=r.x<0.?-1e-4:1e-4; r.y+=r.y<0.?-1e-4:1e-4; float a=h2(id+3.1),b=h2(id.yx+7.7),shop=step(.5,kindOf);
  float tx=((r.x>0.?box.x:-box.x)-o.x)/r.x,ty=((r.y>0.?box.y:0.)-o.y)/r.y,tz=-box.z/r.z,t=min(tx,min(ty,tz)); vec3 p=vec3(o,0.)+r*t;
  vec3 wall=mix(mix(vec3(.62,.55,.44),vec3(.5,.55,.55),a),mix(vec3(.66,.62,.55),vec3(.42,.2,.13),step(.7,b)),shop),c;
  if(t==ty){ c=r.y>0.?vec3(.7,.68,.62):mix(vec3(.3,.19,.11),vec3(.36,.33,.3),step(.5,b))*(.85+.3*h2(floor(vec2(p.x*7.,1.)))); if(r.y>0.){ vec2 l=abs(fract(vec2(p.x/1.5,p.z/1.7))-.5); c+=vec3(3.2,2.6,1.7)*shop*smoothstep(.12,.07,length(l)); } }
  else { float u=t==tz?p.x:p.z; c=wall*(t==tz?1.:.78); vec2 q=vec2(u/.34+a*9.,p.y/.42),g=floor(q),f=fract(q); float shelf=shop*step(.45,b+.25*step(t,tz-.001))*step(p.y,2.1); vec3 good=mix(vec3(h2(g),h2(g+11.),h2(g+23.)),vec3(.5,.42,.32),.72)*(.45+.5*h2(g+31.)); c=mix(c,mix(vec3(.2,.13,.08),good,step(.1,f.y)*step(f.y,.35+.55*h2(g+5.))*step(.12,f.x)),shelf);
    if(shop<.5){ vec2 k=abs(vec2(u-(a-.5)*1.6,p.y-1.55)); c=mix(c,mix(vec3(.12,.1,.08),vec3(.35,.42,.4)*(.5+b),step(max(k.x/.42,k.y/.32),.86)),step(max(k.x/.42,k.y/.32),1.)); } }
  float zt=-(1.+a*.7)/r.z; if(zt<t){ vec2 q=o+r.xy*zt; float cell=floor(q.x/1.05+a*5.),fx=abs(fract(q.x/1.05+a*5.)-.5),h=shop>.5?.72+.75*h2(vec2(cell,b*50.)):.55+.35*a; if(q.y<h&&fx<.36){ c=mix(vec3(.24,.15,.09),vec3(h2(vec2(cell,1.)),h2(vec2(cell,2.)),h2(vec2(cell,3.)))*.4,.25)*(q.y>h-.06?1.7:.8); t=zt; } }
  return c*mix(1.,.42,clamp(-r.z*t/box.z,0.,1.));
}
`;

const PAINT = `
gE=vec3(0.); gW=0.; gM=0.; gB=vec2(0.); float real=1.-uP;
if(vL.z<0.){                                              // roofs and trim, and the lit insides of parking garages
  if(vK>2.5) { vec2 g=(fract(vWP.xz/7.)-.5)*7.; float lamp=exp(-dot(g,g)*.16),bulb=step(vUp,-.5)*smoothstep(.75,.5,max(abs(g.x)*.45,abs(g.y))); gE=diffuseColor.rgb*vec3(1.,.8,.52)*uN*real*(.6+2.2*lamp+bulb*9.); }
  else if(vK>1.5){ float g=n2(vWP.xz*.35)*.6+n2(vWP.xz*1.7)*.4; diffuseColor.rgb*=mix(1.,.84+.3*g,real); }
  else if(vK>.5){ float px=fwidth(vWP.y)/.17; float r=vWP.y/.17; vec2 q=vec2(floor((vWP.x+vWP.z)*2.6+floor(r)*.5),floor(r)); float near=1.-smoothstep(.2,.6,px); diffuseColor.rgb*=mix(1.,(.9+.2*n2(vWP.xz*.6))*mix(1.,(.9+.2*h2(q))*(1.-.22*step(fract(r),.2)),near),real); }
  if(vUp>.35&&vK<2.5) diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.88,.91,.94),uS*.92);
} else {
  float K=floor(vK),seed=fract(vK)/.9,side=floor(K/320.); K-=side*320.; float era=floor(K/64.); K-=era*64.; float mat=floor(K/8.),kind=K-mat*8.;
  float x=vL.x,y=vL.y,L=vL.z,fh=vC.x,top=vC.y; float ax=max(fwidth(x),1e-3),ay=max(fwidth(y),1e-3),a=max(ax,ay);
  bool wood=mat<.5||(mat>2.5&&mat<3.5),brick=mat>.5&&mat<1.5,stone=mat>1.5&&mat<2.5,glassy=mat>4.5&&mat<5.5;
  vec3 base=diffuseColor.rgb,trim=wood?(era>3.5&&seed>.5?vec3(.05,.065,.07):vec3(.84,.82,.76)):stone?base*1.12:brick&&era<2.5?vec3(.58,.54,.46):vec3(.2,.215,.22);
  float t=1.;
  // ---- what the wall is made of
  if(mat<.5){ float r=y/.2,f=1.-smoothstep(.16,.42,ay/.2); t*=1.-.24*f*smoothstep(.6,1.,1.-fract(r)); }
  else if(mat>2.5&&mat<3.5){ float r=y/.22; vec2 q=vec2(floor(x/.24+.5*mod(floor(r),2.)),floor(r)); float f=1.-smoothstep(.16,.5,a/.22); t*=mix(1.,(.86+.24*h2(q+seed*9.))*(1.-.25*step(fract(r),.14)),f); }
  else if(brick){ float r=y/.075; vec2 q=vec2(floor(x/.21+.5*mod(floor(r),2.)),floor(r)); float f=1.-smoothstep(.16,.5,max(ay/.075,ax/.16)); t*=mix(1.,.84+.3*h2(q),f); float bu=fract(x/.21+.5*mod(floor(r),2.)),mo=max(step(fract(r),.15),step(bu,.055)); t*=.82+.36*n2(vec2(x*.35,y*.5)+seed*50.)*(.6+.4*n2(vec2(x*2.1,y*1.3)+seed*20.)); t*=1.-.1*smoothstep(.35,.8,n2(vec2(x*2.6,y*.16)+seed*9.)); base=mix(base,mix(base*.55,vec3(.42,.38,.32),.55),f*mo); base*=mix(vec3(1.),mix(vec3(.72,.62,.6),vec3(1.14,1.02,.92),h2(q+3.)),f*(1.-mo)); gB+=vec2(bar(bu,.05,.03)-bar(bu-.1,.05,.03),bar(fract(r),.07,.05)-bar(fract(r)-.2,.06,.05))*.55*f*real*(1.-smoothstep(.02,.05,a)); }
  else if(stone){ float r=y/.55; float u=x/1.1+.5*mod(floor(r),2.); float f=1.-smoothstep(.12,.5,a/.55); t*=mix(1.,(.93+.14*h2(vec2(floor(u),floor(r))+seed*7.))*(1.-.28*max(step(fract(r),.06),step(fract(u),.03))),f); }
  else if(mat>3.5&&mat<4.5){ float w=kind>3.5?.45:1.5,f=1.-smoothstep(.2,.7,ax/w); t*=1.-.2*f*step(fract(x/w),.07); if(kind<3.5)t*=1.-.2*(1.-smoothstep(.1,.4,ay/fh*2.))*step(fract(y/fh*2.),.03); }
  else if(mat>5.5){ t*=.94+.12*n2(vec2(x*.4,y*.25)+seed*30.); float j=1.-smoothstep(.1,.5,a/fh); t*=1.-.16*j*step(fract(y/fh),.03); }
  t*=mix(.86,1.,smoothstep(-.8,1.6,y+n2(vec2(x*.8,1.))*.8))*(1.-.12*smoothstep(1.1,0.,top-y));     // grime near the ground, shade under the eaves
  diffuseColor.rgb=base*mix(mix(.8,1.,smoothstep(-1.,4.,y)),t,real);
  if(kind>.5&&!glassy&&real>.5){                           // stone foundation, corner boards, board under the roof
    float f0=1.-smoothstep(-.5*ay,.5*ay,y-(kind<1.5?.5:.35)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.3,.29,.275),f0*.9);
    if(wood&&L>2.6){ float c=max(clamp((.15-x)/ax+.5,0.,1.),clamp((.15-(L-x))/ax+.5,0.,1.)); c=max(c,clamp((.3-(top-y))/ay+.5,0.,1.)); diffuseColor.rgb=mix(diffuseColor.rgb,trim,c*(1.-f0)*.92); }
    else if(brick&&era<2.5&&L>5.){ float c=bar(top-y-.75,.09,ay); diffuseColor.rgb=mix(diffuseColor.rgb,trim,c*.75); }
  }
  // ---- windows
  if(kind>.5&&L>1.3){
    float cw=kind<1.5?2.6:kind>4.5?4.4:kind>3.5?4.6:era<.5?2.7:era<2.5?2.6:era<3.5?3.2:3.; if(glassy)cw=1.6;
    float pad=L<2.6?.3:.9,n=max(1.,floor((L-pad)/(side>1.5&&kind<4.5?2.6:cw))),bw=(L-pad)/n,cx=clamp(floor((x-pad*.5)/bw),0.,n-1.),row=floor(y/fh); vec2 id=vec2(cx,row);
    float X=x-(pad*.5+(cx+.5)*bw),Y=y-row*fh; vec2 hw=era<.5?vec2(.44,.76):era<1.5?vec2(.42,.9):era<2.5?vec2(.5,.8):era<3.5?vec2(.8,.62):vec2(.66,.8);
    if(kind>1.5){ hw=era<1.5?vec2(.52,1.02):era<2.5?vec2(.66,.98):era<3.5?vec2(bw*.47,.72):vec2(bw*.36,.92); }
    float px0=a*1.1,mid=fh*.56; bool shop=kind>2.5&&kind<3.5&&row<.5&&side>.5,door=side>1.5&&row<.5&&cx==(n<2.5?floor(seed*.999*n):floor(n*.5)),church=kind>4.5,works=kind>3.5&&kind<4.5;
    if(glassy){ hw=vec2(bw*.475,fh*.46); mid=fh*.5; }
    if(works){ hw=era<2.5?vec2(bw*.36,fh*.3):vec2(bw*.42,.45); mid=era<2.5?fh*.55:fh*.8; if(side>.5&&row<.5&&mod(cx+floor(seed*5.),3.)<.5){ hw=vec2(1.5,1.6); mid=1.6; } }
    if(church){ hw=vec2(.62,fh*.29); mid=fh*.5; }
    if(shop){ hw=vec2(bw*.5-.26,1.1); mid=1.72; }
    if(door&&!shop){ hw=vec2(.5,1.08); mid=1.13; }
    hw.x=min(hw.x,bw*.5-(kind>1.5&&era>1.5?.08:.22)); hw.y=min(hw.y,fh*.5-.22);
    vec2 d=vec2(abs(X),abs(Y-mid)); float up=Y-mid; bool arch=church||(brick&&era>.5&&era<1.5&&seed>.35&&!shop&&!door);
    float iron=step(.5,seed); if(shop&&era<2.5&&!wood){          // storefront piers, beam and base: granite on some blocks, painted cast iron on others
      vec3 pc=iron>.5?(seed<.65?vec3(.035,.07,.055):seed<.8?vec3(.035,.04,.05):vec3(.36,.33,.27)):vec3(.47,.46,.43)*(.86+.28*n2(vec2(x,y)*14.)); float py=smoothstep(-.5*ay,.5*ay,3.5-y),e=bw*.5-abs(X); float ribs=1.-.35*(bar(e-.13,.012,px0)+bar(y-.42,.02,px0)+bar(y-2.95,.03,px0)); diffuseColor.rgb=mix(diffuseColor.rgb,pc*ribs*(1.-.3*step(abs(X),bw*.5-.26)*step(y,.62)*iron),py*real); }
    vec2 h=hw; if(arch&&up>0.)h.y-=(church?1.5:.42)*min(hw.x,.8)*pow(abs(X)/hw.x,church?1.15:2.2);
    float room=min(top+vC.z*(-X-hw.x),top+vC.z*(-X+hw.x))-(row*fh+mid+hw.y); float ok=step(.16,room)*step(vC.w-.3,row*fh+mid-hw.y)*step(-.5,row)*step(.25,hw.x)*step(.3,hw.y);
    float px=a*1.1,far=smoothstep(.45,1.3,a/(hw.x*2.)),near=1.-smoothstep(.05,.16,a),win=rect(d,h,px);
    if(works&&hw.y>1.5){ vec3 g=mix(vec3(.55,.56,.54),vec3(.34,.37,.38),seed); diffuseColor.rgb=mix(diffuseColor.rgb,g*(1.-.25*near*step(fract(Y/.5),.08)),win*ok*real); win=0.; }
    // frames, sills, caps and shutters
    float fr=wood?.13:era>2.5?.06:.0; gB*=1.-rect(d,h+vec2(.2,.3),px)*ok; if(shop)gB*=step(3.5,y); float frame=rect(d,h+fr,px); vec3 fc=wood?trim:era<2.5?vec3(.8,.78,.72):vec3(.13,.14,.145);
    diffuseColor.rgb=mix(diffuseColor.rgb,fc,frame*ok*real*(1.-far)*.95);
    if(era<2.5&&!shop&&!church&&!glassy&&!works){ float cap=rect(vec2(d.x,abs(up-hw.y-(wood?.2:.16))),vec2(hw.x+.2,wood?.08:.15),px)*(arch?0.:1.),sill=rect(vec2(d.x,abs(up+hw.y+.12)),vec2(hw.x+.17,.07),px); if(door)sill=0.; diffuseColor.rgb=mix(diffuseColor.rgb,wood?trim*1.02:trim,max(cap,sill)*ok*real*(1.-far)); diffuseColor.rgb*=1.-.35*ok*real*near*rect(vec2(d.x,abs(up+hw.y+.25)),vec2(hw.x+.15,.05),px); }
    if(era<1.5&&kind<1.5&&seed>.62&&!door&&bw>2.1){ float s=rect(vec2(abs(d.x-hw.x-fr-.2),d.y),vec2(.18,hw.y),px); vec3 sc=seed>.86?vec3(.03,.06,.045):seed>.74?vec3(.035,.04,.045):vec3(.05,.065,.1); diffuseColor.rgb=mix(diffuseColor.rgb,sc*(1.-.3*near*step(fract(Y/.09),.35)),s*ok*real*(1.-far)); }
    if(shop&&wood==false){ float sb=rect(vec2(0.,abs(Y-3.2)),vec2(1.,.24),px)*step(3.6,fh); vec3 sc=seed<.2?vec3(.035,.07,.06):seed<.4?vec3(.2,.035,.03):seed<.6?vec3(.03,.045,.09):seed<.8?vec3(.03):vec3(.5,.46,.37); diffuseColor.rgb=mix(diffuseColor.rgb,sc,sb*real*ok); }
    // glass set back into the wall, with a room behind it and the street reflected in front
    vec3 V=normalize(cameraPosition-vWP),N=normalize(vNw),Tn=vec3(-N.z,0.,N.x),ray=vec3(dot(-V,Tn),-V.y,min(-.06,dot(-V,N))); float deep=glassy?.04:wood?.09:shop?.24:.2;
    float hits=(1.-smoothstep(.3,.8,a))*real; vec2 S=vec2(X,up)+ray.xy/-ray.z*deep*hits; vec2 dS=abs(S); vec2 lim=hw; if(arch&&S.y>0.)lim.y-=(church?1.5:.42)*min(hw.x,.8)*pow(min(1.,dS.x/hw.x),church?1.15:2.2); float inside=rect(dS,lim,px*1.5); vec3 reveal=(wood?trim:shop?diffuseColor.rgb:base)*(S.y<-lim.y?1.05:S.y>lim.y?.4:.62); float X0=X,up0=up; if(hits>0.){ X=S.x; up=S.y; Y=up+mid; d=dS; h=lim; }
    vec3 Rf=reflect(-V,N); float cosv=max(dot(N,V),0.),fres=.055+.945*pow(1.-cosv,5.),wob=n2(vec2(id*3.7+seed*40.)+vWP.xz*.02); vec3 Rw=normalize(Rf+vec3(wob-.5,(h2(id+seed*7.)-.5)*.6,.5-wob)*.05);
    float az=atan(Rw.z,Rw.x),line=.2+.22*h2(vec2(floor(az*9.+vWP.x*.02),3.))+.1*n2(vec2(az*4.,1.)); vec3 across=mix(vec3(.2,.13,.1),vec3(.34,.32,.29),h2(vec2(floor(az*9.+vWP.x*.02),8.)))*(.5+.5*step(.35,fract(Rw.y*14.))); vec3 mirror=mix(across*mix(.75,.05,uN),skyAt(normalize(vec3(Rw.x,max(Rw.y,.02),Rw.z))),smoothstep(line-.02,line+.02,Rw.y)*smoothstep(-.05,.02,Rw.y)); mirror=mix(vec3(.16)*mix(1.,.1,uN),mirror,smoothstep(-.12,-.02,Rw.y));
    vec3 glass=vec3(.02,.025,.028); float r1=h2(id+seed*91.),r2=h2(id.yx*1.7+seed*37.),shut=0.;
    if(!shop&&!church&&!glassy&&!door&&r1>.4){ float drop=hw.y*(1.-r2*1.5); shut=.9*clamp((up-drop)/px+.5,0.,1.); }
    if(!shop&&!church&&!glassy&&!door&&kind<1.5&&r2>.5)shut=max(shut,.8*smoothstep(.62,.7,d.x/hw.x+.03*sin(X*60.)*near));
    bool open=shop?h2(vec2(seed*70.,1.))>.12:r1<(kind>1.5?.42:.5); float lamp=mix(shop?.62:glassy||era>3.5?.3:.17,shop?(open?1.:.05):(open?.85:.012),uN);
    vec3 look=vec3(.2,.19,.17); if(hits>.01&&!church&&!works)look=mix(look,inside3(vec2(X,shop?Y:Y),ray,vec3(shop?bw*1.5:bw*.5,fh-.25,shop?6.5:3.6),id+floor(seed*99.),shop?1.:0.),hits*(1.-smoothstep(.06,.3,a)));
    look*=mix(vec3(1.),shop?vec3(1.,.8,.54):mix(vec3(1.,.68,.36),vec3(1.,.88,.68),r2),max(uN,shop?.45:0.)); look=mix(look,vec3(.6,.57,.5)*(.9+.1*step(.4,fract(up*22.))),shut); if(!shop&&uN<.5)look*=mix(1.,1.7,shut);
    float m=0.; if(door&&!shop){ vec3 dc=seed<.25?vec3(.23,.03,.025):seed<.5?vec3(.03,.06,.05):seed<.7?vec3(.035,.05,.1):seed<.85?vec3(.03):vec3(.45,.27,.12); float pane=rect(vec2(abs(X),abs(up-.62)),vec2(.32,.25),px); float pn=max(bar(abs(X)-.3,.015,px),max(bar(up-.2,.015,px),bar(up+.8,.015,px))); m=1.-pane; fc=dc*(1.-.4*pn*near); }
    else if(shop){ m=max(bar(up-.62,.035,px),max(bar(d.x-hw.x+.03,.04,px),bar(d.y-hw.y+.03,.04,px))); if(bw>2.4)m=max(m,bar(d.x-.55,.035,px)); else m=max(m,bar(d.x,.03,px)); }
    else if(glassy){ m=0.; }
    else if(church){ m=max(bar(d.x,.05,px),bar(fract(Y/.9)-.5,.03,px)); glass=mix(glass,vec3(.09,.07,.12)+.12*vec3(r1,r2,h2(floor(vec2(X*3.,Y*2.)))),.5); }
    else if(works){ m=max(bar((fract(X/.6+.5)-.5)*.6,.025,px),bar((fract(Y/.5)-.5)*.5,.025,px)); }
    else { m=era<2.5?bar(up,.045,px):0.; if(era<.5)m=max(m,max(bar(d.x-hw.x/3.,.018,px),bar(d.y-hw.y*.5,.018,px))); else if(era<1.5)m=max(m,bar(d.x,.02,px)); else if(era<2.5&&kind>1.5)m=max(m,bar(d.x,.05,px)); else if(era>2.5)m=max(m,kind>1.5&&era<3.5?bar((fract(X/1.1+.5)-.5)*1.1,.04,px):bar(d.x,.03,px)); }
    if(!shop&&!glassy&&!door&&!works)m=max(m,max(bar(d.x-hw.x+.03,.045,px),bar(d.y-h.y+.03,.045,px))*(1.-far)); glass=mix(glass,fc,m*.95);
    float cover=min(1.,hw.x*hw.y*4./(bw*fh)); win=mix(win,cover,far)*ok*mix(.35,1.,real); float seen=mix(1.,inside,hits); vec3 paint=mix(diffuseColor.rgb,mix(reveal,glass,seen),win); gW=win*(1.-m)*seen;
    vec3 thru=look*lamp*(1.-fres)+mirror*(fres+(glassy?.3:era>3.5?.14:.05))*mix(1.,.6,shut); float edge=1.-.55*near*smoothstep(.22,0.,h.y-up);
    gE=thru*edge*gW*real; if(real<.5)gE=vec3(1.,.8,.5)*gW*uN*.4; diffuseColor.rgb=paint; gM=gW;
    if(shop&&era<2.5&&!wood&&row<.5&&d.x<.55&&bw>2.4&&mod(cx,2.)<.5){ float leaf=rect(vec2(abs(X0),abs(y-.36)),vec2(.5,.34),px); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.05,.045,.04),leaf*real*ok); }
  }
}`;

// For history.js: a building rises out of the ground during the year before `uY` reaches the year it was built.
// born = [year * 2, plus 1 if the year is shaky; ground height in cm, plus 20 m]. Nothing happens while uY is 0, which is today.
const BORN = '\nattribute vec2 born;varying float vOld;uniform float uY;\n';
const RISE = 'vOld=0.;if(uY>0.){ float yr=floor(born.x*.5),up=smoothstep(0.,1.,uY-yr+1.),lo=born.y*.01-20.; vOld=mod(born.x,2.); transformed=up<=0.?vec3(0.,-60.,0.):vec3(transformed.x,lo+(transformed.y-lo)*up,transformed.z); }';
// Lost buildings (lost.js) also sink again, in the year before the last of `span` = [first year, year it is gone, sure from, sure to].
const BORN2 = '\nattribute vec4 span;attribute float low;varying float vOld;uniform float uY;\n';
const RISE2 = 'float up=smoothstep(0.,1.,uY-span.x+1.)*smoothstep(0.,1.,span.y-uY); vOld=uY<span.z||uY>span.w?1.:0.; transformed=up<=0.?vec3(0.,-60.,0.):vec3(transformed.x,low+(transformed.y-low)*up,transformed.z);';
export function risen(uni, lost) {               // the same for shadows
  const m = new THREE.MeshDepthMaterial(); m.onBeforeCompile = s => { s.uniforms.uY = uni.year; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>' + (lost ? BORN2 : BORN)).replace('#include <begin_vertex>', '#include <begin_vertex>\n' + (lost ? RISE2 : RISE)); }; m.customProgramCacheKey = () => 'risen' + !!lost; return m;
}
export function facade(uni, lost) {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .9 }); m.customProgramCacheKey = () => 'facade' + !!lost;
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, { uN: uni.night, uS: uni.snow, uP: uni.plan, uY: uni.year }, sky);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>' + (lost ? BORN2 : BORN) + 'attribute vec4 wall,cut;varying vec4 vL,vC;varying vec3 vNw;varying float vUp;varying vec3 vWP;flat varying float vK;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvL=wall;vC=cut;vNw=normal;vUp=normal.y;vK=wall.w;vWP=(modelMatrix*vec4(position,1.)).xyz;' + (lost ? RISE2 : RISE));
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vOld;' + HEAD).replace('#include <color_fragment>', '#include <color_fragment>' + PAINT + 'if(vOld>.5)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.5,.49,.45)+.3*dot(diffuseColor.rgb,vec3(.3,.6,.1)),.72);')
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.12,gW);').replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nif(vL.z>0.){ vec3 e=normalize(vec3(-vNw.z,0.,vNw.x)); normal=normalize(normal+(viewMatrix*vec4(e*gB.x+vec3(0.,gB.y,0.),0.)).xyz); }').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=gE;');
  };
  return m;
}
