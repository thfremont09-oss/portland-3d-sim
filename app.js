var A0=Object.defineProperty;var Th=(i,t)=>{for(var e in t)A0(i,e,{get:t[e],enumerable:!0})};var Jn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},hi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Wf=0,su=1,Xf=2;var Gs=1,$f=2,Cr=3,vs=0,Nn=1,Si=2,Vs=0,Pr=1,ru=2,ou=3,au=4,qf=5;var Ws=100,Yf=101,Zf=102,Kf=103,Jf=104,jf=200,Qf=201,tp=202,ep=203,lu=204,cu=205,np=206,ip=207,sp=208,rp=209,op=210,ap=211,lp=212,cp=213,hp=214,hl=0,ul=1,dl=2,_r=3,fl=4,pl=5,ml=6,gl=7,hu=0,up=1,dp=2,wi=0,uu=1,du=2,fu=3,pu=4,mu=5,gu=6,qo=7;var _u=300,Xs=301,Ir=302,zl=303,Hl=304,_l=1e3,vi=1001,xl=1002,dn=1003,fp=1004;var Yo=1005;var Ln=1006,Gl=1007;var qi=1008;var Fn=1009,xu=1010,vu=1011,Lr=1012,Vl=1013,ui=1014,jn=1015,di=1016,Wl=1017,Xl=1018,$s=1020,yu=35902,Mu=35899,bu=1021,Su=1022,fi=1023,Gi=1026,Yi=1027,$l=1028,ql=1029,ys=1030,Yl=1031;var Zl=1033,Zo=33776,Ko=33777,Jo=33778,jo=33779,Kl=35840,Jl=35841,jl=35842,Ql=35843,tc=36196,ec=37492,nc=37496,ic=37488,sc=37489,Qo=37490,rc=37491,oc=37808,ac=37809,lc=37810,cc=37811,hc=37812,uc=37813,dc=37814,fc=37815,pc=37816,mc=37817,gc=37818,_c=37819,xc=37820,vc=37821,yc=36492,Mc=36494,bc=36495,Sc=36283,wc=36284,ta=36285,Ec=36286;var Mo=2300,vl=2301,ll=2302,qh=2303,Yh=2400,Zh=2401,Kh=2402;var pp=3200;var Tc=0,mp=1,Zi="",mn="srgb",bo="srgb-linear",So="linear",ve="srgb";var cl=7680;var gp=519,_p=512,xp=513,vp=514,wu=515,yp=516,Mp=517,Eu=518,Tu=519,bp=35044;var Au="300 es",Zn=2e3,xr=2001;function R0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function C0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function wo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Sp(){let i=wo("canvas");return i.style.display="block",i}var ff={},vr=null;function Ru(...i){let t="THREE."+i.shift();vr?vr("log",t,...i):console.log(t,...i)}function wp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Wt(...i){i=wp(i);let t="THREE."+i.shift();if(vr)vr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Xt(...i){i=wp(i);let t="THREE."+i.shift();if(vr)vr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function xo(...i){let t=i.join(" ");t in ff||(ff[t]=!0,Wt(...i))}function Ep(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Tp={[hl]:hl,[dl]:ml,[fl]:fl,[_r]:pl,[ul]:ul,[ml]:dl,[gl]:gl,[pl]:_r},ci=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],pf=1234567,vo=Math.PI/180,yr=180/Math.PI;function Dr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(yn[i&255]+yn[i>>8&255]+yn[i>>16&255]+yn[i>>24&255]+"-"+yn[t&255]+yn[t>>8&255]+"-"+yn[t>>16&15|64]+yn[t>>24&255]+"-"+yn[e&63|128]+yn[e>>8&255]+"-"+yn[e>>16&255]+yn[e>>24&255]+yn[n&255]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]).toLowerCase()}function ie(i,t,e){return Math.max(t,Math.min(e,i))}function Cu(i,t){return(i%t+t)%t}function P0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function I0(i,t,e){return i!==t?(e-i)/(t-i):0}function yo(i,t,e){return(1-e)*i+e*t}function L0(i,t,e,n){return yo(i,t,1-Math.exp(-e*n))}function D0(i,t=1){return t-Math.abs(Cu(i,t*2)-t)}function N0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function U0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function O0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function F0(i,t){return i+Math.random()*(t-i)}function B0(i){return i*(.5-Math.random())}function k0(i){i!==void 0&&(pf=i);let t=pf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function z0(i){return i*vo}function H0(i){return i*yr}function G0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function V0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Pu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function W0(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),d=r((t-n)/2),u=o((t-n)/2),f=r((n-t)/2),m=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*d,c*u,a*l);break;case"YZY":i.set(c*u,a*h,c*d,a*l);break;case"ZXZ":i.set(c*d,c*u,a*h,a*l);break;case"XZX":i.set(a*h,c*m,c*f,a*l);break;case"YXY":i.set(c*f,a*h,c*m,a*l);break;case"ZYZ":i.set(c*m,c*f,a*h,a*l);break;default:Wt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Iu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ap(i,t){if(t.constructor===Float32Array)return i;let e=Iu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Rp(i,t){if(t.constructor===Float32Array)return i;let e=Iu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Ki={DEG2RAD:vo,RAD2DEG:yr,generateUUID:Dr,clamp:ie,euclideanModulo:Cu,mapLinear:P0,inverseLerp:I0,lerp:yo,damp:L0,pingpong:D0,smoothstep:N0,smootherstep:U0,randInt:O0,randFloat:F0,randFloatSpread:B0,seededRandom:k0,degToRad:z0,radToDeg:H0,isPowerOfTwo:G0,ceilPowerOfTwo:V0,floorPowerOfTwo:Pu,setQuaternionFromProperEuler:W0,normalize:Rp,denormalize:Ap},Ot=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ne=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3],u=r[o+0],f=r[o+1],m=r[o+2],x=r[o+3];if(d!==x||c!==u||l!==f||h!==m){let g=c*u+l*f+h*m+d*x;g<0&&(u=-u,f=-f,m=-m,x=-x,g=-g);let p=1-a;if(g<.9995){let _=Math.acos(g),v=Math.sin(_);p=Math.sin(p*_)/v,a=Math.sin(a*_)/v,c=c*p+u*a,l=l*p+f*a,h=h*p+m*a,d=d*p+x*a}else{c=c*p+u*a,l=l*p+f*a,h=h*p+m*a,d=d*p+x*a;let _=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=_,l*=_,h*=_,d*=_}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[o],u=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+h*d+c*f-l*u,t[e+1]=c*m+h*u+l*d-a*f,t[e+2]=l*m+h*f+a*u-c*d,t[e+3]=h*m-a*d-c*u-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),d=a(r/2),u=c(n/2),f=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=u*h*d+l*f*m,this._y=l*f*d-u*h*m,this._z=l*h*m+u*f*d,this._w=l*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+l*f*m,this._y=l*f*d-u*h*m,this._z=l*h*m-u*f*d,this._w=l*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-l*f*m,this._y=l*f*d+u*h*m,this._z=l*h*m+u*f*d,this._w=l*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-l*f*m,this._y=l*f*d+u*h*m,this._z=l*h*m-u*f*d,this._w=l*h*d+u*f*m;break;case"YZX":this._x=u*h*d+l*f*m,this._y=l*f*d+u*h*m,this._z=l*h*m-u*f*d,this._w=l*h*d-u*f*m;break;case"XZY":this._x=u*h*d-l*f*m,this._y=l*f*d-u*h*m,this._z=l*h*m+u*f*d,this._w=l*h*d+u*f*m;break;default:Wt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(mf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(mf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+c*l+o*d-a*h,this.y=n+c*h+a*l-r*d,this.z=s+c*d+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ah.copy(this).projectOnVector(t),this.sub(Ah)}reflect(t){return this.sub(Ah.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ah=new F,mf=new Ne,Yt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],f=n[5],m=n[8],x=s[0],g=s[3],p=s[6],_=s[1],v=s[4],y=s[7],w=s[2],S=s[5],M=s[8];return r[0]=o*x+a*_+c*w,r[3]=o*g+a*v+c*S,r[6]=o*p+a*y+c*M,r[1]=l*x+h*_+d*w,r[4]=l*g+h*v+d*S,r[7]=l*p+h*y+d*M,r[2]=u*x+f*_+m*w,r[5]=u*g+f*v+m*S,r[8]=u*p+f*y+m*M,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=h*o-a*l,u=a*c-h*r,f=l*r-o*c,m=e*d+n*u+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=d*x,t[1]=(s*l-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=u*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return xo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Rh.makeScale(t,e)),this}rotate(t){return xo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Rh.makeRotation(-t)),this}translate(t,e){return xo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Rh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Rh=new Yt,gf=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_f=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function X0(){let i={enabled:!0,workingColorSpace:bo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ve&&(s.r=Hi(s.r),s.g=Hi(s.g),s.b=Hi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ve&&(s.r=gr(s.r),s.g=gr(s.g),s.b=gr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Zi?So:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[bo]:{primaries:t,whitePoint:n,transfer:So,toXYZ:gf,fromXYZ:_f,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:mn},outputColorSpaceConfig:{drawingBufferColorSpace:mn}},[mn]:{primaries:t,whitePoint:n,transfer:ve,toXYZ:gf,fromXYZ:_f,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:mn}}}),i}var ae=X0();function Hi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function gr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var nr,yl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{nr===void 0&&(nr=wo("canvas")),nr.width=t.width,nr.height=t.height;let s=nr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=nr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=wo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Hi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Hi(e[n]/255)*255):e[n]=Hi(e[n]);return{data:e,width:t.width,height:t.height}}else return Wt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},$0=0,Mr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$0++}),this.uuid=Dr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ch(s[o].image)):r.push(Ch(s[o]))}else r=Ch(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ch(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?yl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Wt("Texture: Unable to serialize Texture."),{})}var q0=0,Ph=new F,Dn=class i extends ci{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=vi,s=vi,r=Ln,o=qi,a=fi,c=Fn,l=i.DEFAULT_ANISOTROPY,h=Zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:q0++}),this.uuid=Dr(),this.name="",this.source=new Mr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ot(0,0),this.repeat=new Ot(1,1),this.center=new Ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ph).x}get height(){return this.source.getSize(Ph).y}get depth(){return this.source.getSize(Ph).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Wt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Wt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==_u)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case _l:t.x=t.x-Math.floor(t.x);break;case vi:t.x=t.x<0?0:1;break;case xl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case _l:t.y=t.y-Math.floor(t.y);break;case vi:t.y=t.y<0?0:1;break;case xl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Dn.DEFAULT_IMAGE=null;Dn.DEFAULT_MAPPING=_u;Dn.DEFAULT_ANISOTROPY=1;var Be=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(l+1)/2,y=(f+1)/2,w=(p+1)/2,S=(h+u)/4,M=(d+x)/4,b=(m+g)/4;return v>y&&v>w?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=S/n,r=M/n):y>w?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=S/s,r=b/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=M/r,s=b/r),this.set(n,s,r,e),this}let _=Math.sqrt((g-m)*(g-m)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(d-x)/_,this.z=(u-h)/_,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ml=class extends ci{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ln,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Be(0,0,t,e),this.scissorTest=!1,this.viewport=new Be(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Dn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ln,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Mr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gn=class extends Ml{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Eo=class extends Dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var bl=class extends Dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ne=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,c,l,h,d,u,f,m,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,d,u,f,m,x,g)}set(t,e,n,s,r,o,a,c,l,h,d,u,f,m,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ir.setFromMatrixColumn(t,0).length(),r=1/ir.setFromMatrixColumn(t,1).length(),o=1/ir.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*h,f=o*d,m=a*h,x=a*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=f+m*l,e[5]=u-x*l,e[9]=-a*c,e[2]=x-u*l,e[6]=m+f*l,e[10]=o*c}else if(t.order==="YXZ"){let u=c*h,f=c*d,m=l*h,x=l*d;e[0]=u+x*a,e[4]=m*a-f,e[8]=o*l,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-m,e[6]=x+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*h,f=c*d,m=l*h,x=l*d;e[0]=u-x*a,e[4]=-o*d,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*h,e[9]=x-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*h,f=o*d,m=a*h,x=a*d;e[0]=c*h,e[4]=m*l-f,e[8]=u*l+x,e[1]=c*d,e[5]=x*l+u,e[9]=f*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,f=o*l,m=a*c,x=a*l;e[0]=c*h,e[4]=x-u*d,e[8]=m*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*d+m,e[10]=u-x*d}else if(t.order==="XZY"){let u=o*c,f=o*l,m=a*c,x=a*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=u*d+x,e[5]=o*h,e[9]=f*d-m,e[2]=m*d-f,e[6]=a*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Y0,t,Z0)}lookAt(t,e,n){let s=this.elements;return zn.subVectors(t,e),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),os.crossVectors(n,zn),os.lengthSq()===0&&(Math.abs(n.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),os.crossVectors(n,zn)),os.normalize(),ka.crossVectors(zn,os),s[0]=os.x,s[4]=ka.x,s[8]=zn.x,s[1]=os.y,s[5]=ka.y,s[9]=zn.y,s[2]=os.z,s[6]=ka.z,s[10]=zn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],f=n[13],m=n[2],x=n[6],g=n[10],p=n[14],_=n[3],v=n[7],y=n[11],w=n[15],S=s[0],M=s[4],b=s[8],P=s[12],R=s[1],L=s[5],D=s[9],G=s[13],I=s[2],W=s[6],j=s[10],A=s[14],V=s[3],z=s[7],Z=s[11],J=s[15];return r[0]=o*S+a*R+c*I+l*V,r[4]=o*M+a*L+c*W+l*z,r[8]=o*b+a*D+c*j+l*Z,r[12]=o*P+a*G+c*A+l*J,r[1]=h*S+d*R+u*I+f*V,r[5]=h*M+d*L+u*W+f*z,r[9]=h*b+d*D+u*j+f*Z,r[13]=h*P+d*G+u*A+f*J,r[2]=m*S+x*R+g*I+p*V,r[6]=m*M+x*L+g*W+p*z,r[10]=m*b+x*D+g*j+p*Z,r[14]=m*P+x*G+g*A+p*J,r[3]=_*S+v*R+y*I+w*V,r[7]=_*M+v*L+y*W+w*z,r[11]=_*b+v*D+y*j+w*Z,r[15]=_*P+v*G+y*A+w*J,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],d=t[6],u=t[10],f=t[14],m=t[3],x=t[7],g=t[11],p=t[15],_=c*f-l*u,v=a*f-l*d,y=a*u-c*d,w=o*f-l*h,S=o*u-c*h,M=o*d-a*h;return e*(x*_-g*v+p*y)-n*(m*_-g*w+p*S)+s*(m*v-x*w+p*M)-r*(m*y-x*S+g*M)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],h=t[10];return e*(o*h-a*l)-n*(r*h-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=t[9],u=t[10],f=t[11],m=t[12],x=t[13],g=t[14],p=t[15],_=e*a-n*o,v=e*c-s*o,y=e*l-r*o,w=n*c-s*a,S=n*l-r*a,M=s*l-r*c,b=h*x-d*m,P=h*g-u*m,R=h*p-f*m,L=d*g-u*x,D=d*p-f*x,G=u*p-f*g,I=_*G-v*D+y*L+w*R-S*P+M*b;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/I;return t[0]=(a*G-c*D+l*L)*W,t[1]=(s*D-n*G-r*L)*W,t[2]=(x*M-g*S+p*w)*W,t[3]=(u*S-d*M-f*w)*W,t[4]=(c*R-o*G-l*P)*W,t[5]=(e*G-s*R+r*P)*W,t[6]=(g*y-m*M-p*v)*W,t[7]=(h*M-u*y+f*v)*W,t[8]=(o*D-a*R+l*b)*W,t[9]=(n*R-e*D-r*b)*W,t[10]=(m*S-x*y+p*_)*W,t[11]=(d*y-h*S-f*_)*W,t[12]=(a*P-o*L-c*b)*W,t[13]=(e*L-n*P+s*b)*W,t[14]=(x*v-m*w-g*_)*W,t[15]=(h*w-d*v+u*_)*W,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,d=a+a,u=r*l,f=r*h,m=r*d,x=o*h,g=o*d,p=a*d,_=c*l,v=c*h,y=c*d,w=n.x,S=n.y,M=n.z;return s[0]=(1-(x+p))*w,s[1]=(f+y)*w,s[2]=(m-v)*w,s[3]=0,s[4]=(f-y)*S,s[5]=(1-(u+p))*S,s[6]=(g+_)*S,s[7]=0,s[8]=(m+v)*M,s[9]=(g-_)*M,s[10]=(1-(u+x))*M,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=ir.set(s[0],s[1],s[2]).length(),a=ir.set(s[4],s[5],s[6]).length(),c=ir.set(s[8],s[9],s[10]).length();r<0&&(o=-o),oi.copy(this);let l=1/o,h=1/a,d=1/c;return oi.elements[0]*=l,oi.elements[1]*=l,oi.elements[2]*=l,oi.elements[4]*=h,oi.elements[5]*=h,oi.elements[6]*=h,oi.elements[8]*=d,oi.elements[9]*=d,oi.elements[10]*=d,e.setFromRotationMatrix(oi),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,s,r,o,a=Zn,c=!1){let l=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),m,x;if(c)m=r/(o-r),x=o*r/(o-r);else if(a===Zn)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===xr)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Zn,c=!1){let l=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),m,x;if(c)m=1/(o-r),x=o/(o-r);else if(a===Zn)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===xr)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ir=new F,oi=new ne,Y0=new F(0,0,0),Z0=new F(1,1,1),os=new F,ka=new F,zn=new F,xf=new ne,vf=new Ne,Vi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ie(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ie(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ie(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Wt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return xf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(xf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return vf.setFromEuler(this),this.setFromQuaternion(vf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vi.DEFAULT_ORDER="XYZ";var br=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},K0=0,yf=new F,sr=new Ne,Oi=new ne,za=new F,ho=new F,J0=new F,j0=new Ne,Mf=new F(1,0,0),bf=new F(0,1,0),Sf=new F(0,0,1),wf={type:"added"},Q0={type:"removed"},rr={type:"childadded",child:null},Ih={type:"childremoved",child:null},bn=class i extends ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:K0++}),this.uuid=Dr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new F,e=new Vi,n=new Ne,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ne},normalMatrix:{value:new Yt}}),this.matrix=new ne,this.matrixWorld=new ne,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new br,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return sr.setFromAxisAngle(t,e),this.quaternion.multiply(sr),this}rotateOnWorldAxis(t,e){return sr.setFromAxisAngle(t,e),this.quaternion.premultiply(sr),this}rotateX(t){return this.rotateOnAxis(Mf,t)}rotateY(t){return this.rotateOnAxis(bf,t)}rotateZ(t){return this.rotateOnAxis(Sf,t)}translateOnAxis(t,e){return yf.copy(t).applyQuaternion(this.quaternion),this.position.add(yf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Mf,t)}translateY(t){return this.translateOnAxis(bf,t)}translateZ(t){return this.translateOnAxis(Sf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Oi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?za.copy(t):za.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ho.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oi.lookAt(ho,za,this.up):Oi.lookAt(za,ho,this.up),this.quaternion.setFromRotationMatrix(Oi),s&&(Oi.extractRotation(s.matrixWorld),sr.setFromRotationMatrix(Oi),this.quaternion.premultiply(sr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Xt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(wf),rr.child=t,this.dispatchEvent(rr),rr.child=null):Xt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Q0),Ih.child=t,this.dispatchEvent(Ih),Ih.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Oi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Oi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Oi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(wf),rr.child=t,this.dispatchEvent(rr),rr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ho,t,J0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ho,j0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};bn.DEFAULT_UP=new F(0,1,0);bn.DEFAULT_MATRIX_AUTO_UPDATE=!0;bn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var In=class extends bn{constructor(){super(),this.isGroup=!0,this.type="Group"}},t_={type:"move"},Sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new In,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new In,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new In,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;l.inputState.pinching&&u>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(t_)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new In;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Cp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},as={h:0,s:0,l:0},Ha={h:0,s:0,l:0};function Lh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Pt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=mn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,ae.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ae.workingColorSpace){if(t=Cu(t,1),e=ie(e,0,1),n=ie(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Lh(o,r,t+1/3),this.g=Lh(o,r,t),this.b=Lh(o,r,t-1/3)}return ae.colorSpaceToWorking(this,s),this}setStyle(t,e=mn){function n(r){r!==void 0&&parseFloat(r)<1&&Wt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Wt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Wt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=mn){let n=Cp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Wt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Hi(t.r),this.g=Hi(t.g),this.b=Hi(t.b),this}copyLinearToSRGB(t){return this.r=gr(t.r),this.g=gr(t.g),this.b=gr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=mn){return ae.workingToColorSpace(Mn.copy(this),t),Math.round(ie(Mn.r*255,0,255))*65536+Math.round(ie(Mn.g*255,0,255))*256+Math.round(ie(Mn.b*255,0,255))}getHexString(t=mn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.workingToColorSpace(Mn.copy(this),e);let n=Mn.r,s=Mn.g,r=Mn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ae.workingColorSpace){return ae.workingToColorSpace(Mn.copy(this),e),t.r=Mn.r,t.g=Mn.g,t.b=Mn.b,t}getStyle(t=mn){ae.workingToColorSpace(Mn.copy(this),t);let e=Mn.r,n=Mn.g,s=Mn.b;return t!==mn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(as),this.setHSL(as.h+t,as.s+e,as.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(as),t.getHSL(Ha);let n=yo(as.h,Ha.h,e),s=yo(as.s,Ha.s,e),r=yo(as.l,Ha.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mn=new Pt;Pt.NAMES=Cp;var To=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Pt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ao=class extends bn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vi,this.environmentIntensity=1,this.environmentRotation=new Vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ai=new F,Fi=new F,Dh=new F,Bi=new F,or=new F,ar=new F,Ef=new F,Nh=new F,Uh=new F,Oh=new F,Fh=new Be,Bh=new Be,kh=new Be,us=class i{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ai.subVectors(t,e),s.cross(ai);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ai.subVectors(s,e),Fi.subVectors(n,e),Dh.subVectors(t,e);let o=ai.dot(ai),a=ai.dot(Fi),c=ai.dot(Dh),l=Fi.dot(Fi),h=Fi.dot(Dh),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(l*c-a*h)*u,m=(o*h-a*c)*u;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Bi)===null?!1:Bi.x>=0&&Bi.y>=0&&Bi.x+Bi.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Bi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Bi.x),c.addScaledVector(o,Bi.y),c.addScaledVector(a,Bi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Fh.setScalar(0),Bh.setScalar(0),kh.setScalar(0),Fh.fromBufferAttribute(t,e),Bh.fromBufferAttribute(t,n),kh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Fh,r.x),o.addScaledVector(Bh,r.y),o.addScaledVector(kh,r.z),o}static isFrontFacing(t,e,n,s){return ai.subVectors(n,e),Fi.subVectors(t,e),ai.cross(Fi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ai.subVectors(this.c,this.b),Fi.subVectors(this.a,this.b),ai.cross(Fi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;or.subVectors(s,n),ar.subVectors(r,n),Nh.subVectors(t,n);let c=or.dot(Nh),l=ar.dot(Nh);if(c<=0&&l<=0)return e.copy(n);Uh.subVectors(t,s);let h=or.dot(Uh),d=ar.dot(Uh);if(h>=0&&d<=h)return e.copy(s);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),e.copy(n).addScaledVector(or,o);Oh.subVectors(t,r);let f=or.dot(Oh),m=ar.dot(Oh);if(m>=0&&f<=m)return e.copy(r);let x=f*l-c*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(n).addScaledVector(ar,a);let g=h*m-f*d;if(g<=0&&d-h>=0&&f-m>=0)return Ef.subVectors(r,s),a=(d-h)/(d-h+(f-m)),e.copy(s).addScaledVector(Ef,a);let p=1/(g+x+u);return o=x*p,a=u*p,e.copy(n).addScaledVector(or,o).addScaledVector(ar,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},yi=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(li.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(li.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=li.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,li):li.fromBufferAttribute(r,o),li.applyMatrix4(t.matrixWorld),this.expandByPoint(li);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ga.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ga.copy(n.boundingBox)),Ga.applyMatrix4(t.matrixWorld),this.union(Ga)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,li),li.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(uo),Va.subVectors(this.max,uo),lr.subVectors(t.a,uo),cr.subVectors(t.b,uo),hr.subVectors(t.c,uo),ls.subVectors(cr,lr),cs.subVectors(hr,cr),Ns.subVectors(lr,hr);let e=[0,-ls.z,ls.y,0,-cs.z,cs.y,0,-Ns.z,Ns.y,ls.z,0,-ls.x,cs.z,0,-cs.x,Ns.z,0,-Ns.x,-ls.y,ls.x,0,-cs.y,cs.x,0,-Ns.y,Ns.x,0];return!zh(e,lr,cr,hr,Va)||(e=[1,0,0,0,1,0,0,0,1],!zh(e,lr,cr,hr,Va))?!1:(Wa.crossVectors(ls,cs),e=[Wa.x,Wa.y,Wa.z],zh(e,lr,cr,hr,Va))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,li).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(li).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ki),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ki=[new F,new F,new F,new F,new F,new F,new F,new F],li=new F,Ga=new yi,lr=new F,cr=new F,hr=new F,ls=new F,cs=new F,Ns=new F,uo=new F,Va=new F,Wa=new F,Us=new F;function zh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Us.fromArray(i,r);let a=s.x*Math.abs(Us.x)+s.y*Math.abs(Us.y)+s.z*Math.abs(Us.z),c=t.dot(Us),l=e.dot(Us),h=n.dot(Us);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Ze=new F,Xa=new Ot,e_=0,gn=class extends ci{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:e_++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=bp,this.updateRanges=[],this.gpuType=jn,this.version=0,this._normalizationScale=t!==void 0?Iu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Xa.fromBufferAttribute(this,e),Xa.applyMatrix3(t),this.setXY(e,Xa.x,Xa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix3(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ap(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Rp(t,this.array)}};var Ro=class extends gn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Co=class extends gn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var se=class extends gn{constructor(t,e,n){super(new Float32Array(t),e,n)}},n_=new yi,fo=new F,Hh=new F,ds=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):n_.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;fo.subVectors(t,this.center);let e=fo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(fo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Hh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(fo.copy(t.center).add(Hh)),this.expandByPoint(fo.copy(t.center).sub(Hh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},i_=0,Yn=new ne,Gh=new bn,ur=new F,Hn=new yi,po=new yi,un=new F,en=class i extends ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:i_++}),this.uuid=Dr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(R0(t)?Co:Ro)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Yt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Yn.makeRotationFromQuaternion(t),this.applyMatrix4(Yn),this}rotateX(t){return Yn.makeRotationX(t),this.applyMatrix4(Yn),this}rotateY(t){return Yn.makeRotationY(t),this.applyMatrix4(Yn),this}rotateZ(t){return Yn.makeRotationZ(t),this.applyMatrix4(Yn),this}translate(t,e,n){return Yn.makeTranslation(t,e,n),this.applyMatrix4(Yn),this}scale(t,e,n){return Yn.makeScale(t,e,n),this.applyMatrix4(Yn),this}lookAt(t){return Gh.lookAt(t),Gh.updateMatrix(),this.applyMatrix4(Gh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ur).negate(),this.translate(ur.x,ur.y,ur.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new se(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Wt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Hn.setFromBufferAttribute(r),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,Hn.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ds);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(Hn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];po.setFromBufferAttribute(a),this.morphTargetsRelative?(un.addVectors(Hn.min,po.min),Hn.expandByPoint(un),un.addVectors(Hn.max,po.max),Hn.expandByPoint(un)):(Hn.expandByPoint(po.min),Hn.expandByPoint(po.max))}Hn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)un.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(un));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)un.fromBufferAttribute(a,l),c&&(ur.fromBufferAttribute(t,l),un.add(ur)),s=Math.max(s,n.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Xt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Xt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new gn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let P=0;P<n.count;P++)a[P]=new F,c[P]=new F;let h=new F,d=new F,u=new F,f=new Ot,m=new Ot,x=new Ot,g=new F,p=new F;function _(P,R,L){l[P]=l[R]=l[L]=1,h.fromBufferAttribute(n,P),d.fromBufferAttribute(n,R),u.fromBufferAttribute(n,L),f.fromBufferAttribute(r,P),m.fromBufferAttribute(r,R),x.fromBufferAttribute(r,L),d.sub(h),u.sub(h),m.sub(f),x.sub(f);let D=1/(m.x*x.y-x.x*m.y);isFinite(D)&&(g.copy(d).multiplyScalar(x.y).addScaledVector(u,-m.y).multiplyScalar(D),p.copy(u).multiplyScalar(m.x).addScaledVector(d,-x.x).multiplyScalar(D),a[P].add(g),a[R].add(g),a[L].add(g),c[P].add(p),c[R].add(p),c[L].add(p))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let P=0,R=v.length;P<R;++P){let L=v[P],D=L.start,G=L.count;for(let I=D,W=D+G;I<W;I+=3)_(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let y=new F,w=new F,S=new F,M=new F;function b(P){S.fromBufferAttribute(s,P),M.copy(S);let R=a[P];y.copy(R),y.sub(S.multiplyScalar(S.dot(R))).normalize(),w.crossVectors(M,R);let D=w.dot(c[P])<0?-1:1;o.setXYZW(P,y.x,y.y,y.z,D)}for(let P=0,R=n.count;P<R;++P)l[P]&&b(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new gn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new F,r=new F,o=new F,a=new F,c=new F,l=new F,h=new F,d=new F;if(t)for(let u=0,f=t.count;u<f;u+=3){let m=t.getX(u+0),x=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)un.fromBufferAttribute(t,e),un.normalize(),t.setXYZ(e,un.x,un.y,un.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,d=a.normalized,u=new l.constructor(c.length*h),f=0,m=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*h;for(let p=0;p<h;p++)u[m++]=l[f++]}return new gn(u,h,d)}if(this.index===null)return Wt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,d=l.length;h<d;h++){let u=l[h],f=t(u,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let f=l[d];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],d=r[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Vh=new F,s_=new F,r_=new Yt,Cn=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Vh.subVectors(n,e).cross(s_.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Vh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||r_.getNormalMatrix(t),s=this.coplanarPoint(Vh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},o_=0,fs=class extends ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:o_++}),this.uuid=Dr(),this.name="",this.type="Material",this.blending=Pr,this.side=vs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lu,this.blendDst=cu,this.blendEquation=Ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pt(0,0,0),this.blendAlpha=0,this.depthFunc=_r,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cl,this.stencilZFail=cl,this.stencilZPass=cl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Wt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Wt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Pt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Cn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ot().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ot().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var zi=new F,Wh=new F,$a=new F,qa=new F,Bs=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,zi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=zi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(zi.copy(this.origin).addScaledVector(this.direction,e),zi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Wh.copy(t).add(e).multiplyScalar(.5),$a.copy(e).sub(t).normalize(),qa.copy(this.origin).sub(Wh);let r=t.distanceTo(e)*.5,o=-this.direction.dot($a),a=qa.dot(this.direction),c=-qa.dot($a),l=qa.lengthSq(),h=Math.abs(1-o*o),d,u,f,m;if(h>0)if(d=o*c-a,u=o*a-c,m=r*h,d>=0)if(u>=-m)if(u<=m){let x=1/h;d*=x,u*=x,f=d*(d+o*u+2*a)+u*(o*d+u+2*c)+l}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u<=-m?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l):u<=m?(d=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Wh).addScaledVector($a,u),f}intersectSphere(t,e){if(t.radius<0)return null;zi.subVectors(t.center,this.origin);let n=zi.dot(this.direction),s=zi.dot(zi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,zi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,d=t.x-o.x,u=t.y-o.y,f=t.z-o.z,m=e.x-o.x,x=e.y-o.y,g=e.z-o.z,p=n.x-o.x,_=n.y-o.y,v=n.z-o.z,y=Math.abs(c),w=Math.abs(l),S=Math.abs(h),M,b,P,R,L,D,G,I,W,j,A,V;if(y>=w&&y>=S?(P=c,D=d,W=m,V=p,c>=0?(M=l,b=h,R=u,L=f,G=x,I=g,j=_,A=v):(M=h,b=l,R=f,L=u,G=g,I=x,j=v,A=_)):w>=S?(P=l,D=u,W=x,V=_,l>=0?(M=h,b=c,R=f,L=d,G=g,I=m,j=v,A=p):(M=c,b=h,R=d,L=f,G=m,I=g,j=p,A=v)):(P=h,D=f,W=g,V=v,h>=0?(M=c,b=l,R=d,L=u,G=m,I=x,j=p,A=_):(M=l,b=c,R=u,L=d,G=x,I=m,j=_,A=p)),P===0)return null;let z=M/P,Z=b/P,J=1/P,lt=R-z*D,Tt=L-Z*D,H=G-z*W,rt=I-Z*W,Y=j-z*V,ht=A-Z*V,U=Y*rt-ht*H,tt=lt*ht-Tt*Y,ct=H*Tt-rt*lt;if(s){if(U<0||tt<0||ct<0)return null}else if((U<0||tt<0||ct<0)&&(U>0||tt>0||ct>0))return null;let K=U+tt+ct;if(K===0)return null;let at=J*(U*D+tt*W+ct*V);return(K>0?at<0:at>0)?null:this.at(at/K,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Mi=class extends fs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vi,this.combine=hu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Tf=new ne,Os=new Bs,Ya=new ds,Af=new F,Za=new F,Ka=new F,Ja=new F,Xh=new F,ja=new F,Rf=new F,Qa=new F,ue=class extends bn{constructor(t=new en,e=new Mi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ja.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],d=r[c];h!==0&&(Xh.fromBufferAttribute(d,t),o?ja.addScaledVector(Xh,h):ja.addScaledVector(Xh.sub(e),h))}e.add(ja)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ya.copy(n.boundingSphere),Ya.applyMatrix4(r),Os.copy(t.ray).recast(t.near),!(Ya.containsPoint(Os.origin)===!1&&(Os.intersectSphere(Ya,Af)===null||Os.origin.distanceToSquared(Af)>(t.far-t.near)**2))&&(Tf.copy(r).invert(),Os.copy(t.ray).applyMatrix4(Tf),!(n.boundingBox!==null&&Os.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Os)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=u.length;m<x;m++){let g=u[m],p=o[g.materialIndex],_=Math.max(g.start,f.start),v=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let y=_,w=v;y<w;y+=3){let S=a.getX(y),M=a.getX(y+1),b=a.getX(y+2);s=tl(this,p,t,n,l,h,d,S,M,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let _=a.getX(g),v=a.getX(g+1),y=a.getX(g+2);s=tl(this,o,t,n,l,h,d,_,v,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,x=u.length;m<x;m++){let g=u[m],p=o[g.materialIndex],_=Math.max(g.start,f.start),v=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let y=_,w=v;y<w;y+=3){let S=y,M=y+1,b=y+2;s=tl(this,p,t,n,l,h,d,S,M,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let _=g,v=g+1,y=g+2;s=tl(this,o,t,n,l,h,d,_,v,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function a_(i,t,e,n,s,r,o,a){let c;if(t.side===Nn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===vs,a),c===null)return null;Qa.copy(a),Qa.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Qa);return l<e.near||l>e.far?null:{distance:l,point:Qa.clone(),object:i}}function tl(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Za),i.getVertexPosition(c,Ka),i.getVertexPosition(l,Ja);let h=a_(i,t,e,n,Za,Ka,Ja,Rf);if(h){let d=new F;us.getBarycoord(Rf,Za,Ka,Ja,d),s&&(h.uv=us.getInterpolatedAttribute(s,a,c,l,d,new Ot)),r&&(h.uv1=us.getInterpolatedAttribute(r,a,c,l,d,new Ot)),o&&(h.normal=us.getInterpolatedAttribute(o,a,c,l,d,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new F,materialIndex:0};us.getNormal(Za,Ka,Ja,u.normal),h.face=u,h.barycoord=d}return h}var Po=class extends Dn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=dn,h=dn,d,u){super(null,o,a,c,l,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Io=class extends gn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},dr=new ne,Cf=new ne,el=[],Pf=new yi,l_=new ne,mo=new ue,go=new ds,On=class extends ue{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Io(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,l_)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new yi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,dr),Pf.copy(t.boundingBox).applyMatrix4(dr),this.boundingBox.union(Pf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ds),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,dr),go.copy(t.boundingSphere).applyMatrix4(dr),this.boundingSphere.union(go)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(mo.geometry=this.geometry,mo.material=this.material,mo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),go.copy(this.boundingSphere),go.applyMatrix4(n),t.ray.intersectsSphere(go)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,dr),Cf.multiplyMatrices(n,dr),mo.matrixWorld=Cf,mo.raycast(t,el);for(let o=0,a=el.length;o<a;o++){let c=el[o];c.instanceId=r,c.object=this,e.push(c)}el.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Io(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Po(new Float32Array(s*this.count),s,this.count,$l,jn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Fs=new ds,c_=new Ot(.5,.5),nl=new F,ps=class{constructor(t=new Cn,e=new Cn,n=new Cn,s=new Cn,r=new Cn,o=new Cn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Zn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],d=r[5],u=r[6],f=r[7],m=r[8],x=r[9],g=r[10],p=r[11],_=r[12],v=r[13],y=r[14],w=r[15];if(s[0].setComponents(l-o,f-h,p-m,w-_).normalize(),s[1].setComponents(l+o,f+h,p+m,w+_).normalize(),s[2].setComponents(l+a,f+d,p+x,w+v).normalize(),s[3].setComponents(l-a,f-d,p-x,w-v).normalize(),n)s[4].setComponents(c,u,g,y).normalize(),s[5].setComponents(l-c,f-u,p-g,w-y).normalize();else if(s[4].setComponents(l-c,f-u,p-g,w-y).normalize(),e===Zn)s[5].setComponents(l+c,f+u,p+g,w+y).normalize();else if(e===xr)s[5].setComponents(c,u,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Fs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Fs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Fs)}intersectsSprite(t){Fs.center.set(0,0,0);let e=c_.distanceTo(t.center);return Fs.radius=.7071067811865476+e,Fs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Fs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(nl.x=s.normal.x>0?t.max.x:t.min.x,nl.y=s.normal.y>0?t.max.y:t.min.y,nl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(nl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},If=new ne,Sl=class i{constructor(){this.coordinateSystem=Zn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];If.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ps),n[s].setFromProjectionMatrix(If,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ps),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Lo=class extends Dn{constructor(t=[],e=Xs,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ks=class extends Dn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Wi=class extends Dn{constructor(t,e,n=ui,s,r,o,a=dn,c=dn,l,h=Gi,d=1){if(h!==Gi&&h!==Yi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Mr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Do=class extends Wi{constructor(t,e=ui,n=Xs,s,r,o=dn,a=dn,c,l=Gi){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},No=class extends Dn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},wr=class i extends en{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],d=[],u=0,f=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new se(l,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(d,2));function m(x,g,p,_,v,y,w,S,M,b,P){let R=y/M,L=w/b,D=y/2,G=w/2,I=S/2,W=M+1,j=b+1,A=0,V=0,z=new F;for(let Z=0;Z<j;Z++){let J=Z*L-G;for(let lt=0;lt<W;lt++){let Tt=lt*R-D;z[x]=Tt*_,z[g]=J*v,z[p]=I,l.push(z.x,z.y,z.z),z[x]=0,z[g]=0,z[p]=S>0?1:-1,h.push(z.x,z.y,z.z),d.push(lt/M),d.push(1-Z/b),A+=1}}for(let Z=0;Z<b;Z++)for(let J=0;J<M;J++){let lt=u+J+W*Z,Tt=u+J+W*(Z+1),H=u+(J+1)+W*(Z+1),rt=u+(J+1)+W*Z;c.push(lt,Tt,rt),c.push(Tt,H,rt),V+=6}a.addGroup(f,V,P),f+=V,u+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Xi=class i extends en{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new F,h=new Ot;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=n+d/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,c.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new se(o,3)),this.setAttribute("normal",new se(a,3)),this.setAttribute("uv",new se(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Er=class i extends en{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],m=0,x=[],g=n/2,p=0;_(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new se(d,3)),this.setAttribute("normal",new se(u,3)),this.setAttribute("uv",new se(f,2));function _(){let y=new F,w=new F,S=0,M=(e-t)/n;for(let b=0;b<=r;b++){let P=[],R=b/r,L=R*(e-t)+t;for(let D=0;D<=s;D++){let G=D/s,I=G*c+a,W=Math.sin(I),j=Math.cos(I);w.x=L*W,w.y=-R*n+g,w.z=L*j,d.push(w.x,w.y,w.z),y.set(W,M,j).normalize(),u.push(y.x,y.y,y.z),f.push(G,1-R),P.push(m++)}x.push(P)}for(let b=0;b<s;b++)for(let P=0;P<r;P++){let R=x[P][b],L=x[P+1][b],D=x[P+1][b+1],G=x[P][b+1];(t>0||P!==0)&&(h.push(R,L,G),S+=3),(e>0||P!==r-1)&&(h.push(L,D,G),S+=3)}l.addGroup(p,S,0),p+=S}function v(y){let w=m,S=new Ot,M=new F,b=0,P=y===!0?t:e,R=y===!0?1:-1;for(let D=1;D<=s;D++)d.push(0,g*R,0),u.push(0,R,0),f.push(.5,.5),m++;let L=m;for(let D=0;D<=s;D++){let I=D/s*c+a,W=Math.cos(I),j=Math.sin(I);M.x=P*j,M.y=g*R,M.z=P*W,d.push(M.x,M.y,M.z),u.push(0,R,0),S.x=W*.5+.5,S.y=j*.5*R+.5,f.push(S.x,S.y),m++}for(let D=0;D<s;D++){let G=w+D,I=L+D;y===!0?h.push(I,I+1,G):h.push(I+1,I,G),b+=3}l.addGroup(p,b,y===!0?1:2),p+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},$i=class i extends Er{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},wl=class i extends en{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new se(r,3)),this.setAttribute("normal",new se(r.slice(),3)),this.setAttribute("uv",new se(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let v=new F,y=new F,w=new F;for(let S=0;S<e.length;S+=3)f(e[S+0],v),f(e[S+1],y),f(e[S+2],w),c(v,y,w,_)}function c(_,v,y,w){let S=w+1,M=[];for(let b=0;b<=S;b++){M[b]=[];let P=_.clone().lerp(y,b/S),R=v.clone().lerp(y,b/S),L=S-b;for(let D=0;D<=L;D++)D===0&&b===S?M[b][D]=P:M[b][D]=P.clone().lerp(R,D/L)}for(let b=0;b<S;b++)for(let P=0;P<2*(S-b)-1;P++){let R=Math.floor(P/2);P%2===0?(u(M[b][R+1]),u(M[b+1][R]),u(M[b][R])):(u(M[b][R+1]),u(M[b+1][R+1]),u(M[b+1][R]))}}function l(_){let v=new F;for(let y=0;y<r.length;y+=3)v.x=r[y+0],v.y=r[y+1],v.z=r[y+2],v.normalize().multiplyScalar(_),r[y+0]=v.x,r[y+1]=v.y,r[y+2]=v.z}function h(){let _=new F;for(let v=0;v<r.length;v+=3){_.x=r[v+0],_.y=r[v+1],_.z=r[v+2];let y=g(_)/2/Math.PI+.5,w=p(_)/Math.PI+.5;o.push(y,1-w)}m(),d()}function d(){for(let _=0;_<o.length;_+=6){let v=o[_+0],y=o[_+2],w=o[_+4],S=Math.max(v,y,w),M=Math.min(v,y,w);S>.9&&M<.1&&(v<.2&&(o[_+0]+=1),y<.2&&(o[_+2]+=1),w<.2&&(o[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function f(_,v){let y=_*3;v.x=t[y+0],v.y=t[y+1],v.z=t[y+2]}function m(){let _=new F,v=new F,y=new F,w=new F,S=new Ot,M=new Ot,b=new Ot;for(let P=0,R=0;P<r.length;P+=9,R+=6){_.set(r[P+0],r[P+1],r[P+2]),v.set(r[P+3],r[P+4],r[P+5]),y.set(r[P+6],r[P+7],r[P+8]),S.set(o[R+0],o[R+1]),M.set(o[R+2],o[R+3]),b.set(o[R+4],o[R+5]),w.copy(_).add(v).add(y).divideScalar(3);let L=g(w);x(S,R+0,_,L),x(M,R+2,v,L),x(b,R+4,y,L)}}function x(_,v,y,w){w<0&&_.x===1&&(o[v]=_.x-1),y.x===0&&y.z===0&&(o[v]=w/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};function h_(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Pp(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=m_(i,t,r,e)),i.length>80*e){a=i[0],c=i[1];let h=a,d=c;for(let u=e;u<s;u+=e){let f=i[u],m=i[u+1];f<a&&(a=f),m<c&&(c=m),f>h&&(h=f),m>d&&(d=m)}l=Math.max(h-a,d-c),l=l!==0?32767/l:0}return Uo(r,o,e,a,c,l,0),o}function Pp(i,t,e,n,s){let r;if(s===T_(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Lf(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Lf(o/n|0,i[o],i[o+1],r);return r&&Tr(r,r.next)&&(Fo(r),r=r.next),r}function zs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Tr(e,e.next)||ze(e.prev,e,e.next)===0)){if(Fo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Uo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&y_(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?d_(i,n,s,r):u_(i)){t.push(c.i,i.i,l.i),Fo(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=f_(zs(i),t),Uo(i,t,e,n,s,r,2)):o===2&&p_(i,t,e,n,s,r):Uo(zs(i),t,e,n,s,r,1);break}}}function u_(i){let t=i.prev,e=i,n=i.next;if(ze(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(s,r,o),d=Math.min(a,c,l),u=Math.max(s,r,o),f=Math.max(a,c,l),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=u&&m.y>=d&&m.y<=f&&_o(s,a,r,c,o,l,m.x,m.y)&&ze(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function d_(i,t,e,n){let s=i.prev,r=i,o=i.next;if(ze(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,d=r.y,u=o.y,f=Math.min(a,c,l),m=Math.min(h,d,u),x=Math.max(a,c,l),g=Math.max(h,d,u),p=Jh(f,m,t,e,n),_=Jh(x,g,t,e,n),v=i.prevZ,y=i.nextZ;for(;v&&v.z>=p&&y&&y.z<=_;){if(v.x>=f&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&_o(a,h,c,d,l,u,v.x,v.y)&&ze(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&_o(a,h,c,d,l,u,y.x,y.y)&&ze(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=p;){if(v.x>=f&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&_o(a,h,c,d,l,u,v.x,v.y)&&ze(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&_o(a,h,c,d,l,u,y.x,y.y)&&ze(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function f_(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Tr(n,s)&&Lp(n,e,e.next,s)&&Oo(n,s)&&Oo(s,n)&&(t.push(n.i,e.i,s.i),Fo(e),Fo(e.next),e=i=s),e=e.next}while(e!==i);return zs(e)}function p_(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&S_(o,a)){let c=Dp(o,a);o=zs(o,o.next),c=zs(c,c.next),Uo(o,t,e,n,s,r,0),Uo(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function m_(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=Pp(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(b_(l))}s.sort(g_);for(let r=0;r<s.length;r++)e=__(s[r],e);return e}function g_(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function __(i,t){let e=x_(i,t);if(!e)return t;let n=Dp(e,i);return zs(n,n.next),zs(e,e.next)}function x_(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Tr(i,e))return e;do{if(Tr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Ip(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);Oo(e,i)&&(d<h||d===h&&(e.x>o.x||e.x===o.x&&v_(o,e)))&&(o=e,h=d)}e=e.next}while(e!==a);return o}function v_(i,t){return ze(i.prev,i,t.prev)<0&&ze(t.next,i,i.next)<0}function y_(i,t,e,n){let s=i;do s.z===0&&(s.z=Jh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,M_(s)}function M_(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Jh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function b_(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ip(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function _o(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Ip(i,t,e,n,s,r,o,a)}function S_(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!w_(i,t)&&(Oo(i,t)&&Oo(t,i)&&E_(i,t)&&(ze(i.prev,i,t.prev)||ze(i,t.prev,t))||Tr(i,t)&&ze(i.prev,i,i.next)>0&&ze(t.prev,t,t.next)>0)}function ze(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Tr(i,t){return i.x===t.x&&i.y===t.y}function Lp(i,t,e,n){let s=sl(ze(i,t,e)),r=sl(ze(i,t,n)),o=sl(ze(e,n,i)),a=sl(ze(e,n,t));return!!(s!==r&&o!==a||s===0&&il(i,e,t)||r===0&&il(i,n,t)||o===0&&il(e,i,n)||a===0&&il(e,t,n))}function il(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function sl(i){return i>0?1:i<0?-1:0}function w_(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Lp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Oo(i,t){return ze(i.prev,i,i.next)<0?ze(i,t,i.next)>=0&&ze(i,i.prev,t)>=0:ze(i,t,i.prev)<0||ze(i,i.next,t)<0}function E_(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Dp(i,t){let e=jh(i.i,i.x,i.y),n=jh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Lf(i,t,e,n){let s=jh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Fo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function jh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function T_(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Qh=class{static triangulate(t,e,n=2){return h_(t,e,n)}},bi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Df(t),Nf(n,t);let o=t.length;e.forEach(Df);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Nf(n,e[c]);let a=Qh.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Df(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Nf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Bo=class i extends wl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var ms=class i extends en{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,d=t/a,u=e/c,f=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let _=p*u-o;for(let v=0;v<l;v++){let y=v*d-r;m.push(y,-_,0),x.push(0,0,1),g.push(v/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<a;_++){let v=_+l*p,y=_+l*(p+1),w=_+1+l*(p+1),S=_+1+l*p;f.push(v,y,S),f.push(y,w,S)}this.setIndex(f),this.setAttribute("position",new se(m,3)),this.setAttribute("normal",new se(x,3)),this.setAttribute("uv",new se(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ko=class i extends en{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],d=new F,u=new F,f=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let _=[],v=p/n,y=o+v*a,w=t*Math.cos(y),S=Math.sqrt(t*t-w*w),M=0;p===0&&o===0?M=.5/e:p===n&&c===Math.PI&&(M=-.5/e);for(let b=0;b<=e;b++){let P=b/e,R=s+P*r;d.x=-S*Math.cos(R),d.y=w,d.z=S*Math.sin(R),m.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),g.push(P+M,1-v),_.push(l++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<e;_++){let v=h[p][_+1],y=h[p][_],w=h[p+1][_],S=h[p+1][_+1];(p!==0||o>0)&&f.push(v,y,S),(p!==n-1||c<Math.PI)&&f.push(y,w,S)}this.setIndex(f),this.setAttribute("position",new se(m,3)),this.setAttribute("normal",new se(x,3)),this.setAttribute("uv",new se(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function qs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Uf(s))s.isRenderTargetTexture?(Wt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Uf(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Sn(i){let t={};for(let e=0;e<i.length;e++){let n=qs(i[e]);for(let s in n)t[s]=n[s]}return t}function Uf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function A_(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Lu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}var Np={clone:qs,merge:Sn},R_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,C_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Kn=class extends fs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=R_,this.fragmentShader=C_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=qs(t.uniforms),this.uniformsGroups=A_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Pt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ot().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Be().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Yt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ne().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},El=class extends Kn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},pe=class extends fs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tc,this.normalScale=new Ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Tl=class extends fs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Al=class extends fs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function fr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function rl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var gs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Rl=class extends gs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yh,endingEnd:Yh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Zh:r=t,a=2*e-n;break;case Kh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Zh:o=t,c=2*n-e;break;case Kh:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(n-e)/(s-e),x=m*m,g=x*m,p=-u*g+2*u*x-u*m,_=(1+u)*g+(-1.5-2*u)*x+(-.5+u)*m+1,v=(-1-f)*g+(1.5+f)*x+.5*m,y=f*g-f*x;for(let w=0;w!==a;++w)r[w]=p*o[h+w]+_*o[l+w]+v*o[c+w]+y*o[d+w];return r}},Cl=class extends gs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==a;++u)r[u]=o[l+u]*d+o[c+u]*h;return r}},Pl=class extends gs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Il=class extends gs{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let m=(n-e)/(s-e),x=1-m;for(let g=0;g!==a;++g)r[g]=o[l+g]*x+o[c+g]*m;return r}let u=a*2,f=t-1;for(let m=0;m!==a;++m){let x=o[l+m],g=o[c+m],p=f*u+m*2,_=d[p],v=d[p+1],y=t*u+m*2,w=h[y],S=h[y+1],M=I_(n,e,_,w,s);r[m]=Up(M,x,v,S,g)}return r}};function Up(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function P_(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function I_(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Up(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let c=P_(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var Vn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=fr(e,this.TimeBufferType),this.values=fr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:fr(t.times,Array),values:fr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),rl(t.settings)&&(n.settings={inTangents:fr(t.settings.inTangents,Array),outTangents:fr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Pl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Cl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Rl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Il(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Mo:e=this.InterpolantFactoryMethodDiscrete;break;case vl:e=this.InterpolantFactoryMethodLinear;break;case ll:e=this.InterpolantFactoryMethodSmooth;break;case qh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Wt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Mo;case this.InterpolantFactoryMethodLinear:return vl;case this.InterpolantFactoryMethodSmooth:return ll;case this.InterpolantFactoryMethodBezier:return qh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;rl(this.settings)&&(Of(this.settings.inTangents,t),Of(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;rl(this.settings)&&(Ff(this.settings.inTangents,t),Ff(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Xt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Xt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){Xt("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){Xt("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&C0(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Xt("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ll,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let d=a*n,u=d-n,f=d+n;for(let m=0;m!==n;++m){let x=e[d+m];if(x!==e[u+m]||x!==e[f+m]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let d=a*n,u=o*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,rl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Of(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Ff(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Vn.prototype.ValueTypeName="";Vn.prototype.TimeBufferType=Float32Array;Vn.prototype.ValueBufferType=Float32Array;Vn.prototype.DefaultInterpolation=vl;var _s=class extends Vn{constructor(t,e,n){super(t,e,n)}};_s.prototype.ValueTypeName="bool";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=Mo;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var Ll=class extends Vn{constructor(t,e,n,s){super(t,e,n,s)}};Ll.prototype.ValueTypeName="color";var Dl=class extends Vn{constructor(t,e,n,s){super(t,e,n,s)}};Dl.prototype.ValueTypeName="number";var Nl=class extends gs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Ne.slerpFlat(r,0,o,l-a,o,l,c);return r}},zo=class extends Vn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Nl(this.times,this.values,this.getValueSize(),t)}};zo.prototype.ValueTypeName="quaternion";zo.prototype.InterpolantFactoryMethodSmooth=void 0;var xs=class extends Vn{constructor(t,e,n){super(t,e,n)}};xs.prototype.ValueTypeName="string";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=Mo;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ul=class extends Vn{constructor(t,e,n,s){super(t,e,n,s)}};Ul.prototype.ValueTypeName="vector";var Ol=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let f=l[d],m=l[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Op=new Ol,Fl=class{constructor(t){this.manager=t!==void 0?t:Op,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Fl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ho=class extends bn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Pt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Go=class extends Ho{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(bn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},$h=new ne,Bf=new F,kf=new F,Bl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ot(512,512),this.mapType=Fn,this.map=null,this.mapPass=null,this.matrix=new ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ps,this._frameExtents=new Ot(1,1),this._viewportCount=1,this._viewports=[new Be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Bf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Bf),kf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(kf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){$h.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix($h,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===xr||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply($h)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ol=new F,al=new Ne,xi=new F,Vo=class extends bn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ne,this.projectionMatrix=new ne,this.projectionMatrixInverse=new ne,this.coordinateSystem=Zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ol,al,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ol,al,xi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(ol,al,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ol,al,xi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},hs=new F,zf=new Ot,Hf=new Ot,Pn=class extends Vo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=yr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(vo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return yr*2*Math.atan(Math.tan(vo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(hs.x,hs.y).multiplyScalar(-t/hs.z),hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hs.x,hs.y).multiplyScalar(-t/hs.z)}getViewSize(t,e){return this.getViewBounds(t,zf,Hf),e.subVectors(Hf,zf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(vo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Wo=class extends Vo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},tu=class extends Bl{constructor(){super(new Wo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xo=class extends Ho{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bn.DEFAULT_UP),this.updateMatrix(),this.target=new bn,this.shadow=new tu}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var pr=-90,mr=1,Ar=class extends bn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Pn(pr,mr,t,e);s.layers=this.layers,this.add(s);let r=new Pn(pr,mr,t,e);r.layers=this.layers,this.add(r);let o=new Pn(pr,mr,t,e);o.layers=this.layers,this.add(o);let a=new Pn(pr,mr,t,e);a.layers=this.layers,this.add(a);let c=new Pn(pr,mr,t,e);c.layers=this.layers,this.add(c);let l=new Pn(pr,mr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===xr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},kl=class extends Pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Du="\\[\\]\\.:\\/",L_=new RegExp("["+Du+"]","g"),Nu="[^"+Du+"]",D_="[^"+Du.replace("\\.","")+"]",N_=/((?:WC+[\/:])*)/.source.replace("WC",Nu),U_=/(WCOD+)?/.source.replace("WCOD",D_),O_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nu),F_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nu),B_=new RegExp("^"+N_+U_+O_+F_+"$"),k_=["material","materials","bones","map"],eu=class{constructor(t,e,n){let s=n||De.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},De=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(L_,"")}static parseTrackName(t){let e=B_.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);k_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Wt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Xt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Xt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Xt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Xt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Xt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;Xt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};De.Composite=eu;De.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};De.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};De.prototype.GetterByBindingType=[De.prototype._getValue_direct,De.prototype._getValue_array,De.prototype._getValue_arrayElement,De.prototype._getValue_toArray];De.prototype.SetterByBindingTypeAndVersioning=[[De.prototype._setValue_direct,De.prototype._setValue_direct_setNeedsUpdate,De.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[De.prototype._setValue_array,De.prototype._setValue_array_setNeedsUpdate,De.prototype._setValue_array_setMatrixWorldNeedsUpdate],[De.prototype._setValue_arrayElement,De.prototype._setValue_arrayElement_setNeedsUpdate,De.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[De.prototype._setValue_fromArray,De.prototype._setValue_fromArray_setNeedsUpdate,De.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var U1=new Float32Array(1);var Gf=new ne,Hs=class{constructor(t,e,n=0,s=1/0){this.ray=new Bs(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new br,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Xt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Gf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Gf),this}intersectObject(t,e=!0,n=[]){return nu(t,this,n,e),n.sort(Vf),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)nu(t[s],this,n,e);return n.sort(Vf),n}};function Vf(i,t){return i.distance-t.distance}function nu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)nu(r[o],t,e,!0)}}var Rr=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ie(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(ie(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var iu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var $o=class extends ci{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Uu(i,t,e,n){let s=z_(n);switch(e){case bu:return i*t;case $l:return i*t/s.components*s.byteLength;case ql:return i*t/s.components*s.byteLength;case ys:return i*t*2/s.components*s.byteLength;case Yl:return i*t*2/s.components*s.byteLength;case Su:return i*t*3/s.components*s.byteLength;case fi:return i*t*4/s.components*s.byteLength;case Zl:return i*t*4/s.components*s.byteLength;case Zo:case Ko:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Jo:case jo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jl:case Ql:return Math.max(i,16)*Math.max(t,8)/4;case Kl:case jl:return Math.max(i,8)*Math.max(t,8)/2;case tc:case ec:case ic:case sc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case nc:case Qo:case rc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case oc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ac:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case lc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case cc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case hc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case uc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case dc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case fc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case pc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case mc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case gc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case _c:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case xc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case vc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case yc:case Mc:case bc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Sc:case wc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ta:case Ec:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function z_(i){switch(i){case Fn:case xu:return{byteLength:1,components:1};case Lr:case vu:case di:return{byteLength:2,components:1};case Wl:case Xl:return{byteLength:2,components:4};case ui:case Vl:case jn:return{byteLength:4,components:1};case yu:case Mu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Wt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function sm(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function G_(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,d=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){let h=c.array,d=c.updateRanges;if(i.bindBuffer(l,a),d.length===0)i.bufferSubData(l,0,h);else{d.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<d.length;f++){let m=d[u],x=d[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,m=d.length;f<m;f++){let x=d[f];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var V_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,W_=`#ifdef USE_ALPHAHASH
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
#endif`,X_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,q_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Y_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Z_=`#ifdef USE_AOMAP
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
#endif`,K_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,J_=`#ifdef USE_BATCHING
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
#endif`,j_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Q_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ex=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,nx=`#ifdef USE_IRIDESCENCE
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
#endif`,ix=`#ifdef USE_BUMPMAP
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
#endif`,sx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,rx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ox=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ax=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,cx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,hx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ux=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,dx=`#define PI 3.141592653589793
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
} // validated`,fx=`vec3 transformedNormal = objectNormal;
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
#endif`,px=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,mx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_x=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xx="gl_FragColor = linearToOutputTexel( gl_FragColor );",vx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yx=`#ifdef USE_ENVMAP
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
#endif`,Mx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,bx=`#ifdef USE_ENVMAP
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
#endif`,Sx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wx=`#ifdef USE_ENVMAP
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
#endif`,Ex=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ax=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cx=`#ifdef USE_GRADIENTMAP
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
}`,Px=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ix=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Dx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Nx=`#ifdef USE_ENVMAP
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
#endif`,Ux=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ox=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kx=`PhysicalMaterial material;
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
#endif`,zx=`uniform sampler2D dfgLUT;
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
}`,Hx=`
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
#endif`,Gx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Xx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$x=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Kx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jx=`#if defined( USE_POINTS_UV )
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
#endif`,Qx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ev=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,nv=`#if defined( USE_MORPHCOLORS )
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
#endif`,iv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sv=`#ifdef USE_MORPHTARGETS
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
#endif`,rv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ov=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,av=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,lv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,uv=`#ifdef USE_NORMALMAP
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
#endif`,dv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,pv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_v=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,xv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Sv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ev=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Av=`float getShadowMask() {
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
}`,Rv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cv=`#ifdef USE_SKINNING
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
#endif`,Pv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Iv=`#ifdef USE_SKINNING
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
#endif`,Lv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Dv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Nv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Uv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ov=`#ifdef USE_TRANSMISSION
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
#endif`,Fv=`#ifdef USE_TRANSMISSION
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
#endif`,Bv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Gv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vv=`uniform sampler2D t2D;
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
}`,Wv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xv=`uniform float backgroundBlurriness;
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
}`,$v=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yv=`#include <common>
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
}`,Zv=`#if DEPTH_PACKING == 3200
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
}`,Kv=`#define DISTANCE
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
}`,Jv=`#define DISTANCE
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
}`,jv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ty=`uniform float scale;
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
}`,ey=`uniform vec3 diffuse;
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
}`,ny=`#include <common>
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
}`,iy=`uniform vec3 diffuse;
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
}`,sy=`#define LAMBERT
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
}`,ry=`#define LAMBERT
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
}`,oy=`#define MATCAP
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
}`,ay=`#define MATCAP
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
}`,ly=`#define NORMAL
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
}`,cy=`#define NORMAL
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
}`,hy=`#define PHONG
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
}`,uy=`#define PHONG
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
}`,dy=`#define STANDARD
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
}`,fy=`#define STANDARD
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
}`,py=`#define TOON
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
}`,my=`#define TOON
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
}`,gy=`uniform float size;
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
}`,_y=`uniform vec3 diffuse;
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
}`,xy=`#include <common>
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
}`,vy=`uniform vec3 color;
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
}`,yy=`uniform float rotation;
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
}`,My=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:V_,alphahash_pars_fragment:W_,alphamap_fragment:X_,alphamap_pars_fragment:$_,alphatest_fragment:q_,alphatest_pars_fragment:Y_,aomap_fragment:Z_,aomap_pars_fragment:K_,batching_pars_vertex:J_,batching_vertex:j_,begin_vertex:Q_,beginnormal_vertex:tx,bsdfs:ex,iridescence_fragment:nx,bumpmap_pars_fragment:ix,clipping_planes_fragment:sx,clipping_planes_pars_fragment:rx,clipping_planes_pars_vertex:ox,clipping_planes_vertex:ax,color_fragment:lx,color_pars_fragment:cx,color_pars_vertex:hx,color_vertex:ux,common:dx,defaultnormal_vertex:fx,displacementmap_pars_vertex:px,displacementmap_vertex:mx,emissivemap_fragment:gx,emissivemap_pars_fragment:_x,colorspace_fragment:xx,colorspace_pars_fragment:vx,envmap_fragment:yx,envmap_common_pars_fragment:Mx,envmap_pars_fragment:bx,envmap_pars_vertex:Sx,envmap_physical_pars_fragment:Nx,envmap_vertex:wx,fog_vertex:Ex,fog_pars_vertex:Tx,fog_fragment:Ax,fog_pars_fragment:Rx,gradientmap_pars_fragment:Cx,lightmap_pars_fragment:Px,lights_lambert_fragment:Ix,lights_lambert_pars_fragment:Lx,lights_pars_begin:Dx,lights_toon_fragment:Ux,lights_toon_pars_fragment:Ox,lights_phong_fragment:Fx,lights_phong_pars_fragment:Bx,lights_physical_fragment:kx,lights_physical_pars_fragment:zx,lights_fragment_begin:Hx,lights_fragment_maps:Gx,lights_fragment_end:Vx,lightprobes_pars_fragment:Wx,logdepthbuf_fragment:Xx,logdepthbuf_pars_fragment:$x,logdepthbuf_pars_vertex:qx,logdepthbuf_vertex:Yx,map_fragment:Zx,map_pars_fragment:Kx,map_particle_fragment:Jx,map_particle_pars_fragment:jx,metalnessmap_fragment:Qx,metalnessmap_pars_fragment:tv,morphinstance_vertex:ev,morphcolor_vertex:nv,morphnormal_vertex:iv,morphtarget_pars_vertex:sv,morphtarget_vertex:rv,normal_fragment_begin:ov,normal_fragment_maps:av,normal_pars_fragment:lv,normal_pars_vertex:cv,normal_vertex:hv,normalmap_pars_fragment:uv,clearcoat_normal_fragment_begin:dv,clearcoat_normal_fragment_maps:fv,clearcoat_pars_fragment:pv,iridescence_pars_fragment:mv,opaque_fragment:gv,packing:_v,premultiplied_alpha_fragment:xv,project_vertex:vv,dithering_fragment:yv,dithering_pars_fragment:Mv,roughnessmap_fragment:bv,roughnessmap_pars_fragment:Sv,shadowmap_pars_fragment:wv,shadowmap_pars_vertex:Ev,shadowmap_vertex:Tv,shadowmask_pars_fragment:Av,skinbase_vertex:Rv,skinning_pars_vertex:Cv,skinning_vertex:Pv,skinnormal_vertex:Iv,specularmap_fragment:Lv,specularmap_pars_fragment:Dv,tonemapping_fragment:Nv,tonemapping_pars_fragment:Uv,transmission_fragment:Ov,transmission_pars_fragment:Fv,uv_pars_fragment:Bv,uv_pars_vertex:kv,uv_vertex:zv,worldpos_vertex:Hv,background_vert:Gv,background_frag:Vv,backgroundCube_vert:Wv,backgroundCube_frag:Xv,cube_vert:$v,cube_frag:qv,depth_vert:Yv,depth_frag:Zv,distance_vert:Kv,distance_frag:Jv,equirect_vert:jv,equirect_frag:Qv,linedashed_vert:ty,linedashed_frag:ey,meshbasic_vert:ny,meshbasic_frag:iy,meshlambert_vert:sy,meshlambert_frag:ry,meshmatcap_vert:oy,meshmatcap_frag:ay,meshnormal_vert:ly,meshnormal_frag:cy,meshphong_vert:hy,meshphong_frag:uy,meshphysical_vert:dy,meshphysical_frag:fy,meshtoon_vert:py,meshtoon_frag:my,points_vert:gy,points_frag:_y,shadow_vert:xy,shadow_frag:vy,sprite_vert:yy,sprite_frag:My},Rt={common:{diffuse:{value:new Pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new Ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new Pt(16777215)},opacity:{value:1},center:{value:new Ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},Ti={basic:{uniforms:Sn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:Sn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Pt(0)},envMapIntensity:{value:1}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:Sn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Pt(0)},specular:{value:new Pt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:Sn([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new Pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:Sn([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new Pt(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:Sn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:Sn([Rt.points,Rt.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:Sn([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:Sn([Rt.common,Rt.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:Sn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:Sn([Rt.sprite,Rt.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distance:{uniforms:Sn([Rt.common,Rt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distance_vert,fragmentShader:ee.distance_frag},shadow:{uniforms:Sn([Rt.lights,Rt.fog,{color:{value:new Pt(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};Ti.physical={uniforms:Sn([Ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new Ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Yt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new Pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new Ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new Pt(0)},specularColor:{value:new Pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new Ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};var Ac={r:0,b:0,g:0},by=new ne,rm=new Yt;rm.set(-1,0,0,0,1,0,0,0,1);function Sy(i,t,e,n,s,r){let o=new Pt(0),a=s===!0?0:1,c,l,h=null,d=0,u=null;function f(_){let v=_.isScene===!0?_.background:null;if(v&&v.isTexture){let y=_.backgroundBlurriness>0;v=t.get(v,y)}return v}function m(_){let v=!1,y=f(_);y===null?g(o,a):y&&y.isColor&&(g(y,1),v=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(_,v){let y=f(v);y&&y.isCubeTexture?(l===void 0&&(l=new ue(new wr(1,1,1),new Kn({name:"BackgroundCubeMaterial",uniforms:qs(Ti.backgroundCube.uniforms),vertexShader:Ti.backgroundCube.vertexShader,fragmentShader:Ti.backgroundCube.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,S,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(by.makeRotationFromEuler(v.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(rm),l.material.toneMapped=ae.getTransfer(y.colorSpace)!==ve,(h!==y||d!==y.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,d=y.version,u=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new ue(new ms(2,2),new Kn({name:"BackgroundMaterial",uniforms:qs(Ti.background.uniforms),vertexShader:Ti.background.vertexShader,fragmentShader:Ti.background.fragmentShader,side:vs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ae.getTransfer(y.colorSpace)!==ve,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||d!==y.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,d=y.version,u=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function g(_,v){_.getRGB(Ac,Lu(i)),e.buffers.color.setClear(Ac.r,Ac.g,Ac.b,v,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,v=1){o.set(_),a=v,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,g(o,a)},render:m,addToRenderList:x,dispose:p}}function wy(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(L,D,G,I,W){let j=!1,A=d(L,I,G,D);r!==A&&(r=A,l(r.object)),j=f(L,I,G,W),j&&m(L,I,G,W),W!==null&&t.update(W,i.ELEMENT_ARRAY_BUFFER),(j||o)&&(o=!1,y(L,D,G,I),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function c(){return i.createVertexArray()}function l(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function d(L,D,G,I){let W=I.wireframe===!0,j=n[D.id];j===void 0&&(j={},n[D.id]=j);let A=L.isInstancedMesh===!0?L.id:0,V=j[A];V===void 0&&(V={},j[A]=V);let z=V[G.id];z===void 0&&(z={},V[G.id]=z);let Z=z[W];return Z===void 0&&(Z=u(c()),z[W]=Z),Z}function u(L){let D=[],G=[],I=[];for(let W=0;W<e;W++)D[W]=0,G[W]=0,I[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:G,attributeDivisors:I,object:L,attributes:{},index:null}}function f(L,D,G,I){let W=r.attributes,j=D.attributes,A=0,V=G.getAttributes();for(let z in V)if(V[z].location>=0){let J=W[z],lt=j[z];if(lt===void 0&&(z==="instanceMatrix"&&L.instanceMatrix&&(lt=L.instanceMatrix),z==="instanceColor"&&L.instanceColor&&(lt=L.instanceColor)),J===void 0||J.attribute!==lt||lt&&J.data!==lt.data)return!0;A++}return r.attributesNum!==A||r.index!==I}function m(L,D,G,I){let W={},j=D.attributes,A=0,V=G.getAttributes();for(let z in V)if(V[z].location>=0){let J=j[z];J===void 0&&(z==="instanceMatrix"&&L.instanceMatrix&&(J=L.instanceMatrix),z==="instanceColor"&&L.instanceColor&&(J=L.instanceColor));let lt={};lt.attribute=J,J&&J.data&&(lt.data=J.data),W[z]=lt,A++}r.attributes=W,r.attributesNum=A,r.index=I}function x(){let L=r.newAttributes;for(let D=0,G=L.length;D<G;D++)L[D]=0}function g(L){p(L,0)}function p(L,D){let G=r.newAttributes,I=r.enabledAttributes,W=r.attributeDivisors;G[L]=1,I[L]===0&&(i.enableVertexAttribArray(L),I[L]=1),W[L]!==D&&(i.vertexAttribDivisor(L,D),W[L]=D)}function _(){let L=r.newAttributes,D=r.enabledAttributes;for(let G=0,I=D.length;G<I;G++)D[G]!==L[G]&&(i.disableVertexAttribArray(G),D[G]=0)}function v(L,D,G,I,W,j,A){A===!0?i.vertexAttribIPointer(L,D,G,W,j):i.vertexAttribPointer(L,D,G,I,W,j)}function y(L,D,G,I){x();let W=I.attributes,j=G.getAttributes(),A=D.defaultAttributeValues;for(let V in j){let z=j[V];if(z.location>=0){let Z=W[V];if(Z===void 0&&(V==="instanceMatrix"&&L.instanceMatrix&&(Z=L.instanceMatrix),V==="instanceColor"&&L.instanceColor&&(Z=L.instanceColor)),Z!==void 0){let J=Z.normalized,lt=Z.itemSize,Tt=t.get(Z);if(Tt===void 0)continue;let H=Tt.buffer,rt=Tt.type,Y=Tt.bytesPerElement,ht=rt===i.INT||rt===i.UNSIGNED_INT||Z.gpuType===Vl;if(Z.isInterleavedBufferAttribute){let U=Z.data,tt=U.isInterleavedBuffer===!0?U.stride:U.itemSize,ct=Z.offset;if(U.isInstancedInterleavedBuffer||U.isInstancedBufferAttribute){for(let K=0;K<z.locationSize;K++)p(z.location+K,U.meshPerAttribute);L.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let K=0;K<z.locationSize;K++)g(z.location+K);i.bindBuffer(i.ARRAY_BUFFER,H);for(let K=0;K<z.locationSize;K++)v(z.location+K,lt/z.locationSize,rt,J,tt*Y,(ct+lt/z.locationSize*K)*Y,ht)}else{if(Z.isInstancedBufferAttribute){for(let U=0;U<z.locationSize;U++)p(z.location+U,Z.meshPerAttribute);L.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let U=0;U<z.locationSize;U++)g(z.location+U);i.bindBuffer(i.ARRAY_BUFFER,H);for(let U=0;U<z.locationSize;U++)v(z.location+U,lt/z.locationSize,rt,J,lt*Y,lt/z.locationSize*U*Y,ht)}}else if(A!==void 0){let J=A[V];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(z.location,J);break;case 3:i.vertexAttrib3fv(z.location,J);break;case 4:i.vertexAttrib4fv(z.location,J);break;default:i.vertexAttrib1fv(z.location,J)}}}}_()}function w(){P();for(let L in n){let D=n[L];for(let G in D){let I=D[G];for(let W in I){let j=I[W];for(let A in j)h(j[A].object),delete j[A];delete I[W]}}delete n[L]}}function S(L){if(n[L.id]===void 0)return;let D=n[L.id];for(let G in D){let I=D[G];for(let W in I){let j=I[W];for(let A in j)h(j[A].object),delete j[A];delete I[W]}}delete n[L.id]}function M(L){for(let D in n){let G=n[D];for(let I in G){let W=G[I];if(W[L.id]===void 0)continue;let j=W[L.id];for(let A in j)h(j[A].object),delete j[A];delete W[L.id]}}}function b(L){for(let D in n){let G=n[D],I=L.isInstancedMesh===!0?L.id:0,W=G[I];if(W!==void 0){for(let j in W){let A=W[j];for(let V in A)h(A[V].object),delete A[V];delete W[j]}delete G[I],Object.keys(G).length===0&&delete n[D]}}}function P(){R(),o=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:M,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function Ey(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function o(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function a(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let f=0;f<h;f++)u+=l[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Ty(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let M=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(M){return!(M!==fi&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(M){let b=M===di&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==Fn&&M!==jn&&!b&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(M){if(M==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Wt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Wt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Wt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:y,maxSamples:w,samples:S}}function Ay(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Cn,a=new Yt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let m=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,p=i.get(d);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{let _=r?0:n,v=_*4,y=p.clippingState||null;c.value=y,y=h(m,u,v,f);for(let w=0;w!==v;++w)y[w]=e[w];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,m){let x=d!==null?d.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let p=f+x*4,_=u.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let v=0,y=f;v!==x;++v,y+=4)o.copy(d[v]).applyMatrix4(_,a),o.normal.toArray(g,y),g[y+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}var ia=class extends Gn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Lo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new wr(5,5,5),r=new Kn({name:"CubemapFromEquirect",uniforms:qs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Nn,blending:Vs});r.uniforms.tEquirect.value=e;let o=new ue(s,r),a=e.minFilter;return e.minFilter===qi&&(e.minFilter=Ln),new Ar(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Fp=256,Ry=3,Cy=20,om=256,am=16,Py=3,Iy=new F,Ly=new Pt,Cc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ar(1,10,null),this._boxMesh=new ue(new wr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Iy}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,u=c.autoClearColor,f=c.autoClearDepth,m=c.autoClearStencil,x=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(t.background=c.getClearColor(Ly));let g=new Ar(n,s,h);return g.position.copy(a),g.update(c,t),c.autoClear=d,c.autoClearColor=u,c.autoClearDepth=f,c.autoClearStencil=m,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Fp,Pu(t))}_fromTexture(t,e){t.mapping===Xs||t.mapping===Ir?this._setSize(t.image.length===0?Fp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Bp(t,!1,!1),n=Math.log2(t)-Ry;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Bp(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Xs||t.mapping===Ir?(this._cubemapMaterial===null&&(this._cubemapMaterial=zp()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=kp()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Dy(),this._integrationMaterial=Ny());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/am);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Py)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(om*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Uy());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Bp(i,t,e){return new ia(i,{minFilter:qi,generateMipmaps:t,type:di,colorSpace:bo,depthBuffer:e})}function sa(i,t,e){return new Kn({name:i,uniforms:t,vertexShader:ee.cube_vert,fragmentShader:e,side:Nn,blending:Vs,depthTest:!1,depthWrite:!1})}function Dy(){return sa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${om}u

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
	`)}function Ny(){return sa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:am}},`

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
	`)}function Uy(){return sa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Cy}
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
	`)}function kp(){return sa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function zp(){return sa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Oy(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===zl||f===Hl)if(t.has(u)){let m=t.get(u).texture;return a(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let x=new ia(m.height);return x.fromEquirectangularTexture(i,u),t.set(u,x),u.addEventListener("dispose",l),a(x.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,m=f===zl||f===Hl,x=f===Xs||f===Ir;if(m||x){let g=e.get(u),p=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new Cc(i)),g=m?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let _=u.image;return m&&_&&_.height>0||x&&_&&c(_)?(n===null&&(n=new Cc(i)),g=m?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function a(u,f){return f===zl?u.mapping=Xs:f===Hl&&(u.mapping=Ir),u}function c(u){let f=0,m=6;for(let x=0;x<m;x++)u[x]!==void 0&&f++;return f===m}function l(u){let f=u.target;f.removeEventListener("dispose",l);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Fy(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&xo("WebGLRenderer: "+n+" extension not supported."),s}}}function By(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){c(m.target)}function c(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let x=r.get(m);x&&(t.remove(x),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function l(m,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(m){let x=m.attributes;for(let g in x)t.update(x[g],i.ARRAY_BUFFER)}function d(m){let x=m.index,g=m.attributes.position,p=0;if(g===void 0)return;let _=x!==null?x.array.length:g.array.length/3-1,v=g.count>=65535?Co:Ro,y=new v(Math.ceil(_/3)*6,1),w=y.array;if(x!==null){let M=x.array;p=x.version;for(let b=0,P=0;b<_;b+=3){let R=M[b+0],L=M[b+1],D=M[b+2];w[P++]=R,w[P++]=L,w[P++]=L,w[P++]=D,w[P++]=D,w[P++]=R}}else{p=g.version;for(let M=0,b=0;M<_;M+=3){let P=M+0,R=M+1,L=M+2;w[b++]=P,w[b++]=R,w[b++]=R,w[b++]=L,w[b++]=L,w[b++]=P}}y.version=p;let S=r.get(m);S&&t.remove(S),r.set(m,y)}function u(m){let x=r.get(m);if(x){let g=m.index;g!==null&&x.version<g.version&&d(m)}else d(m);return r.get(m)}function f(){for(let m in s){let x=s[m].deref();x!==void 0&&c(x)}}return{get:l,update:h,getWireframeAttribute:u,dispose:f}}function ky(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,u){i.drawElements(n,u,r,d*o),e.update(u,n,1)}function l(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*o,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let x=0;for(let g=0;g<f;g++)x+=u[g];e.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function zy(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Xt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Hy(i,t,e){let n=new WeakMap,s=new Be;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let P=function(){M.dispose(),n.delete(a),a.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],v=0;f===!0&&(v=1),m===!0&&(v=2),x===!0&&(v=3);let y=a.attributes.position.count*v,w=1;y>t.maxTextureSize&&(w=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let S=new Float32Array(y*w*4*d),M=new Eo(S,y,w,d);M.type=jn,M.needsUpdate=!0;let b=v*4;for(let R=0;R<d;R++){let L=g[R],D=p[R],G=_[R],I=y*w*4*R;for(let W=0;W<L.count;W++){let j=W*b;f===!0&&(s.fromBufferAttribute(L,W),S[I+j+0]=s.x,S[I+j+1]=s.y,S[I+j+2]=s.z,S[I+j+3]=0),m===!0&&(s.fromBufferAttribute(D,W),S[I+j+4]=s.x,S[I+j+5]=s.y,S[I+j+6]=s.z,S[I+j+7]=0),x===!0&&(s.fromBufferAttribute(G,W),S[I+j+8]=s.x,S[I+j+9]=s.y,S[I+j+10]=s.z,S[I+j+11]=G.itemSize===4?s.w:1)}}u={count:d,texture:M,size:new Ot(y,w)},n.set(a,u),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let m=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Gy(i,t,e,n,s){let r=new WeakMap;function o(l){let h=s.render.frame,d=l.geometry,u=t.get(l,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Vy={[uu]:"LINEAR_TONE_MAPPING",[du]:"REINHARD_TONE_MAPPING",[fu]:"CINEON_TONE_MAPPING",[pu]:"ACES_FILMIC_TONE_MAPPING",[gu]:"AGX_TONE_MAPPING",[qo]:"NEUTRAL_TONE_MAPPING",[mu]:"CUSTOM_TONE_MAPPING"};function Wy(i,t,e,n,s,r){let o=new Gn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new en;h.setAttribute("position",new se([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new se([0,2,0,0,2,0],2));let d=new El({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ue(h,d),f=new Wo(-1,1,1,-1,0,1),m=null,x=null,g=!1,p,_=null,v=[],y=!1;this.setSize=function(w,S){o.setSize(w,S),a!==null&&a.setSize(w,S),c!==null&&c.setSize(w,S);for(let M=0;M<v.length;M++){let b=v[M];b.setSize&&b.setSize(w,S)}},this.setEffects=function(w){v=w,y=v.length>0&&v[0].isRenderPass===!0;let S=o.width,M=o.height;v.length>0&&a===null&&(a=new Gn(S,M,{type:di,depthBuffer:!1,stencilBuffer:!1}),c=new Gn(S,M,{type:di,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&v.some(P=>P.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&l===null&&(l=new Wi(S,M),r===!0&&(l.format=Yi,l.type=$s)),o.dispose(),o.depthTexture=b?l:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let P=0;P<v.length;P++){let R=v[P];R.setSize&&R.setSize(S,M),b&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(l)}},this.begin=function(w,S){if(g||w.toneMapping===wi&&v.length===0)return!1;if(_=S,S!==null){let M=S.width,b=S.height;(o.width!==M||o.height!==b)&&this.setSize(M,b)}return y===!1&&w.setRenderTarget(o),p=w.toneMapping,w.toneMapping=wi,!0},this.hasRenderPass=function(){return y},this.end=function(w,S){w.toneMapping=p,g=!0;let M=o,b=a;for(let P=0;P<v.length;P++){let R=v[P];R.enabled!==!1&&(R.render(w,b,M,S),R.needsSwap!==!1&&(M=b,b=b===a?c:a))}if(m!==w.outputColorSpace||x!==w.toneMapping){m=w.outputColorSpace,x=w.toneMapping,d.defines={},ae.getTransfer(m)===ve&&(d.defines.SRGB_TRANSFER="");let P=Vy[x];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=M.texture,w.setRenderTarget(_),w.render(u,f),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var lm=new Dn,cm=new Wi(1,1),hm=new Do(1),um=new Eo,dm=new bl,fm=new Lo,Hp=[],Gp=[],Vp=new Float32Array(16),Wp=new Float32Array(9),Xp=new Float32Array(4);function Ur(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Hp[s];if(r===void 0&&(r=new Float32Array(s),Hp[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function nn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function sn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ic(i,t){let e=Gp[t];e===void 0&&(e=new Int32Array(t),Gp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Xy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function $y(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2fv(this.addr,t),sn(e,t)}}function qy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(nn(e,t))return;i.uniform3fv(this.addr,t),sn(e,t)}}function Yy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4fv(this.addr,t),sn(e,t)}}function Zy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;Xp.set(n),i.uniformMatrix2fv(this.addr,!1,Xp),sn(e,n)}}function Ky(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;Wp.set(n),i.uniformMatrix3fv(this.addr,!1,Wp),sn(e,n)}}function Jy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;Vp.set(n),i.uniformMatrix4fv(this.addr,!1,Vp),sn(e,n)}}function jy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Qy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2iv(this.addr,t),sn(e,t)}}function tM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;i.uniform3iv(this.addr,t),sn(e,t)}}function eM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4iv(this.addr,t),sn(e,t)}}function nM(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function iM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2uiv(this.addr,t),sn(e,t)}}function sM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;i.uniform3uiv(this.addr,t),sn(e,t)}}function rM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4uiv(this.addr,t),sn(e,t)}}function Lc(i){return i.version===0&&(i.compareFunction=Tu,i.needsUpdate=!0),i}function oM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Lc(cm):r=lm,e.setTexture2D(t||r,s)}function aM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||dm,s)}function lM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Lc(hm):r=fm,e.setTextureCube(t||r,s)}function cM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||um,s)}function hM(i){switch(i){case 5126:return Xy;case 35664:return $y;case 35665:return qy;case 35666:return Yy;case 35674:return Zy;case 35675:return Ky;case 35676:return Jy;case 5124:case 35670:return jy;case 35667:case 35671:return Qy;case 35668:case 35672:return tM;case 35669:case 35673:return eM;case 5125:return nM;case 36294:return iM;case 36295:return sM;case 36296:return rM;case 35678:case 36198:case 36298:case 36306:case 35682:return oM;case 35679:case 36299:case 36307:return aM;case 35680:case 36300:case 36308:case 36293:return lM;case 36289:case 36303:case 36311:case 36292:return cM}}function uM(i,t){i.uniform1fv(this.addr,t)}function dM(i,t){let e=Ur(t,this.size,2);i.uniform2fv(this.addr,e)}function fM(i,t){let e=Ur(t,this.size,3);i.uniform3fv(this.addr,e)}function pM(i,t){let e=Ur(t,this.size,4);i.uniform4fv(this.addr,e)}function mM(i,t){let e=Ur(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function gM(i,t){let e=Ur(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function _M(i,t){let e=Ur(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function xM(i,t){i.uniform1iv(this.addr,t)}function vM(i,t){i.uniform2iv(this.addr,t)}function yM(i,t){i.uniform3iv(this.addr,t)}function MM(i,t){i.uniform4iv(this.addr,t)}function bM(i,t){i.uniform1uiv(this.addr,t)}function SM(i,t){i.uniform2uiv(this.addr,t)}function wM(i,t){i.uniform3uiv(this.addr,t)}function EM(i,t){i.uniform4uiv(this.addr,t)}function TM(i,t,e){let n=this.cache,s=t.length,r=Ic(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Lc(cm):o=lm;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function AM(i,t,e){let n=this.cache,s=t.length,r=Ic(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||dm,r[o])}function RM(i,t,e){let n=this.cache,s=t.length,r=Ic(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Lc(hm):o=fm;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function CM(i,t,e){let n=this.cache,s=t.length,r=Ic(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||um,r[o])}function PM(i){switch(i){case 5126:return uM;case 35664:return dM;case 35665:return fM;case 35666:return pM;case 35674:return mM;case 35675:return gM;case 35676:return _M;case 5124:case 35670:return xM;case 35667:case 35671:return vM;case 35668:case 35672:return yM;case 35669:case 35673:return MM;case 5125:return bM;case 36294:return SM;case 36295:return wM;case 36296:return EM;case 35678:case 36198:case 36298:case 36306:case 35682:return TM;case 35679:case 36299:case 36307:return AM;case 35680:case 36300:case 36308:case 36293:return RM;case 36289:case 36303:case 36311:case 36292:return CM}}var Bu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=hM(e.type)}},ku=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=PM(e.type)}},zu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Ou=/(\w+)(\])?(\[|\.)?/g;function $p(i,t){i.seq.push(t),i.map[t.id]=t}function IM(i,t,e){let n=i.name,s=n.length;for(Ou.lastIndex=0;;){let r=Ou.exec(n),o=Ou.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){$p(e,l===void 0?new Bu(a,i,t):new ku(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new zu(a),$p(e,d)),e=d}}}var Nr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);IM(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function qp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var LM=37297,DM=0;function NM(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Yp=new Yt;function UM(i){ae._getMatrix(Yp,ae.workingColorSpace,i);let t=`mat3( ${Yp.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(i)){case So:return[t,"LinearTransferOETF"];case ve:return[t,"sRGBTransferOETF"];default:return Wt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Zp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+NM(i.getShaderSource(t),a)}else return r}function OM(i,t){let e=UM(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var FM={[uu]:"Linear",[du]:"Reinhard",[fu]:"Cineon",[pu]:"ACESFilmic",[gu]:"AgX",[qo]:"Neutral",[mu]:"Custom"};function BM(i,t){let e=FM[t];return e===void 0?(Wt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Rc=new F;function kM(){ae.getLuminanceCoefficients(Rc);let i=Rc.x.toFixed(4),t=Rc.y.toFixed(4),e=Rc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(na).join(`
`)}function HM(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function GM(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function na(i){return i!==""}function Kp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Jp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var VM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hu(i){return i.replace(VM,WM)}function WM(i,t){let e=ee[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Hu(e)}var XM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jp(i){return i.replace(XM,$M)}function $M(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Qp(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var qM={[Gs]:"SHADOWMAP_TYPE_PCF",[Cr]:"SHADOWMAP_TYPE_VSM"};function YM(i){return qM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ZM={[Ir]:"ENVMAP_MODE_REFRACTION"};function KM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":ZM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var JM={[hu]:"ENVMAP_BLENDING_MULTIPLY",[up]:"ENVMAP_BLENDING_MIX",[dp]:"ENVMAP_BLENDING_ADD"};function jM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":JM[i.combine]||"ENVMAP_BLENDING_NONE"}function QM(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=YM(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=KM(e),d=jM(e),u=zM(e),f=HM(r),m=s.createProgram(),x,g,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(na).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(na).join(`
`),g.length>0&&(g+=`
`)):(x=[Qp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(na).join(`
`),g=[Qp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==wi?"#define TONE_MAPPING":"",e.toneMapping!==wi?ee.tonemapping_pars_fragment:"",e.toneMapping!==wi?BM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,OM("linearToOutputTexel",e.outputColorSpace),kM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(na).join(`
`)),o=Hu(o),o=Kp(o,e),o=Jp(o,e),a=Hu(a),a=Kp(a,e),a=Jp(a,e),o=jp(o),a=jp(a),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===Au?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Au?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=p+x+o,v=p+g+a,y=qp(s,s.VERTEX_SHADER,_),w=qp(s,s.FRAGMENT_SHADER,v);s.attachShader(m,y),s.attachShader(m,w),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function S(R){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(m)||"",D=s.getShaderInfoLog(y)||"",G=s.getShaderInfoLog(w)||"",I=L.trim(),W=D.trim(),j=G.trim(),A=!0,V=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(A=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,y,w);else{let z=Zp(s,y,"vertex"),Z=Zp(s,w,"fragment");Xt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+I+`
`+z+`
`+Z)}else I!==""?Wt("WebGLProgram: Program Info Log:",I):(W===""||j==="")&&(V=!1);V&&(R.diagnostics={runnable:A,programLog:I,vertexShader:{log:W,prefix:x},fragmentShader:{log:j,prefix:g}})}s.deleteShader(y),s.deleteShader(w),M=new Nr(s,m),b=GM(s,m)}let M;this.getUniforms=function(){return M===void 0&&S(this),M};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(m,LM)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=DM++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=w,this}var tb=0,Gu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Vu(t),e.set(t,n)),n}},Vu=class{constructor(t){this.id=tb++,this.code=t,this.usedTimes=0}};function eb(i){return i===ys||i===Qo||i===ta}function nb(i,t,e,n,s,r){let o=new br,a=new Gu,c=new Set,l=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,b,P,R,L,D){let G=R.fog,I=L.geometry,W=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?R.environment:null,j=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,A=t.get(M.envMap||W,j),V=u[M.type],z=n.precision;M.precision!==null&&(z=n.getMaxPrecision(M.precision),z!==M.precision&&Wt("WebGLProgram.getParameters:",M.precision,"not supported, using",z,"instead."));let Z=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,J=Z!==void 0?Z.length:0,lt=0;I.morphAttributes.position!==void 0&&(lt=1),I.morphAttributes.normal!==void 0&&(lt=2),I.morphAttributes.color!==void 0&&(lt=3);let Tt,H,rt,Y;if(V){let At=Ti[V];Tt=At.vertexShader,H=At.fragmentShader}else{Tt=M.vertexShader,H=M.fragmentShader;let At=a.getVertexShaderStage(M),be=a.getFragmentShaderStage(M);a.update(M,At,be),rt=At.id,Y=be.id}let ht=i.getRenderTarget(),U=i.state.buffers.depth.getReversed(),tt=L.isInstancedMesh===!0,ct=L.isBatchedMesh===!0,K=!!M.map,at=!!M.matcap,wt=!!A,pt=wt&&A.isPMREMTexture===!0,kt=!!M.aoMap,Lt=!!M.lightMap,gt=!!M.bumpMap&&M.wireframe===!1,Ft=!!M.normalMap,me=!!M.displacementMap,qt=!!M.emissiveMap,de=!!M.metalnessMap,ce=!!M.roughnessMap,jt=M.anisotropy>0,k=M.clearcoat>0,Ae=M.diffuseRoughness>0,fe=M.dispersion>0,ge=M.retroreflectivity>0,Et=M.iridescence>0,Le=M.sheen>0,Gt=M.transmission>0,zt=jt&&!!M.anisotropyMap,C=k&&!!M.clearcoatMap,E=k&&!!M.clearcoatNormalMap,$=k&&!!M.clearcoatRoughnessMap,dt=Ae&&!!M.diffuseRoughnessMap,ot=Et&&!!M.iridescenceMap,_t=Et&&!!M.iridescenceThicknessMap,bt=Le&&!!M.sheenColorMap,nt=Le&&!!M.sheenRoughnessMap,it=!!M.specularMap,vt=!!M.specularColorMap,N=!!M.specularIntensityMap,st=Gt&&!!M.transmissionMap,et=Gt&&!!M.thicknessMap,yt=!!M.gradientMap,mt=!!M.alphaMap,xt=M.alphaTest>0,Ht=!!M.alphaHash,te=!!M.extensions,ft=wi;M.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(ft=i.toneMapping);let Vt=pt?A.isCompressedCubeTexture?A.image[0].mipmaps:A.mipmaps:null,Qt={shaderID:V,shaderType:M.type,shaderName:M.name,vertexShader:Tt,fragmentShader:H,defines:M.defines,customVertexShaderID:rt,customFragmentShaderID:Y,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:z,batching:ct,batchingColor:ct&&L._colorsTexture!==null,instancing:tt,instancingColor:tt&&L.instanceColor!==null,instancingMorph:tt&&L.morphTexture!==null,outputColorSpace:ht===null?i.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:ae.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:K,matcap:at,envMap:wt,envMapMode:wt&&A.mapping,envMapPMREM:pt,envMapMaxLod:pt?Vt.length-1:null,envMapSize:pt?Vt[0].width:null,aoMap:kt,lightMap:Lt,bumpMap:gt,normalMap:Ft,displacementMap:me,emissiveMap:qt,normalMapObjectSpace:Ft&&M.normalMapType===mp,normalMapTangentSpace:Ft&&M.normalMapType===Tc,packedNormalMap:Ft&&M.normalMapType===Tc&&eb(M.normalMap.format),metalnessMap:de,roughnessMap:ce,anisotropy:jt,anisotropyMap:zt,clearcoat:k,clearcoatMap:C,clearcoatNormalMap:E,clearcoatRoughnessMap:$,diffuseRoughness:Ae,diffuseRoughnessMap:dt,dispersion:fe,retroreflection:ge,iridescence:Et,iridescenceMap:ot,iridescenceThicknessMap:_t,sheen:Le,sheenColorMap:bt,sheenRoughnessMap:nt,specularMap:it,specularColorMap:vt,specularIntensityMap:N,transmission:Gt,transmissionMap:st,thicknessMap:et,gradientMap:yt,opaque:M.transparent===!1&&M.blending===Pr&&M.alphaToCoverage===!1,alphaMap:mt,alphaTest:xt,alphaHash:Ht,combine:M.combine,mapUv:K&&f(M.map.channel),aoMapUv:kt&&f(M.aoMap.channel),lightMapUv:Lt&&f(M.lightMap.channel),bumpMapUv:gt&&f(M.bumpMap.channel),normalMapUv:Ft&&f(M.normalMap.channel),displacementMapUv:me&&f(M.displacementMap.channel),emissiveMapUv:qt&&f(M.emissiveMap.channel),metalnessMapUv:de&&f(M.metalnessMap.channel),roughnessMapUv:ce&&f(M.roughnessMap.channel),anisotropyMapUv:zt&&f(M.anisotropyMap.channel),clearcoatMapUv:C&&f(M.clearcoatMap.channel),clearcoatNormalMapUv:E&&f(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&f(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:dt&&f(M.diffuseRoughnessMap.channel),iridescenceMapUv:ot&&f(M.iridescenceMap.channel),iridescenceThicknessMapUv:_t&&f(M.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&f(M.sheenColorMap.channel),sheenRoughnessMapUv:nt&&f(M.sheenRoughnessMap.channel),specularMapUv:it&&f(M.specularMap.channel),specularColorMapUv:vt&&f(M.specularColorMap.channel),specularIntensityMapUv:N&&f(M.specularIntensityMap.channel),transmissionMapUv:st&&f(M.transmissionMap.channel),thicknessMapUv:et&&f(M.thicknessMap.channel),alphaMapUv:mt&&f(M.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Ft||jt),vertexNormals:!!I.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!I.attributes.uv&&(K||mt),fog:!!G,useFog:M.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||I.attributes.normal===void 0&&Ft===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:U,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:lt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:D.filter(At=>At.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:ft,decodeVideoTexture:K&&M.map.isVideoTexture===!0&&ae.getTransfer(M.map.colorSpace)===ve,decodeVideoTextureEmissive:qt&&M.emissiveMap.isVideoTexture===!0&&ae.getTransfer(M.emissiveMap.colorSpace)===ve,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Si,flipSided:M.side===Nn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:te&&M.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&M.extensions.multiDraw===!0||ct)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Qt.vertexUv1s=c.has(1),Qt.vertexUv2s=c.has(2),Qt.vertexUv3s=c.has(3),c.clear(),Qt}function x(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let P in M.defines)b.push(P),b.push(M.defines[P]);return M.isRawShaderMaterial===!1&&(g(b,M),p(b,M),b.push(i.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function g(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapPMREM),M.push(b.envMapMaxLod),M.push(b.envMapSize),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.diffuseRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.numSunLights),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numSunLightShadows),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.numLightProbeGrids),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function p(M,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),M.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),M.push(o.mask)}function _(M){let b=u[M.type],P;if(b){let R=Ti[b];P=Np.clone(R.uniforms)}else P=M.uniforms;return P}function v(M,b){let P=h.get(b);return P!==void 0?++P.usedTimes:(P=new QM(i,b,M,s),l.push(P),h.set(b,P)),P}function y(M){if(--M.usedTimes===0){let b=l.indexOf(M);l[b]=l[l.length-1],l.pop(),h.delete(M.cacheKey),M.destroy()}}function w(M){a.remove(M)}function S(){a.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:_,acquireProgram:v,releaseProgram:y,releaseShaderCache:w,programs:l,dispose:S}}function ib(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function sb(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function tm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function em(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,m,x,g,p){let _=i[t];return _===void 0?(_={id:u.id,object:u,geometry:f,material:m,materialVariant:o(u),groupOrder:x,renderOrder:u.renderOrder,z:g,group:p},i[t]=_):(_.id=u.id,_.object=u,_.geometry=f,_.material=m,_.materialVariant=o(u),_.groupOrder=x,_.renderOrder=u.renderOrder,_.z=g,_.group=p),t++,_}function c(u,f,m,x,g,p,_){_.reversedDepth===!0&&(g=-g);let v=a(u,f,m,x,g,p);m.transmission>0?n.push(v):m.transparent===!0?s.push(v):e.push(v)}function l(u,f,m,x,g,p){let _=a(u,f,m,x,g,p);m.transmission>0?n.unshift(_):m.transparent===!0?s.unshift(_):e.unshift(_)}function h(u,f){e.length>1&&e.sort(u||sb),n.length>1&&n.sort(f||tm),s.length>1&&s.sort(f||tm)}function d(){for(let u=t,f=i.length;u<f;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:d,sort:h}}function rb(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new em,i.set(n,[o])):s>=r.length?(o=new em,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function ob(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new Pt};break;case"SpotLight":e={position:new F,direction:new F,color:new Pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Pt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Pt,groundColor:new Pt};break;case"RectAreaLight":e={color:new Pt,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function ab(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var lb=0;function cb(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function hb(i){let t=new ob,e=ab(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new F);let s=new F,r=new ne,o=new ne;function a(l){let h=0,d=0,u=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,_=0,v=0,y=0,w=0,S=0,M=0,b=0,P=0,R=0;l.sort(cb);for(let D=0,G=l.length;D<G;D++){let I=l[D],W=I.color,j=I.intensity,A=I.distance,V=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===ys?V=I.shadow.map.texture:V=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=W.r*j,d+=W.g*j,u+=W.b*j;else if(I.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(I.sh.coefficients[z],j);R++}else if(I.isSunLight){let z=t.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Z=I.shadow,J=e.get(I);J.shadowIntensity=Z.intensity,J.shadowBias=Z.bias,J.shadowNormalBias=Z.normalBias,J.shadowRadius=Z.radius,J.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),n.sunShadow[m]=J,n.sunShadowMap[m]=V;let lt=Z.getViewportCount();for(let Tt=0;Tt<lt;Tt++)n.sunShadowMatrix[x+Tt]=Z.getMatrix(Tt),n.sunShadowCascade[x+Tt]=Z._cascadeData[Tt];x+=lt,m++}n.sun[f]=z,f++}else if(I.isDirectionalLight){let z=t.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Z=I.shadow,J=e.get(I);J.shadowIntensity=Z.intensity,J.shadowBias=Z.bias,J.shadowNormalBias=Z.normalBias,J.shadowRadius=Z.radius,J.shadowMapSize=Z.mapSize,n.directionalShadow[g]=J,n.directionalShadowMap[g]=V,n.directionalShadowMatrix[g]=I.shadow.matrix,w++}n.directional[g]=z,g++}else if(I.isSpotLight){let z=t.get(I);z.position.setFromMatrixPosition(I.matrixWorld),z.color.copy(W).multiplyScalar(j),z.distance=A,z.coneCos=Math.cos(I.angle),z.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),z.decay=I.decay,n.spot[_]=z;let Z=I.shadow;if(I.map&&(n.spotLightMap[b]=I.map,b++,Z.updateMatrices(I),I.castShadow&&P++),n.spotLightMatrix[_]=Z.matrix,I.castShadow){let J=e.get(I);J.shadowIntensity=Z.intensity,J.shadowBias=Z.bias,J.shadowNormalBias=Z.normalBias,J.shadowRadius=Z.radius,J.shadowMapSize=Z.mapSize,n.spotShadow[_]=J,n.spotShadowMap[_]=V,M++}_++}else if(I.isRectAreaLight){let z=t.get(I);z.color.copy(W).multiplyScalar(j),z.halfWidth.set(I.width*.5,0,0),z.halfHeight.set(0,I.height*.5,0),n.rectArea[v]=z,v++}else if(I.isPointLight){let z=t.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),z.distance=I.distance,z.decay=I.decay,I.castShadow){let Z=I.shadow,J=e.get(I);J.shadowIntensity=Z.intensity,J.shadowBias=Z.bias,J.shadowNormalBias=Z.normalBias,J.shadowRadius=Z.radius,J.shadowMapSize=Z.mapSize,J.shadowCameraNear=Z.camera.near,J.shadowCameraFar=Z.camera.far,n.pointShadow[p]=J,n.pointShadowMap[p]=V,n.pointShadowMatrix[p]=I.shadow.matrix,S++}n.point[p]=z,p++}else if(I.isHemisphereLight){let z=t.get(I);z.skyColor.copy(I.color).multiplyScalar(j),z.groundColor.copy(I.groundColor).multiplyScalar(j),n.hemi[y]=z,y++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Rt.LTC_FLOAT_1,n.rectAreaLTC2=Rt.LTC_FLOAT_2):(n.rectAreaLTC1=Rt.LTC_HALF_1,n.rectAreaLTC2=Rt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let L=n.hash;(L.sunLength!==f||L.directionalLength!==g||L.pointLength!==p||L.spotLength!==_||L.rectAreaLength!==v||L.hemiLength!==y||L.numSunShadows!==m||L.numDirectionalShadows!==w||L.numPointShadows!==S||L.numSpotShadows!==M||L.numSpotMaps!==b||L.numLightProbes!==R)&&(n.sun.length=f,n.directional.length=g,n.spot.length=_,n.rectArea.length=v,n.point.length=p,n.hemi.length=y,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=M,n.spotShadowMap.length=M,n.spotLightMatrix.length=M+b-P,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=R,L.sunLength=f,L.directionalLength=g,L.pointLength=p,L.spotLength=_,L.rectAreaLength=v,L.hemiLength=y,L.numSunShadows=m,L.numDirectionalShadows=w,L.numPointShadows=S,L.numSpotShadows=M,L.numSpotMaps=b,L.numLightProbes=R,n.version=lb++)}function c(l,h){let d=0,u=0,f=0,m=0,x=0,g=0,p=h.matrixWorldInverse;for(let _=0,v=l.length;_<v;_++){let y=l[_];if(y.isSunLight){let w=n.sun[d];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(p),d++}else if(y.isDirectionalLight){let w=n.directional[u];w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),u++}else if(y.isSpotLight){let w=n.spot[m];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),m++}else if(y.isRectAreaLight){let w=n.rectArea[x];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(p),o.identity(),r.copy(y.matrixWorld),r.premultiply(p),o.extractRotation(r),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),x++}else if(y.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(p),f++}else if(y.isHemisphereLight){let w=n.hemi[g];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(p),g++}}}return{setup:a,setupView:c,state:n}}function nm(i){let t=new hb(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):e.push(d)}function a(d){n.push(d)}function c(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function l(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function ub(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new nm(i),t.set(s,[a])):r>=o.length?(a=new nm(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var db=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fb=`uniform sampler2D shadow_pass;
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
}`,pb=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],mb=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],im=new ne,ea=new F,Fu=new F;function gb(i,t,e){let n=new ps,s=new Ot,r=new Ot,o=new Be,a=new Tl,c=new Al,l={},h=e.maxTextureSize,d={[vs]:Nn,[Nn]:vs,[Si]:Si},u=new Kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ot},radius:{value:4}},vertexShader:db,fragmentShader:fb}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new en;m.setAttribute("position",new gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ue(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gs;let p=this.type;this.render=function(S,M,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===$f&&(Wt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Gs);let P=i.getRenderTarget(),R=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Vs),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let G=p!==this.type;G&&M.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(W=>W.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,W=S.length;I<W;I++){let j=S[I],A=j.shadow;if(A===void 0){Wt("WebGLShadowMap:",j,"has no shadow.");continue}if(A.autoUpdate===!1&&A.needsUpdate===!1)continue;s.copy(A.mapSize);let V=A.getFrameExtents();s.multiply(V),r.copy(A.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/V.x),s.x=r.x*V.x,A.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/V.y),s.y=r.y*V.y,A.mapSize.y=r.y));let z=i.state.buffers.depth.getReversed();if(A.camera._reversedDepth=z,A.map===null||G===!0){if(A.map!==null&&(A.map.depthTexture!==null&&(A.map.depthTexture.dispose(),A.map.depthTexture=null),A.map.dispose()),this.type===Cr){if(j.isPointLight){Wt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}A.map=new Gn(s.x,s.y,{format:ys,type:di,minFilter:Ln,magFilter:Ln,generateMipmaps:!1}),A.map.texture.name=j.name+".shadowMap",A.map.depthTexture=new Wi(s.x,s.y,jn),A.map.depthTexture.name=j.name+".shadowMapDepth",A.map.depthTexture.format=Gi,A.map.depthTexture.compareFunction=null,A.map.depthTexture.minFilter=dn,A.map.depthTexture.magFilter=dn}else j.isPointLight?(A.map=new ia(s.x),A.map.depthTexture=new Do(s.x,ui)):(A.map=new Gn(s.x,s.y),A.map.depthTexture=new Wi(s.x,s.y,ui)),A.map.depthTexture.name=j.name+".shadowMap",A.map.depthTexture.format=Gi,this.type===Gs?(A.map.depthTexture.compareFunction=z?Eu:wu,A.map.depthTexture.minFilter=Ln,A.map.depthTexture.magFilter=Ln):(A.map.depthTexture.compareFunction=null,A.map.depthTexture.minFilter=dn,A.map.depthTexture.magFilter=dn);A.camera.updateProjectionMatrix()}A.map.isWebGLCubeRenderTarget!==!0&&(A.map.width!==s.x||A.map.height!==s.y)&&A.map.setSize(s.x,s.y);let Z=A.map.isWebGLCubeRenderTarget?6:A.getViewportCount();j.isPointLight!==!0&&A.updateMatrices(j,b);let J=(A.camera.layers.mask&4294967294)!==0?A.camera.layers:b.layers;for(let lt=0;lt<Z;lt++){let Tt=A.getCamera(lt);if(j.isPointLight){let H=A.camera,rt=A.matrix,Y=j.distance||H.far;Y!==H.far&&(H.far=Y,H.updateProjectionMatrix()),ea.setFromMatrixPosition(j.matrixWorld),H.position.copy(ea),Fu.copy(H.position),Fu.add(pb[lt]),H.up.copy(mb[lt]),H.lookAt(Fu),H.updateMatrixWorld(),rt.makeTranslation(-ea.x,-ea.y,-ea.z),im.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),A._frustum.setFromProjectionMatrix(im,H.coordinateSystem,H.reversedDepth)}if(A.map.isWebGLCubeRenderTarget)i.setRenderTarget(A.map,lt),i.clear();else{lt===0&&(i.setRenderTarget(A.map),i.clear());let H=A.getViewport(lt);o.set(r.x*H.x,r.y*H.y,r.x*H.z,r.y*H.w),D.viewport(o)}n=A.getFrustum(lt),y(M,b,Tt,j,J,this.type)}A.isPointLightShadow!==!0&&this.type===Cr&&_(A,b),A.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(P,R,L)};function _(S,M){let b=t.update(x);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new Gn(s.x,s.y,{format:ys,type:di}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(M,null,b,u,x,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(M,null,b,f,x,null)}function v(S,M,b,P){let R=null,L=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(L!==void 0)R=L;else if(R=b.isPointLight===!0?c:a,i.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let D=R.uuid,G=M.uuid,I=l[D];I===void 0&&(I={},l[D]=I);let W=I[G];W===void 0&&(W=R.clone(),I[G]=W,M.addEventListener("dispose",w)),R=W}if(R.visible=M.visible,R.wireframe=M.wireframe,P===Cr?R.side=M.shadowSide!==null?M.shadowSide:M.side:R.side=M.shadowSide!==null?M.shadowSide:d[M.side],R.alphaMap=M.alphaMap,R.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,R.map=M.map,R.clipShadows=M.clipShadows,R.clippingPlanes=M.clippingPlanes,R.clipIntersection=M.clipIntersection,R.displacementMap=M.displacementMap,R.displacementScale=M.displacementScale,R.displacementBias=M.displacementBias,R.wireframeLinewidth=M.wireframeLinewidth,R.linewidth=M.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let D=i.properties.get(R);D.light=b}return R}function y(S,M,b,P,R,L){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&L===Cr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let I=t.update(S),W=S.material;if(Array.isArray(W)){let j=I.groups;for(let A=0,V=j.length;A<V;A++){let z=j[A],Z=W[z.materialIndex];if(Z&&Z.visible){let J=v(S,Z,P,L);S.onBeforeShadow(i,S,M,b,I,J,z),i.renderBufferDirect(b,null,I,J,S,z),S.onAfterShadow(i,S,M,b,I,J,z)}}}else if(W.visible){let j=v(S,W,P,L);S.onBeforeShadow(i,S,M,b,I,j,null),i.renderBufferDirect(b,null,I,j,S,null),S.onAfterShadow(i,S,M,b,I,j,null)}}let G=S.children;for(let I=0,W=G.length;I<W;I++)y(G[I],M,b,P,R,L)}function w(S){S.target.removeEventListener("dispose",w);for(let b in l){let P=l[b],R=S.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function _b(i,t){function e(){let N=!1,st=new Be,et=null,yt=new Be(0,0,0,0);return{setMask:function(mt){et!==mt&&!N&&(i.colorMask(mt,mt,mt,mt),et=mt)},setLocked:function(mt){N=mt},setClear:function(mt,xt,Ht,te,ft){ft===!0&&(mt*=te,xt*=te,Ht*=te),st.set(mt,xt,Ht,te),yt.equals(st)===!1&&(i.clearColor(mt,xt,Ht,te),yt.copy(st))},reset:function(){N=!1,et=null,yt.set(-1,0,0,0)}}}function n(){let N=!1,st=!1,et=null,yt=null,mt=null;return{setReversed:function(xt){if(st!==xt){let Ht=t.get("EXT_clip_control");xt?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT),st=xt;let te=mt;mt=null,this.setClear(te)}},getReversed:function(){return st},setTest:function(xt){xt?U(i.DEPTH_TEST):tt(i.DEPTH_TEST)},setMask:function(xt){et!==xt&&!N&&(i.depthMask(xt),et=xt)},setFunc:function(xt){if(st&&(xt=Tp[xt]),yt!==xt){switch(xt){case hl:i.depthFunc(i.NEVER);break;case ul:i.depthFunc(i.ALWAYS);break;case dl:i.depthFunc(i.LESS);break;case _r:i.depthFunc(i.LEQUAL);break;case fl:i.depthFunc(i.EQUAL);break;case pl:i.depthFunc(i.GEQUAL);break;case ml:i.depthFunc(i.GREATER);break;case gl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}yt=xt}},setLocked:function(xt){N=xt},setClear:function(xt){mt!==xt&&(mt=xt,st&&(xt=1-xt),i.clearDepth(xt))},reset:function(){N=!1,et=null,yt=null,mt=null,st=!1}}}function s(){let N=!1,st=null,et=null,yt=null,mt=null,xt=null,Ht=null,te=null,ft=null;return{setTest:function(Vt){N||(Vt?U(i.STENCIL_TEST):tt(i.STENCIL_TEST))},setMask:function(Vt){st!==Vt&&!N&&(i.stencilMask(Vt),st=Vt)},setFunc:function(Vt,Qt,At){(et!==Vt||yt!==Qt||mt!==At)&&(i.stencilFunc(Vt,Qt,At),et=Vt,yt=Qt,mt=At)},setOp:function(Vt,Qt,At){(xt!==Vt||Ht!==Qt||te!==At)&&(i.stencilOp(Vt,Qt,At),xt=Vt,Ht=Qt,te=At)},setLocked:function(Vt){N=Vt},setClear:function(Vt){ft!==Vt&&(i.clearStencil(Vt),ft=Vt)},reset:function(){N=!1,st=null,et=null,yt=null,mt=null,xt=null,Ht=null,te=null,ft=null}}}let r=new e,o=new n,a=new s,c={},l=new WeakMap,h={},d={},u={},f=new WeakMap,m=[],x=null,g=!1,p=null,_=null,v=null,y=null,w=null,S=null,M=null,b=new Pt(0,0,0),P=0,R=!1,L=null,D=null,G=null,I=null,W=null,j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,V=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(z)[1]),A=V>=1):z.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),A=V>=2);let Z=null,J={},lt=i.getParameter(i.SCISSOR_BOX),Tt=i.getParameter(i.VIEWPORT),H=new Be().fromArray(lt),rt=new Be().fromArray(Tt);function Y(N,st,et,yt){let mt=new Uint8Array(4),xt=i.createTexture();i.bindTexture(N,xt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ht=0;Ht<et;Ht++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(st,0,i.RGBA,1,1,yt,0,i.RGBA,i.UNSIGNED_BYTE,mt):i.texImage2D(st+Ht,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,mt);return xt}let ht={};ht[i.TEXTURE_2D]=Y(i.TEXTURE_2D,i.TEXTURE_2D,1),ht[i.TEXTURE_CUBE_MAP]=Y(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ht[i.TEXTURE_2D_ARRAY]=Y(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ht[i.TEXTURE_3D]=Y(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),U(i.DEPTH_TEST),o.setFunc(_r),gt(!1),Ft(su),U(i.CULL_FACE),kt(Vs);function U(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function tt(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function ct(N,st){return u[N]!==st?(i.bindFramebuffer(N,st),u[N]=st,N===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=st),N===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=st),!0):!1}function K(N,st){let et=m,yt=!1;if(N){et=f.get(st),et===void 0&&(et=[],f.set(st,et));let mt=N.textures;if(et.length!==mt.length||et[0]!==i.COLOR_ATTACHMENT0){for(let xt=0,Ht=mt.length;xt<Ht;xt++)et[xt]=i.COLOR_ATTACHMENT0+xt;et.length=mt.length,yt=!0}}else et[0]!==i.BACK&&(et[0]=i.BACK,yt=!0);yt&&i.drawBuffers(et)}function at(N){return x!==N?(i.useProgram(N),x=N,!0):!1}let wt={[Ws]:i.FUNC_ADD,[Yf]:i.FUNC_SUBTRACT,[Zf]:i.FUNC_REVERSE_SUBTRACT};wt[Kf]=i.MIN,wt[Jf]=i.MAX;let pt={[jf]:i.ZERO,[Qf]:i.ONE,[tp]:i.SRC_COLOR,[lu]:i.SRC_ALPHA,[op]:i.SRC_ALPHA_SATURATE,[sp]:i.DST_COLOR,[np]:i.DST_ALPHA,[ep]:i.ONE_MINUS_SRC_COLOR,[cu]:i.ONE_MINUS_SRC_ALPHA,[rp]:i.ONE_MINUS_DST_COLOR,[ip]:i.ONE_MINUS_DST_ALPHA,[ap]:i.CONSTANT_COLOR,[lp]:i.ONE_MINUS_CONSTANT_COLOR,[cp]:i.CONSTANT_ALPHA,[hp]:i.ONE_MINUS_CONSTANT_ALPHA};function kt(N,st,et,yt,mt,xt,Ht,te,ft,Vt){if(N===Vs){g===!0&&(tt(i.BLEND),g=!1);return}if(g===!1&&(U(i.BLEND),g=!0),N!==qf){if(N!==p||Vt!==R){if((_!==Ws||w!==Ws)&&(i.blendEquation(i.FUNC_ADD),_=Ws,w=Ws),Vt)switch(N){case Pr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ru:i.blendFunc(i.ONE,i.ONE);break;case ou:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case au:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Xt("WebGLState: Invalid blending: ",N);break}else switch(N){case Pr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ru:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ou:Xt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case au:Xt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xt("WebGLState: Invalid blending: ",N);break}v=null,y=null,S=null,M=null,b.set(0,0,0),P=0,p=N,R=Vt}return}mt=mt||st,xt=xt||et,Ht=Ht||yt,(st!==_||mt!==w)&&(i.blendEquationSeparate(wt[st],wt[mt]),_=st,w=mt),(et!==v||yt!==y||xt!==S||Ht!==M)&&(i.blendFuncSeparate(pt[et],pt[yt],pt[xt],pt[Ht]),v=et,y=yt,S=xt,M=Ht),(te.equals(b)===!1||ft!==P)&&(i.blendColor(te.r,te.g,te.b,ft),b.copy(te),P=ft),p=N,R=!1}function Lt(N,st){N.side===Si?tt(i.CULL_FACE):U(i.CULL_FACE);let et=N.side===Nn;st&&(et=!et),gt(et),N.blending===Pr&&N.transparent===!1?kt(Vs):kt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let yt=N.stencilWrite;a.setTest(yt),yt&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),qt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?U(i.SAMPLE_ALPHA_TO_COVERAGE):tt(i.SAMPLE_ALPHA_TO_COVERAGE)}function gt(N){L!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),L=N)}function Ft(N){N!==Wf?(U(i.CULL_FACE),N!==D&&(N===su?i.cullFace(i.BACK):N===Xf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):tt(i.CULL_FACE),D=N}function me(N){N!==G&&(A&&i.lineWidth(N),G=N)}function qt(N,st,et){N?(U(i.POLYGON_OFFSET_FILL),(I!==st||W!==et)&&(I=st,W=et,o.getReversed()&&(st=-st,et=-et),i.polygonOffset(st,et))):tt(i.POLYGON_OFFSET_FILL)}function de(N){N?U(i.SCISSOR_TEST):tt(i.SCISSOR_TEST)}function ce(N){N===void 0&&(N=i.TEXTURE0+j-1),Z!==N&&(i.activeTexture(N),Z=N)}function jt(N,st,et){et===void 0&&(Z===null?et=i.TEXTURE0+j-1:et=Z);let yt=J[et];yt===void 0&&(yt={type:void 0,texture:void 0},J[et]=yt),(yt.type!==N||yt.texture!==st)&&(Z!==et&&(i.activeTexture(et),Z=et),i.bindTexture(N,st||ht[N]),yt.type=N,yt.texture=st)}function k(){let N=J[Z];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Ae(){try{i.compressedTexImage2D(...arguments)}catch(N){Xt("WebGLState:",N)}}function fe(){try{i.compressedTexImage3D(...arguments)}catch(N){Xt("WebGLState:",N)}}function ge(){try{i.texSubImage2D(...arguments)}catch(N){Xt("WebGLState:",N)}}function Et(){try{i.texSubImage3D(...arguments)}catch(N){Xt("WebGLState:",N)}}function Le(){try{i.compressedTexSubImage2D(...arguments)}catch(N){Xt("WebGLState:",N)}}function Gt(){try{i.compressedTexSubImage3D(...arguments)}catch(N){Xt("WebGLState:",N)}}function zt(){try{i.texStorage2D(...arguments)}catch(N){Xt("WebGLState:",N)}}function C(){try{i.texStorage3D(...arguments)}catch(N){Xt("WebGLState:",N)}}function E(){try{i.texImage2D(...arguments)}catch(N){Xt("WebGLState:",N)}}function $(){try{i.texImage3D(...arguments)}catch(N){Xt("WebGLState:",N)}}function dt(N){return d[N]!==void 0?d[N]:i.getParameter(N)}function ot(N,st){d[N]!==st&&(i.pixelStorei(N,st),d[N]=st)}function _t(N){H.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),H.copy(N))}function bt(N){rt.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),rt.copy(N))}function nt(N,st){let et=l.get(st);et===void 0&&(et=new WeakMap,l.set(st,et));let yt=et.get(N);yt===void 0&&(yt=i.getUniformBlockIndex(st,N.name),i.uniformBlockBinding(st,yt,yt),et.set(N,yt))}function it(N,st,et){let mt=l.get(st).get(N);c[mt]!==et&&(i.bindBufferBase(i.UNIFORM_BUFFER,mt,et),c[mt]=et)}function vt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},Z=null,J={},u={},c={},f=new WeakMap,m=[],x=null,g=!1,p=null,_=null,v=null,y=null,w=null,S=null,M=null,b=new Pt(0,0,0),P=0,R=!1,L=null,D=null,G=null,I=null,W=null,H.set(0,0,i.canvas.width,i.canvas.height),rt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:U,disable:tt,bindFramebuffer:ct,drawBuffers:K,useProgram:at,setBlending:kt,setMaterial:Lt,setFlipSided:gt,setCullFace:Ft,setLineWidth:me,setPolygonOffset:qt,setScissorTest:de,activeTexture:ce,bindTexture:jt,unbindTexture:k,compressedTexImage2D:Ae,compressedTexImage3D:fe,texImage2D:E,texImage3D:$,pixelStorei:ot,getParameter:dt,updateUBOMapping:nt,uniformBlockBinding:it,texStorage2D:zt,texStorage3D:C,texSubImage2D:ge,texSubImage3D:Et,compressedTexSubImage2D:Le,compressedTexSubImage3D:Gt,scissor:_t,viewport:bt,reset:vt}}function xb(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ot,h=new WeakMap,d=new Set,u,f=new WeakMap,m=new Set,x=new FinalizationRegistry(C=>m.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(C,E){return g?new OffscreenCanvas(C,E):wo("canvas")}function _(C,E,$){let dt=1,ot=zt(C);if((ot.width>$||ot.height>$)&&(dt=$/Math.max(ot.width,ot.height)),dt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let _t=Math.floor(dt*ot.width),bt=Math.floor(dt*ot.height);u===void 0&&(u=p(_t,bt));let nt=E?p(_t,bt):u;return nt.width=_t,nt.height=bt,nt.getContext("2d").drawImage(C,0,0,_t,bt),Wt("WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+_t+"x"+bt+")."),nt}else return"data"in C&&Wt("WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),C;return C}function v(C){return C.generateMipmaps}function y(C){i.generateMipmap(C)}function w(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(C,E,$,dt,ot,_t=!1){if(C!==null){if(i[C]!==void 0)return i[C];Wt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let bt;dt&&(bt=t.get("EXT_texture_norm16"),bt||Wt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let nt=E;if(E===i.RED&&($===i.FLOAT&&(nt=i.R32F),$===i.HALF_FLOAT&&(nt=i.R16F),$===i.UNSIGNED_BYTE&&(nt=i.R8),$===i.UNSIGNED_SHORT&&bt&&(nt=bt.R16_EXT),$===i.SHORT&&bt&&(nt=bt.R16_SNORM_EXT)),E===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(nt=i.R8UI),$===i.UNSIGNED_SHORT&&(nt=i.R16UI),$===i.UNSIGNED_INT&&(nt=i.R32UI),$===i.BYTE&&(nt=i.R8I),$===i.SHORT&&(nt=i.R16I),$===i.INT&&(nt=i.R32I)),E===i.RG&&($===i.FLOAT&&(nt=i.RG32F),$===i.HALF_FLOAT&&(nt=i.RG16F),$===i.UNSIGNED_BYTE&&(nt=i.RG8),$===i.UNSIGNED_SHORT&&bt&&(nt=bt.RG16_EXT),$===i.SHORT&&bt&&(nt=bt.RG16_SNORM_EXT)),E===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(nt=i.RG8UI),$===i.UNSIGNED_SHORT&&(nt=i.RG16UI),$===i.UNSIGNED_INT&&(nt=i.RG32UI),$===i.BYTE&&(nt=i.RG8I),$===i.SHORT&&(nt=i.RG16I),$===i.INT&&(nt=i.RG32I)),E===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(nt=i.RGB8UI),$===i.UNSIGNED_SHORT&&(nt=i.RGB16UI),$===i.UNSIGNED_INT&&(nt=i.RGB32UI),$===i.BYTE&&(nt=i.RGB8I),$===i.SHORT&&(nt=i.RGB16I),$===i.INT&&(nt=i.RGB32I)),E===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(nt=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(nt=i.RGBA16UI),$===i.UNSIGNED_INT&&(nt=i.RGBA32UI),$===i.BYTE&&(nt=i.RGBA8I),$===i.SHORT&&(nt=i.RGBA16I),$===i.INT&&(nt=i.RGBA32I)),E===i.RGB&&($===i.UNSIGNED_SHORT&&bt&&(nt=bt.RGB16_EXT),$===i.SHORT&&bt&&(nt=bt.RGB16_SNORM_EXT),$===i.UNSIGNED_INT_5_9_9_9_REV&&(nt=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(nt=i.R11F_G11F_B10F)),E===i.RGBA){let it=_t?So:ae.getTransfer(ot);$===i.FLOAT&&(nt=i.RGBA32F),$===i.HALF_FLOAT&&(nt=i.RGBA16F),$===i.UNSIGNED_BYTE&&(nt=it===ve?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT&&bt&&(nt=bt.RGBA16_EXT),$===i.SHORT&&bt&&(nt=bt.RGBA16_SNORM_EXT),$===i.UNSIGNED_SHORT_4_4_4_4&&(nt=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(nt=i.RGB5_A1)}return(nt===i.R16F||nt===i.R32F||nt===i.RG16F||nt===i.RG32F||nt===i.RGBA16F||nt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function M(C,E){let $;return C?E===null||E===ui||E===$s?$=i.DEPTH24_STENCIL8:E===jn?$=i.DEPTH32F_STENCIL8:E===Lr&&($=i.DEPTH24_STENCIL8,Wt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ui||E===$s?$=i.DEPTH_COMPONENT24:E===jn?$=i.DEPTH_COMPONENT32F:E===Lr&&($=i.DEPTH_COMPONENT16),$}function b(C,E){return v(C)===!0||C.isFramebufferTexture&&C.minFilter!==dn&&C.minFilter!==Ln?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function P(C){let E=new WeakRef(C);n.get(C).__ref=E,m.add(E),x.register(C,E,E)}function R(C){let E=n.get(C).__ref;E!==void 0&&(m.delete(E),x.unregister(E))}function L(C){G(C.target)}function D(C){I(C.target)}function G(C){C.removeEventListener("dispose",L),R(C),j(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&d.delete(C)}function I(C){C.removeEventListener("dispose",D),R(C),V(C)}function W(){for(let C of m){let E=C.deref();E!==void 0&&(E.isRenderTarget===!0?I(E):G(E))}m.clear(),d.clear()}function j(C){let E=n.get(C);if(E.__webglInit===void 0)return;let $=C.source,dt=f.get($);if(dt){let ot=dt[E.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&A(C),Object.keys(dt).length===0&&f.delete($)}n.remove(C)}function A(C){let E=n.get(C);i.deleteTexture(E.__webglTexture);let $=C.source,dt=f.get($);delete dt[E.__cacheKey],o.memory.textures--}function V(C){let E=n.get(C);E.__depthDisposeCallback&&E.__depthDisposeCallback();let $=C.depthTexture;if($&&$.renderTarget===C&&G($),C.isWebGLCubeRenderTarget)for(let ot=0;ot<6;ot++){if(Array.isArray(E.__webglFramebuffer[ot]))for(let _t=0;_t<E.__webglFramebuffer[ot].length;_t++)i.deleteFramebuffer(E.__webglFramebuffer[ot][_t]);else i.deleteFramebuffer(E.__webglFramebuffer[ot]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[ot])}else{if(Array.isArray(E.__webglFramebuffer))for(let ot=0;ot<E.__webglFramebuffer.length;ot++)i.deleteFramebuffer(E.__webglFramebuffer[ot]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ot=0;ot<E.__webglColorRenderbuffer.length;ot++)E.__webglColorRenderbuffer[ot]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[ot]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let dt=C.textures;for(let ot=0,_t=dt.length;ot<_t;ot++){let bt=n.get(dt[ot]);bt.__webglTexture&&(i.deleteTexture(bt.__webglTexture),o.memory.textures--),n.remove(dt[ot])}n.remove(C)}let z=0;function Z(){z=0}function J(){return z}function lt(C){z=C}function Tt(){let C=z;return C>=s.maxTextures&&Wt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,C}function H(C){let E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.mipmapsAutoUpdate),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function rt(C,E){let $=n.get(C);if(C.isVideoTexture&&Le(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&$.__version!==C.version){let dt=C.image;if(dt===null)Wt("WebGLRenderer: Texture marked for update but no image data found.");else if(dt.complete===!1)Wt("WebGLRenderer: Texture marked for update but image is incomplete");else{Lt($,C,E);return}}else C.isExternalTexture&&($.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+E)}function Y(C,E){let $=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&$.__version!==C.version){Lt($,C,E);return}else C.isExternalTexture&&($.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+E)}function ht(C,E){let $=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&$.__version!==C.version){Lt($,C,E);return}e.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+E)}function U(C,E){let $=n.get(C);if(C.version>0&&$.__version!==C.version){gt($,C,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+E)}let tt={[_l]:i.REPEAT,[vi]:i.CLAMP_TO_EDGE,[xl]:i.MIRRORED_REPEAT},ct={[dn]:i.NEAREST,[fp]:i.NEAREST_MIPMAP_NEAREST,[Yo]:i.NEAREST_MIPMAP_LINEAR,[Ln]:i.LINEAR,[Gl]:i.LINEAR_MIPMAP_NEAREST,[qi]:i.LINEAR_MIPMAP_LINEAR},K={[_p]:i.NEVER,[Tu]:i.ALWAYS,[xp]:i.LESS,[wu]:i.LEQUAL,[vp]:i.EQUAL,[Eu]:i.GEQUAL,[yp]:i.GREATER,[Mp]:i.NOTEQUAL};function at(C,E){if(E.type===jn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Ln||E.magFilter===Gl||E.magFilter===Yo||E.magFilter===qi||E.minFilter===Ln||E.minFilter===Gl||E.minFilter===Yo||E.minFilter===qi)&&Wt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,tt[E.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,tt[E.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,tt[E.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,ct[E.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,ct[E.minFilter]),E.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,K[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===dn||E.minFilter!==Yo&&E.minFilter!==qi||E.type===jn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let $=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function wt(C,E){let $=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",L),P(E));let dt=E.source,ot=f.get(dt);ot===void 0&&(ot={},f.set(dt,ot));let _t=H(E);if(_t!==C.__cacheKey){ot[_t]===void 0&&(ot[_t]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,$=!0),ot[_t].usedTimes++;let bt=ot[C.__cacheKey];bt!==void 0&&(ot[C.__cacheKey].usedTimes--,bt.usedTimes===0&&A(E)),C.__cacheKey=_t,C.__webglTexture=ot[_t].texture}return $}function pt(C,E,$){return Math.floor(Math.floor(C/$)/E)}function kt(C,E,$,dt){let _t=C.updateRanges;if(_t.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,$,dt,E.data);else{_t.sort((N,st)=>N.start-st.start);let bt=0;for(let N=1;N<_t.length;N++){let st=_t[bt],et=_t[N],yt=st.start+st.count,mt=pt(et.start,E.width,4),xt=pt(st.start,E.width,4);et.start<=yt+1&&mt===xt&&pt(et.start+et.count-1,E.width,4)===mt?st.count=Math.max(st.count,et.start+et.count-st.start):(++bt,_t[bt]=et)}_t.length=bt+1;let nt=e.getParameter(i.UNPACK_ROW_LENGTH),it=e.getParameter(i.UNPACK_SKIP_PIXELS),vt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let N=0,st=_t.length;N<st;N++){let et=_t[N],yt=Math.floor(et.start/4),mt=Math.ceil(et.count/4),xt=yt%E.width,Ht=Math.floor(yt/E.width),te=mt,ft=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,xt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ht),e.texSubImage2D(i.TEXTURE_2D,0,xt,Ht,te,ft,$,dt,E.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,nt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,it),e.pixelStorei(i.UNPACK_SKIP_ROWS,vt)}}function Lt(C,E,$){let dt=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(dt=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(dt=i.TEXTURE_3D);let ot=wt(C,E),_t=E.source;e.bindTexture(dt,C.__webglTexture,i.TEXTURE0+$);let bt=n.get(_t);if(_t.version!==bt.__version||ot===!0){if(e.activeTexture(i.TEXTURE0+$),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let ft=ae.getPrimaries(ae.workingColorSpace),Vt=E.colorSpace===Zi?null:ae.getPrimaries(E.colorSpace),Qt=E.colorSpace===Zi||ft===Vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt)}e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let it=_(E.image,!1,s.maxTextureSize);it=Gt(E,it);let vt=r.convert(E.format,E.colorSpace),N=r.convert(E.type),st=S(E.internalFormat,vt,N,E.normalized,E.colorSpace,E.isVideoTexture);at(dt,E);let et,yt=E.mipmaps,mt=E.isVideoTexture!==!0,xt=bt.__version===void 0||ot===!0,Ht=_t.dataReady,te=b(E,it);if(E.isDepthTexture)st=M(E.format===Yi,E.type),xt&&(mt?e.texStorage2D(i.TEXTURE_2D,1,st,it.width,it.height):e.texImage2D(i.TEXTURE_2D,0,st,it.width,it.height,0,vt,N,null));else if(E.isDataTexture)if(yt.length>0){mt&&xt&&e.texStorage2D(i.TEXTURE_2D,te,st,yt[0].width,yt[0].height);for(let ft=0,Vt=yt.length;ft<Vt;ft++)et=yt[ft],mt?Ht&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,et.width,et.height,vt,N,et.data):e.texImage2D(i.TEXTURE_2D,ft,st,et.width,et.height,0,vt,N,et.data);E.generateMipmaps=!1}else mt?(xt&&e.texStorage2D(i.TEXTURE_2D,te,st,it.width,it.height),Ht&&kt(E,it,vt,N)):e.texImage2D(i.TEXTURE_2D,0,st,it.width,it.height,0,vt,N,it.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){mt&&xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,te,st,yt[0].width,yt[0].height,it.depth);for(let ft=0,Vt=yt.length;ft<Vt;ft++)if(et=yt[ft],E.format!==fi)if(vt!==null)if(mt){if(Ht)if(E.layerUpdates.size>0){let Qt=Uu(et.width,et.height,E.format,E.type);for(let At of E.layerUpdates){let be=et.data.subarray(At*Qt/et.data.BYTES_PER_ELEMENT,(At+1)*Qt/et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,At,et.width,et.height,1,vt,be)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,et.width,et.height,it.depth,vt,et.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ft,st,et.width,et.height,it.depth,0,et.data,0,0);else Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else mt?Ht&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,et.width,et.height,it.depth,vt,N,et.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ft,st,et.width,et.height,it.depth,0,vt,N,et.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{mt&&xt&&e.texStorage2D(i.TEXTURE_2D,te,st,yt[0].width,yt[0].height);for(let ft=0,Vt=yt.length;ft<Vt;ft++)et=yt[ft],E.format!==fi?vt!==null?mt?Ht&&e.compressedTexSubImage2D(i.TEXTURE_2D,ft,0,0,et.width,et.height,vt,et.data):e.compressedTexImage2D(i.TEXTURE_2D,ft,st,et.width,et.height,0,et.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):mt?Ht&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,et.width,et.height,vt,N,et.data):e.texImage2D(i.TEXTURE_2D,ft,st,et.width,et.height,0,vt,N,et.data)}else if(E.isDataArrayTexture)if(mt){if(xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,te,st,it.width,it.height,it.depth),Ht)if(E.layerUpdates.size>0){let ft=Uu(it.width,it.height,E.format,E.type);for(let Vt of E.layerUpdates){let Qt=it.data.subarray(Vt*ft/it.data.BYTES_PER_ELEMENT,(Vt+1)*ft/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Vt,it.width,it.height,1,vt,N,Qt)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,vt,N,it.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,st,it.width,it.height,it.depth,0,vt,N,it.data);else if(E.isData3DTexture)mt?(xt&&e.texStorage3D(i.TEXTURE_3D,te,st,it.width,it.height,it.depth),Ht&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,vt,N,it.data)):e.texImage3D(i.TEXTURE_3D,0,st,it.width,it.height,it.depth,0,vt,N,it.data);else if(E.isFramebufferTexture){if(xt)if(mt)e.texStorage2D(i.TEXTURE_2D,te,st,it.width,it.height);else{let ft=it.width,Vt=it.height;for(let Qt=0;Qt<te;Qt++)e.texImage2D(i.TEXTURE_2D,Qt,st,ft,Vt,0,vt,N,null),ft>>=1,Vt>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in i){let ft=i.canvas;if(ft.hasAttribute("layoutsubtree")||ft.setAttribute("layoutsubtree","true"),it.parentNode!==ft){ft.appendChild(it),d.add(E),ft.onpaint=Vt=>{let Qt=Vt.changedElements;for(let At of d)Qt.includes(At.image)&&(At.needsUpdate=!0)},ft.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,it);else{let Qt=i.RGBA,At=i.RGBA,be=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Qt,At,be,it)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(yt.length>0){if(mt&&xt){let ft=zt(yt[0]);e.texStorage2D(i.TEXTURE_2D,te,st,ft.width,ft.height)}for(let ft=0,Vt=yt.length;ft<Vt;ft++)et=yt[ft],mt?Ht&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,vt,N,et):e.texImage2D(i.TEXTURE_2D,ft,st,vt,N,et);E.generateMipmaps=!1}else if(mt){if(xt){let ft=zt(it);e.texStorage2D(i.TEXTURE_2D,te,st,ft.width,ft.height)}Ht&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt,N,it)}else e.texImage2D(i.TEXTURE_2D,0,st,vt,N,it);v(E)&&E.mipmapsAutoUpdate===!0&&y(dt),bt.__version=_t.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function gt(C,E,$){if(E.image.length!==6)return;let dt=wt(C,E),ot=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+$);let _t=n.get(ot);if(ot.version!==_t.__version||dt===!0){e.activeTexture(i.TEXTURE0+$);let bt=ae.getPrimaries(ae.workingColorSpace),nt=E.colorSpace===Zi?null:ae.getPrimaries(E.colorSpace),it=E.colorSpace===Zi||bt===nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let vt=E.isCompressedTexture||E.image[0].isCompressedTexture,N=E.image[0]&&E.image[0].isDataTexture,st=[];for(let At=0;At<6;At++)!vt&&!N?st[At]=_(E.image[At],!0,s.maxCubemapSize):st[At]=N?E.image[At].image:E.image[At],st[At]=Gt(E,st[At]);let et=st[0],yt=r.convert(E.format,E.colorSpace),mt=r.convert(E.type),xt=S(E.internalFormat,yt,mt,E.normalized,E.colorSpace),Ht=E.isVideoTexture!==!0,te=_t.__version===void 0||dt===!0,ft=ot.dataReady,Vt=b(E,et);at(i.TEXTURE_CUBE_MAP,E);let Qt;if(E.isDepthTexture){if(xt=M(E.format===Yi,E.type),te)if(Ht)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,xt,et.width,et.height);else for(let At=0;At<6;At++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,xt,et.width,et.height,0,yt,mt,null)}else if(vt){Ht&&te&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Vt,xt,et.width,et.height);for(let At=0;At<6;At++){Qt=st[At].mipmaps;for(let be=0;be<Qt.length;be++){let cn=Qt[be];E.format!==fi?yt!==null?Ht?ft&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,be,0,0,cn.width,cn.height,yt,cn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,be,xt,cn.width,cn.height,0,cn.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ht?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,be,0,0,cn.width,cn.height,yt,mt,cn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,be,xt,cn.width,cn.height,0,yt,mt,cn.data)}}}else{if(Qt=E.mipmaps,Ht&&te){Qt.length>0&&Vt++;let At=zt(st[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Vt,xt,At.width,At.height)}for(let At=0;At<6;At++)if(N){Ht?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,st[At].width,st[At].height,yt,mt,st[At].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,xt,st[At].width,st[At].height,0,yt,mt,st[At].data);for(let be=0;be<Qt.length;be++){let ss=Qt[be].image[At].image;Ht?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,be+1,0,0,ss.width,ss.height,yt,mt,ss.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,be+1,xt,ss.width,ss.height,0,yt,mt,ss.data)}}else{Ht?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,yt,mt,st[At]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,xt,yt,mt,st[At]);for(let be=0;be<Qt.length;be++){let cn=Qt[be];Ht?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,be+1,0,0,yt,mt,cn.image[At]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,be+1,xt,yt,mt,cn.image[At])}}}v(E)&&E.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),_t.__version=ot.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function Ft(C,E,$,dt,ot,_t){let bt=r.convert($.format,$.colorSpace),nt=r.convert($.type),it=S($.internalFormat,bt,nt,$.normalized,$.colorSpace),vt=n.get(E),N=n.get($);if(N.__renderTarget=E,!vt.__hasExternalTextures){let st=Math.max(1,E.width>>_t),et=Math.max(1,E.height>>_t);ot===i.TEXTURE_3D||ot===i.TEXTURE_2D_ARRAY?e.texImage3D(ot,_t,it,st,et,E.depth,0,bt,nt,null):e.texImage2D(ot,_t,it,st,et,0,bt,nt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),Et(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,ot,N.__webglTexture,0,ge(E)):(ot===i.TEXTURE_2D||ot>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,dt,ot,N.__webglTexture,_t),e.bindFramebuffer(i.FRAMEBUFFER,null)}function me(C,E,$){if(i.bindRenderbuffer(i.RENDERBUFFER,C),E.depthBuffer){let dt=E.depthTexture,ot=dt&&dt.isDepthTexture?dt.type:null,_t=M(E.stencilBuffer,ot),bt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Et(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ge(E),_t,E.width,E.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,ge(E),_t,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,_t,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,bt,i.RENDERBUFFER,C)}else{let dt=E.textures;for(let ot=0;ot<dt.length;ot++){let _t=dt[ot],bt=r.convert(_t.format,_t.colorSpace),nt=r.convert(_t.type),it=S(_t.internalFormat,bt,nt,_t.normalized,_t.colorSpace);Et(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ge(E),it,E.width,E.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,ge(E),it,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,it,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function qt(C,E,$){let dt=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ot=n.get(E.depthTexture);ot.__renderTarget=E;let _t=dt?E.depthTexture.image[0]:E.depthTexture.image;(!ot.__webglTexture||_t.width!==E.width||_t.height!==E.height)&&(_t.width=E.width,_t.height=E.height,E.depthTexture.needsUpdate=!0),dt?U(E.depthTexture,0):rt(E.depthTexture,0);let bt=ot.__webglTexture,nt=ge(E),it=dt?i.TEXTURE_CUBE_MAP_POSITIVE_X+$:i.TEXTURE_2D,vt=E.depthTexture.format===Yi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===Gi)Et(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,it,bt,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,vt,it,bt,0);else if(E.depthTexture.format===Yi)Et(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,it,bt,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,vt,it,bt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function de(C){let E=n.get(C),$=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){let dt=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),dt){let ot=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,dt.removeEventListener("dispose",ot)};dt.addEventListener("dispose",ot),E.__depthDisposeCallback=ot}E.__boundDepthTexture=dt}if(C.depthTexture&&!E.__autoAllocateDepthBuffer)if($)for(let dt=0;dt<6;dt++)qt(E.__webglFramebuffer[dt],C,dt);else C.texture.mipmaps.length>0?qt(E.__webglFramebuffer[0],C,0):qt(E.__webglFramebuffer,C,0);else if($){E.__webglDepthbuffer=[];for(let dt=0;dt<6;dt++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[dt]),E.__webglDepthbuffer[dt]===void 0)E.__webglDepthbuffer[dt]=i.createRenderbuffer(),me(E.__webglDepthbuffer[dt],C,!1);else{let ot=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=E.__webglDepthbuffer[dt];i.bindRenderbuffer(i.RENDERBUFFER,_t),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,_t)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),me(E.__webglDepthbuffer,C,!1);else{let ot=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,_t),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,_t)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ce(C,E,$){let dt=n.get(C);E!==void 0&&Ft(dt.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&de(C)}function jt(C){let E=C.texture,$=n.get(C),dt=n.get(E);C.addEventListener("dispose",D),P(C);let ot=C.textures,_t=C.isWebGLCubeRenderTarget===!0,bt=ot.length>1;if(bt||(dt.__webglTexture===void 0&&(dt.__webglTexture=i.createTexture()),dt.__version=E.version,o.memory.textures++),_t){$.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(E.mipmaps.length>0){$.__webglFramebuffer[nt]=[];for(let it=0;it<E.mipmaps.length;it++)$.__webglFramebuffer[nt][it]=i.createFramebuffer()}else $.__webglFramebuffer[nt]=i.createFramebuffer()}else{if(E.mipmaps.length>0){$.__webglFramebuffer=[];for(let nt=0;nt<E.mipmaps.length;nt++)$.__webglFramebuffer[nt]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(bt)for(let nt=0,it=ot.length;nt<it;nt++){let vt=n.get(ot[nt]);vt.__webglTexture===void 0&&(vt.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&Et(C)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let nt=0;nt<ot.length;nt++){let it=ot[nt];$.__webglColorRenderbuffer[nt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[nt]);let vt=r.convert(it.format,it.colorSpace),N=r.convert(it.type),st=S(it.internalFormat,vt,N,it.normalized,it.colorSpace,C.isXRRenderTarget===!0),et=ge(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,et,st,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.RENDERBUFFER,$.__webglColorRenderbuffer[nt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),me($.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(_t){e.bindTexture(i.TEXTURE_CUBE_MAP,dt.__webglTexture),at(i.TEXTURE_CUBE_MAP,E);for(let nt=0;nt<6;nt++)if(E.mipmaps.length>0)for(let it=0;it<E.mipmaps.length;it++)Ft($.__webglFramebuffer[nt][it],C,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,it);else Ft($.__webglFramebuffer[nt],C,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);v(E)?y(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(bt){for(let nt=0,it=ot.length;nt<it;nt++){let vt=ot[nt],N=n.get(vt),st=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(st=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(st,N.__webglTexture),at(st,vt),Ft($.__webglFramebuffer,C,vt,i.COLOR_ATTACHMENT0+nt,st,0),v(vt)&&y(st)}e.unbindTexture()}else{let nt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(nt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(nt,dt.__webglTexture),at(nt,E),E.mipmaps.length>0)for(let it=0;it<E.mipmaps.length;it++)Ft($.__webglFramebuffer[it],C,E,i.COLOR_ATTACHMENT0,nt,it);else Ft($.__webglFramebuffer,C,E,i.COLOR_ATTACHMENT0,nt,0);v(E)?y(nt):E.mipmaps.length>0&&i.texParameteri(nt,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&de(C)}function k(C){let E=C.textures;for(let $=0,dt=E.length;$<dt;$++){let ot=E[$];if(v(ot)&&ot.mipmapsAutoUpdate===!0){let _t=w(C),bt=n.get(ot).__webglTexture;e.bindTexture(_t,bt),y(_t),e.unbindTexture()}}}let Ae=[];function fe(C){if(C.samples>0){if(Et(C)===!1){let E=C.textures,$=C.width,dt=C.height,ot=i.COLOR_BUFFER_BIT,_t=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=n.get(C),nt=E.length>1;if(nt)for(let vt=0;vt<E.length;vt++)e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let vt=0;vt<E.length;vt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ot|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ot|=i.STENCIL_BUFFER_BIT)),nt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,bt.__webglColorRenderbuffer[vt]);let N=n.get(E[vt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,N,0)}i.blitFramebuffer(0,0,$,dt,0,0,$,dt,ot,i.NEAREST),c===!0&&(Ae.length=0,Ae.push(i.COLOR_ATTACHMENT0+vt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Ae.push(_t),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ae))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),nt)for(let vt=0;vt<E.length;vt++){e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,bt.__webglColorRenderbuffer[vt]);let N=n.get(E[vt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,N,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){let E=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function ge(C){return Math.min(s.maxSamples,C.samples)}function Et(C){let E=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Le(C){let E=o.render.frame;h.get(C)!==E&&(h.set(C,E),C.update())}function Gt(C,E){let $=C.colorSpace,dt=C.format,ot=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||$!==bo&&$!==Zi&&(ae.getTransfer($)===ve?(dt!==fi||ot!==Fn)&&Wt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xt("WebGLTextures: Unsupported texture color space:",$)),E}function zt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=Tt,this.resetTextureUnits=Z,this.getTextureUnits=J,this.setTextureUnits=lt,this.setTexture2D=rt,this.setTexture2DArray=Y,this.setTexture3D=ht,this.setTextureCube=U,this.rebindTextures=ce,this.setupRenderTarget=jt,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=fe,this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=Ft,this.useMultisampledRTT=Et,this.dispose=W}function vb(i,t){function e(n,s=Zi){let r,o=ae.getTransfer(s);if(n===Fn)return i.UNSIGNED_BYTE;if(n===Wl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Xl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===yu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Mu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===xu)return i.BYTE;if(n===vu)return i.SHORT;if(n===Lr)return i.UNSIGNED_SHORT;if(n===Vl)return i.INT;if(n===ui)return i.UNSIGNED_INT;if(n===jn)return i.FLOAT;if(n===di)return i.HALF_FLOAT;if(n===bu)return i.ALPHA;if(n===Su)return i.RGB;if(n===fi)return i.RGBA;if(n===Gi)return i.DEPTH_COMPONENT;if(n===Yi)return i.DEPTH_STENCIL;if(n===$l)return i.RED;if(n===ql)return i.RED_INTEGER;if(n===ys)return i.RG;if(n===Yl)return i.RG_INTEGER;if(n===Zl)return i.RGBA_INTEGER;if(n===Zo||n===Ko||n===Jo||n===jo)if(o===ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Zo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Zo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ko)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Jo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===jo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Kl||n===Jl||n===jl||n===Ql)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Kl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Jl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===jl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ql)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===tc||n===ec||n===nc||n===ic||n===sc||n===Qo||n===rc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===tc||n===ec)return o===ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===nc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ic)return r.COMPRESSED_R11_EAC;if(n===sc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Qo)return r.COMPRESSED_RG11_EAC;if(n===rc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===oc||n===ac||n===lc||n===cc||n===hc||n===uc||n===dc||n===fc||n===pc||n===mc||n===gc||n===_c||n===xc||n===vc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===oc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ac)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===lc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===cc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===hc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===uc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===dc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===fc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===pc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===mc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===gc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===_c)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===xc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===vc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===yc||n===Mc||n===bc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===yc)return o===ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Mc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===bc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Sc||n===wc||n===ta||n===Ec)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Sc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===wc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ta)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ec)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===$s?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var yb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Mb=`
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

}`,Wu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new No(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Kn({vertexShader:yb,fragmentShader:Mb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ue(new ms(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xu=class extends ci{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,m=null,x=typeof XRWebGLBinding<"u",g=new Wu,p={},_=e.getContextAttributes(),v=null,y=null,w=[],S=[],M=new Ot,b=null,P=null,R=new Pn;R.viewport=new Be;let L=new Pn;L.viewport=new Be;let D=[R,L],G=new kl,I=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let rt=w[H];return rt===void 0&&(rt=new Sr,w[H]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(H){let rt=w[H];return rt===void 0&&(rt=new Sr,w[H]=rt),rt.getGripSpace()},this.getHand=function(H){let rt=w[H];return rt===void 0&&(rt=new Sr,w[H]=rt),rt.getHandSpace()};function j(H){let rt=S.indexOf(H.inputSource);if(rt===-1)return;let Y=w[rt];Y!==void 0&&(Y.update(H.inputSource,H.frame,l||o),Y.dispatchEvent({type:H.type,data:H.inputSource}))}function A(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",A),s.removeEventListener("inputsourceschange",V);for(let H=0;H<w.length;H++){let rt=S[H];rt!==null&&(S[H]=null,w[H].disconnect(rt))}I=null,W=null,g.reset();for(let H in p)delete p[H];if(t.setRenderTarget(v),f=null,u=null,d=null,s=null,y=null,Tt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(M.width,M.height,!1),P!==null){let H=P.camera;H.fov=P.fov,H.zoom=P.zoom,H.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&Wt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,n.isPresenting===!0&&Wt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(H){l=H},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",A),s.addEventListener("inputsourceschange",V),_.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(M),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Y=null,ht=null,U=null;_.depth&&(U=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Y=_.stencil?Yi:Gi,ht=_.stencil?$s:ui);let tt={colorFormat:e.RGBA8,depthFormat:U,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(tt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new Gn(u.textureWidth,u.textureHeight,{format:fi,type:Fn,depthTexture:new Wi(u.textureWidth,u.textureHeight,ht,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Y={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Y),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Gn(f.framebufferWidth,f.framebufferHeight,{format:fi,type:Fn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Tt.setContext(s),Tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function V(H){for(let rt=0;rt<H.removed.length;rt++){let Y=H.removed[rt],ht=S.indexOf(Y);ht>=0&&(S[ht]=null,w[ht].disconnect(Y))}for(let rt=0;rt<H.added.length;rt++){let Y=H.added[rt],ht=S.indexOf(Y);if(ht===-1){for(let tt=0;tt<w.length;tt++)if(tt>=S.length){S.push(Y),ht=tt;break}else if(S[tt]===null){S[tt]=Y,ht=tt;break}if(ht===-1)break}let U=w[ht];U&&U.connect(Y)}}function z(H,rt){rt===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(rt.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let rt=H.near,Y=H.far;g.texture!==null&&(g.depthNear>0&&(rt=g.depthNear),g.depthFar>0&&(Y=g.depthFar)),G.near=L.near=R.near=rt,G.far=L.far=R.far=Y,(I!==G.near||W!==G.far)&&(s.updateRenderState({depthNear:G.near,depthFar:G.far}),I=G.near,W=G.far),G.layers.mask=H.layers.mask|6,R.layers.mask=G.layers.mask&-5,L.layers.mask=G.layers.mask&-3;let ht=H.parent,U=G.cameras;z(G,ht);for(let tt=0;tt<U.length;tt++)z(U[tt],ht);G.projectionMatrix.copy(R.projectionMatrix),G.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&H.isPerspectiveCamera&&(P={camera:H,fov:H.fov,zoom:H.zoom}),Z(H,G,ht)};function Z(H,rt,Y){Y===null?H.matrix.copy(rt.matrixWorld):(H.matrix.copy(Y.matrixWorld),H.matrix.invert(),H.matrix.multiply(rt.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(rt.projectionMatrix),H.projectionMatrixInverse.copy(rt.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=yr*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(H){c=H,u!==null&&(u.fixedFoveation=H),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=H)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(G)},this.getCameraTexture=function(H){return p[H]};let J=null;function lt(H,rt){if(h=rt.getViewerPose(l||o),m=rt,h!==null){let Y=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let ht=!1;Y.length!==G.cameras.length&&(G.cameras.length=0,ht=!0);for(let K=0;K<Y.length;K++){let at=Y[K],wt=null;if(f!==null)wt=f.getViewport(at);else{let kt=d.getViewSubImage(u,at);wt=kt.viewport,K===0&&(t.setRenderTargetTextures(y,kt.colorTexture,kt.depthStencilTexture),t.setRenderTarget(y))}let pt=D[K];pt===void 0&&(pt=new Pn,pt.layers.enable(K),pt.viewport=new Be,D[K]=pt),pt.matrix.fromArray(at.transform.matrix),pt.matrix.decompose(pt.position,pt.quaternion,pt.scale),pt.projectionMatrix.fromArray(at.projectionMatrix),pt.projectionMatrixInverse.copy(pt.projectionMatrix).invert(),pt.viewport.set(wt.x,wt.y,wt.width,wt.height),K===0&&(G.matrix.copy(pt.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),ht===!0&&G.cameras.push(pt)}let U=s.enabledFeatures;if(U&&U.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let K=d.getDepthInformation(Y[0]);K&&K.isValid&&K.texture&&g.init(K,s.renderState)}if(U&&U.includes("camera-access")&&x){t.state.unbindTexture(),d=n.getBinding();for(let K=0;K<Y.length;K++){let at=Y[K].camera;if(at){let wt=p[at];wt||(wt=new No,p[at]=wt);let pt=d.getCameraImage(at);wt.sourceTexture=pt}}}}for(let Y=0;Y<w.length;Y++){let ht=S[Y],U=w[Y];ht!==null&&U!==void 0&&U.update(ht,rt,l||o)}J&&J(H,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),m=null}let Tt=new sm;Tt.setAnimationLoop(lt),this.setAnimationLoop=function(H){J=H},this.dispose=function(){}}},bb=new ne,pm=new Yt;pm.set(-1,0,0,0,1,0,0,0,1);function Sb(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Lu(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,_,v,y){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&f(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,_,v):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Nn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Nn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let _=t.get(p),v=_.envMap,y=_.envMapRotation;v&&(g.envMap.value=v,g.envMapRotation.value.setFromMatrix4(bb.makeRotationFromEuler(y)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(pm),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,_,v){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=v*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,_){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Nn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let _=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function wb(i,t,e,n){let s={},r={};function o(_,v){let y=v.program;n.uniformBlockBinding(_,y,s[_.id])}function a(_,v){let y=s[_.id];y===void 0&&(m(_),y=c(_),s[_.id]=y,_.addEventListener("dispose",g));let w=v.program;n.updateUBOMapping(_,w);let S=t.render.frame;r[_.id]!==S&&(l(_),r[_.id]=S)}function c(_){let v=i.createBuffer(),y=_.__size,w=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,y,w),i.bindBuffer(i.UNIFORM_BUFFER,null),v}function l(_){let v=s[_.id],y=_.uniforms,w=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let S=0,M=y.length;S<M;S++){let b=y[S];if(Array.isArray(b))for(let P=0,R=b.length;P<R;P++)h(b[P],S,P,w);else h(b,S,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,v,y,w){if(u(_,v,y,w)===!0){let S=_.__offset,M=_.value;if(Array.isArray(M)){let b=0;for(let P=0;P<M.length;P++){let R=M[P],L=x(R,!0);d(R,_.__data,b),b+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(M,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,_.__data)}}function d(_,v,y){typeof _=="number"||typeof _=="boolean"?v[y]=_:_.isMatrix3?(v[y]=_.elements[0],v[y+1]=_.elements[1],v[y+2]=_.elements[2],v[y+3]=0,v[y+4]=_.elements[3],v[y+5]=_.elements[4],v[y+6]=_.elements[5],v[y+7]=0,v[y+8]=_.elements[6],v[y+9]=_.elements[7],v[y+10]=_.elements[8],v[y+11]=0):ArrayBuffer.isView(_)?v.set(_.subarray(0,v.length-y),y):_.toArray(v,y)}function u(_,v,y,w){let S=_.value,M=v+"_"+y;if(Array.isArray(S)){w[M]===void 0&&(w[M]=[]);let b=w[M],P=!1;for(let R=0;R<S.length;R++)f(S[R],b,R)===!0&&(P=!0);return P}return f(S,w,M)}function f(_,v,y){if(v[y]===void 0)return typeof _=="number"||typeof _=="boolean"?v[y]=_:ArrayBuffer.isView(_)?v[y]=_.slice():v[y]=_.clone(),!0;{let w=v[y];if(typeof _=="number"||typeof _=="boolean"){if(w!==_)return v[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(w.equals(_)===!1)return w.copy(_),!0}}return!1}function m(_){let v=_.uniforms,y=0,w=16;for(let M=0,b=v.length;M<b;M++){let P=Array.isArray(v[M])?v[M]:[v[M]];for(let R=0,L=P.length;R<L;R++){let D=P[R],G=Array.isArray(D.value)?D.value:[D.value],I=Array.isArray(v[M])||Array.isArray(D.value),W=y;for(let A=0,V=G.length;A<V;A++){let z=G[A],Z=x(z,I),J=y%w,lt=J%Z.boundary,Tt=J+lt;y+=lt,Tt!==0&&w-Tt<Z.storage&&(y+=w-Tt),A===0&&(W=y),y+=Z.storage}let j=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new j((y-W)/Float32Array.BYTES_PER_ELEMENT),D.__offset=W}}let S=y%w;return S>0&&(y+=w-S),_.__size=y,_.__cache={},this}function x(_,v){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?Wt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):Wt("WebGLRenderer: Unsupported uniform value type.",_),v===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(_){let v=_.target;v.removeEventListener("dispose",g),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:p}}var Eb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ei=null;function Tb(){return Ei===null&&(Ei=new Po(Eb,16,16,ys,di),Ei.name="DFG_LUT",Ei.minFilter=Ln,Ei.magFilter=Ln,Ei.wrapS=vi,Ei.wrapT=vi,Ei.generateMipmaps=!1,Ei.needsUpdate=!0),Ei}var Pc=class{constructor(t={}){let{canvas:e=Sp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Fn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let x=f,g=new Set([Zl,Yl,ql]),p=new Set([Fn,ui,Lr,$s,Wl,Xl]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},w=null,S=null,M=[],b=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,L=!1,D=null,G=null,I=null,W=null;this._outputColorSpace=mn;let j=0,A=0,V=null,z=-1,Z=null,J=new Be,lt=new Be,Tt=null,H=new Pt(0),rt=0,Y=e.width,ht=e.height,U=1,tt=null,ct=null,K=new Be(0,0,Y,ht),at=new Be(0,0,Y,ht),wt=!1,pt=new ps,kt=new Sl,Lt=!1,gt=!1,Ft=new ne,me=new F,qt=new Be,de={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ce=!1;function jt(){return V===null?U:1}let k=n;function Ae(T,B){return e.getContext(T,B)}let fe,ge,Et,Le,Gt,zt,C,E,$,dt,ot,_t,bt,nt,it,vt,N,st,et,yt,mt,xt,Ht;try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Vt,!1),e.addEventListener("webglcontextrestored",Qt,!1),e.addEventListener("webglcontextcreationerror",At,!1),k===null){let B="webgl2";if(k=Ae(B,T),k===null)throw Ae(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}te()}catch(T){throw e.removeEventListener("webglcontextlost",Vt,!1),e.removeEventListener("webglcontextrestored",Qt,!1),e.removeEventListener("webglcontextcreationerror",At,!1),Xt("WebGLRenderer: "+T.message),T}function te(){fe=new Fy(k),fe.init(),mt=new vb(k,fe),ge=new Ty(k,fe,t,mt),Et=new _b(k,fe),ge.reversedDepthBuffer&&u&&Et.buffers.depth.setReversed(!0),G=k.createFramebuffer(),I=k.createFramebuffer(),W=k.createFramebuffer(),Le=new zy(k),Gt=new ib,zt=new xb(k,fe,Et,Gt,ge,mt,Le),C=new Oy(R),E=new G_(k),xt=new wy(k,E),$=new By(k,E,Le,xt),dt=new Gy(k,$,E,xt,Le),st=new Hy(k,ge,zt),it=new Ay(Gt),ot=new nb(R,C,fe,ge,xt,it),_t=new Sb(R,Gt),bt=new rb,nt=new ub(fe),N=new Sy(R,C,Et,dt,m,c),vt=new gb(R,dt,ge),Ht=new wb(k,Le,ge,Et),et=new Ey(k,fe,Le),yt=new ky(k,fe,Le),Le.programs=ot.programs,R.capabilities=ge,R.extensions=fe,R.properties=Gt,R.renderLists=bt,R.shadowMap=vt,R.state=Et,R.info=Le}x!==Fn&&(P=new Wy(x,e.width,e.height,a,s,r));let ft=new Xu(R,k);this.xr=ft,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let T=fe.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=fe.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(T){T!==void 0&&(U=T,this.setSize(Y,ht,!1))},this.getSize=function(T){return T.set(Y,ht)},this.setSize=function(T,B,Q=!0){if(ft.isPresenting){Wt("WebGLRenderer: Can't change size while VR device is presenting.");return}Y=T,ht=B,e.width=Math.floor(T*U),e.height=Math.floor(B*U),Q===!0&&(e.style.width=T+"px",e.style.height=B+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,T,B)},this.getDrawingBufferSize=function(T){return T.set(Y*U,ht*U).floor()},this.setDrawingBufferSize=function(T,B,Q){Y=T,ht=B,U=Q,e.width=Math.floor(T*Q),e.height=Math.floor(B*Q),this.setViewport(0,0,T,B)},this.setEffects=function(T){if(x===Fn){Xt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let B=0;B<T.length;B++)if(T[B].isOutputPass===!0){Wt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(J)},this.getViewport=function(T){return T.copy(K)},this.setViewport=function(T,B,Q,X){T.isVector4?K.set(T.x,T.y,T.z,T.w):K.set(T,B,Q,X),Et.viewport(J.copy(K).multiplyScalar(jt()).round())},this.getScissor=function(T){return T.copy(at)},this.setScissor=function(T,B,Q,X){T.isVector4?at.set(T.x,T.y,T.z,T.w):at.set(T,B,Q,X),Et.scissor(lt.copy(at).multiplyScalar(jt()).round())},this.getScissorTest=function(){return wt},this.setScissorTest=function(T){Et.setScissorTest(wt=T)},this.setOpaqueSort=function(T){tt=T},this.setTransparentSort=function(T){ct=T},this.getClearColor=function(T){return T.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(T=!0,B=!0,Q=!0){let X=0;if(T){let q=!1;if(V!==null){let St=V.texture.format;q=g.has(St)}if(q){let St=V.texture.type,Dt=p.has(St),Mt=N.getClearColor(),Ct=N.getClearAlpha(),Bt=Mt.r,Jt=Mt.g,re=Mt.b;Dt?(_[0]=Bt,_[1]=Jt,_[2]=re,_[3]=Ct,k.clearBufferuiv(k.COLOR,0,_)):(v[0]=Bt,v[1]=Jt,v[2]=re,v[3]=Ct,k.clearBufferiv(k.COLOR,0,v))}else X|=k.COLOR_BUFFER_BIT}B&&(X|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(X|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&k.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),D=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Vt,!1),e.removeEventListener("webglcontextrestored",Qt,!1),e.removeEventListener("webglcontextcreationerror",At,!1),N.dispose(),bt.dispose(),nt.dispose(),zt.dispose(),Gt.dispose(),C.dispose(),dt.dispose(),$.dispose(),xt.dispose(),Ht.dispose(),ot.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",nf),ft.removeEventListener("sessionend",sf),Is.stop()};function Vt(T){T.preventDefault(),Ru("WebGLRenderer: Context Lost."),L=!0}function Qt(){Ru("WebGLRenderer: Context Restored."),L=!1;let T=Le.autoReset,B=vt.enabled,Q=vt.autoUpdate,X=vt.needsUpdate,q=vt.type;te(),Le.autoReset=T,vt.enabled=B,vt.autoUpdate=Q,vt.needsUpdate=X,vt.type=q}function At(T){Xt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function be(T){let B=T.target;B.removeEventListener("dispose",be),cn(B)}function cn(T){ss(T),Gt.remove(T)}function ss(T){let B=Gt.get(T).programs;B!==void 0&&(B.forEach(function(Q){ot.releaseProgram(Q)}),T.isShaderMaterial&&ot.releaseShaderCache(T))}this.renderBufferDirect=function(T,B,Q,X,q,St){B===null&&(B=de);let Dt=q.isMesh&&q.matrixWorld.determinantAffine()<0,Mt=w0(T,B,Q,X,q);Et.setMaterial(X,Dt);let Ct=Q.index,Bt=1;if(X.wireframe===!0){if(Ct=$.getWireframeAttribute(Q),Ct===void 0)return;Bt=2}let Jt=Q.drawRange,re=Q.attributes.position,Nt=Jt.start*Bt,oe=(Jt.start+Jt.count)*Bt;St!==null&&(Nt=Math.max(Nt,St.start*Bt),oe=Math.min(oe,(St.start+St.count)*Bt)),Ct!==null?(Nt=Math.max(Nt,0),oe=Math.min(oe,Ct.count)):re!=null&&(Nt=Math.max(Nt,0),oe=Math.min(oe,re.count));let Ye=oe-Nt;if(Ye<0||Ye===1/0)return;xt.setup(q,X,Mt,Q,Ct);let Pe,Re=et;if(Ct!==null&&(Pe=E.get(Ct),Re=yt,Re.setIndex(Pe)),q.isMesh)X.wireframe===!0?(Et.setLineWidth(X.wireframeLinewidth*jt()),Re.setMode(k.LINES)):Re.setMode(k.TRIANGLES);else if(q.isLine){let xn=X.linewidth;xn===void 0&&(xn=1),Et.setLineWidth(xn*jt()),q.isLineSegments?Re.setMode(k.LINES):q.isLineLoop?Re.setMode(k.LINE_LOOP):Re.setMode(k.LINE_STRIP)}else q.isPoints?Re.setMode(k.POINTS):q.isSprite&&Re.setMode(k.TRIANGLES);if(q.isBatchedMesh)if(fe.get("WEBGL_multi_draw"))Re.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let xn=q._multiDrawStarts,Ut=q._multiDrawCounts,Rn=q._multiDrawCount,_e=Ct?E.get(Ct).bytesPerElement:1,Ls=Gt.get(X).currentProgram.getUniforms();for(let vn=0;vn<Rn;vn++)Ls.setValue(k,"_gl_DrawID",vn),Re.render(xn[vn]/_e,Ut[vn])}else if(q.isInstancedMesh)Re.renderInstances(Nt,Ye,q.count);else if(Q.isInstancedBufferGeometry){let xn=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Ut=Math.min(Q.instanceCount,xn);Re.renderInstances(Nt,Ye,Ut)}else Re.render(Nt,Ye)};function ef(T,B,Q,X){D!==null&&T.isNodeMaterial&&D.setObject(X,T),Lt===!0&&it.setState(T,Q,!1),T.transparent===!0&&T.side===Si&&T.forceSinglePass===!1?(T.side=Nn,T.needsUpdate=!0,co(T,B,X),T.side=vs,T.needsUpdate=!0,co(T,B,X),T.side=Si):co(T,B,X)}this.compile=function(T,B,Q=null){Q===null&&(Q=T),D!==null&&D.renderStart(T,B,Q),S=nt.get(Q),S.init(B),b.push(S),Q.traverseVisible(function(q){q.isLight&&q.layers.test(B.layers)&&(S.pushLight(q),q.castShadow&&S.pushShadow(q))}),T!==Q&&T.traverseVisible(function(q){q.isLight&&q.layers.test(B.layers)&&(S.pushLight(q),q.castShadow&&S.pushShadow(q))}),S.setupLights(),D!==null&&D.updateLights(S.state.lightsArray),gt=this.localClippingEnabled,Lt=it.init(this.clippingPlanes,gt),Lt===!0&&it.setGlobalState(this.clippingPlanes,B),D!==null&&vt.render(S.state.shadowsArray,Q,B);let X=new Set;return T.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let St=q.material;if(St)if(Array.isArray(St))for(let Dt=0;Dt<St.length;Dt++){let Mt=St[Dt];ef(Mt,Q,B,q),X.add(Mt)}else ef(St,Q,B,q),X.add(St)}),S=b.pop(),D!==null&&D.renderEnd(),X},this.compileAsync=function(T,B,Q=null){let X=this.compile(T,B,Q);return new Promise(q=>{function St(){if(X.forEach(function(Dt){let Ct=Gt.get(Dt).currentProgram;(Ct===void 0||Ct.isReady())&&X.delete(Dt)}),X.size===0){q(T);return}setTimeout(St,10)}fe.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let wh=null;function b0(T){wh&&wh(T)}function nf(){Is.stop()}function sf(){Is.start()}let Is=new sm;Is.setAnimationLoop(b0),typeof self<"u"&&Is.setContext(self),this.setAnimationLoop=function(T){wh=T,ft.setAnimationLoop(T),T===null?Is.stop():Is.start()},ft.addEventListener("sessionstart",nf),ft.addEventListener("sessionend",sf),this.render=function(T,B){if(B!==void 0&&B.isCamera!==!0){Xt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;D!==null&&D.renderStart(T,B);let Q=ft.enabled===!0&&ft.isPresenting===!0,X=P!==null&&(V===null||Q)&&P.begin(R,V);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(B),B=ft.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,B,V),S=nt.get(T,b.length),S.init(B),S.state.textureUnits=zt.getTextureUnits(),b.push(S),Ft.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?kt.setFromArrayCamera(B):pt.setFromProjectionMatrix(Ft,Zn,B.reversedDepth),gt=this.localClippingEnabled,Lt=it.init(this.clippingPlanes,gt),w=bt.get(T,M.length),w.init(),M.push(w),this.info.render.frame++,ft.enabled===!0&&ft.isPresenting===!0){let Dt=R.xr.getDepthSensingMesh();Dt!==null&&Eh(Dt,B,-1/0,R.sortObjects)}Eh(T,B,0,R.sortObjects),w.finish(),D!==null&&D.updateLights(S.state.lightsArray),R.sortObjects===!0&&w.sort(tt,ct),ce=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,ce&&N.addToRenderList(w,T),this.info.autoReset===!0&&this.info.reset(),Lt===!0&&it.beginShadows();let q=S.state.shadowsArray;if(vt.render(q,T,B),Lt===!0&&it.endShadows(),(X&&P.hasRenderPass())===!1){let Dt=w.opaque,Mt=w.transmissive;if(S.setupLights(),B.isArrayCamera){let Ct=B.cameras;if(Mt.length>0)for(let Bt=0,Jt=Ct.length;Bt<Jt;Bt++){let re=Ct[Bt];of(Dt,Mt,T,re)}ce&&N.render(T);for(let Bt=0,Jt=Ct.length;Bt<Jt;Bt++){let re=Ct[Bt];rf(w,T,re,re.viewport)}}else Mt.length>0&&of(Dt,Mt,T,B),ce&&N.render(T),rf(w,T,B)}V!==null&&A===0&&(zt.updateMultisampleRenderTarget(V),zt.updateRenderTargetMipmap(V)),X&&P.end(R),T.isScene===!0&&T.onAfterRender(R,T,B),xt.resetDefaultState(),z=-1,Z=null,b.pop(),b.length>0?(S=b[b.length-1],zt.setTextureUnits(S.state.textureUnits),Lt===!0&&it.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,M.pop(),M.length>0?w=M[M.length-1]:w=null,D!==null&&D.renderEnd()};function Eh(T,B,Q,X){if(T.visible===!1)return;if(T.layers.test(B.layers)){if(T.isGroup)Q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(B);else if(T.isLight)S.pushLight(T),T.castShadow&&S.pushShadow(T);else if(T.isSprite){let Dt=B.isArrayCamera?kt:pt;if(!T.frustumCulled||T.intersectsFrustum(Dt)){X&&qt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Ft);let Mt=dt.update(T),Ct=T.material;Ct.visible&&w.push(T,Mt,Ct,Q,qt.z,null,B)}}else if(T.isMesh||T.isLine||T.isPoints){let Dt=B.isArrayCamera?kt:pt;if(!T.frustumCulled||T.intersectsFrustum(Dt)){let Mt=dt.update(T),Ct=T.material;if(X&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),qt.copy(T.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),qt.copy(Mt.boundingSphere.center)),qt.applyMatrix4(T.matrixWorld).applyMatrix4(Ft)),Array.isArray(Ct)){let Bt=Mt.groups;for(let Jt=0,re=Bt.length;Jt<re;Jt++){let Nt=Bt[Jt],oe=Ct[Nt.materialIndex];oe&&oe.visible&&w.push(T,Mt,oe,Q,qt.z,Nt,B)}}else Ct.visible&&w.push(T,Mt,Ct,Q,qt.z,null,B)}}}let St=T.children;for(let Dt=0,Mt=St.length;Dt<Mt;Dt++)Eh(St[Dt],B,Q,X)}function rf(T,B,Q,X){let{opaque:q,transmissive:St,transparent:Dt}=T;S.setupLightsView(Q),Lt===!0&&it.setGlobalState(R.clippingPlanes,Q),X&&Et.viewport(J.copy(X)),q.length>0&&Fa(q,B,Q),St.length>0&&Fa(St,B,Q),Dt.length>0&&Fa(Dt,B,Q),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function of(T,B,Q,X){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[X.id]===void 0){let Nt=fe.has("EXT_color_buffer_half_float")||fe.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[X.id]=new Gn(1,1,{generateMipmaps:!0,type:Nt?di:Fn,minFilter:qi,samples:Math.max(4,ge.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ae.workingColorSpace})}let St=S.state.transmissionRenderTarget[X.id],Dt=X.viewport||J;St.setSize(Dt.z*R.transmissionResolutionScale,Dt.w*R.transmissionResolutionScale);let Mt=R.getRenderTarget(),Ct=R.getActiveCubeFace(),Bt=R.getActiveMipmapLevel();R.setRenderTarget(St),R.getClearColor(H),rt=R.getClearAlpha(),rt<1&&R.setClearColor(16777215,.5),R.clear(),ce&&N.render(Q);let Jt=R.toneMapping;R.toneMapping=wi;let re=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),S.setupLightsView(X),Lt===!0&&it.setGlobalState(R.clippingPlanes,X),Fa(T,Q,X),zt.updateMultisampleRenderTarget(St),zt.updateRenderTargetMipmap(St),fe.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let oe=0,Ye=B.length;oe<Ye;oe++){let Pe=B[oe],{object:Re,geometry:xn,material:Ut,group:Rn}=Pe;if(Ut.side===Si&&Re.layers.test(X.layers)){let _e=Ut.side;Ut.side=Nn,Ut.needsUpdate=!0,af(Re,Q,X,xn,Ut,Rn),Ut.side=_e,Ut.needsUpdate=!0,Nt=!0}}Nt===!0&&(zt.updateMultisampleRenderTarget(St),zt.updateRenderTargetMipmap(St))}R.setRenderTarget(Mt,Ct,Bt),R.setClearColor(H,rt),re!==void 0&&(X.viewport=re),R.toneMapping=Jt}function Fa(T,B,Q){let X=B.isScene===!0?B.overrideMaterial:null;for(let q=0,St=T.length;q<St;q++){let Dt=T[q],{object:Mt,geometry:Ct,group:Bt}=Dt,Jt=Dt.material;Jt.allowOverride===!0&&X!==null&&(Jt=X),Mt.layers.test(Q.layers)&&af(Mt,B,Q,Ct,Jt,Bt)}}function af(T,B,Q,X,q,St){D!==null&&q.isNodeMaterial&&D.setObject(T,q),T.onBeforeRender(R,B,Q,X,q,St),T.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),q.onBeforeRender(R,B,Q,X,T,St),q.transparent===!0&&q.side===Si&&q.forceSinglePass===!1?(q.side=Nn,q.needsUpdate=!0,R.renderBufferDirect(Q,B,X,q,T,St),q.side=vs,q.needsUpdate=!0,R.renderBufferDirect(Q,B,X,q,T,St),q.side=Si):R.renderBufferDirect(Q,B,X,q,T,St),T.onAfterRender(R,B,Q,X,q,St)}function lf(T){let B=0;for(let Q of T)Q.texture!==null&&B++;return B}function co(T,B,Q){B.isScene!==!0&&(B=de);let X=Gt.get(T),q=S.state.lights,St=S.state.shadowsArray,Dt=q.state.version,Mt=ot.getParameters(T,q.state,St,B,Q,S.state.lightProbeGridArray),Ct=ot.getProgramCacheKey(Mt),Bt=X.programs;X.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?B.environment:null,X.fog=B.fog;let Jt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;X.envMap=C.get(T.envMap||X.environment,Jt),X.envMapRotation=X.environment!==null&&T.envMap===null?B.environmentRotation:T.envMapRotation,Bt===void 0&&(T.addEventListener("dispose",be),Bt=new Map,X.programs=Bt,X.programVariants=new Map);let re=Bt.get(Ct);if(re!==void 0){if(X.currentProgram===re&&X.lightsStateVersion===Dt)return hf(T,Mt),re}else Mt.uniforms=ot.getUniforms(T),D!==null&&T.isNodeMaterial&&D.build(T,Q,Mt),T.onBeforeCompile(Mt,R),re=ot.acquireProgram(Mt,Ct),Bt.set(Ct,re),X.uniforms=Mt.uniforms;let Nt=X.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Nt.clippingPlanes=it.uniform),hf(T,Mt),X.needsLights=T0(T),X.lightsStateVersion=Dt,X.needsLights&&(Nt.ambientLightColor.value=q.state.ambient,Nt.lightProbe.value=q.state.probe,Nt.sunLights.value=q.state.sun,Nt.sunLightShadows.value=q.state.sunShadow,Nt.directionalLights.value=q.state.directional,Nt.directionalLightShadows.value=q.state.directionalShadow,Nt.spotLights.value=q.state.spot,Nt.spotLightShadows.value=q.state.spotShadow,Nt.rectAreaLights.value=q.state.rectArea,Nt.ltc_1.value=q.state.rectAreaLTC1,Nt.ltc_2.value=q.state.rectAreaLTC2,Nt.pointLights.value=q.state.point,Nt.pointLightShadows.value=q.state.pointShadow,Nt.hemisphereLights.value=q.state.hemi,Nt.sunShadowMatrix.value=q.state.sunShadowMatrix,Nt.sunShadowCascade.value=q.state.sunShadowCascade,Nt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Nt.spotLightMatrix.value=q.state.spotLightMatrix,Nt.spotLightMap.value=q.state.spotLightMap,Nt.pointShadowMatrix.value=q.state.pointShadowMatrix),X.numLightProbeGrids=lf(S.state.lightProbeGridArray),X.currentProgram=re,X.uniformsList=null,re}function S0(T,B,Q,X,q){let St=Gt.get(T),Dt=St.currentProgram.id+","+X+","+q,Mt=St.programVariants.get(Dt);return Mt===void 0?(Mt=co(T,B,Q),St.programVariants.set(Dt,Mt)):(St.currentProgram=Mt,St.uniformsList=null,St.outputColorSpace=X,St.toneMapping=q),Mt}function cf(T){if(T.uniformsList===null){let B=T.currentProgram.getUniforms();T.uniformsList=Nr.seqWithValue(B.seq,T.uniforms)}return T.uniformsList}function hf(T,B){let Q=Gt.get(T);Q.outputColorSpace=B.outputColorSpace,Q.batching=B.batching,Q.batchingColor=B.batchingColor,Q.instancing=B.instancing,Q.instancingColor=B.instancingColor,Q.instancingMorph=B.instancingMorph,Q.skinning=B.skinning,Q.morphTargets=B.morphTargets,Q.morphNormals=B.morphNormals,Q.morphColors=B.morphColors,Q.morphTargetsCount=B.morphTargetsCount,Q.numClippingPlanes=B.numClippingPlanes,Q.numIntersection=B.numClipIntersection,Q.vertexAlphas=B.vertexAlphas,Q.vertexTangents=B.vertexTangents,Q.toneMapping=B.toneMapping}function w0(T,B,Q,X,q){B.isScene!==!0&&(B=de),zt.resetTextureUnits();let St=B.fog,Dt=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?B.environment:null,Mt=V===null?R.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:ae.workingColorSpace,Ct=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Bt=C.get(X.envMap||Dt,Ct),Jt=X.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,re=!!Q.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Nt=!!Q.morphAttributes.position,oe=!!Q.morphAttributes.normal,Ye=!!Q.morphAttributes.color,Pe=wi;X.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Pe=R.toneMapping);let Re=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,xn=Re!==void 0?Re.length:0,Ut=Gt.get(X),Rn=S.state.lights;if(Lt===!0&&(gt===!0||T!==Z)){let ke=T===Z&&X.id===z;it.setState(X,T,ke)}let _e=!1,Ls=!1;X.version===Ut.__version?Ut.needsLights&&Ut.lightsStateVersion!==Rn.state.version||q.isBatchedMesh&&Ut.batching===!1||!q.isBatchedMesh&&Ut.batching===!0||q.isBatchedMesh&&Ut.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Ut.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Ut.instancing===!1||!q.isInstancedMesh&&Ut.instancing===!0||q.isSkinnedMesh&&Ut.skinning===!1||!q.isSkinnedMesh&&Ut.skinning===!0||q.isInstancedMesh&&Ut.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ut.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ut.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ut.instancingMorph===!1&&q.morphTexture!==null||Ut.envMap!==Bt||X.fog===!0&&Ut.fog!==St||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==it.numPlanes||Ut.numIntersection!==it.numIntersection)||Ut.vertexAlphas!==Jt||Ut.vertexTangents!==re||Ut.morphTargets!==Nt||Ut.morphNormals!==oe||Ut.morphColors!==Ye||Ut.morphTargetsCount!==xn||Ut.numLightProbeGrids!==lf(S.state.lightProbeGridArray)?_e=!0:(Ut.outputColorSpace!==Mt||Ut.toneMapping!==Pe)&&(Ls=!0):(_e=!0,Ut.__version=X.version);let vn=Ut.currentProgram;(_e===!0||Ls===!0)&&(vn=Ls===!0?S0(X,B,q,Mt,Pe):co(X,B,q),D&&X.isNodeMaterial&&D.onUpdateProgram(X,vn,Ut));let Ba=!1,rs=!1,Ds=!1,he=vn.getUniforms(),pn=Ut.uniforms;if(Et.useProgram(vn.program)&&(Ba=!0,rs=!0,Ds=!0),X.id!==z&&(z=X.id,rs=!0),Ba||Z!==T){Et.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),he.setValue(k,"projectionMatrix",T.projectionMatrix),he.setValue(k,"viewMatrix",T.matrixWorldInverse);let hn=he.map.cameraPosition;hn!==void 0&&hn.setValue(k,me.setFromMatrixPosition(T.matrixWorld)),ge.logarithmicDepthBuffer&&he.setValue(k,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&he.setValue(k,"isOrthographic",T.isOrthographicCamera===!0),Z!==T&&(Z=T,rs=!0,Ds=!0)}if(Ut.needsLights&&(Rn.state.sunShadowMap.length>0&&he.setValue(k,"sunShadowMap",Rn.state.sunShadowMap,zt),Rn.state.directionalShadowMap.length>0&&he.setValue(k,"directionalShadowMap",Rn.state.directionalShadowMap,zt),Rn.state.spotShadowMap.length>0&&he.setValue(k,"spotShadowMap",Rn.state.spotShadowMap,zt),Rn.state.pointShadowMap.length>0&&he.setValue(k,"pointShadowMap",Rn.state.pointShadowMap,zt)),q.isSkinnedMesh){he.setOptional(k,q,"bindMatrix"),he.setOptional(k,q,"bindMatrixInverse");let ke=q.skeleton;ke&&(ke.boneTexture===null&&ke.computeBoneTexture(),he.setValue(k,"boneTexture",ke.boneTexture,zt))}q.isBatchedMesh&&(he.setOptional(k,q,"batchingTexture"),he.setValue(k,"batchingTexture",q._matricesTexture,zt),he.setOptional(k,q,"batchingIdTexture"),he.setValue(k,"batchingIdTexture",q._indirectTexture,zt),he.setOptional(k,q,"batchingColorTexture"),q._colorsTexture!==null&&he.setValue(k,"batchingColorTexture",q._colorsTexture,zt));let ri=Q.morphAttributes;if((ri.position!==void 0||ri.normal!==void 0||ri.color!==void 0)&&st.update(q,Q,vn),(rs||Ut.receiveShadow!==q.receiveShadow)&&(Ut.receiveShadow=q.receiveShadow,he.setValue(k,"receiveShadow",q.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&B.environment!==null&&(pn.envMapIntensity.value=B.environmentIntensity),pn.dfgLUT!==void 0&&(pn.dfgLUT.value=Tb()),rs){if(he.setValue(k,"toneMappingExposure",R.toneMappingExposure),Ut.needsLights&&E0(pn,Ds),St&&X.fog===!0&&_t.refreshFogUniforms(pn,St),_t.refreshMaterialUniforms(pn,X,U,ht,S.state.transmissionRenderTarget[T.id]),Ut.needsLights&&Ut.numLightProbeGrids>0){let ke=y,hn=0;for(let Ui of S.state.lightProbeGridArray)Ui.texture!==null&&(ke.textures[hn]=Ui.texture,ke.min[hn]=Ui.boundingBox.min,ke.max[hn]=Ui.boundingBox.max,ke.resolution[hn]=Ui.resolution,hn++);for(let Ui in ke)ke[Ui].length=hn;pn.probesSH.value=ke.textures,pn.probesMin.value=ke.min,pn.probesMax.value=ke.max,pn.probesResolution.value=ke.resolution}Nr.upload(k,cf(Ut),pn,zt)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Nr.upload(k,cf(Ut),pn,zt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&he.setValue(k,"center",q.center),he.setValue(k,"modelViewMatrix",q.modelViewMatrix),he.setValue(k,"normalMatrix",q.normalMatrix),he.setValue(k,"modelMatrix",q.matrixWorld),X.uniformsGroups!==void 0){let ke=X.uniformsGroups;for(let hn=0,Ui=ke.length;hn<Ui;hn++){let df=ke[hn];Ht.update(df,vn),Ht.bind(df,vn)}}return vn}function E0(T,B){T.ambientLightColor.needsUpdate=B,T.lightProbe.needsUpdate=B,T.sunLights.needsUpdate=B,T.sunLightShadows.needsUpdate=B,T.directionalLights.needsUpdate=B,T.directionalLightShadows.needsUpdate=B,T.pointLights.needsUpdate=B,T.pointLightShadows.needsUpdate=B,T.spotLights.needsUpdate=B,T.spotLightShadows.needsUpdate=B,T.rectAreaLights.needsUpdate=B,T.hemisphereLights.needsUpdate=B}function T0(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(T,B,Q){let X=Gt.get(T);X.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Gt.get(T.texture).__webglTexture=B,Gt.get(T.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:Q,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,B){let Q=Gt.get(T);Q.__webglFramebuffer=B,Q.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(T,B=0,Q=0){V=T,j=B,A=Q;let X=null,q=!1,St=!1;if(T){let Mt=Gt.get(T);if(Mt.__useDefaultFramebuffer!==void 0){Et.bindFramebuffer(k.FRAMEBUFFER,Mt.__webglFramebuffer),J.copy(T.viewport),lt.copy(T.scissor),Tt=T.scissorTest,Et.viewport(J),Et.scissor(lt),Et.setScissorTest(Tt),z=-1;return}else if(Mt.__webglFramebuffer===void 0)zt.setupRenderTarget(T);else if(Mt.__hasExternalTextures)zt.rebindTextures(T,Gt.get(T.texture).__webglTexture,Gt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Jt=T.depthTexture;if(Mt.__boundDepthTexture!==Jt){if(Jt!==null&&Gt.has(Jt)&&(T.width!==Jt.image.width||T.height!==Jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");zt.setupDepthRenderbuffer(T)}}let Ct=T.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(St=!0);let Bt=Gt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Bt[B])?X=Bt[B][Q]:X=Bt[B],q=!0):T.samples>0&&zt.useMultisampledRTT(T)===!1?X=Gt.get(T).__webglMultisampledFramebuffer:Array.isArray(Bt)?X=Bt[Q]:X=Bt,J.copy(T.viewport),lt.copy(T.scissor),Tt=T.scissorTest}else J.copy(K).multiplyScalar(U).floor(),lt.copy(at).multiplyScalar(U).floor(),Tt=wt;if(Q!==0&&(X=G),Et.bindFramebuffer(k.FRAMEBUFFER,X)&&Et.drawBuffers(T,X),Et.viewport(J),Et.scissor(lt),Et.setScissorTest(Tt),q){let Mt=Gt.get(T.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+B,Mt.__webglTexture,Q)}else if(St){let Mt=B;for(let Ct=0;Ct<T.textures.length;Ct++){let Bt=Gt.get(T.textures[Ct]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Ct,Bt.__webglTexture,Q,Mt)}}else if(T!==null&&Q!==0){let Mt=Gt.get(T.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Mt.__webglTexture,Q)}z=-1};function uf(T){let B=Gt.get(T);return(B.__readFormat!==T.format||B.__readType!==T.type)&&(B.__readFormat=T.format,B.__readType=T.type,B.__formatReadable=ge.textureFormatReadable(T.format),B.__typeReadable=ge.textureTypeReadable(T.type)),B}this.readRenderTargetPixels=function(T,B,Q,X,q,St,Dt,Mt=0){if(!(T&&T.isWebGLRenderTarget)){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=Gt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Dt!==void 0&&(Ct=Ct[Dt],Array.isArray(Ct)&&(Ct=Ct[0])),Ct){Et.bindFramebuffer(k.FRAMEBUFFER,Ct);try{let Bt=T.textures[Mt],Jt=Bt.format,re=Bt.type;T.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Mt);let Nt=uf(Bt);if(Nt.__formatReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Nt.__typeReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=T.width-X&&Q>=0&&Q<=T.height-q&&k.readPixels(B,Q,X,q,mt.convert(Jt),mt.convert(re),St)}finally{let Bt=V!==null?Gt.get(V).__webglFramebuffer:null;Et.bindFramebuffer(k.FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(T,B,Q,X,q,St,Dt,Mt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=Gt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Dt!==void 0&&(Ct=Ct[Dt],Array.isArray(Ct)&&(Ct=Ct[0])),Ct)if(B>=0&&B<=T.width-X&&Q>=0&&Q<=T.height-q){Et.bindFramebuffer(k.FRAMEBUFFER,Ct);let Bt=T.textures[Mt],Jt=Bt.format,re=Bt.type;T.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Mt);let Nt=uf(Bt);if(Nt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Nt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let oe=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,oe),k.bufferData(k.PIXEL_PACK_BUFFER,St.byteLength,k.STREAM_READ),k.readPixels(B,Q,X,q,mt.convert(Jt),mt.convert(re),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);let Ye=V!==null?Gt.get(V).__webglFramebuffer:null;Et.bindFramebuffer(k.FRAMEBUFFER,Ye);let Pe=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Ep(k,Pe,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,oe),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,St),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(oe),k.deleteSync(Pe),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,B=null,Q=0){let X=Math.pow(2,-Q),q=Math.floor(T.image.width*X),St=Math.floor(T.image.height*X),Dt=B!==null?B.x:0,Mt=B!==null?B.y:0;zt.setTexture2D(T,0),k.copyTexSubImage2D(k.TEXTURE_2D,Q,0,0,Dt,Mt,q,St),Et.unbindTexture()},this.copyTextureToTexture=function(T,B,Q=null,X=null,q=0,St=0){let Dt,Mt,Ct,Bt,Jt,re,Nt,oe,Ye,Pe=T.isCompressedTexture?T.mipmaps[St]:T.image;if(Q!==null)Dt=Q.max.x-Q.min.x,Mt=Q.max.y-Q.min.y,Ct=Q.isBox3?Q.max.z-Q.min.z:1,Bt=Q.min.x,Jt=Q.min.y,re=Q.isBox3?Q.min.z:0;else{let he=Math.pow(2,-q);Dt=Math.floor(Pe.width*he),Mt=Math.floor(Pe.height*he),T.isDataArrayTexture?Ct=Pe.depth:T.isData3DTexture?Ct=Math.floor(Pe.depth*he):Ct=1,Bt=0,Jt=0,re=0}X!==null?(Nt=X.x,oe=X.y,Ye=X.z):(Nt=0,oe=0,Ye=0);let Re=mt.convert(B.format),xn=mt.convert(B.type),Ut;B.isData3DTexture?(zt.setTexture3D(B,0),Ut=k.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(zt.setTexture2DArray(B,0),Ut=k.TEXTURE_2D_ARRAY):(zt.setTexture2D(B,0),Ut=k.TEXTURE_2D),Et.activeTexture(k.TEXTURE0),Et.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,B.flipY),Et.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),Et.pixelStorei(k.UNPACK_ALIGNMENT,B.unpackAlignment);let Rn=Et.getParameter(k.UNPACK_ROW_LENGTH),_e=Et.getParameter(k.UNPACK_IMAGE_HEIGHT),Ls=Et.getParameter(k.UNPACK_SKIP_PIXELS),vn=Et.getParameter(k.UNPACK_SKIP_ROWS),Ba=Et.getParameter(k.UNPACK_SKIP_IMAGES);Et.pixelStorei(k.UNPACK_ROW_LENGTH,Pe.width),Et.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Pe.height),Et.pixelStorei(k.UNPACK_SKIP_PIXELS,Bt),Et.pixelStorei(k.UNPACK_SKIP_ROWS,Jt),Et.pixelStorei(k.UNPACK_SKIP_IMAGES,re);let rs=T.isDataArrayTexture||T.isData3DTexture,Ds=B.isDataArrayTexture||B.isData3DTexture;if(T.isDepthTexture){let he=Gt.get(T),pn=Gt.get(B),ri=Gt.get(he.__renderTarget),ke=Gt.get(pn.__renderTarget);Et.bindFramebuffer(k.READ_FRAMEBUFFER,ri.__webglFramebuffer),Et.bindFramebuffer(k.DRAW_FRAMEBUFFER,ke.__webglFramebuffer);for(let hn=0;hn<Ct;hn++)rs&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Gt.get(T).__webglTexture,q,re+hn),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Gt.get(B).__webglTexture,St,Ye+hn)),k.blitFramebuffer(Bt,Jt,Bt+Dt,Jt+Mt,Nt,oe,Nt+Dt,oe+Mt,k.DEPTH_BUFFER_BIT,k.NEAREST);Et.bindFramebuffer(k.READ_FRAMEBUFFER,null),Et.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(q!==0||T.isRenderTargetTexture||Gt.has(T)){let he=Gt.get(T),pn=Gt.get(B);Et.bindFramebuffer(k.READ_FRAMEBUFFER,I),Et.bindFramebuffer(k.DRAW_FRAMEBUFFER,W);for(let ri=0;ri<Ct;ri++)rs?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,he.__webglTexture,q,re+ri):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,he.__webglTexture,q),Ds?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,pn.__webglTexture,St,Ye+ri):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,pn.__webglTexture,St),q!==0?k.blitFramebuffer(Bt,Jt,Bt+Dt,Jt+Mt,Nt,oe,Nt+Dt,oe+Mt,k.COLOR_BUFFER_BIT,k.NEAREST):Ds?k.copyTexSubImage3D(Ut,St,Nt,oe,Ye+ri,Bt,Jt,Dt,Mt):k.copyTexSubImage2D(Ut,St,Nt,oe,Bt,Jt,Dt,Mt);Et.bindFramebuffer(k.READ_FRAMEBUFFER,null),Et.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Ds?T.isDataTexture||T.isData3DTexture?k.texSubImage3D(Ut,St,Nt,oe,Ye,Dt,Mt,Ct,Re,xn,Pe.data):B.isCompressedArrayTexture?k.compressedTexSubImage3D(Ut,St,Nt,oe,Ye,Dt,Mt,Ct,Re,Pe.data):k.texSubImage3D(Ut,St,Nt,oe,Ye,Dt,Mt,Ct,Re,xn,Pe):T.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,St,Nt,oe,Dt,Mt,Re,xn,Pe.data):T.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,St,Nt,oe,Pe.width,Pe.height,Re,Pe.data):k.texSubImage2D(k.TEXTURE_2D,St,Nt,oe,Dt,Mt,Re,xn,Pe);Et.pixelStorei(k.UNPACK_ROW_LENGTH,Rn),Et.pixelStorei(k.UNPACK_IMAGE_HEIGHT,_e),Et.pixelStorei(k.UNPACK_SKIP_PIXELS,Ls),Et.pixelStorei(k.UNPACK_SKIP_ROWS,vn),Et.pixelStorei(k.UNPACK_SKIP_IMAGES,Ba),St===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&k.generateMipmap(Ut),Et.unbindTexture()},this.initRenderTarget=function(T){Gt.get(T).__webglFramebuffer===void 0&&zt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?zt.setTextureCube(T,0):T.isData3DTexture?zt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?zt.setTexture2DArray(T,0):zt.setTexture2D(T,0),Et.unbindTexture()},this.resetState=function(){j=0,A=0,V=null,Et.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}};var mm={type:"change"},qu={type:"start"},_m={type:"end"},Dc=new Bs,gm=new Cn,Ab=Math.cos(70*Ki.DEG2RAD),rn=new F,Bn=2*Math.PI,xe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},$u=1e-6,Nc=class extends $o{constructor(t,e=null){super(t,e),this.state=xe.NONE,this.target=new F,this.cursor=new F,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Jn.ROTATE,MIDDLE:Jn.DOLLY,RIGHT:Jn.PAN},this.touches={ONE:hi.ROTATE,TWO:hi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new F,this._lastQuaternion=new Ne,this._lastTargetPosition=new F,this._quat=new Ne().setFromUnitVectors(t.up,new F(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Rr,this._sphericalDelta=new Rr,this._scale=1,this._panOffset=new F,this._rotateStart=new Ot,this._rotateEnd=new Ot,this._rotateDelta=new Ot,this._panStart=new Ot,this._panEnd=new Ot,this._panDelta=new Ot,this._dollyStart=new Ot,this._dollyEnd=new Ot,this._dollyDelta=new Ot,this._dollyDirection=new F,this._mouse=new Ot,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Cb.bind(this),this._onPointerDown=Rb.bind(this),this._onPointerUp=Pb.bind(this),this._onContextMenu=Fb.bind(this),this._onMouseWheel=Db.bind(this),this._onKeyDown=Nb.bind(this),this._onTouchStart=Ub.bind(this),this._onTouchMove=Ob.bind(this),this._onMouseDown=Ib.bind(this),this._onMouseMove=Lb.bind(this),this._interceptControlDown=Bb.bind(this),this._interceptControlUp=kb.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=xe.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(mm),this.update(),this.state=xe.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;rn.copy(e).sub(this.target),rn.applyQuaternion(this._quat),this._spherical.setFromVector3(rn),this.autoRotate&&this.state===xe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Bn:n>Math.PI&&(n-=Bn),s<-Math.PI?s+=Bn:s>Math.PI&&(s-=Bn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(rn.setFromSpherical(this._spherical),rn.applyQuaternion(this._quatInverse),e.copy(this.target).add(rn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=rn.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new F(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new F(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=rn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Dc.origin.copy(this.object.position),Dc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Dc.direction))<Ab?this.object.lookAt(this.target):(gm.setFromNormalAndCoplanarPoint(this.object.up,this.target),Dc.intersectPlane(gm,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>$u||8*(1-this._lastQuaternion.dot(this.object.quaternion))>$u||this._lastTargetPosition.distanceToSquared(this.target)>$u?(this.dispatchEvent(mm),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Bn/60*this.autoRotateSpeed*t:Bn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){rn.setFromMatrixColumn(e,0),rn.multiplyScalar(-t),this._panOffset.add(rn)}_panUp(t,e){this.screenSpacePanning===!0?rn.setFromMatrixColumn(e,1):(rn.setFromMatrixColumn(e,0),rn.crossVectors(this.object.up,rn)),rn.multiplyScalar(t),this._panOffset.add(rn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;rn.copy(s).sub(this.target);let r=rn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Bn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Bn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Bn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Bn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Bn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Bn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Bn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Bn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Ot,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Rb(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Cb(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Pb(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(_m),this.state=xe.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Ib(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Jn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=xe.DOLLY;break;case Jn.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=xe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=xe.ROTATE}break;case Jn.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=xe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=xe.PAN}break;default:this.state=xe.NONE}this.state!==xe.NONE&&this.dispatchEvent(qu)}function Lb(i){switch(this.state){case xe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case xe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case xe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Db(i){this.enabled===!1||this.enableZoom===!1||this.state!==xe.NONE||(i.preventDefault(),this.dispatchEvent(qu),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(_m))}function Nb(i){this.enabled!==!1&&this._handleKeyDown(i)}function Ub(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case hi.ROTATE:if(this.enableRotate===!1){this.state=xe.NONE;break}this._handleTouchStartRotate(i),this.state=xe.TOUCH_ROTATE;break;case hi.PAN:if(this.enablePan===!1){this.state=xe.NONE;break}this._handleTouchStartPan(i),this.state=xe.TOUCH_PAN;break;default:this.state=xe.NONE}break;case 2:switch(this.touches.TWO){case hi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=xe.TOUCH_DOLLY_PAN;break;case hi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=xe.TOUCH_DOLLY_ROTATE;break;default:this.state=xe.NONE}break;default:this.state=xe.NONE}this.state!==xe.NONE&&this.dispatchEvent(qu)}function Ob(i){switch(this._trackPointer(i),this.state){case xe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case xe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case xe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case xe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=xe.NONE}}function Fb(i){this.enabled!==!1&&i.preventDefault()}function Bb(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function kb(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Yu=new Cn,Uc=new Hs,Or=new Ot,Zu=new F,Oc=class extends Nc{constructor(t,e){super(t,e),this.screenSpacePanning=!1,this.mouseButtons={LEFT:Jn.PAN,MIDDLE:Jn.DOLLY,RIGHT:Jn.ROTATE},this.touches={ONE:hi.PAN,TWO:hi.DOLLY_ROTATE},this._panWorldStart=new F}_handleMouseDownPan(t){if(super._handleMouseDownPan(t),this._panOffset.set(0,0,0),this.screenSpacePanning===!0)return;Yu.setFromNormalAndCoplanarPoint(this.object.up,this.target);let n=this.domElement.getBoundingClientRect();Or.x=(t.clientX-n.left)/n.width*2-1,Or.y=-((t.clientY-n.top)/n.height)*2+1,Uc.setFromCamera(Or,this.object),Uc.ray.intersectPlane(Yu,this._panWorldStart)}_handleMouseMovePan(t){if(this.screenSpacePanning===!0){super._handleMouseMovePan(t);return}let n=this.domElement.getBoundingClientRect();Or.x=(t.clientX-n.left)/n.width*2-1,Or.y=-((t.clientY-n.top)/n.height)*2+1,Uc.setFromCamera(Or,this.object),Uc.ray.intersectPlane(Yu,Zu)&&(Zu.sub(this._panWorldStart),this._panOffset.copy(Zu).negate(),this.update())}};var zb={Local:1.35,"Major Collector":1.12,"Minor Arterial":1.04};function Fc(i,t=new Map){let{edges:e,nodes:n,signals:s}=i,r=new Uint8Array(n.length),o=new Set(s);for(let y of e)r[y.a]++,r[y.b]++;let a=[],c=[],l=[],h=[],d=[],u=[],f=[],m=(y,w,S,M,b,P,R)=>{let L=w.sp*.44704,D=w.len/L*(zb[w.cls]||1),G=o.has(M)?11:r[M]>2?w.cls==="Local"?6:2.5:0;a.push(S),c.push(M),l.push(y),h.push(b),f.push(P),d.push(D+(w.cls==="Interstate"?0:G)),u.push(Math.max(120,R*P))};e.forEach((y,w)=>{let S=Wn(y,t.get(w)),M=y.cap/Math.max(1,y.lf+y.lb);S.f&&m(w,y,y.a,y.b,1,S.f,M),S.b&&m(w,y,y.b,y.a,-1,S.b,M)});let x=a.length,g=n.length,p=new Int32Array(g+1),_=new Int32Array(x);for(let y of a)p[y+1]++;for(let y=0;y<g;y++)p[y+1]+=p[y];let v=p.slice();for(let y=0;y<x;y++)_[v[a[y]]++]=y;return{n:g,m:x,from:Int32Array.from(a),to:Int32Array.from(c),edge:l,dir:h,lanes:f,t0:Float64Array.from(d),cap:Float64Array.from(u),start:p,order:_}}function Wn(i,t){let e=Math.max(1,i.lf+i.lb);if(!t)return{f:i.lf,b:i.lb};if(t==="closed")return{f:0,b:0};if(t==="fwd")return{f:e,b:0};if(t==="rev")return{f:0,b:e};if(t[0]==="L"){let[n,s]=t.slice(1).split(",").map(Number);return{f:n,b:s}}return{f:Math.max(1,Math.ceil(e/2)),b:Math.max(1,Math.floor(e/2))}}function Hb(i,t,e,n,s){n.fill(1/0),s.fill(-1),n[e]=0;let r=[e],o=[0];for(;r.length;){let a=r[0],c=o[0],l=r.pop(),h=o.pop();if(r.length){let d=0;for(;;){let u=2*d+1;if(u>=r.length||(u+1<r.length&&o[u+1]<o[u]&&u++,o[u]>=h))break;r[d]=r[u],o[d]=o[u],d=u}r[d]=l,o[d]=h}if(!(c>n[a]))for(let d=i.start[a];d<i.start[a+1];d++){let u=i.order[d],f=i.to[u],m=c+t[u];if(m<n[f]-1e-9){n[f]=m,s[f]=u;let x=r.length;for(r.push(f),o.push(m);x;){let g=x-1>>1;if(o[g]<=m)break;r[x]=r[g],o[x]=o[g],x=g}r[x]=f,o[x]=m}}}}var Ku=(i,t,e)=>i.t0[t]*(1+.15*Math.min(40,(e/i.cap[t])**4));async function Bc(i,t,e,{iters:n=14,scale:s=1,tick:r,keep:o=3}={}){let a=t.length,c=new Float64Array(i.m),l=Float64Array.from(i.t0),h=new Float64Array(i.n),d=new Int32Array(i.n),u=new Float64Array(i.n),f=[],m=0;for(let p=1;p<=n;p++){let _=new Float64Array(i.m),v=p>n-o?[]:null;m=0;for(let w=0;w<a;w++){Hb(i,l,t[w],h,d),v&&v.push(d.slice());for(let S=0;S<a;S++){let M=e[w*a+S]*s;if(!M||S===w)continue;let b=t[S];if(h[b]===1/0){m+=M;continue}for(;b!==t[w];){let P=d[b];_[P]+=M,b=i.from[P]}}}v&&f.push(v);let y=1/p;for(let w=0;w<i.m;w++)c[w]+=y*(_[w]-c[w]),l[w]=Ku(i,w,c[w]);r&&await r(p/n)}let x=0,g=0;for(let p=0;p<i.m;p++)x+=c[p]*l[p]/3600;return{v:c,t:l,trees:f,lost:m,vht:x}}var kr=i=>Uint8Array.from(atob(i),t=>t.charCodeAt(0)),He=i=>i/10,mi=i=>{let t=[];for(let e=0;e<i.length;e+=2)t.push([i[e]/10,i[e+1]/10]);return t},zc=(i,t,e)=>{let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++){let o=i[s],a=i[r];o[1]>e!=a[1]>e&&t<(a[0]-o[0])*(e-o[1])/(a[1]-o[1])+o[0]&&(n=!n)}return n},Ji=i=>{let t=Math.sin(i*127.1+311.7)*43758.5453;return t-Math.floor(t)};function Mm(i,t=[]){let[e,n,s,r]=i.meta.frame,[o,a,c]=i.meta.grid,l=new Int16Array(kr(i.terrain).buffer);for(let g=0;g<t.length;g+=2)l[t[g]]=t[g+1];let h=(g,p)=>{let _=Math.min(o-1.001,Math.max(0,(g-e)/c)),v=Math.min(a-1.001,Math.max(0,(p-n)/c)),y=_|0,w=v|0,S=_-y,M=v-w,b=w*o+y,P=l[b],R=l[b+1],L=l[b+o],D=l[b+o+1];return(S+M<=1?P+(R-P)*S+(L-P)*M:D+(L-D)*(1-S)+(R-D)*(1-M))/10},d=new Float32Array(o*a*3),u=new Float32Array(o*a*2),f=new Uint32Array((o-1)*(a-1)*6);for(let g=0,p=0;g<a;g++)for(let _=0;_<o;_++,p++)d.set([e+_*c,l[p]/10,n+g*c],p*3),u.set([_*c/s,1-g*c/r],p*2);let m=0;for(let g=0;g<a-1;g++)for(let p=0;p<o-1;p++){let _=g*o+p;f.set([_,_+o,_+1,_+1,_+o,_+o+1],m),m+=6}let x=new en;return x.setAttribute("position",new gn(d,3)),x.setAttribute("uv",new gn(u,2)),x.setIndex(new gn(f,1)),x.computeVertexNormals(),{geo:x,h,x0:e,z0:n,W:s,H:r}}function bm(i,t,e,n){let s=document.createElement("canvas");s.width=s.height=n;let r=s.getContext("2d"),o=n/e.W,a=n/e.H,c=u=>{r.moveTo((He(u[0])-e.x0)*o,(He(u[1])-e.z0)*a);for(let f=2;f<u.length;f+=2)r.lineTo((He(u[f])-e.x0)*o,(He(u[f+1])-e.z0)*a);r.closePath()},l=(u,f)=>{r.fillStyle=f,r.beginPath(),u.forEach(c),r.fill("evenodd")},h=u=>{r.globalCompositeOperation="source-over",r.fillStyle="#e8dcb4",r.fillRect(0,0,n,n),l(i.pen,u?"#dcdcd4":"#c6c7b8"),t.forEach((f,m)=>l(f[0],u?u(f,m):Gb(f))),u||i.parks.forEach(f=>l(f,"#86aa60")),r.lineWidth=Math.max(.6,.5*o),r.strokeStyle=u?"rgba(255,255,255,.75)":"rgba(60,60,45,.14)",r.beginPath(),t.forEach(f=>f[0].forEach(c)),r.stroke(),r.save(),r.shadowColor="rgba(20,24,28,.5)",r.shadowBlur=4.5*o,r.fillStyle="rgba(40,42,44,.55)",r.beginPath(),i.buildings.forEach(f=>c(f[0][0])),r.fill(),r.restore(),r.globalCompositeOperation="destination-out",i.ocean.forEach(f=>l(f,"#000")),r.globalCompositeOperation="source-over"},d=new ks(s);return d.colorSpace=mn,d.anisotropy=8,{tex:d,draw:u=>{h(u),d.needsUpdate=!0}}}function Gb(i){let t=i[3];return/PARKING/.test(t)?"#a3a7a6":/FAMILY|ROOMING|BED/.test(t)?"#a3b580":/VACANT|LAND BANK/.test(t)?"#a5aa7b":/CONDO/.test(t)?"#b4b99a":"#c8c5b7"}function Sm(i,t){let n=document.createElement("canvas");n.width=n.height=1024;let s=n.getContext("2d",{willReadFrequently:!0});s.beginPath();for(let o of i.ocean)for(let a of o){for(let c=0;c<a.length;c+=2)s[c?"lineTo":"moveTo"]((He(a[c])-t.x0)/t.W*1024,(He(a[c+1])-t.z0)/t.H*1024);s.closePath()}s.fill("evenodd");let r=s.getImageData(0,0,1024,1024).data;return(o,a)=>{let c=(o-t.x0)/t.W*1024|0,l=(a-t.z0)/t.H*1024|0;return c<0||l<0||c>=1024||l>=1024||r[(l*1024+c)*4+3]>127}}var ye=class{constructor(){this.p=[],this.n=[],this.c=[],this.w=[],this.i=[]}v(t,e,n,s,r,o,a,c){return this.p.push(t,e,n),this.n.push(s,r,o),this.c.push(a[0],a[1],a[2]),c&&this.w.push(c[0],c[1],c[2],c[3]),this.p.length/3-1}tri(t,e,n){this.i.push(t,e,n)}get count(){return this.p.length/3}build(t){let e=new en;return e.setAttribute("position",new se(this.p,3)),e.setAttribute("normal",new se(this.n,3)),e.setAttribute("color",new gn(new Uint8Array(this.c.map(n=>Math.round(n*255))),3,!0)),t&&e.setAttribute("wall",new se(this.w,4)),e.setIndex(this.i),e}},Zt=i=>{let t=parseInt(i.slice(1),16),e=n=>(n/=255,n<=.04045?n/12.92:((n+.055)/1.055)**2.4);return[e(t>>16),e(t>>8&255),e(t&255)]};var Vb=["#f2efe6","#e6e3d8","#cdd4d3","#b9c4c6","#8fa3a8","#d9cba6","#b7c0a4","#a9b7ad","#c9b59b","#d8d2c6","#9aa3a1","#7f8f99","#c48a72","#e9dfc7"].map(Zt),Ju=["#9c5a47","#a7634e","#8d4f40","#b0705a","#96604e","#a3715f","#7f4a3d"].map(Zt),xm=["#c9c2b2","#b9b5aa","#d6d0c2","#a9a89f","#bfae98","#cfcac0"].map(Zt),Wb=["#b5b8b5","#9fa7a8","#c5c3ba","#8c979a"].map(Zt),vm=["#5b5f62","#4d5255","#6a6662","#73695f","#55606a"].map(Zt),ym=["#aaa9a3","#bdbbb3","#989a98","#cbc8be"].map(Zt),Ms=(i,t)=>i[Math.min(i.length-1,t*i.length|0)],Fr=Zt("#8a4236"),kc=Zt("#eeebe2"),ju=Zt("#4a4f52"),Xb={"Portland Observatory":{sides:8,height:27,rings:[[5.5,0,Fr],[4.45,5,Fr],[4.05,8,Fr],[3.6,11,Fr],[3.1,15,Fr],[2.45,19.8,Fr],[2.9,20.3,kc],[2.9,21.5,kc],[1.65,21.5,kc],[1.65,24,kc],[1.9,24.1,ju],[.5,26.2,ju],[.12,27,ju]]}};function wm(i,t,e,n={}){let s=new ye,r=[],o=/FAMILY|BED|ROOMING/;i.buildings.forEach((c,l)=>{let[h,d,u,f,m,x,g,p,_]=c,v=n[l],y=v?5:x,w=t[d],S=w?w[3]:"",M=Ji(l+1),b=Ji(l*3.7+9),P=He(v?v[1]:m),R=s.i.length,L=He(u)-.8,D=v?He(v[0]):He(u+f)/2,G=s.count,I=mi(h[0]),W=o.test(S)||/CONDOMINIUMS/.test(S)&&P<13,j=w&&(/^B-3|IS-FBC|WCZ|B-5/.test(w[10])||w[12]),A=W?S&&/THREE|FOUR|5 TO|11 TO|21/.test(S)&&b<.28||w&&w[12]&&b<.45?Ms(Ju,M):Ms(Vb,M):/WAREHOUSE|MANUF|AUXIL|TRANSPORT|WHOLES/.test(S)?Ms(Wb,M):j&&P<24&&b<.72?Ms(Ju,M):Ms(xm,M),V=(v?v[2]===1:p)?Ms(vm,b):Ms(ym,b),z=P<4?0:W?1:/RETAIL|MULTI-USE|HOTEL|COMMERCIAL CONDOS|OFFICE/.test(S)?3:2,Z=(Y,ht,U)=>{let tt=0;for(let K=0;K<Y.length;K++){let at=Y[K],wt=Y[(K+1)%Y.length];tt+=at[0]*wt[1]-wt[0]*at[1]}let ct=tt>0!=!!U?Y:Y.slice().reverse();for(let K=0;K<ct.length;K++){let at=ct[K],wt=ct[(K+1)%ct.length],pt=wt[0]-at[0],kt=wt[1]-at[1],Lt=Math.hypot(pt,kt);if(Lt<.05)continue;let gt=kt/Lt,Ft=-pt/Lt,me=(k,Ae)=>[k,Ae-D,Lt,z+M*.9],qt=s.v(at[0],L,at[1],gt,0,Ft,A,me(0,L)),de=s.v(wt[0],L,wt[1],gt,0,Ft,A,me(Lt,L)),ce=s.v(wt[0],ht,wt[1],gt,0,Ft,A,me(Lt,ht)),jt=s.v(at[0],ht,at[1],gt,0,Ft,A,me(0,ht));s.tri(qt,jt,ce),s.tri(qt,ce,de)}},J=[0,0,-1,0],lt=D+P,Tt=w&&Xb[w[13]];if(Tt){let Y=I.reduce((ht,U)=>[ht[0]+U[0]/I.length,ht[1]+U[1]/I.length],[0,0]);lt=$b(s,Y,D,L,Tt,Math.atan2(I[0][1]-Y[1],I[0][0]-Y[0]))}else if(v)lt=qb(s,v,L,D,A,V,Ms(vm,b),z+M*.9);else if(p){let Y=mi(p),ht=Math.hypot(Y[2][0]-Y[1][0],Y[2][1]-Y[1][1])/2,U=Math.min(3.4,ht*.85),tt=lt-U*.75;Z(Y,tt),lt=tt+U;let ct=Y[1][0]-Y[0][0],K=Y[1][1]-Y[0][1],at=Math.hypot(ct,K),wt=ct/at*.35,pt=K/at*.35,kt=(Y[2][0]-Y[1][0])/(2*ht)*.35,Lt=(Y[2][1]-Y[1][1])/(2*ht)*.35,gt=[[Y[0][0]-wt-kt,Y[0][1]-pt-Lt],[Y[1][0]+wt-kt,Y[1][1]+pt-Lt],[Y[2][0]+wt+kt,Y[2][1]+pt+Lt],[Y[3][0]-wt+kt,Y[3][1]-pt+Lt]],Ft=[(gt[0][0]+gt[3][0])/2,(gt[0][1]+gt[3][1])/2],me=[(gt[1][0]+gt[2][0])/2,(gt[1][1]+gt[2][1])/2],qt=tt-.18,de=(ce,jt,k,Ae)=>{let fe=new F(ce[0],qt,ce[1]),ge=new F(jt[0],qt,jt[1]),Et=new F(k[0],lt,k[1]),Le=ge.clone().sub(fe).cross(Et.clone().sub(fe)).normalize(),Gt=Le.y<0?-1:1;Le.multiplyScalar(Gt);let zt=[[ce,qt],[jt,qt],[k,lt],[Ae,lt]].map(([C,E])=>s.v(C[0],E,C[1],Le.x,Le.y,Le.z,V,J));Gt>0?(s.tri(zt[0],zt[1],zt[2]),s.tri(zt[0],zt[2],zt[3])):(s.tri(zt[0],zt[2],zt[1]),s.tri(zt[0],zt[3],zt[2]))};de(gt[0],gt[1],me,Ft),de(gt[3],gt[2],me,Ft);for(let[ce,jt,k]of[[Y[0],Y[3],-1],[Y[1],Y[2],1]]){let Ae=[ct/at*k,0,K/at*k],fe=[(ce[0]+jt[0])/2,(ce[1]+jt[1])/2],ge=[s.v(ce[0],tt,ce[1],...Ae,A,J),s.v(jt[0],tt,jt[1],...Ae,A,J),s.v(fe[0],lt-.1,fe[1],...Ae,A,J)];s.tri(...ge),s.tri(ge[0],ge[2],ge[1])}b>.45&&Br(s,Ft[0]*.72+me[0]*.28,lt-1,Ft[1]*.72+me[1]*.28,.8,1.9,.8,Ju[2],J)}else{let Y=h.slice(1).map(mi);Z(I,lt),Y.forEach(K=>Z(K,lt,!0));let ht=K=>K.map(at=>new Ot(at[0],at[1])),U=bi.triangulateShape(ht(I),Y.map(ht)),tt=I.concat(...Y),ct=s.count;if(tt.forEach(K=>s.v(K[0],lt,K[1],0,1,0,V,J)),U.forEach(([K,at,wt])=>{let pt=tt[K],kt=tt[at],Lt=tt[wt];(kt[0]-pt[0])*(Lt[1]-pt[1])-(kt[1]-pt[1])*(Lt[0]-pt[0])>0?s.tri(ct+K,ct+wt,ct+at):s.tri(ct+K,ct+at,ct+wt)}),!W&&P>9){let K=I.reduce((kt,Lt)=>kt+Lt[0],0)/I.length,at=I.reduce((kt,Lt)=>kt+Lt[1],0)/I.length,wt=0,pt=0;I.forEach((kt,Lt)=>{let gt=I[(Lt+1)%I.length],Ft=Math.hypot(gt[0]-kt[0],gt[1]-kt[1]);Ft>wt&&(wt=Ft,pt=Math.atan2(gt[1]-kt[1],gt[0]-kt[0]))}),zc(I,K,at)&&Br(s,K,lt,at,5+M*4,2.4,4+b*3,ym[3],J,pt)}}if(v&&!Tt){let Y=v[6];if(Y){let[ht,U,tt,ct,K]=Y.map(He),at=lt-4;Br(s,ht,at,U,tt*2,ct-at,tt*2,A,J,Y[5]*Math.PI/180),K>ct+1&&Qu(s,ht,ct,U,tt*1.05,K-ct,V,J)}}else if(_){let Y=I.reduce((U,tt)=>[U[0]+tt[0]/I.length,U[1]+tt[1]/I.length],[0,0]),ht=He(_);w[13].startsWith("Cath")?(Br(s,Y[0],lt,Y[1],8,ht*.42,8,A,J),Qu(s,Y[0],lt+ht*.42,Y[1],5.6,D+ht-lt-ht*.42,V,J)):(Br(s,Y[0],lt,Y[1],10,(D+ht-lt)*.62,10,xm[2],J),Qu(s,Y[0],lt+(D+ht-lt)*.62,Y[1],5,(D+ht-lt)*.38,Zt("#6f9a8d"),J)),lt=D+ht}let H=I.map(Y=>Y[0]),rt=I.map(Y=>Y[1]);r.push({i:l,p:d,ring:I,top:lt,base:D,h:Tt?Tt.height:_&&!v?He(_):P,method:Tt?5:y,floors:g,start:G,end:s.count,tris:[R,s.i.length],box:[Math.min(...H),Math.min(...rt),Math.max(...H),Math.max(...rt)]})});let a=s.build(!0);return{geo:a,list:r,base:a.attributes.color.array.slice()}}function $b(i,t,e,n,{sides:s,rings:r},o){for(let a=1;a<r.length;a++){let[c,l]=r[a-1],[h,d,u]=r[a],f=a===1?n:e+l,m=d-l,x=c-h;for(let g=0;g<s;g++){let p=o+g/s*6.28319,_=o+(g+1)/s*6.28319,v=new F(Math.cos((p+_)/2)*Math.max(m,.01),x,Math.sin((p+_)/2)*Math.max(m,.01)).normalize(),y=(P,R,L)=>i.v(t[0]+Math.cos(R)*P,L,t[1]+Math.sin(R)*P,v.x,v.y,v.z,u,[0,0,-1,0]),w=y(c,p,f),S=y(c,_,f),M=y(h,_,e+d),b=y(h,p,e+d);i.tri(w,b,M),i.tri(w,M,S)}}return e+r[r.length-1][1]}function qb(i,[,,,t,e,n],s,r,o,a,c,l){let h=-1e9;for(let[d,u]of n){let f=u.map(S=>{let M=[];for(let b=0;b<S.length;b+=4)M.push([t/10+S[b]/100,e/10+S[b+1]/100,r+S[b+2]/100,S[b+3]]);return M}),m=d===null?s:r+d/100;f.forEach((S,M)=>S.forEach((b,P)=>{if(!b[3])return;let R=S[(P+1)%S.length],[L,D]=M?[R,b]:[b,R],G=D[0]-L[0],I=D[1]-L[1],W=Math.hypot(G,I);if(W<.05)return;let j=I/W,A=-G/W,V=(Tt,H,rt)=>i.v(Tt[0],rt,Tt[1],j,0,A,o,[H,rt-r,W,l]),z=V(L,0,m),Z=V(D,W,m),J=V(D,W,D[2]),lt=V(L,0,L[2]);i.tri(z,lt,J),i.tri(z,J,Z)}));let x=S=>S.map(M=>new Ot(M[0],M[1])),g=f.flat(),p=[0,0,0],_=f[0];_.forEach((S,M)=>{let b=_[(M+1)%_.length];p[0]+=(S[2]-b[2])*(S[1]+b[1]),p[1]+=(S[1]-b[1])*(S[0]+b[0]),p[2]+=(S[0]-b[0])*(S[2]+b[2])});let v=Math.hypot(...p)||1,y=p[1]<0?-1/v:1/v,w=i.count;g.forEach(S=>{i.v(S[0],S[2],S[1],p[0]*y,p[1]*y,p[2]*y,Math.abs(p[1]*y)<.985?c:a,[0,0,-1,0]),h=Math.max(h,S[2])}),bi.triangulateShape(x(_),f.slice(1).map(x)).forEach(([S,M,b])=>{let P=g[S],R=g[M],L=g[b];(R[0]-P[0])*(L[1]-P[1])-(R[1]-P[1])*(L[0]-P[0])>0?i.tri(w+S,w+b,w+M):i.tri(w+S,w+M,w+b)})}return h}function Br(i,t,e,n,s,r,o,a,c,l=0){let h=Math.cos(l),d=Math.sin(l),u=[t-s/2,t+s/2],f=[n-o/2,n+o/2],m=(x,g)=>{let p=g.map(_=>{let v=_[0]-t,y=_[2]-n;return i.v(t+v*h-y*d,_[1],n+v*d+y*h,x[0]*h-x[2]*d,x[1],x[0]*d+x[2]*h,a,c)});i.tri(p[0],p[1],p[2]),i.tri(p[0],p[2],p[3])};m([0,1,0],[[u[0],e+r,f[0]],[u[0],e+r,f[1]],[u[1],e+r,f[1]],[u[1],e+r,f[0]]]),m([1,0,0],[[u[1],e,f[1]],[u[1],e,f[0]],[u[1],e+r,f[0]],[u[1],e+r,f[1]]]),m([-1,0,0],[[u[0],e,f[0]],[u[0],e,f[1]],[u[0],e+r,f[1]],[u[0],e+r,f[0]]]),m([0,0,1],[[u[0],e,f[1]],[u[1],e,f[1]],[u[1],e+r,f[1]],[u[0],e+r,f[1]]]),m([0,0,-1],[[u[1],e,f[0]],[u[0],e,f[0]],[u[0],e+r,f[0]],[u[1],e+r,f[0]]])}function Qu(i,t,e,n,s,r,o,a){for(let c=0;c<8;c++){let l=c/8*6.2832,h=(c+1)/8*6.2832,d=(l+h)/2,u=[Math.cos(d)*.95,.3,Math.sin(d)*.95];i.tri(i.v(t+Math.cos(l)*s,e,n+Math.sin(l)*s,...u,o,a),i.v(t,e+r,n,...u,o,a),i.v(t+Math.cos(h)*s,e,n+Math.sin(h)*s,...u,o,a))}}function Em(i,t,e,n=[],s={}){n.forEach(A=>{i.edges[A].real=!0});let r=new Uint8Array(i.nodes.length);i.edges.forEach(A=>{A.real||(r[A.a]=r[A.b]=1)});let o=i.nodes.map(([A,V])=>e(He(A),He(V))?Math.max(9,t.h(He(A),He(V))):t.h(He(A),He(V)));i.edges.forEach((A,V)=>{let z=mi(A.p),Z=[];for(let H=0;H<z.length-1;H++){let rt=z[H],Y=z[H+1],ht=Math.hypot(Y[0]-rt[0],Y[1]-rt[1]),U=Math.max(1,Math.ceil(ht/6));for(let tt=0;tt<U;tt++)Z.push([rt[0]+(Y[0]-rt[0])*tt/U,rt[1]+(Y[1]-rt[1])*tt/U])}Z.push(z[z.length-1]);let J=[0];for(let H=1;H<Z.length;H++)J.push(J[H-1]+Math.hypot(Z[H][0]-Z[H-1][0],Z[H][1]-Z[H-1][1]));let lt=J[J.length-1]||1,Tt=Z.some(H=>e(H[0],H[1]));A.y=Z.map((H,rt)=>{let Y=J[rt]/lt;return Tt?Math.max(e(H[0],H[1])?-9:t.h(H[0],H[1]),o[A.a]*(1-Y)+o[A.b]*Y+Math.sin(Y*Math.PI)*Math.min(3,lt*.01)):t.h(H[0],H[1])}),A.lift=null;for(let[H,rt,Y]of s.edges?.[V]||[]){let ht=H+rt*(Y.length-1);A.lift??=new Uint8Array(Z.length),Z.forEach((U,tt)=>{if(J[tt]<H-.01||J[tt]>ht+.01)return;let ct=Math.min(Y.length-1.001,(J[tt]-H)/rt),K=ct|0,at=(Y[K]+(Y[K+1]-Y[K])*(ct-K))/10;at>A.y[tt]&&(A.y[tt]=at),A.y[tt]-t.h(U[0],U[1])>1.5&&(A.lift[tt]=1)}),H<=rt&&(o[A.a]=Math.max(o[A.a],Y[0]/10)),ht>=lt-rt&&(o[A.b]=Math.max(o[A.b],Y[Y.length-1]/10))}A.P=Z,A.S=J,A.L=lt,A.N=Z.map((H,rt)=>{let Y=Z[Math.max(0,rt-1)],ht=Z[Math.min(Z.length-1,rt+1)],U=Math.hypot(ht[0]-Y[0],ht[1]-Y[1])||1;return[-(ht[1]-Y[1])/U,(ht[0]-Y[0])/U]})});let a=[0,1,0],c=(A,V,z,Z,J,lt)=>{let Tt=A.count;return V.P.forEach((H,rt)=>{let Y=V.N[rt];for(let ht of[z,Z])A.v(H[0]+Y[0]*ht,V.y[rt]+J,H[1]+Y[1]*ht,...a,lt);if(rt){let ht=Tt+rt*2;A.tri(ht-2,ht-1,ht),A.tri(ht,ht-1,ht+1)}}),[Tt,A.count]},l=(A,V,z,Z,J,lt)=>{let Tt=A.count;A.v(V,z,Z,...a,lt);for(let H=0;H<=14;H++){let rt=H/14*6.2832;A.v(V+Math.cos(rt)*J,z,Z+Math.sin(rt)*J,...a,lt),H&&A.tri(Tt,Tt+H+1,Tt+H)}return[Tt,A.count]},h=new ye,d=new ye,u=new ye,f=Zt("#777c7e"),m=Zt("#84898b"),x=Zt("#d6d2c7"),g=Zt("#e2b93b"),p=Zt("#eceae2"),_=new Float32Array(i.nodes.length),v=new Uint8Array(i.nodes.length),y=A=>A.cls==="Interstate"||/Ramp|Bridge|Route 77/.test(A.n);i.edges.forEach(A=>{A.hwy=y(A),v[A.a]++,v[A.b]++,_[A.a]=Math.max(_[A.a],A.w),_[A.b]=Math.max(_[A.b],A.w)}),i.edges.forEach((A,V)=>{let z=A.w/2;if(A.r=c(h,A,-z,z,A.hwy?.46:.37+V%5*.008,A.hwy?m:f),!A.real&&(A.hwy||c(d,A,-z-2.2,z+2.2,.1,x),A.cls!=="Local"&&A.L>14))if(A.lf&&A.lb){let J=(A.lb-A.lf)*.5*(A.w/(A.lf+A.lb));c(u,A,J-.3,J-.12,.56,g),c(u,A,J+.12,J+.3,.56,g)}else A.lf>1&&w(u,A,A.w,A.lf)});function w(A,V,z,Z){for(let J=1;J<Z;J++){let lt=-z/2+z*J/Z;for(let Tt=0;Tt<V.P.length-1;Tt+=2){let H=A.count;for(let rt of[Tt,Tt+1])for(let Y of[lt-.1,lt+.1])A.v(V.P[rt][0]+V.N[rt][0]*Y,V.y[rt]+.56,V.P[rt][1]+V.N[rt][1]*Y,...a,p);A.tri(H,H+1,H+2),A.tri(H+2,H+1,H+3)}}}let S=i.nodes.map(([A,V],z)=>{let Z=He(A),J=He(V),lt=i.edges;return v[z]>1?l(h,Z,o[z]+.41,J,_[z]/2,f):null});i.nodes.forEach(([A,V],z)=>v[z]>1&&r[z]&&l(d,He(A),o[z]+.09,He(V),_[z]/2+2,x));let M=new ye,b=Zt("#a9aaa5");i.edges.forEach(A=>{A.P.forEach((V,z)=>{if(!z)return;let Z=A.P[z-1],J=e(V[0],V[1])||e(Z[0],Z[1]);if(!(!J&&!(A.lift?.[z]&&A.lift[z-1]))){for(let lt of[-1,1]){let Tt=lt*(A.w/2+(A.hwy?.5:2.4)),H=[Z[0]+A.N[z-1][0]*Tt,Z[1]+A.N[z-1][1]*Tt],rt=[V[0]+A.N[z][0]*Tt,V[1]+A.N[z][1]*Tt],Y=[A.N[z][0]*lt,0,A.N[z][1]*lt],ht=[M.v(H[0],A.y[z-1]-1.3,H[1],...Y,b),M.v(rt[0],A.y[z]-1.3,rt[1],...Y,b),M.v(rt[0],A.y[z]+1,rt[1],...Y,b),M.v(H[0],A.y[z-1]+1,H[1],...Y,b)];M.tri(ht[0],ht[1],ht[2]),M.tri(ht[0],ht[2],ht[3])}J&&z%5===0&&Br(M,V[0],-2,V[1],2,A.y[z]+.6,2,b)}})});let P=h.build(),R=new Uint8Array(h.count),L=A=>{A&&R.fill(1,A[0],A[1])};i.edges.forEach(A=>A.real&&L(A.r)),S.forEach((A,V)=>!r[V]&&L(A));let D=[];for(let A=0;A<h.i.length;A+=3)R[h.i[A]]||D.push(h.i[A],h.i[A+1],h.i[A+2]);let G=s.cell||2,I=new Map,W=(A,V)=>(A+4e4)*8e4+V+4e4;for(let A=0,V=s.lift||[];A<V.length;A+=3)I.set(W(V[A],V[A+1]),V[A+2]/10);return{lift:(A,V)=>I.get(W(Math.floor(A/G),Math.floor(V/G)))??null,road:P,all:P.index,part:new gn(new Uint32Array(D),1),walk:d.build(),mark:u.build(),deck:M.build(),nodeR:S,base:P.attributes.color.array.slice(),ny:o,ribbon:c}}function Tm(i,t){let e=new ye,n=Zt("#8d8a80");for(let s of i.ocean)for(let r of s){let o=mi(r);for(let a=0;a<o.length;a++){let c=o[a],l=o[(a+1)%o.length],h=Math.hypot(l[0]-c[0],l[1]-c[1]);if(!h)continue;let d=m=>m[0]<=t.x0+1||m[1]<=t.z0+1||m[0]>=t.x0+t.W-1||m[1]>=t.z0+t.H-1;if(d(c)&&d(l))continue;let u=[(l[1]-c[1])/h,0,-(l[0]-c[0])/h],f=[[c,-2],[l,-2],[l,Math.max(.9,t.h(...l))+.1],[c,Math.max(.9,t.h(...c))+.1]].map(([m,x])=>e.v(m[0],x,m[1],...u,n));e.tri(f[0],f[1],f[2]),e.tri(f[0],f[2],f[3])}}return e.build()}function Am(i,t){let e=new ye,n=Zt("#8d8275");return i.rail.forEach(s=>{let r=mi(s);for(let o=0;o<r.length-1;o++){let a=r[o],c=r[o+1],l=Math.hypot(c[0]-a[0],c[1]-a[1]);if(!l)continue;let h=Math.ceil(l/8),d=-(c[1]-a[1])/l,u=(c[0]-a[0])/l;for(let f=0;f<h;f++){let m=[f,f+1].map(g=>[a[0]+(c[0]-a[0])*g/h,a[1]+(c[1]-a[1])*g/h]),x=e.count;for(let g of m)for(let p of[-1.3,1.3])e.v(g[0]+d*p,Math.max(1,t.h(...g))+.22,g[1]+u*p,0,1,0,n);e.tri(x,x+2,x+1),e.tri(x+2,x+3,x+1)}}}),e.build()}var ed={left:1,straight:2,right:4},We={mergeSpeed:20,mergeLength:60,shortLink:50,throughBend:1.3,maxSetback:25,floor:3,bend:2,margin:1,minSin:.26,armSample:8,keep:8,lateral:2,fork:40,minTurn:3,near:2.2,step:.5,firstId:1e7},Qn=(i,t)=>Math.atan2(-(t[1]-i[1]),t[0]-i[0]),td=2*Math.PI,nd=i=>(i%td+td)%td,Gr=i=>nd(i+Math.PI)-Math.PI;function ra(i){let t=[0];for(let e=1;e<i.length;e++)t.push(t[e-1]+Math.hypot(i[e][0]-i[e-1][0],i[e][1]-i[e-1][1]));return t}function id(i,t,e){let n=1;for(;n<t.length-1&&t[n]<e;)n++;let s=t[n]-t[n-1],r=s>0?Math.min(1,Math.max(0,(e-t[n-1])/s)):0;return[i[n-1][0]+(i[n][0]-i[n-1][0])*r,i[n-1][1]+(i[n][1]-i[n-1][1])*r]}function Yb(i,t,e){let n=ra(i),s=n[n.length-1]-e;if(t<=0&&e<=0)return i;let r=[id(i,n,t)];for(let o=1;o<i.length-1;o++)n[o]>t&&n[o]<s&&r.push(i[o]);return r.push(id(i,n,s)),r}function Rm(i,t=0,e=0){if(i.points.length<2)throw new Error(`edge ${i.id} needs at least two points`);let n=ra(i.points),s=n[n.length-1],r=Yb(i.points,t,e),o=ra(r),a=o[o.length-1],c=(i.bay??0)>0,l=i.lanes+(c?1:0);return{...i,points:r,cum:o,length:a,fullLength:s,trimStart:t,headingIn:Qn(r[0],r[1]),headingOut:Qn(r[r.length-2],r[r.length-1]),priority:i.priority??0,inAngle:nd(Qn(r[r.length-2],r[r.length-1])+Math.PI),outAngle:nd(Qn(r[0],r[1])),exits:0,merging:!1,laneWidth:i.width?Math.min(3.2,i.width/(i.oneway?l:2*l)):3.2,totalLanes:l,bayLane:c?i.lanes:-1,bayStart:c?a-Math.min(i.bay,a):1/0}}var sd=(i,t)=>`${i}>${t}`;function Zb(i){let t=new Map;for(let n of i.edges){let s=n.width??n.lanes*3.2*(n.oneway?1:2),r=(n.lanes-1)*Math.min(3.2,s/(n.oneway?n.lanes:2*n.lanes))/2;for(let[o,a,c,l]of[[n.from,n.to,n.points,2],[n.to,n.from,[...n.points].reverse(),1]]){let h=id(c,ra(c),We.armSample),d=Qn(c[0],h),u=t.get(o)??new Map;t.set(o,u);let f=sd(n.base,a),m=u.get(f);u.set(f,{angle:d,width:Math.max(m?.width??0,s),side:Math.max(m?.side??0,r),flow:(m?.flow??0)|l})}}let e=new Map;for(let[n,s]of t)for(let[r,o]of s){let a=0;for(let[c,l]of s){if(c===r)continue;let h=Math.abs(Gr(l.angle-o.angle)),d=Math.sin(h);if(d<We.minSin){Math.cos(h)>0&&o.flow!==3&&l.flow!==3&&o.flow!==l.flow&&(a=Math.max(a,(We.near+o.side+l.side)/Math.max(d,.001)));continue}a=Math.max(a,(l.width/2+o.width/2*Math.cos(h))/d)}a=Math.max(a,s.size>=3?We.floor:s.size===2?We.bend:0),e.set(`${n}:${r}`,a>0?Math.min(We.maxSetback,a+We.margin):0)}return e}var Gc=class{constructor(t){this.spec=t;let e=Zb(t);for(let n of t.edges){let s=ra(n.points),r=s[s.length-1],o=e.get(`${n.from}:${sd(n.base,n.to)}`)??0,a=e.get(`${n.to}:${sd(n.base,n.from)}`)??0,c=r-We.keep;if(c<=0)o=a=0;else if(o+a>c){let u=c/(o+a);o*=u,a*=u}let l=Rm(n,o,a);this.edges.set(n.id,l);let h=this.out.get(n.from)??[];h.push(l),this.out.set(n.from,h);let d=this.into.get(n.to)??[];d.push(l),this.into.set(n.to,d)}for(let n of this.edges.values()){let s=(this.out.get(n.to)??[]).filter(c=>c.base!==n.base&&!c.busOnly);if(!s.length||s.some(c=>zr(n,c)==="straight"))continue;let r=s.filter(c=>c.name&&c.name===n.name),a=(r.length?r:s.filter(c=>c.priority>=n.priority)).sort((c,l)=>Math.abs(Hc(n,c))-Math.abs(Hc(n,l)))[0];a&&Math.abs(Hc(n,a))<We.throughBend&&(n.through=a)}for(let n of this.edges.values()){for(let o of this.out.get(n.to)??[])o.base!==n.base&&!o.busOnly&&(n.exits|=ed[zr(n,o)]);let s=(this.out.get(n.to)??[]).filter(o=>o.base!==n.base&&!o.busOnly&&zr(n,o)==="straight");if(s.length<2||n.lanes<2)continue;let r=s.reduce((o,a)=>a.priority*100+a.lanes>o.priority*100+o.lanes?a:o);for(let o of s){if(o===r||o.priority>=r.priority)continue;let a=Math.max(1,Math.min(o.lanes,n.lanes-1)),c=(1<<n.lanes)-1,l=Kb(r,o);(n.branchLanes??=new Map).set(o.id,l?(1<<a)-1:c&~((1<<n.lanes-a)-1))}}for(let n of this.edges.values()){let s=(this.out.get(n.to)??[]).filter(c=>c.base!==n.base&&!c.busOnly);if(n.busOnly||s.length!==1)continue;let r=s[0],o=(this.into.get(n.to)??[]).filter(c=>c!==n&&!c.busOnly&&(c.priority>n.priority&&c.lanes>=n.lanes||c.priority===n.priority&&c.lanes>n.lanes&&Math.abs(Math.sin(n.headingOut-c.headingOut))<We.minSin)&&zr(c,r)==="straight"&&ji(c,r)&1),a=o[0];o.length===1&&Math.max(a.speed,n.speed)>=We.mergeSpeed&&a.length>=We.mergeLength&&(n.mergeInto=a,a.merging=!0)}for(let n of t.signals){let s={...n,cycle:n.phases.reduce((r,o)=>r+o.duration,0)};for(let r of this.edges.values())r.to===n.node&&(r.signal=s)}for(let n of t.bridges??[]){for(let s of n.gates)this.edge(s).gate=n;for(let s of n.landings)this.edge(s).landing=n}}edges=new Map;out=new Map;into=new Map;junctions=new Map;connectors=new Map;foes=new Map;nextId=We.firstId;edge(t){let e=this.edges.get(t);if(!e)throw new Error(`unknown edge ${t}`);return e}connector(t,e,n){let s=`${t.id}:${e}:${n.id}`,r=this.connectors.get(s);if(r)return r;let o=t.base===n.base?"left":zr(t,n),a=ji(t,n),c=[];for(let A=0;A<t.totalLanes;A++)a&1<<A&&c.push(A);let l=c.indexOf(e),h=n.lanes,d=Math.min(0,h-c.length),u=Math.max(0,h-c.length),f=Math.max(d,Math.min(u,Math.round((ti(n,0)-ti(t,c[0]??0))/n.laneWidth))),m=l<0?o==="left"?h-1:0:o==="left"?Math.min(h-1,Math.max(0,h-c.length+l)):o==="straight"?Math.min(h-1,Math.max(0,l+f)):Math.min(l,h-1),[x,g]=Ai(t,t.length,ti(t,e)),[p,_]=Ai(n,0,ti(n,m)),v=t.headingOut,y=n.headingIn,w=Math.hypot(p-x,_-g),S=t.base===n.base?Math.max(6,w*.6):w*(o==="straight"?.33:.45),M=[x+Math.cos(v)*S,g-Math.sin(v)*S],b=[p-Math.cos(y)*S,_+Math.sin(y)*S],P=Math.max(8,Math.ceil((w+2*S)/.75)),R=[];for(let A=0;A<=P;A++){let V=A/P,z=1-V;R.push([z*z*z*x+3*z*z*V*M[0]+3*z*V*V*b[0]+V*V*V*p,z*z*z*g+3*z*z*V*M[1]+3*z*V*V*b[1]+V*V*V*_])}w<.3&&R.splice(1,R.length-1,[x+Math.cos(v)*.5,g-Math.sin(v)*.5]);let L=Math.abs(Gr(y-v)),D=Math.min(t.speed,n.speed),G=L<.25?D:Math.min(D,Math.max(We.minTurn,Math.sqrt(We.lateral*Math.max(1,w/(2*Math.sin(L/2)))))),I=this.nextId++,W=Rm({id:I,base:t.base,from:t.to,to:t.to,points:R,lanes:1,speed:G,oneway:!0,width:3.2,priority:t.priority,name:`${t.name??""} to ${n.name??""}`});W.connector={node:t.to,from:t,to:n,srcLane:e,dstLane:m,turn:o},this.edges.set(I,W),this.connectors.set(s,W);let j=this.junctions.get(t.to)??[];return j.push(W),this.junctions.set(t.to,j),W}foe(t,e){let n=t.id>e.id,s=n?`${e.id}:${t.id}`:`${t.id}:${e.id}`,r=this.foes.get(s);return r===void 0&&(r=n?Pm(e,t):Pm(t,e),this.foes.set(s,r)),r&&n?{inA:r.inB,outA:r.outB,inB:r.inA,outB:r.outA,merge:r.merge}:r}};function Cm(i,t){let e=-1,n=-1;for(let s=0;s<=i.length+1e-9;s+=We.step){let[r,o]=Hr(i,s),a=1/0;for(let c=1;c<t.points.length;c++){let l=t.points[c-1],h=t.points[c],d=h[0]-l[0],u=h[1]-l[1],f=d*d+u*u,m=f>0?Math.min(1,Math.max(0,((r-l[0])*d+(o-l[1])*u)/f)):0;a=Math.min(a,Math.hypot(r-l[0]-d*m,o-l[1]-u*m))}a<We.near&&(e<0&&(e=s),n=s)}return e<0?null:[e,Math.min(i.length,n+We.step)]}function Pm(i,t){let e=i.connector,n=t.connector,s=e.to===n.to&&e.dstLane===n.dstLane,r=Cm(i,t),o=Cm(t,i);return s?{inA:r?.[0]??i.length,outA:i.length,inB:o?.[0]??t.length,outB:t.length,merge:s}:!r||!o?null:{inA:r[0],outA:r[1],inB:o[0],outB:o[1],merge:s}}function Ai(i,t,e){let{points:n,cum:s}=i,r=1;for(;r<s.length-1&&s[r]<t;)r++;let o=n[r-1],a=n[r],c=s[r]-s[r-1],l=c>0?Math.min(1,Math.max(0,(t-s[r-1])/c)):0,h=Qn(o,a),d=Math.min(4,c/2);d>0&&r>1&&t-s[r-1]<d?h=Im(Qn(n[r-2],o),h,.5+.5*(t-s[r-1])/d):d>0&&r<s.length-1&&s[r]-t<d&&(h=Im(h,Qn(a,n[r+1]),.5-.5*(s[r]-t)/d));let u=o[0]+(a[0]-o[0])*l,f=o[1]+(a[1]-o[1])*l;return[u+Math.sin(h)*e,f+Math.cos(h)*e,h]}var Im=(i,t,e)=>i+Gr(t-i)*e;function Hr(i,t){let{points:e,cum:n}=i,s=1;for(;s<n.length-1&&n[s]<t;)s++;let r=e[s-1],o=e[s],a=n[s]-n[s-1],c=a>0?Math.min(1,Math.max(0,(t-n[s-1])/a)):0;return[r[0]+(o[0]-r[0])*c,r[1]+(o[1]-r[1])*c,Qn(r,o)]}function Hc(i,t){return Gr(t.headingIn-i.headingOut)}function Kb(i,t){let[e,n]=Hr(t,Math.min(t.length,We.fork)),s=1/0,r=0;for(let o=0;o<=Math.min(i.length,We.fork*3);o+=We.step*4){let[a,c,l]=Hr(i,o),h=Math.hypot(e-a,n-c);h<s&&(s=h,r=(e-a)*Math.sin(l)+(n-c)*Math.cos(l))}return r>0}function zr(i,t){if(i.through===t)return"straight";let e=Hc(i,t);return e>.5?"left":e<-.5?"right":"straight"}function ti(i,t){let e=i.totalLanes;return(i.oneway?e/2-t-.5:e-t-.5)*i.laneWidth}function ji(i,t){let e=(1<<i.lanes)-1;if(!t)return e;let n=zr(i,t),s=i.bayLane>=0?1<<i.bayLane:0,r=i.branchLanes?.get(t.id);if(r)return r;if(i.exits===ed[n]||i.length<We.shortLink)return e|(n==="left"?s:0);if(!(i.exits&ed.straight)&&i.lanes>1){let o=Math.ceil(i.lanes/2);if(n==="right")return(1<<o)-1;if(n==="left")return e&~((1<<i.lanes-o)-1)|s}return n==="left"?1<<i.lanes-1|s:n==="right"?1:e}var Jb={signalDelay:15},oa=class{constructor(t,e,n=!1){this.net=t;this.weight=e;this.bus=n}trees=new Map;usable(t){return this.bus||!t.busOnly}cost(t){return this.weight?this.weight(t):t.length/t.speed+(t.signal?Jb.signalDelay:0)}toward(t){let e=this.trees.get(t);if(e)return e;let n=new Map([[t,0]]);e=new Int32Array(this.net.spec.nodes.length+1).fill(-1);let s=new rd;for(s.push(0,t);s.size;){let[r,o]=s.pop();if(!(r>(n.get(o)??1/0)))for(let a of this.net.into.get(o)??[]){if(!this.usable(a))continue;let c=r+this.cost(a);c<(n.get(a.from)??1/0)&&(n.set(a.from,c),e[a.from]=a.id,s.push(c,a.from))}}return this.trees.set(t,e),e}closest(t,e){let n=this.path(t,e);if(n)return n;let s=new Map(this.net.spec.nodes.map(h=>[h.id,h])),r=s.get(e);if(!r)return null;let o=new Map([[t,-1]]),a=[t],c=t,l=1/0;for(let h=0;h<a.length;h++){let d=a[h],u=s.get(d),f=(u.x-r.x)**2+(u.z-r.z)**2;f<l&&(l=f,c=d);for(let m of this.net.out.get(d)??[])!m.connector&&this.usable(m)&&!o.has(m.to)&&(o.set(m.to,m.id),a.push(m.to))}return c===t?null:this.path(t,c)}exit(t){let e=new Set([t]),n=[t];for(let s=0;s<n.length;s++){let r=n[s],o=(this.net.out.get(r)??[]).filter(a=>!a.connector&&this.usable(a));if(!o.length)return this.path(t,r);for(let a of o)e.has(a.to)||(e.add(a.to),n.push(a.to))}return null}path(t,e){if(t===e)return[];let n=this.toward(e),s=[],r=t;for(;r!==e;){let o=n[r];if(o===void 0||o<0||s.length>1e4)return null;s.push(o),r=this.net.edge(o).to}return s}},rd=class{keys=[];vals=[];get size(){return this.keys.length}push(t,e){let{keys:n,vals:s}=this,r=n.length;for(n.push(t),s.push(e);r>0;){let o=r-1>>1;if(n[o]<=t)break;n[r]=n[o],s[r]=s[o],r=o}n[r]=t,s[r]=e}pop(){let{keys:t,vals:e}=this,n=[t[0],e[0]],s=t.pop(),r=e.pop();if(t.length){let o=0;for(;;){let a=2*o+1;if(a>=t.length||(a+1<t.length&&t[a+1]<t[a]&&a++,t[a]>=s))break;t[o]=t[a],e[o]=e[a],o=a}t[o]=s,e[o]=r}return n}};function aa(i,t,e){let n=((e-i.offset)%i.cycle+i.cycle)%i.cycle;for(let s of i.phases){if(n<s.duration)return s.green.includes(t)?n>=s.duration-i.yellow?"yellow":"green":"red";n-=s.duration}return"red"}function od(i,t,e,n){return i!=="green"}var jb=[],Ys={none:0,clearing:-1,noRoom:-2},Ci={car:{length:4.5,minGap:1.5,headway:1,accel:2.5,comfortDecel:2.5,maxDecel:9,jam:.5},bus:{length:12,minGap:1.5,headway:1,accel:.9144,comfortDecel:.6096,maxDecel:7,jam:.5},truck:{length:7.1,minGap:1.5,headway:1,accel:1.3,comfortDecel:4,maxDecel:7,jam:.5}},Lm=Ci.car,Qb={car:0,bus:1,truck:2},Ge=i=>Ci[i.kind],le=i=>Ci[i.kind].length,Ri={lookahead:60,gapCross:4,gapMerge:3,commitDecel:4,clearance:1,zipperWait:1,zipperSpeed:5,foresee:1.5},Se={duration:2.5,politeness:.3,threshold:.2,safeDecel:4,mandatorySafeDecel:6,zone:120,zoneSeconds:15,aheadSeconds:30,letIn:25,letInDecel:3,letInSpeed:8,missAhead:2,noWeave:30,urge:1,minGap:1,waitAt:25,giveUp:20,everySteps:5},Xc=6,Fm=5,Vc={spacing:4,taper:12,stop:.5},Dm=.5,ad={detour:60,giveUp:900,every:25},tS={anticipate:80},ni=86400,Vr={reach:.5,look:250,firstId:16777215},Nm=i=>i*i*(3-2*i),ld=i=>i>0&&i<1?6*i*(1-i):0,Um={near:6,kink:.15},Ve={zone:150,minGap:1,safeDecel:4,urgentDecel:8,courtesy:.5,courtesyAhead:150,maxSideways:20,blend:2,sideSpeed:2,seek:3,coopDecel:2,coopAhead:40,coopMinSpeed:2,zipperAt:5};function Om(i,t){for(let e of i.openings){let n=((t-e.at+i.warn)%ni+ni)%ni;if(n<i.warn)return"yellow";if(n<i.warn+e.duration)return"red"}return"green"}function ei(i,t,e,n,s){let{accel:r,comfortDecel:o,minGap:a,headway:c,maxDecel:l}=i,h=1-(t/e)**4;if(n===1/0)return r*h;let d=a+Math.max(0,t*c+t*s/(2*Math.sqrt(r*o)));return Math.max(-l,r*(h-(d/Math.max(n,.1))**2))}function cd(i,t){let e=1/0;for(let n=0;n<31;n++)t&1<<n&&(e=Math.min(e,Math.abs(n-i)));return e}var Wc=class{constructor(t,e=.2){this.net=t;this.dt=e;for(let n of t.edges.values())n.mergeInto&&this.ramps.set(n.mergeInto.id,[...this.ramps.get(n.mergeInto.id)??[],n]);for(let n of t.edges.values())this.lanes.set(n.id,Array.from({length:n.totalLanes},()=>[])),this.stats.set(n.id,{meters:0,delay:0,out:0,maxQueue:0})}t=0;count=0;blocked=0;laneChanges=0;finished=[];lanes=new Map;byId=new Map;work=new Map;blocksOn=new Map;leaving=new Map;kinked=new Map;speed0=new Map;blockSeq=1;stats=new Map;detours=0;missed=0;lost=0;merges=0;gaveUp=0;crossings=null;events=[];onStop;steps=0;pending=[];time=0;timetable=[];timed=new Set;nextId=Vr.firstId;routerCache;ramps=new Map;addTrips(t){for(let e of t){if(e.route.length===0)throw new Error(`trip ${e.id} has no route`);if(e.route.some(n=>this.net.edge(n).busOnly))throw new Error(`trip ${e.id} uses a bus-only street`);for(let n=1;n<e.route.length;n++)if(this.net.edge(e.route[n-1]).to!==this.net.edge(e.route[n]).from)throw new Error(`trip ${e.id} route is not connected at position ${n}`)}this.pending.push(...t),this.pending.sort((e,n)=>e.depart-n.depart)}run(t){let e=this.t+t-1e-9;for(;this.t<e;)this.step()}step(){this.spawn(),this.serve(),this.control(),this.changeLanes(),this.merge(),this.accelerate(),this.move(),this.transfer(),this.steps%ad.every===0&&this.detour(),this.t+=this.dt,this.time+=this.dt,this.time>=ni&&(this.time-=ni),this.steps++}get clock(){return this.time}setClock(t){this.time=(t%ni+ni)%ni;for(let e of this.timetable)e.due>this.t&&(e.due=this.dueAt(e.depart));this.timetable.sort((e,n)=>e.due-n.due)}schedule(t){let e=[];for(let n of t){let{route:s,stops:r}=this.prepare(n,e.length),o=n.id??this.nextId--;e.push(o),this.timetable.push({id:o,kind:n.kind,route:s,depart:n.depart,due:this.dueAt(n.depart),stops:r})}return this.timetable.sort((n,s)=>n.due-s.due),e}enter(t,e,n,s=0){let{stops:r}=this.prepare(t,t.id);if(!this.place(t.id,t.route,e,n,s,void 0,1,t.kind))return!1;let o=this.byId.get(t.id);return o.stops=r,this.timed.add(o),this.events.push({type:"depart",id:o.id,clock:this.time}),!0}unschedule(t){let e=new Set(t);this.timetable=this.timetable.filter(n=>!e.has(n.id));for(let n of e)this.remove(n)}prepare(t,e){let n=`scheduled vehicle ${t.id??e}`;if(t.route.length===0)throw new Error(`${n} has no route`);let s=t.route.map(o=>this.net.edge(o));for(let o=1;o<s.length;o++)if(s[o-1].to!==s[o].from)throw new Error(`${n} route is not connected at position ${o}`);let r=(t.stops??[]).map((o,a)=>{let c=this.net.edge(o.edge);if(!s.includes(c))throw new Error(`${n} stop ${a} is not on its route`);return{edge:c,s:Math.max(0,Math.min(o.s,c.length-Vr.reach)),dwell:o.dwell}});return{route:s,stops:r}}dueAt(t){return this.t+((t-this.time)%ni+ni)%ni}frame(t=0){let e=new Float32Array(this.count*Xc),n=0;for(let[s,r]of this.lanes){let o=this.net.edge(s);for(let a of r)for(let c of a){let l=Math.min(o.length,c.s+c.v*t),h=ti(o,c.lane),d=ti(o,c.from)-h,u=c.change>0?Math.min(1,Math.max(0,c.change-t)/Se.duration):0,[f,m,x]=o.connector?Hr(o,l):Ai(o,l,h+d*Nm(u)),g=c.blend>0?Math.min(1,Math.max(0,c.blend-t)/c.glide):0,p=Nm(g),_=-c.bx*ld(g)/c.glide,v=-c.bz*ld(g)/c.glide,y=-d*ld(u)/Se.duration+_*Math.sin(x)+v*Math.cos(x),w=x-Math.atan2(y,Math.max(c.v,2)),S=o.connector?.from??o,M=o.connector?S.length:l;e[n++]=c.id,e[n++]=f+c.bx*p,e[n++]=m+c.bz*p,e[n++]=w,e[n++]=S.base,e[n++]=S.reversed?S.fullLength-S.trimStart-M:S.trimStart+M}}return e}kinds(){let t=new Uint8Array(this.count),e=0;for(let n of this.lanes.values())for(let s of n)for(let r of s)t[e++]=Qb[r.kind];return t}place(t,e,n,s,r,o,a=1,c="car",l=Ci[c].minGap){if(this.byId.has(t))return!1;let h=e.map(p=>this.net.edge(p)),d=h[n];if(!d||s<0||s>d.length||c!=="bus"&&h.some(p=>p.busOnly))return!1;let u=o??this.laneOn(d,h[n+1]);if(u<0||u>=d.totalLanes||u===d.bayLane&&s<d.bayStart)return!1;let f=this.lanesOf(d)[u],m=this.slot(f,s),x=f[m-1],g=f[m];return x&&x.s-s<le(x)+l||g&&s-g.s<Ci[c].length+l||l>0&&this.crowded(d,u,s,Ci[c].length)?!1:(f.splice(m,0,this.car(t,this.t,h,n,u,s,Math.min(r,d.speed*a),a,c)),!0)}crowded(t,e,n,s){let r=s+Ci.bus.length,o=a=>{let[c,l]=Ai(t,n,ti(t,e));for(let h of this.net.junctions.get(a)??[])for(let d of this.lanes.get(h.id)?.[0]??[]){let[u,f]=Hr(h,d.s);if(Math.hypot(u-c,f-l)<s+le(d))return!0}return!1};return n<r&&o(t.from)||t.length-n<r&&o(t.to)}remove(t){let e=this.byId.get(t);if(!e)return;let n=this.lanesOf(e.route[e.idx])[e.lane];return n.splice(n.indexOf(e),1),this.byId.delete(t),this.timed.delete(e),this.count--,e}block(t,e,n,s){let r=this.net.edge(t),o=this.blockSeq++,a={id:o,edge:t,lane:e,s0:Math.max(0,Math.min(n,s)),s1:Math.min(r.length,Math.max(n,s))};return this.work.set(o,a),this.blocksOn.set(t,[...this.blocksOn.get(t)??[],a]),o}unblock(t){let e=this.work.get(t);if(!e)return;this.work.delete(t);let n=this.blocksOn.get(e.edge).filter(s=>s!==e);n.length?this.blocksOn.set(e.edge,n):this.blocksOn.delete(e.edge)}setSpeed(t,e){let n=this.net.edge(t);this.speed0.has(t)||this.speed0.set(t,n.speed),n.speed=e??this.speed0.get(t)}marks(){let t=[];for(let e of this.work.values()){let n=this.net.edge(e.edge),s=ti(n,e.lane),r=n.laneWidth/2,o=e.lane===n.totalLanes-1&&e.lane>0?r:-r,a=(h,d)=>{let[u,f,m]=Ai(n,h,d);t.push(u,f,m,n.base,n.reversed?n.fullLength-n.trimStart-h:n.trimStart+h)},c=Math.min(Vc.taper,e.s0),l=Math.max(1,Math.round(c/Vc.spacing));for(let h=0;h<l;h++)a(e.s0-c*(1-h/l),s-o+2*o*(h/l));for(let h=e.s0;h<=e.s1+.01;h+=Vc.spacing)a(h,s+o)}return Float32Array.from(t)}blockAhead(t,e,n){let s;for(let r of this.blocksOn.get(t.id)??[])r.lane===e&&r.s0>n-1&&(!s||r.s0<s.s0)&&(s=r);return s}blockedLanes(t,e,n,s){let r=0;for(let o of this.blocksOn.get(t.id)??[])o.s1+s>=e&&o.s0<=e+n&&(r|=1<<o.lane);return r}obstacle(t,e,n){let s=this.blockAhead(e,t.lane,t.s);if(!s)return;let r=s.s0-t.s;t.a=Math.min(t.a,ei(Ge(t),t.v,n,Math.max(.1,r),t.v)),t.room=Math.min(t.room,Math.max(0,r-Vc.stop))}carryOver(t){let e=l=>`${l.base}:${l.from}:${l.to}`,n=new Map;for(let l of this.net.edges.values())l.connector||n.set(e(l),l);let s=new oa(this.net);this.t=t.t,this.time=t.time,this.onStop??=t.onStop,this.events.push(...t.events);let r=0,o=0,a=0,c=[...t.byId.values()].sort((l,h)=>h.s-l.s);for(let l of c){let h=!!l.route[l.idx].connector,d=l.route.slice(l.idx+(h?1:0)).filter(w=>!w.connector),u=n.get(e(d[0]));if(!u){a++;continue}let f=d.slice(1).map(w=>n.get(e(w))),m=[u.id,...f.map(w=>w?.id??-1)],x=f.every((w,S)=>w&&w.from===(S?f[S-1]:u).to);if(!x){let w=l.route[l.route.length-1].to,S=s.closest(u.to,w);m=S?[u.id,...S]:null}if(!m){a++;continue}let g=h?l.route[l.idx].connector:void 0,p=g&&n.get(e(g.from));g&&p&&(m=[this.net.connector(p,g.srcLane,u).id,...m]);let _=g?p?0:g.dstLane:Math.min(l.lane,u.totalLanes-1);if(!this.place(l.id,m,0,g?p?Math.min(l.s,this.net.edge(m[0]).length):0:Math.min(l.s,u.length),l.v,_===u.bayLane&&l.s<u.bayStart?0:_,l.speedFactor,l.kind,0)){a++;continue}let y=this.byId.get(l.id);y.depart=l.depart,y.dist=l.dist,y.stopped=l.stopped,t.timed.has(l)&&(y.stops=this.remap(l.stops,n,e),y.next=l.next,y.dwell=l.dwell,this.timed.add(y)),x?r++:o++}for(let l of t.timetable){let h=l.route.map(u=>n.get(e(u))),d=h.every((u,f)=>u&&(!f||h[f-1].to===u.from))?h:null;if(!d&&h[0]){let u=s.closest(h[0].to,l.route[l.route.length-1].to);d=u&&[h[0],...u.map(f=>this.net.edge(f))]}d&&this.timetable.push({...l,route:d,stops:this.remap(l.stops,n,e)})}return this.nextId=Math.min(this.nextId,t.nextId),{kept:r,rerouted:o,dropped:a}}remap(t,e,n){return t.map(s=>{let r=s.edge&&e.get(n(s.edge));return{...s,edge:r,s:r?Math.max(0,Math.min(s.s,r.length-Vr.reach)):s.s}})}laneOn(t,e){let n=ji(t,e),s=this.lanesOf(t),r=0,o=-1;for(let a=0;a<t.lanes;a++){if(!(n&1<<a))continue;let c=s[a],l=c.length?c[c.length-1].s:1/0;l>o&&(o=l,r=a)}return r}car(t,e,n,s,r,o,a,c,l="car"){let h={id:t,depart:e,route:n,idx:s,lane:r,s:o,v:a,a:0,speedFactor:c,hold:!1,yield:!1,waitingFor:Ys.none,stuck:0,from:r,change:0,dist:0,stopped:0,bx:0,bz:0,blend:0,glide:1,room:1/0,signal:-1,kind:l,stops:jb,next:0,dwell:0};return this.byId.set(t,h),this.count++,h}findLeaving(){this.leaving.clear();for(let t of this.byId.values())t.change>0&&t.from!==t.lane&&this.leaver(t.route[t.idx].id,t)}leaver(t,e){let n=this.leaving.get(t);n?n.push(e):this.leaving.set(t,[e])}crossing(t,e,n){let s=this.leaving.get(t);if(!s)return!1;for(let r of s)if(!(r===n||r.change<=0||r.from!==e)&&(r.s>n.s?r.s-le(r)-n.s:n.s-le(n)-r.s)<Se.minGap)return!0;return!1}gapTo(t,e,n){let s=n.s-le(n)-e.s;if(s>=Um.near||!this.kinks(t))return s;let r=t.connector?0:ti(t,e.lane),[o,a]=Ai(t,e.s,r),[c,l]=Ai(t,n.s,r);return Math.min(s,Math.hypot(c-o,l-a)-le(n))}kinks(t){let e=this.kinked.get(t.id);if(e===void 0){let n=t.points;e=!1;for(let s=2;s<n.length&&!e;s++)e=Math.abs(Gr(Qn(n[s-1],n[s])-Qn(n[s-2],n[s-1])))>Um.kink;this.kinked.set(t.id,e)}return e}aside(t,e,n){let s=this.leaving.get(e.id);if(s){let r;for(let o of s)o!==t&&o.change>0&&o.from===t.lane&&o.s>t.s&&(!r||o.s<r.s)&&(r=o);r&&this.brakeFor(t,r,n)}if(t.change>0&&t.from!==t.lane){let r=this.lanes.get(e.id)[t.from],o=r?.[this.slot(r,t.s)-1];o&&o!==t&&this.brakeFor(t,o,n)}}brakeFor(t,e,n){t.a=Math.min(t.a,ei(Ge(t),t.v,n,e.s-le(e)-t.s,t.v-e.v))}slot(t,e){let n=0;for(;n<t.length&&t[n].s>=e;)n++;return n}spawn(){let t=new Set;for(let n=0;n<this.timetable.length&&this.timetable[n].due<=this.t;){let s=this.timetable[n],r=s.route[0],o=Ci[s.kind],a=this.laneOn(r,s.route[1]),c=this.lanesOf(r)[a],l=c[c.length-1];if(t.has(r)||this.raised(r)||this.byId.has(s.id)||l&&l.s<le(l)+o.minGap||this.arriving(r,a,o.length)){t.add(r),n++;continue}let h=this.car(s.id,this.t,s.route,0,a,0,l?Math.min(l.v,r.speed):r.speed,1,s.kind);h.stops=s.stops,c.push(h),this.timed.add(h),this.timetable.splice(n,1),this.events.push({type:"depart",id:h.id,clock:this.time})}let e=0;for(;e<this.pending.length&&this.pending[e].depart<=this.t;){let n=this.pending[e],s=n.route.map(h=>this.net.edge(h)),r=s[0],o=this.laneOn(r,s[1]),a=this.lanes.get(r.id)[o],c=a[a.length-1];if(this.raised(r)||c&&c.s<le(c)+Lm.minGap||this.arriving(r,o,Lm.length)){e++;continue}let l=n.speedFactor??1;a.push(this.car(n.id,n.depart,s,0,o,0,c?Math.min(c.v,r.speed*l):r.speed*l,l)),this.pending.splice(e,1)}}serve(){for(let t of this.timed){if(t.dwell>0){t.dwell-=this.dt,t.dwell<=1e-9&&this.leave(t);continue}this.nextStop(t)!==t.idx||t.v>Math.min(Dm,Ge(t).comfortDecel*this.dt)||t.stops[t.next].s-t.s>Vr.reach||(this.events.push({type:"stop",id:t.id,stop:t.next,clock:this.time}),t.dwell=this.onStop?this.onStop(t,t.next,this.time):t.stops[t.next].dwell,t.dwell>0||this.leave(t))}}leave(t){t.dwell=0,this.events.push({type:"leave",id:t.id,stop:t.next,clock:this.time}),t.next++}nextStop(t){for(;t.next<t.stops.length;t.next++){let e=t.stops[t.next];if(!e.edge)continue;if(t.route[t.idx]===e.edge&&t.s<=e.s+Vr.reach)return t.idx;let n=t.route.indexOf(e.edge,t.idx+1);if(n>=0)return n}return-1}halt(t){if(t.dwell>0){t.a=Math.min(t.a,0),t.room=0;return}let e=this.nextStop(t);if(e<0)return;let n=t.stops[t.next].s-t.s;for(let o=t.idx;o<e;o++)n+=t.route[o].length;let s=Ge(t),r=t.v*t.v;n>Math.max(Vr.look,r/s.comfortDecel)||(r/(2*Math.max(n-t.v*this.dt,.01))>=s.comfortDecel&&(t.a=Math.min(t.a,-Math.min(s.maxDecel,r/(2*Math.max(n,.01))))),e===t.idx&&(t.room=Math.min(t.room,Math.max(0,n))))}arriving(t,e,n){for(let s of this.net.junctions.get(t.from)??[])if(s.connector.to===t&&s.connector.dstLane===e&&this.lanes.get(s.id)?.[0]?.length)return!0;for(let s of this.net.into.get(t.from)??[])for(let r of this.lanes.get(s.id)){let o=r[0];if(o&&s.length-o.s<n+Ge(o).minGap+Ge(o).jam&&o.route[o.idx+1]===t)return!0}return!1}stopsFor(t,e){let n=e.length-t.s,s=Ge(t).comfortDecel;return!!e.signal&&od(aa(e.signal,e.id,this.t),n,t.v,s)||!!e.gate&&od(Om(e.gate,this.time),n,t.v,s)}raised(t){return!!t.landing&&Om(t.landing,this.time)==="red"}lanesOf(t){let e=this.lanes.get(t.id);return e||(e=Array.from({length:t.totalLanes},()=>[]),this.lanes.set(t.id,e),this.stats.set(t.id,{meters:0,delay:0,out:0,maxQueue:0})),e}router(){return this.routerCache??=new oa(this.net)}occupied(t){return(this.net.junctions.get(t)??[]).filter(e=>this.lanes.get(e.id)?.[0]?.length)}roomAfter(t,e,n){let{to:s,dstLane:r}=t.connector,o=this.lanesOf(s)[r].at(-1),a=o?o.s-le(o)+o.v*Ri.foresee:s.length;for(let c of e){if(c.connector.to!==s||c.connector.dstLane!==r)continue;let l=0;for(let h of this.lanes.get(c.id)[0])l+=le(h)+Ge(h).minGap;a-=l}return a>=Math.min(le(n)+Ge(n).minGap,s.length)}blocks(t,e){if(t===e)return!1;let n=this.net.foe(t,e);if(!n)return!1;let s=this.lanes.get(t.id)[0].at(-1);return!!s&&s.s-le(s)<n.outA+Ri.clearance}control(){for(let[t,e]of this.net.into){let n=[],s;for(let a of e)for(let c of this.lanes.get(a.id)){let l=c[0];if(!l||(l.yield=!1,l.waitingFor=Ys.none,l.idx===l.route.length-1)||l.next<l.stops.length&&(l.dwell>0||this.nextStop(l)===l.idx))continue;let h=a.length-l.s;if(h>Ri.lookahead||this.stopsFor(l,a))continue;let d=l.route[l.idx+1];if(!(ji(a,d)&1<<l.lane)){if(h<Math.max(Se.waitAt,l.v*Se.missAhead)&&this.reroute(l,a))this.missed++,d=l.route[l.idx+1];else if(l.stuck<Se.giveUp)continue}let u=this.net.connector(a,l.lane,d);if(s??=this.occupied(t),!this.roomAfter(u,s,l)){l.yield=!0,l.waitingFor=Ys.noRoom;continue}n.push({c:l,conn:u,eta:h/Math.max(l.v,2),committed:l.v*l.v/(2*Ri.commitDecel)>h,rank:a.priority*2+(u.connector.turn==="left"?0:1)})}if(!n.length)continue;for(let a of n){if(a.c.stuck<Ri.zipperWait)continue;let c=n.filter(l=>l!==a&&this.net.foe(a.conn,l.conn));c.length&&c.every(l=>this.net.foe(a.conn,l.conn).merge&&(l.c.v<Ri.zipperSpeed||!l.committed)&&l.c.stuck<a.c.stuck)&&(a.rank=1/0)}n.sort((a,c)=>Number(c.committed)-Number(a.committed)||c.rank-a.rank||a.eta-c.eta||a.c.id-c.c.id);let r=[],o=[];for(let a of n){if(s.some(h=>this.blocks(h,a.conn))){a.c.yield=!0,a.c.waitingFor=Ys.clearing,a.rank===1/0&&o.push(a);continue}let c=a.committed?void 0:o.find(h=>this.net.foe(a.conn,h.conn));if(c){a.c.yield=!0,a.c.waitingFor=c.c.id;continue}let l=r.find(h=>{let d=this.net.foe(a.conn,h.conn);return d&&h.eta<a.eta+(d.merge?Ri.gapMerge:Ri.gapCross)});if(l){a.c.yield=!0,a.c.waitingFor=l.c.id;continue}r.push(a)}}}laterLanes(t,e,n){let s=Math.max(Se.zone,e.speed*Se.aheadSeconds),r=(1<<e.lanes)-1;for(let o=t.idx+1;n<s&&o<t.route.length-1;o++){let a=t.route[o],c=t.route[o+1];if(a.connector)continue;let l=(1<<a.lanes)-1,h=ji(a,c)&l;if(h&&h!==l){let d=0;if(h&1){for(;h&1<<d;)d++;return{mask:(1<<Math.min(d,e.lanes))-1,dist:n}}for(let u=h;u;u&=u-1)d++;return{mask:r&~((1<<Math.max(0,e.lanes-d))-1),dist:n}}n+=a.length}}changeLanes(){this.findLeaving();for(let[t,e]of this.lanes){let n=this.net.edge(t);if(!(n.totalLanes<2))for(let s of e)for(let r of[...s]){if(r.change>0||r.s<3||r.dwell>0)continue;let o=r.route[r.idx+1],a=o?ji(n,o):(1<<n.lanes)-1;n.bayLane>=0&&r.s>=n.bayStart&&a&1<<n.bayLane&&(a=1<<n.bayLane);let c=n.length-r.s,l=Math.min(n.length,Math.max(Se.zone,n.speed*Se.zoneSeconds)),h=Math.max(Se.zone,n.speed*Se.zoneSeconds),d=this.blocksOn.has(n.id)?this.blockedLanes(n,r.s,h,le(r)):0;if(d){let _=(1<<n.totalLanes)-1&~d,v=d&1<<r.lane?this.blockAhead(n,r.lane,r.s):void 0;v&&_?(a=a&_||_,c=v.s0-r.s,l=h):a&_&&(a&=_)}if(r.next<r.stops.length&&this.nextStop(r)===r.idx)a=1,c=r.stops[r.next].s-r.s;else if(!cd(r.lane,a)){let _=this.laterLanes(r,n,c);_&&_.mask&a&&(a&=_.mask,c=_.dist,l=Math.max(Se.zone,n.speed*Se.zoneSeconds))}let f=cd(r.lane,a),m=f>0&&c<l;if(m||(r.signal=-1),!m&&(r.id+this.steps)%Se.everySteps!==0||!m&&c<Se.noWeave)continue;let x=-1,g=Se.threshold;for(let _ of[1,-1]){let v=r.lane+_;if(v<0||v>=n.totalLanes||d&1<<v||v===n.bayLane&&(r.s<n.bayStart||!(a&1<<v)))continue;let y=cd(v,a);if(c<l&&y>f||m&&y>=f)continue;let w=e[v],S=this.slot(w,r.s),M=w[S-1],b=w[S];if(M&&M.s-le(M)-r.s<Se.minGap||b&&r.s-le(r)-b.s<Se.minGap||this.crossing(t,v,r))continue;let P=n.speed*r.speedFactor,R=M?void 0:this.gapAhead(r,n,v),D=(M?ei(Ge(r),r.v,P,M.s-le(M)-r.s,r.v-M.v):ei(Ge(r),r.v,P,R.gap,R.dv))-r.a;if(n.merging&&c<Ve.zone+Ve.courtesyAhead&&(D+=v===0?-Ve.courtesy:r.lane===0?Ve.courtesy:0),b){let G=ei(Ge(b),b.v,n.speed*b.speedFactor,r.s-le(r)-b.s,b.v-r.v);if(G<-(m?Se.mandatorySafeDecel:Se.safeDecel))continue;D+=Se.politeness*(G-b.a)}m&&(D=Math.max(D,0)+Se.urge*(2-c/l)),D>g&&(g=D,x=v)}if(x<0){m&&(r.signal=r.lane+(a&(1<<r.lane)-1?-1:1));continue}r.signal=-1,s.splice(s.indexOf(r),1);let p=e[x];p.splice(this.slot(p,r.s),0,r),r.from=r.lane,r.lane=x,r.change=Se.duration,this.leaver(t,r),this.laneChanges++}}}accelerate(){for(let[t,e]of this.lanes){let n=this.net.edge(t);for(let s of e)s.forEach((r,o)=>{let a=(n.mergeInto&&n.length-r.s<=Ve.zone?Math.max(n.speed,n.mergeInto.speed):n.speed)*r.speedFactor;if(n.mergeInto&&n.length-r.s<=Ve.zone){let m=n.mergeInto.length-(n.length-r.s),x,g;for(let v of this.lanesOf(n.mergeInto)[0])if(v.s>=m)x=v;else{g=v;break}let p=x?x.s-le(x)-m:1/0,_=g?m-le(r)-g.s:1/0;x&&p<_?a=Math.max(1,Math.min(a,x.v-Ve.seek)):x&&(a=Math.max(1,Math.min(a,x.v+Ve.seek)))}let c=s[o-1],l=Math.min((r.lane===0&&n.merging?this.cooperate(r,n,a):0)||1/0,this.letIn(r,n,a)||1/0);if(c){r.hold=!1,r.room=1/0,r.a=Math.min(ei(Ge(r),r.v,a,this.gapTo(n,r,c),r.v-c.v),l),this.aside(r,n,a),this.blocksOn.has(n.id)&&this.obstacle(r,n,a),r.next<r.stops.length&&this.halt(r);return}let{gap:h,dv:d,hold:u}=this.gapAhead(r,n,r.lane);r.hold=u,r.room=u?h:h-Ge(r).jam,r.a=Math.min(ei(Ge(r),r.v,a,h,d),l);let f=n.length-r.s;if(r.idx<r.route.length-1&&f<tS.anticipate){let m=r.route[r.idx+1],x=(n.connector?m.speed:this.net.connector(n,r.lane,m).speed)*r.speedFactor;r.v>x&&(r.a=Math.min(r.a,Math.max(-Ge(r).maxDecel,(x*x-r.v*r.v)/(2*Math.max(f,1)))))}this.aside(r,n,a),this.blocksOn.has(n.id)&&this.obstacle(r,n,a),r.next<r.stops.length&&this.halt(r)})}}letIn(t,e,n){if(e.connector||t.signal>=0||t.v>Se.letInSpeed)return 0;let s=this.lanes.get(e.id),r;for(let o of[-1,1])for(let a of s[t.lane+o]??[]){if(a.s<=t.s+.5)break;a.signal===t.lane&&a.s<t.s+Se.letIn&&!(a.hold&&a.s-le(a)<t.s)&&(!r||a.s<r.s)&&(r=a)}return r?Math.max(-Se.letInDecel,ei(Ge(t),t.v,n,r.s-le(r)-t.s,t.v-r.v)):0}cooperate(t,e,n){let s=0;for(let r of this.ramps.get(e.id)??[])for(let o of this.lanesOf(r))for(let a of o){let c=r.length-a.s;if(c>Ve.zone)break;let l=e.length-c,h=c<Ve.zipperAt&&a.stuck>=Ri.zipperWait&&t.v<Ri.zipperSpeed;if(a.v<Ve.coopMinSpeed&&!h||a.waitingFor===t.id||l<=t.s+le(a)||l>t.s+Ve.coopAhead)continue;let d=Math.max(-Ve.coopDecel,ei(Ge(t),t.v,n,l-le(a)-t.s,t.v-a.v));s=s?Math.min(s,d):d}return s}rearOf(t,e){let n=this.lanesOf(t)[e].at(-1);for(let s of this.leaving.get(t.id)??[])s.change>0&&s.from===e&&(!n||s.s<n.s)&&(n=s);return n}gapAhead(t,e,n){let s=e.length-t.s;if(t.idx===t.route.length-1)return e.gate&&this.stopsFor(t,e)?{gap:s,dv:t.v,hold:!0}:{gap:1/0,dv:0,hold:!1};let r=t.route[t.idx+1];if(e.connector){let h=this.rearOf(r,e.connector.dstLane);return h?{gap:s+h.s-le(h),dv:t.v-h.v,hold:!1}:{gap:1/0,dv:0,hold:!1}}let o=!(ji(e,r)&1<<n)&&s<Se.waitAt&&t.stuck<Se.giveUp,a=o?void 0:this.net.connector(e,n,r),c=a&&this.lanesOf(a)[0].at(-1);if(this.stopsFor(t,e)||n===t.lane&&t.yield||o)return{gap:c?Math.min(s,s+c.s-le(c)):s,dv:t.v,hold:!0};if(c)return{gap:s+c.s-le(c),dv:t.v-c.v,hold:!1};let l=this.rearOf(r,a.connector.dstLane);return l?{gap:s+a.length+l.s-le(l),dv:t.v-l.v,hold:!1}:{gap:1/0,dv:0,hold:!1}}move(){let t=this.dt;for(let[e,n]of this.lanes){let s=this.net.edge(e),r=this.stats.get(e);for(let o of n){let a,c=0;for(let l of o){let h=Math.max(0,l.v+l.a*t),d=l.s+(l.v+h)/2*t;l.v=h;let u=a?a.s-le(a)-Ge(l).jam:1/0,f=l.s+l.room;d>Math.min(u,f)&&(d=Math.max(l.s,Math.min(u,f)),l.v=u<=f?Math.min(l.v,a.v):Math.min(l.v,(d-l.s)/t)),r.meters+=d-l.s,l.dist+=d-l.s,l.s=d,l.stuck=l.v<.2&&l.dwell<=0?l.stuck+t:0,l.change=Math.max(0,l.change-t),l.blend=Math.max(0,l.blend-t),l.v<Dm&&(l.stopped+=t,r.delay+=t,c++),a=l}c>r.maxQueue&&(r.maxQueue=c)}}}merge(){for(let[t,e]of this.lanes){let n=this.net.edge(t),s=n.mergeInto;if(!s)continue;let r=this.lanes.get(s.id)[0];for(let o of e)for(let a of[...o]){let c=n.length-a.s;if(c>Ve.zone)break;if(a.route[a.idx+1]?.from!==n.to)continue;let l=s.length-c;if(l<le(a))continue;let h=Ve.safeDecel+(Ve.urgentDecel-Ve.safeDecel)*(1-c/Ve.zone),d=this.slot(r,l),u=r[d-1],f=r[d],m=s.speed*a.speedFactor;if(u){let v=u.s-le(u)-l;if(v<Ve.minGap||ei(Ge(a),a.v,m,v,a.v-u.v)<-h)continue}else{let v=a.route[a.idx+1],y=this.lanesOf(v)[this.laneOn(v,a.route[a.idx+2])].at(-1);if(y&&ei(Ge(a),a.v,m,s.length-l+y.s-le(y),a.v-y.v)<-h)continue}if(f){let v=l-le(a)-f.s;if(v<Ve.minGap||ei(Ge(f),f.v,s.speed*f.speedFactor,v,f.v-a.v)<-h)continue}let[x,g]=Ai(n,a.s,ti(n,a.lane)),[p,_]=Ai(s,l,ti(s,0));Math.hypot(x-p,g-_)>Ve.maxSideways||(a.bx=x-p,a.bz=g-_,a.blend=a.glide=Math.max(Ve.blend,Math.hypot(a.bx,a.bz)/Ve.sideSpeed),o.splice(o.indexOf(a),1),r.splice(d,0,a),this.stats.get(t).out++,a.route=[...a.route.slice(0,a.idx+1),s,...a.route.slice(a.idx+1)],a.idx++,Object.assign(a,{s:l,lane:0,from:0,change:0,stuck:0,hold:!1,yield:!1,waitingFor:Ys.none}),this.merges++)}}}reroute(t,e,n,s=!1){let r=t.route[t.route.length-1].to,o=t.route[t.idx+1],a=this.router(),c,l=1/0;for(let h of this.net.out.get(e.to)??[]){if(h===o||h.base===e.base||h.busOnly&&t.kind!=="bus"||!(ji(e,h)&1<<t.lane)||n&&!this.roomAfter(this.net.connector(e,t.lane,h),n,t))continue;let d=h.to===r?[]:s?a.exit(h.to):a.path(h.to,r);if(!d)continue;let u=d.map(m=>this.net.edge(m)),f=u.reduce((m,x)=>m+a.cost(x),a.cost(h));f<l&&(l=f,c=[h,...u])}return c?(t.route=[...t.route.slice(0,t.idx+1),...c],!0):!1}detour(){for(let[t,e]of this.net.into){let n;for(let s of e)for(let r of this.lanes.get(s.id)){let o=r[0];if(!(!o||o.stuck<ad.detour||o.idx===o.route.length-1)){if(o.stuck>=ad.giveUp){this.remove(o.id),this.gaveUp++;continue}if(o.waitingFor===Ys.noRoom){if(n??=this.occupied(t),!this.reroute(o,s,n)){if(!this.reroute(o,s,n,!0))continue;this.lost++}o.stuck=0,o.waitingFor=Ys.none,this.detours++}}}}}transfer(){for(let[t,e]of this.lanes){let n=this.net.edge(t);for(let s of e)for(;s.length&&s[0].s>=n.length;){let r=s[0];if(r.hold&&!n.connector){r.s=n.length,r.v=0;break}if(r.idx===r.route.length-1){s.shift(),this.byId.delete(r.id),this.count--,this.stats.get(t).out++,this.finished.push({id:r.id,depart:r.depart,arrive:this.t+this.dt,dist:r.dist,stopped:r.stopped,origin:r.route[0].base,kind:r.kind}),this.timed.delete(r)&&this.events.push({type:"arrive",id:r.id,clock:(this.time+this.dt)%ni});continue}let o=r.route[r.idx+1],a=n.connector?o:this.net.connector(n,r.lane,o),c=n.connector?n.connector.dstLane:0,l=this.lanesOf(a)[c],h=l[l.length-1],d=r.s-n.length,u=h?h.s-le(h):1/0;if(!h&&a.connector){let f=this.lanesOf(o)[a.connector.dstLane].at(-1);f&&(u=a.length+f.s-le(f))}if(u-d<Ge(r).jam){r.s=n.length,r.v=0,this.blocked++;break}s.shift(),this.stats.get(t).out++,n.connector||(r.route.splice(r.idx+1,0,a),this.crossings?.push({id:r.id,node:n.to,from:n.id,to:o.id,lane:r.lane,t:this.t})),r.idx++,r.lane=c,r.from=c,r.change=0,r.s=d,l.push(r)}}}};function hd(i){let t=[],e=[],n=[],s=[],r=(l,h,d,u,f,m,x,g=0,p=0)=>{let _=[[l,d,f],[h,d,f],[h,d,m],[l,d,m],[l+p,u,f+p*.3],[h-p,u,f+p*.3],[h-p,u,m-p*.3],[l+p,u,m-p*.3]],v=(y,w)=>[0,1,2,0,2,3].forEach(S=>{t.push(..._[y[S]]),e.push(...w),n.push(x,x,x),s.push(g)});v([4,7,6,5],[0,1,0]),v([0,4,5,1],[0,0,-1]),v([2,6,7,3],[0,0,1]),v([1,5,6,2],[1,0,0]),v([3,7,4,0],[-1,0,0])};i(r,(l,h,d,u)=>{r(l-.05,l+.06,h,h+.28,-d,-d+u,1,1),r(l-.05,l+.06,h,h+.28,d-u,d,1,1)},(l,h,d,u)=>{r(l-.06,l+.05,h,h+.3,-d,-d+u,1,2),r(l-.06,l+.05,h,h+.3,d-u,d,1,2)});let c=new en;return c.setAttribute("position",new se(t,3)),c.setAttribute("normal",new se(e,3)),c.setAttribute("color",new se(n,3)),c.setAttribute("glow",new se(s,1)),c}var Bm=()=>hd((i,t,e)=>{i(-2.2,2.2,.25,.95,-.9,.9,1),i(-1.5,1.1,.95,1.5,-.78,.78,.13,0,.42),t(2.2,.5,.8,.4),e(-2.2,.55,.8,.4)}),km=()=>hd((i,t,e)=>{i(-3.55,1.45,.45,3.3,-1.2,1.2,1),i(-3.55,3.55,.3,.55,-1.05,1.05,.25),i(1.6,3.55,.55,1.55,-1.1,1.1,1),i(1.6,3.2,1.55,2.45,-1.05,1.05,1,0,.1),i(3.21,3.3,1.6,2.35,-.95,.95,.13),t(3.55,.7,1.05,.35),e(-3.55,.6,1.1,.3)}),zm=()=>hd((i,t,e)=>{i(-6,6,.35,3.05,-1.27,1.27,1),i(-5.6,5.4,1.35,2.45,-1.29,1.29,.13),i(5.9,6.03,.95,2.65,-1.15,1.15,.13),i(-6,6,.25,.4,-1.2,1.2,.25),t(6,.6,1.15,.4),e(-6,.7,1.15,.3)});var wn={saturationPerLane:1800,yellow:3,lostPerPhase:4,minCycle:50,maxCycle:120,minGreen:7,sameAxis:.5,arterialPriority:3,maxLink:600},ud={turn:.5,minVolume:120,product:[5e4,9e4,11e4]},Gm=(i,t)=>Math.atan2(-(t[1]-i[1]),t[0]-i[0]),bs=i=>Gm(i.points[i.points.length-2],i.points[i.points.length-1]),dd=i=>Gm(i.points[0],i.points[1]),fd=(i,t)=>Math.abs(Math.sin(i-t))<wn.sameAxis;function eS(i){let t=0;for(let e=1;e<i.points.length;e++)t+=Math.hypot(i.points[e][0]-i.points[e-1][0],i.points[e][1]-i.points[e-1][1]);return t}function nS(i){let t=Math.min(.9,i.reduce((a,c)=>a+c,0)),e=i.length*wn.lostPerPhase,s=Math.min(wn.maxCycle,Math.max(wn.minCycle,(1.5*e+5)/(1-t)))-e,r=i.reduce((a,c)=>a+Math.max(c,.01),0),o=i.map(a=>Math.max(wn.minGreen,s*Math.max(a,.01)/r));return{cycle:o.reduce((a,c)=>a+c,0)+e,greens:o}}var iS=i=>Math.atan2(Math.sin(i),Math.cos(i));function sS(i,t,e,n){let s=f=>e(f.id)/(wn.saturationPerLane*f.lanes),r={green:i,ratio:Math.max(...i.map(s))};if(i.length!==2)return[r];let[o,a]=i;if(Math.cos(bs(o)-bs(a))>-.5)return[r];let c=f=>t.filter(m=>m.base!==f.base&&iS(dd(m)-bs(f))>ud.turn).reduce((m,x)=>m+n(f.id,x.id),0),l=(f,m)=>{let x=c(f);return x>=ud.minVolume&&x*e(m.id)>=ud.product[Math.min(m.lanes,3)-1]},h=l(o,a),d=l(a,o);if(h&&d)return[{green:[o],ratio:s(o)},{green:[a],ratio:s(a)}];let u=h?o:d?a:void 0;return u?[{green:[u],ratio:c(u)/wn.saturationPerLane},r]:[r]}function Vm(i,t,e){let n=new Map,s=new Map;for(let o of i.edges)n.set(o.to,[...n.get(o.to)??[],o]),s.set(o.from,[...s.get(o.from)??[],o]);let r=[];for(let o of i.signals){let a=n.get(o.node)??[];if(!a.length)continue;let c=a.reduce((x,g)=>(g.priority??0)*1e4+t(g.id)>(x.priority??0)*1e4+t(x.id)?g:x),l=bs(c),h=s.get(o.node)??[],d=e??((x,g)=>{let _=h.filter(v=>v.base!==i.edges.find(y=>y.id===x)?.base).reduce((v,y)=>v+t(y.id),0);return _?t(x)*t(g)/_:0}),f=[a.filter(x=>fd(bs(x),l)),a.filter(x=>!fd(bs(x),l))].filter(x=>x.length).flatMap(x=>sS(x,h,t,d)),{greens:m}=nS(f.map(x=>x.ratio));r.push({node:o.node,offset:0,yellow:wn.yellow,source:"estimated",flowRatio:f.reduce((x,g)=>x+g.ratio,0),phases:f.map((x,g)=>({duration:m[g]+wn.lostPerPhase,green:x.green.map(p=>p.id)}))})}return oS(i,r),r}function Hm(i,t){let e=0;for(let n of i.phases){if(n.green.some(t))return e;e+=n.duration}return 0}function rS(i,t){let e=i.phases.reduce((r,o)=>r+o.duration,0),n=i.phases.length*wn.lostPerPhase,s=(t-n)/Math.max(1,e-n);i.phases=i.phases.map(r=>({...r,duration:(r.duration-wn.lostPerPhase)*s+wn.lostPerPhase}))}function oS(i,t){let e=new Map(t.map(a=>[a.node,a])),n=new Map(i.edges.map(a=>[a.id,a])),s=new Map;for(let a of i.edges)s.set(a.from,[...s.get(a.from)??[],a]);let r=new Map;for(let a of t)for(let c of s.get(a.node)??[]){if((c.priority??0)<wn.arterialPriority)continue;let l=c,h=0,d=0,u=new Set;for(;l&&h<wn.maxLink&&!u.has(l.id);){u.add(l.id);let f=eS(l);if(h+=f,d+=f/l.speed,e.has(l.to)&&l.to!==a.node){r.set(a.node,[...r.get(a.node)??[],{to:l.to,time:d,first:c,last:l}]);break}let m=bs(l),x=l;l=(s.get(l.to)??[]).find(g=>g.base!==x.base&&(g.priority??0)>=wn.arterialPriority&&Math.cos(dd(g)-m)>Math.cos(wn.sameAxis))}}let o=new Set;for(let a of[...t].sort((c,l)=>l.flowRatio-c.flowRatio)){if(o.has(a.node))continue;o.add(a.node);let c=a.phases.reduce((h,d)=>h+d.duration,0),l=[a];for(;l.length;){let h=l.shift();for(let d of r.get(h.node)??[]){let u=e.get(d.to);if(o.has(u.node))continue;o.add(u.node),rS(u,c);let f=dd(d.first),m=Hm(h,g=>fd(bs(n.get(g)),f)),x=Hm(u,g=>g===d.last.id);u.offset=h.offset+m+d.time-x,l.push(u)}}}}var aS=.44704,lS=52,cS=3,hS=7.3,uS=.75,dS=2.8,fS=40,pS=45,mS=.4,gS=.26,_S=/\bCrossover\b/i,Wr={name:"Casco Bay Bridge",gate:"Route 77 Sb",landing:"Route 77 Nb",warn:10,closed:420,hours:[5,13,21]},xS={Interstate:5,"Other Freeway or Expressway":5,"Other Principal Arterial":4,"Minor Arterial":3,"Major Collector":2,Local:1};function Wm(i,t,e,n,s){let r=new Uint8Array(i.n),o=new Uint8Array(i.n);for(let p=0;p<i.m;p++)r[i.to[p]]++,o[i.from[p]]++;let a=Array.from({length:i.n},()=>[]);for(let p=0;p<i.m;p++)a[i.from[p]].push(p);let c=p=>{let _=t.edges[i.edge[p]].P;return i.dir[p]>0?[_[0],_[1]]:[_[_.length-1],_[_.length-2]]},l=(p,_)=>a[i.to[p]].some(v=>{if(i.edge[v]===i.edge[p]||e?.[i.edge[v]])return!1;let[y,w]=c(v),S=Math.atan2(w[1]-y[1],w[0]-y[0])-_;return Math.cos(S)>0&&Math.abs(Math.sin(S))<gS}),h=[],d=[];for(let p=0;p<i.m;p++){let _=i.edge[p],v=t.edges[_],y=i.dir[p]>0;if(_S.test(v.n??""))continue;let w=y?v.P:v.P.slice().reverse(),S=w[w.length-1],M=w[w.length-2],b=0;for(let G=1;G<w.length;G++)b+=Math.hypot(w[G][0]-w[G-1][0],w[G][1]-w[G-1][1]);let P=!e?.[_],R=i.lanes[p],D=v.w/(P?R+1:2*(R+1))>=dS&&b>=fS&&o[i.to[p]]>=3&&!(P&&l(p,Math.atan2(M[1]-S[1],M[0]-S[0])))?Math.min(pS,b*mS):0;h.push({id:p,base:_,from:i.from[p],to:i.to[p],points:w,lanes:i.lanes[p],speed:v.sp*aS,oneway:P,width:v.w,reversed:!y,priority:(xS[v.cls??""]??1)-(/\bRamp\b/i.test(v.n??"")?1:0),...D?{bay:D}:{},...v.n?{name:v.n}:{}}),d[p]=Math.abs(Math.sin(Math.atan2(S[1]-M[1],S[0]-M[0])+uS))>Math.SQRT1_2?1:0}let u=t.signals.filter(p=>r[p]>=3).map(p=>{let _=h.filter(v=>v.to===p);return{node:p,offset:-p*hS,yellow:cS,source:"guess",phases:[1,0].map(v=>({duration:lS/2,green:_.filter(y=>d[y.id]===v).map(y=>y.id)}))}}),f=h.filter(p=>p.name===Wr.gate&&!o[p.to]).map(p=>p.id),m=h.filter(p=>p.name===Wr.landing&&!r[p.from]).map(p=>p.id),x=f.length&&m.length?[{name:Wr.name,gates:f,landings:m,warn:Wr.warn,openings:Wr.hours.map(p=>({at:p*3600,duration:Wr.closed})),source:"guess"}]:[],g={version:"0.11",nodes:t.nodes.map(([p,_],v)=>({id:v,x:p/10,z:_/10})),edges:h,signals:u,bridges:x};return n&&(g.signals=Vm(g,p=>n[p]??0,s&&((p,_)=>s.get(vS(p,_))??0))),g}function qc(i,t,e){for(let n of i.edges.values())if(!n.connector&&n.base===t&&!n.reversed===e)return n}var Yc=(i,t)=>i.reversed?i.fullLength-i.trimStart-t:t-i.trimStart,pd=(i,t)=>i.reversed?i.fullLength-i.trimStart-t:i.trimStart+t,vS=(i,t)=>i*1e5+t;var $c=class{constructor(t,e,n,s,r){this.g=t;this.zones=e;this.res=s;this.net=r;this.cum=new Float64Array(n.length);let o=0;for(let a=0;a<n.length;a++)o+=n[a],this.cum[a]=o;this.tot=o}cum;tot;route(t){let{cum:e,zones:n,res:s,g:r}=this,o=t()*this.tot,a=0,c=e.length-1;for(;a<c;){let x=a+c>>1;e[x]<o?a=x+1:c=x}let l=n.length,h=a/l|0,d=a%l;if(h===d)return null;let u=s.trees[t()*s.trees.length|0][h],f=[],m=n[d];for(;m!==n[h];){let x=u[m];if(x<0||this.net&&!this.net.edges.has(x))return null;f.push(x),m=r.from[x]}return f.reverse()}startOn(t,e){let n=0;for(let o of t)n+=this.res.t[o];let s=e()*n,r=0;for(;r<t.length-1&&(s-=this.res.t[t[r]])>0;)r++;return r}};var Zc=class{constructor(t,e){this.sim=t,this.corners=new Map;for(let n of t.net.edges.values()){let s=n.connector||n.signal?void 0:e.get(n.base*2+(n.reversed?0:1));if(s===void 0)continue;let r={duration:1,green:[]};n.signal={node:n.to,offset:0,yellow:0,cycle:1,phases:[r]},this.corners.has(n.to)||this.corners.set(n.to,{next:0,signs:[]}),this.corners.get(n.to).signs.push({e:n,all:s,phase:r,wait:new Map,ok:new Set})}}step(t){let{sim:e}=this;for(let n of this.corners.values()){let s=[];for(let r of n.signs){let o=[];for(let a of e.lanes.get(r.e.id)){let c=a[0];c&&c.idx<c.route.length-1&&r.e.length-c.s<15&&o.push(c)}for(let a of r.wait.keys())o.some(c=>c.id===a)||(r.wait.delete(a),r.ok.delete(a));for(let a of o){if(r.ok.has(a.id))continue;let c=r.e.length-a.s<4&&a.v<.5,l=c?(r.wait.get(a.id)||0)+t:0;r.wait.set(a.id,l),l>=1&&s.push({s:r,c:a,w:l})}r.first=o}s.sort((r,o)=>o.w-r.w);for(let{s:r,c:o}of s){if(r.all){if(e.t<n.next)continue;n.next=e.t+1.7}r.ok.add(o.id)}for(let r of n.signs)r.phase.green=r.first.length&&r.first.every(o=>r.ok.has(o.id))?[r.e.id]:[]}}};var Xm=["#e9ebea","#c5cacc","#8b9296","#33393d","#1f2427","#8d2f2b","#2f4f73","#4f6a58","#b9a37c","#f4f2ea"],Kc=.2,md=0,yS=["car","bus","truck"],MS=new Pt("#e9ebea"),bS=.44704,la={length:36,min:40,edge:15,cones:800},Qi=class i{constructor(t,e,n){this.net=e,this.max=n,this.info=new Map,this.scale=1,this.due=0,this.nextId=1,this.night={value:0};let s=(o,a)=>{let c=new On(o,this.material(),a);return c.frustumCulled=!1,c.castShadow=!0,c.count=0,t.add(c),c};this.mesh=s(Bm(),n),this.trucks=s(km(),Math.max(50,Math.ceil(n*md*2))),this.buses=s(zm(),200),this.live={blocks:[],limits:new Map};let r=new $i(.24,.72,10).translate(0,.36,0);this.cones=new On(r,new pe({color:"#ff5a14",roughness:.6,emissive:"#5a1400"}),la.cones),this.cones.frustumCulled=!1,this.cones.castShadow=!0,this.cones.count=0,t.add(this.cones),this.m=new ne,this.q=new Ne,this.v=new F,this.s=new F,this.up=new F(0,1,0)}rules({lights:t,stopArcs:e}){this.lights=t,this.stopAt=new Map(e)}get clock(){return this.sim?.t??0}static paint(){return new Pt(Xm[Math.random()**1.3*Xm.length|0])}static truckPaint(){return new Pt(["#f4f2ea","#f4f2ea","#e9ebea","#c5cacc","#8d2f2b","#2f4f73"][Math.random()*6|0])}material(){let t=new pe({vertexColors:!0,roughness:.45,metalness:.1}),e=this.night;return t.onBeforeCompile=n=>{n.uniforms.uN=e,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute float glow; varying float vG;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vG=glow;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying float vG; uniform float uN;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
if(vG>.5) totalEmissiveRadiance += (vG>1.5 ? vec3(1.6,.06,.04) : vec3(2.4,2.0,1.35))*(.12+uN);`)},t}get cars(){return this.sim?[...this.sim.byId.values()]:[]}setFlows(t,e,n,s){this.g=t,this.res=s;let r=this.sim;this.sim=new Wc(new Gc(Wm(t,{...this.net,signals:this.lights??this.net.signals},this.both,s.v)),Kc),this.plans=new Map;for(let o of this.sim.net.edges.values())o.signal&&this.plans.set(o.to,o.signal);if(this.signs=new Zc(this.sim,this.stopAt??new Map),this.routes=new $c(t,e,n,s,this.sim.net),this.applyLive(),r){this.edit=this.sim.carryOver(r);for(let o of this.info.keys())this.sim.byId.has(o)||this.info.delete(o)}else this.due=0,this.info.clear();this.setLevel(this.level??1,!0)}applyLive(){let{sim:t,live:e}=this;if(t){for(let n of[...t.work.keys()])t.unblock(n);for(let n of e.blocks){let s=qc(t.net,n.base,n.forward);!s||n.lane>=s.lanes-1||t.block(s.id,n.lane,Yc(s,n.S0),Yc(s,n.S1))}for(let n of t.net.edges.values())n.connector||t.setSpeed(n.id,e.limits.has(n.base)?e.limits.get(n.base)*bS:void 0)}}blocked(t,e){return this.live.blocks.filter(n=>n.base===t&&n.forward===e).length}canBlock(t,e){let n=this.sim&&qc(this.sim.net,t,e);return!!n&&n.length>=la.min&&this.blocked(t,e)<n.lanes-1}blockLane(t,e,n){if(!this.canBlock(t,e))return!1;let s=qc(this.sim.net,t,e),r=this.live.blocks.filter(l=>l.base===t&&l.forward===e),o=0;for(;r.some(l=>l.lane===o);)o++;let a,c;if(r.length)({S0:a,S1:c}=r[0]);else{let l=Math.min(la.length,s.length*.5),h=Math.min(s.length-l/2-2,Math.max(la.edge+l/2,n==null?s.length/2:Yc(s,n)));a=pd(s,h-l/2),c=pd(s,h+l/2)}return this.live.blocks.push({base:t,forward:e,lane:o,S0:a,S1:c}),this.applyLive(),!0}clearBlocks(t){this.live.blocks=this.live.blocks.filter(e=>e.base!==t),this.applyLive()}setLimit(t,e){e?this.live.limits.set(t,e):this.live.limits.delete(t),this.applyLive()}setLevel(t){this.level=t;let{g:e,res:n,sim:s}=this;if(!e)return;let r=0;for(let a=0;a<e.m;a++){let c=n.v[a]*t;r+=c*Ku(e,a,c)/3600}this.modelled=Math.round(r),this.want=Math.min(this.max,this.modelled);let o=this.want*3;for(;s.count<this.want&&o-- >0;)this.spawn(!0);for(let a of s.byId.keys()){if(s.count<=this.want)break;this.drop(a)}}spawn(t){let e=this.routes.route(Math.random);if(!e||!e.length)return;let n=t?this.routes.startOn(e,Math.random):0,s=this.sim.net.edge(e[n]),r=this.nextId++,o=md&&Math.random()<md?"truck":"car";this.sim.place(r,e,n,t?Math.random()*s.length:0,s.speed*.5,void 0,.85+Math.random()*.3,o)&&this.info.set(r,{color:o==="truck"?i.truckPaint():i.paint(),kind:o})}drop(t){this.sim.remove(t),this.info.delete(t)}join(t,e,n){let s=this.sim.net.edges.get(t);if(!s)return!1;e=Math.min(s.length,Math.max(0,e-s.trimStart));let r=[t];for(let a of this.sim.byId.values()){let c=a.route.findIndex((l,h)=>h>=a.idx&&l.id===t);if(c>=0){r=a.route.slice(c).map(l=>l.id);break}}let o=this.nextId++;return this.sim.place(o,r,0,e,1.5,0)?(this.info.set(o,{color:n,kind:"car"}),!0):!1}takeNear(t,e,n){for(let s of this.sim.lanes.get(t)||[])for(let r of s){let o=this.info.get(r.id);if(o&&o.kind==="car"&&Math.abs(r.s-e)<n)return this.drop(r.id),o.color}return null}green(t,e){let n=this.sim?.net.edges.get(t);return!n?.signal||n.to!==e||aa(n.signal,t,this.sim.t)!=="red"}signal(t,e){let n=this.sim?.net.edges.get(t);return!n?.signal||n.to!==e?2:{red:0,yellow:1,green:2}[aa(n.signal,t,this.sim.t)]}crossing(t,e){let n=this.plans?.get(t);if(!n)return!1;let s=((this.sim.t-n.offset)%n.cycle+n.cycle)%n.cycle;for(let r of n.phases){if(s<r.duration)return s<r.duration*.6&&r.green.length>0&&r.green.every(o=>Math.abs(Math.sin(this.sim.net.edge(o).headingOut+e))<.7071);s-=r.duration}return!1}step(t){let e=this.sim;if(e){for(this.due+=Math.min(t,.1);this.due>=Kc;)this.signs.step(Kc),e.step(),this.due-=Kc;for(let n of e.finished)this.info.delete(n.id);e.finished.length=0;for(let n of e.byId.values())n.stuck>75&&this.drop(n.id);for(let n=0;n<12&&e.count<this.want;n++)this.spawn(n>8)}}draw(t){let{sim:e,net:n,m:s,q:r,v:o,s:a,up:c}=this;if(!e)return;let l=this.scale=1,h=e.frame(this.due),d=e.kinds(),u=[this.mesh,this.buses,this.trucks],f=[0,0,0];for(let g of u)g.material=this.mesh.material;for(let g=0;g<h.length;g+=Xc){let p=d[g/Xc],_=this.info.get(h[g]);if(!_&&p!==1)continue;let v=u[p]||this.mesh,y=f[p]??0;if(y>=v.instanceMatrix.count)continue;let w=h[g+3],S=Ci[yS[p]||"car"].length/2;o.set(h[g+1]-Math.cos(w)*S,this.height(n.edges[h[g+4]],h[g+5])+.24,h[g+2]+Math.sin(w)*S),r.setFromAxisAngle(c,w),a.set(l,l,l),s.compose(o,r,a),v.setMatrixAt(y,s),v.setColorAt(y,_?.color||MS),f[p]=y+1}u.forEach((g,p)=>{g.count=f[p],g.instanceMatrix.needsUpdate=!0,g.instanceColor&&(g.instanceColor.needsUpdate=!0)});let m=e.work.size?e.marks():null,x=0;if(a.set(l,l,l),m)for(let g=0;g<m.length&&x<la.cones;g+=Fm)o.set(m[g],this.height(n.edges[m[g+3]],m[g+4])+.24,m[g+1]),r.setFromAxisAngle(c,m[g+2]),s.compose(o,r,a),this.cones.setMatrixAt(x++,s);(x||this.cones.count)&&(this.cones.count=x,this.cones.instanceMatrix.needsUpdate=!0)}height(t,e){let n=Math.min(t.P.length-2,e/t.L*(t.P.length-1)|0);for(;n>0&&t.S[n]>e;)n--;for(;n<t.P.length-2&&t.S[n+1]<e;)n++;let s=Math.min(1,Math.max(0,(e-t.S[n])/(t.S[n+1]-t.S[n]||1)));return t.y[n]+(t.y[n+1]-t.y[n])*s}};function Jc(i,t,e,n){let s=[];for(let r=0;r<i.length;r++){let o=i[r],a=i[(r+1)%i.length],c=n(o[t],e),l=n(a[t],e);if(c&&s.push(o),c!==l){let h=(e-o[t])/(a[t]-o[t]);s.push([o[0]+(a[0]-o[0])*h,o[1]+(a[1]-o[1])*h])}}return s}var $m=(i,t)=>i>=t,qm=(i,t)=>i<=t;function Zs(i,t,e,n,s,r=6){let o=t.map(u=>u[0]),a=t.map(u=>u[1]),c=Math.max(...o),l=Math.max(...a),h=s.x0,d=s.z0;for(let u=h+Math.floor((Math.min(...o)-h)/r)*r;u<c;u+=r){let f=Jc(Jc(t,0,u,$m),0,u+r,qm);if(f.length<3)continue;let m=1e9,x=-1e9;for(let g of f)m=Math.min(m,g[1]),x=Math.max(x,g[1]);for(let g=d+Math.floor((m-d)/r)*r;g<x;g+=r){let p=Jc(Jc(f,1,g,$m),1,g+r,qm);if(p.length<3)continue;let _=i.count;if(p.forEach(v=>i.v(v[0],s.h(v[0],v[1])+e,v[1],0,1,0,n)),p.length===4&&p.every(v=>(v[0]===u||v[0]===u+r)&&(v[1]===g||v[1]===g+r))){let v=p.map((y,w)=>[w,(y[0]>u?1:0)+(y[1]>g?2:0)]).sort((y,w)=>y[1]-w[1]).map(y=>_+y[0]);i.tri(v[0],v[2],v[1]),i.tri(v[1],v[2],v[3]);continue}bi.triangulateShape(p.map(v=>new Ot(v[0],v[1])),[]).forEach(([v,y,w])=>{let S=p[v],M=p[y],b=p[w];(M[0]-S[0])*(b[1]-S[1])-(M[1]-S[1])*(b[0]-S[0])>0?i.tri(_+v,_+w,_+y):i.tri(_+v,_+y,_+w)})}}}function Pi(i,t,e,n,s,r,o=0,a=0){let c=o,l=!0;for(let h=1;h<t.length;h++){let d=t[h-1],u=t[h],f=Math.hypot(u[0]-d[0],u[1]-d[1]);if(f<.01)continue;let m=(u[0]-d[0])/f,x=(u[1]-d[1])/f,g=(_,v)=>{let y=Math.max(1,Math.ceil((v-_)/5)),w=i.count;for(let S=0;S<=y;S++){let M=_+(v-_)*S/y;for(let b of[-1,1]){let P=d[0]+m*M-x*e/2*b,R=d[1]+x*M+m*e/2*b;i.v(P,r.h(P,R)+n,R,0,1,0,s)}if(S){let b=w+S*2;i.tri(b-2,b-1,b),i.tri(b-1,b+1,b)}}};if(!o){g(-e/2,f+e/2);continue}let p=0;for(;p<f;){let _=Math.min(f,p+c);l&&g(p,_),c-=_-p,p=_,c<=.001&&(l=!l,c=l?o:a)}}}function an(i,t,e,n,s){let r=new F(...t),o=new F(...e),a=o.clone().sub(r).normalize(),c=(Math.abs(a.y)>.9?new F(1,0,0):new F(0,1,0)).cross(a).normalize(),l=a.clone().cross(c),h=i.count;for(let d=0;d<4;d++){let u=d*1.5708+.785,f=c.clone().multiplyScalar(Math.cos(u)).addScaledVector(l,Math.sin(u));for(let m of[r,o])i.v(m.x+f.x*n,m.y+f.y*n,m.z+f.z*n,f.x,f.y,f.z,s)}for(let d=0;d<4;d++){let u=h+d*2,f=h+(d+1)%4*2;i.tri(u,u+1,f+1),i.tri(u,f+1,f)}}var on=(i,t,e,n)=>{let s=t.map(r=>i.v(...r,...e,n));i.tri(s[0],s[1],s[2]),i.tri(s[0],s[2],s[3])};function jc(i,t,e,n,s,r,o,a,c,l){let h=(d,u,f)=>[t-r*d*o/2+s*f*c/2,e+u*a/2,n+s*d*o/2+r*f*c/2];on(i,[h(-1,-1,1),h(1,-1,1),h(1,1,1),h(-1,1,1)],[s,0,r],l),on(i,[h(-1,-1,-1),h(1,-1,-1),h(1,1,-1),h(-1,1,-1)],[-s,0,-r],l);for(let d of[-1,1])on(i,[h(d,-1,-1),h(d,-1,1),h(d,1,1),h(d,1,-1)],[-r*d,0,s*d],l);on(i,[h(-1,1,-1),h(1,1,-1),h(1,1,1),h(-1,1,1)],[0,1,0],l),on(i,[h(-1,-1,-1),h(1,-1,-1),h(1,-1,1),h(-1,-1,1)],[0,-1,0],l)}var $e=Object.fromEntries(Object.entries({turf:"#2f6e40",grass:"#47793a",worn:"#8b8f58",dirt:"#97603f",clay:"#8f847a",sand:"#e2d2a4",asphalt:"#85898b",track:"#944033","court red":"#853628","court green":"#5a8a72","court blue":"#3c5e88",navy:"#1b2c4d",white:"#f6f6f0",lane:"#e9cfc6",faint:"#c5dcc4",yellow:"#ffe36b",green:"#3a6b50",net:"#dfe3e2",steel:"#dfe3e4",rise:"#aab2b5",pole:"#8f989b",lamp:"#f7f4e2",gold:"#e8c33c"}).map(([i,t])=>[i,Zt(t)]));function Ym(i,t){let e=new ye,n=new ye,s=r=>{let o=[];for(let a=0;a<r.length;a+=2)o.push([r[a]/10,r[a+1]/10]);return o};i.areas.forEach(([r,o,a])=>Zs(e,s(a),.1+o*.03,$e[r],t)),i.lines.forEach(([r,o,a])=>Pi(e,s(a),o/100,.3,$e[r],t));for(let[r,o,a]of i.goals.map(c=>[c[0],c.slice(1,-1),c[c.length-1]/100])){let c=s(o.flat()),[l,h,d]=c,u=t.h(l[0],l[1]),f=[(l[0]+h[0])/2,(l[1]+h[1])/2];if(r==="soccer"){let m=d[0]-f[0],x=d[1]-f[1],g=p=>[p[0],p[1]];for(let p of[l,h])an(n,[...g(p).slice(0,1),u,p[1]],[p[0],u+a,p[1]],.09,$e.white),an(n,[p[0],u+a,p[1]],[p[0]+m,u+.1,p[1]+x],.05,$e.white);an(n,[l[0],u+a,l[1]],[h[0],u+a,h[1]],.09,$e.white),an(n,[l[0]+m,u+.1,l[1]+x],[h[0]+m,u+.1,h[1]+x],.05,$e.white)}if(r==="football"){an(n,[f[0],u,f[1]],[f[0],u+3.05,f[1]],.12,$e.gold),an(n,[l[0],u+3.05,l[1]],[h[0],u+3.05,h[1]],.09,$e.gold);for(let m of[l,h])an(n,[m[0],u+3.05,m[1]],[m[0],u+a,m[1]],.07,$e.gold)}if(r==="hoop"){let m=h[0]-l[0],x=h[1]-l[1],g=Math.hypot(m,x),p=-x/g*.9,_=m/g*.9,v=[l[0]+m*.75,l[1]+x*.75];an(n,[l[0],u,l[1]],[l[0],u+3.2,l[1]],.08,$e.pole),an(n,[l[0],u+3.2,l[1]],[v[0],u+3.3,v[1]],.06,$e.pole);for(let y of[1,-1])on(n,[[v[0]-p*y,u+2.9,v[1]-_*y],[v[0]+p*y,u+2.9,v[1]+_*y],[v[0]+p*y,u+3.95,v[1]+_*y],[v[0]-p*y,u+3.95,v[1]-_*y]],[m/g*y,0,x/g*y],$e.white)}}for(let[r,o,a,c]of i.stands){let[l,h,d,u]=s(r),f=(v,y)=>{let w=l[0]+(u[0]-l[0])*v,S=l[1]+(u[1]-l[1])*v,M=h[0]+(d[0]-h[0])*v,b=h[1]+(d[1]-h[1])*v;return[w+(M-w)*y,S+(b-S)*y]},m=[l[0]-u[0],l[1]-u[1]],x=Math.hypot(...m),g=[m[0]/x,0,m[1]/x],p=Math.min(t.h(...l),t.h(...h),t.h(...u),t.h(...d))-.5,_=v=>o/100+(a-o)/100*v/(c-1);for(let v=0;v<c;v++){let y=v/c,w=(v+1)/c,S=_(v),M=v?_(v-1):p,b=f(y,0),P=f(y,1),R=f(w,0),L=f(w,1);on(n,[[b[0],S,b[1]],[P[0],S,P[1]],[L[0],S,L[1]],[R[0],S,R[1]]],[0,1,0],$e.steel),on(n,[[b[0],M,b[1]],[P[0],M,P[1]],[P[0],S,P[1]],[b[0],S,b[1]]],g,$e.rise);for(let[D,G]of[[b,R],[P,L]])on(n,[[D[0],p,D[1]],[G[0],p,G[1]],[G[0],S,G[1]],[D[0],S,D[1]]],[g[2],0,-g[0]],$e.rise)}on(n,[[u[0],p,u[1]],[d[0],p,d[1]],[d[0],_(c-1)+1,d[1]],[u[0],_(c-1)+1,u[1]]],[-g[0],0,-g[2]],$e.rise)}for(let[r,o]of i.fences)for(let a=3;a<o.length;a+=3){let[c,l,h,d,u,f]=o.slice(a-3,a+3).map(p=>p/10),m=Math.hypot(d-c,u-l)||1,x=t.h(c,l)-.3,g=t.h(d,u)-.3;on(n,[[c,x,l],[d,g,u],[d,g+.3+f,u],[c,x+.3+h,l]],[(u-l)/m,0,-(d-c)/m],$e[r])}for(let[r,o,a,c]of i.posts.map(l=>[l[0]/10,l[1]/10,l[2]/10,l[3]*Math.PI/180])){let l=t.h(r,o),h=Math.cos(c),d=Math.sin(c);an(n,[r,l,o],[r,l+a,o],.28,$e.pole);for(let u of[0,1,2]){let m=l+a-1.7*u,x=m-1.3,g=(p,_)=>[r+h*.5-d*2.6*p,_,o+d*.5+h*2.6*p];on(n,[g(-1,x),g(1,x),g(1,m),g(-1,m)],[h,.2,d],$e.lamp),on(n,[g(-1,x),g(1,x),g(1,m),g(-1,m)],[-h,0,-d],$e.pole)}}if(i.seats){let r=i.seats,o=new Map,a=(l,h)=>l*1e3+h,c=l=>(l/=255,l<=.04045?l/12.92:((l+.055)/1.055)**2.4);for(let[l,h,d,u]of r.rows){let f=kr(d),m=kr(u);for(let x=0;x<f.length;x++)o.set(a(l,h+x),[r.base+f[x]/12,[c(m[x*3]),c(m[x*3+1]),c(m[x*3+2])]])}o.forEach(([l,h],d)=>{let u=Math.floor(d/1e3),f=d%1e3,m=r.x+f,x=r.z+u,g=(w,S)=>{let M=0,b=0;for(let P of[w-1,w])for(let R of[S-1,S]){let L=o.get(a(P,R));L&&Math.abs(L[0]-l)<.9&&(M+=L[0],b++)}return b?M/b:l},p=[[m,g(u,f),x],[m,g(u+1,f),x+1],[m+1,g(u+1,f+1),x+1],[m+1,g(u,f+1),x]],_=new F(p[1][0]-p[0][0],p[1][1]-p[0][1],p[1][2]-p[0][2]),v=new F(p[3][0]-p[0][0],p[3][1]-p[0][1],p[3][2]-p[0][2]),y=_.cross(v).normalize();on(n,p,[y.x,y.y,y.z],h);for(let[w,S,M,b,P]of[[0,1,3,2,[1,0,0]],[0,-1,0,1,[-1,0,0]],[1,0,1,2,[0,0,1]],[-1,0,0,3,[0,0,-1]]]){let R=o.get(a(u+w,f+S));if(R&&R[0]>l-.9)continue;let L=R?R[0]:t.h(m+.5+S,x+.5+w)-.3;L<l-.05&&on(n,[[p[M][0],L,p[M][2]],[p[b][0],L,p[b][2]],p[b],p[M]],P,$e.rise)}})}return{flat:e.build(),up:n.build()}}var Ie=Object.fromEntries(Object.entries({road:"#777c7e",cobble:"#85796d",brick:"#7c5143",concrete:"#bdb9ae",tar:"#8f9293",curb:"#aaa9a3",white:"#eceae2",yellow:"#dfb33a",green:"#4f9a68",pole:"#59636a",dark:"#1d2427",post:"#8d9498",sign:"#d5dd2a",amber:"#8a5a14",back:"#9aa1a4"}).map(([i,t])=>[i,Zt(t)])),SS=[Ie.brick,Ie.concrete,Ie.tar,Ie.cobble],wS=.36,gd=.5,Xr=.42,Zm=new Pt("#ff3b2f"),_d=new Pt("#ffb020"),ES=new Pt("#2fe08a"),$r=new Pt("#2a2f31"),TS=new Pt("#f4f7f2"),Km=new Pt("#ff7a1f"),ca=i=>{let t=[];for(let e=0;e<i.length;e+=2)t.push([i[e]/10,i[e+1]/10]);return t},Xn=i=>i*Math.PI/180,ha=[[[-.1,-1.5],[.1,-1.5],[.1,.6],[-.1,.6]],[[-.4,.6],[.4,.6],[0,1.6]]],Ss=i=>[[[-.1,-1.5],[.1,-1.5],[.1,.55],[-.1,.55]],[[.1*-i,.35],[.75*i,.35],[.75*i,.55],[.1*-i,.55]],[[.75*i,0],[.75*i,.9],[1.5*i,.45]]],Jm=[[[-.5,-.9],[-.1,-.9],[-.1,-.5],[-.5,-.5]],[[.1,.1],[.5,.1],[.5,.5],[.1,.5]],[[-.35,-.6],[-.2,-.7],[.35,.25],[.2,.35]]],AS=[[[-.5,.9],[0,1.4],[0,1.65],[-.5,1.15]],[[.5,.9],[0,1.4],[0,1.65],[.5,1.15]]],RS=[Ss(-1),ha,Ss(1),[...ha,...Ss(-1)],[...ha,...Ss(1)],[...Ss(-1),...Ss(1)],[...ha,...Ss(-1),...Ss(1)],Jm,[...Jm,...AS],ha];function jm(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new ks(n);return s.colorSpace=mn,s.anisotropy=8,s}var Qm=(i,t,e)=>{i.beginPath();for(let n=0;n<8;n++)i.lineTo(e/2+Math.cos(Xn(22.5+n*45))*t,e/2+Math.sin(Xn(22.5+n*45))*t);i.closePath(),i.fill()};function tg(i,t,e){let n=new ye,s=new ye,r=new ye,o=new ye,a=e?18:9,c=new In,l=U=>new pe({vertexColors:!0,roughness:.93,...U});i.road.forEach(([U,tt])=>Zs(n,ca(tt),wS,U?Ie.cobble:Ie.road,t,a));let h=(U,tt)=>{let ct=ca(U);Zs(s,ct,gd,tt,t,a);let K=0;ct.forEach((at,wt)=>{let pt=ct[(wt+1)%ct.length];K+=at[0]*pt[1]-pt[0]*at[1]}),ct.forEach((at,wt)=>{let pt=ct[(wt+1)%ct.length];K<0&&([at,pt]=[pt,at]);let kt=Math.hypot(pt[0]-at[0],pt[1]-at[1]);if(kt<.2)return;let Lt=t.h(...at),gt=t.h(...pt);on(s,[[at[0],Lt+.2,at[1]],[pt[0],gt+.2,pt[1]],[pt[0],gt+gd,pt[1]],[at[0],Lt+gd,at[1]]],[(pt[1]-at[1])/kt,0,-(pt[0]-at[0])/kt],Ie.curb)})};i.walk.forEach(([U,tt])=>h(tt,SS[U])),i.median.forEach(U=>h(U,Ie.concrete));for(let[U,tt,ct]of i.lines){let K=ca(ct),at=tt/100;if(U===2)for(let wt of[-.12,.12])Pi(r,K.map((pt,kt)=>{let Lt=K[Math.max(0,kt-1)],gt=K[Math.min(K.length-1,kt+1)],Ft=Math.hypot(gt[0]-Lt[0],gt[1]-Lt[1])||1;return[pt[0]-(gt[1]-Lt[1])/Ft*wt,pt[1]+(gt[0]-Lt[0])/Ft*wt]}),at,Xr,Ie.yellow,t);else Pi(r,K,at,Xr,U===3||U===4?Ie.yellow:U===5?Ie.green:Ie.white,t,U===1||U===4?3:U===5?1.2:0,U===1||U===4?6:U===5?1.2:0)}for(let U of i.cross){let tt=ca(U),ct=.5;for(let K=1;K<tt.length;K++){let at=tt[K-1],wt=tt[K],pt=Math.hypot(wt[0]-at[0],wt[1]-at[1]),kt=(wt[0]-at[0])/pt,Lt=(wt[1]-at[1])/pt;for(;ct<pt-.2;ct+=1.2){let gt=at[0]+kt*ct,Ft=at[1]+Lt*ct;Pi(r,[[gt-Lt*1.2,Ft+kt*1.2],[gt+Lt*1.2,Ft-kt*1.2]],.6,Xr,Ie.white,t)}ct-=pt}}i.bars.forEach(U=>Pi(r,ca(U),.5,Xr,Ie.white,t));for(let[U,tt,ct,K]of i.arrows){let at=tt/10,wt=ct/10,pt=Math.sin(Xn(K)),kt=Math.cos(Xn(K)),Lt=t.h(at,wt)+Xr+.01;for(let gt of RS[U]){let Ft=r.count;gt.forEach(([qt,de])=>{let ce=at+qt*kt+de*pt,jt=wt+qt*pt-de*kt;r.v(ce,t.h(ce,jt)+Xr+.01,jt,0,1,0,Ie.white)});let me=(gt[1][0]-gt[0][0])*(gt[2][1]-gt[0][1])-(gt[1][1]-gt[0][1])*(gt[2][0]-gt[0][0])>0;for(let qt=2;qt<gt.length;qt++)me?r.tri(Ft,Ft+qt-1,Ft+qt):r.tri(Ft,Ft+qt,Ft+qt-1)}}let d=(U,tt,ct)=>{let K=new ue(U.build(),tt);return K.receiveShadow=!0,K.castShadow=!!ct,K.matrixAutoUpdate=!1,c.add(K),K},u=d(n,l()),f=d(s,l()),m=d(r,l({polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4})),x=new Map,g=new Set,p=[],_=U=>t.h(U[0],U[1])+.4;for(let[U,tt,ct,K,at,wt,pt,kt]of i.heads){let Lt=[U/10,tt/10],gt=[wt/10,pt/10],Ft=_(gt)+(kt?5.4:3.5);if(p.push({p:Lt,turn:Xn(ct),arc:K,node:at,y:Ft}),kt){let me=Math.round(Math.atan2(Lt[1]-gt[1],Lt[0]-gt[0])*4),qt=`${wt},${pt},${me}`,de=Math.hypot(Lt[0]-gt[0],Lt[1]-gt[1]);g.add(`${wt},${pt}`),x.get(qt)?.l>de||x.set(qt,{p:Lt,q:gt,l:de,arm:kt})}}for(let[U,tt]of i.poles){let ct=[U/10,tt/10],K=_(ct),at=g.has(`${U},${tt}`);an(o,[ct[0],K-.3,ct[1]],[ct[0],K+(at?6.6:4),ct[1]],at?.15:.09,Ie.pole)}x.forEach(({p:U,q:tt,arm:ct})=>{let K=_(tt)+6.15;an(o,[tt[0],K-(ct===1?.35:0),tt[1]],[U[0],K,U[1]],ct===1?.09:.03,Ie.pole)});for(let U of p)jc(o,U.p[0],U.y+.05,U.p[1],Math.cos(U.turn),Math.sin(U.turn),.5,1.35,.28,Ie.dark);let v=i.peds.map(([U,tt,ct,K])=>({p:[U/10,tt/10],turn:Xn(ct),node:K,y:_([U/10,tt/10])+2.5}));for(let U of v)jc(o,U.p[0],U.y,U.p[1],Math.cos(U.turn),Math.sin(U.turn),.42,.42,.24,Ie.dark);let y=[],w=new Set;for(let[U,tt,ct,K,at,wt,pt,kt,Lt]of i.flash){let gt=[tt/10,ct/10],Ft=Math.cos(Xn(K)),me=Math.sin(Xn(K)),qt=[[wt,pt],[kt,Lt]].filter(jt=>jt[0]!==void 0).map(jt=>[jt[0]/10,jt[1]/10]),de=_(qt[0]||gt),ce=qt.length?5.2:U===2?4.8:U===1?3.5:2;qt.length||an(o,[gt[0],de-.3,gt[1]],[gt[0],de+(U===2?5:3.3),gt[1]],.05,Ie.post);for(let jt of qt){let k=jt.join(),Ae=_(jt);w.has(k)||(w.add(k),an(o,[jt[0],Ae-.3,jt[1]],[jt[0],Ae+6.4,jt[1]],.12,Ie.pole)),an(o,[jt[0],Ae+6.1,jt[1]],[gt[0],de+ce+.55,gt[1]],qt.length>1?.025:.07,Ie.pole)}if(qt.length&&an(o,[gt[0],de+ce,gt[1]],[gt[0],de+ce+.57,gt[1]],.025,Ie.pole),U<2){let jt=qt.length?ce-.95:2.75,k=(Ae,fe)=>[gt[0]+Ft*.08-me*Ae,de+jt+fe,gt[1]+me*.08+Ft*Ae];on(o,[k(0,-.6),k(.6,0),k(0,.6),k(-.6,0)],[Ft,0,me],Ie.sign)}jc(o,gt[0]+Ft*.1,de+ce,gt[1]+me*.1,Ft,me,U===0?.7:.42,U===0?.16:.42,.16,Ie.dark),y.push({k:U,red:at,p:[gt[0]+Ft*.2,gt[1]+me*.2],y:de+ce,turn:Xn(K)})}for(let[U,tt]of i.stops){let ct=[U/10,tt/10],K=_(ct);an(o,[ct[0],K-.3,ct[1]],[ct[0],K+2.35,ct[1]],.04,Ie.post)}let S=d(o,l({roughness:.6,side:2}),!0),M=new ne,b=new Ne,P=new F,R=new F(1,1,1),L=new F(0,1,0),D=(U,tt,ct,K)=>{let at=new On(U,tt,ct.length);return ct.forEach((wt,pt)=>{let[kt,Lt,gt,Ft]=K(wt);b.setFromAxisAngle(L,Math.PI/2-Ft),at.setMatrixAt(pt,M.compose(P.set(kt,Lt,gt),b,R))}),at.frustumCulled=!1,c.add(at),at},G=new Mi({toneMapped:!1}),I=new Xi(.19,12),W=p.flatMap(U=>[0,1,2].map(tt=>({h:U,k:tt}))),j=D(I,G,W,({h:U,k:tt})=>[U.p[0]+Math.cos(U.turn)*.16,U.y+.45-tt*.4,U.p[1]+Math.sin(U.turn)*.16,U.turn]),A=D(new ms(.3,.3),G,v,U=>[U.p[0]+Math.cos(U.turn)*.13,U.y,U.p[1]+Math.sin(U.turn)*.13,U.turn]),V=D(new Xi(.15,12),G,y,U=>[U.p[0],U.y,U.p[1],U.turn]);W.forEach((U,tt)=>j.setColorAt(tt,$r)),v.forEach((U,tt)=>A.setColorAt(tt,Km)),y.forEach((U,tt)=>V.setColorAt(tt,$r));let z=jm(256,256,(U,tt)=>{U.fillStyle="#fff",Qm(U,128,tt),U.fillStyle="#b3171d",Qm(U,117,tt),U.fillStyle="#fff",U.font='700 84px "Highway Gothic", Overpass, Arial, sans-serif',U.textAlign="center",U.textBaseline="middle",U.fillText("STOP",tt/2,tt/2+6)}),Z=U=>[U[0]/10+Math.cos(Xn(U[2]))*.07,_([U[0]/10,U[1]/10])+2.55,U[1]/10+Math.sin(Xn(U[2]))*.07,Xn(U[2])],J=new Xi(.52,8,Xn(22.5));D(J,new pe({map:z,roughness:.6}),i.stops,Z),D(J.clone().rotateY(Math.PI).translate(0,0,-.14),new pe({color:"#9aa1a4",roughness:.5}),i.stops,Z),["","4-WAY","ALL WAY","3-WAY"].forEach((U,tt)=>{let ct=i.stops.filter(K=>K[3]===tt);!tt||!ct.length||D(new ms(.78,.3),new pe({map:jm(256,98,(K,at,wt)=>{K.fillStyle="#fff",K.fillRect(0,0,at,wt),K.fillStyle="#b3171d",K.fillRect(6,6,at-12,wt-12),K.fillStyle="#fff",K.font='700 58px "Highway Gothic", Overpass, Arial, sans-serif',K.textAlign="center",K.textBaseline="middle",K.fillText(U,at/2,wt/2+4)}),roughness:.6}),ct,K=>{let at=Z(K);return at[1]-=.72,at})});let lt=f.material,Tt=l({vertexColors:!1,color:"#d6d2c7",polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:4}),H=Tt.clone(),rt=(U,tt)=>{U.position.y=tt,U.updateMatrix()},Y,ht=0;return H.color.set("#c9ccca"),{group:c,roads:u,marks:m,sidewalks:f,heads:p,show(U,tt){let ct=/traffic|parking/.test(tt);u.material!==H&&(Y=u.material),u.material=ct?H:Y,rt(u,ct?-.16:0),rt(f,ct?-.26:0),m.visible=!ct&&U<2400,f.material=tt==="model"?lt:Tt;let K=U<1500&&!/zoning|heights|use|value/.test(tt);c.children.forEach(at=>{at!==u&&at!==m&&at!==f&&(at.visible=K)})},night(U){for(let[tt,ct,K]of[[lt,"#b98552",.09],[m.material,"#ffd9a0",.22]])tt.emissive.set(ct),tt.emissiveIntensity=U*K},update(U){if(!U.g||ht++%10)return;let tt=U.clock;p.forEach((ct,K)=>{let at=U.arcOf?.get(ct.arc),wt=at===void 0?0:U.signal(at,ct.node);for(let pt of[0,1,2])j.setColorAt(K*3+pt,pt===0&&wt===0?Zm:pt===1&&wt===1?_d:pt===2&&wt===2?ES:$r)}),v.forEach((ct,K)=>A.setColorAt(K,U.crossing(ct.node,ct.turn)?TS:Km)),y.forEach((ct,K)=>V.setColorAt(K,ct.k===2?tt%1.4<.7?ct.red?Zm:_d:$r:ct.k===0&&(tt+K*37)%90<12&&tt%.5<.25?_d:$r)),j.instanceColor.needsUpdate=A.instanceColor.needsUpdate=V.instanceColor.needsUpdate=!0}}}var qe=(i,t,e,n)=>({name:i,color:t,soft:e,test:n}),eg=[qe("Homes, lower density (RN-1 to RN-3)","#f0d66b","#f7eab0",/^RN-[123]/),qe("Homes, medium density (RN-4)","#e3ae45","#f1d9a0",/^RN-4/),qe("Homes, higher density (RN-5, RN-6)","#b97a35","#dfc09c",/^RN-[56]/),qe("Neighborhood business (B-1, B-2)","#ef9a86","#f7cfc5",/^B-[12]/),qe("Downtown business (B-3)","#c9352f","#e9aaa6",/^B-3/),qe("Mixed-use business (B-5, B-6)","#9b3f55","#d5adb8",/^B-[56]/),qe("India Street code (IS-FBC)","#d8709c","#efc6d7",/^IS/),qe("Transit-oriented (TOD)","#ef7b3c","#f8cdb2",/^TOD/),qe("Waterfront (WCZ, WPDZ, EWPZ)","#3f86b0","#b4d2e2",/^(WCZ|WPDZ|EWPZ)/),qe("Industrial (I)","#8a72ad","#cfc4de",/^I-/),qe("Open space (OS)","#6fa05a","#c3d9b8",/^OS/),qe("Site-specific agreement (C)","#8d9a9c","#d0d6d7",/^C\d/),qe("Other","#b5b8b4","#dcdedb",/.*/)],ng=[qe("Houses, 1 to 4 homes","#f0d66b","#f7eab0",/^(SINGLE|TWO|THREE|FOUR) FAMILY/),qe("Apartments and condos","#cf8f3c","#ecd2a8",/FAMILY|^CONDO|ROOMING|APARTMENT|MULTI-USE RES/),qe("Shops, offices, hotels","#c9453c","#ebb3ae",/RETAIL|OFFICE|COMMERCIAL|HOTEL|BED &|PRIVATE CLUB/),qe("Industry and storage","#8a72ad","#cfc4de",/WAREHOUSE|MANUF|WHOLESALE|INDUSTRIAL|TRANSPORT|COMMUNICATION|AUXILIARY/),qe("Public, school, church, nonprofit","#3f86b0","#b4d2e2",/GOVERN|LITERARY|RELIG|BENEV|EXEMPT/),qe("Parking lots","#5d676a","#b6bcbd",/PARKING/),qe("Vacant or land bank","#9db487","#d8e1cd",/VACANT|LAND BANK/),qe("Not recorded","#b5b8b4","#dcdedb",/.*/)],ig=(i,t={})=>e=>t[e]??=i.find(n=>n.test.test(e||"")),Qc=ig(eg),ua=ig(ng),xd={zones:eg,uses:ng},vd={weekday:[.8,.5,.4,.4,.7,1.7,3.9,6.4,7.1,5.8,5.3,5.7,6.2,6.2,6.6,7.5,8.5,9,7.2,5.4,4.2,3.4,2.4,1.5],weekend:[1.4,1,.8,.5,.5,.8,1.6,2.7,4,5.2,6,6.6,7,6.9,6.7,6.6,6.4,6.1,5.6,4.8,4,3.4,2.7,2]};var ut=i=>document.querySelector(i),$t=i=>String(i??"").replace(/[&<>"']/g,t=>"&#"+t.charCodeAt(0)+";"),Ce=i=>Math.round(i).toLocaleString("en-US"),yd=i=>"$"+Ce(i),Qe=matchMedia("(max-width: 760px)").matches,wd=matchMedia("(prefers-reduced-motion: reduce)").matches,Jr=/shot/.test(location.hash),O={hour:16.4,play:!1,weekend:!1,season:"fall",mode:"model",sel:null,changes:new Map,labels:[],view:"after",live:!wd},Kt={k:1},ts,Me,It,th,qr,Ks,Ee;var sg,Je,Xe,Ue,An,dg,$n,Ke,Te,Un,Oe,Tn,_a,ws,pa,ma,rg,Js,Ed,xa,Ts=!0,Es=!0,fg,pg,mg,je={night:{value:0},snow:{value:0},plan:{value:0},time:{value:0}};async function ga(i,t){let e=await fetch(i);if(!e.ok)throw new Error(i+" "+e.status);if(!e.body)return e.json();let n=e.body.getReader(),s=[];for(;;){let{done:r,value:o}=await n.read();if(r)break;s.push(o),ga.got=(ga.got||0)+o.length,ut("#bar").style.width=Math.min(92,ga.got/27e3)+"%",ut("#loadn").textContent=(ga.got/1e6).toFixed(1)+" MB of map data"}return JSON.parse(await new Blob(s).text())}var Md=()=>new Promise(i=>setTimeout(i));async function CS(){let i,t;if([ts,Me,It,i,th,qr,t]=await Promise.all(["city","parcels","net","roofs","fields","streets","bridges"].map(c=>ga(`data/${c}.json`))),i.buildings!==ts.buildings.length)throw new Error("roofs.json does not match city.json. Run scripts/roofs.py again.");ut("#loadn").textContent="Raising 4,592 buildings",await Md(),Ee=Mm(ts,th.terrain),sg=Sm(ts,Ee),PS(),pa=bm(ts,Me,Ee,Qe?2048:4096),pa.draw(),Un.initTexture?.(pa.tex);let e=new pe({map:pa.tex,alphaTest:.5,roughness:.95,polygonOffset:!0,polygonOffsetFactor:.6,polygonOffsetUnits:2});Yr(e,0),Ii(new ue(Ee.geo,e),0,1),Ii(new ue(Tm(ts,Ee),new pe({vertexColors:!0,roughness:.9,side:2})),0,1),Je=wm(ts,Me,Ee,i.roofs),rg=IS(),Je.mesh=Ii(new ue(Je.geo,rg),1,1),await Md(),Xe=Em(It,Ee,sg,qr.covered,t),Js=new pe({vertexColors:!0,roughness:.92});let n=new pe({vertexColors:!0,roughness:.95});Yr(n,.7),Object.assign(n,{polygonOffset:!0,polygonOffsetFactor:.35,polygonOffsetUnits:1}),Xe.walkMesh=Ii(new ue(Xe.walk,n),0,1),Xe.mesh=Ii(new ue(Xe.road,Js),0,1),Xe.markMesh=Ii(new ue(Xe.mark,new pe({vertexColors:!0,roughness:.8})),0,1),Ii(new ue(Xe.deck,new pe({vertexColors:!0,side:2})),1,1),Ii(new ue(Am(ts,Ee),new pe({vertexColors:!0,side:2})),0,1);let s=Ym(th,Ee),r=new pe({vertexColors:!0,roughness:.95});Yr(r,.5),Object.assign(r,{polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),Ii(new ue(s.flat,r),0,1),Ii(new ue(s.up,new pe({vertexColors:!0,roughness:.8,side:2})),1,1),Ks=tg(qr,{...Ee,h:(c,l)=>Xe.lift(c,l)??Ee.h(c,l)},Qe),Ks.roads.material=Js,Yr(Ks.sidewalks.material,.7),Ke.add(Ks.group),LS(),xa={g:new In},Ke.add(xa.g),kS();let o=kr(It.od),a=It.zones.length;$n=new Float64Array(a*a);for(let c=0;c<a*a;c++)$n[c]=(o[c*2]|o[c*2+1]<<8)/20;ut("#loadn").textContent="Working out where traffic goes",await Md(),Ue=new Qi(Ke,It,Qe?700:1800),Ue.rules(qr),Ue.night=je.night,Ue.mesh.material=Ue.material(),An=await NS(new Map),dg=An,Td(An),XS(),gi(O.hour),Qr(O.season),As("model"),xg(!0),ut("#bar").style.width="100%",document.body.classList.add("ready"),requestAnimationFrame(Eg),!wd&&!Jr&&DS()}var Ii=(i,t,e)=>(i.castShadow=!!t,i.receiveShadow=!!e,i.matrixAutoUpdate=!1,Ke.add(i),i);function PS(){Un=new Pc({canvas:ut("#c"),antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:Jr}),Un.setPixelRatio(Math.min(devicePixelRatio,Qe?1.6:2)),Un.shadowMap.enabled=!0,Un.shadowMap.type=Gs,Un.shadowMap.autoUpdate=!1,Un.toneMapping=qo,Ke=new Ao,Ke.fog=new To("#cfd9dc",3500,11e3),Te=new Pn(32,1,4,16e3),Oe=new Oc(Te,ut("#c")),Object.assign(Oe,{enableDamping:!0,dampingFactor:.09,maxPolarAngle:1.46,minDistance:70,maxDistance:7200,screenSpacePanning:!1,zoomToCursor:!0,zoomSpeed:1.3}),Oe.addEventListener("change",()=>{Ts=Es=!0}),Oe.addEventListener("start",()=>{En=null}),_a=new Go("#dfeaf0","#8c866f",1.3),Tn=new Xo("#fff",3),Tn.castShadow=!0,Tn.shadow.mapSize.set(Qe?2048:4096,Qe?2048:4096),Tn.shadow.bias=-4e-4,Tn.shadow.normalBias=.6,Ke.add(_a,Tn,Tn.target),ws=new ue(new ko(13e3,24,14),new Kn({side:1,depthWrite:!1,fog:!1,uniforms:{a:{value:new Pt},b:{value:new Pt},s:{value:new F},g:{value:new Pt}},vertexShader:"varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform vec3 a,b,s,g;void main(){vec3 n=normalize(d);float h=clamp(n.y*2.2,0.,1.);vec3 c=mix(a,b,pow(h,.6));c+=g*pow(max(dot(n,s),0.),18.)*.55;gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})),ws.renderOrder=-1,Ke.add(ws);let i=new pe({color:"#3f7f90",roughness:.28,metalness:.05,polygonOffset:!0,polygonOffsetFactor:3,polygonOffsetUnits:12});i.onBeforeCompile=t=>{t.uniforms.uT=je.time,t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=(modelMatrix*vec4(position,1.)).xyz;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;uniform float uT;
float wv(vec2 p){return sin(p.x*.061+uT*.5)*.5+sin(p.y*.083-uT*.42+p.x*.03)*.5+sin((p.x+p.y)*.21+uT*.9)*.28+sin((p.x*.7-p.y)*.37-uT*1.1)*.2;}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
float fd=length(vViewPosition);float am=.07/(1.+fd*.0016);vec2 e=vec2(.8,0.);float w0=wv(vW.xz);normal=normalize(normal+(viewMatrix*vec4((w0-wv(vW.xz+e.xy))*am,0.,(w0-wv(vW.xz+e.yx))*am,0.)).xyz);`)},ma=new ue(new Xi(12500,48).rotateX(-Math.PI/2),i),ma.position.y=.55,ma.receiveShadow=!0,Ke.add(ma),addEventListener("resize",bd),bd()}function bd(){let i=innerWidth,t=innerHeight;Un.setSize(i,t,!1),Te.aspect=i/t,Te.updateProjectionMatrix(),Ts=!0}function Yr(i,t){i.onBeforeCompile=e=>{e.uniforms.uS=je.snow,e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform float uS;`).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.89,.92),uS*${(1-t).toFixed(2)}*.82);`)}}function IS(){let i=new pe({vertexColors:!0,roughness:.86});return i.onBeforeCompile=t=>{Object.assign(t.uniforms,{uN:je.night,uS:je.snow,uP:je.plan}),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 wall;varying vec4 vL;varying float vUp;flat varying float vK;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vL=wall;vUp=normal.y;vK=wall.w;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vL;varying float vUp;flat varying float vK;uniform float uN,uS,uP;vec3 gE;float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}`).replace("#include <color_fragment>",`#include <color_fragment>
gE=vec3(0.);
if(vL.z>1.5){ float kind=floor(vK),seed=floor(fract(vK)*1000.)*.013; diffuseColor.rgb*=mix(.7,1.,smoothstep(-1.,5.,vL.y));
 if(kind>.5){ float fh=kind>1.5?3.7:3.1, cw=kind>2.5?2.7:kind>1.5?3.:2.5; float n=max(1.,floor((vL.z-.6)/cw)); float u=(vL.x-.3)/(vL.z-.6)*n, v=vL.y/fh; vec2 id=vec2(floor(u),floor(v)),f=vec2(fract(u),fract(v)); float ww=kind>1.5?.31:.21; if(kind>2.5&&id.y<.5)ww=.43;
  vec2 hw=vec2(ww,kind>1.5?.30:.27); if(kind>2.5&&id.y<.5)hw.y=.36; vec2 d=abs(f-vec2(.5,.54)),aa=fwidth(vec2(u,v))*.75; float far=clamp(max(aa.x,aa.y)*2.4-.25,0.,1.); float win=(1.-smoothstep(hw.x-aa.x,hw.x+aa.x,d.x))*(1.-smoothstep(hw.y-aa.y,hw.y+aa.y,d.y)); win=mix(win,hw.x*hw.y*3.2,far)*step(0.,vL.y)*step(.5,vL.z-.6)*(1.-uP*.65);
  float trim=(1.-smoothstep(hw.x+.045,hw.x+.06,d.x))*(1.-smoothstep(hw.y+.045,hw.y+.06,d.y))*(1.-far); if(kind<1.5)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.86,.82),trim*.8*(1.-uP)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.075,.11,.135),win*.86);
  float lit=step(h2(id+seed),kind>1.5?.42:.5); lit=mix(lit,.45,far); gE=mix(vec3(1.,.67,.32),vec3(1.,.86,.62),h2(id.yx+seed*3.))*lit*win*uN*1.15; } }
else if(vUp>.35) diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.88,.91,.94),uS*.92);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=gE;`)},i}function LS(){let i=ts.trees,t=i.length/4,e=[[],[]];for(let h=0;h<t;h++)e[i[h*4+2]===5?1:0].push(h);let n=(h,d,u)=>{let f=new Er(u*.7,u,d,5,1,!0).toNonIndexed();return f.translate(0,d/2,0),f},s=(h,d,u)=>{h=h.index?h.toNonIndexed():h;let f=[...h.attributes.position.array,...d.attributes.position.array],m=[...h.attributes.normal.array,...d.attributes.normal.array],x=h.attributes.position.count,g=d.attributes.position.count,p=[];for(let v=0;v<x;v++)p.push(1);for(let v=0;v<g;v++)p.push(0);let _=new en;return _.setAttribute("position",new se(f,3)),_.setAttribute("normal",new se(m,3)),_.setAttribute("leaf",new se(p,1)),_},r=()=>{let h=[],d=[],u=new F,f=new Ne,m=new F(0,1,0);for(let g=0;g<9;g++){let p=g*2.4,_=.35+.55*(g%3)/3+.1,v=.34+.16*Ji(g+3),y=new $i(.016,v,3,1,!0).toNonIndexed();y.translate(0,v/2,0),f.setFromUnitVectors(m,u.set(Math.cos(p)*Math.sin(_),Math.cos(_),Math.sin(p)*Math.sin(_))),y.applyQuaternion(f),y.translate(0,.3+.028*g,0),h.push(...y.attributes.position.array),d.push(...y.attributes.normal.array)}let x=new $i(.026,.62,4,1,!0).toNonIndexed();return x.translate(0,.62,0),h.push(...x.attributes.position.array),d.push(...x.attributes.normal.array),{P:h,N:d}},o=new Bo(.5,1),a=o.attributes.position;for(let h=0;h<a.count;h++){let d=.86+.3*Ji(Math.round(a.getX(h)*50)+Math.round(a.getY(h)*50)*7+Math.round(a.getZ(h)*50)*13);a.setXYZ(h,a.getX(h)*d,a.getY(h)*d*.95+.62,a.getZ(h)*d)}o.computeVertexNormals();for(let h=0,d=o.attributes.normal;h<d.count;h++){let u=new F(a.getX(h),a.getY(h)-.55,a.getZ(h)).normalize().lerp(new F(d.getX(h),d.getY(h),d.getZ(h)),.45).normalize();d.setXYZ(h,u.x,u.y,u.z)}let c=new $i(.3,.9,7).translate(0,.55,0),l=[s(o,n(0,.35,.035)),s(c,n(0,.2,.03))];{let h=l[0],d=r(),u=(m,x,g)=>h.setAttribute(m,new se([...h.attributes[m].array,...x],g)),f=d.P.length/3;u("position",d.P,3),u("normal",d.N,3),u("leaf",new Array(f).fill(.25),1)}je.leaf={value:1},Ed=e.map((h,d)=>{let u=new pe({roughness:1});u.onBeforeCompile=p=>{p.uniforms.uL=je.leaf,p.uniforms.uS=je.snow,p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
attribute float leaf;varying float vF;varying vec3 vP;uniform float uL;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vF=leaf;vP=position;${d?"":"if((leaf>.5&&uL<.5)||(leaf>.1&&leaf<.5&&uL>.5))transformed=vec3(0.,.1,0.);"}`),p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
varying float vF;varying vec3 vP;uniform float uL,uS;`).replace("#include <color_fragment>",`#include <color_fragment>
if(vF<.5)diffuseColor.rgb=mix(vec3(.17,.13,.10),vec3(.42,.38,.35),uS*.4);else{ diffuseColor.rgb*=.72+.5*vP.y; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.85,.89,.92),uS*${d?".55":".25"}*step(.6,vP.y)); }`)};let f=new On(l[d],u,h.length),m=new ne,x=new Ne,g=new F(0,1,0);return h.forEach((p,_)=>{let v=i[p*4]/10,y=i[p*4+1]/10,w=i[p*4+3],S=Ji(p),M=(d?5:4)+w*.34+S*2.2,b=M*(d?1:.62+S*.22);m.compose(new F(v,Ee.h(v,y)-.1,y),x.setFromAxisAngle(g,S*6.28),new F(b,M,b)),f.setMatrixAt(_,m)}),f.castShadow=!0,f.receiveShadow=!1,f.frustumCulled=!1,f.ids=h,Ke.add(f),f})}var gg={winter:[15,"#cfd3cf","#c8ccc8"],spring:[110,"#8fae5a","#a6c06a"],summer:[196,"#4f7a3a","#5f8a42"],fall:[288,"#b8632c","#d39a35"]};function gi(i){O.hour=(i+24)%24;let t=gg[O.season][0],e=.7622,n=-.4093*Math.cos(2*Math.PI*(t+10)/365),s=t>66&&t<305?1:0,r=(O.hour-s+.316-12)*Math.PI/12,o=Math.asin(Math.sin(e)*Math.sin(n)+Math.cos(e)*Math.cos(n)*Math.cos(r)),a=Math.atan2(Math.sin(r),Math.cos(r)*Math.sin(e)-Math.tan(n)*Math.cos(e)),c=new F(-Math.sin(a)*Math.cos(o),Math.sin(o),Math.cos(a)*Math.cos(o)),l=o*57.3,h=Ki.smoothstep(l,-5,9),d=Ki.smoothstep(l,-6,2)*(1-Ki.smoothstep(l,6,24)),u=(g,p,_)=>new Pt(g).lerp(new Pt(p),_);O.dir=c,l<-3&&(O.dir=new F(.45,.8,.35).normalize()),Tn.color=l<-3?new Pt("#8fb0e0"):u("#fff8ec","#ffa766",d),Tn.intensity=l<-3?.5:3.7*Ki.smoothstep(l,-3,12)+.25,_a.intensity=.62+1.5*h,_a.color=u("#31456b","#dbe8f0",h),_a.groundColor=u("#1a2130","#a8a290",h);let f=u(u("#141f33","#c9d9df",h),"#f0b98c",d*.75),m=u(u("#070d1b","#6ea3c4",h),"#6b88ab",d*.5);ws.material.uniforms.a.value=f,ws.material.uniforms.b.value=m,ws.material.uniforms.s.value=c,ws.material.uniforms.g.value=u("#000","#ffc48a",Math.max(d,h*.3)),Ke.fog.color=f.clone(),ma.material.color=u(u("#0c2030","#3f8a9e",h),"#7f989c",d*.3),je.night.value=1-Ki.smoothstep(l,-5,7),Js&&(Js.emissive.set("#c98a4a"),Js.emissiveIntensity=je.night.value*(O.mode==="traffic"?0:.13)),Ks?.night(je.night.value),Un.toneMappingExposure=1.13+je.night.value*.55,Es=Ts=!0;let x=_g();Ue&&Math.abs(x-(O.lv??-1))>.02&&(O.lv=x,Ue.setLevel(x),O.mode==="traffic"&&ya()),WS()}var nh=i=>{let t=vd[O.weekend?"weekend":"weekday"],e=Math.floor(i)%24,n=i-Math.floor(i);return t[e]*(1-n)+t[(e+1)%24]*n},_g=()=>nh(O.hour)/(.09*100);function Qr(i){O.season=i,je.snow.value=i==="winter"?1:0,je.leaf.value=i==="winter"?0:1;let[,t,e]=gg[i],n=new Pt(t),s=new Pt(e),r=new Pt,o=["#8f4a38","#a8713f","#b39549","#7a573d","#6f7d4a","#7f864f","#9a6040","#61734a"].map(a=>new Pt(a));Ed.forEach((a,c)=>{a.ids.forEach((l,h)=>{let d=Ji(l+5);c?r.set("#2f5238").lerp(new Pt("#466a45"),d):i==="fall"?r.copy(o[d*8|0]).multiplyScalar(.85+Ji(l)*.3):r.copy(n).lerp(s,d).multiplyScalar(.85+Ji(l)*.3),a.setColorAt(h,r)}),a.instanceColor.needsUpdate=!0}),document.querySelectorAll("[data-season]").forEach(a=>a.setAttribute("aria-pressed",a.dataset.season===i)),gi(O.hour)}var En=null,va={home:[[60,0,260],3350,.93,-.5],"Old Port":[[620,0,190],560,1,-.9],Downtown:[[120,0,10],720,1.02,-.35],"West End":[[-1020,0,690],720,.95,.35],"Munjoy Hill":[[1420,0,-900],820,.98,-.8],Bayside:[[250,0,-560],760,.95,2.5],Waterfront:[[330,0,620],640,1.12,-.2]};function ii([i,t,e,n],s){let r=new F(i[0],Ee.h(i[0],i[2]),i[2]),o=new F().setFromSphericalCoords(t,e,n).add(r);if(s||wd||Jr){Oe.target.copy(r),Te.position.copy(o),Oe.update(),Ts=Es=!0;return}En={t:0,a:Oe.target.clone(),b:r,p:Te.position.clone(),q:o,dur:1.5}}var xg=i=>ii(Qe?[[60,0,200],5200,.8,-.5]:va.home,i);function DS(){let[i,t,e,n]=Qe?[[60,0,200],5200,.8,-.5]:va.home;ii([i,t*1.5,e*.72,n-.5],!0),En=null,ii([i,t,e,n]),Te.position.setFromSphericalCoords(t*1.5,e*.72,n-.5).add(Oe.target),En={t:0,a:Oe.target.clone(),b:Oe.target.clone(),p:Te.position.clone(),q:new F().setFromSphericalCoords(t,e,n).add(Oe.target),dur:3}}async function NS(i,t){let e=Fc(It,i),n=await Bc(e,It.zones,$n,{iters:14,tick:t}),s=new Float64Array(It.edges.length),r=new Float64Array(It.edges.length),o=new Uint8Array(It.edges.length);for(let c=0;c<e.m;c++)s[e.edge[c]]+=n.v[c],r[e.edge[c]]+=e.cap[c],o[e.edge[c]]|=e.dir[c]>0?1:2;let a=0;return It.edges.forEach((c,l)=>a+=s[l]*c.len),{g:e,r:n,ev:s,cp:r,both:o,vht:n.vht,lost:n.lost,vmt:a/1609.34}}function Td(i){dg=i,Ue.both=i.both.map(t=>t===3?1:0),Ue.setFlows(i.g,It.zones,i.od||$n,i.r),Ue.arcOf=new Map;for(let t=0;t<i.g.m;t++)Ue.arcOf.set(i.g.edge[t]*2+(i.g.dir[t]>0?1:0),t);O.lv=-1,gi(O.hour)}var Zr=(i,t)=>Math.max(0,It.edges[i].v*.09+(t===An?0:t.ev[i]-An.ev[i]))*(t.cp[i]?1:0),Ad=()=>Kt.recalc?.(),ih=(i,t,e)=>{let n=new Map(O.changes);i.forEach(r=>{let o=It.edges[r],a=Wn(o);t==="reset"||t==="two"&&a.f&&a.b||t==="fwd"&&a.f&&!a.b?O.changes.delete(r):O.changes.set(r,t)}),O.undo=(O.undo||[]).concat([[n,O.labels.slice()]]).slice(-20),O.labels=O.labels.filter(r=>!r.ids.some(o=>i.includes(o)));let s=i.filter(r=>O.changes.has(r));s.length&&O.labels.push({ids:s,text:e}),Ad()};function US(i){let t=Je.geo.attributes.color.array;if(!i)t.set(Je.base);else for(let e of Je.list){let n=i(e);for(let s=e.start;s<e.end;s++)t[s*3]=n[0]*255,t[s*3+1]=n[1]*255,t[s*3+2]=n[2]*255}Je.geo.attributes.color.needsUpdate=!0,je.plan.value=i?1:0,Ts=Es=!0}var jr=(i,t)=>{t=Math.min(.9999,Math.max(0,t))*(i.length-1);let e=t|0,n=i[e],s=i[e+1]||n;return n.map((r,o)=>r+(s[o]-r)*(t-e))},OS=["#3f9e86","#8fb35a","#d9b92f","#dd7a2e","#ab2038"].map(Zt),FS=["#0b7f8f","#86bcc2","#8b9092","#e08fbf","#b5157a"].map(Zt),og=["#f3e7c3","#e7c27d","#d08c4a","#9c4a3c","#54233b"].map(Zt),BS=Zt("#8b9092");function ya(){let i=Xe.road.attributes.color.array;if(O.mode!=="traffic")i.set(Xe.base),O.mode==="parking"&&Kt.paintParking?.(i,Xe.nodeR);else{let t=([o,a],c)=>{for(let l=o;l<a;l++)i[l*3]=c[0]*255,i[l*3+1]=c[1]*255,i[l*3+2]=c[2]*255},e=new Map,n=O.after&&O.view==="diff",s=O.view==="before"?An:O.after||An,r=_g();It.edges.forEach((o,a)=>{let c=n?Zr(a,O.after)-Zr(a,An):0,l=n?jr(FS,.5+Math.sign(c)*Math.min(.5,Math.sqrt(Math.abs(c)/600)*.5)):s.cp[a]?jr(OS,Zr(a,s)*r/s.cp[a]/1.05):Zt("#1f2a2e");t(o.r,l);let h=n?Math.abs(c):Zr(a,s)/(s.cp[a]||1);for(let d of[o.a,o.b])e.get(d)?.[0]>=h||e.set(d,[h,l])}),Xe.nodeR.forEach((o,a)=>o&&t(o,e.get(a)?.[1]||BS))}Xe.road.attributes.color.needsUpdate=!0,Xe.markMesh.visible=O.mode!=="traffic",Js.emissiveIntensity=O.mode==="traffic"?0:je.night.value*.13,Ts=!0}function As(i){O.mode=i,Xe.road.setIndex(/traffic|parking/.test(i)?Xe.all:Xe.part),document.querySelectorAll("[data-mode]").forEach(s=>s.setAttribute("aria-pressed",s.dataset.mode===i));let t=s=>Me[s],e=Zt("#e4e3dc"),n={model:null,zoning:s=>Qc(s[10]).soft,use:s=>ua(s[3]).soft,value:s=>{let r=(s[8]+s[9])/(s[15]||1);return r?"#"+new Pt(...jr(og,Math.log2(r/15+1)/5)).lerp(new Pt("#fff"),.45).getHexString():"#dedede"},traffic:()=>"#dfe0da",parking:()=>"#dfe0da",heights:(s,r)=>Kt.lotColor?.(r)||"#dedede"}[i];pa.draw(n),US({model:null,zoning:s=>s.p<0?e:Zt(Qc(t(s.p)[10]).color),use:s=>s.p<0?e:Zt(ua(t(s.p)[3]).color),value:s=>{let r=t(s.p),o=r&&(r[8]+r[9])/(r[15]||1);return o?jr(og,Math.log2(o/15+1)/5):e},traffic:()=>Zt("#eeece4"),parking:()=>Zt("#eeece4"),heights:s=>s.p<0?e:Zt(Kt.lotColor?.(s.p)||"#dedede")}[i]),ya(),Ed.forEach(s=>s.visible=i==="model"),vg(),sh()}function vg(){let i=ut("#legend"),t=(n,s)=>`<li><i style="background:${n}"></i>${$t(s)}</li>`,e=(n,s,r)=>`<div class="grad" style="background:linear-gradient(90deg,${n})"></div><div class="ends"><span>${s}</span><span>${r}</span></div>`;i.hidden=O.mode==="model",i.classList.toggle("big",/zoning|use|heights/.test(O.mode)),i.innerHTML={model:"",parking:Kt.legend?.("parking")||"",heights:Kt.legend?.("heights")||"",zoning:`<h2>Zoning</h2><ul>${xd.zones.map(n=>t(n.color,n.name)).join("")}</ul><p>City zoning map, May 1, 2026.</p>`,use:`<h2>Land use</h2><ul>${xd.uses.map(n=>t(n.color,n.name)).join("")}</ul><p>City assessor records.</p>`,value:`<h2>Assessed value per square foot of land</h2>${e("#f3e7c3,#e7c27d,#d08c4a,#9c4a3c,#54233b","$0","$465 or more")}<p>City assessor records. Not a sale price.</p>`,traffic:O.after&&O.view==="diff"?`<h2>More or less traffic?</h2>${e("#0b7f8f,#86bcc2,#8b9092,#e08fbf,#b5157a","Less","More")}<p>Our estimate. Pink streets get busier. Teal streets get quieter. The strongest colors mean about 600 cars an hour.</p>`:`<h2>How full each street is</h2>${e("#3f9e86,#8fb35a,#d9b92f,#dd7a2e,#ab2038","Flowing","Full")}<p>State traffic figures for 2025, shaped to this hour with a typical daily pattern.</p>`}[O.mode]}function kS(){let i=(e,n,s)=>{let r=new Map;return e.forEach((o,a)=>{let c=n(o,a);for(let l=Math.floor(c[0]/s);l<=Math.floor(c[2]/s);l++)for(let h=Math.floor(c[1]/s);h<=Math.floor(c[3]/s);h++){let d=l*4096+h;(r.get(d)||r.set(d,[]).get(d)).push(a)}}),(o,a)=>r.get(Math.floor(o/s)*4096+Math.floor(a/s))||[]};pg=i(Je.list,e=>e.box,30);let t=e=>{let n=e.map(r=>r[0]),s=e.map(r=>r[1]);return[Math.min(...n),Math.min(...s),Math.max(...n),Math.max(...s)]};Me.forEach(e=>{e.R=e[0].map(mi),e.box=t(e.R.flat())}),fg=i(Me,e=>e.box,60),mg=i(It.edges,e=>{let n=t(e.P);return[n[0]-30,n[1]-30,n[2]+30,n[3]+30]},60)}var Rd=(i,t)=>{let e=-1,n=1e12;for(let s of fg(i,t))Me[s].R.some(r=>zc(r,i,t))&&Me[s][15]<n&&(e=s,n=Me[s][15]);return e};function zS(i,t,e){let n=-1,s=1e9;for(let r of mg(i,t)){let o=It.edges[r];for(let a=1;a<o.P.length;a++){let c=o.P[a-1],l=o.P[a],h=l[0]-c[0],d=l[1]-c[1],u=Math.max(0,Math.min(1,((i-c[0])*h+(t-c[1])*d)/(h*h+d*d||1))),f=Math.hypot(i-c[0]-h*u,t-c[1]-d*u)-o.w/2;f<s&&(s=f,n=r)}}return s<e?n:-1}function yg(i,t){let e=new Hs;e.setFromCamera(new Ot(i/innerWidth*2-1,1-t/innerHeight*2),Te);let n=e.ray.origin,s=e.ray.direction;if(s.y>-.01)return null;let r=Math.max(0,(70-n.y)/s.y),o=/traffic|parking/.test(O.mode);for(let a=0;a<6e3;a++,r+=.8){let c=n.x+s.x*r,l=n.y+s.y*r,h=n.z+s.z*r;if(l<-1)break;if(!o)for(let d of pg(c,h)){let u=Je.list[d];if(l<u.top&&zc(u.ring,c,h))return{kind:"lot",b:d,p:u.p}}if(l<=Math.max(.5,Ee.h(c,h))+.2){let d=zS(c,h,o?14+r*.004:1.5);if(d>=0)return{kind:"street",e:d,x:c,z:h};let u=Rd(c,h);return u>=0?{kind:"lot",b:-1,p:u}:null}}return null}var da=Zt("#c21583");function Li(i,t){if(O.sel=i,sh(),es(),t&&i){let e=i.kind==="lot"?Me[i.p].box:(()=>{let n=It.edges[i.e].P,s=n[n.length>>1];return[s[0],s[1],s[0],s[1]]})();ii([[(e[0]+e[2])/2,0,(e[1]+e[3])/2],i.kind==="lot"?330:520,.95,Oe.getAzimuthalAngle()])}}function sh(){for(let n of xa.g.children)n.geometry.dispose();xa.g.clear();let i=(n,s=1)=>{let r=n.build(),o=new ue(r,new Mi({vertexColors:!0,side:2,transparent:s<1,opacity:s,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}));o.renderOrder=3,xa.g.add(o)},t=(n,s)=>{let r=new ye,o=It.edges[n],a=o.w/2+.6;Xe.ribbon(r,o,-a,a,.62,da),i(r,s)};if(O.mode==="traffic"){let n=new ye;O.changes.forEach((s,r)=>{let o=It.edges[r],a=o.w/2;Xe.ribbon(n,o,-a-3.4,-a-1.2,.7,da),Xe.ribbon(n,o,a+1.2,a+3.4,.7,da)}),n.count&&i(n)}else O.changes.forEach((n,s)=>t(s,.55));let e=O.sel;if(e?.kind==="street"&&(O.whole?Mg(e.e):[e.e]).forEach(n=>t(n,.9)),e?.kind==="lot"){let n=(s,r,o,a)=>{let c=new ye;s.forEach((l,h)=>{let d=s[(h+1)%s.length],u=Math.hypot(d[0]-l[0],d[1]-l[1]);if(!u)return;let f=Math.max(1,Math.ceil(u/5)),m=-(d[1]-l[1])/u*o,x=(d[0]-l[0])/u*o;for(let g=0;g<f;g++){let p=[g/f,(g+1)/f].map(v=>[l[0]+(d[0]-l[0])*v,l[1]+(d[1]-l[1])*v]),_=c.count;for(let v of p)for(let y of[-1,1])c.v(v[0]+m*y,a??Ee.h(v[0],v[1])+r,v[1]+x*y,0,1,0,da);c.tri(_,_+1,_+2),c.tri(_+1,_+3,_+2)}}),i(c)};if(e.p>=0&&Me[e.p].R.forEach(s=>n(s,.7,.55)),e.b>=0){let s=Je.list[e.b],r=new ye,o=Je.geo.attributes.position,a=Je.geo.index,c=new Map,l=h=>(c.has(h)||c.set(h,r.v(o.getX(h),o.getY(h),o.getZ(h),0,1,0,da)),c.get(h));for(let h=s.tris[0];h<s.tris[1];h+=3)r.tri(l(a.getX(h)),l(a.getX(h+1)),l(a.getX(h+2)));i(r,.42)}}Ts=!0}var Mg=i=>{let t=It.edges[i].n,e=[];return It.edges.forEach((n,s)=>n.n===t&&e.push(s)),e},ag={m:["Measured","ok"],e:["State estimate",""],o:["Our estimate","est"],c:["City record","ok"],p:["Published","ok"],g:["Rough guess","est"]},HS=i=>`<b class="tag ${ag[i][1]}">${ag[i][0]}</b>`,Kr=(i,t)=>`<h3>${i}${t?`<span>${t}</span>`:""}</h3>`,we=(i,t,e,n)=>t===""||t==null?`<div><dt>${i}</dt><dd class="none">Not in the city's data</dd></div>`:`<div><dt>${i}</dt><dd>${t}${e&&e!=="c"&&e!=="s"?" "+HS(e):""}${n?`<small>${n}</small>`:""}</dd></div>`,lg=[["p","Published height"],["o","From the assessor's floor count"],["o","From the number of homes"],["g","Typical for this kind of building"],["o","From assessed building value"],["m","From a 2020 laser scan"]],Sd=i=>i?i[0]+i.slice(1).toLowerCase().replace(/ w- adu/," with small second unit"):"";function es(){GS(),Kt.card?.(O.sel)}function GS(){let i=ut("#info"),t=O.sel;if(i.hidden=!t,document.body.classList.toggle("picked",!!t),!t)return;let e=(n,s)=>`<header><div><h2>${$t(n)}</h2><p>${s}</p></div><button class="x" id="close" aria-label="Close details"><svg viewBox="0 0 20 20"><path d="M5 5l10 10M15 5L5 15"/></svg></button></header>`;if(t.kind==="lot"){let n=Je.list[t.b],s=Me[t.p],r=n&&`<section>${Kr("Building","City records unless marked")}<dl>${we("Height",Ce(n.h*3.2808)+" ft",lg[n.method][0],n.method?lg[n.method][1]:"")}${n.floors?we("Floors",n.floors,n.method===5?"o":n.method<2?n.method?"c":"p":"o"):""}${we("Footprint",Ce(VS(n.ring)*10.764)+" sq ft","c")}${s?we("Built",s[7]||"","c"):""}</dl></section>`;if(!s)i.innerHTML=e("Building","No matching tax lot")+r;else{let o=Qc(s[10]),a=s[8]+s[9];i.innerHTML=e(s[13]||s[2]||"Lot without an address",$t(s[13]?s[2]:Sd(s[3])))+`<section>${Kr("Lot","City records")}<dl>${we("Current use",$t(Sd(s[3])),"c")}${we("Lot size",s[4]?Ce(s[4])+" sq ft":Ce(s[15])+" sq ft",s[4]?"c":"o")}${we("Homes",s[5]||"","c")}${we("Assessed value",a?yd(a):"","c",a?`Land ${yd(s[8])}, building ${yd(s[9])}`:"")}${we("City lot number",$t(s[1]),"")}</dl></section>${r||""}<section>${Kr("Rules that apply here","City maps")}<dl>${we("Zone",`<i class="dot" style="background:${o.color}"></i>${$t(s[10])} <small>${$t(o.name)}</small>`,"c")}${we("Extra rules",$t(s[11].split(";").filter(Boolean).join(", "))||"None mapped","c")}${we("Historic district",s[12]?$t(s[12]):"No","c")}</dl><div id="rules"></div></section>`}}else{let n=It.edges[t.e],s=Wn(n,O.changes.get(t.e)),r=O.after||An,o=Zr(t.e,An)*Kt.k,a=Zr(t.e,r)*Kt.k,c=O.changes.has(t.e),l=Mg(t.e),h=Wn(n),d=n.P,u=d[d.length-1][0]-d[0][0],f=d[d.length-1][1]-d[0][1],m=(v,y)=>["east","southeast","south","southwest","west","northwest","north","northeast"][Math.round(Math.atan2(y,v)/Math.PI*4+8)%8],x=m(u,f),g=m(-u,-f),p=!s.f&&!s.b?"Closed":s.f&&s.b?"Two-way":"One-way "+(s.f?x:g),_=(v,y,w)=>`<button data-set="${v}" aria-pressed="${w}">${y}</button>`;i.innerHTML=e(n.n,n.cls==="Local"?"Local street":$t({"Major Collector":"Busy connecting street","Minor Arterial":"Main street","Other Principal Arterial":"Main road",Interstate:"Interstate highway"}[n.cls]||n.cls))+`<section><h3>Change this street</h3><label class="check"><input type="checkbox" id="whole" ${O.whole?"checked":""}> All of ${$t(n.n)}</label><div class="opts${c?" ch":""}">${_("two","Two-way",!!(s.f&&s.b))}${_("fwd","One-way "+x,!!(s.f&&!s.b))}${_("rev","One-way "+g,!!(!s.f&&s.b))}${_("closed","Closed",!s.f&&!s.b)}</div>${c?'<button class="link" data-set="reset">Put it back to how it is today</button>':""}</section><section><h3>Traffic</h3><dl>${we("Cars per day",Ce(n.v),n.m?"m":"e",`2025 figure${n.lc?`, last counted in ${n.lc}`:", no count on record"}`)}${we(Kt.now?.[0]||"Busiest hour",Ce(o),"o",Kt.now?.[1]||"9% of the day, a common planning rule")}${O.after?we(Kt.now?.[2]||"With your changes",`${Ce(a)}<small class="chg">${Kt.delta?.(o,a)||""}</small>`,"o"):""}</dl></section><section>${Kr("Street","State records unless marked")}<dl>${we("Direction",p)}${we("Lanes",s.f+s.b||"0")}${we("Speed limit",n.sp+" mph",n.spm?"c":"g",n.spm?"":"No posted limit in the data")}${we("Can carry",r.cp[t.e]?Ce(r.cp[t.e])+" cars an hour":"0")}</dl></section>`,ut("#whole").onchange=v=>{O.whole=v.target.checked,sh()},i.querySelectorAll("[data-set]").forEach(v=>v.onclick=()=>{let y=v.dataset.set,w=O.whole?l:[t.e],S=y;if(O.whole&&(y==="fwd"||y==="rev")){let M=y==="fwd"?[u,f]:[-u,-f],b=new Map(O.changes);O.undo=(O.undo||[]).concat([[b,O.labels.slice()]]),w.forEach(P=>{let R=It.edges[P].P,L=R[0],D=R[R.length-1],G=(D[0]-L[0])*M[0]+(D[1]-L[1])*M[1]>=0?"fwd":"rev",I=Wn(It.edges[P]);(G==="fwd"?I.f&&!I.b:!I.f&&I.b)?O.changes.delete(P):O.changes.set(P,G)}),O.labels=O.labels.filter(P=>!P.ids.some(R=>w.includes(R))),O.labels.push({ids:w,text:`${n.n} one-way ${y==="fwd"?x:g}`}),Ad();return}ih(w,S,`${n.n} ${y==="two"?"two-way":y==="closed"?"closed":"one-way "+(y==="fwd"?x:g)}${O.whole||l.length===1?"":" (one block)"}`)})}ut("#close").onclick=()=>Li(null)}var VS=i=>Math.abs(i.reduce((t,e,n)=>{let s=i[(n+1)%i.length];return t+e[0]*s[1]-s[0]*e[1]},0)/2),bg=()=>Kt.panel?.();function Sg(){O.want&&O.after&&(O.view=O.want,O.want=null,bg()),O.mode==="traffic"&&ya(),vg(),sh(),O.sel?.kind==="street"&&es(),Kt.changed?.(),ut("#undo").hidden=!O.undo?.length}function WS(){let i=Math.floor(O.hour),t=Math.floor((O.hour-i)*60/5)*5;ut("#clock").textContent=`${i%12||12}:${String(t).padStart(2,"0")} ${i<12?"AM":"PM"}`;let e=ut("#time");(document.activeElement!==e||O.play)&&(e.value=O.hour),e.setAttribute("aria-valuetext",ut("#clock").textContent),Ue&&(ut("#carn").textContent=`${Ce(Ue.modelled)} cars moving`);let n=O.hour/24*100;ut("#nowline").setAttribute("x1",n),ut("#nowline").setAttribute("x2",n)}function cg(){let i=vd[O.weekend?"weekend":"weekday"];ut("#prof").setAttribute("d","M0 30 "+Array.from({length:49},(t,e)=>{let n=e/2;return`L${(n/24*100).toFixed(1)} ${(30-nh(n%24)/9*26).toFixed(1)}`}).join(" ")+" L100 30Z")}function XS(){document.querySelectorAll("[data-mode]").forEach(h=>h.onclick=()=>As(h.dataset.mode)),document.querySelectorAll("[data-season]").forEach(h=>h.onclick=()=>Qr(h.dataset.season)),ut("#time").oninput=h=>gi(+h.target.value),ut("#wk").onchange=h=>{O.weekend=h.target.value==="weekend",cg(),O.lv=-1,gi(O.hour)},ut("#play").onclick=()=>{O.play=!O.play,ut("#play").setAttribute("aria-pressed",O.play),ut("#play").setAttribute("aria-label",O.play?"Pause the day":"Play the day")},ut("#undo").onclick=()=>{let h=O.undo.pop();h&&(O.changes=h[0],O.labels=h[1],Ad())},ut("#homeb").onclick=()=>xg();for(let[h,d]of[["#zin",.62],["#zout",1.6]])ut(h).onclick=()=>{let u=Te.position.clone().sub(Oe.target),f=Math.min(7e3,Math.max(80,u.length()*d));En={t:0,a:Oe.target.clone(),b:Oe.target.clone(),p:Te.position.clone(),q:u.setLength(f).add(Oe.target),dur:.4}};ut("#place").onchange=h=>{va[h.target.value]&&ii(va[h.target.value]),h.target.value=""};let i=ut("#about");ut("#aboutb").onclick=()=>i.showModal(),ut("#aboutx").onclick=()=>i.close(),i.onclick=h=>h.target===i&&i.close(),ut("#fit").textContent=`The model's busiest-hour flows explain ${Math.round(It.fit.measured.r2*100)}% of the variation in ${It.fit.measured.n} measured street directions, with a typical error of ${Math.round(It.fit.measured.rmse)}%. It was tuned to those same counts, so this shows fit, not proof that it predicts the future.`,Qe&&(ut("#plan").classList.remove("open"),ut("#planb").setAttribute("aria-expanded",!1));let t=ut("#c"),e=null;t.addEventListener("pointerdown",h=>e=[h.clientX,h.clientY,performance.now()]),t.addEventListener("pointerup",h=>{e&&Math.hypot(h.clientX-e[0],h.clientY-e[1])<6&&performance.now()-e[2]<600&&h.button===0&&Li(yg(h.clientX,h.clientY)),e=null}),addEventListener("keydown",h=>{h.key==="Escape"&&!i.open&&(ut("#hits").hidden=!0,Li(null))});let n=[...new Set(It.edges.map(h=>h.n))].filter(h=>!/Rd Inv|Rinv|Ramp|Unnamed|^Cut|Crossover/.test(h)),s=ut("#q"),r=ut("#hits"),o=[],a=-1,c=()=>{r.innerHTML=o.map((h,d)=>`<li role="option" id="h${d}" aria-selected="${d===a}">${$t(h.t)}<span>${$t(h.s)}</span></li>`).join("")||'<li class="none">Nothing on the peninsula matches. Try a street name.</li>',r.hidden=!1,s.setAttribute("aria-expanded",!0),s.setAttribute("aria-activedescendant",a>=0?"h"+a:"")},l=h=>{r.hidden=!0,s.setAttribute("aria-expanded",!1),s.value=h.t,s.blur(),h.at?(Li(null),ii([h.at,330,.95,Oe.getAzimuthalAngle()])):Li(h.sel,!0)};s.oninput=()=>{let h=s.value.trim().toLowerCase();if(a=-1,h.length<2){r.hidden=!0;return}let d=n.filter(f=>f.toLowerCase().includes(h)).slice(0,4).map(f=>({t:f,s:"Street",sel:{kind:"street",e:It.edges.reduce((m,x,g)=>x.n===f&&(m<0||x.v>It.edges[m].v)?g:m,-1)}})),u=[];for(let f=0;f<Me.length&&u.length<6;f++){let m=Me[f];(m[2].toLowerCase().startsWith(h)||m[13].toLowerCase().includes(h))&&u.push({t:m[13]||m[2],s:m[13]?m[2]:Sd(m[3]),sel:{kind:"lot",p:f,b:Je.list.filter(x=>x.p===f).sort((x,g)=>g.top-x.top)[0]?.i??-1}})}o=th.places.filter(f=>f[0].toLowerCase().includes(h)).slice(0,3).map(f=>({t:f[0],s:f[1],at:[f[2],0,f[3]]})).concat(d,u).slice(0,8),c()},s.onkeydown=h=>{r.hidden||((h.key==="ArrowDown"||h.key==="ArrowUp")&&(h.preventDefault(),a=(a+(h.key==="ArrowDown"?1:-1)+o.length)%o.length,c()),h.key==="Enter"&&o.length&&l(o[Math.max(0,a)]))},r.onpointerdown=h=>{let d=h.target.closest("[role=option]");d&&(h.preventDefault(),l(o[+d.id.slice(1)]))},s.onblur=()=>setTimeout(()=>r.hidden=!0,150),cg(),bg()}var hg=0,ug=0,fa=0;function wg(i){if(En){En.t=Math.min(1,En.t+i/En.dur);let n=1-(1-En.t)**4;Oe.target.lerpVectors(En.a,En.b,n),Te.position.lerpVectors(En.p,En.q,n),Es=!0,En.t>=1&&(En=null)}Oe.update();let t=Te.position.distanceTo(Oe.target);Te.near=Math.max(2,t*.03),Te.far=t+14e3,Te.updateProjectionMatrix(),Ke.fog.near=t+2200,Ke.fog.far=t+9500,ws.position.copy(Te.position);let e=Ee.h(Te.position.x,Te.position.z)+6;if(Te.position.y<e&&(Te.position.y=e),O.play&&gi(O.hour+i*.4),O.live&&(je.time.value+=i,Ue.step(i)),Ue.draw(t),Kt.frame?.(i,t),Ks.show(t,O.mode),Ks.update(Ue),Xe.markMesh.visible=O.mode!=="traffic"&&t<2200,Es&&(ug+=i)>.06||Jr){ug=0,Es=!1;let n=Math.min(2900,Math.max(130,t*.62)),s=Oe.target,r=Tn.shadow.camera,o=n*2/Tn.shadow.mapSize.x;r.left=r.bottom=-n,r.right=r.top=n,r.near=10,r.far=9e3,r.updateProjectionMatrix(),Tn.target.position.set(Math.round(s.x/o)*o,0,Math.round(s.z/o)*o),Tn.position.copy(Tn.target.position).addScaledVector(O.dir,4200),Tn.target.updateMatrixWorld(),Tn.updateMatrixWorld(),Un.shadowMap.needsUpdate=!0}else t<700&&!O.lite&&(Un.shadowMap.needsUpdate=!0);Un.render(Ke,Te)}function Eg(i){let t=Math.min(.1,(i-hg)/1e3||.016);hg=i,!Jr&&!document.hidden&&(wg(t),fa=t>.045?fa+1:Math.max(0,fa-.5),fa>50&&Un.getPixelRatio()>.9&&(Un.setPixelRatio(Math.max(.85,Un.getPixelRatio()*.78)),bd(),fa=0,O.lite=!0)),Jr||requestAnimationFrame(Eg)}window.twin={S:O,goTo:ii,PLACES:va,setMode:As,setTime:gi,setSeason:Qr,select:Li,pick:yg,frame:wg,step:(i,t=.1)=>{for(let e=0;e<i;e++)Ue.step(t)},get cars(){return Ue},get net(){return It},get parcels(){return Me},get B(){return Je},change:ih,hooks:Kt,get after(){return O.after},get base(){return An}};var to=CS().catch(i=>{console.error(i),ut("#load").innerHTML=`<h1>The city didn't load</h1><p>${/WebGL/i.test(i.message)?"This browser has 3D graphics turned off. Try Chrome or Safari on a computer.":"Some map data didn't arrive. Check your connection and reload the page."}</p>`}),Tg=()=>{Ts=Es=!0},Ag=i=>{An=i};var Nd={};Th(Nd,{afterParking:()=>Ma,byEdge:()=>ns,clamp:()=>ba,closed:()=>Di,fullAt:()=>rh,groups:()=>eo,hash:()=>no,load:()=>Qs,parkLine:()=>Ld,parked:()=>kn,parkingFrame:()=>Id,parkingLegend:()=>Dd,settle:()=>Sa,spots:()=>_i,streetParking:()=>wa,tally:()=>oh});var Qs=i=>fetch("data/"+i).then(t=>{if(!t.ok)throw Error(i+" "+t.status);return t.json()}),ba=(i,t,e)=>Math.min(e,Math.max(t,i)),no=i=>{let t=Math.sin(i*127.1+311.7)*43758.5453;return t-Math.floor(t)},$S=await Qs("parking.json");await to;var qS={d:[.34,.28,.24,.22,.22,.25,.34,.5,.68,.8,.86,.89,.92,.91,.88,.86,.85,.86,.89,.88,.8,.68,.54,.42],b:[.5,.48,.47,.47,.47,.48,.5,.56,.64,.7,.74,.77,.8,.78,.75,.74,.75,.78,.8,.78,.72,.64,.57,.52],r:[.9,.91,.92,.92,.91,.88,.82,.72,.62,.57,.55,.54,.55,.55,.56,.6,.67,.74,.79,.82,.85,.87,.89,.9]},rh=(i,t)=>{t=(t+24)%24;let e=qS[i],n=t|0,s=e[n]+(e[(n+1)%24]-e[n])*(t-n);return O.weekend?ba(i==="d"?s*(t>9&&t<17?.9:1.04):s*1.03,0,.97):s},_i=[],ns=new Map;for(let[i,t,e,n,s,r]of $S){let o=It.edges[i],a={e:i,side:t,type:e,area:n,limit:s,spots:[]},c=qr.curb[`${i},${t}`]||[];for(let[l,h]of r.entries()){if(c[l]===0)continue;let d=1;for(;d<o.S.length-1&&o.S[d]<h;)d++;let u=o.P[d-1],f=o.P[d],m=o.S[d]-o.S[d-1]||1,x=(h-o.S[d-1])/m,g=(f[0]-u[0])/m,p=(f[1]-u[1])/m,_=c[l]>0?c[l]/10-1.1:o.w/2-1.15,v=t*_,y=!(o.lf&&o.lb),w=y?!!o.lf:t>0,S={i:_i.length,g:a,s:h,far:_,car:null,move:null,rank:no(_i.length+9),x:u[0]+g*m*x-p*v,z:u[1]+p*m*x+g*v,y:o.y[d-1]+(o.y[d]-o.y[d-1])*x+.22,turn:Math.atan2(-p,g)+(w?0:Math.PI),nx:p*t,nz:-g*t,fx:w?g:-g,fz:w?p:-p};_i.push(S),a.spots.push(S)}a.spots.length&&(ns.get(i)||ns.set(i,[]).get(i)).push(a)}var eo=[...ns.values()].flat(),kn=(()=>{let i=new ye,t=(n,s,r,o,a,c,l=0)=>{let h=[[n,r,-a],[s,r,-a],[s,r,a],[n,r,a],[n+l,o,-a+l*.3],[s-l,o,-a+l*.3],[s-l,o,a-l*.3],[n+l,o,a-l*.3]];for(let[d,u]of[[[4,7,6,5],[0,1,0]],[[0,4,5,1],[0,0,-1]],[[2,6,7,3],[0,0,1]],[[1,5,6,2],[1,0,0]],[[3,7,4,0],[-1,0,0]]]){let f=d.map(m=>i.v(...h[m],...u,[c,c,c]));i.tri(f[0],f[1],f[2]),i.tri(f[0],f[2],f[3])}};t(-2.2,2.2,.25,.95,.9,1),t(-1.5,1.1,.95,1.5,.78,.13,.42);let e=new On(i.build(),new pe({vertexColors:!0,roughness:.45,metalness:.1}),_i.length);return e.frustumCulled=!1,e.receiveShadow=!0,e.castShadow=!Qe,Ke.add(e),e})(),Rg=new ne,Cg=new Ne,Pg=new F,Ig=new F,YS=new F(0,1,0),kg=new ne().makeScale(0,0,0),zg=new Pt("#fff");function Pd(i,t=0){if(!i.car){kn.setMatrixAt(i.i,kg);return}let e=It.edges[i.g.e],n=i.far-(e.lf&&e.lb?1.55:0),s=i.move?.dir||1,r=Math.sin(t*Math.PI)*s*n;Cg.setFromAxisAngle(YS,t?Math.atan2(-(i.fz*5+i.nz*r),i.fx*5+i.nx*r):i.turn),Pg.set(i.x+i.nx*n*t+i.fx*5*t*s,i.y,i.z+i.nz*n*t+i.fz*5*t*s),Ig.setScalar(1),Rg.compose(Pg,Cg,Ig),kn.setMatrixAt(i.i,Rg)}var Hg=i=>kn.setColorAt(i.i,i.car||zg);for(let i of _i)i.car=null,kn.setMatrixAt(i.i,kg),kn.setColorAt(i.i,zg);var Di=i=>{let t=Wn(It.edges[i],O.changes.get(i));return!t.f&&!t.b},Gg=(i,t)=>!t&&(i.rank<rh(i.g.area,O.hour)||!!Kt.gameParking?.(i,O.hour)),js=new Set;function Sa(){for(let i of ns.values()){let t=Di(i[0].e);for(let e of i)for(let n of e.spots){let s=Gg(n,t);n.move=null,s!==!!n.car&&(n.car=s?Qi.paint():null,Hg(n)),Pd(n)}}js.clear(),kn.instanceMatrix.needsUpdate=kn.instanceColor.needsUpdate=!0}var ZS=i=>[1,0].map(t=>Ue.arcOf.get(i.g.e*2+t)).filter(t=>t!==void 0),Vg=i=>{let t=ZS(i),e=Ue.g;return t.find(n=>e.dir[n]>0==i.g.side>0)??t[0]};function Lg(i){i.move={dir:1,t:0,d:1.5},js.add(i)}function KS(i){let t=Vg(i),e=Ue;if(t!==void 0&&e.sim){let n=It.edges[i.g.e].L;e.join(t,ba((e.g.dir[t]>0?i.s:n-i.s)+5,0,n-1),i.car)}i.car=null}function Dg(i){let t=Vg(i),e=Ue,n=null;if(t!==void 0&&e.sim){let s=It.edges[i.g.e].L;n=e.takeNear(t,e.g.dir[t]>0?i.s:s-i.s,12)}return!n&&t!==void 0&&Math.random()>.25?!1:(i.car=n||Qi.paint(),Hg(i),i.move={dir:-1,t:0,d:1.7},js.add(i),!0)}var Ng=-9,Ug,Cd=0,Og=0;function Id(i,t){let e=/model|traffic|parking/.test(O.mode)&&t<3600;kn.visible=e;let n=Math.abs(O.hour-Ng),s=Math.min(n,24-n)>.12||Ug!==O.weekend;if(Ng=O.hour,Ug=O.weekend,s||!O.live){s&&(Sa(),Ma());return}let r=!1;for(let o of js){o.move.t+=i/o.move.d;let a=Math.min(1,o.move.t),c=a*a*(3-2*a);Pd(o,o.move.dir>0?c:1-c),r=!0,a>=1&&(o.move.dir>0&&KS(o),o.move=null,Pd(o),js.delete(o))}if(Cd+=i,Cd>.12){Cd=0;for(let l=0;l<500;l++){let h=_i[Og=(Og+1)%_i.length],d=Gg(h,Di(h.g.e));h.move||d===!!h.car||js.size>60||(d?Dg(h):Lg(h))}let o=eo[Math.random()*eo.length|0],a=o.spots.filter(l=>l.car&&!l.move),c=o.spots.filter(l=>!l.car&&!l.move);if(a.length&&c.length&&js.size<40&&Math.random()<(o.area==="r"?.3:.9)){let l=a[Math.random()*a.length|0],h=c[Math.random()*c.length|0];[l.rank,h.rank]=[h.rank,l.rank],Lg(l),Dg(h)}r=!0}r&&(kn.instanceMatrix.needsUpdate=kn.instanceColor.needsUpdate=!0),(Fg+=i)>2&&(Fg=0,Ma())}var Fg=0,oh=i=>{let t=0,e=0;for(let n of i){t+=n.spots.length;for(let s of n.spots)s.car&&s.move?.dir!==1&&e++}return{all:t,full:e}},JS=["#3f9e86","#8fb35a","#d9b92f","#dd7a2e","#ab2038"].map(Zt),Bg=Zt("#a9aeb0");Kt.paintParking=(i,t)=>{t.forEach(e=>{if(e)for(let n=e[0];n<e[1];n++)for(let s=0;s<3;s++)i[n*3+s]=Bg[s]*255}),It.edges.forEach((e,n)=>{let s=ns.get(n),r=s&&oh(s),o=r&&!Di(n)?jr(JS,(r.full/r.all-.4)/.58):Bg;for(let a=e.r[0];a<e.r[1];a++)for(let c=0;c<3;c++)i[a*3+c]=o[c]*255})};function Ma(){if(O.mode==="parking"){ya();let t=ut("#parkn");t&&(t.textContent=Ld())}let i=ut("#parkhere");i&&O.sel?.kind==="street"&&(i.innerHTML=wa(O.sel.e))}var Ld=()=>{let i=oh(eo.filter(t=>!Di(t.e)));return`About ${Ce(i.full)} of ${Ce(i.all)} spaces full at this hour.`},jS={M:"Pay to park",T:"Time limit",L:"Mostly loading or short stops",F:"No time limit signs"};function wa(i){let t=It.edges[i].n,n=(O.whole?It.edges.flatMap((c,l)=>c.n===t?[l]:[]):[i]).flatMap(c=>ns.get(c)||[]),s=n.filter(c=>!Di(c.e)),r=oh(s);if(!n.length)return we("Spaces","None","","Signs say no parking, or the street is too narrow or too busy");if(!s.length)return we("Spaces","None while closed");let o={};for(let c of s){let l=jS[c.type]+(c.limit?`, ${c.limit} hour${c.limit>1?"s":""}`:"");o[l]=(o[l]||0)+c.spots.length}let a=Object.entries(o).sort((c,l)=>l[1]-c[1]);return we("Spaces",Ce(r.all),"o")+we("Full at this hour",`${Math.round(r.full/r.all*100)}%`,"o")+we("Rules",$t(a[0][0]),"c",a[1]?"Also: "+$t(a.slice(1,3).map(c=>c[0].toLowerCase()).join("; ")):"")}var Dd=()=>`<h2>How full street parking is</h2><div class="grad" style="background:linear-gradient(90deg,#3f9e86,#8fb35a,#d9b92f,#dd7a2e,#ab2038)"></div><div class="ends"><span>Easy to find</span><span>Full</span></div><p id="parkn">${Ld()}</p><p><b>Simulated, not live.</b> Where you can park comes from the city's 2017 and 2018 sign survey. How full it gets is our estimate. Gray streets have no curb parking.</p>`;var Xd={};Th(Xd,{boxOn:()=>ro,ghosts:()=>Cs,heightLegend:()=>Bd,issueCard:()=>Gd,issues:()=>si,limit:()=>dh,merge:()=>oo,pinFrame:()=>Vd,rulesCard:()=>kd,shown:()=>is,toggle:()=>Ra});var[Od,Fd]=await Promise.all([Qs("rules.json"),Qs("issues.json")]);await to;var io=new F,qg=[[45,"#6fc1c0","35 to 45 ft"],[55,"#b7cf94","50 to 55 ft"],[65,"#8dc75a","65 ft"],[85,"#f6dc4f","75 to 85 ft"],[125,"#e08a45","105 to 125 ft"],[180,"#c9829c","180 ft"],[250,"#a476c0","250 ft"],[999,"#614796","325 ft"]];function dh(i){let t=Me[i],e=Od.zones[t[10]],n=Od.lots[t[1]];return n?{ft:n[0],lo:n[1],hi:n[2],map:!0,z:e}:e?{ft:e.ft,up:e.up,why:e.why,z:e}:{ft:0,why:/^C\d/.test(t[10])?"This lot has its own agreement with the city, which sets the rules.":"Not in the zoning tables."}}Kt.lotColor=i=>{let t=dh(i);return t.ft?qg.find(e=>(t.up||t.ft)<=e[0])[1]:"#c3c8c9"};var Wg=(i,t)=>`<li><i style="background:${i}"></i>${t}</li>`,Bd=()=>`<h2>Tallest building allowed</h2><ul>${qg.map(i=>Wg(i[1],i[2])).join("")}${Wg("#c3c8c9","Set another way")}</ul><p>City land use code, August 2026. Click a lot for exceptions.</p>`,Ud=(i,t)=>t?.length?`<div><dt>${i}</dt><dd>${$t(t.join(", "))}</dd></div>`:"";function kd(i){let t=ut("#rules");if(!t)return;let e=Me[i.p],n=dh(i.p),s=n.z,r=/^RN-[1-4]/.test(e[10]),o=n.why||"";n.map&&(o=`From the city's Height Map.${n.lo?` Part of the lot is ${n.lo} ft.`:""}${n.hi?` Part of the lot is ${n.hi} ft.`:""}${r||/^B-2/.test(e[10])?" Lower next to some home zones.":""}`),/MMC IOZ/.test(e[11])&&(o+=" Maine Medical Center has its own height map."),/Fort Sumner/.test(e[11])&&(o+=" The Fort Sumner Park overlay also limits height to protect the view."),e[12]&&(o+=" New work here also gets historic review."),t.innerHTML=`<dl>${we("Tallest allowed",n.ft?`${n.ft}${n.up?" to "+n.up:""} ft`:"See the city map",n.ft?"c":"",$t(o.trim()))}${Ud("Allowed here",s?.uses?.yes)}${Ud("Needs approval",s?.uses?.ask)}${Ud("Not allowed",s?.uses?.no)}${s?.note?`<div><dt>Uses</dt><dd>${$t(s.note)}</dd></div>`:""}</dl>
    ${n.ft?`<label class="check"><input type="checkbox" id="box" ${ro?"checked":""}> Show that height on the lot</label>`:""}
    <p class="note">From the city's <a href="${Od.url}" target="_blank" rel="noopener">land use code</a>, revised August 24, 2026. Setbacks and lot coverage aren't in here, so a real building usually has to be smaller. Ask the city before relying on this.</p>`;let a=ut("#box");a&&(a.onchange=()=>{ro=a.checked,Cs()})}var ro=!1,Ta=new In;Ke.add(Ta);var Yg=new pe({vertexColors:!0,roughness:.8,side:2}),Xg=new Mi({vertexColors:!0,transparent:!0,opacity:.34,side:2,depthWrite:!1,toneMapped:!1});function $g(i,t,e,n){let s=new ye,r=Zt(e),o=mi(i[0][0]),a=Math.min(...o.map(u=>Ee.h(...u))),c=a+t*.3048,l=bi.triangulateShape(o.map(u=>new Ot(...u)),[]),h=s.count;o.forEach(u=>s.v(u[0],c,u[1],0,1,0,r)),l.forEach(u=>s.tri(h+u[0],h+u[2],h+u[1])),o.forEach((u,f)=>{let m=o[(f+1)%o.length],x=Math.hypot(m[0]-u[0],m[1]-u[1]);if(x<.05)return;let g=[(m[1]-u[1])/x,0,-(m[0]-u[0])/x],p=[[u,a-.5],[m,a-.5],[m,c],[u,c]].map(([_,v])=>s.v(_[0],v,_[1],...g,r));s.tri(p[0],p[1],p[2]),s.tri(p[0],p[2],p[3])});let d=new ue(s.build(),n);d.renderOrder=4,d.castShadow=n===Yg,Ta.add(d)}function QS({x:i,z:t,turn:e,w:n=76,d:s=54,ft:r=45}){let o=new ye,a=56,c=Math.max(Ee.h(i,t),3)+.4,l=r*.3048,h=Math.cos(e),d=Math.sin(e),u=(_,v)=>[i+_*h-v*d,t+_*d+v*h],f=(_,v,y)=>{let w=_/a*6.28318,S=M=>Math.sign(M)*Math.abs(M)**.62;return u(v*S(Math.cos(w)),y*S(Math.sin(w)))},m=(_,v,y,w,S,M,b)=>{let P=Zt(b),R=o.count;for(let L=0;L<=a;L++){let D=f(L,_,v),G=f(L,w,S),I=M===y?0:(D[0]-i)/_,W=M===y?0:(D[1]-t)/v;if(o.v(D[0],c+y,D[1],I,.6,W,P),o.v(G[0],c+M,G[1],I,.6,W,P),L){let j=R+L*2;o.tri(j-2,j-1,j),o.tri(j,j-1,j+1)}}};m(n,s,-4,n,s,l,"#d9dcd8"),m(n,s,l,n-3,s-3,l,"#f3f2ec");for(let _=0;_<6;_++){let v=_/6,y=(_+1)/6,w=60,S=40;m(n-3+(w-n+3)*v,s-3+(S-s+3)*v,l*(1-v),n-3+(w-n+3)*y,s-3+(S-s+3)*y,l*(1-y)+.4,_%2?"#2f5d50":"#3d7263")}let x=(_,v,y,w,S,M)=>{let b=Zt(M),P=[[_,v],[y,v],[y,w],[_,w]].map(R=>u(...R)).map(R=>o.v(R[0],c+S,R[1],0,1,0,b));o.tri(P[0],P[2],P[1]),o.tri(P[0],P[3],P[2])};m(60,40,.3,.01,.01,.3,"#5f7f52");for(let _=0;_<10;_++)x(-52.5+_*10.5,-34,-42+_*10.5,34,.42,_%2?"#5b9a45":"#67a950");let g=(_,v,y,w)=>x(_,v,y,w,.5,"#f4f4ee");g(-52.5,-34,52.5,-33.6),g(-52.5,33.6,52.5,34),g(-52.5,-34,-52.1,34),g(52.1,-34,52.5,34),g(-.2,-34,.2,34);for(let _ of[-1,1])g(_*36,-20,_*36.4,20),g(Math.min(_*36,_*52.5),-20,Math.max(_*36,_*52.5),-19.6),g(Math.min(_*36,_*52.5),19.6,Math.max(_*36,_*52.5),20);for(let _=0;_<28;_++){let v=_/28*6.28318,y=Math.cos(v)*9.1,w=Math.sin(v)*9.1;g(y-.35,w-.35,y+.35,w+.35)}let p=new ue(o.build(),Yg);p.castShadow=p.receiveShadow=!0,Ta.add(p)}var ah=Je.geo.attributes.position,so=new Map,Zg=(i,t,e)=>{let n=t-i.x,s=e-i.z,r=Math.cos(i.turn),o=Math.sin(i.turn);return Math.abs(n*r+s*o)<79&&Math.abs(s*r-n*o)<57};function t1(i){for(let[e,n]of so)for(let s=e.start;s<e.end;s++)ah.setY(s,n[s-e.start]);let t=so.size;so.clear();for(let e of i)for(let n of Je.list){let s=a=>Zg(e,a[0],a[1]);if(!(e.kind==="stadium"?n.ring.some(s):n.p===e.p)||so.has(n))continue;let o=[];for(let a=n.start;a<n.end;a++)o.push(ah.getY(a)),ah.setY(a,-60);so.set(n,o)}(t||so.size)&&(ah.needsUpdate=!0)}function Cs(){for(let t of Ta.children)t.geometry.dispose();Ta.clear();let i=[];for(let t of si)!t.shape||!is.has(t.id)||t.p<0||(t.shape.kind==="stadium"?(QS(t.shape),i.push(t.shape)):t.shape.ft>0&&$g(Me[t.p],t.shape.ft,"#c21583",Xg));if(t1(i),Kt.covered=i.length?(t,e)=>i.some(n=>Zg(n,t,e)):null,Kt.ghosts?.(),ro&&O.sel?.kind==="lot"&&O.sel.p>=0){let t=dh(O.sel.p);t.ft&&$g(Me[O.sel.p],t.ft,"#0b7f8f",Xg)}Tg()}var Kg={board:"Before the Planning Board",council:"Up to the City Council",yes:"Approved",no:"Turned down"},ch=new Set(["board","council"]),e1=new Map(Me.map((i,t)=>[i[1].replace(/\s+/g," "),t])),tr={},lh=null,zd=!1,si=[],is=new Set(Fd.filter(i=>i.shape&&i.show).map(i=>i.id)),Jg=i=>/^https:\/\//.test(i||"")?i:"";function oo(){let i=new Map(Fd.map(t=>[t.id,t]));for(let t in tr)tr[t].gone?i.delete(t):i.set(t,{...i.get(t)||{},...tr[t],id:t,mine:!Fd.some(e=>e.id===t)});si=[...i.values()].map(t=>({...t,p:e1.get(String(t.lot||"").replace(/\s+/g," "))??-1})),si.sort((t,e)=>ch.has(e.stage)-ch.has(t.stage)||String(e.date||"").localeCompare(String(t.date||"")));for(let t of si)if(t.p>=0){let e=mi(Me[t.p][0][0]),n=e.length;t.at=t.shape?.x?[t.shape.x,t.shape.z]:[e.reduce((s,r)=>s+r[0],0)/n,e.reduce((s,r)=>s+r[1],0)/n]}n1(),i1(),Cs(),O.sel?.kind==="lot"&&es()}var jg=i=>{let t=new Date(i+"T12:00");return isNaN(t)?$t(i||""):t.toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"})};function n1(){let i=n=>`<li><button data-issue="${$t(n.id)}"><strong>${$t(n.title)}</strong><span><b class="st ${$t(n.stage)}">${Kg[n.stage]||""}</b> ${n.date?jg(n.date):""}</span></button></li>`,t=si.filter(n=>ch.has(n.stage)),e=si.filter(n=>!ch.has(n.stage));ut("#icount").textContent=t.length||"",ut("#icount").hidden=!t.length,ut("#issuebody").innerHTML=`${t.length?`<h3>Still being decided</h3><ul class="pre">${t.map(i).join("")}</ul>`:'<p class="lead">Nothing is waiting on a decision.</p>'}${e.length?`<h3>Decided lately</h3><ul class="pre">${e.map(i).join("")}</ul>`:""}<button class="add" id="addissue">Add an issue</button>`,ut("#issuebody").querySelectorAll("[data-issue]").forEach(n=>n.onclick=()=>Hd(n.dataset.issue)),ut("#addissue").onclick=()=>Wd()}function Hd(i){let t=si.find(n=>n.id===i);if(!t)return;if(t.p<0){Wd(t);return}let e=Je.list.filter(n=>n.p===t.p).sort((n,s)=>s.top-n.top)[0];Li({kind:"lot",p:t.p,b:e?e.i:-1}),ii([[t.at[0],0,t.at[1]],t.shape?.kind==="stadium"?520:300,.95,Oe.getAzimuthalAngle()]),Qe&&Ra(null)}function Gd(i){let t=si.filter(n=>n.p===i.p);if(!t.length)return;let e=(n,s)=>s?.length?`<h3>${n}</h3><ul class="pts">${s.map(r=>`<li>${$t(r)}</li>`).join("")}</ul>`:"";ut("#info header").insertAdjacentHTML("afterend",t.map(n=>`<section class="issue"><h3>${$t(n.title)}</h3><p><b class="st ${$t(n.stage)}">${Kg[n.stage]||""}</b></p>${n.what?`<p>${$t(n.what)}</p>`:""}
    ${n.steps?.length?`<ol class="steps">${n.steps.map(s=>`<li><b>${jg(s[0])}</b> ${$t(s[1])}</li>`).join("")}</ol>`:""}${n.next?`<p><b>Next:</b> ${$t(n.next)}</p>`:""}
    ${n.shape?.kind==="stadium"?`<h3>See the traffic</h3><div class="seg two-up"><button data-day="" aria-pressed="${Kt.game?.()!=="cass"}">No game</button><button data-day="cass" aria-pressed="${Kt.game?.()==="cass"}">Game day</button></div>`:""}
    ${e("Reasons given for it",n.pro)}${e("Reasons given against it",n.con)}
    ${n.shape?`<label class="check"><input type="checkbox" data-show="${$t(n.id)}" ${is.has(n.id)?"checked":""}> Show a stand-in on the map</label><p class="note">${$t(n.shape.note||`A plain block ${n.shape.ft} ft tall that fills the whole lot. A real building would be smaller.`)}</p>`:""}
    <p class="src">${(n.links||[]).filter(s=>Jg(s[1])).map(s=>`<a href="${$t(s[1])}" target="_blank" rel="noopener">${$t(s[0])}</a>`).join("")}<button class="link" data-edit="${$t(n.id)}">Edit</button></p></section>`).join("")),ut("#info").querySelectorAll("[data-show]").forEach(n=>n.onchange=()=>{n.checked?is.add(n.dataset.show):is.delete(n.dataset.show),Cs()}),ut("#info").querySelectorAll("[data-day]").forEach(n=>n.onclick=()=>{Kt.setGame(n.dataset.day||null),Ra("plan"),es()}),ut("#info").querySelectorAll("[data-edit]").forEach(n=>n.onclick=()=>Wd(si.find(s=>s.id===n.dataset.edit)))}var hh=ut("#pins");function i1(){hh.innerHTML=si.filter(i=>i.p>=0).map(i=>`<button class="pin ${$t(i.stage)}" data-pin="${$t(i.id)}"><i></i><span>${$t(i.short||i.title)}</span></button>`).join(""),hh.querySelectorAll("[data-pin]").forEach(i=>i.onclick=()=>Hd(i.dataset.pin))}function Vd(){let i=O.mode!=="traffic"||ut("#issues").classList.contains("open");if(hh.hidden=!i,!!i)for(let t of hh.children){let e=si.find(r=>r.id===t.dataset.pin);if(!e)continue;let n=e.roof??=Math.max(Ee.h(...e.at),...Je.list.filter(r=>r.p===e.p).map(r=>r.top));io.set(e.at[0],n+6,e.at[1]).project(Te);let s=io.z<1&&Math.abs(io.x)<1.02&&Math.abs(io.y)<1.02;t.style.visibility=s?"":"hidden",s&&(t.style.transform=`translate(${((io.x+1)/2*innerWidth).toFixed(1)}px,${((1-io.y)/2*innerHeight).toFixed(1)}px)`)}}var Aa=ut("#issued"),ln=i=>ut("#if-"+i),uh=null,Rs=-1,s1=i=>i<0?"":Me[i][2]||Me[i][1];function Wd(i){uh=i||null,ut("#ifh").textContent=i?"Edit this issue":"Add an issue",Rs=i?i.p:O.sel?.kind==="lot"?O.sel.p:-1,(i||!ln("title").value)&&(ln("title").value=i?.title||"",ln("what").value=i?.what||"",ln("stage").value=i?.stage||"board",ln("next").value=i?.next||"",ln("link").value=i?.links?.[0]?.[1]||"",ln("ft").value=i?.shape?.kind==="block"?i.shape.ft:""),ln("lot").value=s1(Rs)||ln("lot").value,ln("ft").closest("label").hidden=i?.shape?.kind==="stadium",ut("#ifdel").hidden=!i,ut("#iferr").textContent=zd?"":"Heads up: this view can't save, so changes last only until you reload.",Aa.showModal()}ln("lot").oninput=()=>{let i=ln("lot").value.trim().toLowerCase();Rs=-1,ut("#iflots").innerHTML=i.length<2?"":Me.filter(e=>e[2].toLowerCase().startsWith(i)).slice(0,8).map(e=>`<option value="${$t(e[2])}">`).join("");let t=Me.findIndex(e=>e[2].toLowerCase()===i);t>=0&&(Rs=t)};ut("#issuef").onsubmit=async i=>{i.preventDefault();let t=l=>ut("#iferr").textContent=l,e=ln("title").value.trim(),n=ln("link").value.trim();if(!e)return t("Give it a name first.");if(Rs<0){let l=ln("lot").value.trim().toLowerCase();Rs=Me.findIndex(h=>h[2].toLowerCase()===l)}if(Rs<0)return t("Pick an address from the list, or close this and click the lot on the map first.");if(n&&!Jg(n))return t("The link has to start with https://");let s=ba(+ln("ft").value||0,0,600),r=uh,o=r?.id||"i"+Date.now().toString(36),a=r?.shape?.kind==="stadium"?r.shape:s?{kind:"block",ft:s}:null,c={title:e,what:ln("what").value.trim(),stage:ln("stage").value,next:ln("next").value.trim(),lot:Me[Rs][1],shape:a,date:r?.date||new Date(Date.now()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,10),links:n?[[r?.links?.[0]?.[1]===n?r.links[0][0]:"Source",n],...(r?.links||[]).slice(1)]:[]};if(r?.stage&&r.stage!==c.stage&&(c.date=new Date(Date.now()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,10)),r&&r.title!==e&&(c.short=e),!await Qg(o,{...tr[o]||{},...c}))return t("That didn't save. Only people who can edit this page can add issues.");a&&is.add(o),ut("#issuef").reset(),Aa.close(),oo(),Hd(o)};ut("#ifdel").onclick=async()=>{if(ut("#ifdel").dataset.sure!=="1"){ut("#ifdel").dataset.sure="1",ut("#ifdel").textContent="Click again to remove it";return}if(!await Qg(uh.id,{gone:!0})){ut("#iferr").textContent="That didn't save. Only people who can edit this page can remove issues.";return}is.delete(uh.id),ut("#issuef").reset(),Aa.close(),oo()};Aa.addEventListener("close",()=>{delete ut("#ifdel").dataset.sure,ut("#ifdel").textContent="Remove"});ut("#ifx").onclick=()=>Aa.close();async function Qg(i,t){if(zd)try{await lh.doc("issues/"+i).set(t)}catch(e){return console.warn(e),!1}return tr={...tr,[i]:t},!0}(async()=>{lh=await window.claude?.use?.("db"),lh&&(zd=!0,lh.collection("issues").onSnapshot(i=>{let t={};i.docs.forEach(e=>t[e.id]=e.data()),tr=t,oo()},i=>console.warn(i)))})().catch(i=>console.warn(i));var Ea={plan:ut("#plan"),issues:ut("#issues")};function Ra(i){for(let t in Ea){let e=t===i;Ea[t].classList.toggle("open",e),Ea[t].firstElementChild.setAttribute("aria-expanded",e)}}ut("#planb").onclick=()=>Ra(Ea.plan.classList.contains("open")?null:"plan");ut("#issueb").onclick=()=>Ra(Ea.issues.classList.contains("open")?null:"issues");var Ps=new F,xh={fitz:{name:"Fitzpatrick Stadium",tag:"now",x:-1042,z:38,fans:6240,away:.3,lots:[[84,2],[86,2],[88,1.5],[89,1.5],[103,1],[101,1],[87,1]],where:"About 3 in 10 cars are assumed to park at the USM garage, which is off the peninsula, so they are left out."},cass:{name:"Cassidy Point",tag:"proposed",x:-1235,z:1800,fans:1e4,away:0,site:250,near:1500,lots:[[109,3],[110,1],[111,1],[108,3],[98,.6],[95,.6],[94,.6]],where:"The club has talked about 250 spaces on site and about 1,500 in nearby lots. Nothing is final."}},fn=19,r1=2.5,$d=.7,o0=.85,o1=800,Fe=null,Pa=.7,tn={},qd=null,qn=null,t0=0,a1=An,_n=It.zones.length,fh=It.gates,vh=i=>Fe?i>=fn-1.5&&i<fn+.1?"arrive":i>=fn+.1&&i<fn+1.95?"play":i>=fn+1.95&&i<fn+3?"leave":null:null,Ia={arrive:[fn-.6,"Before","the hour before kickoff"],play:[fn+1,"During","during the game"],leave:[fn+2.3,"After","the hour after the game"]};async function ph(i,t,e){let n=Fc(It,i),s=await Bc(n,It.zones,t,{iters:14,scale:e}),r=It.edges.length,o=new Float64Array(r),a=new Float64Array(r),c=new Uint8Array(r);for(let l=0;l<n.m;l++)s.v[l]/=e,o[n.edge[l]]+=s.v[l],a[n.edge[l]]+=n.cap[l],c[n.edge[l]]|=n.dir[l]>0?1:2;return{g:n,r:s,ev:o,cp:a,both:c,vht:s.vht,lost:s.lost,vmt:It.edges.reduce((l,h,d)=>l+o[d]*e*h.len,0)/1609.34,od:t,k:e}}var a0=i=>eo.map(t=>({g:t,d:Math.hypot(t.spots[0].x-i.x,t.spots[0].z-i.z)})).filter(t=>t.d<o1).sort((t,e)=>t.d-e.d);function l1(i){let t=xh[i],e=t.fans*Pa/r1,n=e*(1-t.away),s=a0(t);for(let c of _i)c.game=0;let r=s.flatMap(c=>Di(c.g.e)?[]:c.g.spots).filter(c=>c.rank>=rh(c.g.area,fn)),o=Math.min(Math.round(r.length*.94),Math.round(n*.5));r.slice(0,o).forEach((c,l)=>c.game=.05+.95*l/o);let a=s.reduce((c,l)=>c+(Di(l.g.e)?0:l.g.spots.length),0);return{v:t,cars:e,here:n,take:o,all:a,before:a-r.length,off:Math.max(0,n-o-(t.site||0))}}function c1(i,t,e){let n=i.v,s=$n.slice(),r=nh(e==="arrive"?fn-.6:fn+2.3)/9,o=e==="arrive"?$d:o0,a=new Float64Array(_n),c=f=>It.nodes[It.zones[f]].map(m=>m/10);for(let f of a0(n)){let m=f.g.spots.filter(p=>p.game).length;if(!m)continue;let x=-1,g=1e9;for(let p=fh;p<_n;p++){let _=c(p),v=Math.hypot(_[0]-f.g.spots[0].x,_[1]-f.g.spots[0].z);v<g&&(g=v,x=p)}a[x]+=m}n.site&&(a[112]+=Math.min(n.site,i.here));let l=n.lots.reduce((f,m)=>f+m[1],0);n.lots.forEach(([f,m])=>a[f]+=i.off*m/l);let h=new Float64Array(_n),d=0,u=0;for(let f=0;f<_n;f++){let m=0;for(let x=0;x<_n;x++)m+=e==="arrive"?$n[f*_n+x]:$n[x*_n+f];h[f]=m,f<fh?d+=m:u+=m}for(let f=0;f<_n;f++){let m=f<fh?.9*h[f]/d:.1*h[f]/u;if(m)for(let x=fh;x<_n;x++)a[x]&&x!==f&&(s[e==="arrive"?f*_n+x:x*_n+f]+=m*a[x]*o/r)}return{od:s,k:r}}var Ca=new Map;async function e0(i,t){let e=[i,Pa,O.weekend,[...t].join()].join("|"),n=l1(i);if(Ca.has(e))return{...Ca.get(e),c:n};let s={};for(let r of["arrive","leave"]){let{od:o,k:a}=c1(n,i,r),c="base"+a,l=Ca.get(c)||await ph(new Map,$n,a);Ca.set(c,l),s[r]={base:l,after:await ph(t,o,a),k:a}}return Ca.set(e,s),{...s,c:n}}async function Da(){let i=++t0;if(ut("#plan").classList.add("busy"),await new Promise(s=>setTimeout(s)),!Fe)for(let s of _i)s.game=0;let t=O.changes.size?await ph(O.changes,$n,1):null,e=Fe==="cass"?await e0("fitz",new Map):null,n=Fe?await e0(Fe,O.changes):{};i===t0&&(qd=t,tn={...n,other:e},ut("#plan").classList.remove("busy"),mh())}Kt.recalc=Da;function mh(){qn=vh(O.hour);let i=tn[qn];Ag(i?i.base:a1),O.after=i?i.after:qd,Kt.k=i?i.k:1,Kt.now=i?[qn==="arrive"?"Normal, 6 PM":"Normal, 9 PM","Cars an hour at this time without a game","Game day"]:null,!O.after&&O.view==="diff"&&(O.view="after"),O.after&&O.want&&(O.view=O.want,O.want=null),Td(O.view==="before"||!O.after?An:O.after),Sg(),ao()}var er=null,n0=i=>{i==="weekend"!==O.weekend&&(ut("#wk").value=i,ut("#wk").dispatchEvent(new Event("change")))};function Yd(i){i&&!Fe&&(er={hour:O.hour,day:O.weekend?"weekend":"weekday",season:O.season,mode:O.mode});let t=Fe;if(Fe=i,tn={},i){t||(n0("weekend"),/winter|fall/.test(O.season)&&Qr("summer")),vh(O.hour)===null&&gi(Ia.arrive[0]),O.want="diff",As("traffic"),i==="cass"&&(is.add("cassidy"),Cs());let e=xh[i];ii([[e.x+(Qe?0:60),0,e.z-(i==="cass"?230:0)],Qe?2100:1500,.82,-.35])}else er&&(Qr(er.season),n0(er.day),gi(er.hour),O.changes.size||As(er.mode),er=null);ao(),Da(),O.sel?.kind==="lot"&&es()}var Ni=i=>i>=1e3?Math.round(i/50)*50:i>=95?Math.round(i/10)*10:Math.round(i/5)*5,gh=(i,t)=>i>20?Math.round((t/i-1)*100):null,l0=i=>i===null?"":Math.abs(i)<1?"about the same":i>=95&&i<115?"about double":i>=115?`${(i/100+1).toFixed(1)} times normal`:`${Math.abs(i)}% ${i>0?"more":"less"}`;Kt.delta=(i,t)=>{let e=Ni(Math.abs(t-i));return e<5?"About the same":`${Ce(e)} ${t>i?"more":"fewer"}${gh(i,t)===null?"":", "+l0(gh(i,t))}`};function _h(i,t){let e=t.k||1,n={},s=(l,h)=>Math.max(0,It.edges[l].v*.09+(h===i?0:h.ev[l]-i.ev[l]))*(h.cp[l]?1:0)*e;It.edges.forEach((l,h)=>{if(l.L<20||/Ramp|Rinv|Rd Inv|Cut|Unnamed|295|Crossover|Z.Rd/.test(l.n))return;let d=s(h,i),u=s(h,t),f=u-d,m=n[l.n]??={n:l.n,up:0,dn:0};f>m.up&&Object.assign(m,{up:f,ua:d,ub:u,ui:h}),f<m.dn&&Object.assign(m,{dn:f,da:d,db:u,di:h})});let r=Object.values(n),o=(l,h)=>Math.abs(h)>=25&&Math.abs(h)>=l*.04,a=r.filter(l=>l.up>=-l.dn&&o(l.ua,l.up)).map(l=>({n:l.n,d:l.up,a:l.ua,b:l.ub,i:l.ui})).sort((l,h)=>h.d-l.d),c=r.filter(l=>-l.dn>l.up&&o(l.da,l.dn)).map(l=>({n:l.n,d:l.dn,a:l.da,b:l.db,i:l.di})).sort((l,h)=>l.d-h.d);return{up:a,down:c,secs:h1(i,t),lost:t.lost}}function i0(i){if(i.times)return i.times;let{g:t,r:e}=i,n=e.trees[e.trees.length-1],s=new Float64Array(_n*_n).fill(-1);for(let r=0;r<_n;r++)for(let o=0;o<_n;o++){if(!$n[r*_n+o]||r===o)continue;let a=It.zones[o],c=0;for(;a!==It.zones[r];){let l=n[r][a];if(l<0){c=-1;break}c+=e.t[l],a=t.from[l]}s[r*_n+o]=c}return i.times=s}function h1(i,t){let e=i0(i),n=i0(t),s=0,r=0;for(let o=0;o<e.length;o++)e[o]>=0&&n[o]>=0&&(s+=$n[o]*(n[o]-e[o]),r+=$n[o]);return s/r}var c0=i=>{let t=Math.abs(i);return t<60?`${Math.round(t)} seconds`:`${(t/60).toFixed(t<600?1:0)} minutes`};function u1(i,t){if(t)return i.secs>12?["more","More traffic across the peninsula"]:i.up.length?["more","More traffic near the stadium"]:["same","No real change"];let e=i.secs,n=i.up.length,s=i.down.length;return e>3?["more",e>25?"A lot more traffic":"More traffic"]:e<-3?["less","Less traffic"]:["same",n||s?"About the same overall, but it moves around":"No real change"]}function h0(){let i=tn[qn],t=[],e=c=>c.length>1?c.slice(0,-1).join(", ")+" and "+c[c.length-1]:c[0]||"",n=c=>`<b>${$t(c.n)}</b>`;if(!O.after)return Fe&&qn==="play"?{v:["same","Roads are close to normal"],p:["Most fans are in their seats, so few extra cars are moving.",s0()]}:Fe?{v:["same","No game traffic right now"],p:["Kickoff is at 7 PM. Cars start arriving around 5:30 and are mostly gone by 10."]}:null;let s=_h(An,O.after),r=u1(s,!!i),o=Math.abs(s.secs)<3;i&&t.push(`In ${Ia[qn][2]}, about <b>${Ce(Ni(tn.c.here*(qn==="arrive"?$d:o0)))} extra cars</b> ${qn==="arrive"?"head for":"leave"} ${$t(tn.c.v.name)}.`),o?i?t.push("Away from the stadium, an ordinary trip takes about as long as usual."):(s.up.length||s.down.length)&&t.push("Drivers find other ways around, so the average trip takes about as long as before."):t.push(`An ordinary trip takes about ${c0(s.secs)} ${s.secs>0?"longer":"less"}.`),s.up[0]&&t.push(`${n(s.up[0])} gets the busiest bump: about ${Ce(Ni(s.up[0].d))} more cars an hour${gh(s.up[0].a,s.up[0].b)===null?"":` (${l0(gh(s.up[0].a,s.up[0].b))})`}.`),s.down[0]&&!i&&t.push(`${e(s.down.slice(0,2).map(n))} ${s.down.length>1?"get":"gets"} quieter.`),s.lost>1&&t.push(`About ${Ce(Ni(s.lost))} trips an hour can't get where they're going by car.`);let a=[...O.changes.keys()].filter(Di).flatMap(c=>ns.get(c)||[]).reduce((c,l)=>c+l.spots.length,0);return a&&t.push(`About ${Ce(Ni(a))} curb parking spaces are lost.`),i&&t.push(s0()),{v:r,p:t,c:s}}function s0(){let i=tn.c;if(!i)return"";let t=Math.round(i.before/i.all*100),e=Math.round((i.before+i.take)/i.all*100);return`Street parking within a 10-minute walk goes from ${t}% to <b>${e}% full</b>. About ${Ce(Ni(i.off))} more cars need a lot or garage.${i.v.near&&i.off>i.v.near*1.05?` That is about ${Ce(Ni(i.off-i.v.near))} more than the 1,500 nearby spaces the club has talked about.`:""}`}function d1(){if(Fe!=="cass"||!tn.other||!tn.arrive)return"";let i=_h(tn.other.arrive.base,tn.other.arrive.after),t=_h(tn.arrive.base,tn.arrive.after),e=(n,s,r)=>`<tr><th scope="row">${n}</th><td>${Ce(Ni(r.here*$d))}</td><td>${s.secs<3?"Almost none":"+"+c0(s.secs).replace(" seconds"," sec").replace(" minutes"," min")}</td><td>${$t(s.up[0]?.n||"None")}</td></tr>`;return`<h3>Hour before kickoff, side by side</h3><table class="vs"><thead><tr><th></th><th>Extra cars</th><th>Added to a trip</th><th>Hit hardest</th></tr></thead><tbody><tr><th scope="row">No game</th><td>0</td><td>None</td><td>None</td></tr>${e("Fitzpatrick, now",i,tn.other.c)}${e("Cassidy Point",t,tn.c)}</tbody></table>`}var r0=[["Make State and High two-way","The city endorsed this in October 2024",i=>/^(State St|High St)$/.test(i.n)&&!(i.lf&&i.lb),"two","State and High two-way"],["Close Commercial Street","See where waterfront traffic goes",i=>i.n==="Commercial St","closed","Commercial St closed"],["Close Exchange Street","An Old Port block for walking only",i=>i.n==="Exchange St","closed","Exchange St closed"]];function ao(){let i=ut("#planbody"),t=O.labels.length+(Fe?1:0);ut("#count").textContent=t||"",ut("#count").hidden=!t;let e=O.changes.size&&!qd||Fe&&!tn.arrive,n=!e&&h0(),s=(d,u,f)=>`<div class="seg" role="group">${u.map(([m,x])=>`<button data-${d}="${m}" aria-pressed="${m===f}">${x}</button>`).join("")}</div>`,r=(d,u)=>`<li><button data-street="${d.i}"><span>${$t(d.n)}</span><i><u class="${d.d>0?"up":"dn"}" style="width:${Math.max(4,Math.abs(d.d)/u*100)}%"></u></i><b>${Ce(Ni(Math.abs(d.d)))} ${d.d>0?"more":"fewer"}</b></button></li>`,o=n?.c,a=o?Math.max(1,o.up[0]?.d||0,-(o.down[0]?.d||0)):1,c=`<h3>Hearts of Pine game day</h3>${s("game",[["","No game"],["fitz","Fitzpatrick"],["cass","Cassidy Pt"]],Fe||"")}`;i.innerHTML=`
    ${Fe?c+s("phase",Object.entries(Ia).map(([d,u])=>[d,u[1]]),qn):""}
    ${O.labels.length?`<ul class="chgs">${O.labels.map((d,u)=>`<li>${$t(d.text)}<button data-rm="${u}" aria-label="Remove ${$t(d.text)}"><svg viewBox="0 0 20 20"><path d="M5 5l10 10M15 5L5 15"/></svg></button></li>`).join("")}</ul>`:""}
    ${e?'<p class="lead" role="status">Rerouting traffic\u2026</p>':""}
    ${n?`<div class="story ${n.v[0]}" role="status"><h3>${n.v[0]==="more"?"\u25B2 ":n.v[0]==="less"?"\u25BC ":""}${n.v[1]}</h3>${n.p.filter(Boolean).map(d=>`<p>${d}</p>`).join("")}</div>`:""}
    ${O.after&&!e?`${s("view",[["before","Normal"],["after",Fe?"Game day":"With change"],["diff","Difference"]],O.view)}
      ${o.up.length?`<h3>Busier streets</h3><ul class="bars2">${o.up.slice(0,5).map(d=>r(d,a)).join("")}</ul>`:""}${o.down.length?`<h3>Quieter streets</h3><ul class="bars2">${o.down.slice(0,4).map(d=>r(d,a)).join("")}</ul>`:""}
      ${o.up.length||o.down.length?`<small>Cars an hour on the block that changes most, ${tn[qn]?Ia[qn][2]:"at the busiest time of day"}.</small>`:""}`:""}
    ${Fe?`${e?"":d1()}<label class="rng">Fans who come by car <b>${Math.round(Pa*100)}%</b><input type="range" id="share" min="20" max="95" step="5" value="${Math.round(Pa*100)}"></label>
      <p class="note">${Fe==="fitz"?"A sold-out game as things are today, with 6,240 fans.":"A full house of 10,000 at the proposed stadium. On days without a game, a stadium adds almost no cars."} ${xh[Fe].where} Nobody has published how many fans drive, so that slider is a guess. Backups at lights and crowds crossing streets aren't modeled, so real delays could be longer.</p>`:`${c}${O.labels.length?"":'<p class="lead">Compare a normal night with a game today, or at the proposed stadium.</p>'}`}
    ${O.labels.length?"":`<h3>Street changes</h3><p class="lead">Pick one, or click any street.</p><ul class="pre">${r0.map((d,u)=>`<li><button data-pre="${u}"><strong>${d[0]}</strong><span>${d[1]}</span></button></li>`).join("")}</ul>`}
    ${O.after?'<p class="note"><strong>An estimate, not a forecast.</strong> It assumes people still make the same trips by car and take the quickest way.</p>':""}`;let l=(d,u)=>i.querySelectorAll(d).forEach(f=>f.onclick=()=>u(f));l("[data-pre]",d=>{let u=r0[d.dataset.pre];O.want="diff",ih(It.edges.flatMap((f,m)=>u[2](f)?[m]:[]),u[3],u[4]),As("traffic")}),l("[data-rm]",d=>{let u=O.labels[d.dataset.rm];O.undo=(O.undo||[]).concat([[new Map(O.changes),O.labels.slice()]]),u.ids.forEach(f=>O.changes.delete(f)),O.labels=O.labels.filter(f=>f!==u),O.want=O.view==="diff"?"diff":null,Da()}),l("[data-view]",d=>{O.view=d.dataset.view,O.mode!=="traffic"&&As("traffic"),mh()}),l("[data-game]",d=>Yd(d.dataset.game||null)),l("[data-phase]",d=>{O.want="diff",gi(Ia[d.dataset.phase][0]),vh(O.hour)===qn&&mh()}),l("[data-street]",d=>{let u=+d.dataset.street,f=It.edges[u].P,m=f[f.length>>1];Li({kind:"street",e:u}),ii([[m[0],0,m[1]],700,.9,Oe.getAzimuthalAngle()])});let h=ut("#share");h&&(h.oninput=()=>h.previousElementSibling.textContent=h.value+"%",h.onchange=()=>{Pa=h.value/100,O.want=O.view==="diff"?"diff":null,Da()}),f1(o)}Kt.panel=ao;var La=[];function f1(i){let t=ut("#tags");if(La=i&&O.view==="diff"&&O.mode==="traffic"?[...i.up.slice(0,4),...i.down.slice(0,3)]:[],Fe&&O.mode==="traffic"){let n=xh[Fe];La.unshift({here:[n.x,n.z],n:n.name})}t.innerHTML=La.map(n=>n.here?`<span class="here"><b>${$t(n.n)}</b>Kickoff 7 PM</span>`:`<span class="${n.d>0?"up":"dn"}"><b>${n.d>0?"\u25B2":"\u25BC"} ${Ce(Ni(Math.abs(n.d)))} ${n.d>0?"more":"fewer"}</b>${$t(n.n)}</span>`).join("")}function p1(){let i=ut("#tags");if(i.hidden=!La.length||O.mode!=="traffic",i.hidden)return;let t=[];La.forEach((e,n)=>{let s=It.edges[e.i],r=s?s.P.length>>1:0,o=i.children[n];e.here?Ps.set(e.here[0],Ee.h(...e.here)+16,e.here[1]):Ps.set(s.P[r][0],s.y[r]+4,s.P[r][1]),Ps.project(Te);let a=(Ps.x+1)/2*innerWidth,c=(1-Ps.y)/2*innerHeight,l=Ps.z<1&&Math.abs(Ps.x)<1&&Math.abs(Ps.y)<1&&!t.some(h=>Math.abs(h[0]-a)<118&&Math.abs(h[1]-c)<44);o.style.visibility=l?"":"hidden",l&&(t.push([a,c]),o.style.transform=`translate(${a.toFixed(1)}px,${c.toFixed(1)}px) translate(-50%,-100%)`)})}Kt.gameParking=(i,t)=>Fe&&i.game>0&&(t>=fn-1.5&&t<fn+1.95?(t-fn+1.5)/1.4>i.game:t>=fn+1.95&&t<fn+2.8&&(t-fn-1.95)/.8<i.game);Kt.game=()=>Fe;Kt.setGame=Yd;function u0(){Fe&&vh(O.hour)!==qn&&!ut("#plan").classList.contains("busy")&&tn.arrive&&((O.view==="after"||!O.after)&&(O.want="diff"),mh()),p1()}ut("#wk").addEventListener("change",()=>{Fe&&tn.arrive&&Da()});document.querySelectorAll("[data-mode]").forEach(i=>i.addEventListener("click",()=>O.after&&ao()));var d0={compare:_h,simulate:ph,setGame:Yd,story:h0,get sims(){return tn}};var Qd={};Th(Qd,{fillLots:()=>Mh,lotParking:()=>jd,lotsFrame:()=>Jd,spaces:()=>yh});var _0=await Qs("lots.json");await to;var g1=["#83888a","#b3a994","#8e9292","#b9b09c","#7f8587"].map(Zt),_1=[.3,.28,.24,.22,.26],x1=Zt("#e6e4dc"),v1=Zt("#dcb548"),y1=[.1,.08,.07,.07,.08,.12,.22,.42,.64,.76,.8,.81,.8,.8,.78,.74,.66,.54,.44,.38,.31,.24,.18,.13],M1=[.88,.9,.9,.9,.9,.87,.78,.62,.5,.45,.43,.43,.44,.44,.46,.52,.6,.7,.76,.8,.83,.85,.87,.88],b1=(i,t)=>{let e=Math.floor(t)%24;return i[e]+(i[(e+1)%24]-i[e])*(t-Math.floor(t))},yh=[],Kd=new In,x0=new ye,Zd=new ye,lo=260,Ua=new Map,S1=new ne,f0=new Ne,w1=new F,E1=new F(1,1,1),T1=new F(0,1,0);for(let[i,t]of _0.ground){let e=[];for(let n=0;n<t.length;n+=2)e.push([t[n]/10,t[n+1]/10]);Zs(x0,e,_1[i],g1[i],Ee,Qe?18:9)}for(let[i,t,e,n,s,r,o,a,c]of _0.rows){let l=t/10,h=e/10,d=[n/100,s/100],u=r/10*Math.PI/180,f=[Math.cos(u),Math.sin(u)],m=a/10,x=i===2?v1:x1;if(i){for(let _=0;_<=o;_++){let v=[l+d[0]*_,h+d[1]*_];Pi(Zd,[v,[v[0]+f[0]*m,v[1]+f[1]*m]],.12,.36,x,Ee)}c===1&&Pi(Zd,[[l+f[0]*m,h+f[1]*m],[l+d[0]*o+f[0]*m,h+d[1]*o+f[1]*m]],.12,.36,x,Ee)}let g=Rd(l+d[0]*o/2+f[0]*m/2,h+d[1]*o/2+f[1]*m/2),p=g>=0&&/home|apartment|resid|condo|family/i.test(ua(Me[g][3]).name);for(let _=0;_<o;_++){let v=yh.length,y=no(v+4e3),w=l+d[0]*(_+.5)+f[0]*(m/2+(y-.5)*.5),S=h+d[1]*(_+.5)+f[1]*(m/2+(y-.5)*.5),M=Ee.h(w,S)+.28,b=no(v+9e3)<.2?Math.PI:0,P=Math.atan2(Ee.h(w+f[0]*2,S+f[1]*2)-Ee.h(w-f[0]*2,S-f[1]*2),4)*(b?-1:1);f0.setFromAxisAngle(T1,-u+b+(y-.5)*.05).multiply(new Ne().setFromAxisAngle(new F(0,0,1),P));let R={x:w,z:S,p:g,home:p,painted:!!i,rank:no(v+77),m:S1.compose(w1.set(w,M,S),f0,E1).toArray(),c:Qi.paint().toArray()},L=`${Math.floor(w/lo)},${Math.floor(S/lo)}`;yh.push(R),(Ua.get(L)||Ua.set(L,{x:(Math.floor(w/lo)+.5)*lo,z:(Math.floor(S/lo)+.5)*lo,all:[]}).get(L)).all.push(R)}}var v0=(i,t)=>{let e=new ue(i.build(),t);return e.receiveShadow=!0,Kd.add(e),e},Na=new pe({vertexColors:!0,roughness:.95}),A1=new pe({color:"#b2b8b8",roughness:.95});Yr(Na,.6);var p0=v0(x0,Na),R1=v0(Zd,new pe({vertexColors:!0,roughness:.9,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}));for(let i of Ua.values())i.mesh=new On(kn.geometry,kn.material,i.all.length),i.mesh.frustumCulled=!1,i.mesh.receiveShadow=!0,i.mesh.castShadow=!Qe,i.mesh.setColorAt(0,new Pt),Kd.add(i.mesh);Ke.add(Kd);var C1=i=>b1(i.home?M1:y1,O.hour)*(O.weekend&&!i.home?.72:1),m0="",g0=null;function Mh(){for(let i of Ua.values()){let t=0;for(let e of i.all)e.rank<C1(e)&&!Kt.covered?.(e.x,e.z)&&(i.mesh.instanceMatrix.array.set(e.m,t*16),i.mesh.instanceColor.array.set(e.c,t*3),t++);i.mesh.count=t,i.mesh.instanceMatrix.needsUpdate=i.mesh.instanceColor.needsUpdate=!0}}function Jd(i,t){let e=`${Math.round(O.hour*8)},${O.weekend}`;e!==m0&&(m0=e,Mh()),g0!==O.mode&&(g0=O.mode,p0.material=O.mode==="model"?Na:A1);let n=/model|traffic|parking/.test(O.mode);p0.visible=n,R1.visible=n&&i<1500;let s=n&&i<3600,r=Qe?900:2600;for(let o of Ua.values())o.mesh.visible=s&&Math.hypot(o.x-t.x,o.z-t.z)<r+i*.4;Na.emissive.set("#b98552"),Na.emissiveIntensity=je.night.value*.07}function jd(i){let t=yh.filter(n=>n.p===i);if(!t.length)return"";let e=t.some(n=>n.painted);return we("Parking spaces off the street",`About ${Ce(t.length)}`,"o",e?"Counted from lines in the 2022 aerial photo":"A guess from the size of the lot. No painted lines show in the photo")}var P1=["east","southeast","south","southwest","west","northwest","north","northeast"],bh=(i,t)=>P1[Math.round(Math.atan2(t,i)/Math.PI*4+8)%8],tf=i=>{let t=i.P,e=t[0],n=t[t.length-1];return[n[0]-e[0],n[1]-e[1]]},Sh=3,y0=i=>It.edges.flatMap((t,e)=>t.n===It.edges[i].n?[e]:[]);function I1(i,t,e){let n=1/0,s=i.L/2;for(let r=0;r<i.P.length-1;r++){let[o,a]=i.P[r],[c,l]=i.P[r+1],h=c-o,d=l-a,u=h*h+d*d||1,f=Math.min(1,Math.max(0,((t-o)*h+(e-a)*d)/u)),m=(o+h*f-t)**2+(a+d*f-e)**2;m<n&&(n=m,s=i.S[r]+Math.sqrt(u)*f)}return s}var Oa=(i,t)=>`${i} lane${i>1?"s":""} ${t}`;function L1(i,t,e){let n=It.edges[i],s=O.whole?y0(i):[i],r=tf(n),[o,a]=[bh(...r),bh(-r[0],-r[1])];O.undo=(O.undo||[]).concat([[new Map(O.changes),O.labels.slice()]]).slice(-20);for(let u of s){let f=tf(It.edges[u]),m=f[0]*r[0]+f[1]*r[1]>=0===t,x=Wn(It.edges[u],O.changes.get(u)),g=Wn(It.edges[u]),p=m?x.f&&Math.min(Sh,Math.max(1,x.f+e)):x.f,_=m?x.b:x.b&&Math.min(Sh,Math.max(1,x.b+e));p===x.f&&_===x.b||(p===g.f&&_===g.b?O.changes.delete(u):O.changes.set(u,`L${p},${_}`))}let c=Wn(n,O.changes.get(i)),l=t?c.f:c.b,h=t?o:a,d=O.whole&&s.length>1?`${n.n}: ${Oa(l,h)} along the street`:`${n.n}: ${c.b?c.f?c.f===c.b?`${Oa(c.f,"each way")}`:`${c.f} ${o}, ${c.b} ${a}`:Oa(c.b,a):Oa(c.f,o)}${s.length===1&&y0(i).length>1?" (one block)":""}`;O.labels=O.labels.filter(u=>!u.ids.some(f=>s.includes(f))),s.some(u=>O.changes.has(u))&&O.labels.push({ids:s.filter(u=>O.changes.has(u)),text:d}),Kt.recalc?.()}function M0(i){let t=i.e,e=It.edges[t],n=document.querySelector("#info section"),s=Ue;if(!n||!s?.sim)return;let r=Wn(e,O.changes.get(t)),o=tf(e),a=[[!0,bh(...o),r.f],[!1,bh(-o[0],-o[1]),r.b]].filter(v=>v[2]>0);if(!a.length)return;let c=Math.max(e.lf+e.lb,Math.min(2*Sh,Math.floor(e.w/3.2))),l=(v,y,w,S,M)=>`<button data-live="${v}" aria-pressed="${!!w}"${M?` aria-label="${M}"`:""}${S?" disabled":""}>${y}</button>`,h=a.map(([v,y,w])=>`<span>${Oa(w,y)}</span>`+l(`${v?"f":"b"}-`,"\u2212",!1,w<=1,`One fewer lane heading ${y}`)+l(`${v?"f":"b"}+`,"+",!1,w>=Sh||r.f+r.b>=c,`One more lane heading ${y}`)).join(""),d=a.map(([v,y])=>{let w=s.blocked(t,v),S=s.canBlock(t,v);return l(`x${v?"f":"b"}`,`${w?S?"Close another lane":"Lane closed":"Close a lane"} heading ${y}`,w,!S)}).join(""),u=a.some(([v])=>s.blocked(t,v)),f=a.some(([v])=>s.canBlock(t,v))||u,m=s.live.limits.get(t),x=e.sp,g=[...new Set([x-10,x-5,x,x+5,x+10].filter(v=>v>=10&&v<=70))];n.insertAdjacentHTML("afterend",`<div id="live"><section><h3>Lanes</h3><div class="opts" style="grid-template-columns:minmax(0,1fr) 52px 52px;align-items:center">${h}</div></section>
<section><h3>Crash or roadwork</h3><div class="opts" style="grid-template-columns:1fr">${d}</div>${u?'<button class="link" data-live="clear">Clear the cones</button>':""}<small style="margin-top:6px">${f?"Only cars already driving react. Their routes stay the same.":"Cones need a block with two lanes one way. Use Closed instead."}</small></section>
<section><h3>Speed limit <span>Posted ${x} mph</span></h3><div class="opts" style="grid-template-columns:repeat(${g.length},1fr)">${g.map(v=>l(`s${v}`,`${v}`,(m||x)===v,!1,`${v} mph`)).join("")}</div></section></div>`);let p=document.getElementById("live"),_=i.x==null?null:I1(e,i.x,i.z);p.querySelectorAll("[data-live]").forEach(v=>v.onclick=()=>{let y=v.dataset.live;if(y==="clear")s.clearBlocks(t);else if(y[0]==="x")s.blockLane(t,y[1]==="f",_);else if(y[0]==="s")s.setLimit(t,+y.slice(1)===x?null:+y.slice(1));else{L1(t,y[0]==="f",y[1]==="+"?1:-1);return}es()})}Kt.card=i=>{i?.kind==="lot"&&i.p>=0&&(kd(i),Gd(i),ut("#info dl")?.insertAdjacentHTML("beforeend",jd(i.p))),i?.kind==="street"&&ut("#info section:last-child").insertAdjacentHTML("beforebegin",`<section>${Kr("Street parking","Signs from the city, the rest estimated")}<dl id="parkhere">${wa(i.e)}</dl></section>`),i?.kind==="street"&&M0(i),ro&&Cs()};Kt.legend=i=>i==="heights"?Bd():Dd();Kt.changed=()=>{Sa(),Ma()};Kt.frame=(i,t)=>{u0(),Id(i,t),Vd(),Jd(t,Te.position)};Kt.ghosts=()=>Mh();ut("#info").addEventListener("change",i=>{i.target.id==="whole"&&(ut("#parkhere").innerHTML=wa(O.sel.e))});Sa();oo();ao();Object.assign(window.twin,{lots:Qd,parking:Nd,planning:Xd,games:d0});
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
