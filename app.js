var Gy=Object.defineProperty;var Jr=(n,t)=>{for(var e in t)Gy(n,e,{get:t[e],enumerable:!0})};var wi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Bi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},$g=0,rf=1,Xg=2;var Rr=1,qg=2,Eo=3,js=0,Kn=1,Qi=2,Cr=0,To=1,of=2,af=3,lf=4,Yg=5;var Pr=100,Zg=101,Kg=102,Jg=103,jg=104,Qg=200,t0=201,e0=202,n0=203,cf=204,hf=205,i0=206,s0=207,r0=208,o0=209,a0=210,l0=211,c0=212,h0=213,u0=214,Cc=0,Pc=1,Ic=2,po=3,Lc=4,Nc=5,Dc=6,kc=7,uf=0,d0=1,f0=2,ts=0,df=1,ff=2,pf=3,mf=4,gf=5,xf=6,el=7;var vf=300,Ir=301,Ao=302,ah=303,lh=304,Uc=1e3,qi=1001,Fc=1002,Sn=1003,p0=1004;var nl=1005;var qn=1006,ch=1007;var Ms=1008;var In=1009,_f=1010,yf=1011,Ro=1012,hh=1013,zi=1014,ti=1015,di=1016,uh=1017,dh=1018,Lr=1020,bf=35902,Mf=35899,Sf=1021,wf=1022,Hi=1023,gs=1026,Ss=1027,Nr=1028,fh=1029,Qs=1030,ph=1031;var mh=1033,il=33776,sl=33777,rl=33778,ol=33779,gh=35840,xh=35841,vh=35842,_h=35843,yh=36196,bh=37492,Mh=37496,Sh=37488,wh=37489,al=37490,Eh=37491,Th=37808,Ah=37809,Rh=37810,Ch=37811,Ph=37812,Ih=37813,Lh=37814,Nh=37815,Dh=37816,kh=37817,Uh=37818,Fh=37819,Oh=37820,Bh=37821,zh=36492,Hh=36494,Gh=36495,Vh=36283,Wh=36284,ll=36285,$h=36286;var La=2300,Oc=2301,Ac=2302,qd=2303,Yd=2400,Zd=2401,Kd=2402;var m0=3200;var Xh=0,g0=1,ws="",Rn="srgb",Na="srgb-linear",Da="linear",Ie="srgb";var Rc=7680;var x0=519,v0=512,_0=513,y0=514,Ef=515,b0=516,M0=517,Tf=518,Af=519,S0=35044,Rf=35048;var Cf="300 es",Mi=2e3,mo=2001;function Vy(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Wy(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ka(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function w0(){let n=ka("canvas");return n.style.display="block",n}var hg={},go=null;function Pf(...n){let t="THREE."+n.shift();go?go("log",t,...n):console.log(t,...n)}function E0(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Kt(...n){n=E0(n);let t="THREE."+n.shift();if(go)go("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function jt(...n){n=E0(n);let t="THREE."+n.shift();if(go)go("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Ca(...n){let t=n.join(" ");t in hg||(hg[t]=!0,Kt(...n))}function T0(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var A0={[Cc]:Cc,[Ic]:Dc,[Lc]:Lc,[po]:Nc,[Pc]:Pc,[Dc]:Ic,[kc]:kc,[Nc]:po},ki=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ug=1234567,Pa=Math.PI/180,xo=180/Math.PI;function Co(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Bn[n&255]+Bn[n>>8&255]+Bn[n>>16&255]+Bn[n>>24&255]+"-"+Bn[t&255]+Bn[t>>8&255]+"-"+Bn[t>>16&15|64]+Bn[t>>24&255]+"-"+Bn[e&63|128]+Bn[e>>8&255]+"-"+Bn[e>>16&255]+Bn[e>>24&255]+Bn[i&255]+Bn[i>>8&255]+Bn[i>>16&255]+Bn[i>>24&255]).toLowerCase()}function ve(n,t,e){return Math.max(t,Math.min(e,n))}function If(n,t){return(n%t+t)%t}function $y(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Xy(n,t,e){return n!==t?(e-n)/(t-n):0}function Ia(n,t,e){return(1-e)*n+e*t}function qy(n,t,e,i){return Ia(n,t,1-Math.exp(-e*i))}function Yy(n,t=1){return t-Math.abs(If(n,t*2)-t)}function Zy(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Ky(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Jy(n,t){return n+Math.floor(Math.random()*(t-n+1))}function jy(n,t){return n+Math.random()*(t-n)}function Qy(n){return n*(.5-Math.random())}function tb(n){n!==void 0&&(ug=n);let t=ug+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function eb(n){return n*Pa}function nb(n){return n*xo}function ib(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function sb(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Lf(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function rb(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),h=o((t+i)/2),d=r((t-i)/2),u=o((t-i)/2),f=r((i-t)/2),p=o((i-t)/2);switch(s){case"XYX":n.set(a*h,c*d,c*u,a*l);break;case"YZY":n.set(c*u,a*h,c*d,a*l);break;case"ZXZ":n.set(c*d,c*u,a*h,a*l);break;case"XZX":n.set(a*h,c*p,c*f,a*l);break;case"YXY":n.set(c*f,a*h,c*p,a*l);break;case"ZYZ":n.set(c*p,c*f,a*h,a*l);break;default:Kt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Nf(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function R0(n,t){if(t.constructor===Float32Array)return n;let e=Nf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function C0(n,t){if(t.constructor===Float32Array)return n;let e=Nf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var es={DEG2RAD:Pa,RAD2DEG:xo,generateUUID:Co,clamp:ve,euclideanModulo:If,mapLinear:$y,inverseLerp:Xy,lerp:Ia,damp:qy,pingpong:Yy,smoothstep:Zy,smootherstep:Ky,randInt:Jy,randFloat:jy,randFloatSpread:Qy,seededRandom:tb,degToRad:eb,radToDeg:nb,isPowerOfTwo:ib,ceilPowerOfTwo:sb,floorPowerOfTwo:Lf,setQuaternionFromProperEuler:rb,normalize:C0,denormalize:R0},kt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ve(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ve(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Fe=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],d=i[s+3],u=r[o+0],f=r[o+1],p=r[o+2],x=r[o+3];if(d!==x||c!==u||l!==f||h!==p){let g=c*u+l*f+h*p+d*x;g<0&&(u=-u,f=-f,p=-p,x=-x,g=-g);let m=1-a;if(g<.9995){let v=Math.acos(g),_=Math.sin(v);m=Math.sin(m*v)/_,a=Math.sin(a*v)/_,c=c*m+u*a,l=l*m+f*a,h=h*m+p*a,d=d*m+x*a}else{c=c*m+u*a,l=l*m+f*a,h=h*m+p*a,d=d*m+x*a;let v=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=v,l*=v,h*=v,d*=v}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],d=r[o],u=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+h*d+c*f-l*u,t[e+1]=c*p+h*u+l*d-a*f,t[e+2]=l*p+h*f+a*u-c*d,t[e+3]=h*p-a*d-c*u-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),d=a(r/2),u=c(i/2),f=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=u*h*d+l*f*p,this._y=l*f*d-u*h*p,this._z=l*h*p+u*f*d,this._w=l*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+l*f*p,this._y=l*f*d-u*h*p,this._z=l*h*p-u*f*d,this._w=l*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-l*f*p,this._y=l*f*d+u*h*p,this._z=l*h*p+u*f*d,this._w=l*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-l*f*p,this._y=l*f*d+u*h*p,this._z=l*h*p-u*f*d,this._w=l*h*d+u*f*p;break;case"YZX":this._x=u*h*d+l*f*p,this._y=l*f*d+u*h*p,this._z=l*h*p-u*f*d,this._w=l*h*d-u*f*p;break;case"XZY":this._x=u*h*d-l*f*p,this._y=l*f*d-u*h*p,this._z=l*h*p+u*f*d,this._w=l*h*d+u*f*p;break;default:Kt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],d=e[10],u=i+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(i>a&&i>d){let f=2*Math.sqrt(1+i-a-d);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>d){let f=2*Math.sqrt(1+a-i-d);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+d-i-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ve(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(dg.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(dg.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*e-r*s),d=2*(r*i-o*e);return this.x=e+c*l+o*d-a*h,this.y=i+c*h+a*l-r*d,this.z=s+c*d+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ve(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Td.copy(this).projectOnVector(t),this.sub(Td)}reflect(t){return this.sub(Td.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ve(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Td=new U,dg=new Fe,ee=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],d=i[7],u=i[2],f=i[5],p=i[8],x=s[0],g=s[3],m=s[6],v=s[1],_=s[4],y=s[7],M=s[2],w=s[5],b=s[8];return r[0]=o*x+a*v+c*M,r[3]=o*g+a*_+c*w,r[6]=o*m+a*y+c*b,r[1]=l*x+h*v+d*M,r[4]=l*g+h*_+d*w,r[7]=l*m+h*y+d*b,r[2]=u*x+f*v+p*M,r[5]=u*g+f*_+p*w,r[8]=u*m+f*y+p*b,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=h*o-a*l,u=a*c-h*r,f=l*r-o*c,p=e*d+i*u+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=d*x,t[1]=(s*l-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=u*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(i*c-l*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return Ca("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ad.makeScale(t,e)),this}rotate(t){return Ca("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ad.makeRotation(-t)),this}translate(t,e){return Ca("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ad.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ad=new ee,fg=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pg=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ob(){let n={enabled:!0,workingColorSpace:Na,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ie&&(s.r=ms(s.r),s.g=ms(s.g),s.b=ms(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ie&&(s.r=fo(s.r),s.g=fo(s.g),s.b=fo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ws?Da:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Na]:{primaries:t,whitePoint:i,transfer:Da,toXYZ:fg,fromXYZ:pg,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Rn},outputColorSpaceConfig:{drawingBufferColorSpace:Rn}},[Rn]:{primaries:t,whitePoint:i,transfer:Ie,toXYZ:fg,fromXYZ:pg,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Rn}}}),n}var Me=ob();function ms(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function fo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var jr,Bc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{jr===void 0&&(jr=ka("canvas")),jr.width=t.width,jr.height=t.height;let s=jr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=jr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ka("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ms(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ms(e[i]/255)*255):e[i]=ms(e[i]);return{data:e,width:t.width,height:t.height}}else return Kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ab=0,vo=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ab++}),this.uuid=Co(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Rd(s[o].image)):r.push(Rd(s[o]))}else r=Rd(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Rd(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Bc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Kt("Texture: Unable to serialize Texture."),{})}var lb=0,Cd=new U,Yn=class n extends ki{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=qi,s=qi,r=qn,o=Ms,a=Hi,c=In,l=n.DEFAULT_ANISOTROPY,h=ws){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lb++}),this.uuid=Co(),this.name="",this.source=new vo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new kt(0,0),this.repeat=new kt(1,1),this.center=new kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Cd).x}get height(){return this.source.getSize(Cd).y}get depth(){return this.source.getSize(Cd).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Kt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==vf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Uc:t.x=t.x-Math.floor(t.x);break;case qi:t.x=t.x<0?0:1;break;case Fc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Uc:t.y=t.y-Math.floor(t.y);break;case qi:t.y=t.y<0?0:1;break;case Fc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Yn.DEFAULT_IMAGE=null;Yn.DEFAULT_MAPPING=vf;Yn.DEFAULT_ANISOTROPY=1;var Ge=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],p=c[9],x=c[2],g=c[6],m=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(p+g)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(l+1)/2,y=(f+1)/2,M=(m+1)/2,w=(h+u)/4,b=(d+x)/4,S=(p+g)/4;return _>y&&_>M?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=w/i,r=b/i):y>M?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=w/s,r=S/s):M<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),i=b/r,s=S/r),this.set(i,s,r,e),this}let v=Math.sqrt((g-p)*(g-p)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(d-x)/v,this.z=(u-h)/v,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this.w=ve(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this.w=ve(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ve(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},zc=class extends ki{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ge(0,0,t,e),this.scissorTest=!1,this.viewport=new Ge(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Yn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:qn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new vo(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zn=class extends zc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ua=class extends Yn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Hc=class extends Yn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var oe=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,a,c,l,h,d,u,f,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,h,d,u,f,p,x,g)}set(t,e,i,s,r,o,a,c,l,h,d,u,f,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Qr.setFromMatrixColumn(t,0).length(),r=1/Qr.setFromMatrixColumn(t,1).length(),o=1/Qr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*h,f=o*d,p=a*h,x=a*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=f+p*l,e[5]=u-x*l,e[9]=-a*c,e[2]=x-u*l,e[6]=p+f*l,e[10]=o*c}else if(t.order==="YXZ"){let u=c*h,f=c*d,p=l*h,x=l*d;e[0]=u+x*a,e[4]=p*a-f,e[8]=o*l,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=x+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*h,f=c*d,p=l*h,x=l*d;e[0]=u-x*a,e[4]=-o*d,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=x-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*h,f=o*d,p=a*h,x=a*d;e[0]=c*h,e[4]=p*l-f,e[8]=u*l+x,e[1]=c*d,e[5]=x*l+u,e[9]=f*l-p,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,f=o*l,p=a*c,x=a*l;e[0]=c*h,e[4]=x-u*d,e[8]=p*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*d+p,e[10]=u-x*d}else if(t.order==="XZY"){let u=o*c,f=o*l,p=a*c,x=a*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=u*d+x,e[5]=o*h,e[9]=f*d-p,e[2]=p*d-f,e[6]=a*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(cb,t,hb)}lookAt(t,e,i){let s=this.elements;return ai.subVectors(t,e),ai.lengthSq()===0&&(ai.z=1),ai.normalize(),Bs.crossVectors(i,ai),Bs.lengthSq()===0&&(Math.abs(i.z)===1?ai.x+=1e-4:ai.z+=1e-4,ai.normalize(),Bs.crossVectors(i,ai)),Bs.normalize(),nc.crossVectors(ai,Bs),s[0]=Bs.x,s[4]=nc.x,s[8]=ai.x,s[1]=Bs.y,s[5]=nc.y,s[9]=ai.y,s[2]=Bs.z,s[6]=nc.z,s[10]=ai.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],d=i[5],u=i[9],f=i[13],p=i[2],x=i[6],g=i[10],m=i[14],v=i[3],_=i[7],y=i[11],M=i[15],w=s[0],b=s[4],S=s[8],R=s[12],A=s[1],I=s[5],C=s[9],B=s[13],N=s[2],$=s[6],W=s[10],P=s[14],q=s[3],G=s[7],X=s[11],Z=s[15];return r[0]=o*w+a*A+c*N+l*q,r[4]=o*b+a*I+c*$+l*G,r[8]=o*S+a*C+c*W+l*X,r[12]=o*R+a*B+c*P+l*Z,r[1]=h*w+d*A+u*N+f*q,r[5]=h*b+d*I+u*$+f*G,r[9]=h*S+d*C+u*W+f*X,r[13]=h*R+d*B+u*P+f*Z,r[2]=p*w+x*A+g*N+m*q,r[6]=p*b+x*I+g*$+m*G,r[10]=p*S+x*C+g*W+m*X,r[14]=p*R+x*B+g*P+m*Z,r[3]=v*w+_*A+y*N+M*q,r[7]=v*b+_*I+y*$+M*G,r[11]=v*S+_*C+y*W+M*X,r[15]=v*R+_*B+y*P+M*Z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],x=t[7],g=t[11],m=t[15],v=c*f-l*u,_=a*f-l*d,y=a*u-c*d,M=o*f-l*h,w=o*u-c*h,b=o*d-a*h;return e*(x*v-g*_+m*y)-i*(p*v-g*M+m*w)+s*(p*_-x*M+m*b)-r*(p*y-x*w+g*b)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],h=t[10];return e*(o*h-a*l)-i*(r*h-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],x=t[13],g=t[14],m=t[15],v=e*a-i*o,_=e*c-s*o,y=e*l-r*o,M=i*c-s*a,w=i*l-r*a,b=s*l-r*c,S=h*x-d*p,R=h*g-u*p,A=h*m-f*p,I=d*g-u*x,C=d*m-f*x,B=u*m-f*g,N=v*B-_*C+y*I+M*A-w*R+b*S;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let $=1/N;return t[0]=(a*B-c*C+l*I)*$,t[1]=(s*C-i*B-r*I)*$,t[2]=(x*b-g*w+m*M)*$,t[3]=(u*w-d*b-f*M)*$,t[4]=(c*A-o*B-l*R)*$,t[5]=(e*B-s*A+r*R)*$,t[6]=(g*y-p*b-m*_)*$,t[7]=(h*b-u*y+f*_)*$,t[8]=(o*C-a*A+l*S)*$,t[9]=(i*A-e*C-r*S)*$,t[10]=(p*w-x*y+m*v)*$,t[11]=(d*y-h*w-f*v)*$,t[12]=(a*R-o*I-c*S)*$,t[13]=(e*I-i*R+s*S)*$,t[14]=(x*_-p*M-g*v)*$,t[15]=(h*M-d*_+u*v)*$,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,d=a+a,u=r*l,f=r*h,p=r*d,x=o*h,g=o*d,m=a*d,v=c*l,_=c*h,y=c*d,M=i.x,w=i.y,b=i.z;return s[0]=(1-(x+m))*M,s[1]=(f+y)*M,s[2]=(p-_)*M,s[3]=0,s[4]=(f-y)*w,s[5]=(1-(u+m))*w,s[6]=(g+v)*w,s[7]=0,s[8]=(p+_)*b,s[9]=(g-v)*b,s[10]=(1-(u+x))*b,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Qr.set(s[0],s[1],s[2]).length(),a=Qr.set(s[4],s[5],s[6]).length(),c=Qr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Li.copy(this);let l=1/o,h=1/a,d=1/c;return Li.elements[0]*=l,Li.elements[1]*=l,Li.elements[2]*=l,Li.elements[4]*=h,Li.elements[5]*=h,Li.elements[6]*=h,Li.elements[8]*=d,Li.elements[9]*=d,Li.elements[10]*=d,e.setFromRotationMatrix(Li),i.x=o,i.y=a,i.z=c,this}makePerspective(t,e,i,s,r,o,a=Mi,c=!1){let l=this.elements,h=2*r/(e-t),d=2*r/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s),p,x;if(c)p=r/(o-r),x=o*r/(o-r);else if(a===Mi)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===mo)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Mi,c=!1){let l=this.elements,h=2/(e-t),d=2/(i-s),u=-(e+t)/(e-t),f=-(i+s)/(i-s),p,x;if(c)p=1/(o-r),x=o/(o-r);else if(a===Mi)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===mo)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Qr=new U,Li=new oe,cb=new U(0,0,0),hb=new U(1,1,1),Bs=new U,nc=new U,ai=new U,mg=new oe,gg=new Fe,Ui=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ve(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ve(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ve(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ve(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return mg.makeRotationFromQuaternion(t),this.setFromRotationMatrix(mg,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return gg.setFromEuler(this),this.setFromQuaternion(gg,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ui.DEFAULT_ORDER="XYZ";var _o=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ub=0,xg=new U,to=new Fe,hs=new oe,ic=new U,ba=new U,db=new U,fb=new Fe,vg=new U(1,0,0),_g=new U(0,1,0),yg=new U(0,0,1),bg={type:"added"},pb={type:"removed"},eo={type:"childadded",child:null},Pd={type:"childremoved",child:null},Pn=class n extends ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ub++}),this.uuid=Co(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new U,e=new Ui,i=new Fe,s=new U(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new oe},normalMatrix:{value:new ee}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _o,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return to.setFromAxisAngle(t,e),this.quaternion.multiply(to),this}rotateOnWorldAxis(t,e){return to.setFromAxisAngle(t,e),this.quaternion.premultiply(to),this}rotateX(t){return this.rotateOnAxis(vg,t)}rotateY(t){return this.rotateOnAxis(_g,t)}rotateZ(t){return this.rotateOnAxis(yg,t)}translateOnAxis(t,e){return xg.copy(t).applyQuaternion(this.quaternion),this.position.add(xg.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(vg,t)}translateY(t){return this.translateOnAxis(_g,t)}translateZ(t){return this.translateOnAxis(yg,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(hs.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ic.copy(t):ic.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ba.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hs.lookAt(ba,ic,this.up):hs.lookAt(ic,ba,this.up),this.quaternion.setFromRotationMatrix(hs),s&&(hs.extractRotation(s.matrixWorld),to.setFromRotationMatrix(hs),this.quaternion.premultiply(to.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(bg),eo.child=t,this.dispatchEvent(eo),eo.child=null):jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(pb),Pd.child=t,this.dispatchEvent(Pd),Pd.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),hs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),hs.multiply(t.parent.matrixWorld)),t.applyMatrix4(hs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(bg),eo.child=t,this.dispatchEvent(eo),eo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ba,t,db),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ba,fb,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Pn.DEFAULT_UP=new U(0,1,0);Pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var rn=class extends Pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},mb={type:"move"},yo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,i),m=this._getHandJoint(l,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;l.inputState.pinching&&u>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(mb)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new rn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},P0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zs={h:0,s:0,l:0},sc={h:0,s:0,l:0};function Id(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Ct=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Me.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Me.workingColorSpace){return this.r=t,this.g=e,this.b=i,Me.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Me.workingColorSpace){if(t=If(t,1),e=ve(e,0,1),i=ve(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Id(o,r,t+1/3),this.g=Id(o,r,t),this.b=Id(o,r,t-1/3)}return Me.colorSpaceToWorking(this,s),this}setStyle(t,e=Rn){function i(r){r!==void 0&&parseFloat(r)<1&&Kt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Kt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Rn){let i=P0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ms(t.r),this.g=ms(t.g),this.b=ms(t.b),this}copyLinearToSRGB(t){return this.r=fo(t.r),this.g=fo(t.g),this.b=fo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Rn){return Me.workingToColorSpace(zn.copy(this),t),Math.round(ve(zn.r*255,0,255))*65536+Math.round(ve(zn.g*255,0,255))*256+Math.round(ve(zn.b*255,0,255))}getHexString(t=Rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Me.workingColorSpace){Me.workingToColorSpace(zn.copy(this),e);let i=zn.r,s=zn.g,r=zn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case i:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-i)/d+2;break;case r:c=(i-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Me.workingColorSpace){return Me.workingToColorSpace(zn.copy(this),e),t.r=zn.r,t.g=zn.g,t.b=zn.b,t}getStyle(t=Rn){Me.workingToColorSpace(zn.copy(this),t);let e=zn.r,i=zn.g,s=zn.b;return t!==Rn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(zs),this.setHSL(zs.h+t,zs.s+e,zs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(zs),t.getHSL(sc);let i=Ia(zs.h,sc.h,e),s=Ia(zs.s,sc.s,e),r=Ia(zs.l,sc.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},zn=new Ct;Ct.NAMES=P0;var Fa=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ct(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},$s=class extends Pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ui,this.environmentIntensity=1,this.environmentRotation=new Ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ni=new U,us=new U,Ld=new U,ds=new U,no=new U,io=new U,Mg=new U,Nd=new U,Dd=new U,kd=new U,Ud=new Ge,Fd=new Ge,Od=new Ge,Ws=class n{constructor(t=new U,e=new U,i=new U){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Ni.subVectors(t,e),s.cross(Ni);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Ni.subVectors(s,e),us.subVectors(i,e),Ld.subVectors(t,e);let o=Ni.dot(Ni),a=Ni.dot(us),c=Ni.dot(Ld),l=us.dot(us),h=us.dot(Ld),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(l*c-a*h)*u,p=(o*h-a*c)*u;return r.set(1-f-p,p,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ds)===null?!1:ds.x>=0&&ds.y>=0&&ds.x+ds.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,ds)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ds.x),c.addScaledVector(o,ds.y),c.addScaledVector(a,ds.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return Ud.setScalar(0),Fd.setScalar(0),Od.setScalar(0),Ud.fromBufferAttribute(t,e),Fd.fromBufferAttribute(t,i),Od.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ud,r.x),o.addScaledVector(Fd,r.y),o.addScaledVector(Od,r.z),o}static isFrontFacing(t,e,i,s){return Ni.subVectors(i,e),us.subVectors(t,e),Ni.cross(us).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ni.subVectors(this.c,this.b),us.subVectors(this.a,this.b),Ni.cross(us).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;no.subVectors(s,i),io.subVectors(r,i),Nd.subVectors(t,i);let c=no.dot(Nd),l=io.dot(Nd);if(c<=0&&l<=0)return e.copy(i);Dd.subVectors(t,s);let h=no.dot(Dd),d=io.dot(Dd);if(h>=0&&d<=h)return e.copy(s);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),e.copy(i).addScaledVector(no,o);kd.subVectors(t,r);let f=no.dot(kd),p=io.dot(kd);if(p>=0&&f<=p)return e.copy(r);let x=f*l-c*p;if(x<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(i).addScaledVector(io,a);let g=h*p-f*d;if(g<=0&&d-h>=0&&f-p>=0)return Mg.subVectors(r,s),a=(d-h)/(d-h+(f-p)),e.copy(s).addScaledVector(Mg,a);let m=1/(g+x+u);return o=x*m,a=u*m,e.copy(i).addScaledVector(no,o).addScaledVector(io,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Yi=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Di.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Di.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Di.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Di):Di.fromBufferAttribute(r,o),Di.applyMatrix4(t.matrixWorld),this.expandByPoint(Di);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),rc.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),rc.copy(i.boundingBox)),rc.applyMatrix4(t.matrixWorld),this.union(rc)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Di),Di.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ma),oc.subVectors(this.max,Ma),so.subVectors(t.a,Ma),ro.subVectors(t.b,Ma),oo.subVectors(t.c,Ma),Hs.subVectors(ro,so),Gs.subVectors(oo,ro),br.subVectors(so,oo);let e=[0,-Hs.z,Hs.y,0,-Gs.z,Gs.y,0,-br.z,br.y,Hs.z,0,-Hs.x,Gs.z,0,-Gs.x,br.z,0,-br.x,-Hs.y,Hs.x,0,-Gs.y,Gs.x,0,-br.y,br.x,0];return!Bd(e,so,ro,oo,oc)||(e=[1,0,0,0,1,0,0,0,1],!Bd(e,so,ro,oo,oc))?!1:(ac.crossVectors(Hs,Gs),e=[ac.x,ac.y,ac.z],Bd(e,so,ro,oo,oc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Di).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Di).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(fs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),fs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),fs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),fs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),fs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),fs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),fs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),fs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(fs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},fs=[new U,new U,new U,new U,new U,new U,new U,new U],Di=new U,rc=new Yi,so=new U,ro=new U,oo=new U,Hs=new U,Gs=new U,br=new U,Ma=new U,oc=new U,ac=new U,Mr=new U;function Bd(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Mr.fromArray(n,r);let a=s.x*Math.abs(Mr.x)+s.y*Math.abs(Mr.y)+s.z*Math.abs(Mr.z),c=t.dot(Mr),l=e.dot(Mr),h=i.dot(Mr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var hn=new U,lc=new kt,gb=0,on=class extends ki{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gb++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=S0,this.updateRanges=[],this.gpuType=ti,this.version=0,this._normalizationScale=t!==void 0?Nf(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)lc.fromBufferAttribute(this,e),lc.applyMatrix3(t),this.setXY(e,lc.x,lc.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)hn.fromBufferAttribute(this,e),hn.applyMatrix3(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)hn.fromBufferAttribute(this,e),hn.applyMatrix4(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)hn.fromBufferAttribute(this,e),hn.applyNormalMatrix(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)hn.fromBufferAttribute(this,e),hn.transformDirection(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):R0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):C0(t,this.array)}};var Oa=class extends on{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ba=class extends on{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ae=class extends on{constructor(t,e,i){super(new Float32Array(t),e,i)}},xb=new Yi,Sa=new U,zd=new U,xs=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):xb.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Sa.subVectors(t,this.center);let e=Sa.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Sa,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(zd.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Sa.copy(t.center).add(zd)),this.expandByPoint(Sa.copy(t.center).sub(zd))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},vb=0,bi=new oe,Hd=new Pn,ao=new U,li=new Yi,wa=new Yi,Mn=new U,Ke=class n extends ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vb++}),this.uuid=Co(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Vy(t)?Ba:Oa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ee().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return bi.makeRotationFromQuaternion(t),this.applyMatrix4(bi),this}rotateX(t){return bi.makeRotationX(t),this.applyMatrix4(bi),this}rotateY(t){return bi.makeRotationY(t),this.applyMatrix4(bi),this}rotateZ(t){return bi.makeRotationZ(t),this.applyMatrix4(bi),this}translate(t,e,i){return bi.makeTranslation(t,e,i),this.applyMatrix4(bi),this}scale(t,e,i){return bi.makeScale(t,e,i),this.applyMatrix4(bi),this}lookAt(t){return Hd.lookAt(t),Hd.updateMatrix(),this.applyMatrix4(Hd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ao).negate(),this.translate(ao.x,ao.y,ao.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ae(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];li.setFromBufferAttribute(r),this.morphTargetsRelative?(Mn.addVectors(this.boundingBox.min,li.min),this.boundingBox.expandByPoint(Mn),Mn.addVectors(this.boundingBox.max,li.max),this.boundingBox.expandByPoint(Mn)):(this.boundingBox.expandByPoint(li.min),this.boundingBox.expandByPoint(li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let i=this.boundingSphere.center;if(li.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];wa.setFromBufferAttribute(a),this.morphTargetsRelative?(Mn.addVectors(li.min,wa.min),li.expandByPoint(Mn),Mn.addVectors(li.max,wa.max),li.expandByPoint(Mn)):(li.expandByPoint(wa.min),li.expandByPoint(wa.max))}li.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Mn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Mn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Mn.fromBufferAttribute(a,l),c&&(ao.fromBufferAttribute(t,l),Mn.add(ao)),s=Math.max(s,i.distanceToSquared(Mn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new on(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(i.count);for(let R=0;R<i.count;R++)a[R]=new U,c[R]=new U;let h=new U,d=new U,u=new U,f=new kt,p=new kt,x=new kt,g=new U,m=new U;function v(R,A,I){l[R]=l[A]=l[I]=1,h.fromBufferAttribute(i,R),d.fromBufferAttribute(i,A),u.fromBufferAttribute(i,I),f.fromBufferAttribute(r,R),p.fromBufferAttribute(r,A),x.fromBufferAttribute(r,I),d.sub(h),u.sub(h),p.sub(f),x.sub(f);let C=1/(p.x*x.y-x.x*p.y);isFinite(C)&&(g.copy(d).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(C),m.copy(u).multiplyScalar(p.x).addScaledVector(d,-x.x).multiplyScalar(C),a[R].add(g),a[A].add(g),a[I].add(g),c[R].add(m),c[A].add(m),c[I].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let R=0,A=_.length;R<A;++R){let I=_[R],C=I.start,B=I.count;for(let N=C,$=C+B;N<$;N+=3)v(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let y=new U,M=new U,w=new U,b=new U;function S(R){w.fromBufferAttribute(s,R),b.copy(w);let A=a[R];y.copy(A),y.sub(w.multiplyScalar(w.dot(A))).normalize(),M.crossVectors(b,A);let C=M.dot(c[R])<0?-1:1;o.setXYZW(R,y.x,y.y,y.z,C)}for(let R=0,A=i.count;R<A;++R)l[R]&&S(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new on(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let s=new U,r=new U,o=new U,a=new U,c=new U,l=new U,h=new U,d=new U;if(t)for(let u=0,f=t.count;u<f;u+=3){let p=t.getX(u+0),x=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(i,p),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,g),a.add(h),c.add(h),l.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Mn.fromBufferAttribute(t,e),Mn.normalize(),t.setXYZ(e,Mn.x,Mn.y,Mn.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,d=a.normalized,u=new l.constructor(c.length*h),f=0,p=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*h;for(let m=0;m<h;m++)u[p++]=l[f++]}return new on(u,h,d)}if(this.index===null)return Kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,d=l.length;h<d;h++){let u=l[h],f=t(u,i);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let f=l[d];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],d=r[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Gd=new U,_b=new U,yb=new ee,Cn=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Gd.subVectors(i,e).cross(_b.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Gd),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||yb.getNormalMatrix(t),s=this.coplanarPoint(Gd).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},bb=0,vs=class extends ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bb++}),this.uuid=Co(),this.name="",this.type="Material",this.blending=To,this.side=js,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cf,this.blendDst=hf,this.blendEquation=Pr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ct(0,0,0),this.blendAlpha=0,this.depthFunc=po,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=x0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rc,this.stencilZFail=Rc,this.stencilZPass=Rc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Kt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ct().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Cn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new kt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new kt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ps=new U,Vd=new U,cc=new U,hc=new U,Xs=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ps)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ps.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ps.copy(this.origin).addScaledVector(this.direction,e),ps.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Vd.copy(t).add(e).multiplyScalar(.5),cc.copy(e).sub(t).normalize(),hc.copy(this.origin).sub(Vd);let r=t.distanceTo(e)*.5,o=-this.direction.dot(cc),a=hc.dot(this.direction),c=-hc.dot(cc),l=hc.lengthSq(),h=Math.abs(1-o*o),d,u,f,p;if(h>0)if(d=o*c-a,u=o*a-c,p=r*h,d>=0)if(u>=-p)if(u<=p){let x=1/h;d*=x,u*=x,f=d*(d+o*u+2*a)+u*(o*d+u+2*c)+l}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u<=-p?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l):u<=p?(d=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Vd).addScaledVector(cc,u),f}intersectSphere(t,e){if(t.radius<0)return null;ps.subVectors(t.center,this.origin);let i=ps.dot(this.direction),s=ps.dot(ps)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(i=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(i=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ps)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,d=t.x-o.x,u=t.y-o.y,f=t.z-o.z,p=e.x-o.x,x=e.y-o.y,g=e.z-o.z,m=i.x-o.x,v=i.y-o.y,_=i.z-o.z,y=Math.abs(c),M=Math.abs(l),w=Math.abs(h),b,S,R,A,I,C,B,N,$,W,P,q;if(y>=M&&y>=w?(R=c,C=d,$=p,q=m,c>=0?(b=l,S=h,A=u,I=f,B=x,N=g,W=v,P=_):(b=h,S=l,A=f,I=u,B=g,N=x,W=_,P=v)):M>=w?(R=l,C=u,$=x,q=v,l>=0?(b=h,S=c,A=f,I=d,B=g,N=p,W=_,P=m):(b=c,S=h,A=d,I=f,B=p,N=g,W=m,P=_)):(R=h,C=f,$=g,q=_,h>=0?(b=c,S=l,A=d,I=u,B=p,N=x,W=m,P=v):(b=l,S=c,A=u,I=d,B=x,N=p,W=v,P=m)),R===0)return null;let G=b/R,X=S/R,Z=1/R,F=A-G*C,nt=I-X*C,z=B-G*$,et=N-X*$,rt=W-G*q,lt=P-X*q,k=rt*et-lt*z,J=F*lt-nt*rt,ut=z*nt-et*F;if(s){if(k<0||J<0||ut<0)return null}else if((k<0||J<0||ut<0)&&(k>0||J>0||ut>0))return null;let Q=k+J+ut;if(Q===0)return null;let ft=Z*(k*C+J*$+ut*q);return(Q>0?ft<0:ft>0)?null:this.at(ft/Q,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Si=class extends vs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.combine=uf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Sg=new oe,Sr=new Xs,uc=new xs,wg=new U,dc=new U,fc=new U,pc=new U,Wd=new U,mc=new U,Eg=new U,gc=new U,ce=class extends Pn{constructor(t=new Ke,e=new Si){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){mc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],d=r[c];h!==0&&(Wd.fromBufferAttribute(d,t),o?mc.addScaledVector(Wd,h):mc.addScaledVector(Wd.sub(e),h))}e.add(mc)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),uc.copy(i.boundingSphere),uc.applyMatrix4(r),Sr.copy(t.ray).recast(t.near),!(uc.containsPoint(Sr.origin)===!1&&(Sr.intersectSphere(uc,wg)===null||Sr.origin.distanceToSquared(wg)>(t.far-t.near)**2))&&(Sg.copy(r).invert(),Sr.copy(t.ray).applyMatrix4(Sg),!(i.boundingBox!==null&&Sr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Sr)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){let g=u[p],m=o[g.materialIndex],v=Math.max(g.start,f.start),_=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let y=v,M=_;y<M;y+=3){let w=a.getX(y),b=a.getX(y+1),S=a.getX(y+2);s=xc(this,m,t,i,l,h,d,w,b,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let v=a.getX(g),_=a.getX(g+1),y=a.getX(g+2);s=xc(this,o,t,i,l,h,d,v,_,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){let g=u[p],m=o[g.materialIndex],v=Math.max(g.start,f.start),_=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let y=v,M=_;y<M;y+=3){let w=y,b=y+1,S=y+2;s=xc(this,m,t,i,l,h,d,w,b,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let v=g,_=g+1,y=g+2;s=xc(this,o,t,i,l,h,d,v,_,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Mb(n,t,e,i,s,r,o,a){let c;if(t.side===Kn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===js,a),c===null)return null;gc.copy(a),gc.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(gc);return l<e.near||l>e.far?null:{distance:l,point:gc.clone(),object:n}}function xc(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,dc),n.getVertexPosition(c,fc),n.getVertexPosition(l,pc);let h=Mb(n,t,e,i,dc,fc,pc,Eg);if(h){let d=new U;Ws.getBarycoord(Eg,dc,fc,pc,d),s&&(h.uv=Ws.getInterpolatedAttribute(s,a,c,l,d,new kt)),r&&(h.uv1=Ws.getInterpolatedAttribute(r,a,c,l,d,new kt)),o&&(h.normal=Ws.getInterpolatedAttribute(o,a,c,l,d,new U),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new U,materialIndex:0};Ws.getNormal(dc,fc,pc,u.normal),h.face=u,h.barycoord=d}return h}var za=class extends Yn{constructor(t=null,e=1,i=1,s,r,o,a,c,l=Sn,h=Sn,d,u){super(null,o,a,c,l,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zi=class extends on{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},lo=new oe,Tg=new oe,vc=[],Ag=new Yi,Sb=new oe,Ea=new ce,Ta=new xs,Hn=class extends ce{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Zi(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Sb)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Yi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,lo),Ag.copy(t.boundingBox).applyMatrix4(lo),this.boundingBox.union(Ag)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new xs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,lo),Ta.copy(t.boundingSphere).applyMatrix4(lo),this.boundingSphere.union(Ta)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Ea.geometry=this.geometry,Ea.material=this.material,Ea.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ta.copy(this.boundingSphere),Ta.applyMatrix4(i),t.ray.intersectsSphere(Ta)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,lo),Tg.multiplyMatrices(i,lo),Ea.matrixWorld=Tg,Ea.raycast(t,vc);for(let o=0,a=vc.length;o<a;o++){let c=vc[o];c.instanceId=r,c.object=this,e.push(c)}vc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Zi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new za(new Float32Array(s*this.count),s,this.count,Nr,ti));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;return r[c]=a,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},wr=new xs,wb=new kt(.5,.5),_c=new U,qs=class{constructor(t=new Cn,e=new Cn,i=new Cn,s=new Cn,r=new Cn,o=new Cn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Mi,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],x=r[9],g=r[10],m=r[11],v=r[12],_=r[13],y=r[14],M=r[15];if(s[0].setComponents(l-o,f-h,m-p,M-v).normalize(),s[1].setComponents(l+o,f+h,m+p,M+v).normalize(),s[2].setComponents(l+a,f+d,m+x,M+_).normalize(),s[3].setComponents(l-a,f-d,m-x,M-_).normalize(),i)s[4].setComponents(c,u,g,y).normalize(),s[5].setComponents(l-c,f-u,m-g,M-y).normalize();else if(s[4].setComponents(l-c,f-u,m-g,M-y).normalize(),e===Mi)s[5].setComponents(l+c,f+u,m+g,M+y).normalize();else if(e===mo)s[5].setComponents(c,u,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),wr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),wr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(wr)}intersectsSprite(t){wr.center.set(0,0,0);let e=wb.distanceTo(t.center);return wr.radius=.7071067811865476+e,wr.applyMatrix4(t.matrixWorld),this.intersectsSphere(wr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(_c.x=s.normal.x>0?t.max.x:t.min.x,_c.y=s.normal.y>0?t.max.y:t.min.y,_c.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(_c)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Rg=new oe,Gc=class n{constructor(){this.coordinateSystem=Mi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Rg.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new qs),i[s].setFromProjectionMatrix(Rg,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new qs),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var bo=class extends vs{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ct(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Vc=new U,Wc=new U,Cg=new oe,Aa=new Xs,yc=new xs,$d=new U,Pg=new U,$c=class extends Pn{constructor(t=new Ke,e=new bo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Vc.fromBufferAttribute(e,s-1),Wc.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Vc.distanceTo(Wc);t.setAttribute("lineDistance",new ae(i,1))}else Kt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),yc.copy(i.boundingSphere),yc.applyMatrix4(s),yc.radius+=r,t.ray.intersectsSphere(yc)===!1)return;Cg.copy(s).invert(),Aa.copy(t.ray).applyMatrix4(Cg);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=f,g=p-1;x<g;x+=l){let m=h.getX(x),v=h.getX(x+1),_=bc(this,t,Aa,c,m,v,x);_&&e.push(_)}if(this.isLineLoop){let x=h.getX(p-1),g=h.getX(f),m=bc(this,t,Aa,c,x,g,p-1);m&&e.push(m)}}else{let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let x=f,g=p-1;x<g;x+=l){let m=bc(this,t,Aa,c,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){let x=bc(this,t,Aa,c,p-1,f,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function bc(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(Vc.fromBufferAttribute(a,s),Wc.fromBufferAttribute(a,r),e.distanceSqToSegment(Vc,Wc,$d,Pg)>i)return;$d.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo($d);if(!(l<t.near||l>t.far))return{distance:l,point:Pg.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Ig=new U,Lg=new U,Ha=class extends $c{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Ig.fromBufferAttribute(e,s),Lg.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Ig.distanceTo(Lg);t.setAttribute("lineDistance",new ae(i,1))}else Kt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ga=class extends Yn{constructor(t=[],e=Ir,i,s,r,o,a,c,l,h){super(t,e,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Er=class extends Yn{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Fi=class extends Yn{constructor(t,e,i=zi,s,r,o,a=Sn,c=Sn,l,h=gs,d=1){if(h!==gs&&h!==Ss)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new vo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Va=class extends Fi{constructor(t,e=zi,i=Ir,s,r,o=Sn,a=Sn,c,l=gs){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Wa=class extends Yn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Oi=class n extends Ke{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,i,e,t,o,r,0),p("z","y","x",1,-1,i,e,-t,o,r,1),p("x","z","y",1,1,t,i,e,s,o,2),p("x","z","y",1,-1,t,i,-e,s,o,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new ae(l,3)),this.setAttribute("normal",new ae(h,3)),this.setAttribute("uv",new ae(d,2));function p(x,g,m,v,_,y,M,w,b,S,R){let A=y/b,I=M/S,C=y/2,B=M/2,N=w/2,$=b+1,W=S+1,P=0,q=0,G=new U;for(let X=0;X<W;X++){let Z=X*I-B;for(let F=0;F<$;F++){let nt=F*A-C;G[x]=nt*v,G[g]=Z*_,G[m]=N,l.push(G.x,G.y,G.z),G[x]=0,G[g]=0,G[m]=w>0?1:-1,h.push(G.x,G.y,G.z),d.push(F/b),d.push(1-X/S),P+=1}}for(let X=0;X<S;X++)for(let Z=0;Z<b;Z++){let F=u+Z+$*X,nt=u+Z+$*(X+1),z=u+(Z+1)+$*(X+1),et=u+(Z+1)+$*X;c.push(F,nt,et),c.push(nt,z,et),q+=6}a.addGroup(f,q,R),f+=q,u+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var _s=class n extends Ke{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new U,h=new kt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=i+d/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,c.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ae(o,3)),this.setAttribute("normal",new ae(a,3)),this.setAttribute("uv",new ae(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ki=class n extends Ke{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],p=0,x=[],g=i/2,m=0;v(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new ae(d,3)),this.setAttribute("normal",new ae(u,3)),this.setAttribute("uv",new ae(f,2));function v(){let y=new U,M=new U,w=0,b=(e-t)/i;for(let S=0;S<=r;S++){let R=[],A=S/r,I=A*(e-t)+t;for(let C=0;C<=s;C++){let B=C/s,N=B*c+a,$=Math.sin(N),W=Math.cos(N);M.x=I*$,M.y=-A*i+g,M.z=I*W,d.push(M.x,M.y,M.z),y.set($,b,W).normalize(),u.push(y.x,y.y,y.z),f.push(B,1-A),R.push(p++)}x.push(R)}for(let S=0;S<s;S++)for(let R=0;R<r;R++){let A=x[R][S],I=x[R+1][S],C=x[R+1][S+1],B=x[R][S+1];(t>0||R!==0)&&(h.push(A,I,B),w+=3),(e>0||R!==r-1)&&(h.push(I,C,B),w+=3)}l.addGroup(m,w,0),m+=w}function _(y){let M=p,w=new kt,b=new U,S=0,R=y===!0?t:e,A=y===!0?1:-1;for(let C=1;C<=s;C++)d.push(0,g*A,0),u.push(0,A,0),f.push(.5,.5),p++;let I=p;for(let C=0;C<=s;C++){let N=C/s*c+a,$=Math.cos(N),W=Math.sin(N);b.x=R*W,b.y=g*A,b.z=R*$,d.push(b.x,b.y,b.z),u.push(0,A,0),w.x=$*.5+.5,w.y=W*.5*A+.5,f.push(w.x,w.y),p++}for(let C=0;C<s;C++){let B=M+C,N=I+C;y===!0?h.push(N,N+1,B):h.push(N+1,N,B),S+=3}l.addGroup(m,S,y===!0?1:2),m+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ys=class n extends Ki{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Xc=class n extends Ke{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),l(i),h(),this.setAttribute("position",new ae(r,3)),this.setAttribute("normal",new ae(r.slice(),3)),this.setAttribute("uv",new ae(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let _=new U,y=new U,M=new U;for(let w=0;w<e.length;w+=3)f(e[w+0],_),f(e[w+1],y),f(e[w+2],M),c(_,y,M,v)}function c(v,_,y,M){let w=M+1,b=[];for(let S=0;S<=w;S++){b[S]=[];let R=v.clone().lerp(y,S/w),A=_.clone().lerp(y,S/w),I=w-S;for(let C=0;C<=I;C++)C===0&&S===w?b[S][C]=R:b[S][C]=R.clone().lerp(A,C/I)}for(let S=0;S<w;S++)for(let R=0;R<2*(w-S)-1;R++){let A=Math.floor(R/2);R%2===0?(u(b[S][A+1]),u(b[S+1][A]),u(b[S][A])):(u(b[S][A+1]),u(b[S+1][A+1]),u(b[S+1][A]))}}function l(v){let _=new U;for(let y=0;y<r.length;y+=3)_.x=r[y+0],_.y=r[y+1],_.z=r[y+2],_.normalize().multiplyScalar(v),r[y+0]=_.x,r[y+1]=_.y,r[y+2]=_.z}function h(){let v=new U;for(let _=0;_<r.length;_+=3){v.x=r[_+0],v.y=r[_+1],v.z=r[_+2];let y=g(v)/2/Math.PI+.5,M=m(v)/Math.PI+.5;o.push(y,1-M)}p(),d()}function d(){for(let v=0;v<o.length;v+=6){let _=o[v+0],y=o[v+2],M=o[v+4],w=Math.max(_,y,M),b=Math.min(_,y,M);w>.9&&b<.1&&(_<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),M<.2&&(o[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function f(v,_){let y=v*3;_.x=t[y+0],_.y=t[y+1],_.z=t[y+2]}function p(){let v=new U,_=new U,y=new U,M=new U,w=new kt,b=new kt,S=new kt;for(let R=0,A=0;R<r.length;R+=9,A+=6){v.set(r[R+0],r[R+1],r[R+2]),_.set(r[R+3],r[R+4],r[R+5]),y.set(r[R+6],r[R+7],r[R+8]),w.set(o[A+0],o[A+1]),b.set(o[A+2],o[A+3]),S.set(o[A+4],o[A+5]),M.copy(v).add(_).add(y).divideScalar(3);let I=g(M);x(w,A+0,v,I),x(b,A+2,_,I),x(S,A+4,y,I)}}function x(v,_,y,M){M<0&&v.x===1&&(o[_]=v.x-1),y.x===0&&y.z===0&&(o[_]=M/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};function Eb(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=I0(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=Pb(n,t,r,e)),n.length>80*e){a=n[0],c=n[1];let h=a,d=c;for(let u=e;u<s;u+=e){let f=n[u],p=n[u+1];f<a&&(a=f),p<c&&(c=p),f>h&&(h=f),p>d&&(d=p)}l=Math.max(h-a,d-c),l=l!==0?32767/l:0}return $a(r,o,e,a,c,l,0),o}function I0(n,t,e,i,s){let r;if(s===Hb(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=Ng(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=Ng(o/i|0,n[o],n[o+1],r);return r&&Mo(r,r.next)&&(qa(r),r=r.next),r}function Tr(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Mo(e,e.next)||je(e.prev,e,e.next)===0)){if(qa(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function $a(n,t,e,i,s,r,o){if(!n)return;!o&&r&&kb(n,i,s,r);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?Ab(n,i,s,r):Tb(n)){t.push(c.i,n.i,l.i),qa(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=Rb(Tr(n),t),$a(n,t,e,i,s,r,2)):o===2&&Cb(n,t,e,i,s,r):$a(Tr(n),t,e,i,s,r,1);break}}}function Tb(n){let t=n.prev,e=n,i=n.next;if(je(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,h=Math.min(s,r,o),d=Math.min(a,c,l),u=Math.max(s,r,o),f=Math.max(a,c,l),p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=f&&Ra(s,a,r,c,o,l,p.x,p.y)&&je(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Ab(n,t,e,i){let s=n.prev,r=n,o=n.next;if(je(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,d=r.y,u=o.y,f=Math.min(a,c,l),p=Math.min(h,d,u),x=Math.max(a,c,l),g=Math.max(h,d,u),m=Jd(f,p,t,e,i),v=Jd(x,g,t,e,i),_=n.prevZ,y=n.nextZ;for(;_&&_.z>=m&&y&&y.z<=v;){if(_.x>=f&&_.x<=x&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&Ra(a,h,c,d,l,u,_.x,_.y)&&je(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=f&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==o&&Ra(a,h,c,d,l,u,y.x,y.y)&&je(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=m;){if(_.x>=f&&_.x<=x&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&Ra(a,h,c,d,l,u,_.x,_.y)&&je(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=v;){if(y.x>=f&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==o&&Ra(a,h,c,d,l,u,y.x,y.y)&&je(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Rb(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Mo(i,s)&&N0(i,e,e.next,s)&&Xa(i,s)&&Xa(s,i)&&(t.push(i.i,e.i,s.i),qa(e),qa(e.next),e=n=s),e=e.next}while(e!==n);return Tr(e)}function Cb(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Ob(o,a)){let c=D0(o,a);o=Tr(o,o.next),c=Tr(c,c.next),$a(o,t,e,i,s,r,0),$a(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Pb(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,l=I0(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(Fb(l))}s.sort(Ib);for(let r=0;r<s.length;r++)e=Lb(s[r],e);return e}function Ib(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Lb(n,t){let e=Nb(n,t);if(!e)return t;let i=D0(e,n);return Tr(i,i.next),Tr(e,e.next)}function Nb(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(Mo(n,e))return e;do{if(Mo(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=i&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=c&&i!==e.x&&L0(s<l?i:r,s,c,l,s<l?r:i,s,e.x,e.y)){let d=Math.abs(s-e.y)/(i-e.x);Xa(e,n)&&(d<h||d===h&&(e.x>o.x||e.x===o.x&&Db(o,e)))&&(o=e,h=d)}e=e.next}while(e!==a);return o}function Db(n,t){return je(n.prev,n,t.prev)<0&&je(t.next,n,n.next)<0}function kb(n,t,e,i){let s=n;do s.z===0&&(s.z=Jd(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Ub(s)}function Ub(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function Jd(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Fb(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function L0(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Ra(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&L0(n,t,e,i,s,r,o,a)}function Ob(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Bb(n,t)&&(Xa(n,t)&&Xa(t,n)&&zb(n,t)&&(je(n.prev,n,t.prev)||je(n,t.prev,t))||Mo(n,t)&&je(n.prev,n,n.next)>0&&je(t.prev,t,t.next)>0)}function je(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Mo(n,t){return n.x===t.x&&n.y===t.y}function N0(n,t,e,i){let s=Sc(je(n,t,e)),r=Sc(je(n,t,i)),o=Sc(je(e,i,n)),a=Sc(je(e,i,t));return!!(s!==r&&o!==a||s===0&&Mc(n,e,t)||r===0&&Mc(n,i,t)||o===0&&Mc(e,n,i)||a===0&&Mc(e,t,i))}function Mc(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Sc(n){return n>0?1:n<0?-1:0}function Bb(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&N0(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Xa(n,t){return je(n.prev,n,n.next)<0?je(n,t,n.next)>=0&&je(n,n.prev,t)>=0:je(n,t,n.prev)<0||je(n,n.next,t)<0}function zb(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function D0(n,t){let e=jd(n.i,n.x,n.y),i=jd(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Ng(n,t,e,i){let s=jd(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function qa(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function jd(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Hb(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Qd=class{static triangulate(t,e,i=2){return Eb(t,e,i)}},Ji=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Dg(t),kg(i,t);let o=t.length;e.forEach(Dg);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,kg(i,e[c]);let a=Qd.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Dg(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function kg(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Ya=class n extends Xc{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var ji=class n extends Ke{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,d=t/a,u=e/c,f=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let v=m*u-o;for(let _=0;_<l;_++){let y=_*d-r;p.push(y,-v,0),x.push(0,0,1),g.push(_/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let v=0;v<a;v++){let _=v+l*m,y=v+l*(m+1),M=v+1+l*(m+1),w=v+1+l*m;f.push(_,y,w),f.push(y,M,w)}this.setIndex(f),this.setAttribute("position",new ae(p,3)),this.setAttribute("normal",new ae(x,3)),this.setAttribute("uv",new ae(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var ci=class n extends Ke{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],d=new U,u=new U,f=[],p=[],x=[],g=[];for(let m=0;m<=i;m++){let v=[],_=m/i,y=o+_*a,M=t*Math.cos(y),w=Math.sqrt(t*t-M*M),b=0;m===0&&o===0?b=.5/e:m===i&&c===Math.PI&&(b=-.5/e);for(let S=0;S<=e;S++){let R=S/e,A=s+R*r;d.x=-w*Math.cos(A),d.y=M,d.z=w*Math.sin(A),p.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),g.push(R+b,1-_),v.push(l++)}h.push(v)}for(let m=0;m<i;m++)for(let v=0;v<e;v++){let _=h[m][v+1],y=h[m][v],M=h[m+1][v],w=h[m+1][v+1];(m!==0||o>0)&&f.push(_,y,w),(m!==i-1||c<Math.PI)&&f.push(y,M,w)}this.setIndex(f),this.setAttribute("position",new ae(p,3)),this.setAttribute("normal",new ae(x,3)),this.setAttribute("uv",new ae(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Dr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Ug(s))s.isRenderTargetTexture?(Kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Ug(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Gn(n){let t={};for(let e=0;e<n.length;e++){let i=Dr(n[e]);for(let s in i)t[s]=i[s]}return t}function Ug(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Gb(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Df(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Me.workingColorSpace}var k0={clone:Dr,merge:Gn},Vb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hi=class extends vs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vb,this.fragmentShader=Wb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Dr(t.uniforms),this.uniformsGroups=Gb(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Ct().setHex(s.value);break;case"v2":this.uniforms[i].value=new kt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new U().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ge().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ee().fromArray(s.value);break;case"m4":this.uniforms[i].value=new oe().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},qc=class extends hi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},xe=class extends vs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ct(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xh,this.normalScale=new kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ys=class extends vs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=m0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Yc=class extends vs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function co(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function wc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Zs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Zc=class extends Zs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yd,endingEnd:Yd}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Zd:r=t,a=2*e-i;break;case Kd:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Zd:o=t,c=2*i-e;break;case Kd:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(i-e)/(s-e),x=p*p,g=x*p,m=-u*g+2*u*x-u*p,v=(1+u)*g+(-1.5-2*u)*x+(-.5+u)*p+1,_=(-1-f)*g+(1.5+f)*x+.5*p,y=f*g-f*x;for(let M=0;M!==a;++M)r[M]=m*o[h+M]+v*o[l+M]+_*o[c+M]+y*o[d+M];return r}},Kc=class extends Zs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-e)/(s-e),d=1-h;for(let u=0;u!==a;++u)r[u]=o[l+u]*d+o[c+u]*h;return r}},Jc=class extends Zs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},jc=class extends Zs{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(i-e)/(s-e),x=1-p;for(let g=0;g!==a;++g)r[g]=o[l+g]*x+o[c+g]*p;return r}let u=a*2,f=t-1;for(let p=0;p!==a;++p){let x=o[l+p],g=o[c+p],m=f*u+p*2,v=d[m],_=d[m+1],y=t*u+p*2,M=h[y],w=h[y+1],b=Xb(i,e,v,M,s);r[p]=U0(b,x,_,w,g)}return r}};function U0(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function $b(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Xb(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=U0(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let c=$b(r,t,e,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var ui=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=co(e,this.TimeBufferType),this.values=co(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:co(t.times,Array),values:co(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),wc(t.settings)&&(i.settings={inTangents:co(t.settings.inTangents,Array),outTangents:co(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Jc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Kc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Zc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new jc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case La:e=this.InterpolantFactoryMethodDiscrete;break;case Oc:e=this.InterpolantFactoryMethodLinear;break;case Ac:e=this.InterpolantFactoryMethodSmooth;break;case qd:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Kt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return La;case this.InterpolantFactoryMethodLinear:return Oc;case this.InterpolantFactoryMethodSmooth:return Ac;case this.InterpolantFactoryMethodBezier:return qd}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;wc(this.settings)&&(Fg(this.settings.inTangents,t),Fg(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;wc(this.settings)&&(Og(this.settings.inTangents,t),Og(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(jt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){jt("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){jt("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Wy(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){jt("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ac,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let d=a*i,u=d-i,f=d+i;for(let p=0;p!==i;++p){let x=e[d+p];if(x!==e[u+p]||x!==e[f+p]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let d=a*i,u=o*i;for(let f=0;f!==i;++f)e[u+f]=e[d+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,wc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Fg(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Og(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}ui.prototype.ValueTypeName="";ui.prototype.TimeBufferType=Float32Array;ui.prototype.ValueBufferType=Float32Array;ui.prototype.DefaultInterpolation=Oc;var Ks=class extends ui{constructor(t,e,i){super(t,e,i)}};Ks.prototype.ValueTypeName="bool";Ks.prototype.ValueBufferType=Array;Ks.prototype.DefaultInterpolation=La;Ks.prototype.InterpolantFactoryMethodLinear=void 0;Ks.prototype.InterpolantFactoryMethodSmooth=void 0;var Qc=class extends ui{constructor(t,e,i,s){super(t,e,i,s)}};Qc.prototype.ValueTypeName="color";var th=class extends ui{constructor(t,e,i,s){super(t,e,i,s)}};th.prototype.ValueTypeName="number";var eh=class extends Zs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Fe.slerpFlat(r,0,o,l-a,o,l,c);return r}},Za=class extends ui{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new eh(this.times,this.values,this.getValueSize(),t)}};Za.prototype.ValueTypeName="quaternion";Za.prototype.InterpolantFactoryMethodSmooth=void 0;var Js=class extends ui{constructor(t,e,i){super(t,e,i)}};Js.prototype.ValueTypeName="string";Js.prototype.ValueBufferType=Array;Js.prototype.DefaultInterpolation=La;Js.prototype.InterpolantFactoryMethodLinear=void 0;Js.prototype.InterpolantFactoryMethodSmooth=void 0;var nh=class extends ui{constructor(t,e,i,s){super(t,e,i,s)}};nh.prototype.ValueTypeName="vector";var ih=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let f=l[d],p=l[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},F0=new ih,sh=class{constructor(t){this.manager=t!==void 0?t:F0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};sh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ka=class extends Pn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ct(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ja=class extends Ka{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ct(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Xd=new oe,Bg=new U,zg=new U,rh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new kt(512,512),this.mapType=In,this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qs,this._frameExtents=new kt(1,1),this._viewportCount=1,this._viewports=[new Ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Bg.setFromMatrixPosition(t.matrixWorld),e.position.copy(Bg),zg.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(zg),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Xd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Xd,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===mo||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(Xd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ec=new U,Tc=new Fe,Xi=new U,ja=class extends Pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=Mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ec,Tc,Xi),Xi.x===1&&Xi.y===1&&Xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ec,Tc,Xi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Ec,Tc,Xi),Xi.x===1&&Xi.y===1&&Xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ec,Tc,Xi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Vs=new U,Hg=new kt,Gg=new kt,Xn=class extends ja{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=xo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Pa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return xo*2*Math.atan(Math.tan(Pa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Vs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Vs.x,Vs.y).multiplyScalar(-t/Vs.z),Vs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Vs.x,Vs.y).multiplyScalar(-t/Vs.z)}getViewSize(t,e){return this.getViewBounds(t,Hg,Gg),e.subVectors(Gg,Hg)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Pa*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ar=class extends ja{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},tf=class extends rh{constructor(){super(new Ar(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Qa=class extends Ka{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pn.DEFAULT_UP),this.updateMatrix(),this.target=new Pn,this.shadow=new tf}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ho=-90,uo=1,So=class extends Pn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Xn(ho,uo,t,e);s.layers=this.layers,this.add(s);let r=new Xn(ho,uo,t,e);r.layers=this.layers,this.add(r);let o=new Xn(ho,uo,t,e);o.layers=this.layers,this.add(o);let a=new Xn(ho,uo,t,e);a.layers=this.layers,this.add(a);let c=new Xn(ho,uo,t,e);c.layers=this.layers,this.add(c);let l=new Xn(ho,uo,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Mi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===mo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},oh=class extends Xn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var kf="\\[\\]\\.:\\/",qb=new RegExp("["+kf+"]","g"),Uf="[^"+kf+"]",Yb="[^"+kf.replace("\\.","")+"]",Zb=/((?:WC+[\/:])*)/.source.replace("WC",Uf),Kb=/(WCOD+)?/.source.replace("WCOD",Yb),Jb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Uf),jb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Uf),Qb=new RegExp("^"+Zb+Kb+Jb+jb+"$"),t1=["material","materials","bones","map"],ef=class{constructor(t,e,i){let s=i||Xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Xe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(qb,"")}static parseTrackName(t){let e=Qb.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);t1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Kt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;jt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Xe.Composite=ef;Xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Xe.prototype.GetterByBindingType=[Xe.prototype._getValue_direct,Xe.prototype._getValue_array,Xe.prototype._getValue_arrayElement,Xe.prototype._getValue_toArray];Xe.prototype.SetterByBindingTypeAndVersioning=[[Xe.prototype._setValue_direct,Xe.prototype._setValue_direct_setNeedsUpdate,Xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_array,Xe.prototype._setValue_array_setNeedsUpdate,Xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_arrayElement,Xe.prototype._setValue_arrayElement_setNeedsUpdate,Xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_fromArray,Xe.prototype._setValue_fromArray_setNeedsUpdate,Xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var LR=new Float32Array(1);var Vg=new oe,bs=class{constructor(t,e,i=0,s=1/0){this.ray=new Xs(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new _o,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):jt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Vg.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Vg),this}intersectObject(t,e=!0,i=[]){return nf(t,this,i,e),i.sort(Wg),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)nf(t[s],this,i,e);return i.sort(Wg),i}};function Wg(n,t){return n.distance-t.distance}function nf(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)nf(r[o],t,e,!0)}}var wo=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ve(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(ve(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var sf=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};var tl=class extends ki{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Ff(n,t,e,i){let s=e1(i);switch(e){case Sf:return n*t;case Nr:return n*t/s.components*s.byteLength;case fh:return n*t/s.components*s.byteLength;case Qs:return n*t*2/s.components*s.byteLength;case ph:return n*t*2/s.components*s.byteLength;case wf:return n*t*3/s.components*s.byteLength;case Hi:return n*t*4/s.components*s.byteLength;case mh:return n*t*4/s.components*s.byteLength;case il:case sl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case rl:case ol:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case xh:case _h:return Math.max(n,16)*Math.max(t,8)/4;case gh:case vh:return Math.max(n,8)*Math.max(t,8)/2;case yh:case bh:case Sh:case wh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Mh:case al:case Eh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Th:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ah:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Rh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Ch:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Ph:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Ih:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Lh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Nh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Dh:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case kh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Uh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Fh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Oh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Bh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case zh:case Hh:case Gh:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Vh:case Wh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case ll:case $h:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function e1(n){switch(n){case In:case _f:return{byteLength:1,components:1};case Ro:case yf:case di:return{byteLength:2,components:1};case uh:case dh:return{byteLength:2,components:4};case zi:case hh:case ti:return{byteLength:4,components:1};case bf:case Mf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function rx(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function l1(n){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,d=l.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,c,l){let h=c.array,d=c.updateRanges;if(n.bindBuffer(l,a),d.length===0)n.bufferSubData(l,0,h);else{d.sort((f,p)=>f.start-p.start);let u=0;for(let f=1;f<d.length;f++){let p=d[u],x=d[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,p=d.length;f<p;f++){let x=d[f];n.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var c1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,h1=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,u1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,d1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,f1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,p1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,m1=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,g1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,x1=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,v1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,y1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,b1=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,M1=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,S1=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,w1=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,E1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,T1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,A1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,R1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,C1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,P1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,I1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,L1=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,N1=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,D1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,k1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,U1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,F1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,O1="gl_FragColor = linearToOutputTexel( gl_FragColor );",B1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,z1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,H1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,G1=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,V1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,W1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,$1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,X1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,q1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Y1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Z1=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,K1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,J1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,j1=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Q1=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,tM=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,eM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,nM=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,iM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sM=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rM=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,oM=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,aM=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lM=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,cM=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hM=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,uM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,dM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,mM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,vM=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_M=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,yM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,MM=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,SM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wM=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,EM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,TM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,AM=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,RM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,CM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,PM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,IM=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,LM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,NM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,DM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,kM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,UM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,FM=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,OM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,BM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,HM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,GM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,VM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,WM=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,$M=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,XM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,qM=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,YM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ZM=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,KM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,JM=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,jM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,QM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,eS=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,nS=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,iS=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,sS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,rS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,oS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,aS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,lS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cS=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,uS=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pS=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,mS=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,gS=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,xS=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,vS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_S=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yS=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,bS=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,MS=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,SS=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wS=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ES=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,TS=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,AS=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,RS=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,CS=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,PS=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,IS=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,LS=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,NS=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,DS=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,kS=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,US=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,FS=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,OS=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,BS=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,zS=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,HS=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,me={alphahash_fragment:c1,alphahash_pars_fragment:h1,alphamap_fragment:u1,alphamap_pars_fragment:d1,alphatest_fragment:f1,alphatest_pars_fragment:p1,aomap_fragment:m1,aomap_pars_fragment:g1,batching_pars_vertex:x1,batching_vertex:v1,begin_vertex:_1,beginnormal_vertex:y1,bsdfs:b1,iridescence_fragment:M1,bumpmap_pars_fragment:S1,clipping_planes_fragment:w1,clipping_planes_pars_fragment:E1,clipping_planes_pars_vertex:T1,clipping_planes_vertex:A1,color_fragment:R1,color_pars_fragment:C1,color_pars_vertex:P1,color_vertex:I1,common:L1,defaultnormal_vertex:N1,displacementmap_pars_vertex:D1,displacementmap_vertex:k1,emissivemap_fragment:U1,emissivemap_pars_fragment:F1,colorspace_fragment:O1,colorspace_pars_fragment:B1,envmap_fragment:z1,envmap_common_pars_fragment:H1,envmap_pars_fragment:G1,envmap_pars_vertex:V1,envmap_physical_pars_fragment:tM,envmap_vertex:W1,fog_vertex:$1,fog_pars_vertex:X1,fog_fragment:q1,fog_pars_fragment:Y1,gradientmap_pars_fragment:Z1,lightmap_pars_fragment:K1,lights_lambert_fragment:J1,lights_lambert_pars_fragment:j1,lights_pars_begin:Q1,lights_toon_fragment:eM,lights_toon_pars_fragment:nM,lights_phong_fragment:iM,lights_phong_pars_fragment:sM,lights_physical_fragment:rM,lights_physical_pars_fragment:oM,lights_fragment_begin:aM,lights_fragment_maps:lM,lights_fragment_end:cM,lightprobes_pars_fragment:hM,logdepthbuf_fragment:uM,logdepthbuf_pars_fragment:dM,logdepthbuf_pars_vertex:fM,logdepthbuf_vertex:pM,map_fragment:mM,map_pars_fragment:gM,map_particle_fragment:xM,map_particle_pars_fragment:vM,metalnessmap_fragment:_M,metalnessmap_pars_fragment:yM,morphinstance_vertex:bM,morphcolor_vertex:MM,morphnormal_vertex:SM,morphtarget_pars_vertex:wM,morphtarget_vertex:EM,normal_fragment_begin:TM,normal_fragment_maps:AM,normal_pars_fragment:RM,normal_pars_vertex:CM,normal_vertex:PM,normalmap_pars_fragment:IM,clearcoat_normal_fragment_begin:LM,clearcoat_normal_fragment_maps:NM,clearcoat_pars_fragment:DM,iridescence_pars_fragment:kM,opaque_fragment:UM,packing:FM,premultiplied_alpha_fragment:OM,project_vertex:BM,dithering_fragment:zM,dithering_pars_fragment:HM,roughnessmap_fragment:GM,roughnessmap_pars_fragment:VM,shadowmap_pars_fragment:WM,shadowmap_pars_vertex:$M,shadowmap_vertex:XM,shadowmask_pars_fragment:qM,skinbase_vertex:YM,skinning_pars_vertex:ZM,skinning_vertex:KM,skinnormal_vertex:JM,specularmap_fragment:jM,specularmap_pars_fragment:QM,tonemapping_fragment:tS,tonemapping_pars_fragment:eS,transmission_fragment:nS,transmission_pars_fragment:iS,uv_pars_fragment:sS,uv_pars_vertex:rS,uv_vertex:oS,worldpos_vertex:aS,background_vert:lS,background_frag:cS,backgroundCube_vert:hS,backgroundCube_frag:uS,cube_vert:dS,cube_frag:fS,depth_vert:pS,depth_frag:mS,distance_vert:gS,distance_frag:xS,equirect_vert:vS,equirect_frag:_S,linedashed_vert:yS,linedashed_frag:bS,meshbasic_vert:MS,meshbasic_frag:SS,meshlambert_vert:wS,meshlambert_frag:ES,meshmatcap_vert:TS,meshmatcap_frag:AS,meshnormal_vert:RS,meshnormal_frag:CS,meshphong_vert:PS,meshphong_frag:IS,meshphysical_vert:LS,meshphysical_frag:NS,meshtoon_vert:DS,meshtoon_frag:kS,points_vert:US,points_frag:FS,shadow_vert:OS,shadow_frag:BS,sprite_vert:zS,sprite_frag:HS},It={common:{diffuse:{value:new Ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new Ct(16777215)},opacity:{value:1},center:{value:new kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},is={basic:{uniforms:Gn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:me.meshbasic_vert,fragmentShader:me.meshbasic_frag},lambert:{uniforms:Gn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Ct(0)},envMapIntensity:{value:1}}]),vertexShader:me.meshlambert_vert,fragmentShader:me.meshlambert_frag},phong:{uniforms:Gn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Ct(0)},specular:{value:new Ct(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:me.meshphong_vert,fragmentShader:me.meshphong_frag},standard:{uniforms:Gn([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new Ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag},toon:{uniforms:Gn([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new Ct(0)}}]),vertexShader:me.meshtoon_vert,fragmentShader:me.meshtoon_frag},matcap:{uniforms:Gn([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:me.meshmatcap_vert,fragmentShader:me.meshmatcap_frag},points:{uniforms:Gn([It.points,It.fog]),vertexShader:me.points_vert,fragmentShader:me.points_frag},dashed:{uniforms:Gn([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:me.linedashed_vert,fragmentShader:me.linedashed_frag},depth:{uniforms:Gn([It.common,It.displacementmap]),vertexShader:me.depth_vert,fragmentShader:me.depth_frag},normal:{uniforms:Gn([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:me.meshnormal_vert,fragmentShader:me.meshnormal_frag},sprite:{uniforms:Gn([It.sprite,It.fog]),vertexShader:me.sprite_vert,fragmentShader:me.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:me.background_vert,fragmentShader:me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:me.backgroundCube_vert,fragmentShader:me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:me.cube_vert,fragmentShader:me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:me.equirect_vert,fragmentShader:me.equirect_frag},distance:{uniforms:Gn([It.common,It.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:me.distance_vert,fragmentShader:me.distance_frag},shadow:{uniforms:Gn([It.lights,It.fog,{color:{value:new Ct(0)},opacity:{value:1}}]),vertexShader:me.shadow_vert,fragmentShader:me.shadow_frag}};is.physical={uniforms:Gn([is.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ee},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new Ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new Ct(0)},specularColor:{value:new Ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag};var qh={r:0,b:0,g:0},GS=new oe,ox=new ee;ox.set(-1,0,0,0,1,0,0,0,1);function VS(n,t,e,i,s,r){let o=new Ct(0),a=s===!0?0:1,c,l,h=null,d=0,u=null;function f(v){let _=v.isScene===!0?v.background:null;if(_&&_.isTexture){let y=v.backgroundBlurriness>0;_=t.get(_,y)}return _}function p(v){let _=!1,y=f(v);y===null?g(o,a):y&&y.isColor&&(g(y,1),_=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||_)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(v,_){let y=f(_);y&&y.isCubeTexture?(l===void 0&&(l=new ce(new Oi(1,1,1),new hi({name:"BackgroundCubeMaterial",uniforms:Dr(is.backgroundCube.uniforms),vertexShader:is.backgroundCube.vertexShader,fragmentShader:is.backgroundCube.fragmentShader,side:Kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(M,w,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(GS.makeRotationFromEuler(_.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ox),l.material.toneMapped=Me.getTransfer(y.colorSpace)!==Ie,(h!==y||d!==y.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=y,d=y.version,u=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new ce(new ji(2,2),new hi({name:"BackgroundMaterial",uniforms:Dr(is.background.uniforms),vertexShader:is.background.vertexShader,fragmentShader:is.background.fragmentShader,side:js,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=Me.getTransfer(y.colorSpace)!==Ie,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||d!==y.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=y,d=y.version,u=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function g(v,_){v.getRGB(qh,Df(n)),e.buffers.color.setClear(qh.r,qh.g,qh.b,_,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,_=1){o.set(v),a=_,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,g(o,a)},render:p,addToRenderList:x,dispose:m}}function WS(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(I,C,B,N,$){let W=!1,P=d(I,N,B,C);r!==P&&(r=P,l(r.object)),W=f(I,N,B,$),W&&p(I,N,B,$),$!==null&&t.update($,n.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,y(I,C,B,N),$!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get($).buffer))}function c(){return n.createVertexArray()}function l(I){return n.bindVertexArray(I)}function h(I){return n.deleteVertexArray(I)}function d(I,C,B,N){let $=N.wireframe===!0,W=i[C.id];W===void 0&&(W={},i[C.id]=W);let P=I.isInstancedMesh===!0?I.id:0,q=W[P];q===void 0&&(q={},W[P]=q);let G=q[B.id];G===void 0&&(G={},q[B.id]=G);let X=G[$];return X===void 0&&(X=u(c()),G[$]=X),X}function u(I){let C=[],B=[],N=[];for(let $=0;$<e;$++)C[$]=0,B[$]=0,N[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:B,attributeDivisors:N,object:I,attributes:{},index:null}}function f(I,C,B,N){let $=r.attributes,W=C.attributes,P=0,q=B.getAttributes();for(let G in q)if(q[G].location>=0){let Z=$[G],F=W[G];if(F===void 0&&(G==="instanceMatrix"&&I.instanceMatrix&&(F=I.instanceMatrix),G==="instanceColor"&&I.instanceColor&&(F=I.instanceColor)),Z===void 0||Z.attribute!==F||F&&Z.data!==F.data)return!0;P++}return r.attributesNum!==P||r.index!==N}function p(I,C,B,N){let $={},W=C.attributes,P=0,q=B.getAttributes();for(let G in q)if(q[G].location>=0){let Z=W[G];Z===void 0&&(G==="instanceMatrix"&&I.instanceMatrix&&(Z=I.instanceMatrix),G==="instanceColor"&&I.instanceColor&&(Z=I.instanceColor));let F={};F.attribute=Z,Z&&Z.data&&(F.data=Z.data),$[G]=F,P++}r.attributes=$,r.attributesNum=P,r.index=N}function x(){let I=r.newAttributes;for(let C=0,B=I.length;C<B;C++)I[C]=0}function g(I){m(I,0)}function m(I,C){let B=r.newAttributes,N=r.enabledAttributes,$=r.attributeDivisors;B[I]=1,N[I]===0&&(n.enableVertexAttribArray(I),N[I]=1),$[I]!==C&&(n.vertexAttribDivisor(I,C),$[I]=C)}function v(){let I=r.newAttributes,C=r.enabledAttributes;for(let B=0,N=C.length;B<N;B++)C[B]!==I[B]&&(n.disableVertexAttribArray(B),C[B]=0)}function _(I,C,B,N,$,W,P){P===!0?n.vertexAttribIPointer(I,C,B,$,W):n.vertexAttribPointer(I,C,B,N,$,W)}function y(I,C,B,N){x();let $=N.attributes,W=B.getAttributes(),P=C.defaultAttributeValues;for(let q in W){let G=W[q];if(G.location>=0){let X=$[q];if(X===void 0&&(q==="instanceMatrix"&&I.instanceMatrix&&(X=I.instanceMatrix),q==="instanceColor"&&I.instanceColor&&(X=I.instanceColor)),X!==void 0){let Z=X.normalized,F=X.itemSize,nt=t.get(X);if(nt===void 0)continue;let z=nt.buffer,et=nt.type,rt=nt.bytesPerElement,lt=et===n.INT||et===n.UNSIGNED_INT||X.gpuType===hh;if(X.isInterleavedBufferAttribute){let k=X.data,J=k.isInterleavedBuffer===!0?k.stride:k.itemSize,ut=X.offset;if(k.isInstancedInterleavedBuffer||k.isInstancedBufferAttribute){for(let Q=0;Q<G.locationSize;Q++)m(G.location+Q,k.meshPerAttribute);I.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let Q=0;Q<G.locationSize;Q++)g(G.location+Q);n.bindBuffer(n.ARRAY_BUFFER,z);for(let Q=0;Q<G.locationSize;Q++)_(G.location+Q,F/G.locationSize,et,Z,J*rt,(ut+F/G.locationSize*Q)*rt,lt)}else{if(X.isInstancedBufferAttribute){for(let k=0;k<G.locationSize;k++)m(G.location+k,X.meshPerAttribute);I.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let k=0;k<G.locationSize;k++)g(G.location+k);n.bindBuffer(n.ARRAY_BUFFER,z);for(let k=0;k<G.locationSize;k++)_(G.location+k,F/G.locationSize,et,Z,F*rt,F/G.locationSize*k*rt,lt)}}else if(P!==void 0){let Z=P[q];if(Z!==void 0)switch(Z.length){case 2:n.vertexAttrib2fv(G.location,Z);break;case 3:n.vertexAttrib3fv(G.location,Z);break;case 4:n.vertexAttrib4fv(G.location,Z);break;default:n.vertexAttrib1fv(G.location,Z)}}}}v()}function M(){R();for(let I in i){let C=i[I];for(let B in C){let N=C[B];for(let $ in N){let W=N[$];for(let P in W)h(W[P].object),delete W[P];delete N[$]}}delete i[I]}}function w(I){if(i[I.id]===void 0)return;let C=i[I.id];for(let B in C){let N=C[B];for(let $ in N){let W=N[$];for(let P in W)h(W[P].object),delete W[P];delete N[$]}}delete i[I.id]}function b(I){for(let C in i){let B=i[C];for(let N in B){let $=B[N];if($[I.id]===void 0)continue;let W=$[I.id];for(let P in W)h(W[P].object),delete W[P];delete $[I.id]}}}function S(I){for(let C in i){let B=i[C],N=I.isInstancedMesh===!0?I.id:0,$=B[N];if($!==void 0){for(let W in $){let P=$[W];for(let q in P)h(P[q].object),delete P[q];delete $[W]}delete B[N],Object.keys(B).length===0&&delete i[C]}}}function R(){A(),o=!0,r!==s&&(r=s,l(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:A,dispose:M,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:b,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function $S(n,t,e){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),e.update(l,i,1)}function o(c,l,h){h!==0&&(n.drawArraysInstanced(i,c,l,h),e.update(l,i,h))}function a(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let u=0;for(let f=0;f<h;f++)u+=l[f];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function XS(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let b=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(b){return!(b!==Hi&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){let S=b===di&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==In&&b!==ti&&!S&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(b){if(b==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Kt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Kt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:y,maxSamples:M,samples:w}}function qS(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Cn,a=new ee,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,m=n.get(d);if(!s||p===null||p.length===0||r&&!g)r?h(null):l();else{let v=r?0:i,_=v*4,y=m.clippingState||null;c.value=y,y=h(p,u,_,f);for(let M=0;M!==_;++M)y[M]=e[M];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,f,p){let x=d!==null?d.length:0,g=null;if(x!==0){if(g=c.value,p!==!0||g===null){let m=f+x*4,v=u.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,y=f;_!==x;++_,y+=4)o.copy(d[_]).applyMatrix4(v,a),o.normal.toArray(g,y),g[y+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}var ul=class extends Zn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Ga(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Oi(5,5,5),r=new hi({name:"CubemapFromEquirect",uniforms:Dr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Kn,blending:Cr});r.uniforms.tEquirect.value=e;let o=new ce(s,r),a=e.minFilter;return e.minFilter===Ms&&(e.minFilter=qn),new So(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},O0=256,YS=3,ZS=20,ax=256,lx=16,KS=3,JS=new U,jS=new Ct,Io=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new So(1,10,null),this._boxMesh=new ce(new Oi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=JS}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,u=c.autoClearColor,f=c.autoClearDepth,p=c.autoClearStencil,x=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(t.background=c.getClearColor(jS));let g=new So(i,s,h);return g.position.copy(a),g.update(c,t),c.autoClear=d,c.autoClearColor=u,c.autoClearDepth=f,c.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=H0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=z0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(O0,Lf(t))}_fromTexture(t,e){t.mapping===Ir||t.mapping===Ao?this._setSize(t.image.length===0?O0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=B0(t,!1,!1),i=Math.log2(t)-YS;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=B0(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Ir||t.mapping===Ao?(this._cubemapMaterial===null&&(this._cubemapMaterial=H0()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=z0()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=QS(),this._integrationMaterial=tw());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/lx);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-KS)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(ax*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=ew());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function B0(n,t,e){return new ul(n,{minFilter:Ms,generateMipmaps:t,type:di,colorSpace:Na,depthBuffer:e})}function dl(n,t,e){return new hi({name:n,uniforms:t,vertexShader:me.cube_vert,fragmentShader:e,side:Kn,blending:Cr,depthTest:!1,depthWrite:!1})}function QS(){return dl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ax}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function tw(){return dl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:lx}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ew(){return dl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ZS}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function z0(){return dl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function H0(){return dl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function nw(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===ah||f===lh)if(t.has(u)){let p=t.get(u).texture;return a(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let x=new ul(p.height);return x.fromEquirectangularTexture(n,u),t.set(u,x),u.addEventListener("dispose",l),a(x.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===ah||f===lh,x=f===Ir||f===Ao;if(p||x){let g=e.get(u),m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new Io(n)),g=p?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let v=u.image;return p&&v&&v.height>0||x&&v&&c(v)?(i===null&&(i=new Io(n)),g=p?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function a(u,f){return f===ah?u.mapping=Ir:f===lh&&(u.mapping=Ao),u}function c(u){let f=0,p=6;for(let x=0;x<p;x++)u[x]!==void 0&&f++;return f===p}function l(u){let f=u.target;f.removeEventListener("dispose",l);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function iw(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Ca("WebGLRenderer: "+i+" extension not supported."),s}}}function sw(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){c(p.target)}function c(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function l(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let g in x)t.update(x[g],n.ARRAY_BUFFER)}function d(p){let x=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let v=x!==null?x.array.length:g.array.length/3-1,_=g.count>=65535?Ba:Oa,y=new _(Math.ceil(v/3)*6,1),M=y.array;if(x!==null){let b=x.array;m=x.version;for(let S=0,R=0;S<v;S+=3){let A=b[S+0],I=b[S+1],C=b[S+2];M[R++]=A,M[R++]=I,M[R++]=I,M[R++]=C,M[R++]=C,M[R++]=A}}else{m=g.version;for(let b=0,S=0;b<v;b+=3){let R=b+0,A=b+1,I=b+2;M[S++]=R,M[S++]=A,M[S++]=A,M[S++]=I,M[S++]=I,M[S++]=R}}y.version=m;let w=r.get(p);w&&t.remove(w),r.set(p,y)}function u(p){let x=r.get(p);if(x){let g=p.index;g!==null&&x.version<g.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in s){let x=s[p].deref();x!==void 0&&c(x)}}return{get:l,update:h,getWireframeAttribute:u,dispose:f}}function rw(n,t,e){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,u){n.drawElements(i,u,r,d*o),e.update(u,i,1)}function l(d,u,f){f!==0&&(n.drawElementsInstanced(i,u,r,d*o,f),e.update(u,i,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,f);let x=0;for(let g=0;g<f;g++)x+=u[g];e.update(x,i,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function ow(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:jt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function aw(n,t,e){let i=new WeakMap,s=new Ge;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==d){let R=function(){b.dispose(),i.delete(a),a.removeEventListener("dispose",R)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],_=0;f===!0&&(_=1),p===!0&&(_=2),x===!0&&(_=3);let y=a.attributes.position.count*_,M=1;y>t.maxTextureSize&&(M=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let w=new Float32Array(y*M*4*d),b=new Ua(w,y,M,d);b.type=ti,b.needsUpdate=!0;let S=_*4;for(let A=0;A<d;A++){let I=g[A],C=m[A],B=v[A],N=y*M*4*A;for(let $=0;$<I.count;$++){let W=$*S;f===!0&&(s.fromBufferAttribute(I,$),w[N+W+0]=s.x,w[N+W+1]=s.y,w[N+W+2]=s.z,w[N+W+3]=0),p===!0&&(s.fromBufferAttribute(C,$),w[N+W+4]=s.x,w[N+W+5]=s.y,w[N+W+6]=s.z,w[N+W+7]=0),x===!0&&(s.fromBufferAttribute(B,$),w[N+W+8]=s.x,w[N+W+9]=s.y,w[N+W+10]=s.z,w[N+W+11]=B.itemSize===4?s.w:1)}}u={count:d,texture:b,size:new kt(y,M)},i.set(a,u),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let p=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",p),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function lw(n,t,e,i,s){let r=new WeakMap;function o(l){let h=s.render.frame,d=l.geometry,u=t.get(l,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var cw={[df]:"LINEAR_TONE_MAPPING",[ff]:"REINHARD_TONE_MAPPING",[pf]:"CINEON_TONE_MAPPING",[mf]:"ACES_FILMIC_TONE_MAPPING",[xf]:"AGX_TONE_MAPPING",[el]:"NEUTRAL_TONE_MAPPING",[gf]:"CUSTOM_TONE_MAPPING"};function hw(n,t,e,i,s,r){let o=new Zn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new Ke;h.setAttribute("position",new ae([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ae([0,2,0,0,2,0],2));let d=new qc({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new ce(h,d),f=new Ar(-1,1,1,-1,0,1),p=null,x=null,g=!1,m,v=null,_=[],y=!1;this.setSize=function(M,w){o.setSize(M,w),a!==null&&a.setSize(M,w),c!==null&&c.setSize(M,w);for(let b=0;b<_.length;b++){let S=_[b];S.setSize&&S.setSize(M,w)}},this.setEffects=function(M){_=M,y=_.length>0&&_[0].isRenderPass===!0;let w=o.width,b=o.height;_.length>0&&a===null&&(a=new Zn(w,b,{type:di,depthBuffer:!1,stencilBuffer:!1}),c=new Zn(w,b,{type:di,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&_.some(R=>R.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&l===null&&(l=new Fi(w,b),r===!0&&(l.format=Ss,l.type=Lr)),o.dispose(),o.depthTexture=S?l:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let R=0;R<_.length;R++){let A=_[R];A.setSize&&A.setSize(w,b),S&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(l)}},this.begin=function(M,w){if(g||M.toneMapping===ts&&_.length===0)return!1;if(v=w,w!==null){let b=w.width,S=w.height;(o.width!==b||o.height!==S)&&this.setSize(b,S)}return y===!1&&M.setRenderTarget(o),m=M.toneMapping,M.toneMapping=ts,!0},this.hasRenderPass=function(){return y},this.end=function(M,w){M.toneMapping=m,g=!0;let b=o,S=a;for(let R=0;R<_.length;R++){let A=_[R];A.enabled!==!1&&(A.render(M,S,b,w),A.needsSwap!==!1&&(b=S,S=S===a?c:a))}if(p!==M.outputColorSpace||x!==M.toneMapping){p=M.outputColorSpace,x=M.toneMapping,d.defines={},Me.getTransfer(p)===Ie&&(d.defines.SRGB_TRANSFER="");let R=cw[x];R&&(d.defines[R]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=b.texture,M.setRenderTarget(v),M.render(u,f),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var cx=new Yn,hx=new Fi(1,1),ux=new Va(1),dx=new Ua,fx=new Hc,px=new Ga,G0=[],V0=[],W0=new Float32Array(16),$0=new Float32Array(9),X0=new Float32Array(4);function Lo(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=G0[s];if(r===void 0&&(r=new Float32Array(s),G0[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function dn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function fn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Kh(n,t){let e=V0[t];e===void 0&&(e=new Int32Array(t),V0[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function uw(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function dw(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;n.uniform2fv(this.addr,t),fn(e,t)}}function fw(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(dn(e,t))return;n.uniform3fv(this.addr,t),fn(e,t)}}function pw(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;n.uniform4fv(this.addr,t),fn(e,t)}}function mw(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(dn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),fn(e,t)}else{if(dn(e,i))return;X0.set(i),n.uniformMatrix2fv(this.addr,!1,X0),fn(e,i)}}function gw(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(dn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),fn(e,t)}else{if(dn(e,i))return;$0.set(i),n.uniformMatrix3fv(this.addr,!1,$0),fn(e,i)}}function xw(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(dn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),fn(e,t)}else{if(dn(e,i))return;W0.set(i),n.uniformMatrix4fv(this.addr,!1,W0),fn(e,i)}}function vw(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function _w(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;n.uniform2iv(this.addr,t),fn(e,t)}}function yw(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(dn(e,t))return;n.uniform3iv(this.addr,t),fn(e,t)}}function bw(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;n.uniform4iv(this.addr,t),fn(e,t)}}function Mw(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Sw(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;n.uniform2uiv(this.addr,t),fn(e,t)}}function ww(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(dn(e,t))return;n.uniform3uiv(this.addr,t),fn(e,t)}}function Ew(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;n.uniform4uiv(this.addr,t),fn(e,t)}}function Jh(n){return n.version===0&&(n.compareFunction=Af,n.needsUpdate=!0),n}function Tw(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Jh(hx):r=cx,e.setTexture2D(t||r,s)}function Aw(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||fx,s)}function Rw(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Jh(ux):r=px,e.setTextureCube(t||r,s)}function Cw(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||dx,s)}function Pw(n){switch(n){case 5126:return uw;case 35664:return dw;case 35665:return fw;case 35666:return pw;case 35674:return mw;case 35675:return gw;case 35676:return xw;case 5124:case 35670:return vw;case 35667:case 35671:return _w;case 35668:case 35672:return yw;case 35669:case 35673:return bw;case 5125:return Mw;case 36294:return Sw;case 36295:return ww;case 36296:return Ew;case 35678:case 36198:case 36298:case 36306:case 35682:return Tw;case 35679:case 36299:case 36307:return Aw;case 35680:case 36300:case 36308:case 36293:return Rw;case 36289:case 36303:case 36311:case 36292:return Cw}}function Iw(n,t){n.uniform1fv(this.addr,t)}function Lw(n,t){let e=Lo(t,this.size,2);n.uniform2fv(this.addr,e)}function Nw(n,t){let e=Lo(t,this.size,3);n.uniform3fv(this.addr,e)}function Dw(n,t){let e=Lo(t,this.size,4);n.uniform4fv(this.addr,e)}function kw(n,t){let e=Lo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Uw(n,t){let e=Lo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Fw(n,t){let e=Lo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Ow(n,t){n.uniform1iv(this.addr,t)}function Bw(n,t){n.uniform2iv(this.addr,t)}function zw(n,t){n.uniform3iv(this.addr,t)}function Hw(n,t){n.uniform4iv(this.addr,t)}function Gw(n,t){n.uniform1uiv(this.addr,t)}function Vw(n,t){n.uniform2uiv(this.addr,t)}function Ww(n,t){n.uniform3uiv(this.addr,t)}function $w(n,t){n.uniform4uiv(this.addr,t)}function Xw(n,t,e){let i=this.cache,s=t.length,r=Kh(e,s);dn(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Jh(hx):o=cx;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function qw(n,t,e){let i=this.cache,s=t.length,r=Kh(e,s);dn(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||fx,r[o])}function Yw(n,t,e){let i=this.cache,s=t.length,r=Kh(e,s);dn(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Jh(ux):o=px;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Zw(n,t,e){let i=this.cache,s=t.length,r=Kh(e,s);dn(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||dx,r[o])}function Kw(n){switch(n){case 5126:return Iw;case 35664:return Lw;case 35665:return Nw;case 35666:return Dw;case 35674:return kw;case 35675:return Uw;case 35676:return Fw;case 5124:case 35670:return Ow;case 35667:case 35671:return Bw;case 35668:case 35672:return zw;case 35669:case 35673:return Hw;case 5125:return Gw;case 36294:return Vw;case 36295:return Ww;case 36296:return $w;case 35678:case 36198:case 36298:case 36306:case 35682:return Xw;case 35679:case 36299:case 36307:return qw;case 35680:case 36300:case 36308:case 36293:return Yw;case 36289:case 36303:case 36311:case 36292:return Zw}}var zf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Pw(e.type)}},Hf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Kw(e.type)}},Gf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Of=/(\w+)(\])?(\[|\.)?/g;function q0(n,t){n.seq.push(t),n.map[t.id]=t}function Jw(n,t,e){let i=n.name,s=i.length;for(Of.lastIndex=0;;){let r=Of.exec(i),o=Of.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){q0(e,l===void 0?new zf(a,n,t):new Hf(a,n,t));break}else{let d=e.map[a];d===void 0&&(d=new Gf(a),q0(e,d)),e=d}}}var Po=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);Jw(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Y0(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var jw=37297,Qw=0;function tE(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Z0=new ee;function eE(n){Me._getMatrix(Z0,Me.workingColorSpace,n);let t=`mat3( ${Z0.elements.map(e=>e.toFixed(4))} )`;switch(Me.getTransfer(n)){case Da:return[t,"LinearTransferOETF"];case Ie:return[t,"sRGBTransferOETF"];default:return Kt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function K0(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+tE(n.getShaderSource(t),a)}else return r}function nE(n,t){let e=eE(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var iE={[df]:"Linear",[ff]:"Reinhard",[pf]:"Cineon",[mf]:"ACESFilmic",[xf]:"AgX",[el]:"Neutral",[gf]:"Custom"};function sE(n,t){let e=iE[t];return e===void 0?(Kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Yh=new U;function rE(){Me.getLuminanceCoefficients(Yh);let n=Yh.x.toFixed(4),t=Yh.y.toFixed(4),e=Yh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function oE(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(hl).join(`
`)}function aE(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function lE(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function hl(n){return n!==""}function J0(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function j0(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var cE=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vf(n){return n.replace(cE,hE)}function hE(n,t){let e=me[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Vf(e)}var uE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Q0(n){return n.replace(uE,dE)}function dE(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function tx(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var fE={[Rr]:"SHADOWMAP_TYPE_PCF",[Eo]:"SHADOWMAP_TYPE_VSM"};function pE(n){return fE[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var mE={[Ao]:"ENVMAP_MODE_REFRACTION"};function gE(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":mE[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var xE={[uf]:"ENVMAP_BLENDING_MULTIPLY",[d0]:"ENVMAP_BLENDING_MIX",[f0]:"ENVMAP_BLENDING_ADD"};function vE(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":xE[n.combine]||"ENVMAP_BLENDING_NONE"}function _E(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=pE(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=gE(e),d=vE(e),u=oE(e),f=aE(r),p=s.createProgram(),x,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(hl).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(hl).join(`
`),g.length>0&&(g+=`
`)):(x=[tx(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(hl).join(`
`),g=[tx(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ts?"#define TONE_MAPPING":"",e.toneMapping!==ts?me.tonemapping_pars_fragment:"",e.toneMapping!==ts?sE("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",me.colorspace_pars_fragment,nE("linearToOutputTexel",e.outputColorSpace),rE(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(hl).join(`
`)),o=Vf(o),o=J0(o,e),o=j0(o,e),a=Vf(a),a=J0(a,e),a=j0(a,e),o=Q0(o),a=Q0(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===Cf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Cf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=m+x+o,_=m+g+a,y=Y0(s,s.VERTEX_SHADER,v),M=Y0(s,s.FRAGMENT_SHADER,_);s.attachShader(p,y),s.attachShader(p,M),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(A){if(n.debug.checkShaderErrors){let I=s.getProgramInfoLog(p)||"",C=s.getShaderInfoLog(y)||"",B=s.getShaderInfoLog(M)||"",N=I.trim(),$=C.trim(),W=B.trim(),P=!0,q=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(P=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,y,M);else{let G=K0(s,y,"vertex"),X=K0(s,M,"fragment");jt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+N+`
`+G+`
`+X)}else N!==""?Kt("WebGLProgram: Program Info Log:",N):($===""||W==="")&&(q=!1);q&&(A.diagnostics={runnable:P,programLog:N,vertexShader:{log:$,prefix:x},fragmentShader:{log:W,prefix:g}})}s.deleteShader(y),s.deleteShader(M),b=new Po(s,p),S=lE(s,p)}let b;this.getUniforms=function(){return b===void 0&&w(this),b};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(p,jw)),R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Qw++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=M,this}var yE=0,Wf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new $f(t),e.set(t,i)),i}},$f=class{constructor(t){this.id=yE++,this.code=t,this.usedTimes=0}};function bE(n){return n===Qs||n===al||n===ll}function ME(n,t,e,i,s,r){let o=new _o,a=new Wf,c=new Set,l=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(b){return c.add(b),b===0?"uv":`uv${b}`}function p(b,S,R,A,I,C){let B=A.fog,N=I.geometry,$=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?A.environment:null,W=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,P=t.get(b.envMap||$,W),q=u[b.type],G=i.precision;b.precision!==null&&(G=i.getMaxPrecision(b.precision),G!==b.precision&&Kt("WebGLProgram.getParameters:",b.precision,"not supported, using",G,"instead."));let X=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,Z=X!==void 0?X.length:0,F=0;N.morphAttributes.position!==void 0&&(F=1),N.morphAttributes.normal!==void 0&&(F=2),N.morphAttributes.color!==void 0&&(F=3);let nt,z,et,rt;if(q){let Pt=is[q];nt=Pt.vertexShader,z=Pt.fragmentShader}else{nt=b.vertexShader,z=b.fragmentShader;let Pt=a.getVertexShaderStage(b),De=a.getFragmentShaderStage(b);a.update(b,Pt,De),et=Pt.id,rt=De.id}let lt=n.getRenderTarget(),k=n.state.buffers.depth.getReversed(),J=I.isInstancedMesh===!0,ut=I.isBatchedMesh===!0,Q=!!b.map,ft=!!b.matcap,Ot=!!P,Rt=Ot&&P.isPMREMTexture===!0,mt=!!b.aoMap,Lt=!!b.lightMap,At=!!b.bumpMap&&b.wireframe===!1,Ut=!!b.normalMap,le=!!b.displacementMap,Dt=!!b.emissiveMap,Gt=!!b.metalnessMap,te=!!b.roughnessMap,Qt=b.anisotropy>0,H=b.clearcoat>0,de=b.diffuseRoughness>0,Jt=b.dispersion>0,ge=b.retroreflectivity>0,Mt=b.iridescence>0,Ne=b.sheen>0,Vt=b.transmission>0,Xt=Qt&&!!b.anisotropyMap,L=H&&!!b.clearcoatMap,E=H&&!!b.clearcoatNormalMap,Y=H&&!!b.clearcoatRoughnessMap,dt=de&&!!b.diffuseRoughnessMap,ct=Mt&&!!b.iridescenceMap,yt=Mt&&!!b.iridescenceThicknessMap,_t=Ne&&!!b.sheenColorMap,at=Ne&&!!b.sheenRoughnessMap,it=!!b.specularMap,bt=!!b.specularColorMap,O=!!b.specularIntensityMap,ht=Vt&&!!b.transmissionMap,st=Vt&&!!b.thicknessMap,wt=!!b.gradientMap,vt=!!b.alphaMap,St=b.alphaTest>0,Wt=!!b.alphaHash,pe=!!b.extensions,gt=ts;b.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(gt=n.toneMapping);let Yt=Rt?P.isCompressedCubeTexture?P.image[0].mipmaps:P.mipmaps:null,fe={shaderID:q,shaderType:b.type,shaderName:b.name,vertexShader:nt,fragmentShader:z,defines:b.defines,customVertexShaderID:et,customFragmentShaderID:rt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:G,batching:ut,batchingColor:ut&&I._colorsTexture!==null,instancing:J,instancingColor:J&&I.instanceColor!==null,instancingMorph:J&&I.morphTexture!==null,outputColorSpace:lt===null?n.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:Me.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:Q,matcap:ft,envMap:Ot,envMapMode:Ot&&P.mapping,envMapPMREM:Rt,envMapMaxLod:Rt?Yt.length-1:null,envMapSize:Rt?Yt[0].width:null,aoMap:mt,lightMap:Lt,bumpMap:At,normalMap:Ut,displacementMap:le,emissiveMap:Dt,normalMapObjectSpace:Ut&&b.normalMapType===g0,normalMapTangentSpace:Ut&&b.normalMapType===Xh,packedNormalMap:Ut&&b.normalMapType===Xh&&bE(b.normalMap.format),metalnessMap:Gt,roughnessMap:te,anisotropy:Qt,anisotropyMap:Xt,clearcoat:H,clearcoatMap:L,clearcoatNormalMap:E,clearcoatRoughnessMap:Y,diffuseRoughness:de,diffuseRoughnessMap:dt,dispersion:Jt,retroreflection:ge,iridescence:Mt,iridescenceMap:ct,iridescenceThicknessMap:yt,sheen:Ne,sheenColorMap:_t,sheenRoughnessMap:at,specularMap:it,specularColorMap:bt,specularIntensityMap:O,transmission:Vt,transmissionMap:ht,thicknessMap:st,gradientMap:wt,opaque:b.transparent===!1&&b.blending===To&&b.alphaToCoverage===!1,alphaMap:vt,alphaTest:St,alphaHash:Wt,combine:b.combine,mapUv:Q&&f(b.map.channel),aoMapUv:mt&&f(b.aoMap.channel),lightMapUv:Lt&&f(b.lightMap.channel),bumpMapUv:At&&f(b.bumpMap.channel),normalMapUv:Ut&&f(b.normalMap.channel),displacementMapUv:le&&f(b.displacementMap.channel),emissiveMapUv:Dt&&f(b.emissiveMap.channel),metalnessMapUv:Gt&&f(b.metalnessMap.channel),roughnessMapUv:te&&f(b.roughnessMap.channel),anisotropyMapUv:Xt&&f(b.anisotropyMap.channel),clearcoatMapUv:L&&f(b.clearcoatMap.channel),clearcoatNormalMapUv:E&&f(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&f(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:dt&&f(b.diffuseRoughnessMap.channel),iridescenceMapUv:ct&&f(b.iridescenceMap.channel),iridescenceThicknessMapUv:yt&&f(b.iridescenceThicknessMap.channel),sheenColorMapUv:_t&&f(b.sheenColorMap.channel),sheenRoughnessMapUv:at&&f(b.sheenRoughnessMap.channel),specularMapUv:it&&f(b.specularMap.channel),specularColorMapUv:bt&&f(b.specularColorMap.channel),specularIntensityMapUv:O&&f(b.specularIntensityMap.channel),transmissionMapUv:ht&&f(b.transmissionMap.channel),thicknessMapUv:st&&f(b.thicknessMap.channel),alphaMapUv:vt&&f(b.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Ut||Qt),vertexNormals:!!N.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!N.attributes.uv&&(Q||vt),fog:!!B,useFog:b.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||N.attributes.normal===void 0&&Ut===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:k,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:F,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:C.filter(Pt=>Pt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:gt,decodeVideoTexture:Q&&b.map.isVideoTexture===!0&&Me.getTransfer(b.map.colorSpace)===Ie,decodeVideoTextureEmissive:Dt&&b.emissiveMap.isVideoTexture===!0&&Me.getTransfer(b.emissiveMap.colorSpace)===Ie,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Qi,flipSided:b.side===Kn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:pe&&b.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pe&&b.extensions.multiDraw===!0||ut)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return fe.vertexUv1s=c.has(1),fe.vertexUv2s=c.has(2),fe.vertexUv3s=c.has(3),c.clear(),fe}function x(b){let S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(let R in b.defines)S.push(R),S.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(g(S,b),m(S,b),S.push(n.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function g(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapPMREM),b.push(S.envMapMaxLod),b.push(S.envMapSize),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.diffuseRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.numSunLights),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numSunLightShadows),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.numLightProbeGrids),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function m(b,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),b.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),b.push(o.mask)}function v(b){let S=u[b.type],R;if(S){let A=is[S];R=k0.clone(A.uniforms)}else R=b.uniforms;return R}function _(b,S){let R=h.get(S);return R!==void 0?++R.usedTimes:(R=new _E(n,S,b,s),l.push(R),h.set(S,R)),R}function y(b){if(--b.usedTimes===0){let S=l.indexOf(b);l[S]=l[l.length-1],l.pop(),h.delete(b.cacheKey),b.destroy()}}function M(b){a.remove(b)}function w(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:_,releaseProgram:y,releaseShaderCache:M,programs:l,dispose:w}}function SE(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function wE(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function ex(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function nx(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,p,x,g,m){let v=n[t];return v===void 0?(v={id:u.id,object:u,geometry:f,material:p,materialVariant:o(u),groupOrder:x,renderOrder:u.renderOrder,z:g,group:m},n[t]=v):(v.id=u.id,v.object=u,v.geometry=f,v.material=p,v.materialVariant=o(u),v.groupOrder=x,v.renderOrder=u.renderOrder,v.z=g,v.group=m),t++,v}function c(u,f,p,x,g,m,v){v.reversedDepth===!0&&(g=-g);let _=a(u,f,p,x,g,m);p.transmission>0?i.push(_):p.transparent===!0?s.push(_):e.push(_)}function l(u,f,p,x,g,m){let v=a(u,f,p,x,g,m);p.transmission>0?i.unshift(v):p.transparent===!0?s.unshift(v):e.unshift(v)}function h(u,f){e.length>1&&e.sort(u||wE),i.length>1&&i.sort(f||ex),s.length>1&&s.sort(f||ex)}function d(){for(let u=t,f=n.length;u<f;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:d,sort:h}}function EE(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new nx,n.set(i,[o])):s>=r.length?(o=new nx,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function TE(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new Ct};break;case"SpotLight":e={position:new U,direction:new U,color:new Ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Ct,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Ct,groundColor:new Ct};break;case"RectAreaLight":e={color:new Ct,position:new U,halfWidth:new U,halfHeight:new U};break}return n[t.id]=e,e}}}function AE(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var RE=0;function CE(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function PE(n){let t=new TE,e=AE(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new U);let s=new U,r=new oe,o=new oe;function a(l){let h=0,d=0,u=0;for(let C=0;C<9;C++)i.probe[C].set(0,0,0);let f=0,p=0,x=0,g=0,m=0,v=0,_=0,y=0,M=0,w=0,b=0,S=0,R=0,A=0;l.sort(CE);for(let C=0,B=l.length;C<B;C++){let N=l[C],$=N.color,W=N.intensity,P=N.distance,q=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Qs?q=N.shadow.map.texture:q=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=$.r*W,d+=$.g*W,u+=$.b*W;else if(N.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(N.sh.coefficients[G],W);A++}else if(N.isSunLight){let G=t.get(N);if(G.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let X=N.shadow,Z=e.get(N);Z.shadowIntensity=X.intensity,Z.shadowBias=X.bias,Z.shadowNormalBias=X.normalBias,Z.shadowRadius=X.radius,Z.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),i.sunShadow[p]=Z,i.sunShadowMap[p]=q;let F=X.getViewportCount();for(let nt=0;nt<F;nt++)i.sunShadowMatrix[x+nt]=X.getMatrix(nt),i.sunShadowCascade[x+nt]=X._cascadeData[nt];x+=F,p++}i.sun[f]=G,f++}else if(N.isDirectionalLight){let G=t.get(N);if(G.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let X=N.shadow,Z=e.get(N);Z.shadowIntensity=X.intensity,Z.shadowBias=X.bias,Z.shadowNormalBias=X.normalBias,Z.shadowRadius=X.radius,Z.shadowMapSize=X.mapSize,i.directionalShadow[g]=Z,i.directionalShadowMap[g]=q,i.directionalShadowMatrix[g]=N.shadow.matrix,M++}i.directional[g]=G,g++}else if(N.isSpotLight){let G=t.get(N);G.position.setFromMatrixPosition(N.matrixWorld),G.color.copy($).multiplyScalar(W),G.distance=P,G.coneCos=Math.cos(N.angle),G.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),G.decay=N.decay,i.spot[v]=G;let X=N.shadow;if(N.map&&(i.spotLightMap[S]=N.map,S++,X.updateMatrices(N),N.castShadow&&R++),i.spotLightMatrix[v]=X.matrix,N.castShadow){let Z=e.get(N);Z.shadowIntensity=X.intensity,Z.shadowBias=X.bias,Z.shadowNormalBias=X.normalBias,Z.shadowRadius=X.radius,Z.shadowMapSize=X.mapSize,i.spotShadow[v]=Z,i.spotShadowMap[v]=q,b++}v++}else if(N.isRectAreaLight){let G=t.get(N);G.color.copy($).multiplyScalar(W),G.halfWidth.set(N.width*.5,0,0),G.halfHeight.set(0,N.height*.5,0),i.rectArea[_]=G,_++}else if(N.isPointLight){let G=t.get(N);if(G.color.copy(N.color).multiplyScalar(N.intensity),G.distance=N.distance,G.decay=N.decay,N.castShadow){let X=N.shadow,Z=e.get(N);Z.shadowIntensity=X.intensity,Z.shadowBias=X.bias,Z.shadowNormalBias=X.normalBias,Z.shadowRadius=X.radius,Z.shadowMapSize=X.mapSize,Z.shadowCameraNear=X.camera.near,Z.shadowCameraFar=X.camera.far,i.pointShadow[m]=Z,i.pointShadowMap[m]=q,i.pointShadowMatrix[m]=N.shadow.matrix,w++}i.point[m]=G,m++}else if(N.isHemisphereLight){let G=t.get(N);G.skyColor.copy(N.color).multiplyScalar(W),G.groundColor.copy(N.groundColor).multiplyScalar(W),i.hemi[y]=G,y++}}_>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=It.LTC_FLOAT_1,i.rectAreaLTC2=It.LTC_FLOAT_2):(i.rectAreaLTC1=It.LTC_HALF_1,i.rectAreaLTC2=It.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let I=i.hash;(I.sunLength!==f||I.directionalLength!==g||I.pointLength!==m||I.spotLength!==v||I.rectAreaLength!==_||I.hemiLength!==y||I.numSunShadows!==p||I.numDirectionalShadows!==M||I.numPointShadows!==w||I.numSpotShadows!==b||I.numSpotMaps!==S||I.numLightProbes!==A)&&(i.sun.length=f,i.directional.length=g,i.spot.length=v,i.rectArea.length=_,i.point.length=m,i.hemi.length=y,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.directionalShadowMatrix.length=M,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=b,i.spotShadowMap.length=b,i.spotLightMatrix.length=b+S-R,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=A,I.sunLength=f,I.directionalLength=g,I.pointLength=m,I.spotLength=v,I.rectAreaLength=_,I.hemiLength=y,I.numSunShadows=p,I.numDirectionalShadows=M,I.numPointShadows=w,I.numSpotShadows=b,I.numSpotMaps=S,I.numLightProbes=A,i.version=RE++)}function c(l,h){let d=0,u=0,f=0,p=0,x=0,g=0,m=h.matrixWorldInverse;for(let v=0,_=l.length;v<_;v++){let y=l[v];if(y.isSunLight){let M=i.sun[d];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(m),d++}else if(y.isDirectionalLight){let M=i.directional[u];M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),u++}else if(y.isSpotLight){let M=i.spot[p];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),p++}else if(y.isRectAreaLight){let M=i.rectArea[x];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),x++}else if(y.isPointLight){let M=i.point[f];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let M=i.hemi[g];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(m),g++}}}return{setup:a,setupView:c,state:i}}function ix(n){let t=new PE(n),e=[],i=[],s=[];function r(d){h.camera=d,e.length=0,i.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):e.push(d)}function a(d){i.push(d)}function c(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function l(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function IE(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new ix(n),t.set(s,[a])):r>=o.length?(a=new ix(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var LE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,NE=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,DE=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],kE=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],sx=new oe,cl=new U,Bf=new U;function UE(n,t,e){let i=new qs,s=new kt,r=new kt,o=new Ge,a=new Ys,c=new Yc,l={},h=e.maxTextureSize,d={[js]:Kn,[Kn]:js,[Qi]:Qi},u=new hi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new kt},radius:{value:4}},vertexShader:LE,fragmentShader:NE}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new Ke;p.setAttribute("position",new on(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ce(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rr;let m=this.type;this.render=function(w,b,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===qg&&(Kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Rr);let R=n.getRenderTarget(),A=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),C=n.state;C.setBlending(Cr),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let B=m!==this.type;B&&b.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach($=>$.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,$=w.length;N<$;N++){let W=w[N],P=W.shadow;if(P===void 0){Kt("WebGLShadowMap:",W,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;s.copy(P.mapSize);let q=P.getFrameExtents();s.multiply(q),r.copy(P.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/q.x),s.x=r.x*q.x,P.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/q.y),s.y=r.y*q.y,P.mapSize.y=r.y));let G=n.state.buffers.depth.getReversed();if(P.camera._reversedDepth=G,P.map===null||B===!0){if(P.map!==null&&(P.map.depthTexture!==null&&(P.map.depthTexture.dispose(),P.map.depthTexture=null),P.map.dispose()),this.type===Eo){if(W.isPointLight){Kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}P.map=new Zn(s.x,s.y,{format:Qs,type:di,minFilter:qn,magFilter:qn,generateMipmaps:!1}),P.map.texture.name=W.name+".shadowMap",P.map.depthTexture=new Fi(s.x,s.y,ti),P.map.depthTexture.name=W.name+".shadowMapDepth",P.map.depthTexture.format=gs,P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=Sn,P.map.depthTexture.magFilter=Sn}else W.isPointLight?(P.map=new ul(s.x),P.map.depthTexture=new Va(s.x,zi)):(P.map=new Zn(s.x,s.y),P.map.depthTexture=new Fi(s.x,s.y,zi)),P.map.depthTexture.name=W.name+".shadowMap",P.map.depthTexture.format=gs,this.type===Rr?(P.map.depthTexture.compareFunction=G?Tf:Ef,P.map.depthTexture.minFilter=qn,P.map.depthTexture.magFilter=qn):(P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=Sn,P.map.depthTexture.magFilter=Sn);P.camera.updateProjectionMatrix()}P.map.isWebGLCubeRenderTarget!==!0&&(P.map.width!==s.x||P.map.height!==s.y)&&P.map.setSize(s.x,s.y);let X=P.map.isWebGLCubeRenderTarget?6:P.getViewportCount();W.isPointLight!==!0&&P.updateMatrices(W,S);let Z=(P.camera.layers.mask&4294967294)!==0?P.camera.layers:S.layers;for(let F=0;F<X;F++){let nt=P.getCamera(F);if(W.isPointLight){let z=P.camera,et=P.matrix,rt=W.distance||z.far;rt!==z.far&&(z.far=rt,z.updateProjectionMatrix()),cl.setFromMatrixPosition(W.matrixWorld),z.position.copy(cl),Bf.copy(z.position),Bf.add(DE[F]),z.up.copy(kE[F]),z.lookAt(Bf),z.updateMatrixWorld(),et.makeTranslation(-cl.x,-cl.y,-cl.z),sx.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),P._frustum.setFromProjectionMatrix(sx,z.coordinateSystem,z.reversedDepth)}if(P.map.isWebGLCubeRenderTarget)n.setRenderTarget(P.map,F),n.clear();else{F===0&&(n.setRenderTarget(P.map),n.clear());let z=P.getViewport(F);o.set(r.x*z.x,r.y*z.y,r.x*z.z,r.y*z.w),C.viewport(o)}i=P.getFrustum(F),y(b,S,nt,W,Z,this.type)}P.isPointLightShadow!==!0&&this.type===Eo&&v(P,S),P.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(R,A,I)};function v(w,b){let S=t.update(x);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new Zn(s.x,s.y,{format:Qs,type:di}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(b,null,S,u,x,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(b,null,S,f,x,null)}function _(w,b,S,R){let A=null,I=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)A=I;else if(A=S.isPointLight===!0?c:a,n.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let C=A.uuid,B=b.uuid,N=l[C];N===void 0&&(N={},l[C]=N);let $=N[B];$===void 0&&($=A.clone(),N[B]=$,b.addEventListener("dispose",M)),A=$}if(A.visible=b.visible,A.wireframe=b.wireframe,R===Eo?A.side=b.shadowSide!==null?b.shadowSide:b.side:A.side=b.shadowSide!==null?b.shadowSide:d[b.side],A.alphaMap=b.alphaMap,A.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,A.map=b.map,A.clipShadows=b.clipShadows,A.clippingPlanes=b.clippingPlanes,A.clipIntersection=b.clipIntersection,A.displacementMap=b.displacementMap,A.displacementScale=b.displacementScale,A.displacementBias=b.displacementBias,A.wireframeLinewidth=b.wireframeLinewidth,A.linewidth=b.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let C=n.properties.get(A);C.light=S}return A}function y(w,b,S,R,A,I){if(w.visible===!1)return;if(w.layers.test(A)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&I===Eo)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let N=t.update(w),$=w.material;if(Array.isArray($)){let W=N.groups;for(let P=0,q=W.length;P<q;P++){let G=W[P],X=$[G.materialIndex];if(X&&X.visible){let Z=_(w,X,R,I);w.onBeforeShadow(n,w,b,S,N,Z,G),n.renderBufferDirect(S,null,N,Z,w,G),w.onAfterShadow(n,w,b,S,N,Z,G)}}}else if($.visible){let W=_(w,$,R,I);w.onBeforeShadow(n,w,b,S,N,W,null),n.renderBufferDirect(S,null,N,W,w,null),w.onAfterShadow(n,w,b,S,N,W,null)}}let B=w.children;for(let N=0,$=B.length;N<$;N++)y(B[N],b,S,R,A,I)}function M(w){w.target.removeEventListener("dispose",M);for(let S in l){let R=l[S],A=w.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function FE(n,t){function e(){let O=!1,ht=new Ge,st=null,wt=new Ge(0,0,0,0);return{setMask:function(vt){st!==vt&&!O&&(n.colorMask(vt,vt,vt,vt),st=vt)},setLocked:function(vt){O=vt},setClear:function(vt,St,Wt,pe,gt){gt===!0&&(vt*=pe,St*=pe,Wt*=pe),ht.set(vt,St,Wt,pe),wt.equals(ht)===!1&&(n.clearColor(vt,St,Wt,pe),wt.copy(ht))},reset:function(){O=!1,st=null,wt.set(-1,0,0,0)}}}function i(){let O=!1,ht=!1,st=null,wt=null,vt=null;return{setReversed:function(St){if(ht!==St){let Wt=t.get("EXT_clip_control");St?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT),ht=St;let pe=vt;vt=null,this.setClear(pe)}},getReversed:function(){return ht},setTest:function(St){St?k(n.DEPTH_TEST):J(n.DEPTH_TEST)},setMask:function(St){st!==St&&!O&&(n.depthMask(St),st=St)},setFunc:function(St){if(ht&&(St=A0[St]),wt!==St){switch(St){case Cc:n.depthFunc(n.NEVER);break;case Pc:n.depthFunc(n.ALWAYS);break;case Ic:n.depthFunc(n.LESS);break;case po:n.depthFunc(n.LEQUAL);break;case Lc:n.depthFunc(n.EQUAL);break;case Nc:n.depthFunc(n.GEQUAL);break;case Dc:n.depthFunc(n.GREATER);break;case kc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}wt=St}},setLocked:function(St){O=St},setClear:function(St){vt!==St&&(vt=St,ht&&(St=1-St),n.clearDepth(St))},reset:function(){O=!1,st=null,wt=null,vt=null,ht=!1}}}function s(){let O=!1,ht=null,st=null,wt=null,vt=null,St=null,Wt=null,pe=null,gt=null;return{setTest:function(Yt){O||(Yt?k(n.STENCIL_TEST):J(n.STENCIL_TEST))},setMask:function(Yt){ht!==Yt&&!O&&(n.stencilMask(Yt),ht=Yt)},setFunc:function(Yt,fe,Pt){(st!==Yt||wt!==fe||vt!==Pt)&&(n.stencilFunc(Yt,fe,Pt),st=Yt,wt=fe,vt=Pt)},setOp:function(Yt,fe,Pt){(St!==Yt||Wt!==fe||pe!==Pt)&&(n.stencilOp(Yt,fe,Pt),St=Yt,Wt=fe,pe=Pt)},setLocked:function(Yt){O=Yt},setClear:function(Yt){gt!==Yt&&(n.clearStencil(Yt),gt=Yt)},reset:function(){O=!1,ht=null,st=null,wt=null,vt=null,St=null,Wt=null,pe=null,gt=null}}}let r=new e,o=new i,a=new s,c={},l=new WeakMap,h={},d={},u={},f=new WeakMap,p=[],x=null,g=!1,m=null,v=null,_=null,y=null,M=null,w=null,b=null,S=new Ct(0,0,0),R=0,A=!1,I=null,C=null,B=null,N=null,$=null,W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,q=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(G)[1]),P=q>=1):G.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),P=q>=2);let X=null,Z={},F=n.getParameter(n.SCISSOR_BOX),nt=n.getParameter(n.VIEWPORT),z=new Ge().fromArray(F),et=new Ge().fromArray(nt);function rt(O,ht,st,wt){let vt=new Uint8Array(4),St=n.createTexture();n.bindTexture(O,St),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Wt=0;Wt<st;Wt++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(ht,0,n.RGBA,1,1,wt,0,n.RGBA,n.UNSIGNED_BYTE,vt):n.texImage2D(ht+Wt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,vt);return St}let lt={};lt[n.TEXTURE_2D]=rt(n.TEXTURE_2D,n.TEXTURE_2D,1),lt[n.TEXTURE_CUBE_MAP]=rt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),lt[n.TEXTURE_2D_ARRAY]=rt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),lt[n.TEXTURE_3D]=rt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),k(n.DEPTH_TEST),o.setFunc(po),At(!1),Ut(rf),k(n.CULL_FACE),mt(Cr);function k(O){h[O]!==!0&&(n.enable(O),h[O]=!0)}function J(O){h[O]!==!1&&(n.disable(O),h[O]=!1)}function ut(O,ht){return u[O]!==ht?(n.bindFramebuffer(O,ht),u[O]=ht,O===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ht),O===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ht),!0):!1}function Q(O,ht){let st=p,wt=!1;if(O){st=f.get(ht),st===void 0&&(st=[],f.set(ht,st));let vt=O.textures;if(st.length!==vt.length||st[0]!==n.COLOR_ATTACHMENT0){for(let St=0,Wt=vt.length;St<Wt;St++)st[St]=n.COLOR_ATTACHMENT0+St;st.length=vt.length,wt=!0}}else st[0]!==n.BACK&&(st[0]=n.BACK,wt=!0);wt&&n.drawBuffers(st)}function ft(O){return x!==O?(n.useProgram(O),x=O,!0):!1}let Ot={[Pr]:n.FUNC_ADD,[Zg]:n.FUNC_SUBTRACT,[Kg]:n.FUNC_REVERSE_SUBTRACT};Ot[Jg]=n.MIN,Ot[jg]=n.MAX;let Rt={[Qg]:n.ZERO,[t0]:n.ONE,[e0]:n.SRC_COLOR,[cf]:n.SRC_ALPHA,[a0]:n.SRC_ALPHA_SATURATE,[r0]:n.DST_COLOR,[i0]:n.DST_ALPHA,[n0]:n.ONE_MINUS_SRC_COLOR,[hf]:n.ONE_MINUS_SRC_ALPHA,[o0]:n.ONE_MINUS_DST_COLOR,[s0]:n.ONE_MINUS_DST_ALPHA,[l0]:n.CONSTANT_COLOR,[c0]:n.ONE_MINUS_CONSTANT_COLOR,[h0]:n.CONSTANT_ALPHA,[u0]:n.ONE_MINUS_CONSTANT_ALPHA};function mt(O,ht,st,wt,vt,St,Wt,pe,gt,Yt){if(O===Cr){g===!0&&(J(n.BLEND),g=!1);return}if(g===!1&&(k(n.BLEND),g=!0),O!==Yg){if(O!==m||Yt!==A){if((v!==Pr||M!==Pr)&&(n.blendEquation(n.FUNC_ADD),v=Pr,M=Pr),Yt)switch(O){case To:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case of:n.blendFunc(n.ONE,n.ONE);break;case af:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case lf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:jt("WebGLState: Invalid blending: ",O);break}else switch(O){case To:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case of:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case af:jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case lf:jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:jt("WebGLState: Invalid blending: ",O);break}_=null,y=null,w=null,b=null,S.set(0,0,0),R=0,m=O,A=Yt}return}vt=vt||ht,St=St||st,Wt=Wt||wt,(ht!==v||vt!==M)&&(n.blendEquationSeparate(Ot[ht],Ot[vt]),v=ht,M=vt),(st!==_||wt!==y||St!==w||Wt!==b)&&(n.blendFuncSeparate(Rt[st],Rt[wt],Rt[St],Rt[Wt]),_=st,y=wt,w=St,b=Wt),(pe.equals(S)===!1||gt!==R)&&(n.blendColor(pe.r,pe.g,pe.b,gt),S.copy(pe),R=gt),m=O,A=!1}function Lt(O,ht){O.side===Qi?J(n.CULL_FACE):k(n.CULL_FACE);let st=O.side===Kn;ht&&(st=!st),At(st),O.blending===To&&O.transparent===!1?mt(Cr):mt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let wt=O.stencilWrite;a.setTest(wt),wt&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Dt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?k(n.SAMPLE_ALPHA_TO_COVERAGE):J(n.SAMPLE_ALPHA_TO_COVERAGE)}function At(O){I!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),I=O)}function Ut(O){O!==$g?(k(n.CULL_FACE),O!==C&&(O===rf?n.cullFace(n.BACK):O===Xg?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):J(n.CULL_FACE),C=O}function le(O){O!==B&&(P&&n.lineWidth(O),B=O)}function Dt(O,ht,st){O?(k(n.POLYGON_OFFSET_FILL),(N!==ht||$!==st)&&(N=ht,$=st,o.getReversed()&&(ht=-ht,st=-st),n.polygonOffset(ht,st))):J(n.POLYGON_OFFSET_FILL)}function Gt(O){O?k(n.SCISSOR_TEST):J(n.SCISSOR_TEST)}function te(O){O===void 0&&(O=n.TEXTURE0+W-1),X!==O&&(n.activeTexture(O),X=O)}function Qt(O,ht,st){st===void 0&&(X===null?st=n.TEXTURE0+W-1:st=X);let wt=Z[st];wt===void 0&&(wt={type:void 0,texture:void 0},Z[st]=wt),(wt.type!==O||wt.texture!==ht)&&(X!==st&&(n.activeTexture(st),X=st),n.bindTexture(O,ht||lt[O]),wt.type=O,wt.texture=ht)}function H(){let O=Z[X];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function de(){try{n.compressedTexImage2D(...arguments)}catch(O){jt("WebGLState:",O)}}function Jt(){try{n.compressedTexImage3D(...arguments)}catch(O){jt("WebGLState:",O)}}function ge(){try{n.texSubImage2D(...arguments)}catch(O){jt("WebGLState:",O)}}function Mt(){try{n.texSubImage3D(...arguments)}catch(O){jt("WebGLState:",O)}}function Ne(){try{n.compressedTexSubImage2D(...arguments)}catch(O){jt("WebGLState:",O)}}function Vt(){try{n.compressedTexSubImage3D(...arguments)}catch(O){jt("WebGLState:",O)}}function Xt(){try{n.texStorage2D(...arguments)}catch(O){jt("WebGLState:",O)}}function L(){try{n.texStorage3D(...arguments)}catch(O){jt("WebGLState:",O)}}function E(){try{n.texImage2D(...arguments)}catch(O){jt("WebGLState:",O)}}function Y(){try{n.texImage3D(...arguments)}catch(O){jt("WebGLState:",O)}}function dt(O){return d[O]!==void 0?d[O]:n.getParameter(O)}function ct(O,ht){d[O]!==ht&&(n.pixelStorei(O,ht),d[O]=ht)}function yt(O){z.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),z.copy(O))}function _t(O){et.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),et.copy(O))}function at(O,ht){let st=l.get(ht);st===void 0&&(st=new WeakMap,l.set(ht,st));let wt=st.get(O);wt===void 0&&(wt=n.getUniformBlockIndex(ht,O.name),n.uniformBlockBinding(ht,wt,wt),st.set(O,wt))}function it(O,ht,st){let vt=l.get(ht).get(O);c[vt]!==st&&(n.bindBufferBase(n.UNIFORM_BUFFER,vt,st),c[vt]=st)}function bt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},X=null,Z={},u={},c={},f=new WeakMap,p=[],x=null,g=!1,m=null,v=null,_=null,y=null,M=null,w=null,b=null,S=new Ct(0,0,0),R=0,A=!1,I=null,C=null,B=null,N=null,$=null,z.set(0,0,n.canvas.width,n.canvas.height),et.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:k,disable:J,bindFramebuffer:ut,drawBuffers:Q,useProgram:ft,setBlending:mt,setMaterial:Lt,setFlipSided:At,setCullFace:Ut,setLineWidth:le,setPolygonOffset:Dt,setScissorTest:Gt,activeTexture:te,bindTexture:Qt,unbindTexture:H,compressedTexImage2D:de,compressedTexImage3D:Jt,texImage2D:E,texImage3D:Y,pixelStorei:ct,getParameter:dt,updateUBOMapping:at,uniformBlockBinding:it,texStorage2D:Xt,texStorage3D:L,texSubImage2D:ge,texSubImage3D:Mt,compressedTexSubImage2D:Ne,compressedTexSubImage3D:Vt,scissor:yt,viewport:_t,reset:bt}}function OE(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new kt,h=new WeakMap,d=new Set,u,f=new WeakMap,p=new Set,x=new FinalizationRegistry(L=>p.delete(L)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,E){return g?new OffscreenCanvas(L,E):ka("canvas")}function v(L,E,Y){let dt=1,ct=Xt(L);if((ct.width>Y||ct.height>Y)&&(dt=Y/Math.max(ct.width,ct.height)),dt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let yt=Math.floor(dt*ct.width),_t=Math.floor(dt*ct.height);u===void 0&&(u=m(yt,_t));let at=E?m(yt,_t):u;return at.width=yt,at.height=_t,at.getContext("2d").drawImage(L,0,0,yt,_t),Kt("WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+yt+"x"+_t+")."),at}else return"data"in L&&Kt("WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),L;return L}function _(L){return L.generateMipmaps}function y(L){n.generateMipmap(L)}function M(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(L,E,Y,dt,ct,yt=!1){if(L!==null){if(n[L]!==void 0)return n[L];Kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let _t;dt&&(_t=t.get("EXT_texture_norm16"),_t||Kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let at=E;if(E===n.RED&&(Y===n.FLOAT&&(at=n.R32F),Y===n.HALF_FLOAT&&(at=n.R16F),Y===n.UNSIGNED_BYTE&&(at=n.R8),Y===n.UNSIGNED_SHORT&&_t&&(at=_t.R16_EXT),Y===n.SHORT&&_t&&(at=_t.R16_SNORM_EXT)),E===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(at=n.R8UI),Y===n.UNSIGNED_SHORT&&(at=n.R16UI),Y===n.UNSIGNED_INT&&(at=n.R32UI),Y===n.BYTE&&(at=n.R8I),Y===n.SHORT&&(at=n.R16I),Y===n.INT&&(at=n.R32I)),E===n.RG&&(Y===n.FLOAT&&(at=n.RG32F),Y===n.HALF_FLOAT&&(at=n.RG16F),Y===n.UNSIGNED_BYTE&&(at=n.RG8),Y===n.UNSIGNED_SHORT&&_t&&(at=_t.RG16_EXT),Y===n.SHORT&&_t&&(at=_t.RG16_SNORM_EXT)),E===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&(at=n.RG8UI),Y===n.UNSIGNED_SHORT&&(at=n.RG16UI),Y===n.UNSIGNED_INT&&(at=n.RG32UI),Y===n.BYTE&&(at=n.RG8I),Y===n.SHORT&&(at=n.RG16I),Y===n.INT&&(at=n.RG32I)),E===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&(at=n.RGB8UI),Y===n.UNSIGNED_SHORT&&(at=n.RGB16UI),Y===n.UNSIGNED_INT&&(at=n.RGB32UI),Y===n.BYTE&&(at=n.RGB8I),Y===n.SHORT&&(at=n.RGB16I),Y===n.INT&&(at=n.RGB32I)),E===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&(at=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&(at=n.RGBA16UI),Y===n.UNSIGNED_INT&&(at=n.RGBA32UI),Y===n.BYTE&&(at=n.RGBA8I),Y===n.SHORT&&(at=n.RGBA16I),Y===n.INT&&(at=n.RGBA32I)),E===n.RGB&&(Y===n.UNSIGNED_SHORT&&_t&&(at=_t.RGB16_EXT),Y===n.SHORT&&_t&&(at=_t.RGB16_SNORM_EXT),Y===n.UNSIGNED_INT_5_9_9_9_REV&&(at=n.RGB9_E5),Y===n.UNSIGNED_INT_10F_11F_11F_REV&&(at=n.R11F_G11F_B10F)),E===n.RGBA){let it=yt?Da:Me.getTransfer(ct);Y===n.FLOAT&&(at=n.RGBA32F),Y===n.HALF_FLOAT&&(at=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(at=it===Ie?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT&&_t&&(at=_t.RGBA16_EXT),Y===n.SHORT&&_t&&(at=_t.RGBA16_SNORM_EXT),Y===n.UNSIGNED_SHORT_4_4_4_4&&(at=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(at=n.RGB5_A1)}return(at===n.R16F||at===n.R32F||at===n.RG16F||at===n.RG32F||at===n.RGBA16F||at===n.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function b(L,E){let Y;return L?E===null||E===zi||E===Lr?Y=n.DEPTH24_STENCIL8:E===ti?Y=n.DEPTH32F_STENCIL8:E===Ro&&(Y=n.DEPTH24_STENCIL8,Kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===zi||E===Lr?Y=n.DEPTH_COMPONENT24:E===ti?Y=n.DEPTH_COMPONENT32F:E===Ro&&(Y=n.DEPTH_COMPONENT16),Y}function S(L,E){return _(L)===!0||L.isFramebufferTexture&&L.minFilter!==Sn&&L.minFilter!==qn?Math.log2(Math.max(E.width,E.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?E.mipmaps.length:1}function R(L){let E=new WeakRef(L);i.get(L).__ref=E,p.add(E),x.register(L,E,E)}function A(L){let E=i.get(L).__ref;E!==void 0&&(p.delete(E),x.unregister(E))}function I(L){B(L.target)}function C(L){N(L.target)}function B(L){L.removeEventListener("dispose",I),A(L),W(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&d.delete(L)}function N(L){L.removeEventListener("dispose",C),A(L),q(L)}function $(){for(let L of p){let E=L.deref();E!==void 0&&(E.isRenderTarget===!0?N(E):B(E))}p.clear(),d.clear()}function W(L){let E=i.get(L);if(E.__webglInit===void 0)return;let Y=L.source,dt=f.get(Y);if(dt){let ct=dt[E.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&P(L),Object.keys(dt).length===0&&f.delete(Y)}i.remove(L)}function P(L){let E=i.get(L);n.deleteTexture(E.__webglTexture);let Y=L.source,dt=f.get(Y);delete dt[E.__cacheKey],o.memory.textures--}function q(L){let E=i.get(L);E.__depthDisposeCallback&&E.__depthDisposeCallback();let Y=L.depthTexture;if(Y&&Y.renderTarget===L&&B(Y),L.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(E.__webglFramebuffer[ct]))for(let yt=0;yt<E.__webglFramebuffer[ct].length;yt++)n.deleteFramebuffer(E.__webglFramebuffer[ct][yt]);else n.deleteFramebuffer(E.__webglFramebuffer[ct]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[ct])}else{if(Array.isArray(E.__webglFramebuffer))for(let ct=0;ct<E.__webglFramebuffer.length;ct++)n.deleteFramebuffer(E.__webglFramebuffer[ct]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ct=0;ct<E.__webglColorRenderbuffer.length;ct++)E.__webglColorRenderbuffer[ct]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[ct]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let dt=L.textures;for(let ct=0,yt=dt.length;ct<yt;ct++){let _t=i.get(dt[ct]);_t.__webglTexture&&(n.deleteTexture(_t.__webglTexture),o.memory.textures--),i.remove(dt[ct])}i.remove(L)}let G=0;function X(){G=0}function Z(){return G}function F(L){G=L}function nt(){let L=G;return L>=s.maxTextures&&Kt("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,L}function z(L){let E=[];return E.push(L.wrapS),E.push(L.wrapT),E.push(L.wrapR||0),E.push(L.magFilter),E.push(L.minFilter),E.push(L.anisotropy),E.push(L.internalFormat),E.push(L.format),E.push(L.type),E.push(L.generateMipmaps),E.push(L.mipmapsAutoUpdate),E.push(L.premultiplyAlpha),E.push(L.flipY),E.push(L.unpackAlignment),E.push(L.colorSpace),E.join()}function et(L,E){let Y=i.get(L);if(L.isVideoTexture&&Ne(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&Y.__version!==L.version){let dt=L.image;if(dt===null)Kt("WebGLRenderer: Texture marked for update but no image data found.");else if(dt.complete===!1)Kt("WebGLRenderer: Texture marked for update but image is incomplete");else{Lt(Y,L,E);return}}else L.isExternalTexture&&(Y.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+E)}function rt(L,E){let Y=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Y.__version!==L.version){Lt(Y,L,E);return}else L.isExternalTexture&&(Y.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+E)}function lt(L,E){let Y=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Y.__version!==L.version){Lt(Y,L,E);return}e.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+E)}function k(L,E){let Y=i.get(L);if(L.version>0&&Y.__version!==L.version){At(Y,L,E);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+E)}let J={[Uc]:n.REPEAT,[qi]:n.CLAMP_TO_EDGE,[Fc]:n.MIRRORED_REPEAT},ut={[Sn]:n.NEAREST,[p0]:n.NEAREST_MIPMAP_NEAREST,[nl]:n.NEAREST_MIPMAP_LINEAR,[qn]:n.LINEAR,[ch]:n.LINEAR_MIPMAP_NEAREST,[Ms]:n.LINEAR_MIPMAP_LINEAR},Q={[v0]:n.NEVER,[Af]:n.ALWAYS,[_0]:n.LESS,[Ef]:n.LEQUAL,[y0]:n.EQUAL,[Tf]:n.GEQUAL,[b0]:n.GREATER,[M0]:n.NOTEQUAL};function ft(L,E){if(E.type===ti&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===qn||E.magFilter===ch||E.magFilter===nl||E.magFilter===Ms||E.minFilter===qn||E.minFilter===ch||E.minFilter===nl||E.minFilter===Ms)&&Kt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,J[E.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,J[E.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,J[E.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,ut[E.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,ut[E.minFilter]),E.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,Q[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Sn||E.minFilter!==nl&&E.minFilter!==Ms||E.type===ti&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");n.texParameterf(L,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function Ot(L,E){let Y=!1;L.__webglInit===void 0&&(L.__webglInit=!0,E.addEventListener("dispose",I),R(E));let dt=E.source,ct=f.get(dt);ct===void 0&&(ct={},f.set(dt,ct));let yt=z(E);if(yt!==L.__cacheKey){ct[yt]===void 0&&(ct[yt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),ct[yt].usedTimes++;let _t=ct[L.__cacheKey];_t!==void 0&&(ct[L.__cacheKey].usedTimes--,_t.usedTimes===0&&P(E)),L.__cacheKey=yt,L.__webglTexture=ct[yt].texture}return Y}function Rt(L,E,Y){return Math.floor(Math.floor(L/Y)/E)}function mt(L,E,Y,dt){let yt=L.updateRanges;if(yt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,Y,dt,E.data);else{yt.sort((O,ht)=>O.start-ht.start);let _t=0;for(let O=1;O<yt.length;O++){let ht=yt[_t],st=yt[O],wt=ht.start+ht.count,vt=Rt(st.start,E.width,4),St=Rt(ht.start,E.width,4);st.start<=wt+1&&vt===St&&Rt(st.start+st.count-1,E.width,4)===vt?ht.count=Math.max(ht.count,st.start+st.count-ht.start):(++_t,yt[_t]=st)}yt.length=_t+1;let at=e.getParameter(n.UNPACK_ROW_LENGTH),it=e.getParameter(n.UNPACK_SKIP_PIXELS),bt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let O=0,ht=yt.length;O<ht;O++){let st=yt[O],wt=Math.floor(st.start/4),vt=Math.ceil(st.count/4),St=wt%E.width,Wt=Math.floor(wt/E.width),pe=vt,gt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,St),e.pixelStorei(n.UNPACK_SKIP_ROWS,Wt),e.texSubImage2D(n.TEXTURE_2D,0,St,Wt,pe,gt,Y,dt,E.data)}L.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,at),e.pixelStorei(n.UNPACK_SKIP_PIXELS,it),e.pixelStorei(n.UNPACK_SKIP_ROWS,bt)}}function Lt(L,E,Y){let dt=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(dt=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(dt=n.TEXTURE_3D);let ct=Ot(L,E),yt=E.source;e.bindTexture(dt,L.__webglTexture,n.TEXTURE0+Y);let _t=i.get(yt);if(yt.version!==_t.__version||ct===!0){if(e.activeTexture(n.TEXTURE0+Y),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let gt=Me.getPrimaries(Me.workingColorSpace),Yt=E.colorSpace===ws?null:Me.getPrimaries(E.colorSpace),fe=E.colorSpace===ws||gt===Yt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe)}e.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let it=v(E.image,!1,s.maxTextureSize);it=Vt(E,it);let bt=r.convert(E.format,E.colorSpace),O=r.convert(E.type),ht=w(E.internalFormat,bt,O,E.normalized,E.colorSpace,E.isVideoTexture);ft(dt,E);let st,wt=E.mipmaps,vt=E.isVideoTexture!==!0,St=_t.__version===void 0||ct===!0,Wt=yt.dataReady,pe=S(E,it);if(E.isDepthTexture)ht=b(E.format===Ss,E.type),St&&(vt?e.texStorage2D(n.TEXTURE_2D,1,ht,it.width,it.height):e.texImage2D(n.TEXTURE_2D,0,ht,it.width,it.height,0,bt,O,null));else if(E.isDataTexture)if(wt.length>0){vt&&St&&e.texStorage2D(n.TEXTURE_2D,pe,ht,wt[0].width,wt[0].height);for(let gt=0,Yt=wt.length;gt<Yt;gt++)st=wt[gt],vt?Wt&&e.texSubImage2D(n.TEXTURE_2D,gt,0,0,st.width,st.height,bt,O,st.data):e.texImage2D(n.TEXTURE_2D,gt,ht,st.width,st.height,0,bt,O,st.data);E.generateMipmaps=!1}else vt?(St&&e.texStorage2D(n.TEXTURE_2D,pe,ht,it.width,it.height),Wt&&mt(E,it,bt,O)):e.texImage2D(n.TEXTURE_2D,0,ht,it.width,it.height,0,bt,O,it.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){vt&&St&&e.texStorage3D(n.TEXTURE_2D_ARRAY,pe,ht,wt[0].width,wt[0].height,it.depth);for(let gt=0,Yt=wt.length;gt<Yt;gt++)if(st=wt[gt],E.format!==Hi)if(bt!==null)if(vt){if(Wt)if(E.layerUpdates.size>0){let fe=Ff(st.width,st.height,E.format,E.type);for(let Pt of E.layerUpdates){let De=st.data.subarray(Pt*fe/st.data.BYTES_PER_ELEMENT,(Pt+1)*fe/st.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,gt,0,0,Pt,st.width,st.height,1,bt,De)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,gt,0,0,0,st.width,st.height,it.depth,bt,st.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,gt,ht,st.width,st.height,it.depth,0,st.data,0,0);else Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else vt?Wt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,gt,0,0,0,st.width,st.height,it.depth,bt,O,st.data):e.texImage3D(n.TEXTURE_2D_ARRAY,gt,ht,st.width,st.height,it.depth,0,bt,O,st.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{vt&&St&&e.texStorage2D(n.TEXTURE_2D,pe,ht,wt[0].width,wt[0].height);for(let gt=0,Yt=wt.length;gt<Yt;gt++)st=wt[gt],E.format!==Hi?bt!==null?vt?Wt&&e.compressedTexSubImage2D(n.TEXTURE_2D,gt,0,0,st.width,st.height,bt,st.data):e.compressedTexImage2D(n.TEXTURE_2D,gt,ht,st.width,st.height,0,st.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):vt?Wt&&e.texSubImage2D(n.TEXTURE_2D,gt,0,0,st.width,st.height,bt,O,st.data):e.texImage2D(n.TEXTURE_2D,gt,ht,st.width,st.height,0,bt,O,st.data)}else if(E.isDataArrayTexture)if(vt){if(St&&e.texStorage3D(n.TEXTURE_2D_ARRAY,pe,ht,it.width,it.height,it.depth),Wt)if(E.layerUpdates.size>0){let gt=Ff(it.width,it.height,E.format,E.type);for(let Yt of E.layerUpdates){let fe=it.data.subarray(Yt*gt/it.data.BYTES_PER_ELEMENT,(Yt+1)*gt/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Yt,it.width,it.height,1,bt,O,fe)}E.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,bt,O,it.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,ht,it.width,it.height,it.depth,0,bt,O,it.data);else if(E.isData3DTexture)vt?(St&&e.texStorage3D(n.TEXTURE_3D,pe,ht,it.width,it.height,it.depth),Wt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,bt,O,it.data)):e.texImage3D(n.TEXTURE_3D,0,ht,it.width,it.height,it.depth,0,bt,O,it.data);else if(E.isFramebufferTexture){if(St)if(vt)e.texStorage2D(n.TEXTURE_2D,pe,ht,it.width,it.height);else{let gt=it.width,Yt=it.height;for(let fe=0;fe<pe;fe++)e.texImage2D(n.TEXTURE_2D,fe,ht,gt,Yt,0,bt,O,null),gt>>=1,Yt>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in n){let gt=n.canvas;if(gt.hasAttribute("layoutsubtree")||gt.setAttribute("layoutsubtree","true"),it.parentNode!==gt){gt.appendChild(it),d.add(E),gt.onpaint=Yt=>{let fe=Yt.changedElements;for(let Pt of d)fe.includes(Pt.image)&&(Pt.needsUpdate=!0)},gt.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,it);else{let fe=n.RGBA,Pt=n.RGBA,De=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,fe,Pt,De,it)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(wt.length>0){if(vt&&St){let gt=Xt(wt[0]);e.texStorage2D(n.TEXTURE_2D,pe,ht,gt.width,gt.height)}for(let gt=0,Yt=wt.length;gt<Yt;gt++)st=wt[gt],vt?Wt&&e.texSubImage2D(n.TEXTURE_2D,gt,0,0,bt,O,st):e.texImage2D(n.TEXTURE_2D,gt,ht,bt,O,st);E.generateMipmaps=!1}else if(vt){if(St){let gt=Xt(it);e.texStorage2D(n.TEXTURE_2D,pe,ht,gt.width,gt.height)}Wt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,bt,O,it)}else e.texImage2D(n.TEXTURE_2D,0,ht,bt,O,it);_(E)&&E.mipmapsAutoUpdate===!0&&y(dt),_t.__version=yt.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function At(L,E,Y){if(E.image.length!==6)return;let dt=Ot(L,E),ct=E.source;e.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+Y);let yt=i.get(ct);if(ct.version!==yt.__version||dt===!0){e.activeTexture(n.TEXTURE0+Y);let _t=Me.getPrimaries(Me.workingColorSpace),at=E.colorSpace===ws?null:Me.getPrimaries(E.colorSpace),it=E.colorSpace===ws||_t===at?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let bt=E.isCompressedTexture||E.image[0].isCompressedTexture,O=E.image[0]&&E.image[0].isDataTexture,ht=[];for(let Pt=0;Pt<6;Pt++)!bt&&!O?ht[Pt]=v(E.image[Pt],!0,s.maxCubemapSize):ht[Pt]=O?E.image[Pt].image:E.image[Pt],ht[Pt]=Vt(E,ht[Pt]);let st=ht[0],wt=r.convert(E.format,E.colorSpace),vt=r.convert(E.type),St=w(E.internalFormat,wt,vt,E.normalized,E.colorSpace),Wt=E.isVideoTexture!==!0,pe=yt.__version===void 0||dt===!0,gt=ct.dataReady,Yt=S(E,st);ft(n.TEXTURE_CUBE_MAP,E);let fe;if(E.isDepthTexture){if(St=b(E.format===Ss,E.type),pe)if(Wt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,St,st.width,st.height);else for(let Pt=0;Pt<6;Pt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,St,st.width,st.height,0,wt,vt,null)}else if(bt){Wt&&pe&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Yt,St,st.width,st.height);for(let Pt=0;Pt<6;Pt++){fe=ht[Pt].mipmaps;for(let De=0;De<fe.length;De++){let yn=fe[De];E.format!==Hi?wt!==null?Wt?gt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,De,0,0,yn.width,yn.height,wt,yn.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,De,St,yn.width,yn.height,0,yn.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Wt?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,De,0,0,yn.width,yn.height,wt,vt,yn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,De,St,yn.width,yn.height,0,wt,vt,yn.data)}}}else{if(fe=E.mipmaps,Wt&&pe){fe.length>0&&Yt++;let Pt=Xt(ht[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Yt,St,Pt.width,Pt.height)}for(let Pt=0;Pt<6;Pt++)if(O){Wt?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,ht[Pt].width,ht[Pt].height,wt,vt,ht[Pt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,St,ht[Pt].width,ht[Pt].height,0,wt,vt,ht[Pt].data);for(let De=0;De<fe.length;De++){let Fs=fe[De].image[Pt].image;Wt?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,De+1,0,0,Fs.width,Fs.height,wt,vt,Fs.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,De+1,St,Fs.width,Fs.height,0,wt,vt,Fs.data)}}else{Wt?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,wt,vt,ht[Pt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,St,wt,vt,ht[Pt]);for(let De=0;De<fe.length;De++){let yn=fe[De];Wt?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,De+1,0,0,wt,vt,yn.image[Pt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,De+1,St,wt,vt,yn.image[Pt])}}}_(E)&&E.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),yt.__version=ct.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function Ut(L,E,Y,dt,ct,yt){let _t=r.convert(Y.format,Y.colorSpace),at=r.convert(Y.type),it=w(Y.internalFormat,_t,at,Y.normalized,Y.colorSpace),bt=i.get(E),O=i.get(Y);if(O.__renderTarget=E,!bt.__hasExternalTextures){let ht=Math.max(1,E.width>>yt),st=Math.max(1,E.height>>yt);ct===n.TEXTURE_3D||ct===n.TEXTURE_2D_ARRAY?e.texImage3D(ct,yt,it,ht,st,E.depth,0,_t,at,null):e.texImage2D(ct,yt,it,ht,st,0,_t,at,null)}e.bindFramebuffer(n.FRAMEBUFFER,L),Mt(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,dt,ct,O.__webglTexture,0,ge(E)):(ct===n.TEXTURE_2D||ct>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,dt,ct,O.__webglTexture,yt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function le(L,E,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,L),E.depthBuffer){let dt=E.depthTexture,ct=dt&&dt.isDepthTexture?dt.type:null,yt=b(E.stencilBuffer,ct),_t=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Mt(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ge(E),yt,E.width,E.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,ge(E),yt,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,yt,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,_t,n.RENDERBUFFER,L)}else{let dt=E.textures;for(let ct=0;ct<dt.length;ct++){let yt=dt[ct],_t=r.convert(yt.format,yt.colorSpace),at=r.convert(yt.type),it=w(yt.internalFormat,_t,at,yt.normalized,yt.colorSpace);Mt(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ge(E),it,E.width,E.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,ge(E),it,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,it,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Dt(L,E,Y){let dt=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,L),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ct=i.get(E.depthTexture);ct.__renderTarget=E;let yt=dt?E.depthTexture.image[0]:E.depthTexture.image;(!ct.__webglTexture||yt.width!==E.width||yt.height!==E.height)&&(yt.width=E.width,yt.height=E.height,E.depthTexture.needsUpdate=!0),dt?k(E.depthTexture,0):et(E.depthTexture,0);let _t=ct.__webglTexture,at=ge(E),it=dt?n.TEXTURE_CUBE_MAP_POSITIVE_X+Y:n.TEXTURE_2D,bt=E.depthTexture.format===Ss?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===gs)Mt(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,bt,it,_t,0,at):n.framebufferTexture2D(n.FRAMEBUFFER,bt,it,_t,0);else if(E.depthTexture.format===Ss)Mt(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,bt,it,_t,0,at):n.framebufferTexture2D(n.FRAMEBUFFER,bt,it,_t,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Gt(L){let E=i.get(L),Y=L.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==L.depthTexture){let dt=L.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),dt){let ct=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,dt.removeEventListener("dispose",ct)};dt.addEventListener("dispose",ct),E.__depthDisposeCallback=ct}E.__boundDepthTexture=dt}if(L.depthTexture&&!E.__autoAllocateDepthBuffer)if(Y)for(let dt=0;dt<6;dt++)Dt(E.__webglFramebuffer[dt],L,dt);else L.texture.mipmaps.length>0?Dt(E.__webglFramebuffer[0],L,0):Dt(E.__webglFramebuffer,L,0);else if(Y){E.__webglDepthbuffer=[];for(let dt=0;dt<6;dt++)if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[dt]),E.__webglDepthbuffer[dt]===void 0)E.__webglDepthbuffer[dt]=n.createRenderbuffer(),le(E.__webglDepthbuffer[dt],L,!1);else{let ct=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,yt=E.__webglDepthbuffer[dt];n.bindRenderbuffer(n.RENDERBUFFER,yt),n.framebufferRenderbuffer(n.FRAMEBUFFER,ct,n.RENDERBUFFER,yt)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),le(E.__webglDepthbuffer,L,!1);else{let ct=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,yt=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,yt),n.framebufferRenderbuffer(n.FRAMEBUFFER,ct,n.RENDERBUFFER,yt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function te(L,E,Y){let dt=i.get(L);E!==void 0&&Ut(dt.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&Gt(L)}function Qt(L){let E=L.texture,Y=i.get(L),dt=i.get(E);L.addEventListener("dispose",C),R(L);let ct=L.textures,yt=L.isWebGLCubeRenderTarget===!0,_t=ct.length>1;if(_t||(dt.__webglTexture===void 0&&(dt.__webglTexture=n.createTexture()),dt.__version=E.version,o.memory.textures++),yt){Y.__webglFramebuffer=[];for(let at=0;at<6;at++)if(E.mipmaps.length>0){Y.__webglFramebuffer[at]=[];for(let it=0;it<E.mipmaps.length;it++)Y.__webglFramebuffer[at][it]=n.createFramebuffer()}else Y.__webglFramebuffer[at]=n.createFramebuffer()}else{if(E.mipmaps.length>0){Y.__webglFramebuffer=[];for(let at=0;at<E.mipmaps.length;at++)Y.__webglFramebuffer[at]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(_t)for(let at=0,it=ct.length;at<it;at++){let bt=i.get(ct[at]);bt.__webglTexture===void 0&&(bt.__webglTexture=n.createTexture(),o.memory.textures++)}if(L.samples>0&&Mt(L)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let at=0;at<ct.length;at++){let it=ct[at];Y.__webglColorRenderbuffer[at]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[at]);let bt=r.convert(it.format,it.colorSpace),O=r.convert(it.type),ht=w(it.internalFormat,bt,O,it.normalized,it.colorSpace,L.isXRRenderTarget===!0),st=ge(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,st,ht,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+at,n.RENDERBUFFER,Y.__webglColorRenderbuffer[at])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),le(Y.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(yt){e.bindTexture(n.TEXTURE_CUBE_MAP,dt.__webglTexture),ft(n.TEXTURE_CUBE_MAP,E);for(let at=0;at<6;at++)if(E.mipmaps.length>0)for(let it=0;it<E.mipmaps.length;it++)Ut(Y.__webglFramebuffer[at][it],L,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+at,it);else Ut(Y.__webglFramebuffer[at],L,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);_(E)?y(n.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(_t){for(let at=0,it=ct.length;at<it;at++){let bt=ct[at],O=i.get(bt),ht=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ht=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ht,O.__webglTexture),ft(ht,bt),Ut(Y.__webglFramebuffer,L,bt,n.COLOR_ATTACHMENT0+at,ht,0),_(bt)&&y(ht)}e.unbindTexture()}else{let at=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(at=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(at,dt.__webglTexture),ft(at,E),E.mipmaps.length>0)for(let it=0;it<E.mipmaps.length;it++)Ut(Y.__webglFramebuffer[it],L,E,n.COLOR_ATTACHMENT0,at,it);else Ut(Y.__webglFramebuffer,L,E,n.COLOR_ATTACHMENT0,at,0);_(E)?y(at):E.mipmaps.length>0&&n.texParameteri(at,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&Gt(L)}function H(L){let E=L.textures;for(let Y=0,dt=E.length;Y<dt;Y++){let ct=E[Y];if(_(ct)&&ct.mipmapsAutoUpdate===!0){let yt=M(L),_t=i.get(ct).__webglTexture;e.bindTexture(yt,_t),y(yt),e.unbindTexture()}}}let de=[];function Jt(L){if(L.samples>0){if(Mt(L)===!1){let E=L.textures,Y=L.width,dt=L.height,ct=n.COLOR_BUFFER_BIT,yt=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_t=i.get(L),at=E.length>1;if(at)for(let bt=0;bt<E.length;bt++)e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,_t.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let bt=0;bt<E.length;bt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ct|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ct|=n.STENCIL_BUFFER_BIT)),at){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,_t.__webglColorRenderbuffer[bt]);let O=i.get(E[bt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,O,0)}n.blitFramebuffer(0,0,Y,dt,0,0,Y,dt,ct,n.NEAREST),c===!0&&(de.length=0,de.push(n.COLOR_ATTACHMENT0+bt),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&de.push(yt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,de))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),at)for(let bt=0;bt<E.length;bt++){e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.RENDERBUFFER,_t.__webglColorRenderbuffer[bt]);let O=i.get(E[bt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.TEXTURE_2D,O,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&c){let E=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function ge(L){return Math.min(s.maxSamples,L.samples)}function Mt(L){let E=i.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ne(L){let E=o.render.frame;h.get(L)!==E&&(h.set(L,E),L.update())}function Vt(L,E){let Y=L.colorSpace,dt=L.format,ct=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Y!==Na&&Y!==ws&&(Me.getTransfer(Y)===Ie?(dt!==Hi||ct!==In)&&Kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):jt("WebGLTextures: Unsupported texture color space:",Y)),E}function Xt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=nt,this.resetTextureUnits=X,this.getTextureUnits=Z,this.setTextureUnits=F,this.setTexture2D=et,this.setTexture2DArray=rt,this.setTexture3D=lt,this.setTextureCube=k,this.rebindTextures=te,this.setupRenderTarget=Qt,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=Jt,this.setupDepthRenderbuffer=Gt,this.setupFrameBufferTexture=Ut,this.useMultisampledRTT=Mt,this.dispose=$}function BE(n,t){function e(i,s=ws){let r,o=Me.getTransfer(s);if(i===In)return n.UNSIGNED_BYTE;if(i===uh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===dh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===bf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Mf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===_f)return n.BYTE;if(i===yf)return n.SHORT;if(i===Ro)return n.UNSIGNED_SHORT;if(i===hh)return n.INT;if(i===zi)return n.UNSIGNED_INT;if(i===ti)return n.FLOAT;if(i===di)return n.HALF_FLOAT;if(i===Sf)return n.ALPHA;if(i===wf)return n.RGB;if(i===Hi)return n.RGBA;if(i===gs)return n.DEPTH_COMPONENT;if(i===Ss)return n.DEPTH_STENCIL;if(i===Nr)return n.RED;if(i===fh)return n.RED_INTEGER;if(i===Qs)return n.RG;if(i===ph)return n.RG_INTEGER;if(i===mh)return n.RGBA_INTEGER;if(i===il||i===sl||i===rl||i===ol)if(o===Ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===il)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===sl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===rl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ol)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===il)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===sl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===rl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ol)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===gh||i===xh||i===vh||i===_h)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===gh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===xh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===vh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===_h)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===yh||i===bh||i===Mh||i===Sh||i===wh||i===al||i===Eh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===yh||i===bh)return o===Ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Mh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Sh)return r.COMPRESSED_R11_EAC;if(i===wh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===al)return r.COMPRESSED_RG11_EAC;if(i===Eh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Th||i===Ah||i===Rh||i===Ch||i===Ph||i===Ih||i===Lh||i===Nh||i===Dh||i===kh||i===Uh||i===Fh||i===Oh||i===Bh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Th)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ah)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Rh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ch)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ph)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ih)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Lh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Nh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Dh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===kh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Uh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Fh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Oh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Bh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===zh||i===Hh||i===Gh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===zh)return o===Ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Hh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Gh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Vh||i===Wh||i===ll||i===$h)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Vh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Wh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ll)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===$h)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Lr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var zE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,HE=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Xf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Wa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new hi({vertexShader:zE,fragmentShader:HE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ce(new ji(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qf=class extends ki{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,p=null,x=typeof XRWebGLBinding<"u",g=new Xf,m={},v=e.getContextAttributes(),_=null,y=null,M=[],w=[],b=new kt,S=null,R=null,A=new Xn;A.viewport=new Ge;let I=new Xn;I.viewport=new Ge;let C=[A,I],B=new oh,N=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let et=M[z];return et===void 0&&(et=new yo,M[z]=et),et.getTargetRaySpace()},this.getControllerGrip=function(z){let et=M[z];return et===void 0&&(et=new yo,M[z]=et),et.getGripSpace()},this.getHand=function(z){let et=M[z];return et===void 0&&(et=new yo,M[z]=et),et.getHandSpace()};function W(z){let et=w.indexOf(z.inputSource);if(et===-1)return;let rt=M[et];rt!==void 0&&(rt.update(z.inputSource,z.frame,l||o),rt.dispatchEvent({type:z.type,data:z.inputSource}))}function P(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",q);for(let z=0;z<M.length;z++){let et=w[z];et!==null&&(w[z]=null,M[z].disconnect(et))}N=null,$=null,g.reset();for(let z in m)delete m[z];if(t.setRenderTarget(_),f=null,u=null,d=null,s=null,y=null,nt.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(b.width,b.height,!1),R!==null){let z=R.camera;z.fov=R.fov,z.zoom=R.zoom,z.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,i.isPresenting===!0&&Kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,i.isPresenting===!0&&Kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(z){l=z},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",P),s.addEventListener("inputsourceschange",q),v.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(b),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let rt=null,lt=null,k=null;v.depth&&(k=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=v.stencil?Ss:gs,lt=v.stencil?Lr:zi);let J={colorFormat:e.RGBA8,depthFormat:k,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(J),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new Zn(u.textureWidth,u.textureHeight,{format:Hi,type:In,depthTexture:new Fi(u.textureWidth,u.textureHeight,lt,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let rt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,rt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Zn(f.framebufferWidth,f.framebufferHeight,{format:Hi,type:In,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),nt.setContext(s),nt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function q(z){for(let et=0;et<z.removed.length;et++){let rt=z.removed[et],lt=w.indexOf(rt);lt>=0&&(w[lt]=null,M[lt].disconnect(rt))}for(let et=0;et<z.added.length;et++){let rt=z.added[et],lt=w.indexOf(rt);if(lt===-1){for(let J=0;J<M.length;J++)if(J>=w.length){w.push(rt),lt=J;break}else if(w[J]===null){w[J]=rt,lt=J;break}if(lt===-1)break}let k=M[lt];k&&k.connect(rt)}}function G(z,et){et===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(et.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let et=z.near,rt=z.far;g.texture!==null&&(g.depthNear>0&&(et=g.depthNear),g.depthFar>0&&(rt=g.depthFar)),B.near=I.near=A.near=et,B.far=I.far=A.far=rt,(N!==B.near||$!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),N=B.near,$=B.far),B.layers.mask=z.layers.mask|6,A.layers.mask=B.layers.mask&-5,I.layers.mask=B.layers.mask&-3;let lt=z.parent,k=B.cameras;G(B,lt);for(let J=0;J<k.length;J++)G(k[J],lt);B.projectionMatrix.copy(A.projectionMatrix),B.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&z.isPerspectiveCamera&&(R={camera:z,fov:z.fov,zoom:z.zoom}),X(z,B,lt)};function X(z,et,rt){rt===null?z.matrix.copy(et.matrixWorld):(z.matrix.copy(rt.matrixWorld),z.matrix.invert(),z.matrix.multiply(et.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(et.projectionMatrix),z.projectionMatrixInverse.copy(et.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=xo*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(z){c=z,u!==null&&(u.fixedFoveation=z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(B)},this.getCameraTexture=function(z){return m[z]};let Z=null;function F(z,et){if(h=et.getViewerPose(l||o),p=et,h!==null){let rt=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let lt=!1;rt.length!==B.cameras.length&&(B.cameras.length=0,lt=!0);for(let Q=0;Q<rt.length;Q++){let ft=rt[Q],Ot=null;if(f!==null)Ot=f.getViewport(ft);else{let mt=d.getViewSubImage(u,ft);Ot=mt.viewport,Q===0&&(t.setRenderTargetTextures(y,mt.colorTexture,mt.depthStencilTexture),t.setRenderTarget(y))}let Rt=C[Q];Rt===void 0&&(Rt=new Xn,Rt.layers.enable(Q),Rt.viewport=new Ge,C[Q]=Rt),Rt.matrix.fromArray(ft.transform.matrix),Rt.matrix.decompose(Rt.position,Rt.quaternion,Rt.scale),Rt.projectionMatrix.fromArray(ft.projectionMatrix),Rt.projectionMatrixInverse.copy(Rt.projectionMatrix).invert(),Rt.viewport.set(Ot.x,Ot.y,Ot.width,Ot.height),Q===0&&(B.matrix.copy(Rt.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),lt===!0&&B.cameras.push(Rt)}let k=s.enabledFeatures;if(k&&k.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=i.getBinding();let Q=d.getDepthInformation(rt[0]);Q&&Q.isValid&&Q.texture&&g.init(Q,s.renderState)}if(k&&k.includes("camera-access")&&x){t.state.unbindTexture(),d=i.getBinding();for(let Q=0;Q<rt.length;Q++){let ft=rt[Q].camera;if(ft){let Ot=m[ft];Ot||(Ot=new Wa,m[ft]=Ot);let Rt=d.getCameraImage(ft);Ot.sourceTexture=Rt}}}}for(let rt=0;rt<M.length;rt++){let lt=w[rt],k=M[rt];lt!==null&&k!==void 0&&k.update(lt,et,l||o)}Z&&Z(z,et),et.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:et}),p=null}let nt=new rx;nt.setAnimationLoop(F),this.setAnimationLoop=function(z){Z=z},this.dispose=function(){}}},GE=new oe,mx=new ee;mx.set(-1,0,0,0,1,0,0,0,1);function VE(n,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Df(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,v,_,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&f(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,v,_):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Kn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Kn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=t.get(m),_=v.envMap,y=v.envMapRotation;_&&(g.envMap.value=_,g.envMapRotation.value.setFromMatrix4(GE.makeRotationFromEuler(y)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(mx),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,v,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=_*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,v){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Kn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let v=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function WE(n,t,e,i){let s={},r={};function o(v,_){let y=_.program;i.uniformBlockBinding(v,y,s[v.id])}function a(v,_){let y=s[v.id];y===void 0&&(p(v),y=c(v),s[v.id]=y,v.addEventListener("dispose",g));let M=_.program;i.updateUBOMapping(v,M);let w=t.render.frame;r[v.id]!==w&&(l(v),r[v.id]=w)}function c(v){let _=n.createBuffer(),y=v.__size,M=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,y,M),n.bindBuffer(n.UNIFORM_BUFFER,null),_}function l(v){let _=s[v.id],y=v.uniforms,M=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let w=0,b=y.length;w<b;w++){let S=y[w];if(Array.isArray(S))for(let R=0,A=S.length;R<A;R++)h(S[R],w,R,M);else h(S,w,0,M)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,_,y,M){if(u(v,_,y,M)===!0){let w=v.__offset,b=v.value;if(Array.isArray(b)){let S=0;for(let R=0;R<b.length;R++){let A=b[R],I=x(A,!0);d(A,v.__data,S),S+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else d(b,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,v.__data)}}function d(v,_,y){typeof v=="number"||typeof v=="boolean"?_[y]=v:v.isMatrix3?(_[y]=v.elements[0],_[y+1]=v.elements[1],_[y+2]=v.elements[2],_[y+3]=0,_[y+4]=v.elements[3],_[y+5]=v.elements[4],_[y+6]=v.elements[5],_[y+7]=0,_[y+8]=v.elements[6],_[y+9]=v.elements[7],_[y+10]=v.elements[8],_[y+11]=0):ArrayBuffer.isView(v)?_.set(v.subarray(0,_.length-y),y):v.toArray(_,y)}function u(v,_,y,M){let w=v.value,b=_+"_"+y;if(Array.isArray(w)){M[b]===void 0&&(M[b]=[]);let S=M[b],R=!1;for(let A=0;A<w.length;A++)f(w[A],S,A)===!0&&(R=!0);return R}return f(w,M,b)}function f(v,_,y){if(_[y]===void 0)return typeof v=="number"||typeof v=="boolean"?_[y]=v:ArrayBuffer.isView(v)?_[y]=v.slice():_[y]=v.clone(),!0;{let M=_[y];if(typeof v=="number"||typeof v=="boolean"){if(M!==v)return _[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(M.equals(v)===!1)return M.copy(v),!0}}return!1}function p(v){let _=v.uniforms,y=0,M=16;for(let b=0,S=_.length;b<S;b++){let R=Array.isArray(_[b])?_[b]:[_[b]];for(let A=0,I=R.length;A<I;A++){let C=R[A],B=Array.isArray(C.value)?C.value:[C.value],N=Array.isArray(_[b])||Array.isArray(C.value),$=y;for(let P=0,q=B.length;P<q;P++){let G=B[P],X=x(G,N),Z=y%M,F=Z%X.boundary,nt=Z+F;y+=F,nt!==0&&M-nt<X.storage&&(y+=M-nt),P===0&&($=y),y+=X.storage}let W=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new W((y-$)/Float32Array.BYTES_PER_ELEMENT),C.__offset=$}}let w=y%M;return w>0&&(y+=M-w),v.__size=y,v.__cache={},this}function x(v,_){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?Kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):Kt("WebGLRenderer: Unsupported uniform value type.",v),_===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(v){let _=v.target;_.removeEventListener("dispose",g),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:m}}var $E=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ns=null;function XE(){return ns===null&&(ns=new za($E,16,16,Qs,di),ns.name="DFG_LUT",ns.minFilter=qn,ns.magFilter=qn,ns.wrapS=qi,ns.wrapT=qi,ns.generateMipmaps=!1,ns.needsUpdate=!0),ns}var Zh=class{constructor(t={}){let{canvas:e=w0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=In}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let x=f,g=new Set([mh,ph,fh]),m=new Set([In,zi,Ro,Lr,uh,dh]),v=new Uint32Array(4),_=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},M=null,w=null,b=[],S=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ts,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,I=!1,C=null,B=null,N=null,$=null;this._outputColorSpace=Rn;let W=0,P=0,q=null,G=-1,X=null,Z=new Ge,F=new Ge,nt=null,z=new Ct(0),et=0,rt=e.width,lt=e.height,k=1,J=null,ut=null,Q=new Ge(0,0,rt,lt),ft=new Ge(0,0,rt,lt),Ot=!1,Rt=new qs,mt=new Gc,Lt=!1,At=!1,Ut=new oe,le=new U,Dt=new Ge,Gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},te=!1;function Qt(){return q===null?k:1}let H=i;function de(T,V){return e.getContext(T,V)}let Jt,ge,Mt,Ne,Vt,Xt,L,E,Y,dt,ct,yt,_t,at,it,bt,O,ht,st,wt,vt,St,Wt;try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Yt,!1),e.addEventListener("webglcontextrestored",fe,!1),e.addEventListener("webglcontextcreationerror",Pt,!1),H===null){let V="webgl2";if(H=de(V,T),H===null)throw de(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}pe()}catch(T){throw e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",fe,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),jt("WebGLRenderer: "+T.message),T}function pe(){Jt=new iw(H),Jt.init(),vt=new BE(H,Jt),ge=new XS(H,Jt,t,vt),Mt=new FE(H,Jt),ge.reversedDepthBuffer&&u&&Mt.buffers.depth.setReversed(!0),B=H.createFramebuffer(),N=H.createFramebuffer(),$=H.createFramebuffer(),Ne=new ow(H),Vt=new SE,Xt=new OE(H,Jt,Mt,Vt,ge,vt,Ne),L=new nw(A),E=new l1(H),St=new WS(H,E),Y=new sw(H,E,Ne,St),dt=new lw(H,Y,E,St,Ne),ht=new aw(H,ge,Xt),it=new qS(Vt),ct=new ME(A,L,Jt,ge,St,it),yt=new VE(A,Vt),_t=new EE,at=new IE(Jt),O=new VS(A,L,Mt,dt,p,c),bt=new UE(A,dt,ge),Wt=new WE(H,Ne,ge,Mt),st=new $S(H,Jt,Ne),wt=new rw(H,Jt,Ne),Ne.programs=ct.programs,A.capabilities=ge,A.extensions=Jt,A.properties=Vt,A.renderLists=_t,A.shadowMap=bt,A.state=Mt,A.info=Ne}x!==In&&(R=new hw(x,e.width,e.height,a,s,r));let gt=new qf(A,H);this.xr=gt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let T=Jt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Jt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(T){T!==void 0&&(k=T,this.setSize(rt,lt,!1))},this.getSize=function(T){return T.set(rt,lt)},this.setSize=function(T,V,tt=!0){if(gt.isPresenting){Kt("WebGLRenderer: Can't change size while VR device is presenting.");return}rt=T,lt=V,e.width=Math.floor(T*k),e.height=Math.floor(V*k),tt===!0&&(e.style.width=T+"px",e.style.height=V+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,T,V)},this.getDrawingBufferSize=function(T){return T.set(rt*k,lt*k).floor()},this.setDrawingBufferSize=function(T,V,tt){rt=T,lt=V,k=tt,e.width=Math.floor(T*tt),e.height=Math.floor(V*tt),this.setViewport(0,0,T,V)},this.setEffects=function(T){if(x===In){jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let V=0;V<T.length;V++)if(T[V].isOutputPass===!0){Kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(Z)},this.getViewport=function(T){return T.copy(Q)},this.setViewport=function(T,V,tt,K){T.isVector4?Q.set(T.x,T.y,T.z,T.w):Q.set(T,V,tt,K),Mt.viewport(Z.copy(Q).multiplyScalar(Qt()).round())},this.getScissor=function(T){return T.copy(ft)},this.setScissor=function(T,V,tt,K){T.isVector4?ft.set(T.x,T.y,T.z,T.w):ft.set(T,V,tt,K),Mt.scissor(F.copy(ft).multiplyScalar(Qt()).round())},this.getScissorTest=function(){return Ot},this.setScissorTest=function(T){Mt.setScissorTest(Ot=T)},this.setOpaqueSort=function(T){J=T},this.setTransparentSort=function(T){ut=T},this.getClearColor=function(T){return T.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(T=!0,V=!0,tt=!0){let K=0;if(T){let j=!1;if(q!==null){let Tt=q.texture.format;j=g.has(Tt)}if(j){let Tt=q.texture.type,Ft=m.has(Tt),Et=O.getClearColor(),Nt=O.getClearAlpha(),Ht=Et.r,re=Et.g,ye=Et.b;Ft?(v[0]=Ht,v[1]=re,v[2]=ye,v[3]=Nt,H.clearBufferuiv(H.COLOR,0,v)):(_[0]=Ht,_[1]=re,_[2]=ye,_[3]=Nt,H.clearBufferiv(H.COLOR,0,_))}else K|=H.COLOR_BUFFER_BIT}V&&(K|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),tt&&(K|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&H.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),C=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",fe,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),O.dispose(),_t.dispose(),at.dispose(),Xt.dispose(),Vt.dispose(),L.dispose(),dt.dispose(),Y.dispose(),St.dispose(),Wt.dispose(),ct.dispose(),gt.dispose(),gt.removeEventListener("sessionstart",tg),gt.removeEventListener("sessionend",eg),vr.stop()};function Yt(T){T.preventDefault(),Pf("WebGLRenderer: Context Lost."),I=!0}function fe(){Pf("WebGLRenderer: Context Restored."),I=!1;let T=Ne.autoReset,V=bt.enabled,tt=bt.autoUpdate,K=bt.needsUpdate,j=bt.type;pe(),Ne.autoReset=T,bt.enabled=V,bt.autoUpdate=tt,bt.needsUpdate=K,bt.type=j}function Pt(T){jt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function De(T){let V=T.target;V.removeEventListener("dispose",De),yn(V)}function yn(T){Fs(T),Vt.remove(T)}function Fs(T){let V=Vt.get(T).programs;V!==void 0&&(V.forEach(function(tt){ct.releaseProgram(tt)}),T.isShaderMaterial&&ct.releaseShaderCache(T))}this.renderBufferDirect=function(T,V,tt,K,j,Tt){V===null&&(V=Gt);let Ft=j.isMesh&&j.matrixWorld.determinantAffine()<0,Et=By(T,V,tt,K,j);Mt.setMaterial(K,Ft);let Nt=tt.index,Ht=1;if(K.wireframe===!0){if(Nt=Y.getWireframeAttribute(tt),Nt===void 0)return;Ht=2}let re=tt.drawRange,ye=tt.attributes.position,Bt=re.start*Ht,be=(re.start+re.count)*Ht;Tt!==null&&(Bt=Math.max(Bt,Tt.start*Ht),be=Math.min(be,(Tt.start+Tt.count)*Ht)),Nt!==null?(Bt=Math.max(Bt,0),be=Math.min(be,Nt.count)):ye!=null&&(Bt=Math.max(Bt,0),be=Math.min(be,ye.count));let cn=be-Bt;if(cn<0||cn===1/0)return;St.setup(j,K,Et,tt,Nt);let He,Be=st;if(Nt!==null&&(He=E.get(Nt),Be=wt,Be.setIndex(He)),j.isMesh)K.wireframe===!0?(Mt.setLineWidth(K.wireframeLinewidth*Qt()),Be.setMode(H.LINES)):Be.setMode(H.TRIANGLES);else if(j.isLine){let Fn=K.linewidth;Fn===void 0&&(Fn=1),Mt.setLineWidth(Fn*Qt()),j.isLineSegments?Be.setMode(H.LINES):j.isLineLoop?Be.setMode(H.LINE_LOOP):Be.setMode(H.LINE_STRIP)}else j.isPoints?Be.setMode(H.POINTS):j.isSprite&&Be.setMode(H.TRIANGLES);if(j.isBatchedMesh)if(Jt.get("WEBGL_multi_draw"))Be.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let Fn=j._multiDrawStarts,zt=j._multiDrawCounts,$n=j._multiDrawCount,Re=Nt?E.get(Nt).bytesPerElement:1,_r=Vt.get(K).currentProgram.getUniforms();for(let On=0;On<$n;On++)_r.setValue(H,"_gl_DrawID",On),Be.render(Fn[On]/Re,zt[On])}else if(j.isInstancedMesh)Be.renderInstances(Bt,cn,j.count);else if(tt.isInstancedBufferGeometry){let Fn=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,zt=Math.min(tt.instanceCount,Fn);Be.renderInstances(Bt,cn,zt)}else Be.render(Bt,cn)};function Qm(T,V,tt,K){C!==null&&T.isNodeMaterial&&C.setObject(K,T),Lt===!0&&it.setState(T,tt,!1),T.transparent===!0&&T.side===Qi&&T.forceSinglePass===!1?(T.side=Kn,T.needsUpdate=!0,ya(T,V,K),T.side=js,T.needsUpdate=!0,ya(T,V,K),T.side=Qi):ya(T,V,K)}this.compile=function(T,V,tt=null){tt===null&&(tt=T),C!==null&&C.renderStart(T,V,tt),w=at.get(tt),w.init(V),S.push(w),tt.traverseVisible(function(j){j.isLight&&j.layers.test(V.layers)&&(w.pushLight(j),j.castShadow&&w.pushShadow(j))}),T!==tt&&T.traverseVisible(function(j){j.isLight&&j.layers.test(V.layers)&&(w.pushLight(j),j.castShadow&&w.pushShadow(j))}),w.setupLights(),C!==null&&C.updateLights(w.state.lightsArray),At=this.localClippingEnabled,Lt=it.init(this.clippingPlanes,At),Lt===!0&&it.setGlobalState(this.clippingPlanes,V),C!==null&&bt.render(w.state.shadowsArray,tt,V);let K=new Set;return T.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let Tt=j.material;if(Tt)if(Array.isArray(Tt))for(let Ft=0;Ft<Tt.length;Ft++){let Et=Tt[Ft];Qm(Et,tt,V,j),K.add(Et)}else Qm(Tt,tt,V,j),K.add(Tt)}),w=S.pop(),C!==null&&C.renderEnd(),K},this.compileAsync=function(T,V,tt=null){let K=this.compile(T,V,tt);return new Promise(j=>{function Tt(){if(K.forEach(function(Ft){let Nt=Vt.get(Ft).currentProgram;(Nt===void 0||Nt.isReady())&&K.delete(Ft)}),K.size===0){j(T);return}setTimeout(Tt,10)}Jt.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let wd=null;function Fy(T){wd&&wd(T)}function tg(){vr.stop()}function eg(){vr.start()}let vr=new rx;vr.setAnimationLoop(Fy),typeof self<"u"&&vr.setContext(self),this.setAnimationLoop=function(T){wd=T,gt.setAnimationLoop(T),T===null?vr.stop():vr.start()},gt.addEventListener("sessionstart",tg),gt.addEventListener("sessionend",eg),this.render=function(T,V){if(V!==void 0&&V.isCamera!==!0){jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;C!==null&&C.renderStart(T,V);let tt=gt.enabled===!0&&gt.isPresenting===!0,K=R!==null&&(q===null||tt)&&R.begin(A,q);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(V),V=gt.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,V,q),w=at.get(T,S.length),w.init(V),w.state.textureUnits=Xt.getTextureUnits(),S.push(w),Ut.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?mt.setFromArrayCamera(V):Rt.setFromProjectionMatrix(Ut,Mi,V.reversedDepth),At=this.localClippingEnabled,Lt=it.init(this.clippingPlanes,At),M=_t.get(T,b.length),M.init(),b.push(M),this.info.render.frame++,gt.enabled===!0&&gt.isPresenting===!0){let Ft=A.xr.getDepthSensingMesh();Ft!==null&&Ed(Ft,V,-1/0,A.sortObjects)}Ed(T,V,0,A.sortObjects),M.finish(),C!==null&&C.updateLights(w.state.lightsArray),A.sortObjects===!0&&M.sort(J,ut),te=gt.enabled===!1||gt.isPresenting===!1||gt.hasDepthSensing()===!1,te&&O.addToRenderList(M,T),this.info.autoReset===!0&&this.info.reset(),Lt===!0&&it.beginShadows();let j=w.state.shadowsArray;if(bt.render(j,T,V),Lt===!0&&it.endShadows(),(K&&R.hasRenderPass())===!1){let Ft=M.opaque,Et=M.transmissive;if(w.setupLights(),V.isArrayCamera){let Nt=V.cameras;if(Et.length>0)for(let Ht=0,re=Nt.length;Ht<re;Ht++){let ye=Nt[Ht];ig(Ft,Et,T,ye)}te&&O.render(T);for(let Ht=0,re=Nt.length;Ht<re;Ht++){let ye=Nt[Ht];ng(M,T,ye,ye.viewport)}}else Et.length>0&&ig(Ft,Et,T,V),te&&O.render(T),ng(M,T,V)}q!==null&&P===0&&(Xt.updateMultisampleRenderTarget(q),Xt.updateRenderTargetMipmap(q)),K&&R.end(A),T.isScene===!0&&T.onAfterRender(A,T,V),St.resetDefaultState(),G=-1,X=null,S.pop(),S.length>0?(w=S[S.length-1],Xt.setTextureUnits(w.state.textureUnits),Lt===!0&&it.setGlobalState(A.clippingPlanes,w.state.camera)):w=null,b.pop(),b.length>0?M=b[b.length-1]:M=null,C!==null&&C.renderEnd()};function Ed(T,V,tt,K){if(T.visible===!1)return;if(T.layers.test(V.layers)){if(T.isGroup)tt=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(V);else if(T.isLight)w.pushLight(T),T.castShadow&&w.pushShadow(T);else if(T.isSprite){let Ft=V.isArrayCamera?mt:Rt;if(!T.frustumCulled||T.intersectsFrustum(Ft)){K&&Dt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Ut);let Et=dt.update(T),Nt=T.material;Nt.visible&&M.push(T,Et,Nt,tt,Dt.z,null,V)}}else if(T.isMesh||T.isLine||T.isPoints){let Ft=V.isArrayCamera?mt:Rt;if(!T.frustumCulled||T.intersectsFrustum(Ft)){let Et=dt.update(T),Nt=T.material;if(K&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Dt.copy(T.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),Dt.copy(Et.boundingSphere.center)),Dt.applyMatrix4(T.matrixWorld).applyMatrix4(Ut)),Array.isArray(Nt)){let Ht=Et.groups;for(let re=0,ye=Ht.length;re<ye;re++){let Bt=Ht[re],be=Nt[Bt.materialIndex];be&&be.visible&&M.push(T,Et,be,tt,Dt.z,Bt,V)}}else Nt.visible&&M.push(T,Et,Nt,tt,Dt.z,null,V)}}}let Tt=T.children;for(let Ft=0,Et=Tt.length;Ft<Et;Ft++)Ed(Tt[Ft],V,tt,K)}function ng(T,V,tt,K){let{opaque:j,transmissive:Tt,transparent:Ft}=T;w.setupLightsView(tt),Lt===!0&&it.setGlobalState(A.clippingPlanes,tt),K&&Mt.viewport(Z.copy(K)),j.length>0&&tc(j,V,tt),Tt.length>0&&tc(Tt,V,tt),Ft.length>0&&tc(Ft,V,tt),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function ig(T,V,tt,K){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[K.id]===void 0){let Bt=Jt.has("EXT_color_buffer_half_float")||Jt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[K.id]=new Zn(1,1,{generateMipmaps:!0,type:Bt?di:In,minFilter:Ms,samples:Math.max(4,ge.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Me.workingColorSpace})}let Tt=w.state.transmissionRenderTarget[K.id],Ft=K.viewport||Z;Tt.setSize(Ft.z*A.transmissionResolutionScale,Ft.w*A.transmissionResolutionScale);let Et=A.getRenderTarget(),Nt=A.getActiveCubeFace(),Ht=A.getActiveMipmapLevel();A.setRenderTarget(Tt),A.getClearColor(z),et=A.getClearAlpha(),et<1&&A.setClearColor(16777215,.5),A.clear(),te&&O.render(tt);let re=A.toneMapping;A.toneMapping=ts;let ye=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),w.setupLightsView(K),Lt===!0&&it.setGlobalState(A.clippingPlanes,K),tc(T,tt,K),Xt.updateMultisampleRenderTarget(Tt),Xt.updateRenderTargetMipmap(Tt),Jt.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let be=0,cn=V.length;be<cn;be++){let He=V[be],{object:Be,geometry:Fn,material:zt,group:$n}=He;if(zt.side===Qi&&Be.layers.test(K.layers)){let Re=zt.side;zt.side=Kn,zt.needsUpdate=!0,sg(Be,tt,K,Fn,zt,$n),zt.side=Re,zt.needsUpdate=!0,Bt=!0}}Bt===!0&&(Xt.updateMultisampleRenderTarget(Tt),Xt.updateRenderTargetMipmap(Tt))}A.setRenderTarget(Et,Nt,Ht),A.setClearColor(z,et),ye!==void 0&&(K.viewport=ye),A.toneMapping=re}function tc(T,V,tt){let K=V.isScene===!0?V.overrideMaterial:null;for(let j=0,Tt=T.length;j<Tt;j++){let Ft=T[j],{object:Et,geometry:Nt,group:Ht}=Ft,re=Ft.material;re.allowOverride===!0&&K!==null&&(re=K),Et.layers.test(tt.layers)&&sg(Et,V,tt,Nt,re,Ht)}}function sg(T,V,tt,K,j,Tt){C!==null&&j.isNodeMaterial&&C.setObject(T,j),T.onBeforeRender(A,V,tt,K,j,Tt),T.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),j.onBeforeRender(A,V,tt,K,T,Tt),j.transparent===!0&&j.side===Qi&&j.forceSinglePass===!1?(j.side=Kn,j.needsUpdate=!0,A.renderBufferDirect(tt,V,K,j,T,Tt),j.side=js,j.needsUpdate=!0,A.renderBufferDirect(tt,V,K,j,T,Tt),j.side=Qi):A.renderBufferDirect(tt,V,K,j,T,Tt),T.onAfterRender(A,V,tt,K,j,Tt)}function rg(T){let V=0;for(let tt of T)tt.texture!==null&&V++;return V}function ya(T,V,tt){V.isScene!==!0&&(V=Gt);let K=Vt.get(T),j=w.state.lights,Tt=w.state.shadowsArray,Ft=j.state.version,Et=ct.getParameters(T,j.state,Tt,V,tt,w.state.lightProbeGridArray),Nt=ct.getProgramCacheKey(Et),Ht=K.programs;K.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?V.environment:null,K.fog=V.fog;let re=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;K.envMap=L.get(T.envMap||K.environment,re),K.envMapRotation=K.environment!==null&&T.envMap===null?V.environmentRotation:T.envMapRotation,Ht===void 0&&(T.addEventListener("dispose",De),Ht=new Map,K.programs=Ht,K.programVariants=new Map);let ye=Ht.get(Nt);if(ye!==void 0){if(K.currentProgram===ye&&K.lightsStateVersion===Ft)return ag(T,Et),ye}else Et.uniforms=ct.getUniforms(T),C!==null&&T.isNodeMaterial&&C.build(T,tt,Et),T.onBeforeCompile(Et,A),ye=ct.acquireProgram(Et,Nt),Ht.set(Nt,ye),K.uniforms=Et.uniforms;let Bt=K.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Bt.clippingPlanes=it.uniform),ag(T,Et),K.needsLights=Hy(T),K.lightsStateVersion=Ft,K.needsLights&&(Bt.ambientLightColor.value=j.state.ambient,Bt.lightProbe.value=j.state.probe,Bt.sunLights.value=j.state.sun,Bt.sunLightShadows.value=j.state.sunShadow,Bt.directionalLights.value=j.state.directional,Bt.directionalLightShadows.value=j.state.directionalShadow,Bt.spotLights.value=j.state.spot,Bt.spotLightShadows.value=j.state.spotShadow,Bt.rectAreaLights.value=j.state.rectArea,Bt.ltc_1.value=j.state.rectAreaLTC1,Bt.ltc_2.value=j.state.rectAreaLTC2,Bt.pointLights.value=j.state.point,Bt.pointLightShadows.value=j.state.pointShadow,Bt.hemisphereLights.value=j.state.hemi,Bt.sunShadowMatrix.value=j.state.sunShadowMatrix,Bt.sunShadowCascade.value=j.state.sunShadowCascade,Bt.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Bt.spotLightMatrix.value=j.state.spotLightMatrix,Bt.spotLightMap.value=j.state.spotLightMap,Bt.pointShadowMatrix.value=j.state.pointShadowMatrix),K.numLightProbeGrids=rg(w.state.lightProbeGridArray),K.currentProgram=ye,K.uniformsList=null,ye}function Oy(T,V,tt,K,j){let Tt=Vt.get(T),Ft=Tt.currentProgram.id+","+K+","+j,Et=Tt.programVariants.get(Ft);return Et===void 0?(Et=ya(T,V,tt),Tt.programVariants.set(Ft,Et)):(Tt.currentProgram=Et,Tt.uniformsList=null,Tt.outputColorSpace=K,Tt.toneMapping=j),Et}function og(T){if(T.uniformsList===null){let V=T.currentProgram.getUniforms();T.uniformsList=Po.seqWithValue(V.seq,T.uniforms)}return T.uniformsList}function ag(T,V){let tt=Vt.get(T);tt.outputColorSpace=V.outputColorSpace,tt.batching=V.batching,tt.batchingColor=V.batchingColor,tt.instancing=V.instancing,tt.instancingColor=V.instancingColor,tt.instancingMorph=V.instancingMorph,tt.skinning=V.skinning,tt.morphTargets=V.morphTargets,tt.morphNormals=V.morphNormals,tt.morphColors=V.morphColors,tt.morphTargetsCount=V.morphTargetsCount,tt.numClippingPlanes=V.numClippingPlanes,tt.numIntersection=V.numClipIntersection,tt.vertexAlphas=V.vertexAlphas,tt.vertexTangents=V.vertexTangents,tt.toneMapping=V.toneMapping}function By(T,V,tt,K,j){V.isScene!==!0&&(V=Gt),Xt.resetTextureUnits();let Tt=V.fog,Ft=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?V.environment:null,Et=q===null?A.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Me.workingColorSpace,Nt=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,Ht=L.get(K.envMap||Ft,Nt),re=K.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,ye=!!tt.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Bt=!!tt.morphAttributes.position,be=!!tt.morphAttributes.normal,cn=!!tt.morphAttributes.color,He=ts;K.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(He=A.toneMapping);let Be=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,Fn=Be!==void 0?Be.length:0,zt=Vt.get(K),$n=w.state.lights;if(Lt===!0&&(At===!0||T!==X)){let Je=T===X&&K.id===G;it.setState(K,T,Je)}let Re=!1,_r=!1;K.version===zt.__version?zt.needsLights&&zt.lightsStateVersion!==$n.state.version||j.isBatchedMesh&&zt.batching===!1||!j.isBatchedMesh&&zt.batching===!0||j.isBatchedMesh&&zt.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&zt.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&zt.instancing===!1||!j.isInstancedMesh&&zt.instancing===!0||j.isSkinnedMesh&&zt.skinning===!1||!j.isSkinnedMesh&&zt.skinning===!0||j.isInstancedMesh&&zt.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&zt.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&zt.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&zt.instancingMorph===!1&&j.morphTexture!==null||zt.envMap!==Ht||K.fog===!0&&zt.fog!==Tt||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==it.numPlanes||zt.numIntersection!==it.numIntersection)||zt.vertexAlphas!==re||zt.vertexTangents!==ye||zt.morphTargets!==Bt||zt.morphNormals!==be||zt.morphColors!==cn||zt.morphTargetsCount!==Fn||zt.numLightProbeGrids!==rg(w.state.lightProbeGridArray)?Re=!0:(zt.outputColorSpace!==Et||zt.toneMapping!==He)&&(_r=!0):(Re=!0,zt.__version=K.version);let On=zt.currentProgram;(Re===!0||_r===!0)&&(On=_r===!0?Oy(K,V,j,Et,He):ya(K,V,j),C&&K.isNodeMaterial&&C.onUpdateProgram(K,On,zt));let ec=!1,Os=!1,yr=!1,Te=On.getUniforms(),An=zt.uniforms;if(Mt.useProgram(On.program)&&(ec=!0,Os=!0,yr=!0),K.id!==G&&(G=K.id,Os=!0),ec||X!==T){Mt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Te.setValue(H,"projectionMatrix",T.projectionMatrix),Te.setValue(H,"viewMatrix",T.matrixWorldInverse);let bn=Te.map.cameraPosition;bn!==void 0&&bn.setValue(H,le.setFromMatrixPosition(T.matrixWorld)),ge.logarithmicDepthBuffer&&Te.setValue(H,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Te.setValue(H,"isOrthographic",T.isOrthographicCamera===!0),X!==T&&(X=T,Os=!0,yr=!0)}if(zt.needsLights&&($n.state.sunShadowMap.length>0&&Te.setValue(H,"sunShadowMap",$n.state.sunShadowMap,Xt),$n.state.directionalShadowMap.length>0&&Te.setValue(H,"directionalShadowMap",$n.state.directionalShadowMap,Xt),$n.state.spotShadowMap.length>0&&Te.setValue(H,"spotShadowMap",$n.state.spotShadowMap,Xt),$n.state.pointShadowMap.length>0&&Te.setValue(H,"pointShadowMap",$n.state.pointShadowMap,Xt)),j.isSkinnedMesh){Te.setOptional(H,j,"bindMatrix"),Te.setOptional(H,j,"bindMatrixInverse");let Je=j.skeleton;Je&&(Je.boneTexture===null&&Je.computeBoneTexture(),Te.setValue(H,"boneTexture",Je.boneTexture,Xt))}j.isBatchedMesh&&(Te.setOptional(H,j,"batchingTexture"),Te.setValue(H,"batchingTexture",j._matricesTexture,Xt),Te.setOptional(H,j,"batchingIdTexture"),Te.setValue(H,"batchingIdTexture",j._indirectTexture,Xt),Te.setOptional(H,j,"batchingColorTexture"),j._colorsTexture!==null&&Te.setValue(H,"batchingColorTexture",j._colorsTexture,Xt));let Ii=tt.morphAttributes;if((Ii.position!==void 0||Ii.normal!==void 0||Ii.color!==void 0)&&ht.update(j,tt,On),(Os||zt.receiveShadow!==j.receiveShadow)&&(zt.receiveShadow=j.receiveShadow,Te.setValue(H,"receiveShadow",j.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&V.environment!==null&&(An.envMapIntensity.value=V.environmentIntensity),An.dfgLUT!==void 0&&(An.dfgLUT.value=XE()),Os){if(Te.setValue(H,"toneMappingExposure",A.toneMappingExposure),zt.needsLights&&zy(An,yr),Tt&&K.fog===!0&&yt.refreshFogUniforms(An,Tt),yt.refreshMaterialUniforms(An,K,k,lt,w.state.transmissionRenderTarget[T.id]),zt.needsLights&&zt.numLightProbeGrids>0){let Je=y,bn=0;for(let cs of w.state.lightProbeGridArray)cs.texture!==null&&(Je.textures[bn]=cs.texture,Je.min[bn]=cs.boundingBox.min,Je.max[bn]=cs.boundingBox.max,Je.resolution[bn]=cs.resolution,bn++);for(let cs in Je)Je[cs].length=bn;An.probesSH.value=Je.textures,An.probesMin.value=Je.min,An.probesMax.value=Je.max,An.probesResolution.value=Je.resolution}Po.upload(H,og(zt),An,Xt)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Po.upload(H,og(zt),An,Xt),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Te.setValue(H,"center",j.center),Te.setValue(H,"modelViewMatrix",j.modelViewMatrix),Te.setValue(H,"normalMatrix",j.normalMatrix),Te.setValue(H,"modelMatrix",j.matrixWorld),K.uniformsGroups!==void 0){let Je=K.uniformsGroups;for(let bn=0,cs=Je.length;bn<cs;bn++){let cg=Je[bn];Wt.update(cg,On),Wt.bind(cg,On)}}return On}function zy(T,V){T.ambientLightColor.needsUpdate=V,T.lightProbe.needsUpdate=V,T.sunLights.needsUpdate=V,T.sunLightShadows.needsUpdate=V,T.directionalLights.needsUpdate=V,T.directionalLightShadows.needsUpdate=V,T.pointLights.needsUpdate=V,T.pointLightShadows.needsUpdate=V,T.spotLights.needsUpdate=V,T.spotLightShadows.needsUpdate=V,T.rectAreaLights.needsUpdate=V,T.hemisphereLights.needsUpdate=V}function Hy(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(T,V,tt){let K=Vt.get(T);K.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),Vt.get(T.texture).__webglTexture=V,Vt.get(T.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:tt,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,V){let tt=Vt.get(T);tt.__webglFramebuffer=V,tt.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(T,V=0,tt=0){q=T,W=V,P=tt;let K=null,j=!1,Tt=!1;if(T){let Et=Vt.get(T);if(Et.__useDefaultFramebuffer!==void 0){Mt.bindFramebuffer(H.FRAMEBUFFER,Et.__webglFramebuffer),Z.copy(T.viewport),F.copy(T.scissor),nt=T.scissorTest,Mt.viewport(Z),Mt.scissor(F),Mt.setScissorTest(nt),G=-1;return}else if(Et.__webglFramebuffer===void 0)Xt.setupRenderTarget(T);else if(Et.__hasExternalTextures)Xt.rebindTextures(T,Vt.get(T.texture).__webglTexture,Vt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let re=T.depthTexture;if(Et.__boundDepthTexture!==re){if(re!==null&&Vt.has(re)&&(T.width!==re.image.width||T.height!==re.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xt.setupDepthRenderbuffer(T)}}let Nt=T.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(Tt=!0);let Ht=Vt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ht[V])?K=Ht[V][tt]:K=Ht[V],j=!0):T.samples>0&&Xt.useMultisampledRTT(T)===!1?K=Vt.get(T).__webglMultisampledFramebuffer:Array.isArray(Ht)?K=Ht[tt]:K=Ht,Z.copy(T.viewport),F.copy(T.scissor),nt=T.scissorTest}else Z.copy(Q).multiplyScalar(k).floor(),F.copy(ft).multiplyScalar(k).floor(),nt=Ot;if(tt!==0&&(K=B),Mt.bindFramebuffer(H.FRAMEBUFFER,K)&&Mt.drawBuffers(T,K),Mt.viewport(Z),Mt.scissor(F),Mt.setScissorTest(nt),j){let Et=Vt.get(T.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+V,Et.__webglTexture,tt)}else if(Tt){let Et=V;for(let Nt=0;Nt<T.textures.length;Nt++){let Ht=Vt.get(T.textures[Nt]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Nt,Ht.__webglTexture,tt,Et)}}else if(T!==null&&tt!==0){let Et=Vt.get(T.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Et.__webglTexture,tt)}G=-1};function lg(T){let V=Vt.get(T);return(V.__readFormat!==T.format||V.__readType!==T.type)&&(V.__readFormat=T.format,V.__readType=T.type,V.__formatReadable=ge.textureFormatReadable(T.format),V.__typeReadable=ge.textureTypeReadable(T.type)),V}this.readRenderTargetPixels=function(T,V,tt,K,j,Tt,Ft,Et=0){if(!(T&&T.isWebGLRenderTarget)){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=Vt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ft!==void 0&&(Nt=Nt[Ft],Array.isArray(Nt)&&(Nt=Nt[0])),Nt){Mt.bindFramebuffer(H.FRAMEBUFFER,Nt);try{let Ht=T.textures[Et],re=Ht.format,ye=Ht.type;T.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Et);let Bt=lg(Ht);if(Bt.__formatReadable===!1){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Bt.__typeReadable===!1){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=T.width-K&&tt>=0&&tt<=T.height-j&&H.readPixels(V,tt,K,j,vt.convert(re),vt.convert(ye),Tt)}finally{let Ht=q!==null?Vt.get(q).__webglFramebuffer:null;Mt.bindFramebuffer(H.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(T,V,tt,K,j,Tt,Ft,Et=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=Vt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ft!==void 0&&(Nt=Nt[Ft],Array.isArray(Nt)&&(Nt=Nt[0])),Nt)if(V>=0&&V<=T.width-K&&tt>=0&&tt<=T.height-j){Mt.bindFramebuffer(H.FRAMEBUFFER,Nt);let Ht=T.textures[Et],re=Ht.format,ye=Ht.type;T.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Et);let Bt=lg(Ht);if(Bt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Bt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let be=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,be),H.bufferData(H.PIXEL_PACK_BUFFER,Tt.byteLength,H.STREAM_READ),H.readPixels(V,tt,K,j,vt.convert(re),vt.convert(ye),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let cn=q!==null?Vt.get(q).__webglFramebuffer:null;Mt.bindFramebuffer(H.FRAMEBUFFER,cn);let He=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await T0(H,He,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,be),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Tt),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(be),H.deleteSync(He),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,V=null,tt=0){let K=Math.pow(2,-tt),j=Math.floor(T.image.width*K),Tt=Math.floor(T.image.height*K),Ft=V!==null?V.x:0,Et=V!==null?V.y:0;Xt.setTexture2D(T,0),H.copyTexSubImage2D(H.TEXTURE_2D,tt,0,0,Ft,Et,j,Tt),Mt.unbindTexture()},this.copyTextureToTexture=function(T,V,tt=null,K=null,j=0,Tt=0){let Ft,Et,Nt,Ht,re,ye,Bt,be,cn,He=T.isCompressedTexture?T.mipmaps[Tt]:T.image;if(tt!==null)Ft=tt.max.x-tt.min.x,Et=tt.max.y-tt.min.y,Nt=tt.isBox3?tt.max.z-tt.min.z:1,Ht=tt.min.x,re=tt.min.y,ye=tt.isBox3?tt.min.z:0;else{let Te=Math.pow(2,-j);Ft=Math.floor(He.width*Te),Et=Math.floor(He.height*Te),T.isDataArrayTexture?Nt=He.depth:T.isData3DTexture?Nt=Math.floor(He.depth*Te):Nt=1,Ht=0,re=0,ye=0}K!==null?(Bt=K.x,be=K.y,cn=K.z):(Bt=0,be=0,cn=0);let Be=vt.convert(V.format),Fn=vt.convert(V.type),zt;V.isData3DTexture?(Xt.setTexture3D(V,0),zt=H.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Xt.setTexture2DArray(V,0),zt=H.TEXTURE_2D_ARRAY):(Xt.setTexture2D(V,0),zt=H.TEXTURE_2D),Mt.activeTexture(H.TEXTURE0),Mt.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,V.flipY),Mt.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),Mt.pixelStorei(H.UNPACK_ALIGNMENT,V.unpackAlignment);let $n=Mt.getParameter(H.UNPACK_ROW_LENGTH),Re=Mt.getParameter(H.UNPACK_IMAGE_HEIGHT),_r=Mt.getParameter(H.UNPACK_SKIP_PIXELS),On=Mt.getParameter(H.UNPACK_SKIP_ROWS),ec=Mt.getParameter(H.UNPACK_SKIP_IMAGES);Mt.pixelStorei(H.UNPACK_ROW_LENGTH,He.width),Mt.pixelStorei(H.UNPACK_IMAGE_HEIGHT,He.height),Mt.pixelStorei(H.UNPACK_SKIP_PIXELS,Ht),Mt.pixelStorei(H.UNPACK_SKIP_ROWS,re),Mt.pixelStorei(H.UNPACK_SKIP_IMAGES,ye);let Os=T.isDataArrayTexture||T.isData3DTexture,yr=V.isDataArrayTexture||V.isData3DTexture;if(T.isDepthTexture){let Te=Vt.get(T),An=Vt.get(V),Ii=Vt.get(Te.__renderTarget),Je=Vt.get(An.__renderTarget);Mt.bindFramebuffer(H.READ_FRAMEBUFFER,Ii.__webglFramebuffer),Mt.bindFramebuffer(H.DRAW_FRAMEBUFFER,Je.__webglFramebuffer);for(let bn=0;bn<Nt;bn++)Os&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Vt.get(T).__webglTexture,j,ye+bn),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Vt.get(V).__webglTexture,Tt,cn+bn)),H.blitFramebuffer(Ht,re,Ht+Ft,re+Et,Bt,be,Bt+Ft,be+Et,H.DEPTH_BUFFER_BIT,H.NEAREST);Mt.bindFramebuffer(H.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(j!==0||T.isRenderTargetTexture||Vt.has(T)){let Te=Vt.get(T),An=Vt.get(V);Mt.bindFramebuffer(H.READ_FRAMEBUFFER,N),Mt.bindFramebuffer(H.DRAW_FRAMEBUFFER,$);for(let Ii=0;Ii<Nt;Ii++)Os?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Te.__webglTexture,j,ye+Ii):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Te.__webglTexture,j),yr?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,An.__webglTexture,Tt,cn+Ii):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,An.__webglTexture,Tt),j!==0?H.blitFramebuffer(Ht,re,Ht+Ft,re+Et,Bt,be,Bt+Ft,be+Et,H.COLOR_BUFFER_BIT,H.NEAREST):yr?H.copyTexSubImage3D(zt,Tt,Bt,be,cn+Ii,Ht,re,Ft,Et):H.copyTexSubImage2D(zt,Tt,Bt,be,Ht,re,Ft,Et);Mt.bindFramebuffer(H.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else yr?T.isDataTexture||T.isData3DTexture?H.texSubImage3D(zt,Tt,Bt,be,cn,Ft,Et,Nt,Be,Fn,He.data):V.isCompressedArrayTexture?H.compressedTexSubImage3D(zt,Tt,Bt,be,cn,Ft,Et,Nt,Be,He.data):H.texSubImage3D(zt,Tt,Bt,be,cn,Ft,Et,Nt,Be,Fn,He):T.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Tt,Bt,be,Ft,Et,Be,Fn,He.data):T.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Tt,Bt,be,He.width,He.height,Be,He.data):H.texSubImage2D(H.TEXTURE_2D,Tt,Bt,be,Ft,Et,Be,Fn,He);Mt.pixelStorei(H.UNPACK_ROW_LENGTH,$n),Mt.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Re),Mt.pixelStorei(H.UNPACK_SKIP_PIXELS,_r),Mt.pixelStorei(H.UNPACK_SKIP_ROWS,On),Mt.pixelStorei(H.UNPACK_SKIP_IMAGES,ec),Tt===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&H.generateMipmap(zt),Mt.unbindTexture()},this.initRenderTarget=function(T){Vt.get(T).__webglFramebuffer===void 0&&Xt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Xt.setTextureCube(T,0):T.isData3DTexture?Xt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Xt.setTexture2DArray(T,0):Xt.setTexture2D(T,0),Mt.unbindTexture()},this.resetState=function(){W=0,P=0,q=null,Mt.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Me._getDrawingBufferColorSpace(t),e.unpackColorSpace=Me._getUnpackColorSpace()}};var gx={type:"change"},Zf={type:"start"},vx={type:"end"},jh=new Xs,xx=new Cn,qE=Math.cos(70*es.DEG2RAD),pn=new U,ei=2*Math.PI,Ce={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Yf=1e-6,Qh=class extends tl{constructor(t,e=null){super(t,e),this.state=Ce.NONE,this.target=new U,this.cursor=new U,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:wi.ROTATE,MIDDLE:wi.DOLLY,RIGHT:wi.PAN},this.touches={ONE:Bi.ROTATE,TWO:Bi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new U,this._lastQuaternion=new Fe,this._lastTargetPosition=new U,this._quat=new Fe().setFromUnitVectors(t.up,new U(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new wo,this._sphericalDelta=new wo,this._scale=1,this._panOffset=new U,this._rotateStart=new kt,this._rotateEnd=new kt,this._rotateDelta=new kt,this._panStart=new kt,this._panEnd=new kt,this._panDelta=new kt,this._dollyStart=new kt,this._dollyEnd=new kt,this._dollyDelta=new kt,this._dollyDirection=new U,this._mouse=new kt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=ZE.bind(this),this._onPointerDown=YE.bind(this),this._onPointerUp=KE.bind(this),this._onContextMenu=iT.bind(this),this._onMouseWheel=QE.bind(this),this._onKeyDown=tT.bind(this),this._onTouchStart=eT.bind(this),this._onTouchMove=nT.bind(this),this._onMouseDown=JE.bind(this),this._onMouseMove=jE.bind(this),this._interceptControlDown=sT.bind(this),this._interceptControlUp=rT.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Ce.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(gx),this.update(),this.state=Ce.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;pn.copy(e).sub(this.target),pn.applyQuaternion(this._quat),this._spherical.setFromVector3(pn),this.autoRotate&&this.state===Ce.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=ei:i>Math.PI&&(i-=ei),s<-Math.PI?s+=ei:s>Math.PI&&(s-=ei),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(pn.setFromSpherical(this._spherical),pn.applyQuaternion(this._quatInverse),e.copy(this.target).add(pn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=pn.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new U(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new U(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=pn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(jh.origin.copy(this.object.position),jh.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(jh.direction))<qE?this.object.lookAt(this.target):(xx.setFromNormalAndCoplanarPoint(this.object.up,this.target),jh.intersectPlane(xx,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Yf||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Yf||this._lastTargetPosition.distanceToSquared(this.target)>Yf?(this.dispatchEvent(gx),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?ei/60*this.autoRotateSpeed*t:ei/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){pn.setFromMatrixColumn(e,0),pn.multiplyScalar(-t),this._panOffset.add(pn)}_panUp(t,e){this.screenSpacePanning===!0?pn.setFromMatrixColumn(e,1):(pn.setFromMatrixColumn(e,0),pn.crossVectors(this.object.up,pn)),pn.multiplyScalar(t),this._panOffset.add(pn)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;pn.copy(s).sub(this.target);let r=pn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(ei*this._rotateDelta.x/e.clientHeight),this._rotateUp(ei*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(ei*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-ei*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(ei*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-ei*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(ei*this._rotateDelta.x/e.clientHeight),this._rotateUp(ei*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new kt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function YE(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function ZE(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function KE(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(vx),this.state=Ce.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function JE(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case wi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Ce.DOLLY;break;case wi.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Ce.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Ce.ROTATE}break;case wi.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Ce.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Ce.PAN}break;default:this.state=Ce.NONE}this.state!==Ce.NONE&&this.dispatchEvent(Zf)}function jE(n){switch(this.state){case Ce.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Ce.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Ce.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function QE(n){this.enabled===!1||this.enableZoom===!1||this.state!==Ce.NONE||(n.preventDefault(),this.dispatchEvent(Zf),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(vx))}function tT(n){this.enabled!==!1&&this._handleKeyDown(n)}function eT(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Bi.ROTATE:if(this.enableRotate===!1){this.state=Ce.NONE;break}this._handleTouchStartRotate(n),this.state=Ce.TOUCH_ROTATE;break;case Bi.PAN:if(this.enablePan===!1){this.state=Ce.NONE;break}this._handleTouchStartPan(n),this.state=Ce.TOUCH_PAN;break;default:this.state=Ce.NONE}break;case 2:switch(this.touches.TWO){case Bi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Ce.TOUCH_DOLLY_PAN;break;case Bi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Ce.TOUCH_DOLLY_ROTATE;break;default:this.state=Ce.NONE}break;default:this.state=Ce.NONE}this.state!==Ce.NONE&&this.dispatchEvent(Zf)}function nT(n){switch(this._trackPointer(n),this.state){case Ce.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Ce.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Ce.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Ce.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Ce.NONE}}function iT(n){this.enabled!==!1&&n.preventDefault()}function sT(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function rT(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Kf=new Cn,tu=new bs,No=new kt,Jf=new U,eu=class extends Qh{constructor(t,e){super(t,e),this.screenSpacePanning=!1,this.mouseButtons={LEFT:wi.PAN,MIDDLE:wi.DOLLY,RIGHT:wi.ROTATE},this.touches={ONE:Bi.PAN,TWO:Bi.DOLLY_ROTATE},this._panWorldStart=new U}_handleMouseDownPan(t){if(super._handleMouseDownPan(t),this._panOffset.set(0,0,0),this.screenSpacePanning===!0)return;Kf.setFromNormalAndCoplanarPoint(this.object.up,this.target);let i=this.domElement.getBoundingClientRect();No.x=(t.clientX-i.left)/i.width*2-1,No.y=-((t.clientY-i.top)/i.height)*2+1,tu.setFromCamera(No,this.object),tu.ray.intersectPlane(Kf,this._panWorldStart)}_handleMouseMovePan(t){if(this.screenSpacePanning===!0){super._handleMouseMovePan(t);return}let i=this.domElement.getBoundingClientRect();No.x=(t.clientX-i.left)/i.width*2-1,No.y=-((t.clientY-i.top)/i.height)*2+1,tu.setFromCamera(No,this.object),tu.ray.intersectPlane(Kf,Jf)&&(Jf.sub(this._panWorldStart),this._panOffset.copy(Jf).negate(),this.update())}};var oT={Local:1.35,"Major Collector":1.12,"Minor Arterial":1.04};function fl(n,t=new Map){let{edges:e,nodes:i,signals:s}=n,r=new Uint8Array(i.length),o=new Set(s);for(let y of e)r[y.a]++,r[y.b]++;let a=[],c=[],l=[],h=[],d=[],u=[],f=[],p=(y,M,w,b,S,R,A)=>{let I=M.sp*.44704,C=M.len/I*(oT[M.cls]||1),B=o.has(b)?11:r[b]>2?M.cls==="Local"?6:2.5:0;a.push(w),c.push(b),l.push(y),h.push(S),f.push(R),d.push(C+(M.cls==="Interstate"?0:B)),u.push(Math.max(120,A*R))};e.forEach((y,M)=>{let w=fi(y,t.get(M)),b=y.cap/Math.max(1,y.lf+y.lb);w.f&&p(M,y,y.a,y.b,1,w.f,b),w.b&&p(M,y,y.b,y.a,-1,w.b,b)});let x=a.length,g=i.length,m=new Int32Array(g+1),v=new Int32Array(x);for(let y of a)m[y+1]++;for(let y=0;y<g;y++)m[y+1]+=m[y];let _=m.slice();for(let y=0;y<x;y++)v[_[a[y]]++]=y;return{n:g,m:x,from:Int32Array.from(a),to:Int32Array.from(c),edge:l,dir:h,lanes:f,t0:Float64Array.from(d),cap:Float64Array.from(u),start:m,order:v}}function fi(n,t){let e=Math.max(1,n.lf+n.lb);if(!t)return{f:n.lf,b:n.lb};if(t==="closed")return{f:0,b:0};if(t==="fwd")return{f:e,b:0};if(t==="rev")return{f:0,b:e};if(t[0]==="L"){let[i,s]=t.slice(1).split(",").map(Number);return{f:i,b:s}}return{f:Math.max(1,Math.ceil(e/2)),b:Math.max(1,Math.floor(e/2))}}function aT(n,t,e,i,s){i.fill(1/0),s.fill(-1),i[e]=0;let r=[e],o=[0];for(;r.length;){let a=r[0],c=o[0],l=r.pop(),h=o.pop();if(r.length){let d=0;for(;;){let u=2*d+1;if(u>=r.length||(u+1<r.length&&o[u+1]<o[u]&&u++,o[u]>=h))break;r[d]=r[u],o[d]=o[u],d=u}r[d]=l,o[d]=h}if(!(c>i[a]))for(let d=n.start[a];d<n.start[a+1];d++){let u=n.order[d],f=n.to[u],p=c+t[u];if(p<i[f]-1e-9){i[f]=p,s[f]=u;let x=r.length;for(r.push(f),o.push(p);x;){let g=x-1>>1;if(o[g]<=p)break;r[x]=r[g],o[x]=o[g],x=g}r[x]=f,o[x]=p}}}}var jf=(n,t,e)=>n.t0[t]*(1+.15*Math.min(40,(e/n.cap[t])**4));async function nu(n,t,e,{iters:i=14,scale:s=1,tick:r,keep:o=3}={}){let a=t.length,c=new Float64Array(n.m),l=Float64Array.from(n.t0),h=new Float64Array(n.n),d=new Int32Array(n.n),u=new Float64Array(n.n),f=[],p=0;for(let m=1;m<=i;m++){let v=new Float64Array(n.m),_=m>i-o?[]:null;p=0;for(let M=0;M<a;M++){aT(n,l,t[M],h,d),_&&_.push(d.slice());for(let w=0;w<a;w++){let b=e[M*a+w]*s;if(!b||w===M)continue;let S=t[w];if(h[S]===1/0){p+=b;continue}for(;S!==t[M];){let R=d[S];v[R]+=b,S=n.from[R]}}}_&&f.push(_);let y=1/m;for(let M=0;M<n.m;M++)c[M]+=y*(v[M]-c[M]),l[M]=jf(n,M,c[M]);r&&await r(m/i)}let x=0,g=0;for(let m=0;m<n.m;m++)x+=c[m]*l[m]/3600;return{v:c,t:l,trees:f,lost:p,vht:x}}var tp={left:1,straight:2,right:4},ze={mergeSpeed:20,mergeLength:60,shortLink:50,throughBend:1.3,maxSetback:25,floor:3,bend:2,margin:1,minSin:.26,armSample:8,keep:8,lateral:2,fork:40,minTurn:3,near:2.2,step:.5,firstId:1e7},ni=(n,t)=>Math.atan2(-(t[1]-n[1]),t[0]-n[0]),Qf=2*Math.PI,ep=n=>(n%Qf+Qf)%Qf,ko=n=>ep(n+Math.PI)-Math.PI;function pl(n){let t=[0];for(let e=1;e<n.length;e++)t.push(t[e-1]+Math.hypot(n[e][0]-n[e-1][0],n[e][1]-n[e-1][1]));return t}function np(n,t,e){let i=1;for(;i<t.length-1&&t[i]<e;)i++;let s=t[i]-t[i-1],r=s>0?Math.min(1,Math.max(0,(e-t[i-1])/s)):0;return[n[i-1][0]+(n[i][0]-n[i-1][0])*r,n[i-1][1]+(n[i][1]-n[i-1][1])*r]}function lT(n,t,e){let i=pl(n),s=i[i.length-1]-e;if(t<=0&&e<=0)return n;let r=[np(n,i,t)];for(let o=1;o<n.length-1;o++)i[o]>t&&i[o]<s&&r.push(n[o]);return r.push(np(n,i,s)),r}function _x(n,t=0,e=0){if(n.points.length<2)throw new Error(`edge ${n.id} needs at least two points`);let i=pl(n.points),s=i[i.length-1],r=lT(n.points,t,e),o=pl(r),a=o[o.length-1],c=(n.bay??0)>0,l=n.lanes+(c?1:0);return{...n,points:r,cum:o,length:a,fullLength:s,trimStart:t,headingIn:ni(r[0],r[1]),headingOut:ni(r[r.length-2],r[r.length-1]),priority:n.priority??0,inAngle:ep(ni(r[r.length-2],r[r.length-1])+Math.PI),outAngle:ep(ni(r[0],r[1])),exits:0,merging:!1,laneWidth:n.width?Math.min(3.2,n.width/(n.oneway?l:2*l)):3.2,totalLanes:l,bayLane:c?n.lanes:-1,bayStart:c?a-Math.min(n.bay,a):1/0}}var ip=(n,t)=>`${n}>${t}`;function cT(n){let t=new Map;for(let i of n.edges){let s=i.width??i.lanes*3.2*(i.oneway?1:2),r=(i.lanes-1)*Math.min(3.2,s/(i.oneway?i.lanes:2*i.lanes))/2;for(let[o,a,c,l]of[[i.from,i.to,i.points,2],[i.to,i.from,[...i.points].reverse(),1]]){let h=np(c,pl(c),ze.armSample),d=ni(c[0],h),u=t.get(o)??new Map;t.set(o,u);let f=ip(i.base,a),p=u.get(f);u.set(f,{angle:d,width:Math.max(p?.width??0,s),side:Math.max(p?.side??0,r),flow:(p?.flow??0)|l})}}let e=new Map;for(let[i,s]of t)for(let[r,o]of s){let a=0;for(let[c,l]of s){if(c===r)continue;let h=Math.abs(ko(l.angle-o.angle)),d=Math.sin(h);if(d<ze.minSin){Math.cos(h)>0&&o.flow!==3&&l.flow!==3&&o.flow!==l.flow&&(a=Math.max(a,(ze.near+o.side+l.side)/Math.max(d,.001)));continue}a=Math.max(a,(l.width/2+o.width/2*Math.cos(h))/d)}a=Math.max(a,s.size>=3?ze.floor:s.size===2?ze.bend:0),e.set(`${i}:${r}`,a>0?Math.min(ze.maxSetback,a+ze.margin):0)}return e}var kr=class{constructor(t){this.spec=t;let e=cT(t);for(let i of t.edges){let s=pl(i.points),r=s[s.length-1],o=e.get(`${i.from}:${ip(i.base,i.to)}`)??0,a=e.get(`${i.to}:${ip(i.base,i.from)}`)??0,c=r-ze.keep;if(c<=0)o=a=0;else if(o+a>c){let u=c/(o+a);o*=u,a*=u}let l=_x(i,o,a);this.edges.set(i.id,l);let h=this.out.get(i.from)??[];h.push(l),this.out.set(i.from,h);let d=this.into.get(i.to)??[];d.push(l),this.into.set(i.to,d)}for(let i of this.edges.values()){let s=(this.out.get(i.to)??[]).filter(c=>c.base!==i.base&&!c.busOnly);if(!s.length||s.some(c=>Do(i,c)==="straight"))continue;let r=s.filter(c=>c.name&&c.name===i.name),a=(r.length?r:s.filter(c=>c.priority>=i.priority)).sort((c,l)=>Math.abs(iu(i,c))-Math.abs(iu(i,l)))[0];a&&Math.abs(iu(i,a))<ze.throughBend&&(i.through=a)}for(let i of this.edges.values()){for(let o of this.out.get(i.to)??[])o.base!==i.base&&!o.busOnly&&(i.exits|=tp[Do(i,o)]);let s=(this.out.get(i.to)??[]).filter(o=>o.base!==i.base&&!o.busOnly&&Do(i,o)==="straight");if(s.length<2||i.lanes<2)continue;let r=s.reduce((o,a)=>a.priority*100+a.lanes>o.priority*100+o.lanes?a:o);for(let o of s){if(o===r||o.priority>=r.priority)continue;let a=Math.max(1,Math.min(o.lanes,i.lanes-1)),c=(1<<i.lanes)-1,l=hT(r,o);(i.branchLanes??=new Map).set(o.id,l?(1<<a)-1:c&~((1<<i.lanes-a)-1))}}for(let i of this.edges.values()){let s=(this.out.get(i.to)??[]).filter(c=>c.base!==i.base&&!c.busOnly);if(i.busOnly||s.length!==1)continue;let r=s[0],o=(this.into.get(i.to)??[]).filter(c=>c!==i&&!c.busOnly&&(c.priority>i.priority&&c.lanes>=i.lanes||c.priority===i.priority&&c.lanes>i.lanes&&Math.abs(Math.sin(i.headingOut-c.headingOut))<ze.minSin)&&Do(c,r)==="straight"&&Es(c,r)&1),a=o[0];o.length===1&&Math.max(a.speed,i.speed)>=ze.mergeSpeed&&a.length>=ze.mergeLength&&(i.mergeInto=a,a.merging=!0)}for(let i of t.signals){let s={...i,cycle:i.phases.reduce((r,o)=>r+o.duration,0)};for(let r of this.edges.values())r.to===i.node&&(r.signal=s)}for(let i of t.bridges??[]){for(let s of i.gates)this.edge(s).gate=i;for(let s of i.landings)this.edge(s).landing=i}}edges=new Map;out=new Map;into=new Map;junctions=new Map;connectors=new Map;foes=new Map;nextId=ze.firstId;edge(t){let e=this.edges.get(t);if(!e)throw new Error(`unknown edge ${t}`);return e}connector(t,e,i){let s=`${t.id}:${e}:${i.id}`,r=this.connectors.get(s);if(r)return r;let o=t.base===i.base?"left":Do(t,i),a=Es(t,i),c=[];for(let P=0;P<t.totalLanes;P++)a&1<<P&&c.push(P);let l=c.indexOf(e),h=i.lanes,d=Math.min(0,h-c.length),u=Math.max(0,h-c.length),f=Math.max(d,Math.min(u,Math.round((Jn(i,0)-Jn(t,c[0]??0))/i.laneWidth))),p=l<0?o==="left"?h-1:0:o==="left"?Math.min(h-1,Math.max(0,h-c.length+l)):o==="straight"?Math.min(h-1,Math.max(0,l+f)):Math.min(l,h-1),[x,g]=ss(t,t.length,Jn(t,e)),[m,v]=ss(i,0,Jn(i,p)),_=t.headingOut,y=i.headingIn,M=Math.hypot(m-x,v-g),w=t.base===i.base?Math.max(6,M*.6):M*(o==="straight"?.33:.45),b=[x+Math.cos(_)*w,g-Math.sin(_)*w],S=[m-Math.cos(y)*w,v+Math.sin(y)*w],R=Math.max(8,Math.ceil((M+2*w)/.75)),A=[];for(let P=0;P<=R;P++){let q=P/R,G=1-q;A.push([G*G*G*x+3*G*G*q*b[0]+3*G*q*q*S[0]+q*q*q*m,G*G*G*g+3*G*G*q*b[1]+3*G*q*q*S[1]+q*q*q*v])}M<.3&&A.splice(1,A.length-1,[x+Math.cos(_)*.5,g-Math.sin(_)*.5]);let I=Math.abs(ko(y-_)),C=Math.min(t.speed,i.speed),B=I<.25?C:Math.min(C,Math.max(ze.minTurn,Math.sqrt(ze.lateral*Math.max(1,M/(2*Math.sin(I/2)))))),N=this.nextId++,$=_x({id:N,base:t.base,from:t.to,to:t.to,points:A,lanes:1,speed:B,oneway:!0,width:3.2,priority:t.priority,name:`${t.name??""} to ${i.name??""}`});$.connector={node:t.to,from:t,to:i,srcLane:e,dstLane:p,turn:o},this.edges.set(N,$),this.connectors.set(s,$);let W=this.junctions.get(t.to)??[];return W.push($),this.junctions.set(t.to,W),$}foe(t,e){let i=t.id>e.id,s=i?`${e.id}:${t.id}`:`${t.id}:${e.id}`,r=this.foes.get(s);return r===void 0&&(r=i?bx(e,t):bx(t,e),this.foes.set(s,r)),r&&i?{inA:r.inB,outA:r.outB,inB:r.inA,outB:r.outA,merge:r.merge}:r}};function yx(n,t){let e=-1,i=-1;for(let s=0;s<=n.length+1e-9;s+=ze.step){let[r,o]=tr(n,s),a=1/0;for(let c=1;c<t.points.length;c++){let l=t.points[c-1],h=t.points[c],d=h[0]-l[0],u=h[1]-l[1],f=d*d+u*u,p=f>0?Math.min(1,Math.max(0,((r-l[0])*d+(o-l[1])*u)/f)):0;a=Math.min(a,Math.hypot(r-l[0]-d*p,o-l[1]-u*p))}a<ze.near&&(e<0&&(e=s),i=s)}return e<0?null:[e,Math.min(n.length,i+ze.step)]}function bx(n,t){let e=n.connector,i=t.connector,s=e.to===i.to&&e.dstLane===i.dstLane,r=yx(n,t),o=yx(t,n);return s?{inA:r?.[0]??n.length,outA:n.length,inB:o?.[0]??t.length,outB:t.length,merge:s}:!r||!o?null:{inA:r[0],outA:r[1],inB:o[0],outB:o[1],merge:s}}function ss(n,t,e){let{points:i,cum:s}=n,r=1;for(;r<s.length-1&&s[r]<t;)r++;let o=i[r-1],a=i[r],c=s[r]-s[r-1],l=c>0?Math.min(1,Math.max(0,(t-s[r-1])/c)):0,h=ni(o,a),d=Math.min(4,c/2);d>0&&r>1&&t-s[r-1]<d?h=Mx(ni(i[r-2],o),h,.5+.5*(t-s[r-1])/d):d>0&&r<s.length-1&&s[r]-t<d&&(h=Mx(h,ni(a,i[r+1]),.5-.5*(s[r]-t)/d));let u=o[0]+(a[0]-o[0])*l,f=o[1]+(a[1]-o[1])*l;return[u+Math.sin(h)*e,f+Math.cos(h)*e,h]}var Mx=(n,t,e)=>n+ko(t-n)*e;function tr(n,t){let{points:e,cum:i}=n,s=1;for(;s<i.length-1&&i[s]<t;)s++;let r=e[s-1],o=e[s],a=i[s]-i[s-1],c=a>0?Math.min(1,Math.max(0,(t-i[s-1])/a)):0;return[r[0]+(o[0]-r[0])*c,r[1]+(o[1]-r[1])*c,ni(r,o)]}function iu(n,t){return ko(t.headingIn-n.headingOut)}function hT(n,t){let[e,i]=tr(t,Math.min(t.length,ze.fork)),s=1/0,r=0;for(let o=0;o<=Math.min(n.length,ze.fork*3);o+=ze.step*4){let[a,c,l]=tr(n,o),h=Math.hypot(e-a,i-c);h<s&&(s=h,r=(e-a)*Math.sin(l)+(i-c)*Math.cos(l))}return r>0}function Do(n,t){if(n.through===t)return"straight";let e=iu(n,t);return e>.5?"left":e<-.5?"right":"straight"}function Jn(n,t){let e=n.totalLanes;return(n.oneway?e/2-t-.5:e-t-.5)*n.laneWidth}function Es(n,t){let e=(1<<n.lanes)-1;if(!t)return e;let i=Do(n,t),s=n.bayLane>=0?1<<n.bayLane:0,r=n.branchLanes?.get(t.id);if(r)return r;if(n.exits===tp[i]||n.length<ze.shortLink)return e|(i==="left"?s:0);if(!(n.exits&tp.straight)&&n.lanes>1){let o=Math.ceil(n.lanes/2);if(i==="right")return(1<<o)-1;if(i==="left")return e&~((1<<n.lanes-o)-1)|s}return i==="left"?1<<n.lanes-1|s:i==="right"?1:e}var Vn={saturationPerLane:1800,yellow:3,lostPerPhase:4,minCycle:50,maxCycle:120,minGreen:7,sameAxis:.5,arterialPriority:3,maxLink:600},sp={turn:.5,minVolume:120,product:[5e4,9e4,11e4]},wx=(n,t)=>Math.atan2(-(t[1]-n[1]),t[0]-n[0]),er=n=>wx(n.points[n.points.length-2],n.points[n.points.length-1]),rp=n=>wx(n.points[0],n.points[1]),op=(n,t)=>Math.abs(Math.sin(n-t))<Vn.sameAxis;function uT(n){let t=0;for(let e=1;e<n.points.length;e++)t+=Math.hypot(n.points[e][0]-n.points[e-1][0],n.points[e][1]-n.points[e-1][1]);return t}function dT(n){let t=Math.min(.9,n.reduce((a,c)=>a+c,0)),e=n.length*Vn.lostPerPhase,s=Math.min(Vn.maxCycle,Math.max(Vn.minCycle,(1.5*e+5)/(1-t)))-e,r=n.reduce((a,c)=>a+Math.max(c,.01),0),o=n.map(a=>Math.max(Vn.minGreen,s*Math.max(a,.01)/r));return{cycle:o.reduce((a,c)=>a+c,0)+e,greens:o}}var fT=n=>Math.atan2(Math.sin(n),Math.cos(n));function pT(n,t,e,i){let s=f=>e(f.id)/(Vn.saturationPerLane*f.lanes),r={green:n,ratio:Math.max(...n.map(s))};if(n.length!==2)return[r];let[o,a]=n;if(Math.cos(er(o)-er(a))>-.5)return[r];let c=f=>t.filter(p=>p.base!==f.base&&fT(rp(p)-er(f))>sp.turn).reduce((p,x)=>p+i(f.id,x.id),0),l=(f,p)=>{let x=c(f);return x>=sp.minVolume&&x*e(p.id)>=sp.product[Math.min(p.lanes,3)-1]},h=l(o,a),d=l(a,o);if(h&&d)return[{green:[o],ratio:s(o)},{green:[a],ratio:s(a)}];let u=h?o:d?a:void 0;return u?[{green:[u],ratio:c(u)/Vn.saturationPerLane},r]:[r]}function Ex(n,t,e){let i=new Map,s=new Map;for(let o of n.edges)i.set(o.to,[...i.get(o.to)??[],o]),s.set(o.from,[...s.get(o.from)??[],o]);let r=[];for(let o of n.signals){let a=i.get(o.node)??[];if(!a.length)continue;let c=a.reduce((x,g)=>(g.priority??0)*1e4+t(g.id)>(x.priority??0)*1e4+t(x.id)?g:x),l=er(c),h=s.get(o.node)??[],d=e??((x,g)=>{let v=h.filter(_=>_.base!==n.edges.find(y=>y.id===x)?.base).reduce((_,y)=>_+t(y.id),0);return v?t(x)*t(g)/v:0}),f=[a.filter(x=>op(er(x),l)),a.filter(x=>!op(er(x),l))].filter(x=>x.length).flatMap(x=>pT(x,h,t,d)),{greens:p}=dT(f.map(x=>x.ratio));r.push({node:o.node,offset:0,yellow:Vn.yellow,source:"estimated",flowRatio:f.reduce((x,g)=>x+g.ratio,0),phases:f.map((x,g)=>({duration:p[g]+Vn.lostPerPhase,green:x.green.map(m=>m.id)}))})}return gT(n,r),r}function Sx(n,t){let e=0;for(let i of n.phases){if(i.green.some(t))return e;e+=i.duration}return 0}function mT(n,t){let e=n.phases.reduce((r,o)=>r+o.duration,0),i=n.phases.length*Vn.lostPerPhase,s=(t-i)/Math.max(1,e-i);n.phases=n.phases.map(r=>({...r,duration:(r.duration-Vn.lostPerPhase)*s+Vn.lostPerPhase}))}function gT(n,t){let e=new Map(t.map(a=>[a.node,a])),i=new Map(n.edges.map(a=>[a.id,a])),s=new Map;for(let a of n.edges)s.set(a.from,[...s.get(a.from)??[],a]);let r=new Map;for(let a of t)for(let c of s.get(a.node)??[]){if((c.priority??0)<Vn.arterialPriority)continue;let l=c,h=0,d=0,u=new Set;for(;l&&h<Vn.maxLink&&!u.has(l.id);){u.add(l.id);let f=uT(l);if(h+=f,d+=f/l.speed,e.has(l.to)&&l.to!==a.node){r.set(a.node,[...r.get(a.node)??[],{to:l.to,time:d,first:c,last:l}]);break}let p=er(l),x=l;l=(s.get(l.to)??[]).find(g=>g.base!==x.base&&(g.priority??0)>=Vn.arterialPriority&&Math.cos(rp(g)-p)>Math.cos(Vn.sameAxis))}}let o=new Set;for(let a of[...t].sort((c,l)=>l.flowRatio-c.flowRatio)){if(o.has(a.node))continue;o.add(a.node);let c=a.phases.reduce((h,d)=>h+d.duration,0),l=[a];for(;l.length;){let h=l.shift();for(let d of r.get(h.node)??[]){let u=e.get(d.to);if(o.has(u.node))continue;o.add(u.node),mT(u,c);let f=rp(d.first),p=Sx(h,g=>op(er(i.get(g)),f)),x=Sx(u,g=>g===d.last.id);u.offset=h.offset+p+d.time-x,l.push(u)}}}}var xT=.44704,vT=52,_T=3,yT=7.3,bT=.75,MT=2.8,ST=40,wT=45,ET=.4,TT=.26,AT=/\bCrossover\b/i,Uo={name:"Casco Bay Bridge",gate:"Route 77 Sb",landing:"Route 77 Nb",warn:10,closed:420,hours:[5,13,21]},RT={Interstate:5,"Other Freeway or Expressway":5,"Other Principal Arterial":4,"Minor Arterial":3,"Major Collector":2,Local:1};function ru(n,t,e,i,s){let r=new Uint8Array(n.n),o=new Uint8Array(n.n);for(let m=0;m<n.m;m++)r[n.to[m]]++,o[n.from[m]]++;let a=Array.from({length:n.n},()=>[]);for(let m=0;m<n.m;m++)a[n.from[m]].push(m);let c=m=>{let v=t.edges[n.edge[m]].P;return n.dir[m]>0?[v[0],v[1]]:[v[v.length-1],v[v.length-2]]},l=(m,v)=>a[n.to[m]].some(_=>{if(n.edge[_]===n.edge[m]||e?.[n.edge[_]])return!1;let[y,M]=c(_),w=Math.atan2(M[1]-y[1],M[0]-y[0])-v;return Math.cos(w)>0&&Math.abs(Math.sin(w))<TT}),h=[],d=[];for(let m=0;m<n.m;m++){let v=n.edge[m],_=t.edges[v],y=n.dir[m]>0;if(AT.test(_.n??""))continue;let M=y?_.P:_.P.slice().reverse(),w=M[M.length-1],b=M[M.length-2],S=0;for(let B=1;B<M.length;B++)S+=Math.hypot(M[B][0]-M[B-1][0],M[B][1]-M[B-1][1]);let R=!e?.[v],A=n.lanes[m],C=_.w/(R?A+1:2*(A+1))>=MT&&S>=ST&&o[n.to[m]]>=3&&!(R&&l(m,Math.atan2(b[1]-w[1],b[0]-w[0])))?Math.min(wT,S*ET):0;h.push({id:m,base:v,from:n.from[m],to:n.to[m],points:M,lanes:n.lanes[m],speed:_.sp*xT,oneway:R,width:_.w,reversed:!y,priority:(RT[_.cls??""]??1)-(/\bRamp\b/i.test(_.n??"")?1:0),...C?{bay:C}:{},..._.n?{name:_.n}:{}}),d[m]=Math.abs(Math.sin(Math.atan2(w[1]-b[1],w[0]-b[0])+bT))>Math.SQRT1_2?1:0}let u=t.signals.filter(m=>r[m]>=3).map(m=>{let v=h.filter(_=>_.to===m);return{node:m,offset:-m*yT,yellow:_T,source:"guess",phases:[1,0].map(_=>({duration:vT/2,green:v.filter(y=>d[y.id]===_).map(y=>y.id)}))}}),f=h.filter(m=>m.name===Uo.gate&&!o[m.to]).map(m=>m.id),p=h.filter(m=>m.name===Uo.landing&&!r[m.from]).map(m=>m.id),x=f.length&&p.length?[{name:Uo.name,gates:f,landings:p,warn:Uo.warn,openings:Uo.hours.map(m=>({at:m*3600,duration:Uo.closed})),source:"guess"}]:[],g={version:"0.11",nodes:t.nodes.map(([m,v],_)=>({id:_,x:m/10,z:v/10})),edges:h,signals:u,bridges:x};return i&&(g.signals=Ex(g,m=>i[m]??0,s&&((m,v)=>s.get(CT(m,v))??0))),g}function ou(n,t,e){for(let i of n.edges.values())if(!i.connector&&i.base===t&&!i.reversed===e)return i}var Ur=(n,t)=>n.reversed?n.fullLength-n.trimStart-t:t-n.trimStart,ap=(n,t)=>n.reversed?n.fullLength-n.trimStart-t:n.trimStart+t,CT=(n,t)=>n*1e5+t;var su=class{constructor(t,e,i,s,r){this.g=t;this.zones=e;this.res=s;this.net=r;this.cum=new Float64Array(i.length);let o=0;for(let a=0;a<i.length;a++)o+=i[a],this.cum[a]=o;this.tot=o}cum;tot;route(t){let{cum:e,zones:i,res:s,g:r}=this,o=t()*this.tot,a=0,c=e.length-1;for(;a<c;){let x=a+c>>1;e[x]<o?a=x+1:c=x}let l=i.length,h=a/l|0,d=a%l;if(h===d)return null;let u=s.trees[t()*s.trees.length|0][h],f=[],p=i[d];for(;p!==i[h];){let x=u[p];if(x<0||this.net&&!this.net.edges.has(x))return null;f.push(x),p=r.from[x]}return f.reverse()}startOn(t,e){let i=0;for(let o of t)i+=this.res.t[o];let s=e()*i,r=0;for(;r<t.length-1&&(s-=this.res.t[t[r]])>0;)r++;return r}};var Ei={taper:60,splay:30,blend:30,step:6,reach:400},PT=n=>{let t=[];for(let e=0;e<n.length;e+=2)t.push([n[e]/10,n[e+1]/10]);return t},IT=n=>n.flatMap(([t,e])=>[Math.round(t*10),Math.round(e*10)]);function au(n){let t=[0];for(let e=1;e<n.length;e++)t.push(t[e-1]+Math.hypot(n[e][0]-n[e-1][0],n[e][1]-n[e-1][1]));return t}function ml(n,t,e){let i=1;for(;i<t.length-1&&t[i]<e;)i++;let s=n[i-1],r=n[i],o=t[i]-t[i-1],a=o>0?Math.min(1,Math.max(0,(e-t[i-1])/o)):0;return[s[0]+(r[0]-s[0])*a,s[1]+(r[1]-s[1])*a,ni(s,r)]}function lu(n,t,e,i){let s=1/0,r=0,o=0;for(let a=1;a<n.length;a++){let c=n[a-1],l=n[a],h=l[0]-c[0],d=l[1]-c[1],u=h*h+d*d;if(u<=0)continue;let f=Math.min(1,Math.max(0,((e-c[0])*h+(i-c[1])*d)/u)),p=Math.hypot(e-c[0]-h*f,i-c[1]-d*f);p<s&&(s=p,r=t[a-1]+f*Math.sqrt(u),o=((i-c[1])*h-(e-c[0])*d)/Math.sqrt(u))}return{u:r,side:o}}var Tx=n=>{let t=Math.min(1,Math.max(0,n));return t*t*(3-2*t)};function Ax(n,t,e,i){let[s,r,o]=ml(n,t,e);return[s+Math.sin(o)*i,r+Math.cos(o)*i]}function Rx(n,t){return{need:((t.width??t.lanes*3.2)+(n.width??n.lanes*3.2))/2,lane:Jn(t,0)+(n.laneWidth+t.laneWidth)/2-Jn(n,n.lanes-1)}}function LT(n,t,e,i){let s=au(n),r=au(t),o=s.at(-1),a=r.at(-1),{need:c,lane:l}=Rx(e,i),h=-1;for(let _=o;_>=Math.max(0,o-Ei.reach);_-=1){let[y,M]=ml(n,s,_),{side:w}=lu(t,r,y,M);if(w<-1)return;if(w>=c){h=_;break}}if(h<0)return;let[d,u]=ml(n,s,h),{u:f}=lu(t,r,d,u),p=a-f;if(f<=0||p<Ei.step*3)return;let x=Math.min(Ei.taper,p/3),g=Math.min(Ei.blend,p/3),m=_=>_>a-x?l*(a-_)/x:c+(l-c)*Tx((_-f)/g),v=n.filter((_,y)=>s[y]<h);v.push([d,u]);for(let _=f+Ei.step;_<a-1e-6;_+=Ei.step)v.push(Ax(t,r,_,m(_)));return v.push(n.at(-1)),v}function NT(n,t,e,i){let s=au(n),r=au(t),o=s.at(-1),{need:a,lane:c}=Rx(e,i),l=-1;for(let m=0;m<=Math.min(o,Ei.reach);m+=1){let[v,_]=ml(n,s,m),{side:y}=lu(t,r,v,_);if(y<-1)return;if(y>=a){l=m;break}}if(l<0)return;let[h,d]=ml(n,s,l),{u}=lu(t,r,h,d);if(u<Ei.step*3)return;let f=Math.min(Ei.splay,u/3),p=Math.min(Ei.blend,u/3),x=m=>m<f?c*m/f:a+(c-a)*Tx((u-m)/p),g=[n[0]];for(let m=Ei.step;m<u-1e-6;m+=Ei.step)g.push(Ax(t,r,m,x(m)));g.push([h,d]);for(let m=0;m<n.length;m++)s[m]>l&&g.push(n[m]);return g}function DT(n,t){let e=(n.out.get(t.from)??[]).filter(s=>s!==t&&!s.busOnly&&s.base!==t.base&&Math.cos(s.headingIn-t.headingIn)>0&&Math.abs(Math.sin(s.headingIn-t.headingIn))<ze.minSin),i=e[0];if(!(e.length!==1||!i.oneway||!(i.priority>t.priority||i.priority===t.priority&&i.lanes>t.lanes)))return Math.max(i.speed,t.speed)>=ze.mergeSpeed?i:void 0}function Cx(n,t){let e={...n,edges:n.edges.map(a=>({...a,P:PT(a.p)}))},i=n.edges.map(a=>a.lf>0&&a.lb>0?1:0),s=new kr(ru(t,e,i)),r=new Map(s.spec.edges.map(a=>[a.id,a.points])),o=new Map;for(let a of s.edges.values()){if(a.connector||a.busOnly||!a.oneway||o.has(a.base))continue;let c=a.mergeInto,l=DT(s,a),h=r.get(a.id),d=c&&LT(h,r.get(c.id),a,c);d&&(h=d);let u=l&&NT(h,r.get(l.id),a,l);u&&(h=u),(d||u)&&o.set(a.base,a.reversed?[...h].reverse():h)}for(let[a,c]of o)n.edges[a].p=IT(c);return o.size}var Zt=n=>{let t=parseInt(n.slice(1),16),e=i=>(i/=255,i<=.04045?i/12.92:((i+.055)/1.055)**2.4);return[e(t>>16),e(t>>8&255),e(t&255)]},Ee={clapboard:0,brick:1,stone:2,shingle:3,panel:4,glass:5,concrete:6},Gi={plain:0,home:1,block:2,shops:3,works:4,church:5},kT=n=>n?n<1850?0:n<1900?1:n<1936?2:n<1979?3:4:2,UT="US General Services Administration",Ts="Maine: An Encyclopedia",cu="Portland Downtown walking tour",FT="National Register of Historic Places form",OT="Wikipedia",BT="Buildings of New England",Px="#c9c6bd",nr="#92675b",zT={"Portland City Hall":["stone","Granite",cu,2,"#d3d0c6"],"First Parish Church":["stone","Granite",cu,0,"#b3b0a8"],"United States Custom House":["stone","Granite",BT,1,Px],"Cumberland County Courthouse":["stone","Granite",cu,2,Px],"Federal Courthouse":["stone","Granite",UT,2,"#cfccc3"],"One Monument Square":["stone","Granite panels","StonePly, who made them",3,"#b9aea4"],"Cathedral of the Immaculate Conception":["brick","Brick with stone trim",FT,1,nr],"Mariner's Church ":["brick","Granite front, brick sides",OT,0,"#a0675a","stone"],"Maine Historical Society Library & Wadsworth Longfellow House":["brick","Brick",cu,0,nr],"Masonic Temple":["brick","Brick",Ts,2,"#b49a80"],"Portland High School":["brick","Brick with stone trim",Ts,1,nr],"J.B. Brown Memorial Block":["brick","Brick",Ts,1,nr],"General Neal Dow House":["brick","Brick",Ts,0,nr],"Nathaniel Dyer House":["brick","Brick",Ts,0,nr],"Park Street Row":["brick","Brick with brownstone trim",Ts,0,nr],"Charles Q. Clapp Block (AKA H. Hay Block)":["brick","Brick","GPSmyCity walking tour",0,nr],"Porteous Mitchell & Braun Building":["stone","Architectural terra cotta",Ts,2,"#dcd6c6"],"Harrison B. Brown House ":["clapboard","Wood clapboard",Ts,1,"#d9d3c0"],"Green Memorial A.M.E. Zion Church":["concrete","Concrete",Ts,2,"#c4c1b8"]},ii=n=>n.map(Zt),As=(n,t)=>n[Math.min(n.length-1,t*n.length|0)],HT=[ii(["#efece2","#f1eee6","#e2dcc8","#d8c9a0","#b9c0bd","#c9b48c"]),ii(["#ebe6d8","#cfc6ae","#b8bfae","#94a196","#a9b6bb","#7f929b","#c3a98a","#8d7f73","#d7c793","#98877c"]),ii(["#ece9df","#dad5c5","#c3cbca","#a8b5b8","#d3c7a4","#aab29c","#e4dcc6","#8c9ba1","#bdb6a8"]),ii(["#e5e3db","#d4d0c4","#c2c8c6","#b4b7ae","#d9cfb5"]),ii(["#d9d8d2","#8e989c","#67737a","#b5b0a4","#a3aea8","#50595f","#c9c0ae"])],GT=ii(["#93695d","#9d7466","#876055","#a68474","#8f6e62","#9c7f72","#7a574c"]),VT=ii(["#c9c2b2","#b9b5aa","#d6d0c2","#adaca3","#bfb09c"]),WT=ii(["#c5c2b8","#b3b1a8","#d0cabb","#a5a59f"]),$T=ii(["#8f999d","#b9b6ac","#6f7a80","#a99a86","#c9c8c2","#7b6a5e"]),XT=ii(["#b5b8b5","#9fa7a8","#c5c3ba","#8c979a","#7d8f9a"]),qT=ii(["#66666a","#57585a","#6f6c68","#6f665e","#5e6265","#7a7771"]),YT=ii(["#5d6064","#55575a","#666266"]),ZT=ii(["#8f908c","#a6a59f","#7b7d7c","#bcbab2","#c9c7c0"]),KT=Zt("#eeebe2"),JT=Zt("#3d4649"),jT=Zt("#cbc4b4"),QT=Zt("#8a6a58"),tA=Zt("#7d8486");function lp({use:n,year:t,h:e,core:i,old:s,name:r,tilted:o,r1:a,r2:c,r3:l}){let h=zT[r],d=/RELIGIOUS/.test(n)||/Church|Cathedral/.test(r)&&!/FAMILY|CONDO/.test(n),u=/FAMILY|BED|ROOMING/.test(n)||/CONDOMINIUMS|CONDO MASTER/.test(n)&&e<13,f=/WAREHOUSE|MANUF|AUXIL|TRANSPORT|WHOLES|INDUSTRIAL/.test(n)&&!i,p=h?h[3]:kT(t),x=/FOUR|5 TO|11 TO|21/.test(n),g;h?g=Ee[h[0]]:u&&p<3?g=c<(x?.42:/THREE/.test(n)?.12:.05)+(s?.22:0)+(p===0?.15:0)?Ee.brick:c>.84&&p>0?Ee.shingle:Ee.clapboard:u?g=e>14?c<.55?Ee.brick:Ee.panel:c<.1?Ee.brick:Ee.clapboard:d?g=c<.7?Ee.brick:Ee.stone:f?g=p<3?Ee.brick:c<.7?Ee.panel:Ee.concrete:p<3?g=o&&!i&&e<13&&c>.4?Ee.clapboard:e>28?Ee.stone:c<.82?Ee.brick:Ee.stone:p===3?g=c<.5?Ee.brick:Ee.concrete:g=c<.42?Ee.brick:c<.72?Ee.panel:e>14&&c>.86?Ee.glass:Ee.concrete;let m=e<4&&!d?Gi.plain:d?Gi.church:u?Gi.home:f?Gi.works:/RETAIL|MULTI-USE|HOTEL|COMMERCIAL CONDOS|OFFICE/.test(n)?Gi.shops:Gi.block,v=h?Zt(h[4]):g===Ee.brick?As(GT,a):g===Ee.stone?As(VT,a):g===Ee.concrete?As(WT,a):g===Ee.panel?As(f?XT:$T,a):g===Ee.glass?Zt("#5e7078"):g===Ee.shingle?As(ii(["#9b8f7d","#857a6b","#a7a294","#75706a","#8d9a92"]),a):As(HT[p],a),_=g===Ee.clapboard||g===Ee.shingle,y=_?p===4&&l<.5?JT:KT:r==="Park Street Row"?QT:g===Ee.panel||g===Ee.glass||p>2?tA:jT;return{mat:g,style:p,kind:m,col:v,trim:y,wood:_,home:u,church:d,fact:h,front:h?.[5]?Ee[h[5]]:g,slope:p<2&&!_?As(YT,l):As(qT,l),flat:As(ZT,l)}}function Ix(n,t,e){if(n.kind===Gi.church)return Math.max(4,Math.min(t,11));let i=n.home?3:n.style<3?3.9:3.6,s=e>0&&t/e>2.4&&t/e<5?Math.floor(e):0;return Math.max(2.4,t/(s||Math.max(1,Math.round(t/i))))}var Lx=(n,t,e)=>n.kind+8*(t?n.front:n.mat)+64*n.style+320*t+e*.9;var Oo=n=>Uint8Array.from(atob(n),t=>t.charCodeAt(0)),Qe=n=>n/10,pi=n=>{let t=[];for(let e=0;e<n.length;e+=2)t.push([n[e]/10,n[e+1]/10]);return t},Nn=(n,t,e)=>{let i=!1;for(let s=0,r=n.length-1;s<n.length;r=s++){let o=n[s],a=n[r];o[1]>e!=a[1]>e&&t<(a[0]-o[0])*(e-o[1])/(a[1]-o[1])+o[0]&&(i=!i)}return i},jn=n=>{let t=Math.sin(n*127.1+311.7)*43758.5453;return t-Math.floor(t)};function Dx(n,t=[]){let[e,i,s,r]=n.meta.frame,[o,a,c]=n.meta.grid,l=new Int16Array(Oo(n.terrain).buffer);for(let g=0;g<t.length;g+=2)l[t[g]]=t[g+1];let h=(g,m)=>{let v=Math.min(o-1.001,Math.max(0,(g-e)/c)),_=Math.min(a-1.001,Math.max(0,(m-i)/c)),y=v|0,M=_|0,w=v-y,b=_-M,S=M*o+y,R=l[S],A=l[S+1],I=l[S+o],C=l[S+o+1];return(w+b<=1?R+(A-R)*w+(I-R)*b:C+(I-C)*(1-w)+(A-C)*(1-b))/10},d=new Float32Array(o*a*3),u=new Float32Array(o*a*2),f=new Uint32Array((o-1)*(a-1)*6);for(let g=0,m=0;g<a;g++)for(let v=0;v<o;v++,m++)d.set([e+v*c,l[m]/10,i+g*c],m*3),u.set([v*c/s,1-g*c/r],m*2);let p=0;for(let g=0;g<a-1;g++)for(let m=0;m<o-1;m++){let v=g*o+m;f.set([v,v+o,v+1,v+1,v+o,v+o+1],p),p+=6}let x=new Ke;return x.setAttribute("position",new on(d,3)),x.setAttribute("uv",new on(u,2)),x.setIndex(new on(f,1)),x.computeVertexNormals(),{geo:x,h,x0:e,z0:i,W:s,H:r}}function kx(n,t,e,i){let s=document.createElement("canvas");s.width=s.height=i;let r=s.getContext("2d"),o=i/e.W,a=i/e.H,c=u=>{r.moveTo((Qe(u[0])-e.x0)*o,(Qe(u[1])-e.z0)*a);for(let f=2;f<u.length;f+=2)r.lineTo((Qe(u[f])-e.x0)*o,(Qe(u[f+1])-e.z0)*a);r.closePath()},l=(u,f)=>{r.fillStyle=f,r.beginPath(),u.forEach(c),r.fill("evenodd")},h=u=>{r.globalCompositeOperation="source-over",r.fillStyle="#e8dcb4",r.fillRect(0,0,i,i),l(n.pen,u?"#dcdcd4":"#c6c7b8"),t.forEach((f,p)=>l(f[0],u?u(f,p):eA(f))),u||n.parks.forEach(f=>l(f,"#86aa60")),r.lineWidth=Math.max(.6,.5*o),r.strokeStyle=u?"rgba(255,255,255,.75)":"rgba(60,60,45,.14)",r.beginPath(),t.forEach(f=>f[0].forEach(c)),r.stroke(),r.save(),r.shadowColor="rgba(20,24,28,.5)",r.shadowBlur=4.5*o,r.fillStyle="rgba(40,42,44,.55)",r.beginPath(),n.buildings.forEach(f=>c(f[0][0])),r.fill(),r.restore(),r.globalCompositeOperation="destination-out",n.ocean.forEach(f=>l(f,"#000")),r.globalCompositeOperation="source-over"},d=new Er(s);return d.colorSpace=Rn,d.anisotropy=8,{tex:d,draw:u=>{h(u),d.needsUpdate=!0}}}function eA(n){let t=n[3];return/PARKING/.test(t)?"#a3a7a6":/FAMILY|ROOMING|BED/.test(t)?"#a3b580":/VACANT|LAND BANK/.test(t)?"#a5aa7b":/CONDO/.test(t)?"#b4b99a":"#c8c5b7"}function Ux(n,t){let i=document.createElement("canvas");i.width=i.height=1024;let s=i.getContext("2d",{willReadFrequently:!0});s.beginPath();for(let o of n.ocean)for(let a of o){for(let c=0;c<a.length;c+=2)s[c?"lineTo":"moveTo"]((Qe(a[c])-t.x0)/t.W*1024,(Qe(a[c+1])-t.z0)/t.H*1024);s.closePath()}s.fill("evenodd");let r=s.getImageData(0,0,1024,1024).data;return(o,a)=>{let c=(o-t.x0)/t.W*1024|0,l=(a-t.z0)/t.H*1024|0;return c<0||l<0||c>=1024||l>=1024||r[(l*1024+c)*4+3]>127}}var ke=class{constructor(){this.p=[],this.n=[],this.c=[],this.w=[],this.k=[],this.cut=[3,0,0,0],this.i=[]}v(t,e,i,s,r,o,a,c){if(this.p.push(t,e,i),this.n.push(s,r,o),this.c.push(a[0],a[1],a[2]),c){this.w.push(c[0],c[1],c[2],c[3]);let l=c[4]||this.cut;this.k.push(l[0],l[1],l[2],l[3])}return this.p.length/3-1}tri(t,e,i){this.i.push(t,e,i)}get count(){return this.p.length/3}build(t){let e=new Ke;return e.setAttribute("position",new ae(this.p,3)),e.setAttribute("normal",new ae(this.n,3)),e.setAttribute("color",new on(new Uint8Array(this.c.map(i=>Math.round(i*255))),3,!0)),t&&(e.setAttribute("wall",new ae(this.w,4)),e.setAttribute("cut",new ae(this.k,4))),e.setIndex(this.i),e}};var Fx=Zt("#84604f"),ir=[0,0,-1,0],gl={slope:[0,0,-1,1],flat:[0,0,-1,2]},Fo=Zt("#8a4236"),hu=Zt("#eeebe2"),cp=Zt("#4a4f52"),nA={"Portland Observatory":{sides:8,height:27,rings:[[5.5,0,Fo],[4.45,5,Fo],[4.05,8,Fo],[3.6,11,Fo],[3.1,15,Fo],[2.45,19.8,Fo],[2.9,20.3,hu],[2.9,21.5,hu],[1.65,21.5,hu],[1.65,24,hu],[1.9,24.1,cp],[.5,26.2,cp],[.12,27,cp]]}};function Ox(n,t,e,i={},s={edges:[]},r=!1){let o=new ke,a=[],c=Bx(s);n.buildings.forEach((h,d)=>{let[u,f,p,x,g,m,v,_,y]=h,M=i[d],w=M?5:m,b=t[f],S=b?b[3]:"",R=jn(d+1),A=jn(d*3.7+9),I=Qe(M?M[1]:g),C=o.i.length,B=Qe(p)-.8,N=M?Qe(M[0]):Qe(p+x)/2,$=o.count,W=pi(u[0]),P=b&&(/^B-3|IS-FBC|WCZ|B-5/.test(b[10])||b[12]),q=M?M[2]===1:!!_,G=jn(d*1.9+4),X=lp({use:S,year:b?.[7],h:I,core:b&&/^B-3|IS-FBC|WCZ|B-5/.test(b[10]),old:b?.[12],name:b?.[13]||"",tilted:q,r1:R,r2:A,r3:G}),{col:Z,home:F}=X,nt=q?X.slope:X.flat,z=M?rA(M):_?Math.max(2.4,I-1.8):I,et=Ix(X,z,v),rt=Gx(M?Hx(M):_?pi(_):W,c),lt={k:X,r:R,fh:et,front:rt,faces:c,trim:!r&&I>3,eave:q?.32:X.style<3&&!X.wood&&X.kind!==Gi.works?.5:X.style<3?.35:.1,drop:q?.24:X.style<3?.6:.3},k=(mt,Lt,At)=>{let Ut=0;for(let Dt=0;Dt<mt.length;Dt++){let Gt=mt[Dt],te=mt[(Dt+1)%mt.length];Ut+=Gt[0]*te[1]-te[0]*Gt[1]}let le=Ut>0!=!!At?mt:mt.slice().reverse();for(let Dt=0;Dt<le.length;Dt++){let Gt=le[Dt],te=le[(Dt+1)%le.length],Qt=te[0]-Gt[0],H=te[1]-Gt[1],de=Math.hypot(Qt,H);if(de<.05)continue;let Jt=H/de,ge=-Qt/de,Mt=up(lt,Gt,te,Jt,ge),Ne=(Y,dt)=>[Y,dt-N,de,Mt,[et,Lt-N,0,-9]],Vt=o.v(Gt[0],B,Gt[1],Jt,0,ge,Z,Ne(0,B)),Xt=o.v(te[0],B,te[1],Jt,0,ge,Z,Ne(de,B)),L=o.v(te[0],Lt,te[1],Jt,0,ge,Z,Ne(de,Lt)),E=o.v(Gt[0],Lt,Gt[1],Jt,0,ge,Z,Ne(0,Lt));o.tri(Vt,E,L),o.tri(Vt,L,Xt),lt.trim&&!_&&dp(o,lt,Gt,te,Lt,Lt,Jt,ge,de,nt)}},J=ir,ut=q?gl.slope:gl.flat,Q=N+I,ft=b&&nA[b[13]];if(ft){let mt=W.reduce((Lt,At)=>[Lt[0]+At[0]/W.length,Lt[1]+At[1]/W.length],[0,0]);Q=iA(o,mt,N,B,ft,Math.atan2(W[0][1]-mt[1],W[0][0]-mt[0]))}else if(M)Q=sA(o,M,B,N,Z,nt,X.slope,lt);else if(_){let mt=pi(_),Lt=Math.hypot(mt[2][0]-mt[1][0],mt[2][1]-mt[1][1])/2,At=Math.min(3.4,Lt*.85),Ut=Q-At*.75;k(mt,Ut),Q=Ut+At;let le=mt[1][0]-mt[0][0],Dt=mt[1][1]-mt[0][1],Gt=Math.hypot(le,Dt),te=le/Gt*.35,Qt=Dt/Gt*.35,H=(mt[2][0]-mt[1][0])/(2*Lt)*.35,de=(mt[2][1]-mt[1][1])/(2*Lt)*.35,Jt=[[mt[0][0]-te-H,mt[0][1]-Qt-de],[mt[1][0]+te-H,mt[1][1]+Qt-de],[mt[2][0]+te+H,mt[2][1]+Qt+de],[mt[3][0]-te+H,mt[3][1]-Qt+de]],ge=[(Jt[0][0]+Jt[3][0])/2,(Jt[0][1]+Jt[3][1])/2],Mt=[(Jt[1][0]+Jt[2][0])/2,(Jt[1][1]+Jt[2][1])/2],Ne=Ut-.18,Vt=(Xt,L,E,Y)=>{let dt=new U(Xt[0],Ne,Xt[1]),ct=new U(L[0],Ne,L[1]),yt=new U(E[0],Q,E[1]),_t=ct.clone().sub(dt).cross(yt.clone().sub(dt)).normalize(),at=_t.y<0?-1:1;_t.multiplyScalar(at);let it=[[Xt,Ne],[L,Ne],[E,Q],[Y,Q]].map(([bt,O])=>o.v(bt[0],O,bt[1],_t.x,_t.y,_t.z,nt,ut));at>0?(o.tri(it[0],it[1],it[2]),o.tri(it[0],it[2],it[3])):(o.tri(it[0],it[2],it[1]),o.tri(it[0],it[3],it[2]))};Vt(Jt[0],Jt[1],Mt,ge),Vt(Jt[3],Jt[2],Mt,ge);for(let[Xt,L,E]of[[mt[0],mt[3],-1],[mt[1],mt[2],1]]){let Y=[le/Gt*E,0,Dt/Gt*E],dt=[(Xt[0]+L[0])/2,(Xt[1]+L[1])/2],ct=[o.v(Xt[0],Ut,Xt[1],...Y,Z,J),o.v(L[0],Ut,L[1],...Y,Z,J),o.v(dt[0],Q-.1,dt[1],...Y,Z,J)];o.tri(...ct),o.tri(ct[0],ct[2],ct[1])}A>.45&&Rs(o,ge[0]*.72+Mt[0]*.28,Q-1,ge[1]*.72+Mt[1]*.28,.8,1.9,.8,Fx,J)}else{let mt=u.slice(1).map(pi);k(W,Q),mt.forEach(Dt=>k(Dt,Q,!0));let Lt=Dt=>Dt.map(Gt=>new kt(Gt[0],Gt[1])),At=Ji.triangulateShape(Lt(W),mt.map(Lt)),Ut=W.concat(...mt),le=o.count;if(Ut.forEach(Dt=>o.v(Dt[0],Q,Dt[1],0,1,0,nt,ut)),At.forEach(([Dt,Gt,te])=>{let Qt=Ut[Dt],H=Ut[Gt],de=Ut[te];(H[0]-Qt[0])*(de[1]-Qt[1])-(H[1]-Qt[1])*(de[0]-Qt[0])>0?o.tri(le+Dt,le+te,le+Gt):o.tri(le+Dt,le+Gt,le+te)}),!F&&I>9){let Dt=W.reduce((H,de)=>H+de[0],0)/W.length,Gt=W.reduce((H,de)=>H+de[1],0)/W.length,te=0,Qt=0;W.forEach((H,de)=>{let Jt=W[(de+1)%W.length],ge=Math.hypot(Jt[0]-H[0],Jt[1]-H[1]);ge>te&&(te=ge,Qt=Math.atan2(Jt[1]-H[1],Jt[0]-H[0]))}),Nn(W,Dt,Gt)&&Rs(o,Dt,Q,Gt,5+R*4,2.4,4+A*3,Zt("#b9b7b0"),J,Qt)}}if(M&&!ft){let mt=M[6];if(mt){let[Lt,At,Ut,le,Dt]=mt.map(Qe),Gt=Q-4;Rs(o,Lt,Gt,At,Ut*2,le-Gt,Ut*2,Z,J,mt[5]*Math.PI/180),Dt>le+1&&hp(o,Lt,le,At,Ut*1.05,Dt-le,nt,J)}}else if(y){let mt=W.reduce((At,Ut)=>[At[0]+Ut[0]/W.length,At[1]+Ut[1]/W.length],[0,0]),Lt=Qe(y);b[13].startsWith("Cath")?(Rs(o,mt[0],Q,mt[1],8,Lt*.42,8,Z,J),hp(o,mt[0],Q+Lt*.42,mt[1],5.6,N+Lt-Q-Lt*.42,nt,J)):(Rs(o,mt[0],Q,mt[1],10,(N+Lt-Q)*.62,10,Zt("#d6d0c2"),J),hp(o,mt[0],Q+(N+Lt-Q)*.62,mt[1],5,(N+Lt-Q)*.38,Zt("#6f9a8d"),J)),Q=N+Lt}M&&!ft&&!r&&lA(o,lt,M,N,I,q,F);let Ot=W.map(mt=>mt[0]),Rt=W.map(mt=>mt[1]);a.push({i:d,p:f,ring:W,top:Q,base:N,h:ft?ft.height:y&&!M?Qe(y):I,method:ft?5:w,floors:v,fact:X.fact,start:$,end:o.count,tris:[C,o.i.length],box:[Math.min(...Ot),Math.min(...Rt),Math.max(...Ot),Math.max(...Rt)]})});let l=o.build(!0);return{geo:l,list:a,base:l.attributes.color.array.slice()}}function iA(n,t,e,i,{sides:s,rings:r},o){for(let a=1;a<r.length;a++){let[c,l]=r[a-1],[h,d,u]=r[a],f=a===1?i:e+l,p=d-l,x=c-h;for(let g=0;g<s;g++){let m=o+g/s*6.28319,v=o+(g+1)/s*6.28319,_=new U(Math.cos((m+v)/2)*Math.max(p,.01),x,Math.sin((m+v)/2)*Math.max(p,.01)).normalize(),y=(R,A,I)=>n.v(t[0]+Math.cos(A)*R,I,t[1]+Math.sin(A)*R,_.x,_.y,_.z,u,[0,0,-1,0]),M=y(c,m,f),w=y(c,v,f),b=y(h,v,e+d),S=y(h,m,e+d);n.tri(M,S,b),n.tri(M,b,w)}}return e+r[r.length-1][1]}function sA(n,[,,,t,e,i],s,r,o,a,c,l){let h=-1e9;for(let[d,u]of i){let f=u.map(w=>{let b=[];for(let S=0;S<w.length;S+=4)b.push([t/10+w[S]/100,e/10+w[S+1]/100,r+w[S+2]/100,w[S+3]]);return b}),p=d===null?s:r+d/100;f.forEach((w,b)=>w.forEach((S,R)=>{if(!S[3])return;let A=w[(R+1)%w.length],[I,C]=b?[A,S]:[S,A],B=C[0]-I[0],N=C[1]-I[1],$=Math.hypot(B,N);if($<.05)return;let W=N/$,P=-B/$,q=up(l,I,C,W,P),G=(C[2]-I[2])/$,X=(et,rt,lt)=>n.v(et[0],lt,et[1],W,0,P,o,[rt,lt-r,$,q,[l.fh,et[2]-r,G,d===null?-9:d/100]]),Z=X(I,0,p),F=X(C,$,p),nt=X(C,$,C[2]),z=X(I,0,I[2]);n.tri(Z,z,nt),n.tri(Z,nt,F),l.trim&&dp(n,l,I,C,I[2],C[2],W,P,$,a)}));let x=w=>w.map(b=>new kt(b[0],b[1])),g=f.flat(),m=[0,0,0],v=f[0];v.forEach((w,b)=>{let S=v[(b+1)%v.length];m[0]+=(w[2]-S[2])*(w[1]+S[1]),m[1]+=(w[1]-S[1])*(w[0]+S[0]),m[2]+=(w[0]-S[0])*(w[2]+S[2])});let _=Math.hypot(...m)||1,y=m[1]<0?-1/_:1/_,M=n.count;g.forEach(w=>{n.v(w[0],w[2],w[1],m[0]*y,m[1]*y,m[2]*y,Math.abs(m[1]*y)<.985?c:a,Math.abs(m[1]*y)<.985?gl.slope:gl.flat),h=Math.max(h,w[2])}),Ji.triangulateShape(x(v),f.slice(1).map(x)).forEach(([w,b,S])=>{let R=g[w],A=g[b],I=g[S];(A[0]-R[0])*(I[1]-R[1])-(A[1]-R[1])*(I[0]-R[0])>0?n.tri(M+w,M+S,M+b):n.tri(M+w,M+b,M+S)})}return h}function Bx(n){let e=new Map,i=(s,r)=>s*4096+r;return n.edges.forEach(s=>{if(s.cls==="Interstate"||/Ramp|Bridge/.test(s.n))return;let r=pi(s.p);for(let o=1;o<r.length;o++){let a=r[o-1],c=r[o],l=Math.max(1,Math.ceil(Math.hypot(c[0]-a[0],c[1]-a[1])/5));for(let h=0;h<=l;h++){let d=[a[0]+(c[0]-a[0])*h/l,a[1]+(c[1]-a[1])*h/l],u=i(Math.floor(d[0]/20)+2048,Math.floor(d[1]/20)+2048);(e.get(u)||e.set(u,[]).get(u)).push(d)}}}),(s,r,o,a)=>{let c=42,l=Math.floor(s/20)+2048,h=Math.floor(r/20)+2048;for(let d=-2;d<=2;d++)for(let u=-2;u<=2;u++)for(let f of e.get(i(l+d,h+u))||[]){let p=f[0]-s,x=f[1]-r,g=Math.hypot(p,x);g<c&&p*o+x*a>g*.82&&(c=g)}return c<42?c:0}}var zx=n=>{let t=0;return n.forEach((e,i)=>{let s=n[(i+1)%n.length];t+=e[0]*s[1]-s[0]*e[1]}),t>0?1:-1},Hx=([,,,n,t,e])=>e.filter(i=>i[0]===null).map(([,[i]])=>{let s=[];for(let r=0;r<i.length;r+=4)s.push([n/10+i[r]/100,t/10+i[r+1]/100,i[r+3]]);return s});function Gx(n,t){let e=null,i=0;for(let s of Array.isArray(n[0]?.[0])?n:[n]){let r=zx(s);s.forEach((o,a)=>{if(o[2]===0)return;let c=s[(a+1)%s.length],l=c[0]-o[0],h=c[1]-o[1],d=Math.hypot(l,h);if(d<2.4)return;let u=h/d*r,f=-l/d*r,p=(o[0]+c[0])/2,x=(o[1]+c[1])/2,g=t(p,x,u,f);if(!g)return;let m=Math.min(d,14)/(g+6);m>i&&(i=m,e={x:p,z:x,nx:u,nz:f,L:d})})}return e}function rA([,,,,,n]){let t=[];for(let[s,[r]]of n)if(s===null)for(let o=0;o<r.length;o+=4){if(!r[o+3])continue;let a=(o+4)%r.length,c=Math.hypot(r[a]-r[o],r[a+1]-r[o+1])/100;c>.8&&t.push([Math.min(r[o+2],r[a+2])/100,c])}t.sort((s,r)=>s[0]-r[0]);let e=0,i=0;for(let s of t)e+=s[1];for(let s of t)if((i+=s[1])>=e*.55)return Math.max(2.4,s[0]);return 3}function up(n,t,e,i,s){let r=n.front,o=(t[0]+e[0])/2,a=(t[1]+e[1])/2,c=r&&Math.hypot(o-r.x,a-r.z)<.3;return Lx(n.k,c?2:r&&i*r.nx+s*r.nz>.9||n.k.kind===Gi.shops&&n.faces(o,a,i,s)?1:0,n.r)}function uu(n,t,e,i,s){let r=t.map(o=>n.v(o[0],o[1],o[2],e[0],e[1],e[2],i,s));n.tri(r[0],r[1],r[2]),n.tri(r[0],r[2],r[3])}function dp(n,t,e,i,s,r,o,a,c,l){if(c<1.4)return;let h=t.eave,d=t.drop,u=(i[0]-e[0])/c,f=(i[1]-e[1])/c,p=Math.abs(r-s)/c<.08,x=p||s<r?h*.92:0,g=p||r<s?h*.92:0,m=(r-s)/c,v=[e[0]-u*x,e[1]-f*x],_=[i[0]+u*g,i[1]+f*g],y=s+.05-m*x,M=r+.05+m*g,w=o*h,b=a*h;uu(n,[[v[0]+w,y-d,v[1]+b],[v[0]+w,y,v[1]+b],[_[0]+w,M,_[1]+b],[_[0]+w,M-d,_[1]+b]],[o,0,a],t.k.trim,ir),uu(n,[[v[0],y,v[1]],[_[0],M,_[1]],[_[0]+w,M,_[1]+b],[v[0]+w,y,v[1]+b]],[0,1,0],t.k.wood?l:t.k.trim,ir)}var oA=(n,t)=>{let e=Math.max(1,Math.floor((n-.9)/2.6));return .45+((e<3?Math.floor(t*.999*e):Math.floor(e/2))+.5)*(n-.9)/e},Nx=["#2f4a45","#7b2f2c","#2d3f5a","#3b3b3a","#8a7f6a","#4b5b3c"].map(Zt),aA=Zt("#a5a29a");function lA(n,t,e,i,s,r,o){let a=t.front,c=t.k,l=jn(t.r*977+3),h=jn(t.r*331+8);if(a&&o&&s>4&&a.L>2.6){let d=oA(a.L,t.r)-a.L/2,u=-a.nz,f=a.nx,p=a.x+u*d,x=a.z+f*d,g=Math.atan2(f,u),m=i;Rs(n,p+a.nx*.55,m-1.2,x+a.nz*.55,1.7,1.45,1.1,aA,ir,g),c.style<3&&Rs(n,p+a.nx*.45,m+2.62,x+a.nz*.45,1.8,.2,.9,c.trim,ir,g)}else if(a&&c.kind===Gi.shops&&c.style<4&&t.eave>.3&&a.L>4&&l<.45){let d=i+2.75,u=Nx[h*Nx.length|0],f=Math.min(a.L-1,9)/2,p=-a.nz,x=a.nx,g=(v,_,y)=>[a.x+p*v+a.nx*_,d+y,a.z+x*v+a.nz*_],m=[a.nx*.55,.83,a.nz*.55];uu(n,[g(-f,0,.55),g(f,0,.55),g(f,1.25,0),g(-f,1.25,0)],m,u,ir),uu(n,[g(-f,1.25,-.25),g(-f,1.25,0),g(f,1.25,0),g(f,1.25,-.25)],[a.nx,0,a.nz],u,ir)}if(o&&r&&c.style<3&&s>5){let d=null,u=0,f=0,p=0;for(let[,[y]]of e[5])for(let M=0;M<y.length;M+=4)u+=y[M],f+=y[M+1],p++,(!d||y[M+2]>d[2])&&(d=[y[M],y[M+1],y[M+2]]);let x=.3+h*.25,g=e[3]/10+(d[0]*(1-x)+u/p*x)/100,m=e[4]/10+(d[1]*(1-x)+f/p*x)/100,v=i+d[2]/100,_=Hx(e)[0];e[5].some(([,[y]])=>{let M=[];for(let w=0;w<y.length;w+=4)M.push([e[3]/10+y[w]/100,e[4]/10+y[w+1]/100]);return y[2]>d[2]*.55&&Nn(M,g,m)})&&_&&Rs(n,g,v-2.6,m,.75,3.4,.95,Fx,ir,Math.atan2(_[1][1]-_[0][1],_[1][0]-_[0][0]))}}function Vx(n,t,e,i,s,r,o,a){let c=new ke,l=jn(o+1),h=lp({...r,year:2026,r1:l,r2:jn(o*3.7+9),r3:jn(o*1.9+4)}),d=Bx(a),u=zx(n)>0?n:n.slice().reverse(),f=(i-e-.6)/s,p={k:h,r:l,fh:f,front:Gx(n,d),faces:d,trim:!0,eave:.1,drop:.3};u.forEach((g,m)=>{let v=u[(m+1)%u.length],_=v[0]-g[0],y=v[1]-g[1],M=Math.hypot(_,y),w=y/M,b=-_/M,S=up(p,g,v,w,b),R=(N,$,W)=>c.v(N[0],W,N[1],w,0,b,h.col,[$,W-e,M,S,[f,i-e,0,-9]]),A=R(g,0,t),I=R(v,M,t),C=R(v,M,i),B=R(g,0,i);c.tri(A,B,C),c.tri(A,C,I),dp(c,p,g,v,i,i,w,b,M,h.flat)});let x=u.map(g=>c.v(g[0],i,g[1],0,1,0,h.flat,gl.flat));for(let g=2;g<x.length;g++)c.tri(x[0],x[g],x[g-1]);return c.build(!0)}function Rs(n,t,e,i,s,r,o,a,c,l=0){let h=Math.cos(l),d=Math.sin(l),u=[t-s/2,t+s/2],f=[i-o/2,i+o/2],p=(x,g)=>{let m=g.map(v=>{let _=v[0]-t,y=v[2]-i;return n.v(t+_*h-y*d,v[1],i+_*d+y*h,x[0]*h-x[2]*d,x[1],x[0]*d+x[2]*h,a,c)});n.tri(m[0],m[1],m[2]),n.tri(m[0],m[2],m[3])};p([0,1,0],[[u[0],e+r,f[0]],[u[0],e+r,f[1]],[u[1],e+r,f[1]],[u[1],e+r,f[0]]]),p([1,0,0],[[u[1],e,f[1]],[u[1],e,f[0]],[u[1],e+r,f[0]],[u[1],e+r,f[1]]]),p([-1,0,0],[[u[0],e,f[0]],[u[0],e,f[1]],[u[0],e+r,f[1]],[u[0],e+r,f[0]]]),p([0,0,1],[[u[0],e,f[1]],[u[1],e,f[1]],[u[1],e+r,f[1]],[u[0],e+r,f[1]]]),p([0,0,-1],[[u[1],e,f[0]],[u[0],e,f[0]],[u[0],e+r,f[0]],[u[1],e+r,f[0]]])}function hp(n,t,e,i,s,r,o,a){for(let c=0;c<8;c++){let l=c/8*6.2832,h=(c+1)/8*6.2832,d=(l+h)/2,u=[Math.cos(d)*.95,.3,Math.sin(d)*.95];n.tri(n.v(t+Math.cos(l)*s,e,i+Math.sin(l)*s,...u,o,a),n.v(t,e+r,i,...u,o,a),n.v(t+Math.cos(h)*s,e,i+Math.sin(h)*s,...u,o,a))}}function Wx(n,t,e,i=[],s={}){i.forEach(P=>{n.edges[P].real=!0});let r=new Uint8Array(n.nodes.length);n.edges.forEach(P=>{P.real||(r[P.a]=r[P.b]=1)});let o=n.nodes.map(([P,q])=>e(Qe(P),Qe(q))?Math.max(9,t.h(Qe(P),Qe(q))):t.h(Qe(P),Qe(q)));n.edges.forEach((P,q)=>{let G=pi(P.p),X=[];for(let z=0;z<G.length-1;z++){let et=G[z],rt=G[z+1],lt=Math.hypot(rt[0]-et[0],rt[1]-et[1]),k=Math.max(1,Math.ceil(lt/6));for(let J=0;J<k;J++)X.push([et[0]+(rt[0]-et[0])*J/k,et[1]+(rt[1]-et[1])*J/k])}X.push(G[G.length-1]);let Z=[0];for(let z=1;z<X.length;z++)Z.push(Z[z-1]+Math.hypot(X[z][0]-X[z-1][0],X[z][1]-X[z-1][1]));let F=Z[Z.length-1]||1,nt=X.some(z=>e(z[0],z[1]));P.y=X.map((z,et)=>{let rt=Z[et]/F;return nt?Math.max(e(z[0],z[1])?-9:t.h(z[0],z[1]),o[P.a]*(1-rt)+o[P.b]*rt+Math.sin(rt*Math.PI)*Math.min(3,F*.01)):t.h(z[0],z[1])}),P.lift=null;for(let[z,et,rt]of s.edges?.[q]||[]){let lt=z+et*(rt.length-1);P.lift??=new Uint8Array(X.length),X.forEach((k,J)=>{if(Z[J]<z-.01||Z[J]>lt+.01)return;let ut=Math.min(rt.length-1.001,(Z[J]-z)/et),Q=ut|0,ft=(rt[Q]+(rt[Q+1]-rt[Q])*(ut-Q))/10;ft>P.y[J]&&(P.y[J]=ft),P.y[J]-t.h(k[0],k[1])>1.5&&(P.lift[J]=1)}),z<=et&&(o[P.a]=Math.max(o[P.a],rt[0]/10)),lt>=F-et&&(o[P.b]=Math.max(o[P.b],rt[rt.length-1]/10))}P.P=X,P.S=Z,P.L=F,P.N=X.map((z,et)=>{let rt=X[Math.max(0,et-1)],lt=X[Math.min(X.length-1,et+1)],k=Math.hypot(lt[0]-rt[0],lt[1]-rt[1])||1;return[-(lt[1]-rt[1])/k,(lt[0]-rt[0])/k]})});let a=[0,1,0],c=(P,q,G,X,Z,F)=>{let nt=P.count;return q.P.forEach((z,et)=>{let rt=q.N[et];for(let lt of[G,X])P.v(z[0]+rt[0]*lt,q.y[et]+Z,z[1]+rt[1]*lt,...a,F);if(et){let lt=nt+et*2;P.tri(lt-2,lt-1,lt),P.tri(lt,lt-1,lt+1)}}),[nt,P.count]},l=(P,q,G,X,Z,F)=>{let nt=P.count;P.v(q,G,X,...a,F);for(let z=0;z<=14;z++){let et=z/14*6.2832;P.v(q+Math.cos(et)*Z,G,X+Math.sin(et)*Z,...a,F),z&&P.tri(nt,nt+z+1,nt+z)}return[nt,P.count]},h=new ke,d=new ke,u=new ke,f=Zt("#777c7e"),p=Zt("#84898b"),x=Zt("#d6d2c7"),g=Zt("#e2b93b"),m=Zt("#eceae2"),v=new Float32Array(n.nodes.length),_=new Uint8Array(n.nodes.length),y=P=>P.cls==="Interstate"||/Ramp|Bridge|Route 77/.test(P.n);n.edges.forEach(P=>{P.hwy=y(P),_[P.a]++,_[P.b]++,v[P.a]=Math.max(v[P.a],P.w),v[P.b]=Math.max(v[P.b],P.w)}),n.edges.forEach((P,q)=>{let G=P.w/2;if(P.r=c(h,P,-G,G,P.hwy?.46:.37+q%5*.008,P.hwy?p:f),!P.real&&(P.hwy||c(d,P,-G-2.2,G+2.2,.1,x),P.cls!=="Local"&&P.L>14))if(P.lf&&P.lb){let Z=(P.lb-P.lf)*.5*(P.w/(P.lf+P.lb));c(u,P,Z-.3,Z-.12,.56,g),c(u,P,Z+.12,Z+.3,.56,g)}else P.lf>1&&M(u,P,P.w,P.lf)});function M(P,q,G,X){for(let Z=1;Z<X;Z++){let F=-G/2+G*Z/X;for(let nt=0;nt<q.P.length-1;nt+=2){let z=P.count;for(let et of[nt,nt+1])for(let rt of[F-.1,F+.1])P.v(q.P[et][0]+q.N[et][0]*rt,q.y[et]+.56,q.P[et][1]+q.N[et][1]*rt,...a,m);P.tri(z,z+1,z+2),P.tri(z+2,z+1,z+3)}}}let w=n.nodes.map(([P,q],G)=>{let X=Qe(P),Z=Qe(q),F=n.edges;return _[G]>1?l(h,X,o[G]+.41,Z,v[G]/2,f):null});n.nodes.forEach(([P,q],G)=>_[G]>1&&r[G]&&l(d,Qe(P),o[G]+.09,Qe(q),v[G]/2+2,x));let b=new ke,S=Zt("#a9aaa5");n.edges.forEach(P=>{P.P.forEach((q,G)=>{if(!G)return;let X=P.P[G-1],Z=e(q[0],q[1])||e(X[0],X[1]);if(!(!Z&&!(P.lift?.[G]&&P.lift[G-1]))){for(let F of[-1,1]){let nt=F*(P.w/2+(P.hwy?.5:2.4)),z=[X[0]+P.N[G-1][0]*nt,X[1]+P.N[G-1][1]*nt],et=[q[0]+P.N[G][0]*nt,q[1]+P.N[G][1]*nt],rt=[P.N[G][0]*F,0,P.N[G][1]*F],lt=[b.v(z[0],P.y[G-1]-1.3,z[1],...rt,S),b.v(et[0],P.y[G]-1.3,et[1],...rt,S),b.v(et[0],P.y[G]+1,et[1],...rt,S),b.v(z[0],P.y[G-1]+1,z[1],...rt,S)];b.tri(lt[0],lt[1],lt[2]),b.tri(lt[0],lt[2],lt[3])}Z&&G%5===0&&Rs(b,q[0],-2,q[1],2,P.y[G]+.6,2,S)}})});let R=h.build(),A=new Uint8Array(h.count),I=P=>{P&&A.fill(1,P[0],P[1])};n.edges.forEach(P=>P.real&&I(P.r)),w.forEach((P,q)=>!r[q]&&I(P));let C=[];for(let P=0;P<h.i.length;P+=3)A[h.i[P]]||C.push(h.i[P],h.i[P+1],h.i[P+2]);let B=s.cell||2,N=new Map,$=(P,q)=>(P+4e4)*8e4+q+4e4;for(let P=0,q=s.lift||[];P<q.length;P+=3)N.set($(q[P],q[P+1]),q[P+2]/10);return{lift:(P,q)=>N.get($(Math.floor(P/B),Math.floor(q/B)))??null,road:R,all:R.index,part:new on(new Uint32Array(C),1),walk:d.build(),mark:u.build(),deck:b.build(),nodeR:w,base:R.attributes.color.array.slice(),ny:o,ribbon:c}}function $x(n,t){let e=new ke,i=Zt("#8d8a80");for(let s of n.ocean)for(let r of s){let o=pi(r);for(let a=0;a<o.length;a++){let c=o[a],l=o[(a+1)%o.length],h=Math.hypot(l[0]-c[0],l[1]-c[1]);if(!h)continue;let d=p=>p[0]<=t.x0+1||p[1]<=t.z0+1||p[0]>=t.x0+t.W-1||p[1]>=t.z0+t.H-1;if(d(c)&&d(l))continue;let u=[(l[1]-c[1])/h,0,-(l[0]-c[0])/h],f=[[c,-2],[l,-2],[l,Math.max(.9,t.h(...l))+.1],[c,Math.max(.9,t.h(...c))+.1]].map(([p,x])=>e.v(p[0],x,p[1],...u,i));e.tri(f[0],f[1],f[2]),e.tri(f[0],f[2],f[3])}}return e.build()}function Xx(n,t){let e=new ke,i=Zt("#8d8275");return n.rail.forEach(s=>{let r=pi(s);for(let o=0;o<r.length-1;o++){let a=r[o],c=r[o+1],l=Math.hypot(c[0]-a[0],c[1]-a[1]);if(!l)continue;let h=Math.ceil(l/8),d=-(c[1]-a[1])/l,u=(c[0]-a[0])/l;for(let f=0;f<h;f++){let p=[f,f+1].map(g=>[a[0]+(c[0]-a[0])*g/h,a[1]+(c[1]-a[1])*g/h]),x=e.count;for(let g of p)for(let m of[-1.3,1.3])e.v(g[0]+d*m,Math.max(1,t.h(...g))+.22,g[1]+u*m,0,1,0,i);e.tri(x,x+2,x+1),e.tri(x+2,x+3,x+1)}}}),e.build()}var cA=`
varying vec4 vL; varying vec4 vC; varying float vUp; varying vec3 vWP; flat varying float vK; uniform float uN,uS,uP; vec3 gE; float gW;
float h2(vec2 p){ p=fract(p*vec2(.1031,.1030)+.17); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x*7.13+p.y); }
float n2(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y); }
float rect(vec2 d,vec2 h,float a){ return clamp((h.x-d.x)/a+.5,0.,1.)*clamp((h.y-d.y)/a+.5,0.,1.); }
float bar(float d,float w,float a){ return clamp((w-abs(d))/a+.5,0.,1.)*min(1.,w*2./a); }
`,hA=`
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
}`;function du(n){let t=new xe({vertexColors:!0,roughness:.9});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,{uN:n.night,uS:n.snow,uP:n.plan}),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 wall,cut;varying vec4 vL,vC;varying float vUp;varying vec3 vWP;flat varying float vK;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vL=wall;vC=cut;vUp=normal.y;vK=wall.w;vWP=(modelMatrix*vec4(position,1.)).xyz;`),e.fragmentShader=e.fragmentShader.replace("#include <common>","#include <common>"+cA).replace("#include <color_fragment>","#include <color_fragment>"+hA).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(roughnessFactor,.22,gW);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=gE;`)},t}var uA={signalDelay:15},Cs=class{constructor(t,e,i=!1){this.net=t;this.weight=e;this.bus=i}trees=new Map;usable(t){return this.bus||!t.busOnly}cost(t){return this.weight?this.weight(t):t.length/t.speed+(t.signal?uA.signalDelay:0)}toward(t){let e=this.trees.get(t);if(e)return e;let i=new Map([[t,0]]);e=new Int32Array(this.net.spec.nodes.length+1).fill(-1);let s=new fp;for(s.push(0,t);s.size;){let[r,o]=s.pop();if(!(r>(i.get(o)??1/0)))for(let a of this.net.into.get(o)??[]){if(!this.usable(a))continue;let c=r+this.cost(a);c<(i.get(a.from)??1/0)&&(i.set(a.from,c),e[a.from]=a.id,s.push(c,a.from))}}return this.trees.set(t,e),e}closest(t,e){let i=this.path(t,e);if(i)return i;let s=new Map(this.net.spec.nodes.map(h=>[h.id,h])),r=s.get(e);if(!r)return null;let o=new Map([[t,-1]]),a=[t],c=t,l=1/0;for(let h=0;h<a.length;h++){let d=a[h],u=s.get(d),f=(u.x-r.x)**2+(u.z-r.z)**2;f<l&&(l=f,c=d);for(let p of this.net.out.get(d)??[])!p.connector&&this.usable(p)&&!o.has(p.to)&&(o.set(p.to,p.id),a.push(p.to))}return c===t?null:this.path(t,c)}exit(t){let e=new Set([t]),i=[t];for(let s=0;s<i.length;s++){let r=i[s],o=(this.net.out.get(r)??[]).filter(a=>!a.connector&&this.usable(a));if(!o.length)return this.path(t,r);for(let a of o)e.has(a.to)||(e.add(a.to),i.push(a.to))}return null}path(t,e){if(t===e)return[];let i=this.toward(e),s=[],r=t;for(;r!==e;){let o=i[r];if(o===void 0||o<0||s.length>1e4)return null;s.push(o),r=this.net.edge(o).to}return s}},fp=class{keys=[];vals=[];get size(){return this.keys.length}push(t,e){let{keys:i,vals:s}=this,r=i.length;for(i.push(t),s.push(e);r>0;){let o=r-1>>1;if(i[o]<=t)break;i[r]=i[o],s[r]=s[o],r=o}i[r]=t,s[r]=e}pop(){let{keys:t,vals:e}=this,i=[t[0],e[0]],s=t.pop(),r=e.pop();if(t.length){let o=0;for(;;){let a=2*o+1;if(a>=t.length||(a+1<t.length&&t[a+1]<t[a]&&a++,t[a]>=s))break;t[o]=t[a],e[o]=e[a],o=a}t[o]=s,e[o]=r}return i}};function xl(n,t,e){let i=((e-n.offset)%n.cycle+n.cycle)%n.cycle;for(let s of n.phases){if(i<s.duration)return s.green.includes(t)?i>=s.duration-n.yellow?"yellow":"green":"red";i-=s.duration}return"red"}function pp(n,t,e,i){return n!=="green"}var dA=[],sr={none:0,clearing:-1,noRoom:-2,walkers:-3},rs={car:{length:4.5,minGap:1.5,headway:1,accel:2.5,comfortDecel:2.5,maxDecel:9,jam:.5},bus:{length:12,minGap:1.5,headway:1,accel:.9144,comfortDecel:.6096,maxDecel:7,jam:.5},truck:{length:7.1,minGap:1.5,headway:1,accel:1.3,comfortDecel:4,maxDecel:7,jam:.5}},qx=rs.car,fA={car:0,bus:1,truck:2},tn=n=>rs[n.kind],Se=n=>rs[n.kind].length,Vi={lookahead:60,gapCross:4,gapMerge:3,commitDecel:4,clearance:1,zipperWait:1,zipperSpeed:5,foresee:1.5},Fr={patience:12,clear:1,react:.7,decel:2,creep:2,link:16},Ue={duration:2.5,politeness:.3,threshold:.2,safeDecel:4,mandatorySafeDecel:6,zone:120,zoneSeconds:15,aheadSeconds:30,letIn:25,letInDecel:3,letInSpeed:8,missAhead:2,noWeave:30,urge:1,minGap:1,waitAt:25,giveUp:20,everySteps:5},Or=6,Jx=5,fu={spacing:4,taper:12,stop:.5},Yx=.5,mp={detour:60,giveUp:900,every:25},pA={anticipate:80},Ae=86400,rr={reach:.5,look:250,firstId:16777215},Zx=n=>n*n*(3-2*n),gp=n=>n>0&&n<1?6*n*(1-n):0,Kx={near:6,kink:.15},en={zone:150,minGap:1,safeDecel:4,urgentDecel:8,courtesy:.5,courtesyAhead:150,maxSideways:20,blend:2,sideSpeed:2,seek:3,coopDecel:2,coopAhead:40,coopMinSpeed:2,zipperAt:5};function pu(n,t){for(let e of n.openings){let i=((t-e.at+n.warn)%Ae+Ae)%Ae;if(i<n.warn)return"yellow";if(i<n.warn+e.duration)return"red"}return"green"}function Ti(n,t,e,i,s){let{accel:r,comfortDecel:o,minGap:a,headway:c,maxDecel:l}=n,h=1-(t/e)**4;if(i===1/0)return r*h;let d=a+Math.max(0,t*c+t*s/(2*Math.sqrt(r*o)));return Math.max(-l,r*(h-(d/Math.max(i,.1))**2))}function xp(n,t){let e=1/0;for(let i=0;i<31;i++)t&1<<i&&(e=Math.min(e,Math.abs(i-n)));return e}var vl=class{constructor(t,e=.2){this.net=t;this.dt=e;for(let i of t.edges.values())i.mergeInto&&this.ramps.set(i.mergeInto.id,[...this.ramps.get(i.mergeInto.id)??[],i]);for(let i of t.edges.values())this.lanes.set(i.id,Array.from({length:i.totalLanes},()=>[])),this.stats.set(i.id,{meters:0,delay:0,out:0,maxQueue:0})}t=0;count=0;blocked=0;laneChanges=0;finished=[];lanes=new Map;byId=new Map;work=new Map;blocksOn=new Map;leaving=new Map;kinked=new Map;speed0=new Map;blockSeq=1;stats=new Map;detours=0;missed=0;lost=0;merges=0;gaveUp=0;crossings=null;events=[];onStop;steps=0;pending=[];time=0;timetable=[];timed=new Set;nextId=rr.firstId;routerCache;ramps=new Map;addTrips(t){for(let e of t){if(e.route.length===0)throw new Error(`trip ${e.id} has no route`);if(e.route.some(i=>this.net.edge(i).busOnly))throw new Error(`trip ${e.id} uses a bus-only street`);for(let i=1;i<e.route.length;i++)if(this.net.edge(e.route[i-1]).to!==this.net.edge(e.route[i]).from)throw new Error(`trip ${e.id} route is not connected at position ${i}`)}this.pending.push(...t),this.pending.sort((e,i)=>e.depart-i.depart)}run(t){let e=this.t+t-1e-9;for(;this.t<e;)this.step()}step(){this.spawn(),this.serve(),this.control(),this.changeLanes(),this.merge(),this.accelerate(),this.move(),this.transfer(),this.steps%mp.every===0&&this.detour(),this.t+=this.dt,this.time+=this.dt,this.time>=Ae&&(this.time-=Ae),this.steps++}get clock(){return this.time}setClock(t){this.time=(t%Ae+Ae)%Ae;for(let e of this.timetable)e.due>this.t&&(e.due=this.dueAt(e.depart));this.timetable.sort((e,i)=>e.due-i.due)}schedule(t){let e=[];for(let i of t){let{route:s,stops:r}=this.prepare(i,e.length),o=i.id??this.nextId--;e.push(o),this.timetable.push({id:o,kind:i.kind,route:s,depart:i.depart,due:this.dueAt(i.depart),stops:r})}return this.timetable.sort((i,s)=>i.due-s.due),e}enter(t,e,i,s=0){let{stops:r}=this.prepare(t,t.id);if(!this.place(t.id,t.route,e,i,s,void 0,1,t.kind))return!1;let o=this.byId.get(t.id);return o.stops=r,this.timed.add(o),this.events.push({type:"depart",id:o.id,clock:this.time}),!0}unschedule(t){let e=new Set(t);this.timetable=this.timetable.filter(i=>!e.has(i.id));for(let i of e)this.remove(i)}prepare(t,e){let i=`scheduled vehicle ${t.id??e}`;if(t.route.length===0)throw new Error(`${i} has no route`);let s=t.route.map(o=>this.net.edge(o));for(let o=1;o<s.length;o++)if(s[o-1].to!==s[o].from)throw new Error(`${i} route is not connected at position ${o}`);let r=(t.stops??[]).map((o,a)=>{let c=this.net.edge(o.edge);if(!s.includes(c))throw new Error(`${i} stop ${a} is not on its route`);return{edge:c,s:Math.max(0,Math.min(o.s,c.length-rr.reach)),dwell:o.dwell}});return{route:s,stops:r}}dueAt(t){return this.t+((t-this.time)%Ae+Ae)%Ae}frame(t=0){let e=new Float32Array(this.count*Or),i=0;for(let[s,r]of this.lanes){let o=this.net.edge(s);for(let a of r)for(let c of a){let l=Math.min(o.length,c.s+c.v*t),h=Jn(o,c.lane),d=Jn(o,c.from)-h,u=c.change>0?Math.min(1,Math.max(0,c.change-t)/Ue.duration):0,[f,p,x]=o.connector?tr(o,l):ss(o,l,h+d*Zx(u)),g=c.blend>0?Math.min(1,Math.max(0,c.blend-t)/c.glide):0,m=Zx(g),v=-c.bx*gp(g)/c.glide,_=-c.bz*gp(g)/c.glide,y=-d*gp(u)/Ue.duration+v*Math.sin(x)+_*Math.cos(x),M=x-Math.atan2(y,Math.max(c.v,2)),w=o.connector?.from??o,b=o.connector?w.length:l;e[i++]=c.id,e[i++]=f+c.bx*m,e[i++]=p+c.bz*m,e[i++]=M,e[i++]=w.base,e[i++]=w.reversed?w.fullLength-w.trimStart-b:w.trimStart+b}}return e}kinds(){let t=new Uint8Array(this.count),e=0;for(let i of this.lanes.values())for(let s of i)for(let r of s)t[e++]=fA[r.kind];return t}place(t,e,i,s,r,o,a=1,c="car",l=rs[c].minGap){if(this.byId.has(t))return!1;let h=e.map(m=>this.net.edge(m)),d=h[i];if(!d||s<0||s>d.length||c!=="bus"&&h.some(m=>m.busOnly))return!1;let u=o??this.laneOn(d,h[i+1]);if(u<0||u>=d.totalLanes||u===d.bayLane&&s<d.bayStart)return!1;let f=this.lanesOf(d)[u],p=this.slot(f,s),x=f[p-1],g=f[p];return x&&x.s-s<Se(x)+l||g&&s-g.s<rs[c].length+l||l>0&&this.crowded(d,u,s,rs[c].length)?!1:(f.splice(p,0,this.car(t,this.t,h,i,u,s,Math.min(r,d.speed*a),a,c)),!0)}crowded(t,e,i,s){let r=s+rs.bus.length,o=a=>{let[c,l]=ss(t,i,Jn(t,e));for(let h of this.net.junctions.get(a)??[])for(let d of this.lanes.get(h.id)?.[0]??[]){let[u,f]=tr(h,d.s);if(Math.hypot(u-c,f-l)<s+Se(d))return!0}return!1};return i<r&&o(t.from)||t.length-i<r&&o(t.to)}remove(t){let e=this.byId.get(t);if(!e)return;let i=this.lanesOf(e.route[e.idx])[e.lane];return i.splice(i.indexOf(e),1),this.byId.delete(t),this.held.delete(t),this.timed.delete(e),this.count--,e}block(t,e,i,s){let r=this.net.edge(t),o=this.blockSeq++,a={id:o,edge:t,lane:e,s0:Math.max(0,Math.min(i,s)),s1:Math.min(r.length,Math.max(i,s))};return this.work.set(o,a),this.blocksOn.set(t,[...this.blocksOn.get(t)??[],a]),o}unblock(t){let e=this.work.get(t);if(!e)return;this.work.delete(t);let i=this.blocksOn.get(e.edge).filter(s=>s!==e);i.length?this.blocksOn.set(e.edge,i):this.blocksOn.delete(e.edge)}setSpeed(t,e){let i=this.net.edge(t);this.speed0.has(t)||this.speed0.set(t,i.speed),i.speed=e??this.speed0.get(t)}marks(){let t=[];for(let e of this.work.values()){let i=this.net.edge(e.edge),s=Jn(i,e.lane),r=i.laneWidth/2,o=e.lane===i.totalLanes-1&&e.lane>0?r:-r,a=(h,d)=>{let[u,f,p]=ss(i,h,d);t.push(u,f,p,i.base,i.reversed?i.fullLength-i.trimStart-h:i.trimStart+h)},c=Math.min(fu.taper,e.s0),l=Math.max(1,Math.round(c/fu.spacing));for(let h=0;h<l;h++)a(e.s0-c*(1-h/l),s-o+2*o*(h/l));for(let h=e.s0;h<=e.s1+.01;h+=fu.spacing)a(h,s+o)}return Float32Array.from(t)}blockAhead(t,e,i){let s;for(let r of this.blocksOn.get(t.id)??[])r.lane===e&&r.s0>i-1&&(!s||r.s0<s.s0)&&(s=r);return s}blockedLanes(t,e,i,s){let r=0;for(let o of this.blocksOn.get(t.id)??[])o.s1+s>=e&&o.s0<=e+i&&(r|=1<<o.lane);return r}obstacle(t,e,i){let s=this.blockAhead(e,t.lane,t.s);if(!s)return;let r=s.s0-t.s;t.a=Math.min(t.a,Ti(tn(t),t.v,i,Math.max(.1,r),t.v)),t.room=Math.min(t.room,Math.max(0,r-fu.stop))}carryOver(t){let e=l=>`${l.base}:${l.from}:${l.to}`,i=new Map;for(let l of this.net.edges.values())l.connector||i.set(e(l),l);let s=new Cs(this.net);this.t=t.t,this.time=t.time,this.onStop??=t.onStop,this.events.push(...t.events);let r=0,o=0,a=0,c=[...t.byId.values()].sort((l,h)=>h.s-l.s);for(let l of c){let h=!!l.route[l.idx].connector,d=l.route.slice(l.idx+(h?1:0)).filter(M=>!M.connector),u=i.get(e(d[0]));if(!u){a++;continue}let f=d.slice(1).map(M=>i.get(e(M))),p=[u.id,...f.map(M=>M?.id??-1)],x=f.every((M,w)=>M&&M.from===(w?f[w-1]:u).to);if(!x){let M=l.route[l.route.length-1].to,w=s.closest(u.to,M);p=w?[u.id,...w]:null}if(!p){a++;continue}let g=h?l.route[l.idx].connector:void 0,m=g&&i.get(e(g.from));g&&m&&(p=[this.net.connector(m,g.srcLane,u).id,...p]);let v=g?m?0:g.dstLane:Math.min(l.lane,u.totalLanes-1);if(!this.place(l.id,p,0,g?m?Math.min(l.s,this.net.edge(p[0]).length):0:Math.min(l.s,u.length),l.v,v===u.bayLane&&l.s<u.bayStart?0:v,l.speedFactor,l.kind,0)){a++;continue}let y=this.byId.get(l.id);y.depart=l.depart,y.dist=l.dist,y.stopped=l.stopped,t.timed.has(l)&&(y.stops=this.remap(l.stops,i,e),y.next=l.next,y.dwell=l.dwell,this.timed.add(y)),x?r++:o++}for(let l of t.timetable){let h=l.route.map(u=>i.get(e(u))),d=h.every((u,f)=>u&&(!f||h[f-1].to===u.from))?h:null;if(!d&&h[0]){let u=s.closest(h[0].to,l.route[l.route.length-1].to);d=u&&[h[0],...u.map(f=>this.net.edge(f))]}d&&this.timetable.push({...l,route:d,stops:this.remap(l.stops,i,e)})}return this.nextId=Math.min(this.nextId,t.nextId),{kept:r,rerouted:o,dropped:a}}remap(t,e,i){return t.map(s=>{let r=s.edge&&e.get(i(s.edge));return{...s,edge:r,s:r?Math.max(0,Math.min(s.s,r.length-rr.reach)):s.s}})}laneOn(t,e){let i=Es(t,e),s=this.lanesOf(t),r=0,o=-1;for(let a=0;a<t.lanes;a++){if(!(i&1<<a))continue;let c=s[a],l=c.length?c[c.length-1].s:1/0;l>o&&(o=l,r=a)}return r}car(t,e,i,s,r,o,a,c,l="car"){let h={id:t,depart:e,route:i,idx:s,lane:r,s:o,v:a,a:0,speedFactor:c,hold:!1,yield:!1,waitingFor:sr.none,stuck:0,from:r,change:0,dist:0,stopped:0,bx:0,bz:0,blend:0,glide:1,room:1/0,signal:-1,kind:l,stops:dA,next:0,dwell:0};return this.byId.set(t,h),this.count++,h}findLeaving(){this.leaving.clear();for(let t of this.byId.values())t.change>0&&t.from!==t.lane&&this.leaver(t.route[t.idx].id,t)}leaver(t,e){let i=this.leaving.get(t);i?i.push(e):this.leaving.set(t,[e])}crossing(t,e,i){let s=this.leaving.get(t);if(!s)return!1;for(let r of s)if(!(r===i||r.change<=0||r.from!==e)&&(r.s>i.s?r.s-Se(r)-i.s:i.s-Se(i)-r.s)<Ue.minGap)return!0;return!1}gapTo(t,e,i){let s=i.s-Se(i)-e.s;if(s>=Kx.near||!this.kinks(t))return s;let r=t.connector?0:Jn(t,e.lane),[o,a]=ss(t,e.s,r),[c,l]=ss(t,i.s,r);return Math.min(s,Math.hypot(c-o,l-a)-Se(i))}kinks(t){let e=this.kinked.get(t.id);if(e===void 0){let i=t.points;e=!1;for(let s=2;s<i.length&&!e;s++)e=Math.abs(ko(ni(i[s-1],i[s])-ni(i[s-2],i[s-1])))>Kx.kink;this.kinked.set(t.id,e)}return e}aside(t,e,i){let s=this.leaving.get(e.id);if(s){let r;for(let o of s)o!==t&&o.change>0&&o.from===t.lane&&o.s>t.s&&(!r||o.s<r.s)&&(r=o);r&&this.brakeFor(t,r,i)}if(t.change>0&&t.from!==t.lane){let r=this.lanes.get(e.id)[t.from],o=r?.[this.slot(r,t.s)-1];o&&o!==t&&this.brakeFor(t,o,i)}}brakeFor(t,e,i){t.a=Math.min(t.a,Ti(tn(t),t.v,i,e.s-Se(e)-t.s,t.v-e.v))}slot(t,e){let i=0;for(;i<t.length&&t[i].s>=e;)i++;return i}spawn(){let t=new Set;for(let i=0;i<this.timetable.length&&this.timetable[i].due<=this.t;){let s=this.timetable[i],r=s.route[0],o=rs[s.kind],a=this.laneOn(r,s.route[1]),c=this.lanesOf(r)[a],l=c[c.length-1];if(t.has(r)||this.raised(r)||this.byId.has(s.id)||l&&l.s<Se(l)+o.minGap||this.arriving(r,a,o.length)){t.add(r),i++;continue}let h=this.car(s.id,this.t,s.route,0,a,0,l?Math.min(l.v,r.speed):r.speed,1,s.kind);h.stops=s.stops,c.push(h),this.timed.add(h),this.timetable.splice(i,1),this.events.push({type:"depart",id:h.id,clock:this.time})}let e=0;for(;e<this.pending.length&&this.pending[e].depart<=this.t;){let i=this.pending[e],s=i.route.map(h=>this.net.edge(h)),r=s[0],o=this.laneOn(r,s[1]),a=this.lanes.get(r.id)[o],c=a[a.length-1];if(this.raised(r)||c&&c.s<Se(c)+qx.minGap||this.arriving(r,o,qx.length)){e++;continue}let l=i.speedFactor??1;a.push(this.car(i.id,i.depart,s,0,o,0,c?Math.min(c.v,r.speed*l):r.speed*l,l)),this.pending.splice(e,1)}}serve(){for(let t of this.timed){if(t.dwell>0){t.dwell-=this.dt,t.dwell<=1e-9&&this.leave(t);continue}this.nextStop(t)!==t.idx||t.v>Math.min(Yx,tn(t).comfortDecel*this.dt)||t.stops[t.next].s-t.s>rr.reach||(this.events.push({type:"stop",id:t.id,stop:t.next,clock:this.time}),t.dwell=this.onStop?this.onStop(t,t.next,this.time):t.stops[t.next].dwell,t.dwell>0||this.leave(t))}}leave(t){t.dwell=0,this.events.push({type:"leave",id:t.id,stop:t.next,clock:this.time}),t.next++}nextStop(t){for(;t.next<t.stops.length;t.next++){let e=t.stops[t.next];if(!e.edge)continue;if(t.route[t.idx]===e.edge&&t.s<=e.s+rr.reach)return t.idx;let i=t.route.indexOf(e.edge,t.idx+1);if(i>=0)return i}return-1}halt(t){if(t.dwell>0){t.a=Math.min(t.a,0),t.room=0;return}let e=this.nextStop(t);if(e<0)return;let i=t.stops[t.next].s-t.s;for(let o=t.idx;o<e;o++)i+=t.route[o].length;let s=tn(t),r=t.v*t.v;i>Math.max(rr.look,r/s.comfortDecel)||(r/(2*Math.max(i-t.v*this.dt,.01))>=s.comfortDecel&&(t.a=Math.min(t.a,-Math.min(s.maxDecel,r/(2*Math.max(i,.01))))),e===t.idx&&(t.room=Math.min(t.room,Math.max(0,i))))}arriving(t,e,i){for(let s of this.net.junctions.get(t.from)??[])if(s.connector.to===t&&s.connector.dstLane===e&&this.lanes.get(s.id)?.[0]?.length)return!0;for(let s of this.net.into.get(t.from)??[])for(let r of this.lanes.get(s.id)){let o=r[0];if(o&&s.length-o.s<i+tn(o).minGap+tn(o).jam&&o.route[o.idx+1]===t)return!0}return!1}stopsFor(t,e){let i=e.length-t.s,s=tn(t).comfortDecel;return!!e.signal&&pp(xl(e.signal,e.id,this.t),i,t.v,s)||!!e.gate&&pp(pu(e.gate,this.time),i,t.v,s)}raised(t){return!!t.landing&&pu(t.landing,this.time)==="red"}lanesOf(t){let e=this.lanes.get(t.id);return e||(e=Array.from({length:t.totalLanes},()=>[]),this.lanes.set(t.id,e),this.stats.set(t.id,{meters:0,delay:0,out:0,maxQueue:0})),e}router(){return this.routerCache??=new Cs(this.net)}crosswalks=new Map;held=new Map;mayCross(t,e){for(let i of this.occupied(t))if(i.connector.from.base===e||i.connector.to.base===e)return!1;for(let i of this.net.out.get(t)??[])if(i.base===e&&this.lanes.get(i.id).some(s=>s.length&&s.at(-1).s-Se(s.at(-1))<Fr.clear))return!1;return!(this.net.into.get(t)??[]).some(i=>this.coming(i,i,e,0))}coming(t,e,i,s){for(let r of this.lanes.get(t.id))for(let o of r){let a=t.length-o.s+s;if(a>Vi.lookahead)break;let c=o.route.indexOf(e,o.idx),l=o.route[c+1];if(!(c<0||c>o.idx+2||!l||e.base!==i&&l.base!==i)&&(o.v>.3&&o.v*Fr.react+o.v*o.v/(2*Fr.decel)>a||this.t-(this.held.get(o.id)??this.t)>Fr.patience))return!0}return t!==e||t.length>Fr.link?!1:[...this.net.into.get(t.from)??[],...this.occupied(t.from)].some(r=>this.coming(r,e,i,t.length))}walkersAhead(t,e,i,s){let r=e,o=i,a=s;for(let c=t.idx+2;o;c++){let l=this.crosswalks.get(a);if(l&&(l.has(r.base)||l.has(o.base)))return!0;if(o.length>Fr.link)return!1;r=o,a=o.to,o=t.route[c]}return!1}occupied(t){return(this.net.junctions.get(t)??[]).filter(e=>this.lanes.get(e.id)?.[0]?.length)}roomAfter(t,e,i){let{to:s,dstLane:r}=t.connector,o=this.lanesOf(s)[r].at(-1),a=o?o.s-Se(o)+o.v*Vi.foresee:s.length;for(let c of e){if(c.connector.to!==s||c.connector.dstLane!==r)continue;let l=0;for(let h of this.lanes.get(c.id)[0])l+=Se(h)+tn(h).minGap;a-=l}return a>=Math.min(Se(i)+tn(i).minGap,s.length)}blocks(t,e){if(t===e)return!1;let i=this.net.foe(t,e);if(!i)return!1;let s=this.lanes.get(t.id)[0].at(-1);return!!s&&s.s-Se(s)<i.outA+Vi.clearance}control(){for(let[t,e]of this.net.into){let i=[],s;for(let a of e)for(let c of this.lanes.get(a.id)){let l=c[0];if(!l||(l.yield=!1,l.waitingFor=sr.none,l.idx===l.route.length-1)||l.next<l.stops.length&&(l.dwell>0||this.nextStop(l)===l.idx))continue;let h=a.length-l.s;if(h>Vi.lookahead||this.stopsFor(l,a))continue;let d=l.route[l.idx+1];if(!(Es(a,d)&1<<l.lane)){if(h<Math.max(Ue.waitAt,l.v*Ue.missAhead)&&this.reroute(l,a))this.missed++,d=l.route[l.idx+1];else if(l.stuck<Ue.giveUp)continue}let u=this.net.connector(a,l.lane,d);if(s??=this.occupied(t),!this.roomAfter(u,s,l)){l.yield=!0,l.waitingFor=sr.noRoom;continue}let f=l.v*l.v/(2*Vi.commitDecel)>h;if(this.crosswalks.size&&!(f&&l.v>Fr.creep)&&this.walkersAhead(l,a,d,t)){l.yield=!0,l.waitingFor=sr.walkers,this.held.has(l.id)||this.held.set(l.id,this.t);continue}this.held.delete(l.id),i.push({c:l,conn:u,eta:h/Math.max(l.v,2),committed:f,rank:a.priority*2+(u.connector.turn==="left"?0:1)})}if(!i.length)continue;for(let a of i){if(a.c.stuck<Vi.zipperWait)continue;let c=i.filter(l=>l!==a&&this.net.foe(a.conn,l.conn));c.length&&c.every(l=>this.net.foe(a.conn,l.conn).merge&&(l.c.v<Vi.zipperSpeed||!l.committed)&&l.c.stuck<a.c.stuck)&&(a.rank=1/0)}i.sort((a,c)=>Number(c.committed)-Number(a.committed)||c.rank-a.rank||a.eta-c.eta||a.c.id-c.c.id);let r=[],o=[];for(let a of i){if(s.some(h=>this.blocks(h,a.conn))){a.c.yield=!0,a.c.waitingFor=sr.clearing,a.rank===1/0&&o.push(a);continue}let c=a.committed?void 0:o.find(h=>this.net.foe(a.conn,h.conn));if(c){a.c.yield=!0,a.c.waitingFor=c.c.id;continue}let l=r.find(h=>{let d=this.net.foe(a.conn,h.conn);return d&&h.eta<a.eta+(d.merge?Vi.gapMerge:Vi.gapCross)});if(l){a.c.yield=!0,a.c.waitingFor=l.c.id;continue}r.push(a)}}}laterLanes(t,e,i){let s=Math.max(Ue.zone,e.speed*Ue.aheadSeconds),r=(1<<e.lanes)-1;for(let o=t.idx+1;i<s&&o<t.route.length-1;o++){let a=t.route[o],c=t.route[o+1];if(a.connector)continue;let l=(1<<a.lanes)-1,h=Es(a,c)&l;if(h&&h!==l){let d=0;if(h&1){for(;h&1<<d;)d++;return{mask:(1<<Math.min(d,e.lanes))-1,dist:i}}for(let u=h;u;u&=u-1)d++;return{mask:r&~((1<<Math.max(0,e.lanes-d))-1),dist:i}}i+=a.length}}changeLanes(){this.findLeaving();for(let[t,e]of this.lanes){let i=this.net.edge(t);if(!(i.totalLanes<2))for(let s of e)for(let r of[...s]){if(r.change>0||r.s<3||r.dwell>0)continue;let o=r.route[r.idx+1],a=o?Es(i,o):(1<<i.lanes)-1;i.bayLane>=0&&r.s>=i.bayStart&&a&1<<i.bayLane&&(a=1<<i.bayLane);let c=i.length-r.s,l=Math.min(i.length,Math.max(Ue.zone,i.speed*Ue.zoneSeconds)),h=Math.max(Ue.zone,i.speed*Ue.zoneSeconds),d=this.blocksOn.has(i.id)?this.blockedLanes(i,r.s,h,Se(r)):0;if(d){let v=(1<<i.totalLanes)-1&~d,_=d&1<<r.lane?this.blockAhead(i,r.lane,r.s):void 0;_&&v?(a=a&v||v,c=_.s0-r.s,l=h):a&v&&(a&=v)}if(r.next<r.stops.length&&this.nextStop(r)===r.idx)a=1,c=r.stops[r.next].s-r.s;else if(!xp(r.lane,a)){let v=this.laterLanes(r,i,c);v&&v.mask&a&&(a&=v.mask,c=v.dist,l=Math.max(Ue.zone,i.speed*Ue.zoneSeconds))}let f=xp(r.lane,a),p=f>0&&c<l;if(p||(r.signal=-1),!p&&(r.id+this.steps)%Ue.everySteps!==0||!p&&c<Ue.noWeave)continue;let x=-1,g=Ue.threshold;for(let v of[1,-1]){let _=r.lane+v;if(_<0||_>=i.totalLanes||d&1<<_||_===i.bayLane&&(r.s<i.bayStart||!(a&1<<_)))continue;let y=xp(_,a);if(c<l&&y>f||p&&y>=f)continue;let M=e[_],w=this.slot(M,r.s),b=M[w-1],S=M[w];if(b&&b.s-Se(b)-r.s<Ue.minGap||S&&r.s-Se(r)-S.s<Ue.minGap||this.crossing(t,_,r))continue;let R=i.speed*r.speedFactor,A=b?void 0:this.gapAhead(r,i,_),C=(b?Ti(tn(r),r.v,R,b.s-Se(b)-r.s,r.v-b.v):Ti(tn(r),r.v,R,A.gap,A.dv))-r.a;if(i.merging&&c<en.zone+en.courtesyAhead&&(C+=_===0?-en.courtesy:r.lane===0?en.courtesy:0),S){let B=Ti(tn(S),S.v,i.speed*S.speedFactor,r.s-Se(r)-S.s,S.v-r.v);if(B<-(p?Ue.mandatorySafeDecel:Ue.safeDecel))continue;C+=Ue.politeness*(B-S.a)}p&&(C=Math.max(C,0)+Ue.urge*(2-c/l)),C>g&&(g=C,x=_)}if(x<0){p&&(r.signal=r.lane+(a&(1<<r.lane)-1?-1:1));continue}r.signal=-1,s.splice(s.indexOf(r),1);let m=e[x];m.splice(this.slot(m,r.s),0,r),r.from=r.lane,r.lane=x,r.change=Ue.duration,this.leaver(t,r),this.laneChanges++}}}accelerate(){for(let[t,e]of this.lanes){let i=this.net.edge(t);for(let s of e)s.forEach((r,o)=>{let a=(i.mergeInto&&i.length-r.s<=en.zone?Math.max(i.speed,i.mergeInto.speed):i.speed)*r.speedFactor;if(i.mergeInto&&i.length-r.s<=en.zone){let p=i.mergeInto.length-(i.length-r.s),x,g;for(let _ of this.lanesOf(i.mergeInto)[0])if(_.s>=p)x=_;else{g=_;break}let m=x?x.s-Se(x)-p:1/0,v=g?p-Se(r)-g.s:1/0;x&&m<v?a=Math.max(1,Math.min(a,x.v-en.seek)):x&&(a=Math.max(1,Math.min(a,x.v+en.seek)))}let c=s[o-1],l=Math.min((r.lane===0&&i.merging?this.cooperate(r,i,a):0)||1/0,this.letIn(r,i,a)||1/0);if(c){r.hold=!1,r.room=1/0,r.a=Math.min(Ti(tn(r),r.v,a,this.gapTo(i,r,c),r.v-c.v),l),this.aside(r,i,a),this.blocksOn.has(i.id)&&this.obstacle(r,i,a),r.next<r.stops.length&&this.halt(r);return}let{gap:h,dv:d,hold:u}=this.gapAhead(r,i,r.lane);r.hold=u,r.room=u?h:h-tn(r).jam,r.a=Math.min(Ti(tn(r),r.v,a,h,d),l);let f=i.length-r.s;if(r.idx<r.route.length-1&&f<pA.anticipate){let p=r.route[r.idx+1],x=(i.connector?p.speed:this.net.connector(i,r.lane,p).speed)*r.speedFactor;r.v>x&&(r.a=Math.min(r.a,Math.max(-tn(r).maxDecel,(x*x-r.v*r.v)/(2*Math.max(f,1)))))}this.aside(r,i,a),this.blocksOn.has(i.id)&&this.obstacle(r,i,a),r.next<r.stops.length&&this.halt(r)})}}letIn(t,e,i){if(e.connector||t.signal>=0||t.v>Ue.letInSpeed)return 0;let s=this.lanes.get(e.id),r;for(let o of[-1,1])for(let a of s[t.lane+o]??[]){if(a.s<=t.s+.5)break;a.signal===t.lane&&a.s<t.s+Ue.letIn&&!(a.hold&&a.s-Se(a)<t.s)&&(!r||a.s<r.s)&&(r=a)}return r?Math.max(-Ue.letInDecel,Ti(tn(t),t.v,i,r.s-Se(r)-t.s,t.v-r.v)):0}cooperate(t,e,i){let s=0;for(let r of this.ramps.get(e.id)??[])for(let o of this.lanesOf(r))for(let a of o){let c=r.length-a.s;if(c>en.zone)break;let l=e.length-c,h=c<en.zipperAt&&a.stuck>=Vi.zipperWait&&t.v<Vi.zipperSpeed;if(a.v<en.coopMinSpeed&&!h||a.waitingFor===t.id||l<=t.s+Se(a)||l>t.s+en.coopAhead)continue;let d=Math.max(-en.coopDecel,Ti(tn(t),t.v,i,l-Se(a)-t.s,t.v-a.v));s=s?Math.min(s,d):d}return s}rearOf(t,e){let i=this.lanesOf(t)[e].at(-1);for(let s of this.leaving.get(t.id)??[])s.change>0&&s.from===e&&(!i||s.s<i.s)&&(i=s);return i}gapAhead(t,e,i){let s=e.length-t.s;if(t.idx===t.route.length-1)return e.gate&&this.stopsFor(t,e)?{gap:s,dv:t.v,hold:!0}:{gap:1/0,dv:0,hold:!1};let r=t.route[t.idx+1];if(e.connector){let h=this.rearOf(r,e.connector.dstLane);return h?{gap:s+h.s-Se(h),dv:t.v-h.v,hold:!1}:{gap:1/0,dv:0,hold:!1}}let o=!(Es(e,r)&1<<i)&&s<Ue.waitAt&&t.stuck<Ue.giveUp,a=o?void 0:this.net.connector(e,i,r),c=a&&this.lanesOf(a)[0].at(-1);if(this.stopsFor(t,e)||i===t.lane&&t.yield||o)return{gap:c?Math.min(s,s+c.s-Se(c)):s,dv:t.v,hold:!0};if(c)return{gap:s+c.s-Se(c),dv:t.v-c.v,hold:!1};let l=this.rearOf(r,a.connector.dstLane);return l?{gap:s+a.length+l.s-Se(l),dv:t.v-l.v,hold:!1}:{gap:1/0,dv:0,hold:!1}}move(){let t=this.dt;for(let[e,i]of this.lanes){let s=this.net.edge(e),r=this.stats.get(e);for(let o of i){let a,c=0;for(let l of o){let h=Math.max(0,l.v+l.a*t),d=l.s+(l.v+h)/2*t;l.v=h;let u=a?a.s-Se(a)-tn(l).jam:1/0,f=l.s+l.room;d>Math.min(u,f)&&(d=Math.max(l.s,Math.min(u,f)),l.v=u<=f?Math.min(l.v,a.v):Math.min(l.v,(d-l.s)/t)),r.meters+=d-l.s,l.dist+=d-l.s,l.s=d,l.stuck=l.v<.2&&l.dwell<=0?l.stuck+t:0,l.change=Math.max(0,l.change-t),l.blend=Math.max(0,l.blend-t),l.v<Yx&&(l.stopped+=t,r.delay+=t,c++),a=l}c>r.maxQueue&&(r.maxQueue=c)}}}merge(){for(let[t,e]of this.lanes){let i=this.net.edge(t),s=i.mergeInto;if(!s)continue;let r=this.lanes.get(s.id)[0];for(let o of e)for(let a of[...o]){let c=i.length-a.s;if(c>en.zone)break;if(a.route[a.idx+1]?.from!==i.to)continue;let l=s.length-c;if(l<Se(a))continue;let h=en.safeDecel+(en.urgentDecel-en.safeDecel)*(1-c/en.zone),d=this.slot(r,l),u=r[d-1],f=r[d],p=s.speed*a.speedFactor;if(u){let _=u.s-Se(u)-l;if(_<en.minGap||Ti(tn(a),a.v,p,_,a.v-u.v)<-h)continue}else{let _=a.route[a.idx+1],y=this.lanesOf(_)[this.laneOn(_,a.route[a.idx+2])].at(-1);if(y&&Ti(tn(a),a.v,p,s.length-l+y.s-Se(y),a.v-y.v)<-h)continue}if(f){let _=l-Se(a)-f.s;if(_<en.minGap||Ti(tn(f),f.v,s.speed*f.speedFactor,_,f.v-a.v)<-h)continue}let[x,g]=ss(i,a.s,Jn(i,a.lane)),[m,v]=ss(s,l,Jn(s,0));Math.hypot(x-m,g-v)>en.maxSideways||(a.bx=x-m,a.bz=g-v,a.blend=a.glide=Math.max(en.blend,Math.hypot(a.bx,a.bz)/en.sideSpeed),o.splice(o.indexOf(a),1),r.splice(d,0,a),this.stats.get(t).out++,a.route=[...a.route.slice(0,a.idx+1),s,...a.route.slice(a.idx+1)],a.idx++,Object.assign(a,{s:l,lane:0,from:0,change:0,stuck:0,hold:!1,yield:!1,waitingFor:sr.none}),this.merges++)}}}reroute(t,e,i,s=!1){let r=t.route[t.route.length-1].to,o=t.route[t.idx+1],a=this.router(),c,l=1/0;for(let h of this.net.out.get(e.to)??[]){if(h===o||h.base===e.base||h.busOnly&&t.kind!=="bus"||!(Es(e,h)&1<<t.lane)||i&&!this.roomAfter(this.net.connector(e,t.lane,h),i,t))continue;let d=h.to===r?[]:s?a.exit(h.to):a.path(h.to,r);if(!d)continue;let u=d.map(p=>this.net.edge(p)),f=u.reduce((p,x)=>p+a.cost(x),a.cost(h));f<l&&(l=f,c=[h,...u])}return c?(t.route=[...t.route.slice(0,t.idx+1),...c],!0):!1}detour(){for(let[t,e]of this.net.into){let i;for(let s of e)for(let r of this.lanes.get(s.id)){let o=r[0];if(!(!o||o.stuck<mp.detour||o.idx===o.route.length-1)){if(o.stuck>=mp.giveUp){this.remove(o.id),this.gaveUp++;continue}if(o.waitingFor===sr.noRoom){if(i??=this.occupied(t),!this.reroute(o,s,i)){if(!this.reroute(o,s,i,!0))continue;this.lost++}o.stuck=0,o.waitingFor=sr.none,this.detours++}}}}}transfer(){for(let[t,e]of this.lanes){let i=this.net.edge(t);for(let s of e)for(;s.length&&s[0].s>=i.length;){let r=s[0];if(r.hold&&!i.connector){r.s=i.length,r.v=0;break}if(r.idx===r.route.length-1){s.shift(),this.byId.delete(r.id),this.count--,this.stats.get(t).out++,this.finished.push({id:r.id,depart:r.depart,arrive:this.t+this.dt,dist:r.dist,stopped:r.stopped,origin:r.route[0].base,kind:r.kind}),this.timed.delete(r)&&this.events.push({type:"arrive",id:r.id,clock:(this.time+this.dt)%Ae});continue}let o=r.route[r.idx+1],a=i.connector?o:this.net.connector(i,r.lane,o),c=i.connector?i.connector.dstLane:0,l=this.lanesOf(a)[c],h=l[l.length-1],d=r.s-i.length,u=h?h.s-Se(h):1/0;if(!h&&a.connector){let f=this.lanesOf(o)[a.connector.dstLane].at(-1);f&&(u=a.length+f.s-Se(f))}if(u-d<tn(r).jam){r.s=i.length,r.v=0,this.blocked++;break}s.shift(),this.stats.get(t).out++,i.connector||(r.route.splice(r.idx+1,0,a),this.crossings?.push({id:r.id,node:i.to,from:i.id,to:o.id,lane:r.lane,t:this.t})),r.idx++,r.lane=c,r.from=c,r.change=0,r.s=d,l.push(r)}}}};var _l={early:60,late:360,bunched:.5};function jx(n){let t=n.departures,e=t.length||1,i=new Map;for(let l of t)i.set(`${l.line}:${l.stop}`,[...i.get(`${l.line}:${l.stop}`)??[],l]);let s=[],r=[],o=0;for(let l of i.values()){l.sort((h,d)=>h.sched-d.sched);for(let h=1;h<l.length;h++){let d=l[h].sched-l[h-1].sched,u=d+l[h].late-l[h-1].late;d<=0||(r.push(d),s.push(u-d),u<d*_l.bunched&&o++)}}let a=l=>l.reduce((h,d)=>h+d,0)/(l.length||1),c=a(s);return{buses:n.buses,riders:n.boarded,leftBehind:n.left,peakLoad:n.peak,peakLine:n.peakLine,meanDwell:a(n.dwell),departures:t.length,meanLate:a(t.map(l=>l.late))/60,onTime:t.filter(l=>l.late>-_l.early&&l.late<_l.late).length/e,early:t.filter(l=>l.late<=-_l.early).length/e,late:t.filter(l=>l.late>=_l.late).length/e,headways:r.length,headwayCv:r.length?Math.sqrt(a(s.map(l=>(l-c)**2)))/a(r):0,bunched:r.length?o/r.length:0}}var mu={weekday:1,saturday:2,sunday:4},Wi={seats:37,capacity:74,door:4,board:3.5,alight:2.1,standee:.5,walk:400,wait:3600,lead:30,firstId:16e6},Bo={year2019:21e5,share:.64,weekdays:260,saturdays:52,sundays:52,seed:11},gu=n=>Math.atan2(n[n.length-1][1]-n[n.length-2][1],n[n.length-1][0]-n[n.length-2][0]);function tv(n,t){let e=[...n.edges],i=n.signals.map(r=>({...r,phases:r.phases.map(o=>({...o,green:[...o.green]}))})),s=e.reduce((r,o)=>Math.max(r,o.id),0)+1;for(let r of t){let o=e.filter(u=>u.base===r);if(o.length!==1)continue;let{bay:a,...c}=o[0];e[e.indexOf(o[0])]={...o[0],oneway:!1};let l={...c,id:s++,from:c.to,to:c.from,points:[...c.points].reverse(),lanes:1,oneway:!1,reversed:!c.reversed,busOnly:!0};e.push(l);let h=i.find(u=>u.node===l.to),d=e.filter(u=>u.to===l.to&&u!==l).sort((u,f)=>Math.cos(gu(f.points)-gu(l.points))-Math.cos(gu(u.points)-gu(l.points)))[0];if(h&&d)for(let u of h.phases)u.green.includes(d.id)&&u.green.push(l.id)}return{...n,edges:e,signals:i}}var Qx=n=>((n+Ae/2)%Ae+Ae)%Ae-Ae/2;function mA(n){let t=n>>>0;return()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var xu=class n{constructor(t,e,i={}){this.file=t;this.net=e;this.people=i.people??[],this.gates=i.gates??[];let s=new Map;for(let o of e.edges.values())o.connector||s.set(`${o.base}:${o.reversed?1:0}`,o);this.where=t.stops.map(o=>{let a=s.get(`${o.e}:${o.s}`);return a?tr(a,Math.max(0,Math.min(Ur(a,o.d),a.length))).slice(0,2):[NaN,NaN]}),this.lines=t.patterns.map((o,a)=>{let c=o.e.map((f,p)=>s.get(`${f}:${o.d[p]}`));if(c.some((f,p)=>!f||p>0&&c[p-1].to!==f.from))return this.unroutable.push(a),null;let l=c,h=[0];for(let f of l)h.push(h[h.length-1]+f.length);let d=o.pi.map((f,p)=>({idx:f,s:Math.max(0,Math.min(Ur(l[f],t.stops[o.st[p]].d),l[f].length-rr.reach))})),u=t.routes[o.r];return{pattern:a,name:`${u.s}:${o.dir}`,route:l.map(f=>f.id),edges:l,cum:h,at:d,stops:o.st,gi:o.gi,go:o.go}});let r=o=>t.trips.filter(a=>a[1]&o&&this.lines[a[0]]).length;this.perRun=i.perRun??Bo.year2019*Bo.share/(Bo.weekdays*r(mu.weekday)+Bo.saturdays*r(mu.saturday)+Bo.sundays*r(mu.sunday))}lines;unroutable=[];perRun;unassigned=0;log=n.empty();days=new Map;live=new Map;chained;where;people;gates;static empty(){return{departures:[],dwell:[],boarded:0,left:0,peak:0,peakLine:"",buses:0}}runs(t){let e=this.days.get(t);if(e)return e;let i=[];return this.file.trips.forEach(([s,r,o,a,c],l)=>{let h=this.lines[s];if(!h||!(r&mu[t]))return;let d=h.edges[0],u=c.length-1,f=h.gi>=0?o:c[0]-(h.cum[h.at[0].idx]+h.at[0].s)/d.speed-Wi.lead;i.push({trip:l,line:h,times:c,tin:o,tout:a,start:f,end:h.go>=0?a:c[u],want:new Map,boards:[]})}),this.assign(i,t),this.days.set(t,i),i}assign(t,e){let i=new Map(this.net.spec.nodes.map(u=>[u.id,u])),s=new Set(this.gates),r=[...new Set(t.map(u=>u.line.gi).filter(u=>u>=0))],o=[...new Set(t.map(u=>u.line.go).filter(u=>u>=0))],a=(u,f)=>{let p=i.get(u);return f.reduce((x,g)=>Math.hypot(i.get(g).x-p.x,i.get(g).z-p.z)<Math.hypot(i.get(x).x-p.x,i.get(x).z-p.z)?g:x,f[0]??-1)},c=new Map,l=u=>{let f=c.get(u);if(!f){let p=i.get(u);f=new Set(this.where.flatMap(([x,g],m)=>Math.hypot(x-p.x,g-p.z)<=Wi.walk?[m]:[])),c.set(u,f)}return f},h=0;if(this.unassigned=0,e==="weekday"){for(let u of this.people)if(u.mode==="transit")for(let[f,p,x]of[[u.am,u.home,u.work],[u.pm,u.work,u.home]]){let g=s.has(p)?a(p,r):-1,m=s.has(x)?a(x,o):-1,v=g<0?l(p):void 0,_=m<0?l(x):void 0,y;for(let w of t){let{line:b,times:S}=w,R=S.length,A=-2,I=0;if(g>=0)b.gi===g&&(A=-1,I=w.tin);else for(let N=0;N<R;N++)if(v.has(b.stops[N])&&S[N]>=f){A=N,I=S[N];break}if(A===-2||I<f||I-f>Wi.wait)continue;let C=-2,B=0;if(m>=0)b.go===m&&(C=R,B=w.tout);else for(let N=A+1;N<R;N++)if(_.has(b.stops[N])){C=N,B=S[N];break}C===-2||y&&B>=y.ta||(y={run:w,b:A,a:C,ta:B})}if(!y){this.unassigned++;continue}let M=y.run.want.get(y.b)??[];M.push(y.a),y.run.want.set(y.b,M),y.run.boards.push(y.b),h++}}let d=Math.max(0,this.perRun-h/Math.max(1,t.length));for(let u of t){let f=mA(Bo.seed*100003+u.trip),p=u.times.length,x=[...u.line.gi>=0?[-1]:[],...u.times.map((m,v)=>v),...u.line.go>=0?[p]:[]],g=Math.floor(d)+(f()<d%1?1:0);for(let m=0;m<g&&x.length>1;m++){let v=f()*x.length|0,_=f()*(x.length-1)|0;_>=v&&_++;let[y,M]=[x[Math.min(v,_)],x[Math.max(v,_)]],w=u.want.get(y)??[];w.push(M),u.want.set(y,w)}}}serve(t,e,i){this.clear(t),t.onStop!==this.onStop&&(this.chained=t.onStop,t.onStop=this.onStop);let s=t.clock,r={scheduled:0,placed:0,missed:0};for(let o of this.runs(e)){let a=Wi.firstId+o.trip;if(o.start<=s&&s<o.end)this.place(t,o,a,s)?r.placed++:r.missed++;else if(o.start>=s&&o.start<i){let c=this.bus(o,-1/0);this.log.boarded+=c.load,this.log.left+=c.left,t.schedule([{id:a,kind:"bus",route:o.line.route,depart:(o.start%Ae+Ae)%Ae,stops:this.stops(c)}]),this.live.set(a,c),r.scheduled++}}return this.log.buses=r.scheduled+r.placed,r}clear(t){t.unschedule(this.live.keys()),this.live.clear(),this.log=n.empty()}measures(){return jx(this.log)}dist(t,e){let i=t.at[e];return t.cum[i.idx]+i.s}bus(t,e){let i={run:t,served:[],onboard:new Map,load:0,left:0};this.ride(i,-1);for(let s=0;s<t.times.length&&this.dist(t.line,s)<e;s++)this.ride(i,s);return i}ride(t,e){let i=t.onboard.get(e)??0;t.onboard.delete(e),t.load-=i;let s=0;for(let r of t.run.want.get(e)??[]){if(t.load>=Wi.capacity){t.left++;continue}t.onboard.set(r,(t.onboard.get(r)??0)+1),t.load++,s++}return{on:s,off:i}}stops(t,e=-1/0){let{line:i,want:s}=t.run,r=new Set([...s.values()].flat());return t.served=i.at.flatMap((o,a)=>(s.has(a)||r.has(a)||a===0&&i.gi<0)&&this.dist(i,a)>=e?[a]:[]),t.served.map(o=>({edge:i.route[i.at[o].idx],s:i.at[o].s,dwell:Wi.door}))}place(t,e,i,s){let{line:r,times:o}=e,a=[[e.start,0],...o.map((p,x)=>[p,this.dist(r,x)])];r.gi>=0&&(a[0]=[e.tin,0]),r.go>=0&&a.push([e.tout,r.cum[r.cum.length-1]]);let c=0;for(;c<a.length-2&&a[c+1][0]<=s;)c++;let[l,h]=a[c],[d,u]=a[c+1]??a[c],f=h+(d>l?(s-l)/(d-l)*(u-h):0);for(let p of[0,10,20,30,45,60,80,100]){let x=Math.max(0,f-p),g=0;for(;g<r.edges.length-1&&r.cum[g+1]<=x;)g++;let m=this.bus(e,x);if(t.enter({id:i,kind:"bus",route:r.route,depart:s,stops:this.stops(m,x)},g,Math.min(x-r.cum[g],r.edges[g].length)))return m.left=0,this.live.set(i,m),!0}return!1}onStop=(t,e,i)=>{let s=this.live.get(t.id);if(!s)return this.chained?this.chained(t,e,i):t.stops[e].dwell;let r=s.served[e],{run:o}=s,{line:a}=o,c=s.left,{on:l,off:h}=this.ride(s,r),d=this.log;d.boarded+=l,d.left+=s.left-c,s.load>d.peak&&(d.peak=s.load,d.peakLine=a.name);let u=Wi.door+Math.max(l*(Wi.board+(s.load>Wi.seats?Wi.standee:0)),h*Wi.alight);d.dwell.push(u);let f=o.times[r],p=r===0&&a.gi<0?Math.max(u,Qx(f-i)):u;return d.departures.push({line:a.name,stop:a.stops[r],sched:f,late:Qx(i+p-f)}),p}};var gA=new Ct("#ff2a1a"),ev=new Ct("#3a1a18"),nv=1.4,vu=class{constructor(t){this.group=new rn,t.add(this.group),this.list=[]}build(t){this.group.clear(),this.list=[];let e=t.sim;if(!e)return;let i=new xe({color:"#d8d6cf",roughness:.6}),s=new xe({color:"#f4f2ea",roughness:.5}),r=new xe({color:"#c8261c",roughness:.5});for(let o of e.net.spec.bridges??[])for(let a of[...o.gates,...o.landings]){let c=e.net.edge(a),l=c.points,h=o.gates.includes(a),[d,u]=h?[l.at(-2),l.at(-1)]:[l[1],l[0]],f=Math.hypot(u[0]-d[0],u[1]-d[1])||1,p=(u[0]-d[0])/f,x=(u[1]-d[1])/f,g=-x,m=p,v=(c.width??c.lanes*3.3)/2+.8,_=u[0]+g*v,y=u[1]+m*v,M=this.ground(t,c,u),w=new rn;w.position.set(_,M,y),this.group.add(w);let b=new ce(new Ki(.12,.14,1.3,10),i);b.position.y=.65,w.add(b);let S=new rn;S.position.y=1.1,S.rotation.y=Math.atan2(m,-g),w.add(S);let R=new rn;S.add(R);let A=v*2-.6;for(let C=0;C<A;C+=.6){let B=new ce(new Oi(Math.min(.6,A-C),.1,.1),C/.6%2?r:s);B.position.x=C+Math.min(.6,A-C)/2,R.add(B)}let I=[-.18,.18].map(C=>{let B=new ce(new ci(.11,10,8),new Si({color:ev,toneMapped:!1}));return B.position.set(p*-.15+g*C,1.55,x*-.15+m*C),w.add(B),B});R.rotation.z=nv,this.list.push({bridge:o,arm:R,lamps:I})}}ground(t,e,i){let s=t.net.edges[e.base];if(!s?.P)return 0;let r=0,o=1/0;return s.P.forEach((a,c)=>{let l=Math.hypot(a[0]-i[0],a[1]-i[1]);l<o&&(o=l,r=c)}),s.y[r]+.36}update(t){if(!this.list.length||!t.sim)return;let e=t.sim.clock;for(let i of this.list){let s=pu(i.bridge,e),r=s!=="green";i.arm.rotation.z+=((r?0:nv)-i.arm.rotation.z)*.06,i.lamps.forEach((o,a)=>o.material.color.copy(r&&Math.floor(e*1.5)%2===a?gA:ev))}}};function _u(n){let t=[],e=[],i=[],s=new U,r=new U,o=(u,f,p)=>{s.set(u[1][0]-u[0][0],u[1][1]-u[0][1],u[1][2]-u[0][2]),r.set(u[2][0]-u[0][0],u[2][1]-u[0][1],u[2][2]-u[0][2]);let x=s.cross(r).normalize(),g=[0,1,2].map(v=>u.reduce((_,y)=>_+y[v],0)/u.length),m=x.x*(g[0]-p[0])+x.y*(g[1]-p[1])+x.z*(g[2]-p[2])<0;m&&x.negate();for(let v=1;v<u.length-1;v++)for(let _ of m?[0,v+1,v]:[0,v,v+1])t.push(...u[_]),e.push(x.x,x.y,x.z),i.push(f)};n({hull:(u,f=0)=>{let p=([m,v,_,y,M,w])=>[[m,v,M*.94],[m,_,M],[m,y,w],[m,y,-w],[m,_,-M],[m,v,-M*.94]];for(let m=1;m<u.length;m++){let v=p(u[m-1]),_=p(u[m]),y=[(u[m-1][0]+u[m][0])/2,(u[m][1]+u[m][3])/2,0];for(let M=0;M<5;M++)o([v[M],_[M],_[M+1],v[M+1]],f,y)}let x=u[u.length>>1],g=[x[0],(x[1]+x[3])/2,0];o(p(u[0]),f,g),o(p(u[u.length-1]),f,g)},box:(u,f,p,x,g,m,v=0)=>{let _=[(u+f)/2,(p+x)/2,(g+m)/2];for(let y of[[[u,x,g],[f,x,g],[f,x,m],[u,x,m]],[[u,p,g],[f,p,g],[f,x,g],[u,x,g]],[[u,p,m],[f,p,m],[f,x,m],[u,x,m]],[[f,p,g],[f,p,m],[f,x,m],[f,x,g]],[[u,p,g],[u,p,m],[u,x,m],[u,x,g]]])o(y,v,_)},cabin:(u,f,p,x,g,m=[])=>{let[v,_,y,M]=u,w=[(_+y)/2,(f+p)/2,0],b=(C,B)=>{let N=(B-f)/(p-f);return[v+(_-v)*N+(M+(y-M)*N-v-(_-v)*N)*C,B,x+(g-x)*N]};for(let C of[1,-1])o([[v,f,x*C],[M,f,x*C],[y,p,g*C],[_,p,g*C]],0,w);o([[_,p,g],[y,p,g],[y,p,-g],[_,p,-g]],0,w),o([[v,f,x],[_,p,g],[_,p,-g],[v,f,-x]],0,w),o([[M,f,x],[y,p,g],[y,p,-g],[M,f,-x]],0,w);let S=.015,R=f+(p-f)*.06,A=p-(p-f)*.13,I=[.05,...m,.95];for(let C=1;C<I.length;C++){let N=[b(I[C-1]+(C>1?.014:0),R),b(I[C]-(C<I.length-1?.014:0),R),b(I[C]-(C<I.length-1?.014:0),A),b(I[C-1]+(C>1?.014:0),A)];for(let $ of[1,-1])o(N.map(W=>[W[0],W[1],(W[2]+S)*$]),3,w)}for(let[C,B,N]of[[v,_,-S],[M,y,S]]){let $=P=>C+(B-C)*(P-f)/(p-f)+N,W=P=>(x+(g-x)*(P-f)/(p-f))*.9;o([[$(R),R,W(R)],[$(A),A,W(A)],[$(A),A,-W(A)],[$(R),R,-W(R)]],3,w)}},wheel:(u,f,p,x)=>{for(let g of[1,-1]){let m=p*g,v=[u,f,m-.3*g],_=(M,w)=>Array.from({length:x},(b,S)=>{let R=(S+.5)/x*6.28319;return[u+Math.cos(R)*M,f+Math.sin(R)*M,m+w*g]}),y=_(f,0);o(y,4,v),o(_(f*.6,.012),5,v);for(let M=0;M<x;M++){let w=y[M],b=y[(M+1)%x];w[1]+b[1]<f*1.3&&o([w,b,[b[0],b[1],b[2]-.2*g],[w[0],w[1],w[2]-.2*g]],4,[u,f,m])}}},face:o});let d=new Ke;return d.setAttribute("position",new ae(t,3)),d.setAttribute("normal",new ae(e,3)),d.setAttribute("part",new ae(i,1)),d}function xA(n,t){let{L:e,W:i,wheels:[s,r],r:o=.33,belt:a,hood:c,deck:l,nose:h=.62,tail:d=.7,base:u=.2,cab:f,roof:p,w1:x=.62,posts:g,bed:m,rails:v}=n,_=-e/2,y=e/2,M=i/2;return _u(({hull:w,box:b,cabin:S,wheel:R})=>{let A=a*.72;if(m){w([[m[1],u,A,a,M,M-.04],[f[3],u,A,a-.02,M,M-.05],[y-.35,u,A*.95,c,M,M-.1],[y-.02,u+.08,A*.85,c-.1,M*.94,M*.84]]),b(_+.04,m[1],u+.08,.72,-M*.96,M*.96);for(let C of[1,-1])b(_+.04,m[1],.72,a,C>0?M-.13:-M,C>0?M:-M+.13);b(_+.04,_+.16,.72,a,-M,M),b(_+.16,m[1],.72,.735,-M+.13,M-.13,6)}else w([[_+.02,u+.1,A*.95,Math.min(l,a)-.06,M*.93,M*.84],[_+.3,u,A,l,M,M-.1],[f[0]+.1,u,A,a,M,M-.07],[f[3],u,A,a-.01,M,M-.07],[y-.4,u,A*.95,c,M*.99,M-.12],[y-.02,u+.08,A*.8,h,M*.9,M*.78]]);S(f,a-.02,p,M-.07,x,g),R(s,o,M+.005,t?12:6),R(r,o,M+.005,t?12:6);let I=h-.06;for(let C of[1,-1]){let B=C*M*.68;b(y-.1,y+.005,I-.08,I+.07,B-.2,B+.2,1),b(_-.005,_+.1,d-(m||n.tall?.2:.08),d+.08,B-.12+C*.08,B+.12+C*.08,2)}if(t){b(y-.06,y+.02,u+.06,u+.3,-M*.6,M*.6,6),b(_-.02,_+.06,u+.06,u+.24,-M*.7,M*.7,6),b(_-.012,_+.02,d-.16,d-.02,-.17,.17,5);for(let C of[1,-1]){let B=C*(M+.08);b(f[3]-.5,f[3]-.32,a+.02,a+.17,B-.09,B+.09,0),b(s+.4,r-.42,u-.03,u+.06,C*M*.97-.03,C*M*.97+.03,6),v&&b(f[1]+.1,f[2]-.15,p+.01,p+.07,C*(x-.06)-.025,C*(x-.06)+.025,6)}}})}var yu=[[.3,{L:4.5,W:1.84,wheels:[-1.33,1.35],r:.36,belt:1.05,hood:.98,deck:1.03,nose:.8,tail:.95,base:.26,cab:[-2.12,-1.75,.3,1.02],roof:1.66,w1:.64,posts:[.24,.6],rails:1,tall:1}],[.2,{L:4.6,W:1.8,wheels:[-1.36,1.4],belt:.93,hood:.86,deck:.96,nose:.68,tail:.78,cab:[-1.72,-.95,.3,1.12],roof:1.44,w1:.58,posts:[.5]}],[.17,{L:4.85,W:1.94,wheels:[-1.55,1.55],r:.39,belt:1.12,hood:1.08,nose:.92,tail:1,base:.34,cab:[-.82,-.72,.52,1.08],roof:1.8,w1:.7,posts:[.46],bed:[-2.4,-.82]}],[.1,{L:4.7,W:1.84,wheels:[-1.38,1.42],r:.35,belt:.99,hood:.92,deck:.98,nose:.74,tail:.9,base:.25,cab:[-2.22,-1.8,.3,1.08],roof:1.58,w1:.62,posts:[.27,.62],rails:1,tall:1}],[.09,{L:4.85,W:1.96,wheels:[-1.48,1.48],r:.39,belt:1.14,hood:1.1,deck:1.12,nose:.92,tail:1.05,base:.3,cab:[-2.36,-2.14,.4,.98],roof:1.84,w1:.72,posts:[.28,.62],rails:1,tall:1}],[.08,{L:4.05,W:1.74,wheels:[-1.24,1.28],r:.32,belt:.95,hood:.88,deck:.95,nose:.68,tail:.85,cab:[-1.92,-1.45,.2,1.05],roof:1.48,w1:.58,posts:[.3,.58],tall:1}],[.06,{L:4.85,W:1.96,wheels:[-1.5,1.52],r:.35,belt:1.02,hood:.95,deck:1,nose:.76,tail:1,base:.22,cab:[-2.36,-2.16,.72,1.6],roof:1.76,w1:.72,posts:[.32,.64],tall:1}]],rv=yu.map(([,n])=>({length:n.L})),bu=n=>yu.map(([,t])=>xA(t,n)),ov=()=>yu.map(([,{L:n,W:t,belt:e,roof:i,cab:s,w1:r,bed:o,base:a=.2}])=>_u(({box:c,face:l})=>{let h=t/2,[d,u,f,p]=s,x=[(u+f)/2,e,0],g=h-.07;c(-n/2,n/2,a,o?e-.1:e,-h,h);for(let m of[1,-1])l([[d,e,g*m],[p,e,g*m],[f,i,r*m],[u,i,r*m]],3,x);l([[d,e,g],[u,i,r],[u,i,-r],[d,e,-g]],3,x),l([[p,e,g],[f,i,r],[f,i,-r],[p,e,-g]],3,x),l([[u,i,r],[f,i,r],[f,i,-r],[u,i,-r]],0,x)})),iv=[["#eceded",.24],["#16181a",.2],["#6f7579",.19],["#b4b9bc",.12],["#2c4766",.09],["#7e2723",.07],["#3f4a44",.04],["#8a8172",.03],["#40566b",.02]],sv=(n,t)=>{let e=Math.random()*n.reduce((i,s)=>i+t(s),0);return Math.max(0,n.findIndex(i=>(e-=t(i))<0))};function av(){let n=new Ct(iv[sv(iv,t=>t[1])][0]);return n.body=sv(yu,t=>t[0]),n}var lv=()=>_u(({box:n,hull:t,cabin:e,wheel:i})=>{n(-3.55,1.45,.75,3.35,-1.2,1.2),n(-3.5,3.3,.5,.75,-.9,.9,6),t([[1.6,.5,1.1,1.5,1.08,1.04],[3.2,.5,1.1,1.45,1.08,1.02],[3.55,.55,1,1.3,1.02,.94]]),e([1.6,1.62,2.75,3.25],1.45,2.45,1.03,.95),i(-2.1,.45,1.1,12),i(2.5,.45,1.1,12);for(let s of[1,-1])n(3.48,3.57,.8,1.05,s*.8-.18,s*.8+.18,1),n(-3.57,-3.48,.6,.85,s*1.02-.1,s*1.02+.1,2)}),cv=()=>_u(({box:n,wheel:t})=>{n(-6,6,.35,3.05,-1.27,1.27);for(let e=0;e<7;e++)n(-5.6+e*1.5,-4.22+e*1.5,1.35,2.5,-1.285,1.285,3);n(5.9,6.03,1.05,2.75,-1.15,1.15,3),n(-5.2,-2.6,3.05,3.3,-.8,.8,6),t(-3.4,.48,1.28,14),t(3.3,.48,1.28,14);for(let e of[1,-1])n(5.95,6.04,.6,.85,e*.95-.2,e*.95+.2,1),n(-6.04,-5.95,.75,1.1,e*1.05-.12,e*1.05+.12,2)});function Mu(n){let t=new xe({roughness:.38,metalness:.15}),e={value:0};return t.onBeforeCompile=i=>{i.uniforms.uN=n||e,i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute float part,stop; varying float vG,vB; varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vG=part;vB=stop;vO=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying float vG,vB; varying vec3 vO; uniform float uN;`).replace("#include <color_fragment>",`#include <color_fragment>
int g=int(vG+.5); if(g>0){ diffuseColor.rgb=g==1?vec3(.8,.82,.84):g==2?vec3(.34,.012,.01):g==3?vec3(.022,.03,.036):g==4?vec3(.012):g==5?vec3(.42,.43,.45):vec3(.025,.027,.029); }
if(g==0||g==3){ vec3 V=normalize(cameraPosition-vO),N=normalize(cross(dFdx(vO),dFdy(vO))); if(dot(N,V)<0.)N=-N; vec3 R=reflect(-V,N); float f=(g==3?.16:.03)+.6*pow(1.-max(dot(N,V),0.),4.); diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.17,.17,.16),vec3(.5,.6,.68),smoothstep(-.1,.35,R.y)),f); }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
if(g>3)roughnessFactor=.85;`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
if(g>3&&g!=5)metalnessFactor=0.;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
if(g==1) totalEmissiveRadiance+=vec3(2.4,2.,1.35)*uN;
if(g==2) totalEmissiveRadiance+=vec3(1.6,.06,.04)*(uN*.55+vB*.9);`)},t}var Su=class{constructor(t,e){this.sim=t,this.corners=new Map;for(let i of t.net.edges.values()){let s=i.connector||i.signal?void 0:e.get(i.base*2+(i.reversed?0:1));if(s===void 0)continue;let r={duration:1,green:[]};i.signal={node:i.to,offset:0,yellow:0,cycle:1,phases:[r]},this.corners.has(i.to)||this.corners.set(i.to,{next:0,signs:[]}),this.corners.get(i.to).signs.push({e:i,all:s,phase:r,wait:new Map,ok:new Set})}}step(t){let{sim:e}=this;for(let i of this.corners.values()){let s=[];for(let r of i.signs){let o=[];for(let a of e.lanes.get(r.e.id)){let c=a[0];c&&c.idx<c.route.length-1&&r.e.length-c.s<15&&o.push(c)}for(let a of r.wait.keys())o.some(c=>c.id===a)||(r.wait.delete(a),r.ok.delete(a));for(let a of o){if(r.ok.has(a.id))continue;let c=r.e.length-a.s<4&&a.v<.5,l=c?(r.wait.get(a.id)||0)+t:0;r.wait.set(a.id,l),l>=1&&s.push({s:r,c:a,w:l})}r.first=o}s.sort((r,o)=>o.w-r.w);for(let{s:r,c:o}of s){if(r.all){if(e.t<i.next)continue;i.next=e.t+1.7}r.ok.add(o.id)}for(let r of i.signs)r.phase.green=r.first.length&&r.first.every(o=>r.ok.has(o.id))?[r.e.id]:[]}}};var or=.2,vp=0,vA=["car","bus","truck"],_A=new Ct("#e9ebea"),yA=.44704,yl={length:36,min:40,edge:15,cones:800},Ps=class n{constructor(t,e,i){this.net=e,this.max=i,this.info=new Map,this.scale=1,this.due=0,this.nextId=1,this.night={value:0},this.gates=new vu(t);let s=(o,a)=>{let c=new Hn(o,this.material(),a);return c.frustumCulled=!1,c.castShadow=!0,c.count=0,c.stop=new Zi(new Float32Array(a),1),o.setAttribute("stop",c.stop),t.add(c),c};this.bodies=bu(!0).map(o=>s(o,i)),this.mesh=this.bodies[0],this.trucks=s(lv(),Math.max(50,Math.ceil(i*vp*2))),this.buses=s(cv(),200),this.pose=new Map,this.ground=null,this.live={blocks:[],limits:new Map};let r=new ys(.24,.72,10).translate(0,.36,0);this.cones=new Hn(r,new xe({color:"#ff5a14",roughness:.6,emissive:"#5a1400"}),yl.cones),this.cones.frustumCulled=!1,this.cones.castShadow=!0,this.cones.count=0,t.add(this.cones),this.m=new oe,this.q=new Fe,this.v=new U,this.s=new U,this.up=new U(0,1,0)}rules({lights:t,stopArcs:e}){this.lights=t,this.stopAt=new Map(e)}get clock(){return this.sim?.t??0}static paint(){return av()}static truckPaint(){return new Ct(["#f4f2ea","#f4f2ea","#e9ebea","#c5cacc","#8d2f2b","#2f4f73"][Math.random()*6|0])}material(){return Mu(this.night)}get cars(){return this.sim?[...this.sim.byId.values()]:[]}setFlows(t,e,i,s){this.g=t,this.res=s,this.flows=[t,e,i,s];let r=ru(t,{...this.net,signals:this.lights??this.net.signals},this.both,s.v);this.timetable&&(r=tv(r,this.timetable.stats.wrongWayEdges??[]));let o=this.sim;this.sim=new vl(new kr(r),or),this.was=this.is=null,this.transit=this.timetable&&new xu(this.timetable,this.sim.net,{gates:this.net.zones.slice(0,this.net.gates)}),this.plans=new Map;for(let a of this.sim.net.edges.values())a.signal&&this.plans.set(a.to,a.signal);if(this.signs=new Su(this.sim,this.stopAt??new Map),this.routes=new su(t,e,i,s,this.sim.net),this.applyLive(),o){this.edit=this.sim.carryOver(o);for(let a of this.info.keys())this.sim.byId.has(a)||this.info.delete(a)}else this.due=0,this.info.clear(),this.hour!==void 0&&this.sim.setClock(this.hour*3600);this.serve(),this.gates.build(this),this.setLevel(this.level??1,!0)}useTimetable(t){this.timetable=t,this.flows&&this.setFlows(...this.flows)}setHour(t,e){this.hour=t;let i=this.sim,s=e!==this.day;if(this.day=e,!i)return;(Math.abs(((t*3600-i.clock)%Ae+Ae*1.5)%Ae-Ae/2)>900||s)&&(i.setClock(t*3600),this.serve())}serve(){this.transit&&this.transit.serve(this.sim,this.day??"weekday",Ae+7200)}applyLive(){let{sim:t,live:e}=this;if(t){for(let i of[...t.work.keys()])t.unblock(i);for(let i of e.blocks){let s=ou(t.net,i.base,i.forward);!s||i.lane>=s.lanes-1||t.block(s.id,i.lane,Ur(s,i.S0),Ur(s,i.S1))}for(let i of t.net.edges.values())i.connector||t.setSpeed(i.id,e.limits.has(i.base)?e.limits.get(i.base)*yA:void 0)}}blocked(t,e){return this.live.blocks.filter(i=>i.base===t&&i.forward===e).length}canBlock(t,e){let i=this.sim&&ou(this.sim.net,t,e);return!!i&&i.length>=yl.min&&this.blocked(t,e)<i.lanes-1}blockLane(t,e,i){if(!this.canBlock(t,e))return!1;let s=ou(this.sim.net,t,e),r=this.live.blocks.filter(l=>l.base===t&&l.forward===e),o=0;for(;r.some(l=>l.lane===o);)o++;let a,c;if(r.length)({S0:a,S1:c}=r[0]);else{let l=Math.min(yl.length,s.length*.5),h=Math.min(s.length-l/2-2,Math.max(yl.edge+l/2,i==null?s.length/2:Ur(s,i)));a=ap(s,h-l/2),c=ap(s,h+l/2)}return this.live.blocks.push({base:t,forward:e,lane:o,S0:a,S1:c}),this.applyLive(),!0}clearBlocks(t){this.live.blocks=this.live.blocks.filter(e=>e.base!==t),this.applyLive()}setLimit(t,e){e?this.live.limits.set(t,e):this.live.limits.delete(t),this.applyLive()}setLevel(t){this.level=t;let{g:e,res:i,sim:s}=this;if(!e)return;let r=0;for(let a=0;a<e.m;a++){let c=i.v[a]*t;r+=c*jf(e,a,c)/3600}this.modelled=Math.round(r),this.want=Math.min(this.max,this.modelled);let o=this.want*3;for(;s.count<this.want&&o-- >0;)this.spawn(!0);for(let a of s.byId.keys()){if(s.count<=this.want)break;this.drop(a)}}spawn(t){let e=this.routes.route(Math.random);if(!e||!e.length)return;let i=t?this.routes.startOn(e,Math.random):0,s=this.sim.net.edge(e[i]),r=this.nextId++,o=vp&&Math.random()<vp?"truck":"car";this.sim.place(r,e,i,t?Math.random()*s.length:0,s.speed*.5,void 0,.85+Math.random()*.3,o)&&this.info.set(r,{color:o==="truck"?n.truckPaint():n.paint(),kind:o})}drop(t){this.sim.remove(t),this.info.delete(t)}join(t,e,i){let s=this.sim.net.edges.get(t);if(!s)return!1;e=Math.min(s.length,Math.max(0,e-s.trimStart));let r=[t];for(let a of this.sim.byId.values()){let c=a.route.findIndex((l,h)=>h>=a.idx&&l.id===t);if(c>=0){r=a.route.slice(c).map(l=>l.id);break}}let o=this.nextId++;return this.sim.place(o,r,0,e,1.5,0)?(this.info.set(o,{color:i,kind:"car"}),!0):!1}takeNear(t,e,i){for(let s of this.sim.lanes.get(t)||[])for(let r of s){let o=this.info.get(r.id);if(o&&o.kind==="car"&&Math.abs(r.s-e)<i)return this.drop(r.id),o.color}return null}green(t,e){let i=this.sim?.net.edges.get(t);return!i?.signal||i.to!==e||xl(i.signal,t,this.sim.t)!=="red"}signal(t,e){let i=this.sim?.net.edges.get(t);return!i?.signal||i.to!==e?2:{red:0,yellow:1,green:2}[xl(i.signal,t,this.sim.t)]}crossing(t,e){let i=this.plans?.get(t);if(!i)return!1;let s=((this.sim.t-i.offset)%i.cycle+i.cycle)%i.cycle;for(let r of i.phases){if(s<r.duration)return s<r.duration*.6&&r.green.length>0&&r.green.every(o=>Math.abs(Math.sin(this.sim.net.edge(o).headingOut+e))<.7071);s-=r.duration}return!1}step(t){let e=this.sim;if(e){for(this.due+=Math.min(t,.1);this.due>=or;)this.due<or*2&&(this.was=this.snap()),this.signs.step(or),e.step(),this.due-=or,this.is=null;for(let i of e.finished)this.info.delete(i.id);e.finished.length=0;for(let i of e.byId.values())i.stuck>75&&i.kind!=="bus"&&this.drop(i.id);for(let i=0;i<12&&e.count<this.want;i++)this.spawn(i>8)}}snap(){let{sim:t}=this,e=t.frame(0),i=new Map,s=e.length/Or,r=new Float32Array(s),o=new Float32Array(s),a=new Float32Array(s);for(let c=0,l=0;c<e.length;c+=Or,l++){let h=t.byId.get(e[c]);i.set(e[c],c),r[l]=h.v,this.deck(h.route[h.idx],h.s,l,o,a)}return{f:e,row:i,v:r,road:o,rise:a,kinds:t.kinds(),t:t.t}}deck(t,e,i,s,r){let o=(l,h)=>{let d=this.net.edges[l.base],u=Math.min(d.L,Math.max(0,l.reversed?l.fullLength-l.trimStart-h:l.trimStart+h));return this.height(d,u)+(d.hwy?.46:.37)};if(t.connector){let{from:l,to:h}=t.connector,d=o(l,l.length),u=o(h,0),f=Math.min(1,e/(t.length||1));s[i]=d+(u-d)*f,r[i]=(u-d)/Math.max(4,t.length);return}let a=Math.max(0,e-3),c=Math.min(t.length,e+3);s[i]=o(t,e),r[i]=(o(t,c)-o(t,a))/Math.max(.5,c-a)}draw(t){let{sim:e,net:i,m:s,q:r,v:o,s:a,up:c}=this;if(!e)return;let l=this.scale=1,h=this.is??=this.snap(),d=this.was,u=d&&Math.abs(h.t-d.t-or)<.01?Math.min(1,this.due/or):1,f=h.f,p=d?.f,x=h.kinds,g=[...this.bodies,this.buses,this.trucks],m=new Array(g.length).fill(0),v=this.bodies.length,_=h.t+this.due,y=Math.min(1,Math.max(0,_-(this.drawnAt??_))),M=1-Math.exp(-y*9),w=1-Math.exp(-y*6);this.drawnAt=_;let b=this.e??=new Ui(0,0,0,"YXZ");if(this.pose.size>f.length/Or*2+200)for(let A of this.pose.keys())h.row.has(A)||this.pose.delete(A);for(let A of g)A.material=this.mesh.material;for(let A=0,I=0;A<f.length;A+=Or,I++){let C=x[I],B=f[A],N=this.info.get(B);if(!N&&C!==1)continue;let $=C===1?v:C===2?v+1:N.color?.body??1,W=g[$],P=m[$];if(P>=W.instanceMatrix.count)continue;let q=f[A+1],G=f[A+2],X=f[A+3],Z=h.road[I],F=u<1?d.row.get(B):void 0;if(F!==void 0&&Math.hypot(p[F+1]-q,p[F+2]-G)<12){q=p[F+1]+(q-p[F+1])*u,G=p[F+2]+(G-p[F+2])*u;let ut=d.road[F/Or];Z=ut+(Z-ut)*u,X-=Math.atan2(Math.sin(X-p[F+3]),Math.cos(X-p[F+3]))*(1-u)}let nt=this.pose.get(B),z=!nt;z&&this.pose.set(B,nt={h:X,y:null,tilt:0,v:h.v[I],stop:0}),nt.h+=Math.atan2(Math.sin(X-nt.h),Math.cos(X-nt.h))*(z||y===0?0:M),X=nt.h;let et=C===1||C===2?rs[vA[C]].length:rv[$].length,rt=Math.cos(X),lt=-Math.sin(X),[k,J]=this.lie(Z,h.rise[I],i.edges[f[A+4]].hwy,q,G,rt,lt,et);if(nt.y===null||Math.abs(k-nt.y)>4?(nt.y=k,nt.tilt=J):(nt.y+=(k-nt.y)*w,nt.tilt+=(J-nt.tilt)*w),y>0){let ut=(nt.v-h.v[I])/or;nt.t!==h.t&&(nt.braking=h.v[I]<.4||ut>.5,nt.v=h.v[I],nt.t=h.t),nt.stop+=((nt.braking?1:0)-nt.stop)*M}o.set(q-rt*et/2,nt.y,G-lt*et/2),r.setFromEuler(b.set(0,X,nt.tilt)),a.set(l,l,l),s.compose(o,r,a),W.setMatrixAt(P,s),W.setColorAt(P,N?.color||_A),W.stop.array[P]=nt.stop,m[$]=P+1}g.forEach((A,I)=>{A.count=m[I],A.instanceMatrix.needsUpdate=!0,A.stop.needsUpdate=!0,A.instanceColor&&(A.instanceColor.needsUpdate=!0)});let S=0;a.set(l,l,l);let R=e.work.size?e.marks():null;if(R)for(let A=0;A<R.length&&S<yl.cones;A+=Jx)o.set(R[A],this.height(i.edges[R[A+3]],R[A+4])+.24,R[A+1]),r.setFromAxisAngle(c,R[A+2]),s.compose(o,r,a),this.cones.setMatrixAt(S++,s);(S||this.cones.count)&&(this.cones.count=S,this.cones.instanceMatrix.needsUpdate=!0),this.gates.update(this)}lie(t,e,i,s,r,o,a,c){let l=s-o*c/2,h=r-a*c/2,d=c*.3,u=f=>Math.max(-.2,Math.min(.2,f));if(this.ground&&!i&&Math.abs(this.ground(l,h)-t)<1.4){let f=this.ground(l+o*d,h+a*d),p=this.ground(l-o*d,h-a*d);return[(f+p)/2,u(Math.atan2(f-p,d*2))]}return[t,u(Math.atan(e))]}height(t,e){let i=Math.min(t.P.length-2,e/t.L*(t.P.length-1)|0);for(;i>0&&t.S[i]>e;)i--;for(;i<t.P.length-2&&t.S[i+1]<e;)i++;let s=Math.min(1,Math.max(0,(e-t.S[i])/(t.S[i+1]-t.S[i]||1)));return t.y[i]+(t.y[i+1]-t.y[i])*s}};function uv(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new Ke;c.morphTargetsRelative=a;let l=0;for(let h=0;h<n.length;++h){let d=n[h],u=0,f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(d.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(e){let h=0,d=[];for(let u=0;u<n.length;++u){let f=n[u].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+h);h+=n[u].attributes.position.count}c.setIndex(d)}for(let h in r){let d=hv(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,d)}for(let h in o){let d=o[h][0].length;if(d!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][u]);let p=hv(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}}return c}function hv(n){let t,e,i,s=-1,r=0;for(let l=0;l<n.length;++l){let h=n[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new on(o,e,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let d=c/e;for(let u=0,f=h.count;u<f;u++)for(let p=0;p<e;p++){let x=h.getComponent(u,p);a.setComponent(u+d,p,x)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function dv(n,t){let e=Uint8Array.from(atob(n.data),u=>u.charCodeAt(0)),i=new Uint16Array(e.buffer,e.byteOffset,e.byteLength/2),s=n.fields.length,r=u=>n.fields.indexOf(u),[o,a,c,l,h]=["home","work","am","pm","mode"].map(r),d=[];for(let u=0;u<i.length;u+=s)d.push({home:t[i[u+o]],work:t[i[u+a]],am:i[u+c]*n.unit,pm:i[u+l]*n.unit,mode:n.modes[i[u+h]]});return d}function fv(n,t){let e=[...t],i=new Map(n.spec.nodes.map(o=>[o.id,o])),s=new Map,r=(o,a)=>(a?n.out:n.into).get(o)?.some(c=>!c.connector&&!c.busOnly)??!1;return(o,a)=>{if(r(o,a)||!e.includes(o))return o;let c=`${o}:${a}`,l=i.get(o);return s.has(c)||s.set(c,e.filter(h=>r(h,a)).reduce((h,d)=>h===o||Math.hypot(i.get(d).x-l.x,i.get(d).z-l.z)<Math.hypot(i.get(h).x-l.x,i.get(h).z-l.z)?d:h,o)),s.get(c)}}var pv={strip:2.2,disc:2},bA=/Ramp|Bridge|Route 77/,MA=n=>n.cls!=="Interstate"&&!bA.test(n.n??"");function mv(n,t,e){let i=0;for(;i<n.length-2&&Math.hypot(n[i+1][0]-n[i][0],n[i+1][1]-n[i][1])<t;)t-=Math.hypot(n[i+1][0]-n[i][0],n[i+1][1]-n[i][1]),i++;let[s,r]=n[i],[o,a]=n[i+1],c=Math.hypot(o-s,a-r)||1,l=Math.min(1,t/c);return[s+(o-s)*l-(a-r)/c*e,r+(a-r)*l+(o-s)/c*e]}function SA(n,t,e,i){let s=[mv(n,t,i)],r=0;for(let o=1;o<n.length-1;o++){if(r+=Math.hypot(n[o][0]-n[o-1][0],n[o][1]-n[o-1][1]),r<=t||r>=e)continue;let[a,c]=n[o-1],[l,h]=n[o],[d,u]=n[o+1],f=Math.hypot(l-a,h-c)||1,p=Math.hypot(d-l,u-h)||1,x=-((h-c)/f+(u-h)/p),g=(l-a)/f+(d-l)/p,m=Math.hypot(x,g)||1;s.push([l+x/m*i,h+g/m*i])}return s.push(mv(n,e,i)),s}var gv=n=>n.reduce((t,e,i)=>i?t+Math.hypot(e[0]-n[i-1][0],e[1]-n[i-1][1]):0,0);function xv(n,t,e=[]){let i=new Uint16Array(n.length),s=new Float64Array(n.length);for(let d of t)for(let u of[d.a,d.b])i[u]++,s[u]=Math.max(s[u],d.w);let r=new Set(e),o=[],a=[],c=new Map,l=(d,u,f,p,x={})=>a.push({id:a.length,from:d,to:u,kind:f,length:gv(p),points:p,...x});t.forEach((d,u)=>{if(!MA(d)||d.a===d.b)return;let f=d.w/2+pv.strip/2,p=gv(d.P),x=b=>i[b]>1?Math.sqrt(Math.max(0,(s[b]/2+pv.disc)**2-f**2)):0,g=x(d.a),m=x(d.b);if(g+m>p*.9){let b=p*.9/(g+m);g*=b,m*=b}let v={};for(let[b,S]of[["R",f],["L",-f]]){let R=SA(d.P,g,p-m,S);v[`a${b}`]=o.push(R[0])-1,v[`b${b}`]=o.push(R[R.length-1])-1,l(v[`a${b}`],v[`b${b}`],"side",R,{street:u})}let[_,y]=[d.P[0],d.P[1]],[M,w]=[d.P[d.P.length-1],d.P[d.P.length-2]];(c.get(d.a)??c.set(d.a,[]).get(d.a)).push({street:u,right:v.aR,left:v.aL,angle:Math.atan2(y[1]-_[1],y[0]-_[0])}),(c.get(d.b)??c.set(d.b,[]).get(d.b)).push({street:u,right:v.bL,left:v.bR,angle:Math.atan2(w[1]-M[1],w[0]-M[0])})});for(let[d,u]of c){if(u.sort((f,p)=>f.angle-p.angle),u.length===1){let[f]=u;l(f.right,f.left,"crossing",[o[f.right],o[f.left]],{node:d,street:f.street});continue}u.forEach((f,p)=>{let x=u[(p+1)%u.length];l(f.right,x.left,"corner",[o[f.right],o[x.left]],{node:d}),u.length>=3&&l(f.right,f.left,"crossing",[o[f.right],o[f.left]],{node:d,street:f.street,...r.has(d)?{signal:!0}:{}})})}let h=o.map(()=>[]);for(let d of a)h[d.from].push(d.id),h[d.to].push(d.id);return{points:o,links:a,out:h}}function vv(n,t,e){let i=new Float64Array(n.points.length).fill(1/0),s=new Int32Array(n.points.length).fill(-1),r=new Uint8Array(n.points.length),o=[[0,t]];i[t]=0;let a=(h,d)=>{o.push([h,d]);for(let u=o.length-1;u>0;){let f=u-1>>1;if(o[f][0]<=o[u][0])break;[o[u],o[f]]=[o[f],o[u]],u=f}},c=()=>{let h=o[0],d=o.pop();if(o.length){o[0]=d;for(let u=0;;){let f=2*u+1,p=f+1,x=u;if(f<o.length&&o[f][0]<o[x][0]&&(x=f),p<o.length&&o[p][0]<o[x][0]&&(x=p),x===u)break;[o[u],o[x]]=[o[x],o[u]],u=x}}return h};for(;o.length;){let[h,d]=c();if(!r[d]){if(r[d]=1,d===e)break;for(let u of n.out[d]){let f=n.links[u],p=f.from===d?f.to:f.from;h+f.length<i[p]&&(i[p]=h+f.length,s[p]=u,a(i[p],p))}}}if(!r[e])return;let l=[];for(let h=e;h!==t;){let d=n.links[s[h]];l.push(d.id),h=d.from===h?d.to:d.from}return l.reverse()}var Oe={extra:.38,midday:.5,near:400,walkReach:800,walkSpeed:1.3,lunch:[41400,48600],lunchStay:[1800,3600],errandStay:[600,1800],shopHours:[32400,72e3],byCar:.33,byFoot:.17,schoolWalk:1600,early:[300,1200],late:[0,900],dropOff:[30,90],lunchKinds:["food","cafe"],errandKinds:["grocery","shop","food","cafe","drink"],parkWalk:[60,400],parkSpots:6};function _v(n,t,e,i,s,r=7,o=[]){let a=r>>>0,c=()=>{a=a+1831565813|0;let F=Math.imul(a^a>>>15,1|a);return F=F+Math.imul(F^F>>>7,61|F)^F,((F^F>>>14)>>>0)/4294967296},l=([F,nt])=>F+(nt-F)*c(),h=new Set(s),d=new Cs(e),u=fv(e,h),f=new Map(e.spec.nodes.map(F=>[F.id,[F.x,F.z]])),p=(F,nt)=>Math.hypot(F[0]-nt[0],F[1]-nt[1]),x=(F,nt)=>nt.reduce((z,et,rt)=>p(F,et)<p(F,nt[z])?rt:z,0),g=[...f.keys()].filter(F=>[e.out.get(F),e.into.get(F)].every(nt=>nt?.some(z=>!z.connector&&!z.busOnly&&z.speed<ze.mergeSpeed))),m=g.map(F=>f.get(F)),v=F=>({node:g[x(F,m)],point:x(F,i.points)}),_=t.places.map(F=>v([F.x,F.z])),y=new Map,M=F=>y.get(F)??y.set(F,x(f.get(F),i.points)).get(F),w=[],b=[],S=0,R=(F,nt)=>{let z=F===nt?void 0:d.path(u(F,!0),u(nt,!1));return z?.length?{route:z,time:z.reduce((et,rt)=>et+d.cost(e.edge(rt)),0)}:void 0},A=(F,nt,z,et,rt,lt=0,k=!1)=>{if(F===nt)return;let J=R(F,nt);if(!J){S++;return}let{route:ut,time:Q}=J,ft=e.edge(ut.at(-1));return w.push({kind:"car",route:ut,depart:k?z-Q:z,purpose:et,...rt===void 0?{}:{place:rt},...lt?{stops:[{edge:ft.id,s:ft.length/2,dwell:lt}]}:{}}),k?lt:Q+lt},I=new Map,C=(F,nt,z,et,rt,lt=!1)=>{let k=`${F}>${nt}`;I.has(k)||I.set(k,F===nt?void 0:vv(i,F,nt));let J=I.get(k);if(!J?.length)return;let ut=J.reduce((ft,Ot)=>ft+i.links[Ot].length,0),Q=ut/Oe.walkSpeed;return b.push({depart:lt?z-Q:z,links:J,length:ut,purpose:et,...rt===void 0?{}:{place:rt}}),lt?0:Q},B=new Map,N=(F,nt)=>{let z=`${F}:${nt.join()}`,et=B.get(z);if(!et){let lt=f.get(F);et=t.places.flatMap((k,J)=>{let ut=p(lt,[k.x,k.z]);return nt.includes(k.kind)&&ut<=Oe.walkReach?[{place:J,w:Math.exp(-ut/Oe.near)}]:[]}),B.set(z,et)}let rt=c()*et.reduce((lt,k)=>lt+k.w,0);return et.find(lt=>(rt-=lt.w)<0)?.place},$=new Map,W=F=>{let nt=$.get(F);if(!nt){let z=f.get(F),[et,rt]=Oe.parkWalk,lt=i.points.flatMap((k,J)=>p(z,k)>=et&&p(z,k)<=rt?[J]:[]);nt=lt.length?Array.from({length:Oe.parkSpots},()=>lt[Math.floor(c()*lt.length)]):[],$.set(F,nt)}return nt.length?nt[Math.floor(c()*nt.length)]:void 0},P=new Map,q=F=>(P.has(F)||P.set(F,o.length?x(o[x(f.get(F),o)],i.points):void 0),P.get(F)),G=Oe.extra*Oe.midday/2,X=Oe.extra*(1-Oe.midday);for(let F of n){if(F.mode==="home")continue;let nt=!h.has(F.work),z=!h.has(F.home);if(nt&&c()<G){let k=N(F.work,Oe.lunchKinds);if(k!==void 0){let J=l(Oe.lunch),ut=C(M(F.work),_[k].point,J,"lunch",k);ut!==void 0&&C(_[k].point,M(F.work),J+ut+l(Oe.lunchStay),"lunch",k)}}let et=F.pm>=Oe.shopHours[0]&&F.pm<Oe.shopHours[1],rt=nt&&et&&c()<X&&(F.mode==="drive"||F.mode==="walk"&&z)?N(F.work,Oe.errandKinds):void 0,lt=rt===void 0?void 0:_[rt];if(F.mode==="drive"||F.mode==="passenger"){let k=F.mode==="drive"?A(F.home,F.work,F.am,"commute"):R(F.home,F.work)?.time,J=nt?W(F.work):void 0;J!==void 0&&(k!==void 0&&C(J,M(F.work),F.am+k,"commute"),C(M(F.work),J,F.pm,"commute",void 0,!0))}if(F.mode==="transit"){let k=R(F.home,F.work)?.time,J=z?q(F.home):void 0,ut=nt?q(F.work):void 0;J!==void 0&&(C(M(F.home),J,F.am,"commute"),k!==void 0&&C(J,M(F.home),F.pm+k,"commute")),ut!==void 0&&(k!==void 0&&C(ut,M(F.work),F.am+k,"commute"),C(M(F.work),ut,F.pm,"commute"))}if(F.mode==="drive"){let k=lt&&A(F.work,lt.node,F.pm,"errand",rt);!lt||k===void 0?A(F.work,F.home,F.pm,"commute"):A(lt.node,F.home,F.pm+k+l(Oe.errandStay),"errand",rt)}else if(F.mode==="walk"&&nt&&z){C(M(F.home),M(F.work),F.am,"commute");let k=lt&&C(M(F.work),lt.point,F.pm,"errand",rt);!lt||k===void 0?C(M(F.work),M(F.home),F.pm,"commute"):C(lt.point,M(F.home),F.pm+k+l(Oe.errandStay),"errand",rt)}}let Z=n.filter(F=>F.mode!=="home"&&!h.has(F.home)).map(F=>F.home);for(let F of t.schools){let nt=t.places[F.place],z=_[F.place],et=[nt.x,nt.z];for(let lt=Math.round(F.students*Oe.byCar);lt>0&&Z.length;lt--){let k=Z[Math.floor(c()*Z.length)];for(let J of[F.start-l(Oe.early),F.end+l(Oe.late)]){let ut=A(k,z.node,J,"school",F.place,l(Oe.dropOff),!0);ut!==void 0&&A(z.node,k,J+ut,"school",F.place)}}let rt=Z.filter(lt=>p(f.get(lt),et)<=Oe.schoolWalk);for(let lt=Math.round(F.students*Oe.byFoot);lt>0&&rt.length;lt--){let k=M(rt[Math.floor(c()*rt.length)]);C(k,z.point,F.start-l(Oe.early),"school",F.place,!0)!==void 0&&C(z.point,k,F.end+l(Oe.late),"school",F.place)}}return{cars:w,walks:b,unrouted:S}}var _p=["#2f4f73","#8d2f2b","#4f6a58","#c5cacc","#33393d","#b9a37c","#6b4f7a","#d9893a","#e9ebea","#1f2427"].map(n=>new Ct(n)),Sp=["#2b3a55","#23262b","#6f6350","#4a4f57","#8a8272","#39465e"],wp=["#1d1815","#3b2619","#6b4a2b","#a98652","#8d8b88","#5a2f1c"],Ep=["#f0c9a8","#dba884","#b67d55","#8a5a3a","#5c3a26"],yp=0,Eu=1,Mv=2,Tp=3,Sv=4,Ap=5,Rp=6,wA=1.45,bl=(n,t,e)=>Math.floor((n*.754877+e)%1*t),bp=n=>n.map(t=>new Ct(t)),wu=6e3,EA=60,TA=.5,AA=2600,Mp=n=>(n%Ae+Ae)%Ae;function yv(n){let t=[],e=(s,r,o,a,c,l=0)=>{s=s.toNonIndexed().translate(o,a,c),s.deleteAttribute("uv");let h=s.attributes.position.count;s.setAttribute("part",new on(new Float32Array(h).fill(r),1)),s.setAttribute("swing",new on(new Float32Array(h).fill(l),1)),t.push(s)},i=(s,r,o,a=7,c=1)=>new Ki(s,r,o,n?4:a,c,n);e(i(.2,.155,.5,8).scale(.64,1,1.08),yp,0,1.17,0),e(new ci(.2,n?4:8,n?1:3,0,6.2832,0,1.5708).scale(.64,.4,1.08),yp,0,1.42,0),e(i(.155,.15,.16,8).scale(.7,1,1.05),Tp,0,.88,0),e(i(.05,.06,.1,6),Eu,0,1.52,0),e(new ci(.105,n?5:9,n?4:7).scale(1,1.2,.88),Eu,.01,1.65,0),e(new ci(.116,n?5:9,n?2:4,0,6.2832,0,1.6).scale(1,1.15,.92).rotateZ(.32),Mv,-.008,1.665,0),e(i(.09,.11,.24,7).scale(.55,1,1),Ap,-.075,1.56,0),e(new Oi(.13,.36,.27),Rp,-.18,1.22,0);for(let s of[-1,1])e(i(.085,.055,.82,7,2),Tp,0,.47,s*.088,s),e(new Oi(.25,.08,.095),Sv,.045,.04,s*.088,s),e(i(.055,.042,.52,6),yp,0,1.16,s*.245,-s*2),n||e(new ci(.045,5,4),Eu,0,.87,s*.245,-s*2);return uv(t)}function bv(n){let t=n?new Ys:new xe({roughness:.85});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,{pants:{value:bp(Sp)},hairs:{value:bp(wp)},skins:{value:bp(Ep)}}),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
      attribute float part, swing; attribute vec4 look; attribute vec2 gait; uniform vec3 pants[${Sp.length}], hairs[${wp.length}], skins[${Ep.length}];
      vec2 turn(vec2 v, float a) { float c = cos(a), s = sin(a); return vec2(v.x * c - v.y * s, v.x * s + v.y * c); }
      void pose(inout vec3 p, inout vec3 n) {
        if (swing == 0.) return; float side = sign(swing), beat = gait.x + side * 1.5708;
        if (abs(swing) < 1.5) {
          float knee = -max(0., cos(beat)) * .75 * gait.y;
          if (p.y < .46) { p.xy = turn(p.xy - vec2(0., .47), knee) + vec2(0., .47); n.xy = turn(n.xy, knee); }
          float hip = sin(beat) * .46 * gait.y; p.xy = turn(p.xy - vec2(0., .88), hip) + vec2(0., .88); n.xy = turn(n.xy, hip);
        } else { float arm = .06 + sin(beat) * .4 * gait.y; p.xy = turn(p.xy - vec2(0., 1.4), arm) + vec2(0., 1.4); n.xy = turn(n.xy, arm); }
      }`).replace(n?"none":"#include <beginnormal_vertex>",`#include <beginnormal_vertex>
        vec3 posed = position; pose(posed, objectNormal);`).replace("#include <begin_vertex>",`${n?"vec3 posed = position, unused = vec3(0.); pose(posed, unused);":""} vec3 transformed = posed; transformed.y += abs(cos(gait.x)) * .025 * gait.y;
        if ((part == ${Ap}. && look.w < 1.) || (part == ${Rp}. && mod(look.w, 2.) < 1.)) transformed = vec3(0., 1.3, 0.);`).replace(n?"none":"#include <color_vertex>",`#include <color_vertex>
        if (part == ${Eu}.) vColor.rgb = skins[int(look.y)]; else if (part == ${Mv}. || part == ${Ap}.) vColor.rgb = hairs[int(look.z)];
        else if (part == ${Tp}.) vColor.rgb = pants[int(look.x)]; else if (part == ${Sv}.) vColor.rgb = vec3(.035); else if (part == ${Rp}.) vColor.rgb = pants[int(look.z)] * .7;`)},t}var Tu=class{constructor(t,e){this.T=e,this.active=[],this.walks=[],this.next=0,this.at=void 0;let i=yv(!1),s=r=>new Zi(new Float32Array(wu*r),r).setUsage(Rf);this.look=s(4),this.gait=s(2),this.near=i,this.far=yv(!0);for(let r of[this.near,this.far])r.setAttribute("look",this.look),r.setAttribute("gait",this.gait);this.mesh=new Hn(i,bv(),wu),this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,this.mesh.customDepthMaterial=bv(!0),this.mesh.setColorAt(0,_p[0]),this.mesh.count=0,t.add(this.mesh),this.m=new oe,this.q=new Fe,this.v=new U,this.size=new U(1,1,1),this.up=new U(0,1,0)}async plan(t,e){let[i,s]=await Promise.all(["population","places"].map(o=>fetch(`data/${o}.json`).then(a=>a.json())));this.w=xv(t.nodes.map(([o,a])=>[o/10,a/10]),t.edges,[...e.plans?.keys()??[]]);let r=_v(dv(i,t.zones),s,e.sim.net,this.w,t.zones.slice(0,t.gates),7,(e.transit?.where??[]).filter(([o])=>Number.isFinite(o)));this.walks=r.walks.map((o,a)=>({...o,depart:Mp(o.depart),shirt:_p[a%_p.length],look:[bl(a,Sp.length,.1),bl(a*3,Ep.length,.3),bl(a*5,wp.length,.5),bl(a*7,4,.7)],tall:.92+bl(a*11,16,.9)/100,lane:(a*.618034%1-.5)*1.4,start:this.startOf(o.links)})).sort((o,a)=>o.depart-a.depart),this.at=void 0}startOf(t){let e=this.w.links[t[0]],i=this.w.links[t[1]];return!i||e.to===i.from||e.to===i.to?e.from:e.to}place(t,e){let i={walk:t,i:0,s:0,from:t.start,gone:e};for(let s=e;i.i<t.links.length;i.i++){let r=this.w.links[t.links[i.i]];if(s<r.length)return i.s=s,i;s-=r.length,i.from=r.from===i.from?r.to:r.from}return null}sync(t){this.active=[],this.next=0;for(let e of this.walks){let i=Mp(t-e.depart)*Oe.walkSpeed;if(i<e.length){let s=this.place(e,i);s&&this.active.push(s)}}this.next=this.walks.findIndex(e=>e.depart>t),this.next<0&&(this.next=this.walks.length)}step(t,e,i){if(!this.walks.length||!e.sim)return;let s=e.sim.clock;if(this.at===void 0||Math.abs(Mp(s-this.at+Ae/2)-Ae/2)>EA)this.sync(s);else for(s<this.at&&(this.next=0);this.next<this.walks.length&&this.walks[this.next].depart<=s&&this.active.length<wu;){let o=this.place(this.walks[this.next++],0);o&&this.active.push(o)}this.at=s,this.active=this.active.filter(o=>{o.still=!1;for(let a=t*Oe.walkSpeed;a>0;){let c=this.w.links[o.walk.links[o.i]];if(o.s===0&&c.kind==="crossing"&&(c.signal&&!e.crossing(c.node,this.angle(c,o.from))||!i&&!e.sim.mayCross(c.node,c.street)))return o.still=!0,!0;let l=Math.min(a,c.length-o.s);if(o.s+=l,o.gone+=l,a-=l,o.s>=c.length-1e-6&&(o.from=c.from===o.from?c.to:c.from,o.i++,o.s=0,o.i>=o.walk.links.length))return!1}return!0});let r=new Map;if(!i)for(let o of this.active){let a=this.w.links[o.walk.links[o.i]];a.kind==="crossing"&&o.s>0&&(r.get(a.node)||r.set(a.node,new Set).get(a.node)).add(a.street)}e.sim.crosswalks=r}angle(t,e){let[i,s]=t.from===e?[t.points[0],t.points.at(-1)]:[t.points.at(-1),t.points[0]];return Math.atan2(s[1]-i[1],s[0]-i[0])}spot(t){let e=this.w.links[t.walk.links[t.i]],i=e.from===t.from?e.points:[...e.points].reverse(),s=t.s;for(let r=1;r<i.length;r++){let o=i[r-1],a=i[r],c=Math.hypot(a[0]-o[0],a[1]-o[1]);if(s<=c||r===i.length-1){let l=c?Math.min(1,s/c):0,h=c?t.walk.lane/c:0;return[o[0]+(a[0]-o[0])*l-(a[1]-o[1])*h,o[1]+(a[1]-o[1])*l+(a[0]-o[0])*h,Math.atan2(a[1]-o[1],a[0]-o[0]),e.kind==="crossing"]}s-=c}}draw(t,e,i){let{mesh:s,m:r,q:o,v:a,size:c,up:l,T:h,look:d,gait:u}=this;if(i||t>AA||!/model/.test(e)){s.count=0;return}s.geometry=t>160?this.far:this.near;let f=0,p=Math.min(2.6,Math.max(1,t/220));for(let x of this.active){if(f>=wu)break;let g=this.spot(x);if(!g)continue;let[m,v,_,y]=g;a.set(m,h.h(m,v)+(y?.38:TA),v),o.setFromAxisAngle(l,-_),c.setScalar(p*x.walk.tall),r.compose(a,o,c),s.setMatrixAt(f,r),s.setColorAt(f,x.walk.shirt),d.set(x.walk.look,f*4),u.setXY(f,x.gone/wA*6.2832%6.2832,x.still?0:1),f++}s.count=f,s.instanceMatrix.needsUpdate=d.needsUpdate=u.needsUpdate=!0,s.instanceColor&&(s.instanceColor.needsUpdate=!0)}};function Au(n,t,e,i){let s=[];for(let r=0;r<n.length;r++){let o=n[r],a=n[(r+1)%n.length],c=i(o[t],e),l=i(a[t],e);if(c&&s.push(o),c!==l){let h=(e-o[t])/(a[t]-o[t]);s.push([o[0]+(a[0]-o[0])*h,o[1]+(a[1]-o[1])*h])}}return s}var wv=(n,t)=>n>=t,Ev=(n,t)=>n<=t;function Br(n,t,e,i,s,r=6){let o=t.map(u=>u[0]),a=t.map(u=>u[1]),c=Math.max(...o),l=Math.max(...a),h=s.x0,d=s.z0;for(let u=h+Math.floor((Math.min(...o)-h)/r)*r;u<c;u+=r){let f=Au(Au(t,0,u,wv),0,u+r,Ev);if(f.length<3)continue;let p=1e9,x=-1e9;for(let g of f)p=Math.min(p,g[1]),x=Math.max(x,g[1]);for(let g=d+Math.floor((p-d)/r)*r;g<x;g+=r){let m=Au(Au(f,1,g,wv),1,g+r,Ev);if(m.length<3)continue;let v=n.count;if(m.forEach(_=>n.v(_[0],s.h(_[0],_[1])+e,_[1],0,1,0,i)),m.length===4&&m.every(_=>(_[0]===u||_[0]===u+r)&&(_[1]===g||_[1]===g+r))){let _=m.map((y,M)=>[M,(y[0]>u?1:0)+(y[1]>g?2:0)]).sort((y,M)=>y[1]-M[1]).map(y=>v+y[0]);n.tri(_[0],_[2],_[1]),n.tri(_[1],_[2],_[3]);continue}Ji.triangulateShape(m.map(_=>new kt(_[0],_[1])),[]).forEach(([_,y,M])=>{let w=m[_],b=m[y],S=m[M];(b[0]-w[0])*(S[1]-w[1])-(b[1]-w[1])*(S[0]-w[0])>0?n.tri(v+_,v+M,v+y):n.tri(v+_,v+y,v+M)})}}}function os(n,t,e,i,s,r,o=0,a=0){let c=o,l=!0;for(let h=1;h<t.length;h++){let d=t[h-1],u=t[h],f=Math.hypot(u[0]-d[0],u[1]-d[1]);if(f<.01)continue;let p=(u[0]-d[0])/f,x=(u[1]-d[1])/f,g=(v,_)=>{let y=Math.max(1,Math.ceil((_-v)/5)),M=n.count;for(let w=0;w<=y;w++){let b=v+(_-v)*w/y;for(let S of[-1,1]){let R=d[0]+p*b-x*e/2*S,A=d[1]+x*b+p*e/2*S;n.v(R,r.h(R,A)+i,A,0,1,0,s)}if(w){let S=M+w*2;n.tri(S-2,S-1,S),n.tri(S-1,S+1,S)}}};if(!o){g(-e/2,f+e/2);continue}let m=0;for(;m<f;){let v=Math.min(f,m+c);l&&g(m,v),c-=v-m,m=v,c<=.001&&(l=!l,c=l?o:a)}}}function gn(n,t,e,i,s){let r=new U(...t),o=new U(...e),a=o.clone().sub(r).normalize(),c=(Math.abs(a.y)>.9?new U(1,0,0):new U(0,1,0)).cross(a).normalize(),l=a.clone().cross(c),h=n.count;for(let d=0;d<4;d++){let u=d*1.5708+.785,f=c.clone().multiplyScalar(Math.cos(u)).addScaledVector(l,Math.sin(u));for(let p of[r,o])n.v(p.x+f.x*i,p.y+f.y*i,p.z+f.z*i,f.x,f.y,f.z,s)}for(let d=0;d<4;d++){let u=h+d*2,f=h+(d+1)%4*2;n.tri(u,u+1,f+1),n.tri(u,f+1,f)}}var mn=(n,t,e,i)=>{let s=t.map(r=>n.v(...r,...e,i));n.tri(s[0],s[1],s[2]),n.tri(s[0],s[2],s[3])};function Ru(n,t,e,i,s,r,o,a,c,l){let h=(d,u,f)=>[t-r*d*o/2+s*f*c/2,e+u*a/2,i+s*d*o/2+r*f*c/2];mn(n,[h(-1,-1,1),h(1,-1,1),h(1,1,1),h(-1,1,1)],[s,0,r],l),mn(n,[h(-1,-1,-1),h(1,-1,-1),h(1,1,-1),h(-1,1,-1)],[-s,0,-r],l);for(let d of[-1,1])mn(n,[h(d,-1,-1),h(d,-1,1),h(d,1,1),h(d,1,-1)],[-r*d,0,s*d],l);mn(n,[h(-1,1,-1),h(1,1,-1),h(1,1,1),h(-1,1,1)],[0,1,0],l),mn(n,[h(-1,-1,-1),h(1,-1,-1),h(1,-1,1),h(-1,-1,1)],[0,-1,0],l)}var an=Object.fromEntries(Object.entries({turf:"#2f6e40",grass:"#47793a",worn:"#8b8f58",dirt:"#97603f",clay:"#8f847a",sand:"#e2d2a4",asphalt:"#85898b",track:"#944033","court red":"#853628","court green":"#5a8a72","court blue":"#3c5e88",navy:"#1b2c4d",white:"#f6f6f0",lane:"#e9cfc6",faint:"#c5dcc4",yellow:"#ffe36b",green:"#3a6b50",net:"#dfe3e2",steel:"#dfe3e4",rise:"#aab2b5",pole:"#8f989b",lamp:"#f7f4e2",gold:"#e8c33c"}).map(([n,t])=>[n,Zt(t)]));function Tv(n,t){let e=new ke,i=new ke,s=r=>{let o=[];for(let a=0;a<r.length;a+=2)o.push([r[a]/10,r[a+1]/10]);return o};n.areas.forEach(([r,o,a])=>Br(e,s(a),.1+o*.03,an[r],t)),n.lines.forEach(([r,o,a])=>os(e,s(a),o/100,.3,an[r],t));for(let[r,o,a]of n.goals.map(c=>[c[0],c.slice(1,-1),c[c.length-1]/100])){let c=s(o.flat()),[l,h,d]=c,u=t.h(l[0],l[1]),f=[(l[0]+h[0])/2,(l[1]+h[1])/2];if(r==="soccer"){let p=d[0]-f[0],x=d[1]-f[1],g=m=>[m[0],m[1]];for(let m of[l,h])gn(i,[...g(m).slice(0,1),u,m[1]],[m[0],u+a,m[1]],.09,an.white),gn(i,[m[0],u+a,m[1]],[m[0]+p,u+.1,m[1]+x],.05,an.white);gn(i,[l[0],u+a,l[1]],[h[0],u+a,h[1]],.09,an.white),gn(i,[l[0]+p,u+.1,l[1]+x],[h[0]+p,u+.1,h[1]+x],.05,an.white)}if(r==="football"){gn(i,[f[0],u,f[1]],[f[0],u+3.05,f[1]],.12,an.gold),gn(i,[l[0],u+3.05,l[1]],[h[0],u+3.05,h[1]],.09,an.gold);for(let p of[l,h])gn(i,[p[0],u+3.05,p[1]],[p[0],u+a,p[1]],.07,an.gold)}if(r==="hoop"){let p=h[0]-l[0],x=h[1]-l[1],g=Math.hypot(p,x),m=-x/g*.9,v=p/g*.9,_=[l[0]+p*.75,l[1]+x*.75];gn(i,[l[0],u,l[1]],[l[0],u+3.2,l[1]],.08,an.pole),gn(i,[l[0],u+3.2,l[1]],[_[0],u+3.3,_[1]],.06,an.pole);for(let y of[1,-1])mn(i,[[_[0]-m*y,u+2.9,_[1]-v*y],[_[0]+m*y,u+2.9,_[1]+v*y],[_[0]+m*y,u+3.95,_[1]+v*y],[_[0]-m*y,u+3.95,_[1]-v*y]],[p/g*y,0,x/g*y],an.white)}}for(let[r,o,a,c]of n.stands){let[l,h,d,u]=s(r),f=(_,y)=>{let M=l[0]+(u[0]-l[0])*_,w=l[1]+(u[1]-l[1])*_,b=h[0]+(d[0]-h[0])*_,S=h[1]+(d[1]-h[1])*_;return[M+(b-M)*y,w+(S-w)*y]},p=[l[0]-u[0],l[1]-u[1]],x=Math.hypot(...p),g=[p[0]/x,0,p[1]/x],m=Math.min(t.h(...l),t.h(...h),t.h(...u),t.h(...d))-.5,v=_=>o/100+(a-o)/100*_/(c-1);for(let _=0;_<c;_++){let y=_/c,M=(_+1)/c,w=v(_),b=_?v(_-1):m,S=f(y,0),R=f(y,1),A=f(M,0),I=f(M,1);mn(i,[[S[0],w,S[1]],[R[0],w,R[1]],[I[0],w,I[1]],[A[0],w,A[1]]],[0,1,0],an.steel),mn(i,[[S[0],b,S[1]],[R[0],b,R[1]],[R[0],w,R[1]],[S[0],w,S[1]]],g,an.rise);for(let[C,B]of[[S,A],[R,I]])mn(i,[[C[0],m,C[1]],[B[0],m,B[1]],[B[0],w,B[1]],[C[0],w,C[1]]],[g[2],0,-g[0]],an.rise)}mn(i,[[u[0],m,u[1]],[d[0],m,d[1]],[d[0],v(c-1)+1,d[1]],[u[0],v(c-1)+1,u[1]]],[-g[0],0,-g[2]],an.rise)}for(let[r,o]of n.fences)for(let a=3;a<o.length;a+=3){let[c,l,h,d,u,f]=o.slice(a-3,a+3).map(m=>m/10),p=Math.hypot(d-c,u-l)||1,x=t.h(c,l)-.3,g=t.h(d,u)-.3;mn(i,[[c,x,l],[d,g,u],[d,g+.3+f,u],[c,x+.3+h,l]],[(u-l)/p,0,-(d-c)/p],an[r])}for(let[r,o,a,c]of n.posts.map(l=>[l[0]/10,l[1]/10,l[2]/10,l[3]*Math.PI/180])){let l=t.h(r,o),h=Math.cos(c),d=Math.sin(c);gn(i,[r,l,o],[r,l+a,o],.28,an.pole);for(let u of[0,1,2]){let p=l+a-1.7*u,x=p-1.3,g=(m,v)=>[r+h*.5-d*2.6*m,v,o+d*.5+h*2.6*m];mn(i,[g(-1,x),g(1,x),g(1,p),g(-1,p)],[h,.2,d],an.lamp),mn(i,[g(-1,x),g(1,x),g(1,p),g(-1,p)],[-h,0,-d],an.pole)}}if(n.seats){let r=n.seats,o=new Map,a=(l,h)=>l*1e3+h,c=l=>(l/=255,l<=.04045?l/12.92:((l+.055)/1.055)**2.4);for(let[l,h,d,u]of r.rows){let f=Oo(d),p=Oo(u);for(let x=0;x<f.length;x++)o.set(a(l,h+x),[r.base+f[x]/12,[c(p[x*3]),c(p[x*3+1]),c(p[x*3+2])]])}o.forEach(([l,h],d)=>{let u=Math.floor(d/1e3),f=d%1e3,p=r.x+f,x=r.z+u,g=(M,w)=>{let b=0,S=0;for(let R of[M-1,M])for(let A of[w-1,w]){let I=o.get(a(R,A));I&&Math.abs(I[0]-l)<.9&&(b+=I[0],S++)}return S?b/S:l},m=[[p,g(u,f),x],[p,g(u+1,f),x+1],[p+1,g(u+1,f+1),x+1],[p+1,g(u,f+1),x]],v=new U(m[1][0]-m[0][0],m[1][1]-m[0][1],m[1][2]-m[0][2]),_=new U(m[3][0]-m[0][0],m[3][1]-m[0][1],m[3][2]-m[0][2]),y=v.cross(_).normalize();mn(i,m,[y.x,y.y,y.z],h);for(let[M,w,b,S,R]of[[0,1,3,2,[1,0,0]],[0,-1,0,1,[-1,0,0]],[1,0,1,2,[0,0,1]],[-1,0,0,3,[0,0,-1]]]){let A=o.get(a(u+M,f+w));if(A&&A[0]>l-.9)continue;let I=A?A[0]:t.h(p+.5+w,x+.5+M)-.3;I<l-.05&&mn(i,[[m[b][0],I,m[b][2]],[m[S][0],I,m[S][2]],m[S],m[b]],R,an.rise)}})}return{flat:e.build(),up:i.build()}}var Ve=Object.fromEntries(Object.entries({road:"#777c7e",cobble:"#85796d",brick:"#7c5143",concrete:"#bdb9ae",tar:"#8f9293",curb:"#aaa9a3",white:"#eceae2",yellow:"#dfb33a",green:"#4f9a68",pole:"#59636a",dark:"#1d2427",post:"#8d9498",sign:"#d5dd2a",amber:"#8a5a14",back:"#9aa1a4"}).map(([n,t])=>[n,Zt(t)])),RA=[Ve.brick,Ve.concrete,Ve.tar,Ve.cobble],CA=.36,Cp=.5,zo=.42,Av=new Ct("#ff3b2f"),Pp=new Ct("#ffb020"),PA=new Ct("#2fe08a"),Ho=new Ct("#2a2f31"),IA=new Ct("#f4f7f2"),Rv=new Ct("#ff7a1f"),Ml=n=>{let t=[];for(let e=0;e<n.length;e+=2)t.push([n[e]/10,n[e+1]/10]);return t},mi=n=>n*Math.PI/180,Sl=[[[-.1,-1.5],[.1,-1.5],[.1,.6],[-.1,.6]],[[-.4,.6],[.4,.6],[0,1.6]]],ar=n=>[[[-.1,-1.5],[.1,-1.5],[.1,.55],[-.1,.55]],[[.1*-n,.35],[.75*n,.35],[.75*n,.55],[.1*-n,.55]],[[.75*n,0],[.75*n,.9],[1.5*n,.45]]],Cv=[[[-.5,-.9],[-.1,-.9],[-.1,-.5],[-.5,-.5]],[[.1,.1],[.5,.1],[.5,.5],[.1,.5]],[[-.35,-.6],[-.2,-.7],[.35,.25],[.2,.35]]],LA=[[[-.5,.9],[0,1.4],[0,1.65],[-.5,1.15]],[[.5,.9],[0,1.4],[0,1.65],[.5,1.15]]],NA=[ar(-1),Sl,ar(1),[...Sl,...ar(-1)],[...Sl,...ar(1)],[...ar(-1),...ar(1)],[...Sl,...ar(-1),...ar(1)],Cv,[...Cv,...LA],Sl];function Pv(n,t,e){let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),n,t);let s=new Er(i);return s.colorSpace=Rn,s.anisotropy=8,s}var Iv=(n,t,e)=>{n.beginPath();for(let i=0;i<8;i++)n.lineTo(e/2+Math.cos(mi(22.5+i*45))*t,e/2+Math.sin(mi(22.5+i*45))*t);n.closePath(),n.fill()};function Lv(n,t,e){let i=new ke,s=new ke,r=new ke,o=new ke,a=e?18:9,c=new rn,l=k=>new xe({vertexColors:!0,roughness:.93,...k});n.road.forEach(([k,J])=>Br(i,Ml(J),CA,k?Ve.cobble:Ve.road,t,a));let h=(k,J)=>{let ut=Ml(k);Br(s,ut,Cp,J,t,a);let Q=0;ut.forEach((ft,Ot)=>{let Rt=ut[(Ot+1)%ut.length];Q+=ft[0]*Rt[1]-Rt[0]*ft[1]}),ut.forEach((ft,Ot)=>{let Rt=ut[(Ot+1)%ut.length];Q<0&&([ft,Rt]=[Rt,ft]);let mt=Math.hypot(Rt[0]-ft[0],Rt[1]-ft[1]);if(mt<.2)return;let Lt=t.h(...ft),At=t.h(...Rt);mn(s,[[ft[0],Lt+.2,ft[1]],[Rt[0],At+.2,Rt[1]],[Rt[0],At+Cp,Rt[1]],[ft[0],Lt+Cp,ft[1]]],[(Rt[1]-ft[1])/mt,0,-(Rt[0]-ft[0])/mt],Ve.curb)})};n.walk.forEach(([k,J])=>h(J,RA[k])),n.median.forEach(k=>h(k,Ve.concrete));for(let[k,J,ut]of n.lines){let Q=Ml(ut),ft=J/100;if(k===2)for(let Ot of[-.12,.12])os(r,Q.map((Rt,mt)=>{let Lt=Q[Math.max(0,mt-1)],At=Q[Math.min(Q.length-1,mt+1)],Ut=Math.hypot(At[0]-Lt[0],At[1]-Lt[1])||1;return[Rt[0]-(At[1]-Lt[1])/Ut*Ot,Rt[1]+(At[0]-Lt[0])/Ut*Ot]}),ft,zo,Ve.yellow,t);else os(r,Q,ft,zo,k===3||k===4?Ve.yellow:k===5?Ve.green:Ve.white,t,k===1||k===4?3:k===5?1.2:0,k===1||k===4?6:k===5?1.2:0)}for(let k of n.cross){let J=Ml(k),ut=.5;for(let Q=1;Q<J.length;Q++){let ft=J[Q-1],Ot=J[Q],Rt=Math.hypot(Ot[0]-ft[0],Ot[1]-ft[1]),mt=(Ot[0]-ft[0])/Rt,Lt=(Ot[1]-ft[1])/Rt;for(;ut<Rt-.2;ut+=1.2){let At=ft[0]+mt*ut,Ut=ft[1]+Lt*ut;os(r,[[At-Lt*1.2,Ut+mt*1.2],[At+Lt*1.2,Ut-mt*1.2]],.6,zo,Ve.white,t)}ut-=Rt}}n.bars.forEach(k=>os(r,Ml(k),.5,zo,Ve.white,t));for(let[k,J,ut,Q]of n.arrows){let ft=J/10,Ot=ut/10,Rt=Math.sin(mi(Q)),mt=Math.cos(mi(Q)),Lt=t.h(ft,Ot)+zo+.01;for(let At of NA[k]){let Ut=r.count;At.forEach(([Dt,Gt])=>{let te=ft+Dt*mt+Gt*Rt,Qt=Ot+Dt*Rt-Gt*mt;r.v(te,t.h(te,Qt)+zo+.01,Qt,0,1,0,Ve.white)});let le=(At[1][0]-At[0][0])*(At[2][1]-At[0][1])-(At[1][1]-At[0][1])*(At[2][0]-At[0][0])>0;for(let Dt=2;Dt<At.length;Dt++)le?r.tri(Ut,Ut+Dt-1,Ut+Dt):r.tri(Ut,Ut+Dt,Ut+Dt-1)}}let d=(k,J,ut)=>{let Q=new ce(k.build(),J);return Q.receiveShadow=!0,Q.castShadow=!!ut,Q.matrixAutoUpdate=!1,c.add(Q),Q},u=d(i,l()),f=d(s,l()),p=d(r,l({polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4})),x=new Map,g=new Set,m=[],v=k=>t.h(k[0],k[1])+.4;for(let[k,J,ut,Q,ft,Ot,Rt,mt]of n.heads){let Lt=[k/10,J/10],At=[Ot/10,Rt/10],Ut=v(At)+(mt?5.4:3.5);if(m.push({p:Lt,turn:mi(ut),arc:Q,node:ft,y:Ut}),mt){let le=Math.round(Math.atan2(Lt[1]-At[1],Lt[0]-At[0])*4),Dt=`${Ot},${Rt},${le}`,Gt=Math.hypot(Lt[0]-At[0],Lt[1]-At[1]);g.add(`${Ot},${Rt}`),x.get(Dt)?.l>Gt||x.set(Dt,{p:Lt,q:At,l:Gt,arm:mt})}}for(let[k,J]of n.poles){let ut=[k/10,J/10],Q=v(ut),ft=g.has(`${k},${J}`);gn(o,[ut[0],Q-.3,ut[1]],[ut[0],Q+(ft?6.6:4),ut[1]],ft?.15:.09,Ve.pole)}x.forEach(({p:k,q:J,arm:ut})=>{let Q=v(J)+6.15;gn(o,[J[0],Q-(ut===1?.35:0),J[1]],[k[0],Q,k[1]],ut===1?.09:.03,Ve.pole)});for(let k of m)Ru(o,k.p[0],k.y+.05,k.p[1],Math.cos(k.turn),Math.sin(k.turn),.5,1.35,.28,Ve.dark);let _=n.peds.map(([k,J,ut,Q])=>({p:[k/10,J/10],turn:mi(ut),node:Q,y:v([k/10,J/10])+2.5}));for(let k of _)Ru(o,k.p[0],k.y,k.p[1],Math.cos(k.turn),Math.sin(k.turn),.42,.42,.24,Ve.dark);let y=[],M=new Set;for(let[k,J,ut,Q,ft,Ot,Rt,mt,Lt]of n.flash){let At=[J/10,ut/10],Ut=Math.cos(mi(Q)),le=Math.sin(mi(Q)),Dt=[[Ot,Rt],[mt,Lt]].filter(Qt=>Qt[0]!==void 0).map(Qt=>[Qt[0]/10,Qt[1]/10]),Gt=v(Dt[0]||At),te=Dt.length?5.2:k===2?4.8:k===1?3.5:2;Dt.length||gn(o,[At[0],Gt-.3,At[1]],[At[0],Gt+(k===2?5:3.3),At[1]],.05,Ve.post);for(let Qt of Dt){let H=Qt.join(),de=v(Qt);M.has(H)||(M.add(H),gn(o,[Qt[0],de-.3,Qt[1]],[Qt[0],de+6.4,Qt[1]],.12,Ve.pole)),gn(o,[Qt[0],de+6.1,Qt[1]],[At[0],Gt+te+.55,At[1]],Dt.length>1?.025:.07,Ve.pole)}if(Dt.length&&gn(o,[At[0],Gt+te,At[1]],[At[0],Gt+te+.57,At[1]],.025,Ve.pole),k<2){let Qt=Dt.length?te-.95:2.75,H=(de,Jt)=>[At[0]+Ut*.08-le*de,Gt+Qt+Jt,At[1]+le*.08+Ut*de];mn(o,[H(0,-.6),H(.6,0),H(0,.6),H(-.6,0)],[Ut,0,le],Ve.sign)}Ru(o,At[0]+Ut*.1,Gt+te,At[1]+le*.1,Ut,le,k===0?.7:.42,k===0?.16:.42,.16,Ve.dark),y.push({k,red:ft,p:[At[0]+Ut*.2,At[1]+le*.2],y:Gt+te,turn:mi(Q)})}for(let[k,J]of n.stops){let ut=[k/10,J/10],Q=v(ut);gn(o,[ut[0],Q-.3,ut[1]],[ut[0],Q+2.35,ut[1]],.04,Ve.post)}let w=d(o,l({roughness:.6,side:2}),!0),b=new oe,S=new Fe,R=new U,A=new U(1,1,1),I=new U(0,1,0),C=(k,J,ut,Q)=>{let ft=new Hn(k,J,ut.length);return ut.forEach((Ot,Rt)=>{let[mt,Lt,At,Ut]=Q(Ot);S.setFromAxisAngle(I,Math.PI/2-Ut),ft.setMatrixAt(Rt,b.compose(R.set(mt,Lt,At),S,A))}),ft.frustumCulled=!1,c.add(ft),ft},B=new Si({toneMapped:!1}),N=new _s(.19,12),$=m.flatMap(k=>[0,1,2].map(J=>({h:k,k:J}))),W=C(N,B,$,({h:k,k:J})=>[k.p[0]+Math.cos(k.turn)*.16,k.y+.45-J*.4,k.p[1]+Math.sin(k.turn)*.16,k.turn]),P=C(new ji(.3,.3),B,_,k=>[k.p[0]+Math.cos(k.turn)*.13,k.y,k.p[1]+Math.sin(k.turn)*.13,k.turn]),q=C(new _s(.15,12),B,y,k=>[k.p[0],k.y,k.p[1],k.turn]);$.forEach((k,J)=>W.setColorAt(J,Ho)),_.forEach((k,J)=>P.setColorAt(J,Rv)),y.forEach((k,J)=>q.setColorAt(J,Ho));let G=Pv(256,256,(k,J)=>{k.fillStyle="#fff",Iv(k,128,J),k.fillStyle="#b3171d",Iv(k,117,J),k.fillStyle="#fff",k.font='700 84px "Highway Gothic", Overpass, Arial, sans-serif',k.textAlign="center",k.textBaseline="middle",k.fillText("STOP",J/2,J/2+6)}),X=k=>[k[0]/10+Math.cos(mi(k[2]))*.07,v([k[0]/10,k[1]/10])+2.55,k[1]/10+Math.sin(mi(k[2]))*.07,mi(k[2])],Z=new _s(.52,8,mi(22.5));C(Z,new xe({map:G,roughness:.6}),n.stops,X),C(Z.clone().rotateY(Math.PI).translate(0,0,-.14),new xe({color:"#9aa1a4",roughness:.5}),n.stops,X),["","4-WAY","ALL WAY","3-WAY"].forEach((k,J)=>{let ut=n.stops.filter(Q=>Q[3]===J);!J||!ut.length||C(new ji(.78,.3),new xe({map:Pv(256,98,(Q,ft,Ot)=>{Q.fillStyle="#fff",Q.fillRect(0,0,ft,Ot),Q.fillStyle="#b3171d",Q.fillRect(6,6,ft-12,Ot-12),Q.fillStyle="#fff",Q.font='700 58px "Highway Gothic", Overpass, Arial, sans-serif',Q.textAlign="center",Q.textBaseline="middle",Q.fillText(k,ft/2,Ot/2+4)}),roughness:.6}),ut,Q=>{let ft=X(Q);return ft[1]-=.72,ft})});let F=f.material,nt=l({vertexColors:!1,color:"#d6d2c7",polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:4}),z=nt.clone(),et=(k,J)=>{k.position.y=J,k.updateMatrix()},rt,lt=0;return z.color.set("#c9ccca"),{group:c,roads:u,marks:p,sidewalks:f,heads:m,show(k,J){let ut=/traffic|parking/.test(J);u.material!==z&&(rt=u.material),u.material=ut?z:rt,et(u,ut?-.16:0),et(f,ut?-.26:0),p.visible=!ut&&k<2400,f.material=J==="model"?F:nt;let Q=k<1500&&!/zoning|heights|use|value/.test(J);c.children.forEach(ft=>{ft!==u&&ft!==p&&ft!==f&&(ft.visible=Q)})},night(k){for(let[J,ut,Q]of[[F,"#e2c4a0",.04],[p.material,"#ffe2bd",.16]])J.emissive.set(ut),J.emissiveIntensity=k*Q},update(k){if(!k.g||lt++%10)return;let J=k.clock;m.forEach((ut,Q)=>{let ft=k.arcOf?.get(ut.arc),Ot=ft===void 0?0:k.signal(ft,ut.node);for(let Rt of[0,1,2])W.setColorAt(Q*3+Rt,Rt===0&&Ot===0?Av:Rt===1&&Ot===1?Pp:Rt===2&&Ot===2?PA:Ho)}),_.forEach((ut,Q)=>P.setColorAt(Q,k.crossing(ut.node,ut.turn)?IA:Rv)),y.forEach((ut,Q)=>q.setColorAt(Q,ut.k===2?J%1.4<.7?ut.red?Av:Pp:Ho:ut.k===0&&(J+Q*37)%90<12&&J%.5<.25?Pp:Ho)),W.instanceColor.needsUpdate=P.instanceColor.needsUpdate=q.instanceColor.needsUpdate=!0}}}var Is={aHor:{value:new Ct},aZen:{value:new Ct},aGlow:{value:new Ct},aSun:{value:new U(0,1,0)},aGround:{value:new Ct}},Nv=`uniform vec3 aHor,aZen,aGlow,aSun,aGround;
vec3 skyAt(vec3 d){ float h=max(d.y,0.),m=max(dot(d,aSun),0.); vec3 c=mix(aHor,aZen,1.-exp(-h*4.2)); return c+aGlow*(pow(m,5.)*.3+pow(m,48.)*.55)*exp(-h*1.4); }`,Cu=[[-14,"#0d1628","#050a16","#000000","#0b1018"],[-7,"#333e5c","#0f1a36","#22181c","#141826"],[-2,"#a59299","#3a5078","#4a2a18","#2a2a30"],[2,"#e8b48c","#4f6f98","#9a5426","#54483c"],[8,"#dfcdb6","#5c8ab4","#6e4a28","#79705e"],[20,"#cbdbe2","#4f8abc","#2e2618","#8a8474"],[60,"#c3d8e4","#3f7fba","#1c1a14","#969080"]].map(([n,...t])=>[n,t.map(e=>new Ct(e))]);function Dv(n,t){let e=0;for(;e<Cu.length-2&&n>Cu[e+1][0];)e++;let[i,s]=Cu[e],[r,o]=Cu[e+1],a=Math.min(1,Math.max(0,(n-i)/(r-i)));[Is.aHor,Is.aZen,Is.aGlow,Is.aGround].forEach((c,l)=>c.value.lerpColors(s[l],o[l],a)),Is.aSun.value.copy(t)}var kv=n=>new hi({side:1,depthWrite:!1,fog:!1,toneMapped:!n,uniforms:Is,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;${Nv}
void main(){ vec3 n=normalize(d),c=skyAt(n); ${n?"c=mix(c,vec3(dot(c,vec3(.3,.5,.2))),.62)*vec3(1.03,1.,.99);c=mix(c,aGround,smoothstep(.02,-.12,n.y));":"c+=aGlow*6.*smoothstep(.99985,.99993,dot(n,aSun))*step(0.,n.y);"} gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),Uv=()=>{let n=new ce(new ci(13e3,32,20),kv(!1));return n.renderOrder=-1,n.frustumCulled=!1,n},Pu=class{constructor(t,e){this.gen=new Io(t),this.scene=e,this.room=new $s,this.room.add(new ce(new ci(50,24,16),kv(!0))),this.at=null}update(t,e){if(this.at!==null&&Math.abs(this.at-t)<.8&&this.dir.dot(e)>.9995)return;this.at=t,this.dir=e.clone();let i=this.map;this.map=this.gen.fromScene(this.room,0,1,100,{size:64}),this.scene.environment=this.map.texture,i?.dispose()}},DA="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",Ip=`uniform sampler2D tDepth;uniform mat4 pInv;uniform vec2 clip;
float raw(vec2 u){return texture2D(tDepth,u).r;}
float lin(float z){return clip.x*clip.y/(clip.y-z*(clip.y-clip.x));}
vec3 viewAt(vec2 u){float z=raw(u);vec4 p=pInv*vec4(u*2.-1.,z*2.-1.,1.);return p.xyz/p.w;}`,kA=`varying vec2 vUv;uniform vec2 px;uniform float radius,scale;${Ip}
void main(){
  float z=raw(vUv); if(z>=1.){gl_FragColor=vec4(1.);return;}
  vec3 p=viewAt(vUv),r=viewAt(vUv+vec2(px.x,0.))-p,l=p-viewAt(vUv-vec2(px.x,0.)),t=viewAt(vUv+vec2(0.,px.y))-p,b=p-viewAt(vUv-vec2(0.,px.y));
  vec3 n=normalize(cross(abs(r.z)<abs(l.z)?r:l,abs(t.z)<abs(b.z)?t:b));
  float a=6.2832*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),reach=min(.12,radius*scale/-p.z),sum=0.;
  for(int i=0;i<14;i++){ float k=(float(i)+.5)/14.,g=a+float(i)*2.39996; vec2 o=vec2(cos(g),sin(g)*px.y/px.x)*sqrt(k)*reach; vec3 v=viewAt(vUv+o)-p; float d=dot(v,v); sum+=max(0.,dot(v,n)-.0012*-p.z)*max(0.,1.-d/(radius*radius))/(sqrt(d)*.6+radius*.08); }
  gl_FragColor=vec4(clamp(1.-sum*10./14.,0.,1.),0.,0.,1.);
}`,UA=`varying vec2 vUv;uniform sampler2D tMap;uniform vec2 step1;${Ip}
void main(){ float c=lin(raw(vUv)),s=0.,w=0.; for(int i=-3;i<=3;i++){ vec2 u=vUv+step1*float(i); float k=exp(-float(i*i)*.12)*max(0.,1.-abs(lin(raw(u))-c)/(c*.012+.4)); s+=texture2D(tMap,u).r*k; w+=k; } gl_FragColor=vec4(s/max(w,1e-4),0.,0.,1.); }`,FA=`varying vec2 vUv;uniform sampler2D tMap;uniform vec2 px;uniform float cut;
void main(){ vec3 s=vec3(0.); for(int i=0;i<4;i++){ vec3 c=min(texture2D(tMap,vUv+px*(vec2(float(i&1),float(i>>1))-.5)).rgb,vec3(6.)); float l=max(c.r,max(c.g,c.b)); s+=c*max(0.,l-cut)/max(l,1e-4); } gl_FragColor=vec4(s*.25,1.); }`,OA=`varying vec2 vUv;uniform sampler2D tMap;uniform vec2 step1;
void main(){ vec3 s=texture2D(tMap,vUv).rgb*.227; s+=(texture2D(tMap,vUv+step1*1.385).rgb+texture2D(tMap,vUv-step1*1.385).rgb)*.316; s+=(texture2D(tMap,vUv+step1*3.231).rgb+texture2D(tMap,vUv-step1*3.231).rgb)*.0703; gl_FragColor=vec4(s,1.); }`,BA=`varying vec2 vUv;uniform sampler2D tMap,tAO,b0,b1,b2;uniform mat4 view;uniform vec4 frame;uniform float exposure,range,look,bloom,night;${Ip}${Nv}
vec3 neutral(vec3 c){ float x=min(c.r,min(c.g,c.b)),o=x<.08?x-6.25*x*x:.04; c-=o; float p=max(c.r,max(c.g,c.b)); if(p<.76)return c; float n=1.-.0576/(p+.24-.76); c*=n/p; return mix(vec3(n),c,1./(.15*(p-n)+1.)); }
void main(){
  vec3 c=texture2D(tMap,vUv).rgb; float z=raw(vUv);
  if(z<1.){
    vec3 v=viewAt(vUv),w=(view*vec4(v,1.)).xyz,d=normalize((view*vec4(v,0.)).xyz); float ao=texture2D(tAO,vUv).r;
    c*=mix(vec3(1.),mix(vec3(.13,.145,.18),vec3(1.),ao),mix(.6,.85,look));
    float x=max(0.,length(v)-range*1.02)/5600.,far=1.-exp(-x*x*1.8-x*.2*look),off=max(abs(w.x-frame.x)-frame.z,abs(w.z-frame.y)-frame.w);
    c=mix(c,skyAt(normalize(vec3(d.x,.004,d.z))),max(far,smoothstep(-160.,1500.,off)*.96));
  }
  c+=(texture2D(b0,vUv).rgb*.5+texture2D(b1,vUv).rgb*.32+texture2D(b2,vUv).rgb*.18)*bloom;
  c=neutral(c*exposure); float l=dot(c,vec3(.2126,.7152,.0722));
  vec3 g=mix(vec3(l),c,1.08); g=mix(g,g*g*(3.-2.*g),.2*(1.-night*.6)); g*=mix(vec3(.985,1.,1.03),vec3(1.02,1.,.975),smoothstep(.05,.7,l)); vec2 q=vUv-.5; g*=1.-dot(q,q)*.22; c=mix(c,g,look);
  gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
  gl_FragColor.rgb+=(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/255.;
}`,Iu=class{constructor(t,[e,i,s,r]){this.ren=t,this.cam=new Ar(-1,1,1,-1,0,1),this.scene=new $s,this.quad=new ce(new ji(2,2)),this.quad.frustumCulled=!1,this.scene.add(this.quad),this.depth={tDepth:{value:null},pInv:{value:new oe},clip:{value:new kt}};let o=(h,d,u={})=>new hi({vertexShader:DA,fragmentShader:h,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{...u,...d}}),a=()=>({value:new kt}),c=()=>({value:null});this.ao=o(kA,{px:a(),radius:{value:5},scale:{value:1}},this.depth),this.soften=o(UA,{tMap:c(),step1:a()},this.depth),this.bright=o(FA,{tMap:c(),px:a(),cut:{value:1}}),this.blur=o(OA,{tMap:c(),step1:a()}),this.out=o(BA,{tMap:c(),tAO:c(),b0:c(),b1:c(),b2:c(),view:{value:new oe},frame:{value:new Ge(e+s/2,i+r/2,s/2,r/2)},exposure:{value:1},range:{value:1e3},look:{value:1},bloom:{value:.1},night:{value:0}},{...this.depth,...Is});let l=h=>new Zn(1,1,{type:di,depthBuffer:!1,...h});this.main=l({depthBuffer:!0,samples:4}),this.main.depthTexture=new Fi(1,1,ti),this.aoA=l({type:In,format:Nr}),this.aoB=l({type:In,format:Nr}),this.glow=[4,8,16].map(h=>[h,l(),l()])}size(){let t=this.ren.getDrawingBufferSize(new kt);if(this.w===t.x&&this.h===t.y)return;this.w=t.x,this.h=t.y,this.main.samples=this.ren.getPixelRatio()>1.4?2:4,this.main.dispose(),this.main.setSize(t.x,t.y);let e=i=>[Math.max(1,t.x/i|0),Math.max(1,t.y/i|0)];this.half=e(this.ren.getPixelRatio()>1.4?3:2),this.aoA.setSize(...this.half),this.aoB.setSize(...this.half);for(let[i,s,r]of this.glow)s.setSize(...e(i)),r.setSize(...e(i))}draw(t,e){this.quad.material=t,this.ren.setRenderTarget(e),this.ren.render(this.scene,this.cam)}render(t,e,{range:i,exposure:s,look:r,night:o}){this.size();let{ren:a,ao:c,soften:l,blur:h,out:d,main:u,aoA:f,aoB:p,half:x}=this,g=d.uniforms;a.setRenderTarget(u),a.render(t,e);let m=a.shadowMap.enabled;a.shadowMap.enabled=!1,this.depth.tDepth.value=u.depthTexture,this.depth.pInv.value.copy(e.projectionMatrixInverse),this.depth.clip.value.set(e.near,e.far),c.uniforms.px.value.set(1/x[0],1/x[1]),c.uniforms.radius.value=Math.min(26,Math.max(3.4,i*.013)),c.uniforms.scale.value=e.projectionMatrix.elements[0]*.5,this.draw(c,f),l.uniforms.tMap.value=f.texture,l.uniforms.step1.value.set(1/x[0],0),this.draw(l,p),l.uniforms.tMap.value=p.texture,l.uniforms.step1.value.set(0,1/x[1]),this.draw(l,f);let v=u.texture;this.glow.forEach(([_,y,M],w)=>{this.bright.uniforms.tMap.value=v,this.bright.uniforms.px.value.set(1/y.width,1/y.height),this.bright.uniforms.cut.value=w?0:o>.3?.55:1.15,this.draw(this.bright,y),h.uniforms.tMap.value=y.texture,h.uniforms.step1.value.set(1/y.width,0),this.draw(h,M),h.uniforms.tMap.value=M.texture,h.uniforms.step1.value.set(0,1/y.height),this.draw(h,y),v=y.texture,g["b"+w].value=y.texture}),g.tMap.value=u.texture,g.tAO.value=f.texture,g.view.value.copy(e.matrixWorld),g.exposure.value=s,g.range.value=i,g.look.value=r,g.bloom.value=.22+o*.6,g.night.value=o,this.draw(d,null),a.shadowMap.enabled=m}dispose(){[this.main,this.aoA,this.aoB,...this.glow.flatMap(t=>t.slice(1))].forEach(t=>t.dispose())}},Fv=`float gh(vec2 p){p=fract(p*vec2(.1031,.1030)+.17);p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13+p.y);}
float gn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(gh(i),gh(i+vec2(1,0)),f.x),mix(gh(i+vec2(0,1)),gh(i+vec2(1,1)),f.x),f.y);}`;function Lp(n,t,e,i=.2){n.onBeforeCompile=s=>{s.uniforms.uS=t.snow,s.uniforms.uP=t.plan,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vG;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vG=(modelMatrix*vec4(position,1.)).xyz;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vG;uniform float uS,uP;${Fv}`).replace("#include <color_fragment>",`#include <color_fragment>
{ float f=max(fwidth(vG.x),fwidth(vG.z)),fine=1.-smoothstep(.06,.4,f),mid=1.-smoothstep(.4,2.5,f),grass=smoothstep(.02,.12,diffuseColor.g-max(diffuseColor.r,diffuseColor.b));
  float t=(gn(vG.xz*.055)-.5)*.8+(gn(vG.xz*.42)-.5)*.6*mid+(gn(vG.xz*mix(9.,5.,grass))-.5)*.9*fine;
  diffuseColor.rgb*=1.+t*(${i.toFixed(2)}+grass*.3)*(1.-uP); diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.16,1.04,.72),grass*gn(vG.xz*.03+7.)*.55*(1.-uP)); }
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.89,.92),uS*${(1-e).toFixed(2)}*.82);`)}}var Ov="transformed.xz+=vec2(sin(uT*1.1+instanceMatrix[3].x*.07+position.y*2.),cos(uT*.9+instanceMatrix[3].z*.08+position.y*3.))*.011*leaf*smoothstep(.2,1.,position.y);",Bv=`float t3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float l3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(t3(i),t3(i+vec3(1,0,0)),f.x),mix(t3(i+vec3(0,1,0)),t3(i+vec3(1,1,0)),f.x),f.y),mix(mix(t3(i+vec3(0,0,1)),t3(i+vec3(1,0,1)),f.x),mix(t3(i+vec3(0,1,1)),t3(i+vec3(1,1,1)),f.x),f.y),f.z);}`,zv=`float lf=1.-smoothstep(.012,.05,max(fwidth(vP.x),fwidth(vP.y))),lc=l3(vP*8.+vI),ll=l3(vP*34.+vI);
diffuseColor.rgb*=mix(.92,(.5+.62*lc+.42*(ll-.5)*lf),.9)*(.62+.55*smoothstep(.15,1.05,vP.y));
if(lf>0.&&abs(dot(normalize(vNormal),normalize(vViewPosition)))<.62*ll*lf)discard;`,Hv="if(vF>.5){ vec3 q=vP*8.+vI; float c=l3(q),fl=1.-smoothstep(.05,.2,fwidth(vP.y)); vec3 g=vec3(l3(q+vec3(.4,0.,0.))-c,l3(q+vec3(0.,.4,0.))-c,l3(q+vec3(0.,0.,.4))-c); normal=normalize(normal-(viewMatrix*vec4(g,0.)).xyz*1.7*fl); }";function Gv(n){let t=new xe({color:"#1d5663",roughness:.1,metalness:0,envMapIntensity:1.15,polygonOffset:!0,polygonOffsetFactor:3,polygonOffsetUnits:12});return t.onBeforeCompile=e=>{e.uniforms.uT=n.time,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=(modelMatrix*vec4(position,1.)).xyz;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;uniform float uT;${Fv}
vec2 swell(vec2 p,float f){ vec2 g=vec2(0.); float w=.012,a=1.; for(int i=0;i<5;i++){ float keep=1.-smoothstep(.12,.55,f*w); if(keep<=0.)break; vec2 q=p*w+vec2(uT*.05,-uT*.034)*(1.+float(i)*.7)*(i%2==0?1.:-1.); float e=.12,c=gn(q); g+=vec2(gn(q+vec2(e,0.))-c,gn(q+vec2(0.,e))-c)/e*a*keep; p=mat2(.8,.6,-.6,.8)*p; w*=2.9; a*=.82; } return g; }`).replace("#include <color_fragment>",`#include <color_fragment>
float wf=max(length(dFdx(vW.xz)),length(dFdy(vW.xz)));diffuseColor.rgb*=.86+.28*gn(vW.xz*.0021+uT*.004);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(.1,.3,smoothstep(.1,9.,wf));`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{vec2 g=swell(vW.xz,wf)*.045;normal=normalize((viewMatrix*vec4(normalize(vec3(-g.x,1.,-g.y)),0.)).xyz);}`)},t}var zA=[["Back Cove","water",-378,-1525],["Portland Harbor","water",1863,80],["Fore River","water",1102,900],["Old Port","hood",812,255],["West End","hood",-871,851],["Munjoy Hill","hood",1299,-870],["East Bayside","hood",661,-824],["Bayside","hood",210,-478],["Parkside","hood",-454,223],["Deering Oaks","park",-660,-38],["Lincoln Park","park",740,-179],["Western Promenade","park",-1039,1156]],HA={water:[500,7200],hood:[950,6500],park:[350,2600],mark:[0,1150],main:[0,2300],side:[0,620]},GA=/Rd Inv|Rinv|Ramp|Unnamed|^Cut|Crossover|Slip|Route 77|Bridge/;function Vv(n,t,e,i,s,r){let o=[],a=new U,c=[],l=new Set,h="";zA.forEach(([p,x,g,m])=>o.push({text:p,kind:x,x:g,z:m,y:x==="water"?1:s.h(g,m)+22,rank:{water:0,hood:1,park:2}[x]}));let d=new Map;i.forEach(p=>{let x=e[p.p],g=x?.[13]?.trim();!g||/^\d/.test(g)||g.length>34||d.get(g)?.top>p.top||d.set(g,p)}),d.forEach((p,x)=>o.push({text:x,kind:"mark",x:(p.box[0]+p.box[2])/2,z:(p.box[1]+p.box[3])/2,y:p.top+3,rank:3-Math.min(.9,p.h/100)})),t.edges.forEach(p=>{if(GA.test(p.n)||p.len<55)return;let x=p.n+Math.round((p.P[0][0]+p.P.at(-1)[0])/60)+","+Math.round((p.P[0][1]+p.P.at(-1)[1])/60);if(l.has(x))return;l.add(x);let g=0,m=[];for(let R=1;R<p.P.length;R++){let A=p.P[R-1],I=p.P[R],C=Math.hypot(I[0]-A[0],I[1]-A[1]);m.push([g,C,A,I]),g+=C}g/=2;let v=m.find(R=>g<=R[0]+R[1])||m.at(-1),_=(g-v[0])/(v[1]||1),y=(v[3][0]-v[2][0])/(v[1]||1),M=(v[3][1]-v[2][1])/(v[1]||1),w=v[2][0]+y*v[1]*_,b=v[2][1]+M*v[1]*_,S=p.cls!=="Local";o.push({text:p.n,kind:S?"main":"side",x:w,z:b,y:s.h(w,b)+1,dx:y,dz:M,rank:S?5-Math.min(.9,p.v/3e4):7-Math.min(.9,p.len/400)})}),o.sort((p,x)=>p.rank-x.rank);let u={on:!0},f=(p,x,g,m)=>(a.set(p,x,g).project(m),a.z<1?[(a.x*.5+.5)*innerWidth,(.5-a.y*.5)*innerHeight]:null);return{toggle(){return u.on=!u.on,h="",u.on},update(p,x,g,m){let v=p.position,_=[u.on,m,v.x.toFixed(1),v.y.toFixed(1),v.z.toFixed(1),x.toFixed(0),g.toFixed(3),innerWidth,innerHeight].join();if(_===h||(h=_,n.hidden=!u.on,!u.on))return;let y=[...document.querySelectorAll(".panel:not([hidden]),.pin i")].map(S=>S.getBoundingClientRect()).map(S=>[S.left,S.top,S.right,S.bottom]),M=new Map,w=0,b=0;for(let S of o){if(w>=70)break;let[R,A]=HA[S.kind];if(x<R||x>A||S.kind==="mark"&&(b>11||m!=="model"))continue;let I=S.dx!==void 0;if(I&&g>1.27)continue;let C=f(S.x,S.y,S.z,p);if(!C||C[0]<20||C[1]<16||C[0]>innerWidth-20||C[1]>innerHeight-20||v.distanceTo(a.set(S.x,S.y,S.z))>Math.max(420,x*2.1))continue;let B={water:17,hood:17,park:14,mark:13,main:13,side:12}[S.kind],N=S.text.length*B*(S.kind==="water"?.66:.53)+6,$=0,W=N,P=B*1.3;if(I){let Z=f(S.x+S.dx*12,S.y,S.z+S.dz*12,p);if(!Z)continue;$=Math.atan2(Z[1]-C[1],Z[0]-C[0]),$>Math.PI/2&&($-=Math.PI),$<=-Math.PI/2&&($+=Math.PI),W=Math.abs(Math.cos($))*N+Math.abs(Math.sin($))*P,P=Math.abs(Math.sin($))*N+Math.abs(Math.cos($))*P}let q=[C[0]-W/2-5,C[1]-P/2-3,C[0]+W/2+5,C[1]+P/2+3];if(q[0]<4||q[2]>innerWidth-4||y.some(Z=>q[0]<Z[2]&&q[2]>Z[0]&&q[1]<Z[3]&&q[3]>Z[1]))continue;let G=M.get(S.text);if(G?.some(Z=>Math.hypot(Z[0]-C[0],Z[1]-C[1])<420)||I&&r(S.x,S.y,S.z,v))continue;M.set(S.text,[...G||[],C]),y.push(q),S.kind==="mark"&&b++;let X=c[w]||=n.appendChild(document.createElement("span"));w++,X.textContent!==S.text&&(X.textContent=S.text),X.className=S.kind,X.hidden=!1,X.style.transform=`translate(${C[0].toFixed(1)}px,${C[1].toFixed(1)}px) translate(-50%,-50%) rotate(${$.toFixed(3)}rad)`}for(let S=w;S<c.length;S++)c[S].hidden=!0}}}var ln=(n,t,e,i)=>({name:n,color:t,soft:e,test:i}),Wv=[ln("Homes, lower density (RN-1 to RN-3)","#f0d66b","#f7eab0",/^RN-[123]/),ln("Homes, medium density (RN-4)","#e3ae45","#f1d9a0",/^RN-4/),ln("Homes, higher density (RN-5, RN-6)","#b97a35","#dfc09c",/^RN-[56]/),ln("Neighborhood business (B-1, B-2)","#ef9a86","#f7cfc5",/^B-[12]/),ln("Downtown business (B-3)","#c9352f","#e9aaa6",/^B-3/),ln("Mixed-use business (B-5, B-6)","#9b3f55","#d5adb8",/^B-[56]/),ln("India Street code (IS-FBC)","#d8709c","#efc6d7",/^IS/),ln("Transit-oriented (TOD)","#ef7b3c","#f8cdb2",/^TOD/),ln("Waterfront (WCZ, WPDZ, EWPZ)","#3f86b0","#b4d2e2",/^(WCZ|WPDZ|EWPZ)/),ln("Industrial (I)","#8a72ad","#cfc4de",/^I-/),ln("Open space (OS)","#6fa05a","#c3d9b8",/^OS/),ln("Site-specific agreement (C)","#8d9a9c","#d0d6d7",/^C\d/),ln("Other","#b5b8b4","#dcdedb",/.*/)],$v=[ln("Houses, 1 to 4 homes","#f0d66b","#f7eab0",/^(SINGLE|TWO|THREE|FOUR) FAMILY/),ln("Apartments and condos","#cf8f3c","#ecd2a8",/FAMILY|^CONDO|ROOMING|APARTMENT|MULTI-USE RES/),ln("Shops, offices, hotels","#c9453c","#ebb3ae",/RETAIL|OFFICE|COMMERCIAL|HOTEL|BED &|PRIVATE CLUB/),ln("Industry and storage","#8a72ad","#cfc4de",/WAREHOUSE|MANUF|WHOLESALE|INDUSTRIAL|TRANSPORT|COMMUNICATION|AUXILIARY/),ln("Public, school, church, nonprofit","#3f86b0","#b4d2e2",/GOVERN|LITERARY|RELIG|BENEV|EXEMPT/),ln("Parking lots","#5d676a","#b6bcbd",/PARKING/),ln("Vacant or land bank","#9db487","#d8e1cd",/VACANT|LAND BANK/),ln("Not recorded","#b5b8b4","#dcdedb",/.*/)],Xv=(n,t={})=>e=>t[e]??=n.find(i=>i.test.test(e||"")),Lu=Xv(Wv),wl=Xv($v),Np={zones:Wv,uses:$v},Dp={weekday:[.8,.5,.4,.4,.7,1.7,3.9,6.4,7.1,5.8,5.3,5.7,6.2,6.2,6.6,7.5,8.5,9,7.2,5.4,4.2,3.4,2.4,1.5],weekend:[1.4,1,.8,.5,.5,.8,1.6,2.7,4,5.2,6,6.6,7,6.9,6.7,6.6,6.4,6.1,5.6,4.8,4,3.4,2.7,2]};var ot=n=>document.querySelector(n),qt=n=>String(n??"").replace(/[&<>"']/g,t=>"&#"+t.charCodeAt(0)+";"),ne=n=>Math.round(n).toLocaleString("en-US"),kp=n=>"$"+ne(n),_e=matchMedia("(max-width: 760px)").matches,zp=matchMedia("(prefers-reduced-motion: reduce)").matches,qo=/shot/.test(location.hash),D={hour:16.4,play:!1,weekend:!1,season:"fall",mode:"model",sel:null,changes:new Map,labels:[],view:"after",live:!zp},xt={k:1},si,$t,pt,Nu,Go,zr,ue;var qv,Pe,nn,Le,Pl,Wn,e_,En,qe,ie,xn,we,wn,Rl,Fp,n_,Hr,Il,Hp,Al,Gr,Yv,lr,Gp,Cl,hr=!0,cr=!0,i_,ku,s_,Ye={night:{value:0},snow:{value:0},plan:{value:0},time:{value:0}};async function Vo(n,t){let e=await fetch(n);if(!e.ok)throw new Error(n+" "+e.status);if(!e.body)return e.json();let i=e.body.getReader(),s=[];for(;;){let{done:r,value:o}=await i.read();if(r)break;s.push(o),Vo.got=(Vo.got||0)+o.length,ot("#bar").style.width=Math.min(92,Vo.got/27e3)+"%",ot("#loadn").textContent=(Vo.got/1e6).toFixed(1)+" MB of map data"}return JSON.parse(await new Blob(s).text())}var Up=()=>new Promise(n=>setTimeout(n));async function VA(){let n,t,e;if([si,$t,pt,n,Nu,Go,t,e]=await Promise.all(["city","parcels","net","roofs","fields","streets","bridges","values"].map(l=>Vo(`data/${l}.json`))),Cx(pt,fl(pt)),n.buildings!==si.buildings.length)throw new Error("roofs.json does not match city.json. Run scripts/roofs.py again.");ot("#loadn").textContent="Raising 4,592 buildings",await Up(),ue=Dx(si,Nu.terrain),qv=Ux(si,ue),WA(),Al=kx(si,$t,ue,_e?2048:4096),Al.draw(),xn.initTexture?.(Al.tex);let i=new xe({map:Al.tex,alphaTest:.5,roughness:.95,polygonOffset:!0,polygonOffsetFactor:.6,polygonOffsetUnits:2});Wo(i,0),as(new ce(ue.geo,i),0,1),as(new ce($x(si,ue),new xe({vertexColors:!0,roughness:.9,side:2})),0,1),Pe=Ox(si,$t,ue,n.roofs,pt,_e),Yv=du(Ye),Pe.mesh=as(new ce(Pe.geo,Yv),1,1),await Up(),nn=Wx(pt,ue,qv,Go.covered,t),lr=new xe({vertexColors:!0,roughness:.92}),Lp(lr,Ye,1,.26);let s=new xe({vertexColors:!0,roughness:.95});Wo(s,.7),Object.assign(s,{polygonOffset:!0,polygonOffsetFactor:.35,polygonOffsetUnits:1}),nn.walkMesh=as(new ce(nn.walk,s),0,1),nn.mesh=as(new ce(nn.road,lr),0,1),nn.markMesh=as(new ce(nn.mark,new xe({vertexColors:!0,roughness:.8})),0,1),as(new ce(nn.deck,new xe({vertexColors:!0,side:2})),1,1),as(new ce(Xx(si,ue),new xe({vertexColors:!0,side:2})),0,1);let r=Tv(Nu,ue),o=new xe({vertexColors:!0,roughness:.95});Wo(o,.5),Object.assign(o,{polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),as(new ce(r.flat,o),0,1),as(new ce(r.up,new xe({vertexColors:!0,roughness:.8,side:2})),1,1),zr=Lv(Go,{...ue,h:(l,h)=>nn.lift(l,h)??ue.h(l,h)},_e),zr.roads.material=lr,Wo(zr.sidewalks.material,.7),qe.add(zr.group),$A(),Cl={g:new rn},qe.add(Cl.g),$t.forEach((l,h)=>{[l[8],l[9],l.net,l.homes]=e.lots[h]||[0,0,0,0]}),jA();let a=Oo(pt.od),c=pt.zones.length;En=new Float64Array(c*c);for(let l=0;l<c*c;l++)En[l]=(a[l*2]|a[l*2+1]<<8)/20;ot("#loadn").textContent="Working out where traffic goes",await Up(),Le=new Ps(qe,pt,_e?700:1800),Le.rules(Go),Le.night=Ye.night,Le.mesh.material=Le.material(),Le.ground=(l,h)=>(nn.lift(l,h)??ue.h(l,h))+.36,Wn=await qA(new Map),e_=Wn,Vp(Wn),Pl=new Tu(qe,ue),Vo("data/transit.json").then(l=>Le.useTimetable(l)).then(()=>Pl.plan(pt,Le)).catch(l=>console.warn("buses or walkers did not load",l)),Hp=Vv(ot("#names"),pt,$t,Pe.list,ue,QA),s2(),gi(D.hour),ur(D.season),Ai("model"),a_(!0),ot("#bar").style.width="100%",document.body.classList.add("ready"),requestAnimationFrame(m_),!zp&&!qo&&XA()}var as=(n,t,e)=>(n.castShadow=!!t,n.receiveShadow=!!e,n.matrixAutoUpdate=!1,qe.add(n),n);function WA(){xn=new Zh({canvas:ot("#c"),antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:qo}),xn.setPixelRatio(Math.min(devicePixelRatio,1.6)),xn.shadowMap.enabled=!0,xn.shadowMap.type=Rr,xn.shadowMap.autoUpdate=!1,xn.toneMapping=el,qe=new $s,Il=qe.fog=new Fa("#cfd9dc",3500,11e3),ie=new Xn(32,1,4,16e3),we=new eu(ie,ot("#c")),Object.assign(we,{enableDamping:!0,dampingFactor:.09,maxPolarAngle:1.46,minDistance:70,maxDistance:7200,screenSpacePanning:!1,zoomToCursor:!0,zoomSpeed:1.3}),we.addEventListener("change",()=>{hr=cr=!0}),we.addEventListener("start",()=>{Dn=null}),Rl=new Ja("#dfeaf0","#8c866f",1.3),wn=new Qa("#fff",3),wn.castShadow=!0,wn.shadow.mapSize.set(_e?2048:4096,_e?2048:4096),wn.shadow.bias=-4e-4,wn.shadow.normalBias=.6,qe.add(Rl,wn,wn.target),Fp=Uv(),qe.add(Fp),n_=new Pu(xn,qe),_e||(Hr=new Iu(xn,si.meta.frame)),Gr=new ce(new _s(12500,48).rotateX(-Math.PI/2),Gv(Ye)),Gr.position.y=.55,Gr.receiveShadow=!0,qe.add(Gr),addEventListener("resize",Op),Op()}function Op(){let n=innerWidth,t=innerHeight;xn.setSize(n,t,!1),ie.aspect=n/t,ie.updateProjectionMatrix(),hr=!0}var Wo=(n,t,e)=>Lp(n,Ye,t,e);function $A(){let n=si.trees,t=n.length/4,e=[[],[]];for(let h=0;h<t;h++)e[n[h*4+2]===5?1:0].push(h);let i=(h,d,u)=>{let f=new Ki(u*.7,u,d,5,1,!0).toNonIndexed();return f.translate(0,d/2,0),f},s=(h,d,u)=>{h=h.index?h.toNonIndexed():h;let f=[...h.attributes.position.array,...d.attributes.position.array],p=[...h.attributes.normal.array,...d.attributes.normal.array],x=h.attributes.position.count,g=d.attributes.position.count,m=[];for(let _=0;_<x;_++)m.push(1);for(let _=0;_<g;_++)m.push(0);let v=new Ke;return v.setAttribute("position",new ae(f,3)),v.setAttribute("normal",new ae(p,3)),v.setAttribute("leaf",new ae(m,1)),v},r=()=>{let h=[],d=[],u=new U,f=new Fe,p=new U(0,1,0);for(let g=0;g<9;g++){let m=g*2.4,v=.35+.55*(g%3)/3+.1,_=.34+.16*jn(g+3),y=new ys(.016,_,3,1,!0).toNonIndexed();y.translate(0,_/2,0),f.setFromUnitVectors(p,u.set(Math.cos(m)*Math.sin(v),Math.cos(v),Math.sin(m)*Math.sin(v))),y.applyQuaternion(f),y.translate(0,.3+.028*g,0),h.push(...y.attributes.position.array),d.push(...y.attributes.normal.array)}let x=new ys(.026,.62,4,1,!0).toNonIndexed();return x.translate(0,.62,0),h.push(...x.attributes.position.array),d.push(...x.attributes.normal.array),{P:h,N:d}},o=new Ya(.5,_e?1:2),a=o.attributes.position;for(let h=0;h<a.count;h++){let[d,u,f]=[a.getX(h),a.getY(h),a.getZ(h)],p=.93+.2*Math.sin(d*9+1)*Math.sin(u*8+2)*Math.cos(f*9)+.07*(jn(Math.round(d*50)+Math.round(u*50)*7+Math.round(f*50)*13)-.5);a.setXYZ(h,a.getX(h)*p,a.getY(h)*p*.95+.62,a.getZ(h)*p)}o.computeVertexNormals();for(let h=0,d=o.attributes.normal;h<d.count;h++){let u=new U(a.getX(h),a.getY(h)-.55,a.getZ(h)).normalize().lerp(new U(d.getX(h),d.getY(h),d.getZ(h)),.2).normalize();d.setXYZ(h,u.x,u.y,u.z)}let c=new ys(.3,.9,7).translate(0,.55,0),l=[s(o,i(0,.35,.035)),s(c,i(0,.2,.03))];{let h=l[0],d=r(),u=(p,x,g)=>h.setAttribute(p,new ae([...h.attributes[p].array,...x],g)),f=d.P.length/3;u("position",d.P,3),u("normal",d.N,3),u("leaf",new Array(f).fill(.25),1)}Ye.leaf={value:1},Gp=e.map((h,d)=>{let u=new xe({roughness:1});u.onBeforeCompile=m=>{m.uniforms.uL=Ye.leaf,m.uniforms.uT=Ye.time,m.uniforms.uS=Ye.snow,m.vertexShader=m.vertexShader.replace("#include <common>",`#include <common>
attribute float leaf;varying float vF;varying vec3 vP;varying float vI;uniform float uL,uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vF=leaf;vP=position;vI=fract(instanceMatrix[3].x*.137+instanceMatrix[3].z*.071)*40.;${Ov}${d?"":"if((leaf>.5&&uL<.5)||(leaf>.1&&leaf<.5&&uL>.5))transformed=vec3(0.,.1,0.);"}`),m.fragmentShader=m.fragmentShader.replace("#include <common>",`#include <common>
varying float vF;varying vec3 vP;varying float vI;uniform float uL,uS;`+Bv).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+Hv).replace("#include <color_fragment>",`#include <color_fragment>
if(vF<.5)diffuseColor.rgb=mix(vec3(.17,.13,.10),vec3(.42,.38,.35),uS*.4);else{ ${zv} diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.85,.89,.92),uS*${d?".55":".25"}*step(.6,vP.y)); }`)};let f=new Hn(l[d],u,h.length),p=new oe,x=new Fe,g=new U(0,1,0);if(h.forEach((m,v)=>{let _=n[m*4]/10,y=n[m*4+1]/10,M=n[m*4+3],w=jn(m),b=(d?5:4)+M*.34+w*2.2,S=b*(d?1:.62+w*.22);p.compose(new U(_,ue.h(_,y)-.1,y),x.setFromAxisAngle(g,w*6.28),new U(S,b,S)),f.setMatrixAt(v,p)}),f.castShadow=!0,f.receiveShadow=!0,f.frustumCulled=!1,f.ids=h,!d){let m=f.customDepthMaterial=new Ys;m.onBeforeCompile=v=>{v.uniforms.uL=Ye.leaf,v.vertexShader=v.vertexShader.replace("#include <common>",`#include <common>
attribute float leaf;uniform float uL;`).replace("#include <begin_vertex>",`#include <begin_vertex>
if((leaf>.5&&uL<.5)||(leaf>.1&&leaf<.5&&uL>.5))transformed=vec3(0.,.1,0.);`)}}return qe.add(f),f})}var r_={winter:[15,"#cfd3cf","#c8ccc8"],spring:[110,"#8fae5a","#a6c06a"],summer:[196,"#4f7a3a","#5f8a42"],fall:[288,"#b8632c","#d39a35"]};function gi(n){D.hour=(n+24)%24;let t=r_[D.season][0],e=.7622,i=-.4093*Math.cos(2*Math.PI*(t+10)/365),s=t>66&&t<305?1:0,r=(D.hour-s+.316-12)*Math.PI/12,o=Math.asin(Math.sin(e)*Math.sin(i)+Math.cos(e)*Math.cos(i)*Math.cos(r)),a=Math.atan2(Math.sin(r),Math.cos(r)*Math.sin(e)-Math.tan(i)*Math.cos(e)),c=new U(-Math.sin(a)*Math.cos(o),Math.sin(o),Math.cos(a)*Math.cos(o)),l=o*57.3,h=es.smoothstep(l,-5,9),d=es.smoothstep(l,-6,2)*(1-es.smoothstep(l,6,24)),u=(x,g,m)=>new Ct(x).lerp(new Ct(g),m);D.dir=c,l<-3&&(D.dir=new U(.45,.8,.35).normalize());let f=es.smoothstep(l,-1.5,14);wn.color=l<-3?new Ct("#8fb0e0"):u("#fff4e2","#ff9a55",d),wn.intensity=l<-3?.3:4.7*f+.12,Rl.intensity=.16+.3*h,Rl.color=u("#31456b","#dbe8f0",h),Rl.groundColor=u("#1a2130","#a8a290",h),Dv(l,c),n_.update(l,c),qe.environmentIntensity=.92+.8*(1-h),Il.color=Is.aHor.value.clone(),Gr.material.color=u("#081a24","#1f5c68",h),Ye.night.value=1-es.smoothstep(l,-5,7),lr&&(lr.emissive.set("#e6c8a4"),lr.emissiveIntensity=Ye.night.value*(D.mode==="traffic"?0:.055)),zr?.night(Ye.night.value),xn.toneMappingExposure=1.1+Ye.night.value*.7,cr=hr=!0,Le?.setHour(D.hour,D.weekend?"saturday":"weekday");let p=o_();Le&&Math.abs(p-(D.lv??-1))>.02&&(D.lv=p,Le.setLevel(p),D.mode==="traffic"&&Nl()),i2()}var Uu=n=>{let t=Dp[D.weekend?"weekend":"weekday"],e=Math.floor(n)%24,i=n-Math.floor(n);return t[e]*(1-i)+t[(e+1)%24]*i},o_=()=>Uu(D.hour)/(.09*100);function ur(n){D.season=n,Ye.snow.value=n==="winter"?1:0,Ye.leaf.value=n==="winter"?0:1;let[,t,e]=r_[n],i=new Ct(t),s=new Ct(e),r=new Ct,o=["#8f4a38","#a8713f","#b39549","#7a573d","#6f7d4a","#7f864f","#9a6040","#61734a"].map(a=>new Ct(a));Gp.forEach((a,c)=>{a.ids.forEach((l,h)=>{let d=jn(l+5);c?r.set("#2f5238").lerp(new Ct("#466a45"),d):n==="fall"?r.copy(o[d*8|0]).multiplyScalar(.85+jn(l)*.3):r.copy(i).lerp(s,d).multiplyScalar(.85+jn(l)*.3),a.setColorAt(h,r)}),a.instanceColor.needsUpdate=!0}),document.querySelectorAll("[data-season]").forEach(a=>a.setAttribute("aria-pressed",a.dataset.season===n)),gi(D.hour)}var Dn=null,Ll={home:[[60,0,260],3350,.93,-.5],"Old Port":[[620,0,190],560,1,-.9],Downtown:[[120,0,10],720,1.02,-.35],"West End":[[-1020,0,690],720,.95,.35],"Munjoy Hill":[[1420,0,-900],820,.98,-.8],Bayside:[[250,0,-560],760,.95,2.5],Waterfront:[[330,0,620],640,1.12,-.2]};function vn([n,t,e,i],s){let r=new U(n[0],ue.h(n[0],n[2]),n[2]),o=new U().setFromSphericalCoords(t,e,i).add(r);if(s||zp||qo){we.target.copy(r),ie.position.copy(o),we.update(),hr=cr=!0;return}Dn={t:0,a:we.target.clone(),b:r,p:ie.position.clone(),q:o,dur:1.5}}var a_=n=>vn(_e?[[60,0,200],5200,.8,-.5]:Ll.home,n);function XA(){let[n,t,e,i]=_e?[[60,0,200],5200,.8,-.5]:Ll.home;vn([n,t*1.5,e*.72,i-.5],!0),Dn=null,vn([n,t,e,i]),ie.position.setFromSphericalCoords(t*1.5,e*.72,i-.5).add(we.target),Dn={t:0,a:we.target.clone(),b:we.target.clone(),p:ie.position.clone(),q:new U().setFromSphericalCoords(t,e,i).add(we.target),dur:3}}async function qA(n,t){let e=fl(pt,n),i=await nu(e,pt.zones,En,{iters:14,tick:t}),s=new Float64Array(pt.edges.length),r=new Float64Array(pt.edges.length),o=new Uint8Array(pt.edges.length);for(let c=0;c<e.m;c++)s[e.edge[c]]+=i.v[c],r[e.edge[c]]+=e.cap[c],o[e.edge[c]]|=e.dir[c]>0?1:2;let a=0;return pt.edges.forEach((c,l)=>a+=s[l]*c.len),{g:e,r:i,ev:s,cp:r,both:o,vht:i.vht,lost:i.lost,vmt:a/1609.34}}function Vp(n){e_=n,Le.both=n.both.map(t=>t===3?1:0),Le.setFlows(n.g,pt.zones,n.od||En,n.r),Le.arcOf=new Map;for(let t=0;t<n.g.m;t++)Le.arcOf.set(n.g.edge[t]*2+(n.g.dir[t]>0?1:0),t);D.lv=-1,gi(D.hour)}var $o=(n,t)=>Math.max(0,pt.edges[n].v*.09+(t===Wn?0:t.ev[n]-Wn.ev[n]))*(t.cp[n]?1:0),Wp=()=>xt.recalc?.(),Fu=(n,t,e)=>{let i=new Map(D.changes);n.forEach(r=>{let o=pt.edges[r],a=fi(o);t==="reset"||t==="two"&&a.f&&a.b||t==="fwd"&&a.f&&!a.b?D.changes.delete(r):D.changes.set(r,t)}),D.undo=(D.undo||[]).concat([[i,D.labels.slice()]]).slice(-20),D.labels=D.labels.filter(r=>!r.ids.some(o=>n.includes(o)));let s=n.filter(r=>D.changes.has(r));s.length&&D.labels.push({ids:s,text:e}),Wp()};function YA(n){let t=Pe.geo.attributes.color.array;if(!n)t.set(Pe.base);else for(let e of Pe.list){let i=n(e);for(let s=e.start;s<e.end;s++)t[s*3]=i[0]*255,t[s*3+1]=i[1]*255,t[s*3+2]=i[2]*255}Pe.geo.attributes.color.needsUpdate=!0,Ye.plan.value=n?1:0,hr=cr=!0}var Yo=(n,t)=>{t=Math.min(.9999,Math.max(0,t))*(n.length-1);let e=t|0,i=n[e],s=n[e+1]||i;return i.map((r,o)=>r+(s[o]-r)*(t-e))},ZA=["#3f9e86","#8fb35a","#d9b92f","#dd7a2e","#ab2038"].map(Zt),KA=["#0b7f8f","#86bcc2","#8b9092","#e08fbf","#b5157a"].map(Zt),Zv=["#f3e7c3","#e7c27d","#d08c4a","#9c4a3c","#54233b"].map(Zt),JA=Zt("#8b9092");function Nl(){let n=nn.road.attributes.color.array;if(D.mode!=="traffic")n.set(nn.base),D.mode==="parking"&&xt.paintParking?.(n,nn.nodeR);else{let t=([o,a],c)=>{for(let l=o;l<a;l++)n[l*3]=c[0]*255,n[l*3+1]=c[1]*255,n[l*3+2]=c[2]*255},e=new Map,i=D.after&&D.view==="diff",s=D.view==="before"?Wn:D.after||Wn,r=o_();pt.edges.forEach((o,a)=>{let c=i?$o(a,D.after)-$o(a,Wn):0,l=i?Yo(KA,.5+Math.sign(c)*Math.min(.5,Math.sqrt(Math.abs(c)/600)*.5)):s.cp[a]?Yo(ZA,$o(a,s)*r/s.cp[a]/1.05):Zt("#1f2a2e");t(o.r,l);let h=i?Math.abs(c):$o(a,s)/(s.cp[a]||1);for(let d of[o.a,o.b])e.get(d)?.[0]>=h||e.set(d,[h,l])}),nn.nodeR.forEach((o,a)=>o&&t(o,e.get(a)?.[1]||JA))}nn.road.attributes.color.needsUpdate=!0,nn.markMesh.visible=D.mode!=="traffic",lr.emissiveIntensity=D.mode==="traffic"?0:Ye.night.value*.055,hr=!0}function Ai(n){D.mode=n,nn.road.setIndex(/traffic|parking/.test(n)?nn.all:nn.part),document.querySelectorAll("[data-mode]").forEach(s=>s.setAttribute("aria-pressed",s.dataset.mode===n));let t=s=>$t[s],e=Zt("#e4e3dc"),i={model:null,zoning:s=>Lu(s[10]).soft,use:s=>wl(s[3]).soft,value:s=>{let r=(s[8]+s[9])/(s[15]||1);return r?"#"+new Ct(...Yo(Zv,Math.log2(r/45+1)/5)).lerp(new Ct("#fff"),.45).getHexString():"#dedede"},traffic:()=>"#dfe0da",parking:()=>"#dfe0da",heights:(s,r)=>xt.lotColor?.(r)||"#dedede"}[n];Al.draw(i),YA({model:null,zoning:s=>s.p<0?e:Zt(Lu(t(s.p)[10]).color),use:s=>s.p<0?e:Zt(wl(t(s.p)[3]).color),value:s=>{let r=t(s.p),o=r&&(r[8]+r[9])/(r[15]||1);return o?Yo(Zv,Math.log2(o/45+1)/5):e},traffic:()=>Zt("#eeece4"),parking:()=>Zt("#eeece4"),heights:s=>s.p<0?e:Zt(xt.lotColor?.(s.p)||"#dedede")}[n]),Nl(),Gp.forEach(s=>s.visible=n==="model"),l_(),Bu()}function l_(){let n=ot("#legend"),t=(i,s)=>`<li><i style="background:${i}"></i>${qt(s)}</li>`,e=(i,s,r)=>`<div class="grad" style="background:linear-gradient(90deg,${i})"></div><div class="ends"><span>${s}</span><span>${r}</span></div>`;n.hidden=D.mode==="model",n.classList.toggle("big",/zoning|use|heights/.test(D.mode)),n.innerHTML={model:"",parking:xt.legend?.("parking")||"",heights:xt.legend?.("heights")||"",zoning:`<h2>Zoning</h2><ul>${Np.zones.map(i=>t(i.color,i.name)).join("")}</ul><p>City zoning map, May 1, 2026.</p>`,use:`<h2>Land use</h2><ul>${Np.uses.map(i=>t(i.color,i.name)).join("")}</ul><p>City assessor records.</p>`,value:`<h2>Assessed value per square foot of land</h2>${e("#f3e7c3,#e7c27d,#d08c4a,#9c4a3c,#54233b","$0","$1,395 or more")}<p>City assessor records, as of April 1, 2025. Not a sale price.</p>`,traffic:D.after&&D.view==="diff"?`<h2>More or less traffic?</h2>${e("#0b7f8f,#86bcc2,#8b9092,#e08fbf,#b5157a","Less","More")}<p>Our estimate. Pink streets get busier. Teal streets get quieter. The strongest colors mean about 600 cars an hour.</p>`:`<h2>How full each street is</h2>${e("#3f9e86,#8fb35a,#d9b92f,#dd7a2e,#ab2038","Flowing","Full")}<p>State traffic figures for 2025, shaped to this hour with a typical daily pattern.</p>`}[D.mode]}function jA(){let n=(e,i,s)=>{let r=new Map;return e.forEach((o,a)=>{let c=i(o,a);for(let l=Math.floor(c[0]/s);l<=Math.floor(c[2]/s);l++)for(let h=Math.floor(c[1]/s);h<=Math.floor(c[3]/s);h++){let d=l*4096+h;(r.get(d)||r.set(d,[]).get(d)).push(a)}}),(o,a)=>r.get(Math.floor(o/s)*4096+Math.floor(a/s))||[]};ku=n(Pe.list,e=>e.box,30);let t=e=>{let i=e.map(r=>r[0]),s=e.map(r=>r[1]);return[Math.min(...i),Math.min(...s),Math.max(...i),Math.max(...s)]};$t.forEach(e=>{e.R=e[0].map(pi),e.box=t(e.R.flat())}),i_=n($t,e=>e.box,60),s_=n(pt.edges,e=>{let i=t(e.P);return[i[0]-30,i[1]-30,i[2]+30,i[3]+30]},60)}var $p=(n,t)=>{let e=-1,i=1e12;for(let s of i_(n,t))$t[s].R.some(r=>Nn(r,n,t))&&$t[s][15]<i&&(e=s,i=$t[s][15]);return e},c_=(n,t)=>ku(n,t);function Ou(n,t,e){let i=-1,s=1e9;for(let r of s_(n,t)){let o=pt.edges[r];for(let a=1;a<o.P.length;a++){let c=o.P[a-1],l=o.P[a],h=l[0]-c[0],d=l[1]-c[1],u=Math.max(0,Math.min(1,((n-c[0])*h+(t-c[1])*d)/(h*h+d*d||1))),f=Math.hypot(n-c[0]-h*u,t-c[1]-d*u)-o.w/2;f<s&&(s=f,i=r)}}return s<e?i:-1}function QA(n,t,e,i){let s=i.x-n,r=i.y-t,o=i.z-e,a=Math.hypot(s,r,o),c=Math.min(a,a*75/Math.max(1,r));for(let l=3;l<c;l+=3){let h=n+s*l/a,d=t+r*l/a,u=e+o*l/a;for(let f of ku(h,u)){let p=Pe.list[f];if(d<p.top&&Nn(p.ring,h,u))return!0}}return!1}function h_(n,t){let e=new bs;e.setFromCamera(new kt(n/innerWidth*2-1,1-t/innerHeight*2),ie);let i=e.ray.origin,s=e.ray.direction;if(s.y>-.01)return null;let r=Math.max(0,(70-i.y)/s.y),o=/traffic|parking/.test(D.mode);for(let a=0;a<6e3;a++,r+=.8){let c=i.x+s.x*r,l=i.y+s.y*r,h=i.z+s.z*r;if(l<-1)break;let d=xt.hit?.(c,l,h);if(d)return d;if(!o)for(let u of ku(c,h)){let f=Pe.list[u];if(l<f.top&&Nn(f.ring,c,h))return{kind:"lot",b:u,p:f.p}}if(l<=Math.max(.5,ue.h(c,h))+.2){let u=Ou(c,h,o?14+r*.004:1.5);if(u>=0)return{kind:"street",e:u,x:c,z:h};let f=$p(c,h);return f>=0?{kind:"lot",b:-1,p:f}:null}}return null}var El=Zt("#c21583");function kn(n,t){if(D.sel=n,Bu(),ri(),t&&n){let e=n.kind==="lot"?$t[n.p].box:(()=>{let i=pt.edges[n.e].P,s=i[i.length>>1];return[s[0],s[1],s[0],s[1]]})();vn([[(e[0]+e[2])/2,0,(e[1]+e[3])/2],n.kind==="lot"?330:520,.95,we.getAzimuthalAngle()])}}function Bu(){for(let i of Cl.g.children)i.geometry.dispose();Cl.g.clear();let n=(i,s=1)=>{let r=i.build(),o=new ce(r,new Si({vertexColors:!0,side:2,transparent:s<1,opacity:s,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}));o.renderOrder=3,Cl.g.add(o)},t=(i,s)=>{let r=new ke,o=pt.edges[i],a=o.w/2+.6;nn.ribbon(r,o,-a,a,.62,El),n(r,s)};if(D.mode==="traffic"){let i=new ke;D.changes.forEach((s,r)=>{let o=pt.edges[r],a=o.w/2;nn.ribbon(i,o,-a-3.4,-a-1.2,.7,El),nn.ribbon(i,o,a+1.2,a+3.4,.7,El)}),i.count&&n(i)}else D.changes.forEach((i,s)=>t(s,.55));let e=D.sel;if(e?.kind==="street"&&(D.whole?u_(e.e):[e.e]).forEach(i=>t(i,.9)),e?.kind==="lot"){let i=(s,r,o,a)=>{let c=new ke;s.forEach((l,h)=>{let d=s[(h+1)%s.length],u=Math.hypot(d[0]-l[0],d[1]-l[1]);if(!u)return;let f=Math.max(1,Math.ceil(u/5)),p=-(d[1]-l[1])/u*o,x=(d[0]-l[0])/u*o;for(let g=0;g<f;g++){let m=[g/f,(g+1)/f].map(_=>[l[0]+(d[0]-l[0])*_,l[1]+(d[1]-l[1])*_]),v=c.count;for(let _ of m)for(let y of[-1,1])c.v(_[0]+p*y,a??ue.h(_[0],_[1])+r,_[1]+x*y,0,1,0,El);c.tri(v,v+1,v+2),c.tri(v+1,v+3,v+2)}}),n(c)};if(e.p>=0&&$t[e.p].R.forEach(s=>i(s,.7,.55)),e.b>=0){let s=Pe.list[e.b],r=new ke,o=Pe.geo.attributes.position,a=Pe.geo.index,c=new Map,l=h=>(c.has(h)||c.set(h,r.v(o.getX(h),o.getY(h),o.getZ(h),0,1,0,El)),c.get(h));for(let h=s.tris[0];h<s.tris[1];h+=3)r.tri(l(a.getX(h)),l(a.getX(h+1)),l(a.getX(h+2)));n(r,.42)}}hr=!0}var u_=n=>{let t=pt.edges[n].n,e=[];return pt.edges.forEach((i,s)=>i.n===t&&e.push(s)),e},Kv={m:["Measured","ok"],e:["State estimate",""],o:["Our estimate","est"],c:["City record","ok"],p:["Published","ok"],g:["Rough guess","est"]},t2=n=>`<b class="tag ${Kv[n][1]}">${Kv[n][0]}</b>`,Xo=(n,t)=>`<h3>${n}${t?`<span>${t}</span>`:""}</h3>`,he=(n,t,e,i)=>t===""||t==null?`<div><dt>${n}</dt><dd class="none">Not in the city's data</dd></div>`:`<div><dt>${n}</dt><dd>${t}${e&&e!=="c"&&e!=="s"?" "+t2(e):""}${i?`<small>${i}</small>`:""}</dd></div>`,Jv=[["p","Published height"],["o","From the assessor's floor count"],["o","From the number of homes"],["g","Typical for this kind of building"],["o","From assessed building value"],["m","From a 2020 laser scan"]],Bp=n=>n?n[0]+n.slice(1).toLowerCase().replace(/ w- adu/," with small second unit"):"";function ri(){e2(),xt.card?.(D.sel)}function e2(){let n=ot("#info"),t=D.sel;if(n.hidden=!t,document.body.classList.toggle("picked",!!t),!t)return;let e=(i,s)=>`<header><div><h2>${qt(i)}</h2><p>${s}</p></div><button class="x" id="close" aria-label="Close details"><svg viewBox="0 0 20 20"><path d="M5 5l10 10M15 5L5 15"/></svg></button></header>`;if(t.kind==="lot"){let i=Pe.list[t.b],s=$t[t.p],r=i&&`<section>${Xo("Building","City records unless marked")}<dl>${he("Height",ne(i.h*3.2808)+" ft",Jv[i.method][0],i.method?Jv[i.method][1]:"")}${i.floors?he("Floors",i.floors,i.method===5?"o":i.method<2?i.method?"c":"p":"o"):""}${he("Footprint",ne(n2(i.ring)*10.764)+" sq ft","c")}${s?he("Built",s[7]||"","c"):""}${i.fact?he("Walls",i.fact[1],"p","Source: "+i.fact[2]):""}</dl></section>`;if(!s)n.innerHTML=e("Building","No matching tax lot")+r;else{let o=Lu(s[10]),a=s[8]+s[9];n.innerHTML=e(s[13]||s[2]||"Lot without an address",qt(s[13]?s[2]:Bp(s[3])))+`<section>${Xo("Lot","City records")}<dl>${he("Current use",qt(Bp(s[3])),"c")}${he("Lot size",s[4]?ne(s[4])+" sq ft":ne(s[15])+" sq ft",s[4]?"c":"o")}${he("Homes",s[5]||"","c")}${he("Assessed value",a?kp(a):"","c",a?`Land ${kp(s[8])}, building ${kp(s[9])}, as of April 1, 2025`:"")}${he("City lot number",qt(s[1]),"")}</dl></section>${r||""}<section>${Xo("Rules that apply here","City maps")}<dl>${he("Zone",`<i class="dot" style="background:${o.color}"></i>${qt(s[10])} <small>${qt(o.name)}</small>`,"c")}${he("Extra rules",qt(s[11].split(";").filter(Boolean).join(", "))||"None mapped","c")}${he("Historic district",s[12]?qt(s[12]):"No","c")}</dl><div id="rules"></div></section>`}}else{let i=pt.edges[t.e],s=fi(i,D.changes.get(t.e)),r=D.after||Wn,o=$o(t.e,Wn)*xt.k,a=$o(t.e,r)*xt.k,c=D.changes.has(t.e),l=u_(t.e),h=fi(i),d=i.P,u=d[d.length-1][0]-d[0][0],f=d[d.length-1][1]-d[0][1],p=(_,y)=>["east","southeast","south","southwest","west","northwest","north","northeast"][Math.round(Math.atan2(y,_)/Math.PI*4+8)%8],x=p(u,f),g=p(-u,-f),m=!s.f&&!s.b?"Closed":s.f&&s.b?"Two-way":"One-way "+(s.f?x:g),v=(_,y,M)=>`<button data-set="${_}" aria-pressed="${M}">${y}</button>`;n.innerHTML=e(i.n,i.cls==="Local"?"Local street":qt({"Major Collector":"Busy connecting street","Minor Arterial":"Main street","Other Principal Arterial":"Main road",Interstate:"Interstate highway"}[i.cls]||i.cls))+`<section><h3>Change this street</h3><label class="check"><input type="checkbox" id="whole" ${D.whole?"checked":""}> All of ${qt(i.n)}</label><div class="opts${c?" ch":""}">${v("two","Two-way",!!(s.f&&s.b))}${v("fwd","One-way "+x,!!(s.f&&!s.b))}${v("rev","One-way "+g,!!(!s.f&&s.b))}${v("closed","Closed",!s.f&&!s.b)}</div>${c?'<button class="link" data-set="reset">Put it back to how it is today</button>':""}</section><section><h3>Traffic</h3><dl>${he("Cars per day",ne(i.v),i.m?"m":"e",`2025 figure${i.lc?`, last counted in ${i.lc}`:", no count on record"}`)}${he(xt.now?.[0]||"Busiest hour",ne(o),"o",xt.now?.[1]||"9% of the day, a common planning rule")}${D.after?he(xt.now?.[2]||"With your changes",`${ne(a)}<small class="chg">${xt.delta?.(o,a)||""}</small>`,"o"):""}</dl></section><section>${Xo("Street","State records unless marked")}<dl>${he("Direction",m)}${he("Lanes",s.f+s.b||"0")}${he("Speed limit",i.sp+" mph",i.spm?"c":"g",i.spm?"":"No posted limit in the data")}${he("Can carry",r.cp[t.e]?ne(r.cp[t.e])+" cars an hour":"0")}</dl></section>`,ot("#whole").onchange=_=>{D.whole=_.target.checked,Bu()},n.querySelectorAll("[data-set]").forEach(_=>_.onclick=()=>{let y=_.dataset.set,M=D.whole?l:[t.e],w=y;if(D.whole&&(y==="fwd"||y==="rev")){let b=y==="fwd"?[u,f]:[-u,-f],S=new Map(D.changes);D.undo=(D.undo||[]).concat([[S,D.labels.slice()]]),M.forEach(R=>{let A=pt.edges[R].P,I=A[0],C=A[A.length-1],B=(C[0]-I[0])*b[0]+(C[1]-I[1])*b[1]>=0?"fwd":"rev",N=fi(pt.edges[R]);(B==="fwd"?N.f&&!N.b:!N.f&&N.b)?D.changes.delete(R):D.changes.set(R,B)}),D.labels=D.labels.filter(R=>!R.ids.some(A=>M.includes(A))),D.labels.push({ids:M,text:`${i.n} one-way ${y==="fwd"?x:g}`}),Wp();return}Fu(M,w,`${i.n} ${y==="two"?"two-way":y==="closed"?"closed":"one-way "+(y==="fwd"?x:g)}${D.whole||l.length===1?"":" (one block)"}`)})}ot("#close").onclick=()=>kn(null)}var n2=n=>Math.abs(n.reduce((t,e,i)=>{let s=n[(i+1)%n.length];return t+e[0]*s[1]-s[0]*e[1]},0)/2),d_=()=>xt.panel?.();function f_(){D.want&&D.after&&(D.view=D.want,D.want=null,d_()),D.mode==="traffic"&&Nl(),l_(),Bu(),D.sel?.kind==="street"&&ri(),xt.changed?.(),ot("#undo").hidden=!D.undo?.length}function i2(){let n=Math.floor(D.hour),t=Math.floor((D.hour-n)*60/5)*5;ot("#clock").textContent=`${n%12||12}:${String(t).padStart(2,"0")} ${n<12?"AM":"PM"}`;let e=ot("#time");(document.activeElement!==e||D.play)&&(e.value=D.hour),e.setAttribute("aria-valuetext",ot("#clock").textContent),Le&&(ot("#carn").textContent=`${ne(Le.modelled)} cars moving`);let i=D.hour/24*100;ot("#nowline").setAttribute("x1",i),ot("#nowline").setAttribute("x2",i)}function jv(){let n=Dp[D.weekend?"weekend":"weekday"];ot("#prof").setAttribute("d","M0 30 "+Array.from({length:49},(t,e)=>{let i=e/2;return`L${(i/24*100).toFixed(1)} ${(30-Uu(i%24)/9*26).toFixed(1)}`}).join(" ")+" L100 30Z")}function s2(){document.querySelectorAll("[data-mode]").forEach(h=>h.onclick=()=>Ai(h.dataset.mode)),document.querySelectorAll("[data-season]").forEach(h=>h.onclick=()=>ur(h.dataset.season)),ot("#time").oninput=h=>gi(+h.target.value),ot("#wk").onchange=h=>{D.weekend=h.target.value==="weekend",jv(),D.lv=-1,gi(D.hour)},ot("#play").onclick=()=>{D.play=!D.play,ot("#play").setAttribute("aria-pressed",D.play),ot("#play").setAttribute("aria-label",D.play?"Pause the day":"Play the day")},ot("#undo").onclick=()=>{let h=D.undo.pop();h&&(D.changes=h[0],D.labels=h[1],Wp())},ot("#homeb").onclick=()=>a_(),ot("#nameb").onclick=()=>ot("#nameb").setAttribute("aria-pressed",Hp.toggle());for(let[h,d]of[["#zin",.62],["#zout",1.6]])ot(h).onclick=()=>{let u=ie.position.clone().sub(we.target),f=Math.min(7e3,Math.max(80,u.length()*d));Dn={t:0,a:we.target.clone(),b:we.target.clone(),p:ie.position.clone(),q:u.setLength(f).add(we.target),dur:.4}};ot("#place").onchange=h=>{Ll[h.target.value]&&vn(Ll[h.target.value]),h.target.value=""};let n=ot("#about");ot("#aboutb").onclick=()=>n.showModal(),ot("#aboutx").onclick=()=>n.close(),n.onclick=h=>h.target===n&&n.close(),ot("#fit").textContent=`The model's busiest-hour flows explain ${Math.round(pt.fit.measured.r2*100)}% of the variation in ${pt.fit.measured.n} measured street directions, with a typical error of ${Math.round(pt.fit.measured.rmse)}%. It was tuned to those same counts, so this shows fit, not proof that it predicts the future.`,_e&&(ot("#plan").classList.remove("open"),ot("#planb").setAttribute("aria-expanded",!1));let t=ot("#c"),e=null;t.addEventListener("pointerdown",h=>e=[h.clientX,h.clientY,performance.now()]),t.addEventListener("pointerup",h=>{!D.foot&&e&&Math.hypot(h.clientX-e[0],h.clientY-e[1])<6&&performance.now()-e[2]<600&&h.button===0&&kn(h_(h.clientX,h.clientY)),e=null}),addEventListener("keydown",h=>{h.key==="Escape"&&!n.open&&(ot("#hits").hidden=!0,kn(null))});let i=[...new Set(pt.edges.map(h=>h.n))].filter(h=>!/Rd Inv|Rinv|Ramp|Unnamed|^Cut|Crossover/.test(h)),s=ot("#q"),r=ot("#hits"),o=[],a=-1,c=()=>{r.innerHTML=o.map((h,d)=>`<li role="option" id="h${d}" aria-selected="${d===a}">${qt(h.t)}<span>${qt(h.s)}</span></li>`).join("")||'<li class="none">Nothing on the peninsula matches. Try a street name.</li>',r.hidden=!1,s.setAttribute("aria-expanded",!0),s.setAttribute("aria-activedescendant",a>=0?"h"+a:"")},l=h=>{r.hidden=!0,s.setAttribute("aria-expanded",!1),s.value=h.t,s.blur(),h.at?(kn(null),vn([h.at,330,.95,we.getAzimuthalAngle()])):kn(h.sel,!0)};s.oninput=()=>{let h=s.value.trim().toLowerCase();if(a=-1,h.length<2){r.hidden=!0;return}let d=i.filter(f=>f.toLowerCase().includes(h)).slice(0,4).map(f=>({t:f,s:"Street",sel:{kind:"street",e:pt.edges.reduce((p,x,g)=>x.n===f&&(p<0||x.v>pt.edges[p].v)?g:p,-1)}})),u=[];for(let f=0;f<$t.length&&u.length<6;f++){let p=$t[f];(p[2].toLowerCase().startsWith(h)||p[13].toLowerCase().includes(h))&&u.push({t:p[13]||p[2],s:p[13]?p[2]:Bp(p[3]),sel:{kind:"lot",p:f,b:Pe.list.filter(x=>x.p===f).sort((x,g)=>g.top-x.top)[0]?.i??-1}})}o=Nu.places.filter(f=>f[0].toLowerCase().includes(h)).slice(0,3).map(f=>({t:f[0],s:f[1],at:[f[2],0,f[3]]})).concat(d,u).slice(0,8),c()},s.onkeydown=h=>{r.hidden||((h.key==="ArrowDown"||h.key==="ArrowUp")&&(h.preventDefault(),a=(a+(h.key==="ArrowDown"?1:-1)+o.length)%o.length,c()),h.key==="Enter"&&o.length&&l(o[Math.max(0,a)]))},r.onpointerdown=h=>{let d=h.target.closest("[role=option]");d&&(h.preventDefault(),l(o[+d.id.slice(1)]))},s.onblur=()=>setTimeout(()=>r.hidden=!0,150),jv(),d_()}var Qv=0,t_=0,Tl=0;function p_(n){if(D.foot&&(Dn=null),Dn){Dn.t=Math.min(1,Dn.t+n/Dn.dur);let s=1-(1-Dn.t)**4;we.target.lerpVectors(Dn.a,Dn.b,s),ie.position.lerpVectors(Dn.p,Dn.q,s),cr=!0,Dn.t>=1&&(Dn=null)}let t=D.foot&&xt.foot(n);t||we.update();let e=t||ie.position.distanceTo(we.target);ie.near=t?.35:Math.max(2,e*.03),ie.far=e+14e3,ie.updateProjectionMatrix(),Il.near=e+2200,Il.far=e+9500,Fp.position.copy(ie.position),Gr.position.x=ie.position.x,Gr.position.z=ie.position.z;let i=ue.h(ie.position.x,ie.position.z)+6;if(!t&&ie.position.y<i&&(ie.position.y=i),D.play&&gi(D.hour+n*.4),D.live&&(Ye.time.value+=n,Le.step(n),Pl?.step(n,Le,D.weekend)),Le.draw(e),Pl?.draw(e,D.mode,D.weekend),xt.frame?.(n,e),zr.show(e,D.mode),zr.update(Le),nn.markMesh.visible=D.mode!=="traffic"&&e<2200,cr&&(t_+=n)>.06||qo){t_=0,cr=!1;let s=Math.min(2900,Math.max(130,e*.62)),r=we.target,o=wn.shadow.camera,a=s*2/wn.shadow.mapSize.x;o.left=o.bottom=-s,o.right=o.top=s,o.near=10,o.far=9e3,o.updateProjectionMatrix(),wn.shadow.bias=-Math.min(3.6,.08+a*1.6)/8990,wn.shadow.normalBias=Math.min(.6,.03+a*.8),wn.target.position.set(Math.round(r.x/a)*a,0,Math.round(r.z/a)*a),wn.position.copy(wn.target.position).addScaledVector(D.dir,4200),wn.target.updateMatrixWorld(),wn.updateMatrixWorld(),xn.shadowMap.needsUpdate=!0}else e<700&&!D.lite&&(xn.shadowMap.needsUpdate=!0);Hp.update(ie,e,we.getPolarAngle(),D.mode),Hr?(qe.fog=null,Hr.render(qe,ie,{range:e,exposure:xn.toneMappingExposure*(t?1+Ye.night.value*.9:1),look:D.mode==="model"?1:0,night:Ye.night.value})):xn.render(qe,ie)}function m_(n){let t=Math.min(.1,(n-Qv)/1e3||.016);Qv=n,!qo&&!document.hidden&&(p_(t),Tl=t>.045?Tl+1:Math.max(0,Tl-.5),Tl>50&&(Hr||xn.getPixelRatio()>.9)&&(xn.getPixelRatio()>1.3||!Hr?(xn.setPixelRatio(Math.max(.85,xn.getPixelRatio()*.78)),Op()):(Hr.dispose(),Hr=null,qe.fog=Il),Tl=0,D.lite=!0)),qo||requestAnimationFrame(m_)}window.twin={S:D,goTo:vn,PLACES:Ll,setMode:Ai,setTime:gi,setSeason:ur,select:kn,pick:h_,frame:p_,step:(n,t=.1)=>{for(let e=0;e<n;e++)Le.step(t)},get cars(){return Le},get walkers(){return Pl},get net(){return pt},get parcels(){return $t},get B(){return Pe},change:Fu,hooks:xt,get after(){return D.after},get base(){return Wn}};var Zo=VA().catch(n=>{console.error(n),ot("#load").innerHTML=`<h1>The city didn't load</h1><p>${/WebGL/i.test(n.message)?"This browser has 3D graphics turned off. Try Chrome or Safari on a computer.":"Some map data didn't arrive. Check your connection and reload the page."}</p>`}),Ko=()=>{hr=cr=!0},g_=n=>{Wn=n};var Qp={};Jr(Qp,{NEAR:()=>zu,afterParking:()=>Dl,byEdge:()=>Ls,clamp:()=>kl,closed:()=>Ri,fullAt:()=>Qo,groups:()=>Ns,hash:()=>jo,load:()=>Ds,parkLine:()=>Jp,parkedFar:()=>Hu,parkedGeo:()=>ta,parkedMat:()=>Gu,parkingFrame:()=>Kp,parkingLegend:()=>jp,settle:()=>Ul,spots:()=>xi,streetParking:()=>Fl,tally:()=>Vu});var Ds=n=>fetch("data/"+n).then(t=>{if(!t.ok)throw Error(n+" "+t.status);return t.json()}),kl=(n,t,e)=>Math.min(e,Math.max(t,n)),jo=n=>{let t=Math.sin(n*127.1+311.7)*43758.5453;return t-Math.floor(t)},r2=await Ds("parking.json");await Zo;var o2={d:[.34,.28,.24,.22,.22,.25,.34,.5,.68,.8,.86,.89,.92,.91,.88,.86,.85,.86,.89,.88,.8,.68,.54,.42],b:[.5,.48,.47,.47,.47,.48,.5,.56,.64,.7,.74,.77,.8,.78,.75,.74,.75,.78,.8,.78,.72,.64,.57,.52],r:[.9,.91,.92,.92,.91,.88,.82,.72,.62,.57,.55,.54,.55,.55,.56,.6,.67,.74,.79,.82,.85,.87,.89,.9]},Qo=(n,t)=>{t=(t+24)%24;let e=o2[n],i=t|0,s=e[i]+(e[(i+1)%24]-e[i])*(t-i);return D.weekend?kl(n==="d"?s*(t>9&&t<17?.9:1.04):s*1.03,0,.97):s},xi=[],Ls=new Map;for(let[n,t,e,i,s,r]of r2){let o=pt.edges[n],a={e:n,side:t,type:e,area:i,limit:s,spots:[]},c=Go.curb[`${n},${t}`]||[];for(let[l,h]of r.entries()){if(c[l]===0)continue;let d=1;for(;d<o.S.length-1&&o.S[d]<h;)d++;let u=o.P[d-1],f=o.P[d],p=o.S[d]-o.S[d-1]||1,x=(h-o.S[d-1])/p,g=(f[0]-u[0])/p,m=(f[1]-u[1])/p,v=c[l]>0?c[l]/10-1.1:o.w/2-1.15,_=t*v,y=!(o.lf&&o.lb),M=y?!!o.lf:t>0,w={i:xi.length,g:a,s:h,far:v,car:null,move:null,rank:jo(xi.length+9),x:u[0]+g*p*x-m*_,z:u[1]+m*p*x+g*_,y:o.y[d-1]+(o.y[d]-o.y[d-1])*x+.37,tilt:Math.max(-.2,Math.min(.2,Math.atan2(o.y[d]-o.y[d-1],p)))*(M?1:-1),turn:Math.atan2(-m,g)+(M?0:Math.PI),nx:m*t,nz:-g*t,fx:M?g:-g,fz:M?m:-m};xi.push(w),a.spots.push(w)}a.spots.length&&(Ls.get(n)||Ls.set(n,[]).get(n)).push(a)}var Ns=[...Ls.values()].flat(),Yp=class{constructor(t,e,i){this.own=t.map(()=>[]),this.meshes=t.map(s=>{let r=new Hn(s,e,i);return r.frustumCulled=!1,r.receiveShadow=!0,r.castShadow=!_e,r.count=0,r.setColorAt(0,new Ct),qe.add(r),r})}put(t,e){let i=t.car.body??1,s=this.own[i],r=this.meshes[i];t.at&&t.at[0]!==i&&this.free(t),t.at||(t.at=[i,s.length],s.push(t),r.count=s.length),r.setMatrixAt(t.at[1],e),r.setColorAt(t.at[1],t.car)}free(t){if(!t.at)return;let[e,i]=t.at,s=this.own[e],r=this.meshes[e],o=s.pop();t.at=null,o!==t&&(s[i]=o,o.at[1]=i,r.instanceMatrix.array.copyWithin(i*16,s.length*16,s.length*16+16),r.instanceColor.array.copyWithin(i*3,s.length*3,s.length*3+3)),r.count=s.length}near(t){let e=t?ta:Hu;this.meshes.forEach((i,s)=>{i.geometry=e[s]})}sync(){for(let t of this.meshes)t.instanceMatrix.needsUpdate=t.instanceColor.needsUpdate=!0}set visible(t){for(let e of this.meshes)e.visible=t}},zu=_e?160:380,ta=bu(!1),Hu=ov(),Gu=Mu(),Jo=new Yp(ta,Gu,xi.length),x_=new oe,Xp=new Fe,v_=new U,__=new U,a2=new U(0,1,0),l2=new U(0,0,1),c2=new Fe;function Zp(n,t=0){if(!n.car){Jo.free(n);return}let e=pt.edges[n.g.e],i=n.far-(e.lf&&e.lb?1.55:0),s=n.move?.dir||1,r=Math.sin(t*Math.PI)*s*i;Xp.setFromAxisAngle(a2,t?Math.atan2(-(n.fz*5+n.nz*r),n.fx*5+n.nx*r):n.turn),v_.set(n.x+n.nx*i*t+n.fx*5*t*s,n.y,n.z+n.nz*i*t+n.fz*5*t*s),Xp.multiply(c2.setFromAxisAngle(l2,n.tilt)),__.setScalar(1),x_.compose(v_,Xp,__),Jo.put(n,x_)}for(let n of xi)n.car=null;var Ri=n=>{let t=fi(pt.edges[n],D.changes.get(n));return!t.f&&!t.b},A_=(n,t)=>!t&&(n.rank<Qo(n.g.area,D.hour)||!!xt.gameParking?.(n,D.hour)||!!xt.newParking?.(n,D.hour)),Vr=new Set;function Ul(){for(let n of Ls.values()){let t=Ri(n[0].e);for(let e of n)for(let i of e.spots){let s=A_(i,t);i.move=null,s!==!!i.car&&(i.car=s?Ps.paint():null),Zp(i)}}Vr.clear(),Jo.sync()}var h2=n=>[1,0].map(t=>Le.arcOf.get(n.g.e*2+t)).filter(t=>t!==void 0),R_=n=>{let t=h2(n),e=Le.g;return t.find(i=>e.dir[i]>0==n.g.side>0)??t[0]};function y_(n){n.move={dir:1,t:0,d:1.5},Vr.add(n)}function u2(n){let t=R_(n),e=Le;if(t!==void 0&&e.sim){let i=pt.edges[n.g.e].L;e.join(t,kl((e.g.dir[t]>0?n.s:i-n.s)+5,0,i-1),n.car)}n.car=null}function b_(n){let t=R_(n),e=Le,i=null;if(t!==void 0&&e.sim){let s=pt.edges[n.g.e].L;i=e.takeNear(t,e.g.dir[t]>0?n.s:s-n.s,12)}return!i&&t!==void 0&&Math.random()>.25?!1:(n.car=i||Ps.paint(),n.move={dir:-1,t:0,d:1.7},Vr.add(n),!0)}var M_=-9,S_,qp=0,w_=0;function Kp(n,t){let e=/model|traffic|parking/.test(D.mode)&&t<3600;Jo.visible=e,Jo.near(t<zu);let i=Math.abs(D.hour-M_),s=Math.min(i,24-i)>.12||S_!==D.weekend;if(M_=D.hour,S_=D.weekend,s||!D.live){s&&(Ul(),Dl());return}let r=!1;for(let o of Vr){o.move.t+=n/o.move.d;let a=Math.min(1,o.move.t),c=a*a*(3-2*a);Zp(o,o.move.dir>0?c:1-c),r=!0,a>=1&&(o.move.dir>0&&u2(o),o.move=null,Zp(o),Vr.delete(o))}if(qp+=n,qp>.12){qp=0;for(let l=0;l<500;l++){let h=xi[w_=(w_+1)%xi.length],d=A_(h,Ri(h.g.e));h.move||d===!!h.car||Vr.size>60||(d?b_(h):y_(h))}let o=Ns[Math.random()*Ns.length|0],a=o.spots.filter(l=>l.car&&!l.move),c=o.spots.filter(l=>!l.car&&!l.move);if(a.length&&c.length&&Vr.size<40&&Math.random()<(o.area==="r"?.3:.9)){let l=a[Math.random()*a.length|0],h=c[Math.random()*c.length|0];[l.rank,h.rank]=[h.rank,l.rank],y_(l),b_(h)}r=!0}r&&Jo.sync(),(E_+=n)>2&&(E_=0,Dl())}var E_=0,Vu=n=>{let t=0,e=0;for(let i of n){t+=i.spots.length;for(let s of i.spots)s.car&&s.move?.dir!==1&&e++}return{all:t,full:e}},d2=["#3f9e86","#8fb35a","#d9b92f","#dd7a2e","#ab2038"].map(Zt),T_=Zt("#a9aeb0");xt.paintParking=(n,t)=>{t.forEach(e=>{if(e)for(let i=e[0];i<e[1];i++)for(let s=0;s<3;s++)n[i*3+s]=T_[s]*255}),pt.edges.forEach((e,i)=>{let s=Ls.get(i),r=s&&Vu(s),o=r&&!Ri(i)?Yo(d2,(r.full/r.all-.4)/.58):T_;for(let a=e.r[0];a<e.r[1];a++)for(let c=0;c<3;c++)n[a*3+c]=o[c]*255})};function Dl(){if(D.mode==="parking"){Nl();let t=ot("#parkn");t&&(t.textContent=Jp())}let n=ot("#parkhere");n&&D.sel?.kind==="street"&&(n.innerHTML=Fl(D.sel.e))}var Jp=()=>{let n=Vu(Ns.filter(t=>!Ri(t.e)));return`About ${ne(n.full)} of ${ne(n.all)} spaces full at this hour.`},f2={M:"Pay to park",T:"Time limit",L:"Mostly loading or short stops",F:"No time limit signs"};function Fl(n){let t=pt.edges[n].n,i=(D.whole?pt.edges.flatMap((c,l)=>c.n===t?[l]:[]):[n]).flatMap(c=>Ls.get(c)||[]),s=i.filter(c=>!Ri(c.e)),r=Vu(s);if(!i.length)return he("Spaces","None","","Signs say no parking, or the street is too narrow or too busy");if(!s.length)return he("Spaces","None while closed");let o={};for(let c of s){let l=f2[c.type]+(c.limit?`, ${c.limit} hour${c.limit>1?"s":""}`:"");o[l]=(o[l]||0)+c.spots.length}let a=Object.entries(o).sort((c,l)=>l[1]-c[1]);return he("Spaces",ne(r.all),"o")+he("Full at this hour",`${Math.round(r.full/r.all*100)}%`,"o")+he("Rules",qt(a[0][0]),"c",a[1]?"Also: "+qt(a.slice(1,3).map(c=>c[0].toLowerCase()).join("; ")):"")}var jp=()=>`<h2>How full street parking is</h2><div class="grad" style="background:linear-gradient(90deg,#3f9e86,#8fb35a,#d9b92f,#dd7a2e,#ab2038)"></div><div class="ends"><span>Easy to find</span><span>Full</span></div><p id="parkn">${Jp()}</p><p><b>Simulated, not live.</b> Where you can park comes from the city's 2017 and 2018 sign survey. How full it gets is our estimate. Gray streets have no curb parking.</p>`;var hm={};Jr(hm,{boxOn:()=>ia,ghosts:()=>Pi,heightLegend:()=>im,issueCard:()=>am,issues:()=>Ci,limit:()=>Yu,merge:()=>sa,pinFrame:()=>lm,rulesCard:()=>sm,shown:()=>vi,toggle:()=>fr});var[em,nm]=await Promise.all([Ds("rules.json"),Ds("issues.json")]);await Zo;var ea=new U,L_=[[45,"#6fc1c0","35 to 45 ft"],[55,"#b7cf94","50 to 55 ft"],[65,"#8dc75a","65 ft"],[85,"#f6dc4f","75 to 85 ft"],[125,"#e08a45","105 to 125 ft"],[180,"#c9829c","180 ft"],[250,"#a476c0","250 ft"],[999,"#614796","325 ft"]];function Yu(n){let t=$t[n],e=em.zones[t[10]],i=em.lots[t[1]];return i?{ft:i[0],lo:i[1],hi:i[2],map:!0,z:e}:e?{ft:e.ft,up:e.up,why:e.why,z:e}:{ft:0,why:/^C\d/.test(t[10])?"This lot has its own agreement with the city, which sets the rules.":"Not in the zoning tables."}}xt.lotColor=n=>{let t=Yu(n);return t.ft?L_.find(e=>(t.up||t.ft)<=e[0])[1]:"#c3c8c9"};var C_=(n,t)=>`<li><i style="background:${n}"></i>${t}</li>`,im=()=>`<h2>Tallest building allowed</h2><ul>${L_.map(n=>C_(n[1],n[2])).join("")}${C_("#c3c8c9","Set another way")}</ul><p>City land use code, August 2026. Click a lot for exceptions.</p>`,tm=(n,t)=>t?.length?`<div><dt>${n}</dt><dd>${qt(t.join(", "))}</dd></div>`:"";function sm(n){let t=ot("#rules");if(!t)return;let e=$t[n.p],i=Yu(n.p),s=i.z,r=/^RN-[1-4]/.test(e[10]),o=i.why||"";i.map&&(o=`From the city's Height Map.${i.lo?` Part of the lot is ${i.lo} ft.`:""}${i.hi?` Part of the lot is ${i.hi} ft.`:""}${r||/^B-2/.test(e[10])?" Lower next to some home zones.":""}`),/MMC IOZ/.test(e[11])&&(o+=" Maine Medical Center has its own height map."),/Fort Sumner/.test(e[11])&&(o+=" The Fort Sumner Park overlay also limits height to protect the view."),e[12]&&(o+=" New work here also gets historic review."),t.innerHTML=`<dl>${he("Tallest allowed",i.ft?`${i.ft}${i.up?" to "+i.up:""} ft`:"See the city map",i.ft?"c":"",qt(o.trim()))}${tm("Allowed here",s?.uses?.yes)}${tm("Needs approval",s?.uses?.ask)}${tm("Not allowed",s?.uses?.no)}${s?.note?`<div><dt>Uses</dt><dd>${qt(s.note)}</dd></div>`:""}</dl>
    ${i.ft?`<label class="check"><input type="checkbox" id="box" ${ia?"checked":""}> Show that height on the lot</label>`:""}
    <p class="note">From the city's <a href="${em.url}" target="_blank" rel="noopener">land use code</a>, revised August 24, 2026. Setbacks and lot coverage aren't in here, so a real building usually has to be smaller. Ask the city before relying on this.</p>`;let a=ot("#box");a&&(a.onchange=()=>{ia=a.checked,Pi()})}var ia=!1,Bl=new rn;qe.add(Bl);var N_=new xe({vertexColors:!0,roughness:.8,side:2}),P_=new Si({vertexColors:!0,transparent:!0,opacity:.34,side:2,depthWrite:!1,toneMapped:!1});function I_(n,t,e,i){let s=new ke,r=Zt(e),o=pi(n[0][0]),a=Math.min(...o.map(u=>ue.h(...u))),c=a+t*.3048,l=Ji.triangulateShape(o.map(u=>new kt(...u)),[]),h=s.count;o.forEach(u=>s.v(u[0],c,u[1],0,1,0,r)),l.forEach(u=>s.tri(h+u[0],h+u[2],h+u[1])),o.forEach((u,f)=>{let p=o[(f+1)%o.length],x=Math.hypot(p[0]-u[0],p[1]-u[1]);if(x<.05)return;let g=[(p[1]-u[1])/x,0,-(p[0]-u[0])/x],m=[[u,a-.5],[p,a-.5],[p,c],[u,c]].map(([v,_])=>s.v(v[0],_,v[1],...g,r));s.tri(m[0],m[1],m[2]),s.tri(m[0],m[2],m[3])});let d=new ce(s.build(),i);d.renderOrder=4,d.castShadow=i===N_,Bl.add(d)}function p2({x:n,z:t,turn:e,w:i=76,d:s=54,ft:r=45}){let o=new ke,a=56,c=Math.max(ue.h(n,t),3)+.4,l=r*.3048,h=Math.cos(e),d=Math.sin(e),u=(v,_)=>[n+v*h-_*d,t+v*d+_*h],f=(v,_,y)=>{let M=v/a*6.28318,w=b=>Math.sign(b)*Math.abs(b)**.62;return u(_*w(Math.cos(M)),y*w(Math.sin(M)))},p=(v,_,y,M,w,b,S)=>{let R=Zt(S),A=o.count;for(let I=0;I<=a;I++){let C=f(I,v,_),B=f(I,M,w),N=b===y?0:(C[0]-n)/v,$=b===y?0:(C[1]-t)/_;if(o.v(C[0],c+y,C[1],N,.6,$,R),o.v(B[0],c+b,B[1],N,.6,$,R),I){let W=A+I*2;o.tri(W-2,W-1,W),o.tri(W,W-1,W+1)}}};p(i,s,-4,i,s,l,"#d9dcd8"),p(i,s,l,i-3,s-3,l,"#f3f2ec");for(let v=0;v<6;v++){let _=v/6,y=(v+1)/6,M=60,w=40;p(i-3+(M-i+3)*_,s-3+(w-s+3)*_,l*(1-_),i-3+(M-i+3)*y,s-3+(w-s+3)*y,l*(1-y)+.4,v%2?"#2f5d50":"#3d7263")}let x=(v,_,y,M,w,b)=>{let S=Zt(b),R=[[v,_],[y,_],[y,M],[v,M]].map(A=>u(...A)).map(A=>o.v(A[0],c+w,A[1],0,1,0,S));o.tri(R[0],R[2],R[1]),o.tri(R[0],R[3],R[2])};p(60,40,.3,.01,.01,.3,"#5f7f52");for(let v=0;v<10;v++)x(-52.5+v*10.5,-34,-42+v*10.5,34,.42,v%2?"#5b9a45":"#67a950");let g=(v,_,y,M)=>x(v,_,y,M,.5,"#f4f4ee");g(-52.5,-34,52.5,-33.6),g(-52.5,33.6,52.5,34),g(-52.5,-34,-52.1,34),g(52.1,-34,52.5,34),g(-.2,-34,.2,34);for(let v of[-1,1])g(v*36,-20,v*36.4,20),g(Math.min(v*36,v*52.5),-20,Math.max(v*36,v*52.5),-19.6),g(Math.min(v*36,v*52.5),19.6,Math.max(v*36,v*52.5),20);for(let v=0;v<28;v++){let _=v/28*6.28318,y=Math.cos(_)*9.1,M=Math.sin(_)*9.1;g(y-.35,M-.35,y+.35,M+.35)}let m=new ce(o.build(),N_);m.castShadow=m.receiveShadow=!0,Bl.add(m)}var na=Pe.geo.attributes.position,Wr=new Map,D_=(n,t,e)=>{let i=t-n.x,s=e-n.z,r=Math.cos(n.turn),o=Math.sin(n.turn);return Math.abs(i*r+s*o)<79&&Math.abs(s*r-i*o)<57};function m2(n){for(let[e,i]of Wr)for(let s=e.start;s<e.end;s++)na.setY(s,i[s-e.start]);let t=Wr.size;if(Wr.clear(),xt.built?.any()){for(let e of Pe.list)if(xt.built.hides(e)){let i=[];for(let s=e.start;s<e.end;s++)i.push(na.getY(s)),na.setY(s,-60);Wr.set(e,i)}}for(let e of n)for(let i of Pe.list){let s=a=>D_(e,a[0],a[1]);if(!(e.kind==="stadium"?i.ring.some(s):i.p===e.p)||Wr.has(i))continue;let o=[];for(let a=i.start;a<i.end;a++)o.push(na.getY(a)),na.setY(a,-60);Wr.set(i,o)}(t||Wr.size)&&(na.needsUpdate=!0)}function Pi(){for(let t of Bl.children)t.geometry.dispose();Bl.clear();let n=[];for(let t of Ci)!t.shape||!vi.has(t.id)||t.p<0||(t.shape.kind==="stadium"?(p2(t.shape),n.push(t.shape)):t.shape.ft>0&&I_($t[t.p],t.shape.ft,"#c21583",P_));if(m2(n),xt.covered=n.length||xt.built?.any()?(t,e)=>n.some(i=>D_(i,t,e))||xt.built.covers(t,e):null,xt.ghosts?.(),ia&&D.sel?.kind==="lot"&&D.sel.p>=0){let t=Yu(D.sel.p);t.ft&&I_($t[D.sel.p],t.ft,"#0b7f8f",P_)}Ko()}var k_={board:"Before the Planning Board",council:"Up to the City Council",yes:"Approved",no:"Turned down"},$u=new Set(["board","council"]),g2=new Map($t.map((n,t)=>[n[1].replace(/\s+/g," "),t])),$r={},Wu=null,rm=!1,Ci=[],vi=new Set(nm.filter(n=>n.shape&&n.show).map(n=>n.id)),U_=n=>/^https:\/\//.test(n||"")?n:"";function sa(){let n=new Map(nm.map(t=>[t.id,t]));for(let t in $r)$r[t].gone?n.delete(t):n.set(t,{...n.get(t)||{},...$r[t],id:t,mine:!nm.some(e=>e.id===t)});Ci=[...n.values()].map(t=>({...t,p:g2.get(String(t.lot||"").replace(/\s+/g," "))??-1})),Ci.sort((t,e)=>$u.has(e.stage)-$u.has(t.stage)||String(e.date||"").localeCompare(String(t.date||"")));for(let t of Ci)if(t.p>=0){let e=pi($t[t.p][0][0]),i=e.length;t.at=t.shape?.x?[t.shape.x,t.shape.z]:[e.reduce((s,r)=>s+r[0],0)/i,e.reduce((s,r)=>s+r[1],0)/i]}x2(),v2(),Pi(),D.sel?.kind==="lot"&&ri()}var F_=n=>{let t=new Date(n+"T12:00");return isNaN(t)?qt(n||""):t.toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"})};function x2(){let n=i=>`<li><button data-issue="${qt(i.id)}"><strong>${qt(i.title)}</strong><span><b class="st ${qt(i.stage)}">${k_[i.stage]||""}</b> ${i.date?F_(i.date):""}</span></button></li>`,t=Ci.filter(i=>$u.has(i.stage)),e=Ci.filter(i=>!$u.has(i.stage));ot("#icount").textContent=t.length||"",ot("#icount").hidden=!t.length,ot("#issuebody").innerHTML=`${t.length?`<h3>Still being decided</h3><ul class="pre">${t.map(n).join("")}</ul>`:'<p class="lead">Nothing is waiting on a decision.</p>'}${e.length?`<h3>Decided lately</h3><ul class="pre">${e.map(n).join("")}</ul>`:""}<button class="add" id="addissue">Add an issue</button>`,ot("#issuebody").querySelectorAll("[data-issue]").forEach(i=>i.onclick=()=>om(i.dataset.issue)),ot("#addissue").onclick=()=>cm()}function om(n){let t=Ci.find(i=>i.id===n);if(!t)return;if(t.p<0){cm(t);return}let e=Pe.list.filter(i=>i.p===t.p).sort((i,s)=>s.top-i.top)[0];kn({kind:"lot",p:t.p,b:e?e.i:-1}),vn([[t.at[0],0,t.at[1]],t.shape?.kind==="stadium"?520:300,.95,we.getAzimuthalAngle()]),_e&&fr(null)}function am(n){let t=Ci.filter(i=>i.p===n.p);if(!t.length)return;let e=(i,s)=>s?.length?`<h3>${i}</h3><ul class="pts">${s.map(r=>`<li>${qt(r)}</li>`).join("")}</ul>`:"";ot("#info header").insertAdjacentHTML("afterend",t.map(i=>`<section class="issue"><h3>${qt(i.title)}</h3><p><b class="st ${qt(i.stage)}">${k_[i.stage]||""}</b></p>${i.what?`<p>${qt(i.what)}</p>`:""}
    ${i.steps?.length?`<ol class="steps">${i.steps.map(s=>`<li><b>${F_(s[0])}</b> ${qt(s[1])}</li>`).join("")}</ol>`:""}${i.next?`<p><b>Next:</b> ${qt(i.next)}</p>`:""}
    ${i.shape?.kind==="stadium"?`<h3>See the traffic</h3><div class="seg two-up"><button data-day="" aria-pressed="${xt.game?.()!=="cass"}">No game</button><button data-day="cass" aria-pressed="${xt.game?.()==="cass"}">Game day</button></div>`:""}
    ${e("Reasons given for it",i.pro)}${e("Reasons given against it",i.con)}
    ${i.shape?`<label class="check"><input type="checkbox" data-show="${qt(i.id)}" ${vi.has(i.id)?"checked":""}> Show a stand-in on the map</label><p class="note">${qt(i.shape.note||`A plain block ${i.shape.ft} ft tall that fills the whole lot. A real building would be smaller.`)}</p>`:""}
    <p class="src">${(i.links||[]).filter(s=>U_(s[1])).map(s=>`<a href="${qt(s[1])}" target="_blank" rel="noopener">${qt(s[0])}</a>`).join("")}<button class="link" data-edit="${qt(i.id)}">Edit</button></p></section>`).join("")),ot("#info").querySelectorAll("[data-show]").forEach(i=>i.onchange=()=>{i.checked?vi.add(i.dataset.show):vi.delete(i.dataset.show),Pi()}),ot("#info").querySelectorAll("[data-day]").forEach(i=>i.onclick=()=>{xt.setGame(i.dataset.day||null),fr("plan"),ri()}),ot("#info").querySelectorAll("[data-edit]").forEach(i=>i.onclick=()=>cm(Ci.find(s=>s.id===i.dataset.edit)))}var Xu=ot("#pins");function v2(){Xu.innerHTML=Ci.filter(n=>n.p>=0).map(n=>`<button class="pin ${qt(n.stage)}" data-pin="${qt(n.id)}"><i></i><span>${qt(n.short||n.title)}</span></button>`).join(""),Xu.querySelectorAll("[data-pin]").forEach(n=>n.onclick=()=>om(n.dataset.pin))}function lm(){let n=D.mode!=="traffic"||ot("#issues").classList.contains("open");if(Xu.hidden=!n,!!n)for(let t of Xu.children){let e=Ci.find(r=>r.id===t.dataset.pin);if(!e)continue;let i=e.roof??=Math.max(ue.h(...e.at),...Pe.list.filter(r=>r.p===e.p).map(r=>r.top));ea.set(e.at[0],i+6,e.at[1]).project(ie);let s=ea.z<1&&Math.abs(ea.x)<1.02&&Math.abs(ea.y)<1.02;t.style.visibility=s?"":"hidden",s&&(t.style.transform=`translate(${((ea.x+1)/2*innerWidth).toFixed(1)}px,${((1-ea.y)/2*innerHeight).toFixed(1)}px)`)}}var zl=ot("#issued"),_n=n=>ot("#if-"+n),qu=null,dr=-1,_2=n=>n<0?"":$t[n][2]||$t[n][1];function cm(n){qu=n||null,ot("#ifh").textContent=n?"Edit this issue":"Add an issue",dr=n?n.p:D.sel?.kind==="lot"?D.sel.p:-1,(n||!_n("title").value)&&(_n("title").value=n?.title||"",_n("what").value=n?.what||"",_n("stage").value=n?.stage||"board",_n("next").value=n?.next||"",_n("link").value=n?.links?.[0]?.[1]||"",_n("ft").value=n?.shape?.kind==="block"?n.shape.ft:""),_n("lot").value=_2(dr)||_n("lot").value,_n("ft").closest("label").hidden=n?.shape?.kind==="stadium",ot("#ifdel").hidden=!n,ot("#iferr").textContent=rm?"":"Heads up: this view can't save, so changes last only until you reload.",zl.showModal()}_n("lot").oninput=()=>{let n=_n("lot").value.trim().toLowerCase();dr=-1,ot("#iflots").innerHTML=n.length<2?"":$t.filter(e=>e[2].toLowerCase().startsWith(n)).slice(0,8).map(e=>`<option value="${qt(e[2])}">`).join("");let t=$t.findIndex(e=>e[2].toLowerCase()===n);t>=0&&(dr=t)};ot("#issuef").onsubmit=async n=>{n.preventDefault();let t=l=>ot("#iferr").textContent=l,e=_n("title").value.trim(),i=_n("link").value.trim();if(!e)return t("Give it a name first.");if(dr<0){let l=_n("lot").value.trim().toLowerCase();dr=$t.findIndex(h=>h[2].toLowerCase()===l)}if(dr<0)return t("Pick an address from the list, or close this and click the lot on the map first.");if(i&&!U_(i))return t("The link has to start with https://");let s=kl(+_n("ft").value||0,0,600),r=qu,o=r?.id||"i"+Date.now().toString(36),a=r?.shape?.kind==="stadium"?r.shape:s?{kind:"block",ft:s}:null,c={title:e,what:_n("what").value.trim(),stage:_n("stage").value,next:_n("next").value.trim(),lot:$t[dr][1],shape:a,date:r?.date||new Date(Date.now()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,10),links:i?[[r?.links?.[0]?.[1]===i?r.links[0][0]:"Source",i],...(r?.links||[]).slice(1)]:[]};if(r?.stage&&r.stage!==c.stage&&(c.date=new Date(Date.now()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,10)),r&&r.title!==e&&(c.short=e),!await O_(o,{...$r[o]||{},...c}))return t("That didn't save. Only people who can edit this page can add issues.");a&&vi.add(o),ot("#issuef").reset(),zl.close(),sa(),om(o)};ot("#ifdel").onclick=async()=>{if(ot("#ifdel").dataset.sure!=="1"){ot("#ifdel").dataset.sure="1",ot("#ifdel").textContent="Click again to remove it";return}if(!await O_(qu.id,{gone:!0})){ot("#iferr").textContent="That didn't save. Only people who can edit this page can remove issues.";return}vi.delete(qu.id),ot("#issuef").reset(),zl.close(),sa()};zl.addEventListener("close",()=>{delete ot("#ifdel").dataset.sure,ot("#ifdel").textContent="Remove"});ot("#ifx").onclick=()=>zl.close();async function O_(n,t){if(rm)try{await Wu.doc("issues/"+n).set(t)}catch(e){return console.warn(e),!1}return $r={...$r,[n]:t},!0}(async()=>{Wu=await window.claude?.use?.("db"),Wu&&(rm=!0,Wu.collection("issues").onSnapshot(n=>{let t={};n.docs.forEach(e=>t[e.id]=e.data()),$r=t,sa()},n=>console.warn(n)))})().catch(n=>console.warn(n));var Ol={plan:ot("#plan"),issues:ot("#issues")};function fr(n){for(let t in Ol){let e=t===n;Ol[t].classList.toggle("open",e),Ol[t].firstElementChild.setAttribute("aria-expanded",e)}}ot("#planb").onclick=()=>fr(Ol.plan.classList.contains("open")?null:"plan");ot("#issueb").onclick=()=>fr(Ol.issues.classList.contains("open")?null:"issues");var pr=new U,td={fitz:{name:"Fitzpatrick Stadium",tag:"now",x:-1042,z:38,fans:6240,away:.3,lots:[[84,2],[86,2],[88,1.5],[89,1.5],[103,1],[101,1],[87,1]],where:"About 3 in 10 cars are assumed to park at the USM garage, which is off the peninsula, so they are left out."},cass:{name:"Cassidy Point",tag:"proposed",x:-1235,z:1800,fans:1e4,away:0,site:250,near:1500,lots:[[109,3],[110,1],[111,1],[108,3],[98,.6],[95,.6],[94,.6]],where:"The club has talked about 250 spaces on site and about 1,500 in nearby lots. Nothing is final."}},Tn=19,y2=2.5,um=.7,$_=.85,b2=800,We=null,Gl=.7,un={},dm=null,_i=null,B_=0,M2=Wn,Un=pt.zones.length,Zu=pt.gates,ed=n=>We?n>=Tn-1.5&&n<Tn+.1?"arrive":n>=Tn+.1&&n<Tn+1.95?"play":n>=Tn+1.95&&n<Tn+3?"leave":null:null,Vl={arrive:[Tn-.6,"Before","the hour before kickoff"],play:[Tn+1,"During","during the game"],leave:[Tn+2.3,"After","the hour after the game"]};async function Ku(n,t,e){let i=fl(pt,n),s=await nu(i,pt.zones,t,{iters:14,scale:e}),r=pt.edges.length,o=new Float64Array(r),a=new Float64Array(r),c=new Uint8Array(r);for(let l=0;l<i.m;l++)s.v[l]/=e,o[i.edge[l]]+=s.v[l],a[i.edge[l]]+=i.cap[l],c[i.edge[l]]|=i.dir[l]>0?1:2;return{g:i,r:s,ev:o,cp:a,both:c,vht:s.vht,lost:s.lost,vmt:pt.edges.reduce((l,h,d)=>l+o[d]*e*h.len,0)/1609.34,od:t,k:e}}var X_=n=>Ns.map(t=>({g:t,d:Math.hypot(t.spots[0].x-n.x,t.spots[0].z-n.z)})).filter(t=>t.d<b2).sort((t,e)=>t.d-e.d);function S2(n){let t=td[n],e=t.fans*Gl/y2,i=e*(1-t.away),s=X_(t);for(let c of xi)c.game=0;let r=s.flatMap(c=>Ri(c.g.e)?[]:c.g.spots).filter(c=>c.rank>=Qo(c.g.area,Tn)),o=Math.min(Math.round(r.length*.94),Math.round(i*.5));r.slice(0,o).forEach((c,l)=>c.game=.05+.95*l/o);let a=s.reduce((c,l)=>c+(Ri(l.g.e)?0:l.g.spots.length),0);return{v:t,cars:e,here:i,take:o,all:a,before:a-r.length,off:Math.max(0,i-o-(t.site||0))}}function w2(n,t,e){let i=n.v,s=(xt.trips?.()||En).slice(),r=Uu(e==="arrive"?Tn-.6:Tn+2.3)/9,o=e==="arrive"?um:$_,a=new Float64Array(Un),c=f=>pt.nodes[pt.zones[f]].map(p=>p/10);for(let f of X_(i)){let p=f.g.spots.filter(m=>m.game).length;if(!p)continue;let x=-1,g=1e9;for(let m=Zu;m<Un;m++){let v=c(m),_=Math.hypot(v[0]-f.g.spots[0].x,v[1]-f.g.spots[0].z);_<g&&(g=_,x=m)}a[x]+=p}i.site&&(a[112]+=Math.min(i.site,n.here));let l=i.lots.reduce((f,p)=>f+p[1],0);i.lots.forEach(([f,p])=>a[f]+=n.off*p/l);let h=new Float64Array(Un),d=0,u=0;for(let f=0;f<Un;f++){let p=0;for(let x=0;x<Un;x++)p+=e==="arrive"?En[f*Un+x]:En[x*Un+f];h[f]=p,f<Zu?d+=p:u+=p}for(let f=0;f<Un;f++){let p=f<Zu?.9*h[f]/d:.1*h[f]/u;if(p)for(let x=Zu;x<Un;x++)a[x]&&x!==f&&(s[e==="arrive"?f*Un+x:x*Un+f]+=p*a[x]*o/r)}return{od:s,k:r}}var Hl=new Map;async function z_(n,t){let e=[n,Gl,D.weekend,[...t].join(),xt.planLink?.()].join("|"),i=S2(n);if(Hl.has(e))return{...Hl.get(e),c:i};let s={};for(let r of["arrive","leave"]){let{od:o,k:a}=w2(i,n,r),c="base"+a,l=Hl.get(c)||await Ku(new Map,En,a);Hl.set(c,l),s[r]={base:l,after:await Ku(t,o,a),k:a}}return Hl.set(e,s),{...s,c:i}}async function $l(){let n=++B_;if(ot("#plan").classList.add("busy"),await new Promise(r=>setTimeout(r)),!We)for(let r of xi)r.game=0;let t=xt.trips?.(),e=D.changes.size||t?await Ku(D.changes,t||En,1):null,i=We==="cass"?await z_("fitz",new Map):null,s=We?await z_(We,D.changes):{};n===B_&&(dm=e,un={...s,other:i},ot("#plan").classList.remove("busy"),Ju())}xt.recalc=$l;function Ju(){_i=ed(D.hour);let n=un[_i];g_(n?n.base:M2),D.after=n?n.after:dm,xt.k=n?n.k:1,xt.now=n?[_i==="arrive"?"Normal, 6 PM":"Normal, 9 PM","Cars an hour at this time without a game","Game day"]:null,!D.after&&D.view==="diff"&&(D.view="after"),D.after&&D.want&&(D.view=D.want,D.want=null),Vp(D.view==="before"||!D.after?Wn:D.after),f_(),ra()}var Xr=null,H_=n=>{n==="weekend"!==D.weekend&&(ot("#wk").value=n,ot("#wk").dispatchEvent(new Event("change")))};function fm(n){n&&!We&&(Xr={hour:D.hour,day:D.weekend?"weekend":"weekday",season:D.season,mode:D.mode});let t=We;if(We=n,un={},n){t||(H_("weekend"),/winter|fall/.test(D.season)&&ur("summer")),ed(D.hour)===null&&gi(Vl.arrive[0]),D.want="diff",Ai("traffic"),n==="cass"&&(vi.add("cassidy"),Pi());let e=td[n];vn([[e.x+(_e?0:60),0,e.z-(n==="cass"?230:0)],_e?2100:1500,.82,-.35])}else Xr&&(ur(Xr.season),H_(Xr.day),gi(Xr.hour),D.changes.size||Ai(Xr.mode),Xr=null);ra(),$l(),D.sel?.kind==="lot"&&ri()}var $i=n=>n>=1e3?Math.round(n/50)*50:n>=95?Math.round(n/10)*10:Math.round(n/5)*5,ju=(n,t)=>n>20?Math.round((t/n-1)*100):null,q_=n=>n===null?"":Math.abs(n)<1?"about the same":n>=95&&n<115?"about double":n>=115?`${(n/100+1).toFixed(1)} times normal`:`${Math.abs(n)}% ${n>0?"more":"less"}`;xt.delta=(n,t)=>{let e=$i(Math.abs(t-n));return e<5?"About the same":`${ne(e)} ${t>n?"more":"fewer"}${ju(n,t)===null?"":", "+q_(ju(n,t))}`};function Qu(n,t){let e=t.k||1,i={},s=(l,h)=>Math.max(0,pt.edges[l].v*.09+(h===n?0:h.ev[l]-n.ev[l]))*(h.cp[l]?1:0)*e;pt.edges.forEach((l,h)=>{if(l.L<20||/Ramp|Rinv|Rd Inv|Cut|Unnamed|295|Crossover|Z.Rd/.test(l.n))return;let d=s(h,n),u=s(h,t),f=u-d,p=i[l.n]??={n:l.n,up:0,dn:0};f>p.up&&Object.assign(p,{up:f,ua:d,ub:u,ui:h}),f<p.dn&&Object.assign(p,{dn:f,da:d,db:u,di:h})});let r=Object.values(i),o=(l,h)=>Math.abs(h)>=25&&Math.abs(h)>=l*.04,a=r.filter(l=>l.up>=-l.dn&&o(l.ua,l.up)).map(l=>({n:l.n,d:l.up,a:l.ua,b:l.ub,i:l.ui})).sort((l,h)=>h.d-l.d),c=r.filter(l=>-l.dn>l.up&&o(l.da,l.dn)).map(l=>({n:l.n,d:l.dn,a:l.da,b:l.db,i:l.di})).sort((l,h)=>l.d-h.d);return{up:a,down:c,secs:E2(n,t),lost:t.lost}}function G_(n){if(n.times)return n.times;let{g:t,r:e}=n,i=e.trees[e.trees.length-1],s=new Float64Array(Un*Un).fill(-1);for(let r=0;r<Un;r++)for(let o=0;o<Un;o++){if(!En[r*Un+o]||r===o)continue;let a=pt.zones[o],c=0;for(;a!==pt.zones[r];){let l=i[r][a];if(l<0){c=-1;break}c+=e.t[l],a=t.from[l]}s[r*Un+o]=c}return n.times=s}function E2(n,t){let e=G_(n),i=G_(t),s=0,r=0;for(let o=0;o<e.length;o++)e[o]>=0&&i[o]>=0&&(s+=En[o]*(i[o]-e[o]),r+=En[o]);return s/r}var Y_=n=>{let t=Math.abs(n);return t<60?`${Math.round(t)} seconds`:`${(t/60).toFixed(t<600?1:0)} minutes`};function T2(n,t){if(t)return n.secs>12?["more","More traffic across the peninsula"]:n.up.length?["more","More traffic near the stadium"]:["same","No real change"];let e=n.secs,i=n.up.length,s=n.down.length;return e>3?["more",e>25?"A lot more traffic":"More traffic"]:e<-3?["less","Less traffic"]:!D.changes.size&&(i||s)?i>s?["more","A bit more traffic nearby"]:["less","Some streets get quieter"]:["same",i||s?"About the same overall, but it moves around":"No real change"]}function Z_(){let n=un[_i],t=[],e=h=>h.length>1?h.slice(0,-1).join(", ")+" and "+h[h.length-1]:h[0]||"",i=h=>`<b>${qt(h.n)}</b>`;if(!D.after)return We&&_i==="play"?{v:["same","Roads are close to normal"],p:["Most fans are in their seats, so few extra cars are moving.",V_()]}:We?{v:["same","No game traffic right now"],p:["Kickoff is at 7 PM. Cars start arriving around 5:30 and are mostly gone by 10."]}:null;let s=Qu(Wn,D.after),r=T2(s,!!n),o=Math.abs(s.secs)<3;n&&t.push(`In ${Vl[_i][2]}, about <b>${ne($i(un.c.here*(_i==="arrive"?um:$_)))} extra cars</b> ${_i==="arrive"?"head for":"leave"} ${qt(un.c.v.name)}.`);let a=xt.plans?.().reduce((h,d)=>h+d.trips,0)||0;!n&&Math.abs(a)>=1&&t.push(`New buildings ${a>0?"add":"remove"} about <b>${ne(Math.round(Math.abs(a)))} car trip${Math.round(Math.abs(a))===1?"":"s"}</b> in the busiest hour.`);let c=xt.shift?.cut()||0;!n&&c&&t.push(`About <b>${ne($i(c))} short drives</b> become walks, bike rides or bus trips.`),o?n?t.push("Away from the stadium, an ordinary trip takes about as long as usual."):(s.up.length||s.down.length)&&t.push(D.changes.size?"Drivers find other ways around, so the average trip takes about as long as before.":"The average trip takes about as long as before."):t.push(`An ordinary trip takes about ${Y_(s.secs)} ${s.secs>0?"longer":"less"}.`),s.up[0]&&t.push(`${i(s.up[0])} gets the busiest bump: about ${ne($i(s.up[0].d))} more cars an hour${ju(s.up[0].a,s.up[0].b)===null?"":` (${q_(ju(s.up[0].a,s.up[0].b))})`}.`),s.down[0]&&!n&&t.push(`${e(s.down.slice(0,2).map(i))} ${s.down.length>1?"get":"gets"} quieter.`),s.lost>1&&t.push(`About ${ne($i(s.lost))} trips an hour can't get where they're going by car.`);let l=[...D.changes.keys()].filter(Ri).flatMap(h=>Ls.get(h)||[]).reduce((h,d)=>h+d.spots.length,0);return l&&t.push(`About ${ne($i(l))} curb parking spaces are lost.`),n&&t.push(V_()),{v:r,p:t,c:s}}function V_(){let n=un.c;if(!n)return"";let t=Math.round(n.before/n.all*100),e=Math.round((n.before+n.take)/n.all*100);return`Street parking within a 10-minute walk goes from ${t}% to <b>${e}% full</b>. About ${ne($i(n.off))} more cars need a lot or garage.${n.v.near&&n.off>n.v.near*1.05?` That is about ${ne($i(n.off-n.v.near))} more than the 1,500 nearby spaces the club has talked about.`:""}`}function A2(){if(We!=="cass"||!un.other||!un.arrive)return"";let n=Qu(un.other.arrive.base,un.other.arrive.after),t=Qu(un.arrive.base,un.arrive.after),e=(i,s,r)=>`<tr><th scope="row">${i}</th><td>${ne($i(r.here*um))}</td><td>${s.secs<3?"Almost none":"+"+Y_(s.secs).replace(" seconds"," sec").replace(" minutes"," min")}</td><td>${qt(s.up[0]?.n||"None")}</td></tr>`;return`<h3>Hour before kickoff, side by side</h3><table class="vs"><thead><tr><th></th><th>Extra cars</th><th>Added to a trip</th><th>Hit hardest</th></tr></thead><tbody><tr><th scope="row">No game</th><td>0</td><td>None</td><td>None</td></tr>${e("Fitzpatrick, now",n,un.other.c)}${e("Cassidy Point",t,un.c)}</tbody></table>`}var W_=[["Make State and High two-way","The city endorsed this in October 2024",n=>/^(State St|High St)$/.test(n.n)&&!(n.lf&&n.lb),"two","State and High two-way"],["Close Commercial Street","See where waterfront traffic goes",n=>n.n==="Commercial St","closed","Commercial St closed"],["Close Exchange Street","An Old Port block for walking only",n=>n.n==="Exchange St","closed","Exchange St closed"]];function ra(){let n=ot("#planbody"),t=xt.plans?.()||[],e=xt.shift?.get()||0,i=D.labels.length+t.length+(e?1:0)+(We?1:0);ot("#count").textContent=i||"",ot("#count").hidden=!i;let s=(D.changes.size||t.length||e)&&!dm||We&&!un.arrive,r=!s&&Z_(),o=(p,x,g)=>`<div class="seg" role="group">${x.map(([m,v])=>`<button data-${p}="${m}" aria-pressed="${m===g}">${v}</button>`).join("")}</div>`,a=(p,x)=>`<li><button data-street="${p.i}"><span>${qt(p.n)}</span><i><u class="${p.d>0?"up":"dn"}" style="width:${Math.max(4,Math.abs(p.d)/x*100)}%"></u></i><b>${ne($i(Math.abs(p.d)))} ${p.d>0?"more":"fewer"}</b></button></li>`,c=r?.c,l=c?Math.max(1,c.up[0]?.d||0,-(c.down[0]?.d||0)):1,h=`<h3>Hearts of Pine game day</h3>${o("game",[["","No game"],["fitz","Fitzpatrick"],["cass","Cassidy Pt"]],We||"")}`;n.innerHTML=`
    ${We?h+o("phase",Object.entries(Vl).map(([p,x])=>[p,x[1]]),_i):""}
    ${t.length?`<ul class="chgs">${t.map((p,x)=>`<li><button class="go2" data-plan="${x}">${qt(p.text)}</button><button data-unplan="${x}" aria-label="Remove ${qt(p.text)}"><svg viewBox="0 0 20 20"><path d="M5 5l10 10M15 5L5 15"/></svg></button></li>`).join("")}</ul>`:""}
    ${D.labels.length?`<ul class="chgs">${D.labels.map((p,x)=>`<li>${qt(p.text)}<button data-rm="${x}" aria-label="Remove ${qt(p.text)}"><svg viewBox="0 0 20 20"><path d="M5 5l10 10M15 5L5 15"/></svg></button></li>`).join("")}</ul>`:""}
    ${s?'<p class="lead" role="status">Rerouting traffic\u2026</p>':""}
    ${r?`<div class="story ${r.v[0]}" role="status"><h3>${r.v[0]==="more"?"\u25B2 ":r.v[0]==="less"?"\u25BC ":""}${r.v[1]}</h3>${r.p.filter(Boolean).map(p=>`<p>${p}</p>`).join("")}</div>`:""}
    ${D.after&&!s?`${o("view",[["before","Normal"],["after",We?"Game day":"With change"],["diff","Difference"]],D.view)}
      ${c.up.length?`<h3>Busier streets</h3><ul class="bars2">${c.up.slice(0,5).map(p=>a(p,l)).join("")}</ul>`:""}${c.down.length?`<h3>Quieter streets</h3><ul class="bars2">${c.down.slice(0,4).map(p=>a(p,l)).join("")}</ul>`:""}
      ${c.up.length||c.down.length?`<small>Cars an hour on the block that changes most, ${un[_i]?Vl[_i][2]:"at the busiest time of day"}.</small>`:""}`:""}
    ${We?`${s?"":A2()}<label class="rng">Fans who come by car <b>${Math.round(Gl*100)}%</b><input type="range" id="share" min="20" max="95" step="5" value="${Math.round(Gl*100)}"></label>
      <p class="note">${We==="fitz"?"A sold-out game as things are today, with 6,240 fans.":"A full house of 10,000 at the proposed stadium. On days without a game, a stadium adds almost no cars."} ${td[We].where} Nobody has published how many fans drive, so that slider is a guess. Backups at lights and crowds crossing streets aren't modeled, so real delays could be longer.</p>`:`${h}${D.labels.length?"":'<p class="lead">Compare a normal night with a game today, or at the proposed stadium.</p>'}`}
    ${D.labels.length?"":`<h3>New buildings</h3><p class="lead">Click any lot, then \u201CPut a building here\u201D.</p><h3>Short drives</h3><label class="rng">Drives under a mile that switch to walking, biking or the bus <b id="v-shift">${e}%</b><input type="range" id="shift" min="0" max="50" step="5" value="${e}"></label><p class="lead">About ${Math.round((xt.shift?.share||0)*100)}% of busiest-hour drives in this model are that short.</p><h3>Street changes</h3><p class="lead">Pick one, or click any street.</p><ul class="pre">${W_.map((p,x)=>`<li><button data-pre="${x}"><strong>${p[0]}</strong><span>${p[1]}</span></button></li>`).join("")}</ul>`}
    ${D.after?`<p class="note"><strong>An estimate, not a forecast.</strong> It assumes ${e?"everyone else still drives":"people still make the same trips by car"} and take${e?"s":""} the quickest way.${t.length?" For new buildings, some people walk, bike or take the bus, at Census commuting rates.":""}</p>`:""}`;let d=(p,x)=>n.querySelectorAll(p).forEach(g=>g.onclick=()=>x(g));d("[data-pre]",p=>{let x=W_[p.dataset.pre];D.want="diff",Fu(pt.edges.flatMap((g,m)=>x[2](g)?[m]:[]),x[3],x[4]),Ai("traffic")});let u=ot("#shift");u&&(u.oninput=()=>{ot("#v-shift").textContent=u.value+"%"},u.onchange=()=>{D.want="diff",xt.shift.set(+u.value)}),d("[data-plan]",p=>t[p.dataset.plan].open()),d("[data-unplan]",p=>t[p.dataset.unplan].remove()),d("[data-rm]",p=>{let x=D.labels[p.dataset.rm];D.undo=(D.undo||[]).concat([[new Map(D.changes),D.labels.slice()]]),x.ids.forEach(g=>D.changes.delete(g)),D.labels=D.labels.filter(g=>g!==x),D.want=D.view==="diff"?"diff":null,$l()}),d("[data-view]",p=>{D.view=p.dataset.view,D.mode!=="traffic"&&Ai("traffic"),Ju()}),d("[data-game]",p=>fm(p.dataset.game||null)),d("[data-phase]",p=>{D.want="diff",gi(Vl[p.dataset.phase][0]),ed(D.hour)===_i&&Ju()}),d("[data-street]",p=>{let x=+p.dataset.street,g=pt.edges[x].P,m=g[g.length>>1];kn({kind:"street",e:x}),vn([[m[0],0,m[1]],700,.9,we.getAzimuthalAngle()])});let f=ot("#share");f&&(f.oninput=()=>f.previousElementSibling.textContent=f.value+"%",f.onchange=()=>{Gl=f.value/100,D.want=D.view==="diff"?"diff":null,$l()}),R2(c)}xt.panel=ra;var Wl=[];function R2(n){let t=ot("#tags");if(Wl=n&&D.view==="diff"&&D.mode==="traffic"?[...n.up.slice(0,4),...n.down.slice(0,3)]:[],We&&D.mode==="traffic"){let i=td[We];Wl.unshift({here:[i.x,i.z],n:i.name})}t.innerHTML=Wl.map(i=>i.here?`<span class="here"><b>${qt(i.n)}</b>Kickoff 7 PM</span>`:`<span class="${i.d>0?"up":"dn"}"><b>${i.d>0?"\u25B2":"\u25BC"} ${ne($i(Math.abs(i.d)))} ${i.d>0?"more":"fewer"}</b>${qt(i.n)}</span>`).join("")}function C2(){let n=ot("#tags");if(n.hidden=!Wl.length||D.mode!=="traffic",n.hidden)return;let t=[];Wl.forEach((e,i)=>{let s=pt.edges[e.i],r=s?s.P.length>>1:0,o=n.children[i];e.here?pr.set(e.here[0],ue.h(...e.here)+16,e.here[1]):pr.set(s.P[r][0],s.y[r]+4,s.P[r][1]),pr.project(ie);let a=(pr.x+1)/2*innerWidth,c=(1-pr.y)/2*innerHeight,l=pr.z<1&&Math.abs(pr.x)<1&&Math.abs(pr.y)<1&&!t.some(h=>Math.abs(h[0]-a)<118&&Math.abs(h[1]-c)<44);o.style.visibility=l?"":"hidden",l&&(t.push([a,c]),o.style.transform=`translate(${a.toFixed(1)}px,${c.toFixed(1)}px) translate(-50%,-100%)`)})}xt.gameParking=(n,t)=>We&&n.game>0&&(t>=Tn-1.5&&t<Tn+1.95?(t-Tn+1.5)/1.4>n.game:t>=Tn+1.95&&t<Tn+2.8&&(t-Tn-1.95)/.8<n.game);xt.game=()=>We;xt.setGame=fm;function K_(){We&&ed(D.hour)!==_i&&!ot("#plan").classList.contains("busy")&&un.arrive&&((D.view==="after"||!D.after)&&(D.want="diff"),Ju()),C2()}ot("#wk").addEventListener("change",()=>{We&&un.arrive&&$l()});document.querySelectorAll("[data-mode]").forEach(n=>n.addEventListener("click",()=>D.after&&ra()));var qr={compare:Qu,simulate:Ku,setGame:fm,story:Z_,get game(){return We},get sims(){return un}};var vm={};Jr(vm,{fillLots:()=>nd,lotParking:()=>xm,lotsFrame:()=>gm,spaces:()=>mr});var ey=await Ds("lots.json");await Zo;var I2=["#83888a","#b3a994","#8e9292","#b9b09c","#7f8587"].map(Zt),L2=[.3,.28,.24,.22,.26],N2=Zt("#e6e4dc"),D2=Zt("#dcb548"),k2=[.1,.08,.07,.07,.08,.12,.22,.42,.64,.76,.8,.81,.8,.8,.78,.74,.66,.54,.44,.38,.31,.24,.18,.13],U2=[.88,.9,.9,.9,.9,.87,.78,.62,.5,.45,.43,.43,.44,.44,.46,.52,.6,.7,.76,.8,.83,.85,.87,.88],F2=(n,t)=>{let e=Math.floor(t)%24;return n[e]+(n[(e+1)%24]-n[e])*(t-Math.floor(t))},mr=[],mm=new rn,ny=new ke,pm=new ke,oa=260,ql=new Map,O2=new oe,J_=new Fe,B2=new U,z2=new U(1,1,1),H2=new U(0,1,0);for(let[n,t]of ey.ground){let e=[];for(let i=0;i<t.length;i+=2)e.push([t[i]/10,t[i+1]/10]);Br(ny,e,L2[n],I2[n],ue,_e?18:9)}for(let[n,t,e,i,s,r,o,a,c]of ey.rows){let l=t/10,h=e/10,d=[i/100,s/100],u=r/10*Math.PI/180,f=[Math.cos(u),Math.sin(u)],p=a/10,x=n===2?D2:N2;if(n){for(let v=0;v<=o;v++){let _=[l+d[0]*v,h+d[1]*v];os(pm,[_,[_[0]+f[0]*p,_[1]+f[1]*p]],.12,.36,x,ue)}c===1&&os(pm,[[l+f[0]*p,h+f[1]*p],[l+d[0]*o+f[0]*p,h+d[1]*o+f[1]*p]],.12,.36,x,ue)}let g=$p(l+d[0]*o/2+f[0]*p/2,h+d[1]*o/2+f[1]*p/2),m=g>=0&&/home|apartment|resid|condo|family/i.test(wl($t[g][3]).name);for(let v=0;v<o;v++){let _=mr.length,y=jo(_+4e3),M=l+d[0]*(v+.5)+f[0]*(p/2+(y-.5)*.5),w=h+d[1]*(v+.5)+f[1]*(p/2+(y-.5)*.5),b=ue.h(M,w)+.3,S=jo(_+9e3)<.2?Math.PI:0,R=Math.atan2(ue.h(M+f[0]*2,w+f[1]*2)-ue.h(M-f[0]*2,w-f[1]*2),4)*(S?-1:1);J_.setFromAxisAngle(H2,-u+S+(y-.5)*.05).multiply(new Fe().setFromAxisAngle(new U(0,0,1),R));let A={x:M,z:w,p:g,home:m,painted:!!n,rank:jo(_+77),m:O2.compose(B2.set(M,b,w),J_,z2).toArray(),car:Ps.paint()},I=`${Math.floor(M/oa)},${Math.floor(w/oa)}`;mr.push(A),(ql.get(I)||ql.set(I,{x:(Math.floor(M/oa)+.5)*oa,z:(Math.floor(w/oa)+.5)*oa,all:[]}).get(I)).all.push(A)}}var iy=(n,t)=>{let e=new ce(n.build(),t);return e.receiveShadow=!0,mm.add(e),e},Xl=new xe({vertexColors:!0,roughness:.95}),G2=new xe({color:"#b2b8b8",roughness:.95});Wo(Xl,.6);var j_=iy(ny,Xl),V2=iy(pm,new xe({vertexColors:!0,roughness:.9,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}));for(let n of ql.values())n.meshes=ta.map((t,e)=>{let i=n.all.filter(r=>r.car.body===e),s=new Hn(t,Gu,i.length);return s.all=i,s.body=e,s.count=0,s.frustumCulled=!1,s.receiveShadow=!0,s.castShadow=!_e,s.setColorAt(0,new Ct),i.length&&mm.add(s),s}).filter(t=>t.all.length);qe.add(mm);var W2=n=>F2(n.home?U2:k2,D.hour)*(D.weekend&&!n.home?.72:1),Q_="",ty=null;function nd(){for(let n of ql.values())for(let t of n.meshes){let e=0;for(let i of t.all)i.rank<W2(i)&&!xt.covered?.(i.x,i.z)&&(t.instanceMatrix.array.set(i.m,e*16),i.car.toArray(t.instanceColor.array,e*3),e++);t.count=e,t.instanceMatrix.needsUpdate=t.instanceColor.needsUpdate=!0}}function gm(n,t){let e=`${Math.round(D.hour*8)},${D.weekend}`;e!==Q_&&(Q_=e,nd()),ty!==D.mode&&(ty=D.mode,j_.material=D.mode==="model"?Xl:G2);let i=/model|traffic|parking/.test(D.mode);j_.visible=i,V2.visible=i&&n<1500;let s=i&&n<3600,r=_e?900:2600;for(let o of ql.values()){let a=Math.hypot(o.x-t.x,t.y-ue.h(o.x,o.z),o.z-t.z),c=s&&a<r+n*.4+400,l=a<zu?ta:Hu;for(let h of o.meshes)h.visible=c&&h.count>0,h.geometry=l[h.body]}Xl.emissive.set("#e2c4a0"),Xl.emissiveIntensity=Ye.night.value*.03}function xm(n){let t=mr.filter(i=>i.p===n);if(!t.length)return"";let e=t.some(i=>i.painted);return he("Parking spaces off the street",`About ${ne(t.length)}`,"o",e?"Counted from lines in the 2022 aerial photo":"A guess from the size of the lot. No painted lines show in the photo")}var $2=["east","southeast","south","southwest","west","northwest","north","northeast"],id=(n,t)=>$2[Math.round(Math.atan2(t,n)/Math.PI*4+8)%8],_m=n=>{let t=n.P,e=t[0],i=t[t.length-1];return[i[0]-e[0],i[1]-e[1]]},sd=3,sy=n=>pt.edges.flatMap((t,e)=>t.n===pt.edges[n].n?[e]:[]);function X2(n,t,e){let i=1/0,s=n.L/2;for(let r=0;r<n.P.length-1;r++){let[o,a]=n.P[r],[c,l]=n.P[r+1],h=c-o,d=l-a,u=h*h+d*d||1,f=Math.min(1,Math.max(0,((t-o)*h+(e-a)*d)/u)),p=(o+h*f-t)**2+(a+d*f-e)**2;p<i&&(i=p,s=n.S[r]+Math.sqrt(u)*f)}return s}var Yl=(n,t)=>`${n} lane${n>1?"s":""} ${t}`;function q2(n,t,e){let i=pt.edges[n],s=D.whole?sy(n):[n],r=_m(i),[o,a]=[id(...r),id(-r[0],-r[1])];D.undo=(D.undo||[]).concat([[new Map(D.changes),D.labels.slice()]]).slice(-20);for(let u of s){let f=_m(pt.edges[u]),p=f[0]*r[0]+f[1]*r[1]>=0===t,x=fi(pt.edges[u],D.changes.get(u)),g=fi(pt.edges[u]),m=p?x.f&&Math.min(sd,Math.max(1,x.f+e)):x.f,v=p?x.b:x.b&&Math.min(sd,Math.max(1,x.b+e));m===x.f&&v===x.b||(m===g.f&&v===g.b?D.changes.delete(u):D.changes.set(u,`L${m},${v}`))}let c=fi(i,D.changes.get(n)),l=t?c.f:c.b,h=t?o:a,d=D.whole&&s.length>1?`${i.n}: ${Yl(l,h)} along the street`:`${i.n}: ${c.b?c.f?c.f===c.b?`${Yl(c.f,"each way")}`:`${c.f} ${o}, ${c.b} ${a}`:Yl(c.b,a):Yl(c.f,o)}${s.length===1&&sy(n).length>1?" (one block)":""}`;D.labels=D.labels.filter(u=>!u.ids.some(f=>s.includes(f))),s.some(u=>D.changes.has(u))&&D.labels.push({ids:s.filter(u=>D.changes.has(u)),text:d}),xt.recalc?.()}function ry(n){let t=n.e,e=pt.edges[t],i=document.querySelector("#info section"),s=Le;if(!i||!s?.sim)return;let r=fi(e,D.changes.get(t)),o=_m(e),a=[[!0,id(...o),r.f],[!1,id(-o[0],-o[1]),r.b]].filter(_=>_[2]>0);if(!a.length)return;let c=Math.max(e.lf+e.lb,Math.min(2*sd,Math.floor(e.w/3.2))),l=(_,y,M,w,b)=>`<button data-live="${_}" aria-pressed="${!!M}"${b?` aria-label="${b}"`:""}${w?" disabled":""}>${y}</button>`,h=a.map(([_,y,M])=>`<span>${Yl(M,y)}</span>`+l(`${_?"f":"b"}-`,"\u2212",!1,M<=1,`One fewer lane heading ${y}`)+l(`${_?"f":"b"}+`,"+",!1,M>=sd||r.f+r.b>=c,`One more lane heading ${y}`)).join(""),d=a.map(([_,y])=>{let M=s.blocked(t,_),w=s.canBlock(t,_);return l(`x${_?"f":"b"}`,`${M?w?"Close another lane":"Lane closed":"Close a lane"} heading ${y}`,M,!w)}).join(""),u=a.some(([_])=>s.blocked(t,_)),f=a.some(([_])=>s.canBlock(t,_))||u,p=s.live.limits.get(t),x=e.sp,g=[...new Set([x-10,x-5,x,x+5,x+10].filter(_=>_>=10&&_<=70))];i.insertAdjacentHTML("afterend",`<div id="live"><section><h3>Lanes</h3><div class="opts" style="grid-template-columns:minmax(0,1fr) 52px 52px;align-items:center">${h}</div></section>
<section><h3>Crash or roadwork</h3><div class="opts" style="grid-template-columns:1fr">${d}</div>${u?'<button class="link" data-live="clear">Clear the cones</button>':""}<small style="margin-top:6px">${f?"Only cars already driving react. Their routes stay the same.":"Cones need a block with two lanes one way. Use Closed instead."}</small></section>
<section><h3>Speed limit <span>Posted ${x} mph</span></h3><div class="opts" style="grid-template-columns:repeat(${g.length},1fr)">${g.map(_=>l(`s${_}`,`${_}`,(p||x)===_,!1,`${_} mph`)).join("")}</div></section></div>`);let m=document.getElementById("live"),v=n.x==null?null:X2(e,n.x,n.z);m.querySelectorAll("[data-live]").forEach(_=>_.onclick=()=>{let y=_.dataset.live;if(y==="clear")s.clearBlocks(t);else if(y[0]==="x")s.blockLane(t,y[1]==="f",v);else if(y[0]==="s")s.setLimit(t,+y.slice(1)===x?null:+y.slice(1));else{q2(t,y[0]==="f",y[1]==="+"?1:-1);return}ri()})}var fd={};Jr(fd,{MIL:()=>gr,card:()=>km,gripFrame:()=>Dm,keep:()=>Fm,look:()=>Bm,open:()=>dd,plans:()=>Ze,put:()=>Om,read:()=>Um,trips:()=>yy});var ym=["car","walk","bus","bike"];function oy(n,t,e){let i={car:1,walk:Math.exp(e.walk[0]-e.walk[1]*n),bus:t?Math.exp(e.bus):0,bike:Math.exp(e.bike[0]-e.bike[1]*n)},s=i.car+i.walk+i.bus+i.bike;return{car:i.car/s,walk:i.walk/s,bus:i.bus/s,bike:i.bike/s}}function ay(n,t,e,i,s,r,o){let a=n[o],c=(g,m)=>i.some(v=>Math.hypot(v[0]-g,v[1]-m)<n.stop),l=c(s,r),h=a.to.reduce((g,m)=>g+m,0),d={car:0,walk:0,bus:0,bike:0},u=new Float64Array(t.length),f=0,p=(g,m)=>{for(let v of ym)d[v]+=g*m[v];return g*m.car};n.near??=t.map(g=>c(g[0],g[1])),a.to.forEach((g,m)=>{g&&m>=e&&(u[m]=p(a.inside*g/h,oy(Math.max(.2,Math.hypot(t[m][0]-s,t[m][1]-r)*n.detour/1e3),l&&n.near[m],n.fit)))});let x=a.far.reduce((g,m)=>g+m[2],0);for(let[g,m,v]of a.far)f+=p((1-a.inside)*v/x,oy(g,l&&!!m,n.fit));return{...d,inside:u,far:f}}var oi={apts:{name:"Apartments",use:"21 PLUS FAMILY",like:/^(5 TO 10|11 TO 20|21 PLUS) FAMILY$/,story:3.1,homes:!0},condos:{name:"Condos",use:"CONDOMINIUMS",like:/^CONDO/,story:3.2,homes:!0},mixed:{name:"Homes over shops",use:"MULTI-USE COMMERCIAL",like:/^MULTI-USE/,story:3.3,homes:!0,shop:!0},office:{name:"Offices",use:"OFFICE BUSINESS",like:/^OFFICE/,story:3.8},shops:{name:"Shops",use:"RETAIL SERVICES",like:/^RETAIL/,story:4.2}},bm={home:[.39,.61],office:[1.44,.17],shops:[6.59,.5]},Zl=n=>Math.abs(n.reduce((t,e,i)=>{let s=n[(i+1)%n.length];return t+e[0]*s[1]-s[0]*e[1]},0))/2,la=({x:n,z:t,w:e,d:i,turn:s})=>{let r=Math.cos(s),o=Math.sin(s);return[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,c])=>[n+a*e/2*r-c*i/2*o,t+a*e/2*o+c*i/2*r])};function aa(n,t){let e=la(t),i=s=>n.some(r=>Nn(r,s[0],s[1]));return e.every((s,r)=>{let o=e[(r+1)%4],a=Math.ceil(Math.hypot(o[0]-s[0],o[1]-s[1])/2)+1;for(let c=0;c<=a;c++)if(!i([t.x+(s[0]+(o[0]-s[0])*c/a-t.x)*.985,t.z+(s[1]+(o[1]-s[1])*c/a-t.z)*.985]))return!1;return!0})}function ly(n){if(!n.length)return null;let t=n.reduce((h,d)=>Zl(d)>Zl(h)?d:h),e=t.map((h,d)=>{let u=t[(d+1)%t.length];return[Math.hypot(u[0]-h[0],u[1]-h[1]),Math.atan2(u[1]-h[1],u[0]-h[0])]}).sort((h,d)=>d[0]-h[0]).slice(0,3),i=n.flat().map(h=>h[0]),s=n.flat().map(h=>h[1]),r=Math.min(...i),o=Math.max(...i),a=Math.min(...s),c=Math.max(...s),l=null;for(let[,h]of e)for(let d=1;d<10;d++)for(let u=1;u<10;u++){let f={x:r+(o-r)*d/10,z:a+(c-a)*u/10,w:3,d:3,turn:h};if(aa(n,f)){for(let p=8;p>=.5;p/=2)for(let x=!0;x;){x=!1;for(let[g,m]of[["w",1],["w",-1],["d",1],["d",-1]]){let v=rd(f,g,m,p);v[g]<=90&&aa(n,v)&&(Object.assign(f,v),x=!0)}}(!l||f.w*f.d>l.w*l.d)&&(l=f)}}return l&&{...l,w:Math.max(3,l.w-2),d:Math.max(3,l.d-2)}}function rd(n,t,e,i){let s=n.turn+(t==="d"?Math.PI/2:0);return{...n,[t]:n[t]+i,x:n.x+Math.cos(s)*e*i/2,z:n.z+Math.sin(s)*e*i/2}}var od=n=>n.floors*oi[n.use].story+(oi[n.use].shop?1.1:0)+.6,Yr=(n,t,e)=>[[n,bm.home],[t,bm.office],[e,bm.shops]].reduce((i,[s,[r,o]])=>[i[0]+s*r*o,i[1]+s*r*(1-o)],[0,0]),Z2=11,ks=(n,t,e)=>Math.min(e,Math.max(t,n)),cy=(n,t)=>[t,n.use,n.floors,n.set?n.homes:"",n.spaces,n.cars,...[n.x,n.z,n.w,n.d].map(e=>Math.round(e*10)),Math.round(n.turn*1e3)].join("~");function hy(n){let t=n.split("~"),e=t.slice(2).map(Number);if(t.length!==Z2||!Object.hasOwn(oi,t[1])||e.some(s=>!Number.isFinite(s)))return null;let i={id:t[0],use:t[1],floors:ks(Math.round(e[0]),1,25),spaces:ks(Math.round(e[2]),0,300),cars:ks(e[3],0,2),x:e[4]/10,z:e[5]/10,w:ks(e[6]/10,3,120),d:ks(e[7]/10,3,120),turn:e[8]/1e3};return t[3]!==""&&(i.set=!0,i.homes=ks(Math.round(e[1]),1,2e3)),i}var Mm=3.2808,jl=10.764,gr=12.58,K2=400,Am=12,J2=2,j2=n=>$t[n][2]||$t[n][13]||"lot "+$t[n][1],my=n=>$t[n][1].replace(/\s+/g,"_"),Q2=n=>n>=1e3?Math.round(n/50)*50:n>=100?Math.round(n/10)*10:Math.round(n),Sm=n=>`${Math.round(n*100)}%`,tR=n=>`${100-["walk","bus","bike"].reduce((t,e)=>t+Math.round(n[e]*100),0)}%`,Zr=n=>n>=1e6?`$${(n/1e6).toFixed(n<1e7?1:0)} million`:`$${ne(Math.round(n/1e3)*1e3)}`,Ze=[],da=n=>$t[n].twins??=$t.flatMap((t,e)=>t[15]===$t[n][15]&&t.box.every((i,s)=>Math.abs(i-$t[n].box[s])<.3)?[e]:[]),Rm=n=>Ze.find(t=>da(t.p).includes(n)),cd=n=>n.w*n.d*n.floors*jl,gy=(n,t)=>Math.max(1,n.floors||Math.round(n.h/3.3)),wm={};function xy(n){if(wm[n])return wm[n];let t=new Map,e=new Set,i=[],s=[];for(let o of Pe.list)o.p>=0&&t.set(o.p,(t.get(o.p)||0)+Zl(o.ring)*jl*gy(o));$t.forEach((o,a)=>{let c=o.box.join();if(!oi[n].like.test(o[3])||e.has(c)||!o[9])return;e.add(c);let l=da(a).reduce((h,d)=>h+(t.get(d)||0),0);l<400||(i.push(o[9]/l),o.homes>3&&s.push(l/o.homes))});let r=(o,a)=>o.sort((c,l)=>c-l)[Math.floor(o.length*a)];return wm[n]={lo:r(i,.25),hi:r(i,.75),n:i.length,size:r(s,.5)||1050}}var Cm=n=>oi[n.use].homes?Math.max(1,Math.floor(n.w*n.d*(n.floors-(oi[n.use].shop?1:0))*jl/xy("apts").size)):0,fa=n=>oi[n.use].homes&&n.floors>(oi[n.use].shop?1:0)?n.homes??Cm(n):0,Pm=n=>n.use==="shops"?cd(n)/1e3:oi[n.use].shop?n.w*n.d*jl/1e3:0,Im=n=>n.use==="office"?cd(n)/1e3:0,vy=(n,t)=>{let e=la(n);return t.some(i=>Nn(e,i[0],i[1]))||e.some(i=>Nn(t,i[0],i[1]))||Nn(t,n.x,n.z)},eR=n=>Pe.list.filter(t=>da(n.p).includes(t.p)&&vy(n,t.ring));function nR(n){let t=Pe.list.filter(a=>da(n.p).includes(a.p)),e=eR(n),i=a=>a.reduce((c,l)=>c+Zl(l.ring)*gy(l),0),s=$t[n.p],r=t.length?i(e)/i(t):0,o=i(e)*jl/1e3;return{n:e.length,share:r,homes:Math.round((s.homes||s[5]||0)*r),office:/^OFFICE/.test(s[3])?o:0,shops:/^RETAIL|^MULTI-USE COM/.test(s[3])?o/(s[5]?3:1):0}}var[_y,iR]=await Promise.all(["travel.json","transit.json"].map(Ds)),Kl=pt.zones.map(n=>[pt.nodes[n][0]/10,pt.nodes[n][1]/10]),sR=iR.stops.map(n=>{let t=pt.edges[n.e],e=1;for(;e<t.S.length-1&&t.S[e]<n.d;)e++;let i=(n.d-t.S[e-1])/(t.S[e]-t.S[e-1]||1),s=t.P[e-1],r=t.P[e];return[s[0]+(r[0]-s[0])*i,s[1]+(r[1]-s[1])*i]}),ad=(n,t)=>ay(_y,Kl,pt.gates,sR,n.x,n.z,t);function rR(n,t){let e=(r,o)=>[r[0]-o[0],r[1]-o[1]],i=e(Yr(fa(n),0,0),Yr(t.homes,0,0)),s=e(Yr(0,Im(n),Pm(n)),Yr(0,t.office,t.shops));return[["homes",...i,ad(n,"homes")],["jobs",...s,ad(n,"jobs")]]}function oR(n){let t=Yr(fa(n),0,0),e=Yr(0,Im(n),Pm(n)),i=t[0]+t[1],s=e[0]+e[1],r=ad(n,"homes"),o=ad(n,"jobs");return Object.fromEntries(ym.map(a=>[a,(r[a]*i+o[a]*s)/(i+s||1)]))}function Ql(n){let t=nR(n),e=rR(n,t),i=e.reduce((g,[,m,v,_])=>g+(m+v)*_.car,0),s=$t[n.p],r=xy(n.use),o=la(n),a=mr.filter(g=>Nn(o,g.x,g.z)).length,c=fa(n)*n.cars,l=(Im(n)+Pm(n))*J2,h=c>=l?21:12,d=Math.max(0,(h===21?c:l)-n.spaces),u=s[8]||0,f=(s[9]||0)*(1-t.share),p=u+(s[9]||0),x=cd(n);return{g:t,parts:e,trips:i,mix:oR(n),lost:a,night:c,day:l,when:h,over:d,now:p,lo:u+f+x*r.lo,hi:u+f+x*r.hi,tax:(s.net||0)*gr/1e3,v:r,acres:s[15]/43560}}function Lm(n,t){let e=Ns.filter(c=>!Ri(c.e)).map(c=>({g:c,d:Math.hypot(c.spots[0].x-n.x,c.spots[0].z-n.z)})).filter(c=>c.d<K2).sort((c,l)=>c.d-l.d),i=e.flatMap(c=>c.g.spots),s=c=>c.rank<Qo(c.g.area,t.when)||c.plan&&c.plan.b!==n&&c.plan.when===t.when,r=i.filter(s).length,o=i.filter(c=>!s(c)),a=Math.min(o.length,Math.round(t.over));return{all:i.length,before:r,take:a,free:o,none:Math.round(t.over)-a}}var aR=n=>{let t=pt.gates,e=1e9;for(let i=pt.gates;i<pt.zones.length;i++){let s=pt.nodes[pt.zones[i]],r=Math.hypot(s[0]/10-n.x,s[1]/10-n.z);r<e&&(e=r,t=i)}return t},yi=0,lR=1.609,Nm=[];for(let n=pt.gates;n<pt.zones.length;n++)for(let t=pt.gates;t<pt.zones.length;t++)n!==t&&Math.hypot(Kl[n][0]-Kl[t][0],Kl[n][1]-Kl[t][1])*_y.detour/1e3<lR&&Nm.push(n*pt.zones.length+t);var uy=Nm.reduce((n,t)=>n+En[t],0);xt.shift={get:()=>yi,set:n=>{yi=ks(Math.round(n)||0,0,50),ud(),xt.recalc?.()},cut:()=>uy*yi/100,share:uy/En.reduce((n,t)=>n+t,0)};function yy(){if(!Ze.length&&!yi)return null;let n=pt.zones.length,t=En.slice(),e=new Float64Array(n),i=new Float64Array(n);for(let r=0;r<n;r++)for(let o=0;o<n;o++){let a=En[r*n+o];i[r]+=a,e[o]+=a}if(yi)for(let r of Nm)t[r]*=1-yi/100;let s=[0,0];for(let r=0;r<pt.gates;r++)s=[s[0]+i[r],s[1]+e[r]];for(let r of Ze){let o=aR(r);for(let[,a,c,l]of Ql(r).parts)for(let h=0;h<n;h++){if(h===o)continue;let d=h<pt.gates;t[h*n+o]=Math.max(0,t[h*n+o]+a*(d?l.far*i[h]/s[0]:l.inside[h])),t[o*n+h]=Math.max(0,t[o*n+h]+c*(d?l.far*e[h]/s[1]:l.inside[h]))}}return t}xt.trips=yy;xt.plans=()=>Ze.map(n=>({text:`${cR(n)}, ${j2(n.p)}`,trips:Ql(n).trips,remove:()=>Sy(n),open:()=>kn({kind:"lot",p:n.p,b:-1},!0)}));var cR=n=>`${n.floors}-floor ${oi[n.use].name.toLowerCase()}`;function hd(){for(let n of Ns)for(let t of n.spots)t.plan=null;for(let n of Ze){let t=Ql(n),e=Lm(n,t);e.free.slice(0,e.take).forEach(i=>i.plan={b:n,when:t.when})}}xt.newParking=(n,t)=>n.plan&&(n.plan.when===21?t>=18||t<8:t>=9&&t<17);var Jl=new rn,hR=du(Ye),uR=new bo({color:"#c21583",toneMapped:!1});qe.add(Jl);function xr(){for(let n of Jl.children)n.geometry.dispose();Jl.clear();for(let n of Ze){let t=la(n),e=Math.min(...t.map(c=>ue.h(...c))),i=t.reduce((c,l)=>c+ue.h(...l),0)/4,s=i+od(n),r=new ce(Vx(t,e-.8,i,s,n.floors,{use:oi[n.use].use,h:od(n)},n.p,pt),hR);r.castShadow=r.receiveShadow=!0,n.low=e,n.top=s,n.ring=t,Jl.add(r);let o=[];t.forEach((c,l)=>{let h=t[(l+1)%4];o.push(c[0],s+.15,c[1],h[0],s+.15,h[1],c[0],e,c[1],c[0],s+.15,c[1],c[0],ue.h(...c)+.5,c[1],h[0],ue.h(...h)+.5,h[1])});let a=new Ke;a.setAttribute("position",new ae(o,3)),Jl.add(new Ha(a,uR))}Pi()}xt.built={hides:n=>Ze.some(t=>da(t.p).includes(n.p)&&vy(t,n.ring)),any:()=>Ze.length>0,covers:(n,t)=>Ze.some(e=>Nn(e.ring||la(e),n,t))};xt.hit=(n,t,e)=>{let i=Ze.find(s=>s.ring&&t<s.top&&Nn(s.ring,n,e));return i?{kind:"lot",p:i.p,b:-1}:null};var ha=document.createElement("div");ha.id="grips";ha.hidden=!0;ot("#names").after(ha);var by=[["move","Move the building"],["w","Right side",1],["w","Left side",-1],["d","Back side",1],["d","Front side",-1],["turn","Turn the building"]],$e=null,dy=new bs,fy=new Cn,Em=new U,Kr=new U,dR=(n,[t,,e])=>{let i=Math.cos(n.turn),s=Math.sin(n.turn);return t==="w"?[n.x+i*e*n.w/2,n.z+s*e*n.w/2]:t==="d"?[n.x-s*e*n.d/2,n.z+i*e*n.d/2]:t==="turn"?[n.x+i*n.w/2-s*n.d/2,n.z+s*n.w/2+i*n.d/2]:[n.x,n.z]},ca=n=>n.w<3||n.d<3||n.w>120||n.d>120||!aa($t[n.p].R,n)?!1:(Object.assign($e,{x:n.x,z:n.z,w:n.w,d:n.d,turn:n.turn}),$e.set||($e.homes=void 0),xr(),ld(),!0),fR=(n,t,e)=>ca(n==="turn"?{...$e,turn:$e.turn+e*.05}:rd($e,n,t,e));by.forEach(n=>{let t=ha.appendChild(document.createElement("button"));t.className=n[0],t.setAttribute("aria-label",`${n[1]}. Drag, or use the arrow keys.`),t.onpointerdown=e=>{e.preventDefault(),t.setPointerCapture(e.pointerId),t.focus();let i={...$e},s=py(e);s&&(t.onpointermove=r=>{let o=py(r);if(!o)return;let a=o[0]-s[0],c=o[1]-s[1],l=i.turn+(n[0]==="d"?Math.PI/2:0);n[0]==="move"?ca({...i,x:i.x+a,z:i.z+c}):n[0]==="turn"?ca({...i,turn:i.turn+Math.atan2(o[1]-i.z,o[0]-i.x)-Math.atan2(s[1]-i.z,s[0]-i.x)}):ca(rd(i,n[0],n[2],(a*Math.cos(l)+c*Math.sin(l))*n[2]))},t.onpointerup=t.onpointercancel=()=>{t.onpointermove=t.onpointerup=t.onpointercancel=null,ua()})},t.onkeydown=e=>{let i={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key];if(i){if(e.preventDefault(),e.stopPropagation(),n[0]==="move"){let s=we.getAzimuthalAngle(),r=Math.cos(s),o=Math.sin(s);ca({...$e,x:$e.x+i[0]*r+i[1]*o,z:$e.z-i[0]*o+i[1]*r})}else fR(n[0],n[2],i[0]-i[1]);clearTimeout(t.wait),t.wait=setTimeout(ua,500)}}});function py(n){return dy.setFromCamera(new kt(n.clientX/innerWidth*2-1,1-n.clientY/innerHeight*2),ie),fy.set(Kr.set(0,1,0),-($e.top??ue.h($e.x,$e.z))),dy.ray.intersectPlane(fy,Em)?[Em.x,Em.z]:null}function Dm(){let n=$e&&D.sel?.kind==="lot"&&Rm(D.sel.p)===$e;ha.hidden=!n,n&&by.forEach((t,e)=>{let[i,s]=dR($e,t);Kr.set(i,$e.top+.3,s).project(ie);let r=ha.children[e],o=Kr.z<1&&Math.abs(Kr.x)<1&&Math.abs(Kr.y)<1;r.style.visibility=o?"":"hidden",o&&(r.style.transform=`translate(${((Kr.x+1)/2*innerWidth).toFixed(1)}px,${((1-Kr.y)/2*innerHeight).toFixed(1)}px) translate(-50%,-50%)`)})}function My(n){if(!_e)return;let t=we.getAzimuthalAngle();vn([[n.x+Math.sin(t)*45,0,n.z+Math.cos(t)*45],300,.8,t])}function ua(){hd(),ud(),xt.changed?.(),ld(),xt.recalc?.()}function pR(n){if(Ze.length>=Am)return;let t=ly($t[n].R);if(!t)return ot("#nofit").hidden=!1;$e={p:n,use:"apts",floors:4,spaces:0,cars:1,...t},Ze.push($e),xr(),ua(),ri(),_e||fr("plan"),My($e),D.want="diff"}function Sy(n){Ze.splice(Ze.indexOf(n),1),$e===n&&($e=null),xr(),ua(),D.sel?.kind==="lot"&&ri()}function km(n){let t=Rm(n.p);if($e=t||null,!t){let s=$t[n.p].R.length&&Ze.length<Am;ot("#info header").insertAdjacentHTML("afterend",`<section class="new"><button class="add" id="newb" ${s?"":"disabled"}>Put a building here</button><p class="note" id="nofit" hidden>This lot is too narrow for a building.</p></section>`),ot("#newb").onclick=()=>pR(n.p);return}let e=(s,r,o,a,c,l)=>`<label class="rng">${r} <b id="v-${s}"></b><input type="range" id="b-${s}" min="${o}" max="${a}" step="${c}" value="${l}"></label>`,i=oi[t.use].homes;ot("#info header").insertAdjacentHTML("afterend",`<section class="new"><h3>Your building<span>A what-if, not a real proposal</span></h3>
    <label class="pickuse">What it's for<select id="b-use">${Object.entries(oi).map(([s,r])=>`<option value="${s}" ${s===t.use?"selected":""}>${r.name}</option>`).join("")}</select></label>
    ${e("floors","Floors",1,25,1,t.floors)}${i?e("homes","Homes",1,Math.max(2,Cm(t)*2),1,fa(t)):""}${e("spaces","Parking spaces built",0,300,1,t.spaces)}${i?e("cars","Cars per home",0,2,.1,t.cars):""}
    <p class="lead">Drag the dots on the map to move, stretch or turn it.</p><dl id="b-out"></dl>
    <div class="two"><button class="add" id="b-link">Copy link</button><button class="link" id="b-rm">Remove</button></div><p class="note" id="b-said" role="status"></p></section>`),ot("#b-use").onchange=s=>{t.use=s.target.value,t.homes=void 0,t.set=!1,xr(),ua(),ri()};for(let s of["floors","homes","spaces","cars"]){let r=ot("#b-"+s);r&&(r.oninput=()=>{t[s]=+r.value,s==="homes"&&(t.set=!0),s==="floors"&&(t.set||(t.homes=void 0),xr()),ld()},r.onchange=ua)}ot("#b-rm").onclick=()=>Sy(t),ot("#b-link").onclick=async()=>{ud();try{await navigator.clipboard.writeText(location.href),ot("#b-said").textContent="Link copied. Anyone who opens it sees your buildings."}catch{ot("#b-said").textContent="Copy the address at the top of your browser. It holds your buildings."}},ld()}function ld(){let n=$e,t=ot("#b-out");if(!n||!t)return;let e=Ql(n),i=Lm(n,e),s=(f,p)=>{let x=ot("#v-"+f);x&&(x.textContent=p)},r=fa(n),o=ot("#b-homes");o&&(o.max=Math.max(2,Cm(n)*2,r),o.value=r),s("floors",`${n.floors}, about ${Math.round(od(n)*Mm)} ft`),s("homes",r),s("spaces",n.spaces),s("cars",n.cars.toFixed(1));let a=$t[n.p],c=Math.round(e.trips),l=e.lo*gr/1e3,h=e.hi*gr/1e3,d=f=>i.all?Math.round(f/i.all*100):0,u=f=>Zr(f/e.acres);t.innerHTML=he("Floor space",`${ne(Q2(cd(n)))} sq ft`,"o",`${Math.round(n.w*Mm)} by ${Math.round(n.d*Mm)} ft`)+(e.g.n?he("Replaces",`${e.g.n} building${e.g.n>1?"s":""}${e.g.homes?`, ${e.g.homes} home${e.g.homes>1?"s":""}`:""}`,"o"):"")+he("Car trips, busiest hour",`${c>0?"+":""}${ne(c)}`,"o","National averages, cut to the share of people who would drive from here.")+he("How people travel",`${tR(e.mix)} drive`,"o",`${Sm(e.mix.walk)} walk, ${Sm(e.mix.bus)} take the bus, ${Sm(e.mix.bike)} bike. From distances to real homes and jobs, matched to how Greater Portland commutes.`)+he("Cars needing a space",`${ne(Math.round(Math.max(e.night,e.day)))} ${e.when===21?"at night":"at midday"}`,"g",`${n.spaces?`${ne(n.spaces)} fit on site. `:""}${e.over>=1?`${ne(i.take)} would park on the street.${i.none>0?` ${ne(i.none)} would find no space within a 5-minute walk.`:""}`:"All of them fit on site."}${e.lost?` It removes about ${ne(e.lost)} parking spaces.`:""}`)+(i.all?he("Street parking nearby",`${d(i.before)}% \u2192 ${d(i.before+i.take)}% full`,"o",`${ne(i.all)} spaces within a 5-minute walk, at ${e.when===21?"9 PM":"noon"}`):he("Street parking nearby","None mapped","",""))+(a[8]+a[9]?he("Property value",`${Zr(e.lo)} to ${Zr(e.hi)}`,"g",`${Zr(e.now)} today. The range is the middle half of ${ne(e.v.n)} similar lots on the peninsula. New buildings are often worth more.`)+he("Property tax a year",`${Zr(l)} to ${Zr(h)}`,"g",`${e.tax?`About ${Zr(e.tax)} today`:"No tax today"}, at $${gr} per $1,000. Leaves out any tax breaks.`)+he("Value per acre",`${u(e.lo)} to ${u(e.hi)}`,"g",`${u(e.now)} today`):he("Property value","",""))}var Tm=()=>[Ze.length&&"b="+Ze.map(n=>encodeURIComponent(cy(n,my(n.p)))).join("!"),yi&&"s="+yi].filter(Boolean).join("&");function ud(){location.hash==="#shot"||D.story||history.replaceState(null,"",Tm()?"#"+Tm():location.pathname+location.search)}xt.planLink=Tm;xt.saveLink=ud;xt.planAt=n=>n>=0?Rm(n):null;function Um(n){let t=/[#&]b=([^&]*)/.exec(n)?.[1];if(!t)return[];let e=new Map($t.map((s,r)=>[my(r),r])),i=[];for(let s of t.split("!").slice(0,Am)){let r;try{r=hy(decodeURIComponent(s))}catch{continue}let o=r&&e.get(r.id);o!=null&&(delete r.id,r.p=o,aa($t[o].R,r)||(r.w-=.4,r.d-=.4),aa($t[o].R,r)&&!i.some(a=>da(a.p).includes(o))&&i.push(r))}return i}var Fm=()=>({list:Ze.map(n=>({...n})),shift:yi});function Om(n){Ze.splice(0,Ze.length,...n.list.map(t=>({...t}))),yi=n.shift,$e=null,xr(),hd(),xt.changed?.()}var Bm=()=>{let n=Ze[0],t=Ql(n);return{...t,homes:fa(n),curb:Lm(n,t)}},wy=n=>ks(Number(/[#&]s=(\d{1,2})(?:&|$)/.exec(n)?.[1])||0,0,50);function dd(){let n=Um(location.hash);if(yi=wy(location.hash),!n.length){yi&&(D.want="diff",xt.recalc?.());return}Ze.splice(0,Ze.length,...n),xr(),hd(),xt.changed?.(),xt.recalc?.(),_e||fr("plan"),D.want="diff",kn({kind:"lot",p:n[0].p,b:-1},!0),My(n[0])}addEventListener("hashchange",()=>{Ze.length=0,$e=null,yi=0;let n=Um(location.hash);(n.length||wy(location.hash))&&dd(),n.length||(xr(),hd(),xt.changed?.(),xt.recalc?.(),D.sel?.kind==="lot"&&ri())});var vd={};Jr(vd,{card:()=>Gm,enter:()=>xa,free:()=>ma,leave:()=>va,open:()=>xd,read:()=>Hm,spotFor:()=>ga,where:()=>wR});var mR=1.65,gR=.42,xR=5.5,vR=1.5,_R=90,se={x:0,z:0,y:0,yaw:0,pitch:0},ls=new Set,Ey=ie.fov,Ty=(n,t)=>c_(n,t).some(e=>!xt.built?.hides(Pe.list[e])&&Nn(Pe.list[e].ring,n,t))||!!xt.built?.covers(n,t);function Ay(n,t,e){let i=ue.h(n,t),s=Ou(n,t,4);if(s<0)return i;let r=pt.edges[s],o=i,a=1e9;for(let c=1;c<r.P.length;c++){let l=r.P[c-1],h=r.P[c],d=h[0]-l[0],u=h[1]-l[1],f=Math.max(0,Math.min(1,((n-l[0])*d+(t-l[1])*u)/(d*d+u*u||1))),p=Math.hypot(n-l[0]-d*f,t-l[1]-u*f);p<a&&(a=p,o=r.y[c-1]+(r.y[c]-r.y[c-1])*f)}return e!==void 0&&Math.abs(o-e)>3&&Math.abs(i-e)<Math.abs(o-e)?i:Math.max(o,i)}var yR=(n,t)=>ue.h(n,t)<.4&&Ou(n,t,3)<0,ma=(n,t)=>![[0,0],[.6,0],[-.6,0],[0,.6],[0,-.6]].some(([e,i])=>Ty(n+e,t+i))&&!yR(n,t),bR=/295|Ramp|Rinv|Rd Inv|Connector/i,MR=Array.from({length:si.trees.length/4},(n,t)=>({x:si.trees[t*4]/10,z:si.trees[t*4+1]/10}));function ga(n,t,e){let i=Math.max(16,e*.75+9),s=[...xi,...mr,...MR].filter(a=>Math.hypot(a.x-n,a.z-t)<200),r=null,o=1e9;for(let a of pt.edges)if(!bR.test(a.n))for(let c=1;c<a.P.length;c++){let l=a.P[c-1],h=a.P[c],d=Math.hypot(h[0]-l[0],h[1]-l[1]);if(!(!d||Math.hypot(l[0]-n,l[1]-t)>130+d))for(let u=0;u<=d;u+=6)for(let f of[-1,1]){let p=f*(a.w/2+2.2),x=l[0]+(h[0]-l[0])*u/d-(h[1]-l[1])/d*p,g=l[1]+(h[1]-l[1])*u/d+(h[0]-l[0])/d*p,m=Math.hypot(x-n,g-t),v=Math.abs(m-i)+(m<i*.6?40:0);if(!(v>=o||!ma(x,g)||s.some(_=>Math.hypot(_.x-x,_.z-g)<3.1))){for(let _=2;_<m-e*.5;_+=2)if(Ty(x+(n-x)*_/m,g+(t-g)*_/m)){v+=60;break}v<o&&(o=v,r={x,z:g,yaw:Math.atan2(x-n,g-t),pitch:.1})}}}return r}var SR=n=>{let t=pt.edges[n.e],e=n.x===void 0?t.P[t.P.length>>1]:[n.x,n.z],i=ga(e[0],e[1],0);if(!i)return null;let s=t.P[0],r=t.P.at(-1);return{...i,yaw:Math.atan2(s[0]-r[0],s[1]-r[1]),pitch:.04}};function xa(n){return n?(Object.assign(se,n),se.y=Ay(se.x,se.z),D.foot||(Ey=ie.fov),D.foot=!0,we.enabled=!1,kn(null),Ai("model"),document.body.classList.add("foot"),Us.hidden=!1,zm.textContent="",Ry(),ot("#f-on").focus({preventScroll:!0}),!0):!1}function va(){D.foot&&(D.foot=!1,ls.clear(),we.enabled=!0,ie.fov=Ey,Us.hidden=!0,document.body.classList.remove("foot"),xt.saveLink?.(),vn([[se.x-Math.sin(se.yaw)*20,0,se.z-Math.cos(se.yaw)*20],260,.95,se.yaw]))}function Ry(){ie.fov=innerWidth<innerHeight?72:56,ie.rotation.order="YXZ",Ko()}xt.foot=n=>{let t=(ls.has("on")?1:0)-(ls.has("back")?1:0),e=(ls.has("left")?1:0)-(ls.has("right")?1:0);if(se.yaw+=e*vR*n,t){let s=t*xR*n,r=-Math.sin(se.yaw)*s,o=-Math.cos(se.yaw)*s;ma(se.x+r,se.z+o)?(se.x+=r,se.z+=o):ma(se.x+r,se.z)?se.x+=r:ma(se.x,se.z+o)&&(se.z+=o)}let i=Ay(se.x,se.z,se.y);return se.y+=(i-se.y)*Math.min(1,n*8),(t||e)&&Ko(),ie.position.set(se.x,se.y+gR+mR,se.z),ie.rotation.set(se.pitch,se.yaw,0,"YXZ"),we.target.set(se.x-Math.sin(se.yaw)*45,se.y,se.z-Math.cos(se.yaw)*45),_R};var wR=()=>({...se}),Us=document.createElement("section");Us.id="foot";Us.className="panel";Us.hidden=!0;Us.setAttribute("aria-label","Walk around");var pd=n=>`<svg viewBox="0 0 20 20"><path d="${n}"/></svg>`;Us.innerHTML=`<button id="f-left" data-go="left" aria-label="Turn left">${pd("M12 4l-6 6 6 6")}</button><button id="f-on" data-go="on" aria-label="Walk forward">${pd("M4 12l6-6 6 6")}</button><button id="f-back" data-go="back" aria-label="Walk back">${pd("M4 8l6 6 6-6")}</button><button id="f-right" data-go="right" aria-label="Turn right">${pd("M8 4l6 6-6 6")}</button><p>${_e?"Hold a button to walk. Drag to look.":"Arrow keys walk. Drag to look."}<span role="status" id="f-said"></span></p><button class="link" id="f-link">Copy link</button><button class="add" id="f-out">Leave</button>`;document.body.append(Us);var zm=ot("#f-said");Us.querySelectorAll("[data-go]").forEach(n=>{n.onpointerdown=t=>{t.preventDefault(),n.setPointerCapture(t.pointerId),ls.add(n.dataset.go)},n.onpointerup=n.onpointercancel=n.onlostpointercapture=()=>ls.delete(n.dataset.go),n.oncontextmenu=t=>t.preventDefault()});ot("#f-out").onclick=va;var ER=()=>"v="+[se.x*10,se.z*10,se.yaw*1e3,se.pitch*1e3].map(Math.round).join("~");ot("#f-link").onclick=async()=>{let n=xt.planLink?.();history.replaceState(null,"","#"+[n,ER()].filter(Boolean).join("&"));try{await navigator.clipboard.writeText(location.href),zm.textContent=" Link copied."}catch{zm.textContent=" Copy the address at the top of your browser."}};function Hm(n){let t=/[#&]v=([-\d]+)~([-\d]+)~([-\d]+)~([-\d]+)(?:&|$)/.exec(n);if(!t)return null;let[e,i,s,r]=t.slice(1).map(Number);if(![e,i,s,r].every(Number.isFinite))return null;let o={x:e/10,z:i/10,yaw:s/1e3,pitch:Math.max(-1,Math.min(1.2,r/1e3))};return Math.abs(o.x)<6e3&&Math.abs(o.z)<6e3&&ma(o.x,o.z)?o:null}var md={ArrowUp:"on",KeyW:"on",ArrowDown:"back",KeyS:"back",ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right"};addEventListener("keydown",n=>{if(!(!D.foot||n.metaKey||n.ctrlKey||n.altKey)){if(n.key==="Escape")return n.stopPropagation(),va();md[n.code]&&!/INPUT|SELECT|TEXTAREA/.test(n.target.tagName)&&(n.preventDefault(),ls.add(md[n.code]))}},!0);addEventListener("keyup",n=>{md[n.code]&&ls.delete(md[n.code])});addEventListener("blur",()=>ls.clear());addEventListener("resize",()=>{D.foot&&Ry()});var pa=null,gd=ot("#c");gd.addEventListener("pointerdown",n=>{D.foot&&(pa=[n.clientX,n.clientY],gd.setPointerCapture(n.pointerId))});gd.addEventListener("pointermove",n=>{!D.foot||!pa||(se.yaw+=(n.clientX-pa[0])*.0035,se.pitch=Math.max(-1,Math.min(1.2,se.pitch+(n.clientY-pa[1])*.003)),pa=[n.clientX,n.clientY],Ko())});for(let n of["pointerup","pointercancel"])gd.addEventListener(n,()=>{pa=null});function Gm(n){let t=xt.planAt?.(n.p),e=n.kind==="lot"&&$t[n.p].box,i=!t&&n.b>=0&&Pe.list[n.b],s=i&&i.box;ot("#info header").insertAdjacentHTML("afterend",'<section class="stand"><button class="link" id="stand">See it from the sidewalk</button></section>'),ot("#stand").onclick=()=>xa(n.kind==="street"?SR(n):t?ga(t.x,t.z,Math.max(t.w,t.d)):(r=>ga((r[0]+r[2])/2,(r[1]+r[3])/2,Math.max(r[2]-r[0],r[3]-r[1])))(s||e))}function xd(){let n=Hm(location.hash);n&&xa(n)}addEventListener("hashchange",()=>{Hm(location.hash)&&xd()});var jm={};Jr(jm,{STORIES:()=>Md,leave:()=>bd,menu:()=>ky,open:()=>Sd,read:()=>Jm,start:()=>Km,where:()=>PR});var Ny=n=>pt.edges.flatMap((t,e)=>t.n===n?[e]:[]),Cy=n=>ne(Math.round(Math.max(...Ny(n).map(t=>pt.edges[t].v))/100)*100),Py=()=>({changes:["State St","High St"].flatMap(Ny).filter(n=>!(pt.edges[n].lf&&pt.edges[n].lb)).map(n=>[n,"two"]),label:"State and High two-way"}),$m=$t.findIndex(n=>n[1].replace(/\s+/g,"_")==="025_D009001"),Vm=n=>({p:$m,use:"apts",floors:n,spaces:0,cars:1,x:235.9,z:-356.4,w:35.3,d:22,turn:.79}),_d=n=>n>=1e6?`$${(n/1e6).toFixed(1)} million`:`$${ne(Math.round(n/1e3)*1e3)}`,_a=(n=0,t)=>qr.story()?.p.slice(n,t).join(" ")||"",Iy=[[-60,0,480],_e?1700:1250,.72,-.6],Ly=[[-300,0,350],_e?3600:2500,.82,-.4],yd=[[236,0,-340],_e?330:300,.92,-.5],TR={x:-332.6,z:289.6,yaw:-2.769,pitch:.04},Wm={x:662.3,z:15.4,yaw:.876,pitch:.06},Md=[{id:"state",name:"Make State and High two-way",about:"A change the city has endorsed",steps:[{title:"Two one-way streets",view:Iy,mode:"traffic",hour:17,text:()=>`State and High each run one way through the peninsula. Their busiest blocks carry about <b>${Cy("State St")}</b> and <b>${Cy("High St")}</b> cars a day, from state counts and estimates.`},{title:"From the sidewalk",spot:TR,hour:17,text:()=>"This is State Street at 5 PM. Every lane goes the same way. Drag to look around."},{title:"Now make them two-way",...Py(),view:Iy,mode:"traffic",hour:17,text:()=>`The city endorsed this in October 2024. ${_a(0,2)} Pink streets get busier and teal streets get quieter.`},{title:"Your turn",...Py(),view:Ly,mode:"traffic",hour:17,text:()=>"This is an estimate, not a forecast. It assumes people make the same trips and pick the quickest way. After this story, click any street to change it yourself."}]},{id:"game",name:"Hearts of Pine game night",about:"Today\u2019s stadium and the proposed one",steps:[{title:"A normal summer evening",view:Ly,mode:"traffic",hour:18.4,season:"summer",weekend:!0,text:()=>"Saturday, about half past six. No game tonight. Green streets are flowing freely."},{title:"Fans arrive",game:"fitz",view:[[-900,0,100],_e?2100:1500,.82,-.35],mode:"traffic",hour:18.4,season:"summer",weekend:!0,text:()=>`A 7 PM game at Fitzpatrick Stadium. ${_a(0,1)} ${_a(-1)}`},{title:"What if it moved?",game:"cass",view:[[-1100,0,1500],_e?2300:1700,.8,-.35],mode:"traffic",hour:18.4,season:"summer",weekend:!0,text:()=>`The same night at the stadium proposed for Cassidy Point. ${_a(0,1)} ${_a(-1)}`},{title:"Everyone leaves at once",game:"cass",view:[[-1100,0,1500],_e?2300:1700,.8,-.35],mode:"traffic",hour:21.3,season:"summer",weekend:!0,text:()=>`${_a(0,1)} How many fans drive is a guess. After this story, you can change it under \u201CTry a change\u201D.`}]},{id:"homes",name:"A parking lot becomes homes",about:"A made-up building in Bayside",steps:[{title:"A parking lot today",view:yd,hour:14,text:()=>`This lot on Chestnut Street is assessed at <b>${_d($t[$m][8]+$t[$m][9])}</b> (city records, April 2025).`},{title:"Six floors of apartments",plan:6,view:yd,hour:14,text:n=>`Say someone built this. It\u2019s our example, not a real proposal. It would hold about <b>${ne(n.homes)} homes</b> and add about <b>${ne(Math.round(n.trips))} car trips</b> in the busiest hour. About ${Math.round(n.mix.walk*100)}% of the people going to and from it would walk.`},{title:"Where would they park?",plan:6,view:yd,mode:"parking",hour:21,text:n=>`At one car per home, a rough guess, <b>${ne(Math.round(n.over))} cars</b> would look for street parking at night. Nearby streets would go from ${Math.round(n.curb.before/n.curb.all*100)}% to <b>${Math.round((n.curb.before+n.curb.take)/n.curb.all*100)}% full</b>.`},{title:"What the city gets",plan:6,view:yd,hour:14,text:n=>`Property tax here could go from about ${_d(n.tax)} a year to somewhere between <b>${_d(n.lo*gr/1e3)}</b> and <b>${_d(n.hi*gr/1e3)}</b>. That range is a rough guess from similar buildings.`},{title:"How big would it feel?",plan:6,stand:!0,hour:14,text:()=>"Here it is from the sidewalk. Drag to look up. After this story, click any lot to build your own."}]},{id:"exchange",name:"A day on Exchange Street",about:"One Old Port block, from the sidewalk",steps:[{title:"Summer, noon",spot:Wm,hour:12,season:"summer",text:()=>`Exchange Street runs downhill through the Old Port. ${_e?"Drag to look around.":"Drag to look, and use the arrow keys to walk."}`},{title:"Fall, late afternoon",spot:Wm,hour:16.6,season:"fall",text:()=>"The same spot in fall. Low sun, long shadows."},{title:"Winter, after dark",spot:Wm,hour:18,season:"winter",text:()=>"And in winter, at 6 PM. The people and cars are simulated. The streets and building shapes come from public records."}]}],sn=document.createElement("section");sn.id="tour";sn.className="panel";sn.hidden=!0;sn.setAttribute("aria-label","Guided stories");document.body.append(sn);var Qn=null,Zm=0,Xm=null,qm=0,Dy='<svg viewBox="0 0 20 20"><path d="M5 5l10 10M15 5L5 15"/></svg>',AR=n=>{if(D.weekend!==n){let t=ot("#wk");t.value=n?"weekend":"weekday",t.dispatchEvent(new Event("change"))}},RR=()=>`#t=${Qn.id}~${Zm+1}`;function ky(){sn.hidden=!1,sn.innerHTML=`<header><h2>Take a tour</h2><button class="x" aria-label="Close">${Dy}</button></header><div class="pre">${Md.map(n=>`<button data-story="${n.id}"><strong>${qt(n.name)}</strong><span>${qt(n.about)}</span></button>`).join("")}</div>`,sn.querySelector(".x").onclick=()=>{sn.hidden=!0,ot("#tourb").focus()},sn.querySelectorAll("[data-story]").forEach(n=>{n.onclick=()=>Km(n.dataset.story,0)}),sn.querySelector("[data-story]").focus({preventScroll:!0})}function Km(n,t=0){let e=Md.find(i=>i.id===n);if(!e)return!1;if(!Qn){let i=ie.position.clone().sub(we.target),s=i.length();Xm={changes:new Map(D.changes),labels:D.labels.slice(),undo:(D.undo||[]).slice(),built:Fm(),shown:new Set(vi),game:qr.game,hour:D.hour,season:D.season,weekend:D.weekend,mode:D.mode,play:D.play,view:D.foot?null:[we.target.toArray(),s,Math.acos(i.y/s),Math.atan2(i.x,i.z)]}}return D.foot&&va(),Qn=e,D.story=!0,D.play&&ot("#play").click(),document.body.classList.add("story"),kn(null),Ym(Math.max(0,Math.min(e.steps.length-1,t)))}var CR=([n,t,e,i])=>_e?[[n[0]+t*.2*Math.sin(i),0,n[2]+t*.2*Math.cos(i)],t,e,i]:[n,t,e,i];async function Uy(n){D.foot&&va(),D.changes=new Map(n.changes||[]),D.labels=n.labels||(n.changes?[{ids:n.changes.map(t=>t[0]),text:n.label}]:[]),Om(n.built||{list:n.plan?[Vm(n.plan)]:[],shift:0}),(qr.game||null)!==(n.game||null)&&qr.setGame(n.game||null),AR(!!n.weekend),D.season!==(n.season||"fall")&&ur(n.season||"fall"),gi(n.hour),Ai(n.mode||"model"),n.view&&vn(Qn?CR(n.view):n.view),n.spot&&xa(n.spot),n.stand&&xa(ga(Vm(1).x,Vm(1).z,36)),D.want="diff",await xt.recalc()}async function Ym(n){Zm=n;let t=++qm,e=Qn.steps[n];history.replaceState(null,"",RR());let i=n===Qn.steps.length-1;return sn.hidden=!1,sn.innerHTML=`<header><div><p>${qt(Qn.name)}, ${n+1} of ${Qn.steps.length}</p><h2 tabindex="-1">${qt(e.title)}</h2></div><button class="x" aria-label="Leave the story">${Dy}</button></header><p class="say" aria-live="polite">Working it out\u2026</p><footer><button class="link" data-link>Copy link</button><span role="status"></span><button class="back" ${n?"":"disabled"}>Back</button><button class="add">${i?"Finish":"Next"}</button></footer>`,sn.querySelector(".x").onclick=bd,sn.querySelector(".back").onclick=()=>Ym(n-1),sn.querySelector(".add").onclick=()=>i?bd():Ym(n+1),sn.querySelector("[data-link]").onclick=async()=>{let s=sn.querySelector("[role=status]");try{await navigator.clipboard.writeText(location.href),s.textContent="Copied"}catch{s.textContent="Copy the address above"}},sn.querySelector("h2").focus({preventScroll:!0}),await Uy(e),t!==qm||!Qn?!1:(sn.querySelector(".say").innerHTML=e.text(e.plan?Bm():null),!0)}async function bd(){if(!Qn)return;let n=Xm;qm++,Qn=Xm=null,sn.hidden=!0,document.body.classList.remove("story"),await Uy({...n,changes:[...n.changes],hour:n.hour}),D.story=!1,vi.clear(),n.shown.forEach(t=>vi.add(t)),Pi(),D.undo=n.undo,xt.saveLink?.(),xt.changed?.(),n.view&&vn(n.view),n.play&&ot("#play").click()}var PR=()=>Qn&&[Qn.id,Zm];function Jm(n){let t=/[#&]t=([a-z]+)~(\d)(?:&|$)/.exec(n);return t&&Md.some(e=>e.id===t[1])?[t[1],t[2]-1]:null}function Sd(){let n=Jm(location.hash);n&&Km(...n)}addEventListener("hashchange",()=>{Jm(location.hash)&&Sd()});addEventListener("keydown",n=>{n.key==="Escape"&&(Qn||!sn.hidden)&&(n.stopPropagation(),Qn?bd():sn.hidden=!0)},!0);ot("#top").insertAdjacentHTML("beforeend",'<button class="link" id="tourb">Take a tour</button>');ot("#tourb").onclick=ky;xt.card=n=>{n?.kind==="lot"&&n.p>=0&&(sm(n),am(n),ot("#info dl")?.insertAdjacentHTML("beforeend",xm(n.p)),km(n)),n?.kind==="street"&&ot("#info section:last-child").insertAdjacentHTML("beforebegin",`<section>${Xo("Street parking","Signs from the city, the rest estimated")}<dl id="parkhere">${Fl(n.e)}</dl></section>`),n?.kind==="street"&&ry(n),(n?.kind==="street"||n?.kind==="lot"&&n.p>=0)&&Gm(n),ia&&Pi()};xt.legend=n=>n==="heights"?im():jp();xt.changed=()=>{Ul(),Dl()};xt.frame=(n,t)=>{K_(),Kp(n,t),lm(),Dm(),gm(t,ie.position)};xt.ghosts=()=>nd();ot("#info").addEventListener("change",n=>{n.target.id==="whole"&&(ot("#parkhere").innerHTML=Fl(D.sel.e))});Ul();sa();ra();dd();xd();Sd();Object.assign(window.twin,{build:fd,foot:vd,stories:jm,lots:vm,parking:Qp,planning:hm,games:qr});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
