var p_=Object.defineProperty;var fu=(i,t)=>{for(var e in t)p_(i,e,{get:t[e],enumerable:!0})};var li={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Mi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},qp=0,Xu=1,Yp=2;var cr=1,Zp=2,Qr=3,Us=0,Gn=1,Fi=2,hr=0,to=1,$u=2,qu=3,Yu=4,Kp=5;var ur=100,Jp=101,jp=102,Qp=103,tm=104,em=200,nm=201,im=202,sm=203,Zu=204,Ku=205,rm=206,om=207,am=208,lm=209,cm=210,hm=211,um=212,dm=213,fm=214,Ol=0,kl=1,Bl=2,Vr=3,zl=4,Hl=5,Gl=6,Vl=7,Ju=0,pm=1,mm=2,Oi=0,ju=1,Qu=2,td=3,ed=4,nd=5,id=6,ga=7;var sd=300,dr=301,eo=302,dc=303,fc=304,Wl=1e3,Pi=1001,Xl=1002,_n=1003,gm=1004;var xa=1005;var Bn=1006,pc=1007;var os=1008;var Sn=1009,rd=1010,od=1011,no=1012,mc=1013,Si=1014,Wn=1015,Qn=1016,gc=1017,xc=1018,fr=1020,ad=35902,ld=35899,cd=1021,hd=1022,wi=1023,is=1026,as=1027,pr=1028,_c=1029,Fs=1030,vc=1031;var yc=1033,_a=33776,va=33777,ya=33778,ba=33779,bc=35840,Mc=35841,Sc=35842,wc=35843,Ec=36196,Tc=37492,Ac=37496,Rc=37488,Cc=37489,Ma=37490,Pc=37491,Ic=37808,Lc=37809,Nc=37810,Dc=37811,Uc=37812,Fc=37813,Oc=37814,kc=37815,Bc=37816,zc=37817,Hc=37818,Gc=37819,Vc=37820,Wc=37821,Xc=36492,$c=36494,qc=36495,Yc=36283,Zc=36284,Sa=36285,Kc=36286;var Yo=2300,$l=2301,Ul=2302,Du=2303,Uu=2400,Fu=2401,Ou=2402;var xm=3200;var Jc=0,_m=1,ls="",Mn="srgb",Zo="srgb-linear",Ko="linear",Ee="srgb";var Fl=7680;var vm=519,ym=512,bm=513,Mm=514,ud=515,Sm=516,wm=517,dd=518,fd=519,Em=35044,pd=35048;var md="300 es",oi=2e3,Wr=2001;function m_(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function g_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Jo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Tm(){let i=Jo("canvas");return i.style.display="block",i}var gp={},Xr=null;function gd(...i){let t="THREE."+i.shift();Xr?Xr("log",t,...i):console.log(t,...i)}function Am(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Yt(...i){i=Am(i);let t="THREE."+i.shift();if(Xr)Xr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Zt(...i){i=Am(i);let t="THREE."+i.shift();if(Xr)Xr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Xo(...i){let t=i.join(" ");t in gp||(gp[t]=!0,Yt(...i))}function Rm(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Cm={[Ol]:Ol,[Bl]:Gl,[zl]:zl,[Vr]:Hl,[kl]:kl,[Gl]:Bl,[Vl]:Vl,[Hl]:Vr},_i=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xp=1234567,$o=Math.PI/180,$r=180/Math.PI;function io(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(An[i&255]+An[i>>8&255]+An[i>>16&255]+An[i>>24&255]+"-"+An[t&255]+An[t>>8&255]+"-"+An[t>>16&15|64]+An[t>>24&255]+"-"+An[e&63|128]+An[e>>8&255]+"-"+An[e>>16&255]+An[e>>24&255]+An[n&255]+An[n>>8&255]+An[n>>16&255]+An[n>>24&255]).toLowerCase()}function de(i,t,e){return Math.max(t,Math.min(e,i))}function xd(i,t){return(i%t+t)%t}function x_(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function __(i,t,e){return i!==t?(e-i)/(t-i):0}function qo(i,t,e){return(1-e)*i+e*t}function v_(i,t,e,n){return qo(i,t,1-Math.exp(-e*n))}function y_(i,t=1){return t-Math.abs(xd(i,t*2)-t)}function b_(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function M_(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function S_(i,t){return i+Math.floor(Math.random()*(t-i+1))}function w_(i,t){return i+Math.random()*(t-i)}function E_(i){return i*(.5-Math.random())}function T_(i){i!==void 0&&(xp=i);let t=xp+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function A_(i){return i*$o}function R_(i){return i*$r}function C_(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function P_(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function _d(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function I_(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),d=r((t-n)/2),u=o((t-n)/2),f=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*d,c*u,a*l);break;case"YZY":i.set(c*u,a*h,c*d,a*l);break;case"ZXZ":i.set(c*d,c*u,a*h,a*l);break;case"XZX":i.set(a*h,c*p,c*f,a*l);break;case"YXY":i.set(c*f,a*h,c*p,a*l);break;case"ZYZ":i.set(c*p,c*f,a*h,a*l);break;default:Yt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function vd(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Pm(i,t){if(t.constructor===Float32Array)return i;let e=vd(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Im(i,t){if(t.constructor===Float32Array)return i;let e=vd(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var ki={DEG2RAD:$o,RAD2DEG:$r,generateUUID:io,clamp:de,euclideanModulo:xd,mapLinear:x_,inverseLerp:__,lerp:qo,damp:v_,pingpong:y_,smoothstep:b_,smootherstep:M_,randInt:S_,randFloat:w_,randFloatSpread:E_,seededRandom:T_,degToRad:A_,radToDeg:R_,isPowerOfTwo:C_,ceilPowerOfTwo:P_,floorPowerOfTwo:_d,setQuaternionFromProperEuler:I_,normalize:Im,denormalize:Pm},Ut=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ie=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3],u=r[o+0],f=r[o+1],p=r[o+2],x=r[o+3];if(d!==x||c!==u||l!==f||h!==p){let g=c*u+l*f+h*p+d*x;g<0&&(u=-u,f=-f,p=-p,x=-x,g=-g);let m=1-a;if(g<.9995){let _=Math.acos(g),v=Math.sin(_);m=Math.sin(m*_)/v,a=Math.sin(a*_)/v,c=c*m+u*a,l=l*m+f*a,h=h*m+p*a,d=d*m+x*a}else{c=c*m+u*a,l=l*m+f*a,h=h*m+p*a,d=d*m+x*a;let _=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=_,l*=_,h*=_,d*=_}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[o],u=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+h*d+c*f-l*u,t[e+1]=c*p+h*u+l*d-a*f,t[e+2]=l*p+h*f+a*u-c*d,t[e+3]=h*p-a*d-c*u-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),d=a(r/2),u=c(n/2),f=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=u*h*d+l*f*p,this._y=l*f*d-u*h*p,this._z=l*h*p+u*f*d,this._w=l*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+l*f*p,this._y=l*f*d-u*h*p,this._z=l*h*p-u*f*d,this._w=l*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-l*f*p,this._y=l*f*d+u*h*p,this._z=l*h*p+u*f*d,this._w=l*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-l*f*p,this._y=l*f*d+u*h*p,this._z=l*h*p-u*f*d,this._w=l*h*d+u*f*p;break;case"YZX":this._x=u*h*d+l*f*p,this._y=l*f*d+u*h*p,this._z=l*h*p-u*f*d,this._w=l*h*d-u*f*p;break;case"XZY":this._x=u*h*d-l*f*p,this._y=l*f*d-u*h*p,this._z=l*h*p+u*f*d,this._w=l*h*d+u*f*p;break;default:Yt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(de(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(_p.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(_p.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+c*l+o*d-a*h,this.y=n+c*h+a*l-r*d,this.z=s+c*d+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return pu.copy(this).projectOnVector(t),this.sub(pu)}reflect(t){return this.sub(pu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},pu=new F,_p=new Ie,Qt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],f=n[5],p=n[8],x=s[0],g=s[3],m=s[6],_=s[1],v=s[4],y=s[7],M=s[2],w=s[5],b=s[8];return r[0]=o*x+a*_+c*M,r[3]=o*g+a*v+c*w,r[6]=o*m+a*y+c*b,r[1]=l*x+h*_+d*M,r[4]=l*g+h*v+d*w,r[7]=l*m+h*y+d*b,r[2]=u*x+f*_+p*M,r[5]=u*g+f*v+p*w,r[8]=u*m+f*y+p*b,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=h*o-a*l,u=a*c-h*r,f=l*r-o*c,p=e*d+n*u+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=d*x,t[1]=(s*l-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=u*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return Xo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(mu.makeScale(t,e)),this}rotate(t){return Xo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(mu.makeRotation(-t)),this}translate(t,e){return Xo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(mu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},mu=new Qt,vp=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yp=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function L_(){let i={enabled:!0,workingColorSpace:Zo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ee&&(s.r=ns(s.r),s.g=ns(s.g),s.b=ns(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ee&&(s.r=Gr(s.r),s.g=Gr(s.g),s.b=Gr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ls?Ko:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Zo]:{primaries:t,whitePoint:n,transfer:Ko,toXYZ:vp,fromXYZ:yp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Mn},outputColorSpaceConfig:{drawingBufferColorSpace:Mn}},[Mn]:{primaries:t,whitePoint:n,transfer:Ee,toXYZ:vp,fromXYZ:yp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Mn}}}),i}var me=L_();function ns(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Gr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Rr,ql=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Rr===void 0&&(Rr=Jo("canvas")),Rr.width=t.width,Rr.height=t.height;let s=Rr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Rr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Jo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ns(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ns(e[n]/255)*255):e[n]=ns(e[n]);return{data:e,width:t.width,height:t.height}}else return Yt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},N_=0,qr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:N_++}),this.uuid=io(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(gu(s[o].image)):r.push(gu(s[o]))}else r=gu(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function gu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ql.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Yt("Texture: Unable to serialize Texture."),{})}var D_=0,xu=new F,zn=class i extends _i{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Pi,s=Pi,r=Bn,o=os,a=wi,c=Sn,l=i.DEFAULT_ANISOTROPY,h=ls){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:D_++}),this.uuid=io(),this.name="",this.source=new qr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ut(0,0),this.repeat=new Ut(1,1),this.center=new Ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(xu).x}get height(){return this.source.getSize(xu).y}get depth(){return this.source.getSize(xu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Yt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Yt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==sd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Wl:t.x=t.x-Math.floor(t.x);break;case Pi:t.x=t.x<0?0:1;break;case Xl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Wl:t.y=t.y-Math.floor(t.y);break;case Pi:t.y=t.y<0?0:1;break;case Xl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};zn.DEFAULT_IMAGE=null;zn.DEFAULT_MAPPING=sd;zn.DEFAULT_ANISOTROPY=1;var ke=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],p=c[9],x=c[2],g=c[6],m=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(p+g)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(l+1)/2,y=(f+1)/2,M=(m+1)/2,w=(h+u)/4,b=(d+x)/4,S=(p+g)/4;return v>y&&v>M?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=w/n,r=b/n):y>M?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=w/s,r=S/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=b/r,s=S/r),this.set(n,s,r,e),this}let _=Math.sqrt((g-p)*(g-p)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(d-x)/_,this.z=(u-h)/_,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this.w=de(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this.w=de(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Yl=class extends _i{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ke(0,0,t,e),this.scissorTest=!1,this.viewport=new ke(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new zn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Bn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new qr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hn=class extends Yl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},jo=class extends zn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Zl=class extends zn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ne=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,c,l,h,d,u,f,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,d,u,f,p,x,g)}set(t,e,n,s,r,o,a,c,l,h,d,u,f,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Cr.setFromMatrixColumn(t,0).length(),r=1/Cr.setFromMatrixColumn(t,1).length(),o=1/Cr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*h,f=o*d,p=a*h,x=a*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=f+p*l,e[5]=u-x*l,e[9]=-a*c,e[2]=x-u*l,e[6]=p+f*l,e[10]=o*c}else if(t.order==="YXZ"){let u=c*h,f=c*d,p=l*h,x=l*d;e[0]=u+x*a,e[4]=p*a-f,e[8]=o*l,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=x+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*h,f=c*d,p=l*h,x=l*d;e[0]=u-x*a,e[4]=-o*d,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=x-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*h,f=o*d,p=a*h,x=a*d;e[0]=c*h,e[4]=p*l-f,e[8]=u*l+x,e[1]=c*d,e[5]=x*l+u,e[9]=f*l-p,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,f=o*l,p=a*c,x=a*l;e[0]=c*h,e[4]=x-u*d,e[8]=p*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*d+p,e[10]=u-x*d}else if(t.order==="XZY"){let u=o*c,f=o*l,p=a*c,x=a*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=u*d+x,e[5]=o*h,e[9]=f*d-p,e[2]=p*d-f,e[6]=a*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(U_,t,F_)}lookAt(t,e,n){let s=this.elements;return Yn.subVectors(t,e),Yn.lengthSq()===0&&(Yn.z=1),Yn.normalize(),bs.crossVectors(n,Yn),bs.lengthSq()===0&&(Math.abs(n.z)===1?Yn.x+=1e-4:Yn.z+=1e-4,Yn.normalize(),bs.crossVectors(n,Yn)),bs.normalize(),dl.crossVectors(Yn,bs),s[0]=bs.x,s[4]=dl.x,s[8]=Yn.x,s[1]=bs.y,s[5]=dl.y,s[9]=Yn.y,s[2]=bs.z,s[6]=dl.z,s[10]=Yn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],f=n[13],p=n[2],x=n[6],g=n[10],m=n[14],_=n[3],v=n[7],y=n[11],M=n[15],w=s[0],b=s[4],S=s[8],R=s[12],A=s[1],I=s[5],C=s[9],H=s[13],N=s[2],X=s[6],W=s[10],P=s[14],q=s[3],G=s[7],$=s[11],Z=s[15];return r[0]=o*w+a*A+c*N+l*q,r[4]=o*b+a*I+c*X+l*G,r[8]=o*S+a*C+c*W+l*$,r[12]=o*R+a*H+c*P+l*Z,r[1]=h*w+d*A+u*N+f*q,r[5]=h*b+d*I+u*X+f*G,r[9]=h*S+d*C+u*W+f*$,r[13]=h*R+d*H+u*P+f*Z,r[2]=p*w+x*A+g*N+m*q,r[6]=p*b+x*I+g*X+m*G,r[10]=p*S+x*C+g*W+m*$,r[14]=p*R+x*H+g*P+m*Z,r[3]=_*w+v*A+y*N+M*q,r[7]=_*b+v*I+y*X+M*G,r[11]=_*S+v*C+y*W+M*$,r[15]=_*R+v*H+y*P+M*Z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],x=t[7],g=t[11],m=t[15],_=c*f-l*u,v=a*f-l*d,y=a*u-c*d,M=o*f-l*h,w=o*u-c*h,b=o*d-a*h;return e*(x*_-g*v+m*y)-n*(p*_-g*M+m*w)+s*(p*v-x*M+m*b)-r*(p*y-x*w+g*b)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],h=t[10];return e*(o*h-a*l)-n*(r*h-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],x=t[13],g=t[14],m=t[15],_=e*a-n*o,v=e*c-s*o,y=e*l-r*o,M=n*c-s*a,w=n*l-r*a,b=s*l-r*c,S=h*x-d*p,R=h*g-u*p,A=h*m-f*p,I=d*g-u*x,C=d*m-f*x,H=u*m-f*g,N=_*H-v*C+y*I+M*A-w*R+b*S;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/N;return t[0]=(a*H-c*C+l*I)*X,t[1]=(s*C-n*H-r*I)*X,t[2]=(x*b-g*w+m*M)*X,t[3]=(u*w-d*b-f*M)*X,t[4]=(c*A-o*H-l*R)*X,t[5]=(e*H-s*A+r*R)*X,t[6]=(g*y-p*b-m*v)*X,t[7]=(h*b-u*y+f*v)*X,t[8]=(o*C-a*A+l*S)*X,t[9]=(n*A-e*C-r*S)*X,t[10]=(p*w-x*y+m*_)*X,t[11]=(d*y-h*w-f*_)*X,t[12]=(a*R-o*I-c*S)*X,t[13]=(e*I-n*R+s*S)*X,t[14]=(x*v-p*M-g*_)*X,t[15]=(h*M-d*v+u*_)*X,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,d=a+a,u=r*l,f=r*h,p=r*d,x=o*h,g=o*d,m=a*d,_=c*l,v=c*h,y=c*d,M=n.x,w=n.y,b=n.z;return s[0]=(1-(x+m))*M,s[1]=(f+y)*M,s[2]=(p-v)*M,s[3]=0,s[4]=(f-y)*w,s[5]=(1-(u+m))*w,s[6]=(g+_)*w,s[7]=0,s[8]=(p+v)*b,s[9]=(g-_)*b,s[10]=(1-(u+x))*b,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Cr.set(s[0],s[1],s[2]).length(),a=Cr.set(s[4],s[5],s[6]).length(),c=Cr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),mi.copy(this);let l=1/o,h=1/a,d=1/c;return mi.elements[0]*=l,mi.elements[1]*=l,mi.elements[2]*=l,mi.elements[4]*=h,mi.elements[5]*=h,mi.elements[6]*=h,mi.elements[8]*=d,mi.elements[9]*=d,mi.elements[10]*=d,e.setFromRotationMatrix(mi),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,s,r,o,a=oi,c=!1){let l=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),p,x;if(c)p=r/(o-r),x=o*r/(o-r);else if(a===oi)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Wr)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=oi,c=!1){let l=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),p,x;if(c)p=1/(o-r),x=o/(o-r);else if(a===oi)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===Wr)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Cr=new F,mi=new ne,U_=new F(0,0,0),F_=new F(1,1,1),bs=new F,dl=new F,Yn=new F,bp=new ne,Mp=new Ie,vi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(de(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-de(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(de(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-de(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(de(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-de(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Yt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return bp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(bp,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Mp.setFromEuler(this),this.setFromQuaternion(Mp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vi.DEFAULT_ORDER="XYZ";var Yr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},O_=0,Sp=new F,Pr=new Ie,Ji=new ne,fl=new F,ko=new F,k_=new F,B_=new Ie,wp=new F(1,0,0),Ep=new F(0,1,0),Tp=new F(0,0,1),Ap={type:"added"},z_={type:"removed"},Ir={type:"childadded",child:null},_u={type:"childremoved",child:null},Cn=class i extends _i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:O_++}),this.uuid=io(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new F,e=new vi,n=new Ie,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ne},normalMatrix:{value:new Qt}}),this.matrix=new ne,this.matrixWorld=new ne,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Yr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Pr.setFromAxisAngle(t,e),this.quaternion.multiply(Pr),this}rotateOnWorldAxis(t,e){return Pr.setFromAxisAngle(t,e),this.quaternion.premultiply(Pr),this}rotateX(t){return this.rotateOnAxis(wp,t)}rotateY(t){return this.rotateOnAxis(Ep,t)}rotateZ(t){return this.rotateOnAxis(Tp,t)}translateOnAxis(t,e){return Sp.copy(t).applyQuaternion(this.quaternion),this.position.add(Sp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(wp,t)}translateY(t){return this.translateOnAxis(Ep,t)}translateZ(t){return this.translateOnAxis(Tp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ji.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?fl.copy(t):fl.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ko.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ji.lookAt(ko,fl,this.up):Ji.lookAt(fl,ko,this.up),this.quaternion.setFromRotationMatrix(Ji),s&&(Ji.extractRotation(s.matrixWorld),Pr.setFromRotationMatrix(Ji),this.quaternion.premultiply(Pr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ap),Ir.child=t,this.dispatchEvent(Ir),Ir.child=null):Zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(z_),_u.child=t,this.dispatchEvent(_u),_u.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ji.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ji.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ji),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ap),Ir.child=t,this.dispatchEvent(Ir),Ir.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ko,t,k_),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ko,B_,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Cn.DEFAULT_UP=new F(0,1,0);Cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var on=class extends Cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},H_={type:"move"},Zr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new on,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new on,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new on,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),m=this._getHandJoint(l,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;l.inputState.pinching&&u>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(H_)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new on;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Lm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ms={h:0,s:0,l:0},pl={h:0,s:0,l:0};function vu(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var At=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Mn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=me.workingColorSpace){return this.r=t,this.g=e,this.b=n,me.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=me.workingColorSpace){if(t=xd(t,1),e=de(e,0,1),n=de(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=vu(o,r,t+1/3),this.g=vu(o,r,t),this.b=vu(o,r,t-1/3)}return me.colorSpaceToWorking(this,s),this}setStyle(t,e=Mn){function n(r){r!==void 0&&parseFloat(r)<1&&Yt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Yt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Yt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Mn){let n=Lm[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Yt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ns(t.r),this.g=ns(t.g),this.b=ns(t.b),this}copyLinearToSRGB(t){return this.r=Gr(t.r),this.g=Gr(t.g),this.b=Gr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Mn){return me.workingToColorSpace(Rn.copy(this),t),Math.round(de(Rn.r*255,0,255))*65536+Math.round(de(Rn.g*255,0,255))*256+Math.round(de(Rn.b*255,0,255))}getHexString(t=Mn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.workingToColorSpace(Rn.copy(this),e);let n=Rn.r,s=Rn.g,r=Rn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=me.workingColorSpace){return me.workingToColorSpace(Rn.copy(this),e),t.r=Rn.r,t.g=Rn.g,t.b=Rn.b,t}getStyle(t=Mn){me.workingToColorSpace(Rn.copy(this),t);let e=Rn.r,n=Rn.g,s=Rn.b;return t!==Mn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ms),this.setHSL(Ms.h+t,Ms.s+e,Ms.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ms),t.getHSL(pl);let n=qo(Ms.h,pl.h,e),s=qo(Ms.s,pl.s,e),r=qo(Ms.l,pl.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Rn=new At;At.NAMES=Lm;var Qo=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new At(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},As=class extends Cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vi,this.environmentIntensity=1,this.environmentRotation=new vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},gi=new F,ji=new F,yu=new F,Qi=new F,Lr=new F,Nr=new F,Rp=new F,bu=new F,Mu=new F,Su=new F,wu=new ke,Eu=new ke,Tu=new ke,Ts=class i{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),gi.subVectors(t,e),s.cross(gi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){gi.subVectors(s,e),ji.subVectors(n,e),yu.subVectors(t,e);let o=gi.dot(gi),a=gi.dot(ji),c=gi.dot(yu),l=ji.dot(ji),h=ji.dot(yu),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(l*c-a*h)*u,p=(o*h-a*c)*u;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Qi)===null?!1:Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Qi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Qi.x),c.addScaledVector(o,Qi.y),c.addScaledVector(a,Qi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return wu.setScalar(0),Eu.setScalar(0),Tu.setScalar(0),wu.fromBufferAttribute(t,e),Eu.fromBufferAttribute(t,n),Tu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(wu,r.x),o.addScaledVector(Eu,r.y),o.addScaledVector(Tu,r.z),o}static isFrontFacing(t,e,n,s){return gi.subVectors(n,e),ji.subVectors(t,e),gi.cross(ji).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return gi.subVectors(this.c,this.b),ji.subVectors(this.a,this.b),gi.cross(ji).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Lr.subVectors(s,n),Nr.subVectors(r,n),bu.subVectors(t,n);let c=Lr.dot(bu),l=Nr.dot(bu);if(c<=0&&l<=0)return e.copy(n);Mu.subVectors(t,s);let h=Lr.dot(Mu),d=Nr.dot(Mu);if(h>=0&&d<=h)return e.copy(s);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),e.copy(n).addScaledVector(Lr,o);Su.subVectors(t,r);let f=Lr.dot(Su),p=Nr.dot(Su);if(p>=0&&f<=p)return e.copy(r);let x=f*l-c*p;if(x<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(n).addScaledVector(Nr,a);let g=h*p-f*d;if(g<=0&&d-h>=0&&f-p>=0)return Rp.subVectors(r,s),a=(d-h)/(d-h+(f-p)),e.copy(s).addScaledVector(Rp,a);let m=1/(g+x+u);return o=x*m,a=u*m,e.copy(n).addScaledVector(Lr,o).addScaledVector(Nr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ii=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(xi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(xi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=xi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,xi):xi.fromBufferAttribute(r,o),xi.applyMatrix4(t.matrixWorld),this.expandByPoint(xi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ml.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ml.copy(n.boundingBox)),ml.applyMatrix4(t.matrixWorld),this.union(ml)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,xi),xi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Bo),gl.subVectors(this.max,Bo),Dr.subVectors(t.a,Bo),Ur.subVectors(t.b,Bo),Fr.subVectors(t.c,Bo),Ss.subVectors(Ur,Dr),ws.subVectors(Fr,Ur),tr.subVectors(Dr,Fr);let e=[0,-Ss.z,Ss.y,0,-ws.z,ws.y,0,-tr.z,tr.y,Ss.z,0,-Ss.x,ws.z,0,-ws.x,tr.z,0,-tr.x,-Ss.y,Ss.x,0,-ws.y,ws.x,0,-tr.y,tr.x,0];return!Au(e,Dr,Ur,Fr,gl)||(e=[1,0,0,0,1,0,0,0,1],!Au(e,Dr,Ur,Fr,gl))?!1:(xl.crossVectors(Ss,ws),e=[xl.x,xl.y,xl.z],Au(e,Dr,Ur,Fr,gl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,xi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(xi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ts[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ts[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ts[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ts[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ts[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ts[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ts[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ts[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ts),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ts=[new F,new F,new F,new F,new F,new F,new F,new F],xi=new F,ml=new Ii,Dr=new F,Ur=new F,Fr=new F,Ss=new F,ws=new F,tr=new F,Bo=new F,gl=new F,xl=new F,er=new F;function Au(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){er.fromArray(i,r);let a=s.x*Math.abs(er.x)+s.y*Math.abs(er.y)+s.z*Math.abs(er.z),c=t.dot(er),l=e.dot(er),h=n.dot(er);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var rn=new F,_l=new Ut,G_=0,Je=class extends _i{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:G_++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Em,this.updateRanges=[],this.gpuType=Wn,this.version=0,this._normalizationScale=t!==void 0?vd(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)_l.fromBufferAttribute(this,e),_l.applyMatrix3(t),this.setXY(e,_l.x,_l.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix3(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix4(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyNormalMatrix(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.transformDirection(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Pm(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Im(t,this.array)}};var ta=class extends Je{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ea=class extends Je{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var he=class extends Je{constructor(t,e,n){super(new Float32Array(t),e,n)}},V_=new Ii,zo=new F,Ru=new F,Rs=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):V_.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;zo.subVectors(t,this.center);let e=zo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(zo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ru.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(zo.copy(t.center).add(Ru)),this.expandByPoint(zo.copy(t.center).sub(Ru))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},W_=0,ri=new ne,Cu=new Cn,Or=new F,Zn=new Ii,Ho=new Ii,xn=new F,tn=class i extends _i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:W_++}),this.uuid=io(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(m_(t)?ea:ta)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ri.makeRotationFromQuaternion(t),this.applyMatrix4(ri),this}rotateX(t){return ri.makeRotationX(t),this.applyMatrix4(ri),this}rotateY(t){return ri.makeRotationY(t),this.applyMatrix4(ri),this}rotateZ(t){return ri.makeRotationZ(t),this.applyMatrix4(ri),this}translate(t,e,n){return ri.makeTranslation(t,e,n),this.applyMatrix4(ri),this}scale(t,e,n){return ri.makeScale(t,e,n),this.applyMatrix4(ri),this}lookAt(t){return Cu.lookAt(t),Cu.updateMatrix(),this.applyMatrix4(Cu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Or).negate(),this.translate(Or.x,Or.y,Or.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new he(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Yt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Zn.setFromBufferAttribute(r),this.morphTargetsRelative?(xn.addVectors(this.boundingBox.min,Zn.min),this.boundingBox.expandByPoint(xn),xn.addVectors(this.boundingBox.max,Zn.max),this.boundingBox.expandByPoint(xn)):(this.boundingBox.expandByPoint(Zn.min),this.boundingBox.expandByPoint(Zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(Zn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ho.setFromBufferAttribute(a),this.morphTargetsRelative?(xn.addVectors(Zn.min,Ho.min),Zn.expandByPoint(xn),xn.addVectors(Zn.max,Ho.max),Zn.expandByPoint(xn)):(Zn.expandByPoint(Ho.min),Zn.expandByPoint(Ho.max))}Zn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)xn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(xn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)xn.fromBufferAttribute(a,l),c&&(Or.fromBufferAttribute(t,l),xn.add(Or)),s=Math.max(s,n.distanceToSquared(xn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Je(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let R=0;R<n.count;R++)a[R]=new F,c[R]=new F;let h=new F,d=new F,u=new F,f=new Ut,p=new Ut,x=new Ut,g=new F,m=new F;function _(R,A,I){l[R]=l[A]=l[I]=1,h.fromBufferAttribute(n,R),d.fromBufferAttribute(n,A),u.fromBufferAttribute(n,I),f.fromBufferAttribute(r,R),p.fromBufferAttribute(r,A),x.fromBufferAttribute(r,I),d.sub(h),u.sub(h),p.sub(f),x.sub(f);let C=1/(p.x*x.y-x.x*p.y);isFinite(C)&&(g.copy(d).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(C),m.copy(u).multiplyScalar(p.x).addScaledVector(d,-x.x).multiplyScalar(C),a[R].add(g),a[A].add(g),a[I].add(g),c[R].add(m),c[A].add(m),c[I].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let R=0,A=v.length;R<A;++R){let I=v[R],C=I.start,H=I.count;for(let N=C,X=C+H;N<X;N+=3)_(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let y=new F,M=new F,w=new F,b=new F;function S(R){w.fromBufferAttribute(s,R),b.copy(w);let A=a[R];y.copy(A),y.sub(w.multiplyScalar(w.dot(A))).normalize(),M.crossVectors(b,A);let C=M.dot(c[R])<0?-1:1;o.setXYZW(R,y.x,y.y,y.z,C)}for(let R=0,A=n.count;R<A;++R)l[R]&&S(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Je(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new F,r=new F,o=new F,a=new F,c=new F,l=new F,h=new F,d=new F;if(t)for(let u=0,f=t.count;u<f;u+=3){let p=t.getX(u+0),x=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)xn.fromBufferAttribute(t,e),xn.normalize(),t.setXYZ(e,xn.x,xn.y,xn.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,d=a.normalized,u=new l.constructor(c.length*h),f=0,p=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*h;for(let m=0;m<h;m++)u[p++]=l[f++]}return new Je(u,h,d)}if(this.index===null)return Yt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,d=l.length;h<d;h++){let u=l[h],f=t(u,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let f=l[d];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],d=r[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Pu=new F,X_=new F,$_=new Qt,On=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Pu.subVectors(n,e).cross(X_.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Pu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||$_.getNormalMatrix(t),s=this.coplanarPoint(Pu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},q_=0,Cs=class extends _i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:q_++}),this.uuid=io(),this.name="",this.type="Material",this.blending=to,this.side=Us,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zu,this.blendDst=Ku,this.blendEquation=ur,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new At(0,0,0),this.blendAlpha=0,this.depthFunc=Vr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fl,this.stencilZFail=Fl,this.stencilZPass=Fl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Yt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Yt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new At().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new On().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ut().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ut().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var es=new F,Iu=new F,vl=new F,yl=new F,sr=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,es)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=es.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(es.copy(this.origin).addScaledVector(this.direction,e),es.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Iu.copy(t).add(e).multiplyScalar(.5),vl.copy(e).sub(t).normalize(),yl.copy(this.origin).sub(Iu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(vl),a=yl.dot(this.direction),c=-yl.dot(vl),l=yl.lengthSq(),h=Math.abs(1-o*o),d,u,f,p;if(h>0)if(d=o*c-a,u=o*a-c,p=r*h,d>=0)if(u>=-p)if(u<=p){let x=1/h;d*=x,u*=x,f=d*(d+o*u+2*a)+u*(o*d+u+2*c)+l}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u<=-p?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l):u<=p?(d=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Iu).addScaledVector(vl,u),f}intersectSphere(t,e){if(t.radius<0)return null;es.subVectors(t.center,this.origin);let n=es.dot(this.direction),s=es.dot(es)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,es)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,d=t.x-o.x,u=t.y-o.y,f=t.z-o.z,p=e.x-o.x,x=e.y-o.y,g=e.z-o.z,m=n.x-o.x,_=n.y-o.y,v=n.z-o.z,y=Math.abs(c),M=Math.abs(l),w=Math.abs(h),b,S,R,A,I,C,H,N,X,W,P,q;if(y>=M&&y>=w?(R=c,C=d,X=p,q=m,c>=0?(b=l,S=h,A=u,I=f,H=x,N=g,W=_,P=v):(b=h,S=l,A=f,I=u,H=g,N=x,W=v,P=_)):M>=w?(R=l,C=u,X=x,q=_,l>=0?(b=h,S=c,A=f,I=d,H=g,N=p,W=v,P=m):(b=c,S=h,A=d,I=f,H=p,N=g,W=m,P=v)):(R=h,C=f,X=g,q=v,h>=0?(b=c,S=l,A=d,I=u,H=p,N=x,W=m,P=_):(b=l,S=c,A=u,I=d,H=x,N=p,W=_,P=m)),R===0)return null;let G=b/R,$=S/R,Z=1/R,U=A-G*C,nt=I-$*C,B=H-G*X,et=N-$*X,rt=W-G*q,at=P-$*q,D=rt*et-at*B,J=U*at-nt*rt,ht=B*nt-et*U;if(s){if(D<0||J<0||ht<0)return null}else if((D<0||J<0||ht<0)&&(D>0||J>0||ht>0))return null;let Q=D+J+ht;if(Q===0)return null;let dt=Z*(D*C+J*X+ht*q);return(Q>0?dt<0:dt>0)?null:this.at(dt/Q,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ai=class extends Cs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new At(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.combine=Ju,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Cp=new ne,nr=new sr,bl=new Rs,Pp=new F,Ml=new F,Sl=new F,wl=new F,Lu=new F,El=new F,Ip=new F,Tl=new F,ae=class extends Cn{constructor(t=new tn,e=new ai){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){El.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],d=r[c];h!==0&&(Lu.fromBufferAttribute(d,t),o?El.addScaledVector(Lu,h):El.addScaledVector(Lu.sub(e),h))}e.add(El)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),bl.copy(n.boundingSphere),bl.applyMatrix4(r),nr.copy(t.ray).recast(t.near),!(bl.containsPoint(nr.origin)===!1&&(nr.intersectSphere(bl,Pp)===null||nr.origin.distanceToSquared(Pp)>(t.far-t.near)**2))&&(Cp.copy(r).invert(),nr.copy(t.ray).applyMatrix4(Cp),!(n.boundingBox!==null&&nr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,nr)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){let g=u[p],m=o[g.materialIndex],_=Math.max(g.start,f.start),v=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let y=_,M=v;y<M;y+=3){let w=a.getX(y),b=a.getX(y+1),S=a.getX(y+2);s=Al(this,m,t,n,l,h,d,w,b,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let _=a.getX(g),v=a.getX(g+1),y=a.getX(g+2);s=Al(this,o,t,n,l,h,d,_,v,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){let g=u[p],m=o[g.materialIndex],_=Math.max(g.start,f.start),v=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let y=_,M=v;y<M;y+=3){let w=y,b=y+1,S=y+2;s=Al(this,m,t,n,l,h,d,w,b,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let _=g,v=g+1,y=g+2;s=Al(this,o,t,n,l,h,d,_,v,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Y_(i,t,e,n,s,r,o,a){let c;if(t.side===Gn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Us,a),c===null)return null;Tl.copy(a),Tl.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Tl);return l<e.near||l>e.far?null:{distance:l,point:Tl.clone(),object:i}}function Al(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Ml),i.getVertexPosition(c,Sl),i.getVertexPosition(l,wl);let h=Y_(i,t,e,n,Ml,Sl,wl,Ip);if(h){let d=new F;Ts.getBarycoord(Ip,Ml,Sl,wl,d),s&&(h.uv=Ts.getInterpolatedAttribute(s,a,c,l,d,new Ut)),r&&(h.uv1=Ts.getInterpolatedAttribute(r,a,c,l,d,new Ut)),o&&(h.normal=Ts.getInterpolatedAttribute(o,a,c,l,d,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new F,materialIndex:0};Ts.getNormal(Ml,Sl,wl,u.normal),h.face=u,h.barycoord=d}return h}var na=class extends zn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=_n,h=_n,d,u){super(null,o,a,c,l,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Li=class extends Je{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},kr=new ne,Lp=new ne,Rl=[],Np=new Ii,Z_=new ne,Go=new ae,Vo=new Rs,Pn=class extends ae{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Li(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Z_)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ii),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,kr),Np.copy(t.boundingBox).applyMatrix4(kr),this.boundingBox.union(Np)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Rs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,kr),Vo.copy(t.boundingSphere).applyMatrix4(kr),this.boundingSphere.union(Vo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Go.geometry=this.geometry,Go.material=this.material,Go.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vo.copy(this.boundingSphere),Vo.applyMatrix4(n),t.ray.intersectsSphere(Vo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,kr),Lp.multiplyMatrices(n,kr),Go.matrixWorld=Lp,Go.raycast(t,Rl);for(let o=0,a=Rl.length;o<a;o++){let c=Rl[o];c.instanceId=r,c.object=this,e.push(c)}Rl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Li(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new na(new Float32Array(s*this.count),s,this.count,pr,Wn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ir=new Rs,K_=new Ut(.5,.5),Cl=new F,Ps=class{constructor(t=new On,e=new On,n=new On,s=new On,r=new On,o=new On){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=oi,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],x=r[9],g=r[10],m=r[11],_=r[12],v=r[13],y=r[14],M=r[15];if(s[0].setComponents(l-o,f-h,m-p,M-_).normalize(),s[1].setComponents(l+o,f+h,m+p,M+_).normalize(),s[2].setComponents(l+a,f+d,m+x,M+v).normalize(),s[3].setComponents(l-a,f-d,m-x,M-v).normalize(),n)s[4].setComponents(c,u,g,y).normalize(),s[5].setComponents(l-c,f-u,m-g,M-y).normalize();else if(s[4].setComponents(l-c,f-u,m-g,M-y).normalize(),e===oi)s[5].setComponents(l+c,f+u,m+g,M+y).normalize();else if(e===Wr)s[5].setComponents(c,u,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ir.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ir.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ir)}intersectsSprite(t){ir.center.set(0,0,0);let e=K_.distanceTo(t.center);return ir.radius=.7071067811865476+e,ir.applyMatrix4(t.matrixWorld),this.intersectsSphere(ir)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Cl.x=s.normal.x>0?t.max.x:t.min.x,Cl.y=s.normal.y>0?t.max.y:t.min.y,Cl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Cl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Dp=new ne,Kl=class i{constructor(){this.coordinateSystem=oi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Dp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ps),n[s].setFromProjectionMatrix(Dp,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ps),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var ia=class extends zn{constructor(t=[],e=dr,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},rr=class extends zn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var yi=class extends zn{constructor(t,e,n=Si,s,r,o,a=_n,c=_n,l,h=is,d=1){if(h!==is&&h!==as)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new qr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},sa=class extends yi{constructor(t,e=Si,n=dr,s,r,o=_n,a=_n,c,l=is){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ra=class extends zn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},bi=class i extends tn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new he(l,3)),this.setAttribute("normal",new he(h,3)),this.setAttribute("uv",new he(d,2));function p(x,g,m,_,v,y,M,w,b,S,R){let A=y/b,I=M/S,C=y/2,H=M/2,N=w/2,X=b+1,W=S+1,P=0,q=0,G=new F;for(let $=0;$<W;$++){let Z=$*I-H;for(let U=0;U<X;U++){let nt=U*A-C;G[x]=nt*_,G[g]=Z*v,G[m]=N,l.push(G.x,G.y,G.z),G[x]=0,G[g]=0,G[m]=w>0?1:-1,h.push(G.x,G.y,G.z),d.push(U/b),d.push(1-$/S),P+=1}}for(let $=0;$<S;$++)for(let Z=0;Z<b;Z++){let U=u+Z+X*$,nt=u+Z+X*($+1),B=u+(Z+1)+X*($+1),et=u+(Z+1)+X*$;c.push(U,nt,et),c.push(nt,B,et),q+=6}a.addGroup(f,q,R),f+=q,u+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ss=class i extends tn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new F,h=new Ut;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=n+d/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,c.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new he(o,3)),this.setAttribute("normal",new he(a,3)),this.setAttribute("uv",new he(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ni=class i extends tn{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],p=0,x=[],g=n/2,m=0;_(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new he(d,3)),this.setAttribute("normal",new he(u,3)),this.setAttribute("uv",new he(f,2));function _(){let y=new F,M=new F,w=0,b=(e-t)/n;for(let S=0;S<=r;S++){let R=[],A=S/r,I=A*(e-t)+t;for(let C=0;C<=s;C++){let H=C/s,N=H*c+a,X=Math.sin(N),W=Math.cos(N);M.x=I*X,M.y=-A*n+g,M.z=I*W,d.push(M.x,M.y,M.z),y.set(X,b,W).normalize(),u.push(y.x,y.y,y.z),f.push(H,1-A),R.push(p++)}x.push(R)}for(let S=0;S<s;S++)for(let R=0;R<r;R++){let A=x[R][S],I=x[R+1][S],C=x[R+1][S+1],H=x[R][S+1];(t>0||R!==0)&&(h.push(A,I,H),w+=3),(e>0||R!==r-1)&&(h.push(I,C,H),w+=3)}l.addGroup(m,w,0),m+=w}function v(y){let M=p,w=new Ut,b=new F,S=0,R=y===!0?t:e,A=y===!0?1:-1;for(let C=1;C<=s;C++)d.push(0,g*A,0),u.push(0,A,0),f.push(.5,.5),p++;let I=p;for(let C=0;C<=s;C++){let N=C/s*c+a,X=Math.cos(N),W=Math.sin(N);b.x=R*W,b.y=g*A,b.z=R*X,d.push(b.x,b.y,b.z),u.push(0,A,0),w.x=X*.5+.5,w.y=W*.5*A+.5,f.push(w.x,w.y),p++}for(let C=0;C<s;C++){let H=M+C,N=I+C;y===!0?h.push(N,N+1,H):h.push(N+1,N,H),S+=3}l.addGroup(m,S,y===!0?1:2),m+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},rs=class i extends Ni{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Jl=class i extends tn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new he(r,3)),this.setAttribute("normal",new he(r.slice(),3)),this.setAttribute("uv",new he(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let v=new F,y=new F,M=new F;for(let w=0;w<e.length;w+=3)f(e[w+0],v),f(e[w+1],y),f(e[w+2],M),c(v,y,M,_)}function c(_,v,y,M){let w=M+1,b=[];for(let S=0;S<=w;S++){b[S]=[];let R=_.clone().lerp(y,S/w),A=v.clone().lerp(y,S/w),I=w-S;for(let C=0;C<=I;C++)C===0&&S===w?b[S][C]=R:b[S][C]=R.clone().lerp(A,C/I)}for(let S=0;S<w;S++)for(let R=0;R<2*(w-S)-1;R++){let A=Math.floor(R/2);R%2===0?(u(b[S][A+1]),u(b[S+1][A]),u(b[S][A])):(u(b[S][A+1]),u(b[S+1][A+1]),u(b[S+1][A]))}}function l(_){let v=new F;for(let y=0;y<r.length;y+=3)v.x=r[y+0],v.y=r[y+1],v.z=r[y+2],v.normalize().multiplyScalar(_),r[y+0]=v.x,r[y+1]=v.y,r[y+2]=v.z}function h(){let _=new F;for(let v=0;v<r.length;v+=3){_.x=r[v+0],_.y=r[v+1],_.z=r[v+2];let y=g(_)/2/Math.PI+.5,M=m(_)/Math.PI+.5;o.push(y,1-M)}p(),d()}function d(){for(let _=0;_<o.length;_+=6){let v=o[_+0],y=o[_+2],M=o[_+4],w=Math.max(v,y,M),b=Math.min(v,y,M);w>.9&&b<.1&&(v<.2&&(o[_+0]+=1),y<.2&&(o[_+2]+=1),M<.2&&(o[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function f(_,v){let y=_*3;v.x=t[y+0],v.y=t[y+1],v.z=t[y+2]}function p(){let _=new F,v=new F,y=new F,M=new F,w=new Ut,b=new Ut,S=new Ut;for(let R=0,A=0;R<r.length;R+=9,A+=6){_.set(r[R+0],r[R+1],r[R+2]),v.set(r[R+3],r[R+4],r[R+5]),y.set(r[R+6],r[R+7],r[R+8]),w.set(o[A+0],o[A+1]),b.set(o[A+2],o[A+3]),S.set(o[A+4],o[A+5]),M.copy(_).add(v).add(y).divideScalar(3);let I=g(M);x(w,A+0,_,I),x(b,A+2,v,I),x(S,A+4,y,I)}}function x(_,v,y,M){M<0&&_.x===1&&(o[v]=_.x-1),y.x===0&&y.z===0&&(o[v]=M/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};function J_(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Nm(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=nv(i,t,r,e)),i.length>80*e){a=i[0],c=i[1];let h=a,d=c;for(let u=e;u<s;u+=e){let f=i[u],p=i[u+1];f<a&&(a=f),p<c&&(c=p),f>h&&(h=f),p>d&&(d=p)}l=Math.max(h-a,d-c),l=l!==0?32767/l:0}return oa(r,o,e,a,c,l,0),o}function Nm(i,t,e,n,s){let r;if(s===fv(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Up(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Up(o/n|0,i[o],i[o+1],r);return r&&Kr(r,r.next)&&(la(r),r=r.next),r}function or(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Kr(e,e.next)||We(e.prev,e,e.next)===0)){if(la(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function oa(i,t,e,n,s,r,o){if(!i)return;!o&&r&&av(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Q_(i,n,s,r):j_(i)){t.push(c.i,i.i,l.i),la(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=tv(or(i),t),oa(i,t,e,n,s,r,2)):o===2&&ev(i,t,e,n,s,r):oa(or(i),t,e,n,s,r,1);break}}}function j_(i){let t=i.prev,e=i,n=i.next;if(We(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(s,r,o),d=Math.min(a,c,l),u=Math.max(s,r,o),f=Math.max(a,c,l),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=f&&Wo(s,a,r,c,o,l,p.x,p.y)&&We(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Q_(i,t,e,n){let s=i.prev,r=i,o=i.next;if(We(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,d=r.y,u=o.y,f=Math.min(a,c,l),p=Math.min(h,d,u),x=Math.max(a,c,l),g=Math.max(h,d,u),m=ku(f,p,t,e,n),_=ku(x,g,t,e,n),v=i.prevZ,y=i.nextZ;for(;v&&v.z>=m&&y&&y.z<=_;){if(v.x>=f&&v.x<=x&&v.y>=p&&v.y<=g&&v!==s&&v!==o&&Wo(a,h,c,d,l,u,v.x,v.y)&&We(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==o&&Wo(a,h,c,d,l,u,y.x,y.y)&&We(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=m;){if(v.x>=f&&v.x<=x&&v.y>=p&&v.y<=g&&v!==s&&v!==o&&Wo(a,h,c,d,l,u,v.x,v.y)&&We(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==o&&Wo(a,h,c,d,l,u,y.x,y.y)&&We(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function tv(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Kr(n,s)&&Um(n,e,e.next,s)&&aa(n,s)&&aa(s,n)&&(t.push(n.i,e.i,s.i),la(e),la(e.next),e=i=s),e=e.next}while(e!==i);return or(e)}function ev(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&hv(o,a)){let c=Fm(o,a);o=or(o,o.next),c=or(c,c.next),oa(o,t,e,n,s,r,0),oa(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function nv(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=Nm(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(cv(l))}s.sort(iv);for(let r=0;r<s.length;r++)e=sv(s[r],e);return e}function iv(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function sv(i,t){let e=rv(i,t);if(!e)return t;let n=Fm(e,i);return or(n,n.next),or(e,e.next)}function rv(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Kr(i,e))return e;do{if(Kr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Dm(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);aa(e,i)&&(d<h||d===h&&(e.x>o.x||e.x===o.x&&ov(o,e)))&&(o=e,h=d)}e=e.next}while(e!==a);return o}function ov(i,t){return We(i.prev,i,t.prev)<0&&We(t.next,i,i.next)<0}function av(i,t,e,n){let s=i;do s.z===0&&(s.z=ku(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,lv(s)}function lv(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function ku(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function cv(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Dm(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Wo(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Dm(i,t,e,n,s,r,o,a)}function hv(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!uv(i,t)&&(aa(i,t)&&aa(t,i)&&dv(i,t)&&(We(i.prev,i,t.prev)||We(i,t.prev,t))||Kr(i,t)&&We(i.prev,i,i.next)>0&&We(t.prev,t,t.next)>0)}function We(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Kr(i,t){return i.x===t.x&&i.y===t.y}function Um(i,t,e,n){let s=Il(We(i,t,e)),r=Il(We(i,t,n)),o=Il(We(e,n,i)),a=Il(We(e,n,t));return!!(s!==r&&o!==a||s===0&&Pl(i,e,t)||r===0&&Pl(i,n,t)||o===0&&Pl(e,i,n)||a===0&&Pl(e,t,n))}function Pl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Il(i){return i>0?1:i<0?-1:0}function uv(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Um(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function aa(i,t){return We(i.prev,i,i.next)<0?We(i,t,i.next)>=0&&We(i,i.prev,t)>=0:We(i,t,i.prev)<0||We(i,i.next,t)<0}function dv(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Fm(i,t){let e=Bu(i.i,i.x,i.y),n=Bu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Up(i,t,e,n){let s=Bu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function la(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Bu(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function fv(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var zu=class{static triangulate(t,e,n=2){return J_(t,e,n)}},Di=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Fp(t),Op(n,t);let o=t.length;e.forEach(Fp);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Op(n,e[c]);let a=zu.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Fp(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Op(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ca=class i extends Jl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Ui=class i extends tn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,d=t/a,u=e/c,f=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let _=m*u-o;for(let v=0;v<l;v++){let y=v*d-r;p.push(y,-_,0),x.push(0,0,1),g.push(v/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let _=0;_<a;_++){let v=_+l*m,y=_+l*(m+1),M=_+1+l*(m+1),w=_+1+l*m;f.push(v,y,w),f.push(y,M,w)}this.setIndex(f),this.setAttribute("position",new he(p,3)),this.setAttribute("normal",new he(x,3)),this.setAttribute("uv",new he(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Kn=class i extends tn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],d=new F,u=new F,f=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let _=[],v=m/n,y=o+v*a,M=t*Math.cos(y),w=Math.sqrt(t*t-M*M),b=0;m===0&&o===0?b=.5/e:m===n&&c===Math.PI&&(b=-.5/e);for(let S=0;S<=e;S++){let R=S/e,A=s+R*r;d.x=-w*Math.cos(A),d.y=M,d.z=w*Math.sin(A),p.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),g.push(R+b,1-v),_.push(l++)}h.push(_)}for(let m=0;m<n;m++)for(let _=0;_<e;_++){let v=h[m][_+1],y=h[m][_],M=h[m+1][_],w=h[m+1][_+1];(m!==0||o>0)&&f.push(v,y,w),(m!==n-1||c<Math.PI)&&f.push(y,M,w)}this.setIndex(f),this.setAttribute("position",new he(p,3)),this.setAttribute("normal",new he(x,3)),this.setAttribute("uv",new he(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function mr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(kp(s))s.isRenderTargetTexture?(Yt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(kp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function In(i){let t={};for(let e=0;e<i.length;e++){let n=mr(i[e]);for(let s in n)t[s]=n[s]}return t}function kp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function pv(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function yd(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}var Om={clone:mr,merge:In},mv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Jn=class extends Cs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mv,this.fragmentShader=gv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=mr(t.uniforms),this.uniformsGroups=pv(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new At().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ut().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ke().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Qt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ne().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},jl=class extends Jn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ue=class extends Cs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new At(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new At(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jc,this.normalScale=new Ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Is=class extends Cs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ql=class extends Cs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Br(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ll(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ls=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},tc=class extends Ls{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Uu,endingEnd:Uu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Fu:r=t,a=2*e-n;break;case Ou:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Fu:o=t,c=2*n-e;break;case Ou:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),x=p*p,g=x*p,m=-u*g+2*u*x-u*p,_=(1+u)*g+(-1.5-2*u)*x+(-.5+u)*p+1,v=(-1-f)*g+(1.5+f)*x+.5*p,y=f*g-f*x;for(let M=0;M!==a;++M)r[M]=m*o[h+M]+_*o[l+M]+v*o[c+M]+y*o[d+M];return r}},ec=class extends Ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==a;++u)r[u]=o[l+u]*d+o[c+u]*h;return r}},nc=class extends Ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ic=class extends Ls{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(n-e)/(s-e),x=1-p;for(let g=0;g!==a;++g)r[g]=o[l+g]*x+o[c+g]*p;return r}let u=a*2,f=t-1;for(let p=0;p!==a;++p){let x=o[l+p],g=o[c+p],m=f*u+p*2,_=d[m],v=d[m+1],y=t*u+p*2,M=h[y],w=h[y+1],b=_v(n,e,_,M,s);r[p]=km(b,x,v,w,g)}return r}};function km(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function xv(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function _v(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=km(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let c=xv(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var jn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Br(e,this.TimeBufferType),this.values=Br(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Br(t.times,Array),values:Br(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Ll(t.settings)&&(n.settings={inTangents:Br(t.settings.inTangents,Array),outTangents:Br(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new nc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ec(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new tc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ic(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Yo:e=this.InterpolantFactoryMethodDiscrete;break;case $l:e=this.InterpolantFactoryMethodLinear;break;case Ul:e=this.InterpolantFactoryMethodSmooth;break;case Du:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Yt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Yo;case this.InterpolantFactoryMethodLinear:return $l;case this.InterpolantFactoryMethodSmooth:return Ul;case this.InterpolantFactoryMethodBezier:return Du}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Ll(this.settings)&&(Bp(this.settings.inTangents,t),Bp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Ll(this.settings)&&(zp(this.settings.inTangents,t),zp(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Zt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){Zt("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){Zt("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&g_(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Zt("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ul,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let d=a*n,u=d-n,f=d+n;for(let p=0;p!==n;++p){let x=e[d+p];if(x!==e[u+p]||x!==e[f+p]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let d=a*n,u=o*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ll(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Bp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function zp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}jn.prototype.ValueTypeName="";jn.prototype.TimeBufferType=Float32Array;jn.prototype.ValueBufferType=Float32Array;jn.prototype.DefaultInterpolation=$l;var Ns=class extends jn{constructor(t,e,n){super(t,e,n)}};Ns.prototype.ValueTypeName="bool";Ns.prototype.ValueBufferType=Array;Ns.prototype.DefaultInterpolation=Yo;Ns.prototype.InterpolantFactoryMethodLinear=void 0;Ns.prototype.InterpolantFactoryMethodSmooth=void 0;var sc=class extends jn{constructor(t,e,n,s){super(t,e,n,s)}};sc.prototype.ValueTypeName="color";var rc=class extends jn{constructor(t,e,n,s){super(t,e,n,s)}};rc.prototype.ValueTypeName="number";var oc=class extends Ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Ie.slerpFlat(r,0,o,l-a,o,l,c);return r}},ha=class extends jn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new oc(this.times,this.values,this.getValueSize(),t)}};ha.prototype.ValueTypeName="quaternion";ha.prototype.InterpolantFactoryMethodSmooth=void 0;var Ds=class extends jn{constructor(t,e,n){super(t,e,n)}};Ds.prototype.ValueTypeName="string";Ds.prototype.ValueBufferType=Array;Ds.prototype.DefaultInterpolation=Yo;Ds.prototype.InterpolantFactoryMethodLinear=void 0;Ds.prototype.InterpolantFactoryMethodSmooth=void 0;var ac=class extends jn{constructor(t,e,n,s){super(t,e,n,s)}};ac.prototype.ValueTypeName="vector";var lc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let f=l[d],p=l[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Bm=new lc,cc=class{constructor(t){this.manager=t!==void 0?t:Bm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};cc.DEFAULT_MATERIAL_NAME="__DEFAULT";var ua=class extends Cn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new At(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},da=class extends ua{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Cn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new At(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Nu=new ne,Hp=new F,Gp=new F,hc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ut(512,512),this.mapType=Sn,this.map=null,this.mapPass=null,this.matrix=new ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ps,this._frameExtents=new Ut(1,1),this._viewportCount=1,this._viewports=[new ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Hp.setFromMatrixPosition(t.matrixWorld),e.position.copy(Hp),Gp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Gp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Nu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Nu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===Wr||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(Nu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Nl=new F,Dl=new Ie,Ci=new F,fa=class extends Cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ne,this.projectionMatrix=new ne,this.projectionMatrixInverse=new ne,this.coordinateSystem=oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Nl,Dl,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Nl,Dl,Ci.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Nl,Dl,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Nl,Dl,Ci.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Es=new F,Vp=new Ut,Wp=new Ut,kn=class extends fa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=$r*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan($o*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return $r*2*Math.atan(Math.tan($o*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Es.x,Es.y).multiplyScalar(-t/Es.z),Es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Es.x,Es.y).multiplyScalar(-t/Es.z)}getViewSize(t,e){return this.getViewBounds(t,Vp,Wp),e.subVectors(Wp,Vp)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan($o*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ar=class extends fa{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Hu=class extends hc{constructor(){super(new ar(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},pa=class extends ua{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Cn.DEFAULT_UP),this.updateMatrix(),this.target=new Cn,this.shadow=new Hu}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var zr=-90,Hr=1,Jr=class extends Cn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new kn(zr,Hr,t,e);s.layers=this.layers,this.add(s);let r=new kn(zr,Hr,t,e);r.layers=this.layers,this.add(r);let o=new kn(zr,Hr,t,e);o.layers=this.layers,this.add(o);let a=new kn(zr,Hr,t,e);a.layers=this.layers,this.add(a);let c=new kn(zr,Hr,t,e);c.layers=this.layers,this.add(c);let l=new kn(zr,Hr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===oi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Wr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},uc=class extends kn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var bd="\\[\\]\\.:\\/",vv=new RegExp("["+bd+"]","g"),Md="[^"+bd+"]",yv="[^"+bd.replace("\\.","")+"]",bv=/((?:WC+[\/:])*)/.source.replace("WC",Md),Mv=/(WCOD+)?/.source.replace("WCOD",yv),Sv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Md),wv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Md),Ev=new RegExp("^"+bv+Mv+Sv+wv+"$"),Tv=["material","materials","bones","map"],Gu=class{constructor(t,e,n){let s=n||He.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},He=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(vv,"")}static parseTrackName(t){let e=Ev.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Tv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Yt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;Zt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};He.Composite=Gu;He.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};He.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};He.prototype.GetterByBindingType=[He.prototype._getValue_direct,He.prototype._getValue_array,He.prototype._getValue_arrayElement,He.prototype._getValue_toArray];He.prototype.SetterByBindingTypeAndVersioning=[[He.prototype._setValue_direct,He.prototype._setValue_direct_setNeedsUpdate,He.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[He.prototype._setValue_array,He.prototype._setValue_array_setNeedsUpdate,He.prototype._setValue_array_setMatrixWorldNeedsUpdate],[He.prototype._setValue_arrayElement,He.prototype._setValue_arrayElement_setNeedsUpdate,He.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[He.prototype._setValue_fromArray,He.prototype._setValue_fromArray_setNeedsUpdate,He.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var TT=new Float32Array(1);var Xp=new ne,lr=class{constructor(t,e,n=0,s=1/0){this.ray=new sr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Yr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Zt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Xp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Xp),this}intersectObject(t,e=!0,n=[]){return Vu(t,this,n,e),n.sort($p),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Vu(t[s],this,n,e);return n.sort($p),n}};function $p(i,t){return i.distance-t.distance}function Vu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Vu(r[o],t,e,!0)}}var jr=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=de(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(de(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Wu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var ma=class extends _i{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Sd(i,t,e,n){let s=Av(n);switch(e){case cd:return i*t;case pr:return i*t/s.components*s.byteLength;case _c:return i*t/s.components*s.byteLength;case Fs:return i*t*2/s.components*s.byteLength;case vc:return i*t*2/s.components*s.byteLength;case hd:return i*t*3/s.components*s.byteLength;case wi:return i*t*4/s.components*s.byteLength;case yc:return i*t*4/s.components*s.byteLength;case _a:case va:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ya:case ba:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Mc:case wc:return Math.max(i,16)*Math.max(t,8)/4;case bc:case Sc:return Math.max(i,8)*Math.max(t,8)/2;case Ec:case Tc:case Rc:case Cc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ac:case Ma:case Pc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ic:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Lc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Nc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Dc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Uc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Fc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Oc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case kc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Bc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case zc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Hc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Gc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Vc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Wc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Xc:case $c:case qc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Yc:case Zc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Sa:case Kc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Av(i){switch(i){case Sn:case rd:return{byteLength:1,components:1};case no:case od:case Qn:return{byteLength:2,components:1};case gc:case xc:return{byteLength:2,components:4};case Si:case mc:case Wn:return{byteLength:4,components:1};case ad:case ld:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Yt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function ag(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Dv(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,d=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){let h=c.array,d=c.updateRanges;if(i.bindBuffer(l,a),d.length===0)i.bufferSubData(l,0,h);else{d.sort((f,p)=>f.start-p.start);let u=0;for(let f=1;f<d.length;f++){let p=d[u],x=d[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,p=d.length;f<p;f++){let x=d[f];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Uv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Fv=`#ifdef USE_ALPHAHASH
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
#endif`,Ov=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,kv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hv=`#ifdef USE_AOMAP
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
#endif`,Gv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vv=`#ifdef USE_BATCHING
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
#endif`,Wv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$v=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Yv=`#ifdef USE_IRIDESCENCE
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
#endif`,Zv=`#ifdef USE_BUMPMAP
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
#endif`,Kv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ty=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ey=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ny=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,iy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,sy=`#define PI 3.141592653589793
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
} // validated`,ry=`vec3 transformedNormal = objectNormal;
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
#endif`,oy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ay=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ly=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hy="gl_FragColor = linearToOutputTexel( gl_FragColor );",uy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dy=`#ifdef USE_ENVMAP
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
#endif`,fy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,py=`#ifdef USE_ENVMAP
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
#endif`,my=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gy=`#ifdef USE_ENVMAP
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
#endif`,xy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_y=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,by=`#ifdef USE_GRADIENTMAP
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
}`,My=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ey=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ty=`#ifdef USE_ENVMAP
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
#endif`,Ay=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ry=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Py=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Iy=`PhysicalMaterial material;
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
#endif`,Ly=`uniform sampler2D dfgLUT;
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
}`,Ny=`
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
#endif`,Dy=`#if defined( RE_IndirectDiffuse )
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
#endif`,Uy=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Oy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ky=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,By=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wy=`#if defined( USE_POINTS_UV )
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
#endif`,Xy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$y=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Yy=`#if defined( USE_MORPHCOLORS )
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
#endif`,Zy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ky=`#ifdef USE_MORPHTARGETS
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
#endif`,Jy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Qy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,tb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,eb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ib=`#ifdef USE_NORMALMAP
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
#endif`,sb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ob=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ab=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ub=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,db=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,pb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_b=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vb=`float getShadowMask() {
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
}`,yb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bb=`#ifdef USE_SKINNING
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
#endif`,Mb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sb=`#ifdef USE_SKINNING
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
#endif`,wb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Eb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ab=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Rb=`#ifdef USE_TRANSMISSION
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
#endif`,Cb=`#ifdef USE_TRANSMISSION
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
#endif`,Pb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ib=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Db=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ub=`uniform sampler2D t2D;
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
}`,Fb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ob=`uniform float backgroundBlurriness;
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
}`,kb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zb=`#include <common>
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
}`,Hb=`#if DEPTH_PACKING == 3200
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
}`,Gb=`#define DISTANCE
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
}`,Vb=`#define DISTANCE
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
}`,Wb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$b=`uniform float scale;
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
}`,qb=`uniform vec3 diffuse;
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
}`,Yb=`#include <common>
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
}`,Zb=`uniform vec3 diffuse;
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
}`,Kb=`#define LAMBERT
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
}`,Jb=`#define LAMBERT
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
}`,jb=`#define MATCAP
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
}`,Qb=`#define MATCAP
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
}`,t1=`#define NORMAL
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
}`,e1=`#define NORMAL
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
}`,n1=`#define PHONG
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
}`,i1=`#define PHONG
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
}`,s1=`#define STANDARD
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
}`,r1=`#define STANDARD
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
}`,o1=`#define TOON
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
}`,a1=`#define TOON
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
}`,l1=`uniform float size;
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
}`,c1=`uniform vec3 diffuse;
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
}`,h1=`#include <common>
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
}`,u1=`uniform vec3 color;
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
}`,d1=`uniform float rotation;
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
}`,f1=`uniform vec3 diffuse;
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
}`,le={alphahash_fragment:Uv,alphahash_pars_fragment:Fv,alphamap_fragment:Ov,alphamap_pars_fragment:kv,alphatest_fragment:Bv,alphatest_pars_fragment:zv,aomap_fragment:Hv,aomap_pars_fragment:Gv,batching_pars_vertex:Vv,batching_vertex:Wv,begin_vertex:Xv,beginnormal_vertex:$v,bsdfs:qv,iridescence_fragment:Yv,bumpmap_pars_fragment:Zv,clipping_planes_fragment:Kv,clipping_planes_pars_fragment:Jv,clipping_planes_pars_vertex:jv,clipping_planes_vertex:Qv,color_fragment:ty,color_pars_fragment:ey,color_pars_vertex:ny,color_vertex:iy,common:sy,defaultnormal_vertex:ry,displacementmap_pars_vertex:oy,displacementmap_vertex:ay,emissivemap_fragment:ly,emissivemap_pars_fragment:cy,colorspace_fragment:hy,colorspace_pars_fragment:uy,envmap_fragment:dy,envmap_common_pars_fragment:fy,envmap_pars_fragment:py,envmap_pars_vertex:my,envmap_physical_pars_fragment:Ty,envmap_vertex:gy,fog_vertex:xy,fog_pars_vertex:_y,fog_fragment:vy,fog_pars_fragment:yy,gradientmap_pars_fragment:by,lightmap_pars_fragment:My,lights_lambert_fragment:Sy,lights_lambert_pars_fragment:wy,lights_pars_begin:Ey,lights_toon_fragment:Ay,lights_toon_pars_fragment:Ry,lights_phong_fragment:Cy,lights_phong_pars_fragment:Py,lights_physical_fragment:Iy,lights_physical_pars_fragment:Ly,lights_fragment_begin:Ny,lights_fragment_maps:Dy,lights_fragment_end:Uy,lightprobes_pars_fragment:Fy,logdepthbuf_fragment:Oy,logdepthbuf_pars_fragment:ky,logdepthbuf_pars_vertex:By,logdepthbuf_vertex:zy,map_fragment:Hy,map_pars_fragment:Gy,map_particle_fragment:Vy,map_particle_pars_fragment:Wy,metalnessmap_fragment:Xy,metalnessmap_pars_fragment:$y,morphinstance_vertex:qy,morphcolor_vertex:Yy,morphnormal_vertex:Zy,morphtarget_pars_vertex:Ky,morphtarget_vertex:Jy,normal_fragment_begin:jy,normal_fragment_maps:Qy,normal_pars_fragment:tb,normal_pars_vertex:eb,normal_vertex:nb,normalmap_pars_fragment:ib,clearcoat_normal_fragment_begin:sb,clearcoat_normal_fragment_maps:rb,clearcoat_pars_fragment:ob,iridescence_pars_fragment:ab,opaque_fragment:lb,packing:cb,premultiplied_alpha_fragment:hb,project_vertex:ub,dithering_fragment:db,dithering_pars_fragment:fb,roughnessmap_fragment:pb,roughnessmap_pars_fragment:mb,shadowmap_pars_fragment:gb,shadowmap_pars_vertex:xb,shadowmap_vertex:_b,shadowmask_pars_fragment:vb,skinbase_vertex:yb,skinning_pars_vertex:bb,skinning_vertex:Mb,skinnormal_vertex:Sb,specularmap_fragment:wb,specularmap_pars_fragment:Eb,tonemapping_fragment:Tb,tonemapping_pars_fragment:Ab,transmission_fragment:Rb,transmission_pars_fragment:Cb,uv_pars_fragment:Pb,uv_pars_vertex:Ib,uv_vertex:Lb,worldpos_vertex:Nb,background_vert:Db,background_frag:Ub,backgroundCube_vert:Fb,backgroundCube_frag:Ob,cube_vert:kb,cube_frag:Bb,depth_vert:zb,depth_frag:Hb,distance_vert:Gb,distance_frag:Vb,equirect_vert:Wb,equirect_frag:Xb,linedashed_vert:$b,linedashed_frag:qb,meshbasic_vert:Yb,meshbasic_frag:Zb,meshlambert_vert:Kb,meshlambert_frag:Jb,meshmatcap_vert:jb,meshmatcap_frag:Qb,meshnormal_vert:t1,meshnormal_frag:e1,meshphong_vert:n1,meshphong_frag:i1,meshphysical_vert:s1,meshphysical_frag:r1,meshtoon_vert:o1,meshtoon_frag:a1,points_vert:l1,points_frag:c1,shadow_vert:h1,shadow_frag:u1,sprite_vert:d1,sprite_frag:f1},Ct={common:{diffuse:{value:new At(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new Ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new At(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new At(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new At(16777215)},opacity:{value:1},center:{value:new Ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},zi={basic:{uniforms:In([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:In([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new At(0)},envMapIntensity:{value:1}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:In([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new At(0)},specular:{value:new At(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:In([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new At(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:In([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new At(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:In([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:In([Ct.points,Ct.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:In([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:In([Ct.common,Ct.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:In([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:In([Ct.sprite,Ct.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distance:{uniforms:In([Ct.common,Ct.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distance_vert,fragmentShader:le.distance_frag},shadow:{uniforms:In([Ct.lights,Ct.fog,{color:{value:new At(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};zi.physical={uniforms:In([zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new Ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new At(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new Ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new At(0)},specularColor:{value:new At(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new Ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};var jc={r:0,b:0,g:0},p1=new ne,lg=new Qt;lg.set(-1,0,0,0,1,0,0,0,1);function m1(i,t,e,n,s,r){let o=new At(0),a=s===!0?0:1,c,l,h=null,d=0,u=null;function f(_){let v=_.isScene===!0?_.background:null;if(v&&v.isTexture){let y=_.backgroundBlurriness>0;v=t.get(v,y)}return v}function p(_){let v=!1,y=f(_);y===null?g(o,a):y&&y.isColor&&(g(y,1),v=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(_,v){let y=f(v);y&&y.isCubeTexture?(l===void 0&&(l=new ae(new bi(1,1,1),new Jn({name:"BackgroundCubeMaterial",uniforms:mr(zi.backgroundCube.uniforms),vertexShader:zi.backgroundCube.vertexShader,fragmentShader:zi.backgroundCube.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(M,w,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(p1.makeRotationFromEuler(v.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(lg),l.material.toneMapped=me.getTransfer(y.colorSpace)!==Ee,(h!==y||d!==y.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,d=y.version,u=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new ae(new Ui(2,2),new Jn({name:"BackgroundMaterial",uniforms:mr(zi.background.uniforms),vertexShader:zi.background.vertexShader,fragmentShader:zi.background.fragmentShader,side:Us,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=me.getTransfer(y.colorSpace)!==Ee,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||d!==y.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,d=y.version,u=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function g(_,v){_.getRGB(jc,yd(i)),e.buffers.color.setClear(jc.r,jc.g,jc.b,v,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,v=1){o.set(_),a=v,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,g(o,a)},render:p,addToRenderList:x,dispose:m}}function g1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(I,C,H,N,X){let W=!1,P=d(I,N,H,C);r!==P&&(r=P,l(r.object)),W=f(I,N,H,X),W&&p(I,N,H,X),X!==null&&t.update(X,i.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,y(I,C,H,N),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function c(){return i.createVertexArray()}function l(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function d(I,C,H,N){let X=N.wireframe===!0,W=n[C.id];W===void 0&&(W={},n[C.id]=W);let P=I.isInstancedMesh===!0?I.id:0,q=W[P];q===void 0&&(q={},W[P]=q);let G=q[H.id];G===void 0&&(G={},q[H.id]=G);let $=G[X];return $===void 0&&($=u(c()),G[X]=$),$}function u(I){let C=[],H=[],N=[];for(let X=0;X<e;X++)C[X]=0,H[X]=0,N[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:H,attributeDivisors:N,object:I,attributes:{},index:null}}function f(I,C,H,N){let X=r.attributes,W=C.attributes,P=0,q=H.getAttributes();for(let G in q)if(q[G].location>=0){let Z=X[G],U=W[G];if(U===void 0&&(G==="instanceMatrix"&&I.instanceMatrix&&(U=I.instanceMatrix),G==="instanceColor"&&I.instanceColor&&(U=I.instanceColor)),Z===void 0||Z.attribute!==U||U&&Z.data!==U.data)return!0;P++}return r.attributesNum!==P||r.index!==N}function p(I,C,H,N){let X={},W=C.attributes,P=0,q=H.getAttributes();for(let G in q)if(q[G].location>=0){let Z=W[G];Z===void 0&&(G==="instanceMatrix"&&I.instanceMatrix&&(Z=I.instanceMatrix),G==="instanceColor"&&I.instanceColor&&(Z=I.instanceColor));let U={};U.attribute=Z,Z&&Z.data&&(U.data=Z.data),X[G]=U,P++}r.attributes=X,r.attributesNum=P,r.index=N}function x(){let I=r.newAttributes;for(let C=0,H=I.length;C<H;C++)I[C]=0}function g(I){m(I,0)}function m(I,C){let H=r.newAttributes,N=r.enabledAttributes,X=r.attributeDivisors;H[I]=1,N[I]===0&&(i.enableVertexAttribArray(I),N[I]=1),X[I]!==C&&(i.vertexAttribDivisor(I,C),X[I]=C)}function _(){let I=r.newAttributes,C=r.enabledAttributes;for(let H=0,N=C.length;H<N;H++)C[H]!==I[H]&&(i.disableVertexAttribArray(H),C[H]=0)}function v(I,C,H,N,X,W,P){P===!0?i.vertexAttribIPointer(I,C,H,X,W):i.vertexAttribPointer(I,C,H,N,X,W)}function y(I,C,H,N){x();let X=N.attributes,W=H.getAttributes(),P=C.defaultAttributeValues;for(let q in W){let G=W[q];if(G.location>=0){let $=X[q];if($===void 0&&(q==="instanceMatrix"&&I.instanceMatrix&&($=I.instanceMatrix),q==="instanceColor"&&I.instanceColor&&($=I.instanceColor)),$!==void 0){let Z=$.normalized,U=$.itemSize,nt=t.get($);if(nt===void 0)continue;let B=nt.buffer,et=nt.type,rt=nt.bytesPerElement,at=et===i.INT||et===i.UNSIGNED_INT||$.gpuType===mc;if($.isInterleavedBufferAttribute){let D=$.data,J=D.isInterleavedBuffer===!0?D.stride:D.itemSize,ht=$.offset;if(D.isInstancedInterleavedBuffer||D.isInstancedBufferAttribute){for(let Q=0;Q<G.locationSize;Q++)m(G.location+Q,D.meshPerAttribute);I.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=D.meshPerAttribute*D.count)}else for(let Q=0;Q<G.locationSize;Q++)g(G.location+Q);i.bindBuffer(i.ARRAY_BUFFER,B);for(let Q=0;Q<G.locationSize;Q++)v(G.location+Q,U/G.locationSize,et,Z,J*rt,(ht+U/G.locationSize*Q)*rt,at)}else{if($.isInstancedBufferAttribute){for(let D=0;D<G.locationSize;D++)m(G.location+D,$.meshPerAttribute);I.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let D=0;D<G.locationSize;D++)g(G.location+D);i.bindBuffer(i.ARRAY_BUFFER,B);for(let D=0;D<G.locationSize;D++)v(G.location+D,U/G.locationSize,et,Z,U*rt,U/G.locationSize*D*rt,at)}}else if(P!==void 0){let Z=P[q];if(Z!==void 0)switch(Z.length){case 2:i.vertexAttrib2fv(G.location,Z);break;case 3:i.vertexAttrib3fv(G.location,Z);break;case 4:i.vertexAttrib4fv(G.location,Z);break;default:i.vertexAttrib1fv(G.location,Z)}}}}_()}function M(){R();for(let I in n){let C=n[I];for(let H in C){let N=C[H];for(let X in N){let W=N[X];for(let P in W)h(W[P].object),delete W[P];delete N[X]}}delete n[I]}}function w(I){if(n[I.id]===void 0)return;let C=n[I.id];for(let H in C){let N=C[H];for(let X in N){let W=N[X];for(let P in W)h(W[P].object),delete W[P];delete N[X]}}delete n[I.id]}function b(I){for(let C in n){let H=n[C];for(let N in H){let X=H[N];if(X[I.id]===void 0)continue;let W=X[I.id];for(let P in W)h(W[P].object),delete W[P];delete X[I.id]}}}function S(I){for(let C in n){let H=n[C],N=I.isInstancedMesh===!0?I.id:0,X=H[N];if(X!==void 0){for(let W in X){let P=X[W];for(let q in P)h(P[q].object),delete P[q];delete X[W]}delete H[N],Object.keys(H).length===0&&delete n[C]}}}function R(){A(),o=!0,r!==s&&(r=s,l(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:A,dispose:M,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:b,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function x1(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function o(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function a(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let f=0;f<h;f++)u+=l[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function _1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let b=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(b){return!(b!==wi&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){let S=b===Qn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==Sn&&b!==Wn&&!S&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Yt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Yt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Yt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:y,maxSamples:M,samples:w}}function v1(i){let t=this,e=null,n=0,s=!1,r=!1,o=new On,a=new Qt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,m=i.get(d);if(!s||p===null||p.length===0||r&&!g)r?h(null):l();else{let _=r?0:n,v=_*4,y=m.clippingState||null;c.value=y,y=h(p,u,v,f);for(let M=0;M!==v;++M)y[M]=e[M];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,p){let x=d!==null?d.length:0,g=null;if(x!==0){if(g=c.value,p!==!0||g===null){let m=f+x*4,_=u.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let v=0,y=f;v!==x;++v,y+=4)o.copy(d[v]).applyMatrix4(_,a),o.normal.toArray(g,y),g[y+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}var Ta=class extends Hn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ia(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new bi(5,5,5),r=new Jn({name:"CubemapFromEquirect",uniforms:mr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Gn,blending:hr});r.uniforms.tEquirect.value=e;let o=new ae(s,r),a=e.minFilter;return e.minFilter===os&&(e.minFilter=Bn),new Jr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},zm=256,y1=3,b1=20,cg=256,hg=16,M1=3,S1=new F,w1=new At,ro=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Jr(1,10,null),this._boxMesh=new ae(new bi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=S1}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,u=c.autoClearColor,f=c.autoClearDepth,p=c.autoClearStencil,x=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(t.background=c.getClearColor(w1));let g=new Jr(n,s,h);return g.position.copy(a),g.update(c,t),c.autoClear=d,c.autoClearColor=u,c.autoClearDepth=f,c.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(zm,_d(t))}_fromTexture(t,e){t.mapping===dr||t.mapping===eo?this._setSize(t.image.length===0?zm:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Hm(t,!1,!1),n=Math.log2(t)-y1;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Hm(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===dr||t.mapping===eo?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vm()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Gm()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=E1(),this._integrationMaterial=T1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/hg);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-M1)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(cg*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=A1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Hm(i,t,e){return new Ta(i,{minFilter:os,generateMipmaps:t,type:Qn,colorSpace:Zo,depthBuffer:e})}function Aa(i,t,e){return new Jn({name:i,uniforms:t,vertexShader:le.cube_vert,fragmentShader:e,side:Gn,blending:hr,depthTest:!1,depthWrite:!1})}function E1(){return Aa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${cg}u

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
	`)}function T1(){return Aa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:hg}},`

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
	`)}function A1(){return Aa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${b1}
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
	`)}function Gm(){return Aa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Vm(){return Aa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function R1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===dc||f===fc)if(t.has(u)){let p=t.get(u).texture;return a(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let x=new Ta(p.height);return x.fromEquirectangularTexture(i,u),t.set(u,x),u.addEventListener("dispose",l),a(x.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===dc||f===fc,x=f===dr||f===eo;if(p||x){let g=e.get(u),m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new ro(i)),g=p?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let _=u.image;return p&&_&&_.height>0||x&&_&&c(_)?(n===null&&(n=new ro(i)),g=p?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function a(u,f){return f===dc?u.mapping=dr:f===fc&&(u.mapping=eo),u}function c(u){let f=0,p=6;for(let x=0;x<p;x++)u[x]!==void 0&&f++;return f===p}function l(u){let f=u.target;f.removeEventListener("dispose",l);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function C1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Xo("WebGLRenderer: "+n+" extension not supported."),s}}}function P1(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){c(p.target)}function c(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function l(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let g in x)t.update(x[g],i.ARRAY_BUFFER)}function d(p){let x=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let _=x!==null?x.array.length:g.array.length/3-1,v=g.count>=65535?ea:ta,y=new v(Math.ceil(_/3)*6,1),M=y.array;if(x!==null){let b=x.array;m=x.version;for(let S=0,R=0;S<_;S+=3){let A=b[S+0],I=b[S+1],C=b[S+2];M[R++]=A,M[R++]=I,M[R++]=I,M[R++]=C,M[R++]=C,M[R++]=A}}else{m=g.version;for(let b=0,S=0;b<_;b+=3){let R=b+0,A=b+1,I=b+2;M[S++]=R,M[S++]=A,M[S++]=A,M[S++]=I,M[S++]=I,M[S++]=R}}y.version=m;let w=r.get(p);w&&t.remove(w),r.set(p,y)}function u(p){let x=r.get(p);if(x){let g=p.index;g!==null&&x.version<g.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in s){let x=s[p].deref();x!==void 0&&c(x)}}return{get:l,update:h,getWireframeAttribute:u,dispose:f}}function I1(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,u){i.drawElements(n,u,r,d*o),e.update(u,n,1)}function l(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*o,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let x=0;for(let g=0;g<f;g++)x+=u[g];e.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function L1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Zt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function N1(i,t,e){let n=new WeakMap,s=new ke;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let R=function(){b.dispose(),n.delete(a),a.removeEventListener("dispose",R)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],v=0;f===!0&&(v=1),p===!0&&(v=2),x===!0&&(v=3);let y=a.attributes.position.count*v,M=1;y>t.maxTextureSize&&(M=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let w=new Float32Array(y*M*4*d),b=new jo(w,y,M,d);b.type=Wn,b.needsUpdate=!0;let S=v*4;for(let A=0;A<d;A++){let I=g[A],C=m[A],H=_[A],N=y*M*4*A;for(let X=0;X<I.count;X++){let W=X*S;f===!0&&(s.fromBufferAttribute(I,X),w[N+W+0]=s.x,w[N+W+1]=s.y,w[N+W+2]=s.z,w[N+W+3]=0),p===!0&&(s.fromBufferAttribute(C,X),w[N+W+4]=s.x,w[N+W+5]=s.y,w[N+W+6]=s.z,w[N+W+7]=0),x===!0&&(s.fromBufferAttribute(H,X),w[N+W+8]=s.x,w[N+W+9]=s.y,w[N+W+10]=s.z,w[N+W+11]=H.itemSize===4?s.w:1)}}u={count:d,texture:b,size:new Ut(y,M)},n.set(a,u),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let p=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function D1(i,t,e,n,s){let r=new WeakMap;function o(l){let h=s.render.frame,d=l.geometry,u=t.get(l,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var U1={[ju]:"LINEAR_TONE_MAPPING",[Qu]:"REINHARD_TONE_MAPPING",[td]:"CINEON_TONE_MAPPING",[ed]:"ACES_FILMIC_TONE_MAPPING",[id]:"AGX_TONE_MAPPING",[ga]:"NEUTRAL_TONE_MAPPING",[nd]:"CUSTOM_TONE_MAPPING"};function F1(i,t,e,n,s,r){let o=new Hn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new tn;h.setAttribute("position",new he([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new he([0,2,0,0,2,0],2));let d=new jl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ae(h,d),f=new ar(-1,1,1,-1,0,1),p=null,x=null,g=!1,m,_=null,v=[],y=!1;this.setSize=function(M,w){o.setSize(M,w),a!==null&&a.setSize(M,w),c!==null&&c.setSize(M,w);for(let b=0;b<v.length;b++){let S=v[b];S.setSize&&S.setSize(M,w)}},this.setEffects=function(M){v=M,y=v.length>0&&v[0].isRenderPass===!0;let w=o.width,b=o.height;v.length>0&&a===null&&(a=new Hn(w,b,{type:Qn,depthBuffer:!1,stencilBuffer:!1}),c=new Hn(w,b,{type:Qn,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&v.some(R=>R.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&l===null&&(l=new yi(w,b),r===!0&&(l.format=as,l.type=fr)),o.dispose(),o.depthTexture=S?l:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let R=0;R<v.length;R++){let A=v[R];A.setSize&&A.setSize(w,b),S&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(l)}},this.begin=function(M,w){if(g||M.toneMapping===Oi&&v.length===0)return!1;if(_=w,w!==null){let b=w.width,S=w.height;(o.width!==b||o.height!==S)&&this.setSize(b,S)}return y===!1&&M.setRenderTarget(o),m=M.toneMapping,M.toneMapping=Oi,!0},this.hasRenderPass=function(){return y},this.end=function(M,w){M.toneMapping=m,g=!0;let b=o,S=a;for(let R=0;R<v.length;R++){let A=v[R];A.enabled!==!1&&(A.render(M,S,b,w),A.needsSwap!==!1&&(b=S,S=S===a?c:a))}if(p!==M.outputColorSpace||x!==M.toneMapping){p=M.outputColorSpace,x=M.toneMapping,d.defines={},me.getTransfer(p)===Ee&&(d.defines.SRGB_TRANSFER="");let R=U1[x];R&&(d.defines[R]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=b.texture,M.setRenderTarget(_),M.render(u,f),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var ug=new zn,dg=new yi(1,1),fg=new sa(1),pg=new jo,mg=new Zl,gg=new ia,Wm=[],Xm=[],$m=new Float32Array(16),qm=new Float32Array(9),Ym=new Float32Array(4);function oo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Wm[s];if(r===void 0&&(r=new Float32Array(s),Wm[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function ln(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function cn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function eh(i,t){let e=Xm[t];e===void 0&&(e=new Int32Array(t),Xm[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function O1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function k1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;i.uniform2fv(this.addr,t),cn(e,t)}}function B1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ln(e,t))return;i.uniform3fv(this.addr,t),cn(e,t)}}function z1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;i.uniform4fv(this.addr,t),cn(e,t)}}function H1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,n))return;Ym.set(n),i.uniformMatrix2fv(this.addr,!1,Ym),cn(e,n)}}function G1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,n))return;qm.set(n),i.uniformMatrix3fv(this.addr,!1,qm),cn(e,n)}}function V1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,n))return;$m.set(n),i.uniformMatrix4fv(this.addr,!1,$m),cn(e,n)}}function W1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function X1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;i.uniform2iv(this.addr,t),cn(e,t)}}function $1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ln(e,t))return;i.uniform3iv(this.addr,t),cn(e,t)}}function q1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;i.uniform4iv(this.addr,t),cn(e,t)}}function Y1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Z1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;i.uniform2uiv(this.addr,t),cn(e,t)}}function K1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ln(e,t))return;i.uniform3uiv(this.addr,t),cn(e,t)}}function J1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;i.uniform4uiv(this.addr,t),cn(e,t)}}function nh(i){return i.version===0&&(i.compareFunction=fd,i.needsUpdate=!0),i}function j1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=nh(dg):r=ug,e.setTexture2D(t||r,s)}function Q1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||mg,s)}function tM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=nh(fg):r=gg,e.setTextureCube(t||r,s)}function eM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||pg,s)}function nM(i){switch(i){case 5126:return O1;case 35664:return k1;case 35665:return B1;case 35666:return z1;case 35674:return H1;case 35675:return G1;case 35676:return V1;case 5124:case 35670:return W1;case 35667:case 35671:return X1;case 35668:case 35672:return $1;case 35669:case 35673:return q1;case 5125:return Y1;case 36294:return Z1;case 36295:return K1;case 36296:return J1;case 35678:case 36198:case 36298:case 36306:case 35682:return j1;case 35679:case 36299:case 36307:return Q1;case 35680:case 36300:case 36308:case 36293:return tM;case 36289:case 36303:case 36311:case 36292:return eM}}function iM(i,t){i.uniform1fv(this.addr,t)}function sM(i,t){let e=oo(t,this.size,2);i.uniform2fv(this.addr,e)}function rM(i,t){let e=oo(t,this.size,3);i.uniform3fv(this.addr,e)}function oM(i,t){let e=oo(t,this.size,4);i.uniform4fv(this.addr,e)}function aM(i,t){let e=oo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function lM(i,t){let e=oo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function cM(i,t){let e=oo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function hM(i,t){i.uniform1iv(this.addr,t)}function uM(i,t){i.uniform2iv(this.addr,t)}function dM(i,t){i.uniform3iv(this.addr,t)}function fM(i,t){i.uniform4iv(this.addr,t)}function pM(i,t){i.uniform1uiv(this.addr,t)}function mM(i,t){i.uniform2uiv(this.addr,t)}function gM(i,t){i.uniform3uiv(this.addr,t)}function xM(i,t){i.uniform4uiv(this.addr,t)}function _M(i,t,e){let n=this.cache,s=t.length,r=eh(e,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=nh(dg):o=ug;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function vM(i,t,e){let n=this.cache,s=t.length,r=eh(e,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||mg,r[o])}function yM(i,t,e){let n=this.cache,s=t.length,r=eh(e,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=nh(fg):o=gg;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function bM(i,t,e){let n=this.cache,s=t.length,r=eh(e,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||pg,r[o])}function MM(i){switch(i){case 5126:return iM;case 35664:return sM;case 35665:return rM;case 35666:return oM;case 35674:return aM;case 35675:return lM;case 35676:return cM;case 5124:case 35670:return hM;case 35667:case 35671:return uM;case 35668:case 35672:return dM;case 35669:case 35673:return fM;case 5125:return pM;case 36294:return mM;case 36295:return gM;case 36296:return xM;case 35678:case 36198:case 36298:case 36306:case 35682:return _M;case 35679:case 36299:case 36307:return vM;case 35680:case 36300:case 36308:case 36293:return yM;case 36289:case 36303:case 36311:case 36292:return bM}}var Td=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=nM(e.type)}},Ad=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=MM(e.type)}},Rd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},wd=/(\w+)(\])?(\[|\.)?/g;function Zm(i,t){i.seq.push(t),i.map[t.id]=t}function SM(i,t,e){let n=i.name,s=n.length;for(wd.lastIndex=0;;){let r=wd.exec(n),o=wd.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Zm(e,l===void 0?new Td(a,i,t):new Ad(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new Rd(a),Zm(e,d)),e=d}}}var so=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);SM(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Km(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var wM=37297,EM=0;function TM(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Jm=new Qt;function AM(i){me._getMatrix(Jm,me.workingColorSpace,i);let t=`mat3( ${Jm.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(i)){case Ko:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return Yt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function jm(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+TM(i.getShaderSource(t),a)}else return r}function RM(i,t){let e=AM(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var CM={[ju]:"Linear",[Qu]:"Reinhard",[td]:"Cineon",[ed]:"ACESFilmic",[id]:"AgX",[ga]:"Neutral",[nd]:"Custom"};function PM(i,t){let e=CM[t];return e===void 0?(Yt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Qc=new F;function IM(){me.getLuminanceCoefficients(Qc);let i=Qc.x.toFixed(4),t=Qc.y.toFixed(4),e=Qc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function LM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ea).join(`
`)}function NM(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function DM(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ea(i){return i!==""}function Qm(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function tg(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var UM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cd(i){return i.replace(UM,FM)}function FM(i,t){let e=le[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Cd(e)}var OM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function eg(i){return i.replace(OM,kM)}function kM(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ng(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var BM={[cr]:"SHADOWMAP_TYPE_PCF",[Qr]:"SHADOWMAP_TYPE_VSM"};function zM(i){return BM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var HM={[eo]:"ENVMAP_MODE_REFRACTION"};function GM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":HM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var VM={[Ju]:"ENVMAP_BLENDING_MULTIPLY",[pm]:"ENVMAP_BLENDING_MIX",[mm]:"ENVMAP_BLENDING_ADD"};function WM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":VM[i.combine]||"ENVMAP_BLENDING_NONE"}function XM(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=zM(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=GM(e),d=WM(e),u=LM(e),f=NM(r),p=s.createProgram(),x,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ea).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ea).join(`
`),g.length>0&&(g+=`
`)):(x=[ng(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ea).join(`
`),g=[ng(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Oi?"#define TONE_MAPPING":"",e.toneMapping!==Oi?le.tonemapping_pars_fragment:"",e.toneMapping!==Oi?PM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,RM("linearToOutputTexel",e.outputColorSpace),IM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ea).join(`
`)),o=Cd(o),o=Qm(o,e),o=tg(o,e),a=Cd(a),a=Qm(a,e),a=tg(a,e),o=eg(o),a=eg(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===md?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===md?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=m+x+o,v=m+g+a,y=Km(s,s.VERTEX_SHADER,_),M=Km(s,s.FRAGMENT_SHADER,v);s.attachShader(p,y),s.attachShader(p,M),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(A){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(p)||"",C=s.getShaderInfoLog(y)||"",H=s.getShaderInfoLog(M)||"",N=I.trim(),X=C.trim(),W=H.trim(),P=!0,q=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(P=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,M);else{let G=jm(s,y,"vertex"),$=jm(s,M,"fragment");Zt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+N+`
`+G+`
`+$)}else N!==""?Yt("WebGLProgram: Program Info Log:",N):(X===""||W==="")&&(q=!1);q&&(A.diagnostics={runnable:P,programLog:N,vertexShader:{log:X,prefix:x},fragmentShader:{log:W,prefix:g}})}s.deleteShader(y),s.deleteShader(M),b=new so(s,p),S=DM(s,p)}let b;this.getUniforms=function(){return b===void 0&&w(this),b};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(p,wM)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=EM++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=M,this}var $M=0,Pd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Id(t),e.set(t,n)),n}},Id=class{constructor(t){this.id=$M++,this.code=t,this.usedTimes=0}};function qM(i){return i===Fs||i===Ma||i===Sa}function YM(i,t,e,n,s,r){let o=new Yr,a=new Pd,c=new Set,l=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(b){return c.add(b),b===0?"uv":`uv${b}`}function p(b,S,R,A,I,C){let H=A.fog,N=I.geometry,X=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?A.environment:null,W=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,P=t.get(b.envMap||X,W),q=u[b.type],G=n.precision;b.precision!==null&&(G=n.getMaxPrecision(b.precision),G!==b.precision&&Yt("WebGLProgram.getParameters:",b.precision,"not supported, using",G,"instead."));let $=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,Z=$!==void 0?$.length:0,U=0;N.morphAttributes.position!==void 0&&(U=1),N.morphAttributes.normal!==void 0&&(U=2),N.morphAttributes.color!==void 0&&(U=3);let nt,B,et,rt;if(q){let Rt=zi[q];nt=Rt.vertexShader,B=Rt.fragmentShader}else{nt=b.vertexShader,B=b.fragmentShader;let Rt=a.getVertexShaderStage(b),Ce=a.getFragmentShaderStage(b);a.update(b,Rt,Ce),et=Rt.id,rt=Ce.id}let at=i.getRenderTarget(),D=i.state.buffers.depth.getReversed(),J=I.isInstancedMesh===!0,ht=I.isBatchedMesh===!0,Q=!!b.map,dt=!!b.matcap,Ot=!!P,Tt=Ot&&P.isPMREMTexture===!0,pt=!!b.aoMap,Pt=!!b.lightMap,Et=!!b.bumpMap&&b.wireframe===!1,Dt=!!b.normalMap,ie=!!b.displacementMap,Lt=!!b.emissiveMap,Ht=!!b.metalnessMap,jt=!!b.roughnessMap,Jt=b.anisotropy>0,z=b.clearcoat>0,se=b.diffuseRoughness>0,qt=b.dispersion>0,ce=b.retroreflectivity>0,yt=b.iridescence>0,Re=b.sheen>0,Gt=b.transmission>0,Wt=Jt&&!!b.anisotropyMap,L=z&&!!b.clearcoatMap,E=z&&!!b.clearcoatNormalMap,Y=z&&!!b.clearcoatRoughnessMap,ut=se&&!!b.diffuseRoughnessMap,lt=yt&&!!b.iridescenceMap,_t=yt&&!!b.iridescenceThicknessMap,xt=Re&&!!b.sheenColorMap,ot=Re&&!!b.sheenRoughnessMap,it=!!b.specularMap,vt=!!b.specularColorMap,O=!!b.specularIntensityMap,ct=Gt&&!!b.transmissionMap,st=Gt&&!!b.thicknessMap,Mt=!!b.gradientMap,gt=!!b.alphaMap,bt=b.alphaTest>0,Vt=!!b.alphaHash,oe=!!b.extensions,mt=Oi;b.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(mt=i.toneMapping);let Xt=Tt?P.isCompressedCubeTexture?P.image[0].mipmaps:P.mipmaps:null,re={shaderID:q,shaderType:b.type,shaderName:b.name,vertexShader:nt,fragmentShader:B,defines:b.defines,customVertexShaderID:et,customFragmentShaderID:rt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:G,batching:ht,batchingColor:ht&&I._colorsTexture!==null,instancing:J,instancingColor:J&&I.instanceColor!==null,instancingMorph:J&&I.morphTexture!==null,outputColorSpace:at===null?i.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:me.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:Q,matcap:dt,envMap:Ot,envMapMode:Ot&&P.mapping,envMapPMREM:Tt,envMapMaxLod:Tt?Xt.length-1:null,envMapSize:Tt?Xt[0].width:null,aoMap:pt,lightMap:Pt,bumpMap:Et,normalMap:Dt,displacementMap:ie,emissiveMap:Lt,normalMapObjectSpace:Dt&&b.normalMapType===_m,normalMapTangentSpace:Dt&&b.normalMapType===Jc,packedNormalMap:Dt&&b.normalMapType===Jc&&qM(b.normalMap.format),metalnessMap:Ht,roughnessMap:jt,anisotropy:Jt,anisotropyMap:Wt,clearcoat:z,clearcoatMap:L,clearcoatNormalMap:E,clearcoatRoughnessMap:Y,diffuseRoughness:se,diffuseRoughnessMap:ut,dispersion:qt,retroreflection:ce,iridescence:yt,iridescenceMap:lt,iridescenceThicknessMap:_t,sheen:Re,sheenColorMap:xt,sheenRoughnessMap:ot,specularMap:it,specularColorMap:vt,specularIntensityMap:O,transmission:Gt,transmissionMap:ct,thicknessMap:st,gradientMap:Mt,opaque:b.transparent===!1&&b.blending===to&&b.alphaToCoverage===!1,alphaMap:gt,alphaTest:bt,alphaHash:Vt,combine:b.combine,mapUv:Q&&f(b.map.channel),aoMapUv:pt&&f(b.aoMap.channel),lightMapUv:Pt&&f(b.lightMap.channel),bumpMapUv:Et&&f(b.bumpMap.channel),normalMapUv:Dt&&f(b.normalMap.channel),displacementMapUv:ie&&f(b.displacementMap.channel),emissiveMapUv:Lt&&f(b.emissiveMap.channel),metalnessMapUv:Ht&&f(b.metalnessMap.channel),roughnessMapUv:jt&&f(b.roughnessMap.channel),anisotropyMapUv:Wt&&f(b.anisotropyMap.channel),clearcoatMapUv:L&&f(b.clearcoatMap.channel),clearcoatNormalMapUv:E&&f(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&f(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ut&&f(b.diffuseRoughnessMap.channel),iridescenceMapUv:lt&&f(b.iridescenceMap.channel),iridescenceThicknessMapUv:_t&&f(b.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&f(b.sheenColorMap.channel),sheenRoughnessMapUv:ot&&f(b.sheenRoughnessMap.channel),specularMapUv:it&&f(b.specularMap.channel),specularColorMapUv:vt&&f(b.specularColorMap.channel),specularIntensityMapUv:O&&f(b.specularIntensityMap.channel),transmissionMapUv:ct&&f(b.transmissionMap.channel),thicknessMapUv:st&&f(b.thicknessMap.channel),alphaMapUv:gt&&f(b.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Dt||Jt),vertexNormals:!!N.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!N.attributes.uv&&(Q||gt),fog:!!H,useFog:b.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||N.attributes.normal===void 0&&Dt===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:D,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:U,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:C.filter(Rt=>Rt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:mt,decodeVideoTexture:Q&&b.map.isVideoTexture===!0&&me.getTransfer(b.map.colorSpace)===Ee,decodeVideoTextureEmissive:Lt&&b.emissiveMap.isVideoTexture===!0&&me.getTransfer(b.emissiveMap.colorSpace)===Ee,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Fi,flipSided:b.side===Gn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:oe&&b.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(oe&&b.extensions.multiDraw===!0||ht)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return re.vertexUv1s=c.has(1),re.vertexUv2s=c.has(2),re.vertexUv3s=c.has(3),c.clear(),re}function x(b){let S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(let R in b.defines)S.push(R),S.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(g(S,b),m(S,b),S.push(i.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function g(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapPMREM),b.push(S.envMapMaxLod),b.push(S.envMapSize),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.diffuseRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.numSunLights),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numSunLightShadows),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.numLightProbeGrids),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function m(b,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),b.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),b.push(o.mask)}function _(b){let S=u[b.type],R;if(S){let A=zi[S];R=Om.clone(A.uniforms)}else R=b.uniforms;return R}function v(b,S){let R=h.get(S);return R!==void 0?++R.usedTimes:(R=new XM(i,S,b,s),l.push(R),h.set(S,R)),R}function y(b){if(--b.usedTimes===0){let S=l.indexOf(b);l[S]=l[l.length-1],l.pop(),h.delete(b.cacheKey),b.destroy()}}function M(b){a.remove(b)}function w(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:_,acquireProgram:v,releaseProgram:y,releaseShaderCache:M,programs:l,dispose:w}}function ZM(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function KM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function ig(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function sg(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,p,x,g,m){let _=i[t];return _===void 0?(_={id:u.id,object:u,geometry:f,material:p,materialVariant:o(u),groupOrder:x,renderOrder:u.renderOrder,z:g,group:m},i[t]=_):(_.id=u.id,_.object=u,_.geometry=f,_.material=p,_.materialVariant=o(u),_.groupOrder=x,_.renderOrder=u.renderOrder,_.z=g,_.group=m),t++,_}function c(u,f,p,x,g,m,_){_.reversedDepth===!0&&(g=-g);let v=a(u,f,p,x,g,m);p.transmission>0?n.push(v):p.transparent===!0?s.push(v):e.push(v)}function l(u,f,p,x,g,m){let _=a(u,f,p,x,g,m);p.transmission>0?n.unshift(_):p.transparent===!0?s.unshift(_):e.unshift(_)}function h(u,f){e.length>1&&e.sort(u||KM),n.length>1&&n.sort(f||ig),s.length>1&&s.sort(f||ig)}function d(){for(let u=t,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:d,sort:h}}function JM(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new sg,i.set(n,[o])):s>=r.length?(o=new sg,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function jM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new At};break;case"SpotLight":e={position:new F,direction:new F,color:new At,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new At,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new At,groundColor:new At};break;case"RectAreaLight":e={color:new At,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function QM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var tS=0;function eS(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function nS(i){let t=new jM,e=QM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new F);let s=new F,r=new ne,o=new ne;function a(l){let h=0,d=0,u=0;for(let C=0;C<9;C++)n.probe[C].set(0,0,0);let f=0,p=0,x=0,g=0,m=0,_=0,v=0,y=0,M=0,w=0,b=0,S=0,R=0,A=0;l.sort(eS);for(let C=0,H=l.length;C<H;C++){let N=l[C],X=N.color,W=N.intensity,P=N.distance,q=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Fs?q=N.shadow.map.texture:q=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=X.r*W,d+=X.g*W,u+=X.b*W;else if(N.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(N.sh.coefficients[G],W);A++}else if(N.isSunLight){let G=t.get(N);if(G.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let $=N.shadow,Z=e.get(N);Z.shadowIntensity=$.intensity,Z.shadowBias=$.bias,Z.shadowNormalBias=$.normalBias,Z.shadowRadius=$.radius,Z.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),n.sunShadow[p]=Z,n.sunShadowMap[p]=q;let U=$.getViewportCount();for(let nt=0;nt<U;nt++)n.sunShadowMatrix[x+nt]=$.getMatrix(nt),n.sunShadowCascade[x+nt]=$._cascadeData[nt];x+=U,p++}n.sun[f]=G,f++}else if(N.isDirectionalLight){let G=t.get(N);if(G.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let $=N.shadow,Z=e.get(N);Z.shadowIntensity=$.intensity,Z.shadowBias=$.bias,Z.shadowNormalBias=$.normalBias,Z.shadowRadius=$.radius,Z.shadowMapSize=$.mapSize,n.directionalShadow[g]=Z,n.directionalShadowMap[g]=q,n.directionalShadowMatrix[g]=N.shadow.matrix,M++}n.directional[g]=G,g++}else if(N.isSpotLight){let G=t.get(N);G.position.setFromMatrixPosition(N.matrixWorld),G.color.copy(X).multiplyScalar(W),G.distance=P,G.coneCos=Math.cos(N.angle),G.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),G.decay=N.decay,n.spot[_]=G;let $=N.shadow;if(N.map&&(n.spotLightMap[S]=N.map,S++,$.updateMatrices(N),N.castShadow&&R++),n.spotLightMatrix[_]=$.matrix,N.castShadow){let Z=e.get(N);Z.shadowIntensity=$.intensity,Z.shadowBias=$.bias,Z.shadowNormalBias=$.normalBias,Z.shadowRadius=$.radius,Z.shadowMapSize=$.mapSize,n.spotShadow[_]=Z,n.spotShadowMap[_]=q,b++}_++}else if(N.isRectAreaLight){let G=t.get(N);G.color.copy(X).multiplyScalar(W),G.halfWidth.set(N.width*.5,0,0),G.halfHeight.set(0,N.height*.5,0),n.rectArea[v]=G,v++}else if(N.isPointLight){let G=t.get(N);if(G.color.copy(N.color).multiplyScalar(N.intensity),G.distance=N.distance,G.decay=N.decay,N.castShadow){let $=N.shadow,Z=e.get(N);Z.shadowIntensity=$.intensity,Z.shadowBias=$.bias,Z.shadowNormalBias=$.normalBias,Z.shadowRadius=$.radius,Z.shadowMapSize=$.mapSize,Z.shadowCameraNear=$.camera.near,Z.shadowCameraFar=$.camera.far,n.pointShadow[m]=Z,n.pointShadowMap[m]=q,n.pointShadowMatrix[m]=N.shadow.matrix,w++}n.point[m]=G,m++}else if(N.isHemisphereLight){let G=t.get(N);G.skyColor.copy(N.color).multiplyScalar(W),G.groundColor.copy(N.groundColor).multiplyScalar(W),n.hemi[y]=G,y++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ct.LTC_FLOAT_1,n.rectAreaLTC2=Ct.LTC_FLOAT_2):(n.rectAreaLTC1=Ct.LTC_HALF_1,n.rectAreaLTC2=Ct.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let I=n.hash;(I.sunLength!==f||I.directionalLength!==g||I.pointLength!==m||I.spotLength!==_||I.rectAreaLength!==v||I.hemiLength!==y||I.numSunShadows!==p||I.numDirectionalShadows!==M||I.numPointShadows!==w||I.numSpotShadows!==b||I.numSpotMaps!==S||I.numLightProbes!==A)&&(n.sun.length=f,n.directional.length=g,n.spot.length=_,n.rectArea.length=v,n.point.length=m,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=b,n.spotShadowMap.length=b,n.spotLightMatrix.length=b+S-R,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=A,I.sunLength=f,I.directionalLength=g,I.pointLength=m,I.spotLength=_,I.rectAreaLength=v,I.hemiLength=y,I.numSunShadows=p,I.numDirectionalShadows=M,I.numPointShadows=w,I.numSpotShadows=b,I.numSpotMaps=S,I.numLightProbes=A,n.version=tS++)}function c(l,h){let d=0,u=0,f=0,p=0,x=0,g=0,m=h.matrixWorldInverse;for(let _=0,v=l.length;_<v;_++){let y=l[_];if(y.isSunLight){let M=n.sun[d];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(m),d++}else if(y.isDirectionalLight){let M=n.directional[u];M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),u++}else if(y.isSpotLight){let M=n.spot[p];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),p++}else if(y.isRectAreaLight){let M=n.rectArea[x];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),x++}else if(y.isPointLight){let M=n.point[f];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let M=n.hemi[g];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(m),g++}}}return{setup:a,setupView:c,state:n}}function rg(i){let t=new nS(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):e.push(d)}function a(d){n.push(d)}function c(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function l(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function iS(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new rg(i),t.set(s,[a])):r>=o.length?(a=new rg(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var sS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rS=`uniform sampler2D shadow_pass;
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
}`,oS=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],aS=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],og=new ne,wa=new F,Ed=new F;function lS(i,t,e){let n=new Ps,s=new Ut,r=new Ut,o=new ke,a=new Is,c=new Ql,l={},h=e.maxTextureSize,d={[Us]:Gn,[Gn]:Us,[Fi]:Fi},u=new Jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ut},radius:{value:4}},vertexShader:sS,fragmentShader:rS}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new tn;p.setAttribute("position",new Je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ae(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cr;let m=this.type;this.render=function(w,b,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===Zp&&(Yt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=cr);let R=i.getRenderTarget(),A=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),C=i.state;C.setBlending(hr),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let H=m!==this.type;H&&b.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(X=>X.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,X=w.length;N<X;N++){let W=w[N],P=W.shadow;if(P===void 0){Yt("WebGLShadowMap:",W,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;s.copy(P.mapSize);let q=P.getFrameExtents();s.multiply(q),r.copy(P.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/q.x),s.x=r.x*q.x,P.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/q.y),s.y=r.y*q.y,P.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(P.camera._reversedDepth=G,P.map===null||H===!0){if(P.map!==null&&(P.map.depthTexture!==null&&(P.map.depthTexture.dispose(),P.map.depthTexture=null),P.map.dispose()),this.type===Qr){if(W.isPointLight){Yt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}P.map=new Hn(s.x,s.y,{format:Fs,type:Qn,minFilter:Bn,magFilter:Bn,generateMipmaps:!1}),P.map.texture.name=W.name+".shadowMap",P.map.depthTexture=new yi(s.x,s.y,Wn),P.map.depthTexture.name=W.name+".shadowMapDepth",P.map.depthTexture.format=is,P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=_n,P.map.depthTexture.magFilter=_n}else W.isPointLight?(P.map=new Ta(s.x),P.map.depthTexture=new sa(s.x,Si)):(P.map=new Hn(s.x,s.y),P.map.depthTexture=new yi(s.x,s.y,Si)),P.map.depthTexture.name=W.name+".shadowMap",P.map.depthTexture.format=is,this.type===cr?(P.map.depthTexture.compareFunction=G?dd:ud,P.map.depthTexture.minFilter=Bn,P.map.depthTexture.magFilter=Bn):(P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=_n,P.map.depthTexture.magFilter=_n);P.camera.updateProjectionMatrix()}P.map.isWebGLCubeRenderTarget!==!0&&(P.map.width!==s.x||P.map.height!==s.y)&&P.map.setSize(s.x,s.y);let $=P.map.isWebGLCubeRenderTarget?6:P.getViewportCount();W.isPointLight!==!0&&P.updateMatrices(W,S);let Z=(P.camera.layers.mask&4294967294)!==0?P.camera.layers:S.layers;for(let U=0;U<$;U++){let nt=P.getCamera(U);if(W.isPointLight){let B=P.camera,et=P.matrix,rt=W.distance||B.far;rt!==B.far&&(B.far=rt,B.updateProjectionMatrix()),wa.setFromMatrixPosition(W.matrixWorld),B.position.copy(wa),Ed.copy(B.position),Ed.add(oS[U]),B.up.copy(aS[U]),B.lookAt(Ed),B.updateMatrixWorld(),et.makeTranslation(-wa.x,-wa.y,-wa.z),og.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),P._frustum.setFromProjectionMatrix(og,B.coordinateSystem,B.reversedDepth)}if(P.map.isWebGLCubeRenderTarget)i.setRenderTarget(P.map,U),i.clear();else{U===0&&(i.setRenderTarget(P.map),i.clear());let B=P.getViewport(U);o.set(r.x*B.x,r.y*B.y,r.x*B.z,r.y*B.w),C.viewport(o)}n=P.getFrustum(U),y(b,S,nt,W,Z,this.type)}P.isPointLightShadow!==!0&&this.type===Qr&&_(P,S),P.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(R,A,I)};function _(w,b){let S=t.update(x);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new Hn(s.x,s.y,{format:Fs,type:Qn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(b,null,S,u,x,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(b,null,S,f,x,null)}function v(w,b,S,R){let A=null,I=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)A=I;else if(A=S.isPointLight===!0?c:a,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let C=A.uuid,H=b.uuid,N=l[C];N===void 0&&(N={},l[C]=N);let X=N[H];X===void 0&&(X=A.clone(),N[H]=X,b.addEventListener("dispose",M)),A=X}if(A.visible=b.visible,A.wireframe=b.wireframe,R===Qr?A.side=b.shadowSide!==null?b.shadowSide:b.side:A.side=b.shadowSide!==null?b.shadowSide:d[b.side],A.alphaMap=b.alphaMap,A.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,A.map=b.map,A.clipShadows=b.clipShadows,A.clippingPlanes=b.clippingPlanes,A.clipIntersection=b.clipIntersection,A.displacementMap=b.displacementMap,A.displacementScale=b.displacementScale,A.displacementBias=b.displacementBias,A.wireframeLinewidth=b.wireframeLinewidth,A.linewidth=b.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let C=i.properties.get(A);C.light=S}return A}function y(w,b,S,R,A,I){if(w.visible===!1)return;if(w.layers.test(A)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&I===Qr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let N=t.update(w),X=w.material;if(Array.isArray(X)){let W=N.groups;for(let P=0,q=W.length;P<q;P++){let G=W[P],$=X[G.materialIndex];if($&&$.visible){let Z=v(w,$,R,I);w.onBeforeShadow(i,w,b,S,N,Z,G),i.renderBufferDirect(S,null,N,Z,w,G),w.onAfterShadow(i,w,b,S,N,Z,G)}}}else if(X.visible){let W=v(w,X,R,I);w.onBeforeShadow(i,w,b,S,N,W,null),i.renderBufferDirect(S,null,N,W,w,null),w.onAfterShadow(i,w,b,S,N,W,null)}}let H=w.children;for(let N=0,X=H.length;N<X;N++)y(H[N],b,S,R,A,I)}function M(w){w.target.removeEventListener("dispose",M);for(let S in l){let R=l[S],A=w.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function cS(i,t){function e(){let O=!1,ct=new ke,st=null,Mt=new ke(0,0,0,0);return{setMask:function(gt){st!==gt&&!O&&(i.colorMask(gt,gt,gt,gt),st=gt)},setLocked:function(gt){O=gt},setClear:function(gt,bt,Vt,oe,mt){mt===!0&&(gt*=oe,bt*=oe,Vt*=oe),ct.set(gt,bt,Vt,oe),Mt.equals(ct)===!1&&(i.clearColor(gt,bt,Vt,oe),Mt.copy(ct))},reset:function(){O=!1,st=null,Mt.set(-1,0,0,0)}}}function n(){let O=!1,ct=!1,st=null,Mt=null,gt=null;return{setReversed:function(bt){if(ct!==bt){let Vt=t.get("EXT_clip_control");bt?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),ct=bt;let oe=gt;gt=null,this.setClear(oe)}},getReversed:function(){return ct},setTest:function(bt){bt?D(i.DEPTH_TEST):J(i.DEPTH_TEST)},setMask:function(bt){st!==bt&&!O&&(i.depthMask(bt),st=bt)},setFunc:function(bt){if(ct&&(bt=Cm[bt]),Mt!==bt){switch(bt){case Ol:i.depthFunc(i.NEVER);break;case kl:i.depthFunc(i.ALWAYS);break;case Bl:i.depthFunc(i.LESS);break;case Vr:i.depthFunc(i.LEQUAL);break;case zl:i.depthFunc(i.EQUAL);break;case Hl:i.depthFunc(i.GEQUAL);break;case Gl:i.depthFunc(i.GREATER);break;case Vl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Mt=bt}},setLocked:function(bt){O=bt},setClear:function(bt){gt!==bt&&(gt=bt,ct&&(bt=1-bt),i.clearDepth(bt))},reset:function(){O=!1,st=null,Mt=null,gt=null,ct=!1}}}function s(){let O=!1,ct=null,st=null,Mt=null,gt=null,bt=null,Vt=null,oe=null,mt=null;return{setTest:function(Xt){O||(Xt?D(i.STENCIL_TEST):J(i.STENCIL_TEST))},setMask:function(Xt){ct!==Xt&&!O&&(i.stencilMask(Xt),ct=Xt)},setFunc:function(Xt,re,Rt){(st!==Xt||Mt!==re||gt!==Rt)&&(i.stencilFunc(Xt,re,Rt),st=Xt,Mt=re,gt=Rt)},setOp:function(Xt,re,Rt){(bt!==Xt||Vt!==re||oe!==Rt)&&(i.stencilOp(Xt,re,Rt),bt=Xt,Vt=re,oe=Rt)},setLocked:function(Xt){O=Xt},setClear:function(Xt){mt!==Xt&&(i.clearStencil(Xt),mt=Xt)},reset:function(){O=!1,ct=null,st=null,Mt=null,gt=null,bt=null,Vt=null,oe=null,mt=null}}}let r=new e,o=new n,a=new s,c={},l=new WeakMap,h={},d={},u={},f=new WeakMap,p=[],x=null,g=!1,m=null,_=null,v=null,y=null,M=null,w=null,b=null,S=new At(0,0,0),R=0,A=!1,I=null,C=null,H=null,N=null,X=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,q=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(G)[1]),P=q>=1):G.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),P=q>=2);let $=null,Z={},U=i.getParameter(i.SCISSOR_BOX),nt=i.getParameter(i.VIEWPORT),B=new ke().fromArray(U),et=new ke().fromArray(nt);function rt(O,ct,st,Mt){let gt=new Uint8Array(4),bt=i.createTexture();i.bindTexture(O,bt),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Vt=0;Vt<st;Vt++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(ct,0,i.RGBA,1,1,Mt,0,i.RGBA,i.UNSIGNED_BYTE,gt):i.texImage2D(ct+Vt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,gt);return bt}let at={};at[i.TEXTURE_2D]=rt(i.TEXTURE_2D,i.TEXTURE_2D,1),at[i.TEXTURE_CUBE_MAP]=rt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),at[i.TEXTURE_2D_ARRAY]=rt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),at[i.TEXTURE_3D]=rt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),D(i.DEPTH_TEST),o.setFunc(Vr),Et(!1),Dt(Xu),D(i.CULL_FACE),pt(hr);function D(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function J(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function ht(O,ct){return u[O]!==ct?(i.bindFramebuffer(O,ct),u[O]=ct,O===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ct),O===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ct),!0):!1}function Q(O,ct){let st=p,Mt=!1;if(O){st=f.get(ct),st===void 0&&(st=[],f.set(ct,st));let gt=O.textures;if(st.length!==gt.length||st[0]!==i.COLOR_ATTACHMENT0){for(let bt=0,Vt=gt.length;bt<Vt;bt++)st[bt]=i.COLOR_ATTACHMENT0+bt;st.length=gt.length,Mt=!0}}else st[0]!==i.BACK&&(st[0]=i.BACK,Mt=!0);Mt&&i.drawBuffers(st)}function dt(O){return x!==O?(i.useProgram(O),x=O,!0):!1}let Ot={[ur]:i.FUNC_ADD,[Jp]:i.FUNC_SUBTRACT,[jp]:i.FUNC_REVERSE_SUBTRACT};Ot[Qp]=i.MIN,Ot[tm]=i.MAX;let Tt={[em]:i.ZERO,[nm]:i.ONE,[im]:i.SRC_COLOR,[Zu]:i.SRC_ALPHA,[cm]:i.SRC_ALPHA_SATURATE,[am]:i.DST_COLOR,[rm]:i.DST_ALPHA,[sm]:i.ONE_MINUS_SRC_COLOR,[Ku]:i.ONE_MINUS_SRC_ALPHA,[lm]:i.ONE_MINUS_DST_COLOR,[om]:i.ONE_MINUS_DST_ALPHA,[hm]:i.CONSTANT_COLOR,[um]:i.ONE_MINUS_CONSTANT_COLOR,[dm]:i.CONSTANT_ALPHA,[fm]:i.ONE_MINUS_CONSTANT_ALPHA};function pt(O,ct,st,Mt,gt,bt,Vt,oe,mt,Xt){if(O===hr){g===!0&&(J(i.BLEND),g=!1);return}if(g===!1&&(D(i.BLEND),g=!0),O!==Kp){if(O!==m||Xt!==A){if((_!==ur||M!==ur)&&(i.blendEquation(i.FUNC_ADD),_=ur,M=ur),Xt)switch(O){case to:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $u:i.blendFunc(i.ONE,i.ONE);break;case qu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Yu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Zt("WebGLState: Invalid blending: ",O);break}else switch(O){case to:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $u:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case qu:Zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Yu:Zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Zt("WebGLState: Invalid blending: ",O);break}v=null,y=null,w=null,b=null,S.set(0,0,0),R=0,m=O,A=Xt}return}gt=gt||ct,bt=bt||st,Vt=Vt||Mt,(ct!==_||gt!==M)&&(i.blendEquationSeparate(Ot[ct],Ot[gt]),_=ct,M=gt),(st!==v||Mt!==y||bt!==w||Vt!==b)&&(i.blendFuncSeparate(Tt[st],Tt[Mt],Tt[bt],Tt[Vt]),v=st,y=Mt,w=bt,b=Vt),(oe.equals(S)===!1||mt!==R)&&(i.blendColor(oe.r,oe.g,oe.b,mt),S.copy(oe),R=mt),m=O,A=!1}function Pt(O,ct){O.side===Fi?J(i.CULL_FACE):D(i.CULL_FACE);let st=O.side===Gn;ct&&(st=!st),Et(st),O.blending===to&&O.transparent===!1?pt(hr):pt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let Mt=O.stencilWrite;a.setTest(Mt),Mt&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Lt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?D(i.SAMPLE_ALPHA_TO_COVERAGE):J(i.SAMPLE_ALPHA_TO_COVERAGE)}function Et(O){I!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),I=O)}function Dt(O){O!==qp?(D(i.CULL_FACE),O!==C&&(O===Xu?i.cullFace(i.BACK):O===Yp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):J(i.CULL_FACE),C=O}function ie(O){O!==H&&(P&&i.lineWidth(O),H=O)}function Lt(O,ct,st){O?(D(i.POLYGON_OFFSET_FILL),(N!==ct||X!==st)&&(N=ct,X=st,o.getReversed()&&(ct=-ct,st=-st),i.polygonOffset(ct,st))):J(i.POLYGON_OFFSET_FILL)}function Ht(O){O?D(i.SCISSOR_TEST):J(i.SCISSOR_TEST)}function jt(O){O===void 0&&(O=i.TEXTURE0+W-1),$!==O&&(i.activeTexture(O),$=O)}function Jt(O,ct,st){st===void 0&&($===null?st=i.TEXTURE0+W-1:st=$);let Mt=Z[st];Mt===void 0&&(Mt={type:void 0,texture:void 0},Z[st]=Mt),(Mt.type!==O||Mt.texture!==ct)&&($!==st&&(i.activeTexture(st),$=st),i.bindTexture(O,ct||at[O]),Mt.type=O,Mt.texture=ct)}function z(){let O=Z[$];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function se(){try{i.compressedTexImage2D(...arguments)}catch(O){Zt("WebGLState:",O)}}function qt(){try{i.compressedTexImage3D(...arguments)}catch(O){Zt("WebGLState:",O)}}function ce(){try{i.texSubImage2D(...arguments)}catch(O){Zt("WebGLState:",O)}}function yt(){try{i.texSubImage3D(...arguments)}catch(O){Zt("WebGLState:",O)}}function Re(){try{i.compressedTexSubImage2D(...arguments)}catch(O){Zt("WebGLState:",O)}}function Gt(){try{i.compressedTexSubImage3D(...arguments)}catch(O){Zt("WebGLState:",O)}}function Wt(){try{i.texStorage2D(...arguments)}catch(O){Zt("WebGLState:",O)}}function L(){try{i.texStorage3D(...arguments)}catch(O){Zt("WebGLState:",O)}}function E(){try{i.texImage2D(...arguments)}catch(O){Zt("WebGLState:",O)}}function Y(){try{i.texImage3D(...arguments)}catch(O){Zt("WebGLState:",O)}}function ut(O){return d[O]!==void 0?d[O]:i.getParameter(O)}function lt(O,ct){d[O]!==ct&&(i.pixelStorei(O,ct),d[O]=ct)}function _t(O){B.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),B.copy(O))}function xt(O){et.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),et.copy(O))}function ot(O,ct){let st=l.get(ct);st===void 0&&(st=new WeakMap,l.set(ct,st));let Mt=st.get(O);Mt===void 0&&(Mt=i.getUniformBlockIndex(ct,O.name),i.uniformBlockBinding(ct,Mt,Mt),st.set(O,Mt))}function it(O,ct,st){let gt=l.get(ct).get(O);c[gt]!==st&&(i.bindBufferBase(i.UNIFORM_BUFFER,gt,st),c[gt]=st)}function vt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},$=null,Z={},u={},c={},f=new WeakMap,p=[],x=null,g=!1,m=null,_=null,v=null,y=null,M=null,w=null,b=null,S=new At(0,0,0),R=0,A=!1,I=null,C=null,H=null,N=null,X=null,B.set(0,0,i.canvas.width,i.canvas.height),et.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:D,disable:J,bindFramebuffer:ht,drawBuffers:Q,useProgram:dt,setBlending:pt,setMaterial:Pt,setFlipSided:Et,setCullFace:Dt,setLineWidth:ie,setPolygonOffset:Lt,setScissorTest:Ht,activeTexture:jt,bindTexture:Jt,unbindTexture:z,compressedTexImage2D:se,compressedTexImage3D:qt,texImage2D:E,texImage3D:Y,pixelStorei:lt,getParameter:ut,updateUBOMapping:ot,uniformBlockBinding:it,texStorage2D:Wt,texStorage3D:L,texSubImage2D:ce,texSubImage3D:yt,compressedTexSubImage2D:Re,compressedTexSubImage3D:Gt,scissor:_t,viewport:xt,reset:vt}}function hS(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ut,h=new WeakMap,d=new Set,u,f=new WeakMap,p=new Set,x=new FinalizationRegistry(L=>p.delete(L)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,E){return g?new OffscreenCanvas(L,E):Jo("canvas")}function _(L,E,Y){let ut=1,lt=Wt(L);if((lt.width>Y||lt.height>Y)&&(ut=Y/Math.max(lt.width,lt.height)),ut<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let _t=Math.floor(ut*lt.width),xt=Math.floor(ut*lt.height);u===void 0&&(u=m(_t,xt));let ot=E?m(_t,xt):u;return ot.width=_t,ot.height=xt,ot.getContext("2d").drawImage(L,0,0,_t,xt),Yt("WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+_t+"x"+xt+")."),ot}else return"data"in L&&Yt("WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),L;return L}function v(L){return L.generateMipmaps}function y(L){i.generateMipmap(L)}function M(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(L,E,Y,ut,lt,_t=!1){if(L!==null){if(i[L]!==void 0)return i[L];Yt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let xt;ut&&(xt=t.get("EXT_texture_norm16"),xt||Yt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ot=E;if(E===i.RED&&(Y===i.FLOAT&&(ot=i.R32F),Y===i.HALF_FLOAT&&(ot=i.R16F),Y===i.UNSIGNED_BYTE&&(ot=i.R8),Y===i.UNSIGNED_SHORT&&xt&&(ot=xt.R16_EXT),Y===i.SHORT&&xt&&(ot=xt.R16_SNORM_EXT)),E===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ot=i.R8UI),Y===i.UNSIGNED_SHORT&&(ot=i.R16UI),Y===i.UNSIGNED_INT&&(ot=i.R32UI),Y===i.BYTE&&(ot=i.R8I),Y===i.SHORT&&(ot=i.R16I),Y===i.INT&&(ot=i.R32I)),E===i.RG&&(Y===i.FLOAT&&(ot=i.RG32F),Y===i.HALF_FLOAT&&(ot=i.RG16F),Y===i.UNSIGNED_BYTE&&(ot=i.RG8),Y===i.UNSIGNED_SHORT&&xt&&(ot=xt.RG16_EXT),Y===i.SHORT&&xt&&(ot=xt.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ot=i.RG8UI),Y===i.UNSIGNED_SHORT&&(ot=i.RG16UI),Y===i.UNSIGNED_INT&&(ot=i.RG32UI),Y===i.BYTE&&(ot=i.RG8I),Y===i.SHORT&&(ot=i.RG16I),Y===i.INT&&(ot=i.RG32I)),E===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ot=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(ot=i.RGB16UI),Y===i.UNSIGNED_INT&&(ot=i.RGB32UI),Y===i.BYTE&&(ot=i.RGB8I),Y===i.SHORT&&(ot=i.RGB16I),Y===i.INT&&(ot=i.RGB32I)),E===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ot=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(ot=i.RGBA16UI),Y===i.UNSIGNED_INT&&(ot=i.RGBA32UI),Y===i.BYTE&&(ot=i.RGBA8I),Y===i.SHORT&&(ot=i.RGBA16I),Y===i.INT&&(ot=i.RGBA32I)),E===i.RGB&&(Y===i.UNSIGNED_SHORT&&xt&&(ot=xt.RGB16_EXT),Y===i.SHORT&&xt&&(ot=xt.RGB16_SNORM_EXT),Y===i.UNSIGNED_INT_5_9_9_9_REV&&(ot=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(ot=i.R11F_G11F_B10F)),E===i.RGBA){let it=_t?Ko:me.getTransfer(lt);Y===i.FLOAT&&(ot=i.RGBA32F),Y===i.HALF_FLOAT&&(ot=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(ot=it===Ee?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT&&xt&&(ot=xt.RGBA16_EXT),Y===i.SHORT&&xt&&(ot=xt.RGBA16_SNORM_EXT),Y===i.UNSIGNED_SHORT_4_4_4_4&&(ot=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(ot=i.RGB5_A1)}return(ot===i.R16F||ot===i.R32F||ot===i.RG16F||ot===i.RG32F||ot===i.RGBA16F||ot===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function b(L,E){let Y;return L?E===null||E===Si||E===fr?Y=i.DEPTH24_STENCIL8:E===Wn?Y=i.DEPTH32F_STENCIL8:E===no&&(Y=i.DEPTH24_STENCIL8,Yt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Si||E===fr?Y=i.DEPTH_COMPONENT24:E===Wn?Y=i.DEPTH_COMPONENT32F:E===no&&(Y=i.DEPTH_COMPONENT16),Y}function S(L,E){return v(L)===!0||L.isFramebufferTexture&&L.minFilter!==_n&&L.minFilter!==Bn?Math.log2(Math.max(E.width,E.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?E.mipmaps.length:1}function R(L){let E=new WeakRef(L);n.get(L).__ref=E,p.add(E),x.register(L,E,E)}function A(L){let E=n.get(L).__ref;E!==void 0&&(p.delete(E),x.unregister(E))}function I(L){H(L.target)}function C(L){N(L.target)}function H(L){L.removeEventListener("dispose",I),A(L),W(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&d.delete(L)}function N(L){L.removeEventListener("dispose",C),A(L),q(L)}function X(){for(let L of p){let E=L.deref();E!==void 0&&(E.isRenderTarget===!0?N(E):H(E))}p.clear(),d.clear()}function W(L){let E=n.get(L);if(E.__webglInit===void 0)return;let Y=L.source,ut=f.get(Y);if(ut){let lt=ut[E.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&P(L),Object.keys(ut).length===0&&f.delete(Y)}n.remove(L)}function P(L){let E=n.get(L);i.deleteTexture(E.__webglTexture);let Y=L.source,ut=f.get(Y);delete ut[E.__cacheKey],o.memory.textures--}function q(L){let E=n.get(L);E.__depthDisposeCallback&&E.__depthDisposeCallback();let Y=L.depthTexture;if(Y&&Y.renderTarget===L&&H(Y),L.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(E.__webglFramebuffer[lt]))for(let _t=0;_t<E.__webglFramebuffer[lt].length;_t++)i.deleteFramebuffer(E.__webglFramebuffer[lt][_t]);else i.deleteFramebuffer(E.__webglFramebuffer[lt]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[lt])}else{if(Array.isArray(E.__webglFramebuffer))for(let lt=0;lt<E.__webglFramebuffer.length;lt++)i.deleteFramebuffer(E.__webglFramebuffer[lt]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let lt=0;lt<E.__webglColorRenderbuffer.length;lt++)E.__webglColorRenderbuffer[lt]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[lt]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let ut=L.textures;for(let lt=0,_t=ut.length;lt<_t;lt++){let xt=n.get(ut[lt]);xt.__webglTexture&&(i.deleteTexture(xt.__webglTexture),o.memory.textures--),n.remove(ut[lt])}n.remove(L)}let G=0;function $(){G=0}function Z(){return G}function U(L){G=L}function nt(){let L=G;return L>=s.maxTextures&&Yt("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,L}function B(L){let E=[];return E.push(L.wrapS),E.push(L.wrapT),E.push(L.wrapR||0),E.push(L.magFilter),E.push(L.minFilter),E.push(L.anisotropy),E.push(L.internalFormat),E.push(L.format),E.push(L.type),E.push(L.generateMipmaps),E.push(L.mipmapsAutoUpdate),E.push(L.premultiplyAlpha),E.push(L.flipY),E.push(L.unpackAlignment),E.push(L.colorSpace),E.join()}function et(L,E){let Y=n.get(L);if(L.isVideoTexture&&Re(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&Y.__version!==L.version){let ut=L.image;if(ut===null)Yt("WebGLRenderer: Texture marked for update but no image data found.");else if(ut.complete===!1)Yt("WebGLRenderer: Texture marked for update but image is incomplete");else{Pt(Y,L,E);return}}else L.isExternalTexture&&(Y.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+E)}function rt(L,E){let Y=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Y.__version!==L.version){Pt(Y,L,E);return}else L.isExternalTexture&&(Y.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+E)}function at(L,E){let Y=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Y.__version!==L.version){Pt(Y,L,E);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+E)}function D(L,E){let Y=n.get(L);if(L.version>0&&Y.__version!==L.version){Et(Y,L,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+E)}let J={[Wl]:i.REPEAT,[Pi]:i.CLAMP_TO_EDGE,[Xl]:i.MIRRORED_REPEAT},ht={[_n]:i.NEAREST,[gm]:i.NEAREST_MIPMAP_NEAREST,[xa]:i.NEAREST_MIPMAP_LINEAR,[Bn]:i.LINEAR,[pc]:i.LINEAR_MIPMAP_NEAREST,[os]:i.LINEAR_MIPMAP_LINEAR},Q={[ym]:i.NEVER,[fd]:i.ALWAYS,[bm]:i.LESS,[ud]:i.LEQUAL,[Mm]:i.EQUAL,[dd]:i.GEQUAL,[Sm]:i.GREATER,[wm]:i.NOTEQUAL};function dt(L,E){if(E.type===Wn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Bn||E.magFilter===pc||E.magFilter===xa||E.magFilter===os||E.minFilter===Bn||E.minFilter===pc||E.minFilter===xa||E.minFilter===os)&&Yt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,J[E.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,J[E.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,J[E.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,ht[E.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,ht[E.minFilter]),E.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,Q[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===_n||E.minFilter!==xa&&E.minFilter!==os||E.type===Wn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Ot(L,E){let Y=!1;L.__webglInit===void 0&&(L.__webglInit=!0,E.addEventListener("dispose",I),R(E));let ut=E.source,lt=f.get(ut);lt===void 0&&(lt={},f.set(ut,lt));let _t=B(E);if(_t!==L.__cacheKey){lt[_t]===void 0&&(lt[_t]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),lt[_t].usedTimes++;let xt=lt[L.__cacheKey];xt!==void 0&&(lt[L.__cacheKey].usedTimes--,xt.usedTimes===0&&P(E)),L.__cacheKey=_t,L.__webglTexture=lt[_t].texture}return Y}function Tt(L,E,Y){return Math.floor(Math.floor(L/Y)/E)}function pt(L,E,Y,ut){let _t=L.updateRanges;if(_t.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,Y,ut,E.data);else{_t.sort((O,ct)=>O.start-ct.start);let xt=0;for(let O=1;O<_t.length;O++){let ct=_t[xt],st=_t[O],Mt=ct.start+ct.count,gt=Tt(st.start,E.width,4),bt=Tt(ct.start,E.width,4);st.start<=Mt+1&&gt===bt&&Tt(st.start+st.count-1,E.width,4)===gt?ct.count=Math.max(ct.count,st.start+st.count-ct.start):(++xt,_t[xt]=st)}_t.length=xt+1;let ot=e.getParameter(i.UNPACK_ROW_LENGTH),it=e.getParameter(i.UNPACK_SKIP_PIXELS),vt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let O=0,ct=_t.length;O<ct;O++){let st=_t[O],Mt=Math.floor(st.start/4),gt=Math.ceil(st.count/4),bt=Mt%E.width,Vt=Math.floor(Mt/E.width),oe=gt,mt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,bt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Vt),e.texSubImage2D(i.TEXTURE_2D,0,bt,Vt,oe,mt,Y,ut,E.data)}L.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ot),e.pixelStorei(i.UNPACK_SKIP_PIXELS,it),e.pixelStorei(i.UNPACK_SKIP_ROWS,vt)}}function Pt(L,E,Y){let ut=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ut=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ut=i.TEXTURE_3D);let lt=Ot(L,E),_t=E.source;e.bindTexture(ut,L.__webglTexture,i.TEXTURE0+Y);let xt=n.get(_t);if(_t.version!==xt.__version||lt===!0){if(e.activeTexture(i.TEXTURE0+Y),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let mt=me.getPrimaries(me.workingColorSpace),Xt=E.colorSpace===ls?null:me.getPrimaries(E.colorSpace),re=E.colorSpace===ls||mt===Xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,re)}e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let it=_(E.image,!1,s.maxTextureSize);it=Gt(E,it);let vt=r.convert(E.format,E.colorSpace),O=r.convert(E.type),ct=w(E.internalFormat,vt,O,E.normalized,E.colorSpace,E.isVideoTexture);dt(ut,E);let st,Mt=E.mipmaps,gt=E.isVideoTexture!==!0,bt=xt.__version===void 0||lt===!0,Vt=_t.dataReady,oe=S(E,it);if(E.isDepthTexture)ct=b(E.format===as,E.type),bt&&(gt?e.texStorage2D(i.TEXTURE_2D,1,ct,it.width,it.height):e.texImage2D(i.TEXTURE_2D,0,ct,it.width,it.height,0,vt,O,null));else if(E.isDataTexture)if(Mt.length>0){gt&&bt&&e.texStorage2D(i.TEXTURE_2D,oe,ct,Mt[0].width,Mt[0].height);for(let mt=0,Xt=Mt.length;mt<Xt;mt++)st=Mt[mt],gt?Vt&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,st.width,st.height,vt,O,st.data):e.texImage2D(i.TEXTURE_2D,mt,ct,st.width,st.height,0,vt,O,st.data);E.generateMipmaps=!1}else gt?(bt&&e.texStorage2D(i.TEXTURE_2D,oe,ct,it.width,it.height),Vt&&pt(E,it,vt,O)):e.texImage2D(i.TEXTURE_2D,0,ct,it.width,it.height,0,vt,O,it.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){gt&&bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,oe,ct,Mt[0].width,Mt[0].height,it.depth);for(let mt=0,Xt=Mt.length;mt<Xt;mt++)if(st=Mt[mt],E.format!==wi)if(vt!==null)if(gt){if(Vt)if(E.layerUpdates.size>0){let re=Sd(st.width,st.height,E.format,E.type);for(let Rt of E.layerUpdates){let Ce=st.data.subarray(Rt*re/st.data.BYTES_PER_ELEMENT,(Rt+1)*re/st.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,Rt,st.width,st.height,1,vt,Ce)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,st.width,st.height,it.depth,vt,st.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,mt,ct,st.width,st.height,it.depth,0,st.data,0,0);else Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else gt?Vt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,st.width,st.height,it.depth,vt,O,st.data):e.texImage3D(i.TEXTURE_2D_ARRAY,mt,ct,st.width,st.height,it.depth,0,vt,O,st.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{gt&&bt&&e.texStorage2D(i.TEXTURE_2D,oe,ct,Mt[0].width,Mt[0].height);for(let mt=0,Xt=Mt.length;mt<Xt;mt++)st=Mt[mt],E.format!==wi?vt!==null?gt?Vt&&e.compressedTexSubImage2D(i.TEXTURE_2D,mt,0,0,st.width,st.height,vt,st.data):e.compressedTexImage2D(i.TEXTURE_2D,mt,ct,st.width,st.height,0,st.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):gt?Vt&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,st.width,st.height,vt,O,st.data):e.texImage2D(i.TEXTURE_2D,mt,ct,st.width,st.height,0,vt,O,st.data)}else if(E.isDataArrayTexture)if(gt){if(bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,oe,ct,it.width,it.height,it.depth),Vt)if(E.layerUpdates.size>0){let mt=Sd(it.width,it.height,E.format,E.type);for(let Xt of E.layerUpdates){let re=it.data.subarray(Xt*mt/it.data.BYTES_PER_ELEMENT,(Xt+1)*mt/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Xt,it.width,it.height,1,vt,O,re)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,vt,O,it.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ct,it.width,it.height,it.depth,0,vt,O,it.data);else if(E.isData3DTexture)gt?(bt&&e.texStorage3D(i.TEXTURE_3D,oe,ct,it.width,it.height,it.depth),Vt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,vt,O,it.data)):e.texImage3D(i.TEXTURE_3D,0,ct,it.width,it.height,it.depth,0,vt,O,it.data);else if(E.isFramebufferTexture){if(bt)if(gt)e.texStorage2D(i.TEXTURE_2D,oe,ct,it.width,it.height);else{let mt=it.width,Xt=it.height;for(let re=0;re<oe;re++)e.texImage2D(i.TEXTURE_2D,re,ct,mt,Xt,0,vt,O,null),mt>>=1,Xt>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in i){let mt=i.canvas;if(mt.hasAttribute("layoutsubtree")||mt.setAttribute("layoutsubtree","true"),it.parentNode!==mt){mt.appendChild(it),d.add(E),mt.onpaint=Xt=>{let re=Xt.changedElements;for(let Rt of d)re.includes(Rt.image)&&(Rt.needsUpdate=!0)},mt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,it);else{let re=i.RGBA,Rt=i.RGBA,Ce=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,re,Rt,Ce,it)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Mt.length>0){if(gt&&bt){let mt=Wt(Mt[0]);e.texStorage2D(i.TEXTURE_2D,oe,ct,mt.width,mt.height)}for(let mt=0,Xt=Mt.length;mt<Xt;mt++)st=Mt[mt],gt?Vt&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,vt,O,st):e.texImage2D(i.TEXTURE_2D,mt,ct,vt,O,st);E.generateMipmaps=!1}else if(gt){if(bt){let mt=Wt(it);e.texStorage2D(i.TEXTURE_2D,oe,ct,mt.width,mt.height)}Vt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt,O,it)}else e.texImage2D(i.TEXTURE_2D,0,ct,vt,O,it);v(E)&&E.mipmapsAutoUpdate===!0&&y(ut),xt.__version=_t.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function Et(L,E,Y){if(E.image.length!==6)return;let ut=Ot(L,E),lt=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+Y);let _t=n.get(lt);if(lt.version!==_t.__version||ut===!0){e.activeTexture(i.TEXTURE0+Y);let xt=me.getPrimaries(me.workingColorSpace),ot=E.colorSpace===ls?null:me.getPrimaries(E.colorSpace),it=E.colorSpace===ls||xt===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let vt=E.isCompressedTexture||E.image[0].isCompressedTexture,O=E.image[0]&&E.image[0].isDataTexture,ct=[];for(let Rt=0;Rt<6;Rt++)!vt&&!O?ct[Rt]=_(E.image[Rt],!0,s.maxCubemapSize):ct[Rt]=O?E.image[Rt].image:E.image[Rt],ct[Rt]=Gt(E,ct[Rt]);let st=ct[0],Mt=r.convert(E.format,E.colorSpace),gt=r.convert(E.type),bt=w(E.internalFormat,Mt,gt,E.normalized,E.colorSpace),Vt=E.isVideoTexture!==!0,oe=_t.__version===void 0||ut===!0,mt=lt.dataReady,Xt=S(E,st);dt(i.TEXTURE_CUBE_MAP,E);let re;if(E.isDepthTexture){if(bt=b(E.format===as,E.type),oe)if(Vt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,bt,st.width,st.height);else for(let Rt=0;Rt<6;Rt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,bt,st.width,st.height,0,Mt,gt,null)}else if(vt){Vt&&oe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Xt,bt,st.width,st.height);for(let Rt=0;Rt<6;Rt++){re=ct[Rt].mipmaps;for(let Ce=0;Ce<re.length;Ce++){let mn=re[Ce];E.format!==wi?Mt!==null?Vt?mt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Ce,0,0,mn.width,mn.height,Mt,mn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Ce,bt,mn.width,mn.height,0,mn.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Vt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Ce,0,0,mn.width,mn.height,Mt,gt,mn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Ce,bt,mn.width,mn.height,0,Mt,gt,mn.data)}}}else{if(re=E.mipmaps,Vt&&oe){re.length>0&&Xt++;let Rt=Wt(ct[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Xt,bt,Rt.width,Rt.height)}for(let Rt=0;Rt<6;Rt++)if(O){Vt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,0,0,ct[Rt].width,ct[Rt].height,Mt,gt,ct[Rt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,bt,ct[Rt].width,ct[Rt].height,0,Mt,gt,ct[Rt].data);for(let Ce=0;Ce<re.length;Ce++){let vs=re[Ce].image[Rt].image;Vt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Ce+1,0,0,vs.width,vs.height,Mt,gt,vs.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Ce+1,bt,vs.width,vs.height,0,Mt,gt,vs.data)}}else{Vt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,0,0,Mt,gt,ct[Rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,bt,Mt,gt,ct[Rt]);for(let Ce=0;Ce<re.length;Ce++){let mn=re[Ce];Vt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Ce+1,0,0,Mt,gt,mn.image[Rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Ce+1,bt,Mt,gt,mn.image[Rt])}}}v(E)&&E.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),_t.__version=lt.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function Dt(L,E,Y,ut,lt,_t){let xt=r.convert(Y.format,Y.colorSpace),ot=r.convert(Y.type),it=w(Y.internalFormat,xt,ot,Y.normalized,Y.colorSpace),vt=n.get(E),O=n.get(Y);if(O.__renderTarget=E,!vt.__hasExternalTextures){let ct=Math.max(1,E.width>>_t),st=Math.max(1,E.height>>_t);lt===i.TEXTURE_3D||lt===i.TEXTURE_2D_ARRAY?e.texImage3D(lt,_t,it,ct,st,E.depth,0,xt,ot,null):e.texImage2D(lt,_t,it,ct,st,0,xt,ot,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),yt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,lt,O.__webglTexture,0,ce(E)):(lt===i.TEXTURE_2D||lt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ut,lt,O.__webglTexture,_t),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ie(L,E,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,L),E.depthBuffer){let ut=E.depthTexture,lt=ut&&ut.isDepthTexture?ut.type:null,_t=b(E.stencilBuffer,lt),xt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;yt(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ce(E),_t,E.width,E.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,ce(E),_t,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,_t,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,xt,i.RENDERBUFFER,L)}else{let ut=E.textures;for(let lt=0;lt<ut.length;lt++){let _t=ut[lt],xt=r.convert(_t.format,_t.colorSpace),ot=r.convert(_t.type),it=w(_t.internalFormat,xt,ot,_t.normalized,_t.colorSpace);yt(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ce(E),it,E.width,E.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,ce(E),it,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,it,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Lt(L,E,Y){let ut=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let lt=n.get(E.depthTexture);lt.__renderTarget=E;let _t=ut?E.depthTexture.image[0]:E.depthTexture.image;(!lt.__webglTexture||_t.width!==E.width||_t.height!==E.height)&&(_t.width=E.width,_t.height=E.height,E.depthTexture.needsUpdate=!0),ut?D(E.depthTexture,0):et(E.depthTexture,0);let xt=lt.__webglTexture,ot=ce(E),it=ut?i.TEXTURE_CUBE_MAP_POSITIVE_X+Y:i.TEXTURE_2D,vt=E.depthTexture.format===as?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===is)yt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,it,xt,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,vt,it,xt,0);else if(E.depthTexture.format===as)yt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,it,xt,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,vt,it,xt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ht(L){let E=n.get(L),Y=L.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==L.depthTexture){let ut=L.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ut){let lt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ut.removeEventListener("dispose",lt)};ut.addEventListener("dispose",lt),E.__depthDisposeCallback=lt}E.__boundDepthTexture=ut}if(L.depthTexture&&!E.__autoAllocateDepthBuffer)if(Y)for(let ut=0;ut<6;ut++)Lt(E.__webglFramebuffer[ut],L,ut);else L.texture.mipmaps.length>0?Lt(E.__webglFramebuffer[0],L,0):Lt(E.__webglFramebuffer,L,0);else if(Y){E.__webglDepthbuffer=[];for(let ut=0;ut<6;ut++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[ut]),E.__webglDepthbuffer[ut]===void 0)E.__webglDepthbuffer[ut]=i.createRenderbuffer(),ie(E.__webglDepthbuffer[ut],L,!1);else{let lt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=E.__webglDepthbuffer[ut];i.bindRenderbuffer(i.RENDERBUFFER,_t),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,_t)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),ie(E.__webglDepthbuffer,L,!1);else{let lt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,_t),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,_t)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function jt(L,E,Y){let ut=n.get(L);E!==void 0&&Dt(ut.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&Ht(L)}function Jt(L){let E=L.texture,Y=n.get(L),ut=n.get(E);L.addEventListener("dispose",C),R(L);let lt=L.textures,_t=L.isWebGLCubeRenderTarget===!0,xt=lt.length>1;if(xt||(ut.__webglTexture===void 0&&(ut.__webglTexture=i.createTexture()),ut.__version=E.version,o.memory.textures++),_t){Y.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(E.mipmaps.length>0){Y.__webglFramebuffer[ot]=[];for(let it=0;it<E.mipmaps.length;it++)Y.__webglFramebuffer[ot][it]=i.createFramebuffer()}else Y.__webglFramebuffer[ot]=i.createFramebuffer()}else{if(E.mipmaps.length>0){Y.__webglFramebuffer=[];for(let ot=0;ot<E.mipmaps.length;ot++)Y.__webglFramebuffer[ot]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(xt)for(let ot=0,it=lt.length;ot<it;ot++){let vt=n.get(lt[ot]);vt.__webglTexture===void 0&&(vt.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&yt(L)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let ot=0;ot<lt.length;ot++){let it=lt[ot];Y.__webglColorRenderbuffer[ot]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[ot]);let vt=r.convert(it.format,it.colorSpace),O=r.convert(it.type),ct=w(it.internalFormat,vt,O,it.normalized,it.colorSpace,L.isXRRenderTarget===!0),st=ce(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,st,ct,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,Y.__webglColorRenderbuffer[ot])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),ie(Y.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(_t){e.bindTexture(i.TEXTURE_CUBE_MAP,ut.__webglTexture),dt(i.TEXTURE_CUBE_MAP,E);for(let ot=0;ot<6;ot++)if(E.mipmaps.length>0)for(let it=0;it<E.mipmaps.length;it++)Dt(Y.__webglFramebuffer[ot][it],L,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,it);else Dt(Y.__webglFramebuffer[ot],L,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);v(E)?y(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(xt){for(let ot=0,it=lt.length;ot<it;ot++){let vt=lt[ot],O=n.get(vt),ct=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ct=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ct,O.__webglTexture),dt(ct,vt),Dt(Y.__webglFramebuffer,L,vt,i.COLOR_ATTACHMENT0+ot,ct,0),v(vt)&&y(ct)}e.unbindTexture()}else{let ot=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ot=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ot,ut.__webglTexture),dt(ot,E),E.mipmaps.length>0)for(let it=0;it<E.mipmaps.length;it++)Dt(Y.__webglFramebuffer[it],L,E,i.COLOR_ATTACHMENT0,ot,it);else Dt(Y.__webglFramebuffer,L,E,i.COLOR_ATTACHMENT0,ot,0);v(E)?y(ot):E.mipmaps.length>0&&i.texParameteri(ot,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&Ht(L)}function z(L){let E=L.textures;for(let Y=0,ut=E.length;Y<ut;Y++){let lt=E[Y];if(v(lt)&&lt.mipmapsAutoUpdate===!0){let _t=M(L),xt=n.get(lt).__webglTexture;e.bindTexture(_t,xt),y(_t),e.unbindTexture()}}}let se=[];function qt(L){if(L.samples>0){if(yt(L)===!1){let E=L.textures,Y=L.width,ut=L.height,lt=i.COLOR_BUFFER_BIT,_t=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=n.get(L),ot=E.length>1;if(ot)for(let vt=0;vt<E.length;vt++)e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let vt=0;vt<E.length;vt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(lt|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(lt|=i.STENCIL_BUFFER_BIT)),ot){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,xt.__webglColorRenderbuffer[vt]);let O=n.get(E[vt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,O,0)}i.blitFramebuffer(0,0,Y,ut,0,0,Y,ut,lt,i.NEAREST),c===!0&&(se.length=0,se.push(i.COLOR_ATTACHMENT0+vt),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&se.push(_t),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,se))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ot)for(let vt=0;vt<E.length;vt++){e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,xt.__webglColorRenderbuffer[vt]);let O=n.get(E[vt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,O,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&c){let E=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function ce(L){return Math.min(s.maxSamples,L.samples)}function yt(L){let E=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Re(L){let E=o.render.frame;h.get(L)!==E&&(h.set(L,E),L.update())}function Gt(L,E){let Y=L.colorSpace,ut=L.format,lt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Y!==Zo&&Y!==ls&&(me.getTransfer(Y)===Ee?(ut!==wi||lt!==Sn)&&Yt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Zt("WebGLTextures: Unsupported texture color space:",Y)),E}function Wt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=nt,this.resetTextureUnits=$,this.getTextureUnits=Z,this.setTextureUnits=U,this.setTexture2D=et,this.setTexture2DArray=rt,this.setTexture3D=at,this.setTextureCube=D,this.rebindTextures=jt,this.setupRenderTarget=Jt,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=qt,this.setupDepthRenderbuffer=Ht,this.setupFrameBufferTexture=Dt,this.useMultisampledRTT=yt,this.dispose=X}function uS(i,t){function e(n,s=ls){let r,o=me.getTransfer(s);if(n===Sn)return i.UNSIGNED_BYTE;if(n===gc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===xc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ad)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ld)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===rd)return i.BYTE;if(n===od)return i.SHORT;if(n===no)return i.UNSIGNED_SHORT;if(n===mc)return i.INT;if(n===Si)return i.UNSIGNED_INT;if(n===Wn)return i.FLOAT;if(n===Qn)return i.HALF_FLOAT;if(n===cd)return i.ALPHA;if(n===hd)return i.RGB;if(n===wi)return i.RGBA;if(n===is)return i.DEPTH_COMPONENT;if(n===as)return i.DEPTH_STENCIL;if(n===pr)return i.RED;if(n===_c)return i.RED_INTEGER;if(n===Fs)return i.RG;if(n===vc)return i.RG_INTEGER;if(n===yc)return i.RGBA_INTEGER;if(n===_a||n===va||n===ya||n===ba)if(o===Ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===_a)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===_a)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===va)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ba)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===bc||n===Mc||n===Sc||n===wc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===bc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Mc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Sc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===wc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ec||n===Tc||n===Ac||n===Rc||n===Cc||n===Ma||n===Pc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ec||n===Tc)return o===Ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ac)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Rc)return r.COMPRESSED_R11_EAC;if(n===Cc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ma)return r.COMPRESSED_RG11_EAC;if(n===Pc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ic||n===Lc||n===Nc||n===Dc||n===Uc||n===Fc||n===Oc||n===kc||n===Bc||n===zc||n===Hc||n===Gc||n===Vc||n===Wc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ic)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Lc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Nc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Dc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Uc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Oc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===kc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Bc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===zc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Hc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Gc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Vc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Wc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Xc||n===$c||n===qc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Xc)return o===Ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===$c)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===qc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Yc||n===Zc||n===Sa||n===Kc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Yc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Zc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Sa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Kc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===fr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var dS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fS=`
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

}`,Ld=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ra(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Jn({vertexShader:dS,fragmentShader:fS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ae(new Ui(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nd=class extends _i{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,p=null,x=typeof XRWebGLBinding<"u",g=new Ld,m={},_=e.getContextAttributes(),v=null,y=null,M=[],w=[],b=new Ut,S=null,R=null,A=new kn;A.viewport=new ke;let I=new kn;I.viewport=new ke;let C=[A,I],H=new uc,N=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let et=M[B];return et===void 0&&(et=new Zr,M[B]=et),et.getTargetRaySpace()},this.getControllerGrip=function(B){let et=M[B];return et===void 0&&(et=new Zr,M[B]=et),et.getGripSpace()},this.getHand=function(B){let et=M[B];return et===void 0&&(et=new Zr,M[B]=et),et.getHandSpace()};function W(B){let et=w.indexOf(B.inputSource);if(et===-1)return;let rt=M[et];rt!==void 0&&(rt.update(B.inputSource,B.frame,l||o),rt.dispatchEvent({type:B.type,data:B.inputSource}))}function P(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",q);for(let B=0;B<M.length;B++){let et=w[B];et!==null&&(w[B]=null,M[B].disconnect(et))}N=null,X=null,g.reset();for(let B in m)delete m[B];if(t.setRenderTarget(v),f=null,u=null,d=null,s=null,y=null,nt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(b.width,b.height,!1),R!==null){let B=R.camera;B.fov=R.fov,B.zoom=R.zoom,B.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,n.isPresenting===!0&&Yt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,n.isPresenting===!0&&Yt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(B){l=B},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",P),s.addEventListener("inputsourceschange",q),_.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(b),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let rt=null,at=null,D=null;_.depth&&(D=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=_.stencil?as:is,at=_.stencil?fr:Si);let J={colorFormat:e.RGBA8,depthFormat:D,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(J),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new Hn(u.textureWidth,u.textureHeight,{format:wi,type:Sn,depthTexture:new yi(u.textureWidth,u.textureHeight,at,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let rt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,rt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Hn(f.framebufferWidth,f.framebufferHeight,{format:wi,type:Sn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),nt.setContext(s),nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function q(B){for(let et=0;et<B.removed.length;et++){let rt=B.removed[et],at=w.indexOf(rt);at>=0&&(w[at]=null,M[at].disconnect(rt))}for(let et=0;et<B.added.length;et++){let rt=B.added[et],at=w.indexOf(rt);if(at===-1){for(let J=0;J<M.length;J++)if(J>=w.length){w.push(rt),at=J;break}else if(w[J]===null){w[J]=rt,at=J;break}if(at===-1)break}let D=M[at];D&&D.connect(rt)}}function G(B,et){et===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(et.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let et=B.near,rt=B.far;g.texture!==null&&(g.depthNear>0&&(et=g.depthNear),g.depthFar>0&&(rt=g.depthFar)),H.near=I.near=A.near=et,H.far=I.far=A.far=rt,(N!==H.near||X!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),N=H.near,X=H.far),H.layers.mask=B.layers.mask|6,A.layers.mask=H.layers.mask&-5,I.layers.mask=H.layers.mask&-3;let at=B.parent,D=H.cameras;G(H,at);for(let J=0;J<D.length;J++)G(D[J],at);H.projectionMatrix.copy(A.projectionMatrix),H.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&B.isPerspectiveCamera&&(R={camera:B,fov:B.fov,zoom:B.zoom}),$(B,H,at)};function $(B,et,rt){rt===null?B.matrix.copy(et.matrixWorld):(B.matrix.copy(rt.matrixWorld),B.matrix.invert(),B.matrix.multiply(et.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(et.projectionMatrix),B.projectionMatrixInverse.copy(et.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=$r*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(B){c=B,u!==null&&(u.fixedFoveation=B),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=B)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(H)},this.getCameraTexture=function(B){return m[B]};let Z=null;function U(B,et){if(h=et.getViewerPose(l||o),p=et,h!==null){let rt=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let at=!1;rt.length!==H.cameras.length&&(H.cameras.length=0,at=!0);for(let Q=0;Q<rt.length;Q++){let dt=rt[Q],Ot=null;if(f!==null)Ot=f.getViewport(dt);else{let pt=d.getViewSubImage(u,dt);Ot=pt.viewport,Q===0&&(t.setRenderTargetTextures(y,pt.colorTexture,pt.depthStencilTexture),t.setRenderTarget(y))}let Tt=C[Q];Tt===void 0&&(Tt=new kn,Tt.layers.enable(Q),Tt.viewport=new ke,C[Q]=Tt),Tt.matrix.fromArray(dt.transform.matrix),Tt.matrix.decompose(Tt.position,Tt.quaternion,Tt.scale),Tt.projectionMatrix.fromArray(dt.projectionMatrix),Tt.projectionMatrixInverse.copy(Tt.projectionMatrix).invert(),Tt.viewport.set(Ot.x,Ot.y,Ot.width,Ot.height),Q===0&&(H.matrix.copy(Tt.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),at===!0&&H.cameras.push(Tt)}let D=s.enabledFeatures;if(D&&D.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let Q=d.getDepthInformation(rt[0]);Q&&Q.isValid&&Q.texture&&g.init(Q,s.renderState)}if(D&&D.includes("camera-access")&&x){t.state.unbindTexture(),d=n.getBinding();for(let Q=0;Q<rt.length;Q++){let dt=rt[Q].camera;if(dt){let Ot=m[dt];Ot||(Ot=new ra,m[dt]=Ot);let Tt=d.getCameraImage(dt);Ot.sourceTexture=Tt}}}}for(let rt=0;rt<M.length;rt++){let at=w[rt],D=M[rt];at!==null&&D!==void 0&&D.update(at,et,l||o)}Z&&Z(B,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),p=null}let nt=new ag;nt.setAnimationLoop(U),this.setAnimationLoop=function(B){Z=B},this.dispose=function(){}}},pS=new ne,xg=new Qt;xg.set(-1,0,0,0,1,0,0,0,1);function mS(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,yd(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,_,v,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&f(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,_,v):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Gn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Gn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=t.get(m),v=_.envMap,y=_.envMapRotation;v&&(g.envMap.value=v,g.envMapRotation.value.setFromMatrix4(pS.makeRotationFromEuler(y)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(xg),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,_,v){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=v*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,_){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Gn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let _=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function gS(i,t,e,n){let s={},r={};function o(_,v){let y=v.program;n.uniformBlockBinding(_,y,s[_.id])}function a(_,v){let y=s[_.id];y===void 0&&(p(_),y=c(_),s[_.id]=y,_.addEventListener("dispose",g));let M=v.program;n.updateUBOMapping(_,M);let w=t.render.frame;r[_.id]!==w&&(l(_),r[_.id]=w)}function c(_){let v=i.createBuffer(),y=_.__size,M=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,y,M),i.bindBuffer(i.UNIFORM_BUFFER,null),v}function l(_){let v=s[_.id],y=_.uniforms,M=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let w=0,b=y.length;w<b;w++){let S=y[w];if(Array.isArray(S))for(let R=0,A=S.length;R<A;R++)h(S[R],w,R,M);else h(S,w,0,M)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,v,y,M){if(u(_,v,y,M)===!0){let w=_.__offset,b=_.value;if(Array.isArray(b)){let S=0;for(let R=0;R<b.length;R++){let A=b[R],I=x(A,!0);d(A,_.__data,S),S+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else d(b,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,_.__data)}}function d(_,v,y){typeof _=="number"||typeof _=="boolean"?v[y]=_:_.isMatrix3?(v[y]=_.elements[0],v[y+1]=_.elements[1],v[y+2]=_.elements[2],v[y+3]=0,v[y+4]=_.elements[3],v[y+5]=_.elements[4],v[y+6]=_.elements[5],v[y+7]=0,v[y+8]=_.elements[6],v[y+9]=_.elements[7],v[y+10]=_.elements[8],v[y+11]=0):ArrayBuffer.isView(_)?v.set(_.subarray(0,v.length-y),y):_.toArray(v,y)}function u(_,v,y,M){let w=_.value,b=v+"_"+y;if(Array.isArray(w)){M[b]===void 0&&(M[b]=[]);let S=M[b],R=!1;for(let A=0;A<w.length;A++)f(w[A],S,A)===!0&&(R=!0);return R}return f(w,M,b)}function f(_,v,y){if(v[y]===void 0)return typeof _=="number"||typeof _=="boolean"?v[y]=_:ArrayBuffer.isView(_)?v[y]=_.slice():v[y]=_.clone(),!0;{let M=v[y];if(typeof _=="number"||typeof _=="boolean"){if(M!==_)return v[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(M.equals(_)===!1)return M.copy(_),!0}}return!1}function p(_){let v=_.uniforms,y=0,M=16;for(let b=0,S=v.length;b<S;b++){let R=Array.isArray(v[b])?v[b]:[v[b]];for(let A=0,I=R.length;A<I;A++){let C=R[A],H=Array.isArray(C.value)?C.value:[C.value],N=Array.isArray(v[b])||Array.isArray(C.value),X=y;for(let P=0,q=H.length;P<q;P++){let G=H[P],$=x(G,N),Z=y%M,U=Z%$.boundary,nt=Z+U;y+=U,nt!==0&&M-nt<$.storage&&(y+=M-nt),P===0&&(X=y),y+=$.storage}let W=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new W((y-X)/Float32Array.BYTES_PER_ELEMENT),C.__offset=X}}let w=y%M;return w>0&&(y+=M-w),_.__size=y,_.__cache={},this}function x(_,v){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?Yt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):Yt("WebGLRenderer: Unsupported uniform value type.",_),v===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(_){let v=_.target;v.removeEventListener("dispose",g),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function m(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:m}}var xS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Bi=null;function _S(){return Bi===null&&(Bi=new na(xS,16,16,Fs,Qn),Bi.name="DFG_LUT",Bi.minFilter=Bn,Bi.magFilter=Bn,Bi.wrapS=Pi,Bi.wrapT=Pi,Bi.generateMipmaps=!1,Bi.needsUpdate=!0),Bi}var th=class{constructor(t={}){let{canvas:e=Tm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Sn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=f,g=new Set([yc,vc,_c]),m=new Set([Sn,Si,no,fr,gc,xc]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},M=null,w=null,b=[],S=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,I=!1,C=null,H=null,N=null,X=null;this._outputColorSpace=Mn;let W=0,P=0,q=null,G=-1,$=null,Z=new ke,U=new ke,nt=null,B=new At(0),et=0,rt=e.width,at=e.height,D=1,J=null,ht=null,Q=new ke(0,0,rt,at),dt=new ke(0,0,rt,at),Ot=!1,Tt=new Ps,pt=new Kl,Pt=!1,Et=!1,Dt=new ne,ie=new F,Lt=new ke,Ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},jt=!1;function Jt(){return q===null?D:1}let z=n;function se(T,V){return e.getContext(T,V)}let qt,ce,yt,Re,Gt,Wt,L,E,Y,ut,lt,_t,xt,ot,it,vt,O,ct,st,Mt,gt,bt,Vt;try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Xt,!1),e.addEventListener("webglcontextrestored",re,!1),e.addEventListener("webglcontextcreationerror",Rt,!1),z===null){let V="webgl2";if(z=se(V,T),z===null)throw se(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}oe()}catch(T){throw e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",re,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),Zt("WebGLRenderer: "+T.message),T}function oe(){qt=new C1(z),qt.init(),gt=new uS(z,qt),ce=new _1(z,qt,t,gt),yt=new cS(z,qt),ce.reversedDepthBuffer&&u&&yt.buffers.depth.setReversed(!0),H=z.createFramebuffer(),N=z.createFramebuffer(),X=z.createFramebuffer(),Re=new L1(z),Gt=new ZM,Wt=new hS(z,qt,yt,Gt,ce,gt,Re),L=new R1(A),E=new Dv(z),bt=new g1(z,E),Y=new P1(z,E,Re,bt),ut=new D1(z,Y,E,bt,Re),ct=new N1(z,ce,Wt),it=new v1(Gt),lt=new YM(A,L,qt,ce,bt,it),_t=new mS(A,Gt),xt=new JM,ot=new iS(qt),O=new m1(A,L,yt,ut,p,c),vt=new lS(A,ut,ce),Vt=new gS(z,Re,ce,yt),st=new x1(z,qt,Re),Mt=new I1(z,qt,Re),Re.programs=lt.programs,A.capabilities=ce,A.extensions=qt,A.properties=Gt,A.renderLists=xt,A.shadowMap=vt,A.state=yt,A.info=Re}x!==Sn&&(R=new F1(x,e.width,e.height,a,s,r));let mt=new Nd(A,z);this.xr=mt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let T=qt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=qt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(T){T!==void 0&&(D=T,this.setSize(rt,at,!1))},this.getSize=function(T){return T.set(rt,at)},this.setSize=function(T,V,tt=!0){if(mt.isPresenting){Yt("WebGLRenderer: Can't change size while VR device is presenting.");return}rt=T,at=V,e.width=Math.floor(T*D),e.height=Math.floor(V*D),tt===!0&&(e.style.width=T+"px",e.style.height=V+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,T,V)},this.getDrawingBufferSize=function(T){return T.set(rt*D,at*D).floor()},this.setDrawingBufferSize=function(T,V,tt){rt=T,at=V,D=tt,e.width=Math.floor(T*tt),e.height=Math.floor(V*tt),this.setViewport(0,0,T,V)},this.setEffects=function(T){if(x===Sn){Zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let V=0;V<T.length;V++)if(T[V].isOutputPass===!0){Yt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(Z)},this.getViewport=function(T){return T.copy(Q)},this.setViewport=function(T,V,tt,K){T.isVector4?Q.set(T.x,T.y,T.z,T.w):Q.set(T,V,tt,K),yt.viewport(Z.copy(Q).multiplyScalar(Jt()).round())},this.getScissor=function(T){return T.copy(dt)},this.setScissor=function(T,V,tt,K){T.isVector4?dt.set(T.x,T.y,T.z,T.w):dt.set(T,V,tt,K),yt.scissor(U.copy(dt).multiplyScalar(Jt()).round())},this.getScissorTest=function(){return Ot},this.setScissorTest=function(T){yt.setScissorTest(Ot=T)},this.setOpaqueSort=function(T){J=T},this.setTransparentSort=function(T){ht=T},this.getClearColor=function(T){return T.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(T=!0,V=!0,tt=!0){let K=0;if(T){let j=!1;if(q!==null){let wt=q.texture.format;j=g.has(wt)}if(j){let wt=q.texture.type,Ft=m.has(wt),St=O.getClearColor(),It=O.getClearAlpha(),zt=St.r,ee=St.g,fe=St.b;Ft?(_[0]=zt,_[1]=ee,_[2]=fe,_[3]=It,z.clearBufferuiv(z.COLOR,0,_)):(v[0]=zt,v[1]=ee,v[2]=fe,v[3]=It,z.clearBufferiv(z.COLOR,0,v))}else K|=z.COLOR_BUFFER_BIT}V&&(K|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),tt&&(K|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&z.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),C=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",re,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),O.dispose(),xt.dispose(),ot.dispose(),Wt.dispose(),Gt.dispose(),L.dispose(),ut.dispose(),Y.dispose(),bt.dispose(),Vt.dispose(),lt.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",op),mt.removeEventListener("sessionend",ap),Js.stop()};function Xt(T){T.preventDefault(),gd("WebGLRenderer: Context Lost."),I=!0}function re(){gd("WebGLRenderer: Context Restored."),I=!1;let T=Re.autoReset,V=vt.enabled,tt=vt.autoUpdate,K=vt.needsUpdate,j=vt.type;oe(),Re.autoReset=T,vt.enabled=V,vt.autoUpdate=tt,vt.needsUpdate=K,vt.type=j}function Rt(T){Zt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Ce(T){let V=T.target;V.removeEventListener("dispose",Ce),mn(V)}function mn(T){vs(T),Gt.remove(T)}function vs(T){let V=Gt.get(T).programs;V!==void 0&&(V.forEach(function(tt){lt.releaseProgram(tt)}),T.isShaderMaterial&&lt.releaseShaderCache(T))}this.renderBufferDirect=function(T,V,tt,K,j,wt){V===null&&(V=Ht);let Ft=j.isMesh&&j.matrixWorld.determinantAffine()<0,St=u_(T,V,tt,K,j);yt.setMaterial(K,Ft);let It=tt.index,zt=1;if(K.wireframe===!0){if(It=Y.getWireframeAttribute(tt),It===void 0)return;zt=2}let ee=tt.drawRange,fe=tt.attributes.position,kt=ee.start*zt,pe=(ee.start+ee.count)*zt;wt!==null&&(kt=Math.max(kt,wt.start*zt),pe=Math.min(pe,(wt.start+wt.count)*zt)),It!==null?(kt=Math.max(kt,0),pe=Math.min(pe,It.count)):fe!=null&&(kt=Math.max(kt,0),pe=Math.min(pe,fe.count));let sn=pe-kt;if(sn<0||sn===1/0)return;bt.setup(j,K,St,tt,It);let Oe,De=st;if(It!==null&&(Oe=E.get(It),De=Mt,De.setIndex(Oe)),j.isMesh)K.wireframe===!0?(yt.setLineWidth(K.wireframeLinewidth*Jt()),De.setMode(z.LINES)):De.setMode(z.TRIANGLES);else if(j.isLine){let En=K.linewidth;En===void 0&&(En=1),yt.setLineWidth(En*Jt()),j.isLineSegments?De.setMode(z.LINES):j.isLineLoop?De.setMode(z.LINE_LOOP):De.setMode(z.LINE_STRIP)}else j.isPoints?De.setMode(z.POINTS):j.isSprite&&De.setMode(z.TRIANGLES);if(j.isBatchedMesh)if(qt.get("WEBGL_multi_draw"))De.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let En=j._multiDrawStarts,Bt=j._multiDrawCounts,Fn=j._multiDrawCount,Me=It?E.get(It).bytesPerElement:1,js=Gt.get(K).currentProgram.getUniforms();for(let Tn=0;Tn<Fn;Tn++)js.setValue(z,"_gl_DrawID",Tn),De.render(En[Tn]/Me,Bt[Tn])}else if(j.isInstancedMesh)De.renderInstances(kt,sn,j.count);else if(tt.isInstancedBufferGeometry){let En=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,Bt=Math.min(tt.instanceCount,En);De.renderInstances(kt,sn,Bt)}else De.render(kt,sn)};function rp(T,V,tt,K){C!==null&&T.isNodeMaterial&&C.setObject(K,T),Pt===!0&&it.setState(T,tt,!1),T.transparent===!0&&T.side===Fi&&T.forceSinglePass===!1?(T.side=Gn,T.needsUpdate=!0,Oo(T,V,K),T.side=Us,T.needsUpdate=!0,Oo(T,V,K),T.side=Fi):Oo(T,V,K)}this.compile=function(T,V,tt=null){tt===null&&(tt=T),C!==null&&C.renderStart(T,V,tt),w=ot.get(tt),w.init(V),S.push(w),tt.traverseVisible(function(j){j.isLight&&j.layers.test(V.layers)&&(w.pushLight(j),j.castShadow&&w.pushShadow(j))}),T!==tt&&T.traverseVisible(function(j){j.isLight&&j.layers.test(V.layers)&&(w.pushLight(j),j.castShadow&&w.pushShadow(j))}),w.setupLights(),C!==null&&C.updateLights(w.state.lightsArray),Et=this.localClippingEnabled,Pt=it.init(this.clippingPlanes,Et),Pt===!0&&it.setGlobalState(this.clippingPlanes,V),C!==null&&vt.render(w.state.shadowsArray,tt,V);let K=new Set;return T.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let wt=j.material;if(wt)if(Array.isArray(wt))for(let Ft=0;Ft<wt.length;Ft++){let St=wt[Ft];rp(St,tt,V,j),K.add(St)}else rp(wt,tt,V,j),K.add(wt)}),w=S.pop(),C!==null&&C.renderEnd(),K},this.compileAsync=function(T,V,tt=null){let K=this.compile(T,V,tt);return new Promise(j=>{function wt(){if(K.forEach(function(Ft){let It=Gt.get(Ft).currentProgram;(It===void 0||It.isReady())&&K.delete(Ft)}),K.size===0){j(T);return}setTimeout(wt,10)}qt.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let uu=null;function c_(T){uu&&uu(T)}function op(){Js.stop()}function ap(){Js.start()}let Js=new ag;Js.setAnimationLoop(c_),typeof self<"u"&&Js.setContext(self),this.setAnimationLoop=function(T){uu=T,mt.setAnimationLoop(T),T===null?Js.stop():Js.start()},mt.addEventListener("sessionstart",op),mt.addEventListener("sessionend",ap),this.render=function(T,V){if(V!==void 0&&V.isCamera!==!0){Zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;C!==null&&C.renderStart(T,V);let tt=mt.enabled===!0&&mt.isPresenting===!0,K=R!==null&&(q===null||tt)&&R.begin(A,q);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(V),V=mt.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,V,q),w=ot.get(T,S.length),w.init(V),w.state.textureUnits=Wt.getTextureUnits(),S.push(w),Dt.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?pt.setFromArrayCamera(V):Tt.setFromProjectionMatrix(Dt,oi,V.reversedDepth),Et=this.localClippingEnabled,Pt=it.init(this.clippingPlanes,Et),M=xt.get(T,b.length),M.init(),b.push(M),this.info.render.frame++,mt.enabled===!0&&mt.isPresenting===!0){let Ft=A.xr.getDepthSensingMesh();Ft!==null&&du(Ft,V,-1/0,A.sortObjects)}du(T,V,0,A.sortObjects),M.finish(),C!==null&&C.updateLights(w.state.lightsArray),A.sortObjects===!0&&M.sort(J,ht),jt=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,jt&&O.addToRenderList(M,T),this.info.autoReset===!0&&this.info.reset(),Pt===!0&&it.beginShadows();let j=w.state.shadowsArray;if(vt.render(j,T,V),Pt===!0&&it.endShadows(),(K&&R.hasRenderPass())===!1){let Ft=M.opaque,St=M.transmissive;if(w.setupLights(),V.isArrayCamera){let It=V.cameras;if(St.length>0)for(let zt=0,ee=It.length;zt<ee;zt++){let fe=It[zt];cp(Ft,St,T,fe)}jt&&O.render(T);for(let zt=0,ee=It.length;zt<ee;zt++){let fe=It[zt];lp(M,T,fe,fe.viewport)}}else St.length>0&&cp(Ft,St,T,V),jt&&O.render(T),lp(M,T,V)}q!==null&&P===0&&(Wt.updateMultisampleRenderTarget(q),Wt.updateRenderTargetMipmap(q)),K&&R.end(A),T.isScene===!0&&T.onAfterRender(A,T,V),bt.resetDefaultState(),G=-1,$=null,S.pop(),S.length>0?(w=S[S.length-1],Wt.setTextureUnits(w.state.textureUnits),Pt===!0&&it.setGlobalState(A.clippingPlanes,w.state.camera)):w=null,b.pop(),b.length>0?M=b[b.length-1]:M=null,C!==null&&C.renderEnd()};function du(T,V,tt,K){if(T.visible===!1)return;if(T.layers.test(V.layers)){if(T.isGroup)tt=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(V);else if(T.isLight)w.pushLight(T),T.castShadow&&w.pushShadow(T);else if(T.isSprite){let Ft=V.isArrayCamera?pt:Tt;if(!T.frustumCulled||T.intersectsFrustum(Ft)){K&&Lt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Dt);let St=ut.update(T),It=T.material;It.visible&&M.push(T,St,It,tt,Lt.z,null,V)}}else if(T.isMesh||T.isLine||T.isPoints){let Ft=V.isArrayCamera?pt:Tt;if(!T.frustumCulled||T.intersectsFrustum(Ft)){let St=ut.update(T),It=T.material;if(K&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Lt.copy(T.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),Lt.copy(St.boundingSphere.center)),Lt.applyMatrix4(T.matrixWorld).applyMatrix4(Dt)),Array.isArray(It)){let zt=St.groups;for(let ee=0,fe=zt.length;ee<fe;ee++){let kt=zt[ee],pe=It[kt.materialIndex];pe&&pe.visible&&M.push(T,St,pe,tt,Lt.z,kt,V)}}else It.visible&&M.push(T,St,It,tt,Lt.z,null,V)}}}let wt=T.children;for(let Ft=0,St=wt.length;Ft<St;Ft++)du(wt[Ft],V,tt,K)}function lp(T,V,tt,K){let{opaque:j,transmissive:wt,transparent:Ft}=T;w.setupLightsView(tt),Pt===!0&&it.setGlobalState(A.clippingPlanes,tt),K&&yt.viewport(Z.copy(K)),j.length>0&&hl(j,V,tt),wt.length>0&&hl(wt,V,tt),Ft.length>0&&hl(Ft,V,tt),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function cp(T,V,tt,K){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[K.id]===void 0){let kt=qt.has("EXT_color_buffer_half_float")||qt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[K.id]=new Hn(1,1,{generateMipmaps:!0,type:kt?Qn:Sn,minFilter:os,samples:Math.max(4,ce.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:me.workingColorSpace})}let wt=w.state.transmissionRenderTarget[K.id],Ft=K.viewport||Z;wt.setSize(Ft.z*A.transmissionResolutionScale,Ft.w*A.transmissionResolutionScale);let St=A.getRenderTarget(),It=A.getActiveCubeFace(),zt=A.getActiveMipmapLevel();A.setRenderTarget(wt),A.getClearColor(B),et=A.getClearAlpha(),et<1&&A.setClearColor(16777215,.5),A.clear(),jt&&O.render(tt);let ee=A.toneMapping;A.toneMapping=Oi;let fe=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),w.setupLightsView(K),Pt===!0&&it.setGlobalState(A.clippingPlanes,K),hl(T,tt,K),Wt.updateMultisampleRenderTarget(wt),Wt.updateRenderTargetMipmap(wt),qt.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let pe=0,sn=V.length;pe<sn;pe++){let Oe=V[pe],{object:De,geometry:En,material:Bt,group:Fn}=Oe;if(Bt.side===Fi&&De.layers.test(K.layers)){let Me=Bt.side;Bt.side=Gn,Bt.needsUpdate=!0,hp(De,tt,K,En,Bt,Fn),Bt.side=Me,Bt.needsUpdate=!0,kt=!0}}kt===!0&&(Wt.updateMultisampleRenderTarget(wt),Wt.updateRenderTargetMipmap(wt))}A.setRenderTarget(St,It,zt),A.setClearColor(B,et),fe!==void 0&&(K.viewport=fe),A.toneMapping=ee}function hl(T,V,tt){let K=V.isScene===!0?V.overrideMaterial:null;for(let j=0,wt=T.length;j<wt;j++){let Ft=T[j],{object:St,geometry:It,group:zt}=Ft,ee=Ft.material;ee.allowOverride===!0&&K!==null&&(ee=K),St.layers.test(tt.layers)&&hp(St,V,tt,It,ee,zt)}}function hp(T,V,tt,K,j,wt){C!==null&&j.isNodeMaterial&&C.setObject(T,j),T.onBeforeRender(A,V,tt,K,j,wt),T.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),j.onBeforeRender(A,V,tt,K,T,wt),j.transparent===!0&&j.side===Fi&&j.forceSinglePass===!1?(j.side=Gn,j.needsUpdate=!0,A.renderBufferDirect(tt,V,K,j,T,wt),j.side=Us,j.needsUpdate=!0,A.renderBufferDirect(tt,V,K,j,T,wt),j.side=Fi):A.renderBufferDirect(tt,V,K,j,T,wt),T.onAfterRender(A,V,tt,K,j,wt)}function up(T){let V=0;for(let tt of T)tt.texture!==null&&V++;return V}function Oo(T,V,tt){V.isScene!==!0&&(V=Ht);let K=Gt.get(T),j=w.state.lights,wt=w.state.shadowsArray,Ft=j.state.version,St=lt.getParameters(T,j.state,wt,V,tt,w.state.lightProbeGridArray),It=lt.getProgramCacheKey(St),zt=K.programs;K.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?V.environment:null,K.fog=V.fog;let ee=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;K.envMap=L.get(T.envMap||K.environment,ee),K.envMapRotation=K.environment!==null&&T.envMap===null?V.environmentRotation:T.envMapRotation,zt===void 0&&(T.addEventListener("dispose",Ce),zt=new Map,K.programs=zt,K.programVariants=new Map);let fe=zt.get(It);if(fe!==void 0){if(K.currentProgram===fe&&K.lightsStateVersion===Ft)return fp(T,St),fe}else St.uniforms=lt.getUniforms(T),C!==null&&T.isNodeMaterial&&C.build(T,tt,St),T.onBeforeCompile(St,A),fe=lt.acquireProgram(St,It),zt.set(It,fe),K.uniforms=St.uniforms;let kt=K.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(kt.clippingPlanes=it.uniform),fp(T,St),K.needsLights=f_(T),K.lightsStateVersion=Ft,K.needsLights&&(kt.ambientLightColor.value=j.state.ambient,kt.lightProbe.value=j.state.probe,kt.sunLights.value=j.state.sun,kt.sunLightShadows.value=j.state.sunShadow,kt.directionalLights.value=j.state.directional,kt.directionalLightShadows.value=j.state.directionalShadow,kt.spotLights.value=j.state.spot,kt.spotLightShadows.value=j.state.spotShadow,kt.rectAreaLights.value=j.state.rectArea,kt.ltc_1.value=j.state.rectAreaLTC1,kt.ltc_2.value=j.state.rectAreaLTC2,kt.pointLights.value=j.state.point,kt.pointLightShadows.value=j.state.pointShadow,kt.hemisphereLights.value=j.state.hemi,kt.sunShadowMatrix.value=j.state.sunShadowMatrix,kt.sunShadowCascade.value=j.state.sunShadowCascade,kt.directionalShadowMatrix.value=j.state.directionalShadowMatrix,kt.spotLightMatrix.value=j.state.spotLightMatrix,kt.spotLightMap.value=j.state.spotLightMap,kt.pointShadowMatrix.value=j.state.pointShadowMatrix),K.numLightProbeGrids=up(w.state.lightProbeGridArray),K.currentProgram=fe,K.uniformsList=null,fe}function h_(T,V,tt,K,j){let wt=Gt.get(T),Ft=wt.currentProgram.id+","+K+","+j,St=wt.programVariants.get(Ft);return St===void 0?(St=Oo(T,V,tt),wt.programVariants.set(Ft,St)):(wt.currentProgram=St,wt.uniformsList=null,wt.outputColorSpace=K,wt.toneMapping=j),St}function dp(T){if(T.uniformsList===null){let V=T.currentProgram.getUniforms();T.uniformsList=so.seqWithValue(V.seq,T.uniforms)}return T.uniformsList}function fp(T,V){let tt=Gt.get(T);tt.outputColorSpace=V.outputColorSpace,tt.batching=V.batching,tt.batchingColor=V.batchingColor,tt.instancing=V.instancing,tt.instancingColor=V.instancingColor,tt.instancingMorph=V.instancingMorph,tt.skinning=V.skinning,tt.morphTargets=V.morphTargets,tt.morphNormals=V.morphNormals,tt.morphColors=V.morphColors,tt.morphTargetsCount=V.morphTargetsCount,tt.numClippingPlanes=V.numClippingPlanes,tt.numIntersection=V.numClipIntersection,tt.vertexAlphas=V.vertexAlphas,tt.vertexTangents=V.vertexTangents,tt.toneMapping=V.toneMapping}function u_(T,V,tt,K,j){V.isScene!==!0&&(V=Ht),Wt.resetTextureUnits();let wt=V.fog,Ft=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?V.environment:null,St=q===null?A.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:me.workingColorSpace,It=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,zt=L.get(K.envMap||Ft,It),ee=K.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,fe=!!tt.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),kt=!!tt.morphAttributes.position,pe=!!tt.morphAttributes.normal,sn=!!tt.morphAttributes.color,Oe=Oi;K.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Oe=A.toneMapping);let De=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,En=De!==void 0?De.length:0,Bt=Gt.get(K),Fn=w.state.lights;if(Pt===!0&&(Et===!0||T!==$)){let Ve=T===$&&K.id===G;it.setState(K,T,Ve)}let Me=!1,js=!1;K.version===Bt.__version?Bt.needsLights&&Bt.lightsStateVersion!==Fn.state.version||j.isBatchedMesh&&Bt.batching===!1||!j.isBatchedMesh&&Bt.batching===!0||j.isBatchedMesh&&Bt.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&Bt.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&Bt.instancing===!1||!j.isInstancedMesh&&Bt.instancing===!0||j.isSkinnedMesh&&Bt.skinning===!1||!j.isSkinnedMesh&&Bt.skinning===!0||j.isInstancedMesh&&Bt.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Bt.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Bt.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Bt.instancingMorph===!1&&j.morphTexture!==null||Bt.envMap!==zt||K.fog===!0&&Bt.fog!==wt||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==it.numPlanes||Bt.numIntersection!==it.numIntersection)||Bt.vertexAlphas!==ee||Bt.vertexTangents!==fe||Bt.morphTargets!==kt||Bt.morphNormals!==pe||Bt.morphColors!==sn||Bt.morphTargetsCount!==En||Bt.numLightProbeGrids!==up(w.state.lightProbeGridArray)?Me=!0:(Bt.outputColorSpace!==St||Bt.toneMapping!==Oe)&&(js=!0):(Me=!0,Bt.__version=K.version);let Tn=Bt.currentProgram;(Me===!0||js===!0)&&(Tn=js===!0?h_(K,V,j,St,Oe):Oo(K,V,j),C&&K.isNodeMaterial&&C.onUpdateProgram(K,Tn,Bt));let ul=!1,ys=!1,Qs=!1,_e=Tn.getUniforms(),bn=Bt.uniforms;if(yt.useProgram(Tn.program)&&(ul=!0,ys=!0,Qs=!0),K.id!==G&&(G=K.id,ys=!0),ul||$!==T){yt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),_e.setValue(z,"projectionMatrix",T.projectionMatrix),_e.setValue(z,"viewMatrix",T.matrixWorldInverse);let gn=_e.map.cameraPosition;gn!==void 0&&gn.setValue(z,ie.setFromMatrixPosition(T.matrixWorld)),ce.logarithmicDepthBuffer&&_e.setValue(z,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&_e.setValue(z,"isOrthographic",T.isOrthographicCamera===!0),$!==T&&($=T,ys=!0,Qs=!0)}if(Bt.needsLights&&(Fn.state.sunShadowMap.length>0&&_e.setValue(z,"sunShadowMap",Fn.state.sunShadowMap,Wt),Fn.state.directionalShadowMap.length>0&&_e.setValue(z,"directionalShadowMap",Fn.state.directionalShadowMap,Wt),Fn.state.spotShadowMap.length>0&&_e.setValue(z,"spotShadowMap",Fn.state.spotShadowMap,Wt),Fn.state.pointShadowMap.length>0&&_e.setValue(z,"pointShadowMap",Fn.state.pointShadowMap,Wt)),j.isSkinnedMesh){_e.setOptional(z,j,"bindMatrix"),_e.setOptional(z,j,"bindMatrixInverse");let Ve=j.skeleton;Ve&&(Ve.boneTexture===null&&Ve.computeBoneTexture(),_e.setValue(z,"boneTexture",Ve.boneTexture,Wt))}j.isBatchedMesh&&(_e.setOptional(z,j,"batchingTexture"),_e.setValue(z,"batchingTexture",j._matricesTexture,Wt),_e.setOptional(z,j,"batchingIdTexture"),_e.setValue(z,"batchingIdTexture",j._indirectTexture,Wt),_e.setOptional(z,j,"batchingColorTexture"),j._colorsTexture!==null&&_e.setValue(z,"batchingColorTexture",j._colorsTexture,Wt));let pi=tt.morphAttributes;if((pi.position!==void 0||pi.normal!==void 0||pi.color!==void 0)&&ct.update(j,tt,Tn),(ys||Bt.receiveShadow!==j.receiveShadow)&&(Bt.receiveShadow=j.receiveShadow,_e.setValue(z,"receiveShadow",j.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&V.environment!==null&&(bn.envMapIntensity.value=V.environmentIntensity),bn.dfgLUT!==void 0&&(bn.dfgLUT.value=_S()),ys){if(_e.setValue(z,"toneMappingExposure",A.toneMappingExposure),Bt.needsLights&&d_(bn,Qs),wt&&K.fog===!0&&_t.refreshFogUniforms(bn,wt),_t.refreshMaterialUniforms(bn,K,D,at,w.state.transmissionRenderTarget[T.id]),Bt.needsLights&&Bt.numLightProbeGrids>0){let Ve=y,gn=0;for(let Ki of w.state.lightProbeGridArray)Ki.texture!==null&&(Ve.textures[gn]=Ki.texture,Ve.min[gn]=Ki.boundingBox.min,Ve.max[gn]=Ki.boundingBox.max,Ve.resolution[gn]=Ki.resolution,gn++);for(let Ki in Ve)Ve[Ki].length=gn;bn.probesSH.value=Ve.textures,bn.probesMin.value=Ve.min,bn.probesMax.value=Ve.max,bn.probesResolution.value=Ve.resolution}so.upload(z,dp(Bt),bn,Wt)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(so.upload(z,dp(Bt),bn,Wt),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&_e.setValue(z,"center",j.center),_e.setValue(z,"modelViewMatrix",j.modelViewMatrix),_e.setValue(z,"normalMatrix",j.normalMatrix),_e.setValue(z,"modelMatrix",j.matrixWorld),K.uniformsGroups!==void 0){let Ve=K.uniformsGroups;for(let gn=0,Ki=Ve.length;gn<Ki;gn++){let mp=Ve[gn];Vt.update(mp,Tn),Vt.bind(mp,Tn)}}return Tn}function d_(T,V){T.ambientLightColor.needsUpdate=V,T.lightProbe.needsUpdate=V,T.sunLights.needsUpdate=V,T.sunLightShadows.needsUpdate=V,T.directionalLights.needsUpdate=V,T.directionalLightShadows.needsUpdate=V,T.pointLights.needsUpdate=V,T.pointLightShadows.needsUpdate=V,T.spotLights.needsUpdate=V,T.spotLightShadows.needsUpdate=V,T.rectAreaLights.needsUpdate=V,T.hemisphereLights.needsUpdate=V}function f_(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(T,V,tt){let K=Gt.get(T);K.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),Gt.get(T.texture).__webglTexture=V,Gt.get(T.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:tt,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,V){let tt=Gt.get(T);tt.__webglFramebuffer=V,tt.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(T,V=0,tt=0){q=T,W=V,P=tt;let K=null,j=!1,wt=!1;if(T){let St=Gt.get(T);if(St.__useDefaultFramebuffer!==void 0){yt.bindFramebuffer(z.FRAMEBUFFER,St.__webglFramebuffer),Z.copy(T.viewport),U.copy(T.scissor),nt=T.scissorTest,yt.viewport(Z),yt.scissor(U),yt.setScissorTest(nt),G=-1;return}else if(St.__webglFramebuffer===void 0)Wt.setupRenderTarget(T);else if(St.__hasExternalTextures)Wt.rebindTextures(T,Gt.get(T.texture).__webglTexture,Gt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let ee=T.depthTexture;if(St.__boundDepthTexture!==ee){if(ee!==null&&Gt.has(ee)&&(T.width!==ee.image.width||T.height!==ee.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Wt.setupDepthRenderbuffer(T)}}let It=T.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(wt=!0);let zt=Gt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(zt[V])?K=zt[V][tt]:K=zt[V],j=!0):T.samples>0&&Wt.useMultisampledRTT(T)===!1?K=Gt.get(T).__webglMultisampledFramebuffer:Array.isArray(zt)?K=zt[tt]:K=zt,Z.copy(T.viewport),U.copy(T.scissor),nt=T.scissorTest}else Z.copy(Q).multiplyScalar(D).floor(),U.copy(dt).multiplyScalar(D).floor(),nt=Ot;if(tt!==0&&(K=H),yt.bindFramebuffer(z.FRAMEBUFFER,K)&&yt.drawBuffers(T,K),yt.viewport(Z),yt.scissor(U),yt.setScissorTest(nt),j){let St=Gt.get(T.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+V,St.__webglTexture,tt)}else if(wt){let St=V;for(let It=0;It<T.textures.length;It++){let zt=Gt.get(T.textures[It]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+It,zt.__webglTexture,tt,St)}}else if(T!==null&&tt!==0){let St=Gt.get(T.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,St.__webglTexture,tt)}G=-1};function pp(T){let V=Gt.get(T);return(V.__readFormat!==T.format||V.__readType!==T.type)&&(V.__readFormat=T.format,V.__readType=T.type,V.__formatReadable=ce.textureFormatReadable(T.format),V.__typeReadable=ce.textureTypeReadable(T.type)),V}this.readRenderTargetPixels=function(T,V,tt,K,j,wt,Ft,St=0){if(!(T&&T.isWebGLRenderTarget)){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=Gt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ft!==void 0&&(It=It[Ft],Array.isArray(It)&&(It=It[0])),It){yt.bindFramebuffer(z.FRAMEBUFFER,It);try{let zt=T.textures[St],ee=zt.format,fe=zt.type;T.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+St);let kt=pp(zt);if(kt.__formatReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(kt.__typeReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=T.width-K&&tt>=0&&tt<=T.height-j&&z.readPixels(V,tt,K,j,gt.convert(ee),gt.convert(fe),wt)}finally{let zt=q!==null?Gt.get(q).__webglFramebuffer:null;yt.bindFramebuffer(z.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(T,V,tt,K,j,wt,Ft,St=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=Gt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ft!==void 0&&(It=It[Ft],Array.isArray(It)&&(It=It[0])),It)if(V>=0&&V<=T.width-K&&tt>=0&&tt<=T.height-j){yt.bindFramebuffer(z.FRAMEBUFFER,It);let zt=T.textures[St],ee=zt.format,fe=zt.type;T.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+St);let kt=pp(zt);if(kt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(kt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pe=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,pe),z.bufferData(z.PIXEL_PACK_BUFFER,wt.byteLength,z.STREAM_READ),z.readPixels(V,tt,K,j,gt.convert(ee),gt.convert(fe),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let sn=q!==null?Gt.get(q).__webglFramebuffer:null;yt.bindFramebuffer(z.FRAMEBUFFER,sn);let Oe=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Rm(z,Oe,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,pe),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,wt),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(pe),z.deleteSync(Oe),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,V=null,tt=0){let K=Math.pow(2,-tt),j=Math.floor(T.image.width*K),wt=Math.floor(T.image.height*K),Ft=V!==null?V.x:0,St=V!==null?V.y:0;Wt.setTexture2D(T,0),z.copyTexSubImage2D(z.TEXTURE_2D,tt,0,0,Ft,St,j,wt),yt.unbindTexture()},this.copyTextureToTexture=function(T,V,tt=null,K=null,j=0,wt=0){let Ft,St,It,zt,ee,fe,kt,pe,sn,Oe=T.isCompressedTexture?T.mipmaps[wt]:T.image;if(tt!==null)Ft=tt.max.x-tt.min.x,St=tt.max.y-tt.min.y,It=tt.isBox3?tt.max.z-tt.min.z:1,zt=tt.min.x,ee=tt.min.y,fe=tt.isBox3?tt.min.z:0;else{let _e=Math.pow(2,-j);Ft=Math.floor(Oe.width*_e),St=Math.floor(Oe.height*_e),T.isDataArrayTexture?It=Oe.depth:T.isData3DTexture?It=Math.floor(Oe.depth*_e):It=1,zt=0,ee=0,fe=0}K!==null?(kt=K.x,pe=K.y,sn=K.z):(kt=0,pe=0,sn=0);let De=gt.convert(V.format),En=gt.convert(V.type),Bt;V.isData3DTexture?(Wt.setTexture3D(V,0),Bt=z.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Wt.setTexture2DArray(V,0),Bt=z.TEXTURE_2D_ARRAY):(Wt.setTexture2D(V,0),Bt=z.TEXTURE_2D),yt.activeTexture(z.TEXTURE0),yt.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,V.flipY),yt.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),yt.pixelStorei(z.UNPACK_ALIGNMENT,V.unpackAlignment);let Fn=yt.getParameter(z.UNPACK_ROW_LENGTH),Me=yt.getParameter(z.UNPACK_IMAGE_HEIGHT),js=yt.getParameter(z.UNPACK_SKIP_PIXELS),Tn=yt.getParameter(z.UNPACK_SKIP_ROWS),ul=yt.getParameter(z.UNPACK_SKIP_IMAGES);yt.pixelStorei(z.UNPACK_ROW_LENGTH,Oe.width),yt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Oe.height),yt.pixelStorei(z.UNPACK_SKIP_PIXELS,zt),yt.pixelStorei(z.UNPACK_SKIP_ROWS,ee),yt.pixelStorei(z.UNPACK_SKIP_IMAGES,fe);let ys=T.isDataArrayTexture||T.isData3DTexture,Qs=V.isDataArrayTexture||V.isData3DTexture;if(T.isDepthTexture){let _e=Gt.get(T),bn=Gt.get(V),pi=Gt.get(_e.__renderTarget),Ve=Gt.get(bn.__renderTarget);yt.bindFramebuffer(z.READ_FRAMEBUFFER,pi.__webglFramebuffer),yt.bindFramebuffer(z.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer);for(let gn=0;gn<It;gn++)ys&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Gt.get(T).__webglTexture,j,fe+gn),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Gt.get(V).__webglTexture,wt,sn+gn)),z.blitFramebuffer(zt,ee,zt+Ft,ee+St,kt,pe,kt+Ft,pe+St,z.DEPTH_BUFFER_BIT,z.NEAREST);yt.bindFramebuffer(z.READ_FRAMEBUFFER,null),yt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(j!==0||T.isRenderTargetTexture||Gt.has(T)){let _e=Gt.get(T),bn=Gt.get(V);yt.bindFramebuffer(z.READ_FRAMEBUFFER,N),yt.bindFramebuffer(z.DRAW_FRAMEBUFFER,X);for(let pi=0;pi<It;pi++)ys?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,_e.__webglTexture,j,fe+pi):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,_e.__webglTexture,j),Qs?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,bn.__webglTexture,wt,sn+pi):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,bn.__webglTexture,wt),j!==0?z.blitFramebuffer(zt,ee,zt+Ft,ee+St,kt,pe,kt+Ft,pe+St,z.COLOR_BUFFER_BIT,z.NEAREST):Qs?z.copyTexSubImage3D(Bt,wt,kt,pe,sn+pi,zt,ee,Ft,St):z.copyTexSubImage2D(Bt,wt,kt,pe,zt,ee,Ft,St);yt.bindFramebuffer(z.READ_FRAMEBUFFER,null),yt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Qs?T.isDataTexture||T.isData3DTexture?z.texSubImage3D(Bt,wt,kt,pe,sn,Ft,St,It,De,En,Oe.data):V.isCompressedArrayTexture?z.compressedTexSubImage3D(Bt,wt,kt,pe,sn,Ft,St,It,De,Oe.data):z.texSubImage3D(Bt,wt,kt,pe,sn,Ft,St,It,De,En,Oe):T.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,wt,kt,pe,Ft,St,De,En,Oe.data):T.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,wt,kt,pe,Oe.width,Oe.height,De,Oe.data):z.texSubImage2D(z.TEXTURE_2D,wt,kt,pe,Ft,St,De,En,Oe);yt.pixelStorei(z.UNPACK_ROW_LENGTH,Fn),yt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Me),yt.pixelStorei(z.UNPACK_SKIP_PIXELS,js),yt.pixelStorei(z.UNPACK_SKIP_ROWS,Tn),yt.pixelStorei(z.UNPACK_SKIP_IMAGES,ul),wt===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&z.generateMipmap(Bt),yt.unbindTexture()},this.initRenderTarget=function(T){Gt.get(T).__webglFramebuffer===void 0&&Wt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Wt.setTextureCube(T,0):T.isData3DTexture?Wt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Wt.setTexture2DArray(T,0):Wt.setTexture2D(T,0),yt.unbindTexture()},this.resetState=function(){W=0,P=0,q=null,yt.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}};var _g={type:"change"},Ud={type:"start"},yg={type:"end"},ih=new sr,vg=new On,vS=Math.cos(70*ki.DEG2RAD),hn=new F,Xn=2*Math.PI,Se={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Dd=1e-6,sh=class extends ma{constructor(t,e=null){super(t,e),this.state=Se.NONE,this.target=new F,this.cursor=new F,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:li.ROTATE,MIDDLE:li.DOLLY,RIGHT:li.PAN},this.touches={ONE:Mi.ROTATE,TWO:Mi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new F,this._lastQuaternion=new Ie,this._lastTargetPosition=new F,this._quat=new Ie().setFromUnitVectors(t.up,new F(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new jr,this._sphericalDelta=new jr,this._scale=1,this._panOffset=new F,this._rotateStart=new Ut,this._rotateEnd=new Ut,this._rotateDelta=new Ut,this._panStart=new Ut,this._panEnd=new Ut,this._panDelta=new Ut,this._dollyStart=new Ut,this._dollyEnd=new Ut,this._dollyDelta=new Ut,this._dollyDirection=new F,this._mouse=new Ut,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=bS.bind(this),this._onPointerDown=yS.bind(this),this._onPointerUp=MS.bind(this),this._onContextMenu=CS.bind(this),this._onMouseWheel=ES.bind(this),this._onKeyDown=TS.bind(this),this._onTouchStart=AS.bind(this),this._onTouchMove=RS.bind(this),this._onMouseDown=SS.bind(this),this._onMouseMove=wS.bind(this),this._interceptControlDown=PS.bind(this),this._interceptControlUp=IS.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Se.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(_g),this.update(),this.state=Se.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;hn.copy(e).sub(this.target),hn.applyQuaternion(this._quat),this._spherical.setFromVector3(hn),this.autoRotate&&this.state===Se.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Xn:n>Math.PI&&(n-=Xn),s<-Math.PI?s+=Xn:s>Math.PI&&(s-=Xn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(hn.setFromSpherical(this._spherical),hn.applyQuaternion(this._quatInverse),e.copy(this.target).add(hn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=hn.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new F(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new F(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=hn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(ih.origin.copy(this.object.position),ih.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ih.direction))<vS?this.object.lookAt(this.target):(vg.setFromNormalAndCoplanarPoint(this.object.up,this.target),ih.intersectPlane(vg,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Dd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Dd||this._lastTargetPosition.distanceToSquared(this.target)>Dd?(this.dispatchEvent(_g),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Xn/60*this.autoRotateSpeed*t:Xn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){hn.setFromMatrixColumn(e,0),hn.multiplyScalar(-t),this._panOffset.add(hn)}_panUp(t,e){this.screenSpacePanning===!0?hn.setFromMatrixColumn(e,1):(hn.setFromMatrixColumn(e,0),hn.crossVectors(this.object.up,hn)),hn.multiplyScalar(t),this._panOffset.add(hn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;hn.copy(s).sub(this.target);let r=hn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Xn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Xn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Xn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Xn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Xn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Xn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Xn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Xn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Ut,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function yS(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function bS(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function MS(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(yg),this.state=Se.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function SS(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case li.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Se.DOLLY;break;case li.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Se.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Se.ROTATE}break;case li.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Se.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Se.PAN}break;default:this.state=Se.NONE}this.state!==Se.NONE&&this.dispatchEvent(Ud)}function wS(i){switch(this.state){case Se.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Se.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Se.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function ES(i){this.enabled===!1||this.enableZoom===!1||this.state!==Se.NONE||(i.preventDefault(),this.dispatchEvent(Ud),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(yg))}function TS(i){this.enabled!==!1&&this._handleKeyDown(i)}function AS(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Mi.ROTATE:if(this.enableRotate===!1){this.state=Se.NONE;break}this._handleTouchStartRotate(i),this.state=Se.TOUCH_ROTATE;break;case Mi.PAN:if(this.enablePan===!1){this.state=Se.NONE;break}this._handleTouchStartPan(i),this.state=Se.TOUCH_PAN;break;default:this.state=Se.NONE}break;case 2:switch(this.touches.TWO){case Mi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Se.TOUCH_DOLLY_PAN;break;case Mi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Se.TOUCH_DOLLY_ROTATE;break;default:this.state=Se.NONE}break;default:this.state=Se.NONE}this.state!==Se.NONE&&this.dispatchEvent(Ud)}function RS(i){switch(this._trackPointer(i),this.state){case Se.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Se.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Se.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Se.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Se.NONE}}function CS(i){this.enabled!==!1&&i.preventDefault()}function PS(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function IS(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Fd=new On,rh=new lr,ao=new Ut,Od=new F,oh=class extends sh{constructor(t,e){super(t,e),this.screenSpacePanning=!1,this.mouseButtons={LEFT:li.PAN,MIDDLE:li.DOLLY,RIGHT:li.ROTATE},this.touches={ONE:Mi.PAN,TWO:Mi.DOLLY_ROTATE},this._panWorldStart=new F}_handleMouseDownPan(t){if(super._handleMouseDownPan(t),this._panOffset.set(0,0,0),this.screenSpacePanning===!0)return;Fd.setFromNormalAndCoplanarPoint(this.object.up,this.target);let n=this.domElement.getBoundingClientRect();ao.x=(t.clientX-n.left)/n.width*2-1,ao.y=-((t.clientY-n.top)/n.height)*2+1,rh.setFromCamera(ao,this.object),rh.ray.intersectPlane(Fd,this._panWorldStart)}_handleMouseMovePan(t){if(this.screenSpacePanning===!0){super._handleMouseMovePan(t);return}let n=this.domElement.getBoundingClientRect();ao.x=(t.clientX-n.left)/n.width*2-1,ao.y=-((t.clientY-n.top)/n.height)*2+1,rh.setFromCamera(ao,this.object),rh.ray.intersectPlane(Fd,Od)&&(Od.sub(this._panWorldStart),this._panOffset.copy(Od).negate(),this.update())}};var LS={Local:1.35,"Major Collector":1.12,"Minor Arterial":1.04};function Ra(i,t=new Map){let{edges:e,nodes:n,signals:s}=i,r=new Uint8Array(n.length),o=new Set(s);for(let y of e)r[y.a]++,r[y.b]++;let a=[],c=[],l=[],h=[],d=[],u=[],f=[],p=(y,M,w,b,S,R,A)=>{let I=M.sp*.44704,C=M.len/I*(LS[M.cls]||1),H=o.has(b)?11:r[b]>2?M.cls==="Local"?6:2.5:0;a.push(w),c.push(b),l.push(y),h.push(S),f.push(R),d.push(C+(M.cls==="Interstate"?0:H)),u.push(Math.max(120,A*R))};e.forEach((y,M)=>{let w=ti(y,t.get(M)),b=y.cap/Math.max(1,y.lf+y.lb);w.f&&p(M,y,y.a,y.b,1,w.f,b),w.b&&p(M,y,y.b,y.a,-1,w.b,b)});let x=a.length,g=n.length,m=new Int32Array(g+1),_=new Int32Array(x);for(let y of a)m[y+1]++;for(let y=0;y<g;y++)m[y+1]+=m[y];let v=m.slice();for(let y=0;y<x;y++)_[v[a[y]]++]=y;return{n:g,m:x,from:Int32Array.from(a),to:Int32Array.from(c),edge:l,dir:h,lanes:f,t0:Float64Array.from(d),cap:Float64Array.from(u),start:m,order:_}}function ti(i,t){let e=Math.max(1,i.lf+i.lb);if(!t)return{f:i.lf,b:i.lb};if(t==="closed")return{f:0,b:0};if(t==="fwd")return{f:e,b:0};if(t==="rev")return{f:0,b:e};if(t[0]==="L"){let[n,s]=t.slice(1).split(",").map(Number);return{f:n,b:s}}return{f:Math.max(1,Math.ceil(e/2)),b:Math.max(1,Math.floor(e/2))}}function NS(i,t,e,n,s){n.fill(1/0),s.fill(-1),n[e]=0;let r=[e],o=[0];for(;r.length;){let a=r[0],c=o[0],l=r.pop(),h=o.pop();if(r.length){let d=0;for(;;){let u=2*d+1;if(u>=r.length||(u+1<r.length&&o[u+1]<o[u]&&u++,o[u]>=h))break;r[d]=r[u],o[d]=o[u],d=u}r[d]=l,o[d]=h}if(!(c>n[a]))for(let d=i.start[a];d<i.start[a+1];d++){let u=i.order[d],f=i.to[u],p=c+t[u];if(p<n[f]-1e-9){n[f]=p,s[f]=u;let x=r.length;for(r.push(f),o.push(p);x;){let g=x-1>>1;if(o[g]<=p)break;r[x]=r[g],o[x]=o[g],x=g}r[x]=f,o[x]=p}}}}var kd=(i,t,e)=>i.t0[t]*(1+.15*Math.min(40,(e/i.cap[t])**4));async function ah(i,t,e,{iters:n=14,scale:s=1,tick:r,keep:o=3}={}){let a=t.length,c=new Float64Array(i.m),l=Float64Array.from(i.t0),h=new Float64Array(i.n),d=new Int32Array(i.n),u=new Float64Array(i.n),f=[],p=0;for(let m=1;m<=n;m++){let _=new Float64Array(i.m),v=m>n-o?[]:null;p=0;for(let M=0;M<a;M++){NS(i,l,t[M],h,d),v&&v.push(d.slice());for(let w=0;w<a;w++){let b=e[M*a+w]*s;if(!b||w===M)continue;let S=t[w];if(h[S]===1/0){p+=b;continue}for(;S!==t[M];){let R=d[S];_[R]+=b,S=i.from[R]}}}v&&f.push(v);let y=1/m;for(let M=0;M<i.m;M++)c[M]+=y*(_[M]-c[M]),l[M]=kd(i,M,c[M]);r&&await r(m/n)}let x=0,g=0;for(let m=0;m<i.m;m++)x+=c[m]*l[m]/3600;return{v:c,t:l,trees:f,lost:p,vht:x}}var zd={left:1,straight:2,right:4},Ue={mergeSpeed:20,mergeLength:60,shortLink:50,throughBend:1.3,maxSetback:25,floor:3,bend:2,margin:1,minSin:.26,armSample:8,keep:8,lateral:2,fork:40,minTurn:3,near:2.2,step:.5,firstId:1e7},$n=(i,t)=>Math.atan2(-(t[1]-i[1]),t[0]-i[0]),Bd=2*Math.PI,Hd=i=>(i%Bd+Bd)%Bd,co=i=>Hd(i+Math.PI)-Math.PI;function Ca(i){let t=[0];for(let e=1;e<i.length;e++)t.push(t[e-1]+Math.hypot(i[e][0]-i[e-1][0],i[e][1]-i[e-1][1]));return t}function Gd(i,t,e){let n=1;for(;n<t.length-1&&t[n]<e;)n++;let s=t[n]-t[n-1],r=s>0?Math.min(1,Math.max(0,(e-t[n-1])/s)):0;return[i[n-1][0]+(i[n][0]-i[n-1][0])*r,i[n-1][1]+(i[n][1]-i[n-1][1])*r]}function DS(i,t,e){let n=Ca(i),s=n[n.length-1]-e;if(t<=0&&e<=0)return i;let r=[Gd(i,n,t)];for(let o=1;o<i.length-1;o++)n[o]>t&&n[o]<s&&r.push(i[o]);return r.push(Gd(i,n,s)),r}function bg(i,t=0,e=0){if(i.points.length<2)throw new Error(`edge ${i.id} needs at least two points`);let n=Ca(i.points),s=n[n.length-1],r=DS(i.points,t,e),o=Ca(r),a=o[o.length-1],c=(i.bay??0)>0,l=i.lanes+(c?1:0);return{...i,points:r,cum:o,length:a,fullLength:s,trimStart:t,headingIn:$n(r[0],r[1]),headingOut:$n(r[r.length-2],r[r.length-1]),priority:i.priority??0,inAngle:Hd($n(r[r.length-2],r[r.length-1])+Math.PI),outAngle:Hd($n(r[0],r[1])),exits:0,merging:!1,laneWidth:i.width?Math.min(3.2,i.width/(i.oneway?l:2*l)):3.2,totalLanes:l,bayLane:c?i.lanes:-1,bayStart:c?a-Math.min(i.bay,a):1/0}}var Vd=(i,t)=>`${i}>${t}`;function US(i){let t=new Map;for(let n of i.edges){let s=n.width??n.lanes*3.2*(n.oneway?1:2),r=(n.lanes-1)*Math.min(3.2,s/(n.oneway?n.lanes:2*n.lanes))/2;for(let[o,a,c,l]of[[n.from,n.to,n.points,2],[n.to,n.from,[...n.points].reverse(),1]]){let h=Gd(c,Ca(c),Ue.armSample),d=$n(c[0],h),u=t.get(o)??new Map;t.set(o,u);let f=Vd(n.base,a),p=u.get(f);u.set(f,{angle:d,width:Math.max(p?.width??0,s),side:Math.max(p?.side??0,r),flow:(p?.flow??0)|l})}}let e=new Map;for(let[n,s]of t)for(let[r,o]of s){let a=0;for(let[c,l]of s){if(c===r)continue;let h=Math.abs(co(l.angle-o.angle)),d=Math.sin(h);if(d<Ue.minSin){Math.cos(h)>0&&o.flow!==3&&l.flow!==3&&o.flow!==l.flow&&(a=Math.max(a,(Ue.near+o.side+l.side)/Math.max(d,.001)));continue}a=Math.max(a,(l.width/2+o.width/2*Math.cos(h))/d)}a=Math.max(a,s.size>=3?Ue.floor:s.size===2?Ue.bend:0),e.set(`${n}:${r}`,a>0?Math.min(Ue.maxSetback,a+Ue.margin):0)}return e}var gr=class{constructor(t){this.spec=t;let e=US(t);for(let n of t.edges){let s=Ca(n.points),r=s[s.length-1],o=e.get(`${n.from}:${Vd(n.base,n.to)}`)??0,a=e.get(`${n.to}:${Vd(n.base,n.from)}`)??0,c=r-Ue.keep;if(c<=0)o=a=0;else if(o+a>c){let u=c/(o+a);o*=u,a*=u}let l=bg(n,o,a);this.edges.set(n.id,l);let h=this.out.get(n.from)??[];h.push(l),this.out.set(n.from,h);let d=this.into.get(n.to)??[];d.push(l),this.into.set(n.to,d)}for(let n of this.edges.values()){let s=(this.out.get(n.to)??[]).filter(c=>c.base!==n.base&&!c.busOnly);if(!s.length||s.some(c=>lo(n,c)==="straight"))continue;let r=s.filter(c=>c.name&&c.name===n.name),a=(r.length?r:s.filter(c=>c.priority>=n.priority)).sort((c,l)=>Math.abs(lh(n,c))-Math.abs(lh(n,l)))[0];a&&Math.abs(lh(n,a))<Ue.throughBend&&(n.through=a)}for(let n of this.edges.values()){for(let o of this.out.get(n.to)??[])o.base!==n.base&&!o.busOnly&&(n.exits|=zd[lo(n,o)]);let s=(this.out.get(n.to)??[]).filter(o=>o.base!==n.base&&!o.busOnly&&lo(n,o)==="straight");if(s.length<2||n.lanes<2)continue;let r=s.reduce((o,a)=>a.priority*100+a.lanes>o.priority*100+o.lanes?a:o);for(let o of s){if(o===r||o.priority>=r.priority)continue;let a=Math.max(1,Math.min(o.lanes,n.lanes-1)),c=(1<<n.lanes)-1,l=FS(r,o);(n.branchLanes??=new Map).set(o.id,l?(1<<a)-1:c&~((1<<n.lanes-a)-1))}}for(let n of this.edges.values()){let s=(this.out.get(n.to)??[]).filter(c=>c.base!==n.base&&!c.busOnly);if(n.busOnly||s.length!==1)continue;let r=s[0],o=(this.into.get(n.to)??[]).filter(c=>c!==n&&!c.busOnly&&(c.priority>n.priority&&c.lanes>=n.lanes||c.priority===n.priority&&c.lanes>n.lanes&&Math.abs(Math.sin(n.headingOut-c.headingOut))<Ue.minSin)&&lo(c,r)==="straight"&&cs(c,r)&1),a=o[0];o.length===1&&Math.max(a.speed,n.speed)>=Ue.mergeSpeed&&a.length>=Ue.mergeLength&&(n.mergeInto=a,a.merging=!0)}for(let n of t.signals){let s={...n,cycle:n.phases.reduce((r,o)=>r+o.duration,0)};for(let r of this.edges.values())r.to===n.node&&(r.signal=s)}for(let n of t.bridges??[]){for(let s of n.gates)this.edge(s).gate=n;for(let s of n.landings)this.edge(s).landing=n}}edges=new Map;out=new Map;into=new Map;junctions=new Map;connectors=new Map;foes=new Map;nextId=Ue.firstId;edge(t){let e=this.edges.get(t);if(!e)throw new Error(`unknown edge ${t}`);return e}connector(t,e,n){let s=`${t.id}:${e}:${n.id}`,r=this.connectors.get(s);if(r)return r;let o=t.base===n.base?"left":lo(t,n),a=cs(t,n),c=[];for(let P=0;P<t.totalLanes;P++)a&1<<P&&c.push(P);let l=c.indexOf(e),h=n.lanes,d=Math.min(0,h-c.length),u=Math.max(0,h-c.length),f=Math.max(d,Math.min(u,Math.round((Vn(n,0)-Vn(t,c[0]??0))/n.laneWidth))),p=l<0?o==="left"?h-1:0:o==="left"?Math.min(h-1,Math.max(0,h-c.length+l)):o==="straight"?Math.min(h-1,Math.max(0,l+f)):Math.min(l,h-1),[x,g]=Hi(t,t.length,Vn(t,e)),[m,_]=Hi(n,0,Vn(n,p)),v=t.headingOut,y=n.headingIn,M=Math.hypot(m-x,_-g),w=t.base===n.base?Math.max(6,M*.6):M*(o==="straight"?.33:.45),b=[x+Math.cos(v)*w,g-Math.sin(v)*w],S=[m-Math.cos(y)*w,_+Math.sin(y)*w],R=Math.max(8,Math.ceil((M+2*w)/.75)),A=[];for(let P=0;P<=R;P++){let q=P/R,G=1-q;A.push([G*G*G*x+3*G*G*q*b[0]+3*G*q*q*S[0]+q*q*q*m,G*G*G*g+3*G*G*q*b[1]+3*G*q*q*S[1]+q*q*q*_])}M<.3&&A.splice(1,A.length-1,[x+Math.cos(v)*.5,g-Math.sin(v)*.5]);let I=Math.abs(co(y-v)),C=Math.min(t.speed,n.speed),H=I<.25?C:Math.min(C,Math.max(Ue.minTurn,Math.sqrt(Ue.lateral*Math.max(1,M/(2*Math.sin(I/2)))))),N=this.nextId++,X=bg({id:N,base:t.base,from:t.to,to:t.to,points:A,lanes:1,speed:H,oneway:!0,width:3.2,priority:t.priority,name:`${t.name??""} to ${n.name??""}`});X.connector={node:t.to,from:t,to:n,srcLane:e,dstLane:p,turn:o},this.edges.set(N,X),this.connectors.set(s,X);let W=this.junctions.get(t.to)??[];return W.push(X),this.junctions.set(t.to,W),X}foe(t,e){let n=t.id>e.id,s=n?`${e.id}:${t.id}`:`${t.id}:${e.id}`,r=this.foes.get(s);return r===void 0&&(r=n?Sg(e,t):Sg(t,e),this.foes.set(s,r)),r&&n?{inA:r.inB,outA:r.outB,inB:r.inA,outB:r.outA,merge:r.merge}:r}};function Mg(i,t){let e=-1,n=-1;for(let s=0;s<=i.length+1e-9;s+=Ue.step){let[r,o]=Os(i,s),a=1/0;for(let c=1;c<t.points.length;c++){let l=t.points[c-1],h=t.points[c],d=h[0]-l[0],u=h[1]-l[1],f=d*d+u*u,p=f>0?Math.min(1,Math.max(0,((r-l[0])*d+(o-l[1])*u)/f)):0;a=Math.min(a,Math.hypot(r-l[0]-d*p,o-l[1]-u*p))}a<Ue.near&&(e<0&&(e=s),n=s)}return e<0?null:[e,Math.min(i.length,n+Ue.step)]}function Sg(i,t){let e=i.connector,n=t.connector,s=e.to===n.to&&e.dstLane===n.dstLane,r=Mg(i,t),o=Mg(t,i);return s?{inA:r?.[0]??i.length,outA:i.length,inB:o?.[0]??t.length,outB:t.length,merge:s}:!r||!o?null:{inA:r[0],outA:r[1],inB:o[0],outB:o[1],merge:s}}function Hi(i,t,e){let{points:n,cum:s}=i,r=1;for(;r<s.length-1&&s[r]<t;)r++;let o=n[r-1],a=n[r],c=s[r]-s[r-1],l=c>0?Math.min(1,Math.max(0,(t-s[r-1])/c)):0,h=$n(o,a),d=Math.min(4,c/2);d>0&&r>1&&t-s[r-1]<d?h=wg($n(n[r-2],o),h,.5+.5*(t-s[r-1])/d):d>0&&r<s.length-1&&s[r]-t<d&&(h=wg(h,$n(a,n[r+1]),.5-.5*(s[r]-t)/d));let u=o[0]+(a[0]-o[0])*l,f=o[1]+(a[1]-o[1])*l;return[u+Math.sin(h)*e,f+Math.cos(h)*e,h]}var wg=(i,t,e)=>i+co(t-i)*e;function Os(i,t){let{points:e,cum:n}=i,s=1;for(;s<n.length-1&&n[s]<t;)s++;let r=e[s-1],o=e[s],a=n[s]-n[s-1],c=a>0?Math.min(1,Math.max(0,(t-n[s-1])/a)):0;return[r[0]+(o[0]-r[0])*c,r[1]+(o[1]-r[1])*c,$n(r,o)]}function lh(i,t){return co(t.headingIn-i.headingOut)}function FS(i,t){let[e,n]=Os(t,Math.min(t.length,Ue.fork)),s=1/0,r=0;for(let o=0;o<=Math.min(i.length,Ue.fork*3);o+=Ue.step*4){let[a,c,l]=Os(i,o),h=Math.hypot(e-a,n-c);h<s&&(s=h,r=(e-a)*Math.sin(l)+(n-c)*Math.cos(l))}return r>0}function lo(i,t){if(i.through===t)return"straight";let e=lh(i,t);return e>.5?"left":e<-.5?"right":"straight"}function Vn(i,t){let e=i.totalLanes;return(i.oneway?e/2-t-.5:e-t-.5)*i.laneWidth}function cs(i,t){let e=(1<<i.lanes)-1;if(!t)return e;let n=lo(i,t),s=i.bayLane>=0?1<<i.bayLane:0,r=i.branchLanes?.get(t.id);if(r)return r;if(i.exits===zd[n]||i.length<Ue.shortLink)return e|(n==="left"?s:0);if(!(i.exits&zd.straight)&&i.lanes>1){let o=Math.ceil(i.lanes/2);if(n==="right")return(1<<o)-1;if(n==="left")return e&~((1<<i.lanes-o)-1)|s}return n==="left"?1<<i.lanes-1|s:n==="right"?1:e}var Nn={saturationPerLane:1800,yellow:3,lostPerPhase:4,minCycle:50,maxCycle:120,minGreen:7,sameAxis:.5,arterialPriority:3,maxLink:600},Wd={turn:.5,minVolume:120,product:[5e4,9e4,11e4]},Tg=(i,t)=>Math.atan2(-(t[1]-i[1]),t[0]-i[0]),ks=i=>Tg(i.points[i.points.length-2],i.points[i.points.length-1]),Xd=i=>Tg(i.points[0],i.points[1]),$d=(i,t)=>Math.abs(Math.sin(i-t))<Nn.sameAxis;function OS(i){let t=0;for(let e=1;e<i.points.length;e++)t+=Math.hypot(i.points[e][0]-i.points[e-1][0],i.points[e][1]-i.points[e-1][1]);return t}function kS(i){let t=Math.min(.9,i.reduce((a,c)=>a+c,0)),e=i.length*Nn.lostPerPhase,s=Math.min(Nn.maxCycle,Math.max(Nn.minCycle,(1.5*e+5)/(1-t)))-e,r=i.reduce((a,c)=>a+Math.max(c,.01),0),o=i.map(a=>Math.max(Nn.minGreen,s*Math.max(a,.01)/r));return{cycle:o.reduce((a,c)=>a+c,0)+e,greens:o}}var BS=i=>Math.atan2(Math.sin(i),Math.cos(i));function zS(i,t,e,n){let s=f=>e(f.id)/(Nn.saturationPerLane*f.lanes),r={green:i,ratio:Math.max(...i.map(s))};if(i.length!==2)return[r];let[o,a]=i;if(Math.cos(ks(o)-ks(a))>-.5)return[r];let c=f=>t.filter(p=>p.base!==f.base&&BS(Xd(p)-ks(f))>Wd.turn).reduce((p,x)=>p+n(f.id,x.id),0),l=(f,p)=>{let x=c(f);return x>=Wd.minVolume&&x*e(p.id)>=Wd.product[Math.min(p.lanes,3)-1]},h=l(o,a),d=l(a,o);if(h&&d)return[{green:[o],ratio:s(o)},{green:[a],ratio:s(a)}];let u=h?o:d?a:void 0;return u?[{green:[u],ratio:c(u)/Nn.saturationPerLane},r]:[r]}function Ag(i,t,e){let n=new Map,s=new Map;for(let o of i.edges)n.set(o.to,[...n.get(o.to)??[],o]),s.set(o.from,[...s.get(o.from)??[],o]);let r=[];for(let o of i.signals){let a=n.get(o.node)??[];if(!a.length)continue;let c=a.reduce((x,g)=>(g.priority??0)*1e4+t(g.id)>(x.priority??0)*1e4+t(x.id)?g:x),l=ks(c),h=s.get(o.node)??[],d=e??((x,g)=>{let _=h.filter(v=>v.base!==i.edges.find(y=>y.id===x)?.base).reduce((v,y)=>v+t(y.id),0);return _?t(x)*t(g)/_:0}),f=[a.filter(x=>$d(ks(x),l)),a.filter(x=>!$d(ks(x),l))].filter(x=>x.length).flatMap(x=>zS(x,h,t,d)),{greens:p}=kS(f.map(x=>x.ratio));r.push({node:o.node,offset:0,yellow:Nn.yellow,source:"estimated",flowRatio:f.reduce((x,g)=>x+g.ratio,0),phases:f.map((x,g)=>({duration:p[g]+Nn.lostPerPhase,green:x.green.map(m=>m.id)}))})}return GS(i,r),r}function Eg(i,t){let e=0;for(let n of i.phases){if(n.green.some(t))return e;e+=n.duration}return 0}function HS(i,t){let e=i.phases.reduce((r,o)=>r+o.duration,0),n=i.phases.length*Nn.lostPerPhase,s=(t-n)/Math.max(1,e-n);i.phases=i.phases.map(r=>({...r,duration:(r.duration-Nn.lostPerPhase)*s+Nn.lostPerPhase}))}function GS(i,t){let e=new Map(t.map(a=>[a.node,a])),n=new Map(i.edges.map(a=>[a.id,a])),s=new Map;for(let a of i.edges)s.set(a.from,[...s.get(a.from)??[],a]);let r=new Map;for(let a of t)for(let c of s.get(a.node)??[]){if((c.priority??0)<Nn.arterialPriority)continue;let l=c,h=0,d=0,u=new Set;for(;l&&h<Nn.maxLink&&!u.has(l.id);){u.add(l.id);let f=OS(l);if(h+=f,d+=f/l.speed,e.has(l.to)&&l.to!==a.node){r.set(a.node,[...r.get(a.node)??[],{to:l.to,time:d,first:c,last:l}]);break}let p=ks(l),x=l;l=(s.get(l.to)??[]).find(g=>g.base!==x.base&&(g.priority??0)>=Nn.arterialPriority&&Math.cos(Xd(g)-p)>Math.cos(Nn.sameAxis))}}let o=new Set;for(let a of[...t].sort((c,l)=>l.flowRatio-c.flowRatio)){if(o.has(a.node))continue;o.add(a.node);let c=a.phases.reduce((h,d)=>h+d.duration,0),l=[a];for(;l.length;){let h=l.shift();for(let d of r.get(h.node)??[]){let u=e.get(d.to);if(o.has(u.node))continue;o.add(u.node),HS(u,c);let f=Xd(d.first),p=Eg(h,g=>$d(ks(n.get(g)),f)),x=Eg(u,g=>g===d.last.id);u.offset=h.offset+p+d.time-x,l.push(u)}}}}var VS=.44704,WS=52,XS=3,$S=7.3,qS=.75,YS=2.8,ZS=40,KS=45,JS=.4,jS=.26,QS=/\bCrossover\b/i,ho={name:"Casco Bay Bridge",gate:"Route 77 Sb",landing:"Route 77 Nb",warn:10,closed:420,hours:[5,13,21]},tw={Interstate:5,"Other Freeway or Expressway":5,"Other Principal Arterial":4,"Minor Arterial":3,"Major Collector":2,Local:1};function hh(i,t,e,n,s){let r=new Uint8Array(i.n),o=new Uint8Array(i.n);for(let m=0;m<i.m;m++)r[i.to[m]]++,o[i.from[m]]++;let a=Array.from({length:i.n},()=>[]);for(let m=0;m<i.m;m++)a[i.from[m]].push(m);let c=m=>{let _=t.edges[i.edge[m]].P;return i.dir[m]>0?[_[0],_[1]]:[_[_.length-1],_[_.length-2]]},l=(m,_)=>a[i.to[m]].some(v=>{if(i.edge[v]===i.edge[m]||e?.[i.edge[v]])return!1;let[y,M]=c(v),w=Math.atan2(M[1]-y[1],M[0]-y[0])-_;return Math.cos(w)>0&&Math.abs(Math.sin(w))<jS}),h=[],d=[];for(let m=0;m<i.m;m++){let _=i.edge[m],v=t.edges[_],y=i.dir[m]>0;if(QS.test(v.n??""))continue;let M=y?v.P:v.P.slice().reverse(),w=M[M.length-1],b=M[M.length-2],S=0;for(let H=1;H<M.length;H++)S+=Math.hypot(M[H][0]-M[H-1][0],M[H][1]-M[H-1][1]);let R=!e?.[_],A=i.lanes[m],C=v.w/(R?A+1:2*(A+1))>=YS&&S>=ZS&&o[i.to[m]]>=3&&!(R&&l(m,Math.atan2(b[1]-w[1],b[0]-w[0])))?Math.min(KS,S*JS):0;h.push({id:m,base:_,from:i.from[m],to:i.to[m],points:M,lanes:i.lanes[m],speed:v.sp*VS,oneway:R,width:v.w,reversed:!y,priority:(tw[v.cls??""]??1)-(/\bRamp\b/i.test(v.n??"")?1:0),...C?{bay:C}:{},...v.n?{name:v.n}:{}}),d[m]=Math.abs(Math.sin(Math.atan2(w[1]-b[1],w[0]-b[0])+qS))>Math.SQRT1_2?1:0}let u=t.signals.filter(m=>r[m]>=3).map(m=>{let _=h.filter(v=>v.to===m);return{node:m,offset:-m*$S,yellow:XS,source:"guess",phases:[1,0].map(v=>({duration:WS/2,green:_.filter(y=>d[y.id]===v).map(y=>y.id)}))}}),f=h.filter(m=>m.name===ho.gate&&!o[m.to]).map(m=>m.id),p=h.filter(m=>m.name===ho.landing&&!r[m.from]).map(m=>m.id),x=f.length&&p.length?[{name:ho.name,gates:f,landings:p,warn:ho.warn,openings:ho.hours.map(m=>({at:m*3600,duration:ho.closed})),source:"guess"}]:[],g={version:"0.11",nodes:t.nodes.map(([m,_],v)=>({id:v,x:m/10,z:_/10})),edges:h,signals:u,bridges:x};return n&&(g.signals=Ag(g,m=>n[m]??0,s&&((m,_)=>s.get(ew(m,_))??0))),g}function uh(i,t,e){for(let n of i.edges.values())if(!n.connector&&n.base===t&&!n.reversed===e)return n}var xr=(i,t)=>i.reversed?i.fullLength-i.trimStart-t:t-i.trimStart,qd=(i,t)=>i.reversed?i.fullLength-i.trimStart-t:i.trimStart+t,ew=(i,t)=>i*1e5+t;var ch=class{constructor(t,e,n,s,r){this.g=t;this.zones=e;this.res=s;this.net=r;this.cum=new Float64Array(n.length);let o=0;for(let a=0;a<n.length;a++)o+=n[a],this.cum[a]=o;this.tot=o}cum;tot;route(t){let{cum:e,zones:n,res:s,g:r}=this,o=t()*this.tot,a=0,c=e.length-1;for(;a<c;){let x=a+c>>1;e[x]<o?a=x+1:c=x}let l=n.length,h=a/l|0,d=a%l;if(h===d)return null;let u=s.trees[t()*s.trees.length|0][h],f=[],p=n[d];for(;p!==n[h];){let x=u[p];if(x<0||this.net&&!this.net.edges.has(x))return null;f.push(x),p=r.from[x]}return f.reverse()}startOn(t,e){let n=0;for(let o of t)n+=this.res.t[o];let s=e()*n,r=0;for(;r<t.length-1&&(s-=this.res.t[t[r]])>0;)r++;return r}};var ci={taper:60,splay:30,blend:30,step:6,reach:400},nw=i=>{let t=[];for(let e=0;e<i.length;e+=2)t.push([i[e]/10,i[e+1]/10]);return t},iw=i=>i.flatMap(([t,e])=>[Math.round(t*10),Math.round(e*10)]);function dh(i){let t=[0];for(let e=1;e<i.length;e++)t.push(t[e-1]+Math.hypot(i[e][0]-i[e-1][0],i[e][1]-i[e-1][1]));return t}function Pa(i,t,e){let n=1;for(;n<t.length-1&&t[n]<e;)n++;let s=i[n-1],r=i[n],o=t[n]-t[n-1],a=o>0?Math.min(1,Math.max(0,(e-t[n-1])/o)):0;return[s[0]+(r[0]-s[0])*a,s[1]+(r[1]-s[1])*a,$n(s,r)]}function fh(i,t,e,n){let s=1/0,r=0,o=0;for(let a=1;a<i.length;a++){let c=i[a-1],l=i[a],h=l[0]-c[0],d=l[1]-c[1],u=h*h+d*d;if(u<=0)continue;let f=Math.min(1,Math.max(0,((e-c[0])*h+(n-c[1])*d)/u)),p=Math.hypot(e-c[0]-h*f,n-c[1]-d*f);p<s&&(s=p,r=t[a-1]+f*Math.sqrt(u),o=((n-c[1])*h-(e-c[0])*d)/Math.sqrt(u))}return{u:r,side:o}}var Rg=i=>{let t=Math.min(1,Math.max(0,i));return t*t*(3-2*t)};function Cg(i,t,e,n){let[s,r,o]=Pa(i,t,e);return[s+Math.sin(o)*n,r+Math.cos(o)*n]}function Pg(i,t){return{need:((t.width??t.lanes*3.2)+(i.width??i.lanes*3.2))/2,lane:Vn(t,0)+(i.laneWidth+t.laneWidth)/2-Vn(i,i.lanes-1)}}function sw(i,t,e,n){let s=dh(i),r=dh(t),o=s.at(-1),a=r.at(-1),{need:c,lane:l}=Pg(e,n),h=-1;for(let v=o;v>=Math.max(0,o-ci.reach);v-=1){let[y,M]=Pa(i,s,v),{side:w}=fh(t,r,y,M);if(w<-1)return;if(w>=c){h=v;break}}if(h<0)return;let[d,u]=Pa(i,s,h),{u:f}=fh(t,r,d,u),p=a-f;if(f<=0||p<ci.step*3)return;let x=Math.min(ci.taper,p/3),g=Math.min(ci.blend,p/3),m=v=>v>a-x?l*(a-v)/x:c+(l-c)*Rg((v-f)/g),_=i.filter((v,y)=>s[y]<h);_.push([d,u]);for(let v=f+ci.step;v<a-1e-6;v+=ci.step)_.push(Cg(t,r,v,m(v)));return _.push(i.at(-1)),_}function rw(i,t,e,n){let s=dh(i),r=dh(t),o=s.at(-1),{need:a,lane:c}=Pg(e,n),l=-1;for(let m=0;m<=Math.min(o,ci.reach);m+=1){let[_,v]=Pa(i,s,m),{side:y}=fh(t,r,_,v);if(y<-1)return;if(y>=a){l=m;break}}if(l<0)return;let[h,d]=Pa(i,s,l),{u}=fh(t,r,h,d);if(u<ci.step*3)return;let f=Math.min(ci.splay,u/3),p=Math.min(ci.blend,u/3),x=m=>m<f?c*m/f:a+(c-a)*Rg((u-m)/p),g=[i[0]];for(let m=ci.step;m<u-1e-6;m+=ci.step)g.push(Cg(t,r,m,x(m)));g.push([h,d]);for(let m=0;m<i.length;m++)s[m]>l&&g.push(i[m]);return g}function ow(i,t){let e=(i.out.get(t.from)??[]).filter(s=>s!==t&&!s.busOnly&&s.base!==t.base&&Math.cos(s.headingIn-t.headingIn)>0&&Math.abs(Math.sin(s.headingIn-t.headingIn))<Ue.minSin),n=e[0];if(!(e.length!==1||!n.oneway||!(n.priority>t.priority||n.priority===t.priority&&n.lanes>t.lanes)))return Math.max(n.speed,t.speed)>=Ue.mergeSpeed?n:void 0}function Ig(i,t){let e={...i,edges:i.edges.map(a=>({...a,P:nw(a.p)}))},n=i.edges.map(a=>a.lf>0&&a.lb>0?1:0),s=new gr(hh(t,e,n)),r=new Map(s.spec.edges.map(a=>[a.id,a.points])),o=new Map;for(let a of s.edges.values()){if(a.connector||a.busOnly||!a.oneway||o.has(a.base))continue;let c=a.mergeInto,l=ow(s,a),h=r.get(a.id),d=c&&sw(h,r.get(c.id),a,c);d&&(h=d);let u=l&&rw(h,r.get(l.id),a,l);u&&(h=u),(d||u)&&o.set(a.base,a.reversed?[...h].reverse():h)}for(let[a,c]of o)i.edges[a].p=iw(c);return o.size}var $t=i=>{let t=parseInt(i.slice(1),16),e=n=>(n/=255,n<=.04045?n/12.92:((n+.055)/1.055)**2.4);return[e(t>>16),e(t>>8&255),e(t&255)]},xe={clapboard:0,brick:1,stone:2,shingle:3,panel:4,glass:5,concrete:6},Ei={plain:0,home:1,block:2,shops:3,works:4,church:5},aw=i=>i?i<1850?0:i<1900?1:i<1936?2:i<1979?3:4:2,lw="US General Services Administration",hs="Maine: An Encyclopedia",ph="Portland Downtown walking tour",cw="National Register of Historic Places form",hw="Wikipedia",uw="Buildings of New England",Lg="#c9c6bd",Bs="#92675b",dw={"Portland City Hall":["stone","Granite",ph,2,"#d3d0c6"],"First Parish Church":["stone","Granite",ph,0,"#b3b0a8"],"United States Custom House":["stone","Granite",uw,1,Lg],"Cumberland County Courthouse":["stone","Granite",ph,2,Lg],"Federal Courthouse":["stone","Granite",lw,2,"#cfccc3"],"One Monument Square":["stone","Granite panels","StonePly, who made them",3,"#b9aea4"],"Cathedral of the Immaculate Conception":["brick","Brick with stone trim",cw,1,Bs],"Mariner's Church ":["brick","Granite front, brick sides",hw,0,"#a0675a","stone"],"Maine Historical Society Library & Wadsworth Longfellow House":["brick","Brick",ph,0,Bs],"Masonic Temple":["brick","Brick",hs,2,"#b49a80"],"Portland High School":["brick","Brick with stone trim",hs,1,Bs],"J.B. Brown Memorial Block":["brick","Brick",hs,1,Bs],"General Neal Dow House":["brick","Brick",hs,0,Bs],"Nathaniel Dyer House":["brick","Brick",hs,0,Bs],"Park Street Row":["brick","Brick with brownstone trim",hs,0,Bs],"Charles Q. Clapp Block (AKA H. Hay Block)":["brick","Brick","GPSmyCity walking tour",0,Bs],"Porteous Mitchell & Braun Building":["stone","Architectural terra cotta",hs,2,"#dcd6c6"],"Harrison B. Brown House ":["clapboard","Wood clapboard",hs,1,"#d9d3c0"],"Green Memorial A.M.E. Zion Church":["concrete","Concrete",hs,2,"#c4c1b8"]},qn=i=>i.map($t),us=(i,t)=>i[Math.min(i.length-1,t*i.length|0)],fw=[qn(["#efece2","#f1eee6","#e2dcc8","#d8c9a0","#b9c0bd","#c9b48c"]),qn(["#ebe6d8","#cfc6ae","#b8bfae","#94a196","#a9b6bb","#7f929b","#c3a98a","#8d7f73","#d7c793","#98877c"]),qn(["#ece9df","#dad5c5","#c3cbca","#a8b5b8","#d3c7a4","#aab29c","#e4dcc6","#8c9ba1","#bdb6a8"]),qn(["#e5e3db","#d4d0c4","#c2c8c6","#b4b7ae","#d9cfb5"]),qn(["#d9d8d2","#8e989c","#67737a","#b5b0a4","#a3aea8","#50595f","#c9c0ae"])],pw=qn(["#93695d","#9d7466","#876055","#a68474","#8f6e62","#9c7f72","#7a574c"]),mw=qn(["#c9c2b2","#b9b5aa","#d6d0c2","#adaca3","#bfb09c"]),gw=qn(["#c5c2b8","#b3b1a8","#d0cabb","#a5a59f"]),xw=qn(["#8f999d","#b9b6ac","#6f7a80","#a99a86","#c9c8c2","#7b6a5e"]),_w=qn(["#b5b8b5","#9fa7a8","#c5c3ba","#8c979a","#7d8f9a"]),vw=qn(["#66666a","#57585a","#6f6c68","#6f665e","#5e6265","#7a7771"]),yw=qn(["#5d6064","#55575a","#666266"]),bw=qn(["#8f908c","#a6a59f","#7b7d7c","#bcbab2","#c9c7c0"]),Mw=$t("#eeebe2"),Sw=$t("#3d4649"),ww=$t("#cbc4b4"),Ew=$t("#8a6a58"),Tw=$t("#7d8486");function Ng({use:i,year:t,h:e,core:n,old:s,name:r,tilted:o,r1:a,r2:c,r3:l}){let h=dw[r],d=/RELIGIOUS/.test(i)||/Church|Cathedral/.test(r)&&!/FAMILY|CONDO/.test(i),u=/FAMILY|BED|ROOMING/.test(i)||/CONDOMINIUMS|CONDO MASTER/.test(i)&&e<13,f=/WAREHOUSE|MANUF|AUXIL|TRANSPORT|WHOLES|INDUSTRIAL/.test(i)&&!n,p=h?h[3]:aw(t),x=/FOUR|5 TO|11 TO|21/.test(i),g;h?g=xe[h[0]]:u&&p<3?g=c<(x?.42:/THREE/.test(i)?.12:.05)+(s?.22:0)+(p===0?.15:0)?xe.brick:c>.84&&p>0?xe.shingle:xe.clapboard:u?g=e>14?c<.55?xe.brick:xe.panel:c<.1?xe.brick:xe.clapboard:d?g=c<.7?xe.brick:xe.stone:f?g=p<3?xe.brick:c<.7?xe.panel:xe.concrete:p<3?g=o&&!n&&e<13&&c>.4?xe.clapboard:e>28?xe.stone:c<.82?xe.brick:xe.stone:p===3?g=c<.5?xe.brick:xe.concrete:g=c<.42?xe.brick:c<.72?xe.panel:e>14&&c>.86?xe.glass:xe.concrete;let m=e<4&&!d?Ei.plain:d?Ei.church:u?Ei.home:f?Ei.works:/RETAIL|MULTI-USE|HOTEL|COMMERCIAL CONDOS|OFFICE/.test(i)?Ei.shops:Ei.block,_=h?$t(h[4]):g===xe.brick?us(pw,a):g===xe.stone?us(mw,a):g===xe.concrete?us(gw,a):g===xe.panel?us(f?_w:xw,a):g===xe.glass?$t("#5e7078"):g===xe.shingle?us(qn(["#9b8f7d","#857a6b","#a7a294","#75706a","#8d9a92"]),a):us(fw[p],a),v=g===xe.clapboard||g===xe.shingle,y=v?p===4&&l<.5?Sw:Mw:r==="Park Street Row"?Ew:g===xe.panel||g===xe.glass||p>2?Tw:ww;return{mat:g,style:p,kind:m,col:_,trim:y,wood:v,home:u,church:d,fact:h,front:h?.[5]?xe[h[5]]:g,slope:p<2&&!v?us(yw,l):us(vw,l),flat:us(bw,l)}}function Dg(i,t,e){if(i.kind===Ei.church)return Math.max(4,Math.min(t,11));let n=i.home?3:i.style<3?3.9:3.6,s=e>0&&t/e>2.4&&t/e<5?Math.floor(e):0;return Math.max(2.4,t/(s||Math.max(1,Math.round(t/n))))}var Ug=(i,t,e)=>i.kind+8*(t?i.front:i.mat)+64*i.style+320*t+e*.9;var fo=i=>Uint8Array.from(atob(i),t=>t.charCodeAt(0)),Xe=i=>i/10,ei=i=>{let t=[];for(let e=0;e<i.length;e+=2)t.push([i[e]/10,i[e+1]/10]);return t},po=(i,t,e)=>{let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++){let o=i[s],a=i[r];o[1]>e!=a[1]>e&&t<(a[0]-o[0])*(e-o[1])/(a[1]-o[1])+o[0]&&(n=!n)}return n},hi=i=>{let t=Math.sin(i*127.1+311.7)*43758.5453;return t-Math.floor(t)};function Og(i,t=[]){let[e,n,s,r]=i.meta.frame,[o,a,c]=i.meta.grid,l=new Int16Array(fo(i.terrain).buffer);for(let g=0;g<t.length;g+=2)l[t[g]]=t[g+1];let h=(g,m)=>{let _=Math.min(o-1.001,Math.max(0,(g-e)/c)),v=Math.min(a-1.001,Math.max(0,(m-n)/c)),y=_|0,M=v|0,w=_-y,b=v-M,S=M*o+y,R=l[S],A=l[S+1],I=l[S+o],C=l[S+o+1];return(w+b<=1?R+(A-R)*w+(I-R)*b:C+(I-C)*(1-w)+(A-C)*(1-b))/10},d=new Float32Array(o*a*3),u=new Float32Array(o*a*2),f=new Uint32Array((o-1)*(a-1)*6);for(let g=0,m=0;g<a;g++)for(let _=0;_<o;_++,m++)d.set([e+_*c,l[m]/10,n+g*c],m*3),u.set([_*c/s,1-g*c/r],m*2);let p=0;for(let g=0;g<a-1;g++)for(let m=0;m<o-1;m++){let _=g*o+m;f.set([_,_+o,_+1,_+1,_+o,_+o+1],p),p+=6}let x=new tn;return x.setAttribute("position",new Je(d,3)),x.setAttribute("uv",new Je(u,2)),x.setIndex(new Je(f,1)),x.computeVertexNormals(),{geo:x,h,x0:e,z0:n,W:s,H:r}}function kg(i,t,e,n){let s=document.createElement("canvas");s.width=s.height=n;let r=s.getContext("2d"),o=n/e.W,a=n/e.H,c=u=>{r.moveTo((Xe(u[0])-e.x0)*o,(Xe(u[1])-e.z0)*a);for(let f=2;f<u.length;f+=2)r.lineTo((Xe(u[f])-e.x0)*o,(Xe(u[f+1])-e.z0)*a);r.closePath()},l=(u,f)=>{r.fillStyle=f,r.beginPath(),u.forEach(c),r.fill("evenodd")},h=u=>{r.globalCompositeOperation="source-over",r.fillStyle="#e8dcb4",r.fillRect(0,0,n,n),l(i.pen,u?"#dcdcd4":"#c6c7b8"),t.forEach((f,p)=>l(f[0],u?u(f,p):Aw(f))),u||i.parks.forEach(f=>l(f,"#86aa60")),r.lineWidth=Math.max(.6,.5*o),r.strokeStyle=u?"rgba(255,255,255,.75)":"rgba(60,60,45,.14)",r.beginPath(),t.forEach(f=>f[0].forEach(c)),r.stroke(),r.save(),r.shadowColor="rgba(20,24,28,.5)",r.shadowBlur=4.5*o,r.fillStyle="rgba(40,42,44,.55)",r.beginPath(),i.buildings.forEach(f=>c(f[0][0])),r.fill(),r.restore(),r.globalCompositeOperation="destination-out",i.ocean.forEach(f=>l(f,"#000")),r.globalCompositeOperation="source-over"},d=new rr(s);return d.colorSpace=Mn,d.anisotropy=8,{tex:d,draw:u=>{h(u),d.needsUpdate=!0}}}function Aw(i){let t=i[3];return/PARKING/.test(t)?"#a3a7a6":/FAMILY|ROOMING|BED/.test(t)?"#a3b580":/VACANT|LAND BANK/.test(t)?"#a5aa7b":/CONDO/.test(t)?"#b4b99a":"#c8c5b7"}function Bg(i,t){let n=document.createElement("canvas");n.width=n.height=1024;let s=n.getContext("2d",{willReadFrequently:!0});s.beginPath();for(let o of i.ocean)for(let a of o){for(let c=0;c<a.length;c+=2)s[c?"lineTo":"moveTo"]((Xe(a[c])-t.x0)/t.W*1024,(Xe(a[c+1])-t.z0)/t.H*1024);s.closePath()}s.fill("evenodd");let r=s.getImageData(0,0,1024,1024).data;return(o,a)=>{let c=(o-t.x0)/t.W*1024|0,l=(a-t.z0)/t.H*1024|0;return c<0||l<0||c>=1024||l>=1024||r[(l*1024+c)*4+3]>127}}var Le=class{constructor(){this.p=[],this.n=[],this.c=[],this.w=[],this.k=[],this.cut=[3,0,0,0],this.i=[]}v(t,e,n,s,r,o,a,c){if(this.p.push(t,e,n),this.n.push(s,r,o),this.c.push(a[0],a[1],a[2]),c){this.w.push(c[0],c[1],c[2],c[3]);let l=c[4]||this.cut;this.k.push(l[0],l[1],l[2],l[3])}return this.p.length/3-1}tri(t,e,n){this.i.push(t,e,n)}get count(){return this.p.length/3}build(t){let e=new tn;return e.setAttribute("position",new he(this.p,3)),e.setAttribute("normal",new he(this.n,3)),e.setAttribute("color",new Je(new Uint8Array(this.c.map(n=>Math.round(n*255))),3,!0)),t&&(e.setAttribute("wall",new he(this.w,4)),e.setAttribute("cut",new he(this.k,4))),e.setIndex(this.i),e}};var zg=$t("#84604f"),zs=[0,0,-1,0],gh={slope:[0,0,-1,1],flat:[0,0,-1,2]},uo=$t("#8a4236"),mh=$t("#eeebe2"),Yd=$t("#4a4f52"),Rw={"Portland Observatory":{sides:8,height:27,rings:[[5.5,0,uo],[4.45,5,uo],[4.05,8,uo],[3.6,11,uo],[3.1,15,uo],[2.45,19.8,uo],[2.9,20.3,mh],[2.9,21.5,mh],[1.65,21.5,mh],[1.65,24,mh],[1.9,24.1,Yd],[.5,26.2,Yd],[.12,27,Yd]]}};function Hg(i,t,e,n={},s={edges:[]},r=!1){let o=new Le,a=[],c=Iw(s);i.buildings.forEach((h,d)=>{let[u,f,p,x,g,m,_,v,y]=h,M=n[d],w=M?5:m,b=t[f],S=b?b[3]:"",R=hi(d+1),A=hi(d*3.7+9),I=Xe(M?M[1]:g),C=o.i.length,H=Xe(p)-.8,N=M?Xe(M[0]):Xe(p+x)/2,X=o.count,W=ei(u[0]),P=b&&(/^B-3|IS-FBC|WCZ|B-5/.test(b[10])||b[12]),q=M?M[2]===1:!!v,G=hi(d*1.9+4),$=Ng({use:S,year:b?.[7],h:I,core:b&&/^B-3|IS-FBC|WCZ|B-5/.test(b[10]),old:b?.[12],name:b?.[13]||"",tilted:q,r1:R,r2:A,r3:G}),{col:Z,home:U}=$,nt=q?$.slope:$.flat,B=M?Dw(M):v?Math.max(2.4,I-1.8):I,et=Dg($,B,_),rt=Nw(M?Gg(M):v?ei(v):W,c),at={k:$,r:R,fh:et,front:rt,faces:c,trim:!r&&I>3,eave:q?.32:$.style<3&&!$.wood&&$.kind!==Ei.works?.5:$.style<3?.35:.1,drop:q?.24:$.style<3?.6:.3},D=(pt,Pt,Et)=>{let Dt=0;for(let Lt=0;Lt<pt.length;Lt++){let Ht=pt[Lt],jt=pt[(Lt+1)%pt.length];Dt+=Ht[0]*jt[1]-jt[0]*Ht[1]}let ie=Dt>0!=!!Et?pt:pt.slice().reverse();for(let Lt=0;Lt<ie.length;Lt++){let Ht=ie[Lt],jt=ie[(Lt+1)%ie.length],Jt=jt[0]-Ht[0],z=jt[1]-Ht[1],se=Math.hypot(Jt,z);if(se<.05)continue;let qt=z/se,ce=-Jt/se,yt=Vg(at,Ht,jt,qt,ce),Re=(Y,ut)=>[Y,ut-N,se,yt,[et,Pt-N,0,-9]],Gt=o.v(Ht[0],H,Ht[1],qt,0,ce,Z,Re(0,H)),Wt=o.v(jt[0],H,jt[1],qt,0,ce,Z,Re(se,H)),L=o.v(jt[0],Pt,jt[1],qt,0,ce,Z,Re(se,Pt)),E=o.v(Ht[0],Pt,Ht[1],qt,0,ce,Z,Re(0,Pt));o.tri(Gt,E,L),o.tri(Gt,L,Wt),at.trim&&!v&&Wg(o,at,Ht,jt,Pt,Pt,qt,ce,se,nt)}},J=zs,ht=q?gh.slope:gh.flat,Q=N+I,dt=b&&Rw[b[13]];if(dt){let pt=W.reduce((Pt,Et)=>[Pt[0]+Et[0]/W.length,Pt[1]+Et[1]/W.length],[0,0]);Q=Cw(o,pt,N,H,dt,Math.atan2(W[0][1]-pt[1],W[0][0]-pt[0]))}else if(M)Q=Pw(o,M,H,N,Z,nt,$.slope,at);else if(v){let pt=ei(v),Pt=Math.hypot(pt[2][0]-pt[1][0],pt[2][1]-pt[1][1])/2,Et=Math.min(3.4,Pt*.85),Dt=Q-Et*.75;D(pt,Dt),Q=Dt+Et;let ie=pt[1][0]-pt[0][0],Lt=pt[1][1]-pt[0][1],Ht=Math.hypot(ie,Lt),jt=ie/Ht*.35,Jt=Lt/Ht*.35,z=(pt[2][0]-pt[1][0])/(2*Pt)*.35,se=(pt[2][1]-pt[1][1])/(2*Pt)*.35,qt=[[pt[0][0]-jt-z,pt[0][1]-Jt-se],[pt[1][0]+jt-z,pt[1][1]+Jt-se],[pt[2][0]+jt+z,pt[2][1]+Jt+se],[pt[3][0]-jt+z,pt[3][1]-Jt+se]],ce=[(qt[0][0]+qt[3][0])/2,(qt[0][1]+qt[3][1])/2],yt=[(qt[1][0]+qt[2][0])/2,(qt[1][1]+qt[2][1])/2],Re=Dt-.18,Gt=(Wt,L,E,Y)=>{let ut=new F(Wt[0],Re,Wt[1]),lt=new F(L[0],Re,L[1]),_t=new F(E[0],Q,E[1]),xt=lt.clone().sub(ut).cross(_t.clone().sub(ut)).normalize(),ot=xt.y<0?-1:1;xt.multiplyScalar(ot);let it=[[Wt,Re],[L,Re],[E,Q],[Y,Q]].map(([vt,O])=>o.v(vt[0],O,vt[1],xt.x,xt.y,xt.z,nt,ht));ot>0?(o.tri(it[0],it[1],it[2]),o.tri(it[0],it[2],it[3])):(o.tri(it[0],it[2],it[1]),o.tri(it[0],it[3],it[2]))};Gt(qt[0],qt[1],yt,ce),Gt(qt[3],qt[2],yt,ce);for(let[Wt,L,E]of[[pt[0],pt[3],-1],[pt[1],pt[2],1]]){let Y=[ie/Ht*E,0,Lt/Ht*E],ut=[(Wt[0]+L[0])/2,(Wt[1]+L[1])/2],lt=[o.v(Wt[0],Dt,Wt[1],...Y,Z,J),o.v(L[0],Dt,L[1],...Y,Z,J),o.v(ut[0],Q-.1,ut[1],...Y,Z,J)];o.tri(...lt),o.tri(lt[0],lt[2],lt[1])}A>.45&&ds(o,ce[0]*.72+yt[0]*.28,Q-1,ce[1]*.72+yt[1]*.28,.8,1.9,.8,zg,J)}else{let pt=u.slice(1).map(ei);D(W,Q),pt.forEach(Lt=>D(Lt,Q,!0));let Pt=Lt=>Lt.map(Ht=>new Ut(Ht[0],Ht[1])),Et=Di.triangulateShape(Pt(W),pt.map(Pt)),Dt=W.concat(...pt),ie=o.count;if(Dt.forEach(Lt=>o.v(Lt[0],Q,Lt[1],0,1,0,nt,ht)),Et.forEach(([Lt,Ht,jt])=>{let Jt=Dt[Lt],z=Dt[Ht],se=Dt[jt];(z[0]-Jt[0])*(se[1]-Jt[1])-(z[1]-Jt[1])*(se[0]-Jt[0])>0?o.tri(ie+Lt,ie+jt,ie+Ht):o.tri(ie+Lt,ie+Ht,ie+jt)}),!U&&I>9){let Lt=W.reduce((z,se)=>z+se[0],0)/W.length,Ht=W.reduce((z,se)=>z+se[1],0)/W.length,jt=0,Jt=0;W.forEach((z,se)=>{let qt=W[(se+1)%W.length],ce=Math.hypot(qt[0]-z[0],qt[1]-z[1]);ce>jt&&(jt=ce,Jt=Math.atan2(qt[1]-z[1],qt[0]-z[0]))}),po(W,Lt,Ht)&&ds(o,Lt,Q,Ht,5+R*4,2.4,4+A*3,$t("#b9b7b0"),J,Jt)}}if(M&&!dt){let pt=M[6];if(pt){let[Pt,Et,Dt,ie,Lt]=pt.map(Xe),Ht=Q-4;ds(o,Pt,Ht,Et,Dt*2,ie-Ht,Dt*2,Z,J,pt[5]*Math.PI/180),Lt>ie+1&&Zd(o,Pt,ie,Et,Dt*1.05,Lt-ie,nt,J)}}else if(y){let pt=W.reduce((Et,Dt)=>[Et[0]+Dt[0]/W.length,Et[1]+Dt[1]/W.length],[0,0]),Pt=Xe(y);b[13].startsWith("Cath")?(ds(o,pt[0],Q,pt[1],8,Pt*.42,8,Z,J),Zd(o,pt[0],Q+Pt*.42,pt[1],5.6,N+Pt-Q-Pt*.42,nt,J)):(ds(o,pt[0],Q,pt[1],10,(N+Pt-Q)*.62,10,$t("#d6d0c2"),J),Zd(o,pt[0],Q+(N+Pt-Q)*.62,pt[1],5,(N+Pt-Q)*.38,$t("#6f9a8d"),J)),Q=N+Pt}M&&!dt&&!r&&Ow(o,at,M,N,I,q,U);let Ot=W.map(pt=>pt[0]),Tt=W.map(pt=>pt[1]);a.push({i:d,p:f,ring:W,top:Q,base:N,h:dt?dt.height:y&&!M?Xe(y):I,method:dt?5:w,floors:_,fact:$.fact,start:X,end:o.count,tris:[C,o.i.length],box:[Math.min(...Ot),Math.min(...Tt),Math.max(...Ot),Math.max(...Tt)]})});let l=o.build(!0);return{geo:l,list:a,base:l.attributes.color.array.slice()}}function Cw(i,t,e,n,{sides:s,rings:r},o){for(let a=1;a<r.length;a++){let[c,l]=r[a-1],[h,d,u]=r[a],f=a===1?n:e+l,p=d-l,x=c-h;for(let g=0;g<s;g++){let m=o+g/s*6.28319,_=o+(g+1)/s*6.28319,v=new F(Math.cos((m+_)/2)*Math.max(p,.01),x,Math.sin((m+_)/2)*Math.max(p,.01)).normalize(),y=(R,A,I)=>i.v(t[0]+Math.cos(A)*R,I,t[1]+Math.sin(A)*R,v.x,v.y,v.z,u,[0,0,-1,0]),M=y(c,m,f),w=y(c,_,f),b=y(h,_,e+d),S=y(h,m,e+d);i.tri(M,S,b),i.tri(M,b,w)}}return e+r[r.length-1][1]}function Pw(i,[,,,t,e,n],s,r,o,a,c,l){let h=-1e9;for(let[d,u]of n){let f=u.map(w=>{let b=[];for(let S=0;S<w.length;S+=4)b.push([t/10+w[S]/100,e/10+w[S+1]/100,r+w[S+2]/100,w[S+3]]);return b}),p=d===null?s:r+d/100;f.forEach((w,b)=>w.forEach((S,R)=>{if(!S[3])return;let A=w[(R+1)%w.length],[I,C]=b?[A,S]:[S,A],H=C[0]-I[0],N=C[1]-I[1],X=Math.hypot(H,N);if(X<.05)return;let W=N/X,P=-H/X,q=Vg(l,I,C,W,P),G=(C[2]-I[2])/X,$=(et,rt,at)=>i.v(et[0],at,et[1],W,0,P,o,[rt,at-r,X,q,[l.fh,et[2]-r,G,d===null?-9:d/100]]),Z=$(I,0,p),U=$(C,X,p),nt=$(C,X,C[2]),B=$(I,0,I[2]);i.tri(Z,B,nt),i.tri(Z,nt,U),l.trim&&Wg(i,l,I,C,I[2],C[2],W,P,X,a)}));let x=w=>w.map(b=>new Ut(b[0],b[1])),g=f.flat(),m=[0,0,0],_=f[0];_.forEach((w,b)=>{let S=_[(b+1)%_.length];m[0]+=(w[2]-S[2])*(w[1]+S[1]),m[1]+=(w[1]-S[1])*(w[0]+S[0]),m[2]+=(w[0]-S[0])*(w[2]+S[2])});let v=Math.hypot(...m)||1,y=m[1]<0?-1/v:1/v,M=i.count;g.forEach(w=>{i.v(w[0],w[2],w[1],m[0]*y,m[1]*y,m[2]*y,Math.abs(m[1]*y)<.985?c:a,Math.abs(m[1]*y)<.985?gh.slope:gh.flat),h=Math.max(h,w[2])}),Di.triangulateShape(x(_),f.slice(1).map(x)).forEach(([w,b,S])=>{let R=g[w],A=g[b],I=g[S];(A[0]-R[0])*(I[1]-R[1])-(A[1]-R[1])*(I[0]-R[0])>0?i.tri(M+w,M+S,M+b):i.tri(M+w,M+b,M+S)})}return h}function Iw(i){let e=new Map,n=(s,r)=>s*4096+r;return i.edges.forEach(s=>{if(s.cls==="Interstate"||/Ramp|Bridge/.test(s.n))return;let r=ei(s.p);for(let o=1;o<r.length;o++){let a=r[o-1],c=r[o],l=Math.max(1,Math.ceil(Math.hypot(c[0]-a[0],c[1]-a[1])/5));for(let h=0;h<=l;h++){let d=[a[0]+(c[0]-a[0])*h/l,a[1]+(c[1]-a[1])*h/l],u=n(Math.floor(d[0]/20)+2048,Math.floor(d[1]/20)+2048);(e.get(u)||e.set(u,[]).get(u)).push(d)}}}),(s,r,o,a)=>{let c=42,l=Math.floor(s/20)+2048,h=Math.floor(r/20)+2048;for(let d=-2;d<=2;d++)for(let u=-2;u<=2;u++)for(let f of e.get(n(l+d,h+u))||[]){let p=f[0]-s,x=f[1]-r,g=Math.hypot(p,x);g<c&&p*o+x*a>g*.82&&(c=g)}return c<42?c:0}}var Lw=i=>{let t=0;return i.forEach((e,n)=>{let s=i[(n+1)%i.length];t+=e[0]*s[1]-s[0]*e[1]}),t>0?1:-1},Gg=([,,,i,t,e])=>e.filter(n=>n[0]===null).map(([,[n]])=>{let s=[];for(let r=0;r<n.length;r+=4)s.push([i/10+n[r]/100,t/10+n[r+1]/100,n[r+3]]);return s});function Nw(i,t){let e=null,n=0;for(let s of Array.isArray(i[0]?.[0])?i:[i]){let r=Lw(s);s.forEach((o,a)=>{if(o[2]===0)return;let c=s[(a+1)%s.length],l=c[0]-o[0],h=c[1]-o[1],d=Math.hypot(l,h);if(d<2.4)return;let u=h/d*r,f=-l/d*r,p=(o[0]+c[0])/2,x=(o[1]+c[1])/2,g=t(p,x,u,f);if(!g)return;let m=Math.min(d,14)/(g+6);m>n&&(n=m,e={x:p,z:x,nx:u,nz:f,L:d})})}return e}function Dw([,,,,,i]){let t=[];for(let[s,[r]]of i)if(s===null)for(let o=0;o<r.length;o+=4){if(!r[o+3])continue;let a=(o+4)%r.length,c=Math.hypot(r[a]-r[o],r[a+1]-r[o+1])/100;c>.8&&t.push([Math.min(r[o+2],r[a+2])/100,c])}t.sort((s,r)=>s[0]-r[0]);let e=0,n=0;for(let s of t)e+=s[1];for(let s of t)if((n+=s[1])>=e*.55)return Math.max(2.4,s[0]);return 3}function Vg(i,t,e,n,s){let r=i.front,o=(t[0]+e[0])/2,a=(t[1]+e[1])/2,c=r&&Math.hypot(o-r.x,a-r.z)<.3;return Ug(i.k,c?2:r&&n*r.nx+s*r.nz>.9||i.k.kind===Ei.shops&&i.faces(o,a,n,s)?1:0,i.r)}function xh(i,t,e,n,s){let r=t.map(o=>i.v(o[0],o[1],o[2],e[0],e[1],e[2],n,s));i.tri(r[0],r[1],r[2]),i.tri(r[0],r[2],r[3])}function Wg(i,t,e,n,s,r,o,a,c,l){if(c<1.4)return;let h=t.eave,d=t.drop,u=(n[0]-e[0])/c,f=(n[1]-e[1])/c,p=Math.abs(r-s)/c<.08,x=p||s<r?h*.92:0,g=p||r<s?h*.92:0,m=(r-s)/c,_=[e[0]-u*x,e[1]-f*x],v=[n[0]+u*g,n[1]+f*g],y=s+.05-m*x,M=r+.05+m*g,w=o*h,b=a*h;xh(i,[[_[0]+w,y-d,_[1]+b],[_[0]+w,y,_[1]+b],[v[0]+w,M,v[1]+b],[v[0]+w,M-d,v[1]+b]],[o,0,a],t.k.trim,zs),xh(i,[[_[0],y,_[1]],[v[0],M,v[1]],[v[0]+w,M,v[1]+b],[_[0]+w,y,_[1]+b]],[0,1,0],t.k.wood?l:t.k.trim,zs)}var Uw=(i,t)=>{let e=Math.max(1,Math.floor((i-.9)/2.6));return .45+((e<3?Math.floor(t*.999*e):Math.floor(e/2))+.5)*(i-.9)/e},Fg=["#2f4a45","#7b2f2c","#2d3f5a","#3b3b3a","#8a7f6a","#4b5b3c"].map($t),Fw=$t("#a5a29a");function Ow(i,t,e,n,s,r,o){let a=t.front,c=t.k,l=hi(t.r*977+3),h=hi(t.r*331+8);if(a&&o&&s>4&&a.L>2.6){let d=Uw(a.L,t.r)-a.L/2,u=-a.nz,f=a.nx,p=a.x+u*d,x=a.z+f*d,g=Math.atan2(f,u),m=n;ds(i,p+a.nx*.55,m-1.2,x+a.nz*.55,1.7,1.45,1.1,Fw,zs,g),c.style<3&&ds(i,p+a.nx*.45,m+2.62,x+a.nz*.45,1.8,.2,.9,c.trim,zs,g)}else if(a&&c.kind===Ei.shops&&c.style<4&&t.eave>.3&&a.L>4&&l<.45){let d=n+2.75,u=Fg[h*Fg.length|0],f=Math.min(a.L-1,9)/2,p=-a.nz,x=a.nx,g=(_,v,y)=>[a.x+p*_+a.nx*v,d+y,a.z+x*_+a.nz*v],m=[a.nx*.55,.83,a.nz*.55];xh(i,[g(-f,0,.55),g(f,0,.55),g(f,1.25,0),g(-f,1.25,0)],m,u,zs),xh(i,[g(-f,1.25,-.25),g(-f,1.25,0),g(f,1.25,0),g(f,1.25,-.25)],[a.nx,0,a.nz],u,zs)}if(o&&r&&c.style<3&&s>5){let d=null,u=0,f=0,p=0;for(let[,[y]]of e[5])for(let M=0;M<y.length;M+=4)u+=y[M],f+=y[M+1],p++,(!d||y[M+2]>d[2])&&(d=[y[M],y[M+1],y[M+2]]);let x=.3+h*.25,g=e[3]/10+(d[0]*(1-x)+u/p*x)/100,m=e[4]/10+(d[1]*(1-x)+f/p*x)/100,_=n+d[2]/100,v=Gg(e)[0];e[5].some(([,[y]])=>{let M=[];for(let w=0;w<y.length;w+=4)M.push([e[3]/10+y[w]/100,e[4]/10+y[w+1]/100]);return y[2]>d[2]*.55&&po(M,g,m)})&&v&&ds(i,g,_-2.6,m,.75,3.4,.95,zg,zs,Math.atan2(v[1][1]-v[0][1],v[1][0]-v[0][0]))}}function ds(i,t,e,n,s,r,o,a,c,l=0){let h=Math.cos(l),d=Math.sin(l),u=[t-s/2,t+s/2],f=[n-o/2,n+o/2],p=(x,g)=>{let m=g.map(_=>{let v=_[0]-t,y=_[2]-n;return i.v(t+v*h-y*d,_[1],n+v*d+y*h,x[0]*h-x[2]*d,x[1],x[0]*d+x[2]*h,a,c)});i.tri(m[0],m[1],m[2]),i.tri(m[0],m[2],m[3])};p([0,1,0],[[u[0],e+r,f[0]],[u[0],e+r,f[1]],[u[1],e+r,f[1]],[u[1],e+r,f[0]]]),p([1,0,0],[[u[1],e,f[1]],[u[1],e,f[0]],[u[1],e+r,f[0]],[u[1],e+r,f[1]]]),p([-1,0,0],[[u[0],e,f[0]],[u[0],e,f[1]],[u[0],e+r,f[1]],[u[0],e+r,f[0]]]),p([0,0,1],[[u[0],e,f[1]],[u[1],e,f[1]],[u[1],e+r,f[1]],[u[0],e+r,f[1]]]),p([0,0,-1],[[u[1],e,f[0]],[u[0],e,f[0]],[u[0],e+r,f[0]],[u[1],e+r,f[0]]])}function Zd(i,t,e,n,s,r,o,a){for(let c=0;c<8;c++){let l=c/8*6.2832,h=(c+1)/8*6.2832,d=(l+h)/2,u=[Math.cos(d)*.95,.3,Math.sin(d)*.95];i.tri(i.v(t+Math.cos(l)*s,e,n+Math.sin(l)*s,...u,o,a),i.v(t,e+r,n,...u,o,a),i.v(t+Math.cos(h)*s,e,n+Math.sin(h)*s,...u,o,a))}}function Xg(i,t,e,n=[],s={}){n.forEach(P=>{i.edges[P].real=!0});let r=new Uint8Array(i.nodes.length);i.edges.forEach(P=>{P.real||(r[P.a]=r[P.b]=1)});let o=i.nodes.map(([P,q])=>e(Xe(P),Xe(q))?Math.max(9,t.h(Xe(P),Xe(q))):t.h(Xe(P),Xe(q)));i.edges.forEach((P,q)=>{let G=ei(P.p),$=[];for(let B=0;B<G.length-1;B++){let et=G[B],rt=G[B+1],at=Math.hypot(rt[0]-et[0],rt[1]-et[1]),D=Math.max(1,Math.ceil(at/6));for(let J=0;J<D;J++)$.push([et[0]+(rt[0]-et[0])*J/D,et[1]+(rt[1]-et[1])*J/D])}$.push(G[G.length-1]);let Z=[0];for(let B=1;B<$.length;B++)Z.push(Z[B-1]+Math.hypot($[B][0]-$[B-1][0],$[B][1]-$[B-1][1]));let U=Z[Z.length-1]||1,nt=$.some(B=>e(B[0],B[1]));P.y=$.map((B,et)=>{let rt=Z[et]/U;return nt?Math.max(e(B[0],B[1])?-9:t.h(B[0],B[1]),o[P.a]*(1-rt)+o[P.b]*rt+Math.sin(rt*Math.PI)*Math.min(3,U*.01)):t.h(B[0],B[1])}),P.lift=null;for(let[B,et,rt]of s.edges?.[q]||[]){let at=B+et*(rt.length-1);P.lift??=new Uint8Array($.length),$.forEach((D,J)=>{if(Z[J]<B-.01||Z[J]>at+.01)return;let ht=Math.min(rt.length-1.001,(Z[J]-B)/et),Q=ht|0,dt=(rt[Q]+(rt[Q+1]-rt[Q])*(ht-Q))/10;dt>P.y[J]&&(P.y[J]=dt),P.y[J]-t.h(D[0],D[1])>1.5&&(P.lift[J]=1)}),B<=et&&(o[P.a]=Math.max(o[P.a],rt[0]/10)),at>=U-et&&(o[P.b]=Math.max(o[P.b],rt[rt.length-1]/10))}P.P=$,P.S=Z,P.L=U,P.N=$.map((B,et)=>{let rt=$[Math.max(0,et-1)],at=$[Math.min($.length-1,et+1)],D=Math.hypot(at[0]-rt[0],at[1]-rt[1])||1;return[-(at[1]-rt[1])/D,(at[0]-rt[0])/D]})});let a=[0,1,0],c=(P,q,G,$,Z,U)=>{let nt=P.count;return q.P.forEach((B,et)=>{let rt=q.N[et];for(let at of[G,$])P.v(B[0]+rt[0]*at,q.y[et]+Z,B[1]+rt[1]*at,...a,U);if(et){let at=nt+et*2;P.tri(at-2,at-1,at),P.tri(at,at-1,at+1)}}),[nt,P.count]},l=(P,q,G,$,Z,U)=>{let nt=P.count;P.v(q,G,$,...a,U);for(let B=0;B<=14;B++){let et=B/14*6.2832;P.v(q+Math.cos(et)*Z,G,$+Math.sin(et)*Z,...a,U),B&&P.tri(nt,nt+B+1,nt+B)}return[nt,P.count]},h=new Le,d=new Le,u=new Le,f=$t("#777c7e"),p=$t("#84898b"),x=$t("#d6d2c7"),g=$t("#e2b93b"),m=$t("#eceae2"),_=new Float32Array(i.nodes.length),v=new Uint8Array(i.nodes.length),y=P=>P.cls==="Interstate"||/Ramp|Bridge|Route 77/.test(P.n);i.edges.forEach(P=>{P.hwy=y(P),v[P.a]++,v[P.b]++,_[P.a]=Math.max(_[P.a],P.w),_[P.b]=Math.max(_[P.b],P.w)}),i.edges.forEach((P,q)=>{let G=P.w/2;if(P.r=c(h,P,-G,G,P.hwy?.46:.37+q%5*.008,P.hwy?p:f),!P.real&&(P.hwy||c(d,P,-G-2.2,G+2.2,.1,x),P.cls!=="Local"&&P.L>14))if(P.lf&&P.lb){let Z=(P.lb-P.lf)*.5*(P.w/(P.lf+P.lb));c(u,P,Z-.3,Z-.12,.56,g),c(u,P,Z+.12,Z+.3,.56,g)}else P.lf>1&&M(u,P,P.w,P.lf)});function M(P,q,G,$){for(let Z=1;Z<$;Z++){let U=-G/2+G*Z/$;for(let nt=0;nt<q.P.length-1;nt+=2){let B=P.count;for(let et of[nt,nt+1])for(let rt of[U-.1,U+.1])P.v(q.P[et][0]+q.N[et][0]*rt,q.y[et]+.56,q.P[et][1]+q.N[et][1]*rt,...a,m);P.tri(B,B+1,B+2),P.tri(B+2,B+1,B+3)}}}let w=i.nodes.map(([P,q],G)=>{let $=Xe(P),Z=Xe(q),U=i.edges;return v[G]>1?l(h,$,o[G]+.41,Z,_[G]/2,f):null});i.nodes.forEach(([P,q],G)=>v[G]>1&&r[G]&&l(d,Xe(P),o[G]+.09,Xe(q),_[G]/2+2,x));let b=new Le,S=$t("#a9aaa5");i.edges.forEach(P=>{P.P.forEach((q,G)=>{if(!G)return;let $=P.P[G-1],Z=e(q[0],q[1])||e($[0],$[1]);if(!(!Z&&!(P.lift?.[G]&&P.lift[G-1]))){for(let U of[-1,1]){let nt=U*(P.w/2+(P.hwy?.5:2.4)),B=[$[0]+P.N[G-1][0]*nt,$[1]+P.N[G-1][1]*nt],et=[q[0]+P.N[G][0]*nt,q[1]+P.N[G][1]*nt],rt=[P.N[G][0]*U,0,P.N[G][1]*U],at=[b.v(B[0],P.y[G-1]-1.3,B[1],...rt,S),b.v(et[0],P.y[G]-1.3,et[1],...rt,S),b.v(et[0],P.y[G]+1,et[1],...rt,S),b.v(B[0],P.y[G-1]+1,B[1],...rt,S)];b.tri(at[0],at[1],at[2]),b.tri(at[0],at[2],at[3])}Z&&G%5===0&&ds(b,q[0],-2,q[1],2,P.y[G]+.6,2,S)}})});let R=h.build(),A=new Uint8Array(h.count),I=P=>{P&&A.fill(1,P[0],P[1])};i.edges.forEach(P=>P.real&&I(P.r)),w.forEach((P,q)=>!r[q]&&I(P));let C=[];for(let P=0;P<h.i.length;P+=3)A[h.i[P]]||C.push(h.i[P],h.i[P+1],h.i[P+2]);let H=s.cell||2,N=new Map,X=(P,q)=>(P+4e4)*8e4+q+4e4;for(let P=0,q=s.lift||[];P<q.length;P+=3)N.set(X(q[P],q[P+1]),q[P+2]/10);return{lift:(P,q)=>N.get(X(Math.floor(P/H),Math.floor(q/H)))??null,road:R,all:R.index,part:new Je(new Uint32Array(C),1),walk:d.build(),mark:u.build(),deck:b.build(),nodeR:w,base:R.attributes.color.array.slice(),ny:o,ribbon:c}}function $g(i,t){let e=new Le,n=$t("#8d8a80");for(let s of i.ocean)for(let r of s){let o=ei(r);for(let a=0;a<o.length;a++){let c=o[a],l=o[(a+1)%o.length],h=Math.hypot(l[0]-c[0],l[1]-c[1]);if(!h)continue;let d=p=>p[0]<=t.x0+1||p[1]<=t.z0+1||p[0]>=t.x0+t.W-1||p[1]>=t.z0+t.H-1;if(d(c)&&d(l))continue;let u=[(l[1]-c[1])/h,0,-(l[0]-c[0])/h],f=[[c,-2],[l,-2],[l,Math.max(.9,t.h(...l))+.1],[c,Math.max(.9,t.h(...c))+.1]].map(([p,x])=>e.v(p[0],x,p[1],...u,n));e.tri(f[0],f[1],f[2]),e.tri(f[0],f[2],f[3])}}return e.build()}function qg(i,t){let e=new Le,n=$t("#8d8275");return i.rail.forEach(s=>{let r=ei(s);for(let o=0;o<r.length-1;o++){let a=r[o],c=r[o+1],l=Math.hypot(c[0]-a[0],c[1]-a[1]);if(!l)continue;let h=Math.ceil(l/8),d=-(c[1]-a[1])/l,u=(c[0]-a[0])/l;for(let f=0;f<h;f++){let p=[f,f+1].map(g=>[a[0]+(c[0]-a[0])*g/h,a[1]+(c[1]-a[1])*g/h]),x=e.count;for(let g of p)for(let m of[-1.3,1.3])e.v(g[0]+d*m,Math.max(1,t.h(...g))+.22,g[1]+u*m,0,1,0,n);e.tri(x,x+2,x+1),e.tri(x+2,x+3,x+1)}}}),e.build()}var kw=`
varying vec4 vL; varying vec4 vC; varying float vUp; varying vec3 vWP; flat varying float vK; uniform float uN,uS,uP; vec3 gE; float gW;
float h2(vec2 p){ p=fract(p*vec2(.1031,.1030)+.17); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x*7.13+p.y); }
float n2(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y); }
float rect(vec2 d,vec2 h,float a){ return clamp((h.x-d.x)/a+.5,0.,1.)*clamp((h.y-d.y)/a+.5,0.,1.); }
float bar(float d,float w,float a){ return clamp((w-abs(d))/a+.5,0.,1.)*min(1.,w*2./a); }
`,Bw=`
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
}`;function Yg(i){let t=new ue({vertexColors:!0,roughness:.9});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,{uN:i.night,uS:i.snow,uP:i.plan}),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 wall,cut;varying vec4 vL,vC;varying float vUp;varying vec3 vWP;flat varying float vK;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vL=wall;vC=cut;vUp=normal.y;vK=wall.w;vWP=(modelMatrix*vec4(position,1.)).xyz;`),e.fragmentShader=e.fragmentShader.replace("#include <common>","#include <common>"+kw).replace("#include <color_fragment>","#include <color_fragment>"+Bw).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(roughnessFactor,.22,gW);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=gE;`)},t}var zw={signalDelay:15},fs=class{constructor(t,e,n=!1){this.net=t;this.weight=e;this.bus=n}trees=new Map;usable(t){return this.bus||!t.busOnly}cost(t){return this.weight?this.weight(t):t.length/t.speed+(t.signal?zw.signalDelay:0)}toward(t){let e=this.trees.get(t);if(e)return e;let n=new Map([[t,0]]);e=new Int32Array(this.net.spec.nodes.length+1).fill(-1);let s=new Kd;for(s.push(0,t);s.size;){let[r,o]=s.pop();if(!(r>(n.get(o)??1/0)))for(let a of this.net.into.get(o)??[]){if(!this.usable(a))continue;let c=r+this.cost(a);c<(n.get(a.from)??1/0)&&(n.set(a.from,c),e[a.from]=a.id,s.push(c,a.from))}}return this.trees.set(t,e),e}closest(t,e){let n=this.path(t,e);if(n)return n;let s=new Map(this.net.spec.nodes.map(h=>[h.id,h])),r=s.get(e);if(!r)return null;let o=new Map([[t,-1]]),a=[t],c=t,l=1/0;for(let h=0;h<a.length;h++){let d=a[h],u=s.get(d),f=(u.x-r.x)**2+(u.z-r.z)**2;f<l&&(l=f,c=d);for(let p of this.net.out.get(d)??[])!p.connector&&this.usable(p)&&!o.has(p.to)&&(o.set(p.to,p.id),a.push(p.to))}return c===t?null:this.path(t,c)}exit(t){let e=new Set([t]),n=[t];for(let s=0;s<n.length;s++){let r=n[s],o=(this.net.out.get(r)??[]).filter(a=>!a.connector&&this.usable(a));if(!o.length)return this.path(t,r);for(let a of o)e.has(a.to)||(e.add(a.to),n.push(a.to))}return null}path(t,e){if(t===e)return[];let n=this.toward(e),s=[],r=t;for(;r!==e;){let o=n[r];if(o===void 0||o<0||s.length>1e4)return null;s.push(o),r=this.net.edge(o).to}return s}},Kd=class{keys=[];vals=[];get size(){return this.keys.length}push(t,e){let{keys:n,vals:s}=this,r=n.length;for(n.push(t),s.push(e);r>0;){let o=r-1>>1;if(n[o]<=t)break;n[r]=n[o],s[r]=s[o],r=o}n[r]=t,s[r]=e}pop(){let{keys:t,vals:e}=this,n=[t[0],e[0]],s=t.pop(),r=e.pop();if(t.length){let o=0;for(;;){let a=2*o+1;if(a>=t.length||(a+1<t.length&&t[a+1]<t[a]&&a++,t[a]>=s))break;t[o]=t[a],e[o]=e[a],o=a}t[o]=s,e[o]=r}return n}};function Ia(i,t,e){let n=((e-i.offset)%i.cycle+i.cycle)%i.cycle;for(let s of i.phases){if(n<s.duration)return s.green.includes(t)?n>=s.duration-i.yellow?"yellow":"green":"red";n-=s.duration}return"red"}function Jd(i,t,e,n){return i!=="green"}var Hw=[],_r={none:0,clearing:-1,noRoom:-2},Vi={car:{length:4.5,minGap:1.5,headway:1,accel:2.5,comfortDecel:2.5,maxDecel:9,jam:.5},bus:{length:12,minGap:1.5,headway:1,accel:.9144,comfortDecel:.6096,maxDecel:7,jam:.5},truck:{length:7.1,minGap:1.5,headway:1,accel:1.3,comfortDecel:4,maxDecel:7,jam:.5}},Zg=Vi.car,Gw={car:0,bus:1,truck:2},$e=i=>Vi[i.kind],ge=i=>Vi[i.kind].length,Gi={lookahead:60,gapCross:4,gapMerge:3,commitDecel:4,clearance:1,zipperWait:1,zipperSpeed:5,foresee:1.5},Pe={duration:2.5,politeness:.3,threshold:.2,safeDecel:4,mandatorySafeDecel:6,zone:120,zoneSeconds:15,aheadSeconds:30,letIn:25,letInDecel:3,letInSpeed:8,missAhead:2,noWeave:30,urge:1,minGap:1,waitAt:25,giveUp:20,everySteps:5},vr=6,Qg=5,_h={spacing:4,taper:12,stop:.5},Kg=.5,jd={detour:60,giveUp:900,every:25},Vw={anticipate:80},ve=86400,Hs={reach:.5,look:250,firstId:16777215},Jg=i=>i*i*(3-2*i),Qd=i=>i>0&&i<1?6*i*(1-i):0,jg={near:6,kink:.15},qe={zone:150,minGap:1,safeDecel:4,urgentDecel:8,courtesy:.5,courtesyAhead:150,maxSideways:20,blend:2,sideSpeed:2,seek:3,coopDecel:2,coopAhead:40,coopMinSpeed:2,zipperAt:5};function vh(i,t){for(let e of i.openings){let n=((t-e.at+i.warn)%ve+ve)%ve;if(n<i.warn)return"yellow";if(n<i.warn+e.duration)return"red"}return"green"}function ui(i,t,e,n,s){let{accel:r,comfortDecel:o,minGap:a,headway:c,maxDecel:l}=i,h=1-(t/e)**4;if(n===1/0)return r*h;let d=a+Math.max(0,t*c+t*s/(2*Math.sqrt(r*o)));return Math.max(-l,r*(h-(d/Math.max(n,.1))**2))}function tf(i,t){let e=1/0;for(let n=0;n<31;n++)t&1<<n&&(e=Math.min(e,Math.abs(n-i)));return e}var La=class{constructor(t,e=.2){this.net=t;this.dt=e;for(let n of t.edges.values())n.mergeInto&&this.ramps.set(n.mergeInto.id,[...this.ramps.get(n.mergeInto.id)??[],n]);for(let n of t.edges.values())this.lanes.set(n.id,Array.from({length:n.totalLanes},()=>[])),this.stats.set(n.id,{meters:0,delay:0,out:0,maxQueue:0})}t=0;count=0;blocked=0;laneChanges=0;finished=[];lanes=new Map;byId=new Map;work=new Map;blocksOn=new Map;leaving=new Map;kinked=new Map;speed0=new Map;blockSeq=1;stats=new Map;detours=0;missed=0;lost=0;merges=0;gaveUp=0;crossings=null;events=[];onStop;steps=0;pending=[];time=0;timetable=[];timed=new Set;nextId=Hs.firstId;routerCache;ramps=new Map;addTrips(t){for(let e of t){if(e.route.length===0)throw new Error(`trip ${e.id} has no route`);if(e.route.some(n=>this.net.edge(n).busOnly))throw new Error(`trip ${e.id} uses a bus-only street`);for(let n=1;n<e.route.length;n++)if(this.net.edge(e.route[n-1]).to!==this.net.edge(e.route[n]).from)throw new Error(`trip ${e.id} route is not connected at position ${n}`)}this.pending.push(...t),this.pending.sort((e,n)=>e.depart-n.depart)}run(t){let e=this.t+t-1e-9;for(;this.t<e;)this.step()}step(){this.spawn(),this.serve(),this.control(),this.changeLanes(),this.merge(),this.accelerate(),this.move(),this.transfer(),this.steps%jd.every===0&&this.detour(),this.t+=this.dt,this.time+=this.dt,this.time>=ve&&(this.time-=ve),this.steps++}get clock(){return this.time}setClock(t){this.time=(t%ve+ve)%ve;for(let e of this.timetable)e.due>this.t&&(e.due=this.dueAt(e.depart));this.timetable.sort((e,n)=>e.due-n.due)}schedule(t){let e=[];for(let n of t){let{route:s,stops:r}=this.prepare(n,e.length),o=n.id??this.nextId--;e.push(o),this.timetable.push({id:o,kind:n.kind,route:s,depart:n.depart,due:this.dueAt(n.depart),stops:r})}return this.timetable.sort((n,s)=>n.due-s.due),e}enter(t,e,n,s=0){let{stops:r}=this.prepare(t,t.id);if(!this.place(t.id,t.route,e,n,s,void 0,1,t.kind))return!1;let o=this.byId.get(t.id);return o.stops=r,this.timed.add(o),this.events.push({type:"depart",id:o.id,clock:this.time}),!0}unschedule(t){let e=new Set(t);this.timetable=this.timetable.filter(n=>!e.has(n.id));for(let n of e)this.remove(n)}prepare(t,e){let n=`scheduled vehicle ${t.id??e}`;if(t.route.length===0)throw new Error(`${n} has no route`);let s=t.route.map(o=>this.net.edge(o));for(let o=1;o<s.length;o++)if(s[o-1].to!==s[o].from)throw new Error(`${n} route is not connected at position ${o}`);let r=(t.stops??[]).map((o,a)=>{let c=this.net.edge(o.edge);if(!s.includes(c))throw new Error(`${n} stop ${a} is not on its route`);return{edge:c,s:Math.max(0,Math.min(o.s,c.length-Hs.reach)),dwell:o.dwell}});return{route:s,stops:r}}dueAt(t){return this.t+((t-this.time)%ve+ve)%ve}frame(t=0){let e=new Float32Array(this.count*vr),n=0;for(let[s,r]of this.lanes){let o=this.net.edge(s);for(let a of r)for(let c of a){let l=Math.min(o.length,c.s+c.v*t),h=Vn(o,c.lane),d=Vn(o,c.from)-h,u=c.change>0?Math.min(1,Math.max(0,c.change-t)/Pe.duration):0,[f,p,x]=o.connector?Os(o,l):Hi(o,l,h+d*Jg(u)),g=c.blend>0?Math.min(1,Math.max(0,c.blend-t)/c.glide):0,m=Jg(g),_=-c.bx*Qd(g)/c.glide,v=-c.bz*Qd(g)/c.glide,y=-d*Qd(u)/Pe.duration+_*Math.sin(x)+v*Math.cos(x),M=x-Math.atan2(y,Math.max(c.v,2)),w=o.connector?.from??o,b=o.connector?w.length:l;e[n++]=c.id,e[n++]=f+c.bx*m,e[n++]=p+c.bz*m,e[n++]=M,e[n++]=w.base,e[n++]=w.reversed?w.fullLength-w.trimStart-b:w.trimStart+b}}return e}kinds(){let t=new Uint8Array(this.count),e=0;for(let n of this.lanes.values())for(let s of n)for(let r of s)t[e++]=Gw[r.kind];return t}place(t,e,n,s,r,o,a=1,c="car",l=Vi[c].minGap){if(this.byId.has(t))return!1;let h=e.map(m=>this.net.edge(m)),d=h[n];if(!d||s<0||s>d.length||c!=="bus"&&h.some(m=>m.busOnly))return!1;let u=o??this.laneOn(d,h[n+1]);if(u<0||u>=d.totalLanes||u===d.bayLane&&s<d.bayStart)return!1;let f=this.lanesOf(d)[u],p=this.slot(f,s),x=f[p-1],g=f[p];return x&&x.s-s<ge(x)+l||g&&s-g.s<Vi[c].length+l||l>0&&this.crowded(d,u,s,Vi[c].length)?!1:(f.splice(p,0,this.car(t,this.t,h,n,u,s,Math.min(r,d.speed*a),a,c)),!0)}crowded(t,e,n,s){let r=s+Vi.bus.length,o=a=>{let[c,l]=Hi(t,n,Vn(t,e));for(let h of this.net.junctions.get(a)??[])for(let d of this.lanes.get(h.id)?.[0]??[]){let[u,f]=Os(h,d.s);if(Math.hypot(u-c,f-l)<s+ge(d))return!0}return!1};return n<r&&o(t.from)||t.length-n<r&&o(t.to)}remove(t){let e=this.byId.get(t);if(!e)return;let n=this.lanesOf(e.route[e.idx])[e.lane];return n.splice(n.indexOf(e),1),this.byId.delete(t),this.timed.delete(e),this.count--,e}block(t,e,n,s){let r=this.net.edge(t),o=this.blockSeq++,a={id:o,edge:t,lane:e,s0:Math.max(0,Math.min(n,s)),s1:Math.min(r.length,Math.max(n,s))};return this.work.set(o,a),this.blocksOn.set(t,[...this.blocksOn.get(t)??[],a]),o}unblock(t){let e=this.work.get(t);if(!e)return;this.work.delete(t);let n=this.blocksOn.get(e.edge).filter(s=>s!==e);n.length?this.blocksOn.set(e.edge,n):this.blocksOn.delete(e.edge)}setSpeed(t,e){let n=this.net.edge(t);this.speed0.has(t)||this.speed0.set(t,n.speed),n.speed=e??this.speed0.get(t)}marks(){let t=[];for(let e of this.work.values()){let n=this.net.edge(e.edge),s=Vn(n,e.lane),r=n.laneWidth/2,o=e.lane===n.totalLanes-1&&e.lane>0?r:-r,a=(h,d)=>{let[u,f,p]=Hi(n,h,d);t.push(u,f,p,n.base,n.reversed?n.fullLength-n.trimStart-h:n.trimStart+h)},c=Math.min(_h.taper,e.s0),l=Math.max(1,Math.round(c/_h.spacing));for(let h=0;h<l;h++)a(e.s0-c*(1-h/l),s-o+2*o*(h/l));for(let h=e.s0;h<=e.s1+.01;h+=_h.spacing)a(h,s+o)}return Float32Array.from(t)}blockAhead(t,e,n){let s;for(let r of this.blocksOn.get(t.id)??[])r.lane===e&&r.s0>n-1&&(!s||r.s0<s.s0)&&(s=r);return s}blockedLanes(t,e,n,s){let r=0;for(let o of this.blocksOn.get(t.id)??[])o.s1+s>=e&&o.s0<=e+n&&(r|=1<<o.lane);return r}obstacle(t,e,n){let s=this.blockAhead(e,t.lane,t.s);if(!s)return;let r=s.s0-t.s;t.a=Math.min(t.a,ui($e(t),t.v,n,Math.max(.1,r),t.v)),t.room=Math.min(t.room,Math.max(0,r-_h.stop))}carryOver(t){let e=l=>`${l.base}:${l.from}:${l.to}`,n=new Map;for(let l of this.net.edges.values())l.connector||n.set(e(l),l);let s=new fs(this.net);this.t=t.t,this.time=t.time,this.onStop??=t.onStop,this.events.push(...t.events);let r=0,o=0,a=0,c=[...t.byId.values()].sort((l,h)=>h.s-l.s);for(let l of c){let h=!!l.route[l.idx].connector,d=l.route.slice(l.idx+(h?1:0)).filter(M=>!M.connector),u=n.get(e(d[0]));if(!u){a++;continue}let f=d.slice(1).map(M=>n.get(e(M))),p=[u.id,...f.map(M=>M?.id??-1)],x=f.every((M,w)=>M&&M.from===(w?f[w-1]:u).to);if(!x){let M=l.route[l.route.length-1].to,w=s.closest(u.to,M);p=w?[u.id,...w]:null}if(!p){a++;continue}let g=h?l.route[l.idx].connector:void 0,m=g&&n.get(e(g.from));g&&m&&(p=[this.net.connector(m,g.srcLane,u).id,...p]);let _=g?m?0:g.dstLane:Math.min(l.lane,u.totalLanes-1);if(!this.place(l.id,p,0,g?m?Math.min(l.s,this.net.edge(p[0]).length):0:Math.min(l.s,u.length),l.v,_===u.bayLane&&l.s<u.bayStart?0:_,l.speedFactor,l.kind,0)){a++;continue}let y=this.byId.get(l.id);y.depart=l.depart,y.dist=l.dist,y.stopped=l.stopped,t.timed.has(l)&&(y.stops=this.remap(l.stops,n,e),y.next=l.next,y.dwell=l.dwell,this.timed.add(y)),x?r++:o++}for(let l of t.timetable){let h=l.route.map(u=>n.get(e(u))),d=h.every((u,f)=>u&&(!f||h[f-1].to===u.from))?h:null;if(!d&&h[0]){let u=s.closest(h[0].to,l.route[l.route.length-1].to);d=u&&[h[0],...u.map(f=>this.net.edge(f))]}d&&this.timetable.push({...l,route:d,stops:this.remap(l.stops,n,e)})}return this.nextId=Math.min(this.nextId,t.nextId),{kept:r,rerouted:o,dropped:a}}remap(t,e,n){return t.map(s=>{let r=s.edge&&e.get(n(s.edge));return{...s,edge:r,s:r?Math.max(0,Math.min(s.s,r.length-Hs.reach)):s.s}})}laneOn(t,e){let n=cs(t,e),s=this.lanesOf(t),r=0,o=-1;for(let a=0;a<t.lanes;a++){if(!(n&1<<a))continue;let c=s[a],l=c.length?c[c.length-1].s:1/0;l>o&&(o=l,r=a)}return r}car(t,e,n,s,r,o,a,c,l="car"){let h={id:t,depart:e,route:n,idx:s,lane:r,s:o,v:a,a:0,speedFactor:c,hold:!1,yield:!1,waitingFor:_r.none,stuck:0,from:r,change:0,dist:0,stopped:0,bx:0,bz:0,blend:0,glide:1,room:1/0,signal:-1,kind:l,stops:Hw,next:0,dwell:0};return this.byId.set(t,h),this.count++,h}findLeaving(){this.leaving.clear();for(let t of this.byId.values())t.change>0&&t.from!==t.lane&&this.leaver(t.route[t.idx].id,t)}leaver(t,e){let n=this.leaving.get(t);n?n.push(e):this.leaving.set(t,[e])}crossing(t,e,n){let s=this.leaving.get(t);if(!s)return!1;for(let r of s)if(!(r===n||r.change<=0||r.from!==e)&&(r.s>n.s?r.s-ge(r)-n.s:n.s-ge(n)-r.s)<Pe.minGap)return!0;return!1}gapTo(t,e,n){let s=n.s-ge(n)-e.s;if(s>=jg.near||!this.kinks(t))return s;let r=t.connector?0:Vn(t,e.lane),[o,a]=Hi(t,e.s,r),[c,l]=Hi(t,n.s,r);return Math.min(s,Math.hypot(c-o,l-a)-ge(n))}kinks(t){let e=this.kinked.get(t.id);if(e===void 0){let n=t.points;e=!1;for(let s=2;s<n.length&&!e;s++)e=Math.abs(co($n(n[s-1],n[s])-$n(n[s-2],n[s-1])))>jg.kink;this.kinked.set(t.id,e)}return e}aside(t,e,n){let s=this.leaving.get(e.id);if(s){let r;for(let o of s)o!==t&&o.change>0&&o.from===t.lane&&o.s>t.s&&(!r||o.s<r.s)&&(r=o);r&&this.brakeFor(t,r,n)}if(t.change>0&&t.from!==t.lane){let r=this.lanes.get(e.id)[t.from],o=r?.[this.slot(r,t.s)-1];o&&o!==t&&this.brakeFor(t,o,n)}}brakeFor(t,e,n){t.a=Math.min(t.a,ui($e(t),t.v,n,e.s-ge(e)-t.s,t.v-e.v))}slot(t,e){let n=0;for(;n<t.length&&t[n].s>=e;)n++;return n}spawn(){let t=new Set;for(let n=0;n<this.timetable.length&&this.timetable[n].due<=this.t;){let s=this.timetable[n],r=s.route[0],o=Vi[s.kind],a=this.laneOn(r,s.route[1]),c=this.lanesOf(r)[a],l=c[c.length-1];if(t.has(r)||this.raised(r)||this.byId.has(s.id)||l&&l.s<ge(l)+o.minGap||this.arriving(r,a,o.length)){t.add(r),n++;continue}let h=this.car(s.id,this.t,s.route,0,a,0,l?Math.min(l.v,r.speed):r.speed,1,s.kind);h.stops=s.stops,c.push(h),this.timed.add(h),this.timetable.splice(n,1),this.events.push({type:"depart",id:h.id,clock:this.time})}let e=0;for(;e<this.pending.length&&this.pending[e].depart<=this.t;){let n=this.pending[e],s=n.route.map(h=>this.net.edge(h)),r=s[0],o=this.laneOn(r,s[1]),a=this.lanes.get(r.id)[o],c=a[a.length-1];if(this.raised(r)||c&&c.s<ge(c)+Zg.minGap||this.arriving(r,o,Zg.length)){e++;continue}let l=n.speedFactor??1;a.push(this.car(n.id,n.depart,s,0,o,0,c?Math.min(c.v,r.speed*l):r.speed*l,l)),this.pending.splice(e,1)}}serve(){for(let t of this.timed){if(t.dwell>0){t.dwell-=this.dt,t.dwell<=1e-9&&this.leave(t);continue}this.nextStop(t)!==t.idx||t.v>Math.min(Kg,$e(t).comfortDecel*this.dt)||t.stops[t.next].s-t.s>Hs.reach||(this.events.push({type:"stop",id:t.id,stop:t.next,clock:this.time}),t.dwell=this.onStop?this.onStop(t,t.next,this.time):t.stops[t.next].dwell,t.dwell>0||this.leave(t))}}leave(t){t.dwell=0,this.events.push({type:"leave",id:t.id,stop:t.next,clock:this.time}),t.next++}nextStop(t){for(;t.next<t.stops.length;t.next++){let e=t.stops[t.next];if(!e.edge)continue;if(t.route[t.idx]===e.edge&&t.s<=e.s+Hs.reach)return t.idx;let n=t.route.indexOf(e.edge,t.idx+1);if(n>=0)return n}return-1}halt(t){if(t.dwell>0){t.a=Math.min(t.a,0),t.room=0;return}let e=this.nextStop(t);if(e<0)return;let n=t.stops[t.next].s-t.s;for(let o=t.idx;o<e;o++)n+=t.route[o].length;let s=$e(t),r=t.v*t.v;n>Math.max(Hs.look,r/s.comfortDecel)||(r/(2*Math.max(n-t.v*this.dt,.01))>=s.comfortDecel&&(t.a=Math.min(t.a,-Math.min(s.maxDecel,r/(2*Math.max(n,.01))))),e===t.idx&&(t.room=Math.min(t.room,Math.max(0,n))))}arriving(t,e,n){for(let s of this.net.junctions.get(t.from)??[])if(s.connector.to===t&&s.connector.dstLane===e&&this.lanes.get(s.id)?.[0]?.length)return!0;for(let s of this.net.into.get(t.from)??[])for(let r of this.lanes.get(s.id)){let o=r[0];if(o&&s.length-o.s<n+$e(o).minGap+$e(o).jam&&o.route[o.idx+1]===t)return!0}return!1}stopsFor(t,e){let n=e.length-t.s,s=$e(t).comfortDecel;return!!e.signal&&Jd(Ia(e.signal,e.id,this.t),n,t.v,s)||!!e.gate&&Jd(vh(e.gate,this.time),n,t.v,s)}raised(t){return!!t.landing&&vh(t.landing,this.time)==="red"}lanesOf(t){let e=this.lanes.get(t.id);return e||(e=Array.from({length:t.totalLanes},()=>[]),this.lanes.set(t.id,e),this.stats.set(t.id,{meters:0,delay:0,out:0,maxQueue:0})),e}router(){return this.routerCache??=new fs(this.net)}occupied(t){return(this.net.junctions.get(t)??[]).filter(e=>this.lanes.get(e.id)?.[0]?.length)}roomAfter(t,e,n){let{to:s,dstLane:r}=t.connector,o=this.lanesOf(s)[r].at(-1),a=o?o.s-ge(o)+o.v*Gi.foresee:s.length;for(let c of e){if(c.connector.to!==s||c.connector.dstLane!==r)continue;let l=0;for(let h of this.lanes.get(c.id)[0])l+=ge(h)+$e(h).minGap;a-=l}return a>=Math.min(ge(n)+$e(n).minGap,s.length)}blocks(t,e){if(t===e)return!1;let n=this.net.foe(t,e);if(!n)return!1;let s=this.lanes.get(t.id)[0].at(-1);return!!s&&s.s-ge(s)<n.outA+Gi.clearance}control(){for(let[t,e]of this.net.into){let n=[],s;for(let a of e)for(let c of this.lanes.get(a.id)){let l=c[0];if(!l||(l.yield=!1,l.waitingFor=_r.none,l.idx===l.route.length-1)||l.next<l.stops.length&&(l.dwell>0||this.nextStop(l)===l.idx))continue;let h=a.length-l.s;if(h>Gi.lookahead||this.stopsFor(l,a))continue;let d=l.route[l.idx+1];if(!(cs(a,d)&1<<l.lane)){if(h<Math.max(Pe.waitAt,l.v*Pe.missAhead)&&this.reroute(l,a))this.missed++,d=l.route[l.idx+1];else if(l.stuck<Pe.giveUp)continue}let u=this.net.connector(a,l.lane,d);if(s??=this.occupied(t),!this.roomAfter(u,s,l)){l.yield=!0,l.waitingFor=_r.noRoom;continue}n.push({c:l,conn:u,eta:h/Math.max(l.v,2),committed:l.v*l.v/(2*Gi.commitDecel)>h,rank:a.priority*2+(u.connector.turn==="left"?0:1)})}if(!n.length)continue;for(let a of n){if(a.c.stuck<Gi.zipperWait)continue;let c=n.filter(l=>l!==a&&this.net.foe(a.conn,l.conn));c.length&&c.every(l=>this.net.foe(a.conn,l.conn).merge&&(l.c.v<Gi.zipperSpeed||!l.committed)&&l.c.stuck<a.c.stuck)&&(a.rank=1/0)}n.sort((a,c)=>Number(c.committed)-Number(a.committed)||c.rank-a.rank||a.eta-c.eta||a.c.id-c.c.id);let r=[],o=[];for(let a of n){if(s.some(h=>this.blocks(h,a.conn))){a.c.yield=!0,a.c.waitingFor=_r.clearing,a.rank===1/0&&o.push(a);continue}let c=a.committed?void 0:o.find(h=>this.net.foe(a.conn,h.conn));if(c){a.c.yield=!0,a.c.waitingFor=c.c.id;continue}let l=r.find(h=>{let d=this.net.foe(a.conn,h.conn);return d&&h.eta<a.eta+(d.merge?Gi.gapMerge:Gi.gapCross)});if(l){a.c.yield=!0,a.c.waitingFor=l.c.id;continue}r.push(a)}}}laterLanes(t,e,n){let s=Math.max(Pe.zone,e.speed*Pe.aheadSeconds),r=(1<<e.lanes)-1;for(let o=t.idx+1;n<s&&o<t.route.length-1;o++){let a=t.route[o],c=t.route[o+1];if(a.connector)continue;let l=(1<<a.lanes)-1,h=cs(a,c)&l;if(h&&h!==l){let d=0;if(h&1){for(;h&1<<d;)d++;return{mask:(1<<Math.min(d,e.lanes))-1,dist:n}}for(let u=h;u;u&=u-1)d++;return{mask:r&~((1<<Math.max(0,e.lanes-d))-1),dist:n}}n+=a.length}}changeLanes(){this.findLeaving();for(let[t,e]of this.lanes){let n=this.net.edge(t);if(!(n.totalLanes<2))for(let s of e)for(let r of[...s]){if(r.change>0||r.s<3||r.dwell>0)continue;let o=r.route[r.idx+1],a=o?cs(n,o):(1<<n.lanes)-1;n.bayLane>=0&&r.s>=n.bayStart&&a&1<<n.bayLane&&(a=1<<n.bayLane);let c=n.length-r.s,l=Math.min(n.length,Math.max(Pe.zone,n.speed*Pe.zoneSeconds)),h=Math.max(Pe.zone,n.speed*Pe.zoneSeconds),d=this.blocksOn.has(n.id)?this.blockedLanes(n,r.s,h,ge(r)):0;if(d){let _=(1<<n.totalLanes)-1&~d,v=d&1<<r.lane?this.blockAhead(n,r.lane,r.s):void 0;v&&_?(a=a&_||_,c=v.s0-r.s,l=h):a&_&&(a&=_)}if(r.next<r.stops.length&&this.nextStop(r)===r.idx)a=1,c=r.stops[r.next].s-r.s;else if(!tf(r.lane,a)){let _=this.laterLanes(r,n,c);_&&_.mask&a&&(a&=_.mask,c=_.dist,l=Math.max(Pe.zone,n.speed*Pe.zoneSeconds))}let f=tf(r.lane,a),p=f>0&&c<l;if(p||(r.signal=-1),!p&&(r.id+this.steps)%Pe.everySteps!==0||!p&&c<Pe.noWeave)continue;let x=-1,g=Pe.threshold;for(let _ of[1,-1]){let v=r.lane+_;if(v<0||v>=n.totalLanes||d&1<<v||v===n.bayLane&&(r.s<n.bayStart||!(a&1<<v)))continue;let y=tf(v,a);if(c<l&&y>f||p&&y>=f)continue;let M=e[v],w=this.slot(M,r.s),b=M[w-1],S=M[w];if(b&&b.s-ge(b)-r.s<Pe.minGap||S&&r.s-ge(r)-S.s<Pe.minGap||this.crossing(t,v,r))continue;let R=n.speed*r.speedFactor,A=b?void 0:this.gapAhead(r,n,v),C=(b?ui($e(r),r.v,R,b.s-ge(b)-r.s,r.v-b.v):ui($e(r),r.v,R,A.gap,A.dv))-r.a;if(n.merging&&c<qe.zone+qe.courtesyAhead&&(C+=v===0?-qe.courtesy:r.lane===0?qe.courtesy:0),S){let H=ui($e(S),S.v,n.speed*S.speedFactor,r.s-ge(r)-S.s,S.v-r.v);if(H<-(p?Pe.mandatorySafeDecel:Pe.safeDecel))continue;C+=Pe.politeness*(H-S.a)}p&&(C=Math.max(C,0)+Pe.urge*(2-c/l)),C>g&&(g=C,x=v)}if(x<0){p&&(r.signal=r.lane+(a&(1<<r.lane)-1?-1:1));continue}r.signal=-1,s.splice(s.indexOf(r),1);let m=e[x];m.splice(this.slot(m,r.s),0,r),r.from=r.lane,r.lane=x,r.change=Pe.duration,this.leaver(t,r),this.laneChanges++}}}accelerate(){for(let[t,e]of this.lanes){let n=this.net.edge(t);for(let s of e)s.forEach((r,o)=>{let a=(n.mergeInto&&n.length-r.s<=qe.zone?Math.max(n.speed,n.mergeInto.speed):n.speed)*r.speedFactor;if(n.mergeInto&&n.length-r.s<=qe.zone){let p=n.mergeInto.length-(n.length-r.s),x,g;for(let v of this.lanesOf(n.mergeInto)[0])if(v.s>=p)x=v;else{g=v;break}let m=x?x.s-ge(x)-p:1/0,_=g?p-ge(r)-g.s:1/0;x&&m<_?a=Math.max(1,Math.min(a,x.v-qe.seek)):x&&(a=Math.max(1,Math.min(a,x.v+qe.seek)))}let c=s[o-1],l=Math.min((r.lane===0&&n.merging?this.cooperate(r,n,a):0)||1/0,this.letIn(r,n,a)||1/0);if(c){r.hold=!1,r.room=1/0,r.a=Math.min(ui($e(r),r.v,a,this.gapTo(n,r,c),r.v-c.v),l),this.aside(r,n,a),this.blocksOn.has(n.id)&&this.obstacle(r,n,a),r.next<r.stops.length&&this.halt(r);return}let{gap:h,dv:d,hold:u}=this.gapAhead(r,n,r.lane);r.hold=u,r.room=u?h:h-$e(r).jam,r.a=Math.min(ui($e(r),r.v,a,h,d),l);let f=n.length-r.s;if(r.idx<r.route.length-1&&f<Vw.anticipate){let p=r.route[r.idx+1],x=(n.connector?p.speed:this.net.connector(n,r.lane,p).speed)*r.speedFactor;r.v>x&&(r.a=Math.min(r.a,Math.max(-$e(r).maxDecel,(x*x-r.v*r.v)/(2*Math.max(f,1)))))}this.aside(r,n,a),this.blocksOn.has(n.id)&&this.obstacle(r,n,a),r.next<r.stops.length&&this.halt(r)})}}letIn(t,e,n){if(e.connector||t.signal>=0||t.v>Pe.letInSpeed)return 0;let s=this.lanes.get(e.id),r;for(let o of[-1,1])for(let a of s[t.lane+o]??[]){if(a.s<=t.s+.5)break;a.signal===t.lane&&a.s<t.s+Pe.letIn&&!(a.hold&&a.s-ge(a)<t.s)&&(!r||a.s<r.s)&&(r=a)}return r?Math.max(-Pe.letInDecel,ui($e(t),t.v,n,r.s-ge(r)-t.s,t.v-r.v)):0}cooperate(t,e,n){let s=0;for(let r of this.ramps.get(e.id)??[])for(let o of this.lanesOf(r))for(let a of o){let c=r.length-a.s;if(c>qe.zone)break;let l=e.length-c,h=c<qe.zipperAt&&a.stuck>=Gi.zipperWait&&t.v<Gi.zipperSpeed;if(a.v<qe.coopMinSpeed&&!h||a.waitingFor===t.id||l<=t.s+ge(a)||l>t.s+qe.coopAhead)continue;let d=Math.max(-qe.coopDecel,ui($e(t),t.v,n,l-ge(a)-t.s,t.v-a.v));s=s?Math.min(s,d):d}return s}rearOf(t,e){let n=this.lanesOf(t)[e].at(-1);for(let s of this.leaving.get(t.id)??[])s.change>0&&s.from===e&&(!n||s.s<n.s)&&(n=s);return n}gapAhead(t,e,n){let s=e.length-t.s;if(t.idx===t.route.length-1)return e.gate&&this.stopsFor(t,e)?{gap:s,dv:t.v,hold:!0}:{gap:1/0,dv:0,hold:!1};let r=t.route[t.idx+1];if(e.connector){let h=this.rearOf(r,e.connector.dstLane);return h?{gap:s+h.s-ge(h),dv:t.v-h.v,hold:!1}:{gap:1/0,dv:0,hold:!1}}let o=!(cs(e,r)&1<<n)&&s<Pe.waitAt&&t.stuck<Pe.giveUp,a=o?void 0:this.net.connector(e,n,r),c=a&&this.lanesOf(a)[0].at(-1);if(this.stopsFor(t,e)||n===t.lane&&t.yield||o)return{gap:c?Math.min(s,s+c.s-ge(c)):s,dv:t.v,hold:!0};if(c)return{gap:s+c.s-ge(c),dv:t.v-c.v,hold:!1};let l=this.rearOf(r,a.connector.dstLane);return l?{gap:s+a.length+l.s-ge(l),dv:t.v-l.v,hold:!1}:{gap:1/0,dv:0,hold:!1}}move(){let t=this.dt;for(let[e,n]of this.lanes){let s=this.net.edge(e),r=this.stats.get(e);for(let o of n){let a,c=0;for(let l of o){let h=Math.max(0,l.v+l.a*t),d=l.s+(l.v+h)/2*t;l.v=h;let u=a?a.s-ge(a)-$e(l).jam:1/0,f=l.s+l.room;d>Math.min(u,f)&&(d=Math.max(l.s,Math.min(u,f)),l.v=u<=f?Math.min(l.v,a.v):Math.min(l.v,(d-l.s)/t)),r.meters+=d-l.s,l.dist+=d-l.s,l.s=d,l.stuck=l.v<.2&&l.dwell<=0?l.stuck+t:0,l.change=Math.max(0,l.change-t),l.blend=Math.max(0,l.blend-t),l.v<Kg&&(l.stopped+=t,r.delay+=t,c++),a=l}c>r.maxQueue&&(r.maxQueue=c)}}}merge(){for(let[t,e]of this.lanes){let n=this.net.edge(t),s=n.mergeInto;if(!s)continue;let r=this.lanes.get(s.id)[0];for(let o of e)for(let a of[...o]){let c=n.length-a.s;if(c>qe.zone)break;if(a.route[a.idx+1]?.from!==n.to)continue;let l=s.length-c;if(l<ge(a))continue;let h=qe.safeDecel+(qe.urgentDecel-qe.safeDecel)*(1-c/qe.zone),d=this.slot(r,l),u=r[d-1],f=r[d],p=s.speed*a.speedFactor;if(u){let v=u.s-ge(u)-l;if(v<qe.minGap||ui($e(a),a.v,p,v,a.v-u.v)<-h)continue}else{let v=a.route[a.idx+1],y=this.lanesOf(v)[this.laneOn(v,a.route[a.idx+2])].at(-1);if(y&&ui($e(a),a.v,p,s.length-l+y.s-ge(y),a.v-y.v)<-h)continue}if(f){let v=l-ge(a)-f.s;if(v<qe.minGap||ui($e(f),f.v,s.speed*f.speedFactor,v,f.v-a.v)<-h)continue}let[x,g]=Hi(n,a.s,Vn(n,a.lane)),[m,_]=Hi(s,l,Vn(s,0));Math.hypot(x-m,g-_)>qe.maxSideways||(a.bx=x-m,a.bz=g-_,a.blend=a.glide=Math.max(qe.blend,Math.hypot(a.bx,a.bz)/qe.sideSpeed),o.splice(o.indexOf(a),1),r.splice(d,0,a),this.stats.get(t).out++,a.route=[...a.route.slice(0,a.idx+1),s,...a.route.slice(a.idx+1)],a.idx++,Object.assign(a,{s:l,lane:0,from:0,change:0,stuck:0,hold:!1,yield:!1,waitingFor:_r.none}),this.merges++)}}}reroute(t,e,n,s=!1){let r=t.route[t.route.length-1].to,o=t.route[t.idx+1],a=this.router(),c,l=1/0;for(let h of this.net.out.get(e.to)??[]){if(h===o||h.base===e.base||h.busOnly&&t.kind!=="bus"||!(cs(e,h)&1<<t.lane)||n&&!this.roomAfter(this.net.connector(e,t.lane,h),n,t))continue;let d=h.to===r?[]:s?a.exit(h.to):a.path(h.to,r);if(!d)continue;let u=d.map(p=>this.net.edge(p)),f=u.reduce((p,x)=>p+a.cost(x),a.cost(h));f<l&&(l=f,c=[h,...u])}return c?(t.route=[...t.route.slice(0,t.idx+1),...c],!0):!1}detour(){for(let[t,e]of this.net.into){let n;for(let s of e)for(let r of this.lanes.get(s.id)){let o=r[0];if(!(!o||o.stuck<jd.detour||o.idx===o.route.length-1)){if(o.stuck>=jd.giveUp){this.remove(o.id),this.gaveUp++;continue}if(o.waitingFor===_r.noRoom){if(n??=this.occupied(t),!this.reroute(o,s,n)){if(!this.reroute(o,s,n,!0))continue;this.lost++}o.stuck=0,o.waitingFor=_r.none,this.detours++}}}}}transfer(){for(let[t,e]of this.lanes){let n=this.net.edge(t);for(let s of e)for(;s.length&&s[0].s>=n.length;){let r=s[0];if(r.hold&&!n.connector){r.s=n.length,r.v=0;break}if(r.idx===r.route.length-1){s.shift(),this.byId.delete(r.id),this.count--,this.stats.get(t).out++,this.finished.push({id:r.id,depart:r.depart,arrive:this.t+this.dt,dist:r.dist,stopped:r.stopped,origin:r.route[0].base,kind:r.kind}),this.timed.delete(r)&&this.events.push({type:"arrive",id:r.id,clock:(this.time+this.dt)%ve});continue}let o=r.route[r.idx+1],a=n.connector?o:this.net.connector(n,r.lane,o),c=n.connector?n.connector.dstLane:0,l=this.lanesOf(a)[c],h=l[l.length-1],d=r.s-n.length,u=h?h.s-ge(h):1/0;if(!h&&a.connector){let f=this.lanesOf(o)[a.connector.dstLane].at(-1);f&&(u=a.length+f.s-ge(f))}if(u-d<$e(r).jam){r.s=n.length,r.v=0,this.blocked++;break}s.shift(),this.stats.get(t).out++,n.connector||(r.route.splice(r.idx+1,0,a),this.crossings?.push({id:r.id,node:n.to,from:n.id,to:o.id,lane:r.lane,t:this.t})),r.idx++,r.lane=c,r.from=c,r.change=0,r.s=d,l.push(r)}}}};var Na={early:60,late:360,bunched:.5};function t0(i){let t=i.departures,e=t.length||1,n=new Map;for(let l of t)n.set(`${l.line}:${l.stop}`,[...n.get(`${l.line}:${l.stop}`)??[],l]);let s=[],r=[],o=0;for(let l of n.values()){l.sort((h,d)=>h.sched-d.sched);for(let h=1;h<l.length;h++){let d=l[h].sched-l[h-1].sched,u=d+l[h].late-l[h-1].late;d<=0||(r.push(d),s.push(u-d),u<d*Na.bunched&&o++)}}let a=l=>l.reduce((h,d)=>h+d,0)/(l.length||1),c=a(s);return{buses:i.buses,riders:i.boarded,leftBehind:i.left,peakLoad:i.peak,peakLine:i.peakLine,meanDwell:a(i.dwell),departures:t.length,meanLate:a(t.map(l=>l.late))/60,onTime:t.filter(l=>l.late>-Na.early&&l.late<Na.late).length/e,early:t.filter(l=>l.late<=-Na.early).length/e,late:t.filter(l=>l.late>=Na.late).length/e,headways:r.length,headwayCv:r.length?Math.sqrt(a(s.map(l=>(l-c)**2)))/a(r):0,bunched:r.length?o/r.length:0}}var yh={weekday:1,saturday:2,sunday:4},Ti={seats:37,capacity:74,door:4,board:3.5,alight:2.1,standee:.5,walk:400,wait:3600,lead:30,firstId:16e6},mo={year2019:21e5,share:.64,weekdays:260,saturdays:52,sundays:52,seed:11},bh=i=>Math.atan2(i[i.length-1][1]-i[i.length-2][1],i[i.length-1][0]-i[i.length-2][0]);function n0(i,t){let e=[...i.edges],n=i.signals.map(r=>({...r,phases:r.phases.map(o=>({...o,green:[...o.green]}))})),s=e.reduce((r,o)=>Math.max(r,o.id),0)+1;for(let r of t){let o=e.filter(u=>u.base===r);if(o.length!==1)continue;let{bay:a,...c}=o[0];e[e.indexOf(o[0])]={...o[0],oneway:!1};let l={...c,id:s++,from:c.to,to:c.from,points:[...c.points].reverse(),lanes:1,oneway:!1,reversed:!c.reversed,busOnly:!0};e.push(l);let h=n.find(u=>u.node===l.to),d=e.filter(u=>u.to===l.to&&u!==l).sort((u,f)=>Math.cos(bh(f.points)-bh(l.points))-Math.cos(bh(u.points)-bh(l.points)))[0];if(h&&d)for(let u of h.phases)u.green.includes(d.id)&&u.green.push(l.id)}return{...i,edges:e,signals:n}}var e0=i=>((i+ve/2)%ve+ve)%ve-ve/2;function Ww(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Mh=class i{constructor(t,e,n={}){this.file=t;this.net=e;this.people=n.people??[],this.gates=n.gates??[];let s=new Map;for(let o of e.edges.values())o.connector||s.set(`${o.base}:${o.reversed?1:0}`,o);this.where=t.stops.map(o=>{let a=s.get(`${o.e}:${o.s}`);return a?Os(a,Math.max(0,Math.min(xr(a,o.d),a.length))).slice(0,2):[NaN,NaN]}),this.lines=t.patterns.map((o,a)=>{let c=o.e.map((f,p)=>s.get(`${f}:${o.d[p]}`));if(c.some((f,p)=>!f||p>0&&c[p-1].to!==f.from))return this.unroutable.push(a),null;let l=c,h=[0];for(let f of l)h.push(h[h.length-1]+f.length);let d=o.pi.map((f,p)=>({idx:f,s:Math.max(0,Math.min(xr(l[f],t.stops[o.st[p]].d),l[f].length-Hs.reach))})),u=t.routes[o.r];return{pattern:a,name:`${u.s}:${o.dir}`,route:l.map(f=>f.id),edges:l,cum:h,at:d,stops:o.st,gi:o.gi,go:o.go}});let r=o=>t.trips.filter(a=>a[1]&o&&this.lines[a[0]]).length;this.perRun=n.perRun??mo.year2019*mo.share/(mo.weekdays*r(yh.weekday)+mo.saturdays*r(yh.saturday)+mo.sundays*r(yh.sunday))}lines;unroutable=[];perRun;unassigned=0;log=i.empty();days=new Map;live=new Map;chained;where;people;gates;static empty(){return{departures:[],dwell:[],boarded:0,left:0,peak:0,peakLine:"",buses:0}}runs(t){let e=this.days.get(t);if(e)return e;let n=[];return this.file.trips.forEach(([s,r,o,a,c],l)=>{let h=this.lines[s];if(!h||!(r&yh[t]))return;let d=h.edges[0],u=c.length-1,f=h.gi>=0?o:c[0]-(h.cum[h.at[0].idx]+h.at[0].s)/d.speed-Ti.lead;n.push({trip:l,line:h,times:c,tin:o,tout:a,start:f,end:h.go>=0?a:c[u],want:new Map,boards:[]})}),this.assign(n,t),this.days.set(t,n),n}assign(t,e){let n=new Map(this.net.spec.nodes.map(u=>[u.id,u])),s=new Set(this.gates),r=[...new Set(t.map(u=>u.line.gi).filter(u=>u>=0))],o=[...new Set(t.map(u=>u.line.go).filter(u=>u>=0))],a=(u,f)=>{let p=n.get(u);return f.reduce((x,g)=>Math.hypot(n.get(g).x-p.x,n.get(g).z-p.z)<Math.hypot(n.get(x).x-p.x,n.get(x).z-p.z)?g:x,f[0]??-1)},c=new Map,l=u=>{let f=c.get(u);if(!f){let p=n.get(u);f=new Set(this.where.flatMap(([x,g],m)=>Math.hypot(x-p.x,g-p.z)<=Ti.walk?[m]:[])),c.set(u,f)}return f},h=0;if(this.unassigned=0,e==="weekday"){for(let u of this.people)if(u.mode==="transit")for(let[f,p,x]of[[u.am,u.home,u.work],[u.pm,u.work,u.home]]){let g=s.has(p)?a(p,r):-1,m=s.has(x)?a(x,o):-1,_=g<0?l(p):void 0,v=m<0?l(x):void 0,y;for(let w of t){let{line:b,times:S}=w,R=S.length,A=-2,I=0;if(g>=0)b.gi===g&&(A=-1,I=w.tin);else for(let N=0;N<R;N++)if(_.has(b.stops[N])&&S[N]>=f){A=N,I=S[N];break}if(A===-2||I<f||I-f>Ti.wait)continue;let C=-2,H=0;if(m>=0)b.go===m&&(C=R,H=w.tout);else for(let N=A+1;N<R;N++)if(v.has(b.stops[N])){C=N,H=S[N];break}C===-2||y&&H>=y.ta||(y={run:w,b:A,a:C,ta:H})}if(!y){this.unassigned++;continue}let M=y.run.want.get(y.b)??[];M.push(y.a),y.run.want.set(y.b,M),y.run.boards.push(y.b),h++}}let d=Math.max(0,this.perRun-h/Math.max(1,t.length));for(let u of t){let f=Ww(mo.seed*100003+u.trip),p=u.times.length,x=[...u.line.gi>=0?[-1]:[],...u.times.map((m,_)=>_),...u.line.go>=0?[p]:[]],g=Math.floor(d)+(f()<d%1?1:0);for(let m=0;m<g&&x.length>1;m++){let _=f()*x.length|0,v=f()*(x.length-1)|0;v>=_&&v++;let[y,M]=[x[Math.min(_,v)],x[Math.max(_,v)]],w=u.want.get(y)??[];w.push(M),u.want.set(y,w)}}}serve(t,e,n){this.clear(t),t.onStop!==this.onStop&&(this.chained=t.onStop,t.onStop=this.onStop);let s=t.clock,r={scheduled:0,placed:0,missed:0};for(let o of this.runs(e)){let a=Ti.firstId+o.trip;if(o.start<=s&&s<o.end)this.place(t,o,a,s)?r.placed++:r.missed++;else if(o.start>=s&&o.start<n){let c=this.bus(o,-1/0);this.log.boarded+=c.load,this.log.left+=c.left,t.schedule([{id:a,kind:"bus",route:o.line.route,depart:(o.start%ve+ve)%ve,stops:this.stops(c)}]),this.live.set(a,c),r.scheduled++}}return this.log.buses=r.scheduled+r.placed,r}clear(t){t.unschedule(this.live.keys()),this.live.clear(),this.log=i.empty()}measures(){return t0(this.log)}dist(t,e){let n=t.at[e];return t.cum[n.idx]+n.s}bus(t,e){let n={run:t,served:[],onboard:new Map,load:0,left:0};this.ride(n,-1);for(let s=0;s<t.times.length&&this.dist(t.line,s)<e;s++)this.ride(n,s);return n}ride(t,e){let n=t.onboard.get(e)??0;t.onboard.delete(e),t.load-=n;let s=0;for(let r of t.run.want.get(e)??[]){if(t.load>=Ti.capacity){t.left++;continue}t.onboard.set(r,(t.onboard.get(r)??0)+1),t.load++,s++}return{on:s,off:n}}stops(t,e=-1/0){let{line:n,want:s}=t.run,r=new Set([...s.values()].flat());return t.served=n.at.flatMap((o,a)=>(s.has(a)||r.has(a)||a===0&&n.gi<0)&&this.dist(n,a)>=e?[a]:[]),t.served.map(o=>({edge:n.route[n.at[o].idx],s:n.at[o].s,dwell:Ti.door}))}place(t,e,n,s){let{line:r,times:o}=e,a=[[e.start,0],...o.map((p,x)=>[p,this.dist(r,x)])];r.gi>=0&&(a[0]=[e.tin,0]),r.go>=0&&a.push([e.tout,r.cum[r.cum.length-1]]);let c=0;for(;c<a.length-2&&a[c+1][0]<=s;)c++;let[l,h]=a[c],[d,u]=a[c+1]??a[c],f=h+(d>l?(s-l)/(d-l)*(u-h):0);for(let p of[0,10,20,30,45,60,80,100]){let x=Math.max(0,f-p),g=0;for(;g<r.edges.length-1&&r.cum[g+1]<=x;)g++;let m=this.bus(e,x);if(t.enter({id:n,kind:"bus",route:r.route,depart:s,stops:this.stops(m,x)},g,Math.min(x-r.cum[g],r.edges[g].length)))return m.left=0,this.live.set(n,m),!0}return!1}onStop=(t,e,n)=>{let s=this.live.get(t.id);if(!s)return this.chained?this.chained(t,e,n):t.stops[e].dwell;let r=s.served[e],{run:o}=s,{line:a}=o,c=s.left,{on:l,off:h}=this.ride(s,r),d=this.log;d.boarded+=l,d.left+=s.left-c,s.load>d.peak&&(d.peak=s.load,d.peakLine=a.name);let u=Ti.door+Math.max(l*(Ti.board+(s.load>Ti.seats?Ti.standee:0)),h*Ti.alight);d.dwell.push(u);let f=o.times[r],p=r===0&&a.gi<0?Math.max(u,e0(f-n)):u;return d.departures.push({line:a.name,stop:a.stops[r],sched:f,late:e0(n+p-f)}),p}};var Xw=new At("#ff2a1a"),i0=new At("#3a1a18"),s0=1.4,Sh=class{constructor(t){this.group=new on,t.add(this.group),this.list=[]}build(t){this.group.clear(),this.list=[];let e=t.sim;if(!e)return;let n=new ue({color:"#d8d6cf",roughness:.6}),s=new ue({color:"#f4f2ea",roughness:.5}),r=new ue({color:"#c8261c",roughness:.5});for(let o of e.net.spec.bridges??[])for(let a of[...o.gates,...o.landings]){let c=e.net.edge(a),l=c.points,h=o.gates.includes(a),[d,u]=h?[l.at(-2),l.at(-1)]:[l[1],l[0]],f=Math.hypot(u[0]-d[0],u[1]-d[1])||1,p=(u[0]-d[0])/f,x=(u[1]-d[1])/f,g=-x,m=p,_=(c.width??c.lanes*3.3)/2+.8,v=u[0]+g*_,y=u[1]+m*_,M=this.ground(t,c,u),w=new on;w.position.set(v,M,y),this.group.add(w);let b=new ae(new Ni(.12,.14,1.3,10),n);b.position.y=.65,w.add(b);let S=new on;S.position.y=1.1,S.rotation.y=Math.atan2(m,-g),w.add(S);let R=new on;S.add(R);let A=_*2-.6;for(let C=0;C<A;C+=.6){let H=new ae(new bi(Math.min(.6,A-C),.1,.1),C/.6%2?r:s);H.position.x=C+Math.min(.6,A-C)/2,R.add(H)}let I=[-.18,.18].map(C=>{let H=new ae(new Kn(.11,10,8),new ai({color:i0,toneMapped:!1}));return H.position.set(p*-.15+g*C,1.55,x*-.15+m*C),w.add(H),H});R.rotation.z=s0,this.list.push({bridge:o,arm:R,lamps:I})}}ground(t,e,n){let s=t.net.edges[e.base];if(!s?.P)return 0;let r=0,o=1/0;return s.P.forEach((a,c)=>{let l=Math.hypot(a[0]-n[0],a[1]-n[1]);l<o&&(o=l,r=c)}),s.y[r]+.36}update(t){if(!this.list.length||!t.sim)return;let e=t.sim.clock;for(let n of this.list){let s=vh(n.bridge,e),r=s!=="green";n.arm.rotation.z+=((r?0:s0)-n.arm.rotation.z)*.06,n.lamps.forEach((o,a)=>o.material.color.copy(r&&Math.floor(e*1.5)%2===a?Xw:i0))}}};function wh(i){let t=[],e=[],n=[],s=new F,r=new F,o=(u,f,p)=>{s.set(u[1][0]-u[0][0],u[1][1]-u[0][1],u[1][2]-u[0][2]),r.set(u[2][0]-u[0][0],u[2][1]-u[0][1],u[2][2]-u[0][2]);let x=s.cross(r).normalize(),g=[0,1,2].map(_=>u.reduce((v,y)=>v+y[_],0)/u.length),m=x.x*(g[0]-p[0])+x.y*(g[1]-p[1])+x.z*(g[2]-p[2])<0;m&&x.negate();for(let _=1;_<u.length-1;_++)for(let v of m?[0,_+1,_]:[0,_,_+1])t.push(...u[v]),e.push(x.x,x.y,x.z),n.push(f)};i({hull:(u,f=0)=>{let p=([m,_,v,y,M,w])=>[[m,_,M*.94],[m,v,M],[m,y,w],[m,y,-w],[m,v,-M],[m,_,-M*.94]];for(let m=1;m<u.length;m++){let _=p(u[m-1]),v=p(u[m]),y=[(u[m-1][0]+u[m][0])/2,(u[m][1]+u[m][3])/2,0];for(let M=0;M<5;M++)o([_[M],v[M],v[M+1],_[M+1]],f,y)}let x=u[u.length>>1],g=[x[0],(x[1]+x[3])/2,0];o(p(u[0]),f,g),o(p(u[u.length-1]),f,g)},box:(u,f,p,x,g,m,_=0)=>{let v=[(u+f)/2,(p+x)/2,(g+m)/2];for(let y of[[[u,x,g],[f,x,g],[f,x,m],[u,x,m]],[[u,p,g],[f,p,g],[f,x,g],[u,x,g]],[[u,p,m],[f,p,m],[f,x,m],[u,x,m]],[[f,p,g],[f,p,m],[f,x,m],[f,x,g]],[[u,p,g],[u,p,m],[u,x,m],[u,x,g]]])o(y,_,v)},cabin:(u,f,p,x,g,m=[])=>{let[_,v,y,M]=u,w=[(v+y)/2,(f+p)/2,0],b=(C,H)=>{let N=(H-f)/(p-f);return[_+(v-_)*N+(M+(y-M)*N-_-(v-_)*N)*C,H,x+(g-x)*N]};for(let C of[1,-1])o([[_,f,x*C],[M,f,x*C],[y,p,g*C],[v,p,g*C]],0,w);o([[v,p,g],[y,p,g],[y,p,-g],[v,p,-g]],0,w),o([[_,f,x],[v,p,g],[v,p,-g],[_,f,-x]],0,w),o([[M,f,x],[y,p,g],[y,p,-g],[M,f,-x]],0,w);let S=.015,R=f+(p-f)*.06,A=p-(p-f)*.13,I=[.05,...m,.95];for(let C=1;C<I.length;C++){let N=[b(I[C-1]+(C>1?.014:0),R),b(I[C]-(C<I.length-1?.014:0),R),b(I[C]-(C<I.length-1?.014:0),A),b(I[C-1]+(C>1?.014:0),A)];for(let X of[1,-1])o(N.map(W=>[W[0],W[1],(W[2]+S)*X]),3,w)}for(let[C,H,N]of[[_,v,-S],[M,y,S]]){let X=P=>C+(H-C)*(P-f)/(p-f)+N,W=P=>(x+(g-x)*(P-f)/(p-f))*.9;o([[X(R),R,W(R)],[X(A),A,W(A)],[X(A),A,-W(A)],[X(R),R,-W(R)]],3,w)}},wheel:(u,f,p,x)=>{for(let g of[1,-1]){let m=p*g,_=[u,f,m-.3*g],v=(M,w)=>Array.from({length:x},(b,S)=>{let R=(S+.5)/x*6.28319;return[u+Math.cos(R)*M,f+Math.sin(R)*M,m+w*g]}),y=v(f,0);o(y,4,_),o(v(f*.6,.012),5,_);for(let M=0;M<x;M++){let w=y[M],b=y[(M+1)%x];w[1]+b[1]<f*1.3&&o([w,b,[b[0],b[1],b[2]-.2*g],[w[0],w[1],w[2]-.2*g]],4,[u,f,m])}}},face:o});let d=new tn;return d.setAttribute("position",new he(t,3)),d.setAttribute("normal",new he(e,3)),d.setAttribute("part",new he(n,1)),d}function $w(i,t){let{L:e,W:n,wheels:[s,r],r:o=.33,belt:a,hood:c,deck:l,nose:h=.62,tail:d=.7,base:u=.2,cab:f,roof:p,w1:x=.62,posts:g,bed:m,rails:_}=i,v=-e/2,y=e/2,M=n/2;return wh(({hull:w,box:b,cabin:S,wheel:R})=>{let A=a*.72;if(m){w([[m[1],u,A,a,M,M-.04],[f[3],u,A,a-.02,M,M-.05],[y-.35,u,A*.95,c,M,M-.1],[y-.02,u+.08,A*.85,c-.1,M*.94,M*.84]]),b(v+.04,m[1],u+.08,.72,-M*.96,M*.96);for(let C of[1,-1])b(v+.04,m[1],.72,a,C>0?M-.13:-M,C>0?M:-M+.13);b(v+.04,v+.16,.72,a,-M,M),b(v+.16,m[1],.72,.735,-M+.13,M-.13,6)}else w([[v+.02,u+.1,A*.95,Math.min(l,a)-.06,M*.93,M*.84],[v+.3,u,A,l,M,M-.1],[f[0]+.1,u,A,a,M,M-.07],[f[3],u,A,a-.01,M,M-.07],[y-.4,u,A*.95,c,M*.99,M-.12],[y-.02,u+.08,A*.8,h,M*.9,M*.78]]);S(f,a-.02,p,M-.07,x,g),R(s,o,M+.005,t?12:6),R(r,o,M+.005,t?12:6);let I=h-.06;for(let C of[1,-1]){let H=C*M*.68;b(y-.1,y+.005,I-.08,I+.07,H-.2,H+.2,1),b(v-.005,v+.1,d-(m||i.tall?.2:.08),d+.08,H-.12+C*.08,H+.12+C*.08,2)}if(t){b(y-.06,y+.02,u+.06,u+.3,-M*.6,M*.6,6),b(v-.02,v+.06,u+.06,u+.24,-M*.7,M*.7,6),b(v-.012,v+.02,d-.16,d-.02,-.17,.17,5);for(let C of[1,-1]){let H=C*(M+.08);b(f[3]-.5,f[3]-.32,a+.02,a+.17,H-.09,H+.09,0),b(s+.4,r-.42,u-.03,u+.06,C*M*.97-.03,C*M*.97+.03,6),_&&b(f[1]+.1,f[2]-.15,p+.01,p+.07,C*(x-.06)-.025,C*(x-.06)+.025,6)}}})}var Eh=[[.3,{L:4.5,W:1.84,wheels:[-1.33,1.35],r:.36,belt:1.05,hood:.98,deck:1.03,nose:.8,tail:.95,base:.26,cab:[-2.12,-1.75,.3,1.02],roof:1.66,w1:.64,posts:[.24,.6],rails:1,tall:1}],[.2,{L:4.6,W:1.8,wheels:[-1.36,1.4],belt:.93,hood:.86,deck:.96,nose:.68,tail:.78,cab:[-1.72,-.95,.3,1.12],roof:1.44,w1:.58,posts:[.5]}],[.17,{L:4.85,W:1.94,wheels:[-1.55,1.55],r:.39,belt:1.12,hood:1.08,nose:.92,tail:1,base:.34,cab:[-.82,-.72,.52,1.08],roof:1.8,w1:.7,posts:[.46],bed:[-2.4,-.82]}],[.1,{L:4.7,W:1.84,wheels:[-1.38,1.42],r:.35,belt:.99,hood:.92,deck:.98,nose:.74,tail:.9,base:.25,cab:[-2.22,-1.8,.3,1.08],roof:1.58,w1:.62,posts:[.27,.62],rails:1,tall:1}],[.09,{L:4.85,W:1.96,wheels:[-1.48,1.48],r:.39,belt:1.14,hood:1.1,deck:1.12,nose:.92,tail:1.05,base:.3,cab:[-2.36,-2.14,.4,.98],roof:1.84,w1:.72,posts:[.28,.62],rails:1,tall:1}],[.08,{L:4.05,W:1.74,wheels:[-1.24,1.28],r:.32,belt:.95,hood:.88,deck:.95,nose:.68,tail:.85,cab:[-1.92,-1.45,.2,1.05],roof:1.48,w1:.58,posts:[.3,.58],tall:1}],[.06,{L:4.85,W:1.96,wheels:[-1.5,1.52],r:.35,belt:1.02,hood:.95,deck:1,nose:.76,tail:1,base:.22,cab:[-2.36,-2.16,.72,1.6],roof:1.76,w1:.72,posts:[.32,.64],tall:1}]],a0=Eh.map(([,i])=>({length:i.L})),Th=i=>Eh.map(([,t])=>$w(t,i)),l0=()=>Eh.map(([,{L:i,W:t,belt:e,roof:n,cab:s,w1:r,bed:o,base:a=.2}])=>wh(({box:c,face:l})=>{let h=t/2,[d,u,f,p]=s,x=[(u+f)/2,e,0],g=h-.07;c(-i/2,i/2,a,o?e-.1:e,-h,h);for(let m of[1,-1])l([[d,e,g*m],[p,e,g*m],[f,n,r*m],[u,n,r*m]],3,x);l([[d,e,g],[u,n,r],[u,n,-r],[d,e,-g]],3,x),l([[p,e,g],[f,n,r],[f,n,-r],[p,e,-g]],3,x),l([[u,n,r],[f,n,r],[f,n,-r],[u,n,-r]],0,x)})),r0=[["#eceded",.24],["#16181a",.2],["#6f7579",.19],["#b4b9bc",.12],["#2c4766",.09],["#7e2723",.07],["#3f4a44",.04],["#8a8172",.03],["#40566b",.02]],o0=(i,t)=>{let e=Math.random()*i.reduce((n,s)=>n+t(s),0);return Math.max(0,i.findIndex(n=>(e-=t(n))<0))};function c0(){let i=new At(r0[o0(r0,t=>t[1])][0]);return i.body=o0(Eh,t=>t[0]),i}var h0=()=>wh(({box:i,hull:t,cabin:e,wheel:n})=>{i(-3.55,1.45,.75,3.35,-1.2,1.2),i(-3.5,3.3,.5,.75,-.9,.9,6),t([[1.6,.5,1.1,1.5,1.08,1.04],[3.2,.5,1.1,1.45,1.08,1.02],[3.55,.55,1,1.3,1.02,.94]]),e([1.6,1.62,2.75,3.25],1.45,2.45,1.03,.95),n(-2.1,.45,1.1,12),n(2.5,.45,1.1,12);for(let s of[1,-1])i(3.48,3.57,.8,1.05,s*.8-.18,s*.8+.18,1),i(-3.57,-3.48,.6,.85,s*1.02-.1,s*1.02+.1,2)}),u0=()=>wh(({box:i,wheel:t})=>{i(-6,6,.35,3.05,-1.27,1.27);for(let e=0;e<7;e++)i(-5.6+e*1.5,-4.22+e*1.5,1.35,2.5,-1.285,1.285,3);i(5.9,6.03,1.05,2.75,-1.15,1.15,3),i(-5.2,-2.6,3.05,3.3,-.8,.8,6),t(-3.4,.48,1.28,14),t(3.3,.48,1.28,14);for(let e of[1,-1])i(5.95,6.04,.6,.85,e*.95-.2,e*.95+.2,1),i(-6.04,-5.95,.75,1.1,e*1.05-.12,e*1.05+.12,2)});function Ah(i){let t=new ue({roughness:.38,metalness:.15}),e={value:0};return t.onBeforeCompile=n=>{n.uniforms.uN=i||e,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute float part,stop; varying float vG,vB; varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vG=part;vB=stop;vO=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying float vG,vB; varying vec3 vO; uniform float uN;`).replace("#include <color_fragment>",`#include <color_fragment>
int g=int(vG+.5); if(g>0){ diffuseColor.rgb=g==1?vec3(.8,.82,.84):g==2?vec3(.34,.012,.01):g==3?vec3(.022,.03,.036):g==4?vec3(.012):g==5?vec3(.42,.43,.45):vec3(.025,.027,.029); }
if(g==0||g==3){ vec3 V=normalize(cameraPosition-vO),N=normalize(cross(dFdx(vO),dFdy(vO))); if(dot(N,V)<0.)N=-N; vec3 R=reflect(-V,N); float f=(g==3?.16:.03)+.6*pow(1.-max(dot(N,V),0.),4.); diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.17,.17,.16),vec3(.5,.6,.68),smoothstep(-.1,.35,R.y)),f); }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
if(g>3)roughnessFactor=.85;`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
if(g>3&&g!=5)metalnessFactor=0.;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
if(g==1) totalEmissiveRadiance+=vec3(2.4,2.,1.35)*uN;
if(g==2) totalEmissiveRadiance+=vec3(1.6,.06,.04)*(uN*.55+vB*.9);`)},t}var Rh=class{constructor(t,e){this.sim=t,this.corners=new Map;for(let n of t.net.edges.values()){let s=n.connector||n.signal?void 0:e.get(n.base*2+(n.reversed?0:1));if(s===void 0)continue;let r={duration:1,green:[]};n.signal={node:n.to,offset:0,yellow:0,cycle:1,phases:[r]},this.corners.has(n.to)||this.corners.set(n.to,{next:0,signs:[]}),this.corners.get(n.to).signs.push({e:n,all:s,phase:r,wait:new Map,ok:new Set})}}step(t){let{sim:e}=this;for(let n of this.corners.values()){let s=[];for(let r of n.signs){let o=[];for(let a of e.lanes.get(r.e.id)){let c=a[0];c&&c.idx<c.route.length-1&&r.e.length-c.s<15&&o.push(c)}for(let a of r.wait.keys())o.some(c=>c.id===a)||(r.wait.delete(a),r.ok.delete(a));for(let a of o){if(r.ok.has(a.id))continue;let c=r.e.length-a.s<4&&a.v<.5,l=c?(r.wait.get(a.id)||0)+t:0;r.wait.set(a.id,l),l>=1&&s.push({s:r,c:a,w:l})}r.first=o}s.sort((r,o)=>o.w-r.w);for(let{s:r,c:o}of s){if(r.all){if(e.t<n.next)continue;n.next=e.t+1.7}r.ok.add(o.id)}for(let r of n.signs)r.phase.green=r.first.length&&r.first.every(o=>r.ok.has(o.id))?[r.e.id]:[]}}};var Gs=.2,ef=0,qw=["car","bus","truck"],Yw=new At("#e9ebea"),Zw=.44704,Da={length:36,min:40,edge:15,cones:800},ps=class i{constructor(t,e,n){this.net=e,this.max=n,this.info=new Map,this.scale=1,this.due=0,this.nextId=1,this.night={value:0},this.gates=new Sh(t);let s=(o,a)=>{let c=new Pn(o,this.material(),a);return c.frustumCulled=!1,c.castShadow=!0,c.count=0,c.stop=new Li(new Float32Array(a),1),o.setAttribute("stop",c.stop),t.add(c),c};this.bodies=Th(!0).map(o=>s(o,n)),this.mesh=this.bodies[0],this.trucks=s(h0(),Math.max(50,Math.ceil(n*ef*2))),this.buses=s(u0(),200),this.pose=new Map,this.ground=null,this.live={blocks:[],limits:new Map};let r=new rs(.24,.72,10).translate(0,.36,0);this.cones=new Pn(r,new ue({color:"#ff5a14",roughness:.6,emissive:"#5a1400"}),Da.cones),this.cones.frustumCulled=!1,this.cones.castShadow=!0,this.cones.count=0,t.add(this.cones),this.m=new ne,this.q=new Ie,this.v=new F,this.s=new F,this.up=new F(0,1,0)}rules({lights:t,stopArcs:e}){this.lights=t,this.stopAt=new Map(e)}get clock(){return this.sim?.t??0}static paint(){return c0()}static truckPaint(){return new At(["#f4f2ea","#f4f2ea","#e9ebea","#c5cacc","#8d2f2b","#2f4f73"][Math.random()*6|0])}material(){return Ah(this.night)}get cars(){return this.sim?[...this.sim.byId.values()]:[]}setFlows(t,e,n,s){this.g=t,this.res=s,this.flows=[t,e,n,s];let r=hh(t,{...this.net,signals:this.lights??this.net.signals},this.both,s.v);this.timetable&&(r=n0(r,this.timetable.stats.wrongWayEdges??[]));let o=this.sim;this.sim=new La(new gr(r),Gs),this.was=this.is=null,this.transit=this.timetable&&new Mh(this.timetable,this.sim.net,{gates:this.net.zones.slice(0,this.net.gates)}),this.plans=new Map;for(let a of this.sim.net.edges.values())a.signal&&this.plans.set(a.to,a.signal);if(this.signs=new Rh(this.sim,this.stopAt??new Map),this.routes=new ch(t,e,n,s,this.sim.net),this.applyLive(),o){this.edit=this.sim.carryOver(o);for(let a of this.info.keys())this.sim.byId.has(a)||this.info.delete(a)}else this.due=0,this.info.clear(),this.hour!==void 0&&this.sim.setClock(this.hour*3600);this.serve(),this.gates.build(this),this.setLevel(this.level??1,!0)}useTimetable(t){this.timetable=t,this.flows&&this.setFlows(...this.flows)}setHour(t,e){this.hour=t;let n=this.sim,s=e!==this.day;if(this.day=e,!n)return;(Math.abs(((t*3600-n.clock)%ve+ve*1.5)%ve-ve/2)>900||s)&&(n.setClock(t*3600),this.serve())}serve(){this.transit&&this.transit.serve(this.sim,this.day??"weekday",ve+7200)}applyLive(){let{sim:t,live:e}=this;if(t){for(let n of[...t.work.keys()])t.unblock(n);for(let n of e.blocks){let s=uh(t.net,n.base,n.forward);!s||n.lane>=s.lanes-1||t.block(s.id,n.lane,xr(s,n.S0),xr(s,n.S1))}for(let n of t.net.edges.values())n.connector||t.setSpeed(n.id,e.limits.has(n.base)?e.limits.get(n.base)*Zw:void 0)}}blocked(t,e){return this.live.blocks.filter(n=>n.base===t&&n.forward===e).length}canBlock(t,e){let n=this.sim&&uh(this.sim.net,t,e);return!!n&&n.length>=Da.min&&this.blocked(t,e)<n.lanes-1}blockLane(t,e,n){if(!this.canBlock(t,e))return!1;let s=uh(this.sim.net,t,e),r=this.live.blocks.filter(l=>l.base===t&&l.forward===e),o=0;for(;r.some(l=>l.lane===o);)o++;let a,c;if(r.length)({S0:a,S1:c}=r[0]);else{let l=Math.min(Da.length,s.length*.5),h=Math.min(s.length-l/2-2,Math.max(Da.edge+l/2,n==null?s.length/2:xr(s,n)));a=qd(s,h-l/2),c=qd(s,h+l/2)}return this.live.blocks.push({base:t,forward:e,lane:o,S0:a,S1:c}),this.applyLive(),!0}clearBlocks(t){this.live.blocks=this.live.blocks.filter(e=>e.base!==t),this.applyLive()}setLimit(t,e){e?this.live.limits.set(t,e):this.live.limits.delete(t),this.applyLive()}setLevel(t){this.level=t;let{g:e,res:n,sim:s}=this;if(!e)return;let r=0;for(let a=0;a<e.m;a++){let c=n.v[a]*t;r+=c*kd(e,a,c)/3600}this.modelled=Math.round(r),this.want=Math.min(this.max,this.modelled);let o=this.want*3;for(;s.count<this.want&&o-- >0;)this.spawn(!0);for(let a of s.byId.keys()){if(s.count<=this.want)break;this.drop(a)}}spawn(t){let e=this.routes.route(Math.random);if(!e||!e.length)return;let n=t?this.routes.startOn(e,Math.random):0,s=this.sim.net.edge(e[n]),r=this.nextId++,o=ef&&Math.random()<ef?"truck":"car";this.sim.place(r,e,n,t?Math.random()*s.length:0,s.speed*.5,void 0,.85+Math.random()*.3,o)&&this.info.set(r,{color:o==="truck"?i.truckPaint():i.paint(),kind:o})}drop(t){this.sim.remove(t),this.info.delete(t)}join(t,e,n){let s=this.sim.net.edges.get(t);if(!s)return!1;e=Math.min(s.length,Math.max(0,e-s.trimStart));let r=[t];for(let a of this.sim.byId.values()){let c=a.route.findIndex((l,h)=>h>=a.idx&&l.id===t);if(c>=0){r=a.route.slice(c).map(l=>l.id);break}}let o=this.nextId++;return this.sim.place(o,r,0,e,1.5,0)?(this.info.set(o,{color:n,kind:"car"}),!0):!1}takeNear(t,e,n){for(let s of this.sim.lanes.get(t)||[])for(let r of s){let o=this.info.get(r.id);if(o&&o.kind==="car"&&Math.abs(r.s-e)<n)return this.drop(r.id),o.color}return null}green(t,e){let n=this.sim?.net.edges.get(t);return!n?.signal||n.to!==e||Ia(n.signal,t,this.sim.t)!=="red"}signal(t,e){let n=this.sim?.net.edges.get(t);return!n?.signal||n.to!==e?2:{red:0,yellow:1,green:2}[Ia(n.signal,t,this.sim.t)]}crossing(t,e){let n=this.plans?.get(t);if(!n)return!1;let s=((this.sim.t-n.offset)%n.cycle+n.cycle)%n.cycle;for(let r of n.phases){if(s<r.duration)return s<r.duration*.6&&r.green.length>0&&r.green.every(o=>Math.abs(Math.sin(this.sim.net.edge(o).headingOut+e))<.7071);s-=r.duration}return!1}step(t){let e=this.sim;if(e){for(this.due+=Math.min(t,.1);this.due>=Gs;)this.due<Gs*2&&(this.was=this.snap()),this.signs.step(Gs),e.step(),this.due-=Gs,this.is=null;for(let n of e.finished)this.info.delete(n.id);e.finished.length=0;for(let n of e.byId.values())n.stuck>75&&n.kind!=="bus"&&this.drop(n.id);for(let n=0;n<12&&e.count<this.want;n++)this.spawn(n>8)}}snap(){let{sim:t}=this,e=t.frame(0),n=new Map,s=e.length/vr,r=new Float32Array(s),o=new Float32Array(s),a=new Float32Array(s);for(let c=0,l=0;c<e.length;c+=vr,l++){let h=t.byId.get(e[c]);n.set(e[c],c),r[l]=h.v,this.deck(h.route[h.idx],h.s,l,o,a)}return{f:e,row:n,v:r,road:o,rise:a,kinds:t.kinds(),t:t.t}}deck(t,e,n,s,r){let o=(l,h)=>{let d=this.net.edges[l.base],u=Math.min(d.L,Math.max(0,l.reversed?l.fullLength-l.trimStart-h:l.trimStart+h));return this.height(d,u)+(d.hwy?.46:.37)};if(t.connector){let{from:l,to:h}=t.connector,d=o(l,l.length),u=o(h,0),f=Math.min(1,e/(t.length||1));s[n]=d+(u-d)*f,r[n]=(u-d)/Math.max(4,t.length);return}let a=Math.max(0,e-3),c=Math.min(t.length,e+3);s[n]=o(t,e),r[n]=(o(t,c)-o(t,a))/Math.max(.5,c-a)}draw(t){let{sim:e,net:n,m:s,q:r,v:o,s:a,up:c}=this;if(!e)return;let l=this.scale=1,h=this.is??=this.snap(),d=this.was,u=d&&Math.abs(h.t-d.t-Gs)<.01?Math.min(1,this.due/Gs):1,f=h.f,p=d?.f,x=h.kinds,g=[...this.bodies,this.buses,this.trucks],m=new Array(g.length).fill(0),_=this.bodies.length,v=h.t+this.due,y=Math.min(1,Math.max(0,v-(this.drawnAt??v))),M=1-Math.exp(-y*9),w=1-Math.exp(-y*6);this.drawnAt=v;let b=this.e??=new vi(0,0,0,"YXZ");if(this.pose.size>f.length/vr*2+200)for(let A of this.pose.keys())h.row.has(A)||this.pose.delete(A);for(let A of g)A.material=this.mesh.material;for(let A=0,I=0;A<f.length;A+=vr,I++){let C=x[I],H=f[A],N=this.info.get(H);if(!N&&C!==1)continue;let X=C===1?_:C===2?_+1:N.color?.body??1,W=g[X],P=m[X];if(P>=W.instanceMatrix.count)continue;let q=f[A+1],G=f[A+2],$=f[A+3],Z=h.road[I],U=u<1?d.row.get(H):void 0;if(U!==void 0&&Math.hypot(p[U+1]-q,p[U+2]-G)<12){q=p[U+1]+(q-p[U+1])*u,G=p[U+2]+(G-p[U+2])*u;let ht=d.road[U/vr];Z=ht+(Z-ht)*u,$-=Math.atan2(Math.sin($-p[U+3]),Math.cos($-p[U+3]))*(1-u)}let nt=this.pose.get(H),B=!nt;B&&this.pose.set(H,nt={h:$,y:null,tilt:0,v:h.v[I],stop:0}),nt.h+=Math.atan2(Math.sin($-nt.h),Math.cos($-nt.h))*(B||y===0?0:M),$=nt.h;let et=C===1||C===2?Vi[qw[C]].length:a0[X].length,rt=Math.cos($),at=-Math.sin($),[D,J]=this.lie(Z,h.rise[I],n.edges[f[A+4]].hwy,q,G,rt,at,et);if(nt.y===null||Math.abs(D-nt.y)>4?(nt.y=D,nt.tilt=J):(nt.y+=(D-nt.y)*w,nt.tilt+=(J-nt.tilt)*w),y>0){let ht=(nt.v-h.v[I])/Gs;nt.t!==h.t&&(nt.braking=h.v[I]<.4||ht>.5,nt.v=h.v[I],nt.t=h.t),nt.stop+=((nt.braking?1:0)-nt.stop)*M}o.set(q-rt*et/2,nt.y,G-at*et/2),r.setFromEuler(b.set(0,$,nt.tilt)),a.set(l,l,l),s.compose(o,r,a),W.setMatrixAt(P,s),W.setColorAt(P,N?.color||Yw),W.stop.array[P]=nt.stop,m[X]=P+1}g.forEach((A,I)=>{A.count=m[I],A.instanceMatrix.needsUpdate=!0,A.stop.needsUpdate=!0,A.instanceColor&&(A.instanceColor.needsUpdate=!0)});let S=0;a.set(l,l,l);let R=e.work.size?e.marks():null;if(R)for(let A=0;A<R.length&&S<Da.cones;A+=Qg)o.set(R[A],this.height(n.edges[R[A+3]],R[A+4])+.24,R[A+1]),r.setFromAxisAngle(c,R[A+2]),s.compose(o,r,a),this.cones.setMatrixAt(S++,s);(S||this.cones.count)&&(this.cones.count=S,this.cones.instanceMatrix.needsUpdate=!0),this.gates.update(this)}lie(t,e,n,s,r,o,a,c){let l=s-o*c/2,h=r-a*c/2,d=c*.3,u=f=>Math.max(-.2,Math.min(.2,f));if(this.ground&&!n&&Math.abs(this.ground(l,h)-t)<1.4){let f=this.ground(l+o*d,h+a*d),p=this.ground(l-o*d,h-a*d);return[(f+p)/2,u(Math.atan2(f-p,d*2))]}return[t,u(Math.atan(e))]}height(t,e){let n=Math.min(t.P.length-2,e/t.L*(t.P.length-1)|0);for(;n>0&&t.S[n]>e;)n--;for(;n<t.P.length-2&&t.S[n+1]<e;)n++;let s=Math.min(1,Math.max(0,(e-t.S[n])/(t.S[n+1]-t.S[n]||1)));return t.y[n]+(t.y[n+1]-t.y[n])*s}};function f0(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new tn;c.morphTargetsRelative=a;let l=0;for(let h=0;h<i.length;++h){let d=i[h],u=0,f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(d.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(e){let h=0,d=[];for(let u=0;u<i.length;++u){let f=i[u].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+h);h+=i[u].attributes.position.count}c.setIndex(d)}for(let h in r){let d=d0(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,d)}for(let h in o){let d=o[h][0].length;if(d!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][u]);let p=d0(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}}return c}function d0(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Je(o,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let d=c/e;for(let u=0,f=h.count;u<f;u++)for(let p=0;p<e;p++){let x=h.getComponent(u,p);a.setComponent(u+d,p,x)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function p0(i,t){let e=Uint8Array.from(atob(i.data),u=>u.charCodeAt(0)),n=new Uint16Array(e.buffer,e.byteOffset,e.byteLength/2),s=i.fields.length,r=u=>i.fields.indexOf(u),[o,a,c,l,h]=["home","work","am","pm","mode"].map(r),d=[];for(let u=0;u<n.length;u+=s)d.push({home:t[n[u+o]],work:t[n[u+a]],am:n[u+c]*i.unit,pm:n[u+l]*i.unit,mode:i.modes[n[u+h]]});return d}function m0(i,t){let e=[...t],n=new Map(i.spec.nodes.map(o=>[o.id,o])),s=new Map,r=(o,a)=>(a?i.out:i.into).get(o)?.some(c=>!c.connector&&!c.busOnly)??!1;return(o,a)=>{if(r(o,a)||!e.includes(o))return o;let c=`${o}:${a}`,l=n.get(o);return s.has(c)||s.set(c,e.filter(h=>r(h,a)).reduce((h,d)=>h===o||Math.hypot(n.get(d).x-l.x,n.get(d).z-l.z)<Math.hypot(n.get(h).x-l.x,n.get(h).z-l.z)?d:h,o)),s.get(c)}}var g0={strip:2.2,disc:2},Kw=/Ramp|Bridge|Route 77/,Jw=i=>i.cls!=="Interstate"&&!Kw.test(i.n??"");function x0(i,t,e){let n=0;for(;n<i.length-2&&Math.hypot(i[n+1][0]-i[n][0],i[n+1][1]-i[n][1])<t;)t-=Math.hypot(i[n+1][0]-i[n][0],i[n+1][1]-i[n][1]),n++;let[s,r]=i[n],[o,a]=i[n+1],c=Math.hypot(o-s,a-r)||1,l=Math.min(1,t/c);return[s+(o-s)*l-(a-r)/c*e,r+(a-r)*l+(o-s)/c*e]}function jw(i,t,e,n){let s=[x0(i,t,n)],r=0;for(let o=1;o<i.length-1;o++){if(r+=Math.hypot(i[o][0]-i[o-1][0],i[o][1]-i[o-1][1]),r<=t||r>=e)continue;let[a,c]=i[o-1],[l,h]=i[o],[d,u]=i[o+1],f=Math.hypot(l-a,h-c)||1,p=Math.hypot(d-l,u-h)||1,x=-((h-c)/f+(u-h)/p),g=(l-a)/f+(d-l)/p,m=Math.hypot(x,g)||1;s.push([l+x/m*n,h+g/m*n])}return s.push(x0(i,e,n)),s}var _0=i=>i.reduce((t,e,n)=>n?t+Math.hypot(e[0]-i[n-1][0],e[1]-i[n-1][1]):0,0);function v0(i,t,e=[]){let n=new Uint16Array(i.length),s=new Float64Array(i.length);for(let d of t)for(let u of[d.a,d.b])n[u]++,s[u]=Math.max(s[u],d.w);let r=new Set(e),o=[],a=[],c=new Map,l=(d,u,f,p,x={})=>a.push({id:a.length,from:d,to:u,kind:f,length:_0(p),points:p,...x});t.forEach((d,u)=>{if(!Jw(d)||d.a===d.b)return;let f=d.w/2+g0.strip/2,p=_0(d.P),x=b=>n[b]>1?Math.sqrt(Math.max(0,(s[b]/2+g0.disc)**2-f**2)):0,g=x(d.a),m=x(d.b);if(g+m>p*.9){let b=p*.9/(g+m);g*=b,m*=b}let _={};for(let[b,S]of[["R",f],["L",-f]]){let R=jw(d.P,g,p-m,S);_[`a${b}`]=o.push(R[0])-1,_[`b${b}`]=o.push(R[R.length-1])-1,l(_[`a${b}`],_[`b${b}`],"side",R,{street:u})}let[v,y]=[d.P[0],d.P[1]],[M,w]=[d.P[d.P.length-1],d.P[d.P.length-2]];(c.get(d.a)??c.set(d.a,[]).get(d.a)).push({right:_.aR,left:_.aL,angle:Math.atan2(y[1]-v[1],y[0]-v[0])}),(c.get(d.b)??c.set(d.b,[]).get(d.b)).push({right:_.bL,left:_.bR,angle:Math.atan2(w[1]-M[1],w[0]-M[0])})});for(let[d,u]of c){if(u.sort((f,p)=>f.angle-p.angle),u.length===1){let[f]=u;l(f.right,f.left,"crossing",[o[f.right],o[f.left]],{node:d});continue}u.forEach((f,p)=>{let x=u[(p+1)%u.length];l(f.right,x.left,"corner",[o[f.right],o[x.left]],{node:d}),u.length>=3&&l(f.right,f.left,"crossing",[o[f.right],o[f.left]],{node:d,...r.has(d)?{signal:!0}:{}})})}let h=o.map(()=>[]);for(let d of a)h[d.from].push(d.id),h[d.to].push(d.id);return{points:o,links:a,out:h}}function y0(i,t,e){let n=new Float64Array(i.points.length).fill(1/0),s=new Int32Array(i.points.length).fill(-1),r=new Uint8Array(i.points.length),o=[[0,t]];n[t]=0;let a=(h,d)=>{o.push([h,d]);for(let u=o.length-1;u>0;){let f=u-1>>1;if(o[f][0]<=o[u][0])break;[o[u],o[f]]=[o[f],o[u]],u=f}},c=()=>{let h=o[0],d=o.pop();if(o.length){o[0]=d;for(let u=0;;){let f=2*u+1,p=f+1,x=u;if(f<o.length&&o[f][0]<o[x][0]&&(x=f),p<o.length&&o[p][0]<o[x][0]&&(x=p),x===u)break;[o[u],o[x]]=[o[x],o[u]],u=x}}return h};for(;o.length;){let[h,d]=c();if(!r[d]){if(r[d]=1,d===e)break;for(let u of i.out[d]){let f=i.links[u],p=f.from===d?f.to:f.from;h+f.length<n[p]&&(n[p]=h+f.length,s[p]=u,a(n[p],p))}}}if(!r[e])return;let l=[];for(let h=e;h!==t;){let d=i.links[s[h]];l.push(d.id),h=d.from===h?d.to:d.from}return l.reverse()}var Ne={extra:.38,midday:.5,near:400,walkReach:800,walkSpeed:1.3,lunch:[41400,48600],lunchStay:[1800,3600],errandStay:[600,1800],shopHours:[32400,72e3],byCar:.33,byFoot:.17,schoolWalk:1600,early:[300,1200],late:[0,900],dropOff:[30,90],lunchKinds:["food","cafe"],errandKinds:["grocery","shop","food","cafe","drink"],parkWalk:[60,400],parkSpots:6};function b0(i,t,e,n,s,r=7,o=[]){let a=r>>>0,c=()=>{a=a+1831565813|0;let U=Math.imul(a^a>>>15,1|a);return U=U+Math.imul(U^U>>>7,61|U)^U,((U^U>>>14)>>>0)/4294967296},l=([U,nt])=>U+(nt-U)*c(),h=new Set(s),d=new fs(e),u=m0(e,h),f=new Map(e.spec.nodes.map(U=>[U.id,[U.x,U.z]])),p=(U,nt)=>Math.hypot(U[0]-nt[0],U[1]-nt[1]),x=(U,nt)=>nt.reduce((B,et,rt)=>p(U,et)<p(U,nt[B])?rt:B,0),g=[...f.keys()].filter(U=>[e.out.get(U),e.into.get(U)].every(nt=>nt?.some(B=>!B.connector&&!B.busOnly&&B.speed<Ue.mergeSpeed))),m=g.map(U=>f.get(U)),_=U=>({node:g[x(U,m)],point:x(U,n.points)}),v=t.places.map(U=>_([U.x,U.z])),y=new Map,M=U=>y.get(U)??y.set(U,x(f.get(U),n.points)).get(U),w=[],b=[],S=0,R=(U,nt)=>{let B=U===nt?void 0:d.path(u(U,!0),u(nt,!1));return B?.length?{route:B,time:B.reduce((et,rt)=>et+d.cost(e.edge(rt)),0)}:void 0},A=(U,nt,B,et,rt,at=0,D=!1)=>{if(U===nt)return;let J=R(U,nt);if(!J){S++;return}let{route:ht,time:Q}=J,dt=e.edge(ht.at(-1));return w.push({kind:"car",route:ht,depart:D?B-Q:B,purpose:et,...rt===void 0?{}:{place:rt},...at?{stops:[{edge:dt.id,s:dt.length/2,dwell:at}]}:{}}),D?at:Q+at},I=new Map,C=(U,nt,B,et,rt,at=!1)=>{let D=`${U}>${nt}`;I.has(D)||I.set(D,U===nt?void 0:y0(n,U,nt));let J=I.get(D);if(!J?.length)return;let ht=J.reduce((dt,Ot)=>dt+n.links[Ot].length,0),Q=ht/Ne.walkSpeed;return b.push({depart:at?B-Q:B,links:J,length:ht,purpose:et,...rt===void 0?{}:{place:rt}}),at?0:Q},H=new Map,N=(U,nt)=>{let B=`${U}:${nt.join()}`,et=H.get(B);if(!et){let at=f.get(U);et=t.places.flatMap((D,J)=>{let ht=p(at,[D.x,D.z]);return nt.includes(D.kind)&&ht<=Ne.walkReach?[{place:J,w:Math.exp(-ht/Ne.near)}]:[]}),H.set(B,et)}let rt=c()*et.reduce((at,D)=>at+D.w,0);return et.find(at=>(rt-=at.w)<0)?.place},X=new Map,W=U=>{let nt=X.get(U);if(!nt){let B=f.get(U),[et,rt]=Ne.parkWalk,at=n.points.flatMap((D,J)=>p(B,D)>=et&&p(B,D)<=rt?[J]:[]);nt=at.length?Array.from({length:Ne.parkSpots},()=>at[Math.floor(c()*at.length)]):[],X.set(U,nt)}return nt.length?nt[Math.floor(c()*nt.length)]:void 0},P=new Map,q=U=>(P.has(U)||P.set(U,o.length?x(o[x(f.get(U),o)],n.points):void 0),P.get(U)),G=Ne.extra*Ne.midday/2,$=Ne.extra*(1-Ne.midday);for(let U of i){if(U.mode==="home")continue;let nt=!h.has(U.work),B=!h.has(U.home);if(nt&&c()<G){let D=N(U.work,Ne.lunchKinds);if(D!==void 0){let J=l(Ne.lunch),ht=C(M(U.work),v[D].point,J,"lunch",D);ht!==void 0&&C(v[D].point,M(U.work),J+ht+l(Ne.lunchStay),"lunch",D)}}let et=U.pm>=Ne.shopHours[0]&&U.pm<Ne.shopHours[1],rt=nt&&et&&c()<$&&(U.mode==="drive"||U.mode==="walk"&&B)?N(U.work,Ne.errandKinds):void 0,at=rt===void 0?void 0:v[rt];if(U.mode==="drive"||U.mode==="passenger"){let D=U.mode==="drive"?A(U.home,U.work,U.am,"commute"):R(U.home,U.work)?.time,J=nt?W(U.work):void 0;J!==void 0&&(D!==void 0&&C(J,M(U.work),U.am+D,"commute"),C(M(U.work),J,U.pm,"commute",void 0,!0))}if(U.mode==="transit"){let D=R(U.home,U.work)?.time,J=B?q(U.home):void 0,ht=nt?q(U.work):void 0;J!==void 0&&(C(M(U.home),J,U.am,"commute"),D!==void 0&&C(J,M(U.home),U.pm+D,"commute")),ht!==void 0&&(D!==void 0&&C(ht,M(U.work),U.am+D,"commute"),C(M(U.work),ht,U.pm,"commute"))}if(U.mode==="drive"){let D=at&&A(U.work,at.node,U.pm,"errand",rt);!at||D===void 0?A(U.work,U.home,U.pm,"commute"):A(at.node,U.home,U.pm+D+l(Ne.errandStay),"errand",rt)}else if(U.mode==="walk"&&nt&&B){C(M(U.home),M(U.work),U.am,"commute");let D=at&&C(M(U.work),at.point,U.pm,"errand",rt);!at||D===void 0?C(M(U.work),M(U.home),U.pm,"commute"):C(at.point,M(U.home),U.pm+D+l(Ne.errandStay),"errand",rt)}}let Z=i.filter(U=>U.mode!=="home"&&!h.has(U.home)).map(U=>U.home);for(let U of t.schools){let nt=t.places[U.place],B=v[U.place],et=[nt.x,nt.z];for(let at=Math.round(U.students*Ne.byCar);at>0&&Z.length;at--){let D=Z[Math.floor(c()*Z.length)];for(let J of[U.start-l(Ne.early),U.end+l(Ne.late)]){let ht=A(D,B.node,J,"school",U.place,l(Ne.dropOff),!0);ht!==void 0&&A(B.node,D,J+ht,"school",U.place)}}let rt=Z.filter(at=>p(f.get(at),et)<=Ne.schoolWalk);for(let at=Math.round(U.students*Ne.byFoot);at>0&&rt.length;at--){let D=M(rt[Math.floor(c()*rt.length)]);C(D,B.point,U.start-l(Ne.early),"school",U.place,!0)!==void 0&&C(B.point,D,U.end+l(Ne.late),"school",U.place)}}return{cars:w,walks:b,unrouted:S}}var nf=["#2f4f73","#8d2f2b","#4f6a58","#c5cacc","#33393d","#b9a37c","#6b4f7a","#d9893a","#e9ebea","#1f2427"].map(i=>new At(i)),af=["#2b3a55","#23262b","#6f6350","#4a4f57","#8a8272","#39465e"],lf=["#1d1815","#3b2619","#6b4a2b","#a98652","#8d8b88","#5a2f1c"],cf=["#f0c9a8","#dba884","#b67d55","#8a5a3a","#5c3a26"],sf=0,Ph=1,w0=2,hf=3,E0=4,uf=5,df=6,Qw=1.45,Ua=(i,t,e)=>Math.floor((i*.754877+e)%1*t),rf=i=>i.map(t=>new At(t)),Ch=6e3,tE=60,eE=.5,nE=2600,of=i=>(i%ve+ve)%ve;function M0(i){let t=[],e=(s,r,o,a,c,l=0)=>{s=s.toNonIndexed().translate(o,a,c),s.deleteAttribute("uv");let h=s.attributes.position.count;s.setAttribute("part",new Je(new Float32Array(h).fill(r),1)),s.setAttribute("swing",new Je(new Float32Array(h).fill(l),1)),t.push(s)},n=(s,r,o,a=7,c=1)=>new Ni(s,r,o,i?4:a,c,i);e(n(.2,.155,.5,8).scale(.64,1,1.08),sf,0,1.17,0),e(new Kn(.2,i?4:8,i?1:3,0,6.2832,0,1.5708).scale(.64,.4,1.08),sf,0,1.42,0),e(n(.155,.15,.16,8).scale(.7,1,1.05),hf,0,.88,0),e(n(.05,.06,.1,6),Ph,0,1.52,0),e(new Kn(.105,i?5:9,i?4:7).scale(1,1.2,.88),Ph,.01,1.65,0),e(new Kn(.116,i?5:9,i?2:4,0,6.2832,0,1.6).scale(1,1.15,.92).rotateZ(.32),w0,-.008,1.665,0),e(n(.09,.11,.24,7).scale(.55,1,1),uf,-.075,1.56,0),e(new bi(.13,.36,.27),df,-.18,1.22,0);for(let s of[-1,1])e(n(.085,.055,.82,7,2),hf,0,.47,s*.088,s),e(new bi(.25,.08,.095),E0,.045,.04,s*.088,s),e(n(.055,.042,.52,6),sf,0,1.16,s*.245,-s*2),i||e(new Kn(.045,5,4),Ph,0,.87,s*.245,-s*2);return f0(t)}function S0(i){let t=i?new Is:new ue({roughness:.85});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,{pants:{value:rf(af)},hairs:{value:rf(lf)},skins:{value:rf(cf)}}),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
      attribute float part, swing; attribute vec4 look; attribute vec2 gait; uniform vec3 pants[${af.length}], hairs[${lf.length}], skins[${cf.length}];
      vec2 turn(vec2 v, float a) { float c = cos(a), s = sin(a); return vec2(v.x * c - v.y * s, v.x * s + v.y * c); }
      void pose(inout vec3 p, inout vec3 n) {
        if (swing == 0.) return; float side = sign(swing), beat = gait.x + side * 1.5708;
        if (abs(swing) < 1.5) {
          float knee = -max(0., cos(beat)) * .75 * gait.y;
          if (p.y < .46) { p.xy = turn(p.xy - vec2(0., .47), knee) + vec2(0., .47); n.xy = turn(n.xy, knee); }
          float hip = sin(beat) * .46 * gait.y; p.xy = turn(p.xy - vec2(0., .88), hip) + vec2(0., .88); n.xy = turn(n.xy, hip);
        } else { float arm = .06 + sin(beat) * .4 * gait.y; p.xy = turn(p.xy - vec2(0., 1.4), arm) + vec2(0., 1.4); n.xy = turn(n.xy, arm); }
      }`).replace(i?"none":"#include <beginnormal_vertex>",`#include <beginnormal_vertex>
        vec3 posed = position; pose(posed, objectNormal);`).replace("#include <begin_vertex>",`${i?"vec3 posed = position, unused = vec3(0.); pose(posed, unused);":""} vec3 transformed = posed; transformed.y += abs(cos(gait.x)) * .025 * gait.y;
        if ((part == ${uf}. && look.w < 1.) || (part == ${df}. && mod(look.w, 2.) < 1.)) transformed = vec3(0., 1.3, 0.);`).replace(i?"none":"#include <color_vertex>",`#include <color_vertex>
        if (part == ${Ph}.) vColor.rgb = skins[int(look.y)]; else if (part == ${w0}. || part == ${uf}.) vColor.rgb = hairs[int(look.z)];
        else if (part == ${hf}.) vColor.rgb = pants[int(look.x)]; else if (part == ${E0}.) vColor.rgb = vec3(.035); else if (part == ${df}.) vColor.rgb = pants[int(look.z)] * .7;`)},t}var Ih=class{constructor(t,e){this.T=e,this.active=[],this.walks=[],this.next=0,this.at=void 0;let n=M0(!1),s=r=>new Li(new Float32Array(Ch*r),r).setUsage(pd);this.look=s(4),this.gait=s(2),this.near=n,this.far=M0(!0);for(let r of[this.near,this.far])r.setAttribute("look",this.look),r.setAttribute("gait",this.gait);this.mesh=new Pn(n,S0(),Ch),this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,this.mesh.customDepthMaterial=S0(!0),this.mesh.setColorAt(0,nf[0]),this.mesh.count=0,t.add(this.mesh),this.m=new ne,this.q=new Ie,this.v=new F,this.size=new F(1,1,1),this.up=new F(0,1,0)}async plan(t,e){let[n,s]=await Promise.all(["population","places"].map(o=>fetch(`data/${o}.json`).then(a=>a.json())));this.w=v0(t.nodes.map(([o,a])=>[o/10,a/10]),t.edges,[...e.plans?.keys()??[]]);let r=b0(p0(n,t.zones),s,e.sim.net,this.w,t.zones.slice(0,t.gates),7,(e.transit?.where??[]).filter(([o])=>Number.isFinite(o)));this.walks=r.walks.map((o,a)=>({...o,depart:of(o.depart),shirt:nf[a%nf.length],look:[Ua(a,af.length,.1),Ua(a*3,cf.length,.3),Ua(a*5,lf.length,.5),Ua(a*7,4,.7)],tall:.92+Ua(a*11,16,.9)/100,lane:(a*.618034%1-.5)*1.4,start:this.startOf(o.links)})).sort((o,a)=>o.depart-a.depart),this.at=void 0}startOf(t){let e=this.w.links[t[0]],n=this.w.links[t[1]];return!n||e.to===n.from||e.to===n.to?e.from:e.to}place(t,e){let n={walk:t,i:0,s:0,from:t.start,gone:e};for(let s=e;n.i<t.links.length;n.i++){let r=this.w.links[t.links[n.i]];if(s<r.length)return n.s=s,n;s-=r.length,n.from=r.from===n.from?r.to:r.from}return null}sync(t){this.active=[],this.next=0;for(let e of this.walks){let n=of(t-e.depart)*Ne.walkSpeed;if(n<e.length){let s=this.place(e,n);s&&this.active.push(s)}}this.next=this.walks.findIndex(e=>e.depart>t),this.next<0&&(this.next=this.walks.length)}step(t,e){if(!this.walks.length||!e.sim)return;let n=e.sim.clock;if(this.at===void 0||Math.abs(of(n-this.at+ve/2)-ve/2)>tE)this.sync(n);else for(n<this.at&&(this.next=0);this.next<this.walks.length&&this.walks[this.next].depart<=n&&this.active.length<Ch;){let s=this.place(this.walks[this.next++],0);s&&this.active.push(s)}this.at=n,this.active=this.active.filter(s=>{s.still=!1;for(let r=t*Ne.walkSpeed;r>0;){let o=this.w.links[s.walk.links[s.i]];if(s.s===0&&o.signal&&!e.crossing(o.node,this.angle(o,s.from)))return s.still=!0,!0;let a=Math.min(r,o.length-s.s);if(s.s+=a,s.gone+=a,r-=a,s.s>=o.length-1e-6&&(s.from=o.from===s.from?o.to:o.from,s.i++,s.s=0,s.i>=s.walk.links.length))return!1}return!0})}angle(t,e){let[n,s]=t.from===e?[t.points[0],t.points.at(-1)]:[t.points.at(-1),t.points[0]];return Math.atan2(s[1]-n[1],s[0]-n[0])}spot(t){let e=this.w.links[t.walk.links[t.i]],n=e.from===t.from?e.points:[...e.points].reverse(),s=t.s;for(let r=1;r<n.length;r++){let o=n[r-1],a=n[r],c=Math.hypot(a[0]-o[0],a[1]-o[1]);if(s<=c||r===n.length-1){let l=c?Math.min(1,s/c):0,h=c?t.walk.lane/c:0;return[o[0]+(a[0]-o[0])*l-(a[1]-o[1])*h,o[1]+(a[1]-o[1])*l+(a[0]-o[0])*h,Math.atan2(a[1]-o[1],a[0]-o[0]),e.kind==="crossing"]}s-=c}}draw(t,e,n){let{mesh:s,m:r,q:o,v:a,size:c,up:l,T:h,look:d,gait:u}=this;if(n||t>nE||!/model/.test(e)){s.count=0;return}s.geometry=t>160?this.far:this.near;let f=0,p=Math.min(2.6,Math.max(1,t/220));for(let x of this.active){if(f>=Ch)break;let g=this.spot(x);if(!g)continue;let[m,_,v,y]=g;a.set(m,h.h(m,_)+(y?.38:eE),_),o.setFromAxisAngle(l,-v),c.setScalar(p*x.walk.tall),r.compose(a,o,c),s.setMatrixAt(f,r),s.setColorAt(f,x.walk.shirt),d.set(x.walk.look,f*4),u.setXY(f,x.gone/Qw*6.2832%6.2832,x.still?0:1),f++}s.count=f,s.instanceMatrix.needsUpdate=d.needsUpdate=u.needsUpdate=!0,s.instanceColor&&(s.instanceColor.needsUpdate=!0)}};function Lh(i,t,e,n){let s=[];for(let r=0;r<i.length;r++){let o=i[r],a=i[(r+1)%i.length],c=n(o[t],e),l=n(a[t],e);if(c&&s.push(o),c!==l){let h=(e-o[t])/(a[t]-o[t]);s.push([o[0]+(a[0]-o[0])*h,o[1]+(a[1]-o[1])*h])}}return s}var T0=(i,t)=>i>=t,A0=(i,t)=>i<=t;function yr(i,t,e,n,s,r=6){let o=t.map(u=>u[0]),a=t.map(u=>u[1]),c=Math.max(...o),l=Math.max(...a),h=s.x0,d=s.z0;for(let u=h+Math.floor((Math.min(...o)-h)/r)*r;u<c;u+=r){let f=Lh(Lh(t,0,u,T0),0,u+r,A0);if(f.length<3)continue;let p=1e9,x=-1e9;for(let g of f)p=Math.min(p,g[1]),x=Math.max(x,g[1]);for(let g=d+Math.floor((p-d)/r)*r;g<x;g+=r){let m=Lh(Lh(f,1,g,T0),1,g+r,A0);if(m.length<3)continue;let _=i.count;if(m.forEach(v=>i.v(v[0],s.h(v[0],v[1])+e,v[1],0,1,0,n)),m.length===4&&m.every(v=>(v[0]===u||v[0]===u+r)&&(v[1]===g||v[1]===g+r))){let v=m.map((y,M)=>[M,(y[0]>u?1:0)+(y[1]>g?2:0)]).sort((y,M)=>y[1]-M[1]).map(y=>_+y[0]);i.tri(v[0],v[2],v[1]),i.tri(v[1],v[2],v[3]);continue}Di.triangulateShape(m.map(v=>new Ut(v[0],v[1])),[]).forEach(([v,y,M])=>{let w=m[v],b=m[y],S=m[M];(b[0]-w[0])*(S[1]-w[1])-(b[1]-w[1])*(S[0]-w[0])>0?i.tri(_+v,_+M,_+y):i.tri(_+v,_+y,_+M)})}}}function Wi(i,t,e,n,s,r,o=0,a=0){let c=o,l=!0;for(let h=1;h<t.length;h++){let d=t[h-1],u=t[h],f=Math.hypot(u[0]-d[0],u[1]-d[1]);if(f<.01)continue;let p=(u[0]-d[0])/f,x=(u[1]-d[1])/f,g=(_,v)=>{let y=Math.max(1,Math.ceil((v-_)/5)),M=i.count;for(let w=0;w<=y;w++){let b=_+(v-_)*w/y;for(let S of[-1,1]){let R=d[0]+p*b-x*e/2*S,A=d[1]+x*b+p*e/2*S;i.v(R,r.h(R,A)+n,A,0,1,0,s)}if(w){let S=M+w*2;i.tri(S-2,S-1,S),i.tri(S-1,S+1,S)}}};if(!o){g(-e/2,f+e/2);continue}let m=0;for(;m<f;){let _=Math.min(f,m+c);l&&g(m,_),c-=_-m,m=_,c<=.001&&(l=!l,c=l?o:a)}}}function dn(i,t,e,n,s){let r=new F(...t),o=new F(...e),a=o.clone().sub(r).normalize(),c=(Math.abs(a.y)>.9?new F(1,0,0):new F(0,1,0)).cross(a).normalize(),l=a.clone().cross(c),h=i.count;for(let d=0;d<4;d++){let u=d*1.5708+.785,f=c.clone().multiplyScalar(Math.cos(u)).addScaledVector(l,Math.sin(u));for(let p of[r,o])i.v(p.x+f.x*n,p.y+f.y*n,p.z+f.z*n,f.x,f.y,f.z,s)}for(let d=0;d<4;d++){let u=h+d*2,f=h+(d+1)%4*2;i.tri(u,u+1,f+1),i.tri(u,f+1,f)}}var un=(i,t,e,n)=>{let s=t.map(r=>i.v(...r,...e,n));i.tri(s[0],s[1],s[2]),i.tri(s[0],s[2],s[3])};function Nh(i,t,e,n,s,r,o,a,c,l){let h=(d,u,f)=>[t-r*d*o/2+s*f*c/2,e+u*a/2,n+s*d*o/2+r*f*c/2];un(i,[h(-1,-1,1),h(1,-1,1),h(1,1,1),h(-1,1,1)],[s,0,r],l),un(i,[h(-1,-1,-1),h(1,-1,-1),h(1,1,-1),h(-1,1,-1)],[-s,0,-r],l);for(let d of[-1,1])un(i,[h(d,-1,-1),h(d,-1,1),h(d,1,1),h(d,1,-1)],[-r*d,0,s*d],l);un(i,[h(-1,1,-1),h(1,1,-1),h(1,1,1),h(-1,1,1)],[0,1,0],l),un(i,[h(-1,-1,-1),h(1,-1,-1),h(1,-1,1),h(-1,-1,1)],[0,-1,0],l)}var en=Object.fromEntries(Object.entries({turf:"#2f6e40",grass:"#47793a",worn:"#8b8f58",dirt:"#97603f",clay:"#8f847a",sand:"#e2d2a4",asphalt:"#85898b",track:"#944033","court red":"#853628","court green":"#5a8a72","court blue":"#3c5e88",navy:"#1b2c4d",white:"#f6f6f0",lane:"#e9cfc6",faint:"#c5dcc4",yellow:"#ffe36b",green:"#3a6b50",net:"#dfe3e2",steel:"#dfe3e4",rise:"#aab2b5",pole:"#8f989b",lamp:"#f7f4e2",gold:"#e8c33c"}).map(([i,t])=>[i,$t(t)]));function R0(i,t){let e=new Le,n=new Le,s=r=>{let o=[];for(let a=0;a<r.length;a+=2)o.push([r[a]/10,r[a+1]/10]);return o};i.areas.forEach(([r,o,a])=>yr(e,s(a),.1+o*.03,en[r],t)),i.lines.forEach(([r,o,a])=>Wi(e,s(a),o/100,.3,en[r],t));for(let[r,o,a]of i.goals.map(c=>[c[0],c.slice(1,-1),c[c.length-1]/100])){let c=s(o.flat()),[l,h,d]=c,u=t.h(l[0],l[1]),f=[(l[0]+h[0])/2,(l[1]+h[1])/2];if(r==="soccer"){let p=d[0]-f[0],x=d[1]-f[1],g=m=>[m[0],m[1]];for(let m of[l,h])dn(n,[...g(m).slice(0,1),u,m[1]],[m[0],u+a,m[1]],.09,en.white),dn(n,[m[0],u+a,m[1]],[m[0]+p,u+.1,m[1]+x],.05,en.white);dn(n,[l[0],u+a,l[1]],[h[0],u+a,h[1]],.09,en.white),dn(n,[l[0]+p,u+.1,l[1]+x],[h[0]+p,u+.1,h[1]+x],.05,en.white)}if(r==="football"){dn(n,[f[0],u,f[1]],[f[0],u+3.05,f[1]],.12,en.gold),dn(n,[l[0],u+3.05,l[1]],[h[0],u+3.05,h[1]],.09,en.gold);for(let p of[l,h])dn(n,[p[0],u+3.05,p[1]],[p[0],u+a,p[1]],.07,en.gold)}if(r==="hoop"){let p=h[0]-l[0],x=h[1]-l[1],g=Math.hypot(p,x),m=-x/g*.9,_=p/g*.9,v=[l[0]+p*.75,l[1]+x*.75];dn(n,[l[0],u,l[1]],[l[0],u+3.2,l[1]],.08,en.pole),dn(n,[l[0],u+3.2,l[1]],[v[0],u+3.3,v[1]],.06,en.pole);for(let y of[1,-1])un(n,[[v[0]-m*y,u+2.9,v[1]-_*y],[v[0]+m*y,u+2.9,v[1]+_*y],[v[0]+m*y,u+3.95,v[1]+_*y],[v[0]-m*y,u+3.95,v[1]-_*y]],[p/g*y,0,x/g*y],en.white)}}for(let[r,o,a,c]of i.stands){let[l,h,d,u]=s(r),f=(v,y)=>{let M=l[0]+(u[0]-l[0])*v,w=l[1]+(u[1]-l[1])*v,b=h[0]+(d[0]-h[0])*v,S=h[1]+(d[1]-h[1])*v;return[M+(b-M)*y,w+(S-w)*y]},p=[l[0]-u[0],l[1]-u[1]],x=Math.hypot(...p),g=[p[0]/x,0,p[1]/x],m=Math.min(t.h(...l),t.h(...h),t.h(...u),t.h(...d))-.5,_=v=>o/100+(a-o)/100*v/(c-1);for(let v=0;v<c;v++){let y=v/c,M=(v+1)/c,w=_(v),b=v?_(v-1):m,S=f(y,0),R=f(y,1),A=f(M,0),I=f(M,1);un(n,[[S[0],w,S[1]],[R[0],w,R[1]],[I[0],w,I[1]],[A[0],w,A[1]]],[0,1,0],en.steel),un(n,[[S[0],b,S[1]],[R[0],b,R[1]],[R[0],w,R[1]],[S[0],w,S[1]]],g,en.rise);for(let[C,H]of[[S,A],[R,I]])un(n,[[C[0],m,C[1]],[H[0],m,H[1]],[H[0],w,H[1]],[C[0],w,C[1]]],[g[2],0,-g[0]],en.rise)}un(n,[[u[0],m,u[1]],[d[0],m,d[1]],[d[0],_(c-1)+1,d[1]],[u[0],_(c-1)+1,u[1]]],[-g[0],0,-g[2]],en.rise)}for(let[r,o]of i.fences)for(let a=3;a<o.length;a+=3){let[c,l,h,d,u,f]=o.slice(a-3,a+3).map(m=>m/10),p=Math.hypot(d-c,u-l)||1,x=t.h(c,l)-.3,g=t.h(d,u)-.3;un(n,[[c,x,l],[d,g,u],[d,g+.3+f,u],[c,x+.3+h,l]],[(u-l)/p,0,-(d-c)/p],en[r])}for(let[r,o,a,c]of i.posts.map(l=>[l[0]/10,l[1]/10,l[2]/10,l[3]*Math.PI/180])){let l=t.h(r,o),h=Math.cos(c),d=Math.sin(c);dn(n,[r,l,o],[r,l+a,o],.28,en.pole);for(let u of[0,1,2]){let p=l+a-1.7*u,x=p-1.3,g=(m,_)=>[r+h*.5-d*2.6*m,_,o+d*.5+h*2.6*m];un(n,[g(-1,x),g(1,x),g(1,p),g(-1,p)],[h,.2,d],en.lamp),un(n,[g(-1,x),g(1,x),g(1,p),g(-1,p)],[-h,0,-d],en.pole)}}if(i.seats){let r=i.seats,o=new Map,a=(l,h)=>l*1e3+h,c=l=>(l/=255,l<=.04045?l/12.92:((l+.055)/1.055)**2.4);for(let[l,h,d,u]of r.rows){let f=fo(d),p=fo(u);for(let x=0;x<f.length;x++)o.set(a(l,h+x),[r.base+f[x]/12,[c(p[x*3]),c(p[x*3+1]),c(p[x*3+2])]])}o.forEach(([l,h],d)=>{let u=Math.floor(d/1e3),f=d%1e3,p=r.x+f,x=r.z+u,g=(M,w)=>{let b=0,S=0;for(let R of[M-1,M])for(let A of[w-1,w]){let I=o.get(a(R,A));I&&Math.abs(I[0]-l)<.9&&(b+=I[0],S++)}return S?b/S:l},m=[[p,g(u,f),x],[p,g(u+1,f),x+1],[p+1,g(u+1,f+1),x+1],[p+1,g(u,f+1),x]],_=new F(m[1][0]-m[0][0],m[1][1]-m[0][1],m[1][2]-m[0][2]),v=new F(m[3][0]-m[0][0],m[3][1]-m[0][1],m[3][2]-m[0][2]),y=_.cross(v).normalize();un(n,m,[y.x,y.y,y.z],h);for(let[M,w,b,S,R]of[[0,1,3,2,[1,0,0]],[0,-1,0,1,[-1,0,0]],[1,0,1,2,[0,0,1]],[-1,0,0,3,[0,0,-1]]]){let A=o.get(a(u+M,f+w));if(A&&A[0]>l-.9)continue;let I=A?A[0]:t.h(p+.5+w,x+.5+M)-.3;I<l-.05&&un(n,[[m[b][0],I,m[b][2]],[m[S][0],I,m[S][2]],m[S],m[b]],R,en.rise)}})}return{flat:e.build(),up:n.build()}}var Be=Object.fromEntries(Object.entries({road:"#777c7e",cobble:"#85796d",brick:"#7c5143",concrete:"#bdb9ae",tar:"#8f9293",curb:"#aaa9a3",white:"#eceae2",yellow:"#dfb33a",green:"#4f9a68",pole:"#59636a",dark:"#1d2427",post:"#8d9498",sign:"#d5dd2a",amber:"#8a5a14",back:"#9aa1a4"}).map(([i,t])=>[i,$t(t)])),iE=[Be.brick,Be.concrete,Be.tar,Be.cobble],sE=.36,ff=.5,go=.42,C0=new At("#ff3b2f"),pf=new At("#ffb020"),rE=new At("#2fe08a"),xo=new At("#2a2f31"),oE=new At("#f4f7f2"),P0=new At("#ff7a1f"),Fa=i=>{let t=[];for(let e=0;e<i.length;e+=2)t.push([i[e]/10,i[e+1]/10]);return t},ni=i=>i*Math.PI/180,Oa=[[[-.1,-1.5],[.1,-1.5],[.1,.6],[-.1,.6]],[[-.4,.6],[.4,.6],[0,1.6]]],Vs=i=>[[[-.1,-1.5],[.1,-1.5],[.1,.55],[-.1,.55]],[[.1*-i,.35],[.75*i,.35],[.75*i,.55],[.1*-i,.55]],[[.75*i,0],[.75*i,.9],[1.5*i,.45]]],I0=[[[-.5,-.9],[-.1,-.9],[-.1,-.5],[-.5,-.5]],[[.1,.1],[.5,.1],[.5,.5],[.1,.5]],[[-.35,-.6],[-.2,-.7],[.35,.25],[.2,.35]]],aE=[[[-.5,.9],[0,1.4],[0,1.65],[-.5,1.15]],[[.5,.9],[0,1.4],[0,1.65],[.5,1.15]]],lE=[Vs(-1),Oa,Vs(1),[...Oa,...Vs(-1)],[...Oa,...Vs(1)],[...Vs(-1),...Vs(1)],[...Oa,...Vs(-1),...Vs(1)],I0,[...I0,...aE],Oa];function L0(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new rr(n);return s.colorSpace=Mn,s.anisotropy=8,s}var N0=(i,t,e)=>{i.beginPath();for(let n=0;n<8;n++)i.lineTo(e/2+Math.cos(ni(22.5+n*45))*t,e/2+Math.sin(ni(22.5+n*45))*t);i.closePath(),i.fill()};function D0(i,t,e){let n=new Le,s=new Le,r=new Le,o=new Le,a=e?18:9,c=new on,l=D=>new ue({vertexColors:!0,roughness:.93,...D});i.road.forEach(([D,J])=>yr(n,Fa(J),sE,D?Be.cobble:Be.road,t,a));let h=(D,J)=>{let ht=Fa(D);yr(s,ht,ff,J,t,a);let Q=0;ht.forEach((dt,Ot)=>{let Tt=ht[(Ot+1)%ht.length];Q+=dt[0]*Tt[1]-Tt[0]*dt[1]}),ht.forEach((dt,Ot)=>{let Tt=ht[(Ot+1)%ht.length];Q<0&&([dt,Tt]=[Tt,dt]);let pt=Math.hypot(Tt[0]-dt[0],Tt[1]-dt[1]);if(pt<.2)return;let Pt=t.h(...dt),Et=t.h(...Tt);un(s,[[dt[0],Pt+.2,dt[1]],[Tt[0],Et+.2,Tt[1]],[Tt[0],Et+ff,Tt[1]],[dt[0],Pt+ff,dt[1]]],[(Tt[1]-dt[1])/pt,0,-(Tt[0]-dt[0])/pt],Be.curb)})};i.walk.forEach(([D,J])=>h(J,iE[D])),i.median.forEach(D=>h(D,Be.concrete));for(let[D,J,ht]of i.lines){let Q=Fa(ht),dt=J/100;if(D===2)for(let Ot of[-.12,.12])Wi(r,Q.map((Tt,pt)=>{let Pt=Q[Math.max(0,pt-1)],Et=Q[Math.min(Q.length-1,pt+1)],Dt=Math.hypot(Et[0]-Pt[0],Et[1]-Pt[1])||1;return[Tt[0]-(Et[1]-Pt[1])/Dt*Ot,Tt[1]+(Et[0]-Pt[0])/Dt*Ot]}),dt,go,Be.yellow,t);else Wi(r,Q,dt,go,D===3||D===4?Be.yellow:D===5?Be.green:Be.white,t,D===1||D===4?3:D===5?1.2:0,D===1||D===4?6:D===5?1.2:0)}for(let D of i.cross){let J=Fa(D),ht=.5;for(let Q=1;Q<J.length;Q++){let dt=J[Q-1],Ot=J[Q],Tt=Math.hypot(Ot[0]-dt[0],Ot[1]-dt[1]),pt=(Ot[0]-dt[0])/Tt,Pt=(Ot[1]-dt[1])/Tt;for(;ht<Tt-.2;ht+=1.2){let Et=dt[0]+pt*ht,Dt=dt[1]+Pt*ht;Wi(r,[[Et-Pt*1.2,Dt+pt*1.2],[Et+Pt*1.2,Dt-pt*1.2]],.6,go,Be.white,t)}ht-=Tt}}i.bars.forEach(D=>Wi(r,Fa(D),.5,go,Be.white,t));for(let[D,J,ht,Q]of i.arrows){let dt=J/10,Ot=ht/10,Tt=Math.sin(ni(Q)),pt=Math.cos(ni(Q)),Pt=t.h(dt,Ot)+go+.01;for(let Et of lE[D]){let Dt=r.count;Et.forEach(([Lt,Ht])=>{let jt=dt+Lt*pt+Ht*Tt,Jt=Ot+Lt*Tt-Ht*pt;r.v(jt,t.h(jt,Jt)+go+.01,Jt,0,1,0,Be.white)});let ie=(Et[1][0]-Et[0][0])*(Et[2][1]-Et[0][1])-(Et[1][1]-Et[0][1])*(Et[2][0]-Et[0][0])>0;for(let Lt=2;Lt<Et.length;Lt++)ie?r.tri(Dt,Dt+Lt-1,Dt+Lt):r.tri(Dt,Dt+Lt,Dt+Lt-1)}}let d=(D,J,ht)=>{let Q=new ae(D.build(),J);return Q.receiveShadow=!0,Q.castShadow=!!ht,Q.matrixAutoUpdate=!1,c.add(Q),Q},u=d(n,l()),f=d(s,l()),p=d(r,l({polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4})),x=new Map,g=new Set,m=[],_=D=>t.h(D[0],D[1])+.4;for(let[D,J,ht,Q,dt,Ot,Tt,pt]of i.heads){let Pt=[D/10,J/10],Et=[Ot/10,Tt/10],Dt=_(Et)+(pt?5.4:3.5);if(m.push({p:Pt,turn:ni(ht),arc:Q,node:dt,y:Dt}),pt){let ie=Math.round(Math.atan2(Pt[1]-Et[1],Pt[0]-Et[0])*4),Lt=`${Ot},${Tt},${ie}`,Ht=Math.hypot(Pt[0]-Et[0],Pt[1]-Et[1]);g.add(`${Ot},${Tt}`),x.get(Lt)?.l>Ht||x.set(Lt,{p:Pt,q:Et,l:Ht,arm:pt})}}for(let[D,J]of i.poles){let ht=[D/10,J/10],Q=_(ht),dt=g.has(`${D},${J}`);dn(o,[ht[0],Q-.3,ht[1]],[ht[0],Q+(dt?6.6:4),ht[1]],dt?.15:.09,Be.pole)}x.forEach(({p:D,q:J,arm:ht})=>{let Q=_(J)+6.15;dn(o,[J[0],Q-(ht===1?.35:0),J[1]],[D[0],Q,D[1]],ht===1?.09:.03,Be.pole)});for(let D of m)Nh(o,D.p[0],D.y+.05,D.p[1],Math.cos(D.turn),Math.sin(D.turn),.5,1.35,.28,Be.dark);let v=i.peds.map(([D,J,ht,Q])=>({p:[D/10,J/10],turn:ni(ht),node:Q,y:_([D/10,J/10])+2.5}));for(let D of v)Nh(o,D.p[0],D.y,D.p[1],Math.cos(D.turn),Math.sin(D.turn),.42,.42,.24,Be.dark);let y=[],M=new Set;for(let[D,J,ht,Q,dt,Ot,Tt,pt,Pt]of i.flash){let Et=[J/10,ht/10],Dt=Math.cos(ni(Q)),ie=Math.sin(ni(Q)),Lt=[[Ot,Tt],[pt,Pt]].filter(Jt=>Jt[0]!==void 0).map(Jt=>[Jt[0]/10,Jt[1]/10]),Ht=_(Lt[0]||Et),jt=Lt.length?5.2:D===2?4.8:D===1?3.5:2;Lt.length||dn(o,[Et[0],Ht-.3,Et[1]],[Et[0],Ht+(D===2?5:3.3),Et[1]],.05,Be.post);for(let Jt of Lt){let z=Jt.join(),se=_(Jt);M.has(z)||(M.add(z),dn(o,[Jt[0],se-.3,Jt[1]],[Jt[0],se+6.4,Jt[1]],.12,Be.pole)),dn(o,[Jt[0],se+6.1,Jt[1]],[Et[0],Ht+jt+.55,Et[1]],Lt.length>1?.025:.07,Be.pole)}if(Lt.length&&dn(o,[Et[0],Ht+jt,Et[1]],[Et[0],Ht+jt+.57,Et[1]],.025,Be.pole),D<2){let Jt=Lt.length?jt-.95:2.75,z=(se,qt)=>[Et[0]+Dt*.08-ie*se,Ht+Jt+qt,Et[1]+ie*.08+Dt*se];un(o,[z(0,-.6),z(.6,0),z(0,.6),z(-.6,0)],[Dt,0,ie],Be.sign)}Nh(o,Et[0]+Dt*.1,Ht+jt,Et[1]+ie*.1,Dt,ie,D===0?.7:.42,D===0?.16:.42,.16,Be.dark),y.push({k:D,red:dt,p:[Et[0]+Dt*.2,Et[1]+ie*.2],y:Ht+jt,turn:ni(Q)})}for(let[D,J]of i.stops){let ht=[D/10,J/10],Q=_(ht);dn(o,[ht[0],Q-.3,ht[1]],[ht[0],Q+2.35,ht[1]],.04,Be.post)}let w=d(o,l({roughness:.6,side:2}),!0),b=new ne,S=new Ie,R=new F,A=new F(1,1,1),I=new F(0,1,0),C=(D,J,ht,Q)=>{let dt=new Pn(D,J,ht.length);return ht.forEach((Ot,Tt)=>{let[pt,Pt,Et,Dt]=Q(Ot);S.setFromAxisAngle(I,Math.PI/2-Dt),dt.setMatrixAt(Tt,b.compose(R.set(pt,Pt,Et),S,A))}),dt.frustumCulled=!1,c.add(dt),dt},H=new ai({toneMapped:!1}),N=new ss(.19,12),X=m.flatMap(D=>[0,1,2].map(J=>({h:D,k:J}))),W=C(N,H,X,({h:D,k:J})=>[D.p[0]+Math.cos(D.turn)*.16,D.y+.45-J*.4,D.p[1]+Math.sin(D.turn)*.16,D.turn]),P=C(new Ui(.3,.3),H,v,D=>[D.p[0]+Math.cos(D.turn)*.13,D.y,D.p[1]+Math.sin(D.turn)*.13,D.turn]),q=C(new ss(.15,12),H,y,D=>[D.p[0],D.y,D.p[1],D.turn]);X.forEach((D,J)=>W.setColorAt(J,xo)),v.forEach((D,J)=>P.setColorAt(J,P0)),y.forEach((D,J)=>q.setColorAt(J,xo));let G=L0(256,256,(D,J)=>{D.fillStyle="#fff",N0(D,128,J),D.fillStyle="#b3171d",N0(D,117,J),D.fillStyle="#fff",D.font='700 84px "Highway Gothic", Overpass, Arial, sans-serif',D.textAlign="center",D.textBaseline="middle",D.fillText("STOP",J/2,J/2+6)}),$=D=>[D[0]/10+Math.cos(ni(D[2]))*.07,_([D[0]/10,D[1]/10])+2.55,D[1]/10+Math.sin(ni(D[2]))*.07,ni(D[2])],Z=new ss(.52,8,ni(22.5));C(Z,new ue({map:G,roughness:.6}),i.stops,$),C(Z.clone().rotateY(Math.PI).translate(0,0,-.14),new ue({color:"#9aa1a4",roughness:.5}),i.stops,$),["","4-WAY","ALL WAY","3-WAY"].forEach((D,J)=>{let ht=i.stops.filter(Q=>Q[3]===J);!J||!ht.length||C(new Ui(.78,.3),new ue({map:L0(256,98,(Q,dt,Ot)=>{Q.fillStyle="#fff",Q.fillRect(0,0,dt,Ot),Q.fillStyle="#b3171d",Q.fillRect(6,6,dt-12,Ot-12),Q.fillStyle="#fff",Q.font='700 58px "Highway Gothic", Overpass, Arial, sans-serif',Q.textAlign="center",Q.textBaseline="middle",Q.fillText(D,dt/2,Ot/2+4)}),roughness:.6}),ht,Q=>{let dt=$(Q);return dt[1]-=.72,dt})});let U=f.material,nt=l({vertexColors:!1,color:"#d6d2c7",polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:4}),B=nt.clone(),et=(D,J)=>{D.position.y=J,D.updateMatrix()},rt,at=0;return B.color.set("#c9ccca"),{group:c,roads:u,marks:p,sidewalks:f,heads:m,show(D,J){let ht=/traffic|parking/.test(J);u.material!==B&&(rt=u.material),u.material=ht?B:rt,et(u,ht?-.16:0),et(f,ht?-.26:0),p.visible=!ht&&D<2400,f.material=J==="model"?U:nt;let Q=D<1500&&!/zoning|heights|use|value/.test(J);c.children.forEach(dt=>{dt!==u&&dt!==p&&dt!==f&&(dt.visible=Q)})},night(D){for(let[J,ht,Q]of[[U,"#e2c4a0",.04],[p.material,"#ffe2bd",.16]])J.emissive.set(ht),J.emissiveIntensity=D*Q},update(D){if(!D.g||at++%10)return;let J=D.clock;m.forEach((ht,Q)=>{let dt=D.arcOf?.get(ht.arc),Ot=dt===void 0?0:D.signal(dt,ht.node);for(let Tt of[0,1,2])W.setColorAt(Q*3+Tt,Tt===0&&Ot===0?C0:Tt===1&&Ot===1?pf:Tt===2&&Ot===2?rE:xo)}),v.forEach((ht,Q)=>P.setColorAt(Q,D.crossing(ht.node,ht.turn)?oE:P0)),y.forEach((ht,Q)=>q.setColorAt(Q,ht.k===2?J%1.4<.7?ht.red?C0:pf:xo:ht.k===0&&(J+Q*37)%90<12&&J%.5<.25?pf:xo)),W.instanceColor.needsUpdate=P.instanceColor.needsUpdate=q.instanceColor.needsUpdate=!0}}}var ms={aHor:{value:new At},aZen:{value:new At},aGlow:{value:new At},aSun:{value:new F(0,1,0)},aGround:{value:new At}},U0=`uniform vec3 aHor,aZen,aGlow,aSun,aGround;
vec3 skyAt(vec3 d){ float h=max(d.y,0.),m=max(dot(d,aSun),0.); vec3 c=mix(aHor,aZen,1.-exp(-h*4.2)); return c+aGlow*(pow(m,5.)*.3+pow(m,48.)*.55)*exp(-h*1.4); }`,Dh=[[-14,"#0d1628","#050a16","#000000","#0b1018"],[-7,"#333e5c","#0f1a36","#22181c","#141826"],[-2,"#a59299","#3a5078","#4a2a18","#2a2a30"],[2,"#e8b48c","#4f6f98","#9a5426","#54483c"],[8,"#dfcdb6","#5c8ab4","#6e4a28","#79705e"],[20,"#cbdbe2","#4f8abc","#2e2618","#8a8474"],[60,"#c3d8e4","#3f7fba","#1c1a14","#969080"]].map(([i,...t])=>[i,t.map(e=>new At(e))]);function F0(i,t){let e=0;for(;e<Dh.length-2&&i>Dh[e+1][0];)e++;let[n,s]=Dh[e],[r,o]=Dh[e+1],a=Math.min(1,Math.max(0,(i-n)/(r-n)));[ms.aHor,ms.aZen,ms.aGlow,ms.aGround].forEach((c,l)=>c.value.lerpColors(s[l],o[l],a)),ms.aSun.value.copy(t)}var O0=i=>new Jn({side:1,depthWrite:!1,fog:!1,toneMapped:!i,uniforms:ms,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;${U0}
void main(){ vec3 n=normalize(d),c=skyAt(n); ${i?"c=mix(c,vec3(dot(c,vec3(.3,.5,.2))),.62)*vec3(1.03,1.,.99);c=mix(c,aGround,smoothstep(.02,-.12,n.y));":"c+=aGlow*6.*smoothstep(.99985,.99993,dot(n,aSun))*step(0.,n.y);"} gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),k0=()=>{let i=new ae(new Kn(13e3,32,20),O0(!1));return i.renderOrder=-1,i.frustumCulled=!1,i},Uh=class{constructor(t,e){this.gen=new ro(t),this.scene=e,this.room=new As,this.room.add(new ae(new Kn(50,24,16),O0(!0))),this.at=null}update(t,e){if(this.at!==null&&Math.abs(this.at-t)<.8&&this.dir.dot(e)>.9995)return;this.at=t,this.dir=e.clone();let n=this.map;this.map=this.gen.fromScene(this.room,0,1,100,{size:64}),this.scene.environment=this.map.texture,n?.dispose()}},cE="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",mf=`uniform sampler2D tDepth;uniform mat4 pInv;uniform vec2 clip;
float raw(vec2 u){return texture2D(tDepth,u).r;}
float lin(float z){return clip.x*clip.y/(clip.y-z*(clip.y-clip.x));}
vec3 viewAt(vec2 u){float z=raw(u);vec4 p=pInv*vec4(u*2.-1.,z*2.-1.,1.);return p.xyz/p.w;}`,hE=`varying vec2 vUv;uniform vec2 px;uniform float radius,scale;${mf}
void main(){
  float z=raw(vUv); if(z>=1.){gl_FragColor=vec4(1.);return;}
  vec3 p=viewAt(vUv),r=viewAt(vUv+vec2(px.x,0.))-p,l=p-viewAt(vUv-vec2(px.x,0.)),t=viewAt(vUv+vec2(0.,px.y))-p,b=p-viewAt(vUv-vec2(0.,px.y));
  vec3 n=normalize(cross(abs(r.z)<abs(l.z)?r:l,abs(t.z)<abs(b.z)?t:b));
  float a=6.2832*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),reach=min(.12,radius*scale/-p.z),sum=0.;
  for(int i=0;i<14;i++){ float k=(float(i)+.5)/14.,g=a+float(i)*2.39996; vec2 o=vec2(cos(g),sin(g)*px.y/px.x)*sqrt(k)*reach; vec3 v=viewAt(vUv+o)-p; float d=dot(v,v); sum+=max(0.,dot(v,n)-.0012*-p.z)*max(0.,1.-d/(radius*radius))/(sqrt(d)*.6+radius*.08); }
  gl_FragColor=vec4(clamp(1.-sum*10./14.,0.,1.),0.,0.,1.);
}`,uE=`varying vec2 vUv;uniform sampler2D tMap;uniform vec2 step1;${mf}
void main(){ float c=lin(raw(vUv)),s=0.,w=0.; for(int i=-3;i<=3;i++){ vec2 u=vUv+step1*float(i); float k=exp(-float(i*i)*.12)*max(0.,1.-abs(lin(raw(u))-c)/(c*.012+.4)); s+=texture2D(tMap,u).r*k; w+=k; } gl_FragColor=vec4(s/max(w,1e-4),0.,0.,1.); }`,dE=`varying vec2 vUv;uniform sampler2D tMap;uniform vec2 px;uniform float cut;
void main(){ vec3 s=vec3(0.); for(int i=0;i<4;i++){ vec3 c=min(texture2D(tMap,vUv+px*(vec2(float(i&1),float(i>>1))-.5)).rgb,vec3(6.)); float l=max(c.r,max(c.g,c.b)); s+=c*max(0.,l-cut)/max(l,1e-4); } gl_FragColor=vec4(s*.25,1.); }`,fE=`varying vec2 vUv;uniform sampler2D tMap;uniform vec2 step1;
void main(){ vec3 s=texture2D(tMap,vUv).rgb*.227; s+=(texture2D(tMap,vUv+step1*1.385).rgb+texture2D(tMap,vUv-step1*1.385).rgb)*.316; s+=(texture2D(tMap,vUv+step1*3.231).rgb+texture2D(tMap,vUv-step1*3.231).rgb)*.0703; gl_FragColor=vec4(s,1.); }`,pE=`varying vec2 vUv;uniform sampler2D tMap,tAO,b0,b1,b2;uniform mat4 view;uniform vec4 frame;uniform float exposure,range,look,bloom,night;${mf}${U0}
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
}`,Fh=class{constructor(t,[e,n,s,r]){this.ren=t,this.cam=new ar(-1,1,1,-1,0,1),this.scene=new As,this.quad=new ae(new Ui(2,2)),this.quad.frustumCulled=!1,this.scene.add(this.quad),this.depth={tDepth:{value:null},pInv:{value:new ne},clip:{value:new Ut}};let o=(h,d,u={})=>new Jn({vertexShader:cE,fragmentShader:h,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{...u,...d}}),a=()=>({value:new Ut}),c=()=>({value:null});this.ao=o(hE,{px:a(),radius:{value:5},scale:{value:1}},this.depth),this.soften=o(uE,{tMap:c(),step1:a()},this.depth),this.bright=o(dE,{tMap:c(),px:a(),cut:{value:1}}),this.blur=o(fE,{tMap:c(),step1:a()}),this.out=o(pE,{tMap:c(),tAO:c(),b0:c(),b1:c(),b2:c(),view:{value:new ne},frame:{value:new ke(e+s/2,n+r/2,s/2,r/2)},exposure:{value:1},range:{value:1e3},look:{value:1},bloom:{value:.1},night:{value:0}},{...this.depth,...ms});let l=h=>new Hn(1,1,{type:Qn,depthBuffer:!1,...h});this.main=l({depthBuffer:!0,samples:4}),this.main.depthTexture=new yi(1,1,Wn),this.aoA=l({type:Sn,format:pr}),this.aoB=l({type:Sn,format:pr}),this.glow=[4,8,16].map(h=>[h,l(),l()])}size(){let t=this.ren.getDrawingBufferSize(new Ut);if(this.w===t.x&&this.h===t.y)return;this.w=t.x,this.h=t.y,this.main.samples=this.ren.getPixelRatio()>1.4?2:4,this.main.dispose(),this.main.setSize(t.x,t.y);let e=n=>[Math.max(1,t.x/n|0),Math.max(1,t.y/n|0)];this.half=e(this.ren.getPixelRatio()>1.4?3:2),this.aoA.setSize(...this.half),this.aoB.setSize(...this.half);for(let[n,s,r]of this.glow)s.setSize(...e(n)),r.setSize(...e(n))}draw(t,e){this.quad.material=t,this.ren.setRenderTarget(e),this.ren.render(this.scene,this.cam)}render(t,e,{range:n,exposure:s,look:r,night:o}){this.size();let{ren:a,ao:c,soften:l,blur:h,out:d,main:u,aoA:f,aoB:p,half:x}=this,g=d.uniforms;a.setRenderTarget(u),a.render(t,e);let m=a.shadowMap.enabled;a.shadowMap.enabled=!1,this.depth.tDepth.value=u.depthTexture,this.depth.pInv.value.copy(e.projectionMatrixInverse),this.depth.clip.value.set(e.near,e.far),c.uniforms.px.value.set(1/x[0],1/x[1]),c.uniforms.radius.value=Math.min(26,Math.max(3.4,n*.013)),c.uniforms.scale.value=e.projectionMatrix.elements[0]*.5,this.draw(c,f),l.uniforms.tMap.value=f.texture,l.uniforms.step1.value.set(1/x[0],0),this.draw(l,p),l.uniforms.tMap.value=p.texture,l.uniforms.step1.value.set(0,1/x[1]),this.draw(l,f);let _=u.texture;this.glow.forEach(([v,y,M],w)=>{this.bright.uniforms.tMap.value=_,this.bright.uniforms.px.value.set(1/y.width,1/y.height),this.bright.uniforms.cut.value=w?0:o>.3?.55:1.15,this.draw(this.bright,y),h.uniforms.tMap.value=y.texture,h.uniforms.step1.value.set(1/y.width,0),this.draw(h,M),h.uniforms.tMap.value=M.texture,h.uniforms.step1.value.set(0,1/y.height),this.draw(h,y),_=y.texture,g["b"+w].value=y.texture}),g.tMap.value=u.texture,g.tAO.value=f.texture,g.view.value.copy(e.matrixWorld),g.exposure.value=s,g.range.value=n,g.look.value=r,g.bloom.value=.22+o*.6,g.night.value=o,this.draw(d,null),a.shadowMap.enabled=m}dispose(){[this.main,this.aoA,this.aoB,...this.glow.flatMap(t=>t.slice(1))].forEach(t=>t.dispose())}},B0=`float gh(vec2 p){p=fract(p*vec2(.1031,.1030)+.17);p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13+p.y);}
float gn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(gh(i),gh(i+vec2(1,0)),f.x),mix(gh(i+vec2(0,1)),gh(i+vec2(1,1)),f.x),f.y);}`;function gf(i,t,e,n=.2){i.onBeforeCompile=s=>{s.uniforms.uS=t.snow,s.uniforms.uP=t.plan,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vG;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vG=(modelMatrix*vec4(position,1.)).xyz;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vG;uniform float uS,uP;${B0}`).replace("#include <color_fragment>",`#include <color_fragment>
{ float f=max(fwidth(vG.x),fwidth(vG.z)),fine=1.-smoothstep(.06,.4,f),mid=1.-smoothstep(.4,2.5,f),grass=smoothstep(.02,.12,diffuseColor.g-max(diffuseColor.r,diffuseColor.b));
  float t=(gn(vG.xz*.055)-.5)*.8+(gn(vG.xz*.42)-.5)*.6*mid+(gn(vG.xz*mix(9.,5.,grass))-.5)*.9*fine;
  diffuseColor.rgb*=1.+t*(${n.toFixed(2)}+grass*.3)*(1.-uP); diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.16,1.04,.72),grass*gn(vG.xz*.03+7.)*.55*(1.-uP)); }
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.89,.92),uS*${(1-e).toFixed(2)}*.82);`)}}var z0="transformed.xz+=vec2(sin(uT*1.1+instanceMatrix[3].x*.07+position.y*2.),cos(uT*.9+instanceMatrix[3].z*.08+position.y*3.))*.011*leaf*smoothstep(.2,1.,position.y);",H0=`float t3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float l3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(t3(i),t3(i+vec3(1,0,0)),f.x),mix(t3(i+vec3(0,1,0)),t3(i+vec3(1,1,0)),f.x),f.y),mix(mix(t3(i+vec3(0,0,1)),t3(i+vec3(1,0,1)),f.x),mix(t3(i+vec3(0,1,1)),t3(i+vec3(1,1,1)),f.x),f.y),f.z);}`,G0=`float lf=1.-smoothstep(.012,.05,max(fwidth(vP.x),fwidth(vP.y))),lc=l3(vP*8.+vI),ll=l3(vP*34.+vI);
diffuseColor.rgb*=mix(.92,(.5+.62*lc+.42*(ll-.5)*lf),.9)*(.62+.55*smoothstep(.15,1.05,vP.y));
if(lf>0.&&abs(dot(normalize(vNormal),normalize(vViewPosition)))<.62*ll*lf)discard;`,V0="if(vF>.5){ vec3 q=vP*8.+vI; float c=l3(q),fl=1.-smoothstep(.05,.2,fwidth(vP.y)); vec3 g=vec3(l3(q+vec3(.4,0.,0.))-c,l3(q+vec3(0.,.4,0.))-c,l3(q+vec3(0.,0.,.4))-c); normal=normalize(normal-(viewMatrix*vec4(g,0.)).xyz*1.7*fl); }";function W0(i){let t=new ue({color:"#1d5663",roughness:.1,metalness:0,envMapIntensity:1.15,polygonOffset:!0,polygonOffsetFactor:3,polygonOffsetUnits:12});return t.onBeforeCompile=e=>{e.uniforms.uT=i.time,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=(modelMatrix*vec4(position,1.)).xyz;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;uniform float uT;${B0}
vec2 swell(vec2 p,float f){ vec2 g=vec2(0.); float w=.012,a=1.; for(int i=0;i<5;i++){ float keep=1.-smoothstep(.12,.55,f*w); if(keep<=0.)break; vec2 q=p*w+vec2(uT*.05,-uT*.034)*(1.+float(i)*.7)*(i%2==0?1.:-1.); float e=.12,c=gn(q); g+=vec2(gn(q+vec2(e,0.))-c,gn(q+vec2(0.,e))-c)/e*a*keep; p=mat2(.8,.6,-.6,.8)*p; w*=2.9; a*=.82; } return g; }`).replace("#include <color_fragment>",`#include <color_fragment>
float wf=max(length(dFdx(vW.xz)),length(dFdy(vW.xz)));diffuseColor.rgb*=.86+.28*gn(vW.xz*.0021+uT*.004);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(.1,.3,smoothstep(.1,9.,wf));`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{vec2 g=swell(vW.xz,wf)*.045;normal=normalize((viewMatrix*vec4(normalize(vec3(-g.x,1.,-g.y)),0.)).xyz);}`)},t}var mE=[["Back Cove","water",-378,-1525],["Portland Harbor","water",1863,80],["Fore River","water",1102,900],["Old Port","hood",812,255],["West End","hood",-871,851],["Munjoy Hill","hood",1299,-870],["East Bayside","hood",661,-824],["Bayside","hood",210,-478],["Parkside","hood",-454,223],["Deering Oaks","park",-660,-38],["Lincoln Park","park",740,-179],["Western Promenade","park",-1039,1156]],gE={water:[500,7200],hood:[950,6500],park:[350,2600],mark:[0,1150],main:[0,2300],side:[0,620]},xE=/Rd Inv|Rinv|Ramp|Unnamed|^Cut|Crossover|Slip|Route 77|Bridge/;function X0(i,t,e,n,s,r){let o=[],a=new F,c=[],l=new Set,h="";mE.forEach(([p,x,g,m])=>o.push({text:p,kind:x,x:g,z:m,y:x==="water"?1:s.h(g,m)+22,rank:{water:0,hood:1,park:2}[x]}));let d=new Map;n.forEach(p=>{let x=e[p.p],g=x?.[13]?.trim();!g||/^\d/.test(g)||g.length>34||d.get(g)?.top>p.top||d.set(g,p)}),d.forEach((p,x)=>o.push({text:x,kind:"mark",x:(p.box[0]+p.box[2])/2,z:(p.box[1]+p.box[3])/2,y:p.top+3,rank:3-Math.min(.9,p.h/100)})),t.edges.forEach(p=>{if(xE.test(p.n)||p.len<55)return;let x=p.n+Math.round((p.P[0][0]+p.P.at(-1)[0])/60)+","+Math.round((p.P[0][1]+p.P.at(-1)[1])/60);if(l.has(x))return;l.add(x);let g=0,m=[];for(let R=1;R<p.P.length;R++){let A=p.P[R-1],I=p.P[R],C=Math.hypot(I[0]-A[0],I[1]-A[1]);m.push([g,C,A,I]),g+=C}g/=2;let _=m.find(R=>g<=R[0]+R[1])||m.at(-1),v=(g-_[0])/(_[1]||1),y=(_[3][0]-_[2][0])/(_[1]||1),M=(_[3][1]-_[2][1])/(_[1]||1),w=_[2][0]+y*_[1]*v,b=_[2][1]+M*_[1]*v,S=p.cls!=="Local";o.push({text:p.n,kind:S?"main":"side",x:w,z:b,y:s.h(w,b)+1,dx:y,dz:M,rank:S?5-Math.min(.9,p.v/3e4):7-Math.min(.9,p.len/400)})}),o.sort((p,x)=>p.rank-x.rank);let u={on:!0},f=(p,x,g,m)=>(a.set(p,x,g).project(m),a.z<1?[(a.x*.5+.5)*innerWidth,(.5-a.y*.5)*innerHeight]:null);return{toggle(){return u.on=!u.on,h="",u.on},update(p,x,g,m){let _=p.position,v=[u.on,m,_.x.toFixed(1),_.y.toFixed(1),_.z.toFixed(1),x.toFixed(0),g.toFixed(3),innerWidth,innerHeight].join();if(v===h||(h=v,i.hidden=!u.on,!u.on))return;let y=[...document.querySelectorAll(".panel:not([hidden]),.pin i")].map(S=>S.getBoundingClientRect()).map(S=>[S.left,S.top,S.right,S.bottom]),M=new Map,w=0,b=0;for(let S of o){if(w>=70)break;let[R,A]=gE[S.kind];if(x<R||x>A||S.kind==="mark"&&(b>11||m!=="model"))continue;let I=S.dx!==void 0;if(I&&g>1.27)continue;let C=f(S.x,S.y,S.z,p);if(!C||C[0]<20||C[1]<16||C[0]>innerWidth-20||C[1]>innerHeight-20||_.distanceTo(a.set(S.x,S.y,S.z))>Math.max(420,x*2.1))continue;let H={water:17,hood:17,park:14,mark:13,main:13,side:12}[S.kind],N=S.text.length*H*(S.kind==="water"?.66:.53)+6,X=0,W=N,P=H*1.3;if(I){let Z=f(S.x+S.dx*12,S.y,S.z+S.dz*12,p);if(!Z)continue;X=Math.atan2(Z[1]-C[1],Z[0]-C[0]),X>Math.PI/2&&(X-=Math.PI),X<=-Math.PI/2&&(X+=Math.PI),W=Math.abs(Math.cos(X))*N+Math.abs(Math.sin(X))*P,P=Math.abs(Math.sin(X))*N+Math.abs(Math.cos(X))*P}let q=[C[0]-W/2-5,C[1]-P/2-3,C[0]+W/2+5,C[1]+P/2+3];if(q[0]<4||q[2]>innerWidth-4||y.some(Z=>q[0]<Z[2]&&q[2]>Z[0]&&q[1]<Z[3]&&q[3]>Z[1]))continue;let G=M.get(S.text);if(G?.some(Z=>Math.hypot(Z[0]-C[0],Z[1]-C[1])<420)||I&&r(S.x,S.y,S.z,_))continue;M.set(S.text,[...G||[],C]),y.push(q),S.kind==="mark"&&b++;let $=c[w]||=i.appendChild(document.createElement("span"));w++,$.textContent!==S.text&&($.textContent=S.text),$.className=S.kind,$.hidden=!1,$.style.transform=`translate(${C[0].toFixed(1)}px,${C[1].toFixed(1)}px) translate(-50%,-50%) rotate(${X.toFixed(3)}rad)`}for(let S=w;S<c.length;S++)c[S].hidden=!0}}}var nn=(i,t,e,n)=>({name:i,color:t,soft:e,test:n}),$0=[nn("Homes, lower density (RN-1 to RN-3)","#f0d66b","#f7eab0",/^RN-[123]/),nn("Homes, medium density (RN-4)","#e3ae45","#f1d9a0",/^RN-4/),nn("Homes, higher density (RN-5, RN-6)","#b97a35","#dfc09c",/^RN-[56]/),nn("Neighborhood business (B-1, B-2)","#ef9a86","#f7cfc5",/^B-[12]/),nn("Downtown business (B-3)","#c9352f","#e9aaa6",/^B-3/),nn("Mixed-use business (B-5, B-6)","#9b3f55","#d5adb8",/^B-[56]/),nn("India Street code (IS-FBC)","#d8709c","#efc6d7",/^IS/),nn("Transit-oriented (TOD)","#ef7b3c","#f8cdb2",/^TOD/),nn("Waterfront (WCZ, WPDZ, EWPZ)","#3f86b0","#b4d2e2",/^(WCZ|WPDZ|EWPZ)/),nn("Industrial (I)","#8a72ad","#cfc4de",/^I-/),nn("Open space (OS)","#6fa05a","#c3d9b8",/^OS/),nn("Site-specific agreement (C)","#8d9a9c","#d0d6d7",/^C\d/),nn("Other","#b5b8b4","#dcdedb",/.*/)],q0=[nn("Houses, 1 to 4 homes","#f0d66b","#f7eab0",/^(SINGLE|TWO|THREE|FOUR) FAMILY/),nn("Apartments and condos","#cf8f3c","#ecd2a8",/FAMILY|^CONDO|ROOMING|APARTMENT|MULTI-USE RES/),nn("Shops, offices, hotels","#c9453c","#ebb3ae",/RETAIL|OFFICE|COMMERCIAL|HOTEL|BED &|PRIVATE CLUB/),nn("Industry and storage","#8a72ad","#cfc4de",/WAREHOUSE|MANUF|WHOLESALE|INDUSTRIAL|TRANSPORT|COMMUNICATION|AUXILIARY/),nn("Public, school, church, nonprofit","#3f86b0","#b4d2e2",/GOVERN|LITERARY|RELIG|BENEV|EXEMPT/),nn("Parking lots","#5d676a","#b6bcbd",/PARKING/),nn("Vacant or land bank","#9db487","#d8e1cd",/VACANT|LAND BANK/),nn("Not recorded","#b5b8b4","#dcdedb",/.*/)],Y0=(i,t={})=>e=>t[e]??=i.find(n=>n.test.test(e||"")),Oh=Y0($0),ka=Y0(q0),xf={zones:$0,uses:q0},_f={weekday:[.8,.5,.4,.4,.7,1.7,3.9,6.4,7.1,5.8,5.3,5.7,6.2,6.2,6.6,7.5,8.5,9,7.2,5.4,4.2,3.4,2.4,1.5],weekend:[1.4,1,.8,.5,.5,.8,1.6,2.7,4,5.2,6,6.6,7,6.9,6.7,6.6,6.4,6.1,5.6,4.8,4,3.4,2.7,2]};var ft=i=>document.querySelector(i),Kt=i=>String(i??"").replace(/[&<>"']/g,t=>"&#"+t.charCodeAt(0)+";"),Fe=i=>Math.round(i).toLocaleString("en-US"),vf=i=>"$"+Fe(i),Ke=matchMedia("(max-width: 760px)").matches,wf=matchMedia("(prefers-reduced-motion: reduce)").matches,So=/shot/.test(location.hash),k={hour:16.4,play:!1,weekend:!1,season:"fall",mode:"model",sel:null,changes:new Map,labels:[],view:"after",live:!wf},te={k:1},$i,we,Nt,kh,_o,br,ye;var Z0,Qe,Ye,Ae,Wa,Un,ix,ii,Ze,be,fn,ze,vn,Ga,bf,sx,Mr,Xa,Ef,Ha,Sr,K0,Ws,Tf,Va,$s=!0,Xs=!0,rx,Af,ox,je={night:{value:0},snow:{value:0},plan:{value:0},time:{value:0}};async function vo(i,t){let e=await fetch(i);if(!e.ok)throw new Error(i+" "+e.status);if(!e.body)return e.json();let n=e.body.getReader(),s=[];for(;;){let{done:r,value:o}=await n.read();if(r)break;s.push(o),vo.got=(vo.got||0)+o.length,ft("#bar").style.width=Math.min(92,vo.got/27e3)+"%",ft("#loadn").textContent=(vo.got/1e6).toFixed(1)+" MB of map data"}return JSON.parse(await new Blob(s).text())}var yf=()=>new Promise(i=>setTimeout(i));async function _E(){let i,t;if([$i,we,Nt,i,kh,_o,t]=await Promise.all(["city","parcels","net","roofs","fields","streets","bridges"].map(c=>vo(`data/${c}.json`))),Ig(Nt,Ra(Nt)),i.buildings!==$i.buildings.length)throw new Error("roofs.json does not match city.json. Run scripts/roofs.py again.");ft("#loadn").textContent="Raising 4,592 buildings",await yf(),ye=Og($i,kh.terrain),Z0=Bg($i,ye),vE(),Ha=kg($i,we,ye,Ke?2048:4096),Ha.draw(),fn.initTexture?.(Ha.tex);let e=new ue({map:Ha.tex,alphaTest:.5,roughness:.95,polygonOffset:!0,polygonOffsetFactor:.6,polygonOffsetUnits:2});yo(e,0),Xi(new ae(ye.geo,e),0,1),Xi(new ae($g($i,ye),new ue({vertexColors:!0,roughness:.9,side:2})),0,1),Qe=Hg($i,we,ye,i.roofs,Nt,Ke),K0=Yg(je),Qe.mesh=Xi(new ae(Qe.geo,K0),1,1),await yf(),Ye=Xg(Nt,ye,Z0,_o.covered,t),Ws=new ue({vertexColors:!0,roughness:.92}),gf(Ws,je,1,.26);let n=new ue({vertexColors:!0,roughness:.95});yo(n,.7),Object.assign(n,{polygonOffset:!0,polygonOffsetFactor:.35,polygonOffsetUnits:1}),Ye.walkMesh=Xi(new ae(Ye.walk,n),0,1),Ye.mesh=Xi(new ae(Ye.road,Ws),0,1),Ye.markMesh=Xi(new ae(Ye.mark,new ue({vertexColors:!0,roughness:.8})),0,1),Xi(new ae(Ye.deck,new ue({vertexColors:!0,side:2})),1,1),Xi(new ae(qg($i,ye),new ue({vertexColors:!0,side:2})),0,1);let s=R0(kh,ye),r=new ue({vertexColors:!0,roughness:.95});yo(r,.5),Object.assign(r,{polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),Xi(new ae(s.flat,r),0,1),Xi(new ae(s.up,new ue({vertexColors:!0,roughness:.8,side:2})),1,1),br=D0(_o,{...ye,h:(c,l)=>Ye.lift(c,l)??ye.h(c,l)},Ke),br.roads.material=Ws,yo(br.sidewalks.material,.7),Ze.add(br.group),yE(),Va={g:new on},Ze.add(Va.g),AE();let o=fo(Nt.od),a=Nt.zones.length;ii=new Float64Array(a*a);for(let c=0;c<a*a;c++)ii[c]=(o[c*2]|o[c*2+1]<<8)/20;ft("#loadn").textContent="Working out where traffic goes",await yf(),Ae=new ps(Ze,Nt,Ke?700:1800),Ae.rules(_o),Ae.night=je.night,Ae.mesh.material=Ae.material(),Ae.ground=(c,l)=>(Ye.lift(c,l)??ye.h(c,l))+.36,Un=await ME(new Map),ix=Un,Rf(Un),Wa=new Ih(Ze,ye),vo("data/transit.json").then(c=>Ae.useTimetable(c)).then(()=>Wa.plan(Nt,Ae)).catch(c=>console.warn("buses or walkers did not load",c)),Ef=X0(ft("#names"),Nt,we,Qe.list,ye,CE),DE(),Ai(k.hour),Eo(k.season),qs("model"),cx(!0),ft("#bar").style.width="100%",document.body.classList.add("ready"),requestAnimationFrame(gx),!wf&&!So&&bE()}var Xi=(i,t,e)=>(i.castShadow=!!t,i.receiveShadow=!!e,i.matrixAutoUpdate=!1,Ze.add(i),i);function vE(){fn=new th({canvas:ft("#c"),antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:So}),fn.setPixelRatio(Math.min(devicePixelRatio,1.6)),fn.shadowMap.enabled=!0,fn.shadowMap.type=cr,fn.shadowMap.autoUpdate=!1,fn.toneMapping=ga,Ze=new As,Xa=Ze.fog=new Qo("#cfd9dc",3500,11e3),be=new kn(32,1,4,16e3),ze=new oh(be,ft("#c")),Object.assign(ze,{enableDamping:!0,dampingFactor:.09,maxPolarAngle:1.46,minDistance:70,maxDistance:7200,screenSpacePanning:!1,zoomToCursor:!0,zoomSpeed:1.3}),ze.addEventListener("change",()=>{$s=Xs=!0}),ze.addEventListener("start",()=>{Dn=null}),Ga=new da("#dfeaf0","#8c866f",1.3),vn=new pa("#fff",3),vn.castShadow=!0,vn.shadow.mapSize.set(Ke?2048:4096,Ke?2048:4096),vn.shadow.bias=-4e-4,vn.shadow.normalBias=.6,Ze.add(Ga,vn,vn.target),bf=k0(),Ze.add(bf),sx=new Uh(fn,Ze),Ke||(Mr=new Fh(fn,$i.meta.frame)),Sr=new ae(new ss(12500,48).rotateX(-Math.PI/2),W0(je)),Sr.position.y=.55,Sr.receiveShadow=!0,Ze.add(Sr),addEventListener("resize",Mf),Mf()}function Mf(){let i=innerWidth,t=innerHeight;fn.setSize(i,t,!1),be.aspect=i/t,be.updateProjectionMatrix(),$s=!0}var yo=(i,t,e)=>gf(i,je,t,e);function yE(){let i=$i.trees,t=i.length/4,e=[[],[]];for(let h=0;h<t;h++)e[i[h*4+2]===5?1:0].push(h);let n=(h,d,u)=>{let f=new Ni(u*.7,u,d,5,1,!0).toNonIndexed();return f.translate(0,d/2,0),f},s=(h,d,u)=>{h=h.index?h.toNonIndexed():h;let f=[...h.attributes.position.array,...d.attributes.position.array],p=[...h.attributes.normal.array,...d.attributes.normal.array],x=h.attributes.position.count,g=d.attributes.position.count,m=[];for(let v=0;v<x;v++)m.push(1);for(let v=0;v<g;v++)m.push(0);let _=new tn;return _.setAttribute("position",new he(f,3)),_.setAttribute("normal",new he(p,3)),_.setAttribute("leaf",new he(m,1)),_},r=()=>{let h=[],d=[],u=new F,f=new Ie,p=new F(0,1,0);for(let g=0;g<9;g++){let m=g*2.4,_=.35+.55*(g%3)/3+.1,v=.34+.16*hi(g+3),y=new rs(.016,v,3,1,!0).toNonIndexed();y.translate(0,v/2,0),f.setFromUnitVectors(p,u.set(Math.cos(m)*Math.sin(_),Math.cos(_),Math.sin(m)*Math.sin(_))),y.applyQuaternion(f),y.translate(0,.3+.028*g,0),h.push(...y.attributes.position.array),d.push(...y.attributes.normal.array)}let x=new rs(.026,.62,4,1,!0).toNonIndexed();return x.translate(0,.62,0),h.push(...x.attributes.position.array),d.push(...x.attributes.normal.array),{P:h,N:d}},o=new ca(.5,Ke?1:2),a=o.attributes.position;for(let h=0;h<a.count;h++){let[d,u,f]=[a.getX(h),a.getY(h),a.getZ(h)],p=.93+.2*Math.sin(d*9+1)*Math.sin(u*8+2)*Math.cos(f*9)+.07*(hi(Math.round(d*50)+Math.round(u*50)*7+Math.round(f*50)*13)-.5);a.setXYZ(h,a.getX(h)*p,a.getY(h)*p*.95+.62,a.getZ(h)*p)}o.computeVertexNormals();for(let h=0,d=o.attributes.normal;h<d.count;h++){let u=new F(a.getX(h),a.getY(h)-.55,a.getZ(h)).normalize().lerp(new F(d.getX(h),d.getY(h),d.getZ(h)),.2).normalize();d.setXYZ(h,u.x,u.y,u.z)}let c=new rs(.3,.9,7).translate(0,.55,0),l=[s(o,n(0,.35,.035)),s(c,n(0,.2,.03))];{let h=l[0],d=r(),u=(p,x,g)=>h.setAttribute(p,new he([...h.attributes[p].array,...x],g)),f=d.P.length/3;u("position",d.P,3),u("normal",d.N,3),u("leaf",new Array(f).fill(.25),1)}je.leaf={value:1},Tf=e.map((h,d)=>{let u=new ue({roughness:1});u.onBeforeCompile=m=>{m.uniforms.uL=je.leaf,m.uniforms.uT=je.time,m.uniforms.uS=je.snow,m.vertexShader=m.vertexShader.replace("#include <common>",`#include <common>
attribute float leaf;varying float vF;varying vec3 vP;varying float vI;uniform float uL,uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vF=leaf;vP=position;vI=fract(instanceMatrix[3].x*.137+instanceMatrix[3].z*.071)*40.;${z0}${d?"":"if((leaf>.5&&uL<.5)||(leaf>.1&&leaf<.5&&uL>.5))transformed=vec3(0.,.1,0.);"}`),m.fragmentShader=m.fragmentShader.replace("#include <common>",`#include <common>
varying float vF;varying vec3 vP;varying float vI;uniform float uL,uS;`+H0).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+V0).replace("#include <color_fragment>",`#include <color_fragment>
if(vF<.5)diffuseColor.rgb=mix(vec3(.17,.13,.10),vec3(.42,.38,.35),uS*.4);else{ ${G0} diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.85,.89,.92),uS*${d?".55":".25"}*step(.6,vP.y)); }`)};let f=new Pn(l[d],u,h.length),p=new ne,x=new Ie,g=new F(0,1,0);if(h.forEach((m,_)=>{let v=i[m*4]/10,y=i[m*4+1]/10,M=i[m*4+3],w=hi(m),b=(d?5:4)+M*.34+w*2.2,S=b*(d?1:.62+w*.22);p.compose(new F(v,ye.h(v,y)-.1,y),x.setFromAxisAngle(g,w*6.28),new F(S,b,S)),f.setMatrixAt(_,p)}),f.castShadow=!0,f.receiveShadow=!0,f.frustumCulled=!1,f.ids=h,!d){let m=f.customDepthMaterial=new Is;m.onBeforeCompile=_=>{_.uniforms.uL=je.leaf,_.vertexShader=_.vertexShader.replace("#include <common>",`#include <common>
attribute float leaf;uniform float uL;`).replace("#include <begin_vertex>",`#include <begin_vertex>
if((leaf>.5&&uL<.5)||(leaf>.1&&leaf<.5&&uL>.5))transformed=vec3(0.,.1,0.);`)}}return Ze.add(f),f})}var ax={winter:[15,"#cfd3cf","#c8ccc8"],spring:[110,"#8fae5a","#a6c06a"],summer:[196,"#4f7a3a","#5f8a42"],fall:[288,"#b8632c","#d39a35"]};function Ai(i){k.hour=(i+24)%24;let t=ax[k.season][0],e=.7622,n=-.4093*Math.cos(2*Math.PI*(t+10)/365),s=t>66&&t<305?1:0,r=(k.hour-s+.316-12)*Math.PI/12,o=Math.asin(Math.sin(e)*Math.sin(n)+Math.cos(e)*Math.cos(n)*Math.cos(r)),a=Math.atan2(Math.sin(r),Math.cos(r)*Math.sin(e)-Math.tan(n)*Math.cos(e)),c=new F(-Math.sin(a)*Math.cos(o),Math.sin(o),Math.cos(a)*Math.cos(o)),l=o*57.3,h=ki.smoothstep(l,-5,9),d=ki.smoothstep(l,-6,2)*(1-ki.smoothstep(l,6,24)),u=(x,g,m)=>new At(x).lerp(new At(g),m);k.dir=c,l<-3&&(k.dir=new F(.45,.8,.35).normalize());let f=ki.smoothstep(l,-1.5,14);vn.color=l<-3?new At("#8fb0e0"):u("#fff4e2","#ff9a55",d),vn.intensity=l<-3?.3:4.7*f+.12,Ga.intensity=.16+.3*h,Ga.color=u("#31456b","#dbe8f0",h),Ga.groundColor=u("#1a2130","#a8a290",h),F0(l,c),sx.update(l,c),Ze.environmentIntensity=.92+.8*(1-h),Xa.color=ms.aHor.value.clone(),Sr.material.color=u("#081a24","#1f5c68",h),je.night.value=1-ki.smoothstep(l,-5,7),Ws&&(Ws.emissive.set("#e6c8a4"),Ws.emissiveIntensity=je.night.value*(k.mode==="traffic"?0:.055)),br?.night(je.night.value),fn.toneMappingExposure=1.1+je.night.value*.7,Xs=$s=!0,Ae?.setHour(k.hour,k.weekend?"saturday":"weekday");let p=lx();Ae&&Math.abs(p-(k.lv??-1))>.02&&(k.lv=p,Ae.setLevel(p),k.mode==="traffic"&&qa()),NE()}var zh=i=>{let t=_f[k.weekend?"weekend":"weekday"],e=Math.floor(i)%24,n=i-Math.floor(i);return t[e]*(1-n)+t[(e+1)%24]*n},lx=()=>zh(k.hour)/(.09*100);function Eo(i){k.season=i,je.snow.value=i==="winter"?1:0,je.leaf.value=i==="winter"?0:1;let[,t,e]=ax[i],n=new At(t),s=new At(e),r=new At,o=["#8f4a38","#a8713f","#b39549","#7a573d","#6f7d4a","#7f864f","#9a6040","#61734a"].map(a=>new At(a));Tf.forEach((a,c)=>{a.ids.forEach((l,h)=>{let d=hi(l+5);c?r.set("#2f5238").lerp(new At("#466a45"),d):i==="fall"?r.copy(o[d*8|0]).multiplyScalar(.85+hi(l)*.3):r.copy(n).lerp(s,d).multiplyScalar(.85+hi(l)*.3),a.setColorAt(h,r)}),a.instanceColor.needsUpdate=!0}),document.querySelectorAll("[data-season]").forEach(a=>a.setAttribute("aria-pressed",a.dataset.season===i)),Ai(k.hour)}var Dn=null,$a={home:[[60,0,260],3350,.93,-.5],"Old Port":[[620,0,190],560,1,-.9],Downtown:[[120,0,10],720,1.02,-.35],"West End":[[-1020,0,690],720,.95,.35],"Munjoy Hill":[[1420,0,-900],820,.98,-.8],Bayside:[[250,0,-560],760,.95,2.5],Waterfront:[[330,0,620],640,1.12,-.2]};function di([i,t,e,n],s){let r=new F(i[0],ye.h(i[0],i[2]),i[2]),o=new F().setFromSphericalCoords(t,e,n).add(r);if(s||wf||So){ze.target.copy(r),be.position.copy(o),ze.update(),$s=Xs=!0;return}Dn={t:0,a:ze.target.clone(),b:r,p:be.position.clone(),q:o,dur:1.5}}var cx=i=>di(Ke?[[60,0,200],5200,.8,-.5]:$a.home,i);function bE(){let[i,t,e,n]=Ke?[[60,0,200],5200,.8,-.5]:$a.home;di([i,t*1.5,e*.72,n-.5],!0),Dn=null,di([i,t,e,n]),be.position.setFromSphericalCoords(t*1.5,e*.72,n-.5).add(ze.target),Dn={t:0,a:ze.target.clone(),b:ze.target.clone(),p:be.position.clone(),q:new F().setFromSphericalCoords(t,e,n).add(ze.target),dur:3}}async function ME(i,t){let e=Ra(Nt,i),n=await ah(e,Nt.zones,ii,{iters:14,tick:t}),s=new Float64Array(Nt.edges.length),r=new Float64Array(Nt.edges.length),o=new Uint8Array(Nt.edges.length);for(let c=0;c<e.m;c++)s[e.edge[c]]+=n.v[c],r[e.edge[c]]+=e.cap[c],o[e.edge[c]]|=e.dir[c]>0?1:2;let a=0;return Nt.edges.forEach((c,l)=>a+=s[l]*c.len),{g:e,r:n,ev:s,cp:r,both:o,vht:n.vht,lost:n.lost,vmt:a/1609.34}}function Rf(i){ix=i,Ae.both=i.both.map(t=>t===3?1:0),Ae.setFlows(i.g,Nt.zones,i.od||ii,i.r),Ae.arcOf=new Map;for(let t=0;t<i.g.m;t++)Ae.arcOf.set(i.g.edge[t]*2+(i.g.dir[t]>0?1:0),t);k.lv=-1,Ai(k.hour)}var bo=(i,t)=>Math.max(0,Nt.edges[i].v*.09+(t===Un?0:t.ev[i]-Un.ev[i]))*(t.cp[i]?1:0),Cf=()=>te.recalc?.(),Hh=(i,t,e)=>{let n=new Map(k.changes);i.forEach(r=>{let o=Nt.edges[r],a=ti(o);t==="reset"||t==="two"&&a.f&&a.b||t==="fwd"&&a.f&&!a.b?k.changes.delete(r):k.changes.set(r,t)}),k.undo=(k.undo||[]).concat([[n,k.labels.slice()]]).slice(-20),k.labels=k.labels.filter(r=>!r.ids.some(o=>i.includes(o)));let s=i.filter(r=>k.changes.has(r));s.length&&k.labels.push({ids:s,text:e}),Cf()};function SE(i){let t=Qe.geo.attributes.color.array;if(!i)t.set(Qe.base);else for(let e of Qe.list){let n=i(e);for(let s=e.start;s<e.end;s++)t[s*3]=n[0]*255,t[s*3+1]=n[1]*255,t[s*3+2]=n[2]*255}Qe.geo.attributes.color.needsUpdate=!0,je.plan.value=i?1:0,$s=Xs=!0}var wo=(i,t)=>{t=Math.min(.9999,Math.max(0,t))*(i.length-1);let e=t|0,n=i[e],s=i[e+1]||n;return n.map((r,o)=>r+(s[o]-r)*(t-e))},wE=["#3f9e86","#8fb35a","#d9b92f","#dd7a2e","#ab2038"].map($t),EE=["#0b7f8f","#86bcc2","#8b9092","#e08fbf","#b5157a"].map($t),J0=["#f3e7c3","#e7c27d","#d08c4a","#9c4a3c","#54233b"].map($t),TE=$t("#8b9092");function qa(){let i=Ye.road.attributes.color.array;if(k.mode!=="traffic")i.set(Ye.base),k.mode==="parking"&&te.paintParking?.(i,Ye.nodeR);else{let t=([o,a],c)=>{for(let l=o;l<a;l++)i[l*3]=c[0]*255,i[l*3+1]=c[1]*255,i[l*3+2]=c[2]*255},e=new Map,n=k.after&&k.view==="diff",s=k.view==="before"?Un:k.after||Un,r=lx();Nt.edges.forEach((o,a)=>{let c=n?bo(a,k.after)-bo(a,Un):0,l=n?wo(EE,.5+Math.sign(c)*Math.min(.5,Math.sqrt(Math.abs(c)/600)*.5)):s.cp[a]?wo(wE,bo(a,s)*r/s.cp[a]/1.05):$t("#1f2a2e");t(o.r,l);let h=n?Math.abs(c):bo(a,s)/(s.cp[a]||1);for(let d of[o.a,o.b])e.get(d)?.[0]>=h||e.set(d,[h,l])}),Ye.nodeR.forEach((o,a)=>o&&t(o,e.get(a)?.[1]||TE))}Ye.road.attributes.color.needsUpdate=!0,Ye.markMesh.visible=k.mode!=="traffic",Ws.emissiveIntensity=k.mode==="traffic"?0:je.night.value*.055,$s=!0}function qs(i){k.mode=i,Ye.road.setIndex(/traffic|parking/.test(i)?Ye.all:Ye.part),document.querySelectorAll("[data-mode]").forEach(s=>s.setAttribute("aria-pressed",s.dataset.mode===i));let t=s=>we[s],e=$t("#e4e3dc"),n={model:null,zoning:s=>Oh(s[10]).soft,use:s=>ka(s[3]).soft,value:s=>{let r=(s[8]+s[9])/(s[15]||1);return r?"#"+new At(...wo(J0,Math.log2(r/15+1)/5)).lerp(new At("#fff"),.45).getHexString():"#dedede"},traffic:()=>"#dfe0da",parking:()=>"#dfe0da",heights:(s,r)=>te.lotColor?.(r)||"#dedede"}[i];Ha.draw(n),SE({model:null,zoning:s=>s.p<0?e:$t(Oh(t(s.p)[10]).color),use:s=>s.p<0?e:$t(ka(t(s.p)[3]).color),value:s=>{let r=t(s.p),o=r&&(r[8]+r[9])/(r[15]||1);return o?wo(J0,Math.log2(o/15+1)/5):e},traffic:()=>$t("#eeece4"),parking:()=>$t("#eeece4"),heights:s=>s.p<0?e:$t(te.lotColor?.(s.p)||"#dedede")}[i]),qa(),Tf.forEach(s=>s.visible=i==="model"),hx(),Gh()}function hx(){let i=ft("#legend"),t=(n,s)=>`<li><i style="background:${n}"></i>${Kt(s)}</li>`,e=(n,s,r)=>`<div class="grad" style="background:linear-gradient(90deg,${n})"></div><div class="ends"><span>${s}</span><span>${r}</span></div>`;i.hidden=k.mode==="model",i.classList.toggle("big",/zoning|use|heights/.test(k.mode)),i.innerHTML={model:"",parking:te.legend?.("parking")||"",heights:te.legend?.("heights")||"",zoning:`<h2>Zoning</h2><ul>${xf.zones.map(n=>t(n.color,n.name)).join("")}</ul><p>City zoning map, May 1, 2026.</p>`,use:`<h2>Land use</h2><ul>${xf.uses.map(n=>t(n.color,n.name)).join("")}</ul><p>City assessor records.</p>`,value:`<h2>Assessed value per square foot of land</h2>${e("#f3e7c3,#e7c27d,#d08c4a,#9c4a3c,#54233b","$0","$465 or more")}<p>City assessor records. Not a sale price.</p>`,traffic:k.after&&k.view==="diff"?`<h2>More or less traffic?</h2>${e("#0b7f8f,#86bcc2,#8b9092,#e08fbf,#b5157a","Less","More")}<p>Our estimate. Pink streets get busier. Teal streets get quieter. The strongest colors mean about 600 cars an hour.</p>`:`<h2>How full each street is</h2>${e("#3f9e86,#8fb35a,#d9b92f,#dd7a2e,#ab2038","Flowing","Full")}<p>State traffic figures for 2025, shaped to this hour with a typical daily pattern.</p>`}[k.mode]}function AE(){let i=(e,n,s)=>{let r=new Map;return e.forEach((o,a)=>{let c=n(o,a);for(let l=Math.floor(c[0]/s);l<=Math.floor(c[2]/s);l++)for(let h=Math.floor(c[1]/s);h<=Math.floor(c[3]/s);h++){let d=l*4096+h;(r.get(d)||r.set(d,[]).get(d)).push(a)}}),(o,a)=>r.get(Math.floor(o/s)*4096+Math.floor(a/s))||[]};Af=i(Qe.list,e=>e.box,30);let t=e=>{let n=e.map(r=>r[0]),s=e.map(r=>r[1]);return[Math.min(...n),Math.min(...s),Math.max(...n),Math.max(...s)]};we.forEach(e=>{e.R=e[0].map(ei),e.box=t(e.R.flat())}),rx=i(we,e=>e.box,60),ox=i(Nt.edges,e=>{let n=t(e.P);return[n[0]-30,n[1]-30,n[2]+30,n[3]+30]},60)}var Pf=(i,t)=>{let e=-1,n=1e12;for(let s of rx(i,t))we[s].R.some(r=>po(r,i,t))&&we[s][15]<n&&(e=s,n=we[s][15]);return e};function RE(i,t,e){let n=-1,s=1e9;for(let r of ox(i,t)){let o=Nt.edges[r];for(let a=1;a<o.P.length;a++){let c=o.P[a-1],l=o.P[a],h=l[0]-c[0],d=l[1]-c[1],u=Math.max(0,Math.min(1,((i-c[0])*h+(t-c[1])*d)/(h*h+d*d||1))),f=Math.hypot(i-c[0]-h*u,t-c[1]-d*u)-o.w/2;f<s&&(s=f,n=r)}}return s<e?n:-1}function CE(i,t,e,n){let s=n.x-i,r=n.y-t,o=n.z-e,a=Math.hypot(s,r,o),c=Math.min(a,a*75/Math.max(1,r));for(let l=3;l<c;l+=3){let h=i+s*l/a,d=t+r*l/a,u=e+o*l/a;for(let f of Af(h,u)){let p=Qe.list[f];if(d<p.top&&po(p.ring,h,u))return!0}}return!1}function ux(i,t){let e=new lr;e.setFromCamera(new Ut(i/innerWidth*2-1,1-t/innerHeight*2),be);let n=e.ray.origin,s=e.ray.direction;if(s.y>-.01)return null;let r=Math.max(0,(70-n.y)/s.y),o=/traffic|parking/.test(k.mode);for(let a=0;a<6e3;a++,r+=.8){let c=n.x+s.x*r,l=n.y+s.y*r,h=n.z+s.z*r;if(l<-1)break;if(!o)for(let d of Af(c,h)){let u=Qe.list[d];if(l<u.top&&po(u.ring,c,h))return{kind:"lot",b:d,p:u.p}}if(l<=Math.max(.5,ye.h(c,h))+.2){let d=RE(c,h,o?14+r*.004:1.5);if(d>=0)return{kind:"street",e:d,x:c,z:h};let u=Pf(c,h);return u>=0?{kind:"lot",b:-1,p:u}:null}}return null}var Ba=$t("#c21583");function qi(i,t){if(k.sel=i,Gh(),gs(),t&&i){let e=i.kind==="lot"?we[i.p].box:(()=>{let n=Nt.edges[i.e].P,s=n[n.length>>1];return[s[0],s[1],s[0],s[1]]})();di([[(e[0]+e[2])/2,0,(e[1]+e[3])/2],i.kind==="lot"?330:520,.95,ze.getAzimuthalAngle()])}}function Gh(){for(let n of Va.g.children)n.geometry.dispose();Va.g.clear();let i=(n,s=1)=>{let r=n.build(),o=new ae(r,new ai({vertexColors:!0,side:2,transparent:s<1,opacity:s,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}));o.renderOrder=3,Va.g.add(o)},t=(n,s)=>{let r=new Le,o=Nt.edges[n],a=o.w/2+.6;Ye.ribbon(r,o,-a,a,.62,Ba),i(r,s)};if(k.mode==="traffic"){let n=new Le;k.changes.forEach((s,r)=>{let o=Nt.edges[r],a=o.w/2;Ye.ribbon(n,o,-a-3.4,-a-1.2,.7,Ba),Ye.ribbon(n,o,a+1.2,a+3.4,.7,Ba)}),n.count&&i(n)}else k.changes.forEach((n,s)=>t(s,.55));let e=k.sel;if(e?.kind==="street"&&(k.whole?dx(e.e):[e.e]).forEach(n=>t(n,.9)),e?.kind==="lot"){let n=(s,r,o,a)=>{let c=new Le;s.forEach((l,h)=>{let d=s[(h+1)%s.length],u=Math.hypot(d[0]-l[0],d[1]-l[1]);if(!u)return;let f=Math.max(1,Math.ceil(u/5)),p=-(d[1]-l[1])/u*o,x=(d[0]-l[0])/u*o;for(let g=0;g<f;g++){let m=[g/f,(g+1)/f].map(v=>[l[0]+(d[0]-l[0])*v,l[1]+(d[1]-l[1])*v]),_=c.count;for(let v of m)for(let y of[-1,1])c.v(v[0]+p*y,a??ye.h(v[0],v[1])+r,v[1]+x*y,0,1,0,Ba);c.tri(_,_+1,_+2),c.tri(_+1,_+3,_+2)}}),i(c)};if(e.p>=0&&we[e.p].R.forEach(s=>n(s,.7,.55)),e.b>=0){let s=Qe.list[e.b],r=new Le,o=Qe.geo.attributes.position,a=Qe.geo.index,c=new Map,l=h=>(c.has(h)||c.set(h,r.v(o.getX(h),o.getY(h),o.getZ(h),0,1,0,Ba)),c.get(h));for(let h=s.tris[0];h<s.tris[1];h+=3)r.tri(l(a.getX(h)),l(a.getX(h+1)),l(a.getX(h+2)));i(r,.42)}}$s=!0}var dx=i=>{let t=Nt.edges[i].n,e=[];return Nt.edges.forEach((n,s)=>n.n===t&&e.push(s)),e},j0={m:["Measured","ok"],e:["State estimate",""],o:["Our estimate","est"],c:["City record","ok"],p:["Published","ok"],g:["Rough guess","est"]},PE=i=>`<b class="tag ${j0[i][1]}">${j0[i][0]}</b>`,Mo=(i,t)=>`<h3>${i}${t?`<span>${t}</span>`:""}</h3>`,Te=(i,t,e,n)=>t===""||t==null?`<div><dt>${i}</dt><dd class="none">Not in the city's data</dd></div>`:`<div><dt>${i}</dt><dd>${t}${e&&e!=="c"&&e!=="s"?" "+PE(e):""}${n?`<small>${n}</small>`:""}</dd></div>`,Q0=[["p","Published height"],["o","From the assessor's floor count"],["o","From the number of homes"],["g","Typical for this kind of building"],["o","From assessed building value"],["m","From a 2020 laser scan"]],Sf=i=>i?i[0]+i.slice(1).toLowerCase().replace(/ w- adu/," with small second unit"):"";function gs(){IE(),te.card?.(k.sel)}function IE(){let i=ft("#info"),t=k.sel;if(i.hidden=!t,document.body.classList.toggle("picked",!!t),!t)return;let e=(n,s)=>`<header><div><h2>${Kt(n)}</h2><p>${s}</p></div><button class="x" id="close" aria-label="Close details"><svg viewBox="0 0 20 20"><path d="M5 5l10 10M15 5L5 15"/></svg></button></header>`;if(t.kind==="lot"){let n=Qe.list[t.b],s=we[t.p],r=n&&`<section>${Mo("Building","City records unless marked")}<dl>${Te("Height",Fe(n.h*3.2808)+" ft",Q0[n.method][0],n.method?Q0[n.method][1]:"")}${n.floors?Te("Floors",n.floors,n.method===5?"o":n.method<2?n.method?"c":"p":"o"):""}${Te("Footprint",Fe(LE(n.ring)*10.764)+" sq ft","c")}${s?Te("Built",s[7]||"","c"):""}${n.fact?Te("Walls",n.fact[1],"p","Source: "+n.fact[2]):""}</dl></section>`;if(!s)i.innerHTML=e("Building","No matching tax lot")+r;else{let o=Oh(s[10]),a=s[8]+s[9];i.innerHTML=e(s[13]||s[2]||"Lot without an address",Kt(s[13]?s[2]:Sf(s[3])))+`<section>${Mo("Lot","City records")}<dl>${Te("Current use",Kt(Sf(s[3])),"c")}${Te("Lot size",s[4]?Fe(s[4])+" sq ft":Fe(s[15])+" sq ft",s[4]?"c":"o")}${Te("Homes",s[5]||"","c")}${Te("Assessed value",a?vf(a):"","c",a?`Land ${vf(s[8])}, building ${vf(s[9])}`:"")}${Te("City lot number",Kt(s[1]),"")}</dl></section>${r||""}<section>${Mo("Rules that apply here","City maps")}<dl>${Te("Zone",`<i class="dot" style="background:${o.color}"></i>${Kt(s[10])} <small>${Kt(o.name)}</small>`,"c")}${Te("Extra rules",Kt(s[11].split(";").filter(Boolean).join(", "))||"None mapped","c")}${Te("Historic district",s[12]?Kt(s[12]):"No","c")}</dl><div id="rules"></div></section>`}}else{let n=Nt.edges[t.e],s=ti(n,k.changes.get(t.e)),r=k.after||Un,o=bo(t.e,Un)*te.k,a=bo(t.e,r)*te.k,c=k.changes.has(t.e),l=dx(t.e),h=ti(n),d=n.P,u=d[d.length-1][0]-d[0][0],f=d[d.length-1][1]-d[0][1],p=(v,y)=>["east","southeast","south","southwest","west","northwest","north","northeast"][Math.round(Math.atan2(y,v)/Math.PI*4+8)%8],x=p(u,f),g=p(-u,-f),m=!s.f&&!s.b?"Closed":s.f&&s.b?"Two-way":"One-way "+(s.f?x:g),_=(v,y,M)=>`<button data-set="${v}" aria-pressed="${M}">${y}</button>`;i.innerHTML=e(n.n,n.cls==="Local"?"Local street":Kt({"Major Collector":"Busy connecting street","Minor Arterial":"Main street","Other Principal Arterial":"Main road",Interstate:"Interstate highway"}[n.cls]||n.cls))+`<section><h3>Change this street</h3><label class="check"><input type="checkbox" id="whole" ${k.whole?"checked":""}> All of ${Kt(n.n)}</label><div class="opts${c?" ch":""}">${_("two","Two-way",!!(s.f&&s.b))}${_("fwd","One-way "+x,!!(s.f&&!s.b))}${_("rev","One-way "+g,!!(!s.f&&s.b))}${_("closed","Closed",!s.f&&!s.b)}</div>${c?'<button class="link" data-set="reset">Put it back to how it is today</button>':""}</section><section><h3>Traffic</h3><dl>${Te("Cars per day",Fe(n.v),n.m?"m":"e",`2025 figure${n.lc?`, last counted in ${n.lc}`:", no count on record"}`)}${Te(te.now?.[0]||"Busiest hour",Fe(o),"o",te.now?.[1]||"9% of the day, a common planning rule")}${k.after?Te(te.now?.[2]||"With your changes",`${Fe(a)}<small class="chg">${te.delta?.(o,a)||""}</small>`,"o"):""}</dl></section><section>${Mo("Street","State records unless marked")}<dl>${Te("Direction",m)}${Te("Lanes",s.f+s.b||"0")}${Te("Speed limit",n.sp+" mph",n.spm?"c":"g",n.spm?"":"No posted limit in the data")}${Te("Can carry",r.cp[t.e]?Fe(r.cp[t.e])+" cars an hour":"0")}</dl></section>`,ft("#whole").onchange=v=>{k.whole=v.target.checked,Gh()},i.querySelectorAll("[data-set]").forEach(v=>v.onclick=()=>{let y=v.dataset.set,M=k.whole?l:[t.e],w=y;if(k.whole&&(y==="fwd"||y==="rev")){let b=y==="fwd"?[u,f]:[-u,-f],S=new Map(k.changes);k.undo=(k.undo||[]).concat([[S,k.labels.slice()]]),M.forEach(R=>{let A=Nt.edges[R].P,I=A[0],C=A[A.length-1],H=(C[0]-I[0])*b[0]+(C[1]-I[1])*b[1]>=0?"fwd":"rev",N=ti(Nt.edges[R]);(H==="fwd"?N.f&&!N.b:!N.f&&N.b)?k.changes.delete(R):k.changes.set(R,H)}),k.labels=k.labels.filter(R=>!R.ids.some(A=>M.includes(A))),k.labels.push({ids:M,text:`${n.n} one-way ${y==="fwd"?x:g}`}),Cf();return}Hh(M,w,`${n.n} ${y==="two"?"two-way":y==="closed"?"closed":"one-way "+(y==="fwd"?x:g)}${k.whole||l.length===1?"":" (one block)"}`)})}ft("#close").onclick=()=>qi(null)}var LE=i=>Math.abs(i.reduce((t,e,n)=>{let s=i[(n+1)%i.length];return t+e[0]*s[1]-s[0]*e[1]},0)/2),fx=()=>te.panel?.();function px(){k.want&&k.after&&(k.view=k.want,k.want=null,fx()),k.mode==="traffic"&&qa(),hx(),Gh(),k.sel?.kind==="street"&&gs(),te.changed?.(),ft("#undo").hidden=!k.undo?.length}function NE(){let i=Math.floor(k.hour),t=Math.floor((k.hour-i)*60/5)*5;ft("#clock").textContent=`${i%12||12}:${String(t).padStart(2,"0")} ${i<12?"AM":"PM"}`;let e=ft("#time");(document.activeElement!==e||k.play)&&(e.value=k.hour),e.setAttribute("aria-valuetext",ft("#clock").textContent),Ae&&(ft("#carn").textContent=`${Fe(Ae.modelled)} cars moving`);let n=k.hour/24*100;ft("#nowline").setAttribute("x1",n),ft("#nowline").setAttribute("x2",n)}function tx(){let i=_f[k.weekend?"weekend":"weekday"];ft("#prof").setAttribute("d","M0 30 "+Array.from({length:49},(t,e)=>{let n=e/2;return`L${(n/24*100).toFixed(1)} ${(30-zh(n%24)/9*26).toFixed(1)}`}).join(" ")+" L100 30Z")}function DE(){document.querySelectorAll("[data-mode]").forEach(h=>h.onclick=()=>qs(h.dataset.mode)),document.querySelectorAll("[data-season]").forEach(h=>h.onclick=()=>Eo(h.dataset.season)),ft("#time").oninput=h=>Ai(+h.target.value),ft("#wk").onchange=h=>{k.weekend=h.target.value==="weekend",tx(),k.lv=-1,Ai(k.hour)},ft("#play").onclick=()=>{k.play=!k.play,ft("#play").setAttribute("aria-pressed",k.play),ft("#play").setAttribute("aria-label",k.play?"Pause the day":"Play the day")},ft("#undo").onclick=()=>{let h=k.undo.pop();h&&(k.changes=h[0],k.labels=h[1],Cf())},ft("#homeb").onclick=()=>cx(),ft("#nameb").onclick=()=>ft("#nameb").setAttribute("aria-pressed",Ef.toggle());for(let[h,d]of[["#zin",.62],["#zout",1.6]])ft(h).onclick=()=>{let u=be.position.clone().sub(ze.target),f=Math.min(7e3,Math.max(80,u.length()*d));Dn={t:0,a:ze.target.clone(),b:ze.target.clone(),p:be.position.clone(),q:u.setLength(f).add(ze.target),dur:.4}};ft("#place").onchange=h=>{$a[h.target.value]&&di($a[h.target.value]),h.target.value=""};let i=ft("#about");ft("#aboutb").onclick=()=>i.showModal(),ft("#aboutx").onclick=()=>i.close(),i.onclick=h=>h.target===i&&i.close(),ft("#fit").textContent=`The model's busiest-hour flows explain ${Math.round(Nt.fit.measured.r2*100)}% of the variation in ${Nt.fit.measured.n} measured street directions, with a typical error of ${Math.round(Nt.fit.measured.rmse)}%. It was tuned to those same counts, so this shows fit, not proof that it predicts the future.`,Ke&&(ft("#plan").classList.remove("open"),ft("#planb").setAttribute("aria-expanded",!1));let t=ft("#c"),e=null;t.addEventListener("pointerdown",h=>e=[h.clientX,h.clientY,performance.now()]),t.addEventListener("pointerup",h=>{e&&Math.hypot(h.clientX-e[0],h.clientY-e[1])<6&&performance.now()-e[2]<600&&h.button===0&&qi(ux(h.clientX,h.clientY)),e=null}),addEventListener("keydown",h=>{h.key==="Escape"&&!i.open&&(ft("#hits").hidden=!0,qi(null))});let n=[...new Set(Nt.edges.map(h=>h.n))].filter(h=>!/Rd Inv|Rinv|Ramp|Unnamed|^Cut|Crossover/.test(h)),s=ft("#q"),r=ft("#hits"),o=[],a=-1,c=()=>{r.innerHTML=o.map((h,d)=>`<li role="option" id="h${d}" aria-selected="${d===a}">${Kt(h.t)}<span>${Kt(h.s)}</span></li>`).join("")||'<li class="none">Nothing on the peninsula matches. Try a street name.</li>',r.hidden=!1,s.setAttribute("aria-expanded",!0),s.setAttribute("aria-activedescendant",a>=0?"h"+a:"")},l=h=>{r.hidden=!0,s.setAttribute("aria-expanded",!1),s.value=h.t,s.blur(),h.at?(qi(null),di([h.at,330,.95,ze.getAzimuthalAngle()])):qi(h.sel,!0)};s.oninput=()=>{let h=s.value.trim().toLowerCase();if(a=-1,h.length<2){r.hidden=!0;return}let d=n.filter(f=>f.toLowerCase().includes(h)).slice(0,4).map(f=>({t:f,s:"Street",sel:{kind:"street",e:Nt.edges.reduce((p,x,g)=>x.n===f&&(p<0||x.v>Nt.edges[p].v)?g:p,-1)}})),u=[];for(let f=0;f<we.length&&u.length<6;f++){let p=we[f];(p[2].toLowerCase().startsWith(h)||p[13].toLowerCase().includes(h))&&u.push({t:p[13]||p[2],s:p[13]?p[2]:Sf(p[3]),sel:{kind:"lot",p:f,b:Qe.list.filter(x=>x.p===f).sort((x,g)=>g.top-x.top)[0]?.i??-1}})}o=kh.places.filter(f=>f[0].toLowerCase().includes(h)).slice(0,3).map(f=>({t:f[0],s:f[1],at:[f[2],0,f[3]]})).concat(d,u).slice(0,8),c()},s.onkeydown=h=>{r.hidden||((h.key==="ArrowDown"||h.key==="ArrowUp")&&(h.preventDefault(),a=(a+(h.key==="ArrowDown"?1:-1)+o.length)%o.length,c()),h.key==="Enter"&&o.length&&l(o[Math.max(0,a)]))},r.onpointerdown=h=>{let d=h.target.closest("[role=option]");d&&(h.preventDefault(),l(o[+d.id.slice(1)]))},s.onblur=()=>setTimeout(()=>r.hidden=!0,150),tx(),fx()}var ex=0,nx=0,za=0;function mx(i){if(Dn){Dn.t=Math.min(1,Dn.t+i/Dn.dur);let n=1-(1-Dn.t)**4;ze.target.lerpVectors(Dn.a,Dn.b,n),be.position.lerpVectors(Dn.p,Dn.q,n),Xs=!0,Dn.t>=1&&(Dn=null)}ze.update();let t=be.position.distanceTo(ze.target);be.near=Math.max(2,t*.03),be.far=t+14e3,be.updateProjectionMatrix(),Xa.near=t+2200,Xa.far=t+9500,bf.position.copy(be.position),Sr.position.x=be.position.x,Sr.position.z=be.position.z;let e=ye.h(be.position.x,be.position.z)+6;if(be.position.y<e&&(be.position.y=e),k.play&&Ai(k.hour+i*.4),k.live&&(je.time.value+=i,Ae.step(i),Wa?.step(i,Ae)),Ae.draw(t),Wa?.draw(t,k.mode,k.weekend),te.frame?.(i,t),br.show(t,k.mode),br.update(Ae),Ye.markMesh.visible=k.mode!=="traffic"&&t<2200,Xs&&(nx+=i)>.06||So){nx=0,Xs=!1;let n=Math.min(2900,Math.max(130,t*.62)),s=ze.target,r=vn.shadow.camera,o=n*2/vn.shadow.mapSize.x;r.left=r.bottom=-n,r.right=r.top=n,r.near=10,r.far=9e3,r.updateProjectionMatrix(),vn.shadow.bias=-Math.min(3.6,.08+o*1.6)/8990,vn.shadow.normalBias=Math.min(.6,.03+o*.8),vn.target.position.set(Math.round(s.x/o)*o,0,Math.round(s.z/o)*o),vn.position.copy(vn.target.position).addScaledVector(k.dir,4200),vn.target.updateMatrixWorld(),vn.updateMatrixWorld(),fn.shadowMap.needsUpdate=!0}else t<700&&!k.lite&&(fn.shadowMap.needsUpdate=!0);Ef.update(be,t,ze.getPolarAngle(),k.mode),Mr?(Ze.fog=null,Mr.render(Ze,be,{range:t,exposure:fn.toneMappingExposure,look:k.mode==="model"?1:0,night:je.night.value})):fn.render(Ze,be)}function gx(i){let t=Math.min(.1,(i-ex)/1e3||.016);ex=i,!So&&!document.hidden&&(mx(t),za=t>.045?za+1:Math.max(0,za-.5),za>50&&(Mr||fn.getPixelRatio()>.9)&&(fn.getPixelRatio()>1.3||!Mr?(fn.setPixelRatio(Math.max(.85,fn.getPixelRatio()*.78)),Mf()):(Mr.dispose(),Mr=null,Ze.fog=Xa),za=0,k.lite=!0)),So||requestAnimationFrame(gx)}window.twin={S:k,goTo:di,PLACES:$a,setMode:qs,setTime:Ai,setSeason:Eo,select:qi,pick:ux,frame:mx,step:(i,t=.1)=>{for(let e=0;e<i;e++)Ae.step(t)},get cars(){return Ae},get walkers(){return Wa},get net(){return Nt},get parcels(){return we},get B(){return Qe},change:Hh,hooks:te,get after(){return k.after},get base(){return Un}};var To=_E().catch(i=>{console.error(i),ft("#load").innerHTML=`<h1>The city didn't load</h1><p>${/WebGL/i.test(i.message)?"This browser has 3D graphics turned off. Try Chrome or Safari on a computer.":"Some map data didn't arrive. Check your connection and reload the page."}</p>`}),xx=()=>{$s=Xs=!0},_x=i=>{Un=i};var kf={};fu(kf,{NEAR:()=>Wh,afterParking:()=>Ya,byEdge:()=>xs,clamp:()=>Za,closed:()=>Yi,fullAt:()=>Vh,groups:()=>Ro,hash:()=>Co,load:()=>Er,parkLine:()=>Ff,parkedFar:()=>Xh,parkedGeo:()=>Po,parkedMat:()=>$h,parkingFrame:()=>Uf,parkingLegend:()=>Of,settle:()=>Ka,spots:()=>Ri,streetParking:()=>Ja,tally:()=>qh});var Er=i=>fetch("data/"+i).then(t=>{if(!t.ok)throw Error(i+" "+t.status);return t.json()}),Za=(i,t,e)=>Math.min(e,Math.max(t,i)),Co=i=>{let t=Math.sin(i*127.1+311.7)*43758.5453;return t-Math.floor(t)},UE=await Er("parking.json");await To;var FE={d:[.34,.28,.24,.22,.22,.25,.34,.5,.68,.8,.86,.89,.92,.91,.88,.86,.85,.86,.89,.88,.8,.68,.54,.42],b:[.5,.48,.47,.47,.47,.48,.5,.56,.64,.7,.74,.77,.8,.78,.75,.74,.75,.78,.8,.78,.72,.64,.57,.52],r:[.9,.91,.92,.92,.91,.88,.82,.72,.62,.57,.55,.54,.55,.55,.56,.6,.67,.74,.79,.82,.85,.87,.89,.9]},Vh=(i,t)=>{t=(t+24)%24;let e=FE[i],n=t|0,s=e[n]+(e[(n+1)%24]-e[n])*(t-n);return k.weekend?Za(i==="d"?s*(t>9&&t<17?.9:1.04):s*1.03,0,.97):s},Ri=[],xs=new Map;for(let[i,t,e,n,s,r]of UE){let o=Nt.edges[i],a={e:i,side:t,type:e,area:n,limit:s,spots:[]},c=_o.curb[`${i},${t}`]||[];for(let[l,h]of r.entries()){if(c[l]===0)continue;let d=1;for(;d<o.S.length-1&&o.S[d]<h;)d++;let u=o.P[d-1],f=o.P[d],p=o.S[d]-o.S[d-1]||1,x=(h-o.S[d-1])/p,g=(f[0]-u[0])/p,m=(f[1]-u[1])/p,_=c[l]>0?c[l]/10-1.1:o.w/2-1.15,v=t*_,y=!(o.lf&&o.lb),M=y?!!o.lf:t>0,w={i:Ri.length,g:a,s:h,far:_,car:null,move:null,rank:Co(Ri.length+9),x:u[0]+g*p*x-m*v,z:u[1]+m*p*x+g*v,y:o.y[d-1]+(o.y[d]-o.y[d-1])*x+.37,tilt:Math.max(-.2,Math.min(.2,Math.atan2(o.y[d]-o.y[d-1],p)))*(M?1:-1),turn:Math.atan2(-m,g)+(M?0:Math.PI),nx:m*t,nz:-g*t,fx:M?g:-g,fz:M?m:-m};Ri.push(w),a.spots.push(w)}a.spots.length&&(xs.get(i)||xs.set(i,[]).get(i)).push(a)}var Ro=[...xs.values()].flat(),Nf=class{constructor(t,e,n){this.own=t.map(()=>[]),this.meshes=t.map(s=>{let r=new Pn(s,e,n);return r.frustumCulled=!1,r.receiveShadow=!0,r.castShadow=!Ke,r.count=0,r.setColorAt(0,new At),Ze.add(r),r})}put(t,e){let n=t.car.body??1,s=this.own[n],r=this.meshes[n];t.at&&t.at[0]!==n&&this.free(t),t.at||(t.at=[n,s.length],s.push(t),r.count=s.length),r.setMatrixAt(t.at[1],e),r.setColorAt(t.at[1],t.car)}free(t){if(!t.at)return;let[e,n]=t.at,s=this.own[e],r=this.meshes[e],o=s.pop();t.at=null,o!==t&&(s[n]=o,o.at[1]=n,r.instanceMatrix.array.copyWithin(n*16,s.length*16,s.length*16+16),r.instanceColor.array.copyWithin(n*3,s.length*3,s.length*3+3)),r.count=s.length}near(t){let e=t?Po:Xh;this.meshes.forEach((n,s)=>{n.geometry=e[s]})}sync(){for(let t of this.meshes)t.instanceMatrix.needsUpdate=t.instanceColor.needsUpdate=!0}set visible(t){for(let e of this.meshes)e.visible=t}},Wh=Ke?160:380,Po=Th(!1),Xh=l0(),$h=Ah(),Ao=new Nf(Po,$h,Ri.length),vx=new ne,If=new Ie,yx=new F,bx=new F,OE=new F(0,1,0),kE=new F(0,0,1),BE=new Ie;function Df(i,t=0){if(!i.car){Ao.free(i);return}let e=Nt.edges[i.g.e],n=i.far-(e.lf&&e.lb?1.55:0),s=i.move?.dir||1,r=Math.sin(t*Math.PI)*s*n;If.setFromAxisAngle(OE,t?Math.atan2(-(i.fz*5+i.nz*r),i.fx*5+i.nx*r):i.turn),yx.set(i.x+i.nx*n*t+i.fx*5*t*s,i.y,i.z+i.nz*n*t+i.fz*5*t*s),If.multiply(BE.setFromAxisAngle(kE,i.tilt)),bx.setScalar(1),vx.compose(yx,If,bx),Ao.put(i,vx)}for(let i of Ri)i.car=null;var Yi=i=>{let t=ti(Nt.edges[i],k.changes.get(i));return!t.f&&!t.b},Cx=(i,t)=>!t&&(i.rank<Vh(i.g.area,k.hour)||!!te.gameParking?.(i,k.hour)),wr=new Set;function Ka(){for(let i of xs.values()){let t=Yi(i[0].e);for(let e of i)for(let n of e.spots){let s=Cx(n,t);n.move=null,s!==!!n.car&&(n.car=s?ps.paint():null),Df(n)}}wr.clear(),Ao.sync()}var zE=i=>[1,0].map(t=>Ae.arcOf.get(i.g.e*2+t)).filter(t=>t!==void 0),Px=i=>{let t=zE(i),e=Ae.g;return t.find(n=>e.dir[n]>0==i.g.side>0)??t[0]};function Mx(i){i.move={dir:1,t:0,d:1.5},wr.add(i)}function HE(i){let t=Px(i),e=Ae;if(t!==void 0&&e.sim){let n=Nt.edges[i.g.e].L;e.join(t,Za((e.g.dir[t]>0?i.s:n-i.s)+5,0,n-1),i.car)}i.car=null}function Sx(i){let t=Px(i),e=Ae,n=null;if(t!==void 0&&e.sim){let s=Nt.edges[i.g.e].L;n=e.takeNear(t,e.g.dir[t]>0?i.s:s-i.s,12)}return!n&&t!==void 0&&Math.random()>.25?!1:(i.car=n||ps.paint(),i.move={dir:-1,t:0,d:1.7},wr.add(i),!0)}var wx=-9,Ex,Lf=0,Tx=0;function Uf(i,t){let e=/model|traffic|parking/.test(k.mode)&&t<3600;Ao.visible=e,Ao.near(t<Wh);let n=Math.abs(k.hour-wx),s=Math.min(n,24-n)>.12||Ex!==k.weekend;if(wx=k.hour,Ex=k.weekend,s||!k.live){s&&(Ka(),Ya());return}let r=!1;for(let o of wr){o.move.t+=i/o.move.d;let a=Math.min(1,o.move.t),c=a*a*(3-2*a);Df(o,o.move.dir>0?c:1-c),r=!0,a>=1&&(o.move.dir>0&&HE(o),o.move=null,Df(o),wr.delete(o))}if(Lf+=i,Lf>.12){Lf=0;for(let l=0;l<500;l++){let h=Ri[Tx=(Tx+1)%Ri.length],d=Cx(h,Yi(h.g.e));h.move||d===!!h.car||wr.size>60||(d?Sx(h):Mx(h))}let o=Ro[Math.random()*Ro.length|0],a=o.spots.filter(l=>l.car&&!l.move),c=o.spots.filter(l=>!l.car&&!l.move);if(a.length&&c.length&&wr.size<40&&Math.random()<(o.area==="r"?.3:.9)){let l=a[Math.random()*a.length|0],h=c[Math.random()*c.length|0];[l.rank,h.rank]=[h.rank,l.rank],Mx(l),Sx(h)}r=!0}r&&Ao.sync(),(Ax+=i)>2&&(Ax=0,Ya())}var Ax=0,qh=i=>{let t=0,e=0;for(let n of i){t+=n.spots.length;for(let s of n.spots)s.car&&s.move?.dir!==1&&e++}return{all:t,full:e}},GE=["#3f9e86","#8fb35a","#d9b92f","#dd7a2e","#ab2038"].map($t),Rx=$t("#a9aeb0");te.paintParking=(i,t)=>{t.forEach(e=>{if(e)for(let n=e[0];n<e[1];n++)for(let s=0;s<3;s++)i[n*3+s]=Rx[s]*255}),Nt.edges.forEach((e,n)=>{let s=xs.get(n),r=s&&qh(s),o=r&&!Yi(n)?wo(GE,(r.full/r.all-.4)/.58):Rx;for(let a=e.r[0];a<e.r[1];a++)for(let c=0;c<3;c++)i[a*3+c]=o[c]*255})};function Ya(){if(k.mode==="parking"){qa();let t=ft("#parkn");t&&(t.textContent=Ff())}let i=ft("#parkhere");i&&k.sel?.kind==="street"&&(i.innerHTML=Ja(k.sel.e))}var Ff=()=>{let i=qh(Ro.filter(t=>!Yi(t.e)));return`About ${Fe(i.full)} of ${Fe(i.all)} spaces full at this hour.`},VE={M:"Pay to park",T:"Time limit",L:"Mostly loading or short stops",F:"No time limit signs"};function Ja(i){let t=Nt.edges[i].n,n=(k.whole?Nt.edges.flatMap((c,l)=>c.n===t?[l]:[]):[i]).flatMap(c=>xs.get(c)||[]),s=n.filter(c=>!Yi(c.e)),r=qh(s);if(!n.length)return Te("Spaces","None","","Signs say no parking, or the street is too narrow or too busy");if(!s.length)return Te("Spaces","None while closed");let o={};for(let c of s){let l=VE[c.type]+(c.limit?`, ${c.limit} hour${c.limit>1?"s":""}`:"");o[l]=(o[l]||0)+c.spots.length}let a=Object.entries(o).sort((c,l)=>l[1]-c[1]);return Te("Spaces",Fe(r.all),"o")+Te("Full at this hour",`${Math.round(r.full/r.all*100)}%`,"o")+Te("Rules",Kt(a[0][0]),"c",a[1]?"Also: "+Kt(a.slice(1,3).map(c=>c[0].toLowerCase()).join("; ")):"")}var Of=()=>`<h2>How full street parking is</h2><div class="grad" style="background:linear-gradient(90deg,#3f9e86,#8fb35a,#d9b92f,#dd7a2e,#ab2038)"></div><div class="ends"><span>Easy to find</span><span>Full</span></div><p id="parkn">${Ff()}</p><p><b>Simulated, not live.</b> Where you can park comes from the city's 2017 and 2018 sign survey. How full it gets is our estimate. Gray streets have no curb parking.</p>`;var Zf={};fu(Zf,{boxOn:()=>No,ghosts:()=>Zs,heightLegend:()=>Gf,issueCard:()=>$f,issues:()=>fi,limit:()=>Qh,merge:()=>Do,pinFrame:()=>qf,rulesCard:()=>Vf,shown:()=>_s,toggle:()=>el});var[zf,Hf]=await Promise.all([Er("rules.json"),Er("issues.json")]);await To;var Io=new F,Dx=[[45,"#6fc1c0","35 to 45 ft"],[55,"#b7cf94","50 to 55 ft"],[65,"#8dc75a","65 ft"],[85,"#f6dc4f","75 to 85 ft"],[125,"#e08a45","105 to 125 ft"],[180,"#c9829c","180 ft"],[250,"#a476c0","250 ft"],[999,"#614796","325 ft"]];function Qh(i){let t=we[i],e=zf.zones[t[10]],n=zf.lots[t[1]];return n?{ft:n[0],lo:n[1],hi:n[2],map:!0,z:e}:e?{ft:e.ft,up:e.up,why:e.why,z:e}:{ft:0,why:/^C\d/.test(t[10])?"This lot has its own agreement with the city, which sets the rules.":"Not in the zoning tables."}}te.lotColor=i=>{let t=Qh(i);return t.ft?Dx.find(e=>(t.up||t.ft)<=e[0])[1]:"#c3c8c9"};var Ix=(i,t)=>`<li><i style="background:${i}"></i>${t}</li>`,Gf=()=>`<h2>Tallest building allowed</h2><ul>${Dx.map(i=>Ix(i[1],i[2])).join("")}${Ix("#c3c8c9","Set another way")}</ul><p>City land use code, August 2026. Click a lot for exceptions.</p>`,Bf=(i,t)=>t?.length?`<div><dt>${i}</dt><dd>${Kt(t.join(", "))}</dd></div>`:"";function Vf(i){let t=ft("#rules");if(!t)return;let e=we[i.p],n=Qh(i.p),s=n.z,r=/^RN-[1-4]/.test(e[10]),o=n.why||"";n.map&&(o=`From the city's Height Map.${n.lo?` Part of the lot is ${n.lo} ft.`:""}${n.hi?` Part of the lot is ${n.hi} ft.`:""}${r||/^B-2/.test(e[10])?" Lower next to some home zones.":""}`),/MMC IOZ/.test(e[11])&&(o+=" Maine Medical Center has its own height map."),/Fort Sumner/.test(e[11])&&(o+=" The Fort Sumner Park overlay also limits height to protect the view."),e[12]&&(o+=" New work here also gets historic review."),t.innerHTML=`<dl>${Te("Tallest allowed",n.ft?`${n.ft}${n.up?" to "+n.up:""} ft`:"See the city map",n.ft?"c":"",Kt(o.trim()))}${Bf("Allowed here",s?.uses?.yes)}${Bf("Needs approval",s?.uses?.ask)}${Bf("Not allowed",s?.uses?.no)}${s?.note?`<div><dt>Uses</dt><dd>${Kt(s.note)}</dd></div>`:""}</dl>
    ${n.ft?`<label class="check"><input type="checkbox" id="box" ${No?"checked":""}> Show that height on the lot</label>`:""}
    <p class="note">From the city's <a href="${zf.url}" target="_blank" rel="noopener">land use code</a>, revised August 24, 2026. Setbacks and lot coverage aren't in here, so a real building usually has to be smaller. Ask the city before relying on this.</p>`;let a=ft("#box");a&&(a.onchange=()=>{No=a.checked,Zs()})}var No=!1,Qa=new on;Ze.add(Qa);var Ux=new ue({vertexColors:!0,roughness:.8,side:2}),Lx=new ai({vertexColors:!0,transparent:!0,opacity:.34,side:2,depthWrite:!1,toneMapped:!1});function Nx(i,t,e,n){let s=new Le,r=$t(e),o=ei(i[0][0]),a=Math.min(...o.map(u=>ye.h(...u))),c=a+t*.3048,l=Di.triangulateShape(o.map(u=>new Ut(...u)),[]),h=s.count;o.forEach(u=>s.v(u[0],c,u[1],0,1,0,r)),l.forEach(u=>s.tri(h+u[0],h+u[2],h+u[1])),o.forEach((u,f)=>{let p=o[(f+1)%o.length],x=Math.hypot(p[0]-u[0],p[1]-u[1]);if(x<.05)return;let g=[(p[1]-u[1])/x,0,-(p[0]-u[0])/x],m=[[u,a-.5],[p,a-.5],[p,c],[u,c]].map(([_,v])=>s.v(_[0],v,_[1],...g,r));s.tri(m[0],m[1],m[2]),s.tri(m[0],m[2],m[3])});let d=new ae(s.build(),n);d.renderOrder=4,d.castShadow=n===Ux,Qa.add(d)}function WE({x:i,z:t,turn:e,w:n=76,d:s=54,ft:r=45}){let o=new Le,a=56,c=Math.max(ye.h(i,t),3)+.4,l=r*.3048,h=Math.cos(e),d=Math.sin(e),u=(_,v)=>[i+_*h-v*d,t+_*d+v*h],f=(_,v,y)=>{let M=_/a*6.28318,w=b=>Math.sign(b)*Math.abs(b)**.62;return u(v*w(Math.cos(M)),y*w(Math.sin(M)))},p=(_,v,y,M,w,b,S)=>{let R=$t(S),A=o.count;for(let I=0;I<=a;I++){let C=f(I,_,v),H=f(I,M,w),N=b===y?0:(C[0]-i)/_,X=b===y?0:(C[1]-t)/v;if(o.v(C[0],c+y,C[1],N,.6,X,R),o.v(H[0],c+b,H[1],N,.6,X,R),I){let W=A+I*2;o.tri(W-2,W-1,W),o.tri(W,W-1,W+1)}}};p(n,s,-4,n,s,l,"#d9dcd8"),p(n,s,l,n-3,s-3,l,"#f3f2ec");for(let _=0;_<6;_++){let v=_/6,y=(_+1)/6,M=60,w=40;p(n-3+(M-n+3)*v,s-3+(w-s+3)*v,l*(1-v),n-3+(M-n+3)*y,s-3+(w-s+3)*y,l*(1-y)+.4,_%2?"#2f5d50":"#3d7263")}let x=(_,v,y,M,w,b)=>{let S=$t(b),R=[[_,v],[y,v],[y,M],[_,M]].map(A=>u(...A)).map(A=>o.v(A[0],c+w,A[1],0,1,0,S));o.tri(R[0],R[2],R[1]),o.tri(R[0],R[3],R[2])};p(60,40,.3,.01,.01,.3,"#5f7f52");for(let _=0;_<10;_++)x(-52.5+_*10.5,-34,-42+_*10.5,34,.42,_%2?"#5b9a45":"#67a950");let g=(_,v,y,M)=>x(_,v,y,M,.5,"#f4f4ee");g(-52.5,-34,52.5,-33.6),g(-52.5,33.6,52.5,34),g(-52.5,-34,-52.1,34),g(52.1,-34,52.5,34),g(-.2,-34,.2,34);for(let _ of[-1,1])g(_*36,-20,_*36.4,20),g(Math.min(_*36,_*52.5),-20,Math.max(_*36,_*52.5),-19.6),g(Math.min(_*36,_*52.5),19.6,Math.max(_*36,_*52.5),20);for(let _=0;_<28;_++){let v=_/28*6.28318,y=Math.cos(v)*9.1,M=Math.sin(v)*9.1;g(y-.35,M-.35,y+.35,M+.35)}let m=new ae(o.build(),Ux);m.castShadow=m.receiveShadow=!0,Qa.add(m)}var Yh=Qe.geo.attributes.position,Lo=new Map,Fx=(i,t,e)=>{let n=t-i.x,s=e-i.z,r=Math.cos(i.turn),o=Math.sin(i.turn);return Math.abs(n*r+s*o)<79&&Math.abs(s*r-n*o)<57};function XE(i){for(let[e,n]of Lo)for(let s=e.start;s<e.end;s++)Yh.setY(s,n[s-e.start]);let t=Lo.size;Lo.clear();for(let e of i)for(let n of Qe.list){let s=a=>Fx(e,a[0],a[1]);if(!(e.kind==="stadium"?n.ring.some(s):n.p===e.p)||Lo.has(n))continue;let o=[];for(let a=n.start;a<n.end;a++)o.push(Yh.getY(a)),Yh.setY(a,-60);Lo.set(n,o)}(t||Lo.size)&&(Yh.needsUpdate=!0)}function Zs(){for(let t of Qa.children)t.geometry.dispose();Qa.clear();let i=[];for(let t of fi)!t.shape||!_s.has(t.id)||t.p<0||(t.shape.kind==="stadium"?(WE(t.shape),i.push(t.shape)):t.shape.ft>0&&Nx(we[t.p],t.shape.ft,"#c21583",Lx));if(XE(i),te.covered=i.length?(t,e)=>i.some(n=>Fx(n,t,e)):null,te.ghosts?.(),No&&k.sel?.kind==="lot"&&k.sel.p>=0){let t=Qh(k.sel.p);t.ft&&Nx(we[k.sel.p],t.ft,"#0b7f8f",Lx)}xx()}var Ox={board:"Before the Planning Board",council:"Up to the City Council",yes:"Approved",no:"Turned down"},Kh=new Set(["board","council"]),$E=new Map(we.map((i,t)=>[i[1].replace(/\s+/g," "),t])),Tr={},Zh=null,Wf=!1,fi=[],_s=new Set(Hf.filter(i=>i.shape&&i.show).map(i=>i.id)),kx=i=>/^https:\/\//.test(i||"")?i:"";function Do(){let i=new Map(Hf.map(t=>[t.id,t]));for(let t in Tr)Tr[t].gone?i.delete(t):i.set(t,{...i.get(t)||{},...Tr[t],id:t,mine:!Hf.some(e=>e.id===t)});fi=[...i.values()].map(t=>({...t,p:$E.get(String(t.lot||"").replace(/\s+/g," "))??-1})),fi.sort((t,e)=>Kh.has(e.stage)-Kh.has(t.stage)||String(e.date||"").localeCompare(String(t.date||"")));for(let t of fi)if(t.p>=0){let e=ei(we[t.p][0][0]),n=e.length;t.at=t.shape?.x?[t.shape.x,t.shape.z]:[e.reduce((s,r)=>s+r[0],0)/n,e.reduce((s,r)=>s+r[1],0)/n]}qE(),YE(),Zs(),k.sel?.kind==="lot"&&gs()}var Bx=i=>{let t=new Date(i+"T12:00");return isNaN(t)?Kt(i||""):t.toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"})};function qE(){let i=n=>`<li><button data-issue="${Kt(n.id)}"><strong>${Kt(n.title)}</strong><span><b class="st ${Kt(n.stage)}">${Ox[n.stage]||""}</b> ${n.date?Bx(n.date):""}</span></button></li>`,t=fi.filter(n=>Kh.has(n.stage)),e=fi.filter(n=>!Kh.has(n.stage));ft("#icount").textContent=t.length||"",ft("#icount").hidden=!t.length,ft("#issuebody").innerHTML=`${t.length?`<h3>Still being decided</h3><ul class="pre">${t.map(i).join("")}</ul>`:'<p class="lead">Nothing is waiting on a decision.</p>'}${e.length?`<h3>Decided lately</h3><ul class="pre">${e.map(i).join("")}</ul>`:""}<button class="add" id="addissue">Add an issue</button>`,ft("#issuebody").querySelectorAll("[data-issue]").forEach(n=>n.onclick=()=>Xf(n.dataset.issue)),ft("#addissue").onclick=()=>Yf()}function Xf(i){let t=fi.find(n=>n.id===i);if(!t)return;if(t.p<0){Yf(t);return}let e=Qe.list.filter(n=>n.p===t.p).sort((n,s)=>s.top-n.top)[0];qi({kind:"lot",p:t.p,b:e?e.i:-1}),di([[t.at[0],0,t.at[1]],t.shape?.kind==="stadium"?520:300,.95,ze.getAzimuthalAngle()]),Ke&&el(null)}function $f(i){let t=fi.filter(n=>n.p===i.p);if(!t.length)return;let e=(n,s)=>s?.length?`<h3>${n}</h3><ul class="pts">${s.map(r=>`<li>${Kt(r)}</li>`).join("")}</ul>`:"";ft("#info header").insertAdjacentHTML("afterend",t.map(n=>`<section class="issue"><h3>${Kt(n.title)}</h3><p><b class="st ${Kt(n.stage)}">${Ox[n.stage]||""}</b></p>${n.what?`<p>${Kt(n.what)}</p>`:""}
    ${n.steps?.length?`<ol class="steps">${n.steps.map(s=>`<li><b>${Bx(s[0])}</b> ${Kt(s[1])}</li>`).join("")}</ol>`:""}${n.next?`<p><b>Next:</b> ${Kt(n.next)}</p>`:""}
    ${n.shape?.kind==="stadium"?`<h3>See the traffic</h3><div class="seg two-up"><button data-day="" aria-pressed="${te.game?.()!=="cass"}">No game</button><button data-day="cass" aria-pressed="${te.game?.()==="cass"}">Game day</button></div>`:""}
    ${e("Reasons given for it",n.pro)}${e("Reasons given against it",n.con)}
    ${n.shape?`<label class="check"><input type="checkbox" data-show="${Kt(n.id)}" ${_s.has(n.id)?"checked":""}> Show a stand-in on the map</label><p class="note">${Kt(n.shape.note||`A plain block ${n.shape.ft} ft tall that fills the whole lot. A real building would be smaller.`)}</p>`:""}
    <p class="src">${(n.links||[]).filter(s=>kx(s[1])).map(s=>`<a href="${Kt(s[1])}" target="_blank" rel="noopener">${Kt(s[0])}</a>`).join("")}<button class="link" data-edit="${Kt(n.id)}">Edit</button></p></section>`).join("")),ft("#info").querySelectorAll("[data-show]").forEach(n=>n.onchange=()=>{n.checked?_s.add(n.dataset.show):_s.delete(n.dataset.show),Zs()}),ft("#info").querySelectorAll("[data-day]").forEach(n=>n.onclick=()=>{te.setGame(n.dataset.day||null),el("plan"),gs()}),ft("#info").querySelectorAll("[data-edit]").forEach(n=>n.onclick=()=>Yf(fi.find(s=>s.id===n.dataset.edit)))}var Jh=ft("#pins");function YE(){Jh.innerHTML=fi.filter(i=>i.p>=0).map(i=>`<button class="pin ${Kt(i.stage)}" data-pin="${Kt(i.id)}"><i></i><span>${Kt(i.short||i.title)}</span></button>`).join(""),Jh.querySelectorAll("[data-pin]").forEach(i=>i.onclick=()=>Xf(i.dataset.pin))}function qf(){let i=k.mode!=="traffic"||ft("#issues").classList.contains("open");if(Jh.hidden=!i,!!i)for(let t of Jh.children){let e=fi.find(r=>r.id===t.dataset.pin);if(!e)continue;let n=e.roof??=Math.max(ye.h(...e.at),...Qe.list.filter(r=>r.p===e.p).map(r=>r.top));Io.set(e.at[0],n+6,e.at[1]).project(be);let s=Io.z<1&&Math.abs(Io.x)<1.02&&Math.abs(Io.y)<1.02;t.style.visibility=s?"":"hidden",s&&(t.style.transform=`translate(${((Io.x+1)/2*innerWidth).toFixed(1)}px,${((1-Io.y)/2*innerHeight).toFixed(1)}px)`)}}var tl=ft("#issued"),pn=i=>ft("#if-"+i),jh=null,Ys=-1,ZE=i=>i<0?"":we[i][2]||we[i][1];function Yf(i){jh=i||null,ft("#ifh").textContent=i?"Edit this issue":"Add an issue",Ys=i?i.p:k.sel?.kind==="lot"?k.sel.p:-1,(i||!pn("title").value)&&(pn("title").value=i?.title||"",pn("what").value=i?.what||"",pn("stage").value=i?.stage||"board",pn("next").value=i?.next||"",pn("link").value=i?.links?.[0]?.[1]||"",pn("ft").value=i?.shape?.kind==="block"?i.shape.ft:""),pn("lot").value=ZE(Ys)||pn("lot").value,pn("ft").closest("label").hidden=i?.shape?.kind==="stadium",ft("#ifdel").hidden=!i,ft("#iferr").textContent=Wf?"":"Heads up: this view can't save, so changes last only until you reload.",tl.showModal()}pn("lot").oninput=()=>{let i=pn("lot").value.trim().toLowerCase();Ys=-1,ft("#iflots").innerHTML=i.length<2?"":we.filter(e=>e[2].toLowerCase().startsWith(i)).slice(0,8).map(e=>`<option value="${Kt(e[2])}">`).join("");let t=we.findIndex(e=>e[2].toLowerCase()===i);t>=0&&(Ys=t)};ft("#issuef").onsubmit=async i=>{i.preventDefault();let t=l=>ft("#iferr").textContent=l,e=pn("title").value.trim(),n=pn("link").value.trim();if(!e)return t("Give it a name first.");if(Ys<0){let l=pn("lot").value.trim().toLowerCase();Ys=we.findIndex(h=>h[2].toLowerCase()===l)}if(Ys<0)return t("Pick an address from the list, or close this and click the lot on the map first.");if(n&&!kx(n))return t("The link has to start with https://");let s=Za(+pn("ft").value||0,0,600),r=jh,o=r?.id||"i"+Date.now().toString(36),a=r?.shape?.kind==="stadium"?r.shape:s?{kind:"block",ft:s}:null,c={title:e,what:pn("what").value.trim(),stage:pn("stage").value,next:pn("next").value.trim(),lot:we[Ys][1],shape:a,date:r?.date||new Date(Date.now()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,10),links:n?[[r?.links?.[0]?.[1]===n?r.links[0][0]:"Source",n],...(r?.links||[]).slice(1)]:[]};if(r?.stage&&r.stage!==c.stage&&(c.date=new Date(Date.now()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,10)),r&&r.title!==e&&(c.short=e),!await zx(o,{...Tr[o]||{},...c}))return t("That didn't save. Only people who can edit this page can add issues.");a&&_s.add(o),ft("#issuef").reset(),tl.close(),Do(),Xf(o)};ft("#ifdel").onclick=async()=>{if(ft("#ifdel").dataset.sure!=="1"){ft("#ifdel").dataset.sure="1",ft("#ifdel").textContent="Click again to remove it";return}if(!await zx(jh.id,{gone:!0})){ft("#iferr").textContent="That didn't save. Only people who can edit this page can remove issues.";return}_s.delete(jh.id),ft("#issuef").reset(),tl.close(),Do()};tl.addEventListener("close",()=>{delete ft("#ifdel").dataset.sure,ft("#ifdel").textContent="Remove"});ft("#ifx").onclick=()=>tl.close();async function zx(i,t){if(Wf)try{await Zh.doc("issues/"+i).set(t)}catch(e){return console.warn(e),!1}return Tr={...Tr,[i]:t},!0}(async()=>{Zh=await window.claude?.use?.("db"),Zh&&(Wf=!0,Zh.collection("issues").onSnapshot(i=>{let t={};i.docs.forEach(e=>t[e.id]=e.data()),Tr=t,Do()},i=>console.warn(i)))})().catch(i=>console.warn(i));var ja={plan:ft("#plan"),issues:ft("#issues")};function el(i){for(let t in ja){let e=t===i;ja[t].classList.toggle("open",e),ja[t].firstElementChild.setAttribute("aria-expanded",e)}}ft("#planb").onclick=()=>el(ja.plan.classList.contains("open")?null:"plan");ft("#issueb").onclick=()=>el(ja.issues.classList.contains("open")?null:"issues");var Ks=new F,ru={fitz:{name:"Fitzpatrick Stadium",tag:"now",x:-1042,z:38,fans:6240,away:.3,lots:[[84,2],[86,2],[88,1.5],[89,1.5],[103,1],[101,1],[87,1]],where:"About 3 in 10 cars are assumed to park at the USM garage, which is off the peninsula, so they are left out."},cass:{name:"Cassidy Point",tag:"proposed",x:-1235,z:1800,fans:1e4,away:0,site:250,near:1500,lots:[[109,3],[110,1],[111,1],[108,3],[98,.6],[95,.6],[94,.6]],where:"The club has talked about 250 spaces on site and about 1,500 in nearby lots. Nothing is final."}},yn=19,KE=2.5,Kf=.7,qx=.85,JE=800,Ge=null,il=.7,an={},Jf=null,si=null,Hx=0,jE=Un,wn=Nt.zones.length,tu=Nt.gates,ou=i=>Ge?i>=yn-1.5&&i<yn+.1?"arrive":i>=yn+.1&&i<yn+1.95?"play":i>=yn+1.95&&i<yn+3?"leave":null:null,sl={arrive:[yn-.6,"Before","the hour before kickoff"],play:[yn+1,"During","during the game"],leave:[yn+2.3,"After","the hour after the game"]};async function eu(i,t,e){let n=Ra(Nt,i),s=await ah(n,Nt.zones,t,{iters:14,scale:e}),r=Nt.edges.length,o=new Float64Array(r),a=new Float64Array(r),c=new Uint8Array(r);for(let l=0;l<n.m;l++)s.v[l]/=e,o[n.edge[l]]+=s.v[l],a[n.edge[l]]+=n.cap[l],c[n.edge[l]]|=n.dir[l]>0?1:2;return{g:n,r:s,ev:o,cp:a,both:c,vht:s.vht,lost:s.lost,vmt:Nt.edges.reduce((l,h,d)=>l+o[d]*e*h.len,0)/1609.34,od:t,k:e}}var Yx=i=>Ro.map(t=>({g:t,d:Math.hypot(t.spots[0].x-i.x,t.spots[0].z-i.z)})).filter(t=>t.d<JE).sort((t,e)=>t.d-e.d);function QE(i){let t=ru[i],e=t.fans*il/KE,n=e*(1-t.away),s=Yx(t);for(let c of Ri)c.game=0;let r=s.flatMap(c=>Yi(c.g.e)?[]:c.g.spots).filter(c=>c.rank>=Vh(c.g.area,yn)),o=Math.min(Math.round(r.length*.94),Math.round(n*.5));r.slice(0,o).forEach((c,l)=>c.game=.05+.95*l/o);let a=s.reduce((c,l)=>c+(Yi(l.g.e)?0:l.g.spots.length),0);return{v:t,cars:e,here:n,take:o,all:a,before:a-r.length,off:Math.max(0,n-o-(t.site||0))}}function tT(i,t,e){let n=i.v,s=ii.slice(),r=zh(e==="arrive"?yn-.6:yn+2.3)/9,o=e==="arrive"?Kf:qx,a=new Float64Array(wn),c=f=>Nt.nodes[Nt.zones[f]].map(p=>p/10);for(let f of Yx(n)){let p=f.g.spots.filter(m=>m.game).length;if(!p)continue;let x=-1,g=1e9;for(let m=tu;m<wn;m++){let _=c(m),v=Math.hypot(_[0]-f.g.spots[0].x,_[1]-f.g.spots[0].z);v<g&&(g=v,x=m)}a[x]+=p}n.site&&(a[112]+=Math.min(n.site,i.here));let l=n.lots.reduce((f,p)=>f+p[1],0);n.lots.forEach(([f,p])=>a[f]+=i.off*p/l);let h=new Float64Array(wn),d=0,u=0;for(let f=0;f<wn;f++){let p=0;for(let x=0;x<wn;x++)p+=e==="arrive"?ii[f*wn+x]:ii[x*wn+f];h[f]=p,f<tu?d+=p:u+=p}for(let f=0;f<wn;f++){let p=f<tu?.9*h[f]/d:.1*h[f]/u;if(p)for(let x=tu;x<wn;x++)a[x]&&x!==f&&(s[e==="arrive"?f*wn+x:x*wn+f]+=p*a[x]*o/r)}return{od:s,k:r}}var nl=new Map;async function Gx(i,t){let e=[i,il,k.weekend,[...t].join()].join("|"),n=QE(i);if(nl.has(e))return{...nl.get(e),c:n};let s={};for(let r of["arrive","leave"]){let{od:o,k:a}=tT(n,i,r),c="base"+a,l=nl.get(c)||await eu(new Map,ii,a);nl.set(c,l),s[r]={base:l,after:await eu(t,o,a),k:a}}return nl.set(e,s),{...s,c:n}}async function ol(){let i=++Hx;if(ft("#plan").classList.add("busy"),await new Promise(s=>setTimeout(s)),!Ge)for(let s of Ri)s.game=0;let t=k.changes.size?await eu(k.changes,ii,1):null,e=Ge==="cass"?await Gx("fitz",new Map):null,n=Ge?await Gx(Ge,k.changes):{};i===Hx&&(Jf=t,an={...n,other:e},ft("#plan").classList.remove("busy"),nu())}te.recalc=ol;function nu(){si=ou(k.hour);let i=an[si];_x(i?i.base:jE),k.after=i?i.after:Jf,te.k=i?i.k:1,te.now=i?[si==="arrive"?"Normal, 6 PM":"Normal, 9 PM","Cars an hour at this time without a game","Game day"]:null,!k.after&&k.view==="diff"&&(k.view="after"),k.after&&k.want&&(k.view=k.want,k.want=null),Rf(k.view==="before"||!k.after?Un:k.after),px(),Uo()}var Ar=null,Vx=i=>{i==="weekend"!==k.weekend&&(ft("#wk").value=i,ft("#wk").dispatchEvent(new Event("change")))};function jf(i){i&&!Ge&&(Ar={hour:k.hour,day:k.weekend?"weekend":"weekday",season:k.season,mode:k.mode});let t=Ge;if(Ge=i,an={},i){t||(Vx("weekend"),/winter|fall/.test(k.season)&&Eo("summer")),ou(k.hour)===null&&Ai(sl.arrive[0]),k.want="diff",qs("traffic"),i==="cass"&&(_s.add("cassidy"),Zs());let e=ru[i];di([[e.x+(Ke?0:60),0,e.z-(i==="cass"?230:0)],Ke?2100:1500,.82,-.35])}else Ar&&(Eo(Ar.season),Vx(Ar.day),Ai(Ar.hour),k.changes.size||qs(Ar.mode),Ar=null);Uo(),ol(),k.sel?.kind==="lot"&&gs()}var Zi=i=>i>=1e3?Math.round(i/50)*50:i>=95?Math.round(i/10)*10:Math.round(i/5)*5,iu=(i,t)=>i>20?Math.round((t/i-1)*100):null,Zx=i=>i===null?"":Math.abs(i)<1?"about the same":i>=95&&i<115?"about double":i>=115?`${(i/100+1).toFixed(1)} times normal`:`${Math.abs(i)}% ${i>0?"more":"less"}`;te.delta=(i,t)=>{let e=Zi(Math.abs(t-i));return e<5?"About the same":`${Fe(e)} ${t>i?"more":"fewer"}${iu(i,t)===null?"":", "+Zx(iu(i,t))}`};function su(i,t){let e=t.k||1,n={},s=(l,h)=>Math.max(0,Nt.edges[l].v*.09+(h===i?0:h.ev[l]-i.ev[l]))*(h.cp[l]?1:0)*e;Nt.edges.forEach((l,h)=>{if(l.L<20||/Ramp|Rinv|Rd Inv|Cut|Unnamed|295|Crossover|Z.Rd/.test(l.n))return;let d=s(h,i),u=s(h,t),f=u-d,p=n[l.n]??={n:l.n,up:0,dn:0};f>p.up&&Object.assign(p,{up:f,ua:d,ub:u,ui:h}),f<p.dn&&Object.assign(p,{dn:f,da:d,db:u,di:h})});let r=Object.values(n),o=(l,h)=>Math.abs(h)>=25&&Math.abs(h)>=l*.04,a=r.filter(l=>l.up>=-l.dn&&o(l.ua,l.up)).map(l=>({n:l.n,d:l.up,a:l.ua,b:l.ub,i:l.ui})).sort((l,h)=>h.d-l.d),c=r.filter(l=>-l.dn>l.up&&o(l.da,l.dn)).map(l=>({n:l.n,d:l.dn,a:l.da,b:l.db,i:l.di})).sort((l,h)=>l.d-h.d);return{up:a,down:c,secs:eT(i,t),lost:t.lost}}function Wx(i){if(i.times)return i.times;let{g:t,r:e}=i,n=e.trees[e.trees.length-1],s=new Float64Array(wn*wn).fill(-1);for(let r=0;r<wn;r++)for(let o=0;o<wn;o++){if(!ii[r*wn+o]||r===o)continue;let a=Nt.zones[o],c=0;for(;a!==Nt.zones[r];){let l=n[r][a];if(l<0){c=-1;break}c+=e.t[l],a=t.from[l]}s[r*wn+o]=c}return i.times=s}function eT(i,t){let e=Wx(i),n=Wx(t),s=0,r=0;for(let o=0;o<e.length;o++)e[o]>=0&&n[o]>=0&&(s+=ii[o]*(n[o]-e[o]),r+=ii[o]);return s/r}var Kx=i=>{let t=Math.abs(i);return t<60?`${Math.round(t)} seconds`:`${(t/60).toFixed(t<600?1:0)} minutes`};function nT(i,t){if(t)return i.secs>12?["more","More traffic across the peninsula"]:i.up.length?["more","More traffic near the stadium"]:["same","No real change"];let e=i.secs,n=i.up.length,s=i.down.length;return e>3?["more",e>25?"A lot more traffic":"More traffic"]:e<-3?["less","Less traffic"]:["same",n||s?"About the same overall, but it moves around":"No real change"]}function Jx(){let i=an[si],t=[],e=c=>c.length>1?c.slice(0,-1).join(", ")+" and "+c[c.length-1]:c[0]||"",n=c=>`<b>${Kt(c.n)}</b>`;if(!k.after)return Ge&&si==="play"?{v:["same","Roads are close to normal"],p:["Most fans are in their seats, so few extra cars are moving.",Xx()]}:Ge?{v:["same","No game traffic right now"],p:["Kickoff is at 7 PM. Cars start arriving around 5:30 and are mostly gone by 10."]}:null;let s=su(Un,k.after),r=nT(s,!!i),o=Math.abs(s.secs)<3;i&&t.push(`In ${sl[si][2]}, about <b>${Fe(Zi(an.c.here*(si==="arrive"?Kf:qx)))} extra cars</b> ${si==="arrive"?"head for":"leave"} ${Kt(an.c.v.name)}.`),o?i?t.push("Away from the stadium, an ordinary trip takes about as long as usual."):(s.up.length||s.down.length)&&t.push("Drivers find other ways around, so the average trip takes about as long as before."):t.push(`An ordinary trip takes about ${Kx(s.secs)} ${s.secs>0?"longer":"less"}.`),s.up[0]&&t.push(`${n(s.up[0])} gets the busiest bump: about ${Fe(Zi(s.up[0].d))} more cars an hour${iu(s.up[0].a,s.up[0].b)===null?"":` (${Zx(iu(s.up[0].a,s.up[0].b))})`}.`),s.down[0]&&!i&&t.push(`${e(s.down.slice(0,2).map(n))} ${s.down.length>1?"get":"gets"} quieter.`),s.lost>1&&t.push(`About ${Fe(Zi(s.lost))} trips an hour can't get where they're going by car.`);let a=[...k.changes.keys()].filter(Yi).flatMap(c=>xs.get(c)||[]).reduce((c,l)=>c+l.spots.length,0);return a&&t.push(`About ${Fe(Zi(a))} curb parking spaces are lost.`),i&&t.push(Xx()),{v:r,p:t,c:s}}function Xx(){let i=an.c;if(!i)return"";let t=Math.round(i.before/i.all*100),e=Math.round((i.before+i.take)/i.all*100);return`Street parking within a 10-minute walk goes from ${t}% to <b>${e}% full</b>. About ${Fe(Zi(i.off))} more cars need a lot or garage.${i.v.near&&i.off>i.v.near*1.05?` That is about ${Fe(Zi(i.off-i.v.near))} more than the 1,500 nearby spaces the club has talked about.`:""}`}function iT(){if(Ge!=="cass"||!an.other||!an.arrive)return"";let i=su(an.other.arrive.base,an.other.arrive.after),t=su(an.arrive.base,an.arrive.after),e=(n,s,r)=>`<tr><th scope="row">${n}</th><td>${Fe(Zi(r.here*Kf))}</td><td>${s.secs<3?"Almost none":"+"+Kx(s.secs).replace(" seconds"," sec").replace(" minutes"," min")}</td><td>${Kt(s.up[0]?.n||"None")}</td></tr>`;return`<h3>Hour before kickoff, side by side</h3><table class="vs"><thead><tr><th></th><th>Extra cars</th><th>Added to a trip</th><th>Hit hardest</th></tr></thead><tbody><tr><th scope="row">No game</th><td>0</td><td>None</td><td>None</td></tr>${e("Fitzpatrick, now",i,an.other.c)}${e("Cassidy Point",t,an.c)}</tbody></table>`}var $x=[["Make State and High two-way","The city endorsed this in October 2024",i=>/^(State St|High St)$/.test(i.n)&&!(i.lf&&i.lb),"two","State and High two-way"],["Close Commercial Street","See where waterfront traffic goes",i=>i.n==="Commercial St","closed","Commercial St closed"],["Close Exchange Street","An Old Port block for walking only",i=>i.n==="Exchange St","closed","Exchange St closed"]];function Uo(){let i=ft("#planbody"),t=k.labels.length+(Ge?1:0);ft("#count").textContent=t||"",ft("#count").hidden=!t;let e=k.changes.size&&!Jf||Ge&&!an.arrive,n=!e&&Jx(),s=(d,u,f)=>`<div class="seg" role="group">${u.map(([p,x])=>`<button data-${d}="${p}" aria-pressed="${p===f}">${x}</button>`).join("")}</div>`,r=(d,u)=>`<li><button data-street="${d.i}"><span>${Kt(d.n)}</span><i><u class="${d.d>0?"up":"dn"}" style="width:${Math.max(4,Math.abs(d.d)/u*100)}%"></u></i><b>${Fe(Zi(Math.abs(d.d)))} ${d.d>0?"more":"fewer"}</b></button></li>`,o=n?.c,a=o?Math.max(1,o.up[0]?.d||0,-(o.down[0]?.d||0)):1,c=`<h3>Hearts of Pine game day</h3>${s("game",[["","No game"],["fitz","Fitzpatrick"],["cass","Cassidy Pt"]],Ge||"")}`;i.innerHTML=`
    ${Ge?c+s("phase",Object.entries(sl).map(([d,u])=>[d,u[1]]),si):""}
    ${k.labels.length?`<ul class="chgs">${k.labels.map((d,u)=>`<li>${Kt(d.text)}<button data-rm="${u}" aria-label="Remove ${Kt(d.text)}"><svg viewBox="0 0 20 20"><path d="M5 5l10 10M15 5L5 15"/></svg></button></li>`).join("")}</ul>`:""}
    ${e?'<p class="lead" role="status">Rerouting traffic\u2026</p>':""}
    ${n?`<div class="story ${n.v[0]}" role="status"><h3>${n.v[0]==="more"?"\u25B2 ":n.v[0]==="less"?"\u25BC ":""}${n.v[1]}</h3>${n.p.filter(Boolean).map(d=>`<p>${d}</p>`).join("")}</div>`:""}
    ${k.after&&!e?`${s("view",[["before","Normal"],["after",Ge?"Game day":"With change"],["diff","Difference"]],k.view)}
      ${o.up.length?`<h3>Busier streets</h3><ul class="bars2">${o.up.slice(0,5).map(d=>r(d,a)).join("")}</ul>`:""}${o.down.length?`<h3>Quieter streets</h3><ul class="bars2">${o.down.slice(0,4).map(d=>r(d,a)).join("")}</ul>`:""}
      ${o.up.length||o.down.length?`<small>Cars an hour on the block that changes most, ${an[si]?sl[si][2]:"at the busiest time of day"}.</small>`:""}`:""}
    ${Ge?`${e?"":iT()}<label class="rng">Fans who come by car <b>${Math.round(il*100)}%</b><input type="range" id="share" min="20" max="95" step="5" value="${Math.round(il*100)}"></label>
      <p class="note">${Ge==="fitz"?"A sold-out game as things are today, with 6,240 fans.":"A full house of 10,000 at the proposed stadium. On days without a game, a stadium adds almost no cars."} ${ru[Ge].where} Nobody has published how many fans drive, so that slider is a guess. Backups at lights and crowds crossing streets aren't modeled, so real delays could be longer.</p>`:`${c}${k.labels.length?"":'<p class="lead">Compare a normal night with a game today, or at the proposed stadium.</p>'}`}
    ${k.labels.length?"":`<h3>Street changes</h3><p class="lead">Pick one, or click any street.</p><ul class="pre">${$x.map((d,u)=>`<li><button data-pre="${u}"><strong>${d[0]}</strong><span>${d[1]}</span></button></li>`).join("")}</ul>`}
    ${k.after?'<p class="note"><strong>An estimate, not a forecast.</strong> It assumes people still make the same trips by car and take the quickest way.</p>':""}`;let l=(d,u)=>i.querySelectorAll(d).forEach(f=>f.onclick=()=>u(f));l("[data-pre]",d=>{let u=$x[d.dataset.pre];k.want="diff",Hh(Nt.edges.flatMap((f,p)=>u[2](f)?[p]:[]),u[3],u[4]),qs("traffic")}),l("[data-rm]",d=>{let u=k.labels[d.dataset.rm];k.undo=(k.undo||[]).concat([[new Map(k.changes),k.labels.slice()]]),u.ids.forEach(f=>k.changes.delete(f)),k.labels=k.labels.filter(f=>f!==u),k.want=k.view==="diff"?"diff":null,ol()}),l("[data-view]",d=>{k.view=d.dataset.view,k.mode!=="traffic"&&qs("traffic"),nu()}),l("[data-game]",d=>jf(d.dataset.game||null)),l("[data-phase]",d=>{k.want="diff",Ai(sl[d.dataset.phase][0]),ou(k.hour)===si&&nu()}),l("[data-street]",d=>{let u=+d.dataset.street,f=Nt.edges[u].P,p=f[f.length>>1];qi({kind:"street",e:u}),di([[p[0],0,p[1]],700,.9,ze.getAzimuthalAngle()])});let h=ft("#share");h&&(h.oninput=()=>h.previousElementSibling.textContent=h.value+"%",h.onchange=()=>{il=h.value/100,k.want=k.view==="diff"?"diff":null,ol()}),sT(o)}te.panel=Uo;var rl=[];function sT(i){let t=ft("#tags");if(rl=i&&k.view==="diff"&&k.mode==="traffic"?[...i.up.slice(0,4),...i.down.slice(0,3)]:[],Ge&&k.mode==="traffic"){let n=ru[Ge];rl.unshift({here:[n.x,n.z],n:n.name})}t.innerHTML=rl.map(n=>n.here?`<span class="here"><b>${Kt(n.n)}</b>Kickoff 7 PM</span>`:`<span class="${n.d>0?"up":"dn"}"><b>${n.d>0?"\u25B2":"\u25BC"} ${Fe(Zi(Math.abs(n.d)))} ${n.d>0?"more":"fewer"}</b>${Kt(n.n)}</span>`).join("")}function rT(){let i=ft("#tags");if(i.hidden=!rl.length||k.mode!=="traffic",i.hidden)return;let t=[];rl.forEach((e,n)=>{let s=Nt.edges[e.i],r=s?s.P.length>>1:0,o=i.children[n];e.here?Ks.set(e.here[0],ye.h(...e.here)+16,e.here[1]):Ks.set(s.P[r][0],s.y[r]+4,s.P[r][1]),Ks.project(be);let a=(Ks.x+1)/2*innerWidth,c=(1-Ks.y)/2*innerHeight,l=Ks.z<1&&Math.abs(Ks.x)<1&&Math.abs(Ks.y)<1&&!t.some(h=>Math.abs(h[0]-a)<118&&Math.abs(h[1]-c)<44);o.style.visibility=l?"":"hidden",l&&(t.push([a,c]),o.style.transform=`translate(${a.toFixed(1)}px,${c.toFixed(1)}px) translate(-50%,-100%)`)})}te.gameParking=(i,t)=>Ge&&i.game>0&&(t>=yn-1.5&&t<yn+1.95?(t-yn+1.5)/1.4>i.game:t>=yn+1.95&&t<yn+2.8&&(t-yn-1.95)/.8<i.game);te.game=()=>Ge;te.setGame=jf;function jx(){Ge&&ou(k.hour)!==si&&!ft("#plan").classList.contains("busy")&&an.arrive&&((k.view==="after"||!k.after)&&(k.want="diff"),nu()),rT()}ft("#wk").addEventListener("change",()=>{Ge&&an.arrive&&ol()});document.querySelectorAll("[data-mode]").forEach(i=>i.addEventListener("click",()=>k.after&&Uo()));var Qx={compare:su,simulate:eu,setGame:jf,story:Jx,get sims(){return an}};var ip={};fu(ip,{fillLots:()=>lu,lotParking:()=>np,lotsFrame:()=>ep,spaces:()=>au});var s_=await Er("lots.json");await To;var aT=["#83888a","#b3a994","#8e9292","#b9b09c","#7f8587"].map($t),lT=[.3,.28,.24,.22,.26],cT=$t("#e6e4dc"),hT=$t("#dcb548"),uT=[.1,.08,.07,.07,.08,.12,.22,.42,.64,.76,.8,.81,.8,.8,.78,.74,.66,.54,.44,.38,.31,.24,.18,.13],dT=[.88,.9,.9,.9,.9,.87,.78,.62,.5,.45,.43,.43,.44,.44,.46,.52,.6,.7,.76,.8,.83,.85,.87,.88],fT=(i,t)=>{let e=Math.floor(t)%24;return i[e]+(i[(e+1)%24]-i[e])*(t-Math.floor(t))},au=[],tp=new on,r_=new Le,Qf=new Le,Fo=260,ll=new Map,pT=new ne,t_=new Ie,mT=new F,gT=new F(1,1,1),xT=new F(0,1,0);for(let[i,t]of s_.ground){let e=[];for(let n=0;n<t.length;n+=2)e.push([t[n]/10,t[n+1]/10]);yr(r_,e,lT[i],aT[i],ye,Ke?18:9)}for(let[i,t,e,n,s,r,o,a,c]of s_.rows){let l=t/10,h=e/10,d=[n/100,s/100],u=r/10*Math.PI/180,f=[Math.cos(u),Math.sin(u)],p=a/10,x=i===2?hT:cT;if(i){for(let _=0;_<=o;_++){let v=[l+d[0]*_,h+d[1]*_];Wi(Qf,[v,[v[0]+f[0]*p,v[1]+f[1]*p]],.12,.36,x,ye)}c===1&&Wi(Qf,[[l+f[0]*p,h+f[1]*p],[l+d[0]*o+f[0]*p,h+d[1]*o+f[1]*p]],.12,.36,x,ye)}let g=Pf(l+d[0]*o/2+f[0]*p/2,h+d[1]*o/2+f[1]*p/2),m=g>=0&&/home|apartment|resid|condo|family/i.test(ka(we[g][3]).name);for(let _=0;_<o;_++){let v=au.length,y=Co(v+4e3),M=l+d[0]*(_+.5)+f[0]*(p/2+(y-.5)*.5),w=h+d[1]*(_+.5)+f[1]*(p/2+(y-.5)*.5),b=ye.h(M,w)+.3,S=Co(v+9e3)<.2?Math.PI:0,R=Math.atan2(ye.h(M+f[0]*2,w+f[1]*2)-ye.h(M-f[0]*2,w-f[1]*2),4)*(S?-1:1);t_.setFromAxisAngle(xT,-u+S+(y-.5)*.05).multiply(new Ie().setFromAxisAngle(new F(0,0,1),R));let A={x:M,z:w,p:g,home:m,painted:!!i,rank:Co(v+77),m:pT.compose(mT.set(M,b,w),t_,gT).toArray(),car:ps.paint()},I=`${Math.floor(M/Fo)},${Math.floor(w/Fo)}`;au.push(A),(ll.get(I)||ll.set(I,{x:(Math.floor(M/Fo)+.5)*Fo,z:(Math.floor(w/Fo)+.5)*Fo,all:[]}).get(I)).all.push(A)}}var o_=(i,t)=>{let e=new ae(i.build(),t);return e.receiveShadow=!0,tp.add(e),e},al=new ue({vertexColors:!0,roughness:.95}),_T=new ue({color:"#b2b8b8",roughness:.95});yo(al,.6);var e_=o_(r_,al),vT=o_(Qf,new ue({vertexColors:!0,roughness:.9,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}));for(let i of ll.values())i.meshes=Po.map((t,e)=>{let n=i.all.filter(r=>r.car.body===e),s=new Pn(t,$h,n.length);return s.all=n,s.body=e,s.count=0,s.frustumCulled=!1,s.receiveShadow=!0,s.castShadow=!Ke,s.setColorAt(0,new At),n.length&&tp.add(s),s}).filter(t=>t.all.length);Ze.add(tp);var yT=i=>fT(i.home?dT:uT,k.hour)*(k.weekend&&!i.home?.72:1),n_="",i_=null;function lu(){for(let i of ll.values())for(let t of i.meshes){let e=0;for(let n of t.all)n.rank<yT(n)&&!te.covered?.(n.x,n.z)&&(t.instanceMatrix.array.set(n.m,e*16),n.car.toArray(t.instanceColor.array,e*3),e++);t.count=e,t.instanceMatrix.needsUpdate=t.instanceColor.needsUpdate=!0}}function ep(i,t){let e=`${Math.round(k.hour*8)},${k.weekend}`;e!==n_&&(n_=e,lu()),i_!==k.mode&&(i_=k.mode,e_.material=k.mode==="model"?al:_T);let n=/model|traffic|parking/.test(k.mode);e_.visible=n,vT.visible=n&&i<1500;let s=n&&i<3600,r=Ke?900:2600;for(let o of ll.values()){let a=Math.hypot(o.x-t.x,t.y-ye.h(o.x,o.z),o.z-t.z),c=s&&a<r+i*.4+400,l=a<Wh?Po:Xh;for(let h of o.meshes)h.visible=c&&h.count>0,h.geometry=l[h.body]}al.emissive.set("#e2c4a0"),al.emissiveIntensity=je.night.value*.03}function np(i){let t=au.filter(n=>n.p===i);if(!t.length)return"";let e=t.some(n=>n.painted);return Te("Parking spaces off the street",`About ${Fe(t.length)}`,"o",e?"Counted from lines in the 2022 aerial photo":"A guess from the size of the lot. No painted lines show in the photo")}var bT=["east","southeast","south","southwest","west","northwest","north","northeast"],cu=(i,t)=>bT[Math.round(Math.atan2(t,i)/Math.PI*4+8)%8],sp=i=>{let t=i.P,e=t[0],n=t[t.length-1];return[n[0]-e[0],n[1]-e[1]]},hu=3,a_=i=>Nt.edges.flatMap((t,e)=>t.n===Nt.edges[i].n?[e]:[]);function MT(i,t,e){let n=1/0,s=i.L/2;for(let r=0;r<i.P.length-1;r++){let[o,a]=i.P[r],[c,l]=i.P[r+1],h=c-o,d=l-a,u=h*h+d*d||1,f=Math.min(1,Math.max(0,((t-o)*h+(e-a)*d)/u)),p=(o+h*f-t)**2+(a+d*f-e)**2;p<n&&(n=p,s=i.S[r]+Math.sqrt(u)*f)}return s}var cl=(i,t)=>`${i} lane${i>1?"s":""} ${t}`;function ST(i,t,e){let n=Nt.edges[i],s=k.whole?a_(i):[i],r=sp(n),[o,a]=[cu(...r),cu(-r[0],-r[1])];k.undo=(k.undo||[]).concat([[new Map(k.changes),k.labels.slice()]]).slice(-20);for(let u of s){let f=sp(Nt.edges[u]),p=f[0]*r[0]+f[1]*r[1]>=0===t,x=ti(Nt.edges[u],k.changes.get(u)),g=ti(Nt.edges[u]),m=p?x.f&&Math.min(hu,Math.max(1,x.f+e)):x.f,_=p?x.b:x.b&&Math.min(hu,Math.max(1,x.b+e));m===x.f&&_===x.b||(m===g.f&&_===g.b?k.changes.delete(u):k.changes.set(u,`L${m},${_}`))}let c=ti(n,k.changes.get(i)),l=t?c.f:c.b,h=t?o:a,d=k.whole&&s.length>1?`${n.n}: ${cl(l,h)} along the street`:`${n.n}: ${c.b?c.f?c.f===c.b?`${cl(c.f,"each way")}`:`${c.f} ${o}, ${c.b} ${a}`:cl(c.b,a):cl(c.f,o)}${s.length===1&&a_(i).length>1?" (one block)":""}`;k.labels=k.labels.filter(u=>!u.ids.some(f=>s.includes(f))),s.some(u=>k.changes.has(u))&&k.labels.push({ids:s.filter(u=>k.changes.has(u)),text:d}),te.recalc?.()}function l_(i){let t=i.e,e=Nt.edges[t],n=document.querySelector("#info section"),s=Ae;if(!n||!s?.sim)return;let r=ti(e,k.changes.get(t)),o=sp(e),a=[[!0,cu(...o),r.f],[!1,cu(-o[0],-o[1]),r.b]].filter(v=>v[2]>0);if(!a.length)return;let c=Math.max(e.lf+e.lb,Math.min(2*hu,Math.floor(e.w/3.2))),l=(v,y,M,w,b)=>`<button data-live="${v}" aria-pressed="${!!M}"${b?` aria-label="${b}"`:""}${w?" disabled":""}>${y}</button>`,h=a.map(([v,y,M])=>`<span>${cl(M,y)}</span>`+l(`${v?"f":"b"}-`,"\u2212",!1,M<=1,`One fewer lane heading ${y}`)+l(`${v?"f":"b"}+`,"+",!1,M>=hu||r.f+r.b>=c,`One more lane heading ${y}`)).join(""),d=a.map(([v,y])=>{let M=s.blocked(t,v),w=s.canBlock(t,v);return l(`x${v?"f":"b"}`,`${M?w?"Close another lane":"Lane closed":"Close a lane"} heading ${y}`,M,!w)}).join(""),u=a.some(([v])=>s.blocked(t,v)),f=a.some(([v])=>s.canBlock(t,v))||u,p=s.live.limits.get(t),x=e.sp,g=[...new Set([x-10,x-5,x,x+5,x+10].filter(v=>v>=10&&v<=70))];n.insertAdjacentHTML("afterend",`<div id="live"><section><h3>Lanes</h3><div class="opts" style="grid-template-columns:minmax(0,1fr) 52px 52px;align-items:center">${h}</div></section>
<section><h3>Crash or roadwork</h3><div class="opts" style="grid-template-columns:1fr">${d}</div>${u?'<button class="link" data-live="clear">Clear the cones</button>':""}<small style="margin-top:6px">${f?"Only cars already driving react. Their routes stay the same.":"Cones need a block with two lanes one way. Use Closed instead."}</small></section>
<section><h3>Speed limit <span>Posted ${x} mph</span></h3><div class="opts" style="grid-template-columns:repeat(${g.length},1fr)">${g.map(v=>l(`s${v}`,`${v}`,(p||x)===v,!1,`${v} mph`)).join("")}</div></section></div>`);let m=document.getElementById("live"),_=i.x==null?null:MT(e,i.x,i.z);m.querySelectorAll("[data-live]").forEach(v=>v.onclick=()=>{let y=v.dataset.live;if(y==="clear")s.clearBlocks(t);else if(y[0]==="x")s.blockLane(t,y[1]==="f",_);else if(y[0]==="s")s.setLimit(t,+y.slice(1)===x?null:+y.slice(1));else{ST(t,y[0]==="f",y[1]==="+"?1:-1);return}gs()})}te.card=i=>{i?.kind==="lot"&&i.p>=0&&(Vf(i),$f(i),ft("#info dl")?.insertAdjacentHTML("beforeend",np(i.p))),i?.kind==="street"&&ft("#info section:last-child").insertAdjacentHTML("beforebegin",`<section>${Mo("Street parking","Signs from the city, the rest estimated")}<dl id="parkhere">${Ja(i.e)}</dl></section>`),i?.kind==="street"&&l_(i),No&&Zs()};te.legend=i=>i==="heights"?Gf():Of();te.changed=()=>{Ka(),Ya()};te.frame=(i,t)=>{jx(),Uf(i,t),qf(),ep(t,be.position)};te.ghosts=()=>lu();ft("#info").addEventListener("change",i=>{i.target.id==="whole"&&(ft("#parkhere").innerHTML=Ja(k.sel.e))});Ka();Do();Uo();Object.assign(window.twin,{lots:ip,parking:kf,planning:Zf,games:Qx});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
