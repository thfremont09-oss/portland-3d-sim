var f1=Object.defineProperty;var ao=(n,t)=>{for(var e in t)f1(n,e,{get:t[e],enumerable:!0})};var Ci={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},$i={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},u0=0,Mf=1,d0=2;var Or=1,f0=2,ko=3,rr=0,ei=1,rs=2,Fr=0,Uo=1,Sf=2,wf=3,Ef=4,p0=5;var Br=100,m0=101,g0=102,x0=103,v0=104,_0=200,y0=201,b0=202,M0=203,Tf=204,Af=205,S0=206,w0=207,E0=208,T0=209,A0=210,R0=211,C0=212,P0=213,I0=214,Vc=0,Wc=1,$c=2,wo=3,Xc=4,qc=5,Yc=6,Zc=7,Rf=0,L0=1,N0=2,os=0,Cf=1,Pf=2,If=3,Lf=4,Nf=5,Df=6,ul=7;var kf=300,zr=301,Oo=302,bh=303,Mh=304,Kc=1e3,Qi=1001,Jc=1002,Tn=1003,D0=1004;var dl=1005;var jn=1006,Sh=1007;var Rs=1008;var Dn=1009,Uf=1010,Of=1011,Fo=1012,wh=1013,Xi=1014,ri=1015,xi=1016,Eh=1017,Th=1018,Hr=1020,Ff=35902,Bf=35899,zf=1021,Hf=1022,qi=1023,Ms=1026,Cs=1027,Gr=1028,Ah=1029,or=1030,Rh=1031;var Ch=1033,fl=33776,pl=33777,ml=33778,gl=33779,Ph=35840,Ih=35841,Lh=35842,Nh=35843,Dh=36196,kh=37492,Uh=37496,Oh=37488,Fh=37489,xl=37490,Bh=37491,zh=37808,Hh=37809,Gh=37810,Vh=37811,Wh=37812,$h=37813,Xh=37814,qh=37815,Yh=37816,Zh=37817,Kh=37818,Jh=37819,jh=37820,Qh=37821,tu=36492,eu=36494,nu=36495,iu=36283,su=36284,vl=36285,ru=36286;var Ga=2300,jc=2301,Hc=2302,uf=2303,df=2400,ff=2401,pf=2402;var k0=3200;var ou=0,U0=1,Ps="",In="srgb",Va="srgb-linear",Wa="linear",Ne="srgb";var Gc=7680;var O0=519,F0=512,B0=513,z0=514,Gf=515,H0=516,G0=517,Vf=518,Wf=519,V0=35044,$f=35048;var Xf="300 es",Ai=2e3,Eo=2001;function p1(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function m1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function $a(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function W0(){let n=$a("canvas");return n.style.display="block",n}var Pg={},To=null;function qf(...n){let t="THREE."+n.shift();To?To("log",t,...n):console.log(t,...n)}function $0(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Zt(...n){n=$0(n);let t="THREE."+n.shift();if(To)To("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Qt(...n){n=$0(n);let t="THREE."+n.shift();if(To)To("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Ba(...n){let t=n.join(" ");t in Pg||(Pg[t]=!0,Zt(...n))}function X0(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var q0={[Vc]:Vc,[$c]:Yc,[Xc]:Xc,[wo]:qc,[Wc]:Wc,[Yc]:$c,[Zc]:Zc,[qc]:wo},Hi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ig=1234567,za=Math.PI/180,Ao=180/Math.PI;function Bo(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Gn[n&255]+Gn[n>>8&255]+Gn[n>>16&255]+Gn[n>>24&255]+"-"+Gn[t&255]+Gn[t>>8&255]+"-"+Gn[t>>16&15|64]+Gn[t>>24&255]+"-"+Gn[e&63|128]+Gn[e>>8&255]+"-"+Gn[e>>16&255]+Gn[e>>24&255]+Gn[i&255]+Gn[i>>8&255]+Gn[i>>16&255]+Gn[i>>24&255]).toLowerCase()}function ye(n,t,e){return Math.max(t,Math.min(e,n))}function Yf(n,t){return(n%t+t)%t}function g1(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function x1(n,t,e){return n!==t?(e-n)/(t-n):0}function Ha(n,t,e){return(1-e)*n+e*t}function v1(n,t,e,i){return Ha(n,t,1-Math.exp(-e*i))}function _1(n,t=1){return t-Math.abs(Yf(n,t*2)-t)}function y1(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function b1(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function M1(n,t){return n+Math.floor(Math.random()*(t-n+1))}function S1(n,t){return n+Math.random()*(t-n)}function w1(n){return n*(.5-Math.random())}function E1(n){n!==void 0&&(Ig=n);let t=Ig+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function T1(n){return n*za}function A1(n){return n*Ao}function R1(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function C1(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Zf(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function P1(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),h=o((t+i)/2),d=r((t-i)/2),u=o((t-i)/2),f=r((i-t)/2),p=o((i-t)/2);switch(s){case"XYX":n.set(a*h,c*d,c*u,a*l);break;case"YZY":n.set(c*u,a*h,c*d,a*l);break;case"ZXZ":n.set(c*d,c*u,a*h,a*l);break;case"XZX":n.set(a*h,c*p,c*f,a*l);break;case"YXY":n.set(c*f,a*h,c*p,a*l);break;case"ZYZ":n.set(c*p,c*f,a*h,a*l);break;default:Zt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Kf(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Y0(n,t){if(t.constructor===Float32Array)return n;let e=Kf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Z0(n,t){if(t.constructor===Float32Array)return n;let e=Kf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var as={DEG2RAD:za,RAD2DEG:Ao,generateUUID:Bo,clamp:ye,euclideanModulo:Yf,mapLinear:g1,inverseLerp:x1,lerp:Ha,damp:v1,pingpong:_1,smoothstep:y1,smootherstep:b1,randInt:M1,randFloat:S1,randFloatSpread:w1,seededRandom:E1,degToRad:T1,radToDeg:A1,isPowerOfTwo:R1,ceilPowerOfTwo:C1,floorPowerOfTwo:Zf,setQuaternionFromProperEuler:P1,normalize:Z0,denormalize:Y0},Dt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ye(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ye(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Fe=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],d=i[s+3],u=r[o+0],f=r[o+1],p=r[o+2],x=r[o+3];if(d!==x||c!==u||l!==f||h!==p){let g=c*u+l*f+h*p+d*x;g<0&&(u=-u,f=-f,p=-p,x=-x,g=-g);let m=1-a;if(g<.9995){let v=Math.acos(g),_=Math.sin(v);m=Math.sin(m*v)/_,a=Math.sin(a*v)/_,c=c*m+u*a,l=l*m+f*a,h=h*m+p*a,d=d*m+x*a}else{c=c*m+u*a,l=l*m+f*a,h=h*m+p*a,d=d*m+x*a;let v=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=v,l*=v,h*=v,d*=v}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],d=r[o],u=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+h*d+c*f-l*u,t[e+1]=c*p+h*u+l*d-a*f,t[e+2]=l*p+h*f+a*u-c*d,t[e+3]=h*p-a*d-c*u-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),d=a(r/2),u=c(i/2),f=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=u*h*d+l*f*p,this._y=l*f*d-u*h*p,this._z=l*h*p+u*f*d,this._w=l*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+l*f*p,this._y=l*f*d-u*h*p,this._z=l*h*p-u*f*d,this._w=l*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-l*f*p,this._y=l*f*d+u*h*p,this._z=l*h*p+u*f*d,this._w=l*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-l*f*p,this._y=l*f*d+u*h*p,this._z=l*h*p-u*f*d,this._w=l*h*d+u*f*p;break;case"YZX":this._x=u*h*d+l*f*p,this._y=l*f*d+u*h*p,this._z=l*h*p-u*f*d,this._w=l*h*d-u*f*p;break;case"XZY":this._x=u*h*d-l*f*p,this._y=l*f*d-u*h*p,this._z=l*h*p+u*f*d,this._w=l*h*d+u*f*p;break;default:Zt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],d=e[10],u=i+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(i>a&&i>d){let f=2*Math.sqrt(1+i-a-d);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>d){let f=2*Math.sqrt(1+a-i-d);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+d-i-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ye(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Lg.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Lg.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*e-r*s),d=2*(r*i-o*e);return this.x=e+c*l+o*d-a*h,this.y=i+c*h+a*l-r*d,this.z=s+c*d+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ye(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Vd.copy(this).projectOnVector(t),this.sub(Vd)}reflect(t){return this.sub(Vd.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ye(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Vd=new z,Lg=new Fe,ee=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],d=i[7],u=i[2],f=i[5],p=i[8],x=s[0],g=s[3],m=s[6],v=s[1],_=s[4],y=s[7],M=s[2],S=s[5],b=s[8];return r[0]=o*x+a*v+c*M,r[3]=o*g+a*_+c*S,r[6]=o*m+a*y+c*b,r[1]=l*x+h*v+d*M,r[4]=l*g+h*_+d*S,r[7]=l*m+h*y+d*b,r[2]=u*x+f*v+p*M,r[5]=u*g+f*_+p*S,r[8]=u*m+f*y+p*b,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=h*o-a*l,u=a*c-h*r,f=l*r-o*c,p=e*d+i*u+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=d*x,t[1]=(s*l-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=u*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(i*c-l*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return Ba("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Wd.makeScale(t,e)),this}rotate(t){return Ba("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Wd.makeRotation(-t)),this}translate(t,e){return Ba("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Wd.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Wd=new ee,Ng=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dg=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function I1(){let n={enabled:!0,workingColorSpace:Va,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ne&&(s.r=bs(s.r),s.g=bs(s.g),s.b=bs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ne&&(s.r=So(s.r),s.g=So(s.g),s.b=So(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ps?Wa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Va]:{primaries:t,whitePoint:i,transfer:Wa,toXYZ:Ng,fromXYZ:Dg,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:In},outputColorSpaceConfig:{drawingBufferColorSpace:In}},[In]:{primaries:t,whitePoint:i,transfer:Ne,toXYZ:Ng,fromXYZ:Dg,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:In}}}),n}var we=I1();function bs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function So(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var lo,Qc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{lo===void 0&&(lo=$a("canvas")),lo.width=t.width,lo.height=t.height;let s=lo.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=lo}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=$a("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=bs(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(bs(e[i]/255)*255):e[i]=bs(e[i]);return{data:e,width:t.width,height:t.height}}else return Zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},L1=0,Ro=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:L1++}),this.uuid=Bo(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push($d(s[o].image)):r.push($d(s[o]))}else r=$d(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function $d(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Qc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Zt("Texture: Unable to serialize Texture."),{})}var N1=0,Xd=new z,Qn=class n extends Hi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Qi,s=Qi,r=jn,o=Rs,a=qi,c=Dn,l=n.DEFAULT_ANISOTROPY,h=Ps){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:N1++}),this.uuid=Bo(),this.name="",this.source=new Ro(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Dt(0,0),this.repeat=new Dt(1,1),this.center=new Dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Xd).x}get height(){return this.source.getSize(Xd).y}get depth(){return this.source.getSize(Xd).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Zt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==kf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Kc:t.x=t.x-Math.floor(t.x);break;case Qi:t.x=t.x<0?0:1;break;case Jc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Kc:t.y=t.y-Math.floor(t.y);break;case Qi:t.y=t.y<0?0:1;break;case Jc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Qn.DEFAULT_IMAGE=null;Qn.DEFAULT_MAPPING=kf;Qn.DEFAULT_ANISOTROPY=1;var Ve=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],p=c[9],x=c[2],g=c[6],m=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(p+g)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(l+1)/2,y=(f+1)/2,M=(m+1)/2,S=(h+u)/4,b=(d+x)/4,w=(p+g)/4;return _>y&&_>M?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=S/i,r=b/i):y>M?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=S/s,r=w/s):M<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),i=b/r,s=w/r),this.set(i,s,r,e),this}let v=Math.sqrt((g-p)*(g-p)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(d-x)/v,this.z=(u-h)/v,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this.w=ye(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this.w=ye(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ye(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},th=class extends Hi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ve(0,0,t,e),this.scissorTest=!1,this.viewport=new Ve(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Qn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:jn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ro(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ti=class extends th{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Xa=class extends Qn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var eh=class extends Qn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ae=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,a,c,l,h,d,u,f,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,h,d,u,f,p,x,g)}set(t,e,i,s,r,o,a,c,l,h,d,u,f,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/co.setFromMatrixColumn(t,0).length(),r=1/co.setFromMatrixColumn(t,1).length(),o=1/co.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*h,f=o*d,p=a*h,x=a*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=f+p*l,e[5]=u-x*l,e[9]=-a*c,e[2]=x-u*l,e[6]=p+f*l,e[10]=o*c}else if(t.order==="YXZ"){let u=c*h,f=c*d,p=l*h,x=l*d;e[0]=u+x*a,e[4]=p*a-f,e[8]=o*l,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=x+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*h,f=c*d,p=l*h,x=l*d;e[0]=u-x*a,e[4]=-o*d,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=x-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*h,f=o*d,p=a*h,x=a*d;e[0]=c*h,e[4]=p*l-f,e[8]=u*l+x,e[1]=c*d,e[5]=x*l+u,e[9]=f*l-p,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,f=o*l,p=a*c,x=a*l;e[0]=c*h,e[4]=x-u*d,e[8]=p*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*d+p,e[10]=u-x*d}else if(t.order==="XZY"){let u=o*c,f=o*l,p=a*c,x=a*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=u*d+x,e[5]=o*h,e[9]=f*d-p,e[2]=p*d-f,e[6]=a*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(D1,t,k1)}lookAt(t,e,i){let s=this.elements;return di.subVectors(t,e),di.lengthSq()===0&&(di.z=1),di.normalize(),Xs.crossVectors(i,di),Xs.lengthSq()===0&&(Math.abs(i.z)===1?di.x+=1e-4:di.z+=1e-4,di.normalize(),Xs.crossVectors(i,di)),Xs.normalize(),gc.crossVectors(di,Xs),s[0]=Xs.x,s[4]=gc.x,s[8]=di.x,s[1]=Xs.y,s[5]=gc.y,s[9]=di.y,s[2]=Xs.z,s[6]=gc.z,s[10]=di.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],d=i[5],u=i[9],f=i[13],p=i[2],x=i[6],g=i[10],m=i[14],v=i[3],_=i[7],y=i[11],M=i[15],S=s[0],b=s[4],w=s[8],P=s[12],A=s[1],L=s[5],I=s[9],$=s[13],C=s[2],B=s[6],G=s[10],T=s[14],W=s[3],O=s[7],Y=s[11],q=s[15];return r[0]=o*S+a*A+c*C+l*W,r[4]=o*b+a*L+c*B+l*O,r[8]=o*w+a*I+c*G+l*Y,r[12]=o*P+a*$+c*T+l*q,r[1]=h*S+d*A+u*C+f*W,r[5]=h*b+d*L+u*B+f*O,r[9]=h*w+d*I+u*G+f*Y,r[13]=h*P+d*$+u*T+f*q,r[2]=p*S+x*A+g*C+m*W,r[6]=p*b+x*L+g*B+m*O,r[10]=p*w+x*I+g*G+m*Y,r[14]=p*P+x*$+g*T+m*q,r[3]=v*S+_*A+y*C+M*W,r[7]=v*b+_*L+y*B+M*O,r[11]=v*w+_*I+y*G+M*Y,r[15]=v*P+_*$+y*T+M*q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],x=t[7],g=t[11],m=t[15],v=c*f-l*u,_=a*f-l*d,y=a*u-c*d,M=o*f-l*h,S=o*u-c*h,b=o*d-a*h;return e*(x*v-g*_+m*y)-i*(p*v-g*M+m*S)+s*(p*_-x*M+m*b)-r*(p*y-x*S+g*b)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],h=t[10];return e*(o*h-a*l)-i*(r*h-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],x=t[13],g=t[14],m=t[15],v=e*a-i*o,_=e*c-s*o,y=e*l-r*o,M=i*c-s*a,S=i*l-r*a,b=s*l-r*c,w=h*x-d*p,P=h*g-u*p,A=h*m-f*p,L=d*g-u*x,I=d*m-f*x,$=u*m-f*g,C=v*$-_*I+y*L+M*A-S*P+b*w;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/C;return t[0]=(a*$-c*I+l*L)*B,t[1]=(s*I-i*$-r*L)*B,t[2]=(x*b-g*S+m*M)*B,t[3]=(u*S-d*b-f*M)*B,t[4]=(c*A-o*$-l*P)*B,t[5]=(e*$-s*A+r*P)*B,t[6]=(g*y-p*b-m*_)*B,t[7]=(h*b-u*y+f*_)*B,t[8]=(o*I-a*A+l*w)*B,t[9]=(i*A-e*I-r*w)*B,t[10]=(p*S-x*y+m*v)*B,t[11]=(d*y-h*S-f*v)*B,t[12]=(a*P-o*L-c*w)*B,t[13]=(e*L-i*P+s*w)*B,t[14]=(x*_-p*M-g*v)*B,t[15]=(h*M-d*_+u*v)*B,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,d=a+a,u=r*l,f=r*h,p=r*d,x=o*h,g=o*d,m=a*d,v=c*l,_=c*h,y=c*d,M=i.x,S=i.y,b=i.z;return s[0]=(1-(x+m))*M,s[1]=(f+y)*M,s[2]=(p-_)*M,s[3]=0,s[4]=(f-y)*S,s[5]=(1-(u+m))*S,s[6]=(g+v)*S,s[7]=0,s[8]=(p+_)*b,s[9]=(g-v)*b,s[10]=(1-(u+x))*b,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=co.set(s[0],s[1],s[2]).length(),a=co.set(s[4],s[5],s[6]).length(),c=co.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Fi.copy(this);let l=1/o,h=1/a,d=1/c;return Fi.elements[0]*=l,Fi.elements[1]*=l,Fi.elements[2]*=l,Fi.elements[4]*=h,Fi.elements[5]*=h,Fi.elements[6]*=h,Fi.elements[8]*=d,Fi.elements[9]*=d,Fi.elements[10]*=d,e.setFromRotationMatrix(Fi),i.x=o,i.y=a,i.z=c,this}makePerspective(t,e,i,s,r,o,a=Ai,c=!1){let l=this.elements,h=2*r/(e-t),d=2*r/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s),p,x;if(c)p=r/(o-r),x=o*r/(o-r);else if(a===Ai)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Eo)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Ai,c=!1){let l=this.elements,h=2/(e-t),d=2/(i-s),u=-(e+t)/(e-t),f=-(i+s)/(i-s),p,x;if(c)p=1/(o-r),x=o/(o-r);else if(a===Ai)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===Eo)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},co=new z,Fi=new ae,D1=new z(0,0,0),k1=new z(1,1,1),Xs=new z,gc=new z,di=new z,kg=new ae,Ug=new Fe,Gi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ye(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ye(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ye(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return kg.makeRotationFromQuaternion(t),this.setFromRotationMatrix(kg,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ug.setFromEuler(this),this.setFromQuaternion(Ug,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gi.DEFAULT_ORDER="XYZ";var Co=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},U1=0,Og=new z,ho=new Fe,gs=new ae,xc=new z,Ia=new z,O1=new z,F1=new Fe,Fg=new z(1,0,0),Bg=new z(0,1,0),zg=new z(0,0,1),Hg={type:"added"},B1={type:"removed"},uo={type:"childadded",child:null},qd={type:"childremoved",child:null},Nn=class n extends Hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:U1++}),this.uuid=Bo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new z,e=new Gi,i=new Fe,s=new z(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ae},normalMatrix:{value:new ee}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Co,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ho.setFromAxisAngle(t,e),this.quaternion.multiply(ho),this}rotateOnWorldAxis(t,e){return ho.setFromAxisAngle(t,e),this.quaternion.premultiply(ho),this}rotateX(t){return this.rotateOnAxis(Fg,t)}rotateY(t){return this.rotateOnAxis(Bg,t)}rotateZ(t){return this.rotateOnAxis(zg,t)}translateOnAxis(t,e){return Og.copy(t).applyQuaternion(this.quaternion),this.position.add(Og.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Fg,t)}translateY(t){return this.translateOnAxis(Bg,t)}translateZ(t){return this.translateOnAxis(zg,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(gs.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?xc.copy(t):xc.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ia.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gs.lookAt(Ia,xc,this.up):gs.lookAt(xc,Ia,this.up),this.quaternion.setFromRotationMatrix(gs),s&&(gs.extractRotation(s.matrixWorld),ho.setFromRotationMatrix(gs),this.quaternion.premultiply(ho.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Hg),uo.child=t,this.dispatchEvent(uo),uo.child=null):Qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(B1),qd.child=t,this.dispatchEvent(qd),qd.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),gs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),gs.multiply(t.parent.matrixWorld)),t.applyMatrix4(gs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Hg),uo.child=t,this.dispatchEvent(uo),uo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ia,t,O1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ia,F1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Nn.DEFAULT_UP=new z(0,1,0);Nn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var an=class extends Nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},z1={type:"move"},Po=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new an,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new an,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new an,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,i),m=this._getHandJoint(l,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;l.inputState.pinching&&u>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(z1)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new an;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},K0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qs={h:0,s:0,l:0},vc={h:0,s:0,l:0};function Yd(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Rt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=In){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,we.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=we.workingColorSpace){return this.r=t,this.g=e,this.b=i,we.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=we.workingColorSpace){if(t=Yf(t,1),e=ye(e,0,1),i=ye(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Yd(o,r,t+1/3),this.g=Yd(o,r,t),this.b=Yd(o,r,t-1/3)}return we.colorSpaceToWorking(this,s),this}setStyle(t,e=In){function i(r){r!==void 0&&parseFloat(r)<1&&Zt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Zt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=In){let i=K0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=bs(t.r),this.g=bs(t.g),this.b=bs(t.b),this}copyLinearToSRGB(t){return this.r=So(t.r),this.g=So(t.g),this.b=So(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=In){return we.workingToColorSpace(Vn.copy(this),t),Math.round(ye(Vn.r*255,0,255))*65536+Math.round(ye(Vn.g*255,0,255))*256+Math.round(ye(Vn.b*255,0,255))}getHexString(t=In){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=we.workingColorSpace){we.workingToColorSpace(Vn.copy(this),e);let i=Vn.r,s=Vn.g,r=Vn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case i:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-i)/d+2;break;case r:c=(i-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=we.workingColorSpace){return we.workingToColorSpace(Vn.copy(this),e),t.r=Vn.r,t.g=Vn.g,t.b=Vn.b,t}getStyle(t=In){we.workingToColorSpace(Vn.copy(this),t);let e=Vn.r,i=Vn.g,s=Vn.b;return t!==In?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(qs),this.setHSL(qs.h+t,qs.s+e,qs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(qs),t.getHSL(vc);let i=Ha(qs.h,vc.h,e),s=Ha(qs.s,vc.s,e),r=Ha(qs.l,vc.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Vn=new Rt;Rt.NAMES=K0;var qa=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Rt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},js=class extends Nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gi,this.environmentIntensity=1,this.environmentRotation=new Gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Bi=new z,xs=new z,Zd=new z,vs=new z,fo=new z,po=new z,Gg=new z,Kd=new z,Jd=new z,jd=new z,Qd=new Ve,tf=new Ve,ef=new Ve,Js=class n{constructor(t=new z,e=new z,i=new z){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Bi.subVectors(t,e),s.cross(Bi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Bi.subVectors(s,e),xs.subVectors(i,e),Zd.subVectors(t,e);let o=Bi.dot(Bi),a=Bi.dot(xs),c=Bi.dot(Zd),l=xs.dot(xs),h=xs.dot(Zd),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(l*c-a*h)*u,p=(o*h-a*c)*u;return r.set(1-f-p,p,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,vs)===null?!1:vs.x>=0&&vs.y>=0&&vs.x+vs.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,vs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,vs.x),c.addScaledVector(o,vs.y),c.addScaledVector(a,vs.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return Qd.setScalar(0),tf.setScalar(0),ef.setScalar(0),Qd.fromBufferAttribute(t,e),tf.fromBufferAttribute(t,i),ef.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Qd,r.x),o.addScaledVector(tf,r.y),o.addScaledVector(ef,r.z),o}static isFrontFacing(t,e,i,s){return Bi.subVectors(i,e),xs.subVectors(t,e),Bi.cross(xs).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Bi.subVectors(this.c,this.b),xs.subVectors(this.a,this.b),Bi.cross(xs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;fo.subVectors(s,i),po.subVectors(r,i),Kd.subVectors(t,i);let c=fo.dot(Kd),l=po.dot(Kd);if(c<=0&&l<=0)return e.copy(i);Jd.subVectors(t,s);let h=fo.dot(Jd),d=po.dot(Jd);if(h>=0&&d<=h)return e.copy(s);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),e.copy(i).addScaledVector(fo,o);jd.subVectors(t,r);let f=fo.dot(jd),p=po.dot(jd);if(p>=0&&f<=p)return e.copy(r);let x=f*l-c*p;if(x<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(i).addScaledVector(po,a);let g=h*p-f*d;if(g<=0&&d-h>=0&&f-p>=0)return Gg.subVectors(r,s),a=(d-h)/(d-h+(f-p)),e.copy(s).addScaledVector(Gg,a);let m=1/(g+x+u);return o=x*m,a=u*m,e.copy(i).addScaledVector(fo,o).addScaledVector(po,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ts=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(zi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(zi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=zi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,zi):zi.fromBufferAttribute(r,o),zi.applyMatrix4(t.matrixWorld),this.expandByPoint(zi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),_c.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),_c.copy(i.boundingBox)),_c.applyMatrix4(t.matrixWorld),this.union(_c)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,zi),zi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(La),yc.subVectors(this.max,La),mo.subVectors(t.a,La),go.subVectors(t.b,La),xo.subVectors(t.c,La),Ys.subVectors(go,mo),Zs.subVectors(xo,go),Pr.subVectors(mo,xo);let e=[0,-Ys.z,Ys.y,0,-Zs.z,Zs.y,0,-Pr.z,Pr.y,Ys.z,0,-Ys.x,Zs.z,0,-Zs.x,Pr.z,0,-Pr.x,-Ys.y,Ys.x,0,-Zs.y,Zs.x,0,-Pr.y,Pr.x,0];return!nf(e,mo,go,xo,yc)||(e=[1,0,0,0,1,0,0,0,1],!nf(e,mo,go,xo,yc))?!1:(bc.crossVectors(Ys,Zs),e=[bc.x,bc.y,bc.z],nf(e,mo,go,xo,yc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,zi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(zi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(_s[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),_s[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),_s[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),_s[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),_s[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),_s[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),_s[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),_s[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(_s),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},_s=[new z,new z,new z,new z,new z,new z,new z,new z],zi=new z,_c=new ts,mo=new z,go=new z,xo=new z,Ys=new z,Zs=new z,Pr=new z,La=new z,yc=new z,bc=new z,Ir=new z;function nf(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ir.fromArray(n,r);let a=s.x*Math.abs(Ir.x)+s.y*Math.abs(Ir.y)+s.z*Math.abs(Ir.z),c=t.dot(Ir),l=e.dot(Ir),h=i.dot(Ir);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var dn=new z,Mc=new Dt,H1=0,ln=class extends Hi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:H1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=V0,this.updateRanges=[],this.gpuType=ri,this.version=0,this._normalizationScale=t!==void 0?Kf(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Mc.fromBufferAttribute(this,e),Mc.applyMatrix3(t),this.setXY(e,Mc.x,Mc.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix3(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix4(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)dn.fromBufferAttribute(this,e),dn.applyNormalMatrix(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)dn.fromBufferAttribute(this,e),dn.transformDirection(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Y0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Z0(t,this.array)}};var Ya=class extends ln{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Za=class extends ln{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var he=class extends ln{constructor(t,e,i){super(new Float32Array(t),e,i)}},G1=new ts,Na=new z,sf=new z,Ss=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):G1.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Na.subVectors(t,this.center);let e=Na.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Na,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(sf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Na.copy(t.center).add(sf)),this.expandByPoint(Na.copy(t.center).sub(sf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},V1=0,Ti=new ae,rf=new Nn,vo=new z,fi=new ts,Da=new ts,En=new z,Je=class n extends Hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:V1++}),this.uuid=Bo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(p1(t)?Za:Ya)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ee().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ti.makeRotationFromQuaternion(t),this.applyMatrix4(Ti),this}rotateX(t){return Ti.makeRotationX(t),this.applyMatrix4(Ti),this}rotateY(t){return Ti.makeRotationY(t),this.applyMatrix4(Ti),this}rotateZ(t){return Ti.makeRotationZ(t),this.applyMatrix4(Ti),this}translate(t,e,i){return Ti.makeTranslation(t,e,i),this.applyMatrix4(Ti),this}scale(t,e,i){return Ti.makeScale(t,e,i),this.applyMatrix4(Ti),this}lookAt(t){return rf.lookAt(t),rf.updateMatrix(),this.applyMatrix4(rf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vo).negate(),this.translate(vo.x,vo.y,vo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new he(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ts);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];fi.setFromBufferAttribute(r),this.morphTargetsRelative?(En.addVectors(this.boundingBox.min,fi.min),this.boundingBox.expandByPoint(En),En.addVectors(this.boundingBox.max,fi.max),this.boundingBox.expandByPoint(En)):(this.boundingBox.expandByPoint(fi.min),this.boundingBox.expandByPoint(fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ss);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let i=this.boundingSphere.center;if(fi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Da.setFromBufferAttribute(a),this.morphTargetsRelative?(En.addVectors(fi.min,Da.min),fi.expandByPoint(En),En.addVectors(fi.max,Da.max),fi.expandByPoint(En)):(fi.expandByPoint(Da.min),fi.expandByPoint(Da.max))}fi.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)En.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(En));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)En.fromBufferAttribute(a,l),c&&(vo.fromBufferAttribute(t,l),En.add(vo)),s=Math.max(s,i.distanceToSquared(En))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new ln(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(i.count);for(let P=0;P<i.count;P++)a[P]=new z,c[P]=new z;let h=new z,d=new z,u=new z,f=new Dt,p=new Dt,x=new Dt,g=new z,m=new z;function v(P,A,L){l[P]=l[A]=l[L]=1,h.fromBufferAttribute(i,P),d.fromBufferAttribute(i,A),u.fromBufferAttribute(i,L),f.fromBufferAttribute(r,P),p.fromBufferAttribute(r,A),x.fromBufferAttribute(r,L),d.sub(h),u.sub(h),p.sub(f),x.sub(f);let I=1/(p.x*x.y-x.x*p.y);isFinite(I)&&(g.copy(d).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(I),m.copy(u).multiplyScalar(p.x).addScaledVector(d,-x.x).multiplyScalar(I),a[P].add(g),a[A].add(g),a[L].add(g),c[P].add(m),c[A].add(m),c[L].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let P=0,A=_.length;P<A;++P){let L=_[P],I=L.start,$=L.count;for(let C=I,B=I+$;C<B;C+=3)v(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let y=new z,M=new z,S=new z,b=new z;function w(P){S.fromBufferAttribute(s,P),b.copy(S);let A=a[P];y.copy(A),y.sub(S.multiplyScalar(S.dot(A))).normalize(),M.crossVectors(b,A);let I=M.dot(c[P])<0?-1:1;o.setXYZW(P,y.x,y.y,y.z,I)}for(let P=0,A=i.count;P<A;++P)l[P]&&w(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new ln(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let s=new z,r=new z,o=new z,a=new z,c=new z,l=new z,h=new z,d=new z;if(t)for(let u=0,f=t.count;u<f;u+=3){let p=t.getX(u+0),x=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(i,p),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,g),a.add(h),c.add(h),l.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)En.fromBufferAttribute(t,e),En.normalize(),t.setXYZ(e,En.x,En.y,En.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,d=a.normalized,u=new l.constructor(c.length*h),f=0,p=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*h;for(let m=0;m<h;m++)u[p++]=l[f++]}return new ln(u,h,d)}if(this.index===null)return Zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,d=l.length;h<d;h++){let u=l[h],f=t(u,i);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let f=l[d];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],d=r[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var of=new z,W1=new z,$1=new ee,Ln=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=of.subVectors(i,e).cross(W1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(of),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||$1.getNormalMatrix(t),s=this.coplanarPoint(of).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},X1=0,ws=class extends Hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:X1++}),this.uuid=Bo(),this.name="",this.type="Material",this.blending=Uo,this.side=rr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Tf,this.blendDst=Af,this.blendEquation=Br,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Rt(0,0,0),this.blendAlpha=0,this.depthFunc=wo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=O0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gc,this.stencilZFail=Gc,this.stencilZPass=Gc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Zt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Rt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Ln().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Dt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Dt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ys=new z,af=new z,Sc=new z,wc=new z,Qs=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ys)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ys.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ys.copy(this.origin).addScaledVector(this.direction,e),ys.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){af.copy(t).add(e).multiplyScalar(.5),Sc.copy(e).sub(t).normalize(),wc.copy(this.origin).sub(af);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Sc),a=wc.dot(this.direction),c=-wc.dot(Sc),l=wc.lengthSq(),h=Math.abs(1-o*o),d,u,f,p;if(h>0)if(d=o*c-a,u=o*a-c,p=r*h,d>=0)if(u>=-p)if(u<=p){let x=1/h;d*=x,u*=x,f=d*(d+o*u+2*a)+u*(o*d+u+2*c)+l}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u<=-p?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l):u<=p?(d=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(af).addScaledVector(Sc,u),f}intersectSphere(t,e){if(t.radius<0)return null;ys.subVectors(t.center,this.origin);let i=ys.dot(this.direction),s=ys.dot(ys)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(i=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(i=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ys)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,d=t.x-o.x,u=t.y-o.y,f=t.z-o.z,p=e.x-o.x,x=e.y-o.y,g=e.z-o.z,m=i.x-o.x,v=i.y-o.y,_=i.z-o.z,y=Math.abs(c),M=Math.abs(l),S=Math.abs(h),b,w,P,A,L,I,$,C,B,G,T,W;if(y>=M&&y>=S?(P=c,I=d,B=p,W=m,c>=0?(b=l,w=h,A=u,L=f,$=x,C=g,G=v,T=_):(b=h,w=l,A=f,L=u,$=g,C=x,G=_,T=v)):M>=S?(P=l,I=u,B=x,W=v,l>=0?(b=h,w=c,A=f,L=d,$=g,C=p,G=_,T=m):(b=c,w=h,A=d,L=f,$=p,C=g,G=m,T=_)):(P=h,I=f,B=g,W=_,h>=0?(b=c,w=l,A=d,L=u,$=p,C=x,G=m,T=v):(b=l,w=c,A=u,L=d,$=x,C=p,G=v,T=m)),P===0)return null;let O=b/P,Y=w/P,q=1/P,D=A-O*I,Z=L-Y*I,F=$-O*B,tt=C-Y*B,et=G-O*W,rt=T-Y*W,U=et*tt-rt*F,Q=D*rt-Z*et,ut=F*Z-tt*D;if(s){if(U<0||Q<0||ut<0)return null}else if((U<0||Q<0||ut<0)&&(U>0||Q>0||ut>0))return null;let st=U+Q+ut;if(st===0)return null;let ft=q*(U*I+Q*B+ut*W);return(st>0?ft<0:ft>0)?null:this.at(ft/st,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ri=class extends ws{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.combine=Rf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Vg=new ae,Lr=new Qs,Ec=new Ss,Wg=new z,Tc=new z,Ac=new z,Rc=new z,lf=new z,Cc=new z,$g=new z,Pc=new z,de=class extends Nn{constructor(t=new Je,e=new Ri){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Cc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],d=r[c];h!==0&&(lf.fromBufferAttribute(d,t),o?Cc.addScaledVector(lf,h):Cc.addScaledVector(lf.sub(e),h))}e.add(Cc)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ec.copy(i.boundingSphere),Ec.applyMatrix4(r),Lr.copy(t.ray).recast(t.near),!(Ec.containsPoint(Lr.origin)===!1&&(Lr.intersectSphere(Ec,Wg)===null||Lr.origin.distanceToSquared(Wg)>(t.far-t.near)**2))&&(Vg.copy(r).invert(),Lr.copy(t.ray).applyMatrix4(Vg),!(i.boundingBox!==null&&Lr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Lr)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){let g=u[p],m=o[g.materialIndex],v=Math.max(g.start,f.start),_=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let y=v,M=_;y<M;y+=3){let S=a.getX(y),b=a.getX(y+1),w=a.getX(y+2);s=Ic(this,m,t,i,l,h,d,S,b,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let v=a.getX(g),_=a.getX(g+1),y=a.getX(g+2);s=Ic(this,o,t,i,l,h,d,v,_,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){let g=u[p],m=o[g.materialIndex],v=Math.max(g.start,f.start),_=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let y=v,M=_;y<M;y+=3){let S=y,b=y+1,w=y+2;s=Ic(this,m,t,i,l,h,d,S,b,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let v=g,_=g+1,y=g+2;s=Ic(this,o,t,i,l,h,d,v,_,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function q1(n,t,e,i,s,r,o,a){let c;if(t.side===ei?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===rr,a),c===null)return null;Pc.copy(a),Pc.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Pc);return l<e.near||l>e.far?null:{distance:l,point:Pc.clone(),object:n}}function Ic(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,Tc),n.getVertexPosition(c,Ac),n.getVertexPosition(l,Rc);let h=q1(n,t,e,i,Tc,Ac,Rc,$g);if(h){let d=new z;Js.getBarycoord($g,Tc,Ac,Rc,d),s&&(h.uv=Js.getInterpolatedAttribute(s,a,c,l,d,new Dt)),r&&(h.uv1=Js.getInterpolatedAttribute(r,a,c,l,d,new Dt)),o&&(h.normal=Js.getInterpolatedAttribute(o,a,c,l,d,new z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new z,materialIndex:0};Js.getNormal(Tc,Ac,Rc,u.normal),h.face=u,h.barycoord=d}return h}var Ka=class extends Qn{constructor(t=null,e=1,i=1,s,r,o,a,c,l=Tn,h=Tn,d,u){super(null,o,a,c,l,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var es=class extends ln{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},_o=new ae,Xg=new ae,Lc=[],qg=new ts,Y1=new ae,ka=new de,Ua=new Ss,Wn=class extends de{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new es(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Y1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ts),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,_o),qg.copy(t.boundingBox).applyMatrix4(_o),this.boundingBox.union(qg)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ss),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,_o),Ua.copy(t.boundingSphere).applyMatrix4(_o),this.boundingSphere.union(Ua)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(ka.geometry=this.geometry,ka.material=this.material,ka.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ua.copy(this.boundingSphere),Ua.applyMatrix4(i),t.ray.intersectsSphere(Ua)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,_o),Xg.multiplyMatrices(i,_o),ka.matrixWorld=Xg,ka.raycast(t,Lc);for(let o=0,a=Lc.length;o<a;o++){let c=Lc[o];c.instanceId=r,c.object=this,e.push(c)}Lc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new es(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ka(new Float32Array(s*this.count),s,this.count,Gr,ri));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;return r[c]=a,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Nr=new Ss,Z1=new Dt(.5,.5),Nc=new z,tr=class{constructor(t=new Ln,e=new Ln,i=new Ln,s=new Ln,r=new Ln,o=new Ln){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ai,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],x=r[9],g=r[10],m=r[11],v=r[12],_=r[13],y=r[14],M=r[15];if(s[0].setComponents(l-o,f-h,m-p,M-v).normalize(),s[1].setComponents(l+o,f+h,m+p,M+v).normalize(),s[2].setComponents(l+a,f+d,m+x,M+_).normalize(),s[3].setComponents(l-a,f-d,m-x,M-_).normalize(),i)s[4].setComponents(c,u,g,y).normalize(),s[5].setComponents(l-c,f-u,m-g,M-y).normalize();else if(s[4].setComponents(l-c,f-u,m-g,M-y).normalize(),e===Ai)s[5].setComponents(l+c,f+u,m+g,M+y).normalize();else if(e===Eo)s[5].setComponents(c,u,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Nr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Nr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Nr)}intersectsSprite(t){Nr.center.set(0,0,0);let e=Z1.distanceTo(t.center);return Nr.radius=.7071067811865476+e,Nr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Nr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Nc.x=s.normal.x>0?t.max.x:t.min.x,Nc.y=s.normal.y>0?t.max.y:t.min.y,Nc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Nc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Yg=new ae,nh=class n{constructor(){this.coordinateSystem=Ai,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Yg.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new tr),i[s].setFromProjectionMatrix(Yg,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new tr),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Io=class extends ws{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Rt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ih=new z,sh=new z,Zg=new ae,Oa=new Qs,Dc=new Ss,cf=new z,Kg=new z,rh=class extends Nn{constructor(t=new Je,e=new Io){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)ih.fromBufferAttribute(e,s-1),sh.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=ih.distanceTo(sh);t.setAttribute("lineDistance",new he(i,1))}else Zt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Dc.copy(i.boundingSphere),Dc.applyMatrix4(s),Dc.radius+=r,t.ray.intersectsSphere(Dc)===!1)return;Zg.copy(s).invert(),Oa.copy(t.ray).applyMatrix4(Zg);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=f,g=p-1;x<g;x+=l){let m=h.getX(x),v=h.getX(x+1),_=kc(this,t,Oa,c,m,v,x);_&&e.push(_)}if(this.isLineLoop){let x=h.getX(p-1),g=h.getX(f),m=kc(this,t,Oa,c,x,g,p-1);m&&e.push(m)}}else{let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let x=f,g=p-1;x<g;x+=l){let m=kc(this,t,Oa,c,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){let x=kc(this,t,Oa,c,p-1,f,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function kc(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(ih.fromBufferAttribute(a,s),sh.fromBufferAttribute(a,r),e.distanceSqToSegment(ih,sh,cf,Kg)>i)return;cf.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(cf);if(!(l<t.near||l>t.far))return{distance:l,point:Kg.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Jg=new z,jg=new z,Ja=class extends rh{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Jg.fromBufferAttribute(e,s),jg.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Jg.distanceTo(jg);t.setAttribute("lineDistance",new he(i,1))}else Zt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ja=class extends Qn{constructor(t=[],e=zr,i,s,r,o,a,c,l,h){super(t,e,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Dr=class extends Qn{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Vi=class extends Qn{constructor(t,e,i=Xi,s,r,o,a=Tn,c=Tn,l,h=Ms,d=1){if(h!==Ms&&h!==Cs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ro(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Qa=class extends Vi{constructor(t,e=Xi,i=zr,s,r,o=Tn,a=Tn,c,l=Ms){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},tl=class extends Qn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Wi=class n extends Je{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,i,e,t,o,r,0),p("z","y","x",1,-1,i,e,-t,o,r,1),p("x","z","y",1,1,t,i,e,s,o,2),p("x","z","y",1,-1,t,i,-e,s,o,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new he(l,3)),this.setAttribute("normal",new he(h,3)),this.setAttribute("uv",new he(d,2));function p(x,g,m,v,_,y,M,S,b,w,P){let A=y/b,L=M/w,I=y/2,$=M/2,C=S/2,B=b+1,G=w+1,T=0,W=0,O=new z;for(let Y=0;Y<G;Y++){let q=Y*L-$;for(let D=0;D<B;D++){let Z=D*A-I;O[x]=Z*v,O[g]=q*_,O[m]=C,l.push(O.x,O.y,O.z),O[x]=0,O[g]=0,O[m]=S>0?1:-1,h.push(O.x,O.y,O.z),d.push(D/b),d.push(1-Y/w),T+=1}}for(let Y=0;Y<w;Y++)for(let q=0;q<b;q++){let D=u+q+B*Y,Z=u+q+B*(Y+1),F=u+(q+1)+B*(Y+1),tt=u+(q+1)+B*Y;c.push(D,Z,tt),c.push(Z,F,tt),W+=6}a.addGroup(f,W,P),f+=W,u+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Es=class n extends Je{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new z,h=new Dt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=i+d/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,c.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new he(o,3)),this.setAttribute("normal",new he(a,3)),this.setAttribute("uv",new he(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ns=class n extends Je{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],p=0,x=[],g=i/2,m=0;v(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new he(d,3)),this.setAttribute("normal",new he(u,3)),this.setAttribute("uv",new he(f,2));function v(){let y=new z,M=new z,S=0,b=(e-t)/i;for(let w=0;w<=r;w++){let P=[],A=w/r,L=A*(e-t)+t;for(let I=0;I<=s;I++){let $=I/s,C=$*c+a,B=Math.sin(C),G=Math.cos(C);M.x=L*B,M.y=-A*i+g,M.z=L*G,d.push(M.x,M.y,M.z),y.set(B,b,G).normalize(),u.push(y.x,y.y,y.z),f.push($,1-A),P.push(p++)}x.push(P)}for(let w=0;w<s;w++)for(let P=0;P<r;P++){let A=x[P][w],L=x[P+1][w],I=x[P+1][w+1],$=x[P][w+1];(t>0||P!==0)&&(h.push(A,L,$),S+=3),(e>0||P!==r-1)&&(h.push(L,I,$),S+=3)}l.addGroup(m,S,0),m+=S}function _(y){let M=p,S=new Dt,b=new z,w=0,P=y===!0?t:e,A=y===!0?1:-1;for(let I=1;I<=s;I++)d.push(0,g*A,0),u.push(0,A,0),f.push(.5,.5),p++;let L=p;for(let I=0;I<=s;I++){let C=I/s*c+a,B=Math.cos(C),G=Math.sin(C);b.x=P*G,b.y=g*A,b.z=P*B,d.push(b.x,b.y,b.z),u.push(0,A,0),S.x=B*.5+.5,S.y=G*.5*A+.5,f.push(S.x,S.y),p++}for(let I=0;I<s;I++){let $=M+I,C=L+I;y===!0?h.push(C,C+1,$):h.push(C+1,C,$),w+=3}l.addGroup(m,w,y===!0?1:2),m+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ts=class n extends ns{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},oh=class n extends Je{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),l(i),h(),this.setAttribute("position",new he(r,3)),this.setAttribute("normal",new he(r.slice(),3)),this.setAttribute("uv",new he(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let _=new z,y=new z,M=new z;for(let S=0;S<e.length;S+=3)f(e[S+0],_),f(e[S+1],y),f(e[S+2],M),c(_,y,M,v)}function c(v,_,y,M){let S=M+1,b=[];for(let w=0;w<=S;w++){b[w]=[];let P=v.clone().lerp(y,w/S),A=_.clone().lerp(y,w/S),L=S-w;for(let I=0;I<=L;I++)I===0&&w===S?b[w][I]=P:b[w][I]=P.clone().lerp(A,I/L)}for(let w=0;w<S;w++)for(let P=0;P<2*(S-w)-1;P++){let A=Math.floor(P/2);P%2===0?(u(b[w][A+1]),u(b[w+1][A]),u(b[w][A])):(u(b[w][A+1]),u(b[w+1][A+1]),u(b[w+1][A]))}}function l(v){let _=new z;for(let y=0;y<r.length;y+=3)_.x=r[y+0],_.y=r[y+1],_.z=r[y+2],_.normalize().multiplyScalar(v),r[y+0]=_.x,r[y+1]=_.y,r[y+2]=_.z}function h(){let v=new z;for(let _=0;_<r.length;_+=3){v.x=r[_+0],v.y=r[_+1],v.z=r[_+2];let y=g(v)/2/Math.PI+.5,M=m(v)/Math.PI+.5;o.push(y,1-M)}p(),d()}function d(){for(let v=0;v<o.length;v+=6){let _=o[v+0],y=o[v+2],M=o[v+4],S=Math.max(_,y,M),b=Math.min(_,y,M);S>.9&&b<.1&&(_<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),M<.2&&(o[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function f(v,_){let y=v*3;_.x=t[y+0],_.y=t[y+1],_.z=t[y+2]}function p(){let v=new z,_=new z,y=new z,M=new z,S=new Dt,b=new Dt,w=new Dt;for(let P=0,A=0;P<r.length;P+=9,A+=6){v.set(r[P+0],r[P+1],r[P+2]),_.set(r[P+3],r[P+4],r[P+5]),y.set(r[P+6],r[P+7],r[P+8]),S.set(o[A+0],o[A+1]),b.set(o[A+2],o[A+3]),w.set(o[A+4],o[A+5]),M.copy(v).add(_).add(y).divideScalar(3);let L=g(M);x(S,A+0,v,L),x(b,A+2,_,L),x(w,A+4,y,L)}}function x(v,_,y,M){M<0&&v.x===1&&(o[_]=v.x-1),y.x===0&&y.z===0&&(o[_]=M/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};function K1(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=J0(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=eb(n,t,r,e)),n.length>80*e){a=n[0],c=n[1];let h=a,d=c;for(let u=e;u<s;u+=e){let f=n[u],p=n[u+1];f<a&&(a=f),p<c&&(c=p),f>h&&(h=f),p>d&&(d=p)}l=Math.max(h-a,d-c),l=l!==0?32767/l:0}return el(r,o,e,a,c,l,0),o}function J0(n,t,e,i,s){let r;if(s===db(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=Qg(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=Qg(o/i|0,n[o],n[o+1],r);return r&&Lo(r,r.next)&&(il(r),r=r.next),r}function kr(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Lo(e,e.next)||Qe(e.prev,e,e.next)===0)){if(il(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function el(n,t,e,i,s,r,o){if(!n)return;!o&&r&&ob(n,i,s,r);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?j1(n,i,s,r):J1(n)){t.push(c.i,n.i,l.i),il(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=Q1(kr(n),t),el(n,t,e,i,s,r,2)):o===2&&tb(n,t,e,i,s,r):el(kr(n),t,e,i,s,r,1);break}}}function J1(n){let t=n.prev,e=n,i=n.next;if(Qe(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,h=Math.min(s,r,o),d=Math.min(a,c,l),u=Math.max(s,r,o),f=Math.max(a,c,l),p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=f&&Fa(s,a,r,c,o,l,p.x,p.y)&&Qe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function j1(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Qe(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,d=r.y,u=o.y,f=Math.min(a,c,l),p=Math.min(h,d,u),x=Math.max(a,c,l),g=Math.max(h,d,u),m=mf(f,p,t,e,i),v=mf(x,g,t,e,i),_=n.prevZ,y=n.nextZ;for(;_&&_.z>=m&&y&&y.z<=v;){if(_.x>=f&&_.x<=x&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&Fa(a,h,c,d,l,u,_.x,_.y)&&Qe(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=f&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==o&&Fa(a,h,c,d,l,u,y.x,y.y)&&Qe(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=m;){if(_.x>=f&&_.x<=x&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&Fa(a,h,c,d,l,u,_.x,_.y)&&Qe(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=v;){if(y.x>=f&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==o&&Fa(a,h,c,d,l,u,y.x,y.y)&&Qe(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Q1(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Lo(i,s)&&Q0(i,e,e.next,s)&&nl(i,s)&&nl(s,i)&&(t.push(i.i,e.i,s.i),il(e),il(e.next),e=n=s),e=e.next}while(e!==n);return kr(e)}function tb(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&cb(o,a)){let c=tx(o,a);o=kr(o,o.next),c=kr(c,c.next),el(o,t,e,i,s,r,0),el(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function eb(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,l=J0(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(lb(l))}s.sort(nb);for(let r=0;r<s.length;r++)e=ib(s[r],e);return e}function nb(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function ib(n,t){let e=sb(n,t);if(!e)return t;let i=tx(e,n);return kr(i,i.next),kr(e,e.next)}function sb(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(Lo(n,e))return e;do{if(Lo(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=i&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=c&&i!==e.x&&j0(s<l?i:r,s,c,l,s<l?r:i,s,e.x,e.y)){let d=Math.abs(s-e.y)/(i-e.x);nl(e,n)&&(d<h||d===h&&(e.x>o.x||e.x===o.x&&rb(o,e)))&&(o=e,h=d)}e=e.next}while(e!==a);return o}function rb(n,t){return Qe(n.prev,n,t.prev)<0&&Qe(t.next,n,n.next)<0}function ob(n,t,e,i){let s=n;do s.z===0&&(s.z=mf(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,ab(s)}function ab(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function mf(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function lb(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function j0(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Fa(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&j0(n,t,e,i,s,r,o,a)}function cb(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!hb(n,t)&&(nl(n,t)&&nl(t,n)&&ub(n,t)&&(Qe(n.prev,n,t.prev)||Qe(n,t.prev,t))||Lo(n,t)&&Qe(n.prev,n,n.next)>0&&Qe(t.prev,t,t.next)>0)}function Qe(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Lo(n,t){return n.x===t.x&&n.y===t.y}function Q0(n,t,e,i){let s=Oc(Qe(n,t,e)),r=Oc(Qe(n,t,i)),o=Oc(Qe(e,i,n)),a=Oc(Qe(e,i,t));return!!(s!==r&&o!==a||s===0&&Uc(n,e,t)||r===0&&Uc(n,i,t)||o===0&&Uc(e,n,i)||a===0&&Uc(e,t,i))}function Uc(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Oc(n){return n>0?1:n<0?-1:0}function hb(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Q0(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function nl(n,t){return Qe(n.prev,n,n.next)<0?Qe(n,t,n.next)>=0&&Qe(n,n.prev,t)>=0:Qe(n,t,n.prev)<0||Qe(n,n.next,t)<0}function ub(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function tx(n,t){let e=gf(n.i,n.x,n.y),i=gf(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Qg(n,t,e,i){let s=gf(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function il(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function gf(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function db(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var xf=class{static triangulate(t,e,i=2){return K1(t,e,i)}},is=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];t0(t),e0(i,t);let o=t.length;e.forEach(t0);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,e0(i,e[c]);let a=xf.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function t0(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function e0(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var sl=class n extends oh{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var ss=class n extends Je{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,d=t/a,u=e/c,f=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let v=m*u-o;for(let _=0;_<l;_++){let y=_*d-r;p.push(y,-v,0),x.push(0,0,1),g.push(_/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let v=0;v<a;v++){let _=v+l*m,y=v+l*(m+1),M=v+1+l*(m+1),S=v+1+l*m;f.push(_,y,S),f.push(y,M,S)}this.setIndex(f),this.setAttribute("position",new he(p,3)),this.setAttribute("normal",new he(x,3)),this.setAttribute("uv",new he(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var pi=class n extends Je{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],d=new z,u=new z,f=[],p=[],x=[],g=[];for(let m=0;m<=i;m++){let v=[],_=m/i,y=o+_*a,M=t*Math.cos(y),S=Math.sqrt(t*t-M*M),b=0;m===0&&o===0?b=.5/e:m===i&&c===Math.PI&&(b=-.5/e);for(let w=0;w<=e;w++){let P=w/e,A=s+P*r;d.x=-S*Math.cos(A),d.y=M,d.z=S*Math.sin(A),p.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),g.push(P+b,1-_),v.push(l++)}h.push(v)}for(let m=0;m<i;m++)for(let v=0;v<e;v++){let _=h[m][v+1],y=h[m][v],M=h[m+1][v],S=h[m+1][v+1];(m!==0||o>0)&&f.push(_,y,S),(m!==i-1||c<Math.PI)&&f.push(y,M,S)}this.setIndex(f),this.setAttribute("position",new he(p,3)),this.setAttribute("normal",new he(x,3)),this.setAttribute("uv",new he(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Vr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(n0(s))s.isRenderTargetTexture?(Zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(n0(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function $n(n){let t={};for(let e=0;e<n.length;e++){let i=Vr(n[e]);for(let s in i)t[s]=i[s]}return t}function n0(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function fb(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Jf(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:we.workingColorSpace}var ex={clone:Vr,merge:$n},pb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mi=class extends ws{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pb,this.fragmentShader=mb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Vr(t.uniforms),this.uniformsGroups=fb(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Rt().setHex(s.value);break;case"v2":this.uniforms[i].value=new Dt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new z().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ve().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ee().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ae().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ah=class extends mi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},_e=class extends ws{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ou,this.normalScale=new Dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var er=class extends ws{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=k0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},lh=class extends ws{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function yo(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Fc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var nr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ch=class extends nr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:df,endingEnd:df}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ff:r=t,a=2*e-i;break;case pf:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case ff:o=t,c=2*i-e;break;case pf:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(i-e)/(s-e),x=p*p,g=x*p,m=-u*g+2*u*x-u*p,v=(1+u)*g+(-1.5-2*u)*x+(-.5+u)*p+1,_=(-1-f)*g+(1.5+f)*x+.5*p,y=f*g-f*x;for(let M=0;M!==a;++M)r[M]=m*o[h+M]+v*o[l+M]+_*o[c+M]+y*o[d+M];return r}},hh=class extends nr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-e)/(s-e),d=1-h;for(let u=0;u!==a;++u)r[u]=o[l+u]*d+o[c+u]*h;return r}},uh=class extends nr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},dh=class extends nr{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(i-e)/(s-e),x=1-p;for(let g=0;g!==a;++g)r[g]=o[l+g]*x+o[c+g]*p;return r}let u=a*2,f=t-1;for(let p=0;p!==a;++p){let x=o[l+p],g=o[c+p],m=f*u+p*2,v=d[m],_=d[m+1],y=t*u+p*2,M=h[y],S=h[y+1],b=xb(i,e,v,M,s);r[p]=nx(b,x,_,S,g)}return r}};function nx(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function gb(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function xb(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=nx(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let c=gb(r,t,e,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var gi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=yo(e,this.TimeBufferType),this.values=yo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:yo(t.times,Array),values:yo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Fc(t.settings)&&(i.settings={inTangents:yo(t.settings.inTangents,Array),outTangents:yo(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new uh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new hh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ch(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new dh(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ga:e=this.InterpolantFactoryMethodDiscrete;break;case jc:e=this.InterpolantFactoryMethodLinear;break;case Hc:e=this.InterpolantFactoryMethodSmooth;break;case uf:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Zt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ga;case this.InterpolantFactoryMethodLinear:return jc;case this.InterpolantFactoryMethodSmooth:return Hc;case this.InterpolantFactoryMethodBezier:return uf}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Fc(this.settings)&&(i0(this.settings.inTangents,t),i0(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Fc(this.settings)&&(s0(this.settings.inTangents,t),s0(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Qt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){Qt("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){Qt("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&m1(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Qt("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Hc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let d=a*i,u=d-i,f=d+i;for(let p=0;p!==i;++p){let x=e[d+p];if(x!==e[u+p]||x!==e[f+p]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let d=a*i,u=o*i;for(let f=0;f!==i;++f)e[u+f]=e[d+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Fc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function i0(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function s0(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}gi.prototype.ValueTypeName="";gi.prototype.TimeBufferType=Float32Array;gi.prototype.ValueBufferType=Float32Array;gi.prototype.DefaultInterpolation=jc;var ir=class extends gi{constructor(t,e,i){super(t,e,i)}};ir.prototype.ValueTypeName="bool";ir.prototype.ValueBufferType=Array;ir.prototype.DefaultInterpolation=Ga;ir.prototype.InterpolantFactoryMethodLinear=void 0;ir.prototype.InterpolantFactoryMethodSmooth=void 0;var fh=class extends gi{constructor(t,e,i,s){super(t,e,i,s)}};fh.prototype.ValueTypeName="color";var ph=class extends gi{constructor(t,e,i,s){super(t,e,i,s)}};ph.prototype.ValueTypeName="number";var mh=class extends nr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Fe.slerpFlat(r,0,o,l-a,o,l,c);return r}},rl=class extends gi{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new mh(this.times,this.values,this.getValueSize(),t)}};rl.prototype.ValueTypeName="quaternion";rl.prototype.InterpolantFactoryMethodSmooth=void 0;var sr=class extends gi{constructor(t,e,i){super(t,e,i)}};sr.prototype.ValueTypeName="string";sr.prototype.ValueBufferType=Array;sr.prototype.DefaultInterpolation=Ga;sr.prototype.InterpolantFactoryMethodLinear=void 0;sr.prototype.InterpolantFactoryMethodSmooth=void 0;var gh=class extends gi{constructor(t,e,i,s){super(t,e,i,s)}};gh.prototype.ValueTypeName="vector";var xh=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let f=l[d],p=l[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ix=new xh,vh=class{constructor(t){this.manager=t!==void 0?t:ix,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};vh.DEFAULT_MATERIAL_NAME="__DEFAULT";var ol=class extends Nn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Rt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},al=class extends ol{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Rt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},hf=new ae,r0=new z,o0=new z,_h=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Dt(512,512),this.mapType=Dn,this.map=null,this.mapPass=null,this.matrix=new ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new tr,this._frameExtents=new Dt(1,1),this._viewportCount=1,this._viewports=[new Ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;r0.setFromMatrixPosition(t.matrixWorld),e.position.copy(r0),o0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(o0),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){hf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(hf,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===Eo||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(hf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Bc=new z,zc=new Fe,ji=new z,ll=class extends Nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=Ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Bc,zc,ji),ji.x===1&&ji.y===1&&ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bc,zc,ji.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Bc,zc,ji),ji.x===1&&ji.y===1&&ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bc,zc,ji.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ks=new z,a0=new Dt,l0=new Dt,Jn=class extends ll{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ao*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(za*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ao*2*Math.atan(Math.tan(za*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ks.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ks.x,Ks.y).multiplyScalar(-t/Ks.z),Ks.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ks.x,Ks.y).multiplyScalar(-t/Ks.z)}getViewSize(t,e){return this.getViewBounds(t,a0,l0),e.subVectors(l0,a0)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(za*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ur=class extends ll{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},vf=class extends _h{constructor(){super(new Ur(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},cl=class extends ol{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nn.DEFAULT_UP),this.updateMatrix(),this.target=new Nn,this.shadow=new vf}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var bo=-90,Mo=1,No=class extends Nn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Jn(bo,Mo,t,e);s.layers=this.layers,this.add(s);let r=new Jn(bo,Mo,t,e);r.layers=this.layers,this.add(r);let o=new Jn(bo,Mo,t,e);o.layers=this.layers,this.add(o);let a=new Jn(bo,Mo,t,e);a.layers=this.layers,this.add(a);let c=new Jn(bo,Mo,t,e);c.layers=this.layers,this.add(c);let l=new Jn(bo,Mo,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Ai)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Eo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},yh=class extends Jn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var jf="\\[\\]\\.:\\/",vb=new RegExp("["+jf+"]","g"),Qf="[^"+jf+"]",_b="[^"+jf.replace("\\.","")+"]",yb=/((?:WC+[\/:])*)/.source.replace("WC",Qf),bb=/(WCOD+)?/.source.replace("WCOD",_b),Mb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qf),Sb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qf),wb=new RegExp("^"+yb+bb+Mb+Sb+"$"),Eb=["material","materials","bones","map"],_f=class{constructor(t,e,i){let s=i||qe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},qe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(vb,"")}static parseTrackName(t){let e=wb.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Eb.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){Qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;Qt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};qe.Composite=_f;qe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};qe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};qe.prototype.GetterByBindingType=[qe.prototype._getValue_direct,qe.prototype._getValue_array,qe.prototype._getValue_arrayElement,qe.prototype._getValue_toArray];qe.prototype.SetterByBindingTypeAndVersioning=[[qe.prototype._setValue_direct,qe.prototype._setValue_direct_setNeedsUpdate,qe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_array,qe.prototype._setValue_array_setNeedsUpdate,qe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_arrayElement,qe.prototype._setValue_arrayElement_setNeedsUpdate,qe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_fromArray,qe.prototype._setValue_fromArray_setNeedsUpdate,qe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var a3=new Float32Array(1);var c0=new ae,As=class{constructor(t,e,i=0,s=1/0){this.ray=new Qs(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Co,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Qt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return c0.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(c0),this}intersectObject(t,e=!0,i=[]){return yf(t,this,i,e),i.sort(h0),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)yf(t[s],this,i,e);return i.sort(h0),i}};function h0(n,t){return n.distance-t.distance}function yf(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)yf(r[o],t,e,!0)}}var Do=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ye(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(ye(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var bf=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};var hl=class extends Hi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function tp(n,t,e,i){let s=Tb(i);switch(e){case zf:return n*t;case Gr:return n*t/s.components*s.byteLength;case Ah:return n*t/s.components*s.byteLength;case or:return n*t*2/s.components*s.byteLength;case Rh:return n*t*2/s.components*s.byteLength;case Hf:return n*t*3/s.components*s.byteLength;case qi:return n*t*4/s.components*s.byteLength;case Ch:return n*t*4/s.components*s.byteLength;case fl:case pl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ml:case gl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ih:case Nh:return Math.max(n,16)*Math.max(t,8)/4;case Ph:case Lh:return Math.max(n,8)*Math.max(t,8)/2;case Dh:case kh:case Oh:case Fh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Uh:case xl:case Bh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case zh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Hh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Gh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Vh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Wh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case $h:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Xh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case qh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Yh:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Zh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Kh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Jh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case jh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Qh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case tu:case eu:case nu:return Math.ceil(n/4)*Math.ceil(t/4)*16;case iu:case su:return Math.ceil(n/4)*Math.ceil(t/4)*8;case vl:case ru:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Tb(n){switch(n){case Dn:case Uf:return{byteLength:1,components:1};case Fo:case Of:case xi:return{byteLength:2,components:1};case Eh:case Th:return{byteLength:2,components:4};case Xi:case wh:case ri:return{byteLength:4,components:1};case Ff:case Bf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Ex(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Nb(n){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,d=l.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,c,l){let h=c.array,d=c.updateRanges;if(n.bindBuffer(l,a),d.length===0)n.bufferSubData(l,0,h);else{d.sort((f,p)=>f.start-p.start);let u=0;for(let f=1;f<d.length;f++){let p=d[u],x=d[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,p=d.length;f<p;f++){let x=d[f];n.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Db=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kb=`#ifdef USE_ALPHAHASH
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
#endif`,Ub=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ob=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zb=`#ifdef USE_AOMAP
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
#endif`,Hb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gb=`#ifdef USE_BATCHING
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
#endif`,Vb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$b=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qb=`#ifdef USE_IRIDESCENCE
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
#endif`,Yb=`#ifdef USE_BUMPMAP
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
#endif`,Zb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Kb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,tM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,eM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,nM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,iM=`#define PI 3.141592653589793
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
} // validated`,sM=`vec3 transformedNormal = objectNormal;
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
#endif`,rM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,oM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,aM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cM="gl_FragColor = linearToOutputTexel( gl_FragColor );",hM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,uM=`#ifdef USE_ENVMAP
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
#endif`,dM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,fM=`#ifdef USE_ENVMAP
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
#endif`,pM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mM=`#ifdef USE_ENVMAP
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
#endif`,gM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_M=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,yM=`#ifdef USE_GRADIENTMAP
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
}`,bM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,MM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,SM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wM=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,EM=`#ifdef USE_ENVMAP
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
#endif`,TM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,AM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,RM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,CM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,PM=`PhysicalMaterial material;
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
#endif`,IM=`uniform sampler2D dfgLUT;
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
}`,LM=`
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
#endif`,NM=`#if defined( RE_IndirectDiffuse )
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
#endif`,DM=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kM=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,UM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,OM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,FM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,BM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,HM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,GM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,VM=`#if defined( USE_POINTS_UV )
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
#endif`,WM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$M=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,XM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qM=`#if defined( USE_MORPHCOLORS )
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
#endif`,YM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ZM=`#ifdef USE_MORPHTARGETS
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
#endif`,KM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,JM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,QM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,eS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,nS=`#ifdef USE_NORMALMAP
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
#endif`,iS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,oS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,aS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,uS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,pS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vS=`float getShadowMask() {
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
}`,_S=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yS=`#ifdef USE_SKINNING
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
#endif`,bS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,MS=`#ifdef USE_SKINNING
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
#endif`,SS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ES=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,TS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,AS=`#ifdef USE_TRANSMISSION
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
#endif`,RS=`#ifdef USE_TRANSMISSION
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
#endif`,CS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,PS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,IS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,LS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,NS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,DS=`uniform sampler2D t2D;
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
}`,kS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,US=`uniform float backgroundBlurriness;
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
}`,OS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,FS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,BS=`#include <common>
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
}`,zS=`#if DEPTH_PACKING == 3200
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
}`,HS=`#define DISTANCE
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
}`,GS=`#define DISTANCE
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
}`,VS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,WS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$S=`uniform float scale;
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
}`,XS=`uniform vec3 diffuse;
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
}`,qS=`#include <common>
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
}`,YS=`uniform vec3 diffuse;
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
}`,ZS=`#define LAMBERT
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
}`,KS=`#define LAMBERT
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
}`,JS=`#define MATCAP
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
}`,jS=`#define MATCAP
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
}`,QS=`#define NORMAL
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
}`,tw=`#define NORMAL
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
}`,ew=`#define PHONG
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
}`,nw=`#define PHONG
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
}`,iw=`#define STANDARD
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
}`,sw=`#define STANDARD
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
}`,rw=`#define TOON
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
}`,ow=`#define TOON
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
}`,aw=`uniform float size;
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
}`,lw=`uniform vec3 diffuse;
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
}`,cw=`#include <common>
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
}`,hw=`uniform vec3 color;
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
}`,uw=`uniform float rotation;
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
}`,dw=`uniform vec3 diffuse;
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
}`,ve={alphahash_fragment:Db,alphahash_pars_fragment:kb,alphamap_fragment:Ub,alphamap_pars_fragment:Ob,alphatest_fragment:Fb,alphatest_pars_fragment:Bb,aomap_fragment:zb,aomap_pars_fragment:Hb,batching_pars_vertex:Gb,batching_vertex:Vb,begin_vertex:Wb,beginnormal_vertex:$b,bsdfs:Xb,iridescence_fragment:qb,bumpmap_pars_fragment:Yb,clipping_planes_fragment:Zb,clipping_planes_pars_fragment:Kb,clipping_planes_pars_vertex:Jb,clipping_planes_vertex:jb,color_fragment:Qb,color_pars_fragment:tM,color_pars_vertex:eM,color_vertex:nM,common:iM,defaultnormal_vertex:sM,displacementmap_pars_vertex:rM,displacementmap_vertex:oM,emissivemap_fragment:aM,emissivemap_pars_fragment:lM,colorspace_fragment:cM,colorspace_pars_fragment:hM,envmap_fragment:uM,envmap_common_pars_fragment:dM,envmap_pars_fragment:fM,envmap_pars_vertex:pM,envmap_physical_pars_fragment:EM,envmap_vertex:mM,fog_vertex:gM,fog_pars_vertex:xM,fog_fragment:vM,fog_pars_fragment:_M,gradientmap_pars_fragment:yM,lightmap_pars_fragment:bM,lights_lambert_fragment:MM,lights_lambert_pars_fragment:SM,lights_pars_begin:wM,lights_toon_fragment:TM,lights_toon_pars_fragment:AM,lights_phong_fragment:RM,lights_phong_pars_fragment:CM,lights_physical_fragment:PM,lights_physical_pars_fragment:IM,lights_fragment_begin:LM,lights_fragment_maps:NM,lights_fragment_end:DM,lightprobes_pars_fragment:kM,logdepthbuf_fragment:UM,logdepthbuf_pars_fragment:OM,logdepthbuf_pars_vertex:FM,logdepthbuf_vertex:BM,map_fragment:zM,map_pars_fragment:HM,map_particle_fragment:GM,map_particle_pars_fragment:VM,metalnessmap_fragment:WM,metalnessmap_pars_fragment:$M,morphinstance_vertex:XM,morphcolor_vertex:qM,morphnormal_vertex:YM,morphtarget_pars_vertex:ZM,morphtarget_vertex:KM,normal_fragment_begin:JM,normal_fragment_maps:jM,normal_pars_fragment:QM,normal_pars_vertex:tS,normal_vertex:eS,normalmap_pars_fragment:nS,clearcoat_normal_fragment_begin:iS,clearcoat_normal_fragment_maps:sS,clearcoat_pars_fragment:rS,iridescence_pars_fragment:oS,opaque_fragment:aS,packing:lS,premultiplied_alpha_fragment:cS,project_vertex:hS,dithering_fragment:uS,dithering_pars_fragment:dS,roughnessmap_fragment:fS,roughnessmap_pars_fragment:pS,shadowmap_pars_fragment:mS,shadowmap_pars_vertex:gS,shadowmap_vertex:xS,shadowmask_pars_fragment:vS,skinbase_vertex:_S,skinning_pars_vertex:yS,skinning_vertex:bS,skinnormal_vertex:MS,specularmap_fragment:SS,specularmap_pars_fragment:wS,tonemapping_fragment:ES,tonemapping_pars_fragment:TS,transmission_fragment:AS,transmission_pars_fragment:RS,uv_pars_fragment:CS,uv_pars_vertex:PS,uv_vertex:IS,worldpos_vertex:LS,background_vert:NS,background_frag:DS,backgroundCube_vert:kS,backgroundCube_frag:US,cube_vert:OS,cube_frag:FS,depth_vert:BS,depth_frag:zS,distance_vert:HS,distance_frag:GS,equirect_vert:VS,equirect_frag:WS,linedashed_vert:$S,linedashed_frag:XS,meshbasic_vert:qS,meshbasic_frag:YS,meshlambert_vert:ZS,meshlambert_frag:KS,meshmatcap_vert:JS,meshmatcap_frag:jS,meshnormal_vert:QS,meshnormal_frag:tw,meshphong_vert:ew,meshphong_frag:nw,meshphysical_vert:iw,meshphysical_frag:sw,meshtoon_vert:rw,meshtoon_frag:ow,points_vert:aw,points_frag:lw,shadow_vert:cw,shadow_frag:hw,sprite_vert:uw,sprite_frag:dw},It={common:{diffuse:{value:new Rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new Dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new Rt(16777215)},opacity:{value:1},center:{value:new Dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},cs={basic:{uniforms:$n([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:ve.meshbasic_vert,fragmentShader:ve.meshbasic_frag},lambert:{uniforms:$n([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Rt(0)},envMapIntensity:{value:1}}]),vertexShader:ve.meshlambert_vert,fragmentShader:ve.meshlambert_frag},phong:{uniforms:$n([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Rt(0)},specular:{value:new Rt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ve.meshphong_vert,fragmentShader:ve.meshphong_frag},standard:{uniforms:$n([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new Rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag},toon:{uniforms:$n([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new Rt(0)}}]),vertexShader:ve.meshtoon_vert,fragmentShader:ve.meshtoon_frag},matcap:{uniforms:$n([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:ve.meshmatcap_vert,fragmentShader:ve.meshmatcap_frag},points:{uniforms:$n([It.points,It.fog]),vertexShader:ve.points_vert,fragmentShader:ve.points_frag},dashed:{uniforms:$n([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ve.linedashed_vert,fragmentShader:ve.linedashed_frag},depth:{uniforms:$n([It.common,It.displacementmap]),vertexShader:ve.depth_vert,fragmentShader:ve.depth_frag},normal:{uniforms:$n([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:ve.meshnormal_vert,fragmentShader:ve.meshnormal_frag},sprite:{uniforms:$n([It.sprite,It.fog]),vertexShader:ve.sprite_vert,fragmentShader:ve.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ve.background_vert,fragmentShader:ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:ve.backgroundCube_vert,fragmentShader:ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ve.cube_vert,fragmentShader:ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ve.equirect_vert,fragmentShader:ve.equirect_frag},distance:{uniforms:$n([It.common,It.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ve.distance_vert,fragmentShader:ve.distance_frag},shadow:{uniforms:$n([It.lights,It.fog,{color:{value:new Rt(0)},opacity:{value:1}}]),vertexShader:ve.shadow_vert,fragmentShader:ve.shadow_frag}};cs.physical={uniforms:$n([cs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new Dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ee},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new Rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new Dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new Rt(0)},specularColor:{value:new Rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new Dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag};var au={r:0,b:0,g:0},fw=new ae,Tx=new ee;Tx.set(-1,0,0,0,1,0,0,0,1);function pw(n,t,e,i,s,r){let o=new Rt(0),a=s===!0?0:1,c,l,h=null,d=0,u=null;function f(v){let _=v.isScene===!0?v.background:null;if(_&&_.isTexture){let y=v.backgroundBlurriness>0;_=t.get(_,y)}return _}function p(v){let _=!1,y=f(v);y===null?g(o,a):y&&y.isColor&&(g(y,1),_=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||_)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(v,_){let y=f(_);y&&y.isCubeTexture?(l===void 0&&(l=new de(new Wi(1,1,1),new mi({name:"BackgroundCubeMaterial",uniforms:Vr(cs.backgroundCube.uniforms),vertexShader:cs.backgroundCube.vertexShader,fragmentShader:cs.backgroundCube.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(M,S,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(fw.makeRotationFromEuler(_.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Tx),l.material.toneMapped=we.getTransfer(y.colorSpace)!==Ne,(h!==y||d!==y.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=y,d=y.version,u=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new de(new ss(2,2),new mi({name:"BackgroundMaterial",uniforms:Vr(cs.background.uniforms),vertexShader:cs.background.vertexShader,fragmentShader:cs.background.fragmentShader,side:rr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=we.getTransfer(y.colorSpace)!==Ne,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||d!==y.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=y,d=y.version,u=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function g(v,_){v.getRGB(au,Jf(n)),e.buffers.color.setClear(au.r,au.g,au.b,_,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,_=1){o.set(v),a=_,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,g(o,a)},render:p,addToRenderList:x,dispose:m}}function mw(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(L,I,$,C,B){let G=!1,T=d(L,C,$,I);r!==T&&(r=T,l(r.object)),G=f(L,C,$,B),G&&p(L,C,$,B),B!==null&&t.update(B,n.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,y(L,I,$,C),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function c(){return n.createVertexArray()}function l(L){return n.bindVertexArray(L)}function h(L){return n.deleteVertexArray(L)}function d(L,I,$,C){let B=C.wireframe===!0,G=i[I.id];G===void 0&&(G={},i[I.id]=G);let T=L.isInstancedMesh===!0?L.id:0,W=G[T];W===void 0&&(W={},G[T]=W);let O=W[$.id];O===void 0&&(O={},W[$.id]=O);let Y=O[B];return Y===void 0&&(Y=u(c()),O[B]=Y),Y}function u(L){let I=[],$=[],C=[];for(let B=0;B<e;B++)I[B]=0,$[B]=0,C[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:$,attributeDivisors:C,object:L,attributes:{},index:null}}function f(L,I,$,C){let B=r.attributes,G=I.attributes,T=0,W=$.getAttributes();for(let O in W)if(W[O].location>=0){let q=B[O],D=G[O];if(D===void 0&&(O==="instanceMatrix"&&L.instanceMatrix&&(D=L.instanceMatrix),O==="instanceColor"&&L.instanceColor&&(D=L.instanceColor)),q===void 0||q.attribute!==D||D&&q.data!==D.data)return!0;T++}return r.attributesNum!==T||r.index!==C}function p(L,I,$,C){let B={},G=I.attributes,T=0,W=$.getAttributes();for(let O in W)if(W[O].location>=0){let q=G[O];q===void 0&&(O==="instanceMatrix"&&L.instanceMatrix&&(q=L.instanceMatrix),O==="instanceColor"&&L.instanceColor&&(q=L.instanceColor));let D={};D.attribute=q,q&&q.data&&(D.data=q.data),B[O]=D,T++}r.attributes=B,r.attributesNum=T,r.index=C}function x(){let L=r.newAttributes;for(let I=0,$=L.length;I<$;I++)L[I]=0}function g(L){m(L,0)}function m(L,I){let $=r.newAttributes,C=r.enabledAttributes,B=r.attributeDivisors;$[L]=1,C[L]===0&&(n.enableVertexAttribArray(L),C[L]=1),B[L]!==I&&(n.vertexAttribDivisor(L,I),B[L]=I)}function v(){let L=r.newAttributes,I=r.enabledAttributes;for(let $=0,C=I.length;$<C;$++)I[$]!==L[$]&&(n.disableVertexAttribArray($),I[$]=0)}function _(L,I,$,C,B,G,T){T===!0?n.vertexAttribIPointer(L,I,$,B,G):n.vertexAttribPointer(L,I,$,C,B,G)}function y(L,I,$,C){x();let B=C.attributes,G=$.getAttributes(),T=I.defaultAttributeValues;for(let W in G){let O=G[W];if(O.location>=0){let Y=B[W];if(Y===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(Y=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(Y=L.instanceColor)),Y!==void 0){let q=Y.normalized,D=Y.itemSize,Z=t.get(Y);if(Z===void 0)continue;let F=Z.buffer,tt=Z.type,et=Z.bytesPerElement,rt=tt===n.INT||tt===n.UNSIGNED_INT||Y.gpuType===wh;if(Y.isInterleavedBufferAttribute){let U=Y.data,Q=U.isInterleavedBuffer===!0?U.stride:U.itemSize,ut=Y.offset;if(U.isInstancedInterleavedBuffer||U.isInstancedBufferAttribute){for(let st=0;st<O.locationSize;st++)m(O.location+st,U.meshPerAttribute);L.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let st=0;st<O.locationSize;st++)g(O.location+st);n.bindBuffer(n.ARRAY_BUFFER,F);for(let st=0;st<O.locationSize;st++)_(O.location+st,D/O.locationSize,tt,q,Q*et,(ut+D/O.locationSize*st)*et,rt)}else{if(Y.isInstancedBufferAttribute){for(let U=0;U<O.locationSize;U++)m(O.location+U,Y.meshPerAttribute);L.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let U=0;U<O.locationSize;U++)g(O.location+U);n.bindBuffer(n.ARRAY_BUFFER,F);for(let U=0;U<O.locationSize;U++)_(O.location+U,D/O.locationSize,tt,q,D*et,D/O.locationSize*U*et,rt)}}else if(T!==void 0){let q=T[W];if(q!==void 0)switch(q.length){case 2:n.vertexAttrib2fv(O.location,q);break;case 3:n.vertexAttrib3fv(O.location,q);break;case 4:n.vertexAttrib4fv(O.location,q);break;default:n.vertexAttrib1fv(O.location,q)}}}}v()}function M(){P();for(let L in i){let I=i[L];for(let $ in I){let C=I[$];for(let B in C){let G=C[B];for(let T in G)h(G[T].object),delete G[T];delete C[B]}}delete i[L]}}function S(L){if(i[L.id]===void 0)return;let I=i[L.id];for(let $ in I){let C=I[$];for(let B in C){let G=C[B];for(let T in G)h(G[T].object),delete G[T];delete C[B]}}delete i[L.id]}function b(L){for(let I in i){let $=i[I];for(let C in $){let B=$[C];if(B[L.id]===void 0)continue;let G=B[L.id];for(let T in G)h(G[T].object),delete G[T];delete B[L.id]}}}function w(L){for(let I in i){let $=i[I],C=L.isInstancedMesh===!0?L.id:0,B=$[C];if(B!==void 0){for(let G in B){let T=B[G];for(let W in T)h(T[W].object),delete T[W];delete B[G]}delete $[C],Object.keys($).length===0&&delete i[I]}}}function P(){A(),o=!0,r!==s&&(r=s,l(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:A,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:b,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function gw(n,t,e){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),e.update(l,i,1)}function o(c,l,h){h!==0&&(n.drawArraysInstanced(i,c,l,h),e.update(l,i,h))}function a(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let u=0;for(let f=0;f<h;f++)u+=l[f];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function xw(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let b=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(b){return!(b!==qi&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){let w=b===xi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==Dn&&b!==ri&&!w&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(b){if(b==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Zt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:y,maxSamples:M,samples:S}}function vw(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Ln,a=new ee,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,m=n.get(d);if(!s||p===null||p.length===0||r&&!g)r?h(null):l();else{let v=r?0:i,_=v*4,y=m.clippingState||null;c.value=y,y=h(p,u,_,f);for(let M=0;M!==_;++M)y[M]=e[M];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,f,p){let x=d!==null?d.length:0,g=null;if(x!==0){if(g=c.value,p!==!0||g===null){let m=f+x*4,v=u.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,y=f;_!==x;++_,y+=4)o.copy(d[_]).applyMatrix4(v,a),o.normal.toArray(g,y),g[y+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}var bl=class extends ti{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ja(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Wi(5,5,5),r=new mi({name:"CubemapFromEquirect",uniforms:Vr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ei,blending:Fr});r.uniforms.tEquirect.value=e;let o=new de(s,r),a=e.minFilter;return e.minFilter===Rs&&(e.minFilter=jn),new No(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},sx=256,_w=3,yw=20,Ax=256,Rx=16,bw=3,Mw=new z,Sw=new Rt,Ho=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new No(1,10,null),this._boxMesh=new de(new Wi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=Mw}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,u=c.autoClearColor,f=c.autoClearDepth,p=c.autoClearStencil,x=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(t.background=c.getClearColor(Sw));let g=new No(i,s,h);return g.position.copy(a),g.update(c,t),c.autoClear=d,c.autoClearColor=u,c.autoClearDepth=f,c.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ax(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ox(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(sx,Zf(t))}_fromTexture(t,e){t.mapping===zr||t.mapping===Oo?this._setSize(t.image.length===0?sx:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=rx(t,!1,!1),i=Math.log2(t)-_w;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=rx(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===zr||t.mapping===Oo?(this._cubemapMaterial===null&&(this._cubemapMaterial=ax()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ox()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ww(),this._integrationMaterial=Ew());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Rx);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-bw)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(Ax*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Tw());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function rx(n,t,e){return new bl(n,{minFilter:Rs,generateMipmaps:t,type:xi,colorSpace:Va,depthBuffer:e})}function Ml(n,t,e){return new mi({name:n,uniforms:t,vertexShader:ve.cube_vert,fragmentShader:e,side:ei,blending:Fr,depthTest:!1,depthWrite:!1})}function ww(){return Ml("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ax}u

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
	`)}function Ew(){return Ml("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Rx}},`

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
	`)}function Tw(){return Ml("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${yw}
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
	`)}function ox(){return Ml("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ax(){return Ml("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Aw(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===bh||f===Mh)if(t.has(u)){let p=t.get(u).texture;return a(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let x=new bl(p.height);return x.fromEquirectangularTexture(n,u),t.set(u,x),u.addEventListener("dispose",l),a(x.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===bh||f===Mh,x=f===zr||f===Oo;if(p||x){let g=e.get(u),m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new Ho(n)),g=p?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let v=u.image;return p&&v&&v.height>0||x&&v&&c(v)?(i===null&&(i=new Ho(n)),g=p?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function a(u,f){return f===bh?u.mapping=zr:f===Mh&&(u.mapping=Oo),u}function c(u){let f=0,p=6;for(let x=0;x<p;x++)u[x]!==void 0&&f++;return f===p}function l(u){let f=u.target;f.removeEventListener("dispose",l);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function Rw(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Ba("WebGLRenderer: "+i+" extension not supported."),s}}}function Cw(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){c(p.target)}function c(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function l(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let g in x)t.update(x[g],n.ARRAY_BUFFER)}function d(p){let x=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let v=x!==null?x.array.length:g.array.length/3-1,_=g.count>=65535?Za:Ya,y=new _(Math.ceil(v/3)*6,1),M=y.array;if(x!==null){let b=x.array;m=x.version;for(let w=0,P=0;w<v;w+=3){let A=b[w+0],L=b[w+1],I=b[w+2];M[P++]=A,M[P++]=L,M[P++]=L,M[P++]=I,M[P++]=I,M[P++]=A}}else{m=g.version;for(let b=0,w=0;b<v;b+=3){let P=b+0,A=b+1,L=b+2;M[w++]=P,M[w++]=A,M[w++]=A,M[w++]=L,M[w++]=L,M[w++]=P}}y.version=m;let S=r.get(p);S&&t.remove(S),r.set(p,y)}function u(p){let x=r.get(p);if(x){let g=p.index;g!==null&&x.version<g.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in s){let x=s[p].deref();x!==void 0&&c(x)}}return{get:l,update:h,getWireframeAttribute:u,dispose:f}}function Pw(n,t,e){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,u){n.drawElements(i,u,r,d*o),e.update(u,i,1)}function l(d,u,f){f!==0&&(n.drawElementsInstanced(i,u,r,d*o,f),e.update(u,i,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,f);let x=0;for(let g=0;g<f;g++)x+=u[g];e.update(x,i,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function Iw(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:Qt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Lw(n,t,e){let i=new WeakMap,s=new Ve;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==d){let P=function(){b.dispose(),i.delete(a),a.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],_=0;f===!0&&(_=1),p===!0&&(_=2),x===!0&&(_=3);let y=a.attributes.position.count*_,M=1;y>t.maxTextureSize&&(M=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let S=new Float32Array(y*M*4*d),b=new Xa(S,y,M,d);b.type=ri,b.needsUpdate=!0;let w=_*4;for(let A=0;A<d;A++){let L=g[A],I=m[A],$=v[A],C=y*M*4*A;for(let B=0;B<L.count;B++){let G=B*w;f===!0&&(s.fromBufferAttribute(L,B),S[C+G+0]=s.x,S[C+G+1]=s.y,S[C+G+2]=s.z,S[C+G+3]=0),p===!0&&(s.fromBufferAttribute(I,B),S[C+G+4]=s.x,S[C+G+5]=s.y,S[C+G+6]=s.z,S[C+G+7]=0),x===!0&&(s.fromBufferAttribute($,B),S[C+G+8]=s.x,S[C+G+9]=s.y,S[C+G+10]=s.z,S[C+G+11]=$.itemSize===4?s.w:1)}}u={count:d,texture:b,size:new Dt(y,M)},i.set(a,u),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let p=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",p),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function Nw(n,t,e,i,s){let r=new WeakMap;function o(l){let h=s.render.frame,d=l.geometry,u=t.get(l,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Dw={[Cf]:"LINEAR_TONE_MAPPING",[Pf]:"REINHARD_TONE_MAPPING",[If]:"CINEON_TONE_MAPPING",[Lf]:"ACES_FILMIC_TONE_MAPPING",[Df]:"AGX_TONE_MAPPING",[ul]:"NEUTRAL_TONE_MAPPING",[Nf]:"CUSTOM_TONE_MAPPING"};function kw(n,t,e,i,s,r){let o=new ti(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new Je;h.setAttribute("position",new he([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new he([0,2,0,0,2,0],2));let d=new ah({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new de(h,d),f=new Ur(-1,1,1,-1,0,1),p=null,x=null,g=!1,m,v=null,_=[],y=!1;this.setSize=function(M,S){o.setSize(M,S),a!==null&&a.setSize(M,S),c!==null&&c.setSize(M,S);for(let b=0;b<_.length;b++){let w=_[b];w.setSize&&w.setSize(M,S)}},this.setEffects=function(M){_=M,y=_.length>0&&_[0].isRenderPass===!0;let S=o.width,b=o.height;_.length>0&&a===null&&(a=new ti(S,b,{type:xi,depthBuffer:!1,stencilBuffer:!1}),c=new ti(S,b,{type:xi,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&_.some(P=>P.needsDepthTexture===!0);w!==(o.depthTexture!==null)&&(w===!0&&l===null&&(l=new Vi(S,b),r===!0&&(l.format=Cs,l.type=Hr)),o.dispose(),o.depthTexture=w?l:null,o.resolveDepthBuffer=w,o.storeMultisampledDepthBuffer=w);for(let P=0;P<_.length;P++){let A=_[P];A.setSize&&A.setSize(S,b),w&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(l)}},this.begin=function(M,S){if(g||M.toneMapping===os&&_.length===0)return!1;if(v=S,S!==null){let b=S.width,w=S.height;(o.width!==b||o.height!==w)&&this.setSize(b,w)}return y===!1&&M.setRenderTarget(o),m=M.toneMapping,M.toneMapping=os,!0},this.hasRenderPass=function(){return y},this.end=function(M,S){M.toneMapping=m,g=!0;let b=o,w=a;for(let P=0;P<_.length;P++){let A=_[P];A.enabled!==!1&&(A.render(M,w,b,S),A.needsSwap!==!1&&(b=w,w=w===a?c:a))}if(p!==M.outputColorSpace||x!==M.toneMapping){p=M.outputColorSpace,x=M.toneMapping,d.defines={},we.getTransfer(p)===Ne&&(d.defines.SRGB_TRANSFER="");let P=Dw[x];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=b.texture,M.setRenderTarget(v),M.render(u,f),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Cx=new Qn,Px=new Vi(1,1),Ix=new Qa(1),Lx=new Xa,Nx=new eh,Dx=new ja,lx=[],cx=[],hx=new Float32Array(16),ux=new Float32Array(9),dx=new Float32Array(4);function Go(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=lx[s];if(r===void 0&&(r=new Float32Array(s),lx[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function pn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function mn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function hu(n,t){let e=cx[t];e===void 0&&(e=new Int32Array(t),cx[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Uw(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Ow(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;n.uniform2fv(this.addr,t),mn(e,t)}}function Fw(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(pn(e,t))return;n.uniform3fv(this.addr,t),mn(e,t)}}function Bw(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;n.uniform4fv(this.addr,t),mn(e,t)}}function zw(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(pn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,i))return;dx.set(i),n.uniformMatrix2fv(this.addr,!1,dx),mn(e,i)}}function Hw(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(pn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,i))return;ux.set(i),n.uniformMatrix3fv(this.addr,!1,ux),mn(e,i)}}function Gw(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(pn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,i))return;hx.set(i),n.uniformMatrix4fv(this.addr,!1,hx),mn(e,i)}}function Vw(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Ww(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;n.uniform2iv(this.addr,t),mn(e,t)}}function $w(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pn(e,t))return;n.uniform3iv(this.addr,t),mn(e,t)}}function Xw(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;n.uniform4iv(this.addr,t),mn(e,t)}}function qw(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Yw(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;n.uniform2uiv(this.addr,t),mn(e,t)}}function Zw(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pn(e,t))return;n.uniform3uiv(this.addr,t),mn(e,t)}}function Kw(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;n.uniform4uiv(this.addr,t),mn(e,t)}}function uu(n){return n.version===0&&(n.compareFunction=Wf,n.needsUpdate=!0),n}function Jw(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=uu(Px):r=Cx,e.setTexture2D(t||r,s)}function jw(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Nx,s)}function Qw(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=uu(Ix):r=Dx,e.setTextureCube(t||r,s)}function tE(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Lx,s)}function eE(n){switch(n){case 5126:return Uw;case 35664:return Ow;case 35665:return Fw;case 35666:return Bw;case 35674:return zw;case 35675:return Hw;case 35676:return Gw;case 5124:case 35670:return Vw;case 35667:case 35671:return Ww;case 35668:case 35672:return $w;case 35669:case 35673:return Xw;case 5125:return qw;case 36294:return Yw;case 36295:return Zw;case 36296:return Kw;case 35678:case 36198:case 36298:case 36306:case 35682:return Jw;case 35679:case 36299:case 36307:return jw;case 35680:case 36300:case 36308:case 36293:return Qw;case 36289:case 36303:case 36311:case 36292:return tE}}function nE(n,t){n.uniform1fv(this.addr,t)}function iE(n,t){let e=Go(t,this.size,2);n.uniform2fv(this.addr,e)}function sE(n,t){let e=Go(t,this.size,3);n.uniform3fv(this.addr,e)}function rE(n,t){let e=Go(t,this.size,4);n.uniform4fv(this.addr,e)}function oE(n,t){let e=Go(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function aE(n,t){let e=Go(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function lE(n,t){let e=Go(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function cE(n,t){n.uniform1iv(this.addr,t)}function hE(n,t){n.uniform2iv(this.addr,t)}function uE(n,t){n.uniform3iv(this.addr,t)}function dE(n,t){n.uniform4iv(this.addr,t)}function fE(n,t){n.uniform1uiv(this.addr,t)}function pE(n,t){n.uniform2uiv(this.addr,t)}function mE(n,t){n.uniform3uiv(this.addr,t)}function gE(n,t){n.uniform4uiv(this.addr,t)}function xE(n,t,e){let i=this.cache,s=t.length,r=hu(e,s);pn(i,r)||(n.uniform1iv(this.addr,r),mn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=uu(Px):o=Cx;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function vE(n,t,e){let i=this.cache,s=t.length,r=hu(e,s);pn(i,r)||(n.uniform1iv(this.addr,r),mn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Nx,r[o])}function _E(n,t,e){let i=this.cache,s=t.length,r=hu(e,s);pn(i,r)||(n.uniform1iv(this.addr,r),mn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=uu(Ix):o=Dx;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function yE(n,t,e){let i=this.cache,s=t.length,r=hu(e,s);pn(i,r)||(n.uniform1iv(this.addr,r),mn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Lx,r[o])}function bE(n){switch(n){case 5126:return nE;case 35664:return iE;case 35665:return sE;case 35666:return rE;case 35674:return oE;case 35675:return aE;case 35676:return lE;case 5124:case 35670:return cE;case 35667:case 35671:return hE;case 35668:case 35672:return uE;case 35669:case 35673:return dE;case 5125:return fE;case 36294:return pE;case 36295:return mE;case 36296:return gE;case 35678:case 36198:case 36298:case 36306:case 35682:return xE;case 35679:case 36299:case 36307:return vE;case 35680:case 36300:case 36308:case 36293:return _E;case 36289:case 36303:case 36311:case 36292:return yE}}var ip=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=eE(e.type)}},sp=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=bE(e.type)}},rp=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},ep=/(\w+)(\])?(\[|\.)?/g;function fx(n,t){n.seq.push(t),n.map[t.id]=t}function ME(n,t,e){let i=n.name,s=i.length;for(ep.lastIndex=0;;){let r=ep.exec(i),o=ep.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){fx(e,l===void 0?new ip(a,n,t):new sp(a,n,t));break}else{let d=e.map[a];d===void 0&&(d=new rp(a),fx(e,d)),e=d}}}var zo=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);ME(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function px(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var SE=37297,wE=0;function EE(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var mx=new ee;function TE(n){we._getMatrix(mx,we.workingColorSpace,n);let t=`mat3( ${mx.elements.map(e=>e.toFixed(4))} )`;switch(we.getTransfer(n)){case Wa:return[t,"LinearTransferOETF"];case Ne:return[t,"sRGBTransferOETF"];default:return Zt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function gx(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+EE(n.getShaderSource(t),a)}else return r}function AE(n,t){let e=TE(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var RE={[Cf]:"Linear",[Pf]:"Reinhard",[If]:"Cineon",[Lf]:"ACESFilmic",[Df]:"AgX",[ul]:"Neutral",[Nf]:"Custom"};function CE(n,t){let e=RE[t];return e===void 0?(Zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var lu=new z;function PE(){we.getLuminanceCoefficients(lu);let n=lu.x.toFixed(4),t=lu.y.toFixed(4),e=lu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function IE(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yl).join(`
`)}function LE(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function NE(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function yl(n){return n!==""}function xx(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function vx(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var DE=/^[ \t]*#include +<([\w\d./]+)>/gm;function op(n){return n.replace(DE,kE)}function kE(n,t){let e=ve[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return op(e)}var UE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _x(n){return n.replace(UE,OE)}function OE(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function yx(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var FE={[Or]:"SHADOWMAP_TYPE_PCF",[ko]:"SHADOWMAP_TYPE_VSM"};function BE(n){return FE[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var zE={[Oo]:"ENVMAP_MODE_REFRACTION"};function HE(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":zE[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var GE={[Rf]:"ENVMAP_BLENDING_MULTIPLY",[L0]:"ENVMAP_BLENDING_MIX",[N0]:"ENVMAP_BLENDING_ADD"};function VE(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":GE[n.combine]||"ENVMAP_BLENDING_NONE"}function WE(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=BE(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=HE(e),d=VE(e),u=IE(e),f=LE(r),p=s.createProgram(),x,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(yl).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(yl).join(`
`),g.length>0&&(g+=`
`)):(x=[yx(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yl).join(`
`),g=[yx(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==os?"#define TONE_MAPPING":"",e.toneMapping!==os?ve.tonemapping_pars_fragment:"",e.toneMapping!==os?CE("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ve.colorspace_pars_fragment,AE("linearToOutputTexel",e.outputColorSpace),PE(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(yl).join(`
`)),o=op(o),o=xx(o,e),o=vx(o,e),a=op(a),a=xx(a,e),a=vx(a,e),o=_x(o),a=_x(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===Xf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Xf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=m+x+o,_=m+g+a,y=px(s,s.VERTEX_SHADER,v),M=px(s,s.FRAGMENT_SHADER,_);s.attachShader(p,y),s.attachShader(p,M),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function S(A){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(p)||"",I=s.getShaderInfoLog(y)||"",$=s.getShaderInfoLog(M)||"",C=L.trim(),B=I.trim(),G=$.trim(),T=!0,W=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(T=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,y,M);else{let O=gx(s,y,"vertex"),Y=gx(s,M,"fragment");Qt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+C+`
`+O+`
`+Y)}else C!==""?Zt("WebGLProgram: Program Info Log:",C):(B===""||G==="")&&(W=!1);W&&(A.diagnostics={runnable:T,programLog:C,vertexShader:{log:B,prefix:x},fragmentShader:{log:G,prefix:g}})}s.deleteShader(y),s.deleteShader(M),b=new zo(s,p),w=NE(s,p)}let b;this.getUniforms=function(){return b===void 0&&S(this),b};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(p,SE)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=wE++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=M,this}var $E=0,ap=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new lp(t),e.set(t,i)),i}},lp=class{constructor(t){this.id=$E++,this.code=t,this.usedTimes=0}};function XE(n){return n===or||n===xl||n===vl}function qE(n,t,e,i,s,r){let o=new Co,a=new ap,c=new Set,l=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(b){return c.add(b),b===0?"uv":`uv${b}`}function p(b,w,P,A,L,I){let $=A.fog,C=L.geometry,B=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?A.environment:null,G=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,T=t.get(b.envMap||B,G),W=u[b.type],O=i.precision;b.precision!==null&&(O=i.getMaxPrecision(b.precision),O!==b.precision&&Zt("WebGLProgram.getParameters:",b.precision,"not supported, using",O,"instead."));let Y=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,q=Y!==void 0?Y.length:0,D=0;C.morphAttributes.position!==void 0&&(D=1),C.morphAttributes.normal!==void 0&&(D=2),C.morphAttributes.color!==void 0&&(D=3);let Z,F,tt,et;if(W){let Pt=cs[W];Z=Pt.vertexShader,F=Pt.fragmentShader}else{Z=b.vertexShader,F=b.fragmentShader;let Pt=a.getVertexShaderStage(b),ke=a.getFragmentShaderStage(b);a.update(b,Pt,ke),tt=Pt.id,et=ke.id}let rt=n.getRenderTarget(),U=n.state.buffers.depth.getReversed(),Q=L.isInstancedMesh===!0,ut=L.isBatchedMesh===!0,st=!!b.map,ft=!!b.matcap,kt=!!T,ht=kt&&T.isPMREMTexture===!0,$t=!!b.aoMap,te=!!b.lightMap,Ut=!!b.bumpMap&&b.wireframe===!1,Kt=!!b.normalMap,At=!!b.displacementMap,Nt=!!b.emissiveMap,le=!!b.metalnessMap,ce=!!b.roughnessMap,Yt=b.anisotropy>0,V=b.clearcoat>0,jt=b.diffuseRoughness>0,Jt=b.dispersion>0,ge=b.retroreflectivity>0,gt=b.iridescence>0,pe=b.sheen>0,Ct=b.transmission>0,zt=Yt&&!!b.anisotropyMap,N=V&&!!b.clearcoatMap,E=V&&!!b.clearcoatNormalMap,K=V&&!!b.clearcoatRoughnessMap,pt=jt&&!!b.diffuseRoughnessMap,ct=gt&&!!b.iridescenceMap,xt=gt&&!!b.iridescenceThicknessMap,bt=pe&&!!b.sheenColorMap,ot=pe&&!!b.sheenRoughnessMap,at=!!b.specularMap,St=!!b.specularColorMap,H=!!b.specularIntensityMap,dt=Ct&&!!b.transmissionMap,nt=Ct&&!!b.thicknessMap,Mt=!!b.gradientMap,yt=!!b.alphaMap,wt=b.alphaTest>0,Gt=!!b.alphaHash,xe=!!b.extensions,vt=os;b.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(vt=n.toneMapping);let Xt=ht?T.isCompressedCubeTexture?T.image[0].mipmaps:T.mipmaps:null,me={shaderID:W,shaderType:b.type,shaderName:b.name,vertexShader:Z,fragmentShader:F,defines:b.defines,customVertexShaderID:tt,customFragmentShaderID:et,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:O,batching:ut,batchingColor:ut&&L._colorsTexture!==null,instancing:Q,instancingColor:Q&&L.instanceColor!==null,instancingMorph:Q&&L.morphTexture!==null,outputColorSpace:rt===null?n.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:we.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:st,matcap:ft,envMap:kt,envMapMode:kt&&T.mapping,envMapPMREM:ht,envMapMaxLod:ht?Xt.length-1:null,envMapSize:ht?Xt[0].width:null,aoMap:$t,lightMap:te,bumpMap:Ut,normalMap:Kt,displacementMap:At,emissiveMap:Nt,normalMapObjectSpace:Kt&&b.normalMapType===U0,normalMapTangentSpace:Kt&&b.normalMapType===ou,packedNormalMap:Kt&&b.normalMapType===ou&&XE(b.normalMap.format),metalnessMap:le,roughnessMap:ce,anisotropy:Yt,anisotropyMap:zt,clearcoat:V,clearcoatMap:N,clearcoatNormalMap:E,clearcoatRoughnessMap:K,diffuseRoughness:jt,diffuseRoughnessMap:pt,dispersion:Jt,retroreflection:ge,iridescence:gt,iridescenceMap:ct,iridescenceThicknessMap:xt,sheen:pe,sheenColorMap:bt,sheenRoughnessMap:ot,specularMap:at,specularColorMap:St,specularIntensityMap:H,transmission:Ct,transmissionMap:dt,thicknessMap:nt,gradientMap:Mt,opaque:b.transparent===!1&&b.blending===Uo&&b.alphaToCoverage===!1,alphaMap:yt,alphaTest:wt,alphaHash:Gt,combine:b.combine,mapUv:st&&f(b.map.channel),aoMapUv:$t&&f(b.aoMap.channel),lightMapUv:te&&f(b.lightMap.channel),bumpMapUv:Ut&&f(b.bumpMap.channel),normalMapUv:Kt&&f(b.normalMap.channel),displacementMapUv:At&&f(b.displacementMap.channel),emissiveMapUv:Nt&&f(b.emissiveMap.channel),metalnessMapUv:le&&f(b.metalnessMap.channel),roughnessMapUv:ce&&f(b.roughnessMap.channel),anisotropyMapUv:zt&&f(b.anisotropyMap.channel),clearcoatMapUv:N&&f(b.clearcoatMap.channel),clearcoatNormalMapUv:E&&f(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&f(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pt&&f(b.diffuseRoughnessMap.channel),iridescenceMapUv:ct&&f(b.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&f(b.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&f(b.sheenColorMap.channel),sheenRoughnessMapUv:ot&&f(b.sheenRoughnessMap.channel),specularMapUv:at&&f(b.specularMap.channel),specularColorMapUv:St&&f(b.specularColorMap.channel),specularIntensityMapUv:H&&f(b.specularIntensityMap.channel),transmissionMapUv:dt&&f(b.transmissionMap.channel),thicknessMapUv:nt&&f(b.thicknessMap.channel),alphaMapUv:yt&&f(b.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(Kt||Yt),vertexNormals:!!C.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!C.attributes.uv&&(st||yt),fog:!!$,useFog:b.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||C.attributes.normal===void 0&&Kt===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:U,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:D,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:I.filter(Pt=>Pt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:vt,decodeVideoTexture:st&&b.map.isVideoTexture===!0&&we.getTransfer(b.map.colorSpace)===Ne,decodeVideoTextureEmissive:Nt&&b.emissiveMap.isVideoTexture===!0&&we.getTransfer(b.emissiveMap.colorSpace)===Ne,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===rs,flipSided:b.side===ei,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:xe&&b.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xe&&b.extensions.multiDraw===!0||ut)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return me.vertexUv1s=c.has(1),me.vertexUv2s=c.has(2),me.vertexUv3s=c.has(3),c.clear(),me}function x(b){let w=[];if(b.shaderID?w.push(b.shaderID):(w.push(b.customVertexShaderID),w.push(b.customFragmentShaderID)),b.defines!==void 0)for(let P in b.defines)w.push(P),w.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(g(w,b),m(w,b),w.push(n.outputColorSpace)),w.push(b.customProgramCacheKey),w.join()}function g(b,w){b.push(w.precision),b.push(w.outputColorSpace),b.push(w.envMapMode),b.push(w.envMapPMREM),b.push(w.envMapMaxLod),b.push(w.envMapSize),b.push(w.mapUv),b.push(w.alphaMapUv),b.push(w.lightMapUv),b.push(w.aoMapUv),b.push(w.bumpMapUv),b.push(w.normalMapUv),b.push(w.displacementMapUv),b.push(w.emissiveMapUv),b.push(w.metalnessMapUv),b.push(w.roughnessMapUv),b.push(w.anisotropyMapUv),b.push(w.clearcoatMapUv),b.push(w.clearcoatNormalMapUv),b.push(w.clearcoatRoughnessMapUv),b.push(w.diffuseRoughnessMapUv),b.push(w.iridescenceMapUv),b.push(w.iridescenceThicknessMapUv),b.push(w.sheenColorMapUv),b.push(w.sheenRoughnessMapUv),b.push(w.specularMapUv),b.push(w.specularColorMapUv),b.push(w.specularIntensityMapUv),b.push(w.transmissionMapUv),b.push(w.thicknessMapUv),b.push(w.combine),b.push(w.fogExp2),b.push(w.sizeAttenuation),b.push(w.morphTargetsCount),b.push(w.numSunLights),b.push(w.numDirLights),b.push(w.numPointLights),b.push(w.numSpotLights),b.push(w.numSpotLightMaps),b.push(w.numHemiLights),b.push(w.numRectAreaLights),b.push(w.numSunLightShadows),b.push(w.numDirLightShadows),b.push(w.numPointLightShadows),b.push(w.numSpotLightShadows),b.push(w.numSpotLightShadowsWithMaps),b.push(w.numLightProbes),b.push(w.numLightProbeGrids),b.push(w.shadowMapType),b.push(w.toneMapping),b.push(w.numClippingPlanes),b.push(w.numClipIntersection),b.push(w.depthPacking)}function m(b,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),b.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),b.push(o.mask)}function v(b){let w=u[b.type],P;if(w){let A=cs[w];P=ex.clone(A.uniforms)}else P=b.uniforms;return P}function _(b,w){let P=h.get(w);return P!==void 0?++P.usedTimes:(P=new WE(n,w,b,s),l.push(P),h.set(w,P)),P}function y(b){if(--b.usedTimes===0){let w=l.indexOf(b);l[w]=l[l.length-1],l.pop(),h.delete(b.cacheKey),b.destroy()}}function M(b){a.remove(b)}function S(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:_,releaseProgram:y,releaseShaderCache:M,programs:l,dispose:S}}function YE(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function ZE(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function bx(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Mx(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,p,x,g,m){let v=n[t];return v===void 0?(v={id:u.id,object:u,geometry:f,material:p,materialVariant:o(u),groupOrder:x,renderOrder:u.renderOrder,z:g,group:m},n[t]=v):(v.id=u.id,v.object=u,v.geometry=f,v.material=p,v.materialVariant=o(u),v.groupOrder=x,v.renderOrder=u.renderOrder,v.z=g,v.group=m),t++,v}function c(u,f,p,x,g,m,v){v.reversedDepth===!0&&(g=-g);let _=a(u,f,p,x,g,m);p.transmission>0?i.push(_):p.transparent===!0?s.push(_):e.push(_)}function l(u,f,p,x,g,m){let v=a(u,f,p,x,g,m);p.transmission>0?i.unshift(v):p.transparent===!0?s.unshift(v):e.unshift(v)}function h(u,f){e.length>1&&e.sort(u||ZE),i.length>1&&i.sort(f||bx),s.length>1&&s.sort(f||bx)}function d(){for(let u=t,f=n.length;u<f;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:d,sort:h}}function KE(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Mx,n.set(i,[o])):s>=r.length?(o=new Mx,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function JE(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new z,color:new Rt};break;case"SpotLight":e={position:new z,direction:new z,color:new Rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new Rt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new Rt,groundColor:new Rt};break;case"RectAreaLight":e={color:new Rt,position:new z,halfWidth:new z,halfHeight:new z};break}return n[t.id]=e,e}}}function jE(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var QE=0;function tT(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function eT(n){let t=new JE,e=jE(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new z);let s=new z,r=new ae,o=new ae;function a(l){let h=0,d=0,u=0;for(let I=0;I<9;I++)i.probe[I].set(0,0,0);let f=0,p=0,x=0,g=0,m=0,v=0,_=0,y=0,M=0,S=0,b=0,w=0,P=0,A=0;l.sort(tT);for(let I=0,$=l.length;I<$;I++){let C=l[I],B=C.color,G=C.intensity,T=C.distance,W=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===or?W=C.shadow.map.texture:W=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=B.r*G,d+=B.g*G,u+=B.b*G;else if(C.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(C.sh.coefficients[O],G);A++}else if(C.isSunLight){let O=t.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let Y=C.shadow,q=e.get(C);q.shadowIntensity=Y.intensity,q.shadowBias=Y.bias,q.shadowNormalBias=Y.normalBias,q.shadowRadius=Y.radius,q.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),i.sunShadow[p]=q,i.sunShadowMap[p]=W;let D=Y.getViewportCount();for(let Z=0;Z<D;Z++)i.sunShadowMatrix[x+Z]=Y.getMatrix(Z),i.sunShadowCascade[x+Z]=Y._cascadeData[Z];x+=D,p++}i.sun[f]=O,f++}else if(C.isDirectionalLight){let O=t.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let Y=C.shadow,q=e.get(C);q.shadowIntensity=Y.intensity,q.shadowBias=Y.bias,q.shadowNormalBias=Y.normalBias,q.shadowRadius=Y.radius,q.shadowMapSize=Y.mapSize,i.directionalShadow[g]=q,i.directionalShadowMap[g]=W,i.directionalShadowMatrix[g]=C.shadow.matrix,M++}i.directional[g]=O,g++}else if(C.isSpotLight){let O=t.get(C);O.position.setFromMatrixPosition(C.matrixWorld),O.color.copy(B).multiplyScalar(G),O.distance=T,O.coneCos=Math.cos(C.angle),O.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),O.decay=C.decay,i.spot[v]=O;let Y=C.shadow;if(C.map&&(i.spotLightMap[w]=C.map,w++,Y.updateMatrices(C),C.castShadow&&P++),i.spotLightMatrix[v]=Y.matrix,C.castShadow){let q=e.get(C);q.shadowIntensity=Y.intensity,q.shadowBias=Y.bias,q.shadowNormalBias=Y.normalBias,q.shadowRadius=Y.radius,q.shadowMapSize=Y.mapSize,i.spotShadow[v]=q,i.spotShadowMap[v]=W,b++}v++}else if(C.isRectAreaLight){let O=t.get(C);O.color.copy(B).multiplyScalar(G),O.halfWidth.set(C.width*.5,0,0),O.halfHeight.set(0,C.height*.5,0),i.rectArea[_]=O,_++}else if(C.isPointLight){let O=t.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),O.distance=C.distance,O.decay=C.decay,C.castShadow){let Y=C.shadow,q=e.get(C);q.shadowIntensity=Y.intensity,q.shadowBias=Y.bias,q.shadowNormalBias=Y.normalBias,q.shadowRadius=Y.radius,q.shadowMapSize=Y.mapSize,q.shadowCameraNear=Y.camera.near,q.shadowCameraFar=Y.camera.far,i.pointShadow[m]=q,i.pointShadowMap[m]=W,i.pointShadowMatrix[m]=C.shadow.matrix,S++}i.point[m]=O,m++}else if(C.isHemisphereLight){let O=t.get(C);O.skyColor.copy(C.color).multiplyScalar(G),O.groundColor.copy(C.groundColor).multiplyScalar(G),i.hemi[y]=O,y++}}_>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=It.LTC_FLOAT_1,i.rectAreaLTC2=It.LTC_FLOAT_2):(i.rectAreaLTC1=It.LTC_HALF_1,i.rectAreaLTC2=It.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let L=i.hash;(L.sunLength!==f||L.directionalLength!==g||L.pointLength!==m||L.spotLength!==v||L.rectAreaLength!==_||L.hemiLength!==y||L.numSunShadows!==p||L.numDirectionalShadows!==M||L.numPointShadows!==S||L.numSpotShadows!==b||L.numSpotMaps!==w||L.numLightProbes!==A)&&(i.sun.length=f,i.directional.length=g,i.spot.length=v,i.rectArea.length=_,i.point.length=m,i.hemi.length=y,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.directionalShadowMatrix.length=M,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=b,i.spotShadowMap.length=b,i.spotLightMatrix.length=b+w-P,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=A,L.sunLength=f,L.directionalLength=g,L.pointLength=m,L.spotLength=v,L.rectAreaLength=_,L.hemiLength=y,L.numSunShadows=p,L.numDirectionalShadows=M,L.numPointShadows=S,L.numSpotShadows=b,L.numSpotMaps=w,L.numLightProbes=A,i.version=QE++)}function c(l,h){let d=0,u=0,f=0,p=0,x=0,g=0,m=h.matrixWorldInverse;for(let v=0,_=l.length;v<_;v++){let y=l[v];if(y.isSunLight){let M=i.sun[d];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(m),d++}else if(y.isDirectionalLight){let M=i.directional[u];M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),u++}else if(y.isSpotLight){let M=i.spot[p];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),p++}else if(y.isRectAreaLight){let M=i.rectArea[x];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),x++}else if(y.isPointLight){let M=i.point[f];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let M=i.hemi[g];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(m),g++}}}return{setup:a,setupView:c,state:i}}function Sx(n){let t=new eT(n),e=[],i=[],s=[];function r(d){h.camera=d,e.length=0,i.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):e.push(d)}function a(d){i.push(d)}function c(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function l(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function nT(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Sx(n),t.set(s,[a])):r>=o.length?(a=new Sx(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var iT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sT=`uniform sampler2D shadow_pass;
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
}`,rT=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],oT=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],wx=new ae,_l=new z,np=new z;function aT(n,t,e){let i=new tr,s=new Dt,r=new Dt,o=new Ve,a=new er,c=new lh,l={},h=e.maxTextureSize,d={[rr]:ei,[ei]:rr,[rs]:rs},u=new mi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Dt},radius:{value:4}},vertexShader:iT,fragmentShader:sT}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new Je;p.setAttribute("position",new ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new de(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Or;let m=this.type;this.render=function(S,b,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===f0&&(Zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Or);let P=n.getRenderTarget(),A=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),I=n.state;I.setBlending(Fr),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let $=m!==this.type;$&&b.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(B=>B.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,B=S.length;C<B;C++){let G=S[C],T=G.shadow;if(T===void 0){Zt("WebGLShadowMap:",G,"has no shadow.");continue}if(T.autoUpdate===!1&&T.needsUpdate===!1)continue;s.copy(T.mapSize);let W=T.getFrameExtents();s.multiply(W),r.copy(T.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/W.x),s.x=r.x*W.x,T.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/W.y),s.y=r.y*W.y,T.mapSize.y=r.y));let O=n.state.buffers.depth.getReversed();if(T.camera._reversedDepth=O,T.map===null||$===!0){if(T.map!==null&&(T.map.depthTexture!==null&&(T.map.depthTexture.dispose(),T.map.depthTexture=null),T.map.dispose()),this.type===ko){if(G.isPointLight){Zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}T.map=new ti(s.x,s.y,{format:or,type:xi,minFilter:jn,magFilter:jn,generateMipmaps:!1}),T.map.texture.name=G.name+".shadowMap",T.map.depthTexture=new Vi(s.x,s.y,ri),T.map.depthTexture.name=G.name+".shadowMapDepth",T.map.depthTexture.format=Ms,T.map.depthTexture.compareFunction=null,T.map.depthTexture.minFilter=Tn,T.map.depthTexture.magFilter=Tn}else G.isPointLight?(T.map=new bl(s.x),T.map.depthTexture=new Qa(s.x,Xi)):(T.map=new ti(s.x,s.y),T.map.depthTexture=new Vi(s.x,s.y,Xi)),T.map.depthTexture.name=G.name+".shadowMap",T.map.depthTexture.format=Ms,this.type===Or?(T.map.depthTexture.compareFunction=O?Vf:Gf,T.map.depthTexture.minFilter=jn,T.map.depthTexture.magFilter=jn):(T.map.depthTexture.compareFunction=null,T.map.depthTexture.minFilter=Tn,T.map.depthTexture.magFilter=Tn);T.camera.updateProjectionMatrix()}T.map.isWebGLCubeRenderTarget!==!0&&(T.map.width!==s.x||T.map.height!==s.y)&&T.map.setSize(s.x,s.y);let Y=T.map.isWebGLCubeRenderTarget?6:T.getViewportCount();G.isPointLight!==!0&&T.updateMatrices(G,w);let q=(T.camera.layers.mask&4294967294)!==0?T.camera.layers:w.layers;for(let D=0;D<Y;D++){let Z=T.getCamera(D);if(G.isPointLight){let F=T.camera,tt=T.matrix,et=G.distance||F.far;et!==F.far&&(F.far=et,F.updateProjectionMatrix()),_l.setFromMatrixPosition(G.matrixWorld),F.position.copy(_l),np.copy(F.position),np.add(rT[D]),F.up.copy(oT[D]),F.lookAt(np),F.updateMatrixWorld(),tt.makeTranslation(-_l.x,-_l.y,-_l.z),wx.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),T._frustum.setFromProjectionMatrix(wx,F.coordinateSystem,F.reversedDepth)}if(T.map.isWebGLCubeRenderTarget)n.setRenderTarget(T.map,D),n.clear();else{D===0&&(n.setRenderTarget(T.map),n.clear());let F=T.getViewport(D);o.set(r.x*F.x,r.y*F.y,r.x*F.z,r.y*F.w),I.viewport(o)}i=T.getFrustum(D),y(b,w,Z,G,q,this.type)}T.isPointLightShadow!==!0&&this.type===ko&&v(T,w),T.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(P,A,L)};function v(S,b){let w=t.update(x);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new ti(s.x,s.y,{format:or,type:xi}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(b,null,w,u,x,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(b,null,w,f,x,null)}function _(S,b,w,P){let A=null,L=w.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(L!==void 0)A=L;else if(A=w.isPointLight===!0?c:a,n.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let I=A.uuid,$=b.uuid,C=l[I];C===void 0&&(C={},l[I]=C);let B=C[$];B===void 0&&(B=A.clone(),C[$]=B,b.addEventListener("dispose",M)),A=B}if(A.visible=b.visible,A.wireframe=b.wireframe,P===ko?A.side=b.shadowSide!==null?b.shadowSide:b.side:A.side=b.shadowSide!==null?b.shadowSide:d[b.side],A.alphaMap=b.alphaMap,A.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,A.map=b.map,A.clipShadows=b.clipShadows,A.clippingPlanes=b.clippingPlanes,A.clipIntersection=b.clipIntersection,A.displacementMap=b.displacementMap,A.displacementScale=b.displacementScale,A.displacementBias=b.displacementBias,A.wireframeLinewidth=b.wireframeLinewidth,A.linewidth=b.linewidth,w.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let I=n.properties.get(A);I.light=w}return A}function y(S,b,w,P,A,L){if(S.visible===!1)return;if(S.layers.test(A)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&L===ko)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,S.matrixWorld);let C=t.update(S),B=S.material;if(Array.isArray(B)){let G=C.groups;for(let T=0,W=G.length;T<W;T++){let O=G[T],Y=B[O.materialIndex];if(Y&&Y.visible){let q=_(S,Y,P,L);S.onBeforeShadow(n,S,b,w,C,q,O),n.renderBufferDirect(w,null,C,q,S,O),S.onAfterShadow(n,S,b,w,C,q,O)}}}else if(B.visible){let G=_(S,B,P,L);S.onBeforeShadow(n,S,b,w,C,G,null),n.renderBufferDirect(w,null,C,G,S,null),S.onAfterShadow(n,S,b,w,C,G,null)}}let $=S.children;for(let C=0,B=$.length;C<B;C++)y($[C],b,w,P,A,L)}function M(S){S.target.removeEventListener("dispose",M);for(let w in l){let P=l[w],A=S.target.uuid;A in P&&(P[A].dispose(),delete P[A])}}}function lT(n,t){function e(){let H=!1,dt=new Ve,nt=null,Mt=new Ve(0,0,0,0);return{setMask:function(yt){nt!==yt&&!H&&(n.colorMask(yt,yt,yt,yt),nt=yt)},setLocked:function(yt){H=yt},setClear:function(yt,wt,Gt,xe,vt){vt===!0&&(yt*=xe,wt*=xe,Gt*=xe),dt.set(yt,wt,Gt,xe),Mt.equals(dt)===!1&&(n.clearColor(yt,wt,Gt,xe),Mt.copy(dt))},reset:function(){H=!1,nt=null,Mt.set(-1,0,0,0)}}}function i(){let H=!1,dt=!1,nt=null,Mt=null,yt=null;return{setReversed:function(wt){if(dt!==wt){let Gt=t.get("EXT_clip_control");wt?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT),dt=wt;let xe=yt;yt=null,this.setClear(xe)}},getReversed:function(){return dt},setTest:function(wt){wt?U(n.DEPTH_TEST):Q(n.DEPTH_TEST)},setMask:function(wt){nt!==wt&&!H&&(n.depthMask(wt),nt=wt)},setFunc:function(wt){if(dt&&(wt=q0[wt]),Mt!==wt){switch(wt){case Vc:n.depthFunc(n.NEVER);break;case Wc:n.depthFunc(n.ALWAYS);break;case $c:n.depthFunc(n.LESS);break;case wo:n.depthFunc(n.LEQUAL);break;case Xc:n.depthFunc(n.EQUAL);break;case qc:n.depthFunc(n.GEQUAL);break;case Yc:n.depthFunc(n.GREATER);break;case Zc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Mt=wt}},setLocked:function(wt){H=wt},setClear:function(wt){yt!==wt&&(yt=wt,dt&&(wt=1-wt),n.clearDepth(wt))},reset:function(){H=!1,nt=null,Mt=null,yt=null,dt=!1}}}function s(){let H=!1,dt=null,nt=null,Mt=null,yt=null,wt=null,Gt=null,xe=null,vt=null;return{setTest:function(Xt){H||(Xt?U(n.STENCIL_TEST):Q(n.STENCIL_TEST))},setMask:function(Xt){dt!==Xt&&!H&&(n.stencilMask(Xt),dt=Xt)},setFunc:function(Xt,me,Pt){(nt!==Xt||Mt!==me||yt!==Pt)&&(n.stencilFunc(Xt,me,Pt),nt=Xt,Mt=me,yt=Pt)},setOp:function(Xt,me,Pt){(wt!==Xt||Gt!==me||xe!==Pt)&&(n.stencilOp(Xt,me,Pt),wt=Xt,Gt=me,xe=Pt)},setLocked:function(Xt){H=Xt},setClear:function(Xt){vt!==Xt&&(n.clearStencil(Xt),vt=Xt)},reset:function(){H=!1,dt=null,nt=null,Mt=null,yt=null,wt=null,Gt=null,xe=null,vt=null}}}let r=new e,o=new i,a=new s,c={},l=new WeakMap,h={},d={},u={},f=new WeakMap,p=[],x=null,g=!1,m=null,v=null,_=null,y=null,M=null,S=null,b=null,w=new Rt(0,0,0),P=0,A=!1,L=null,I=null,$=null,C=null,B=null,G=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),T=!1,W=0,O=n.getParameter(n.VERSION);O.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(O)[1]),T=W>=1):O.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),T=W>=2);let Y=null,q={},D=n.getParameter(n.SCISSOR_BOX),Z=n.getParameter(n.VIEWPORT),F=new Ve().fromArray(D),tt=new Ve().fromArray(Z);function et(H,dt,nt,Mt){let yt=new Uint8Array(4),wt=n.createTexture();n.bindTexture(H,wt),n.texParameteri(H,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(H,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Gt=0;Gt<nt;Gt++)H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY?n.texImage3D(dt,0,n.RGBA,1,1,Mt,0,n.RGBA,n.UNSIGNED_BYTE,yt):n.texImage2D(dt+Gt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,yt);return wt}let rt={};rt[n.TEXTURE_2D]=et(n.TEXTURE_2D,n.TEXTURE_2D,1),rt[n.TEXTURE_CUBE_MAP]=et(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),rt[n.TEXTURE_2D_ARRAY]=et(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),rt[n.TEXTURE_3D]=et(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),U(n.DEPTH_TEST),o.setFunc(wo),Ut(!1),Kt(Mf),U(n.CULL_FACE),$t(Fr);function U(H){h[H]!==!0&&(n.enable(H),h[H]=!0)}function Q(H){h[H]!==!1&&(n.disable(H),h[H]=!1)}function ut(H,dt){return u[H]!==dt?(n.bindFramebuffer(H,dt),u[H]=dt,H===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=dt),H===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=dt),!0):!1}function st(H,dt){let nt=p,Mt=!1;if(H){nt=f.get(dt),nt===void 0&&(nt=[],f.set(dt,nt));let yt=H.textures;if(nt.length!==yt.length||nt[0]!==n.COLOR_ATTACHMENT0){for(let wt=0,Gt=yt.length;wt<Gt;wt++)nt[wt]=n.COLOR_ATTACHMENT0+wt;nt.length=yt.length,Mt=!0}}else nt[0]!==n.BACK&&(nt[0]=n.BACK,Mt=!0);Mt&&n.drawBuffers(nt)}function ft(H){return x!==H?(n.useProgram(H),x=H,!0):!1}let kt={[Br]:n.FUNC_ADD,[m0]:n.FUNC_SUBTRACT,[g0]:n.FUNC_REVERSE_SUBTRACT};kt[x0]=n.MIN,kt[v0]=n.MAX;let ht={[_0]:n.ZERO,[y0]:n.ONE,[b0]:n.SRC_COLOR,[Tf]:n.SRC_ALPHA,[A0]:n.SRC_ALPHA_SATURATE,[E0]:n.DST_COLOR,[S0]:n.DST_ALPHA,[M0]:n.ONE_MINUS_SRC_COLOR,[Af]:n.ONE_MINUS_SRC_ALPHA,[T0]:n.ONE_MINUS_DST_COLOR,[w0]:n.ONE_MINUS_DST_ALPHA,[R0]:n.CONSTANT_COLOR,[C0]:n.ONE_MINUS_CONSTANT_COLOR,[P0]:n.CONSTANT_ALPHA,[I0]:n.ONE_MINUS_CONSTANT_ALPHA};function $t(H,dt,nt,Mt,yt,wt,Gt,xe,vt,Xt){if(H===Fr){g===!0&&(Q(n.BLEND),g=!1);return}if(g===!1&&(U(n.BLEND),g=!0),H!==p0){if(H!==m||Xt!==A){if((v!==Br||M!==Br)&&(n.blendEquation(n.FUNC_ADD),v=Br,M=Br),Xt)switch(H){case Uo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Sf:n.blendFunc(n.ONE,n.ONE);break;case wf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ef:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Qt("WebGLState: Invalid blending: ",H);break}else switch(H){case Uo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Sf:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case wf:Qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ef:Qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qt("WebGLState: Invalid blending: ",H);break}_=null,y=null,S=null,b=null,w.set(0,0,0),P=0,m=H,A=Xt}return}yt=yt||dt,wt=wt||nt,Gt=Gt||Mt,(dt!==v||yt!==M)&&(n.blendEquationSeparate(kt[dt],kt[yt]),v=dt,M=yt),(nt!==_||Mt!==y||wt!==S||Gt!==b)&&(n.blendFuncSeparate(ht[nt],ht[Mt],ht[wt],ht[Gt]),_=nt,y=Mt,S=wt,b=Gt),(xe.equals(w)===!1||vt!==P)&&(n.blendColor(xe.r,xe.g,xe.b,vt),w.copy(xe),P=vt),m=H,A=!1}function te(H,dt){H.side===rs?Q(n.CULL_FACE):U(n.CULL_FACE);let nt=H.side===ei;dt&&(nt=!nt),Ut(nt),H.blending===Uo&&H.transparent===!1?$t(Fr):$t(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);let Mt=H.stencilWrite;a.setTest(Mt),Mt&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Nt(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?U(n.SAMPLE_ALPHA_TO_COVERAGE):Q(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ut(H){L!==H&&(H?n.frontFace(n.CW):n.frontFace(n.CCW),L=H)}function Kt(H){H!==u0?(U(n.CULL_FACE),H!==I&&(H===Mf?n.cullFace(n.BACK):H===d0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Q(n.CULL_FACE),I=H}function At(H){H!==$&&(T&&n.lineWidth(H),$=H)}function Nt(H,dt,nt){H?(U(n.POLYGON_OFFSET_FILL),(C!==dt||B!==nt)&&(C=dt,B=nt,o.getReversed()&&(dt=-dt,nt=-nt),n.polygonOffset(dt,nt))):Q(n.POLYGON_OFFSET_FILL)}function le(H){H?U(n.SCISSOR_TEST):Q(n.SCISSOR_TEST)}function ce(H){H===void 0&&(H=n.TEXTURE0+G-1),Y!==H&&(n.activeTexture(H),Y=H)}function Yt(H,dt,nt){nt===void 0&&(Y===null?nt=n.TEXTURE0+G-1:nt=Y);let Mt=q[nt];Mt===void 0&&(Mt={type:void 0,texture:void 0},q[nt]=Mt),(Mt.type!==H||Mt.texture!==dt)&&(Y!==nt&&(n.activeTexture(nt),Y=nt),n.bindTexture(H,dt||rt[H]),Mt.type=H,Mt.texture=dt)}function V(){let H=q[Y];H!==void 0&&H.type!==void 0&&(n.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function jt(){try{n.compressedTexImage2D(...arguments)}catch(H){Qt("WebGLState:",H)}}function Jt(){try{n.compressedTexImage3D(...arguments)}catch(H){Qt("WebGLState:",H)}}function ge(){try{n.texSubImage2D(...arguments)}catch(H){Qt("WebGLState:",H)}}function gt(){try{n.texSubImage3D(...arguments)}catch(H){Qt("WebGLState:",H)}}function pe(){try{n.compressedTexSubImage2D(...arguments)}catch(H){Qt("WebGLState:",H)}}function Ct(){try{n.compressedTexSubImage3D(...arguments)}catch(H){Qt("WebGLState:",H)}}function zt(){try{n.texStorage2D(...arguments)}catch(H){Qt("WebGLState:",H)}}function N(){try{n.texStorage3D(...arguments)}catch(H){Qt("WebGLState:",H)}}function E(){try{n.texImage2D(...arguments)}catch(H){Qt("WebGLState:",H)}}function K(){try{n.texImage3D(...arguments)}catch(H){Qt("WebGLState:",H)}}function pt(H){return d[H]!==void 0?d[H]:n.getParameter(H)}function ct(H,dt){d[H]!==dt&&(n.pixelStorei(H,dt),d[H]=dt)}function xt(H){F.equals(H)===!1&&(n.scissor(H.x,H.y,H.z,H.w),F.copy(H))}function bt(H){tt.equals(H)===!1&&(n.viewport(H.x,H.y,H.z,H.w),tt.copy(H))}function ot(H,dt){let nt=l.get(dt);nt===void 0&&(nt=new WeakMap,l.set(dt,nt));let Mt=nt.get(H);Mt===void 0&&(Mt=n.getUniformBlockIndex(dt,H.name),n.uniformBlockBinding(dt,Mt,Mt),nt.set(H,Mt))}function at(H,dt,nt){let yt=l.get(dt).get(H);c[yt]!==nt&&(n.bindBufferBase(n.UNIFORM_BUFFER,yt,nt),c[yt]=nt)}function St(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},Y=null,q={},u={},c={},f=new WeakMap,p=[],x=null,g=!1,m=null,v=null,_=null,y=null,M=null,S=null,b=null,w=new Rt(0,0,0),P=0,A=!1,L=null,I=null,$=null,C=null,B=null,F.set(0,0,n.canvas.width,n.canvas.height),tt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:U,disable:Q,bindFramebuffer:ut,drawBuffers:st,useProgram:ft,setBlending:$t,setMaterial:te,setFlipSided:Ut,setCullFace:Kt,setLineWidth:At,setPolygonOffset:Nt,setScissorTest:le,activeTexture:ce,bindTexture:Yt,unbindTexture:V,compressedTexImage2D:jt,compressedTexImage3D:Jt,texImage2D:E,texImage3D:K,pixelStorei:ct,getParameter:pt,updateUBOMapping:ot,uniformBlockBinding:at,texStorage2D:zt,texStorage3D:N,texSubImage2D:ge,texSubImage3D:gt,compressedTexSubImage2D:pe,compressedTexSubImage3D:Ct,scissor:xt,viewport:bt,reset:St}}function cT(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Dt,h=new WeakMap,d=new Set,u,f=new WeakMap,p=new Set,x=new FinalizationRegistry(N=>p.delete(N)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(N,E){return g?new OffscreenCanvas(N,E):$a("canvas")}function v(N,E,K){let pt=1,ct=zt(N);if((ct.width>K||ct.height>K)&&(pt=K/Math.max(ct.width,ct.height)),pt<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let xt=Math.floor(pt*ct.width),bt=Math.floor(pt*ct.height);u===void 0&&(u=m(xt,bt));let ot=E?m(xt,bt):u;return ot.width=xt,ot.height=bt,ot.getContext("2d").drawImage(N,0,0,xt,bt),Zt("WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+xt+"x"+bt+")."),ot}else return"data"in N&&Zt("WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),N;return N}function _(N){return N.generateMipmaps}function y(N){n.generateMipmap(N)}function M(N){return N.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?n.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(N,E,K,pt,ct,xt=!1){if(N!==null){if(n[N]!==void 0)return n[N];Zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let bt;pt&&(bt=t.get("EXT_texture_norm16"),bt||Zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ot=E;if(E===n.RED&&(K===n.FLOAT&&(ot=n.R32F),K===n.HALF_FLOAT&&(ot=n.R16F),K===n.UNSIGNED_BYTE&&(ot=n.R8),K===n.UNSIGNED_SHORT&&bt&&(ot=bt.R16_EXT),K===n.SHORT&&bt&&(ot=bt.R16_SNORM_EXT)),E===n.RED_INTEGER&&(K===n.UNSIGNED_BYTE&&(ot=n.R8UI),K===n.UNSIGNED_SHORT&&(ot=n.R16UI),K===n.UNSIGNED_INT&&(ot=n.R32UI),K===n.BYTE&&(ot=n.R8I),K===n.SHORT&&(ot=n.R16I),K===n.INT&&(ot=n.R32I)),E===n.RG&&(K===n.FLOAT&&(ot=n.RG32F),K===n.HALF_FLOAT&&(ot=n.RG16F),K===n.UNSIGNED_BYTE&&(ot=n.RG8),K===n.UNSIGNED_SHORT&&bt&&(ot=bt.RG16_EXT),K===n.SHORT&&bt&&(ot=bt.RG16_SNORM_EXT)),E===n.RG_INTEGER&&(K===n.UNSIGNED_BYTE&&(ot=n.RG8UI),K===n.UNSIGNED_SHORT&&(ot=n.RG16UI),K===n.UNSIGNED_INT&&(ot=n.RG32UI),K===n.BYTE&&(ot=n.RG8I),K===n.SHORT&&(ot=n.RG16I),K===n.INT&&(ot=n.RG32I)),E===n.RGB_INTEGER&&(K===n.UNSIGNED_BYTE&&(ot=n.RGB8UI),K===n.UNSIGNED_SHORT&&(ot=n.RGB16UI),K===n.UNSIGNED_INT&&(ot=n.RGB32UI),K===n.BYTE&&(ot=n.RGB8I),K===n.SHORT&&(ot=n.RGB16I),K===n.INT&&(ot=n.RGB32I)),E===n.RGBA_INTEGER&&(K===n.UNSIGNED_BYTE&&(ot=n.RGBA8UI),K===n.UNSIGNED_SHORT&&(ot=n.RGBA16UI),K===n.UNSIGNED_INT&&(ot=n.RGBA32UI),K===n.BYTE&&(ot=n.RGBA8I),K===n.SHORT&&(ot=n.RGBA16I),K===n.INT&&(ot=n.RGBA32I)),E===n.RGB&&(K===n.UNSIGNED_SHORT&&bt&&(ot=bt.RGB16_EXT),K===n.SHORT&&bt&&(ot=bt.RGB16_SNORM_EXT),K===n.UNSIGNED_INT_5_9_9_9_REV&&(ot=n.RGB9_E5),K===n.UNSIGNED_INT_10F_11F_11F_REV&&(ot=n.R11F_G11F_B10F)),E===n.RGBA){let at=xt?Wa:we.getTransfer(ct);K===n.FLOAT&&(ot=n.RGBA32F),K===n.HALF_FLOAT&&(ot=n.RGBA16F),K===n.UNSIGNED_BYTE&&(ot=at===Ne?n.SRGB8_ALPHA8:n.RGBA8),K===n.UNSIGNED_SHORT&&bt&&(ot=bt.RGBA16_EXT),K===n.SHORT&&bt&&(ot=bt.RGBA16_SNORM_EXT),K===n.UNSIGNED_SHORT_4_4_4_4&&(ot=n.RGBA4),K===n.UNSIGNED_SHORT_5_5_5_1&&(ot=n.RGB5_A1)}return(ot===n.R16F||ot===n.R32F||ot===n.RG16F||ot===n.RG32F||ot===n.RGBA16F||ot===n.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function b(N,E){let K;return N?E===null||E===Xi||E===Hr?K=n.DEPTH24_STENCIL8:E===ri?K=n.DEPTH32F_STENCIL8:E===Fo&&(K=n.DEPTH24_STENCIL8,Zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Xi||E===Hr?K=n.DEPTH_COMPONENT24:E===ri?K=n.DEPTH_COMPONENT32F:E===Fo&&(K=n.DEPTH_COMPONENT16),K}function w(N,E){return _(N)===!0||N.isFramebufferTexture&&N.minFilter!==Tn&&N.minFilter!==jn?Math.log2(Math.max(E.width,E.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?E.mipmaps.length:1}function P(N){let E=new WeakRef(N);i.get(N).__ref=E,p.add(E),x.register(N,E,E)}function A(N){let E=i.get(N).__ref;E!==void 0&&(p.delete(E),x.unregister(E))}function L(N){$(N.target)}function I(N){C(N.target)}function $(N){N.removeEventListener("dispose",L),A(N),G(N),N.isVideoTexture&&h.delete(N),N.isHTMLTexture&&d.delete(N)}function C(N){N.removeEventListener("dispose",I),A(N),W(N)}function B(){for(let N of p){let E=N.deref();E!==void 0&&(E.isRenderTarget===!0?C(E):$(E))}p.clear(),d.clear()}function G(N){let E=i.get(N);if(E.__webglInit===void 0)return;let K=N.source,pt=f.get(K);if(pt){let ct=pt[E.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&T(N),Object.keys(pt).length===0&&f.delete(K)}i.remove(N)}function T(N){let E=i.get(N);n.deleteTexture(E.__webglTexture);let K=N.source,pt=f.get(K);delete pt[E.__cacheKey],o.memory.textures--}function W(N){let E=i.get(N);E.__depthDisposeCallback&&E.__depthDisposeCallback();let K=N.depthTexture;if(K&&K.renderTarget===N&&$(K),N.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(E.__webglFramebuffer[ct]))for(let xt=0;xt<E.__webglFramebuffer[ct].length;xt++)n.deleteFramebuffer(E.__webglFramebuffer[ct][xt]);else n.deleteFramebuffer(E.__webglFramebuffer[ct]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[ct])}else{if(Array.isArray(E.__webglFramebuffer))for(let ct=0;ct<E.__webglFramebuffer.length;ct++)n.deleteFramebuffer(E.__webglFramebuffer[ct]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ct=0;ct<E.__webglColorRenderbuffer.length;ct++)E.__webglColorRenderbuffer[ct]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[ct]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let pt=N.textures;for(let ct=0,xt=pt.length;ct<xt;ct++){let bt=i.get(pt[ct]);bt.__webglTexture&&(n.deleteTexture(bt.__webglTexture),o.memory.textures--),i.remove(pt[ct])}i.remove(N)}let O=0;function Y(){O=0}function q(){return O}function D(N){O=N}function Z(){let N=O;return N>=s.maxTextures&&Zt("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),O+=1,N}function F(N){let E=[];return E.push(N.wrapS),E.push(N.wrapT),E.push(N.wrapR||0),E.push(N.magFilter),E.push(N.minFilter),E.push(N.anisotropy),E.push(N.internalFormat),E.push(N.format),E.push(N.type),E.push(N.generateMipmaps),E.push(N.mipmapsAutoUpdate),E.push(N.premultiplyAlpha),E.push(N.flipY),E.push(N.unpackAlignment),E.push(N.colorSpace),E.join()}function tt(N,E){let K=i.get(N);if(N.isVideoTexture&&pe(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&K.__version!==N.version){let pt=N.image;if(pt===null)Zt("WebGLRenderer: Texture marked for update but no image data found.");else if(pt.complete===!1)Zt("WebGLRenderer: Texture marked for update but image is incomplete");else{te(K,N,E);return}}else N.isExternalTexture&&(K.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,K.__webglTexture,n.TEXTURE0+E)}function et(N,E){let K=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&K.__version!==N.version){te(K,N,E);return}else N.isExternalTexture&&(K.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,K.__webglTexture,n.TEXTURE0+E)}function rt(N,E){let K=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&K.__version!==N.version){te(K,N,E);return}e.bindTexture(n.TEXTURE_3D,K.__webglTexture,n.TEXTURE0+E)}function U(N,E){let K=i.get(N);if(N.version>0&&K.__version!==N.version){Ut(K,N,E);return}e.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture,n.TEXTURE0+E)}let Q={[Kc]:n.REPEAT,[Qi]:n.CLAMP_TO_EDGE,[Jc]:n.MIRRORED_REPEAT},ut={[Tn]:n.NEAREST,[D0]:n.NEAREST_MIPMAP_NEAREST,[dl]:n.NEAREST_MIPMAP_LINEAR,[jn]:n.LINEAR,[Sh]:n.LINEAR_MIPMAP_NEAREST,[Rs]:n.LINEAR_MIPMAP_LINEAR},st={[F0]:n.NEVER,[Wf]:n.ALWAYS,[B0]:n.LESS,[Gf]:n.LEQUAL,[z0]:n.EQUAL,[Vf]:n.GEQUAL,[H0]:n.GREATER,[G0]:n.NOTEQUAL};function ft(N,E){if(E.type===ri&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===jn||E.magFilter===Sh||E.magFilter===dl||E.magFilter===Rs||E.minFilter===jn||E.minFilter===Sh||E.minFilter===dl||E.minFilter===Rs)&&Zt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(N,n.TEXTURE_WRAP_S,Q[E.wrapS]),n.texParameteri(N,n.TEXTURE_WRAP_T,Q[E.wrapT]),(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)&&n.texParameteri(N,n.TEXTURE_WRAP_R,Q[E.wrapR]),n.texParameteri(N,n.TEXTURE_MAG_FILTER,ut[E.magFilter]),n.texParameteri(N,n.TEXTURE_MIN_FILTER,ut[E.minFilter]),E.compareFunction&&(n.texParameteri(N,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(N,n.TEXTURE_COMPARE_FUNC,st[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Tn||E.minFilter!==dl&&E.minFilter!==Rs||E.type===ri&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");n.texParameterf(N,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function kt(N,E){let K=!1;N.__webglInit===void 0&&(N.__webglInit=!0,E.addEventListener("dispose",L),P(E));let pt=E.source,ct=f.get(pt);ct===void 0&&(ct={},f.set(pt,ct));let xt=F(E);if(xt!==N.__cacheKey){ct[xt]===void 0&&(ct[xt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,K=!0),ct[xt].usedTimes++;let bt=ct[N.__cacheKey];bt!==void 0&&(ct[N.__cacheKey].usedTimes--,bt.usedTimes===0&&T(E)),N.__cacheKey=xt,N.__webglTexture=ct[xt].texture}return K}function ht(N,E,K){return Math.floor(Math.floor(N/K)/E)}function $t(N,E,K,pt){let xt=N.updateRanges;if(xt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,K,pt,E.data);else{xt.sort((H,dt)=>H.start-dt.start);let bt=0;for(let H=1;H<xt.length;H++){let dt=xt[bt],nt=xt[H],Mt=dt.start+dt.count,yt=ht(nt.start,E.width,4),wt=ht(dt.start,E.width,4);nt.start<=Mt+1&&yt===wt&&ht(nt.start+nt.count-1,E.width,4)===yt?dt.count=Math.max(dt.count,nt.start+nt.count-dt.start):(++bt,xt[bt]=nt)}xt.length=bt+1;let ot=e.getParameter(n.UNPACK_ROW_LENGTH),at=e.getParameter(n.UNPACK_SKIP_PIXELS),St=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let H=0,dt=xt.length;H<dt;H++){let nt=xt[H],Mt=Math.floor(nt.start/4),yt=Math.ceil(nt.count/4),wt=Mt%E.width,Gt=Math.floor(Mt/E.width),xe=yt,vt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,wt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Gt),e.texSubImage2D(n.TEXTURE_2D,0,wt,Gt,xe,vt,K,pt,E.data)}N.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,ot),e.pixelStorei(n.UNPACK_SKIP_PIXELS,at),e.pixelStorei(n.UNPACK_SKIP_ROWS,St)}}function te(N,E,K){let pt=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(pt=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(pt=n.TEXTURE_3D);let ct=kt(N,E),xt=E.source;e.bindTexture(pt,N.__webglTexture,n.TEXTURE0+K);let bt=i.get(xt);if(xt.version!==bt.__version||ct===!0){if(e.activeTexture(n.TEXTURE0+K),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let vt=we.getPrimaries(we.workingColorSpace),Xt=E.colorSpace===Ps?null:we.getPrimaries(E.colorSpace),me=E.colorSpace===Ps||vt===Xt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,me)}e.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let at=v(E.image,!1,s.maxTextureSize);at=Ct(E,at);let St=r.convert(E.format,E.colorSpace),H=r.convert(E.type),dt=S(E.internalFormat,St,H,E.normalized,E.colorSpace,E.isVideoTexture);ft(pt,E);let nt,Mt=E.mipmaps,yt=E.isVideoTexture!==!0,wt=bt.__version===void 0||ct===!0,Gt=xt.dataReady,xe=w(E,at);if(E.isDepthTexture)dt=b(E.format===Cs,E.type),wt&&(yt?e.texStorage2D(n.TEXTURE_2D,1,dt,at.width,at.height):e.texImage2D(n.TEXTURE_2D,0,dt,at.width,at.height,0,St,H,null));else if(E.isDataTexture)if(Mt.length>0){yt&&wt&&e.texStorage2D(n.TEXTURE_2D,xe,dt,Mt[0].width,Mt[0].height);for(let vt=0,Xt=Mt.length;vt<Xt;vt++)nt=Mt[vt],yt?Gt&&e.texSubImage2D(n.TEXTURE_2D,vt,0,0,nt.width,nt.height,St,H,nt.data):e.texImage2D(n.TEXTURE_2D,vt,dt,nt.width,nt.height,0,St,H,nt.data);E.generateMipmaps=!1}else yt?(wt&&e.texStorage2D(n.TEXTURE_2D,xe,dt,at.width,at.height),Gt&&$t(E,at,St,H)):e.texImage2D(n.TEXTURE_2D,0,dt,at.width,at.height,0,St,H,at.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){yt&&wt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,xe,dt,Mt[0].width,Mt[0].height,at.depth);for(let vt=0,Xt=Mt.length;vt<Xt;vt++)if(nt=Mt[vt],E.format!==qi)if(St!==null)if(yt){if(Gt)if(E.layerUpdates.size>0){let me=tp(nt.width,nt.height,E.format,E.type);for(let Pt of E.layerUpdates){let ke=nt.data.subarray(Pt*me/nt.data.BYTES_PER_ELEMENT,(Pt+1)*me/nt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,vt,0,0,Pt,nt.width,nt.height,1,St,ke)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,vt,0,0,0,nt.width,nt.height,at.depth,St,nt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,vt,dt,nt.width,nt.height,at.depth,0,nt.data,0,0);else Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else yt?Gt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,vt,0,0,0,nt.width,nt.height,at.depth,St,H,nt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,vt,dt,nt.width,nt.height,at.depth,0,St,H,nt.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{yt&&wt&&e.texStorage2D(n.TEXTURE_2D,xe,dt,Mt[0].width,Mt[0].height);for(let vt=0,Xt=Mt.length;vt<Xt;vt++)nt=Mt[vt],E.format!==qi?St!==null?yt?Gt&&e.compressedTexSubImage2D(n.TEXTURE_2D,vt,0,0,nt.width,nt.height,St,nt.data):e.compressedTexImage2D(n.TEXTURE_2D,vt,dt,nt.width,nt.height,0,nt.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):yt?Gt&&e.texSubImage2D(n.TEXTURE_2D,vt,0,0,nt.width,nt.height,St,H,nt.data):e.texImage2D(n.TEXTURE_2D,vt,dt,nt.width,nt.height,0,St,H,nt.data)}else if(E.isDataArrayTexture)if(yt){if(wt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,xe,dt,at.width,at.height,at.depth),Gt)if(E.layerUpdates.size>0){let vt=tp(at.width,at.height,E.format,E.type);for(let Xt of E.layerUpdates){let me=at.data.subarray(Xt*vt/at.data.BYTES_PER_ELEMENT,(Xt+1)*vt/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Xt,at.width,at.height,1,St,H,me)}E.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,St,H,at.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,dt,at.width,at.height,at.depth,0,St,H,at.data);else if(E.isData3DTexture)yt?(wt&&e.texStorage3D(n.TEXTURE_3D,xe,dt,at.width,at.height,at.depth),Gt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,St,H,at.data)):e.texImage3D(n.TEXTURE_3D,0,dt,at.width,at.height,at.depth,0,St,H,at.data);else if(E.isFramebufferTexture){if(wt)if(yt)e.texStorage2D(n.TEXTURE_2D,xe,dt,at.width,at.height);else{let vt=at.width,Xt=at.height;for(let me=0;me<xe;me++)e.texImage2D(n.TEXTURE_2D,me,dt,vt,Xt,0,St,H,null),vt>>=1,Xt>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in n){let vt=n.canvas;if(vt.hasAttribute("layoutsubtree")||vt.setAttribute("layoutsubtree","true"),at.parentNode!==vt){vt.appendChild(at),d.add(E),vt.onpaint=Xt=>{let me=Xt.changedElements;for(let Pt of d)me.includes(Pt.image)&&(Pt.needsUpdate=!0)},vt.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,at);else{let me=n.RGBA,Pt=n.RGBA,ke=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,me,Pt,ke,at)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Mt.length>0){if(yt&&wt){let vt=zt(Mt[0]);e.texStorage2D(n.TEXTURE_2D,xe,dt,vt.width,vt.height)}for(let vt=0,Xt=Mt.length;vt<Xt;vt++)nt=Mt[vt],yt?Gt&&e.texSubImage2D(n.TEXTURE_2D,vt,0,0,St,H,nt):e.texImage2D(n.TEXTURE_2D,vt,dt,St,H,nt);E.generateMipmaps=!1}else if(yt){if(wt){let vt=zt(at);e.texStorage2D(n.TEXTURE_2D,xe,dt,vt.width,vt.height)}Gt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,St,H,at)}else e.texImage2D(n.TEXTURE_2D,0,dt,St,H,at);_(E)&&E.mipmapsAutoUpdate===!0&&y(pt),bt.__version=xt.version,E.onUpdate&&E.onUpdate(E)}N.__version=E.version}function Ut(N,E,K){if(E.image.length!==6)return;let pt=kt(N,E),ct=E.source;e.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+K);let xt=i.get(ct);if(ct.version!==xt.__version||pt===!0){e.activeTexture(n.TEXTURE0+K);let bt=we.getPrimaries(we.workingColorSpace),ot=E.colorSpace===Ps?null:we.getPrimaries(E.colorSpace),at=E.colorSpace===Ps||bt===ot?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let St=E.isCompressedTexture||E.image[0].isCompressedTexture,H=E.image[0]&&E.image[0].isDataTexture,dt=[];for(let Pt=0;Pt<6;Pt++)!St&&!H?dt[Pt]=v(E.image[Pt],!0,s.maxCubemapSize):dt[Pt]=H?E.image[Pt].image:E.image[Pt],dt[Pt]=Ct(E,dt[Pt]);let nt=dt[0],Mt=r.convert(E.format,E.colorSpace),yt=r.convert(E.type),wt=S(E.internalFormat,Mt,yt,E.normalized,E.colorSpace),Gt=E.isVideoTexture!==!0,xe=xt.__version===void 0||pt===!0,vt=ct.dataReady,Xt=w(E,nt);ft(n.TEXTURE_CUBE_MAP,E);let me;if(E.isDepthTexture){if(wt=b(E.format===Cs,E.type),xe)if(Gt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,wt,nt.width,nt.height);else for(let Pt=0;Pt<6;Pt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,wt,nt.width,nt.height,0,Mt,yt,null)}else if(St){Gt&&xe&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Xt,wt,nt.width,nt.height);for(let Pt=0;Pt<6;Pt++){me=dt[Pt].mipmaps;for(let ke=0;ke<me.length;ke++){let Sn=me[ke];E.format!==qi?Mt!==null?Gt?vt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ke,0,0,Sn.width,Sn.height,Mt,Sn.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ke,wt,Sn.width,Sn.height,0,Sn.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Gt?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ke,0,0,Sn.width,Sn.height,Mt,yt,Sn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ke,wt,Sn.width,Sn.height,0,Mt,yt,Sn.data)}}}else{if(me=E.mipmaps,Gt&&xe){me.length>0&&Xt++;let Pt=zt(dt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Xt,wt,Pt.width,Pt.height)}for(let Pt=0;Pt<6;Pt++)if(H){Gt?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,dt[Pt].width,dt[Pt].height,Mt,yt,dt[Pt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,wt,dt[Pt].width,dt[Pt].height,0,Mt,yt,dt[Pt].data);for(let ke=0;ke<me.length;ke++){let Ws=me[ke].image[Pt].image;Gt?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ke+1,0,0,Ws.width,Ws.height,Mt,yt,Ws.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ke+1,wt,Ws.width,Ws.height,0,Mt,yt,Ws.data)}}else{Gt?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,Mt,yt,dt[Pt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,wt,Mt,yt,dt[Pt]);for(let ke=0;ke<me.length;ke++){let Sn=me[ke];Gt?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ke+1,0,0,Mt,yt,Sn.image[Pt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ke+1,wt,Mt,yt,Sn.image[Pt])}}}_(E)&&E.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),xt.__version=ct.version,E.onUpdate&&E.onUpdate(E)}N.__version=E.version}function Kt(N,E,K,pt,ct,xt){let bt=r.convert(K.format,K.colorSpace),ot=r.convert(K.type),at=S(K.internalFormat,bt,ot,K.normalized,K.colorSpace),St=i.get(E),H=i.get(K);if(H.__renderTarget=E,!St.__hasExternalTextures){let dt=Math.max(1,E.width>>xt),nt=Math.max(1,E.height>>xt);ct===n.TEXTURE_3D||ct===n.TEXTURE_2D_ARRAY?e.texImage3D(ct,xt,at,dt,nt,E.depth,0,bt,ot,null):e.texImage2D(ct,xt,at,dt,nt,0,bt,ot,null)}e.bindFramebuffer(n.FRAMEBUFFER,N),gt(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pt,ct,H.__webglTexture,0,ge(E)):(ct===n.TEXTURE_2D||ct>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,pt,ct,H.__webglTexture,xt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function At(N,E,K){if(n.bindRenderbuffer(n.RENDERBUFFER,N),E.depthBuffer){let pt=E.depthTexture,ct=pt&&pt.isDepthTexture?pt.type:null,xt=b(E.stencilBuffer,ct),bt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;gt(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ge(E),xt,E.width,E.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,ge(E),xt,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,xt,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,bt,n.RENDERBUFFER,N)}else{let pt=E.textures;for(let ct=0;ct<pt.length;ct++){let xt=pt[ct],bt=r.convert(xt.format,xt.colorSpace),ot=r.convert(xt.type),at=S(xt.internalFormat,bt,ot,xt.normalized,xt.colorSpace);gt(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ge(E),at,E.width,E.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,ge(E),at,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,at,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Nt(N,E,K){let pt=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,N),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ct=i.get(E.depthTexture);ct.__renderTarget=E;let xt=pt?E.depthTexture.image[0]:E.depthTexture.image;(!ct.__webglTexture||xt.width!==E.width||xt.height!==E.height)&&(xt.width=E.width,xt.height=E.height,E.depthTexture.needsUpdate=!0),pt?U(E.depthTexture,0):tt(E.depthTexture,0);let bt=ct.__webglTexture,ot=ge(E),at=pt?n.TEXTURE_CUBE_MAP_POSITIVE_X+K:n.TEXTURE_2D,St=E.depthTexture.format===Cs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===Ms)gt(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,St,at,bt,0,ot):n.framebufferTexture2D(n.FRAMEBUFFER,St,at,bt,0);else if(E.depthTexture.format===Cs)gt(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,St,at,bt,0,ot):n.framebufferTexture2D(n.FRAMEBUFFER,St,at,bt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function le(N){let E=i.get(N),K=N.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==N.depthTexture){let pt=N.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),pt){let ct=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,pt.removeEventListener("dispose",ct)};pt.addEventListener("dispose",ct),E.__depthDisposeCallback=ct}E.__boundDepthTexture=pt}if(N.depthTexture&&!E.__autoAllocateDepthBuffer)if(K)for(let pt=0;pt<6;pt++)Nt(E.__webglFramebuffer[pt],N,pt);else N.texture.mipmaps.length>0?Nt(E.__webglFramebuffer[0],N,0):Nt(E.__webglFramebuffer,N,0);else if(K){E.__webglDepthbuffer=[];for(let pt=0;pt<6;pt++)if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[pt]),E.__webglDepthbuffer[pt]===void 0)E.__webglDepthbuffer[pt]=n.createRenderbuffer(),At(E.__webglDepthbuffer[pt],N,!1);else{let ct=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xt=E.__webglDepthbuffer[pt];n.bindRenderbuffer(n.RENDERBUFFER,xt),n.framebufferRenderbuffer(n.FRAMEBUFFER,ct,n.RENDERBUFFER,xt)}}else if(N.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),At(E.__webglDepthbuffer,N,!1);else{let ct=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xt=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,xt),n.framebufferRenderbuffer(n.FRAMEBUFFER,ct,n.RENDERBUFFER,xt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ce(N,E,K){let pt=i.get(N);E!==void 0&&Kt(pt.__webglFramebuffer,N,N.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),K!==void 0&&le(N)}function Yt(N){let E=N.texture,K=i.get(N),pt=i.get(E);N.addEventListener("dispose",I),P(N);let ct=N.textures,xt=N.isWebGLCubeRenderTarget===!0,bt=ct.length>1;if(bt||(pt.__webglTexture===void 0&&(pt.__webglTexture=n.createTexture()),pt.__version=E.version,o.memory.textures++),xt){K.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(E.mipmaps.length>0){K.__webglFramebuffer[ot]=[];for(let at=0;at<E.mipmaps.length;at++)K.__webglFramebuffer[ot][at]=n.createFramebuffer()}else K.__webglFramebuffer[ot]=n.createFramebuffer()}else{if(E.mipmaps.length>0){K.__webglFramebuffer=[];for(let ot=0;ot<E.mipmaps.length;ot++)K.__webglFramebuffer[ot]=n.createFramebuffer()}else K.__webglFramebuffer=n.createFramebuffer();if(bt)for(let ot=0,at=ct.length;ot<at;ot++){let St=i.get(ct[ot]);St.__webglTexture===void 0&&(St.__webglTexture=n.createTexture(),o.memory.textures++)}if(N.samples>0&&gt(N)===!1){K.__webglMultisampledFramebuffer=n.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let ot=0;ot<ct.length;ot++){let at=ct[ot];K.__webglColorRenderbuffer[ot]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,K.__webglColorRenderbuffer[ot]);let St=r.convert(at.format,at.colorSpace),H=r.convert(at.type),dt=S(at.internalFormat,St,H,at.normalized,at.colorSpace,N.isXRRenderTarget===!0),nt=ge(N);n.renderbufferStorageMultisample(n.RENDERBUFFER,nt,dt,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ot,n.RENDERBUFFER,K.__webglColorRenderbuffer[ot])}n.bindRenderbuffer(n.RENDERBUFFER,null),N.depthBuffer&&(K.__webglDepthRenderbuffer=n.createRenderbuffer(),At(K.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(xt){e.bindTexture(n.TEXTURE_CUBE_MAP,pt.__webglTexture),ft(n.TEXTURE_CUBE_MAP,E);for(let ot=0;ot<6;ot++)if(E.mipmaps.length>0)for(let at=0;at<E.mipmaps.length;at++)Kt(K.__webglFramebuffer[ot][at],N,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,at);else Kt(K.__webglFramebuffer[ot],N,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);_(E)?y(n.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(bt){for(let ot=0,at=ct.length;ot<at;ot++){let St=ct[ot],H=i.get(St),dt=n.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(dt=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(dt,H.__webglTexture),ft(dt,St),Kt(K.__webglFramebuffer,N,St,n.COLOR_ATTACHMENT0+ot,dt,0),_(St)&&y(dt)}e.unbindTexture()}else{let ot=n.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(ot=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ot,pt.__webglTexture),ft(ot,E),E.mipmaps.length>0)for(let at=0;at<E.mipmaps.length;at++)Kt(K.__webglFramebuffer[at],N,E,n.COLOR_ATTACHMENT0,ot,at);else Kt(K.__webglFramebuffer,N,E,n.COLOR_ATTACHMENT0,ot,0);_(E)?y(ot):E.mipmaps.length>0&&n.texParameteri(ot,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}N.depthBuffer&&le(N)}function V(N){let E=N.textures;for(let K=0,pt=E.length;K<pt;K++){let ct=E[K];if(_(ct)&&ct.mipmapsAutoUpdate===!0){let xt=M(N),bt=i.get(ct).__webglTexture;e.bindTexture(xt,bt),y(xt),e.unbindTexture()}}}let jt=[];function Jt(N){if(N.samples>0){if(gt(N)===!1){let E=N.textures,K=N.width,pt=N.height,ct=n.COLOR_BUFFER_BIT,xt=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,bt=i.get(N),ot=E.length>1;if(ot)for(let St=0;St<E.length;St++)e.bindFramebuffer(n.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,bt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,bt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let St=0;St<E.length;St++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ct|=n.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ct|=n.STENCIL_BUFFER_BIT)),ot){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,bt.__webglColorRenderbuffer[St]);let H=i.get(E[St]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,H,0)}n.blitFramebuffer(0,0,K,pt,0,0,K,pt,ct,n.NEAREST),c===!0&&(jt.length=0,jt.push(n.COLOR_ATTACHMENT0+St),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&jt.push(xt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,jt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ot)for(let St=0;St<E.length;St++){e.bindFramebuffer(n.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.RENDERBUFFER,bt.__webglColorRenderbuffer[St]);let H=i.get(E[St]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,bt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.TEXTURE_2D,H,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&c){let E=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function ge(N){return Math.min(s.maxSamples,N.samples)}function gt(N){let E=i.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function pe(N){let E=o.render.frame;h.get(N)!==E&&(h.set(N,E),N.update())}function Ct(N,E){let K=N.colorSpace,pt=N.format,ct=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||K!==Va&&K!==Ps&&(we.getTransfer(K)===Ne?(pt!==qi||ct!==Dn)&&Zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qt("WebGLTextures: Unsupported texture color space:",K)),E}function zt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(l.width=N.naturalWidth||N.width,l.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(l.width=N.displayWidth,l.height=N.displayHeight):(l.width=N.width,l.height=N.height),l}this.allocateTextureUnit=Z,this.resetTextureUnits=Y,this.getTextureUnits=q,this.setTextureUnits=D,this.setTexture2D=tt,this.setTexture2DArray=et,this.setTexture3D=rt,this.setTextureCube=U,this.rebindTextures=ce,this.setupRenderTarget=Yt,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=Jt,this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=Kt,this.useMultisampledRTT=gt,this.dispose=B}function hT(n,t){function e(i,s=Ps){let r,o=we.getTransfer(s);if(i===Dn)return n.UNSIGNED_BYTE;if(i===Eh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Th)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ff)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Bf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Uf)return n.BYTE;if(i===Of)return n.SHORT;if(i===Fo)return n.UNSIGNED_SHORT;if(i===wh)return n.INT;if(i===Xi)return n.UNSIGNED_INT;if(i===ri)return n.FLOAT;if(i===xi)return n.HALF_FLOAT;if(i===zf)return n.ALPHA;if(i===Hf)return n.RGB;if(i===qi)return n.RGBA;if(i===Ms)return n.DEPTH_COMPONENT;if(i===Cs)return n.DEPTH_STENCIL;if(i===Gr)return n.RED;if(i===Ah)return n.RED_INTEGER;if(i===or)return n.RG;if(i===Rh)return n.RG_INTEGER;if(i===Ch)return n.RGBA_INTEGER;if(i===fl||i===pl||i===ml||i===gl)if(o===Ne)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===fl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===pl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ml)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===gl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===fl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===pl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ml)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===gl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ph||i===Ih||i===Lh||i===Nh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ph)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ih)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Lh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Nh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Dh||i===kh||i===Uh||i===Oh||i===Fh||i===xl||i===Bh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Dh||i===kh)return o===Ne?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Uh)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Oh)return r.COMPRESSED_R11_EAC;if(i===Fh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===xl)return r.COMPRESSED_RG11_EAC;if(i===Bh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===zh||i===Hh||i===Gh||i===Vh||i===Wh||i===$h||i===Xh||i===qh||i===Yh||i===Zh||i===Kh||i===Jh||i===jh||i===Qh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===zh)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Hh)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Gh)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Vh)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Wh)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===$h)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Xh)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===qh)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Yh)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Zh)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Kh)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Jh)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===jh)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Qh)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===tu||i===eu||i===nu)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===tu)return o===Ne?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===eu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===nu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===iu||i===su||i===vl||i===ru)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===iu)return r.COMPRESSED_RED_RGTC1_EXT;if(i===su)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===vl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ru)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Hr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var uT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dT=`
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

}`,cp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new tl(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new mi({vertexShader:uT,fragmentShader:dT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new de(new ss(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hp=class extends Hi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,p=null,x=typeof XRWebGLBinding<"u",g=new cp,m={},v=e.getContextAttributes(),_=null,y=null,M=[],S=[],b=new Dt,w=null,P=null,A=new Jn;A.viewport=new Ve;let L=new Jn;L.viewport=new Ve;let I=[A,L],$=new yh,C=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let tt=M[F];return tt===void 0&&(tt=new Po,M[F]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(F){let tt=M[F];return tt===void 0&&(tt=new Po,M[F]=tt),tt.getGripSpace()},this.getHand=function(F){let tt=M[F];return tt===void 0&&(tt=new Po,M[F]=tt),tt.getHandSpace()};function G(F){let tt=S.indexOf(F.inputSource);if(tt===-1)return;let et=M[tt];et!==void 0&&(et.update(F.inputSource,F.frame,l||o),et.dispatchEvent({type:F.type,data:F.inputSource}))}function T(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",T),s.removeEventListener("inputsourceschange",W);for(let F=0;F<M.length;F++){let tt=S[F];tt!==null&&(S[F]=null,M[F].disconnect(tt))}C=null,B=null,g.reset();for(let F in m)delete m[F];if(t.setRenderTarget(_),f=null,u=null,d=null,s=null,y=null,Z.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(b.width,b.height,!1),P!==null){let F=P.camera;F.fov=P.fov,F.zoom=P.zoom,F.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(F){r=F,i.isPresenting===!0&&Zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){a=F,i.isPresenting===!0&&Zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(F){l=F},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(F){if(s=F,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",T),s.addEventListener("inputsourceschange",W),v.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(b),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let et=null,rt=null,U=null;v.depth&&(U=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=v.stencil?Cs:Ms,rt=v.stencil?Hr:Xi);let Q={colorFormat:e.RGBA8,depthFormat:U,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Q),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new ti(u.textureWidth,u.textureHeight,{format:qi,type:Dn,depthTexture:new Vi(u.textureWidth,u.textureHeight,rt,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let et={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,et),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new ti(f.framebufferWidth,f.framebufferHeight,{format:qi,type:Dn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Z.setContext(s),Z.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function W(F){for(let tt=0;tt<F.removed.length;tt++){let et=F.removed[tt],rt=S.indexOf(et);rt>=0&&(S[rt]=null,M[rt].disconnect(et))}for(let tt=0;tt<F.added.length;tt++){let et=F.added[tt],rt=S.indexOf(et);if(rt===-1){for(let Q=0;Q<M.length;Q++)if(Q>=S.length){S.push(et),rt=Q;break}else if(S[Q]===null){S[Q]=et,rt=Q;break}if(rt===-1)break}let U=M[rt];U&&U.connect(et)}}function O(F,tt){tt===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices(tt.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(s===null)return;let tt=F.near,et=F.far;g.texture!==null&&(g.depthNear>0&&(tt=g.depthNear),g.depthFar>0&&(et=g.depthFar)),$.near=L.near=A.near=tt,$.far=L.far=A.far=et,(C!==$.near||B!==$.far)&&(s.updateRenderState({depthNear:$.near,depthFar:$.far}),C=$.near,B=$.far),$.layers.mask=F.layers.mask|6,A.layers.mask=$.layers.mask&-5,L.layers.mask=$.layers.mask&-3;let rt=F.parent,U=$.cameras;O($,rt);for(let Q=0;Q<U.length;Q++)O(U[Q],rt);$.projectionMatrix.copy(A.projectionMatrix),$.projectionMatrixInverse.copy(A.projectionMatrixInverse),P===null&&F.isPerspectiveCamera&&(P={camera:F,fov:F.fov,zoom:F.zoom}),Y(F,$,rt)};function Y(F,tt,et){et===null?F.matrix.copy(tt.matrixWorld):(F.matrix.copy(et.matrixWorld),F.matrix.invert(),F.matrix.multiply(tt.matrixWorld)),F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(!0),F.projectionMatrix.copy(tt.projectionMatrix),F.projectionMatrixInverse.copy(tt.projectionMatrixInverse),F.isPerspectiveCamera&&(F.fov=Ao*2*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1)}this.getCamera=function(){return $},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(F){c=F,u!==null&&(u.fixedFoveation=F),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=F)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh($)},this.getCameraTexture=function(F){return m[F]};let q=null;function D(F,tt){if(h=tt.getViewerPose(l||o),p=tt,h!==null){let et=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let rt=!1;et.length!==$.cameras.length&&($.cameras.length=0,rt=!0);for(let st=0;st<et.length;st++){let ft=et[st],kt=null;if(f!==null)kt=f.getViewport(ft);else{let $t=d.getViewSubImage(u,ft);kt=$t.viewport,st===0&&(t.setRenderTargetTextures(y,$t.colorTexture,$t.depthStencilTexture),t.setRenderTarget(y))}let ht=I[st];ht===void 0&&(ht=new Jn,ht.layers.enable(st),ht.viewport=new Ve,I[st]=ht),ht.matrix.fromArray(ft.transform.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.projectionMatrix.fromArray(ft.projectionMatrix),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert(),ht.viewport.set(kt.x,kt.y,kt.width,kt.height),st===0&&($.matrix.copy(ht.matrix),$.matrix.decompose($.position,$.quaternion,$.scale)),rt===!0&&$.cameras.push(ht)}let U=s.enabledFeatures;if(U&&U.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=i.getBinding();let st=d.getDepthInformation(et[0]);st&&st.isValid&&st.texture&&g.init(st,s.renderState)}if(U&&U.includes("camera-access")&&x){t.state.unbindTexture(),d=i.getBinding();for(let st=0;st<et.length;st++){let ft=et[st].camera;if(ft){let kt=m[ft];kt||(kt=new tl,m[ft]=kt);let ht=d.getCameraImage(ft);kt.sourceTexture=ht}}}}for(let et=0;et<M.length;et++){let rt=S[et],U=M[et];rt!==null&&U!==void 0&&U.update(rt,tt,l||o)}q&&q(F,tt),tt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:tt}),p=null}let Z=new Ex;Z.setAnimationLoop(D),this.setAnimationLoop=function(F){q=F},this.dispose=function(){}}},fT=new ae,kx=new ee;kx.set(-1,0,0,0,1,0,0,0,1);function pT(n,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Jf(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,v,_,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&f(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,v,_):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===ei&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===ei&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=t.get(m),_=v.envMap,y=v.envMapRotation;_&&(g.envMap.value=_,g.envMapRotation.value.setFromMatrix4(fT.makeRotationFromEuler(y)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(kx),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,v,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=_*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,v){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ei&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let v=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function mT(n,t,e,i){let s={},r={};function o(v,_){let y=_.program;i.uniformBlockBinding(v,y,s[v.id])}function a(v,_){let y=s[v.id];y===void 0&&(p(v),y=c(v),s[v.id]=y,v.addEventListener("dispose",g));let M=_.program;i.updateUBOMapping(v,M);let S=t.render.frame;r[v.id]!==S&&(l(v),r[v.id]=S)}function c(v){let _=n.createBuffer(),y=v.__size,M=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,y,M),n.bindBuffer(n.UNIFORM_BUFFER,null),_}function l(v){let _=s[v.id],y=v.uniforms,M=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let S=0,b=y.length;S<b;S++){let w=y[S];if(Array.isArray(w))for(let P=0,A=w.length;P<A;P++)h(w[P],S,P,M);else h(w,S,0,M)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,_,y,M){if(u(v,_,y,M)===!0){let S=v.__offset,b=v.value;if(Array.isArray(b)){let w=0;for(let P=0;P<b.length;P++){let A=b[P],L=x(A,!0);d(A,v.__data,w),w+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(b,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,v.__data)}}function d(v,_,y){typeof v=="number"||typeof v=="boolean"?_[y]=v:v.isMatrix3?(_[y]=v.elements[0],_[y+1]=v.elements[1],_[y+2]=v.elements[2],_[y+3]=0,_[y+4]=v.elements[3],_[y+5]=v.elements[4],_[y+6]=v.elements[5],_[y+7]=0,_[y+8]=v.elements[6],_[y+9]=v.elements[7],_[y+10]=v.elements[8],_[y+11]=0):ArrayBuffer.isView(v)?_.set(v.subarray(0,_.length-y),y):v.toArray(_,y)}function u(v,_,y,M){let S=v.value,b=_+"_"+y;if(Array.isArray(S)){M[b]===void 0&&(M[b]=[]);let w=M[b],P=!1;for(let A=0;A<S.length;A++)f(S[A],w,A)===!0&&(P=!0);return P}return f(S,M,b)}function f(v,_,y){if(_[y]===void 0)return typeof v=="number"||typeof v=="boolean"?_[y]=v:ArrayBuffer.isView(v)?_[y]=v.slice():_[y]=v.clone(),!0;{let M=_[y];if(typeof v=="number"||typeof v=="boolean"){if(M!==v)return _[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(M.equals(v)===!1)return M.copy(v),!0}}return!1}function p(v){let _=v.uniforms,y=0,M=16;for(let b=0,w=_.length;b<w;b++){let P=Array.isArray(_[b])?_[b]:[_[b]];for(let A=0,L=P.length;A<L;A++){let I=P[A],$=Array.isArray(I.value)?I.value:[I.value],C=Array.isArray(_[b])||Array.isArray(I.value),B=y;for(let T=0,W=$.length;T<W;T++){let O=$[T],Y=x(O,C),q=y%M,D=q%Y.boundary,Z=q+D;y+=D,Z!==0&&M-Z<Y.storage&&(y+=M-Z),T===0&&(B=y),y+=Y.storage}let G=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new G((y-B)/Float32Array.BYTES_PER_ELEMENT),I.__offset=B}}let S=y%M;return S>0&&(y+=M-S),v.__size=y,v.__cache={},this}function x(v,_){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?Zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):Zt("WebGLRenderer: Unsupported uniform value type.",v),_===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(v){let _=v.target;_.removeEventListener("dispose",g),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:m}}var gT=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ls=null;function xT(){return ls===null&&(ls=new Ka(gT,16,16,or,xi),ls.name="DFG_LUT",ls.minFilter=jn,ls.magFilter=jn,ls.wrapS=Qi,ls.wrapT=Qi,ls.generateMipmaps=!1,ls.needsUpdate=!0),ls}var cu=class{constructor(t={}){let{canvas:e=W0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Dn}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let x=f,g=new Set([Ch,Rh,Ah]),m=new Set([Dn,Xi,Fo,Hr,Eh,Th]),v=new Uint32Array(4),_=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},M=null,S=null,b=[],w=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=os,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,L=!1,I=null,$=null,C=null,B=null;this._outputColorSpace=In;let G=0,T=0,W=null,O=-1,Y=null,q=new Ve,D=new Ve,Z=null,F=new Rt(0),tt=0,et=e.width,rt=e.height,U=1,Q=null,ut=null,st=new Ve(0,0,et,rt),ft=new Ve(0,0,et,rt),kt=!1,ht=new tr,$t=new nh,te=!1,Ut=!1,Kt=new ae,At=new z,Nt=new Ve,le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ce=!1;function Yt(){return W===null?U:1}let V=i;function jt(R,X){return e.getContext(R,X)}let Jt,ge,gt,pe,Ct,zt,N,E,K,pt,ct,xt,bt,ot,at,St,H,dt,nt,Mt,yt,wt,Gt;try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Xt,!1),e.addEventListener("webglcontextrestored",me,!1),e.addEventListener("webglcontextcreationerror",Pt,!1),V===null){let X="webgl2";if(V=jt(X,R),V===null)throw jt(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}xe()}catch(R){throw e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",me,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),Qt("WebGLRenderer: "+R.message),R}function xe(){Jt=new Rw(V),Jt.init(),yt=new hT(V,Jt),ge=new xw(V,Jt,t,yt),gt=new lT(V,Jt),ge.reversedDepthBuffer&&u&&gt.buffers.depth.setReversed(!0),$=V.createFramebuffer(),C=V.createFramebuffer(),B=V.createFramebuffer(),pe=new Iw(V),Ct=new YE,zt=new cT(V,Jt,gt,Ct,ge,yt,pe),N=new Aw(A),E=new Nb(V),wt=new mw(V,E),K=new Cw(V,E,pe,wt),pt=new Nw(V,K,E,wt,pe),dt=new Lw(V,ge,zt),at=new vw(Ct),ct=new qE(A,N,Jt,ge,wt,at),xt=new pT(A,Ct),bt=new KE,ot=new nT(Jt),H=new pw(A,N,gt,pt,p,c),St=new aT(A,pt,ge),Gt=new mT(V,pe,ge,gt),nt=new gw(V,Jt,pe),Mt=new Pw(V,Jt,pe),pe.programs=ct.programs,A.capabilities=ge,A.extensions=Jt,A.properties=Ct,A.renderLists=bt,A.shadowMap=St,A.state=gt,A.info=pe}x!==Dn&&(P=new kw(x,e.width,e.height,a,s,r));let vt=new hp(A,V);this.xr=vt,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let R=Jt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Jt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(R){R!==void 0&&(U=R,this.setSize(et,rt,!1))},this.getSize=function(R){return R.set(et,rt)},this.setSize=function(R,X,it=!0){if(vt.isPresenting){Zt("WebGLRenderer: Can't change size while VR device is presenting.");return}et=R,rt=X,e.width=Math.floor(R*U),e.height=Math.floor(X*U),it===!0&&(e.style.width=R+"px",e.style.height=X+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,R,X)},this.getDrawingBufferSize=function(R){return R.set(et*U,rt*U).floor()},this.setDrawingBufferSize=function(R,X,it){et=R,rt=X,U=it,e.width=Math.floor(R*it),e.height=Math.floor(X*it),this.setViewport(0,0,R,X)},this.setEffects=function(R){if(x===Dn){Qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let X=0;X<R.length;X++)if(R[X].isOutputPass===!0){Zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(q)},this.getViewport=function(R){return R.copy(st)},this.setViewport=function(R,X,it,J){R.isVector4?st.set(R.x,R.y,R.z,R.w):st.set(R,X,it,J),gt.viewport(q.copy(st).multiplyScalar(Yt()).round())},this.getScissor=function(R){return R.copy(ft)},this.setScissor=function(R,X,it,J){R.isVector4?ft.set(R.x,R.y,R.z,R.w):ft.set(R,X,it,J),gt.scissor(D.copy(ft).multiplyScalar(Yt()).round())},this.getScissorTest=function(){return kt},this.setScissorTest=function(R){gt.setScissorTest(kt=R)},this.setOpaqueSort=function(R){Q=R},this.setTransparentSort=function(R){ut=R},this.getClearColor=function(R){return R.copy(H.getClearColor())},this.setClearColor=function(){H.setClearColor(...arguments)},this.getClearAlpha=function(){return H.getClearAlpha()},this.setClearAlpha=function(){H.setClearAlpha(...arguments)},this.clear=function(R=!0,X=!0,it=!0){let J=0;if(R){let j=!1;if(W!==null){let Tt=W.texture.format;j=g.has(Tt)}if(j){let Tt=W.texture.type,Ot=m.has(Tt),Et=H.getClearColor(),Lt=H.getClearAlpha(),Ht=Et.r,oe=Et.g,Me=Et.b;Ot?(v[0]=Ht,v[1]=oe,v[2]=Me,v[3]=Lt,V.clearBufferuiv(V.COLOR,0,v)):(_[0]=Ht,_[1]=oe,_[2]=Me,_[3]=Lt,V.clearBufferiv(V.COLOR,0,_))}else J|=V.COLOR_BUFFER_BIT}X&&(J|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),it&&(J|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&V.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),I=R},this.dispose=function(){e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",me,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),H.dispose(),bt.dispose(),ot.dispose(),zt.dispose(),Ct.dispose(),N.dispose(),pt.dispose(),K.dispose(),wt.dispose(),Gt.dispose(),ct.dispose(),vt.dispose(),vt.removeEventListener("sessionstart",yg),vt.removeEventListener("sessionend",bg),Ar.stop()};function Xt(R){R.preventDefault(),qf("WebGLRenderer: Context Lost."),L=!0}function me(){qf("WebGLRenderer: Context Restored."),L=!1;let R=pe.autoReset,X=St.enabled,it=St.autoUpdate,J=St.needsUpdate,j=St.type;xe(),pe.autoReset=R,St.enabled=X,St.autoUpdate=it,St.needsUpdate=J,St.type=j}function Pt(R){Qt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ke(R){let X=R.target;X.removeEventListener("dispose",ke),Sn(X)}function Sn(R){Ws(R),Ct.remove(R)}function Ws(R){let X=Ct.get(R).programs;X!==void 0&&(X.forEach(function(it){ct.releaseProgram(it)}),R.isShaderMaterial&&ct.releaseShaderCache(R))}this.renderBufferDirect=function(R,X,it,J,j,Tt){X===null&&(X=le);let Ot=j.isMesh&&j.matrixWorld.determinantAffine()<0,Et=h1(R,X,it,J,j);gt.setMaterial(J,Ot);let Lt=it.index,Ht=1;if(J.wireframe===!0){if(Lt=K.getWireframeAttribute(it),Lt===void 0)return;Ht=2}let oe=it.drawRange,Me=it.attributes.position,Ft=oe.start*Ht,Se=(oe.start+oe.count)*Ht;Tt!==null&&(Ft=Math.max(Ft,Tt.start*Ht),Se=Math.min(Se,(Tt.start+Tt.count)*Ht)),Lt!==null?(Ft=Math.max(Ft,0),Se=Math.min(Se,Lt.count)):Me!=null&&(Ft=Math.max(Ft,0),Se=Math.min(Se,Me.count));let un=Se-Ft;if(un<0||un===1/0)return;wt.setup(j,J,Et,it,Lt);let Ge,ze=nt;if(Lt!==null&&(Ge=E.get(Lt),ze=Mt,ze.setIndex(Ge)),j.isMesh)J.wireframe===!0?(gt.setLineWidth(J.wireframeLinewidth*Yt()),ze.setMode(V.LINES)):ze.setMode(V.TRIANGLES);else if(j.isLine){let zn=J.linewidth;zn===void 0&&(zn=1),gt.setLineWidth(zn*Yt()),j.isLineSegments?ze.setMode(V.LINES):j.isLineLoop?ze.setMode(V.LINE_LOOP):ze.setMode(V.LINE_STRIP)}else j.isPoints?ze.setMode(V.POINTS):j.isSprite&&ze.setMode(V.TRIANGLES);if(j.isBatchedMesh)if(Jt.get("WEBGL_multi_draw"))ze.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let zn=j._multiDrawStarts,Bt=j._multiDrawCounts,Kn=j._multiDrawCount,Pe=Lt?E.get(Lt).bytesPerElement:1,Rr=Ct.get(J).currentProgram.getUniforms();for(let Hn=0;Hn<Kn;Hn++)Rr.setValue(V,"_gl_DrawID",Hn),ze.render(zn[Hn]/Pe,Bt[Hn])}else if(j.isInstancedMesh)ze.renderInstances(Ft,un,j.count);else if(it.isInstancedBufferGeometry){let zn=it._maxInstanceCount!==void 0?it._maxInstanceCount:1/0,Bt=Math.min(it.instanceCount,zn);ze.renderInstances(Ft,un,Bt)}else ze.render(Ft,un)};function _g(R,X,it,J){I!==null&&R.isNodeMaterial&&I.setObject(J,R),te===!0&&at.setState(R,it,!1),R.transparent===!0&&R.side===rs&&R.forceSinglePass===!1?(R.side=ei,R.needsUpdate=!0,Pa(R,X,J),R.side=rr,R.needsUpdate=!0,Pa(R,X,J),R.side=rs):Pa(R,X,J)}this.compile=function(R,X,it=null){it===null&&(it=R),I!==null&&I.renderStart(R,X,it),S=ot.get(it),S.init(X),w.push(S),it.traverseVisible(function(j){j.isLight&&j.layers.test(X.layers)&&(S.pushLight(j),j.castShadow&&S.pushShadow(j))}),R!==it&&R.traverseVisible(function(j){j.isLight&&j.layers.test(X.layers)&&(S.pushLight(j),j.castShadow&&S.pushShadow(j))}),S.setupLights(),I!==null&&I.updateLights(S.state.lightsArray),Ut=this.localClippingEnabled,te=at.init(this.clippingPlanes,Ut),te===!0&&at.setGlobalState(this.clippingPlanes,X),I!==null&&St.render(S.state.shadowsArray,it,X);let J=new Set;return R.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let Tt=j.material;if(Tt)if(Array.isArray(Tt))for(let Ot=0;Ot<Tt.length;Ot++){let Et=Tt[Ot];_g(Et,it,X,j),J.add(Et)}else _g(Tt,it,X,j),J.add(Tt)}),S=w.pop(),I!==null&&I.renderEnd(),J},this.compileAsync=function(R,X,it=null){let J=this.compile(R,X,it);return new Promise(j=>{function Tt(){if(J.forEach(function(Ot){let Lt=Ct.get(Ot).currentProgram;(Lt===void 0||Lt.isReady())&&J.delete(Ot)}),J.size===0){j(R);return}setTimeout(Tt,10)}Jt.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let Hd=null;function l1(R){Hd&&Hd(R)}function yg(){Ar.stop()}function bg(){Ar.start()}let Ar=new Ex;Ar.setAnimationLoop(l1),typeof self<"u"&&Ar.setContext(self),this.setAnimationLoop=function(R){Hd=R,vt.setAnimationLoop(R),R===null?Ar.stop():Ar.start()},vt.addEventListener("sessionstart",yg),vt.addEventListener("sessionend",bg),this.render=function(R,X){if(X!==void 0&&X.isCamera!==!0){Qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;I!==null&&I.renderStart(R,X);let it=vt.enabled===!0&&vt.isPresenting===!0,J=P!==null&&(W===null||it)&&P.begin(A,W);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),vt.enabled===!0&&vt.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(vt.cameraAutoUpdate===!0&&vt.updateCamera(X),X=vt.getCamera()),R.isScene===!0&&R.onBeforeRender(A,R,X,W),S=ot.get(R,w.length),S.init(X),S.state.textureUnits=zt.getTextureUnits(),w.push(S),Kt.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?$t.setFromArrayCamera(X):ht.setFromProjectionMatrix(Kt,Ai,X.reversedDepth),Ut=this.localClippingEnabled,te=at.init(this.clippingPlanes,Ut),M=bt.get(R,b.length),M.init(),b.push(M),this.info.render.frame++,vt.enabled===!0&&vt.isPresenting===!0){let Ot=A.xr.getDepthSensingMesh();Ot!==null&&Gd(Ot,X,-1/0,A.sortObjects)}Gd(R,X,0,A.sortObjects),M.finish(),I!==null&&I.updateLights(S.state.lightsArray),A.sortObjects===!0&&M.sort(Q,ut),ce=vt.enabled===!1||vt.isPresenting===!1||vt.hasDepthSensing()===!1,ce&&H.addToRenderList(M,R),this.info.autoReset===!0&&this.info.reset(),te===!0&&at.beginShadows();let j=S.state.shadowsArray;if(St.render(j,R,X),te===!0&&at.endShadows(),(J&&P.hasRenderPass())===!1){let Ot=M.opaque,Et=M.transmissive;if(S.setupLights(),X.isArrayCamera){let Lt=X.cameras;if(Et.length>0)for(let Ht=0,oe=Lt.length;Ht<oe;Ht++){let Me=Lt[Ht];Sg(Ot,Et,R,Me)}ce&&H.render(R);for(let Ht=0,oe=Lt.length;Ht<oe;Ht++){let Me=Lt[Ht];Mg(M,R,Me,Me.viewport)}}else Et.length>0&&Sg(Ot,Et,R,X),ce&&H.render(R),Mg(M,R,X)}W!==null&&T===0&&(zt.updateMultisampleRenderTarget(W),zt.updateRenderTargetMipmap(W)),J&&P.end(A),R.isScene===!0&&R.onAfterRender(A,R,X),wt.resetDefaultState(),O=-1,Y=null,w.pop(),w.length>0?(S=w[w.length-1],zt.setTextureUnits(S.state.textureUnits),te===!0&&at.setGlobalState(A.clippingPlanes,S.state.camera)):S=null,b.pop(),b.length>0?M=b[b.length-1]:M=null,I!==null&&I.renderEnd()};function Gd(R,X,it,J){if(R.visible===!1)return;if(R.layers.test(X.layers)){if(R.isGroup)it=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(X);else if(R.isLight)S.pushLight(R),R.castShadow&&S.pushShadow(R);else if(R.isSprite){let Ot=X.isArrayCamera?$t:ht;if(!R.frustumCulled||R.intersectsFrustum(Ot)){J&&Nt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Kt);let Et=pt.update(R),Lt=R.material;Lt.visible&&M.push(R,Et,Lt,it,Nt.z,null,X)}}else if(R.isMesh||R.isLine||R.isPoints){let Ot=X.isArrayCamera?$t:ht;if(!R.frustumCulled||R.intersectsFrustum(Ot)){let Et=pt.update(R),Lt=R.material;if(J&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Nt.copy(R.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),Nt.copy(Et.boundingSphere.center)),Nt.applyMatrix4(R.matrixWorld).applyMatrix4(Kt)),Array.isArray(Lt)){let Ht=Et.groups;for(let oe=0,Me=Ht.length;oe<Me;oe++){let Ft=Ht[oe],Se=Lt[Ft.materialIndex];Se&&Se.visible&&M.push(R,Et,Se,it,Nt.z,Ft,X)}}else Lt.visible&&M.push(R,Et,Lt,it,Nt.z,null,X)}}}let Tt=R.children;for(let Ot=0,Et=Tt.length;Ot<Et;Ot++)Gd(Tt[Ot],X,it,J)}function Mg(R,X,it,J){let{opaque:j,transmissive:Tt,transparent:Ot}=R;S.setupLightsView(it),te===!0&&at.setGlobalState(A.clippingPlanes,it),J&&gt.viewport(q.copy(J)),j.length>0&&pc(j,X,it),Tt.length>0&&pc(Tt,X,it),Ot.length>0&&pc(Ot,X,it),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function Sg(R,X,it,J){if((it.isScene===!0?it.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[J.id]===void 0){let Ft=Jt.has("EXT_color_buffer_half_float")||Jt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[J.id]=new ti(1,1,{generateMipmaps:!0,type:Ft?xi:Dn,minFilter:Rs,samples:Math.max(4,ge.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:we.workingColorSpace})}let Tt=S.state.transmissionRenderTarget[J.id],Ot=J.viewport||q;Tt.setSize(Ot.z*A.transmissionResolutionScale,Ot.w*A.transmissionResolutionScale);let Et=A.getRenderTarget(),Lt=A.getActiveCubeFace(),Ht=A.getActiveMipmapLevel();A.setRenderTarget(Tt),A.getClearColor(F),tt=A.getClearAlpha(),tt<1&&A.setClearColor(16777215,.5),A.clear(),ce&&H.render(it);let oe=A.toneMapping;A.toneMapping=os;let Me=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),S.setupLightsView(J),te===!0&&at.setGlobalState(A.clippingPlanes,J),pc(R,it,J),zt.updateMultisampleRenderTarget(Tt),zt.updateRenderTargetMipmap(Tt),Jt.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let Se=0,un=X.length;Se<un;Se++){let Ge=X[Se],{object:ze,geometry:zn,material:Bt,group:Kn}=Ge;if(Bt.side===rs&&ze.layers.test(J.layers)){let Pe=Bt.side;Bt.side=ei,Bt.needsUpdate=!0,wg(ze,it,J,zn,Bt,Kn),Bt.side=Pe,Bt.needsUpdate=!0,Ft=!0}}Ft===!0&&(zt.updateMultisampleRenderTarget(Tt),zt.updateRenderTargetMipmap(Tt))}A.setRenderTarget(Et,Lt,Ht),A.setClearColor(F,tt),Me!==void 0&&(J.viewport=Me),A.toneMapping=oe}function pc(R,X,it){let J=X.isScene===!0?X.overrideMaterial:null;for(let j=0,Tt=R.length;j<Tt;j++){let Ot=R[j],{object:Et,geometry:Lt,group:Ht}=Ot,oe=Ot.material;oe.allowOverride===!0&&J!==null&&(oe=J),Et.layers.test(it.layers)&&wg(Et,X,it,Lt,oe,Ht)}}function wg(R,X,it,J,j,Tt){I!==null&&j.isNodeMaterial&&I.setObject(R,j),R.onBeforeRender(A,X,it,J,j,Tt),R.modelViewMatrix.multiplyMatrices(it.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),j.onBeforeRender(A,X,it,J,R,Tt),j.transparent===!0&&j.side===rs&&j.forceSinglePass===!1?(j.side=ei,j.needsUpdate=!0,A.renderBufferDirect(it,X,J,j,R,Tt),j.side=rr,j.needsUpdate=!0,A.renderBufferDirect(it,X,J,j,R,Tt),j.side=rs):A.renderBufferDirect(it,X,J,j,R,Tt),R.onAfterRender(A,X,it,J,j,Tt)}function Eg(R){let X=0;for(let it of R)it.texture!==null&&X++;return X}function Pa(R,X,it){X.isScene!==!0&&(X=le);let J=Ct.get(R),j=S.state.lights,Tt=S.state.shadowsArray,Ot=j.state.version,Et=ct.getParameters(R,j.state,Tt,X,it,S.state.lightProbeGridArray),Lt=ct.getProgramCacheKey(Et),Ht=J.programs;J.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?X.environment:null,J.fog=X.fog;let oe=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;J.envMap=N.get(R.envMap||J.environment,oe),J.envMapRotation=J.environment!==null&&R.envMap===null?X.environmentRotation:R.envMapRotation,Ht===void 0&&(R.addEventListener("dispose",ke),Ht=new Map,J.programs=Ht,J.programVariants=new Map);let Me=Ht.get(Lt);if(Me!==void 0){if(J.currentProgram===Me&&J.lightsStateVersion===Ot)return Ag(R,Et),Me}else Et.uniforms=ct.getUniforms(R),I!==null&&R.isNodeMaterial&&I.build(R,it,Et),R.onBeforeCompile(Et,A),Me=ct.acquireProgram(Et,Lt),Ht.set(Lt,Me),J.uniforms=Et.uniforms;let Ft=J.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ft.clippingPlanes=at.uniform),Ag(R,Et),J.needsLights=d1(R),J.lightsStateVersion=Ot,J.needsLights&&(Ft.ambientLightColor.value=j.state.ambient,Ft.lightProbe.value=j.state.probe,Ft.sunLights.value=j.state.sun,Ft.sunLightShadows.value=j.state.sunShadow,Ft.directionalLights.value=j.state.directional,Ft.directionalLightShadows.value=j.state.directionalShadow,Ft.spotLights.value=j.state.spot,Ft.spotLightShadows.value=j.state.spotShadow,Ft.rectAreaLights.value=j.state.rectArea,Ft.ltc_1.value=j.state.rectAreaLTC1,Ft.ltc_2.value=j.state.rectAreaLTC2,Ft.pointLights.value=j.state.point,Ft.pointLightShadows.value=j.state.pointShadow,Ft.hemisphereLights.value=j.state.hemi,Ft.sunShadowMatrix.value=j.state.sunShadowMatrix,Ft.sunShadowCascade.value=j.state.sunShadowCascade,Ft.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Ft.spotLightMatrix.value=j.state.spotLightMatrix,Ft.spotLightMap.value=j.state.spotLightMap,Ft.pointShadowMatrix.value=j.state.pointShadowMatrix),J.numLightProbeGrids=Eg(S.state.lightProbeGridArray),J.currentProgram=Me,J.uniformsList=null,Me}function c1(R,X,it,J,j){let Tt=Ct.get(R),Ot=Tt.currentProgram.id+","+J+","+j,Et=Tt.programVariants.get(Ot);return Et===void 0?(Et=Pa(R,X,it),Tt.programVariants.set(Ot,Et)):(Tt.currentProgram=Et,Tt.uniformsList=null,Tt.outputColorSpace=J,Tt.toneMapping=j),Et}function Tg(R){if(R.uniformsList===null){let X=R.currentProgram.getUniforms();R.uniformsList=zo.seqWithValue(X.seq,R.uniforms)}return R.uniformsList}function Ag(R,X){let it=Ct.get(R);it.outputColorSpace=X.outputColorSpace,it.batching=X.batching,it.batchingColor=X.batchingColor,it.instancing=X.instancing,it.instancingColor=X.instancingColor,it.instancingMorph=X.instancingMorph,it.skinning=X.skinning,it.morphTargets=X.morphTargets,it.morphNormals=X.morphNormals,it.morphColors=X.morphColors,it.morphTargetsCount=X.morphTargetsCount,it.numClippingPlanes=X.numClippingPlanes,it.numIntersection=X.numClipIntersection,it.vertexAlphas=X.vertexAlphas,it.vertexTangents=X.vertexTangents,it.toneMapping=X.toneMapping}function h1(R,X,it,J,j){X.isScene!==!0&&(X=le),zt.resetTextureUnits();let Tt=X.fog,Ot=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?X.environment:null,Et=W===null?A.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:we.workingColorSpace,Lt=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,Ht=N.get(J.envMap||Ot,Lt),oe=J.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,Me=!!it.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Ft=!!it.morphAttributes.position,Se=!!it.morphAttributes.normal,un=!!it.morphAttributes.color,Ge=os;J.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Ge=A.toneMapping);let ze=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,zn=ze!==void 0?ze.length:0,Bt=Ct.get(J),Kn=S.state.lights;if(te===!0&&(Ut===!0||R!==Y)){let je=R===Y&&J.id===O;at.setState(J,R,je)}let Pe=!1,Rr=!1;J.version===Bt.__version?Bt.needsLights&&Bt.lightsStateVersion!==Kn.state.version||j.isBatchedMesh&&Bt.batching===!1||!j.isBatchedMesh&&Bt.batching===!0||j.isBatchedMesh&&Bt.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&Bt.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&Bt.instancing===!1||!j.isInstancedMesh&&Bt.instancing===!0||j.isSkinnedMesh&&Bt.skinning===!1||!j.isSkinnedMesh&&Bt.skinning===!0||j.isInstancedMesh&&Bt.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Bt.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Bt.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Bt.instancingMorph===!1&&j.morphTexture!==null||Bt.envMap!==Ht||J.fog===!0&&Bt.fog!==Tt||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==at.numPlanes||Bt.numIntersection!==at.numIntersection)||Bt.vertexAlphas!==oe||Bt.vertexTangents!==Me||Bt.morphTargets!==Ft||Bt.morphNormals!==Se||Bt.morphColors!==un||Bt.morphTargetsCount!==zn||Bt.numLightProbeGrids!==Eg(S.state.lightProbeGridArray)?Pe=!0:(Bt.outputColorSpace!==Et||Bt.toneMapping!==Ge)&&(Rr=!0):(Pe=!0,Bt.__version=J.version);let Hn=Bt.currentProgram;(Pe===!0||Rr===!0)&&(Hn=Rr===!0?c1(J,X,j,Et,Ge):Pa(J,X,j),I&&J.isNodeMaterial&&I.onUpdateProgram(J,Hn,Bt));let mc=!1,$s=!1,Cr=!1,Re=Hn.getUniforms(),Pn=Bt.uniforms;if(gt.useProgram(Hn.program)&&(mc=!0,$s=!0,Cr=!0),J.id!==O&&(O=J.id,$s=!0),mc||Y!==R){gt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Re.setValue(V,"projectionMatrix",R.projectionMatrix),Re.setValue(V,"viewMatrix",R.matrixWorldInverse);let wn=Re.map.cameraPosition;wn!==void 0&&wn.setValue(V,At.setFromMatrixPosition(R.matrixWorld)),ge.logarithmicDepthBuffer&&Re.setValue(V,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Re.setValue(V,"isOrthographic",R.isOrthographicCamera===!0),Y!==R&&(Y=R,$s=!0,Cr=!0)}if(Bt.needsLights&&(Kn.state.sunShadowMap.length>0&&Re.setValue(V,"sunShadowMap",Kn.state.sunShadowMap,zt),Kn.state.directionalShadowMap.length>0&&Re.setValue(V,"directionalShadowMap",Kn.state.directionalShadowMap,zt),Kn.state.spotShadowMap.length>0&&Re.setValue(V,"spotShadowMap",Kn.state.spotShadowMap,zt),Kn.state.pointShadowMap.length>0&&Re.setValue(V,"pointShadowMap",Kn.state.pointShadowMap,zt)),j.isSkinnedMesh){Re.setOptional(V,j,"bindMatrix"),Re.setOptional(V,j,"bindMatrixInverse");let je=j.skeleton;je&&(je.boneTexture===null&&je.computeBoneTexture(),Re.setValue(V,"boneTexture",je.boneTexture,zt))}j.isBatchedMesh&&(Re.setOptional(V,j,"batchingTexture"),Re.setValue(V,"batchingTexture",j._matricesTexture,zt),Re.setOptional(V,j,"batchingIdTexture"),Re.setValue(V,"batchingIdTexture",j._indirectTexture,zt),Re.setOptional(V,j,"batchingColorTexture"),j._colorsTexture!==null&&Re.setValue(V,"batchingColorTexture",j._colorsTexture,zt));let Oi=it.morphAttributes;if((Oi.position!==void 0||Oi.normal!==void 0||Oi.color!==void 0)&&dt.update(j,it,Hn),($s||Bt.receiveShadow!==j.receiveShadow)&&(Bt.receiveShadow=j.receiveShadow,Re.setValue(V,"receiveShadow",j.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&X.environment!==null&&(Pn.envMapIntensity.value=X.environmentIntensity),Pn.dfgLUT!==void 0&&(Pn.dfgLUT.value=xT()),$s){if(Re.setValue(V,"toneMappingExposure",A.toneMappingExposure),Bt.needsLights&&u1(Pn,Cr),Tt&&J.fog===!0&&xt.refreshFogUniforms(Pn,Tt),xt.refreshMaterialUniforms(Pn,J,U,rt,S.state.transmissionRenderTarget[R.id]),Bt.needsLights&&Bt.numLightProbeGrids>0){let je=y,wn=0;for(let ms of S.state.lightProbeGridArray)ms.texture!==null&&(je.textures[wn]=ms.texture,je.min[wn]=ms.boundingBox.min,je.max[wn]=ms.boundingBox.max,je.resolution[wn]=ms.resolution,wn++);for(let ms in je)je[ms].length=wn;Pn.probesSH.value=je.textures,Pn.probesMin.value=je.min,Pn.probesMax.value=je.max,Pn.probesResolution.value=je.resolution}zo.upload(V,Tg(Bt),Pn,zt)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(zo.upload(V,Tg(Bt),Pn,zt),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Re.setValue(V,"center",j.center),Re.setValue(V,"modelViewMatrix",j.modelViewMatrix),Re.setValue(V,"normalMatrix",j.normalMatrix),Re.setValue(V,"modelMatrix",j.matrixWorld),J.uniformsGroups!==void 0){let je=J.uniformsGroups;for(let wn=0,ms=je.length;wn<ms;wn++){let Cg=je[wn];Gt.update(Cg,Hn),Gt.bind(Cg,Hn)}}return Hn}function u1(R,X){R.ambientLightColor.needsUpdate=X,R.lightProbe.needsUpdate=X,R.sunLights.needsUpdate=X,R.sunLightShadows.needsUpdate=X,R.directionalLights.needsUpdate=X,R.directionalLightShadows.needsUpdate=X,R.pointLights.needsUpdate=X,R.pointLightShadows.needsUpdate=X,R.spotLights.needsUpdate=X,R.spotLightShadows.needsUpdate=X,R.rectAreaLights.needsUpdate=X,R.hemisphereLights.needsUpdate=X}function d1(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(R,X,it){let J=Ct.get(R);J.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),Ct.get(R.texture).__webglTexture=X,Ct.get(R.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:it,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,X){let it=Ct.get(R);it.__webglFramebuffer=X,it.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(R,X=0,it=0){W=R,G=X,T=it;let J=null,j=!1,Tt=!1;if(R){let Et=Ct.get(R);if(Et.__useDefaultFramebuffer!==void 0){gt.bindFramebuffer(V.FRAMEBUFFER,Et.__webglFramebuffer),q.copy(R.viewport),D.copy(R.scissor),Z=R.scissorTest,gt.viewport(q),gt.scissor(D),gt.setScissorTest(Z),O=-1;return}else if(Et.__webglFramebuffer===void 0)zt.setupRenderTarget(R);else if(Et.__hasExternalTextures)zt.rebindTextures(R,Ct.get(R.texture).__webglTexture,Ct.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let oe=R.depthTexture;if(Et.__boundDepthTexture!==oe){if(oe!==null&&Ct.has(oe)&&(R.width!==oe.image.width||R.height!==oe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");zt.setupDepthRenderbuffer(R)}}let Lt=R.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(Tt=!0);let Ht=Ct.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ht[X])?J=Ht[X][it]:J=Ht[X],j=!0):R.samples>0&&zt.useMultisampledRTT(R)===!1?J=Ct.get(R).__webglMultisampledFramebuffer:Array.isArray(Ht)?J=Ht[it]:J=Ht,q.copy(R.viewport),D.copy(R.scissor),Z=R.scissorTest}else q.copy(st).multiplyScalar(U).floor(),D.copy(ft).multiplyScalar(U).floor(),Z=kt;if(it!==0&&(J=$),gt.bindFramebuffer(V.FRAMEBUFFER,J)&&gt.drawBuffers(R,J),gt.viewport(q),gt.scissor(D),gt.setScissorTest(Z),j){let Et=Ct.get(R.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+X,Et.__webglTexture,it)}else if(Tt){let Et=X;for(let Lt=0;Lt<R.textures.length;Lt++){let Ht=Ct.get(R.textures[Lt]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Lt,Ht.__webglTexture,it,Et)}}else if(R!==null&&it!==0){let Et=Ct.get(R.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Et.__webglTexture,it)}O=-1};function Rg(R){let X=Ct.get(R);return(X.__readFormat!==R.format||X.__readType!==R.type)&&(X.__readFormat=R.format,X.__readType=R.type,X.__formatReadable=ge.textureFormatReadable(R.format),X.__typeReadable=ge.textureTypeReadable(R.type)),X}this.readRenderTargetPixels=function(R,X,it,J,j,Tt,Ot,Et=0){if(!(R&&R.isWebGLRenderTarget)){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=Ct.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ot!==void 0&&(Lt=Lt[Ot],Array.isArray(Lt)&&(Lt=Lt[0])),Lt){gt.bindFramebuffer(V.FRAMEBUFFER,Lt);try{let Ht=R.textures[Et],oe=Ht.format,Me=Ht.type;R.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Et);let Ft=Rg(Ht);if(Ft.__formatReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ft.__typeReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=R.width-J&&it>=0&&it<=R.height-j&&V.readPixels(X,it,J,j,yt.convert(oe),yt.convert(Me),Tt)}finally{let Ht=W!==null?Ct.get(W).__webglFramebuffer:null;gt.bindFramebuffer(V.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(R,X,it,J,j,Tt,Ot,Et=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=Ct.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ot!==void 0&&(Lt=Lt[Ot],Array.isArray(Lt)&&(Lt=Lt[0])),Lt)if(X>=0&&X<=R.width-J&&it>=0&&it<=R.height-j){gt.bindFramebuffer(V.FRAMEBUFFER,Lt);let Ht=R.textures[Et],oe=Ht.format,Me=Ht.type;R.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Et);let Ft=Rg(Ht);if(Ft.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ft.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Se=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Se),V.bufferData(V.PIXEL_PACK_BUFFER,Tt.byteLength,V.STREAM_READ),V.readPixels(X,it,J,j,yt.convert(oe),yt.convert(Me),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null);let un=W!==null?Ct.get(W).__webglFramebuffer:null;gt.bindFramebuffer(V.FRAMEBUFFER,un);let Ge=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await X0(V,Ge,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Se),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Tt),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(Se),V.deleteSync(Ge),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,X=null,it=0){let J=Math.pow(2,-it),j=Math.floor(R.image.width*J),Tt=Math.floor(R.image.height*J),Ot=X!==null?X.x:0,Et=X!==null?X.y:0;zt.setTexture2D(R,0),V.copyTexSubImage2D(V.TEXTURE_2D,it,0,0,Ot,Et,j,Tt),gt.unbindTexture()},this.copyTextureToTexture=function(R,X,it=null,J=null,j=0,Tt=0){let Ot,Et,Lt,Ht,oe,Me,Ft,Se,un,Ge=R.isCompressedTexture?R.mipmaps[Tt]:R.image;if(it!==null)Ot=it.max.x-it.min.x,Et=it.max.y-it.min.y,Lt=it.isBox3?it.max.z-it.min.z:1,Ht=it.min.x,oe=it.min.y,Me=it.isBox3?it.min.z:0;else{let Re=Math.pow(2,-j);Ot=Math.floor(Ge.width*Re),Et=Math.floor(Ge.height*Re),R.isDataArrayTexture?Lt=Ge.depth:R.isData3DTexture?Lt=Math.floor(Ge.depth*Re):Lt=1,Ht=0,oe=0,Me=0}J!==null?(Ft=J.x,Se=J.y,un=J.z):(Ft=0,Se=0,un=0);let ze=yt.convert(X.format),zn=yt.convert(X.type),Bt;X.isData3DTexture?(zt.setTexture3D(X,0),Bt=V.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(zt.setTexture2DArray(X,0),Bt=V.TEXTURE_2D_ARRAY):(zt.setTexture2D(X,0),Bt=V.TEXTURE_2D),gt.activeTexture(V.TEXTURE0),gt.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,X.flipY),gt.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),gt.pixelStorei(V.UNPACK_ALIGNMENT,X.unpackAlignment);let Kn=gt.getParameter(V.UNPACK_ROW_LENGTH),Pe=gt.getParameter(V.UNPACK_IMAGE_HEIGHT),Rr=gt.getParameter(V.UNPACK_SKIP_PIXELS),Hn=gt.getParameter(V.UNPACK_SKIP_ROWS),mc=gt.getParameter(V.UNPACK_SKIP_IMAGES);gt.pixelStorei(V.UNPACK_ROW_LENGTH,Ge.width),gt.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ge.height),gt.pixelStorei(V.UNPACK_SKIP_PIXELS,Ht),gt.pixelStorei(V.UNPACK_SKIP_ROWS,oe),gt.pixelStorei(V.UNPACK_SKIP_IMAGES,Me);let $s=R.isDataArrayTexture||R.isData3DTexture,Cr=X.isDataArrayTexture||X.isData3DTexture;if(R.isDepthTexture){let Re=Ct.get(R),Pn=Ct.get(X),Oi=Ct.get(Re.__renderTarget),je=Ct.get(Pn.__renderTarget);gt.bindFramebuffer(V.READ_FRAMEBUFFER,Oi.__webglFramebuffer),gt.bindFramebuffer(V.DRAW_FRAMEBUFFER,je.__webglFramebuffer);for(let wn=0;wn<Lt;wn++)$s&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ct.get(R).__webglTexture,j,Me+wn),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ct.get(X).__webglTexture,Tt,un+wn)),V.blitFramebuffer(Ht,oe,Ht+Ot,oe+Et,Ft,Se,Ft+Ot,Se+Et,V.DEPTH_BUFFER_BIT,V.NEAREST);gt.bindFramebuffer(V.READ_FRAMEBUFFER,null),gt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(j!==0||R.isRenderTargetTexture||Ct.has(R)){let Re=Ct.get(R),Pn=Ct.get(X);gt.bindFramebuffer(V.READ_FRAMEBUFFER,C),gt.bindFramebuffer(V.DRAW_FRAMEBUFFER,B);for(let Oi=0;Oi<Lt;Oi++)$s?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Re.__webglTexture,j,Me+Oi):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Re.__webglTexture,j),Cr?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Pn.__webglTexture,Tt,un+Oi):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Pn.__webglTexture,Tt),j!==0?V.blitFramebuffer(Ht,oe,Ht+Ot,oe+Et,Ft,Se,Ft+Ot,Se+Et,V.COLOR_BUFFER_BIT,V.NEAREST):Cr?V.copyTexSubImage3D(Bt,Tt,Ft,Se,un+Oi,Ht,oe,Ot,Et):V.copyTexSubImage2D(Bt,Tt,Ft,Se,Ht,oe,Ot,Et);gt.bindFramebuffer(V.READ_FRAMEBUFFER,null),gt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Cr?R.isDataTexture||R.isData3DTexture?V.texSubImage3D(Bt,Tt,Ft,Se,un,Ot,Et,Lt,ze,zn,Ge.data):X.isCompressedArrayTexture?V.compressedTexSubImage3D(Bt,Tt,Ft,Se,un,Ot,Et,Lt,ze,Ge.data):V.texSubImage3D(Bt,Tt,Ft,Se,un,Ot,Et,Lt,ze,zn,Ge):R.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Tt,Ft,Se,Ot,Et,ze,zn,Ge.data):R.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Tt,Ft,Se,Ge.width,Ge.height,ze,Ge.data):V.texSubImage2D(V.TEXTURE_2D,Tt,Ft,Se,Ot,Et,ze,zn,Ge);gt.pixelStorei(V.UNPACK_ROW_LENGTH,Kn),gt.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Pe),gt.pixelStorei(V.UNPACK_SKIP_PIXELS,Rr),gt.pixelStorei(V.UNPACK_SKIP_ROWS,Hn),gt.pixelStorei(V.UNPACK_SKIP_IMAGES,mc),Tt===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&V.generateMipmap(Bt),gt.unbindTexture()},this.initRenderTarget=function(R){Ct.get(R).__webglFramebuffer===void 0&&zt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?zt.setTextureCube(R,0):R.isData3DTexture?zt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?zt.setTexture2DArray(R,0):zt.setTexture2D(R,0),gt.unbindTexture()},this.resetState=function(){G=0,T=0,W=null,gt.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=we._getDrawingBufferColorSpace(t),e.unpackColorSpace=we._getUnpackColorSpace()}};var Ux={type:"change"},dp={type:"start"},Fx={type:"end"},du=new Qs,Ox=new Ln,vT=Math.cos(70*as.DEG2RAD),gn=new z,oi=2*Math.PI,Ie={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},up=1e-6,fu=class extends hl{constructor(t,e=null){super(t,e),this.state=Ie.NONE,this.target=new z,this.cursor=new z,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ci.ROTATE,MIDDLE:Ci.DOLLY,RIGHT:Ci.PAN},this.touches={ONE:$i.ROTATE,TWO:$i.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new z,this._lastQuaternion=new Fe,this._lastTargetPosition=new z,this._quat=new Fe().setFromUnitVectors(t.up,new z(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Do,this._sphericalDelta=new Do,this._scale=1,this._panOffset=new z,this._rotateStart=new Dt,this._rotateEnd=new Dt,this._rotateDelta=new Dt,this._panStart=new Dt,this._panEnd=new Dt,this._panDelta=new Dt,this._dollyStart=new Dt,this._dollyEnd=new Dt,this._dollyDelta=new Dt,this._dollyDirection=new z,this._mouse=new Dt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=yT.bind(this),this._onPointerDown=_T.bind(this),this._onPointerUp=bT.bind(this),this._onContextMenu=RT.bind(this),this._onMouseWheel=wT.bind(this),this._onKeyDown=ET.bind(this),this._onTouchStart=TT.bind(this),this._onTouchMove=AT.bind(this),this._onMouseDown=MT.bind(this),this._onMouseMove=ST.bind(this),this._interceptControlDown=CT.bind(this),this._interceptControlUp=PT.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Ie.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Ux),this.update(),this.state=Ie.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;gn.copy(e).sub(this.target),gn.applyQuaternion(this._quat),this._spherical.setFromVector3(gn),this.autoRotate&&this.state===Ie.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=oi:i>Math.PI&&(i-=oi),s<-Math.PI?s+=oi:s>Math.PI&&(s-=oi),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(gn.setFromSpherical(this._spherical),gn.applyQuaternion(this._quatInverse),e.copy(this.target).add(gn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=gn.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new z(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new z(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=gn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(du.origin.copy(this.object.position),du.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(du.direction))<vT?this.object.lookAt(this.target):(Ox.setFromNormalAndCoplanarPoint(this.object.up,this.target),du.intersectPlane(Ox,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>up||8*(1-this._lastQuaternion.dot(this.object.quaternion))>up||this._lastTargetPosition.distanceToSquared(this.target)>up?(this.dispatchEvent(Ux),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?oi/60*this.autoRotateSpeed*t:oi/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){gn.setFromMatrixColumn(e,0),gn.multiplyScalar(-t),this._panOffset.add(gn)}_panUp(t,e){this.screenSpacePanning===!0?gn.setFromMatrixColumn(e,1):(gn.setFromMatrixColumn(e,0),gn.crossVectors(this.object.up,gn)),gn.multiplyScalar(t),this._panOffset.add(gn)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;gn.copy(s).sub(this.target);let r=gn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(oi*this._rotateDelta.x/e.clientHeight),this._rotateUp(oi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(oi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-oi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(oi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-oi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(oi*this._rotateDelta.x/e.clientHeight),this._rotateUp(oi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Dt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function _T(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function yT(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function bT(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Fx),this.state=Ie.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function MT(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ci.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Ie.DOLLY;break;case Ci.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Ie.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Ie.ROTATE}break;case Ci.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Ie.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Ie.PAN}break;default:this.state=Ie.NONE}this.state!==Ie.NONE&&this.dispatchEvent(dp)}function ST(n){switch(this.state){case Ie.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Ie.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Ie.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function wT(n){this.enabled===!1||this.enableZoom===!1||this.state!==Ie.NONE||(n.preventDefault(),this.dispatchEvent(dp),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Fx))}function ET(n){this.enabled!==!1&&this._handleKeyDown(n)}function TT(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case $i.ROTATE:if(this.enableRotate===!1){this.state=Ie.NONE;break}this._handleTouchStartRotate(n),this.state=Ie.TOUCH_ROTATE;break;case $i.PAN:if(this.enablePan===!1){this.state=Ie.NONE;break}this._handleTouchStartPan(n),this.state=Ie.TOUCH_PAN;break;default:this.state=Ie.NONE}break;case 2:switch(this.touches.TWO){case $i.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Ie.TOUCH_DOLLY_PAN;break;case $i.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Ie.TOUCH_DOLLY_ROTATE;break;default:this.state=Ie.NONE}break;default:this.state=Ie.NONE}this.state!==Ie.NONE&&this.dispatchEvent(dp)}function AT(n){switch(this._trackPointer(n),this.state){case Ie.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Ie.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Ie.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Ie.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Ie.NONE}}function RT(n){this.enabled!==!1&&n.preventDefault()}function CT(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function PT(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var fp=new Ln,pu=new As,Vo=new Dt,pp=new z,mu=class extends fu{constructor(t,e){super(t,e),this.screenSpacePanning=!1,this.mouseButtons={LEFT:Ci.PAN,MIDDLE:Ci.DOLLY,RIGHT:Ci.ROTATE},this.touches={ONE:$i.PAN,TWO:$i.DOLLY_ROTATE},this._panWorldStart=new z}_handleMouseDownPan(t){if(super._handleMouseDownPan(t),this._panOffset.set(0,0,0),this.screenSpacePanning===!0)return;fp.setFromNormalAndCoplanarPoint(this.object.up,this.target);let i=this.domElement.getBoundingClientRect();Vo.x=(t.clientX-i.left)/i.width*2-1,Vo.y=-((t.clientY-i.top)/i.height)*2+1,pu.setFromCamera(Vo,this.object),pu.ray.intersectPlane(fp,this._panWorldStart)}_handleMouseMovePan(t){if(this.screenSpacePanning===!0){super._handleMouseMovePan(t);return}let i=this.domElement.getBoundingClientRect();Vo.x=(t.clientX-i.left)/i.width*2-1,Vo.y=-((t.clientY-i.top)/i.height)*2+1,pu.setFromCamera(Vo,this.object),pu.ray.intersectPlane(fp,pp)&&(pp.sub(this._panWorldStart),this._panOffset.copy(pp).negate(),this.update())}};var IT={Local:1.35,"Major Collector":1.12,"Minor Arterial":1.04};function Sl(n,t=new Map){let{edges:e,nodes:i,signals:s}=n,r=new Uint8Array(i.length),o=new Set(s);for(let y of e)r[y.a]++,r[y.b]++;let a=[],c=[],l=[],h=[],d=[],u=[],f=[],p=(y,M,S,b,w,P,A)=>{let L=M.sp*.44704,I=M.len/L*(IT[M.cls]||1),$=o.has(b)?11:r[b]>2?M.cls==="Local"?6:2.5:0;a.push(S),c.push(b),l.push(y),h.push(w),f.push(P),d.push(I+(M.cls==="Interstate"?0:$)),u.push(Math.max(120,A*P))};e.forEach((y,M)=>{let S=vi(y,t.get(M)),b=y.cap/Math.max(1,y.lf+y.lb);S.f&&p(M,y,y.a,y.b,1,S.f,b),S.b&&p(M,y,y.b,y.a,-1,S.b,b)});let x=a.length,g=i.length,m=new Int32Array(g+1),v=new Int32Array(x);for(let y of a)m[y+1]++;for(let y=0;y<g;y++)m[y+1]+=m[y];let _=m.slice();for(let y=0;y<x;y++)v[_[a[y]]++]=y;return{n:g,m:x,from:Int32Array.from(a),to:Int32Array.from(c),edge:l,dir:h,lanes:f,t0:Float64Array.from(d),cap:Float64Array.from(u),start:m,order:v}}function vi(n,t){let e=Math.max(1,n.lf+n.lb);if(!t)return{f:n.lf,b:n.lb};if(t==="closed")return{f:0,b:0};if(t==="fwd")return{f:e,b:0};if(t==="rev")return{f:0,b:e};if(t[0]==="L"){let[i,s]=t.slice(1).split(",").map(Number);return{f:i,b:s}}return{f:Math.max(1,Math.ceil(e/2)),b:Math.max(1,Math.floor(e/2))}}function LT(n,t,e,i,s){i.fill(1/0),s.fill(-1),i[e]=0;let r=[e],o=[0];for(;r.length;){let a=r[0],c=o[0],l=r.pop(),h=o.pop();if(r.length){let d=0;for(;;){let u=2*d+1;if(u>=r.length||(u+1<r.length&&o[u+1]<o[u]&&u++,o[u]>=h))break;r[d]=r[u],o[d]=o[u],d=u}r[d]=l,o[d]=h}if(!(c>i[a]))for(let d=n.start[a];d<n.start[a+1];d++){let u=n.order[d],f=n.to[u],p=c+t[u];if(p<i[f]-1e-9){i[f]=p,s[f]=u;let x=r.length;for(r.push(f),o.push(p);x;){let g=x-1>>1;if(o[g]<=p)break;r[x]=r[g],o[x]=o[g],x=g}r[x]=f,o[x]=p}}}}var mp=(n,t,e)=>n.t0[t]*(1+.15*Math.min(40,(e/n.cap[t])**4));async function gu(n,t,e,{iters:i=14,scale:s=1,tick:r,keep:o=3}={}){let a=t.length,c=new Float64Array(n.m),l=Float64Array.from(n.t0),h=new Float64Array(n.n),d=new Int32Array(n.n),u=new Float64Array(n.n),f=[],p=0;for(let m=1;m<=i;m++){let v=new Float64Array(n.m),_=m>i-o?[]:null;p=0;for(let M=0;M<a;M++){LT(n,l,t[M],h,d),_&&_.push(d.slice());for(let S=0;S<a;S++){let b=e[M*a+S]*s;if(!b||S===M)continue;let w=t[S];if(h[w]===1/0){p+=b;continue}for(;w!==t[M];){let P=d[w];v[P]+=b,w=n.from[P]}}}_&&f.push(_);let y=1/m;for(let M=0;M<n.m;M++)c[M]+=y*(v[M]-c[M]),l[M]=mp(n,M,c[M]);r&&await r(m/i)}let x=0,g=0;for(let m=0;m<n.m;m++)x+=c[m]*l[m]/3600;return{v:c,t:l,trees:f,lost:p,vht:x}}var xp={left:1,straight:2,right:4},He={mergeSpeed:20,mergeLength:60,shortLink:50,throughBend:1.3,maxSetback:25,floor:3,bend:2,margin:1,minSin:.26,armSample:8,keep:8,lateral:2,fork:40,minTurn:3,near:2.2,step:.5,firstId:1e7},ai=(n,t)=>Math.atan2(-(t[1]-n[1]),t[0]-n[0]),gp=2*Math.PI,vp=n=>(n%gp+gp)%gp,$o=n=>vp(n+Math.PI)-Math.PI;function wl(n){let t=[0];for(let e=1;e<n.length;e++)t.push(t[e-1]+Math.hypot(n[e][0]-n[e-1][0],n[e][1]-n[e-1][1]));return t}function _p(n,t,e){let i=1;for(;i<t.length-1&&t[i]<e;)i++;let s=t[i]-t[i-1],r=s>0?Math.min(1,Math.max(0,(e-t[i-1])/s)):0;return[n[i-1][0]+(n[i][0]-n[i-1][0])*r,n[i-1][1]+(n[i][1]-n[i-1][1])*r]}function NT(n,t,e){let i=wl(n),s=i[i.length-1]-e;if(t<=0&&e<=0)return n;let r=[_p(n,i,t)];for(let o=1;o<n.length-1;o++)i[o]>t&&i[o]<s&&r.push(n[o]);return r.push(_p(n,i,s)),r}function Bx(n,t=0,e=0){if(n.points.length<2)throw new Error(`edge ${n.id} needs at least two points`);let i=wl(n.points),s=i[i.length-1],r=NT(n.points,t,e),o=wl(r),a=o[o.length-1],c=(n.bay??0)>0,l=n.lanes+(c?1:0);return{...n,points:r,cum:o,length:a,fullLength:s,trimStart:t,headingIn:ai(r[0],r[1]),headingOut:ai(r[r.length-2],r[r.length-1]),priority:n.priority??0,inAngle:vp(ai(r[r.length-2],r[r.length-1])+Math.PI),outAngle:vp(ai(r[0],r[1])),exits:0,merging:!1,laneWidth:n.width?Math.min(3.2,n.width/(n.oneway?l:2*l)):3.2,totalLanes:l,bayLane:c?n.lanes:-1,bayStart:c?a-Math.min(n.bay,a):1/0}}var yp=(n,t)=>`${n}>${t}`;function DT(n){let t=new Map;for(let i of n.edges){let s=i.width??i.lanes*3.2*(i.oneway?1:2),r=(i.lanes-1)*Math.min(3.2,s/(i.oneway?i.lanes:2*i.lanes))/2;for(let[o,a,c,l]of[[i.from,i.to,i.points,2],[i.to,i.from,[...i.points].reverse(),1]]){let h=_p(c,wl(c),He.armSample),d=ai(c[0],h),u=t.get(o)??new Map;t.set(o,u);let f=yp(i.base,a),p=u.get(f);u.set(f,{angle:d,width:Math.max(p?.width??0,s),side:Math.max(p?.side??0,r),flow:(p?.flow??0)|l})}}let e=new Map;for(let[i,s]of t)for(let[r,o]of s){let a=0;for(let[c,l]of s){if(c===r)continue;let h=Math.abs($o(l.angle-o.angle)),d=Math.sin(h);if(d<He.minSin){Math.cos(h)>0&&o.flow!==3&&l.flow!==3&&o.flow!==l.flow&&(a=Math.max(a,(He.near+o.side+l.side)/Math.max(d,.001)));continue}a=Math.max(a,(l.width/2+o.width/2*Math.cos(h))/d)}a=Math.max(a,s.size>=3?He.floor:s.size===2?He.bend:0),e.set(`${i}:${r}`,a>0?Math.min(He.maxSetback,a+He.margin):0)}return e}var Wr=class{constructor(t){this.spec=t;let e=DT(t);for(let i of t.edges){let s=wl(i.points),r=s[s.length-1],o=e.get(`${i.from}:${yp(i.base,i.to)}`)??0,a=e.get(`${i.to}:${yp(i.base,i.from)}`)??0,c=r-He.keep;if(c<=0)o=a=0;else if(o+a>c){let u=c/(o+a);o*=u,a*=u}let l=Bx(i,o,a);this.edges.set(i.id,l);let h=this.out.get(i.from)??[];h.push(l),this.out.set(i.from,h);let d=this.into.get(i.to)??[];d.push(l),this.into.set(i.to,d)}for(let i of this.edges.values()){let s=(this.out.get(i.to)??[]).filter(c=>c.base!==i.base&&!c.busOnly);if(!s.length||s.some(c=>Wo(i,c)==="straight"))continue;let r=s.filter(c=>c.name&&c.name===i.name),a=(r.length?r:s.filter(c=>c.priority>=i.priority)).sort((c,l)=>Math.abs(xu(i,c))-Math.abs(xu(i,l)))[0];a&&Math.abs(xu(i,a))<He.throughBend&&(i.through=a)}for(let i of this.edges.values()){for(let o of this.out.get(i.to)??[])o.base!==i.base&&!o.busOnly&&(i.exits|=xp[Wo(i,o)]);let s=(this.out.get(i.to)??[]).filter(o=>o.base!==i.base&&!o.busOnly&&Wo(i,o)==="straight");if(s.length<2||i.lanes<2)continue;let r=s.reduce((o,a)=>a.priority*100+a.lanes>o.priority*100+o.lanes?a:o);for(let o of s){if(o===r||o.priority>=r.priority)continue;let a=Math.max(1,Math.min(o.lanes,i.lanes-1)),c=(1<<i.lanes)-1,l=kT(r,o);(i.branchLanes??=new Map).set(o.id,l?(1<<a)-1:c&~((1<<i.lanes-a)-1))}}for(let i of this.edges.values()){let s=(this.out.get(i.to)??[]).filter(c=>c.base!==i.base&&!c.busOnly);if(i.busOnly||s.length!==1)continue;let r=s[0],o=(this.into.get(i.to)??[]).filter(c=>c!==i&&!c.busOnly&&(c.priority>i.priority&&c.lanes>=i.lanes||c.priority===i.priority&&c.lanes>i.lanes&&Math.abs(Math.sin(i.headingOut-c.headingOut))<He.minSin)&&Wo(c,r)==="straight"&&Is(c,r)&1),a=o[0];o.length===1&&Math.max(a.speed,i.speed)>=He.mergeSpeed&&a.length>=He.mergeLength&&(i.mergeInto=a,a.merging=!0)}for(let i of t.signals){let s={...i,cycle:i.phases.reduce((r,o)=>r+o.duration,0)};for(let r of this.edges.values())r.to===i.node&&(r.signal=s)}for(let i of t.bridges??[]){for(let s of i.gates)this.edge(s).gate=i;for(let s of i.landings)this.edge(s).landing=i}}edges=new Map;out=new Map;into=new Map;junctions=new Map;connectors=new Map;foes=new Map;nextId=He.firstId;edge(t){let e=this.edges.get(t);if(!e)throw new Error(`unknown edge ${t}`);return e}connector(t,e,i){let s=`${t.id}:${e}:${i.id}`,r=this.connectors.get(s);if(r)return r;let o=t.base===i.base?"left":Wo(t,i),a=Is(t,i),c=[];for(let T=0;T<t.totalLanes;T++)a&1<<T&&c.push(T);let l=c.indexOf(e),h=i.lanes,d=Math.min(0,h-c.length),u=Math.max(0,h-c.length),f=Math.max(d,Math.min(u,Math.round((ni(i,0)-ni(t,c[0]??0))/i.laneWidth))),p=l<0?o==="left"?h-1:0:o==="left"?Math.min(h-1,Math.max(0,h-c.length+l)):o==="straight"?Math.min(h-1,Math.max(0,l+f)):Math.min(l,h-1),[x,g]=hs(t,t.length,ni(t,e)),[m,v]=hs(i,0,ni(i,p)),_=t.headingOut,y=i.headingIn,M=Math.hypot(m-x,v-g),S=t.base===i.base?Math.max(6,M*.6):M*(o==="straight"?.33:.45),b=[x+Math.cos(_)*S,g-Math.sin(_)*S],w=[m-Math.cos(y)*S,v+Math.sin(y)*S],P=Math.max(8,Math.ceil((M+2*S)/.75)),A=[];for(let T=0;T<=P;T++){let W=T/P,O=1-W;A.push([O*O*O*x+3*O*O*W*b[0]+3*O*W*W*w[0]+W*W*W*m,O*O*O*g+3*O*O*W*b[1]+3*O*W*W*w[1]+W*W*W*v])}M<.3&&A.splice(1,A.length-1,[x+Math.cos(_)*.5,g-Math.sin(_)*.5]);let L=Math.abs($o(y-_)),I=Math.min(t.speed,i.speed),$=L<.25?I:Math.min(I,Math.max(He.minTurn,Math.sqrt(He.lateral*Math.max(1,M/(2*Math.sin(L/2)))))),C=this.nextId++,B=Bx({id:C,base:t.base,from:t.to,to:t.to,points:A,lanes:1,speed:$,oneway:!0,width:3.2,priority:t.priority,name:`${t.name??""} to ${i.name??""}`});B.connector={node:t.to,from:t,to:i,srcLane:e,dstLane:p,turn:o},this.edges.set(C,B),this.connectors.set(s,B);let G=this.junctions.get(t.to)??[];return G.push(B),this.junctions.set(t.to,G),B}foe(t,e){let i=t.id>e.id,s=i?`${e.id}:${t.id}`:`${t.id}:${e.id}`,r=this.foes.get(s);return r===void 0&&(r=i?Hx(e,t):Hx(t,e),this.foes.set(s,r)),r&&i?{inA:r.inB,outA:r.outB,inB:r.inA,outB:r.outA,merge:r.merge}:r}};function zx(n,t){let e=-1,i=-1;for(let s=0;s<=n.length+1e-9;s+=He.step){let[r,o]=ar(n,s),a=1/0;for(let c=1;c<t.points.length;c++){let l=t.points[c-1],h=t.points[c],d=h[0]-l[0],u=h[1]-l[1],f=d*d+u*u,p=f>0?Math.min(1,Math.max(0,((r-l[0])*d+(o-l[1])*u)/f)):0;a=Math.min(a,Math.hypot(r-l[0]-d*p,o-l[1]-u*p))}a<He.near&&(e<0&&(e=s),i=s)}return e<0?null:[e,Math.min(n.length,i+He.step)]}function Hx(n,t){let e=n.connector,i=t.connector,s=e.to===i.to&&e.dstLane===i.dstLane,r=zx(n,t),o=zx(t,n);return s?{inA:r?.[0]??n.length,outA:n.length,inB:o?.[0]??t.length,outB:t.length,merge:s}:!r||!o?null:{inA:r[0],outA:r[1],inB:o[0],outB:o[1],merge:s}}function hs(n,t,e){let{points:i,cum:s}=n,r=1;for(;r<s.length-1&&s[r]<t;)r++;let o=i[r-1],a=i[r],c=s[r]-s[r-1],l=c>0?Math.min(1,Math.max(0,(t-s[r-1])/c)):0,h=ai(o,a),d=Math.min(4,c/2);d>0&&r>1&&t-s[r-1]<d?h=Gx(ai(i[r-2],o),h,.5+.5*(t-s[r-1])/d):d>0&&r<s.length-1&&s[r]-t<d&&(h=Gx(h,ai(a,i[r+1]),.5-.5*(s[r]-t)/d));let u=o[0]+(a[0]-o[0])*l,f=o[1]+(a[1]-o[1])*l;return[u+Math.sin(h)*e,f+Math.cos(h)*e,h]}var Gx=(n,t,e)=>n+$o(t-n)*e;function ar(n,t){let{points:e,cum:i}=n,s=1;for(;s<i.length-1&&i[s]<t;)s++;let r=e[s-1],o=e[s],a=i[s]-i[s-1],c=a>0?Math.min(1,Math.max(0,(t-i[s-1])/a)):0;return[r[0]+(o[0]-r[0])*c,r[1]+(o[1]-r[1])*c,ai(r,o)]}function xu(n,t){return $o(t.headingIn-n.headingOut)}function kT(n,t){let[e,i]=ar(t,Math.min(t.length,He.fork)),s=1/0,r=0;for(let o=0;o<=Math.min(n.length,He.fork*3);o+=He.step*4){let[a,c,l]=ar(n,o),h=Math.hypot(e-a,i-c);h<s&&(s=h,r=(e-a)*Math.sin(l)+(i-c)*Math.cos(l))}return r>0}function Wo(n,t){if(n.through===t)return"straight";let e=xu(n,t);return e>.5?"left":e<-.5?"right":"straight"}function ni(n,t){let e=n.totalLanes;return(n.oneway?e/2-t-.5:e-t-.5)*n.laneWidth}function Is(n,t){let e=(1<<n.lanes)-1;if(!t)return e;let i=Wo(n,t),s=n.bayLane>=0?1<<n.bayLane:0,r=n.branchLanes?.get(t.id);if(r)return r;if(n.exits===xp[i]||n.length<He.shortLink)return e|(i==="left"?s:0);if(!(n.exits&xp.straight)&&n.lanes>1){let o=Math.ceil(n.lanes/2);if(i==="right")return(1<<o)-1;if(i==="left")return e&~((1<<n.lanes-o)-1)|s}return i==="left"?1<<n.lanes-1|s:i==="right"?1:e}var Xn={saturationPerLane:1800,yellow:3,lostPerPhase:4,minCycle:50,maxCycle:120,minGreen:7,sameAxis:.5,arterialPriority:3,maxLink:600},bp={turn:.5,minVolume:120,product:[5e4,9e4,11e4]},Wx=(n,t)=>Math.atan2(-(t[1]-n[1]),t[0]-n[0]),lr=n=>Wx(n.points[n.points.length-2],n.points[n.points.length-1]),Mp=n=>Wx(n.points[0],n.points[1]),Sp=(n,t)=>Math.abs(Math.sin(n-t))<Xn.sameAxis;function UT(n){let t=0;for(let e=1;e<n.points.length;e++)t+=Math.hypot(n.points[e][0]-n.points[e-1][0],n.points[e][1]-n.points[e-1][1]);return t}function OT(n){let t=Math.min(.9,n.reduce((a,c)=>a+c,0)),e=n.length*Xn.lostPerPhase,s=Math.min(Xn.maxCycle,Math.max(Xn.minCycle,(1.5*e+5)/(1-t)))-e,r=n.reduce((a,c)=>a+Math.max(c,.01),0),o=n.map(a=>Math.max(Xn.minGreen,s*Math.max(a,.01)/r));return{cycle:o.reduce((a,c)=>a+c,0)+e,greens:o}}var FT=n=>Math.atan2(Math.sin(n),Math.cos(n));function BT(n,t,e,i){let s=f=>e(f.id)/(Xn.saturationPerLane*f.lanes),r={green:n,ratio:Math.max(...n.map(s))};if(n.length!==2)return[r];let[o,a]=n;if(Math.cos(lr(o)-lr(a))>-.5)return[r];let c=f=>t.filter(p=>p.base!==f.base&&FT(Mp(p)-lr(f))>bp.turn).reduce((p,x)=>p+i(f.id,x.id),0),l=(f,p)=>{let x=c(f);return x>=bp.minVolume&&x*e(p.id)>=bp.product[Math.min(p.lanes,3)-1]},h=l(o,a),d=l(a,o);if(h&&d)return[{green:[o],ratio:s(o)},{green:[a],ratio:s(a)}];let u=h?o:d?a:void 0;return u?[{green:[u],ratio:c(u)/Xn.saturationPerLane},r]:[r]}function $x(n,t,e){let i=new Map,s=new Map;for(let o of n.edges)i.set(o.to,[...i.get(o.to)??[],o]),s.set(o.from,[...s.get(o.from)??[],o]);let r=[];for(let o of n.signals){let a=i.get(o.node)??[];if(!a.length)continue;let c=a.reduce((x,g)=>(g.priority??0)*1e4+t(g.id)>(x.priority??0)*1e4+t(x.id)?g:x),l=lr(c),h=s.get(o.node)??[],d=e??((x,g)=>{let v=h.filter(_=>_.base!==n.edges.find(y=>y.id===x)?.base).reduce((_,y)=>_+t(y.id),0);return v?t(x)*t(g)/v:0}),f=[a.filter(x=>Sp(lr(x),l)),a.filter(x=>!Sp(lr(x),l))].filter(x=>x.length).flatMap(x=>BT(x,h,t,d)),{greens:p}=OT(f.map(x=>x.ratio));r.push({node:o.node,offset:0,yellow:Xn.yellow,source:"estimated",flowRatio:f.reduce((x,g)=>x+g.ratio,0),phases:f.map((x,g)=>({duration:p[g]+Xn.lostPerPhase,green:x.green.map(m=>m.id)}))})}return HT(n,r),r}function Vx(n,t){let e=0;for(let i of n.phases){if(i.green.some(t))return e;e+=i.duration}return 0}function zT(n,t){let e=n.phases.reduce((r,o)=>r+o.duration,0),i=n.phases.length*Xn.lostPerPhase,s=(t-i)/Math.max(1,e-i);n.phases=n.phases.map(r=>({...r,duration:(r.duration-Xn.lostPerPhase)*s+Xn.lostPerPhase}))}function HT(n,t){let e=new Map(t.map(a=>[a.node,a])),i=new Map(n.edges.map(a=>[a.id,a])),s=new Map;for(let a of n.edges)s.set(a.from,[...s.get(a.from)??[],a]);let r=new Map;for(let a of t)for(let c of s.get(a.node)??[]){if((c.priority??0)<Xn.arterialPriority)continue;let l=c,h=0,d=0,u=new Set;for(;l&&h<Xn.maxLink&&!u.has(l.id);){u.add(l.id);let f=UT(l);if(h+=f,d+=f/l.speed,e.has(l.to)&&l.to!==a.node){r.set(a.node,[...r.get(a.node)??[],{to:l.to,time:d,first:c,last:l}]);break}let p=lr(l),x=l;l=(s.get(l.to)??[]).find(g=>g.base!==x.base&&(g.priority??0)>=Xn.arterialPriority&&Math.cos(Mp(g)-p)>Math.cos(Xn.sameAxis))}}let o=new Set;for(let a of[...t].sort((c,l)=>l.flowRatio-c.flowRatio)){if(o.has(a.node))continue;o.add(a.node);let c=a.phases.reduce((h,d)=>h+d.duration,0),l=[a];for(;l.length;){let h=l.shift();for(let d of r.get(h.node)??[]){let u=e.get(d.to);if(o.has(u.node))continue;o.add(u.node),zT(u,c);let f=Mp(d.first),p=Vx(h,g=>Sp(lr(i.get(g)),f)),x=Vx(u,g=>g===d.last.id);u.offset=h.offset+p+d.time-x,l.push(u)}}}}var GT=.44704,VT=52,WT=3,$T=7.3,XT=.75,qT=2.8,YT=40,ZT=45,KT=.4,JT=.26,jT=/\bCrossover\b/i,Xo={name:"Casco Bay Bridge",gate:"Route 77 Sb",landing:"Route 77 Nb",warn:10,closed:420,hours:[5,13,21]},QT={Interstate:5,"Other Freeway or Expressway":5,"Other Principal Arterial":4,"Minor Arterial":3,"Major Collector":2,Local:1};function _u(n,t,e,i,s){let r=new Uint8Array(n.n),o=new Uint8Array(n.n);for(let m=0;m<n.m;m++)r[n.to[m]]++,o[n.from[m]]++;let a=Array.from({length:n.n},()=>[]);for(let m=0;m<n.m;m++)a[n.from[m]].push(m);let c=m=>{let v=t.edges[n.edge[m]].P;return n.dir[m]>0?[v[0],v[1]]:[v[v.length-1],v[v.length-2]]},l=(m,v)=>a[n.to[m]].some(_=>{if(n.edge[_]===n.edge[m]||e?.[n.edge[_]])return!1;let[y,M]=c(_),S=Math.atan2(M[1]-y[1],M[0]-y[0])-v;return Math.cos(S)>0&&Math.abs(Math.sin(S))<JT}),h=[],d=[];for(let m=0;m<n.m;m++){let v=n.edge[m],_=t.edges[v],y=n.dir[m]>0;if(jT.test(_.n??""))continue;let M=y?_.P:_.P.slice().reverse(),S=M[M.length-1],b=M[M.length-2],w=0;for(let $=1;$<M.length;$++)w+=Math.hypot(M[$][0]-M[$-1][0],M[$][1]-M[$-1][1]);let P=!e?.[v],A=n.lanes[m],I=_.w/(P?A+1:2*(A+1))>=qT&&w>=YT&&o[n.to[m]]>=3&&!(P&&l(m,Math.atan2(b[1]-S[1],b[0]-S[0])))?Math.min(ZT,w*KT):0;h.push({id:m,base:v,from:n.from[m],to:n.to[m],points:M,lanes:n.lanes[m],speed:_.sp*GT,oneway:P,width:_.w,reversed:!y,priority:(QT[_.cls??""]??1)-(/\bRamp\b/i.test(_.n??"")?1:0),...I?{bay:I}:{},..._.n?{name:_.n}:{}}),d[m]=Math.abs(Math.sin(Math.atan2(S[1]-b[1],S[0]-b[0])+XT))>Math.SQRT1_2?1:0}let u=t.signals.filter(m=>r[m]>=3).map(m=>{let v=h.filter(_=>_.to===m);return{node:m,offset:-m*$T,yellow:WT,source:"guess",phases:[1,0].map(_=>({duration:VT/2,green:v.filter(y=>d[y.id]===_).map(y=>y.id)}))}}),f=h.filter(m=>m.name===Xo.gate&&!o[m.to]).map(m=>m.id),p=h.filter(m=>m.name===Xo.landing&&!r[m.from]).map(m=>m.id),x=f.length&&p.length?[{name:Xo.name,gates:f,landings:p,warn:Xo.warn,openings:Xo.hours.map(m=>({at:m*3600,duration:Xo.closed})),source:"guess"}]:[],g={version:"0.11",nodes:t.nodes.map(([m,v],_)=>({id:_,x:m/10,z:v/10})),edges:h,signals:u,bridges:x};return i&&(g.signals=$x(g,m=>i[m]??0,s&&((m,v)=>s.get(tA(m,v))??0))),g}function yu(n,t,e){for(let i of n.edges.values())if(!i.connector&&i.base===t&&!i.reversed===e)return i}var $r=(n,t)=>n.reversed?n.fullLength-n.trimStart-t:t-n.trimStart,wp=(n,t)=>n.reversed?n.fullLength-n.trimStart-t:n.trimStart+t,tA=(n,t)=>n*1e5+t;var vu=class{constructor(t,e,i,s,r){this.g=t;this.zones=e;this.res=s;this.net=r;this.cum=new Float64Array(i.length);let o=0;for(let a=0;a<i.length;a++)o+=i[a],this.cum[a]=o;this.tot=o}cum;tot;route(t){let{cum:e,zones:i,res:s,g:r}=this,o=t()*this.tot,a=0,c=e.length-1;for(;a<c;){let x=a+c>>1;e[x]<o?a=x+1:c=x}let l=i.length,h=a/l|0,d=a%l;if(h===d)return null;let u=s.trees[t()*s.trees.length|0][h],f=[],p=i[d];for(;p!==i[h];){let x=u[p];if(x<0||this.net&&!this.net.edges.has(x))return null;f.push(x),p=r.from[x]}return f.reverse()}startOn(t,e){let i=0;for(let o of t)i+=this.res.t[o];let s=e()*i,r=0;for(;r<t.length-1&&(s-=this.res.t[t[r]])>0;)r++;return r}};var Pi={taper:60,splay:30,blend:30,step:6,reach:400},eA=n=>{let t=[];for(let e=0;e<n.length;e+=2)t.push([n[e]/10,n[e+1]/10]);return t},nA=n=>n.flatMap(([t,e])=>[Math.round(t*10),Math.round(e*10)]);function bu(n){let t=[0];for(let e=1;e<n.length;e++)t.push(t[e-1]+Math.hypot(n[e][0]-n[e-1][0],n[e][1]-n[e-1][1]));return t}function El(n,t,e){let i=1;for(;i<t.length-1&&t[i]<e;)i++;let s=n[i-1],r=n[i],o=t[i]-t[i-1],a=o>0?Math.min(1,Math.max(0,(e-t[i-1])/o)):0;return[s[0]+(r[0]-s[0])*a,s[1]+(r[1]-s[1])*a,ai(s,r)]}function Mu(n,t,e,i){let s=1/0,r=0,o=0;for(let a=1;a<n.length;a++){let c=n[a-1],l=n[a],h=l[0]-c[0],d=l[1]-c[1],u=h*h+d*d;if(u<=0)continue;let f=Math.min(1,Math.max(0,((e-c[0])*h+(i-c[1])*d)/u)),p=Math.hypot(e-c[0]-h*f,i-c[1]-d*f);p<s&&(s=p,r=t[a-1]+f*Math.sqrt(u),o=((i-c[1])*h-(e-c[0])*d)/Math.sqrt(u))}return{u:r,side:o}}var Xx=n=>{let t=Math.min(1,Math.max(0,n));return t*t*(3-2*t)};function qx(n,t,e,i){let[s,r,o]=El(n,t,e);return[s+Math.sin(o)*i,r+Math.cos(o)*i]}function Yx(n,t){return{need:((t.width??t.lanes*3.2)+(n.width??n.lanes*3.2))/2,lane:ni(t,0)+(n.laneWidth+t.laneWidth)/2-ni(n,n.lanes-1)}}function iA(n,t,e,i){let s=bu(n),r=bu(t),o=s.at(-1),a=r.at(-1),{need:c,lane:l}=Yx(e,i),h=-1;for(let _=o;_>=Math.max(0,o-Pi.reach);_-=1){let[y,M]=El(n,s,_),{side:S}=Mu(t,r,y,M);if(S<-1)return;if(S>=c){h=_;break}}if(h<0)return;let[d,u]=El(n,s,h),{u:f}=Mu(t,r,d,u),p=a-f;if(f<=0||p<Pi.step*3)return;let x=Math.min(Pi.taper,p/3),g=Math.min(Pi.blend,p/3),m=_=>_>a-x?l*(a-_)/x:c+(l-c)*Xx((_-f)/g),v=n.filter((_,y)=>s[y]<h);v.push([d,u]);for(let _=f+Pi.step;_<a-1e-6;_+=Pi.step)v.push(qx(t,r,_,m(_)));return v.push(n.at(-1)),v}function sA(n,t,e,i){let s=bu(n),r=bu(t),o=s.at(-1),{need:a,lane:c}=Yx(e,i),l=-1;for(let m=0;m<=Math.min(o,Pi.reach);m+=1){let[v,_]=El(n,s,m),{side:y}=Mu(t,r,v,_);if(y<-1)return;if(y>=a){l=m;break}}if(l<0)return;let[h,d]=El(n,s,l),{u}=Mu(t,r,h,d);if(u<Pi.step*3)return;let f=Math.min(Pi.splay,u/3),p=Math.min(Pi.blend,u/3),x=m=>m<f?c*m/f:a+(c-a)*Xx((u-m)/p),g=[n[0]];for(let m=Pi.step;m<u-1e-6;m+=Pi.step)g.push(qx(t,r,m,x(m)));g.push([h,d]);for(let m=0;m<n.length;m++)s[m]>l&&g.push(n[m]);return g}function rA(n,t){let e=(n.out.get(t.from)??[]).filter(s=>s!==t&&!s.busOnly&&s.base!==t.base&&Math.cos(s.headingIn-t.headingIn)>0&&Math.abs(Math.sin(s.headingIn-t.headingIn))<He.minSin),i=e[0];if(!(e.length!==1||!i.oneway||!(i.priority>t.priority||i.priority===t.priority&&i.lanes>t.lanes)))return Math.max(i.speed,t.speed)>=He.mergeSpeed?i:void 0}function Zx(n,t){let e={...n,edges:n.edges.map(a=>({...a,P:eA(a.p)}))},i=n.edges.map(a=>a.lf>0&&a.lb>0?1:0),s=new Wr(_u(t,e,i)),r=new Map(s.spec.edges.map(a=>[a.id,a.points])),o=new Map;for(let a of s.edges.values()){if(a.connector||a.busOnly||!a.oneway||o.has(a.base))continue;let c=a.mergeInto,l=rA(s,a),h=r.get(a.id),d=c&&iA(h,r.get(c.id),a,c);d&&(h=d);let u=l&&sA(h,r.get(l.id),a,l);u&&(h=u),(d||u)&&o.set(a.base,a.reversed?[...h].reverse():h)}for(let[a,c]of o)n.edges[a].p=nA(c);return o.size}var qt=n=>{let t=parseInt(n.slice(1),16),e=i=>(i/=255,i<=.04045?i/12.92:((i+.055)/1.055)**2.4);return[e(t>>16),e(t>>8&255),e(t&255)]},Ae={clapboard:0,brick:1,stone:2,shingle:3,panel:4,glass:5,concrete:6},li={plain:0,home:1,block:2,shops:3,works:4,church:5},oA=n=>n?n<1850?0:n<1900?1:n<1936?2:n<1979?3:4:2,aA="US General Services Administration",Ls="Maine: An Encyclopedia",Su="Portland Downtown walking tour",lA="National Register of Historic Places form",cA="Wikipedia",hA="Buildings of New England",Kx="#c9c6bd",cr="#92675b",uA={"Portland City Hall":["stone","Granite",Su,2,"#d3d0c6"],"First Parish Church":["stone","Granite",Su,0,"#b3b0a8"],"United States Custom House":["stone","Granite",hA,1,Kx],"Cumberland County Courthouse":["stone","Granite",Su,2,Kx],"Federal Courthouse":["stone","Granite",aA,2,"#cfccc3"],"One Monument Square":["stone","Granite panels","StonePly, who made them",3,"#b9aea4"],"Cathedral of the Immaculate Conception":["brick","Brick with stone trim",lA,1,cr],"Mariner's Church ":["brick","Granite front, brick sides",cA,0,"#a0675a","stone"],"Maine Historical Society Library & Wadsworth Longfellow House":["brick","Brick",Su,0,cr],"Masonic Temple":["brick","Brick",Ls,2,"#b49a80"],"Portland High School":["brick","Brick with stone trim",Ls,1,cr],"J.B. Brown Memorial Block":["brick","Brick",Ls,1,cr],"General Neal Dow House":["brick","Brick",Ls,0,cr],"Nathaniel Dyer House":["brick","Brick",Ls,0,cr],"Park Street Row":["brick","Brick with brownstone trim",Ls,0,cr],"Charles Q. Clapp Block (AKA H. Hay Block)":["brick","Brick","GPSmyCity walking tour",0,cr],"Porteous Mitchell & Braun Building":["stone","Architectural terra cotta",Ls,2,"#dcd6c6"],"Harrison B. Brown House ":["clapboard","Wood clapboard",Ls,1,"#d9d3c0"],"Green Memorial A.M.E. Zion Church":["concrete","Concrete",Ls,2,"#c4c1b8"]},ci=n=>n.map(qt),Ns=(n,t)=>n[Math.min(n.length-1,t*n.length|0)],dA=[ci(["#efece2","#f1eee6","#e2dcc8","#d8c9a0","#b9c0bd","#c9b48c"]),ci(["#ebe6d8","#cfc6ae","#b8bfae","#94a196","#a9b6bb","#7f929b","#c3a98a","#8d7f73","#d7c793","#98877c"]),ci(["#ece9df","#dad5c5","#c3cbca","#a8b5b8","#d3c7a4","#aab29c","#e4dcc6","#8c9ba1","#bdb6a8"]),ci(["#e5e3db","#d4d0c4","#c2c8c6","#b4b7ae","#d9cfb5"]),ci(["#d9d8d2","#8e989c","#67737a","#b5b0a4","#a3aea8","#50595f","#c9c0ae"])],fA=ci(["#93695d","#9d7466","#876055","#a68474","#8f6e62","#9c7f72","#7a574c"]),pA=ci(["#c9c2b2","#b9b5aa","#d6d0c2","#adaca3","#bfb09c"]),mA=ci(["#c5c2b8","#b3b1a8","#d0cabb","#a5a59f"]),gA=ci(["#8f999d","#b9b6ac","#6f7a80","#a99a86","#c9c8c2","#7b6a5e"]),xA=ci(["#b5b8b5","#9fa7a8","#c5c3ba","#8c979a","#7d8f9a"]),vA=ci(["#66666a","#57585a","#6f6c68","#6f665e","#5e6265","#7a7771"]),_A=ci(["#5d6064","#55575a","#666266"]),yA=ci(["#8f908c","#a6a59f","#7b7d7c","#bcbab2","#c9c7c0"]),bA=qt("#eeebe2"),MA=qt("#3d4649"),SA=qt("#cbc4b4"),wA=qt("#8a6a58"),EA=qt("#7d8486");function Ep({use:n,year:t,h:e,core:i,old:s,name:r,tilted:o,r1:a,r2:c,r3:l}){let h=uA[r],d=/RELIGIOUS/.test(n)||/Church|Cathedral/.test(r)&&!/FAMILY|CONDO/.test(n),u=/FAMILY|BED|ROOMING/.test(n)||/CONDOMINIUMS|CONDO MASTER/.test(n)&&e<13,f=/WAREHOUSE|MANUF|AUXIL|TRANSPORT|WHOLES|INDUSTRIAL/.test(n)&&!i,p=h?h[3]:oA(t),x=/FOUR|5 TO|11 TO|21/.test(n),g;h?g=Ae[h[0]]:u&&p<3?g=c<(x?.42:/THREE/.test(n)?.12:.05)+(s?.22:0)+(p===0?.15:0)?Ae.brick:c>.84&&p>0?Ae.shingle:Ae.clapboard:u?g=e>14?c<.55?Ae.brick:Ae.panel:c<.1?Ae.brick:Ae.clapboard:d?g=c<.7?Ae.brick:Ae.stone:f?g=p<3?Ae.brick:c<.7?Ae.panel:Ae.concrete:p<3?g=o&&!i&&e<13&&c>.4?Ae.clapboard:e>28?Ae.stone:c<.82?Ae.brick:Ae.stone:p===3?g=c<.5?Ae.brick:Ae.concrete:g=c<.42?Ae.brick:c<.72?Ae.panel:e>14&&c>.86?Ae.glass:Ae.concrete;let m=e<4&&!d?li.plain:d?li.church:u?li.home:f?li.works:/RETAIL|MULTI-USE|HOTEL|COMMERCIAL CONDOS|OFFICE/.test(n)?li.shops:li.block,v=h?qt(h[4]):g===Ae.brick?Ns(fA,a):g===Ae.stone?Ns(pA,a):g===Ae.concrete?Ns(mA,a):g===Ae.panel?Ns(f?xA:gA,a):g===Ae.glass?qt("#5e7078"):g===Ae.shingle?Ns(ci(["#9b8f7d","#857a6b","#a7a294","#75706a","#8d9a92"]),a):Ns(dA[p],a),_=g===Ae.clapboard||g===Ae.shingle,y=_?p===4&&l<.5?MA:bA:r==="Park Street Row"?wA:g===Ae.panel||g===Ae.glass||p>2?EA:SA;return{mat:g,style:p,kind:m,col:v,trim:y,wood:_,home:u,church:d,fact:h,front:h?.[5]?Ae[h[5]]:g,slope:p<2&&!_?Ns(_A,l):Ns(vA,l),flat:Ns(yA,l)}}function Jx(n,t,e){if(n.kind===li.church)return Math.max(4,Math.min(t,11));let i=n.home?3:n.style<3?3.9:3.6,s=e>0&&t/e>2.4&&t/e<5?Math.floor(e):0;return Math.max(2.4,t/(s||Math.max(1,Math.round(t/i))))}var jx=(n,t,e)=>n.kind+8*(t?n.front:n.mat)+64*n.style+320*t+e*.9;var Yi=n=>{let t=parseInt(n.slice(1),16),e=i=>(i/=255,i<=.04045?i/12.92:((i+.055)/1.055)**2.4);return[e(t>>16),e(t>>8&255),e(t&255)]},Tl=Yi("#c6b8a1"),TA=Yi("#d8cfbd"),Tp=Yi("#484a52"),qn=Yi("#33353b"),wu=Yi("#8d8c87"),Qx=Yi("#9b8871"),Ap=Yi("#8e8f8c"),Rp=Yi("#5e7078"),AA=Yi("#73757a"),Eu=Yi("#a79b88"),tv=Yi("#b9b6ae"),Ii=[0,0,-1,0],Al=[0,0,-1,2],Rl=264,ev=288,Tu=256,Cl=297,nv=[1,0,1,1,0,1,1,0,1],xn=3.4,tn=10.2,hr=13.3,ne=.3,ur=ne+14.38,Xr=ur+3.05;function iv(n,t,e,i){let[s,,r,o]=t,a=Math.hypot(r[0]-o[0],r[1]-o[1]),c=Math.hypot(s[0]-o[0],s[1]-o[1]),l=[(r[0]-o[0])/a,(r[1]-o[1])/a],h=[(s[0]-o[0])/c,(s[1]-o[1])/c],d=(C,B)=>[o[0]+l[0]*C+h[0]*B,o[1]+l[1]*C+h[1]*B],u=a/9,f=0,p=.5,x=0,g=(C,B,G,T)=>{let W=[0,1,2].map(D=>C[1][D]-C[0][D]),O=[0,1,2].map(D=>C[2][D]-C[0][D]),Y=(W[1]*O[2]-W[2]*O[1])*B[0]+(W[2]*O[0]-W[0]*O[2])*B[1]+(W[0]*O[1]-W[1]*O[0])*B[2],q=C.map((D,Z)=>n.v(D[0],D[1],D[2],B[0],B[1],B[2],G,Array.isArray(T)&&Array.isArray(T[0])?T[Z]:T));Y>0?(n.tri(q[0],q[1],q[2]),n.tri(q[0],q[2],q[3])):(n.tri(q[0],q[2],q[1]),n.tri(q[0],q[3],q[2]))},m=C=>({o:[0,C],a:[1,0],n:[0,-1]}),v=C=>({o:[0,C],a:[1,0],n:[0,1]}),_=C=>({o:[C,0],a:[0,1],n:[-1,0]}),y=C=>({o:[C,0],a:[0,1],n:[1,0]}),M=(C,B,G,T,W,O,Y,q=0)=>{let D=(et,rt)=>{let U=d(C.o[0]+C.a[0]*et+C.n[0]*q,C.o[1]+C.a[1]*et+C.n[1]*q);return[U[0],f+rt,U[1]]},Z=[l[0]*C.n[0]+h[0]*C.n[1],0,l[1]*C.n[0]+h[1]*C.n[1]],F=Math.abs(G-B),tt=Y==null?Ii:Y===Cl?[[.75,.3],[1.95,.3],[1.95,2.7],[.75,2.7]].map(([et,rt])=>[et,rt,2.7,Cl+p*.9,[3,99,0,-9]]):[[0,T],[F,T],[F,W],[0,W]].map(([et,rt])=>[et+3,rt,20,Y+p*.9,[xn,20,0,-9]]);g([D(B,T),D(G,T),D(G,W),D(B,W)],Z,O,tt),x=Math.max(x,f+W)},S=(C,B,G,T,W,O,Y=Ii,q=1)=>g([[C,G],[B,G],[B,T],[C,T]].map(([D,Z])=>{let F=d(D,Z);return[F[0],f+W,F[1]]}),[0,q,0],O,Y),b=(C,B,G,T,W,O,Y,q,D=Ii,Z)=>{B<C&&([C,B]=[B,C]),M(m(G),C,B,W,O,Y,q),M(v(T),C,B,W,O,Y,q),M(_(C),G,T,W,O,Y,q),M(y(B),G,T,W,O,Y,q),S(C,B,G,T,O,Y,D),Z&&S(C,B,G,T,W,Y,Ii,-1)},w=(C,B,G,T,W,{halves:O=1,sill:Y,bar:q=!0}={})=>{p=(p*7.31+.137)%1,M(C,B-G/2-.07,B+G/2+.07,T-.07,T+W+.07,qn,null,.03);for(let D=0;D<O;D++){let Z=G/O,F=B-G/2+Z*D+(D?.04:0),tt=B-G/2+Z*(D+1)-(D<O-1?.04:0);M(C,F,tt,T,T+W,Rp,Cl,.05),q&&M(C,F,tt,T+W*.5-.03,T+W*.5+.03,qn,null,.065)}Y&&M(C,B-G/2-.16,B+G/2+.16,T-.2,T-.06,TA,null,.07)},P=(C,B,G,T,W)=>{let O=Math.hypot(B-C,T-G),Y=Math.max(1,Math.round(O/1.7)),q=.025;for(let D of i?[1.02]:[1.02,.76,.5,.24])b(Math.min(C,B)-q,Math.max(C,B)+q,Math.min(G,T)-q,Math.max(G,T)+q,W+D,W+D+(D>1?.07:.03),qn,null,Ii,!0);for(let D=0;D<=Y;D++){let Z=C+(B-C)*D/Y,F=G+(T-G)*D/Y;b(Z-.03,Z+.03,F-.03,F+.03,W,W+1.02,qn,null)}},A=nv.map((C,B)=>e.h(...d((B+.5)*u,ne-1.2))),L=[[0],[1,2],[3],[4,5],[6],[7,8]].flatMap(C=>C.map(()=>C.reduce((B,G)=>B+A[G],0)/C.length+.15));nv.forEach((C,B)=>{f=L[B],p=(B*.618+.21)%1;let G=B*u,T=G+u,W=ht=>C?T-ht:G+ht,O=(ht,$t)=>C?[T-$t,T-ht]:[G+ht,G+$t],Y=m(ne),q=v(ur),D=-1.6,[Z,F]=O(3.9,6.4),[tt,et]=O(.79,3.14);M(Y,G,Z,D,2.75,Tl,Rl),M(Y,F,T,D,2.75,Tl,Rl),M(Y,G,T,2.75,tn,Tl,Rl),M(Y,Z,F,D,0,tv,null),M(y(Z),ne,ne+1.2,0,2.75,Eu,null),M(_(F),ne,ne+1.2,0,2.75,Eu,null),M(m(ne+1.2),Z,F,0,2.75,Eu,null),S(Z,F,ne,ne+1.2,2.75,Eu,Ii,-1),S(Z,F,ne-.9,ne+1.2,.02,tv);let rt=m(ne+1.2),U=W(5.15);M(rt,U-.56,U+.56,0,2.7,qn,null,.02),M(rt,U-.46,U+.46,2.28,2.62,Rp,Cl,.04),M(rt,U-.3,U+.3,1.05,2,Rp,Cl,.04),b(...O(3.62,6.62),ne-.6,ne,2.98,3.2,Tp,null,Ii,!0);for(let ht of[1,2])for(let $t of[4.36,5.9])w(Y,W($t),.82,ht*xn+.5,2.37,{sill:!0});b(tt,et,ne-.91,ne,D,tn+.2,Tp,ev);for(let ht of[0,1,2])w(m(ne-.91),(tt+et)/2,1.7,ht*xn+.75,2.08,{halves:2});if(!i)for(let ht of[1,2])for(let $t of[-1,1])M(m(ne-.91),(tt+et)/2+$t*.44-.36,(tt+et)/2+$t*.44+.36,ht*xn-.32,ht*xn+.42,qn,null,.02);b(tt-.28,et+.28,ne-1.19,ne-.3,tn+.2,tn+.95,qn,null,Ii,!0),b(G,T,ne-.3,ne+.35,tn,tn+.8,qn,null,Ii,!0),M(_(G),ne,ur,D,tn,Tl,Rl),M(y(T),ne,ur,D,tn,Tl,Rl),M(q,G,T,D,tn,wu,Tu),S(G,T,ne,ur,tn,Ap,Al);let Q=(G+T)/2;if(M(q,Q-2.52,Q+2.52,-.1,2.52,qn,null,.02),M(q,Q-2.42,Q+2.42,-.1,2.42,AA,null,.04),!i)for(let ht of[.55,1.15,1.75])M(q,Q-2.42,Q+2.42,ht,ht+.04,qn,null,.05);w(q,W(1.62),.75,xn+1,1.35,{bar:!1}),w(q,W(4.95),1.95,xn+.1,2.3,{halves:2,bar:!1});for(let ht of[1.72,4.95])w(q,W(ht),2.1,2*xn+.85,1.5,{halves:2,bar:!1});b(G,T,ur,Xr,xn-.3,xn-.02,qn,null,Ii,!0),S(G,T,ur,Xr,xn,Qx);for(let ht of[G+.2,T-.2])b(ht-.14,ht+.14,Xr-.34,Xr-.06,D,xn-.3,qn,null);P(G+.12,T-.12,Xr-.06,Xr-.06,xn);for(let ht of B?[T]:[G,T])b(ht-.1,ht+.1,ur,Xr,xn-.3,xn+1.9,wu,Tu);S(G+.1,T-.1,ne+1.03,ne+8.1,tn+.06,Qx),P(G+.1,T-.1,ne+1.03,ne+1.03,tn);for(let ht of B?[T]:[G,T])b(ht-.09,ht+.09,ne+1.03,ne+5.4,tn,tn+1.15,qn,null);let ut=ne+8.1,st=ne+13.7,[ft,kt]=O(3.8,u);b(G+.05,T-.05,ut,st,tn,hr,wu,Tu),b(ft+.05,kt-.05,ne+5.4,ut,tn,hr,wu,Tu),b(G,T,ut-.25,st+.25,hr,hr+.25,qn,null,Al,!0),b(ft,kt,ne+5.2,ut-.25,hr,hr+.25,qn,null,Al,!0),S(G,T,ut-.25,st+.25,hr+.27,Ap,Al),S(ft,kt,ne+5.2,ut-.25,hr+.27,Ap,Al),w(m(ut),W(2.62),1.95,tn+.12,2.3,{halves:2,bar:!1}),w(m(ut),W(.98),.75,tn+.8,1.5,{bar:!1}),w(v(st),W(3.3),3,tn+.85,1.5,{halves:3,bar:!1})}),f=L[8];let I=y(a),$=_(0);b(a,a+.72,ne+6.2,ne+9.6,xn-.4,tn+.2,Tp,ev,Ii,!0),b(a,a+.95,ne+5.95,ne+9.85,tn+.2,tn+.8,qn,null,Ii,!0);for(let C of[1,2]){w(y(a+.72),ne+7.9,2.4,C*xn+.7,2.05,{halves:2});for(let B of[2,4.5,12.4])w(I,ne+B,.82,C*xn+.5,2.37,{sill:!0})}for(let C of[2,4.5])w(I,ne+C,.82,.7,1.9,{sill:!0});w(I,ne+11,1.5,tn+.8,1.5,{halves:2,bar:!1}),f=L[0];for(let C of[0,1,2])for(let B of[2.2,11])w($,ne+B,.82,C*xn+(C?.5:.9),C?2.37:1.7,{sill:!0});return x}var Yo=n=>Uint8Array.from(atob(n),t=>t.charCodeAt(0)),en=n=>n/10,_i=n=>{let t=[];for(let e=0;e<n.length;e+=2)t.push([n[e]/10,n[e+1]/10]);return t},Un=(n,t,e)=>{let i=!1;for(let s=0,r=n.length-1;s<n.length;r=s++){let o=n[s],a=n[r];o[1]>e!=a[1]>e&&t<(a[0]-o[0])*(e-o[1])/(a[1]-o[1])+o[0]&&(i=!i)}return i},ii=n=>{let t=Math.sin(n*127.1+311.7)*43758.5453;return t-Math.floor(t)};function rv(n,t=[]){let[e,i,s,r]=n.meta.frame,[o,a,c]=n.meta.grid,l=new Int16Array(Yo(n.terrain).buffer);for(let g=0;g<t.length;g+=2)l[t[g]]=t[g+1];let h=(g,m)=>{let v=Math.min(o-1.001,Math.max(0,(g-e)/c)),_=Math.min(a-1.001,Math.max(0,(m-i)/c)),y=v|0,M=_|0,S=v-y,b=_-M,w=M*o+y,P=l[w],A=l[w+1],L=l[w+o],I=l[w+o+1];return(S+b<=1?P+(A-P)*S+(L-P)*b:I+(L-I)*(1-S)+(A-I)*(1-b))/10},d=new Float32Array(o*a*3),u=new Float32Array(o*a*2),f=new Uint32Array((o-1)*(a-1)*6);for(let g=0,m=0;g<a;g++)for(let v=0;v<o;v++,m++)d.set([e+v*c,l[m]/10,i+g*c],m*3),u.set([v*c/s,1-g*c/r],m*2);let p=0;for(let g=0;g<a-1;g++)for(let m=0;m<o-1;m++){let v=g*o+m;f.set([v,v+o,v+1,v+1,v+o,v+o+1],p),p+=6}let x=new Je;return x.setAttribute("position",new ln(d,3)),x.setAttribute("uv",new ln(u,2)),x.setIndex(new ln(f,1)),x.computeVertexNormals(),{geo:x,h,x0:e,z0:i,W:s,H:r}}function ov(n,t,e,i){let s=document.createElement("canvas");s.width=s.height=i;let r=s.getContext("2d"),o=i/e.W,a=i/e.H,c=u=>{r.moveTo((en(u[0])-e.x0)*o,(en(u[1])-e.z0)*a);for(let f=2;f<u.length;f+=2)r.lineTo((en(u[f])-e.x0)*o,(en(u[f+1])-e.z0)*a);r.closePath()},l=(u,f)=>{r.fillStyle=f,r.beginPath(),u.forEach(c),r.fill("evenodd")},h=u=>{r.globalCompositeOperation="source-over",r.fillStyle="#e8dcb4",r.fillRect(0,0,i,i),l(n.pen,u?"#dcdcd4":"#c6c7b8"),t.forEach((f,p)=>l(f[0],u?u(f,p):RA(f))),u||n.parks.forEach(f=>l(f,"#86aa60")),r.lineWidth=Math.max(.6,.5*o),r.strokeStyle=u?"rgba(255,255,255,.75)":"rgba(60,60,45,.14)",r.beginPath(),t.forEach(f=>f[0].forEach(c)),r.stroke(),r.save(),r.shadowColor="rgba(20,24,28,.5)",r.shadowBlur=4.5*o,r.fillStyle="rgba(40,42,44,.55)",r.beginPath(),n.buildings.forEach(f=>c(f[0][0])),r.fill(),r.restore(),r.globalCompositeOperation="destination-out",n.ocean.forEach(f=>l(f,"#000")),r.globalCompositeOperation="source-over"},d=new Dr(s);return d.colorSpace=In,d.anisotropy=8,{tex:d,draw:u=>{h(u),d.needsUpdate=!0}}}function RA(n){let t=n[3];return/PARKING/.test(t)?"#a3a7a6":/FAMILY|ROOMING|BED/.test(t)?"#a3b580":/VACANT|LAND BANK/.test(t)?"#a5aa7b":/CONDO/.test(t)?"#b4b99a":"#c8c5b7"}function av(n,t){let i=document.createElement("canvas");i.width=i.height=1024;let s=i.getContext("2d",{willReadFrequently:!0});s.beginPath();for(let o of n.ocean)for(let a of o){for(let c=0;c<a.length;c+=2)s[c?"lineTo":"moveTo"]((en(a[c])-t.x0)/t.W*1024,(en(a[c+1])-t.z0)/t.H*1024);s.closePath()}s.fill("evenodd");let r=s.getImageData(0,0,1024,1024).data;return(o,a)=>{let c=(o-t.x0)/t.W*1024|0,l=(a-t.z0)/t.H*1024|0;return c<0||l<0||c>=1024||l>=1024||r[(l*1024+c)*4+3]>127}}var Ue=class{constructor(){this.p=[],this.n=[],this.c=[],this.w=[],this.k=[],this.cut=[3,0,0,0],this.i=[]}v(t,e,i,s,r,o,a,c){if(this.p.push(t,e,i),this.n.push(s,r,o),this.c.push(a[0],a[1],a[2]),c){this.w.push(c[0],c[1],c[2],c[3]);let l=c[4]||this.cut;this.k.push(l[0],l[1],l[2],l[3])}return this.p.length/3-1}tri(t,e,i){this.i.push(t,e,i)}get count(){return this.p.length/3}build(t){let e=new Je;return e.setAttribute("position",new he(this.p,3)),e.setAttribute("normal",new he(this.n,3)),e.setAttribute("color",new ln(new Uint8Array(this.c.map(i=>Math.round(i*255))),3,!0)),t&&(e.setAttribute("wall",new he(this.w,4)),e.setAttribute("cut",new he(this.k,4))),e.setIndex(this.i),e}};var lv=qt("#84604f"),dr=[0,0,-1,0],Pl={slope:[0,0,-1,1],flat:[0,0,-1,2]},qo=qt("#8a4236"),Au=qt("#eeebe2"),Cp=qt("#4a4f52"),CA={"Portland Observatory":{sides:8,height:27,rings:[[5.5,0,qo],[4.45,5,qo],[4.05,8,qo],[3.6,11,qo],[3.1,15,qo],[2.45,19.8,qo],[2.9,20.3,Au],[2.9,21.5,Au],[1.65,21.5,Au],[1.65,24,Au],[1.9,24.1,Cp],[.5,26.2,Cp],[.12,27,Cp]]}},PA={"045  D001051":iv};function cv(n,t,e,i={},s={edges:[]},r=!1,o={}){let a=new Ue,c=[],l=hv(s);n.buildings.forEach((d,u)=>{if(o[u]===0)return;let[f,p,x,g,m,v,_,y,M]=d,S=i[u],b=S?null:o[u],w=_>0&&(v===1||v===0);b&&([m,_,v]=b);let P=S?5:v,A=t[p],L=A?A[3]:"",I=ii(u+1),$=ii(u*3.7+9),C=en(S?S[1]:m),B=a.i.length,G=en(x)-.8,T=S?en(S[0]):en(x+g)/2,W=a.count,O=_i(f[0]),Y=A&&(/^B-3|IS-FBC|WCZ|B-5/.test(A[10])||A[12]),q=S?S[2]===1:!!y,D=ii(u*1.9+4),Z=Ep({use:b?.[5]||L,year:A?.[7]||b?.[4]&&2022,h:C,core:A&&/^B-3|IS-FBC|WCZ|B-5/.test(A[10]),old:A?.[12],name:A?.[13]||"",tilted:q,r1:I,r2:$,r3:D}),{col:F,home:tt}=Z,et=q?Z.slope:Z.flat,rt=S?NA(S):y?Math.max(2.4,C-1.8):C,U=b?.[5]?rt:Jx(Z,rt,_),Q=fv(S?dv(S):y?_i(y):O,l),ut={k:Z,r:I,fh:U,front:Q,faces:l,trim:!r&&C>3,eave:q?.32:Z.style<3&&!Z.wood&&Z.kind!==li.works?.5:Z.style<3?.35:.1,drop:q?.24:Z.style<3?.6:.3},st=(At,Nt,le)=>{let ce=0;for(let V=0;V<At.length;V++){let jt=At[V],Jt=At[(V+1)%At.length];ce+=jt[0]*Jt[1]-Jt[0]*jt[1]}let Yt=ce>0!=!!le?At:At.slice().reverse();for(let V=0;V<Yt.length;V++){let jt=Yt[V],Jt=Yt[(V+1)%Yt.length],ge=Jt[0]-jt[0],gt=Jt[1]-jt[1],pe=Math.hypot(ge,gt);if(pe<.05)continue;let Ct=gt/pe,zt=-ge/pe,N=Ip(ut,jt,Jt,Ct,zt),E=(bt,ot)=>[bt,ot-T,pe,N,[U,Nt-T,0,-9]],K=a.v(jt[0],G,jt[1],Ct,0,zt,F,E(0,G)),pt=a.v(Jt[0],G,Jt[1],Ct,0,zt,F,E(pe,G)),ct=a.v(Jt[0],Nt,Jt[1],Ct,0,zt,F,E(pe,Nt)),xt=a.v(jt[0],Nt,jt[1],Ct,0,zt,F,E(0,Nt));a.tri(K,xt,ct),a.tri(K,ct,pt),ut.trim&&!y&&Lp(a,ut,jt,Jt,Nt,Nt,Ct,zt,pe,et)}},ft=dr,kt=q?Pl.slope:Pl.flat,ht=T+C,$t=A&&CA[A[13]],te=A&&PA[A[1]];if($t){let At=O.reduce((Nt,le)=>[Nt[0]+le[0]/O.length,Nt[1]+le[1]/O.length],[0,0]);ht=IA(a,At,T,G,$t,Math.atan2(O[0][1]-At[1],O[0][0]-At[0]))}else if(te&&!S)ht=te(a,O,e,r);else if(S)ht=LA(a,S,G,T,F,et,Z.slope,ut);else if(y){let At=_i(y),Nt=Math.hypot(At[2][0]-At[1][0],At[2][1]-At[1][1])/2,le=Math.min(3.4,Nt*.85),ce=ht-le*.75;st(At,ce),ht=ce+le;let Yt=At[1][0]-At[0][0],V=At[1][1]-At[0][1],jt=Math.hypot(Yt,V),Jt=Yt/jt*.35,ge=V/jt*.35,gt=(At[2][0]-At[1][0])/(2*Nt)*.35,pe=(At[2][1]-At[1][1])/(2*Nt)*.35,Ct=[[At[0][0]-Jt-gt,At[0][1]-ge-pe],[At[1][0]+Jt-gt,At[1][1]+ge-pe],[At[2][0]+Jt+gt,At[2][1]+ge+pe],[At[3][0]-Jt+gt,At[3][1]-ge+pe]],zt=[(Ct[0][0]+Ct[3][0])/2,(Ct[0][1]+Ct[3][1])/2],N=[(Ct[1][0]+Ct[2][0])/2,(Ct[1][1]+Ct[2][1])/2],E=ce-.18,K=(pt,ct,xt,bt)=>{let ot=new z(pt[0],E,pt[1]),at=new z(ct[0],E,ct[1]),St=new z(xt[0],ht,xt[1]),H=at.clone().sub(ot).cross(St.clone().sub(ot)).normalize(),dt=H.y<0?-1:1;H.multiplyScalar(dt);let nt=[[pt,E],[ct,E],[xt,ht],[bt,ht]].map(([Mt,yt])=>a.v(Mt[0],yt,Mt[1],H.x,H.y,H.z,et,kt));dt>0?(a.tri(nt[0],nt[1],nt[2]),a.tri(nt[0],nt[2],nt[3])):(a.tri(nt[0],nt[2],nt[1]),a.tri(nt[0],nt[3],nt[2]))};K(Ct[0],Ct[1],N,zt),K(Ct[3],Ct[2],N,zt);for(let[pt,ct,xt]of[[At[0],At[3],-1],[At[1],At[2],1]]){let bt=[Yt/jt*xt,0,V/jt*xt],ot=[(pt[0]+ct[0])/2,(pt[1]+ct[1])/2],at=[a.v(pt[0],ce,pt[1],...bt,F,ft),a.v(ct[0],ce,ct[1],...bt,F,ft),a.v(ot[0],ht-.1,ot[1],...bt,F,ft)];a.tri(...at),a.tri(at[0],at[2],at[1])}$>.45&&Ds(a,zt[0]*.72+N[0]*.28,ht-1,zt[1]*.72+N[1]*.28,.8,1.9,.8,lv,ft)}else{let At=f.slice(1).map(_i);st(O,ht),At.forEach(V=>st(V,ht,!0));let Nt=V=>V.map(jt=>new Dt(jt[0],jt[1])),le=is.triangulateShape(Nt(O),At.map(Nt)),ce=O.concat(...At),Yt=a.count;if(ce.forEach(V=>a.v(V[0],ht,V[1],0,1,0,et,kt)),le.forEach(([V,jt,Jt])=>{let ge=ce[V],gt=ce[jt],pe=ce[Jt];(gt[0]-ge[0])*(pe[1]-ge[1])-(gt[1]-ge[1])*(pe[0]-ge[0])>0?a.tri(Yt+V,Yt+Jt,Yt+jt):a.tri(Yt+V,Yt+jt,Yt+Jt)}),!tt&&C>9){let V=O.reduce((gt,pe)=>gt+pe[0],0)/O.length,jt=O.reduce((gt,pe)=>gt+pe[1],0)/O.length,Jt=0,ge=0;O.forEach((gt,pe)=>{let Ct=O[(pe+1)%O.length],zt=Math.hypot(Ct[0]-gt[0],Ct[1]-gt[1]);zt>Jt&&(Jt=zt,ge=Math.atan2(Ct[1]-gt[1],Ct[0]-gt[0]))}),Un(O,V,jt)&&Ds(a,V,ht,jt,5+I*4,2.4,4+$*3,qt("#b9b7b0"),ft,ge)}}if(S&&!$t){let At=S[6];if(At){let[Nt,le,ce,Yt,V]=At.map(en),jt=ht-4;Ds(a,Nt,jt,le,ce*2,Yt-jt,ce*2,F,ft,At[5]*Math.PI/180),V>Yt+1&&Pp(a,Nt,Yt,le,ce*1.05,V-Yt,et,ft)}}else if(M){let At=O.reduce((le,ce)=>[le[0]+ce[0]/O.length,le[1]+ce[1]/O.length],[0,0]),Nt=en(M);A[13].startsWith("Cath")?(Ds(a,At[0],ht,At[1],8,Nt*.42,8,F,ft),Pp(a,At[0],ht+Nt*.42,At[1],5.6,T+Nt-ht-Nt*.42,et,ft)):(Ds(a,At[0],ht,At[1],10,(T+Nt-ht)*.62,10,qt("#d6d0c2"),ft),Pp(a,At[0],ht+(T+Nt-ht)*.62,At[1],5,(T+Nt-ht)*.38,qt("#6f9a8d"),ft)),ht=T+Nt}S&&!$t&&!r&&UA(a,ut,S,T,C,q,tt);let Ut=O.map(At=>At[0]),Kt=O.map(At=>At[1]);c.push({i:c.length,p,ring:O,top:ht,base:T,h:$t?$t.height:M&&!S?en(M):C,method:$t?5:P,floors:w&&!b||b?.[1]?_:Z.kind===li.church||Z.kind===li.works||Z.kind===li.plain?0:Math.max(1,Math.round(rt/U)),counted:b?.[2]===9?"o":b?.[1]||w&&d[5]===0?"p":w&&!b?"c":"o",note:b?.[3]??-1,fact:Z.fact,start:W,end:a.count,tris:[B,a.i.length],box:[Math.min(...Ut),Math.min(...Kt),Math.max(...Ut),Math.max(...Kt)]})});let h=a.build(!0);return{geo:h,list:c,base:h.attributes.color.array.slice()}}function IA(n,t,e,i,{sides:s,rings:r},o){for(let a=1;a<r.length;a++){let[c,l]=r[a-1],[h,d,u]=r[a],f=a===1?i:e+l,p=d-l,x=c-h;for(let g=0;g<s;g++){let m=o+g/s*6.28319,v=o+(g+1)/s*6.28319,_=new z(Math.cos((m+v)/2)*Math.max(p,.01),x,Math.sin((m+v)/2)*Math.max(p,.01)).normalize(),y=(P,A,L)=>n.v(t[0]+Math.cos(A)*P,L,t[1]+Math.sin(A)*P,_.x,_.y,_.z,u,[0,0,-1,0]),M=y(c,m,f),S=y(c,v,f),b=y(h,v,e+d),w=y(h,m,e+d);n.tri(M,w,b),n.tri(M,b,S)}}return e+r[r.length-1][1]}function LA(n,[,,,t,e,i],s,r,o,a,c,l){let h=-1e9;for(let[d,u]of i){let f=u.map(S=>{let b=[];for(let w=0;w<S.length;w+=4)b.push([t/10+S[w]/100,e/10+S[w+1]/100,r+S[w+2]/100,S[w+3]]);return b}),p=d===null?s:r+d/100;f.forEach((S,b)=>S.forEach((w,P)=>{if(!w[3])return;let A=S[(P+1)%S.length],[L,I]=b?[A,w]:[w,A],$=I[0]-L[0],C=I[1]-L[1],B=Math.hypot($,C);if(B<.05)return;let G=C/B,T=-$/B,W=Ip(l,L,I,G,T),O=(I[2]-L[2])/B,Y=(tt,et,rt)=>n.v(tt[0],rt,tt[1],G,0,T,o,[et,rt-r,B,W,[l.fh,tt[2]-r,O,d===null?-9:d/100]]),q=Y(L,0,p),D=Y(I,B,p),Z=Y(I,B,I[2]),F=Y(L,0,L[2]);n.tri(q,F,Z),n.tri(q,Z,D),l.trim&&Lp(n,l,L,I,L[2],I[2],G,T,B,a)}));let x=S=>S.map(b=>new Dt(b[0],b[1])),g=f.flat(),m=[0,0,0],v=f[0];v.forEach((S,b)=>{let w=v[(b+1)%v.length];m[0]+=(S[2]-w[2])*(S[1]+w[1]),m[1]+=(S[1]-w[1])*(S[0]+w[0]),m[2]+=(S[0]-w[0])*(S[2]+w[2])});let _=Math.hypot(...m)||1,y=m[1]<0?-1/_:1/_,M=n.count;g.forEach(S=>{n.v(S[0],S[2],S[1],m[0]*y,m[1]*y,m[2]*y,Math.abs(m[1]*y)<.985?c:a,Math.abs(m[1]*y)<.985?Pl.slope:Pl.flat),h=Math.max(h,S[2])}),is.triangulateShape(x(v),f.slice(1).map(x)).forEach(([S,b,w])=>{let P=g[S],A=g[b],L=g[w];(A[0]-P[0])*(L[1]-P[1])-(A[1]-P[1])*(L[0]-P[0])>0?n.tri(M+S,M+w,M+b):n.tri(M+S,M+b,M+w)})}return h}function hv(n){let e=new Map,i=(s,r)=>s*4096+r;return n.edges.forEach(s=>{if(s.cls==="Interstate"||/Ramp|Bridge/.test(s.n))return;let r=_i(s.p);for(let o=1;o<r.length;o++){let a=r[o-1],c=r[o],l=Math.max(1,Math.ceil(Math.hypot(c[0]-a[0],c[1]-a[1])/5));for(let h=0;h<=l;h++){let d=[a[0]+(c[0]-a[0])*h/l,a[1]+(c[1]-a[1])*h/l],u=i(Math.floor(d[0]/20)+2048,Math.floor(d[1]/20)+2048);(e.get(u)||e.set(u,[]).get(u)).push(d)}}}),(s,r,o,a)=>{let c=42,l=Math.floor(s/20)+2048,h=Math.floor(r/20)+2048;for(let d=-2;d<=2;d++)for(let u=-2;u<=2;u++)for(let f of e.get(i(l+d,h+u))||[]){let p=f[0]-s,x=f[1]-r,g=Math.hypot(p,x);g<c&&p*o+x*a>g*.82&&(c=g)}return c<42?c:0}}var uv=n=>{let t=0;return n.forEach((e,i)=>{let s=n[(i+1)%n.length];t+=e[0]*s[1]-s[0]*e[1]}),t>0?1:-1},dv=([,,,n,t,e])=>e.filter(i=>i[0]===null).map(([,[i]])=>{let s=[];for(let r=0;r<i.length;r+=4)s.push([n/10+i[r]/100,t/10+i[r+1]/100,i[r+3]]);return s});function fv(n,t){let e=null,i=0;for(let s of Array.isArray(n[0]?.[0])?n:[n]){let r=uv(s);s.forEach((o,a)=>{if(o[2]===0)return;let c=s[(a+1)%s.length],l=c[0]-o[0],h=c[1]-o[1],d=Math.hypot(l,h);if(d<2.4)return;let u=h/d*r,f=-l/d*r,p=(o[0]+c[0])/2,x=(o[1]+c[1])/2,g=t(p,x,u,f);if(!g)return;let m=Math.min(d,14)/(g+6);m>i&&(i=m,e={x:p,z:x,nx:u,nz:f,L:d})})}return e}function NA([,,,,,n]){let t=[];for(let[s,[r]]of n)if(s===null)for(let o=0;o<r.length;o+=4){if(!r[o+3])continue;let a=(o+4)%r.length,c=Math.hypot(r[a]-r[o],r[a+1]-r[o+1])/100;c>.8&&t.push([Math.min(r[o+2],r[a+2])/100,c])}t.sort((s,r)=>s[0]-r[0]);let e=0,i=0;for(let s of t)e+=s[1];for(let s of t)if((i+=s[1])>=e*.55)return Math.max(2.4,s[0]);return 3}function Ip(n,t,e,i,s){let r=n.front,o=(t[0]+e[0])/2,a=(t[1]+e[1])/2,c=r&&Math.hypot(o-r.x,a-r.z)<.3;return jx(n.k,c?2:r&&i*r.nx+s*r.nz>.9||n.k.kind===li.shops&&n.faces(o,a,i,s)?1:0,n.r)}function Ru(n,t,e,i,s){let r=t.map(o=>n.v(o[0],o[1],o[2],e[0],e[1],e[2],i,s));n.tri(r[0],r[1],r[2]),n.tri(r[0],r[2],r[3])}function Lp(n,t,e,i,s,r,o,a,c,l){if(c<1.4)return;let h=t.eave,d=t.drop,u=(i[0]-e[0])/c,f=(i[1]-e[1])/c,p=Math.abs(r-s)/c<.08,x=p||s<r?h*.92:0,g=p||r<s?h*.92:0,m=(r-s)/c,v=[e[0]-u*x,e[1]-f*x],_=[i[0]+u*g,i[1]+f*g],y=s+.05-m*x,M=r+.05+m*g,S=o*h,b=a*h;Ru(n,[[v[0]+S,y-d,v[1]+b],[v[0]+S,y,v[1]+b],[_[0]+S,M,_[1]+b],[_[0]+S,M-d,_[1]+b]],[o,0,a],t.k.trim,dr),Ru(n,[[v[0],y,v[1]],[_[0],M,_[1]],[_[0]+S,M,_[1]+b],[v[0]+S,y,v[1]+b]],[0,1,0],t.k.wood?l:t.k.trim,dr)}var DA=(n,t)=>{let e=Math.max(1,Math.floor((n-.9)/2.6));return .45+((e<3?Math.floor(t*.999*e):Math.floor(e/2))+.5)*(n-.9)/e},sv=["#2f4a45","#7b2f2c","#2d3f5a","#3b3b3a","#8a7f6a","#4b5b3c"].map(qt),kA=qt("#a5a29a");function UA(n,t,e,i,s,r,o){let a=t.front,c=t.k,l=ii(t.r*977+3),h=ii(t.r*331+8);if(a&&o&&s>4&&a.L>2.6){let d=DA(a.L,t.r)-a.L/2,u=-a.nz,f=a.nx,p=a.x+u*d,x=a.z+f*d,g=Math.atan2(f,u),m=i;Ds(n,p+a.nx*.55,m-1.2,x+a.nz*.55,1.7,1.45,1.1,kA,dr,g),c.style<3&&Ds(n,p+a.nx*.45,m+2.62,x+a.nz*.45,1.8,.2,.9,c.trim,dr,g)}else if(a&&c.kind===li.shops&&c.style<4&&t.eave>.3&&a.L>4&&l<.45){let d=i+2.75,u=sv[h*sv.length|0],f=Math.min(a.L-1,9)/2,p=-a.nz,x=a.nx,g=(v,_,y)=>[a.x+p*v+a.nx*_,d+y,a.z+x*v+a.nz*_],m=[a.nx*.55,.83,a.nz*.55];Ru(n,[g(-f,0,.55),g(f,0,.55),g(f,1.25,0),g(-f,1.25,0)],m,u,dr),Ru(n,[g(-f,1.25,-.25),g(-f,1.25,0),g(f,1.25,0),g(f,1.25,-.25)],[a.nx,0,a.nz],u,dr)}if(o&&r&&c.style<3&&s>5){let d=null,u=0,f=0,p=0;for(let[,[y]]of e[5])for(let M=0;M<y.length;M+=4)u+=y[M],f+=y[M+1],p++,(!d||y[M+2]>d[2])&&(d=[y[M],y[M+1],y[M+2]]);let x=.3+h*.25,g=e[3]/10+(d[0]*(1-x)+u/p*x)/100,m=e[4]/10+(d[1]*(1-x)+f/p*x)/100,v=i+d[2]/100,_=dv(e)[0];e[5].some(([,[y]])=>{let M=[];for(let S=0;S<y.length;S+=4)M.push([e[3]/10+y[S]/100,e[4]/10+y[S+1]/100]);return y[2]>d[2]*.55&&Un(M,g,m)})&&_&&Ds(n,g,v-2.6,m,.75,3.4,.95,lv,dr,Math.atan2(_[1][1]-_[0][1],_[1][0]-_[0][0]))}}function pv(n,t,e,i,s,r,o,a){let c=new Ue,l=ii(o+1),h=Ep({...r,year:2026,r1:l,r2:ii(o*3.7+9),r3:ii(o*1.9+4)}),d=hv(a),u=uv(n)>0?n:n.slice().reverse(),f=(i-e-.6)/s,p={k:h,r:l,fh:f,front:fv(n,d),faces:d,trim:!0,eave:.1,drop:.3};u.forEach((g,m)=>{let v=u[(m+1)%u.length],_=v[0]-g[0],y=v[1]-g[1],M=Math.hypot(_,y),S=y/M,b=-_/M,w=Ip(p,g,v,S,b),P=(C,B,G)=>c.v(C[0],G,C[1],S,0,b,h.col,[B,G-e,M,w,[f,i-e,0,-9]]),A=P(g,0,t),L=P(v,M,t),I=P(v,M,i),$=P(g,0,i);c.tri(A,$,I),c.tri(A,I,L),Lp(c,p,g,v,i,i,S,b,M,h.flat)});let x=u.map(g=>c.v(g[0],i,g[1],0,1,0,h.flat,Pl.flat));for(let g=2;g<x.length;g++)c.tri(x[0],x[g],x[g-1]);return c.build(!0)}function Ds(n,t,e,i,s,r,o,a,c,l=0){let h=Math.cos(l),d=Math.sin(l),u=[t-s/2,t+s/2],f=[i-o/2,i+o/2],p=(x,g)=>{let m=g.map(v=>{let _=v[0]-t,y=v[2]-i;return n.v(t+_*h-y*d,v[1],i+_*d+y*h,x[0]*h-x[2]*d,x[1],x[0]*d+x[2]*h,a,c)});n.tri(m[0],m[1],m[2]),n.tri(m[0],m[2],m[3])};p([0,1,0],[[u[0],e+r,f[0]],[u[0],e+r,f[1]],[u[1],e+r,f[1]],[u[1],e+r,f[0]]]),p([1,0,0],[[u[1],e,f[1]],[u[1],e,f[0]],[u[1],e+r,f[0]],[u[1],e+r,f[1]]]),p([-1,0,0],[[u[0],e,f[0]],[u[0],e,f[1]],[u[0],e+r,f[1]],[u[0],e+r,f[0]]]),p([0,0,1],[[u[0],e,f[1]],[u[1],e,f[1]],[u[1],e+r,f[1]],[u[0],e+r,f[1]]]),p([0,0,-1],[[u[1],e,f[0]],[u[0],e,f[0]],[u[0],e+r,f[0]],[u[1],e+r,f[0]]])}function Pp(n,t,e,i,s,r,o,a){for(let c=0;c<8;c++){let l=c/8*6.2832,h=(c+1)/8*6.2832,d=(l+h)/2,u=[Math.cos(d)*.95,.3,Math.sin(d)*.95];n.tri(n.v(t+Math.cos(l)*s,e,i+Math.sin(l)*s,...u,o,a),n.v(t,e+r,i,...u,o,a),n.v(t+Math.cos(h)*s,e,i+Math.sin(h)*s,...u,o,a))}}function mv(n,t,e,i=[],s={}){i.forEach(T=>{n.edges[T].real=!0});let r=new Uint8Array(n.nodes.length);n.edges.forEach(T=>{T.real||(r[T.a]=r[T.b]=1)});let o=n.nodes.map(([T,W])=>e(en(T),en(W))?Math.max(9,t.h(en(T),en(W))):t.h(en(T),en(W)));n.edges.forEach((T,W)=>{let O=_i(T.p),Y=[];for(let F=0;F<O.length-1;F++){let tt=O[F],et=O[F+1],rt=Math.hypot(et[0]-tt[0],et[1]-tt[1]),U=Math.max(1,Math.ceil(rt/6));for(let Q=0;Q<U;Q++)Y.push([tt[0]+(et[0]-tt[0])*Q/U,tt[1]+(et[1]-tt[1])*Q/U])}Y.push(O[O.length-1]);let q=[0];for(let F=1;F<Y.length;F++)q.push(q[F-1]+Math.hypot(Y[F][0]-Y[F-1][0],Y[F][1]-Y[F-1][1]));let D=q[q.length-1]||1,Z=Y.some(F=>e(F[0],F[1]));T.y=Y.map((F,tt)=>{let et=q[tt]/D;return Z?Math.max(e(F[0],F[1])?-9:t.h(F[0],F[1]),o[T.a]*(1-et)+o[T.b]*et+Math.sin(et*Math.PI)*Math.min(3,D*.01)):t.h(F[0],F[1])}),T.lift=null;for(let[F,tt,et]of s.edges?.[W]||[]){let rt=F+tt*(et.length-1);T.lift??=new Uint8Array(Y.length),Y.forEach((U,Q)=>{if(q[Q]<F-.01||q[Q]>rt+.01)return;let ut=Math.min(et.length-1.001,(q[Q]-F)/tt),st=ut|0,ft=(et[st]+(et[st+1]-et[st])*(ut-st))/10;ft>T.y[Q]&&(T.y[Q]=ft),T.y[Q]-t.h(U[0],U[1])>1.5&&(T.lift[Q]=1)}),F<=tt&&(o[T.a]=Math.max(o[T.a],et[0]/10)),rt>=D-tt&&(o[T.b]=Math.max(o[T.b],et[et.length-1]/10))}T.P=Y,T.S=q,T.L=D,T.N=Y.map((F,tt)=>{let et=Y[Math.max(0,tt-1)],rt=Y[Math.min(Y.length-1,tt+1)],U=Math.hypot(rt[0]-et[0],rt[1]-et[1])||1;return[-(rt[1]-et[1])/U,(rt[0]-et[0])/U]})});let a=[0,1,0],c=(T,W,O,Y,q,D)=>{let Z=T.count;return W.P.forEach((F,tt)=>{let et=W.N[tt];for(let rt of[O,Y])T.v(F[0]+et[0]*rt,W.y[tt]+q,F[1]+et[1]*rt,...a,D);if(tt){let rt=Z+tt*2;T.tri(rt-2,rt-1,rt),T.tri(rt,rt-1,rt+1)}}),[Z,T.count]},l=(T,W,O,Y,q,D)=>{let Z=T.count;T.v(W,O,Y,...a,D);for(let F=0;F<=14;F++){let tt=F/14*6.2832;T.v(W+Math.cos(tt)*q,O,Y+Math.sin(tt)*q,...a,D),F&&T.tri(Z,Z+F+1,Z+F)}return[Z,T.count]},h=new Ue,d=new Ue,u=new Ue,f=qt("#777c7e"),p=qt("#84898b"),x=qt("#d6d2c7"),g=qt("#e2b93b"),m=qt("#eceae2"),v=new Float32Array(n.nodes.length),_=new Uint8Array(n.nodes.length),y=T=>T.cls==="Interstate"||/Ramp|Bridge|Route 77/.test(T.n);n.edges.forEach(T=>{T.hwy=y(T),_[T.a]++,_[T.b]++,v[T.a]=Math.max(v[T.a],T.w),v[T.b]=Math.max(v[T.b],T.w)}),n.edges.forEach((T,W)=>{let O=T.w/2;if(T.r=c(h,T,-O,O,T.hwy?.46:.37+W%5*.008,T.hwy?p:f),!T.real&&(T.hwy||c(d,T,-O-2.2,O+2.2,.1,x),T.cls!=="Local"&&T.L>14))if(T.lf&&T.lb){let q=(T.lb-T.lf)*.5*(T.w/(T.lf+T.lb));c(u,T,q-.3,q-.12,.56,g),c(u,T,q+.12,q+.3,.56,g)}else T.lf>1&&M(u,T,T.w,T.lf)});function M(T,W,O,Y){for(let q=1;q<Y;q++){let D=-O/2+O*q/Y;for(let Z=0;Z<W.P.length-1;Z+=2){let F=T.count;for(let tt of[Z,Z+1])for(let et of[D-.1,D+.1])T.v(W.P[tt][0]+W.N[tt][0]*et,W.y[tt]+.56,W.P[tt][1]+W.N[tt][1]*et,...a,m);T.tri(F,F+1,F+2),T.tri(F+2,F+1,F+3)}}}let S=n.nodes.map(([T,W],O)=>{let Y=en(T),q=en(W),D=n.edges;return _[O]>1?l(h,Y,o[O]+.41,q,v[O]/2,f):null});n.nodes.forEach(([T,W],O)=>_[O]>1&&r[O]&&l(d,en(T),o[O]+.09,en(W),v[O]/2+2,x));let b=new Ue,w=qt("#a9aaa5");n.edges.forEach(T=>{T.P.forEach((W,O)=>{if(!O)return;let Y=T.P[O-1],q=e(W[0],W[1])||e(Y[0],Y[1]);if(!(!q&&!(T.lift?.[O]&&T.lift[O-1]))){for(let D of[-1,1]){let Z=D*(T.w/2+(T.hwy?.5:2.4)),F=[Y[0]+T.N[O-1][0]*Z,Y[1]+T.N[O-1][1]*Z],tt=[W[0]+T.N[O][0]*Z,W[1]+T.N[O][1]*Z],et=[T.N[O][0]*D,0,T.N[O][1]*D],rt=[b.v(F[0],T.y[O-1]-1.3,F[1],...et,w),b.v(tt[0],T.y[O]-1.3,tt[1],...et,w),b.v(tt[0],T.y[O]+1,tt[1],...et,w),b.v(F[0],T.y[O-1]+1,F[1],...et,w)];b.tri(rt[0],rt[1],rt[2]),b.tri(rt[0],rt[2],rt[3])}q&&O%5===0&&Ds(b,W[0],-2,W[1],2,T.y[O]+.6,2,w)}})});let P=h.build(),A=new Uint8Array(h.count),L=T=>{T&&A.fill(1,T[0],T[1])};n.edges.forEach(T=>T.real&&L(T.r)),S.forEach((T,W)=>!r[W]&&L(T));let I=[];for(let T=0;T<h.i.length;T+=3)A[h.i[T]]||I.push(h.i[T],h.i[T+1],h.i[T+2]);let $=s.cell||2,C=new Map,B=(T,W)=>(T+4e4)*8e4+W+4e4;for(let T=0,W=s.lift||[];T<W.length;T+=3)C.set(B(W[T],W[T+1]),W[T+2]/10);return{lift:(T,W)=>C.get(B(Math.floor(T/$),Math.floor(W/$)))??null,road:P,all:P.index,part:new ln(new Uint32Array(I),1),walk:d.build(),mark:u.build(),deck:b.build(),nodeR:S,base:P.attributes.color.array.slice(),ny:o,ribbon:c}}function gv(n,t){let e=new Ue,i=qt("#8d8a80");for(let s of n.ocean)for(let r of s){let o=_i(r);for(let a=0;a<o.length;a++){let c=o[a],l=o[(a+1)%o.length],h=Math.hypot(l[0]-c[0],l[1]-c[1]);if(!h)continue;let d=p=>p[0]<=t.x0+1||p[1]<=t.z0+1||p[0]>=t.x0+t.W-1||p[1]>=t.z0+t.H-1;if(d(c)&&d(l))continue;let u=[(l[1]-c[1])/h,0,-(l[0]-c[0])/h],f=[[c,-2],[l,-2],[l,Math.max(.9,t.h(...l))+.1],[c,Math.max(.9,t.h(...c))+.1]].map(([p,x])=>e.v(p[0],x,p[1],...u,i));e.tri(f[0],f[1],f[2]),e.tri(f[0],f[2],f[3])}}return e.build()}function xv(n,t){let e=new Ue,i=qt("#8d8275");return n.rail.forEach(s=>{let r=_i(s);for(let o=0;o<r.length-1;o++){let a=r[o],c=r[o+1],l=Math.hypot(c[0]-a[0],c[1]-a[1]);if(!l)continue;let h=Math.ceil(l/8),d=-(c[1]-a[1])/l,u=(c[0]-a[0])/l;for(let f=0;f<h;f++){let p=[f,f+1].map(g=>[a[0]+(c[0]-a[0])*g/h,a[1]+(c[1]-a[1])*g/h]),x=e.count;for(let g of p)for(let m of[-1.3,1.3])e.v(g[0]+d*m,Math.max(1,t.h(...g))+.22,g[1]+u*m,0,1,0,i);e.tri(x,x+2,x+1),e.tri(x+2,x+3,x+1)}}}),e.build()}var OA=`
varying vec4 vL; varying vec4 vC; varying float vUp; varying vec3 vWP; flat varying float vK; uniform float uN,uS,uP; vec3 gE; float gW;
float h2(vec2 p){ p=fract(p*vec2(.1031,.1030)+.17); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x*7.13+p.y); }
float n2(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y); }
float rect(vec2 d,vec2 h,float a){ return clamp((h.x-d.x)/a+.5,0.,1.)*clamp((h.y-d.y)/a+.5,0.,1.); }
float bar(float d,float w,float a){ return clamp((w-abs(d))/a+.5,0.,1.)*min(1.,w*2./a); }
`,FA=`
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
}`;function Cu(n){let t=new _e({vertexColors:!0,roughness:.9});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,{uN:n.night,uS:n.snow,uP:n.plan}),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 wall,cut;varying vec4 vL,vC;varying float vUp;varying vec3 vWP;flat varying float vK;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vL=wall;vC=cut;vUp=normal.y;vK=wall.w;vWP=(modelMatrix*vec4(position,1.)).xyz;`),e.fragmentShader=e.fragmentShader.replace("#include <common>","#include <common>"+OA).replace("#include <color_fragment>","#include <color_fragment>"+FA).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(roughnessFactor,.22,gW);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=gE;`)},t}var BA={signalDelay:15},ks=class{constructor(t,e,i=!1){this.net=t;this.weight=e;this.bus=i}trees=new Map;usable(t){return this.bus||!t.busOnly}cost(t){return this.weight?this.weight(t):t.length/t.speed+(t.signal?BA.signalDelay:0)}toward(t){let e=this.trees.get(t);if(e)return e;let i=new Map([[t,0]]);e=new Int32Array(this.net.spec.nodes.length+1).fill(-1);let s=new Np;for(s.push(0,t);s.size;){let[r,o]=s.pop();if(!(r>(i.get(o)??1/0)))for(let a of this.net.into.get(o)??[]){if(!this.usable(a))continue;let c=r+this.cost(a);c<(i.get(a.from)??1/0)&&(i.set(a.from,c),e[a.from]=a.id,s.push(c,a.from))}}return this.trees.set(t,e),e}closest(t,e){let i=this.path(t,e);if(i)return i;let s=new Map(this.net.spec.nodes.map(h=>[h.id,h])),r=s.get(e);if(!r)return null;let o=new Map([[t,-1]]),a=[t],c=t,l=1/0;for(let h=0;h<a.length;h++){let d=a[h],u=s.get(d),f=(u.x-r.x)**2+(u.z-r.z)**2;f<l&&(l=f,c=d);for(let p of this.net.out.get(d)??[])!p.connector&&this.usable(p)&&!o.has(p.to)&&(o.set(p.to,p.id),a.push(p.to))}return c===t?null:this.path(t,c)}exit(t){let e=new Set([t]),i=[t];for(let s=0;s<i.length;s++){let r=i[s],o=(this.net.out.get(r)??[]).filter(a=>!a.connector&&this.usable(a));if(!o.length)return this.path(t,r);for(let a of o)e.has(a.to)||(e.add(a.to),i.push(a.to))}return null}path(t,e){if(t===e)return[];let i=this.toward(e),s=[],r=t;for(;r!==e;){let o=i[r];if(o===void 0||o<0||s.length>1e4)return null;s.push(o),r=this.net.edge(o).to}return s}},Np=class{keys=[];vals=[];get size(){return this.keys.length}push(t,e){let{keys:i,vals:s}=this,r=i.length;for(i.push(t),s.push(e);r>0;){let o=r-1>>1;if(i[o]<=t)break;i[r]=i[o],s[r]=s[o],r=o}i[r]=t,s[r]=e}pop(){let{keys:t,vals:e}=this,i=[t[0],e[0]],s=t.pop(),r=e.pop();if(t.length){let o=0;for(;;){let a=2*o+1;if(a>=t.length||(a+1<t.length&&t[a+1]<t[a]&&a++,t[a]>=s))break;t[o]=t[a],e[o]=e[a],o=a}t[o]=s,e[o]=r}return i}};function Il(n,t,e){let i=((e-n.offset)%n.cycle+n.cycle)%n.cycle;for(let s of n.phases){if(i<s.duration)return s.green.includes(t)?i>=s.duration-n.yellow?"yellow":"green":"red";i-=s.duration}return"red"}function Dp(n,t,e,i){return n!=="green"}var zA=[],fr={none:0,clearing:-1,noRoom:-2,walkers:-3},us={car:{length:4.5,minGap:1.5,headway:1,accel:2.5,comfortDecel:2.5,maxDecel:9,jam:.5},bus:{length:12,minGap:1.5,headway:1,accel:.9144,comfortDecel:.6096,maxDecel:7,jam:.5},truck:{length:7.1,minGap:1.5,headway:1,accel:1.3,comfortDecel:4,maxDecel:7,jam:.5}},vv=us.car,HA={car:0,bus:1,truck:2},nn=n=>us[n.kind],Ee=n=>us[n.kind].length,Zi={lookahead:60,gapCross:4,gapMerge:3,commitDecel:4,clearance:1,zipperWait:1,zipperSpeed:5,foresee:1.5},qr={patience:12,clear:1,react:.7,decel:2,creep:2,link:16},Oe={duration:2.5,politeness:.3,threshold:.2,safeDecel:4,mandatorySafeDecel:6,zone:120,zoneSeconds:15,aheadSeconds:30,letIn:25,letInDecel:3,letInSpeed:8,missAhead:2,noWeave:30,urge:1,minGap:1,waitAt:25,giveUp:20,everySteps:5},Yr=6,Mv=5,Pu={spacing:4,taper:12,stop:.5},_v=.5,kp={detour:60,giveUp:900,every:25},GA={anticipate:80},Ce=86400,pr={reach:.5,look:250,firstId:16777215},yv=n=>n*n*(3-2*n),Up=n=>n>0&&n<1?6*n*(1-n):0,bv={near:6,kink:.15},sn={zone:150,minGap:1,safeDecel:4,urgentDecel:8,courtesy:.5,courtesyAhead:150,maxSideways:20,blend:2,sideSpeed:2,seek:3,coopDecel:2,coopAhead:40,coopMinSpeed:2,zipperAt:5};function Iu(n,t){for(let e of n.openings){let i=((t-e.at+n.warn)%Ce+Ce)%Ce;if(i<n.warn)return"yellow";if(i<n.warn+e.duration)return"red"}return"green"}function Li(n,t,e,i,s){let{accel:r,comfortDecel:o,minGap:a,headway:c,maxDecel:l}=n,h=1-(t/e)**4;if(i===1/0)return r*h;let d=a+Math.max(0,t*c+t*s/(2*Math.sqrt(r*o)));return Math.max(-l,r*(h-(d/Math.max(i,.1))**2))}function Op(n,t){let e=1/0;for(let i=0;i<31;i++)t&1<<i&&(e=Math.min(e,Math.abs(i-n)));return e}var Ll=class{constructor(t,e=.2){this.net=t;this.dt=e;for(let i of t.edges.values())i.mergeInto&&this.ramps.set(i.mergeInto.id,[...this.ramps.get(i.mergeInto.id)??[],i]);for(let i of t.edges.values())this.lanes.set(i.id,Array.from({length:i.totalLanes},()=>[])),this.stats.set(i.id,{meters:0,delay:0,out:0,maxQueue:0})}t=0;count=0;blocked=0;laneChanges=0;finished=[];lanes=new Map;byId=new Map;work=new Map;blocksOn=new Map;leaving=new Map;kinked=new Map;speed0=new Map;blockSeq=1;stats=new Map;detours=0;missed=0;lost=0;merges=0;gaveUp=0;crossings=null;events=[];onStop;steps=0;pending=[];time=0;timetable=[];timed=new Set;nextId=pr.firstId;routerCache;ramps=new Map;addTrips(t){for(let e of t){if(e.route.length===0)throw new Error(`trip ${e.id} has no route`);if(e.route.some(i=>this.net.edge(i).busOnly))throw new Error(`trip ${e.id} uses a bus-only street`);for(let i=1;i<e.route.length;i++)if(this.net.edge(e.route[i-1]).to!==this.net.edge(e.route[i]).from)throw new Error(`trip ${e.id} route is not connected at position ${i}`)}this.pending.push(...t),this.pending.sort((e,i)=>e.depart-i.depart)}run(t){let e=this.t+t-1e-9;for(;this.t<e;)this.step()}step(){this.spawn(),this.serve(),this.control(),this.changeLanes(),this.merge(),this.accelerate(),this.move(),this.transfer(),this.steps%kp.every===0&&this.detour(),this.t+=this.dt,this.time+=this.dt,this.time>=Ce&&(this.time-=Ce),this.steps++}get clock(){return this.time}setClock(t){this.time=(t%Ce+Ce)%Ce;for(let e of this.timetable)e.due>this.t&&(e.due=this.dueAt(e.depart));this.timetable.sort((e,i)=>e.due-i.due)}schedule(t){let e=[];for(let i of t){let{route:s,stops:r}=this.prepare(i,e.length),o=i.id??this.nextId--;e.push(o),this.timetable.push({id:o,kind:i.kind,route:s,depart:i.depart,due:this.dueAt(i.depart),stops:r})}return this.timetable.sort((i,s)=>i.due-s.due),e}enter(t,e,i,s=0){let{stops:r}=this.prepare(t,t.id);if(!this.place(t.id,t.route,e,i,s,void 0,1,t.kind))return!1;let o=this.byId.get(t.id);return o.stops=r,this.timed.add(o),this.events.push({type:"depart",id:o.id,clock:this.time}),!0}unschedule(t){let e=new Set(t);this.timetable=this.timetable.filter(i=>!e.has(i.id));for(let i of e)this.remove(i)}prepare(t,e){let i=`scheduled vehicle ${t.id??e}`;if(t.route.length===0)throw new Error(`${i} has no route`);let s=t.route.map(o=>this.net.edge(o));for(let o=1;o<s.length;o++)if(s[o-1].to!==s[o].from)throw new Error(`${i} route is not connected at position ${o}`);let r=(t.stops??[]).map((o,a)=>{let c=this.net.edge(o.edge);if(!s.includes(c))throw new Error(`${i} stop ${a} is not on its route`);return{edge:c,s:Math.max(0,Math.min(o.s,c.length-pr.reach)),dwell:o.dwell}});return{route:s,stops:r}}dueAt(t){return this.t+((t-this.time)%Ce+Ce)%Ce}frame(t=0){let e=new Float32Array(this.count*Yr),i=0;for(let[s,r]of this.lanes){let o=this.net.edge(s);for(let a of r)for(let c of a){let l=Math.min(o.length,c.s+c.v*t),h=ni(o,c.lane),d=ni(o,c.from)-h,u=c.change>0?Math.min(1,Math.max(0,c.change-t)/Oe.duration):0,[f,p,x]=o.connector?ar(o,l):hs(o,l,h+d*yv(u)),g=c.blend>0?Math.min(1,Math.max(0,c.blend-t)/c.glide):0,m=yv(g),v=-c.bx*Up(g)/c.glide,_=-c.bz*Up(g)/c.glide,y=-d*Up(u)/Oe.duration+v*Math.sin(x)+_*Math.cos(x),M=x-Math.atan2(y,Math.max(c.v,2)),S=o.connector?.from??o,b=o.connector?S.length:l;e[i++]=c.id,e[i++]=f+c.bx*m,e[i++]=p+c.bz*m,e[i++]=M,e[i++]=S.base,e[i++]=S.reversed?S.fullLength-S.trimStart-b:S.trimStart+b}}return e}kinds(){let t=new Uint8Array(this.count),e=0;for(let i of this.lanes.values())for(let s of i)for(let r of s)t[e++]=HA[r.kind];return t}place(t,e,i,s,r,o,a=1,c="car",l=us[c].minGap){if(this.byId.has(t))return!1;let h=e.map(m=>this.net.edge(m)),d=h[i];if(!d||s<0||s>d.length||c!=="bus"&&h.some(m=>m.busOnly))return!1;let u=o??this.laneOn(d,h[i+1]);if(u<0||u>=d.totalLanes||u===d.bayLane&&s<d.bayStart)return!1;let f=this.lanesOf(d)[u],p=this.slot(f,s),x=f[p-1],g=f[p];return x&&x.s-s<Ee(x)+l||g&&s-g.s<us[c].length+l||l>0&&this.crowded(d,u,s,us[c].length)?!1:(f.splice(p,0,this.car(t,this.t,h,i,u,s,Math.min(r,d.speed*a),a,c)),!0)}crowded(t,e,i,s){let r=s+us.bus.length,o=a=>{let[c,l]=hs(t,i,ni(t,e));for(let h of this.net.junctions.get(a)??[])for(let d of this.lanes.get(h.id)?.[0]??[]){let[u,f]=ar(h,d.s);if(Math.hypot(u-c,f-l)<s+Ee(d))return!0}return!1};return i<r&&o(t.from)||t.length-i<r&&o(t.to)}remove(t){let e=this.byId.get(t);if(!e)return;let i=this.lanesOf(e.route[e.idx])[e.lane];return i.splice(i.indexOf(e),1),this.byId.delete(t),this.held.delete(t),this.timed.delete(e),this.count--,e}block(t,e,i,s){let r=this.net.edge(t),o=this.blockSeq++,a={id:o,edge:t,lane:e,s0:Math.max(0,Math.min(i,s)),s1:Math.min(r.length,Math.max(i,s))};return this.work.set(o,a),this.blocksOn.set(t,[...this.blocksOn.get(t)??[],a]),o}unblock(t){let e=this.work.get(t);if(!e)return;this.work.delete(t);let i=this.blocksOn.get(e.edge).filter(s=>s!==e);i.length?this.blocksOn.set(e.edge,i):this.blocksOn.delete(e.edge)}setSpeed(t,e){let i=this.net.edge(t);this.speed0.has(t)||this.speed0.set(t,i.speed),i.speed=e??this.speed0.get(t)}marks(){let t=[];for(let e of this.work.values()){let i=this.net.edge(e.edge),s=ni(i,e.lane),r=i.laneWidth/2,o=e.lane===i.totalLanes-1&&e.lane>0?r:-r,a=(h,d)=>{let[u,f,p]=hs(i,h,d);t.push(u,f,p,i.base,i.reversed?i.fullLength-i.trimStart-h:i.trimStart+h)},c=Math.min(Pu.taper,e.s0),l=Math.max(1,Math.round(c/Pu.spacing));for(let h=0;h<l;h++)a(e.s0-c*(1-h/l),s-o+2*o*(h/l));for(let h=e.s0;h<=e.s1+.01;h+=Pu.spacing)a(h,s+o)}return Float32Array.from(t)}blockAhead(t,e,i){let s;for(let r of this.blocksOn.get(t.id)??[])r.lane===e&&r.s0>i-1&&(!s||r.s0<s.s0)&&(s=r);return s}blockedLanes(t,e,i,s){let r=0;for(let o of this.blocksOn.get(t.id)??[])o.s1+s>=e&&o.s0<=e+i&&(r|=1<<o.lane);return r}obstacle(t,e,i){let s=this.blockAhead(e,t.lane,t.s);if(!s)return;let r=s.s0-t.s;t.a=Math.min(t.a,Li(nn(t),t.v,i,Math.max(.1,r),t.v)),t.room=Math.min(t.room,Math.max(0,r-Pu.stop))}carryOver(t){let e=l=>`${l.base}:${l.from}:${l.to}`,i=new Map;for(let l of this.net.edges.values())l.connector||i.set(e(l),l);let s=new ks(this.net);this.t=t.t,this.time=t.time,this.onStop??=t.onStop,this.events.push(...t.events);let r=0,o=0,a=0,c=[...t.byId.values()].sort((l,h)=>h.s-l.s);for(let l of c){let h=!!l.route[l.idx].connector,d=l.route.slice(l.idx+(h?1:0)).filter(M=>!M.connector),u=i.get(e(d[0]));if(!u){a++;continue}let f=d.slice(1).map(M=>i.get(e(M))),p=[u.id,...f.map(M=>M?.id??-1)],x=f.every((M,S)=>M&&M.from===(S?f[S-1]:u).to);if(!x){let M=l.route[l.route.length-1].to,S=s.closest(u.to,M);p=S?[u.id,...S]:null}if(!p){a++;continue}let g=h?l.route[l.idx].connector:void 0,m=g&&i.get(e(g.from));g&&m&&(p=[this.net.connector(m,g.srcLane,u).id,...p]);let v=g?m?0:g.dstLane:Math.min(l.lane,u.totalLanes-1);if(!this.place(l.id,p,0,g?m?Math.min(l.s,this.net.edge(p[0]).length):0:Math.min(l.s,u.length),l.v,v===u.bayLane&&l.s<u.bayStart?0:v,l.speedFactor,l.kind,0)){a++;continue}let y=this.byId.get(l.id);y.depart=l.depart,y.dist=l.dist,y.stopped=l.stopped,t.timed.has(l)&&(y.stops=this.remap(l.stops,i,e),y.next=l.next,y.dwell=l.dwell,this.timed.add(y)),x?r++:o++}for(let l of t.timetable){let h=l.route.map(u=>i.get(e(u))),d=h.every((u,f)=>u&&(!f||h[f-1].to===u.from))?h:null;if(!d&&h[0]){let u=s.closest(h[0].to,l.route[l.route.length-1].to);d=u&&[h[0],...u.map(f=>this.net.edge(f))]}d&&this.timetable.push({...l,route:d,stops:this.remap(l.stops,i,e)})}return this.nextId=Math.min(this.nextId,t.nextId),{kept:r,rerouted:o,dropped:a}}remap(t,e,i){return t.map(s=>{let r=s.edge&&e.get(i(s.edge));return{...s,edge:r,s:r?Math.max(0,Math.min(s.s,r.length-pr.reach)):s.s}})}laneOn(t,e){let i=Is(t,e),s=this.lanesOf(t),r=0,o=-1;for(let a=0;a<t.lanes;a++){if(!(i&1<<a))continue;let c=s[a],l=c.length?c[c.length-1].s:1/0;l>o&&(o=l,r=a)}return r}car(t,e,i,s,r,o,a,c,l="car"){let h={id:t,depart:e,route:i,idx:s,lane:r,s:o,v:a,a:0,speedFactor:c,hold:!1,yield:!1,waitingFor:fr.none,stuck:0,from:r,change:0,dist:0,stopped:0,bx:0,bz:0,blend:0,glide:1,room:1/0,signal:-1,kind:l,stops:zA,next:0,dwell:0};return this.byId.set(t,h),this.count++,h}findLeaving(){this.leaving.clear();for(let t of this.byId.values())t.change>0&&t.from!==t.lane&&this.leaver(t.route[t.idx].id,t)}leaver(t,e){let i=this.leaving.get(t);i?i.push(e):this.leaving.set(t,[e])}crossing(t,e,i){let s=this.leaving.get(t);if(!s)return!1;for(let r of s)if(!(r===i||r.change<=0||r.from!==e)&&(r.s>i.s?r.s-Ee(r)-i.s:i.s-Ee(i)-r.s)<Oe.minGap)return!0;return!1}gapTo(t,e,i){let s=i.s-Ee(i)-e.s;if(s>=bv.near||!this.kinks(t))return s;let r=t.connector?0:ni(t,e.lane),[o,a]=hs(t,e.s,r),[c,l]=hs(t,i.s,r);return Math.min(s,Math.hypot(c-o,l-a)-Ee(i))}kinks(t){let e=this.kinked.get(t.id);if(e===void 0){let i=t.points;e=!1;for(let s=2;s<i.length&&!e;s++)e=Math.abs($o(ai(i[s-1],i[s])-ai(i[s-2],i[s-1])))>bv.kink;this.kinked.set(t.id,e)}return e}aside(t,e,i){let s=this.leaving.get(e.id);if(s){let r;for(let o of s)o!==t&&o.change>0&&o.from===t.lane&&o.s>t.s&&(!r||o.s<r.s)&&(r=o);r&&this.brakeFor(t,r,i)}if(t.change>0&&t.from!==t.lane){let r=this.lanes.get(e.id)[t.from],o=r?.[this.slot(r,t.s)-1];o&&o!==t&&this.brakeFor(t,o,i)}}brakeFor(t,e,i){t.a=Math.min(t.a,Li(nn(t),t.v,i,e.s-Ee(e)-t.s,t.v-e.v))}slot(t,e){let i=0;for(;i<t.length&&t[i].s>=e;)i++;return i}spawn(){let t=new Set;for(let i=0;i<this.timetable.length&&this.timetable[i].due<=this.t;){let s=this.timetable[i],r=s.route[0],o=us[s.kind],a=this.laneOn(r,s.route[1]),c=this.lanesOf(r)[a],l=c[c.length-1];if(t.has(r)||this.raised(r)||this.byId.has(s.id)||l&&l.s<Ee(l)+o.minGap||this.arriving(r,a,o.length)){t.add(r),i++;continue}let h=this.car(s.id,this.t,s.route,0,a,0,l?Math.min(l.v,r.speed):r.speed,1,s.kind);h.stops=s.stops,c.push(h),this.timed.add(h),this.timetable.splice(i,1),this.events.push({type:"depart",id:h.id,clock:this.time})}let e=0;for(;e<this.pending.length&&this.pending[e].depart<=this.t;){let i=this.pending[e],s=i.route.map(h=>this.net.edge(h)),r=s[0],o=this.laneOn(r,s[1]),a=this.lanes.get(r.id)[o],c=a[a.length-1];if(this.raised(r)||c&&c.s<Ee(c)+vv.minGap||this.arriving(r,o,vv.length)){e++;continue}let l=i.speedFactor??1;a.push(this.car(i.id,i.depart,s,0,o,0,c?Math.min(c.v,r.speed*l):r.speed*l,l)),this.pending.splice(e,1)}}serve(){for(let t of this.timed){if(t.dwell>0){t.dwell-=this.dt,t.dwell<=1e-9&&this.leave(t);continue}this.nextStop(t)!==t.idx||t.v>Math.min(_v,nn(t).comfortDecel*this.dt)||t.stops[t.next].s-t.s>pr.reach||(this.events.push({type:"stop",id:t.id,stop:t.next,clock:this.time}),t.dwell=this.onStop?this.onStop(t,t.next,this.time):t.stops[t.next].dwell,t.dwell>0||this.leave(t))}}leave(t){t.dwell=0,this.events.push({type:"leave",id:t.id,stop:t.next,clock:this.time}),t.next++}nextStop(t){for(;t.next<t.stops.length;t.next++){let e=t.stops[t.next];if(!e.edge)continue;if(t.route[t.idx]===e.edge&&t.s<=e.s+pr.reach)return t.idx;let i=t.route.indexOf(e.edge,t.idx+1);if(i>=0)return i}return-1}halt(t){if(t.dwell>0){t.a=Math.min(t.a,0),t.room=0;return}let e=this.nextStop(t);if(e<0)return;let i=t.stops[t.next].s-t.s;for(let o=t.idx;o<e;o++)i+=t.route[o].length;let s=nn(t),r=t.v*t.v;i>Math.max(pr.look,r/s.comfortDecel)||(r/(2*Math.max(i-t.v*this.dt,.01))>=s.comfortDecel&&(t.a=Math.min(t.a,-Math.min(s.maxDecel,r/(2*Math.max(i,.01))))),e===t.idx&&(t.room=Math.min(t.room,Math.max(0,i))))}arriving(t,e,i){for(let s of this.net.junctions.get(t.from)??[])if(s.connector.to===t&&s.connector.dstLane===e&&this.lanes.get(s.id)?.[0]?.length)return!0;for(let s of this.net.into.get(t.from)??[])for(let r of this.lanes.get(s.id)){let o=r[0];if(o&&s.length-o.s<i+nn(o).minGap+nn(o).jam&&o.route[o.idx+1]===t)return!0}return!1}stopsFor(t,e){let i=e.length-t.s,s=nn(t).comfortDecel;return!!e.signal&&Dp(Il(e.signal,e.id,this.t),i,t.v,s)||!!e.gate&&Dp(Iu(e.gate,this.time),i,t.v,s)}raised(t){return!!t.landing&&Iu(t.landing,this.time)==="red"}lanesOf(t){let e=this.lanes.get(t.id);return e||(e=Array.from({length:t.totalLanes},()=>[]),this.lanes.set(t.id,e),this.stats.set(t.id,{meters:0,delay:0,out:0,maxQueue:0})),e}router(){return this.routerCache??=new ks(this.net)}crosswalks=new Map;held=new Map;mayCross(t,e){for(let i of this.occupied(t))if(i.connector.from.base===e||i.connector.to.base===e)return!1;for(let i of this.net.out.get(t)??[])if(i.base===e&&this.lanes.get(i.id).some(s=>s.length&&s.at(-1).s-Ee(s.at(-1))<qr.clear))return!1;return!(this.net.into.get(t)??[]).some(i=>this.coming(i,i,e,0))}coming(t,e,i,s){for(let r of this.lanes.get(t.id))for(let o of r){let a=t.length-o.s+s;if(a>Zi.lookahead)break;let c=o.route.indexOf(e,o.idx),l=o.route[c+1];if(!(c<0||c>o.idx+2||!l||e.base!==i&&l.base!==i)&&(o.v>.3&&o.v*qr.react+o.v*o.v/(2*qr.decel)>a||this.t-(this.held.get(o.id)??this.t)>qr.patience))return!0}return t!==e||t.length>qr.link?!1:[...this.net.into.get(t.from)??[],...this.occupied(t.from)].some(r=>this.coming(r,e,i,t.length))}walkersAhead(t,e,i,s){let r=e,o=i,a=s;for(let c=t.idx+2;o;c++){let l=this.crosswalks.get(a);if(l&&(l.has(r.base)||l.has(o.base)))return!0;if(o.length>qr.link)return!1;r=o,a=o.to,o=t.route[c]}return!1}occupied(t){return(this.net.junctions.get(t)??[]).filter(e=>this.lanes.get(e.id)?.[0]?.length)}roomAfter(t,e,i){let{to:s,dstLane:r}=t.connector,o=this.lanesOf(s)[r].at(-1),a=o?o.s-Ee(o)+o.v*Zi.foresee:s.length;for(let c of e){if(c.connector.to!==s||c.connector.dstLane!==r)continue;let l=0;for(let h of this.lanes.get(c.id)[0])l+=Ee(h)+nn(h).minGap;a-=l}return a>=Math.min(Ee(i)+nn(i).minGap,s.length)}blocks(t,e){if(t===e)return!1;let i=this.net.foe(t,e);if(!i)return!1;let s=this.lanes.get(t.id)[0].at(-1);return!!s&&s.s-Ee(s)<i.outA+Zi.clearance}control(){for(let[t,e]of this.net.into){let i=[],s;for(let a of e)for(let c of this.lanes.get(a.id)){let l=c[0];if(!l||(l.yield=!1,l.waitingFor=fr.none,l.idx===l.route.length-1)||l.next<l.stops.length&&(l.dwell>0||this.nextStop(l)===l.idx))continue;let h=a.length-l.s;if(h>Zi.lookahead||this.stopsFor(l,a))continue;let d=l.route[l.idx+1];if(!(Is(a,d)&1<<l.lane)){if(h<Math.max(Oe.waitAt,l.v*Oe.missAhead)&&this.reroute(l,a))this.missed++,d=l.route[l.idx+1];else if(l.stuck<Oe.giveUp)continue}let u=this.net.connector(a,l.lane,d);if(s??=this.occupied(t),!this.roomAfter(u,s,l)){l.yield=!0,l.waitingFor=fr.noRoom;continue}let f=l.v*l.v/(2*Zi.commitDecel)>h;if(this.crosswalks.size&&!(f&&l.v>qr.creep)&&this.walkersAhead(l,a,d,t)){l.yield=!0,l.waitingFor=fr.walkers,this.held.has(l.id)||this.held.set(l.id,this.t);continue}this.held.delete(l.id),i.push({c:l,conn:u,eta:h/Math.max(l.v,2),committed:f,rank:a.priority*2+(u.connector.turn==="left"?0:1)})}if(!i.length)continue;for(let a of i){if(a.c.stuck<Zi.zipperWait)continue;let c=i.filter(l=>l!==a&&this.net.foe(a.conn,l.conn));c.length&&c.every(l=>this.net.foe(a.conn,l.conn).merge&&(l.c.v<Zi.zipperSpeed||!l.committed)&&l.c.stuck<a.c.stuck)&&(a.rank=1/0)}i.sort((a,c)=>Number(c.committed)-Number(a.committed)||c.rank-a.rank||a.eta-c.eta||a.c.id-c.c.id);let r=[],o=[];for(let a of i){if(s.some(h=>this.blocks(h,a.conn))){a.c.yield=!0,a.c.waitingFor=fr.clearing,a.rank===1/0&&o.push(a);continue}let c=a.committed?void 0:o.find(h=>this.net.foe(a.conn,h.conn));if(c){a.c.yield=!0,a.c.waitingFor=c.c.id;continue}let l=r.find(h=>{let d=this.net.foe(a.conn,h.conn);return d&&h.eta<a.eta+(d.merge?Zi.gapMerge:Zi.gapCross)});if(l){a.c.yield=!0,a.c.waitingFor=l.c.id;continue}r.push(a)}}}laterLanes(t,e,i){let s=Math.max(Oe.zone,e.speed*Oe.aheadSeconds),r=(1<<e.lanes)-1;for(let o=t.idx+1;i<s&&o<t.route.length-1;o++){let a=t.route[o],c=t.route[o+1];if(a.connector)continue;let l=(1<<a.lanes)-1,h=Is(a,c)&l;if(h&&h!==l){let d=0;if(h&1){for(;h&1<<d;)d++;return{mask:(1<<Math.min(d,e.lanes))-1,dist:i}}for(let u=h;u;u&=u-1)d++;return{mask:r&~((1<<Math.max(0,e.lanes-d))-1),dist:i}}i+=a.length}}changeLanes(){this.findLeaving();for(let[t,e]of this.lanes){let i=this.net.edge(t);if(!(i.totalLanes<2))for(let s of e)for(let r of[...s]){if(r.change>0||r.s<3||r.dwell>0)continue;let o=r.route[r.idx+1],a=o?Is(i,o):(1<<i.lanes)-1;i.bayLane>=0&&r.s>=i.bayStart&&a&1<<i.bayLane&&(a=1<<i.bayLane);let c=i.length-r.s,l=Math.min(i.length,Math.max(Oe.zone,i.speed*Oe.zoneSeconds)),h=Math.max(Oe.zone,i.speed*Oe.zoneSeconds),d=this.blocksOn.has(i.id)?this.blockedLanes(i,r.s,h,Ee(r)):0;if(d){let v=(1<<i.totalLanes)-1&~d,_=d&1<<r.lane?this.blockAhead(i,r.lane,r.s):void 0;_&&v?(a=a&v||v,c=_.s0-r.s,l=h):a&v&&(a&=v)}if(r.next<r.stops.length&&this.nextStop(r)===r.idx)a=1,c=r.stops[r.next].s-r.s;else if(!Op(r.lane,a)){let v=this.laterLanes(r,i,c);v&&v.mask&a&&(a&=v.mask,c=v.dist,l=Math.max(Oe.zone,i.speed*Oe.zoneSeconds))}let f=Op(r.lane,a),p=f>0&&c<l;if(p||(r.signal=-1),!p&&(r.id+this.steps)%Oe.everySteps!==0||!p&&c<Oe.noWeave)continue;let x=-1,g=Oe.threshold;for(let v of[1,-1]){let _=r.lane+v;if(_<0||_>=i.totalLanes||d&1<<_||_===i.bayLane&&(r.s<i.bayStart||!(a&1<<_)))continue;let y=Op(_,a);if(c<l&&y>f||p&&y>=f)continue;let M=e[_],S=this.slot(M,r.s),b=M[S-1],w=M[S];if(b&&b.s-Ee(b)-r.s<Oe.minGap||w&&r.s-Ee(r)-w.s<Oe.minGap||this.crossing(t,_,r))continue;let P=i.speed*r.speedFactor,A=b?void 0:this.gapAhead(r,i,_),I=(b?Li(nn(r),r.v,P,b.s-Ee(b)-r.s,r.v-b.v):Li(nn(r),r.v,P,A.gap,A.dv))-r.a;if(i.merging&&c<sn.zone+sn.courtesyAhead&&(I+=_===0?-sn.courtesy:r.lane===0?sn.courtesy:0),w){let $=Li(nn(w),w.v,i.speed*w.speedFactor,r.s-Ee(r)-w.s,w.v-r.v);if($<-(p?Oe.mandatorySafeDecel:Oe.safeDecel))continue;I+=Oe.politeness*($-w.a)}p&&(I=Math.max(I,0)+Oe.urge*(2-c/l)),I>g&&(g=I,x=_)}if(x<0){p&&(r.signal=r.lane+(a&(1<<r.lane)-1?-1:1));continue}r.signal=-1,s.splice(s.indexOf(r),1);let m=e[x];m.splice(this.slot(m,r.s),0,r),r.from=r.lane,r.lane=x,r.change=Oe.duration,this.leaver(t,r),this.laneChanges++}}}accelerate(){for(let[t,e]of this.lanes){let i=this.net.edge(t);for(let s of e)s.forEach((r,o)=>{let a=(i.mergeInto&&i.length-r.s<=sn.zone?Math.max(i.speed,i.mergeInto.speed):i.speed)*r.speedFactor;if(i.mergeInto&&i.length-r.s<=sn.zone){let p=i.mergeInto.length-(i.length-r.s),x,g;for(let _ of this.lanesOf(i.mergeInto)[0])if(_.s>=p)x=_;else{g=_;break}let m=x?x.s-Ee(x)-p:1/0,v=g?p-Ee(r)-g.s:1/0;x&&m<v?a=Math.max(1,Math.min(a,x.v-sn.seek)):x&&(a=Math.max(1,Math.min(a,x.v+sn.seek)))}let c=s[o-1],l=Math.min((r.lane===0&&i.merging?this.cooperate(r,i,a):0)||1/0,this.letIn(r,i,a)||1/0);if(c){r.hold=!1,r.room=1/0,r.a=Math.min(Li(nn(r),r.v,a,this.gapTo(i,r,c),r.v-c.v),l),this.aside(r,i,a),this.blocksOn.has(i.id)&&this.obstacle(r,i,a),r.next<r.stops.length&&this.halt(r);return}let{gap:h,dv:d,hold:u}=this.gapAhead(r,i,r.lane);r.hold=u,r.room=u?h:h-nn(r).jam,r.a=Math.min(Li(nn(r),r.v,a,h,d),l);let f=i.length-r.s;if(r.idx<r.route.length-1&&f<GA.anticipate){let p=r.route[r.idx+1],x=(i.connector?p.speed:this.net.connector(i,r.lane,p).speed)*r.speedFactor;r.v>x&&(r.a=Math.min(r.a,Math.max(-nn(r).maxDecel,(x*x-r.v*r.v)/(2*Math.max(f,1)))))}this.aside(r,i,a),this.blocksOn.has(i.id)&&this.obstacle(r,i,a),r.next<r.stops.length&&this.halt(r)})}}letIn(t,e,i){if(e.connector||t.signal>=0||t.v>Oe.letInSpeed)return 0;let s=this.lanes.get(e.id),r;for(let o of[-1,1])for(let a of s[t.lane+o]??[]){if(a.s<=t.s+.5)break;a.signal===t.lane&&a.s<t.s+Oe.letIn&&!(a.hold&&a.s-Ee(a)<t.s)&&(!r||a.s<r.s)&&(r=a)}return r?Math.max(-Oe.letInDecel,Li(nn(t),t.v,i,r.s-Ee(r)-t.s,t.v-r.v)):0}cooperate(t,e,i){let s=0;for(let r of this.ramps.get(e.id)??[])for(let o of this.lanesOf(r))for(let a of o){let c=r.length-a.s;if(c>sn.zone)break;let l=e.length-c,h=c<sn.zipperAt&&a.stuck>=Zi.zipperWait&&t.v<Zi.zipperSpeed;if(a.v<sn.coopMinSpeed&&!h||a.waitingFor===t.id||l<=t.s+Ee(a)||l>t.s+sn.coopAhead)continue;let d=Math.max(-sn.coopDecel,Li(nn(t),t.v,i,l-Ee(a)-t.s,t.v-a.v));s=s?Math.min(s,d):d}return s}rearOf(t,e){let i=this.lanesOf(t)[e].at(-1);for(let s of this.leaving.get(t.id)??[])s.change>0&&s.from===e&&(!i||s.s<i.s)&&(i=s);return i}gapAhead(t,e,i){let s=e.length-t.s;if(t.idx===t.route.length-1)return e.gate&&this.stopsFor(t,e)?{gap:s,dv:t.v,hold:!0}:{gap:1/0,dv:0,hold:!1};let r=t.route[t.idx+1];if(e.connector){let h=this.rearOf(r,e.connector.dstLane);return h?{gap:s+h.s-Ee(h),dv:t.v-h.v,hold:!1}:{gap:1/0,dv:0,hold:!1}}let o=!(Is(e,r)&1<<i)&&s<Oe.waitAt&&t.stuck<Oe.giveUp,a=o?void 0:this.net.connector(e,i,r),c=a&&this.lanesOf(a)[0].at(-1);if(this.stopsFor(t,e)||i===t.lane&&t.yield||o)return{gap:c?Math.min(s,s+c.s-Ee(c)):s,dv:t.v,hold:!0};if(c)return{gap:s+c.s-Ee(c),dv:t.v-c.v,hold:!1};let l=this.rearOf(r,a.connector.dstLane);return l?{gap:s+a.length+l.s-Ee(l),dv:t.v-l.v,hold:!1}:{gap:1/0,dv:0,hold:!1}}move(){let t=this.dt;for(let[e,i]of this.lanes){let s=this.net.edge(e),r=this.stats.get(e);for(let o of i){let a,c=0;for(let l of o){let h=Math.max(0,l.v+l.a*t),d=l.s+(l.v+h)/2*t;l.v=h;let u=a?a.s-Ee(a)-nn(l).jam:1/0,f=l.s+l.room;d>Math.min(u,f)&&(d=Math.max(l.s,Math.min(u,f)),l.v=u<=f?Math.min(l.v,a.v):Math.min(l.v,(d-l.s)/t)),r.meters+=d-l.s,l.dist+=d-l.s,l.s=d,l.stuck=l.v<.2&&l.dwell<=0?l.stuck+t:0,l.change=Math.max(0,l.change-t),l.blend=Math.max(0,l.blend-t),l.v<_v&&(l.stopped+=t,r.delay+=t,c++),a=l}c>r.maxQueue&&(r.maxQueue=c)}}}merge(){for(let[t,e]of this.lanes){let i=this.net.edge(t),s=i.mergeInto;if(!s)continue;let r=this.lanes.get(s.id)[0];for(let o of e)for(let a of[...o]){let c=i.length-a.s;if(c>sn.zone)break;if(a.route[a.idx+1]?.from!==i.to)continue;let l=s.length-c;if(l<Ee(a))continue;let h=sn.safeDecel+(sn.urgentDecel-sn.safeDecel)*(1-c/sn.zone),d=this.slot(r,l),u=r[d-1],f=r[d],p=s.speed*a.speedFactor;if(u){let _=u.s-Ee(u)-l;if(_<sn.minGap||Li(nn(a),a.v,p,_,a.v-u.v)<-h)continue}else{let _=a.route[a.idx+1],y=this.lanesOf(_)[this.laneOn(_,a.route[a.idx+2])].at(-1);if(y&&Li(nn(a),a.v,p,s.length-l+y.s-Ee(y),a.v-y.v)<-h)continue}if(f){let _=l-Ee(a)-f.s;if(_<sn.minGap||Li(nn(f),f.v,s.speed*f.speedFactor,_,f.v-a.v)<-h)continue}let[x,g]=hs(i,a.s,ni(i,a.lane)),[m,v]=hs(s,l,ni(s,0));Math.hypot(x-m,g-v)>sn.maxSideways||(a.bx=x-m,a.bz=g-v,a.blend=a.glide=Math.max(sn.blend,Math.hypot(a.bx,a.bz)/sn.sideSpeed),o.splice(o.indexOf(a),1),r.splice(d,0,a),this.stats.get(t).out++,a.route=[...a.route.slice(0,a.idx+1),s,...a.route.slice(a.idx+1)],a.idx++,Object.assign(a,{s:l,lane:0,from:0,change:0,stuck:0,hold:!1,yield:!1,waitingFor:fr.none}),this.merges++)}}}reroute(t,e,i,s=!1){let r=t.route[t.route.length-1].to,o=t.route[t.idx+1],a=this.router(),c,l=1/0;for(let h of this.net.out.get(e.to)??[]){if(h===o||h.base===e.base||h.busOnly&&t.kind!=="bus"||!(Is(e,h)&1<<t.lane)||i&&!this.roomAfter(this.net.connector(e,t.lane,h),i,t))continue;let d=h.to===r?[]:s?a.exit(h.to):a.path(h.to,r);if(!d)continue;let u=d.map(p=>this.net.edge(p)),f=u.reduce((p,x)=>p+a.cost(x),a.cost(h));f<l&&(l=f,c=[h,...u])}return c?(t.route=[...t.route.slice(0,t.idx+1),...c],!0):!1}detour(){for(let[t,e]of this.net.into){let i;for(let s of e)for(let r of this.lanes.get(s.id)){let o=r[0];if(!(!o||o.stuck<kp.detour||o.idx===o.route.length-1)){if(o.stuck>=kp.giveUp){this.remove(o.id),this.gaveUp++;continue}if(o.waitingFor===fr.noRoom){if(i??=this.occupied(t),!this.reroute(o,s,i)){if(!this.reroute(o,s,i,!0))continue;this.lost++}o.stuck=0,o.waitingFor=fr.none,this.detours++}}}}}transfer(){for(let[t,e]of this.lanes){let i=this.net.edge(t);for(let s of e)for(;s.length&&s[0].s>=i.length;){let r=s[0];if(r.hold&&!i.connector){r.s=i.length,r.v=0;break}if(r.idx===r.route.length-1){s.shift(),this.byId.delete(r.id),this.count--,this.stats.get(t).out++,this.finished.push({id:r.id,depart:r.depart,arrive:this.t+this.dt,dist:r.dist,stopped:r.stopped,origin:r.route[0].base,kind:r.kind}),this.timed.delete(r)&&this.events.push({type:"arrive",id:r.id,clock:(this.time+this.dt)%Ce});continue}let o=r.route[r.idx+1],a=i.connector?o:this.net.connector(i,r.lane,o),c=i.connector?i.connector.dstLane:0,l=this.lanesOf(a)[c],h=l[l.length-1],d=r.s-i.length,u=h?h.s-Ee(h):1/0;if(!h&&a.connector){let f=this.lanesOf(o)[a.connector.dstLane].at(-1);f&&(u=a.length+f.s-Ee(f))}if(u-d<nn(r).jam){r.s=i.length,r.v=0,this.blocked++;break}s.shift(),this.stats.get(t).out++,i.connector||(r.route.splice(r.idx+1,0,a),this.crossings?.push({id:r.id,node:i.to,from:i.id,to:o.id,lane:r.lane,t:this.t})),r.idx++,r.lane=c,r.from=c,r.change=0,r.s=d,l.push(r)}}}};var Nl={early:60,late:360,bunched:.5};function Sv(n){let t=n.departures,e=t.length||1,i=new Map;for(let l of t)i.set(`${l.line}:${l.stop}`,[...i.get(`${l.line}:${l.stop}`)??[],l]);let s=[],r=[],o=0;for(let l of i.values()){l.sort((h,d)=>h.sched-d.sched);for(let h=1;h<l.length;h++){let d=l[h].sched-l[h-1].sched,u=d+l[h].late-l[h-1].late;d<=0||(r.push(d),s.push(u-d),u<d*Nl.bunched&&o++)}}let a=l=>l.reduce((h,d)=>h+d,0)/(l.length||1),c=a(s);return{buses:n.buses,riders:n.boarded,leftBehind:n.left,peakLoad:n.peak,peakLine:n.peakLine,meanDwell:a(n.dwell),departures:t.length,meanLate:a(t.map(l=>l.late))/60,onTime:t.filter(l=>l.late>-Nl.early&&l.late<Nl.late).length/e,early:t.filter(l=>l.late<=-Nl.early).length/e,late:t.filter(l=>l.late>=Nl.late).length/e,headways:r.length,headwayCv:r.length?Math.sqrt(a(s.map(l=>(l-c)**2)))/a(r):0,bunched:r.length?o/r.length:0}}var Lu={weekday:1,saturday:2,sunday:4},Ki={seats:37,capacity:74,door:4,board:3.5,alight:2.1,standee:.5,walk:400,wait:3600,lead:30,firstId:16e6},Zo={year2019:21e5,share:.64,weekdays:260,saturdays:52,sundays:52,seed:11},Nu=n=>Math.atan2(n[n.length-1][1]-n[n.length-2][1],n[n.length-1][0]-n[n.length-2][0]);function Ev(n,t){let e=[...n.edges],i=n.signals.map(r=>({...r,phases:r.phases.map(o=>({...o,green:[...o.green]}))})),s=e.reduce((r,o)=>Math.max(r,o.id),0)+1;for(let r of t){let o=e.filter(u=>u.base===r);if(o.length!==1)continue;let{bay:a,...c}=o[0];e[e.indexOf(o[0])]={...o[0],oneway:!1};let l={...c,id:s++,from:c.to,to:c.from,points:[...c.points].reverse(),lanes:1,oneway:!1,reversed:!c.reversed,busOnly:!0};e.push(l);let h=i.find(u=>u.node===l.to),d=e.filter(u=>u.to===l.to&&u!==l).sort((u,f)=>Math.cos(Nu(f.points)-Nu(l.points))-Math.cos(Nu(u.points)-Nu(l.points)))[0];if(h&&d)for(let u of h.phases)u.green.includes(d.id)&&u.green.push(l.id)}return{...n,edges:e,signals:i}}var wv=n=>((n+Ce/2)%Ce+Ce)%Ce-Ce/2;function VA(n){let t=n>>>0;return()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Du=class n{constructor(t,e,i={}){this.file=t;this.net=e;this.people=i.people??[],this.gates=i.gates??[];let s=new Map;for(let o of e.edges.values())o.connector||s.set(`${o.base}:${o.reversed?1:0}`,o);this.where=t.stops.map(o=>{let a=s.get(`${o.e}:${o.s}`);return a?ar(a,Math.max(0,Math.min($r(a,o.d),a.length))).slice(0,2):[NaN,NaN]}),this.lines=t.patterns.map((o,a)=>{let c=o.e.map((f,p)=>s.get(`${f}:${o.d[p]}`));if(c.some((f,p)=>!f||p>0&&c[p-1].to!==f.from))return this.unroutable.push(a),null;let l=c,h=[0];for(let f of l)h.push(h[h.length-1]+f.length);let d=o.pi.map((f,p)=>({idx:f,s:Math.max(0,Math.min($r(l[f],t.stops[o.st[p]].d),l[f].length-pr.reach))})),u=t.routes[o.r];return{pattern:a,name:`${u.s}:${o.dir}`,route:l.map(f=>f.id),edges:l,cum:h,at:d,stops:o.st,gi:o.gi,go:o.go}});let r=o=>t.trips.filter(a=>a[1]&o&&this.lines[a[0]]).length;this.perRun=i.perRun??Zo.year2019*Zo.share/(Zo.weekdays*r(Lu.weekday)+Zo.saturdays*r(Lu.saturday)+Zo.sundays*r(Lu.sunday))}lines;unroutable=[];perRun;unassigned=0;log=n.empty();days=new Map;live=new Map;chained;where;people;gates;static empty(){return{departures:[],dwell:[],boarded:0,left:0,peak:0,peakLine:"",buses:0}}runs(t){let e=this.days.get(t);if(e)return e;let i=[];return this.file.trips.forEach(([s,r,o,a,c],l)=>{let h=this.lines[s];if(!h||!(r&Lu[t]))return;let d=h.edges[0],u=c.length-1,f=h.gi>=0?o:c[0]-(h.cum[h.at[0].idx]+h.at[0].s)/d.speed-Ki.lead;i.push({trip:l,line:h,times:c,tin:o,tout:a,start:f,end:h.go>=0?a:c[u],want:new Map,boards:[]})}),this.assign(i,t),this.days.set(t,i),i}assign(t,e){let i=new Map(this.net.spec.nodes.map(u=>[u.id,u])),s=new Set(this.gates),r=[...new Set(t.map(u=>u.line.gi).filter(u=>u>=0))],o=[...new Set(t.map(u=>u.line.go).filter(u=>u>=0))],a=(u,f)=>{let p=i.get(u);return f.reduce((x,g)=>Math.hypot(i.get(g).x-p.x,i.get(g).z-p.z)<Math.hypot(i.get(x).x-p.x,i.get(x).z-p.z)?g:x,f[0]??-1)},c=new Map,l=u=>{let f=c.get(u);if(!f){let p=i.get(u);f=new Set(this.where.flatMap(([x,g],m)=>Math.hypot(x-p.x,g-p.z)<=Ki.walk?[m]:[])),c.set(u,f)}return f},h=0;if(this.unassigned=0,e==="weekday"){for(let u of this.people)if(u.mode==="transit")for(let[f,p,x]of[[u.am,u.home,u.work],[u.pm,u.work,u.home]]){let g=s.has(p)?a(p,r):-1,m=s.has(x)?a(x,o):-1,v=g<0?l(p):void 0,_=m<0?l(x):void 0,y;for(let S of t){let{line:b,times:w}=S,P=w.length,A=-2,L=0;if(g>=0)b.gi===g&&(A=-1,L=S.tin);else for(let C=0;C<P;C++)if(v.has(b.stops[C])&&w[C]>=f){A=C,L=w[C];break}if(A===-2||L<f||L-f>Ki.wait)continue;let I=-2,$=0;if(m>=0)b.go===m&&(I=P,$=S.tout);else for(let C=A+1;C<P;C++)if(_.has(b.stops[C])){I=C,$=w[C];break}I===-2||y&&$>=y.ta||(y={run:S,b:A,a:I,ta:$})}if(!y){this.unassigned++;continue}let M=y.run.want.get(y.b)??[];M.push(y.a),y.run.want.set(y.b,M),y.run.boards.push(y.b),h++}}let d=Math.max(0,this.perRun-h/Math.max(1,t.length));for(let u of t){let f=VA(Zo.seed*100003+u.trip),p=u.times.length,x=[...u.line.gi>=0?[-1]:[],...u.times.map((m,v)=>v),...u.line.go>=0?[p]:[]],g=Math.floor(d)+(f()<d%1?1:0);for(let m=0;m<g&&x.length>1;m++){let v=f()*x.length|0,_=f()*(x.length-1)|0;_>=v&&_++;let[y,M]=[x[Math.min(v,_)],x[Math.max(v,_)]],S=u.want.get(y)??[];S.push(M),u.want.set(y,S)}}}serve(t,e,i){this.clear(t),t.onStop!==this.onStop&&(this.chained=t.onStop,t.onStop=this.onStop);let s=t.clock,r={scheduled:0,placed:0,missed:0};for(let o of this.runs(e)){let a=Ki.firstId+o.trip;if(o.start<=s&&s<o.end)this.place(t,o,a,s)?r.placed++:r.missed++;else if(o.start>=s&&o.start<i){let c=this.bus(o,-1/0);this.log.boarded+=c.load,this.log.left+=c.left,t.schedule([{id:a,kind:"bus",route:o.line.route,depart:(o.start%Ce+Ce)%Ce,stops:this.stops(c)}]),this.live.set(a,c),r.scheduled++}}return this.log.buses=r.scheduled+r.placed,r}clear(t){t.unschedule(this.live.keys()),this.live.clear(),this.log=n.empty()}measures(){return Sv(this.log)}dist(t,e){let i=t.at[e];return t.cum[i.idx]+i.s}bus(t,e){let i={run:t,served:[],onboard:new Map,load:0,left:0};this.ride(i,-1);for(let s=0;s<t.times.length&&this.dist(t.line,s)<e;s++)this.ride(i,s);return i}ride(t,e){let i=t.onboard.get(e)??0;t.onboard.delete(e),t.load-=i;let s=0;for(let r of t.run.want.get(e)??[]){if(t.load>=Ki.capacity){t.left++;continue}t.onboard.set(r,(t.onboard.get(r)??0)+1),t.load++,s++}return{on:s,off:i}}stops(t,e=-1/0){let{line:i,want:s}=t.run,r=new Set([...s.values()].flat());return t.served=i.at.flatMap((o,a)=>(s.has(a)||r.has(a)||a===0&&i.gi<0)&&this.dist(i,a)>=e?[a]:[]),t.served.map(o=>({edge:i.route[i.at[o].idx],s:i.at[o].s,dwell:Ki.door}))}place(t,e,i,s){let{line:r,times:o}=e,a=[[e.start,0],...o.map((p,x)=>[p,this.dist(r,x)])];r.gi>=0&&(a[0]=[e.tin,0]),r.go>=0&&a.push([e.tout,r.cum[r.cum.length-1]]);let c=0;for(;c<a.length-2&&a[c+1][0]<=s;)c++;let[l,h]=a[c],[d,u]=a[c+1]??a[c],f=h+(d>l?(s-l)/(d-l)*(u-h):0);for(let p of[0,10,20,30,45,60,80,100]){let x=Math.max(0,f-p),g=0;for(;g<r.edges.length-1&&r.cum[g+1]<=x;)g++;let m=this.bus(e,x);if(t.enter({id:i,kind:"bus",route:r.route,depart:s,stops:this.stops(m,x)},g,Math.min(x-r.cum[g],r.edges[g].length)))return m.left=0,this.live.set(i,m),!0}return!1}onStop=(t,e,i)=>{let s=this.live.get(t.id);if(!s)return this.chained?this.chained(t,e,i):t.stops[e].dwell;let r=s.served[e],{run:o}=s,{line:a}=o,c=s.left,{on:l,off:h}=this.ride(s,r),d=this.log;d.boarded+=l,d.left+=s.left-c,s.load>d.peak&&(d.peak=s.load,d.peakLine=a.name);let u=Ki.door+Math.max(l*(Ki.board+(s.load>Ki.seats?Ki.standee:0)),h*Ki.alight);d.dwell.push(u);let f=o.times[r],p=r===0&&a.gi<0?Math.max(u,wv(f-i)):u;return d.departures.push({line:a.name,stop:a.stops[r],sched:f,late:wv(i+p-f)}),p}};var WA=new Rt("#ff2a1a"),Tv=new Rt("#3a1a18"),Av=1.4,ku=class{constructor(t){this.group=new an,t.add(this.group),this.list=[]}build(t){this.group.clear(),this.list=[];let e=t.sim;if(!e)return;let i=new _e({color:"#d8d6cf",roughness:.6}),s=new _e({color:"#f4f2ea",roughness:.5}),r=new _e({color:"#c8261c",roughness:.5});for(let o of e.net.spec.bridges??[])for(let a of[...o.gates,...o.landings]){let c=e.net.edge(a),l=c.points,h=o.gates.includes(a),[d,u]=h?[l.at(-2),l.at(-1)]:[l[1],l[0]],f=Math.hypot(u[0]-d[0],u[1]-d[1])||1,p=(u[0]-d[0])/f,x=(u[1]-d[1])/f,g=-x,m=p,v=(c.width??c.lanes*3.3)/2+.8,_=u[0]+g*v,y=u[1]+m*v,M=this.ground(t,c,u),S=new an;S.position.set(_,M,y),this.group.add(S);let b=new de(new ns(.12,.14,1.3,10),i);b.position.y=.65,S.add(b);let w=new an;w.position.y=1.1,w.rotation.y=Math.atan2(m,-g),S.add(w);let P=new an;w.add(P);let A=v*2-.6;for(let I=0;I<A;I+=.6){let $=new de(new Wi(Math.min(.6,A-I),.1,.1),I/.6%2?r:s);$.position.x=I+Math.min(.6,A-I)/2,P.add($)}let L=[-.18,.18].map(I=>{let $=new de(new pi(.11,10,8),new Ri({color:Tv,toneMapped:!1}));return $.position.set(p*-.15+g*I,1.55,x*-.15+m*I),S.add($),$});P.rotation.z=Av,this.list.push({bridge:o,arm:P,lamps:L})}}ground(t,e,i){let s=t.net.edges[e.base];if(!s?.P)return 0;let r=0,o=1/0;return s.P.forEach((a,c)=>{let l=Math.hypot(a[0]-i[0],a[1]-i[1]);l<o&&(o=l,r=c)}),s.y[r]+.36}update(t){if(!this.list.length||!t.sim)return;let e=t.sim.clock;for(let i of this.list){let s=Iu(i.bridge,e),r=s!=="green";i.arm.rotation.z+=((r?0:Av)-i.arm.rotation.z)*.06,i.lamps.forEach((o,a)=>o.material.color.copy(r&&Math.floor(e*1.5)%2===a?WA:Tv))}}};function Uu(n){let t=[],e=[],i=[],s=new z,r=new z,o=(u,f,p)=>{s.set(u[1][0]-u[0][0],u[1][1]-u[0][1],u[1][2]-u[0][2]),r.set(u[2][0]-u[0][0],u[2][1]-u[0][1],u[2][2]-u[0][2]);let x=s.cross(r).normalize(),g=[0,1,2].map(v=>u.reduce((_,y)=>_+y[v],0)/u.length),m=x.x*(g[0]-p[0])+x.y*(g[1]-p[1])+x.z*(g[2]-p[2])<0;m&&x.negate();for(let v=1;v<u.length-1;v++)for(let _ of m?[0,v+1,v]:[0,v,v+1])t.push(...u[_]),e.push(x.x,x.y,x.z),i.push(f)};n({hull:(u,f=0)=>{let p=([m,v,_,y,M,S])=>[[m,v,M*.94],[m,_,M],[m,y,S],[m,y,-S],[m,_,-M],[m,v,-M*.94]];for(let m=1;m<u.length;m++){let v=p(u[m-1]),_=p(u[m]),y=[(u[m-1][0]+u[m][0])/2,(u[m][1]+u[m][3])/2,0];for(let M=0;M<5;M++)o([v[M],_[M],_[M+1],v[M+1]],f,y)}let x=u[u.length>>1],g=[x[0],(x[1]+x[3])/2,0];o(p(u[0]),f,g),o(p(u[u.length-1]),f,g)},box:(u,f,p,x,g,m,v=0)=>{let _=[(u+f)/2,(p+x)/2,(g+m)/2];for(let y of[[[u,x,g],[f,x,g],[f,x,m],[u,x,m]],[[u,p,g],[f,p,g],[f,x,g],[u,x,g]],[[u,p,m],[f,p,m],[f,x,m],[u,x,m]],[[f,p,g],[f,p,m],[f,x,m],[f,x,g]],[[u,p,g],[u,p,m],[u,x,m],[u,x,g]]])o(y,v,_)},cabin:(u,f,p,x,g,m=[])=>{let[v,_,y,M]=u,S=[(_+y)/2,(f+p)/2,0],b=(I,$)=>{let C=($-f)/(p-f);return[v+(_-v)*C+(M+(y-M)*C-v-(_-v)*C)*I,$,x+(g-x)*C]};for(let I of[1,-1])o([[v,f,x*I],[M,f,x*I],[y,p,g*I],[_,p,g*I]],0,S);o([[_,p,g],[y,p,g],[y,p,-g],[_,p,-g]],0,S),o([[v,f,x],[_,p,g],[_,p,-g],[v,f,-x]],0,S),o([[M,f,x],[y,p,g],[y,p,-g],[M,f,-x]],0,S);let w=.015,P=f+(p-f)*.06,A=p-(p-f)*.13,L=[.05,...m,.95];for(let I=1;I<L.length;I++){let C=[b(L[I-1]+(I>1?.014:0),P),b(L[I]-(I<L.length-1?.014:0),P),b(L[I]-(I<L.length-1?.014:0),A),b(L[I-1]+(I>1?.014:0),A)];for(let B of[1,-1])o(C.map(G=>[G[0],G[1],(G[2]+w)*B]),3,S)}for(let[I,$,C]of[[v,_,-w],[M,y,w]]){let B=T=>I+($-I)*(T-f)/(p-f)+C,G=T=>(x+(g-x)*(T-f)/(p-f))*.9;o([[B(P),P,G(P)],[B(A),A,G(A)],[B(A),A,-G(A)],[B(P),P,-G(P)]],3,S)}},wheel:(u,f,p,x)=>{for(let g of[1,-1]){let m=p*g,v=[u,f,m-.3*g],_=(M,S)=>Array.from({length:x},(b,w)=>{let P=(w+.5)/x*6.28319;return[u+Math.cos(P)*M,f+Math.sin(P)*M,m+S*g]}),y=_(f,0);o(y,4,v),o(_(f*.6,.012),5,v);for(let M=0;M<x;M++){let S=y[M],b=y[(M+1)%x];S[1]+b[1]<f*1.3&&o([S,b,[b[0],b[1],b[2]-.2*g],[S[0],S[1],S[2]-.2*g]],4,[u,f,m])}}},face:o});let d=new Je;return d.setAttribute("position",new he(t,3)),d.setAttribute("normal",new he(e,3)),d.setAttribute("part",new he(i,1)),d}function $A(n,t){let{L:e,W:i,wheels:[s,r],r:o=.33,belt:a,hood:c,deck:l,nose:h=.62,tail:d=.7,base:u=.2,cab:f,roof:p,w1:x=.62,posts:g,bed:m,rails:v}=n,_=-e/2,y=e/2,M=i/2;return Uu(({hull:S,box:b,cabin:w,wheel:P})=>{let A=a*.72;if(m){S([[m[1],u,A,a,M,M-.04],[f[3],u,A,a-.02,M,M-.05],[y-.35,u,A*.95,c,M,M-.1],[y-.02,u+.08,A*.85,c-.1,M*.94,M*.84]]),b(_+.04,m[1],u+.08,.72,-M*.96,M*.96);for(let I of[1,-1])b(_+.04,m[1],.72,a,I>0?M-.13:-M,I>0?M:-M+.13);b(_+.04,_+.16,.72,a,-M,M),b(_+.16,m[1],.72,.735,-M+.13,M-.13,6)}else S([[_+.02,u+.1,A*.95,Math.min(l,a)-.06,M*.93,M*.84],[_+.3,u,A,l,M,M-.1],[f[0]+.1,u,A,a,M,M-.07],[f[3],u,A,a-.01,M,M-.07],[y-.4,u,A*.95,c,M*.99,M-.12],[y-.02,u+.08,A*.8,h,M*.9,M*.78]]);w(f,a-.02,p,M-.07,x,g),P(s,o,M+.005,t?12:6),P(r,o,M+.005,t?12:6);let L=h-.06;for(let I of[1,-1]){let $=I*M*.68;b(y-.1,y+.005,L-.08,L+.07,$-.2,$+.2,1),b(_-.005,_+.1,d-(m||n.tall?.2:.08),d+.08,$-.12+I*.08,$+.12+I*.08,2)}if(t){b(y-.06,y+.02,u+.06,u+.3,-M*.6,M*.6,6),b(_-.02,_+.06,u+.06,u+.24,-M*.7,M*.7,6),b(_-.012,_+.02,d-.16,d-.02,-.17,.17,5);for(let I of[1,-1]){let $=I*(M+.08);b(f[3]-.5,f[3]-.32,a+.02,a+.17,$-.09,$+.09,0),b(s+.4,r-.42,u-.03,u+.06,I*M*.97-.03,I*M*.97+.03,6),v&&b(f[1]+.1,f[2]-.15,p+.01,p+.07,I*(x-.06)-.025,I*(x-.06)+.025,6)}}})}var Ou=[[.3,{L:4.5,W:1.84,wheels:[-1.33,1.35],r:.36,belt:1.05,hood:.98,deck:1.03,nose:.8,tail:.95,base:.26,cab:[-2.12,-1.75,.3,1.02],roof:1.66,w1:.64,posts:[.24,.6],rails:1,tall:1}],[.2,{L:4.6,W:1.8,wheels:[-1.36,1.4],belt:.93,hood:.86,deck:.96,nose:.68,tail:.78,cab:[-1.72,-.95,.3,1.12],roof:1.44,w1:.58,posts:[.5]}],[.17,{L:4.85,W:1.94,wheels:[-1.55,1.55],r:.39,belt:1.12,hood:1.08,nose:.92,tail:1,base:.34,cab:[-.82,-.72,.52,1.08],roof:1.8,w1:.7,posts:[.46],bed:[-2.4,-.82]}],[.1,{L:4.7,W:1.84,wheels:[-1.38,1.42],r:.35,belt:.99,hood:.92,deck:.98,nose:.74,tail:.9,base:.25,cab:[-2.22,-1.8,.3,1.08],roof:1.58,w1:.62,posts:[.27,.62],rails:1,tall:1}],[.09,{L:4.85,W:1.96,wheels:[-1.48,1.48],r:.39,belt:1.14,hood:1.1,deck:1.12,nose:.92,tail:1.05,base:.3,cab:[-2.36,-2.14,.4,.98],roof:1.84,w1:.72,posts:[.28,.62],rails:1,tall:1}],[.08,{L:4.05,W:1.74,wheels:[-1.24,1.28],r:.32,belt:.95,hood:.88,deck:.95,nose:.68,tail:.85,cab:[-1.92,-1.45,.2,1.05],roof:1.48,w1:.58,posts:[.3,.58],tall:1}],[.06,{L:4.85,W:1.96,wheels:[-1.5,1.52],r:.35,belt:1.02,hood:.95,deck:1,nose:.76,tail:1,base:.22,cab:[-2.36,-2.16,.72,1.6],roof:1.76,w1:.72,posts:[.32,.64],tall:1}]],Pv=Ou.map(([,n])=>({length:n.L})),Fu=n=>Ou.map(([,t])=>$A(t,n)),Iv=()=>Ou.map(([,{L:n,W:t,belt:e,roof:i,cab:s,w1:r,bed:o,base:a=.2}])=>Uu(({box:c,face:l})=>{let h=t/2,[d,u,f,p]=s,x=[(u+f)/2,e,0],g=h-.07;c(-n/2,n/2,a,o?e-.1:e,-h,h);for(let m of[1,-1])l([[d,e,g*m],[p,e,g*m],[f,i,r*m],[u,i,r*m]],3,x);l([[d,e,g],[u,i,r],[u,i,-r],[d,e,-g]],3,x),l([[p,e,g],[f,i,r],[f,i,-r],[p,e,-g]],3,x),l([[u,i,r],[f,i,r],[f,i,-r],[u,i,-r]],0,x)})),Rv=[["#eceded",.24],["#16181a",.2],["#6f7579",.19],["#b4b9bc",.12],["#2c4766",.09],["#7e2723",.07],["#3f4a44",.04],["#8a8172",.03],["#40566b",.02]],Cv=(n,t)=>{let e=Math.random()*n.reduce((i,s)=>i+t(s),0);return Math.max(0,n.findIndex(i=>(e-=t(i))<0))};function Lv(){let n=new Rt(Rv[Cv(Rv,t=>t[1])][0]);return n.body=Cv(Ou,t=>t[0]),n}var Nv=()=>Uu(({box:n,hull:t,cabin:e,wheel:i})=>{n(-3.55,1.45,.75,3.35,-1.2,1.2),n(-3.5,3.3,.5,.75,-.9,.9,6),t([[1.6,.5,1.1,1.5,1.08,1.04],[3.2,.5,1.1,1.45,1.08,1.02],[3.55,.55,1,1.3,1.02,.94]]),e([1.6,1.62,2.75,3.25],1.45,2.45,1.03,.95),i(-2.1,.45,1.1,12),i(2.5,.45,1.1,12);for(let s of[1,-1])n(3.48,3.57,.8,1.05,s*.8-.18,s*.8+.18,1),n(-3.57,-3.48,.6,.85,s*1.02-.1,s*1.02+.1,2)}),Dv=()=>Uu(({box:n,wheel:t})=>{n(-6,6,.35,3.05,-1.27,1.27);for(let e=0;e<7;e++)n(-5.6+e*1.5,-4.22+e*1.5,1.35,2.5,-1.285,1.285,3);n(5.9,6.03,1.05,2.75,-1.15,1.15,3),n(-5.2,-2.6,3.05,3.3,-.8,.8,6),t(-3.4,.48,1.28,14),t(3.3,.48,1.28,14);for(let e of[1,-1])n(5.95,6.04,.6,.85,e*.95-.2,e*.95+.2,1),n(-6.04,-5.95,.75,1.1,e*1.05-.12,e*1.05+.12,2)});function Bu(n){let t=new _e({roughness:.38,metalness:.15}),e={value:0};return t.onBeforeCompile=i=>{i.uniforms.uN=n||e,i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute float part,stop; varying float vG,vB; varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vG=part;vB=stop;vO=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying float vG,vB; varying vec3 vO; uniform float uN;`).replace("#include <color_fragment>",`#include <color_fragment>
int g=int(vG+.5); if(g>0){ diffuseColor.rgb=g==1?vec3(.8,.82,.84):g==2?vec3(.34,.012,.01):g==3?vec3(.022,.03,.036):g==4?vec3(.012):g==5?vec3(.42,.43,.45):vec3(.025,.027,.029); }
if(g==0||g==3){ vec3 V=normalize(cameraPosition-vO),N=normalize(cross(dFdx(vO),dFdy(vO))); if(dot(N,V)<0.)N=-N; vec3 R=reflect(-V,N); float f=(g==3?.16:.03)+.6*pow(1.-max(dot(N,V),0.),4.); diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.17,.17,.16),vec3(.5,.6,.68),smoothstep(-.1,.35,R.y)),f); }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
if(g>3)roughnessFactor=.85;`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
if(g>3&&g!=5)metalnessFactor=0.;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
if(g==1) totalEmissiveRadiance+=vec3(2.4,2.,1.35)*uN;
if(g==2) totalEmissiveRadiance+=vec3(1.6,.06,.04)*(uN*.55+vB*.9);`)},t}var zu=class{constructor(t,e){this.sim=t,this.corners=new Map;for(let i of t.net.edges.values()){let s=i.connector||i.signal?void 0:e.get(i.base*2+(i.reversed?0:1));if(s===void 0)continue;let r={duration:1,green:[]};i.signal={node:i.to,offset:0,yellow:0,cycle:1,phases:[r]},this.corners.has(i.to)||this.corners.set(i.to,{next:0,signs:[]}),this.corners.get(i.to).signs.push({e:i,all:s,phase:r,wait:new Map,ok:new Set})}}step(t){let{sim:e}=this;for(let i of this.corners.values()){let s=[];for(let r of i.signs){let o=[];for(let a of e.lanes.get(r.e.id)){let c=a[0];c&&c.idx<c.route.length-1&&r.e.length-c.s<15&&o.push(c)}for(let a of r.wait.keys())o.some(c=>c.id===a)||(r.wait.delete(a),r.ok.delete(a));for(let a of o){if(r.ok.has(a.id))continue;let c=r.e.length-a.s<4&&a.v<.5,l=c?(r.wait.get(a.id)||0)+t:0;r.wait.set(a.id,l),l>=1&&s.push({s:r,c:a,w:l})}r.first=o}s.sort((r,o)=>o.w-r.w);for(let{s:r,c:o}of s){if(r.all){if(e.t<i.next)continue;i.next=e.t+1.7}r.ok.add(o.id)}for(let r of i.signs)r.phase.green=r.first.length&&r.first.every(o=>r.ok.has(o.id))?[r.e.id]:[]}}};var mr=.2,Fp=0,XA=["car","bus","truck"],qA=new Rt("#e9ebea"),YA=.44704,Dl={length:36,min:40,edge:15,cones:800},Us=class n{constructor(t,e,i){this.net=e,this.max=i,this.info=new Map,this.scale=1,this.due=0,this.nextId=1,this.night={value:0},this.gates=new ku(t);let s=(o,a)=>{let c=new Wn(o,this.material(),a);return c.frustumCulled=!1,c.castShadow=!0,c.count=0,c.stop=new es(new Float32Array(a),1),o.setAttribute("stop",c.stop),t.add(c),c};this.bodies=Fu(!0).map(o=>s(o,i)),this.mesh=this.bodies[0],this.trucks=s(Nv(),Math.max(50,Math.ceil(i*Fp*2))),this.buses=s(Dv(),200),this.pose=new Map,this.ground=null,this.live={blocks:[],limits:new Map};let r=new Ts(.24,.72,10).translate(0,.36,0);this.cones=new Wn(r,new _e({color:"#ff5a14",roughness:.6,emissive:"#5a1400"}),Dl.cones),this.cones.frustumCulled=!1,this.cones.castShadow=!0,this.cones.count=0,t.add(this.cones),this.m=new ae,this.q=new Fe,this.v=new z,this.s=new z,this.up=new z(0,1,0)}rules({lights:t,stopArcs:e}){this.lights=t,this.stopAt=new Map(e)}get clock(){return this.sim?.t??0}static paint(){return Lv()}static truckPaint(){return new Rt(["#f4f2ea","#f4f2ea","#e9ebea","#c5cacc","#8d2f2b","#2f4f73"][Math.random()*6|0])}material(){return Bu(this.night)}get cars(){return this.sim?[...this.sim.byId.values()]:[]}setFlows(t,e,i,s){this.g=t,this.res=s,this.flows=[t,e,i,s];let r=_u(t,{...this.net,signals:this.lights??this.net.signals},this.both,s.v);this.timetable&&(r=Ev(r,this.timetable.stats.wrongWayEdges??[]));let o=this.sim;this.sim=new Ll(new Wr(r),mr),this.was=this.is=null,this.transit=this.timetable&&new Du(this.timetable,this.sim.net,{gates:this.net.zones.slice(0,this.net.gates)}),this.plans=new Map;for(let a of this.sim.net.edges.values())a.signal&&this.plans.set(a.to,a.signal);if(this.signs=new zu(this.sim,this.stopAt??new Map),this.routes=new vu(t,e,i,s,this.sim.net),this.applyLive(),o){this.edit=this.sim.carryOver(o);for(let a of this.info.keys())this.sim.byId.has(a)||this.info.delete(a)}else this.due=0,this.info.clear(),this.hour!==void 0&&this.sim.setClock(this.hour*3600);this.serve(),this.gates.build(this),this.setLevel(this.level??1,!0)}useTimetable(t){this.timetable=t,this.flows&&this.setFlows(...this.flows)}setHour(t,e){this.hour=t;let i=this.sim,s=e!==this.day;if(this.day=e,!i)return;(Math.abs(((t*3600-i.clock)%Ce+Ce*1.5)%Ce-Ce/2)>900||s)&&(i.setClock(t*3600),this.serve())}serve(){this.transit&&this.transit.serve(this.sim,this.day??"weekday",Ce+7200)}applyLive(){let{sim:t,live:e}=this;if(t){for(let i of[...t.work.keys()])t.unblock(i);for(let i of e.blocks){let s=yu(t.net,i.base,i.forward);!s||i.lane>=s.lanes-1||t.block(s.id,i.lane,$r(s,i.S0),$r(s,i.S1))}for(let i of t.net.edges.values())i.connector||t.setSpeed(i.id,e.limits.has(i.base)?e.limits.get(i.base)*YA:void 0)}}blocked(t,e){return this.live.blocks.filter(i=>i.base===t&&i.forward===e).length}canBlock(t,e){let i=this.sim&&yu(this.sim.net,t,e);return!!i&&i.length>=Dl.min&&this.blocked(t,e)<i.lanes-1}blockLane(t,e,i){if(!this.canBlock(t,e))return!1;let s=yu(this.sim.net,t,e),r=this.live.blocks.filter(l=>l.base===t&&l.forward===e),o=0;for(;r.some(l=>l.lane===o);)o++;let a,c;if(r.length)({S0:a,S1:c}=r[0]);else{let l=Math.min(Dl.length,s.length*.5),h=Math.min(s.length-l/2-2,Math.max(Dl.edge+l/2,i==null?s.length/2:$r(s,i)));a=wp(s,h-l/2),c=wp(s,h+l/2)}return this.live.blocks.push({base:t,forward:e,lane:o,S0:a,S1:c}),this.applyLive(),!0}clearBlocks(t){this.live.blocks=this.live.blocks.filter(e=>e.base!==t),this.applyLive()}setLimit(t,e){e?this.live.limits.set(t,e):this.live.limits.delete(t),this.applyLive()}setLevel(t){this.level=t;let{g:e,res:i,sim:s}=this;if(!e)return;let r=0;for(let a=0;a<e.m;a++){let c=i.v[a]*t;r+=c*mp(e,a,c)/3600}this.modelled=Math.round(r),this.want=Math.min(this.max,this.modelled);let o=this.want*3;for(;s.count<this.want&&o-- >0;)this.spawn(!0);for(let a of s.byId.keys()){if(s.count<=this.want)break;this.drop(a)}}spawn(t){let e=this.routes.route(Math.random);if(!e||!e.length)return;let i=t?this.routes.startOn(e,Math.random):0,s=this.sim.net.edge(e[i]),r=this.nextId++,o=Fp&&Math.random()<Fp?"truck":"car";this.sim.place(r,e,i,t?Math.random()*s.length:0,s.speed*.5,void 0,.85+Math.random()*.3,o)&&this.info.set(r,{color:o==="truck"?n.truckPaint():n.paint(),kind:o})}drop(t){this.sim.remove(t),this.info.delete(t)}join(t,e,i){let s=this.sim.net.edges.get(t);if(!s)return!1;e=Math.min(s.length,Math.max(0,e-s.trimStart));let r=[t];for(let a of this.sim.byId.values()){let c=a.route.findIndex((l,h)=>h>=a.idx&&l.id===t);if(c>=0){r=a.route.slice(c).map(l=>l.id);break}}let o=this.nextId++;return this.sim.place(o,r,0,e,1.5,0)?(this.info.set(o,{color:i,kind:"car"}),!0):!1}takeNear(t,e,i){for(let s of this.sim.lanes.get(t)||[])for(let r of s){let o=this.info.get(r.id);if(o&&o.kind==="car"&&Math.abs(r.s-e)<i)return this.drop(r.id),o.color}return null}green(t,e){let i=this.sim?.net.edges.get(t);return!i?.signal||i.to!==e||Il(i.signal,t,this.sim.t)!=="red"}signal(t,e){let i=this.sim?.net.edges.get(t);return!i?.signal||i.to!==e?2:{red:0,yellow:1,green:2}[Il(i.signal,t,this.sim.t)]}crossing(t,e){let i=this.plans?.get(t);if(!i)return!1;let s=((this.sim.t-i.offset)%i.cycle+i.cycle)%i.cycle;for(let r of i.phases){if(s<r.duration)return s<r.duration*.6&&r.green.length>0&&r.green.every(o=>Math.abs(Math.sin(this.sim.net.edge(o).headingOut+e))<.7071);s-=r.duration}return!1}step(t){let e=this.sim;if(e){for(this.due+=Math.min(t,.1);this.due>=mr;)this.due<mr*2&&(this.was=this.snap()),this.signs.step(mr),e.step(),this.due-=mr,this.is=null;for(let i of e.finished)this.info.delete(i.id);e.finished.length=0;for(let i of e.byId.values())i.stuck>75&&i.kind!=="bus"&&this.drop(i.id);for(let i=0;i<12&&e.count<this.want;i++)this.spawn(i>8)}}snap(){let{sim:t}=this,e=t.frame(0),i=new Map,s=e.length/Yr,r=new Float32Array(s),o=new Float32Array(s),a=new Float32Array(s);for(let c=0,l=0;c<e.length;c+=Yr,l++){let h=t.byId.get(e[c]);i.set(e[c],c),r[l]=h.v,this.deck(h.route[h.idx],h.s,l,o,a)}return{f:e,row:i,v:r,road:o,rise:a,kinds:t.kinds(),t:t.t}}deck(t,e,i,s,r){let o=(l,h)=>{let d=this.net.edges[l.base],u=Math.min(d.L,Math.max(0,l.reversed?l.fullLength-l.trimStart-h:l.trimStart+h));return this.height(d,u)+(d.hwy?.46:.37)};if(t.connector){let{from:l,to:h}=t.connector,d=o(l,l.length),u=o(h,0),f=Math.min(1,e/(t.length||1));s[i]=d+(u-d)*f,r[i]=(u-d)/Math.max(4,t.length);return}let a=Math.max(0,e-3),c=Math.min(t.length,e+3);s[i]=o(t,e),r[i]=(o(t,c)-o(t,a))/Math.max(.5,c-a)}draw(t){let{sim:e,net:i,m:s,q:r,v:o,s:a,up:c}=this;if(!e)return;let l=this.scale=1,h=this.is??=this.snap(),d=this.was,u=d&&Math.abs(h.t-d.t-mr)<.01?Math.min(1,this.due/mr):1,f=h.f,p=d?.f,x=h.kinds,g=[...this.bodies,this.buses,this.trucks],m=new Array(g.length).fill(0),v=this.bodies.length,_=h.t+this.due,y=Math.min(1,Math.max(0,_-(this.drawnAt??_))),M=1-Math.exp(-y*9),S=1-Math.exp(-y*6);this.drawnAt=_;let b=this.e??=new Gi(0,0,0,"YXZ");if(this.pose.size>f.length/Yr*2+200)for(let A of this.pose.keys())h.row.has(A)||this.pose.delete(A);for(let A of g)A.material=this.mesh.material;for(let A=0,L=0;A<f.length;A+=Yr,L++){let I=x[L],$=f[A],C=this.info.get($);if(!C&&I!==1)continue;let B=I===1?v:I===2?v+1:C.color?.body??1,G=g[B],T=m[B];if(T>=G.instanceMatrix.count)continue;let W=f[A+1],O=f[A+2],Y=f[A+3],q=h.road[L],D=u<1?d.row.get($):void 0;if(D!==void 0&&Math.hypot(p[D+1]-W,p[D+2]-O)<12){W=p[D+1]+(W-p[D+1])*u,O=p[D+2]+(O-p[D+2])*u;let ut=d.road[D/Yr];q=ut+(q-ut)*u,Y-=Math.atan2(Math.sin(Y-p[D+3]),Math.cos(Y-p[D+3]))*(1-u)}let Z=this.pose.get($),F=!Z;F&&this.pose.set($,Z={h:Y,y:null,tilt:0,v:h.v[L],stop:0}),Z.h+=Math.atan2(Math.sin(Y-Z.h),Math.cos(Y-Z.h))*(F||y===0?0:M),Y=Z.h;let tt=I===1||I===2?us[XA[I]].length:Pv[B].length,et=Math.cos(Y),rt=-Math.sin(Y),[U,Q]=this.lie(q,h.rise[L],i.edges[f[A+4]].hwy,W,O,et,rt,tt);if(Z.y===null||Math.abs(U-Z.y)>4?(Z.y=U,Z.tilt=Q):(Z.y+=(U-Z.y)*S,Z.tilt+=(Q-Z.tilt)*S),y>0){let ut=(Z.v-h.v[L])/mr;Z.t!==h.t&&(Z.braking=h.v[L]<.4||ut>.5,Z.v=h.v[L],Z.t=h.t),Z.stop+=((Z.braking?1:0)-Z.stop)*M}o.set(W-et*tt/2,Z.y,O-rt*tt/2),r.setFromEuler(b.set(0,Y,Z.tilt)),a.set(l,l,l),s.compose(o,r,a),G.setMatrixAt(T,s),G.setColorAt(T,C?.color||qA),G.stop.array[T]=Z.stop,m[B]=T+1}g.forEach((A,L)=>{A.count=m[L],A.instanceMatrix.needsUpdate=!0,A.stop.needsUpdate=!0,A.instanceColor&&(A.instanceColor.needsUpdate=!0)});let w=0;a.set(l,l,l);let P=e.work.size?e.marks():null;if(P)for(let A=0;A<P.length&&w<Dl.cones;A+=Mv)o.set(P[A],this.height(i.edges[P[A+3]],P[A+4])+.24,P[A+1]),r.setFromAxisAngle(c,P[A+2]),s.compose(o,r,a),this.cones.setMatrixAt(w++,s);(w||this.cones.count)&&(this.cones.count=w,this.cones.instanceMatrix.needsUpdate=!0),this.gates.update(this)}lie(t,e,i,s,r,o,a,c){let l=s-o*c/2,h=r-a*c/2,d=c*.3,u=f=>Math.max(-.2,Math.min(.2,f));if(this.ground&&!i&&Math.abs(this.ground(l,h)-t)<1.4){let f=this.ground(l+o*d,h+a*d),p=this.ground(l-o*d,h-a*d);return[(f+p)/2,u(Math.atan2(f-p,d*2))]}return[t,u(Math.atan(e))]}height(t,e){let i=Math.min(t.P.length-2,e/t.L*(t.P.length-1)|0);for(;i>0&&t.S[i]>e;)i--;for(;i<t.P.length-2&&t.S[i+1]<e;)i++;let s=Math.min(1,Math.max(0,(e-t.S[i])/(t.S[i+1]-t.S[i]||1)));return t.y[i]+(t.y[i+1]-t.y[i])*s}};function Uv(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new Je;c.morphTargetsRelative=a;let l=0;for(let h=0;h<n.length;++h){let d=n[h],u=0,f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(d.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(e){let h=0,d=[];for(let u=0;u<n.length;++u){let f=n[u].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+h);h+=n[u].attributes.position.count}c.setIndex(d)}for(let h in r){let d=kv(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,d)}for(let h in o){let d=o[h][0].length;if(d!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][u]);let p=kv(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}}return c}function kv(n){let t,e,i,s=-1,r=0;for(let l=0;l<n.length;++l){let h=n[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new ln(o,e,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let d=c/e;for(let u=0,f=h.count;u<f;u++)for(let p=0;p<e;p++){let x=h.getComponent(u,p);a.setComponent(u+d,p,x)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function Ov(n,t){let e=Uint8Array.from(atob(n.data),u=>u.charCodeAt(0)),i=new Uint16Array(e.buffer,e.byteOffset,e.byteLength/2),s=n.fields.length,r=u=>n.fields.indexOf(u),[o,a,c,l,h]=["home","work","am","pm","mode"].map(r),d=[];for(let u=0;u<i.length;u+=s)d.push({home:t[i[u+o]],work:t[i[u+a]],am:i[u+c]*n.unit,pm:i[u+l]*n.unit,mode:n.modes[i[u+h]]});return d}function Fv(n,t){let e=[...t],i=new Map(n.spec.nodes.map(o=>[o.id,o])),s=new Map,r=(o,a)=>(a?n.out:n.into).get(o)?.some(c=>!c.connector&&!c.busOnly)??!1;return(o,a)=>{if(r(o,a)||!e.includes(o))return o;let c=`${o}:${a}`,l=i.get(o);return s.has(c)||s.set(c,e.filter(h=>r(h,a)).reduce((h,d)=>h===o||Math.hypot(i.get(d).x-l.x,i.get(d).z-l.z)<Math.hypot(i.get(h).x-l.x,i.get(h).z-l.z)?d:h,o)),s.get(c)}}var Bv={strip:2.2,disc:2},ZA=/Ramp|Bridge|Route 77/,KA=n=>n.cls!=="Interstate"&&!ZA.test(n.n??"");function zv(n,t,e){let i=0;for(;i<n.length-2&&Math.hypot(n[i+1][0]-n[i][0],n[i+1][1]-n[i][1])<t;)t-=Math.hypot(n[i+1][0]-n[i][0],n[i+1][1]-n[i][1]),i++;let[s,r]=n[i],[o,a]=n[i+1],c=Math.hypot(o-s,a-r)||1,l=Math.min(1,t/c);return[s+(o-s)*l-(a-r)/c*e,r+(a-r)*l+(o-s)/c*e]}function JA(n,t,e,i){let s=[zv(n,t,i)],r=0;for(let o=1;o<n.length-1;o++){if(r+=Math.hypot(n[o][0]-n[o-1][0],n[o][1]-n[o-1][1]),r<=t||r>=e)continue;let[a,c]=n[o-1],[l,h]=n[o],[d,u]=n[o+1],f=Math.hypot(l-a,h-c)||1,p=Math.hypot(d-l,u-h)||1,x=-((h-c)/f+(u-h)/p),g=(l-a)/f+(d-l)/p,m=Math.hypot(x,g)||1;s.push([l+x/m*i,h+g/m*i])}return s.push(zv(n,e,i)),s}var Hv=n=>n.reduce((t,e,i)=>i?t+Math.hypot(e[0]-n[i-1][0],e[1]-n[i-1][1]):0,0);function Gv(n,t,e=[]){let i=new Uint16Array(n.length),s=new Float64Array(n.length);for(let d of t)for(let u of[d.a,d.b])i[u]++,s[u]=Math.max(s[u],d.w);let r=new Set(e),o=[],a=[],c=new Map,l=(d,u,f,p,x={})=>a.push({id:a.length,from:d,to:u,kind:f,length:Hv(p),points:p,...x});t.forEach((d,u)=>{if(!KA(d)||d.a===d.b)return;let f=d.w/2+Bv.strip/2,p=Hv(d.P),x=b=>i[b]>1?Math.sqrt(Math.max(0,(s[b]/2+Bv.disc)**2-f**2)):0,g=x(d.a),m=x(d.b);if(g+m>p*.9){let b=p*.9/(g+m);g*=b,m*=b}let v={};for(let[b,w]of[["R",f],["L",-f]]){let P=JA(d.P,g,p-m,w);v[`a${b}`]=o.push(P[0])-1,v[`b${b}`]=o.push(P[P.length-1])-1,l(v[`a${b}`],v[`b${b}`],"side",P,{street:u})}let[_,y]=[d.P[0],d.P[1]],[M,S]=[d.P[d.P.length-1],d.P[d.P.length-2]];(c.get(d.a)??c.set(d.a,[]).get(d.a)).push({street:u,right:v.aR,left:v.aL,angle:Math.atan2(y[1]-_[1],y[0]-_[0])}),(c.get(d.b)??c.set(d.b,[]).get(d.b)).push({street:u,right:v.bL,left:v.bR,angle:Math.atan2(S[1]-M[1],S[0]-M[0])})});for(let[d,u]of c){if(u.sort((f,p)=>f.angle-p.angle),u.length===1){let[f]=u;l(f.right,f.left,"crossing",[o[f.right],o[f.left]],{node:d,street:f.street});continue}u.forEach((f,p)=>{let x=u[(p+1)%u.length];l(f.right,x.left,"corner",[o[f.right],o[x.left]],{node:d}),u.length>=3&&l(f.right,f.left,"crossing",[o[f.right],o[f.left]],{node:d,street:f.street,...r.has(d)?{signal:!0}:{}})})}let h=o.map(()=>[]);for(let d of a)h[d.from].push(d.id),h[d.to].push(d.id);return{points:o,links:a,out:h}}function Vv(n,t,e){let i=new Float64Array(n.points.length).fill(1/0),s=new Int32Array(n.points.length).fill(-1),r=new Uint8Array(n.points.length),o=[[0,t]];i[t]=0;let a=(h,d)=>{o.push([h,d]);for(let u=o.length-1;u>0;){let f=u-1>>1;if(o[f][0]<=o[u][0])break;[o[u],o[f]]=[o[f],o[u]],u=f}},c=()=>{let h=o[0],d=o.pop();if(o.length){o[0]=d;for(let u=0;;){let f=2*u+1,p=f+1,x=u;if(f<o.length&&o[f][0]<o[x][0]&&(x=f),p<o.length&&o[p][0]<o[x][0]&&(x=p),x===u)break;[o[u],o[x]]=[o[x],o[u]],u=x}}return h};for(;o.length;){let[h,d]=c();if(!r[d]){if(r[d]=1,d===e)break;for(let u of n.out[d]){let f=n.links[u],p=f.from===d?f.to:f.from;h+f.length<i[p]&&(i[p]=h+f.length,s[p]=u,a(i[p],p))}}}if(!r[e])return;let l=[];for(let h=e;h!==t;){let d=n.links[s[h]];l.push(d.id),h=d.from===h?d.to:d.from}return l.reverse()}var Be={extra:.38,midday:.5,near:400,walkReach:800,walkSpeed:1.3,lunch:[41400,48600],lunchStay:[1800,3600],errandStay:[600,1800],shopHours:[32400,72e3],byCar:.33,byFoot:.17,schoolWalk:1600,early:[300,1200],late:[0,900],dropOff:[30,90],lunchKinds:["food","cafe"],errandKinds:["grocery","shop","food","cafe","drink"],parkWalk:[60,400],parkSpots:6};function Wv(n,t,e,i,s,r=7,o=[]){let a=r>>>0,c=()=>{a=a+1831565813|0;let D=Math.imul(a^a>>>15,1|a);return D=D+Math.imul(D^D>>>7,61|D)^D,((D^D>>>14)>>>0)/4294967296},l=([D,Z])=>D+(Z-D)*c(),h=new Set(s),d=new ks(e),u=Fv(e,h),f=new Map(e.spec.nodes.map(D=>[D.id,[D.x,D.z]])),p=(D,Z)=>Math.hypot(D[0]-Z[0],D[1]-Z[1]),x=(D,Z)=>Z.reduce((F,tt,et)=>p(D,tt)<p(D,Z[F])?et:F,0),g=[...f.keys()].filter(D=>[e.out.get(D),e.into.get(D)].every(Z=>Z?.some(F=>!F.connector&&!F.busOnly&&F.speed<He.mergeSpeed))),m=g.map(D=>f.get(D)),v=D=>({node:g[x(D,m)],point:x(D,i.points)}),_=t.places.map(D=>v([D.x,D.z])),y=new Map,M=D=>y.get(D)??y.set(D,x(f.get(D),i.points)).get(D),S=[],b=[],w=0,P=(D,Z)=>{let F=D===Z?void 0:d.path(u(D,!0),u(Z,!1));return F?.length?{route:F,time:F.reduce((tt,et)=>tt+d.cost(e.edge(et)),0)}:void 0},A=(D,Z,F,tt,et,rt=0,U=!1)=>{if(D===Z)return;let Q=P(D,Z);if(!Q){w++;return}let{route:ut,time:st}=Q,ft=e.edge(ut.at(-1));return S.push({kind:"car",route:ut,depart:U?F-st:F,purpose:tt,...et===void 0?{}:{place:et},...rt?{stops:[{edge:ft.id,s:ft.length/2,dwell:rt}]}:{}}),U?rt:st+rt},L=new Map,I=(D,Z,F,tt,et,rt=!1)=>{let U=`${D}>${Z}`;L.has(U)||L.set(U,D===Z?void 0:Vv(i,D,Z));let Q=L.get(U);if(!Q?.length)return;let ut=Q.reduce((ft,kt)=>ft+i.links[kt].length,0),st=ut/Be.walkSpeed;return b.push({depart:rt?F-st:F,links:Q,length:ut,purpose:tt,...et===void 0?{}:{place:et}}),rt?0:st},$=new Map,C=(D,Z)=>{let F=`${D}:${Z.join()}`,tt=$.get(F);if(!tt){let rt=f.get(D);tt=t.places.flatMap((U,Q)=>{let ut=p(rt,[U.x,U.z]);return Z.includes(U.kind)&&ut<=Be.walkReach?[{place:Q,w:Math.exp(-ut/Be.near)}]:[]}),$.set(F,tt)}let et=c()*tt.reduce((rt,U)=>rt+U.w,0);return tt.find(rt=>(et-=rt.w)<0)?.place},B=new Map,G=D=>{let Z=B.get(D);if(!Z){let F=f.get(D),[tt,et]=Be.parkWalk,rt=i.points.flatMap((U,Q)=>p(F,U)>=tt&&p(F,U)<=et?[Q]:[]);Z=rt.length?Array.from({length:Be.parkSpots},()=>rt[Math.floor(c()*rt.length)]):[],B.set(D,Z)}return Z.length?Z[Math.floor(c()*Z.length)]:void 0},T=new Map,W=D=>(T.has(D)||T.set(D,o.length?x(o[x(f.get(D),o)],i.points):void 0),T.get(D)),O=Be.extra*Be.midday/2,Y=Be.extra*(1-Be.midday);for(let D of n){if(D.mode==="home")continue;let Z=!h.has(D.work),F=!h.has(D.home);if(Z&&c()<O){let U=C(D.work,Be.lunchKinds);if(U!==void 0){let Q=l(Be.lunch),ut=I(M(D.work),_[U].point,Q,"lunch",U);ut!==void 0&&I(_[U].point,M(D.work),Q+ut+l(Be.lunchStay),"lunch",U)}}let tt=D.pm>=Be.shopHours[0]&&D.pm<Be.shopHours[1],et=Z&&tt&&c()<Y&&(D.mode==="drive"||D.mode==="walk"&&F)?C(D.work,Be.errandKinds):void 0,rt=et===void 0?void 0:_[et];if(D.mode==="drive"||D.mode==="passenger"){let U=D.mode==="drive"?A(D.home,D.work,D.am,"commute"):P(D.home,D.work)?.time,Q=Z?G(D.work):void 0;Q!==void 0&&(U!==void 0&&I(Q,M(D.work),D.am+U,"commute"),I(M(D.work),Q,D.pm,"commute",void 0,!0))}if(D.mode==="transit"){let U=P(D.home,D.work)?.time,Q=F?W(D.home):void 0,ut=Z?W(D.work):void 0;Q!==void 0&&(I(M(D.home),Q,D.am,"commute"),U!==void 0&&I(Q,M(D.home),D.pm+U,"commute")),ut!==void 0&&(U!==void 0&&I(ut,M(D.work),D.am+U,"commute"),I(M(D.work),ut,D.pm,"commute"))}if(D.mode==="drive"){let U=rt&&A(D.work,rt.node,D.pm,"errand",et);!rt||U===void 0?A(D.work,D.home,D.pm,"commute"):A(rt.node,D.home,D.pm+U+l(Be.errandStay),"errand",et)}else if(D.mode==="walk"&&Z&&F){I(M(D.home),M(D.work),D.am,"commute");let U=rt&&I(M(D.work),rt.point,D.pm,"errand",et);!rt||U===void 0?I(M(D.work),M(D.home),D.pm,"commute"):I(rt.point,M(D.home),D.pm+U+l(Be.errandStay),"errand",et)}}let q=n.filter(D=>D.mode!=="home"&&!h.has(D.home)).map(D=>D.home);for(let D of t.schools){let Z=t.places[D.place],F=_[D.place],tt=[Z.x,Z.z];for(let rt=Math.round(D.students*Be.byCar);rt>0&&q.length;rt--){let U=q[Math.floor(c()*q.length)];for(let Q of[D.start-l(Be.early),D.end+l(Be.late)]){let ut=A(U,F.node,Q,"school",D.place,l(Be.dropOff),!0);ut!==void 0&&A(F.node,U,Q+ut,"school",D.place)}}let et=q.filter(rt=>p(f.get(rt),tt)<=Be.schoolWalk);for(let rt=Math.round(D.students*Be.byFoot);rt>0&&et.length;rt--){let U=M(et[Math.floor(c()*et.length)]);I(U,F.point,D.start-l(Be.early),"school",D.place,!0)!==void 0&&I(F.point,U,D.end+l(Be.late),"school",D.place)}}return{cars:S,walks:b,unrouted:w}}var Bp=["#2f4f73","#8d2f2b","#4f6a58","#c5cacc","#33393d","#b9a37c","#6b4f7a","#d9893a","#e9ebea","#1f2427"].map(n=>new Rt(n)),Vp=["#2b3a55","#23262b","#6f6350","#4a4f57","#8a8272","#39465e"],Wp=["#1d1815","#3b2619","#6b4a2b","#a98652","#8d8b88","#5a2f1c"],$p=["#f0c9a8","#dba884","#b67d55","#8a5a3a","#5c3a26"],zp=0,Gu=1,qv=2,Xp=3,Yv=4,qp=5,Yp=6,jA=1.45,kl=(n,t,e)=>Math.floor((n*.754877+e)%1*t),Hp=n=>n.map(t=>new Rt(t)),Hu=6e3,QA=60,t2=.5,e2=2600,Gp=n=>(n%Ce+Ce)%Ce;function $v(n){let t=[],e=(s,r,o,a,c,l=0)=>{s=s.toNonIndexed().translate(o,a,c),s.deleteAttribute("uv");let h=s.attributes.position.count;s.setAttribute("part",new ln(new Float32Array(h).fill(r),1)),s.setAttribute("swing",new ln(new Float32Array(h).fill(l),1)),t.push(s)},i=(s,r,o,a=7,c=1)=>new ns(s,r,o,n?4:a,c,n);e(i(.2,.155,.5,8).scale(.64,1,1.08),zp,0,1.17,0),e(new pi(.2,n?4:8,n?1:3,0,6.2832,0,1.5708).scale(.64,.4,1.08),zp,0,1.42,0),e(i(.155,.15,.16,8).scale(.7,1,1.05),Xp,0,.88,0),e(i(.05,.06,.1,6),Gu,0,1.52,0),e(new pi(.105,n?5:9,n?4:7).scale(1,1.2,.88),Gu,.01,1.65,0),e(new pi(.116,n?5:9,n?2:4,0,6.2832,0,1.6).scale(1,1.15,.92).rotateZ(.32),qv,-.008,1.665,0),e(i(.09,.11,.24,7).scale(.55,1,1),qp,-.075,1.56,0),e(new Wi(.13,.36,.27),Yp,-.18,1.22,0);for(let s of[-1,1])e(i(.085,.055,.82,7,2),Xp,0,.47,s*.088,s),e(new Wi(.25,.08,.095),Yv,.045,.04,s*.088,s),e(i(.055,.042,.52,6),zp,0,1.16,s*.245,-s*2),n||e(new pi(.045,5,4),Gu,0,.87,s*.245,-s*2);return Uv(t)}function Xv(n){let t=n?new er:new _e({roughness:.85});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,{pants:{value:Hp(Vp)},hairs:{value:Hp(Wp)},skins:{value:Hp($p)}}),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
      attribute float part, swing; attribute vec4 look; attribute vec2 gait; uniform vec3 pants[${Vp.length}], hairs[${Wp.length}], skins[${$p.length}];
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
        if ((part == ${qp}. && look.w < 1.) || (part == ${Yp}. && mod(look.w, 2.) < 1.)) transformed = vec3(0., 1.3, 0.);`).replace(n?"none":"#include <color_vertex>",`#include <color_vertex>
        if (part == ${Gu}.) vColor.rgb = skins[int(look.y)]; else if (part == ${qv}. || part == ${qp}.) vColor.rgb = hairs[int(look.z)];
        else if (part == ${Xp}.) vColor.rgb = pants[int(look.x)]; else if (part == ${Yv}.) vColor.rgb = vec3(.035); else if (part == ${Yp}.) vColor.rgb = pants[int(look.z)] * .7;`)},t}var Vu=class{constructor(t,e){this.T=e,this.active=[],this.walks=[],this.next=0,this.at=void 0;let i=$v(!1),s=r=>new es(new Float32Array(Hu*r),r).setUsage($f);this.look=s(4),this.gait=s(2),this.near=i,this.far=$v(!0);for(let r of[this.near,this.far])r.setAttribute("look",this.look),r.setAttribute("gait",this.gait);this.mesh=new Wn(i,Xv(),Hu),this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,this.mesh.customDepthMaterial=Xv(!0),this.mesh.setColorAt(0,Bp[0]),this.mesh.count=0,t.add(this.mesh),this.m=new ae,this.q=new Fe,this.v=new z,this.size=new z(1,1,1),this.up=new z(0,1,0)}async plan(t,e){let[i,s]=await Promise.all(["population","places"].map(o=>fetch(`data/${o}.json`).then(a=>a.json())));this.w=Gv(t.nodes.map(([o,a])=>[o/10,a/10]),t.edges,[...e.plans?.keys()??[]]);let r=Wv(Ov(i,t.zones),s,e.sim.net,this.w,t.zones.slice(0,t.gates),7,(e.transit?.where??[]).filter(([o])=>Number.isFinite(o)));this.walks=r.walks.map((o,a)=>({...o,depart:Gp(o.depart),shirt:Bp[a%Bp.length],look:[kl(a,Vp.length,.1),kl(a*3,$p.length,.3),kl(a*5,Wp.length,.5),kl(a*7,4,.7)],tall:.92+kl(a*11,16,.9)/100,lane:(a*.618034%1-.5)*1.4,start:this.startOf(o.links)})).sort((o,a)=>o.depart-a.depart),this.at=void 0}startOf(t){let e=this.w.links[t[0]],i=this.w.links[t[1]];return!i||e.to===i.from||e.to===i.to?e.from:e.to}place(t,e){let i={walk:t,i:0,s:0,from:t.start,gone:e};for(let s=e;i.i<t.links.length;i.i++){let r=this.w.links[t.links[i.i]];if(s<r.length)return i.s=s,i;s-=r.length,i.from=r.from===i.from?r.to:r.from}return null}sync(t){this.active=[],this.next=0;for(let e of this.walks){let i=Gp(t-e.depart)*Be.walkSpeed;if(i<e.length){let s=this.place(e,i);s&&this.active.push(s)}}this.next=this.walks.findIndex(e=>e.depart>t),this.next<0&&(this.next=this.walks.length)}step(t,e,i){if(!this.walks.length||!e.sim)return;let s=e.sim.clock;if(this.at===void 0||Math.abs(Gp(s-this.at+Ce/2)-Ce/2)>QA)this.sync(s);else for(s<this.at&&(this.next=0);this.next<this.walks.length&&this.walks[this.next].depart<=s&&this.active.length<Hu;){let o=this.place(this.walks[this.next++],0);o&&this.active.push(o)}this.at=s,this.active=this.active.filter(o=>{o.still=!1;for(let a=t*Be.walkSpeed;a>0;){let c=this.w.links[o.walk.links[o.i]];if(o.s===0&&c.kind==="crossing"&&(c.signal&&!e.crossing(c.node,this.angle(c,o.from))||!i&&!e.sim.mayCross(c.node,c.street)))return o.still=!0,!0;let l=Math.min(a,c.length-o.s);if(o.s+=l,o.gone+=l,a-=l,o.s>=c.length-1e-6&&(o.from=c.from===o.from?c.to:c.from,o.i++,o.s=0,o.i>=o.walk.links.length))return!1}return!0});let r=new Map;if(!i)for(let o of this.active){let a=this.w.links[o.walk.links[o.i]];a.kind==="crossing"&&o.s>0&&(r.get(a.node)||r.set(a.node,new Set).get(a.node)).add(a.street)}e.sim.crosswalks=r}angle(t,e){let[i,s]=t.from===e?[t.points[0],t.points.at(-1)]:[t.points.at(-1),t.points[0]];return Math.atan2(s[1]-i[1],s[0]-i[0])}spot(t){let e=this.w.links[t.walk.links[t.i]],i=e.from===t.from?e.points:[...e.points].reverse(),s=t.s;for(let r=1;r<i.length;r++){let o=i[r-1],a=i[r],c=Math.hypot(a[0]-o[0],a[1]-o[1]);if(s<=c||r===i.length-1){let l=c?Math.min(1,s/c):0,h=c?t.walk.lane/c:0;return[o[0]+(a[0]-o[0])*l-(a[1]-o[1])*h,o[1]+(a[1]-o[1])*l+(a[0]-o[0])*h,Math.atan2(a[1]-o[1],a[0]-o[0]),e.kind==="crossing"]}s-=c}}draw(t,e,i){let{mesh:s,m:r,q:o,v:a,size:c,up:l,T:h,look:d,gait:u}=this;if(i||t>e2||!/model/.test(e)){s.count=0;return}s.geometry=t>160?this.far:this.near;let f=0,p=Math.min(2.6,Math.max(1,t/220));for(let x of this.active){if(f>=Hu)break;let g=this.spot(x);if(!g)continue;let[m,v,_,y]=g;a.set(m,h.h(m,v)+(y?.38:t2),v),o.setFromAxisAngle(l,-_),c.setScalar(p*x.walk.tall),r.compose(a,o,c),s.setMatrixAt(f,r),s.setColorAt(f,x.walk.shirt),d.set(x.walk.look,f*4),u.setXY(f,x.gone/jA*6.2832%6.2832,x.still?0:1),f++}s.count=f,s.instanceMatrix.needsUpdate=d.needsUpdate=u.needsUpdate=!0,s.instanceColor&&(s.instanceColor.needsUpdate=!0)}};function Wu(n,t,e,i){let s=[];for(let r=0;r<n.length;r++){let o=n[r],a=n[(r+1)%n.length],c=i(o[t],e),l=i(a[t],e);if(c&&s.push(o),c!==l){let h=(e-o[t])/(a[t]-o[t]);s.push([o[0]+(a[0]-o[0])*h,o[1]+(a[1]-o[1])*h])}}return s}var Zv=(n,t)=>n>=t,Kv=(n,t)=>n<=t;function Zr(n,t,e,i,s,r=6){let o=t.map(u=>u[0]),a=t.map(u=>u[1]),c=Math.max(...o),l=Math.max(...a),h=s.x0,d=s.z0;for(let u=h+Math.floor((Math.min(...o)-h)/r)*r;u<c;u+=r){let f=Wu(Wu(t,0,u,Zv),0,u+r,Kv);if(f.length<3)continue;let p=1e9,x=-1e9;for(let g of f)p=Math.min(p,g[1]),x=Math.max(x,g[1]);for(let g=d+Math.floor((p-d)/r)*r;g<x;g+=r){let m=Wu(Wu(f,1,g,Zv),1,g+r,Kv);if(m.length<3)continue;let v=n.count;if(m.forEach(_=>n.v(_[0],s.h(_[0],_[1])+e,_[1],0,1,0,i)),m.length===4&&m.every(_=>(_[0]===u||_[0]===u+r)&&(_[1]===g||_[1]===g+r))){let _=m.map((y,M)=>[M,(y[0]>u?1:0)+(y[1]>g?2:0)]).sort((y,M)=>y[1]-M[1]).map(y=>v+y[0]);n.tri(_[0],_[2],_[1]),n.tri(_[1],_[2],_[3]);continue}is.triangulateShape(m.map(_=>new Dt(_[0],_[1])),[]).forEach(([_,y,M])=>{let S=m[_],b=m[y],w=m[M];(b[0]-S[0])*(w[1]-S[1])-(b[1]-S[1])*(w[0]-S[0])>0?n.tri(v+_,v+M,v+y):n.tri(v+_,v+y,v+M)})}}}function ds(n,t,e,i,s,r,o=0,a=0){let c=o,l=!0;for(let h=1;h<t.length;h++){let d=t[h-1],u=t[h],f=Math.hypot(u[0]-d[0],u[1]-d[1]);if(f<.01)continue;let p=(u[0]-d[0])/f,x=(u[1]-d[1])/f,g=(v,_)=>{let y=Math.max(1,Math.ceil((_-v)/5)),M=n.count;for(let S=0;S<=y;S++){let b=v+(_-v)*S/y;for(let w of[-1,1]){let P=d[0]+p*b-x*e/2*w,A=d[1]+x*b+p*e/2*w;n.v(P,r.h(P,A)+i,A,0,1,0,s)}if(S){let w=M+S*2;n.tri(w-2,w-1,w),n.tri(w-1,w+1,w)}}};if(!o){g(-e/2,f+e/2);continue}let m=0;for(;m<f;){let v=Math.min(f,m+c);l&&g(m,v),c-=v-m,m=v,c<=.001&&(l=!l,c=l?o:a)}}}function _n(n,t,e,i,s){let r=new z(...t),o=new z(...e),a=o.clone().sub(r).normalize(),c=(Math.abs(a.y)>.9?new z(1,0,0):new z(0,1,0)).cross(a).normalize(),l=a.clone().cross(c),h=n.count;for(let d=0;d<4;d++){let u=d*1.5708+.785,f=c.clone().multiplyScalar(Math.cos(u)).addScaledVector(l,Math.sin(u));for(let p of[r,o])n.v(p.x+f.x*i,p.y+f.y*i,p.z+f.z*i,f.x,f.y,f.z,s)}for(let d=0;d<4;d++){let u=h+d*2,f=h+(d+1)%4*2;n.tri(u,u+1,f+1),n.tri(u,f+1,f)}}var vn=(n,t,e,i)=>{let s=t.map(r=>n.v(...r,...e,i));n.tri(s[0],s[1],s[2]),n.tri(s[0],s[2],s[3])};function $u(n,t,e,i,s,r,o,a,c,l){let h=(d,u,f)=>[t-r*d*o/2+s*f*c/2,e+u*a/2,i+s*d*o/2+r*f*c/2];vn(n,[h(-1,-1,1),h(1,-1,1),h(1,1,1),h(-1,1,1)],[s,0,r],l),vn(n,[h(-1,-1,-1),h(1,-1,-1),h(1,1,-1),h(-1,1,-1)],[-s,0,-r],l);for(let d of[-1,1])vn(n,[h(d,-1,-1),h(d,-1,1),h(d,1,1),h(d,1,-1)],[-r*d,0,s*d],l);vn(n,[h(-1,1,-1),h(1,1,-1),h(1,1,1),h(-1,1,1)],[0,1,0],l),vn(n,[h(-1,-1,-1),h(1,-1,-1),h(1,-1,1),h(-1,-1,1)],[0,-1,0],l)}var cn=Object.fromEntries(Object.entries({turf:"#2f6e40",grass:"#47793a",worn:"#8b8f58",dirt:"#97603f",clay:"#8f847a",sand:"#e2d2a4",asphalt:"#85898b",track:"#944033","court red":"#853628","court green":"#5a8a72","court blue":"#3c5e88",navy:"#1b2c4d",white:"#f6f6f0",lane:"#e9cfc6",faint:"#c5dcc4",yellow:"#ffe36b",green:"#3a6b50",net:"#dfe3e2",steel:"#dfe3e4",rise:"#aab2b5",pole:"#8f989b",lamp:"#f7f4e2",gold:"#e8c33c"}).map(([n,t])=>[n,qt(t)]));function Jv(n,t){let e=new Ue,i=new Ue,s=r=>{let o=[];for(let a=0;a<r.length;a+=2)o.push([r[a]/10,r[a+1]/10]);return o};n.areas.forEach(([r,o,a])=>Zr(e,s(a),.1+o*.03,cn[r],t)),n.lines.forEach(([r,o,a])=>ds(e,s(a),o/100,.3,cn[r],t));for(let[r,o,a]of n.goals.map(c=>[c[0],c.slice(1,-1),c[c.length-1]/100])){let c=s(o.flat()),[l,h,d]=c,u=t.h(l[0],l[1]),f=[(l[0]+h[0])/2,(l[1]+h[1])/2];if(r==="soccer"){let p=d[0]-f[0],x=d[1]-f[1],g=m=>[m[0],m[1]];for(let m of[l,h])_n(i,[...g(m).slice(0,1),u,m[1]],[m[0],u+a,m[1]],.09,cn.white),_n(i,[m[0],u+a,m[1]],[m[0]+p,u+.1,m[1]+x],.05,cn.white);_n(i,[l[0],u+a,l[1]],[h[0],u+a,h[1]],.09,cn.white),_n(i,[l[0]+p,u+.1,l[1]+x],[h[0]+p,u+.1,h[1]+x],.05,cn.white)}if(r==="football"){_n(i,[f[0],u,f[1]],[f[0],u+3.05,f[1]],.12,cn.gold),_n(i,[l[0],u+3.05,l[1]],[h[0],u+3.05,h[1]],.09,cn.gold);for(let p of[l,h])_n(i,[p[0],u+3.05,p[1]],[p[0],u+a,p[1]],.07,cn.gold)}if(r==="hoop"){let p=h[0]-l[0],x=h[1]-l[1],g=Math.hypot(p,x),m=-x/g*.9,v=p/g*.9,_=[l[0]+p*.75,l[1]+x*.75];_n(i,[l[0],u,l[1]],[l[0],u+3.2,l[1]],.08,cn.pole),_n(i,[l[0],u+3.2,l[1]],[_[0],u+3.3,_[1]],.06,cn.pole);for(let y of[1,-1])vn(i,[[_[0]-m*y,u+2.9,_[1]-v*y],[_[0]+m*y,u+2.9,_[1]+v*y],[_[0]+m*y,u+3.95,_[1]+v*y],[_[0]-m*y,u+3.95,_[1]-v*y]],[p/g*y,0,x/g*y],cn.white)}}for(let[r,o,a,c]of n.stands){let[l,h,d,u]=s(r),f=(_,y)=>{let M=l[0]+(u[0]-l[0])*_,S=l[1]+(u[1]-l[1])*_,b=h[0]+(d[0]-h[0])*_,w=h[1]+(d[1]-h[1])*_;return[M+(b-M)*y,S+(w-S)*y]},p=[l[0]-u[0],l[1]-u[1]],x=Math.hypot(...p),g=[p[0]/x,0,p[1]/x],m=Math.min(t.h(...l),t.h(...h),t.h(...u),t.h(...d))-.5,v=_=>o/100+(a-o)/100*_/(c-1);for(let _=0;_<c;_++){let y=_/c,M=(_+1)/c,S=v(_),b=_?v(_-1):m,w=f(y,0),P=f(y,1),A=f(M,0),L=f(M,1);vn(i,[[w[0],S,w[1]],[P[0],S,P[1]],[L[0],S,L[1]],[A[0],S,A[1]]],[0,1,0],cn.steel),vn(i,[[w[0],b,w[1]],[P[0],b,P[1]],[P[0],S,P[1]],[w[0],S,w[1]]],g,cn.rise);for(let[I,$]of[[w,A],[P,L]])vn(i,[[I[0],m,I[1]],[$[0],m,$[1]],[$[0],S,$[1]],[I[0],S,I[1]]],[g[2],0,-g[0]],cn.rise)}vn(i,[[u[0],m,u[1]],[d[0],m,d[1]],[d[0],v(c-1)+1,d[1]],[u[0],v(c-1)+1,u[1]]],[-g[0],0,-g[2]],cn.rise)}for(let[r,o]of n.fences)for(let a=3;a<o.length;a+=3){let[c,l,h,d,u,f]=o.slice(a-3,a+3).map(m=>m/10),p=Math.hypot(d-c,u-l)||1,x=t.h(c,l)-.3,g=t.h(d,u)-.3;vn(i,[[c,x,l],[d,g,u],[d,g+.3+f,u],[c,x+.3+h,l]],[(u-l)/p,0,-(d-c)/p],cn[r])}for(let[r,o,a,c]of n.posts.map(l=>[l[0]/10,l[1]/10,l[2]/10,l[3]*Math.PI/180])){let l=t.h(r,o),h=Math.cos(c),d=Math.sin(c);_n(i,[r,l,o],[r,l+a,o],.28,cn.pole);for(let u of[0,1,2]){let p=l+a-1.7*u,x=p-1.3,g=(m,v)=>[r+h*.5-d*2.6*m,v,o+d*.5+h*2.6*m];vn(i,[g(-1,x),g(1,x),g(1,p),g(-1,p)],[h,.2,d],cn.lamp),vn(i,[g(-1,x),g(1,x),g(1,p),g(-1,p)],[-h,0,-d],cn.pole)}}if(n.seats){let r=n.seats,o=new Map,a=(l,h)=>l*1e3+h,c=l=>(l/=255,l<=.04045?l/12.92:((l+.055)/1.055)**2.4);for(let[l,h,d,u]of r.rows){let f=Yo(d),p=Yo(u);for(let x=0;x<f.length;x++)o.set(a(l,h+x),[r.base+f[x]/12,[c(p[x*3]),c(p[x*3+1]),c(p[x*3+2])]])}o.forEach(([l,h],d)=>{let u=Math.floor(d/1e3),f=d%1e3,p=r.x+f,x=r.z+u,g=(M,S)=>{let b=0,w=0;for(let P of[M-1,M])for(let A of[S-1,S]){let L=o.get(a(P,A));L&&Math.abs(L[0]-l)<.9&&(b+=L[0],w++)}return w?b/w:l},m=[[p,g(u,f),x],[p,g(u+1,f),x+1],[p+1,g(u+1,f+1),x+1],[p+1,g(u,f+1),x]],v=new z(m[1][0]-m[0][0],m[1][1]-m[0][1],m[1][2]-m[0][2]),_=new z(m[3][0]-m[0][0],m[3][1]-m[0][1],m[3][2]-m[0][2]),y=v.cross(_).normalize();vn(i,m,[y.x,y.y,y.z],h);for(let[M,S,b,w,P]of[[0,1,3,2,[1,0,0]],[0,-1,0,1,[-1,0,0]],[1,0,1,2,[0,0,1]],[-1,0,0,3,[0,0,-1]]]){let A=o.get(a(u+M,f+S));if(A&&A[0]>l-.9)continue;let L=A?A[0]:t.h(p+.5+S,x+.5+M)-.3;L<l-.05&&vn(i,[[m[b][0],L,m[b][2]],[m[w][0],L,m[w][2]],m[w],m[b]],P,cn.rise)}})}return{flat:e.build(),up:i.build()}}var We=Object.fromEntries(Object.entries({road:"#777c7e",cobble:"#85796d",brick:"#7c5143",concrete:"#bdb9ae",tar:"#8f9293",curb:"#aaa9a3",white:"#eceae2",yellow:"#dfb33a",green:"#4f9a68",pole:"#59636a",dark:"#1d2427",post:"#8d9498",sign:"#d5dd2a",amber:"#8a5a14",back:"#9aa1a4"}).map(([n,t])=>[n,qt(t)])),n2=[We.brick,We.concrete,We.tar,We.cobble],i2=.36,Zp=.5,Ko=.42,jv=new Rt("#ff3b2f"),Kp=new Rt("#ffb020"),s2=new Rt("#2fe08a"),Jo=new Rt("#2a2f31"),r2=new Rt("#f4f7f2"),Qv=new Rt("#ff7a1f"),Ul=n=>{let t=[];for(let e=0;e<n.length;e+=2)t.push([n[e]/10,n[e+1]/10]);return t},yi=n=>n*Math.PI/180,Ol=[[[-.1,-1.5],[.1,-1.5],[.1,.6],[-.1,.6]],[[-.4,.6],[.4,.6],[0,1.6]]],gr=n=>[[[-.1,-1.5],[.1,-1.5],[.1,.55],[-.1,.55]],[[.1*-n,.35],[.75*n,.35],[.75*n,.55],[.1*-n,.55]],[[.75*n,0],[.75*n,.9],[1.5*n,.45]]],t_=[[[-.5,-.9],[-.1,-.9],[-.1,-.5],[-.5,-.5]],[[.1,.1],[.5,.1],[.5,.5],[.1,.5]],[[-.35,-.6],[-.2,-.7],[.35,.25],[.2,.35]]],o2=[[[-.5,.9],[0,1.4],[0,1.65],[-.5,1.15]],[[.5,.9],[0,1.4],[0,1.65],[.5,1.15]]],a2=[gr(-1),Ol,gr(1),[...Ol,...gr(-1)],[...Ol,...gr(1)],[...gr(-1),...gr(1)],[...Ol,...gr(-1),...gr(1)],t_,[...t_,...o2],Ol];function e_(n,t,e){let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),n,t);let s=new Dr(i);return s.colorSpace=In,s.anisotropy=8,s}var n_=(n,t,e)=>{n.beginPath();for(let i=0;i<8;i++)n.lineTo(e/2+Math.cos(yi(22.5+i*45))*t,e/2+Math.sin(yi(22.5+i*45))*t);n.closePath(),n.fill()};function i_(n,t,e){let i=new Ue,s=new Ue,r=new Ue,o=new Ue,a=e?18:9,c=new an,l=U=>new _e({vertexColors:!0,roughness:.93,...U});n.road.forEach(([U,Q])=>Zr(i,Ul(Q),i2,U?We.cobble:We.road,t,a));let h=(U,Q)=>{let ut=Ul(U);Zr(s,ut,Zp,Q,t,a);let st=0;ut.forEach((ft,kt)=>{let ht=ut[(kt+1)%ut.length];st+=ft[0]*ht[1]-ht[0]*ft[1]}),ut.forEach((ft,kt)=>{let ht=ut[(kt+1)%ut.length];st<0&&([ft,ht]=[ht,ft]);let $t=Math.hypot(ht[0]-ft[0],ht[1]-ft[1]);if($t<.2)return;let te=t.h(...ft),Ut=t.h(...ht);vn(s,[[ft[0],te+.2,ft[1]],[ht[0],Ut+.2,ht[1]],[ht[0],Ut+Zp,ht[1]],[ft[0],te+Zp,ft[1]]],[(ht[1]-ft[1])/$t,0,-(ht[0]-ft[0])/$t],We.curb)})};n.walk.forEach(([U,Q])=>h(Q,n2[U])),n.median.forEach(U=>h(U,We.concrete));for(let[U,Q,ut]of n.lines){let st=Ul(ut),ft=Q/100;if(U===2)for(let kt of[-.12,.12])ds(r,st.map((ht,$t)=>{let te=st[Math.max(0,$t-1)],Ut=st[Math.min(st.length-1,$t+1)],Kt=Math.hypot(Ut[0]-te[0],Ut[1]-te[1])||1;return[ht[0]-(Ut[1]-te[1])/Kt*kt,ht[1]+(Ut[0]-te[0])/Kt*kt]}),ft,Ko,We.yellow,t);else ds(r,st,ft,Ko,U===3||U===4?We.yellow:U===5?We.green:We.white,t,U===1||U===4?3:U===5?1.2:0,U===1||U===4?6:U===5?1.2:0)}for(let U of n.cross){let Q=Ul(U),ut=.5;for(let st=1;st<Q.length;st++){let ft=Q[st-1],kt=Q[st],ht=Math.hypot(kt[0]-ft[0],kt[1]-ft[1]),$t=(kt[0]-ft[0])/ht,te=(kt[1]-ft[1])/ht;for(;ut<ht-.2;ut+=1.2){let Ut=ft[0]+$t*ut,Kt=ft[1]+te*ut;ds(r,[[Ut-te*1.2,Kt+$t*1.2],[Ut+te*1.2,Kt-$t*1.2]],.6,Ko,We.white,t)}ut-=ht}}n.bars.forEach(U=>ds(r,Ul(U),.5,Ko,We.white,t));for(let[U,Q,ut,st]of n.arrows){let ft=Q/10,kt=ut/10,ht=Math.sin(yi(st)),$t=Math.cos(yi(st)),te=t.h(ft,kt)+Ko+.01;for(let Ut of a2[U]){let Kt=r.count;Ut.forEach(([Nt,le])=>{let ce=ft+Nt*$t+le*ht,Yt=kt+Nt*ht-le*$t;r.v(ce,t.h(ce,Yt)+Ko+.01,Yt,0,1,0,We.white)});let At=(Ut[1][0]-Ut[0][0])*(Ut[2][1]-Ut[0][1])-(Ut[1][1]-Ut[0][1])*(Ut[2][0]-Ut[0][0])>0;for(let Nt=2;Nt<Ut.length;Nt++)At?r.tri(Kt,Kt+Nt-1,Kt+Nt):r.tri(Kt,Kt+Nt,Kt+Nt-1)}}let d=(U,Q,ut)=>{let st=new de(U.build(),Q);return st.receiveShadow=!0,st.castShadow=!!ut,st.matrixAutoUpdate=!1,c.add(st),st},u=d(i,l()),f=d(s,l()),p=d(r,l({polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4})),x=new Map,g=new Set,m=[],v=U=>t.h(U[0],U[1])+.4;for(let[U,Q,ut,st,ft,kt,ht,$t]of n.heads){let te=[U/10,Q/10],Ut=[kt/10,ht/10],Kt=v(Ut)+($t?5.4:3.5);if(m.push({p:te,turn:yi(ut),arc:st,node:ft,y:Kt}),$t){let At=Math.round(Math.atan2(te[1]-Ut[1],te[0]-Ut[0])*4),Nt=`${kt},${ht},${At}`,le=Math.hypot(te[0]-Ut[0],te[1]-Ut[1]);g.add(`${kt},${ht}`),x.get(Nt)?.l>le||x.set(Nt,{p:te,q:Ut,l:le,arm:$t})}}for(let[U,Q]of n.poles){let ut=[U/10,Q/10],st=v(ut),ft=g.has(`${U},${Q}`);_n(o,[ut[0],st-.3,ut[1]],[ut[0],st+(ft?6.6:4),ut[1]],ft?.15:.09,We.pole)}x.forEach(({p:U,q:Q,arm:ut})=>{let st=v(Q)+6.15;_n(o,[Q[0],st-(ut===1?.35:0),Q[1]],[U[0],st,U[1]],ut===1?.09:.03,We.pole)});for(let U of m)$u(o,U.p[0],U.y+.05,U.p[1],Math.cos(U.turn),Math.sin(U.turn),.5,1.35,.28,We.dark);let _=n.peds.map(([U,Q,ut,st])=>({p:[U/10,Q/10],turn:yi(ut),node:st,y:v([U/10,Q/10])+2.5}));for(let U of _)$u(o,U.p[0],U.y,U.p[1],Math.cos(U.turn),Math.sin(U.turn),.42,.42,.24,We.dark);let y=[],M=new Set;for(let[U,Q,ut,st,ft,kt,ht,$t,te]of n.flash){let Ut=[Q/10,ut/10],Kt=Math.cos(yi(st)),At=Math.sin(yi(st)),Nt=[[kt,ht],[$t,te]].filter(Yt=>Yt[0]!==void 0).map(Yt=>[Yt[0]/10,Yt[1]/10]),le=v(Nt[0]||Ut),ce=Nt.length?5.2:U===2?4.8:U===1?3.5:2;Nt.length||_n(o,[Ut[0],le-.3,Ut[1]],[Ut[0],le+(U===2?5:3.3),Ut[1]],.05,We.post);for(let Yt of Nt){let V=Yt.join(),jt=v(Yt);M.has(V)||(M.add(V),_n(o,[Yt[0],jt-.3,Yt[1]],[Yt[0],jt+6.4,Yt[1]],.12,We.pole)),_n(o,[Yt[0],jt+6.1,Yt[1]],[Ut[0],le+ce+.55,Ut[1]],Nt.length>1?.025:.07,We.pole)}if(Nt.length&&_n(o,[Ut[0],le+ce,Ut[1]],[Ut[0],le+ce+.57,Ut[1]],.025,We.pole),U<2){let Yt=Nt.length?ce-.95:2.75,V=(jt,Jt)=>[Ut[0]+Kt*.08-At*jt,le+Yt+Jt,Ut[1]+At*.08+Kt*jt];vn(o,[V(0,-.6),V(.6,0),V(0,.6),V(-.6,0)],[Kt,0,At],We.sign)}$u(o,Ut[0]+Kt*.1,le+ce,Ut[1]+At*.1,Kt,At,U===0?.7:.42,U===0?.16:.42,.16,We.dark),y.push({k:U,red:ft,p:[Ut[0]+Kt*.2,Ut[1]+At*.2],y:le+ce,turn:yi(st)})}for(let[U,Q]of n.stops){let ut=[U/10,Q/10],st=v(ut);_n(o,[ut[0],st-.3,ut[1]],[ut[0],st+2.35,ut[1]],.04,We.post)}let S=d(o,l({roughness:.6,side:2}),!0),b=new ae,w=new Fe,P=new z,A=new z(1,1,1),L=new z(0,1,0),I=(U,Q,ut,st)=>{let ft=new Wn(U,Q,ut.length);return ut.forEach((kt,ht)=>{let[$t,te,Ut,Kt]=st(kt);w.setFromAxisAngle(L,Math.PI/2-Kt),ft.setMatrixAt(ht,b.compose(P.set($t,te,Ut),w,A))}),ft.frustumCulled=!1,c.add(ft),ft},$=new Ri({toneMapped:!1}),C=new Es(.19,12),B=m.flatMap(U=>[0,1,2].map(Q=>({h:U,k:Q}))),G=I(C,$,B,({h:U,k:Q})=>[U.p[0]+Math.cos(U.turn)*.16,U.y+.45-Q*.4,U.p[1]+Math.sin(U.turn)*.16,U.turn]),T=I(new ss(.3,.3),$,_,U=>[U.p[0]+Math.cos(U.turn)*.13,U.y,U.p[1]+Math.sin(U.turn)*.13,U.turn]),W=I(new Es(.15,12),$,y,U=>[U.p[0],U.y,U.p[1],U.turn]);B.forEach((U,Q)=>G.setColorAt(Q,Jo)),_.forEach((U,Q)=>T.setColorAt(Q,Qv)),y.forEach((U,Q)=>W.setColorAt(Q,Jo));let O=e_(256,256,(U,Q)=>{U.fillStyle="#fff",n_(U,128,Q),U.fillStyle="#b3171d",n_(U,117,Q),U.fillStyle="#fff",U.font='700 84px "Highway Gothic", Overpass, Arial, sans-serif',U.textAlign="center",U.textBaseline="middle",U.fillText("STOP",Q/2,Q/2+6)}),Y=U=>[U[0]/10+Math.cos(yi(U[2]))*.07,v([U[0]/10,U[1]/10])+2.55,U[1]/10+Math.sin(yi(U[2]))*.07,yi(U[2])],q=new Es(.52,8,yi(22.5));I(q,new _e({map:O,roughness:.6}),n.stops,Y),I(q.clone().rotateY(Math.PI).translate(0,0,-.14),new _e({color:"#9aa1a4",roughness:.5}),n.stops,Y),["","4-WAY","ALL WAY","3-WAY"].forEach((U,Q)=>{let ut=n.stops.filter(st=>st[3]===Q);!Q||!ut.length||I(new ss(.78,.3),new _e({map:e_(256,98,(st,ft,kt)=>{st.fillStyle="#fff",st.fillRect(0,0,ft,kt),st.fillStyle="#b3171d",st.fillRect(6,6,ft-12,kt-12),st.fillStyle="#fff",st.font='700 58px "Highway Gothic", Overpass, Arial, sans-serif',st.textAlign="center",st.textBaseline="middle",st.fillText(U,ft/2,kt/2+4)}),roughness:.6}),ut,st=>{let ft=Y(st);return ft[1]-=.72,ft})});let D=f.material,Z=l({vertexColors:!1,color:"#d6d2c7",polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:4}),F=Z.clone(),tt=(U,Q)=>{U.position.y=Q,U.updateMatrix()},et,rt=0;return F.color.set("#c9ccca"),{group:c,roads:u,marks:p,sidewalks:f,heads:m,show(U,Q){let ut=/traffic|parking/.test(Q);u.material!==F&&(et=u.material),u.material=ut?F:et,tt(u,ut?-.16:0),tt(f,ut?-.26:0),p.visible=!ut&&U<2400,f.material=Q==="model"?D:Z;let st=U<1500&&!/zoning|heights|use|value/.test(Q);c.children.forEach(ft=>{ft!==u&&ft!==p&&ft!==f&&(ft.visible=st)})},night(U){for(let[Q,ut,st]of[[D,"#e2c4a0",.04],[p.material,"#ffe2bd",.16]])Q.emissive.set(ut),Q.emissiveIntensity=U*st},update(U){if(!U.g||rt++%10)return;let Q=U.clock;m.forEach((ut,st)=>{let ft=U.arcOf?.get(ut.arc),kt=ft===void 0?0:U.signal(ft,ut.node);for(let ht of[0,1,2])G.setColorAt(st*3+ht,ht===0&&kt===0?jv:ht===1&&kt===1?Kp:ht===2&&kt===2?s2:Jo)}),_.forEach((ut,st)=>T.setColorAt(st,U.crossing(ut.node,ut.turn)?r2:Qv)),y.forEach((ut,st)=>W.setColorAt(st,ut.k===2?Q%1.4<.7?ut.red?jv:Kp:Jo:ut.k===0&&(Q+st*37)%90<12&&Q%.5<.25?Kp:Jo)),G.instanceColor.needsUpdate=T.instanceColor.needsUpdate=W.instanceColor.needsUpdate=!0}}}var Os={aHor:{value:new Rt},aZen:{value:new Rt},aGlow:{value:new Rt},aSun:{value:new z(0,1,0)},aGround:{value:new Rt}},s_=`uniform vec3 aHor,aZen,aGlow,aSun,aGround;
vec3 skyAt(vec3 d){ float h=max(d.y,0.),m=max(dot(d,aSun),0.); vec3 c=mix(aHor,aZen,1.-exp(-h*4.2)); return c+aGlow*(pow(m,5.)*.3+pow(m,48.)*.55)*exp(-h*1.4); }`,Xu=[[-14,"#0d1628","#050a16","#000000","#0b1018"],[-7,"#333e5c","#0f1a36","#22181c","#141826"],[-2,"#a59299","#3a5078","#4a2a18","#2a2a30"],[2,"#e8b48c","#4f6f98","#9a5426","#54483c"],[8,"#dfcdb6","#5c8ab4","#6e4a28","#79705e"],[20,"#cbdbe2","#4f8abc","#2e2618","#8a8474"],[60,"#c3d8e4","#3f7fba","#1c1a14","#969080"]].map(([n,...t])=>[n,t.map(e=>new Rt(e))]);function r_(n,t){let e=0;for(;e<Xu.length-2&&n>Xu[e+1][0];)e++;let[i,s]=Xu[e],[r,o]=Xu[e+1],a=Math.min(1,Math.max(0,(n-i)/(r-i)));[Os.aHor,Os.aZen,Os.aGlow,Os.aGround].forEach((c,l)=>c.value.lerpColors(s[l],o[l],a)),Os.aSun.value.copy(t)}var o_=n=>new mi({side:1,depthWrite:!1,fog:!1,toneMapped:!n,uniforms:Os,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;${s_}
void main(){ vec3 n=normalize(d),c=skyAt(n); ${n?"c=mix(c,vec3(dot(c,vec3(.3,.5,.2))),.62)*vec3(1.03,1.,.99);c=mix(c,aGround,smoothstep(.02,-.12,n.y));":"c+=aGlow*6.*smoothstep(.99985,.99993,dot(n,aSun))*step(0.,n.y);"} gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),a_=()=>{let n=new de(new pi(13e3,32,20),o_(!1));return n.renderOrder=-1,n.frustumCulled=!1,n},qu=class{constructor(t,e){this.gen=new Ho(t),this.scene=e,this.room=new js,this.room.add(new de(new pi(50,24,16),o_(!0))),this.at=null}update(t,e){if(this.at!==null&&Math.abs(this.at-t)<.8&&this.dir.dot(e)>.9995)return;this.at=t,this.dir=e.clone();let i=this.map;this.map=this.gen.fromScene(this.room,0,1,100,{size:64}),this.scene.environment=this.map.texture,i?.dispose()}},l2="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",Jp=`uniform sampler2D tDepth;uniform mat4 pInv;uniform vec2 clip;
float raw(vec2 u){return texture2D(tDepth,u).r;}
float lin(float z){return clip.x*clip.y/(clip.y-z*(clip.y-clip.x));}
vec3 viewAt(vec2 u){float z=raw(u);vec4 p=pInv*vec4(u*2.-1.,z*2.-1.,1.);return p.xyz/p.w;}`,c2=`varying vec2 vUv;uniform vec2 px;uniform float radius,scale;${Jp}
void main(){
  float z=raw(vUv); if(z>=1.){gl_FragColor=vec4(1.);return;}
  vec3 p=viewAt(vUv),r=viewAt(vUv+vec2(px.x,0.))-p,l=p-viewAt(vUv-vec2(px.x,0.)),t=viewAt(vUv+vec2(0.,px.y))-p,b=p-viewAt(vUv-vec2(0.,px.y));
  vec3 n=normalize(cross(abs(r.z)<abs(l.z)?r:l,abs(t.z)<abs(b.z)?t:b));
  float a=6.2832*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),reach=min(.12,radius*scale/-p.z),sum=0.;
  for(int i=0;i<14;i++){ float k=(float(i)+.5)/14.,g=a+float(i)*2.39996; vec2 o=vec2(cos(g),sin(g)*px.y/px.x)*sqrt(k)*reach; vec3 v=viewAt(vUv+o)-p; float d=dot(v,v); sum+=max(0.,dot(v,n)-.0012*-p.z)*max(0.,1.-d/(radius*radius))/(sqrt(d)*.6+radius*.08); }
  gl_FragColor=vec4(clamp(1.-sum*10./14.,0.,1.),0.,0.,1.);
}`,h2=`varying vec2 vUv;uniform sampler2D tMap;uniform vec2 step1;${Jp}
void main(){ float c=lin(raw(vUv)),s=0.,w=0.; for(int i=-3;i<=3;i++){ vec2 u=vUv+step1*float(i); float k=exp(-float(i*i)*.12)*max(0.,1.-abs(lin(raw(u))-c)/(c*.012+.4)); s+=texture2D(tMap,u).r*k; w+=k; } gl_FragColor=vec4(s/max(w,1e-4),0.,0.,1.); }`,u2=`varying vec2 vUv;uniform sampler2D tMap;uniform vec2 px;uniform float cut;
void main(){ vec3 s=vec3(0.); for(int i=0;i<4;i++){ vec3 c=min(texture2D(tMap,vUv+px*(vec2(float(i&1),float(i>>1))-.5)).rgb,vec3(6.)); float l=max(c.r,max(c.g,c.b)); s+=c*max(0.,l-cut)/max(l,1e-4); } gl_FragColor=vec4(s*.25,1.); }`,d2=`varying vec2 vUv;uniform sampler2D tMap;uniform vec2 step1;
void main(){ vec3 s=texture2D(tMap,vUv).rgb*.227; s+=(texture2D(tMap,vUv+step1*1.385).rgb+texture2D(tMap,vUv-step1*1.385).rgb)*.316; s+=(texture2D(tMap,vUv+step1*3.231).rgb+texture2D(tMap,vUv-step1*3.231).rgb)*.0703; gl_FragColor=vec4(s,1.); }`,f2=`varying vec2 vUv;uniform sampler2D tMap,tAO,b0,b1,b2;uniform mat4 view;uniform vec4 frame;uniform float exposure,range,look,bloom,night;${Jp}${s_}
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
}`,Yu=class{constructor(t,[e,i,s,r]){this.ren=t,this.cam=new Ur(-1,1,1,-1,0,1),this.scene=new js,this.quad=new de(new ss(2,2)),this.quad.frustumCulled=!1,this.scene.add(this.quad),this.depth={tDepth:{value:null},pInv:{value:new ae},clip:{value:new Dt}};let o=(h,d,u={})=>new mi({vertexShader:l2,fragmentShader:h,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{...u,...d}}),a=()=>({value:new Dt}),c=()=>({value:null});this.ao=o(c2,{px:a(),radius:{value:5},scale:{value:1}},this.depth),this.soften=o(h2,{tMap:c(),step1:a()},this.depth),this.bright=o(u2,{tMap:c(),px:a(),cut:{value:1}}),this.blur=o(d2,{tMap:c(),step1:a()}),this.out=o(f2,{tMap:c(),tAO:c(),b0:c(),b1:c(),b2:c(),view:{value:new ae},frame:{value:new Ve(e+s/2,i+r/2,s/2,r/2)},exposure:{value:1},range:{value:1e3},look:{value:1},bloom:{value:.1},night:{value:0}},{...this.depth,...Os});let l=h=>new ti(1,1,{type:xi,depthBuffer:!1,...h});this.main=l({depthBuffer:!0,samples:4}),this.main.depthTexture=new Vi(1,1,ri),this.aoA=l({type:Dn,format:Gr}),this.aoB=l({type:Dn,format:Gr}),this.glow=[4,8,16].map(h=>[h,l(),l()])}size(){let t=this.ren.getDrawingBufferSize(new Dt);if(this.w===t.x&&this.h===t.y)return;this.w=t.x,this.h=t.y,this.main.samples=this.ren.getPixelRatio()>1.4?2:4,this.main.dispose(),this.main.setSize(t.x,t.y);let e=i=>[Math.max(1,t.x/i|0),Math.max(1,t.y/i|0)];this.half=e(this.ren.getPixelRatio()>1.4?3:2),this.aoA.setSize(...this.half),this.aoB.setSize(...this.half);for(let[i,s,r]of this.glow)s.setSize(...e(i)),r.setSize(...e(i))}draw(t,e){this.quad.material=t,this.ren.setRenderTarget(e),this.ren.render(this.scene,this.cam)}render(t,e,{range:i,exposure:s,look:r,night:o}){this.size();let{ren:a,ao:c,soften:l,blur:h,out:d,main:u,aoA:f,aoB:p,half:x}=this,g=d.uniforms;a.setRenderTarget(u),a.render(t,e);let m=a.shadowMap.enabled;a.shadowMap.enabled=!1,this.depth.tDepth.value=u.depthTexture,this.depth.pInv.value.copy(e.projectionMatrixInverse),this.depth.clip.value.set(e.near,e.far),c.uniforms.px.value.set(1/x[0],1/x[1]),c.uniforms.radius.value=Math.min(26,Math.max(3.4,i*.013)),c.uniforms.scale.value=e.projectionMatrix.elements[0]*.5,this.draw(c,f),l.uniforms.tMap.value=f.texture,l.uniforms.step1.value.set(1/x[0],0),this.draw(l,p),l.uniforms.tMap.value=p.texture,l.uniforms.step1.value.set(0,1/x[1]),this.draw(l,f);let v=u.texture;this.glow.forEach(([_,y,M],S)=>{this.bright.uniforms.tMap.value=v,this.bright.uniforms.px.value.set(1/y.width,1/y.height),this.bright.uniforms.cut.value=S?0:o>.3?.55:1.15,this.draw(this.bright,y),h.uniforms.tMap.value=y.texture,h.uniforms.step1.value.set(1/y.width,0),this.draw(h,M),h.uniforms.tMap.value=M.texture,h.uniforms.step1.value.set(0,1/y.height),this.draw(h,y),v=y.texture,g["b"+S].value=y.texture}),g.tMap.value=u.texture,g.tAO.value=f.texture,g.view.value.copy(e.matrixWorld),g.exposure.value=s,g.range.value=i,g.look.value=r,g.bloom.value=.22+o*.6,g.night.value=o,this.draw(d,null),a.shadowMap.enabled=m}dispose(){[this.main,this.aoA,this.aoB,...this.glow.flatMap(t=>t.slice(1))].forEach(t=>t.dispose())}},l_=`float gh(vec2 p){p=fract(p*vec2(.1031,.1030)+.17);p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13+p.y);}
float gn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(gh(i),gh(i+vec2(1,0)),f.x),mix(gh(i+vec2(0,1)),gh(i+vec2(1,1)),f.x),f.y);}`;function jp(n,t,e,i=.2){n.onBeforeCompile=s=>{s.uniforms.uS=t.snow,s.uniforms.uP=t.plan,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vG;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vG=(modelMatrix*vec4(position,1.)).xyz;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vG;uniform float uS,uP;${l_}`).replace("#include <color_fragment>",`#include <color_fragment>
{ float f=max(fwidth(vG.x),fwidth(vG.z)),fine=1.-smoothstep(.06,.4,f),mid=1.-smoothstep(.4,2.5,f),grass=smoothstep(.02,.12,diffuseColor.g-max(diffuseColor.r,diffuseColor.b));
  float t=(gn(vG.xz*.055)-.5)*.8+(gn(vG.xz*.42)-.5)*.6*mid+(gn(vG.xz*mix(9.,5.,grass))-.5)*.9*fine;
  diffuseColor.rgb*=1.+t*(${i.toFixed(2)}+grass*.3)*(1.-uP); diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.16,1.04,.72),grass*gn(vG.xz*.03+7.)*.55*(1.-uP)); }
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.89,.92),uS*${(1-e).toFixed(2)}*.82);`)}}var c_="transformed.xz+=vec2(sin(uT*1.1+instanceMatrix[3].x*.07+position.y*2.),cos(uT*.9+instanceMatrix[3].z*.08+position.y*3.))*.011*leaf*smoothstep(.2,1.,position.y);",h_=`float t3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float l3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(t3(i),t3(i+vec3(1,0,0)),f.x),mix(t3(i+vec3(0,1,0)),t3(i+vec3(1,1,0)),f.x),f.y),mix(mix(t3(i+vec3(0,0,1)),t3(i+vec3(1,0,1)),f.x),mix(t3(i+vec3(0,1,1)),t3(i+vec3(1,1,1)),f.x),f.y),f.z);}`,u_=`float lf=1.-smoothstep(.012,.05,max(fwidth(vP.x),fwidth(vP.y))),lc=l3(vP*8.+vI),ll=l3(vP*34.+vI);
diffuseColor.rgb*=mix(.92,(.5+.62*lc+.42*(ll-.5)*lf),.9)*(.62+.55*smoothstep(.15,1.05,vP.y));
if(lf>0.&&abs(dot(normalize(vNormal),normalize(vViewPosition)))<.62*ll*lf)discard;`,d_="if(vF>.5){ vec3 q=vP*8.+vI; float c=l3(q),fl=1.-smoothstep(.05,.2,fwidth(vP.y)); vec3 g=vec3(l3(q+vec3(.4,0.,0.))-c,l3(q+vec3(0.,.4,0.))-c,l3(q+vec3(0.,0.,.4))-c); normal=normalize(normal-(viewMatrix*vec4(g,0.)).xyz*1.7*fl); }";function f_(n){let t=new _e({color:"#1d5663",roughness:.1,metalness:0,envMapIntensity:1.15,polygonOffset:!0,polygonOffsetFactor:3,polygonOffsetUnits:12});return t.onBeforeCompile=e=>{e.uniforms.uT=n.time,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=(modelMatrix*vec4(position,1.)).xyz;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;uniform float uT;${l_}
vec2 swell(vec2 p,float f){ vec2 g=vec2(0.); float w=.012,a=1.; for(int i=0;i<5;i++){ float keep=1.-smoothstep(.12,.55,f*w); if(keep<=0.)break; vec2 q=p*w+vec2(uT*.05,-uT*.034)*(1.+float(i)*.7)*(i%2==0?1.:-1.); float e=.12,c=gn(q); g+=vec2(gn(q+vec2(e,0.))-c,gn(q+vec2(0.,e))-c)/e*a*keep; p=mat2(.8,.6,-.6,.8)*p; w*=2.9; a*=.82; } return g; }`).replace("#include <color_fragment>",`#include <color_fragment>
float wf=max(length(dFdx(vW.xz)),length(dFdy(vW.xz)));diffuseColor.rgb*=.86+.28*gn(vW.xz*.0021+uT*.004);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(.1,.3,smoothstep(.1,9.,wf));`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{vec2 g=swell(vW.xz,wf)*.045;normal=normalize((viewMatrix*vec4(normalize(vec3(-g.x,1.,-g.y)),0.)).xyz);}`)},t}var p2=[["Back Cove","water",-378,-1525],["Portland Harbor","water",1863,80],["Fore River","water",1102,900],["Old Port","hood",812,255],["West End","hood",-871,851],["Munjoy Hill","hood",1299,-870],["East Bayside","hood",661,-824],["Bayside","hood",210,-478],["Parkside","hood",-454,223],["Deering Oaks","park",-660,-38],["Lincoln Park","park",740,-179],["Western Promenade","park",-1039,1156]],m2={water:[500,7200],hood:[950,6500],park:[350,2600],mark:[0,1150],main:[0,2300],side:[0,620]},g2=/Rd Inv|Rinv|Ramp|Unnamed|^Cut|Crossover|Slip|Route 77|Bridge/;function p_(n,t,e,i,s,r){let o=[],a=new z,c=[],l=new Set,h="";p2.forEach(([p,x,g,m])=>o.push({text:p,kind:x,x:g,z:m,y:x==="water"?1:s.h(g,m)+22,rank:{water:0,hood:1,park:2}[x]}));let d=new Map;i.forEach(p=>{let x=e[p.p],g=x?.[13]?.trim();!g||/^\d/.test(g)||g.length>34||d.get(g)?.top>p.top||d.set(g,p)}),d.forEach((p,x)=>o.push({text:x,kind:"mark",x:(p.box[0]+p.box[2])/2,z:(p.box[1]+p.box[3])/2,y:p.top+3,rank:3-Math.min(.9,p.h/100)})),t.edges.forEach(p=>{if(g2.test(p.n)||p.len<55)return;let x=p.n+Math.round((p.P[0][0]+p.P.at(-1)[0])/60)+","+Math.round((p.P[0][1]+p.P.at(-1)[1])/60);if(l.has(x))return;l.add(x);let g=0,m=[];for(let P=1;P<p.P.length;P++){let A=p.P[P-1],L=p.P[P],I=Math.hypot(L[0]-A[0],L[1]-A[1]);m.push([g,I,A,L]),g+=I}g/=2;let v=m.find(P=>g<=P[0]+P[1])||m.at(-1),_=(g-v[0])/(v[1]||1),y=(v[3][0]-v[2][0])/(v[1]||1),M=(v[3][1]-v[2][1])/(v[1]||1),S=v[2][0]+y*v[1]*_,b=v[2][1]+M*v[1]*_,w=p.cls!=="Local";o.push({text:p.n,kind:w?"main":"side",x:S,z:b,y:s.h(S,b)+1,dx:y,dz:M,rank:w?5-Math.min(.9,p.v/3e4):7-Math.min(.9,p.len/400)})}),o.sort((p,x)=>p.rank-x.rank);let u={on:!0},f=(p,x,g,m)=>(a.set(p,x,g).project(m),a.z<1?[(a.x*.5+.5)*innerWidth,(.5-a.y*.5)*innerHeight]:null);return{toggle(){return u.on=!u.on,h="",u.on},update(p,x,g,m){let v=p.position,_=[u.on,m,v.x.toFixed(1),v.y.toFixed(1),v.z.toFixed(1),x.toFixed(0),g.toFixed(3),innerWidth,innerHeight].join();if(_===h||(h=_,n.hidden=!u.on,!u.on))return;let y=[...document.querySelectorAll(".panel:not([hidden]),.pin i")].map(w=>w.getBoundingClientRect()).map(w=>[w.left,w.top,w.right,w.bottom]),M=new Map,S=0,b=0;for(let w of o){if(S>=70)break;let[P,A]=m2[w.kind];if(x<P||x>A||w.kind==="mark"&&(b>11||m!=="model"))continue;let L=w.dx!==void 0;if(L&&g>1.27)continue;let I=f(w.x,w.y,w.z,p);if(!I||I[0]<20||I[1]<16||I[0]>innerWidth-20||I[1]>innerHeight-20||v.distanceTo(a.set(w.x,w.y,w.z))>Math.max(420,x*2.1))continue;let $={water:17,hood:17,park:14,mark:13,main:13,side:12}[w.kind],C=w.text.length*$*(w.kind==="water"?.66:.53)+6,B=0,G=C,T=$*1.3;if(L){let q=f(w.x+w.dx*12,w.y,w.z+w.dz*12,p);if(!q)continue;B=Math.atan2(q[1]-I[1],q[0]-I[0]),B>Math.PI/2&&(B-=Math.PI),B<=-Math.PI/2&&(B+=Math.PI),G=Math.abs(Math.cos(B))*C+Math.abs(Math.sin(B))*T,T=Math.abs(Math.sin(B))*C+Math.abs(Math.cos(B))*T}let W=[I[0]-G/2-5,I[1]-T/2-3,I[0]+G/2+5,I[1]+T/2+3];if(W[0]<4||W[2]>innerWidth-4||y.some(q=>W[0]<q[2]&&W[2]>q[0]&&W[1]<q[3]&&W[3]>q[1]))continue;let O=M.get(w.text);if(O?.some(q=>Math.hypot(q[0]-I[0],q[1]-I[1])<420)||L&&r(w.x,w.y,w.z,v))continue;M.set(w.text,[...O||[],I]),y.push(W),w.kind==="mark"&&b++;let Y=c[S]||=n.appendChild(document.createElement("span"));S++,Y.textContent!==w.text&&(Y.textContent=w.text),Y.className=w.kind,Y.hidden=!1,Y.style.transform=`translate(${I[0].toFixed(1)}px,${I[1].toFixed(1)}px) translate(-50%,-50%) rotate(${B.toFixed(3)}rad)`}for(let w=S;w<c.length;w++)c[w].hidden=!0}}}var hn=(n,t,e,i)=>({name:n,color:t,soft:e,test:i}),m_=[hn("Homes, lower density (RN-1 to RN-3)","#f0d66b","#f7eab0",/^RN-[123]/),hn("Homes, medium density (RN-4)","#e3ae45","#f1d9a0",/^RN-4/),hn("Homes, higher density (RN-5, RN-6)","#b97a35","#dfc09c",/^RN-[56]/),hn("Neighborhood business (B-1, B-2)","#ef9a86","#f7cfc5",/^B-[12]/),hn("Downtown business (B-3)","#c9352f","#e9aaa6",/^B-3/),hn("Mixed-use business (B-5, B-6)","#9b3f55","#d5adb8",/^B-[56]/),hn("India Street code (IS-FBC)","#d8709c","#efc6d7",/^IS/),hn("Transit-oriented (TOD)","#ef7b3c","#f8cdb2",/^TOD/),hn("Waterfront (WCZ, WPDZ, EWPZ)","#3f86b0","#b4d2e2",/^(WCZ|WPDZ|EWPZ)/),hn("Industrial (I)","#8a72ad","#cfc4de",/^I-/),hn("Open space (OS)","#6fa05a","#c3d9b8",/^OS/),hn("Site-specific agreement (C)","#8d9a9c","#d0d6d7",/^C\d/),hn("Other","#b5b8b4","#dcdedb",/.*/)],g_=[hn("Houses, 1 to 4 homes","#f0d66b","#f7eab0",/^(SINGLE|TWO|THREE|FOUR) FAMILY/),hn("Apartments and condos","#cf8f3c","#ecd2a8",/FAMILY|^CONDO|ROOMING|APARTMENT|MULTI-USE RES/),hn("Shops, offices, hotels","#c9453c","#ebb3ae",/RETAIL|OFFICE|COMMERCIAL|HOTEL|BED &|PRIVATE CLUB/),hn("Industry and storage","#8a72ad","#cfc4de",/WAREHOUSE|MANUF|WHOLESALE|INDUSTRIAL|TRANSPORT|COMMUNICATION|AUXILIARY/),hn("Public, school, church, nonprofit","#3f86b0","#b4d2e2",/GOVERN|LITERARY|RELIG|BENEV|EXEMPT/),hn("Parking lots","#5d676a","#b6bcbd",/PARKING/),hn("Vacant or land bank","#9db487","#d8e1cd",/VACANT|LAND BANK/),hn("Not recorded","#b5b8b4","#dcdedb",/.*/)],x_=(n,t={})=>e=>t[e]??=n.find(i=>i.test.test(e||"")),Zu=x_(m_),Fl=x_(g_),Qp={zones:m_,uses:g_},tm={weekday:[.8,.5,.4,.4,.7,1.7,3.9,6.4,7.1,5.8,5.3,5.7,6.2,6.2,6.6,7.5,8.5,9,7.2,5.4,4.2,3.4,2.4,1.5],weekend:[1.4,1,.8,.5,.5,.8,1.6,2.7,4,5.2,6,6.6,7,6.9,6.7,6.6,6.4,6.1,5.6,4.8,4,3.4,2.7,2]};var lt=n=>document.querySelector(n),Vt=n=>String(n??"").replace(/[&<>"']/g,t=>"&#"+t.charCodeAt(0)+";"),ie=n=>Math.round(n).toLocaleString("en-US"),em=n=>"$"+ie(n),be=matchMedia("(max-width: 760px)").matches,om=matchMedia("(prefers-reduced-motion: reduce)").matches,ia=/shot/.test(location.hash),k={hour:16.4,play:!1,weekend:!1,season:"fall",mode:"model",sel:null,changes:new Map,labels:[],view:"after",live:!om},_t={k:1},Yn,Wt,mt,Fs,Ku,jo,Kr,fe;var v_,Le,rn,De,Wl,Zn,T_,Rn,Ye,se,yn,Te,An,Gl,im,A_,Jr,$l,am,Hl,jr,__,xr,lm,Vl,_r=!0,vr=!0,R_,ju,C_,Ze={night:{value:0},snow:{value:0},plan:{value:0},time:{value:0}};async function Qo(n,t){let e=await fetch(n);if(!e.ok)throw new Error(n+" "+e.status);if(!e.body)return e.json();let i=e.body.getReader(),s=[];for(;;){let{done:r,value:o}=await i.read();if(r)break;s.push(o),Qo.got=(Qo.got||0)+o.length,lt("#bar").style.width=Math.min(92,Qo.got/27e3)+"%",lt("#loadn").textContent=(Qo.got/1e6).toFixed(1)+" MB of map data"}return JSON.parse(await new Blob(s).text())}var nm=()=>new Promise(n=>setTimeout(n));async function x2(){let n,t,e;if([Yn,Wt,mt,n,Ku,jo,t,e,Fs]=await Promise.all(["city","parcels","net","roofs","fields","streets","bridges","values","heights"].map(l=>Qo(`data/${l}.json`))),Zx(mt,Sl(mt)),n.buildings!==Yn.buildings.length||Fs.count!==Yn.buildings.length)throw new Error("roofs.json or heights.json does not match city.json. Run scripts/roofs.py and scripts/heights.py again.");lt("#loadn").textContent="Raising 4,571 buildings",await nm(),fe=rv(Yn,Ku.terrain),v_=av(Yn,fe),v2(),Hl=ov({...Yn,buildings:Yn.buildings.filter((l,h)=>Fs.buildings[h]!==0)},Wt,fe,be?2048:4096),Hl.draw(),yn.initTexture?.(Hl.tex);let i=new _e({map:Hl.tex,alphaTest:.5,roughness:.95,polygonOffset:!0,polygonOffsetFactor:.6,polygonOffsetUnits:2});ta(i,0),fs(new de(fe.geo,i),0,1),fs(new de(gv(Yn,fe),new _e({vertexColors:!0,roughness:.9,side:2})),0,1),Le=cv(Yn,Wt,fe,n.roofs,mt,be,Fs.buildings),__=Cu(Ze),Le.mesh=fs(new de(Le.geo,__),1,1),await nm(),rn=mv(mt,fe,v_,jo.covered,t),xr=new _e({vertexColors:!0,roughness:.92}),jp(xr,Ze,1,.26);let s=new _e({vertexColors:!0,roughness:.95});ta(s,.7),Object.assign(s,{polygonOffset:!0,polygonOffsetFactor:.35,polygonOffsetUnits:1}),rn.walkMesh=fs(new de(rn.walk,s),0,1),rn.mesh=fs(new de(rn.road,xr),0,1),rn.markMesh=fs(new de(rn.mark,new _e({vertexColors:!0,roughness:.8})),0,1),fs(new de(rn.deck,new _e({vertexColors:!0,side:2})),1,1),fs(new de(xv(Yn,fe),new _e({vertexColors:!0,side:2})),0,1);let r=Jv(Ku,fe),o=new _e({vertexColors:!0,roughness:.95});ta(o,.5),Object.assign(o,{polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),fs(new de(r.flat,o),0,1),fs(new de(r.up,new _e({vertexColors:!0,roughness:.8,side:2})),1,1),Kr=i_(jo,{...fe,h:(l,h)=>rn.lift(l,h)??fe.h(l,h)},be),Kr.roads.material=xr,ta(Kr.sidewalks.material,.7),Ye.add(Kr.group),_2(),Vl={g:new an},Ye.add(Vl.g),Wt.forEach((l,h)=>{[l[8],l[9],l.net,l.homes]=e.lots[h]||[0,0,0,0]}),T2();let a=Yo(mt.od),c=mt.zones.length;Rn=new Float64Array(c*c);for(let l=0;l<c*c;l++)Rn[l]=(a[l*2]|a[l*2+1]<<8)/20;lt("#loadn").textContent="Working out where traffic goes",await nm(),De=new Us(Ye,mt,be?700:1800),De.rules(jo),De.night=Ze.night,De.mesh.material=De.material(),De.ground=(l,h)=>(rn.lift(l,h)??fe.h(l,h))+.36,Zn=await b2(new Map),T_=Zn,cm(Zn),Wl=new Vu(Ye,fe),Qo("data/transit.json").then(l=>De.useTimetable(l)).then(()=>Wl.plan(mt,De)).catch(l=>console.warn("buses or walkers did not load",l)),am=p_(lt("#names"),mt,Wt,Le.list,fe,A2),N2(),bi(k.hour),yr(k.season),Ni("model"),L_(!0),lt("#bar").style.width="100%",document.body.classList.add("ready"),requestAnimationFrame(z_),!om&&!ia&&y2()}var fs=(n,t,e)=>(n.castShadow=!!t,n.receiveShadow=!!e,n.matrixAutoUpdate=!1,Ye.add(n),n);function v2(){yn=new cu({canvas:lt("#c"),antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:ia}),yn.setPixelRatio(Math.min(devicePixelRatio,1.6)),yn.shadowMap.enabled=!0,yn.shadowMap.type=Or,yn.shadowMap.autoUpdate=!1,yn.toneMapping=ul,Ye=new js,$l=Ye.fog=new qa("#cfd9dc",3500,11e3),se=new Jn(32,1,4,16e3),Te=new mu(se,lt("#c")),Object.assign(Te,{enableDamping:!0,dampingFactor:.09,maxPolarAngle:1.46,minDistance:70,maxDistance:7200,screenSpacePanning:!1,zoomToCursor:!0,zoomSpeed:1.3}),Te.addEventListener("change",()=>{_r=vr=!0}),Te.addEventListener("start",()=>{On=null}),Gl=new al("#dfeaf0","#8c866f",1.3),An=new cl("#fff",3),An.castShadow=!0,An.shadow.mapSize.set(be?2048:4096,be?2048:4096),An.shadow.bias=-4e-4,An.shadow.normalBias=.6,Ye.add(Gl,An,An.target),im=a_(),Ye.add(im),A_=new qu(yn,Ye),be||(Jr=new Yu(yn,Yn.meta.frame)),jr=new de(new Es(12500,48).rotateX(-Math.PI/2),f_(Ze)),jr.position.y=.55,jr.receiveShadow=!0,Ye.add(jr),addEventListener("resize",sm),sm()}function sm(){let n=innerWidth,t=innerHeight;yn.setSize(n,t,!1),se.aspect=n/t,se.updateProjectionMatrix(),_r=!0}var ta=(n,t,e)=>jp(n,Ze,t,e);function _2(){let n=Yn.trees,t=n.length/4,e=[[],[]];for(let h=0;h<t;h++)e[n[h*4+2]===5?1:0].push(h);let i=(h,d,u)=>{let f=new ns(u*.7,u,d,5,1,!0).toNonIndexed();return f.translate(0,d/2,0),f},s=(h,d,u)=>{h=h.index?h.toNonIndexed():h;let f=[...h.attributes.position.array,...d.attributes.position.array],p=[...h.attributes.normal.array,...d.attributes.normal.array],x=h.attributes.position.count,g=d.attributes.position.count,m=[];for(let _=0;_<x;_++)m.push(1);for(let _=0;_<g;_++)m.push(0);let v=new Je;return v.setAttribute("position",new he(f,3)),v.setAttribute("normal",new he(p,3)),v.setAttribute("leaf",new he(m,1)),v},r=()=>{let h=[],d=[],u=new z,f=new Fe,p=new z(0,1,0);for(let g=0;g<9;g++){let m=g*2.4,v=.35+.55*(g%3)/3+.1,_=.34+.16*ii(g+3),y=new Ts(.016,_,3,1,!0).toNonIndexed();y.translate(0,_/2,0),f.setFromUnitVectors(p,u.set(Math.cos(m)*Math.sin(v),Math.cos(v),Math.sin(m)*Math.sin(v))),y.applyQuaternion(f),y.translate(0,.3+.028*g,0),h.push(...y.attributes.position.array),d.push(...y.attributes.normal.array)}let x=new Ts(.026,.62,4,1,!0).toNonIndexed();return x.translate(0,.62,0),h.push(...x.attributes.position.array),d.push(...x.attributes.normal.array),{P:h,N:d}},o=new sl(.5,be?1:2),a=o.attributes.position;for(let h=0;h<a.count;h++){let[d,u,f]=[a.getX(h),a.getY(h),a.getZ(h)],p=.93+.2*Math.sin(d*9+1)*Math.sin(u*8+2)*Math.cos(f*9)+.07*(ii(Math.round(d*50)+Math.round(u*50)*7+Math.round(f*50)*13)-.5);a.setXYZ(h,a.getX(h)*p,a.getY(h)*p*.95+.62,a.getZ(h)*p)}o.computeVertexNormals();for(let h=0,d=o.attributes.normal;h<d.count;h++){let u=new z(a.getX(h),a.getY(h)-.55,a.getZ(h)).normalize().lerp(new z(d.getX(h),d.getY(h),d.getZ(h)),.2).normalize();d.setXYZ(h,u.x,u.y,u.z)}let c=new Ts(.3,.9,7).translate(0,.55,0),l=[s(o,i(0,.35,.035)),s(c,i(0,.2,.03))];{let h=l[0],d=r(),u=(p,x,g)=>h.setAttribute(p,new he([...h.attributes[p].array,...x],g)),f=d.P.length/3;u("position",d.P,3),u("normal",d.N,3),u("leaf",new Array(f).fill(.25),1)}Ze.leaf={value:1},lm=e.map((h,d)=>{let u=new _e({roughness:1});u.onBeforeCompile=m=>{m.uniforms.uL=Ze.leaf,m.uniforms.uT=Ze.time,m.uniforms.uS=Ze.snow,m.vertexShader=m.vertexShader.replace("#include <common>",`#include <common>
attribute float leaf;varying float vF;varying vec3 vP;varying float vI;uniform float uL,uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vF=leaf;vP=position;vI=fract(instanceMatrix[3].x*.137+instanceMatrix[3].z*.071)*40.;${c_}${d?"":"if((leaf>.5&&uL<.5)||(leaf>.1&&leaf<.5&&uL>.5))transformed=vec3(0.,.1,0.);"}`),m.fragmentShader=m.fragmentShader.replace("#include <common>",`#include <common>
varying float vF;varying vec3 vP;varying float vI;uniform float uL,uS;`+h_).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+d_).replace("#include <color_fragment>",`#include <color_fragment>
if(vF<.5)diffuseColor.rgb=mix(vec3(.17,.13,.10),vec3(.42,.38,.35),uS*.4);else{ ${u_} diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.85,.89,.92),uS*${d?".55":".25"}*step(.6,vP.y)); }`)};let f=new Wn(l[d],u,h.length),p=new ae,x=new Fe,g=new z(0,1,0);if(h.forEach((m,v)=>{let _=n[m*4]/10,y=n[m*4+1]/10,M=n[m*4+3],S=ii(m),b=(d?5:4)+M*.34+S*2.2,w=b*(d?1:.62+S*.22);p.compose(new z(_,fe.h(_,y)-.1,y),x.setFromAxisAngle(g,S*6.28),new z(w,b,w)),f.setMatrixAt(v,p)}),f.castShadow=!0,f.receiveShadow=!0,f.frustumCulled=!1,f.ids=h,!d){let m=f.customDepthMaterial=new er;m.onBeforeCompile=v=>{v.uniforms.uL=Ze.leaf,v.vertexShader=v.vertexShader.replace("#include <common>",`#include <common>
attribute float leaf;uniform float uL;`).replace("#include <begin_vertex>",`#include <begin_vertex>
if((leaf>.5&&uL<.5)||(leaf>.1&&leaf<.5&&uL>.5))transformed=vec3(0.,.1,0.);`)}}return Ye.add(f),f})}var P_={winter:[15,"#cfd3cf","#c8ccc8"],spring:[110,"#8fae5a","#a6c06a"],summer:[196,"#4f7a3a","#5f8a42"],fall:[288,"#b8632c","#d39a35"]};function bi(n){k.hour=(n+24)%24;let t=P_[k.season][0],e=.7622,i=-.4093*Math.cos(2*Math.PI*(t+10)/365),s=t>66&&t<305?1:0,r=(k.hour-s+.316-12)*Math.PI/12,o=Math.asin(Math.sin(e)*Math.sin(i)+Math.cos(e)*Math.cos(i)*Math.cos(r)),a=Math.atan2(Math.sin(r),Math.cos(r)*Math.sin(e)-Math.tan(i)*Math.cos(e)),c=new z(-Math.sin(a)*Math.cos(o),Math.sin(o),Math.cos(a)*Math.cos(o)),l=o*57.3,h=as.smoothstep(l,-5,9),d=as.smoothstep(l,-6,2)*(1-as.smoothstep(l,6,24)),u=(x,g,m)=>new Rt(x).lerp(new Rt(g),m);k.dir=c,l<-3&&(k.dir=new z(.45,.8,.35).normalize());let f=as.smoothstep(l,-1.5,14);An.color=l<-3?new Rt("#8fb0e0"):u("#fff4e2","#ff9a55",d),An.intensity=l<-3?.3:4.7*f+.12,Gl.intensity=.16+.3*h,Gl.color=u("#31456b","#dbe8f0",h),Gl.groundColor=u("#1a2130","#a8a290",h),r_(l,c),A_.update(l,c),Ye.environmentIntensity=.92+.8*(1-h),$l.color=Os.aHor.value.clone(),jr.material.color=u("#081a24","#1f5c68",h),Ze.night.value=1-as.smoothstep(l,-5,7),xr&&(xr.emissive.set("#e6c8a4"),xr.emissiveIntensity=Ze.night.value*(k.mode==="traffic"?0:.055)),Kr?.night(Ze.night.value),yn.toneMappingExposure=1.1+Ze.night.value*.7,vr=_r=!0,De?.setHour(k.hour,k.weekend?"saturday":"weekday");let p=I_();De&&Math.abs(p-(k.lv??-1))>.02&&(k.lv=p,De.setLevel(p),k.mode==="traffic"&&ql()),L2()}var Qu=n=>{let t=tm[k.weekend?"weekend":"weekday"],e=Math.floor(n)%24,i=n-Math.floor(n);return t[e]*(1-i)+t[(e+1)%24]*i},I_=()=>Qu(k.hour)/(.09*100);function yr(n){k.season=n,Ze.snow.value=n==="winter"?1:0,Ze.leaf.value=n==="winter"?0:1;let[,t,e]=P_[n],i=new Rt(t),s=new Rt(e),r=new Rt,o=["#8f4a38","#a8713f","#b39549","#7a573d","#6f7d4a","#7f864f","#9a6040","#61734a"].map(a=>new Rt(a));lm.forEach((a,c)=>{a.ids.forEach((l,h)=>{let d=ii(l+5);c?r.set("#2f5238").lerp(new Rt("#466a45"),d):n==="fall"?r.copy(o[d*8|0]).multiplyScalar(.85+ii(l)*.3):r.copy(i).lerp(s,d).multiplyScalar(.85+ii(l)*.3),a.setColorAt(h,r)}),a.instanceColor.needsUpdate=!0}),document.querySelectorAll("[data-season]").forEach(a=>a.setAttribute("aria-pressed",a.dataset.season===n)),bi(k.hour)}var On=null,Xl={home:[[60,0,260],3350,.93,-.5],"Old Port":[[620,0,190],560,1,-.9],Downtown:[[120,0,10],720,1.02,-.35],"West End":[[-1020,0,690],720,.95,.35],"Munjoy Hill":[[1420,0,-900],820,.98,-.8],Bayside:[[250,0,-560],760,.95,2.5],Waterfront:[[330,0,620],640,1.12,-.2]};function bn([n,t,e,i],s){let r=new z(n[0],fe.h(n[0],n[2]),n[2]),o=new z().setFromSphericalCoords(t,e,i).add(r);if(s||om||ia){Te.target.copy(r),se.position.copy(o),Te.update(),_r=vr=!0;return}On={t:0,a:Te.target.clone(),b:r,p:se.position.clone(),q:o,dur:1.5}}var L_=n=>bn(be?[[60,0,200],5200,.8,-.5]:Xl.home,n);function y2(){let[n,t,e,i]=be?[[60,0,200],5200,.8,-.5]:Xl.home;bn([n,t*1.5,e*.72,i-.5],!0),On=null,bn([n,t,e,i]),se.position.setFromSphericalCoords(t*1.5,e*.72,i-.5).add(Te.target),On={t:0,a:Te.target.clone(),b:Te.target.clone(),p:se.position.clone(),q:new z().setFromSphericalCoords(t,e,i).add(Te.target),dur:3}}async function b2(n,t){let e=Sl(mt,n),i=await gu(e,mt.zones,Rn,{iters:14,tick:t}),s=new Float64Array(mt.edges.length),r=new Float64Array(mt.edges.length),o=new Uint8Array(mt.edges.length);for(let c=0;c<e.m;c++)s[e.edge[c]]+=i.v[c],r[e.edge[c]]+=e.cap[c],o[e.edge[c]]|=e.dir[c]>0?1:2;let a=0;return mt.edges.forEach((c,l)=>a+=s[l]*c.len),{g:e,r:i,ev:s,cp:r,both:o,vht:i.vht,lost:i.lost,vmt:a/1609.34}}function cm(n){T_=n,De.both=n.both.map(t=>t===3?1:0),De.setFlows(n.g,mt.zones,n.od||Rn,n.r),De.arcOf=new Map;for(let t=0;t<n.g.m;t++)De.arcOf.set(n.g.edge[t]*2+(n.g.dir[t]>0?1:0),t);k.lv=-1,bi(k.hour)}var ea=(n,t)=>Math.max(0,mt.edges[n].v*.09+(t===Zn?0:t.ev[n]-Zn.ev[n]))*(t.cp[n]?1:0),hm=()=>_t.recalc?.(),td=(n,t,e)=>{let i=new Map(k.changes);n.forEach(r=>{let o=mt.edges[r],a=vi(o);t==="reset"||t==="two"&&a.f&&a.b||t==="fwd"&&a.f&&!a.b?k.changes.delete(r):k.changes.set(r,t)}),k.undo=(k.undo||[]).concat([[i,k.labels.slice()]]).slice(-20),k.labels=k.labels.filter(r=>!r.ids.some(o=>n.includes(o)));let s=n.filter(r=>k.changes.has(r));s.length&&k.labels.push({ids:s,text:e}),hm()};function M2(n){let t=Le.geo.attributes.color.array;if(!n)t.set(Le.base);else for(let e of Le.list){let i=n(e);for(let s=e.start;s<e.end;s++)t[s*3]=i[0]*255,t[s*3+1]=i[1]*255,t[s*3+2]=i[2]*255}Le.geo.attributes.color.needsUpdate=!0,Ze.plan.value=n?1:0,_r=vr=!0}var sa=(n,t)=>{t=Math.min(.9999,Math.max(0,t))*(n.length-1);let e=t|0,i=n[e],s=n[e+1]||i;return i.map((r,o)=>r+(s[o]-r)*(t-e))},S2=["#3f9e86","#8fb35a","#d9b92f","#dd7a2e","#ab2038"].map(qt),w2=["#0b7f8f","#86bcc2","#8b9092","#e08fbf","#b5157a"].map(qt),y_=["#f3e7c3","#e7c27d","#d08c4a","#9c4a3c","#54233b"].map(qt),E2=qt("#8b9092");function ql(){let n=rn.road.attributes.color.array;if(k.mode!=="traffic")n.set(rn.base),k.mode==="parking"&&_t.paintParking?.(n,rn.nodeR);else{let t=([o,a],c)=>{for(let l=o;l<a;l++)n[l*3]=c[0]*255,n[l*3+1]=c[1]*255,n[l*3+2]=c[2]*255},e=new Map,i=k.after&&k.view==="diff",s=k.view==="before"?Zn:k.after||Zn,r=I_();mt.edges.forEach((o,a)=>{let c=i?ea(a,k.after)-ea(a,Zn):0,l=i?sa(w2,.5+Math.sign(c)*Math.min(.5,Math.sqrt(Math.abs(c)/600)*.5)):s.cp[a]?sa(S2,ea(a,s)*r/s.cp[a]/1.05):qt("#1f2a2e");t(o.r,l);let h=i?Math.abs(c):ea(a,s)/(s.cp[a]||1);for(let d of[o.a,o.b])e.get(d)?.[0]>=h||e.set(d,[h,l])}),rn.nodeR.forEach((o,a)=>o&&t(o,e.get(a)?.[1]||E2))}rn.road.attributes.color.needsUpdate=!0,rn.markMesh.visible=k.mode!=="traffic",xr.emissiveIntensity=k.mode==="traffic"?0:Ze.night.value*.055,_r=!0}function Ni(n){k.mode=n,rn.road.setIndex(/traffic|parking/.test(n)?rn.all:rn.part),document.querySelectorAll("[data-mode]").forEach(s=>s.setAttribute("aria-pressed",s.dataset.mode===n));let t=s=>Wt[s],e=qt("#e4e3dc"),i={model:null,zoning:s=>Zu(s[10]).soft,use:s=>Fl(s[3]).soft,value:s=>{let r=(s[8]+s[9])/(s[15]||1);return r?"#"+new Rt(...sa(y_,Math.log2(r/45+1)/5)).lerp(new Rt("#fff"),.45).getHexString():"#dedede"},traffic:()=>"#dfe0da",parking:()=>"#dfe0da",heights:(s,r)=>_t.lotColor?.(r)||"#dedede"}[n];Hl.draw(i),M2({model:null,zoning:s=>s.p<0?e:qt(Zu(t(s.p)[10]).color),use:s=>s.p<0?e:qt(Fl(t(s.p)[3]).color),value:s=>{let r=t(s.p),o=r&&(r[8]+r[9])/(r[15]||1);return o?sa(y_,Math.log2(o/45+1)/5):e},traffic:()=>qt("#eeece4"),parking:()=>qt("#eeece4"),heights:s=>s.p<0?e:qt(_t.lotColor?.(s.p)||"#dedede")}[n]),ql(),lm.forEach(s=>s.visible=n==="model"),N_(),nd()}function N_(){let n=lt("#legend"),t=(i,s)=>`<li><i style="background:${i}"></i>${Vt(s)}</li>`,e=(i,s,r)=>`<div class="grad" style="background:linear-gradient(90deg,${i})"></div><div class="ends"><span>${s}</span><span>${r}</span></div>`;n.hidden=k.mode==="model",n.classList.toggle("big",/zoning|use|heights/.test(k.mode)),n.innerHTML={model:"",parking:_t.legend?.("parking")||"",heights:_t.legend?.("heights")||"",zoning:`<h2>Zoning</h2><ul>${Qp.zones.map(i=>t(i.color,i.name)).join("")}</ul><p>City zoning map, May 1, 2026.</p>`,use:`<h2>Land use</h2><ul>${Qp.uses.map(i=>t(i.color,i.name)).join("")}</ul><p>City assessor records.</p>`,value:`<h2>Assessed value per square foot of land</h2>${e("#f3e7c3,#e7c27d,#d08c4a,#9c4a3c,#54233b","$0","$1,395 or more")}<p>City assessor records, as of April 1, 2025. Not a sale price.</p>`,traffic:k.after&&k.view==="diff"?`<h2>More or less traffic?</h2>${e("#0b7f8f,#86bcc2,#8b9092,#e08fbf,#b5157a","Less","More")}<p>Our estimate. Pink streets get busier. Teal streets get quieter. The strongest colors mean about 600 cars an hour.</p>`:`<h2>How full each street is</h2>${e("#3f9e86,#8fb35a,#d9b92f,#dd7a2e,#ab2038","Flowing","Full")}<p>State traffic figures for 2025, shaped to this hour with a typical daily pattern.</p>`}[k.mode]}function T2(){let n=(e,i,s)=>{let r=new Map;return e.forEach((o,a)=>{let c=i(o,a);for(let l=Math.floor(c[0]/s);l<=Math.floor(c[2]/s);l++)for(let h=Math.floor(c[1]/s);h<=Math.floor(c[3]/s);h++){let d=l*4096+h;(r.get(d)||r.set(d,[]).get(d)).push(a)}}),(o,a)=>r.get(Math.floor(o/s)*4096+Math.floor(a/s))||[]};ju=n(Le.list,e=>e.box,30);let t=e=>{let i=e.map(r=>r[0]),s=e.map(r=>r[1]);return[Math.min(...i),Math.min(...s),Math.max(...i),Math.max(...s)]};Wt.forEach(e=>{e.R=e[0].map(_i),e.box=t(e.R.flat())}),R_=n(Wt,e=>e.box,60),C_=n(mt.edges,e=>{let i=t(e.P);return[i[0]-30,i[1]-30,i[2]+30,i[3]+30]},60)}var um=(n,t)=>{let e=-1,i=1e12;for(let s of R_(n,t))Wt[s].R.some(r=>Un(r,n,t))&&Wt[s][15]<i&&(e=s,i=Wt[s][15]);return e},D_=(n,t)=>ju(n,t);function ed(n,t,e){let i=-1,s=1e9;for(let r of C_(n,t)){let o=mt.edges[r];for(let a=1;a<o.P.length;a++){let c=o.P[a-1],l=o.P[a],h=l[0]-c[0],d=l[1]-c[1],u=Math.max(0,Math.min(1,((n-c[0])*h+(t-c[1])*d)/(h*h+d*d||1))),f=Math.hypot(n-c[0]-h*u,t-c[1]-d*u)-o.w/2;f<s&&(s=f,i=r)}}return s<e?i:-1}function A2(n,t,e,i){let s=i.x-n,r=i.y-t,o=i.z-e,a=Math.hypot(s,r,o),c=Math.min(a,a*75/Math.max(1,r));for(let l=3;l<c;l+=3){let h=n+s*l/a,d=t+r*l/a,u=e+o*l/a;for(let f of ju(h,u)){let p=Le.list[f];if(d<p.top&&Un(p.ring,h,u))return!0}}return!1}function k_(n,t){let e=new As;e.setFromCamera(new Dt(n/innerWidth*2-1,1-t/innerHeight*2),se);let i=e.ray.origin,s=e.ray.direction;if(s.y>-.01)return null;let r=Math.max(0,(70-i.y)/s.y),o=/traffic|parking/.test(k.mode);for(let a=0;a<6e3;a++,r+=.8){let c=i.x+s.x*r,l=i.y+s.y*r,h=i.z+s.z*r;if(l<-1)break;let d=_t.hit?.(c,l,h);if(d)return d;if(!o)for(let u of ju(c,h)){let f=Le.list[u];if(l<f.top&&Un(f.ring,c,h))return{kind:"lot",b:u,p:f.p}}if(l<=Math.max(.5,fe.h(c,h))+.2){let u=ed(c,h,o?14+r*.004:1.5);if(u>=0)return{kind:"street",e:u,x:c,z:h};let f=um(c,h);return f>=0?{kind:"lot",b:-1,p:f}:null}}return null}var Bl=qt("#c21583");function Fn(n,t){if(k.sel=n,nd(),hi(),t&&n){let e=n.kind==="lot"?Wt[n.p].box:(()=>{let i=mt.edges[n.e].P,s=i[i.length>>1];return[s[0],s[1],s[0],s[1]]})();bn([[(e[0]+e[2])/2,0,(e[1]+e[3])/2],n.kind==="lot"?330:520,.95,Te.getAzimuthalAngle()])}}function nd(){for(let i of Vl.g.children)i.geometry.dispose();Vl.g.clear();let n=(i,s=1)=>{let r=i.build(),o=new de(r,new Ri({vertexColors:!0,side:2,transparent:s<1,opacity:s,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}));o.renderOrder=3,Vl.g.add(o)},t=(i,s)=>{let r=new Ue,o=mt.edges[i],a=o.w/2+.6;rn.ribbon(r,o,-a,a,.62,Bl),n(r,s)};if(k.mode==="traffic"){let i=new Ue;k.changes.forEach((s,r)=>{let o=mt.edges[r],a=o.w/2;rn.ribbon(i,o,-a-3.4,-a-1.2,.7,Bl),rn.ribbon(i,o,a+1.2,a+3.4,.7,Bl)}),i.count&&n(i)}else k.changes.forEach((i,s)=>t(s,.55));let e=k.sel;if(e?.kind==="street"&&(k.whole?U_(e.e):[e.e]).forEach(i=>t(i,.9)),e?.kind==="lot"){let i=(s,r,o,a)=>{let c=new Ue;s.forEach((l,h)=>{let d=s[(h+1)%s.length],u=Math.hypot(d[0]-l[0],d[1]-l[1]);if(!u)return;let f=Math.max(1,Math.ceil(u/5)),p=-(d[1]-l[1])/u*o,x=(d[0]-l[0])/u*o;for(let g=0;g<f;g++){let m=[g/f,(g+1)/f].map(_=>[l[0]+(d[0]-l[0])*_,l[1]+(d[1]-l[1])*_]),v=c.count;for(let _ of m)for(let y of[-1,1])c.v(_[0]+p*y,a??fe.h(_[0],_[1])+r,_[1]+x*y,0,1,0,Bl);c.tri(v,v+1,v+2),c.tri(v+1,v+3,v+2)}}),n(c)};if(e.p>=0&&Wt[e.p].R.forEach(s=>i(s,.7,.55)),e.b>=0){let s=Le.list[e.b],r=new Ue,o=Le.geo.attributes.position,a=Le.geo.index,c=new Map,l=h=>(c.has(h)||c.set(h,r.v(o.getX(h),o.getY(h),o.getZ(h),0,1,0,Bl)),c.get(h));for(let h=s.tris[0];h<s.tris[1];h+=3)r.tri(l(a.getX(h)),l(a.getX(h+1)),l(a.getX(h+2)));n(r,.42)}}_r=!0}var U_=n=>{let t=mt.edges[n].n,e=[];return mt.edges.forEach((i,s)=>i.n===t&&e.push(s)),e},b_={m:["Measured","ok"],e:["State estimate",""],o:["Our estimate","est"],c:["City record","ok"],p:["Published","ok"],g:["Rough guess","est"]},R2=n=>`<b class="tag ${b_[n][1]}">${b_[n][0]}</b>`,na=(n,t)=>`<h3>${n}${t?`<span>${t}</span>`:""}</h3>`,ue=(n,t,e,i)=>t===""||t==null?`<div><dt>${n}</dt><dd class="none">Not in the city's data</dd></div>`:`<div><dt>${n}</dt><dd>${t}${e&&e!=="c"&&e!=="s"?" "+R2(e):""}${i?`<small>${i}</small>`:""}</dd></div>`,M_=[["p","Published height"],["o","From the assessor's floor count"],["o","From the number of homes"],["g","Typical for this kind of building"],["o","From assessed building value"],["m","From a 2020 laser scan"],["o","From a published floor count"],["m","One roof height from a 2020 laser scan"],["o","Like similar buildings the 2020 laser scan measured"],["o","Our estimate"]],C2=n=>Fs.notes[n.note]&&`${Vt(Fs.notes[n.note][0])} <a href="${Vt(Fs.notes[n.note][1])}" target="_blank" rel="noopener">See it</a>`,rm=n=>n?n[0]+n.slice(1).toLowerCase().replace(/ w- adu/," with small second unit"):"";function hi(){P2(),_t.card?.(k.sel)}function P2(){let n=lt("#info"),t=k.sel;if(n.hidden=!t,document.body.classList.toggle("picked",!!t),!t)return;let e=(i,s)=>`<header><div><h2>${Vt(i)}</h2><p>${s}</p></div><button class="x" id="close" aria-label="Close details"><svg viewBox="0 0 20 20"><path d="M5 5l10 10M15 5L5 15"/></svg></button></header>`;if(t.kind==="lot"){let i=Le.list[t.b],s=Wt[t.p],r=i&&`<section>${na("Building","City records unless marked")}<dl>${ue("Height",ie(i.h*3.2808)+" ft",M_[i.method][0],C2(i)||(i.method?M_[i.method][1]:""))}${i.floors?ue("Floors",i.floors,i.counted,i.counted==="o"?i.method===9?"See the note above":"Worked out from the height":""):""}${ue("Footprint",ie(I2(i.ring)*10.764)+" sq ft","c")}${s?ue("Built",s[7]||"","c"):""}${i.fact?ue("Walls",i.fact[1],"p","Source: "+i.fact[2]):""}</dl></section>`;if(!s)n.innerHTML=e("Building","No matching tax lot")+r;else{let o=Zu(s[10]),a=s[8]+s[9];n.innerHTML=e(s[13]||s[2]||"Lot without an address",Vt(s[13]?s[2]:rm(s[3])))+`<section>${na("Lot","City records")}<dl>${ue("Current use",Vt(rm(s[3])),"c")}${ue("Lot size",s[4]?ie(s[4])+" sq ft":ie(s[15])+" sq ft",s[4]?"c":"o")}${i&&Fs.notes[i.note]?.[2]?ue("Homes",Fs.notes[i.note][2],"p",`The city's record says ${s[5]}`):ue("Homes",s[5]||"","c")}${ue("Assessed value",a?em(a):"","c",a?`Land ${em(s[8])}, building ${em(s[9])}, as of April 1, 2025`:"")}${ue("City lot number",Vt(s[1]),"")}</dl></section>${r||""}<section>${na("Rules that apply here","City maps")}<dl>${ue("Zone",`<i class="dot" style="background:${o.color}"></i>${Vt(s[10])} <small>${Vt(o.name)}</small>`,"c")}${ue("Extra rules",Vt(s[11].split(";").filter(Boolean).join(", "))||"None mapped","c")}${ue("Historic district",s[12]?Vt(s[12]):"No","c")}</dl><div id="rules"></div></section>`}}else{let i=mt.edges[t.e],s=vi(i,k.changes.get(t.e)),r=k.after||Zn,o=ea(t.e,Zn)*_t.k,a=ea(t.e,r)*_t.k,c=k.changes.has(t.e),l=U_(t.e),h=vi(i),d=i.P,u=d[d.length-1][0]-d[0][0],f=d[d.length-1][1]-d[0][1],p=(_,y)=>["east","southeast","south","southwest","west","northwest","north","northeast"][Math.round(Math.atan2(y,_)/Math.PI*4+8)%8],x=p(u,f),g=p(-u,-f),m=!s.f&&!s.b?"Closed":s.f&&s.b?"Two-way":"One-way "+(s.f?x:g),v=(_,y,M)=>`<button data-set="${_}" aria-pressed="${M}">${y}</button>`;n.innerHTML=e(i.n,i.cls==="Local"?"Local street":Vt({"Major Collector":"Busy connecting street","Minor Arterial":"Main street","Other Principal Arterial":"Main road",Interstate:"Interstate highway"}[i.cls]||i.cls))+`<section><h3>Change this street</h3><label class="check"><input type="checkbox" id="whole" ${k.whole?"checked":""}> All of ${Vt(i.n)}</label><div class="opts${c?" ch":""}">${v("two","Two-way",!!(s.f&&s.b))}${v("fwd","One-way "+x,!!(s.f&&!s.b))}${v("rev","One-way "+g,!!(!s.f&&s.b))}${v("closed","Closed",!s.f&&!s.b)}</div>${c?'<button class="link" data-set="reset">Put it back to how it is today</button>':""}</section><section><h3>Traffic</h3><dl>${ue("Cars per day",ie(i.v),i.m?"m":"e",`2025 figure${i.lc?`, last counted in ${i.lc}`:", no count on record"}`)}${ue(_t.now?.[0]||"Busiest hour",ie(o),"o",_t.now?.[1]||"9% of the day, a common planning rule")}${k.after?ue(_t.now?.[2]||"With your changes",`${ie(a)}<small class="chg">${_t.delta?.(o,a)||""}</small>`,"o"):""}</dl></section><section>${na("Street","State records unless marked")}<dl>${ue("Direction",m)}${ue("Lanes",s.f+s.b||"0")}${ue("Speed limit",i.sp+" mph",i.spm?"c":"g",i.spm?"":"No posted limit in the data")}${ue("Can carry",r.cp[t.e]?ie(r.cp[t.e])+" cars an hour":"0")}</dl></section>`,lt("#whole").onchange=_=>{k.whole=_.target.checked,nd()},n.querySelectorAll("[data-set]").forEach(_=>_.onclick=()=>{let y=_.dataset.set,M=k.whole?l:[t.e],S=y;if(k.whole&&(y==="fwd"||y==="rev")){let b=y==="fwd"?[u,f]:[-u,-f],w=new Map(k.changes);k.undo=(k.undo||[]).concat([[w,k.labels.slice()]]),M.forEach(P=>{let A=mt.edges[P].P,L=A[0],I=A[A.length-1],$=(I[0]-L[0])*b[0]+(I[1]-L[1])*b[1]>=0?"fwd":"rev",C=vi(mt.edges[P]);($==="fwd"?C.f&&!C.b:!C.f&&C.b)?k.changes.delete(P):k.changes.set(P,$)}),k.labels=k.labels.filter(P=>!P.ids.some(A=>M.includes(A))),k.labels.push({ids:M,text:`${i.n} one-way ${y==="fwd"?x:g}`}),hm();return}td(M,S,`${i.n} ${y==="two"?"two-way":y==="closed"?"closed":"one-way "+(y==="fwd"?x:g)}${k.whole||l.length===1?"":" (one block)"}`)})}lt("#close").onclick=()=>Fn(null)}var I2=n=>Math.abs(n.reduce((t,e,i)=>{let s=n[(i+1)%n.length];return t+e[0]*s[1]-s[0]*e[1]},0)/2),O_=()=>_t.panel?.();function F_(){k.want&&k.after&&(k.view=k.want,k.want=null,O_()),k.mode==="traffic"&&ql(),N_(),nd(),k.sel?.kind==="street"&&hi(),_t.changed?.(),lt("#undo").hidden=!k.undo?.length}function L2(){let n=Math.floor(k.hour),t=Math.floor((k.hour-n)*60/5)*5;lt("#clock").textContent=`${n%12||12}:${String(t).padStart(2,"0")} ${n<12?"AM":"PM"}`;let e=lt("#time");(document.activeElement!==e||k.play)&&(e.value=k.hour),e.setAttribute("aria-valuetext",lt("#clock").textContent),De&&(lt("#carn").textContent=`${ie(De.modelled)} cars moving`);let i=k.hour/24*100;lt("#nowline").setAttribute("x1",i),lt("#nowline").setAttribute("x2",i)}function S_(){let n=tm[k.weekend?"weekend":"weekday"];lt("#prof").setAttribute("d","M0 30 "+Array.from({length:49},(t,e)=>{let i=e/2;return`L${(i/24*100).toFixed(1)} ${(30-Qu(i%24)/9*26).toFixed(1)}`}).join(" ")+" L100 30Z")}function N2(){document.querySelectorAll("[data-mode]").forEach(h=>h.onclick=()=>Ni(h.dataset.mode)),document.querySelectorAll("[data-season]").forEach(h=>h.onclick=()=>yr(h.dataset.season)),lt("#time").oninput=h=>bi(+h.target.value),lt("#wk").onchange=h=>{k.weekend=h.target.value==="weekend",S_(),k.lv=-1,bi(k.hour)},lt("#play").onclick=()=>{k.play=!k.play,lt("#play").setAttribute("aria-pressed",k.play),lt("#play").setAttribute("aria-label",k.play?"Pause the day":"Play the day")},lt("#undo").onclick=()=>{let h=k.undo.pop();h&&(k.changes=h[0],k.labels=h[1],hm())},lt("#homeb").onclick=()=>L_(),lt("#nameb").onclick=()=>lt("#nameb").setAttribute("aria-pressed",am.toggle());for(let[h,d]of[["#zin",.62],["#zout",1.6]])lt(h).onclick=()=>{let u=se.position.clone().sub(Te.target),f=Math.min(7e3,Math.max(80,u.length()*d));On={t:0,a:Te.target.clone(),b:Te.target.clone(),p:se.position.clone(),q:u.setLength(f).add(Te.target),dur:.4}};lt("#place").onchange=h=>{Xl[h.target.value]&&bn(Xl[h.target.value]),h.target.value=""};let n=lt("#about");lt("#aboutb").onclick=()=>n.showModal(),lt("#aboutx").onclick=()=>n.close(),n.onclick=h=>h.target===n&&n.close(),lt("#fit").textContent=`The model's busiest-hour flows explain ${Math.round(mt.fit.measured.r2*100)}% of the variation in ${mt.fit.measured.n} measured street directions, with a typical error of ${Math.round(mt.fit.measured.rmse)}%. It was tuned to those same counts, so this shows fit, not proof that it predicts the future.`,be&&(lt("#plan").classList.remove("open"),lt("#planb").setAttribute("aria-expanded",!1));let t=lt("#c"),e=null;t.addEventListener("pointerdown",h=>e=[h.clientX,h.clientY,performance.now()]),t.addEventListener("pointerup",h=>{!k.foot&&e&&Math.hypot(h.clientX-e[0],h.clientY-e[1])<6&&performance.now()-e[2]<600&&h.button===0&&Fn(k_(h.clientX,h.clientY)),e=null}),addEventListener("keydown",h=>{h.key==="Escape"&&!n.open&&(lt("#hits").hidden=!0,Fn(null))});let i=[...new Set(mt.edges.map(h=>h.n))].filter(h=>!/Rd Inv|Rinv|Ramp|Unnamed|^Cut|Crossover/.test(h)),s=lt("#q"),r=lt("#hits"),o=[],a=-1,c=()=>{r.innerHTML=o.map((h,d)=>`<li role="option" id="h${d}" aria-selected="${d===a}">${Vt(h.t)}<span>${Vt(h.s)}</span></li>`).join("")||'<li class="none">Nothing on the peninsula matches. Try a street name.</li>',r.hidden=!1,s.setAttribute("aria-expanded",!0),s.setAttribute("aria-activedescendant",a>=0?"h"+a:"")},l=h=>{r.hidden=!0,s.setAttribute("aria-expanded",!1),s.value=h.t,s.blur(),h.at?(Fn(null),bn([h.at,330,.95,Te.getAzimuthalAngle()])):Fn(h.sel,!0)};s.oninput=()=>{let h=s.value.trim().toLowerCase();if(a=-1,h.length<2){r.hidden=!0;return}let d=i.filter(f=>f.toLowerCase().includes(h)).slice(0,4).map(f=>({t:f,s:"Street",sel:{kind:"street",e:mt.edges.reduce((p,x,g)=>x.n===f&&(p<0||x.v>mt.edges[p].v)?g:p,-1)}})),u=[];for(let f=0;f<Wt.length&&u.length<6;f++){let p=Wt[f];(p[2].toLowerCase().startsWith(h)||p[13].toLowerCase().includes(h))&&u.push({t:p[13]||p[2],s:p[13]?p[2]:rm(p[3]),sel:{kind:"lot",p:f,b:Le.list.filter(x=>x.p===f).sort((x,g)=>g.top-x.top)[0]?.i??-1}})}o=Ku.places.filter(f=>f[0].toLowerCase().includes(h)).slice(0,3).map(f=>({t:f[0],s:f[1],at:[f[2],0,f[3]]})).concat(d,u).slice(0,8),c()},s.onkeydown=h=>{r.hidden||((h.key==="ArrowDown"||h.key==="ArrowUp")&&(h.preventDefault(),a=(a+(h.key==="ArrowDown"?1:-1)+o.length)%o.length,c()),h.key==="Enter"&&o.length&&l(o[Math.max(0,a)]))},r.onpointerdown=h=>{let d=h.target.closest("[role=option]");d&&(h.preventDefault(),l(o[+d.id.slice(1)]))},s.onblur=()=>setTimeout(()=>r.hidden=!0,150),S_(),O_()}var w_=0,E_=0,zl=0;function B_(n){if(k.foot&&(On=null),On){On.t=Math.min(1,On.t+n/On.dur);let s=1-(1-On.t)**4;Te.target.lerpVectors(On.a,On.b,s),se.position.lerpVectors(On.p,On.q,s),vr=!0,On.t>=1&&(On=null)}let t=k.foot&&_t.foot(n);t||Te.update();let e=t||se.position.distanceTo(Te.target);se.near=t?.35:Math.max(2,e*.03),se.far=e+14e3,se.updateProjectionMatrix(),$l.near=e+2200,$l.far=e+9500,im.position.copy(se.position),jr.position.x=se.position.x,jr.position.z=se.position.z;let i=fe.h(se.position.x,se.position.z)+6;if(!t&&se.position.y<i&&(se.position.y=i),k.play&&bi(k.hour+n*.4),k.live&&(Ze.time.value+=n,De.step(n),Wl?.step(n,De,k.weekend)),De.draw(e),Wl?.draw(e,k.mode,k.weekend),_t.frame?.(n,e),Kr.show(e,k.mode),Kr.update(De),rn.markMesh.visible=k.mode!=="traffic"&&e<2200,vr&&(E_+=n)>.06||ia){E_=0,vr=!1;let s=Math.min(2900,Math.max(130,e*.62)),r=Te.target,o=An.shadow.camera,a=s*2/An.shadow.mapSize.x;o.left=o.bottom=-s,o.right=o.top=s,o.near=10,o.far=9e3,o.updateProjectionMatrix(),An.shadow.bias=-Math.min(3.6,.08+a*1.6)/8990,An.shadow.normalBias=Math.min(.6,.03+a*.8),An.target.position.set(Math.round(r.x/a)*a,0,Math.round(r.z/a)*a),An.position.copy(An.target.position).addScaledVector(k.dir,4200),An.target.updateMatrixWorld(),An.updateMatrixWorld(),yn.shadowMap.needsUpdate=!0}else e<700&&!k.lite&&(yn.shadowMap.needsUpdate=!0);am.update(se,e,Te.getPolarAngle(),k.mode),Jr?(Ye.fog=null,Jr.render(Ye,se,{range:e,exposure:yn.toneMappingExposure*(t?1+Ze.night.value*.9:1),look:k.mode==="model"?1:0,night:Ze.night.value})):yn.render(Ye,se)}function z_(n){let t=Math.min(.1,(n-w_)/1e3||.016);w_=n,!ia&&!document.hidden&&(B_(t),zl=t>.045?zl+1:Math.max(0,zl-.5),zl>50&&(Jr||yn.getPixelRatio()>.9)&&(yn.getPixelRatio()>1.3||!Jr?(yn.setPixelRatio(Math.max(.85,yn.getPixelRatio()*.78)),sm()):(Jr.dispose(),Jr=null,Ye.fog=$l),zl=0,k.lite=!0)),ia||requestAnimationFrame(z_)}window.twin={S:k,goTo:bn,PLACES:Xl,setMode:Ni,setTime:bi,setSeason:yr,select:Fn,pick:k_,frame:B_,step:(n,t=.1)=>{for(let e=0;e<n;e++)De.step(t)},get cars(){return De},get walkers(){return Wl},get net(){return mt},get parcels(){return Wt},get B(){return Le},change:td,hooks:_t,get after(){return k.after},get base(){return Zn}};var ra=x2().catch(n=>{console.error(n),lt("#load").innerHTML=`<h1>The city didn't load</h1><p>${/WebGL/i.test(n.message)?"This browser has 3D graphics turned off. Try Chrome or Safari on a computer.":"Some map data didn't arrive. Check your connection and reload the page."}</p>`}),oa=()=>{_r=vr=!0},H_=n=>{Zn=n};var _m={};ao(_m,{NEAR:()=>id,afterParking:()=>Yl,byEdge:()=>Bs,clamp:()=>Zl,closed:()=>Di,fullAt:()=>ca,groups:()=>zs,hash:()=>la,load:()=>Hs,parkLine:()=>xm,parkedFar:()=>sd,parkedGeo:()=>ha,parkedMat:()=>rd,parkingFrame:()=>gm,parkingLegend:()=>vm,settle:()=>Kl,spots:()=>Mi,streetParking:()=>Jl,tally:()=>od});var Hs=n=>fetch("data/"+n).then(t=>{if(!t.ok)throw Error(n+" "+t.status);return t.json()}),Zl=(n,t,e)=>Math.min(e,Math.max(t,n)),la=n=>{let t=Math.sin(n*127.1+311.7)*43758.5453;return t-Math.floor(t)},D2=await Hs("parking.json");await ra;var k2={d:[.34,.28,.24,.22,.22,.25,.34,.5,.68,.8,.86,.89,.92,.91,.88,.86,.85,.86,.89,.88,.8,.68,.54,.42],b:[.5,.48,.47,.47,.47,.48,.5,.56,.64,.7,.74,.77,.8,.78,.75,.74,.75,.78,.8,.78,.72,.64,.57,.52],r:[.9,.91,.92,.92,.91,.88,.82,.72,.62,.57,.55,.54,.55,.55,.56,.6,.67,.74,.79,.82,.85,.87,.89,.9]},ca=(n,t)=>{t=(t+24)%24;let e=k2[n],i=t|0,s=e[i]+(e[(i+1)%24]-e[i])*(t-i);return k.weekend?Zl(n==="d"?s*(t>9&&t<17?.9:1.04):s*1.03,0,.97):s},Mi=[],Bs=new Map;for(let[n,t,e,i,s,r]of D2){let o=mt.edges[n],a={e:n,side:t,type:e,area:i,limit:s,spots:[]},c=jo.curb[`${n},${t}`]||[];for(let[l,h]of r.entries()){if(c[l]===0)continue;let d=1;for(;d<o.S.length-1&&o.S[d]<h;)d++;let u=o.P[d-1],f=o.P[d],p=o.S[d]-o.S[d-1]||1,x=(h-o.S[d-1])/p,g=(f[0]-u[0])/p,m=(f[1]-u[1])/p,v=c[l]>0?c[l]/10-1.1:o.w/2-1.15,_=t*v,y=!(o.lf&&o.lb),M=y?!!o.lf:t>0,S={i:Mi.length,g:a,s:h,far:v,car:null,move:null,rank:la(Mi.length+9),x:u[0]+g*p*x-m*_,z:u[1]+m*p*x+g*_,y:o.y[d-1]+(o.y[d]-o.y[d-1])*x+.37,tilt:Math.max(-.2,Math.min(.2,Math.atan2(o.y[d]-o.y[d-1],p)))*(M?1:-1),turn:Math.atan2(-m,g)+(M?0:Math.PI),nx:m*t,nz:-g*t,fx:M?g:-g,fz:M?m:-m};Mi.push(S),a.spots.push(S)}a.spots.length&&(Bs.get(n)||Bs.set(n,[]).get(n)).push(a)}var zs=[...Bs.values()].flat(),pm=class{constructor(t,e,i){this.own=t.map(()=>[]),this.meshes=t.map(s=>{let r=new Wn(s,e,i);return r.frustumCulled=!1,r.receiveShadow=!0,r.castShadow=!be,r.count=0,r.setColorAt(0,new Rt),Ye.add(r),r})}put(t,e){let i=t.car.body??1,s=this.own[i],r=this.meshes[i];t.at&&t.at[0]!==i&&this.free(t),t.at||(t.at=[i,s.length],s.push(t),r.count=s.length),r.setMatrixAt(t.at[1],e),r.setColorAt(t.at[1],t.car)}free(t){if(!t.at)return;let[e,i]=t.at,s=this.own[e],r=this.meshes[e],o=s.pop();t.at=null,o!==t&&(s[i]=o,o.at[1]=i,r.instanceMatrix.array.copyWithin(i*16,s.length*16,s.length*16+16),r.instanceColor.array.copyWithin(i*3,s.length*3,s.length*3+3)),r.count=s.length}near(t){let e=t?ha:sd;this.meshes.forEach((i,s)=>{i.geometry=e[s]})}sync(){for(let t of this.meshes)t.instanceMatrix.needsUpdate=t.instanceColor.needsUpdate=!0}set visible(t){for(let e of this.meshes)e.visible=t}},id=be?160:380,ha=Fu(!1),sd=Iv(),rd=Bu(),aa=new pm(ha,rd,Mi.length),G_=new ae,dm=new Fe,V_=new z,W_=new z,U2=new z(0,1,0),O2=new z(0,0,1),F2=new Fe;function mm(n,t=0){if(!n.car){aa.free(n);return}let e=mt.edges[n.g.e],i=n.far-(e.lf&&e.lb?1.55:0),s=n.move?.dir||1,r=Math.sin(t*Math.PI)*s*i;dm.setFromAxisAngle(U2,t?Math.atan2(-(n.fz*5+n.nz*r),n.fx*5+n.nx*r):n.turn),V_.set(n.x+n.nx*i*t+n.fx*5*t*s,n.y,n.z+n.nz*i*t+n.fz*5*t*s),dm.multiply(F2.setFromAxisAngle(O2,n.tilt)),W_.setScalar(1),G_.compose(V_,dm,W_),aa.put(n,G_)}for(let n of Mi)n.car=null;var Di=n=>{let t=vi(mt.edges[n],k.changes.get(n));return!t.f&&!t.b},j_=(n,t)=>!t&&(n.rank<ca(n.g.area,k.hour)||!!_t.gameParking?.(n,k.hour)||!!_t.newParking?.(n,k.hour)),Qr=new Set;function Kl(){for(let n of Bs.values()){let t=Di(n[0].e);for(let e of n)for(let i of e.spots){let s=j_(i,t);i.move=null,s!==!!i.car&&(i.car=s?Us.paint():null),mm(i)}}Qr.clear(),aa.sync()}var B2=n=>[1,0].map(t=>De.arcOf.get(n.g.e*2+t)).filter(t=>t!==void 0),Q_=n=>{let t=B2(n),e=De.g;return t.find(i=>e.dir[i]>0==n.g.side>0)??t[0]};function $_(n){n.move={dir:1,t:0,d:1.5},Qr.add(n)}function z2(n){let t=Q_(n),e=De;if(t!==void 0&&e.sim){let i=mt.edges[n.g.e].L;e.join(t,Zl((e.g.dir[t]>0?n.s:i-n.s)+5,0,i-1),n.car)}n.car=null}function X_(n){let t=Q_(n),e=De,i=null;if(t!==void 0&&e.sim){let s=mt.edges[n.g.e].L;i=e.takeNear(t,e.g.dir[t]>0?n.s:s-n.s,12)}return!i&&t!==void 0&&Math.random()>.25?!1:(n.car=i||Us.paint(),n.move={dir:-1,t:0,d:1.7},Qr.add(n),!0)}var q_=-9,Y_,fm=0,Z_=0;function gm(n,t){let e=/model|traffic|parking/.test(k.mode)&&t<3600;aa.visible=e,aa.near(t<id);let i=Math.abs(k.hour-q_),s=Math.min(i,24-i)>.12||Y_!==k.weekend;if(q_=k.hour,Y_=k.weekend,s||!k.live){s&&(Kl(),Yl());return}let r=!1;for(let o of Qr){o.move.t+=n/o.move.d;let a=Math.min(1,o.move.t),c=a*a*(3-2*a);mm(o,o.move.dir>0?c:1-c),r=!0,a>=1&&(o.move.dir>0&&z2(o),o.move=null,mm(o),Qr.delete(o))}if(fm+=n,fm>.12){fm=0;for(let l=0;l<500;l++){let h=Mi[Z_=(Z_+1)%Mi.length],d=j_(h,Di(h.g.e));h.move||d===!!h.car||Qr.size>60||(d?X_(h):$_(h))}let o=zs[Math.random()*zs.length|0],a=o.spots.filter(l=>l.car&&!l.move),c=o.spots.filter(l=>!l.car&&!l.move);if(a.length&&c.length&&Qr.size<40&&Math.random()<(o.area==="r"?.3:.9)){let l=a[Math.random()*a.length|0],h=c[Math.random()*c.length|0];[l.rank,h.rank]=[h.rank,l.rank],$_(l),X_(h)}r=!0}r&&aa.sync(),(K_+=n)>2&&(K_=0,Yl())}var K_=0,od=n=>{let t=0,e=0;for(let i of n){t+=i.spots.length;for(let s of i.spots)s.car&&s.move?.dir!==1&&e++}return{all:t,full:e}},H2=["#3f9e86","#8fb35a","#d9b92f","#dd7a2e","#ab2038"].map(qt),J_=qt("#a9aeb0");_t.paintParking=(n,t)=>{t.forEach(e=>{if(e)for(let i=e[0];i<e[1];i++)for(let s=0;s<3;s++)n[i*3+s]=J_[s]*255}),mt.edges.forEach((e,i)=>{let s=Bs.get(i),r=s&&od(s),o=r&&!Di(i)?sa(H2,(r.full/r.all-.4)/.58):J_;for(let a=e.r[0];a<e.r[1];a++)for(let c=0;c<3;c++)n[a*3+c]=o[c]*255})};function Yl(){if(k.mode==="parking"){ql();let t=lt("#parkn");t&&(t.textContent=xm())}let n=lt("#parkhere");n&&k.sel?.kind==="street"&&(n.innerHTML=Jl(k.sel.e))}var xm=()=>{let n=od(zs.filter(t=>!Di(t.e)));return`About ${ie(n.full)} of ${ie(n.all)} spaces full at this hour.`},G2={M:"Pay to park",T:"Time limit",L:"Mostly loading or short stops",F:"No time limit signs"};function Jl(n){let t=mt.edges[n].n,i=(k.whole?mt.edges.flatMap((c,l)=>c.n===t?[l]:[]):[n]).flatMap(c=>Bs.get(c)||[]),s=i.filter(c=>!Di(c.e)),r=od(s);if(!i.length)return ue("Spaces","None","","Signs say no parking, or the street is too narrow or too busy");if(!s.length)return ue("Spaces","None while closed");let o={};for(let c of s){let l=G2[c.type]+(c.limit?`, ${c.limit} hour${c.limit>1?"s":""}`:"");o[l]=(o[l]||0)+c.spots.length}let a=Object.entries(o).sort((c,l)=>l[1]-c[1]);return ue("Spaces",ie(r.all),"o")+ue("Full at this hour",`${Math.round(r.full/r.all*100)}%`,"o")+ue("Rules",Vt(a[0][0]),"c",a[1]?"Also: "+Vt(a.slice(1,3).map(c=>c[0].toLowerCase()).join("; ")):"")}var vm=()=>`<h2>How full street parking is</h2><div class="grad" style="background:linear-gradient(90deg,#3f9e86,#8fb35a,#d9b92f,#dd7a2e,#ab2038)"></div><div class="ends"><span>Easy to find</span><span>Full</span></div><p id="parkn">${xm()}</p><p><b>Simulated, not live.</b> Where you can park comes from the city's 2017 and 2018 sign survey. How full it gets is our estimate. Gray streets have no curb parking.</p>`;var Pm={};ao(Pm,{boxOn:()=>fa,ghosts:()=>Ui,heightLegend:()=>Sm,issueCard:()=>Am,issues:()=>ki,limit:()=>ud,merge:()=>pa,pinFrame:()=>Rm,rulesCard:()=>wm,shown:()=>Si,toggle:()=>Mr});var[bm,Mm]=await Promise.all([Hs("rules.json"),Hs("issues.json")]);await ra;var ua=new z,iy=[[45,"#6fc1c0","35 to 45 ft"],[55,"#b7cf94","50 to 55 ft"],[65,"#8dc75a","65 ft"],[85,"#f6dc4f","75 to 85 ft"],[125,"#e08a45","105 to 125 ft"],[180,"#c9829c","180 ft"],[250,"#a476c0","250 ft"],[999,"#614796","325 ft"]];function ud(n){let t=Wt[n],e=bm.zones[t[10]],i=bm.lots[t[1]];return i?{ft:i[0],lo:i[1],hi:i[2],map:!0,z:e}:e?{ft:e.ft,up:e.up,why:e.why,z:e}:{ft:0,why:/^C\d/.test(t[10])?"This lot has its own agreement with the city, which sets the rules.":"Not in the zoning tables."}}_t.lotColor=n=>{let t=ud(n);return t.ft?iy.find(e=>(t.up||t.ft)<=e[0])[1]:"#c3c8c9"};var ty=(n,t)=>`<li><i style="background:${n}"></i>${t}</li>`,Sm=()=>`<h2>Tallest building allowed</h2><ul>${iy.map(n=>ty(n[1],n[2])).join("")}${ty("#c3c8c9","Set another way")}</ul><p>City land use code, August 2026. Click a lot for exceptions.</p>`,ym=(n,t)=>t?.length?`<div><dt>${n}</dt><dd>${Vt(t.join(", "))}</dd></div>`:"";function wm(n){let t=lt("#rules");if(!t)return;let e=Wt[n.p],i=ud(n.p),s=i.z,r=/^RN-[1-4]/.test(e[10]),o=i.why||"";i.map&&(o=`From the city's Height Map.${i.lo?` Part of the lot is ${i.lo} ft.`:""}${i.hi?` Part of the lot is ${i.hi} ft.`:""}${r||/^B-2/.test(e[10])?" Lower next to some home zones.":""}`),/MMC IOZ/.test(e[11])&&(o+=" Maine Medical Center has its own height map."),/Fort Sumner/.test(e[11])&&(o+=" The Fort Sumner Park overlay also limits height to protect the view."),e[12]&&(o+=" New work here also gets historic review."),t.innerHTML=`<dl>${ue("Tallest allowed",i.ft?`${i.ft}${i.up?" to "+i.up:""} ft`:"See the city map",i.ft?"c":"",Vt(o.trim()))}${ym("Allowed here",s?.uses?.yes)}${ym("Needs approval",s?.uses?.ask)}${ym("Not allowed",s?.uses?.no)}${s?.note?`<div><dt>Uses</dt><dd>${Vt(s.note)}</dd></div>`:""}</dl>
    ${i.ft?`<label class="check"><input type="checkbox" id="box" ${fa?"checked":""}> Show that height on the lot</label>`:""}
    <p class="note">From the city's <a href="${bm.url}" target="_blank" rel="noopener">land use code</a>, revised August 24, 2026. Setbacks and lot coverage aren't in here, so a real building usually has to be smaller. Ask the city before relying on this.</p>`;let a=lt("#box");a&&(a.onchange=()=>{fa=a.checked,Ui()})}var fa=!1,Ql=new an;Ye.add(Ql);var sy=new _e({vertexColors:!0,roughness:.8,side:2}),ey=new Ri({vertexColors:!0,transparent:!0,opacity:.34,side:2,depthWrite:!1,toneMapped:!1});function ny(n,t,e,i){let s=new Ue,r=qt(e),o=_i(n[0][0]),a=Math.min(...o.map(u=>fe.h(...u))),c=a+t*.3048,l=is.triangulateShape(o.map(u=>new Dt(...u)),[]),h=s.count;o.forEach(u=>s.v(u[0],c,u[1],0,1,0,r)),l.forEach(u=>s.tri(h+u[0],h+u[2],h+u[1])),o.forEach((u,f)=>{let p=o[(f+1)%o.length],x=Math.hypot(p[0]-u[0],p[1]-u[1]);if(x<.05)return;let g=[(p[1]-u[1])/x,0,-(p[0]-u[0])/x],m=[[u,a-.5],[p,a-.5],[p,c],[u,c]].map(([v,_])=>s.v(v[0],_,v[1],...g,r));s.tri(m[0],m[1],m[2]),s.tri(m[0],m[2],m[3])});let d=new de(s.build(),i);d.renderOrder=4,d.castShadow=i===sy,Ql.add(d)}function V2({x:n,z:t,turn:e,w:i=76,d:s=54,ft:r=45}){let o=new Ue,a=56,c=Math.max(fe.h(n,t),3)+.4,l=r*.3048,h=Math.cos(e),d=Math.sin(e),u=(v,_)=>[n+v*h-_*d,t+v*d+_*h],f=(v,_,y)=>{let M=v/a*6.28318,S=b=>Math.sign(b)*Math.abs(b)**.62;return u(_*S(Math.cos(M)),y*S(Math.sin(M)))},p=(v,_,y,M,S,b,w)=>{let P=qt(w),A=o.count;for(let L=0;L<=a;L++){let I=f(L,v,_),$=f(L,M,S),C=b===y?0:(I[0]-n)/v,B=b===y?0:(I[1]-t)/_;if(o.v(I[0],c+y,I[1],C,.6,B,P),o.v($[0],c+b,$[1],C,.6,B,P),L){let G=A+L*2;o.tri(G-2,G-1,G),o.tri(G,G-1,G+1)}}};p(i,s,-4,i,s,l,"#d9dcd8"),p(i,s,l,i-3,s-3,l,"#f3f2ec");for(let v=0;v<6;v++){let _=v/6,y=(v+1)/6,M=60,S=40;p(i-3+(M-i+3)*_,s-3+(S-s+3)*_,l*(1-_),i-3+(M-i+3)*y,s-3+(S-s+3)*y,l*(1-y)+.4,v%2?"#2f5d50":"#3d7263")}let x=(v,_,y,M,S,b)=>{let w=qt(b),P=[[v,_],[y,_],[y,M],[v,M]].map(A=>u(...A)).map(A=>o.v(A[0],c+S,A[1],0,1,0,w));o.tri(P[0],P[2],P[1]),o.tri(P[0],P[3],P[2])};p(60,40,.3,.01,.01,.3,"#5f7f52");for(let v=0;v<10;v++)x(-52.5+v*10.5,-34,-42+v*10.5,34,.42,v%2?"#5b9a45":"#67a950");let g=(v,_,y,M)=>x(v,_,y,M,.5,"#f4f4ee");g(-52.5,-34,52.5,-33.6),g(-52.5,33.6,52.5,34),g(-52.5,-34,-52.1,34),g(52.1,-34,52.5,34),g(-.2,-34,.2,34);for(let v of[-1,1])g(v*36,-20,v*36.4,20),g(Math.min(v*36,v*52.5),-20,Math.max(v*36,v*52.5),-19.6),g(Math.min(v*36,v*52.5),19.6,Math.max(v*36,v*52.5),20);for(let v=0;v<28;v++){let _=v/28*6.28318,y=Math.cos(_)*9.1,M=Math.sin(_)*9.1;g(y-.35,M-.35,y+.35,M+.35)}let m=new de(o.build(),sy);m.castShadow=m.receiveShadow=!0,Ql.add(m)}var da=Le.geo.attributes.position,to=new Map,ry=(n,t,e)=>{let i=t-n.x,s=e-n.z,r=Math.cos(n.turn),o=Math.sin(n.turn);return Math.abs(i*r+s*o)<79&&Math.abs(s*r-i*o)<57};function W2(n){for(let[e,i]of to)for(let s=e.start;s<e.end;s++)da.setY(s,i[s-e.start]);let t=to.size;if(to.clear(),_t.built?.any()){for(let e of Le.list)if(_t.built.hides(e)){let i=[];for(let s=e.start;s<e.end;s++)i.push(da.getY(s)),da.setY(s,-60);to.set(e,i)}}for(let e of n)for(let i of Le.list){let s=a=>ry(e,a[0],a[1]);if(!(e.kind==="stadium"?i.ring.some(s):i.p===e.p)||to.has(i))continue;let o=[];for(let a=i.start;a<i.end;a++)o.push(da.getY(a)),da.setY(a,-60);to.set(i,o)}(t||to.size)&&(da.needsUpdate=!0)}function Ui(){for(let t of Ql.children)t.geometry.dispose();Ql.clear();let n=[];for(let t of ki)!t.shape||!Si.has(t.id)||t.p<0||(t.shape.kind==="stadium"?(V2(t.shape),n.push(t.shape)):t.shape.ft>0&&ny(Wt[t.p],t.shape.ft,"#c21583",ey));if(W2(n),_t.covered=n.length||_t.built?.any()?(t,e)=>n.some(i=>ry(i,t,e))||_t.built.covers(t,e):null,_t.ghosts?.(),fa&&k.sel?.kind==="lot"&&k.sel.p>=0){let t=ud(k.sel.p);t.ft&&ny(Wt[k.sel.p],t.ft,"#0b7f8f",ey)}oa()}var oy={board:"Before the Planning Board",council:"Up to the City Council",yes:"Approved",no:"Turned down"},ld=new Set(["board","council"]),$2=new Map(Wt.map((n,t)=>[n[1].replace(/\s+/g," "),t])),eo={},ad=null,Em=!1,ki=[],Si=new Set(Mm.filter(n=>n.shape&&n.show).map(n=>n.id)),ay=n=>/^https:\/\//.test(n||"")?n:"";function pa(){let n=new Map(Mm.map(t=>[t.id,t]));for(let t in eo)eo[t].gone?n.delete(t):n.set(t,{...n.get(t)||{},...eo[t],id:t,mine:!Mm.some(e=>e.id===t)});ki=[...n.values()].map(t=>({...t,p:$2.get(String(t.lot||"").replace(/\s+/g," "))??-1})),ki.sort((t,e)=>ld.has(e.stage)-ld.has(t.stage)||String(e.date||"").localeCompare(String(t.date||"")));for(let t of ki)if(t.p>=0){let e=_i(Wt[t.p][0][0]),i=e.length;t.at=t.shape?.x?[t.shape.x,t.shape.z]:[e.reduce((s,r)=>s+r[0],0)/i,e.reduce((s,r)=>s+r[1],0)/i]}X2(),q2(),Ui(),k.sel?.kind==="lot"&&hi()}var ly=n=>{let t=new Date(n+"T12:00");return isNaN(t)?Vt(n||""):t.toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"})};function X2(){let n=i=>`<li><button data-issue="${Vt(i.id)}"><strong>${Vt(i.title)}</strong><span><b class="st ${Vt(i.stage)}">${oy[i.stage]||""}</b> ${i.date?ly(i.date):""}</span></button></li>`,t=ki.filter(i=>ld.has(i.stage)),e=ki.filter(i=>!ld.has(i.stage));lt("#icount").textContent=t.length||"",lt("#icount").hidden=!t.length,lt("#issuebody").innerHTML=`${t.length?`<h3>Still being decided</h3><ul class="pre">${t.map(n).join("")}</ul>`:'<p class="lead">Nothing is waiting on a decision.</p>'}${e.length?`<h3>Decided lately</h3><ul class="pre">${e.map(n).join("")}</ul>`:""}<button class="add" id="addissue">Add an issue</button>`,lt("#issuebody").querySelectorAll("[data-issue]").forEach(i=>i.onclick=()=>Tm(i.dataset.issue)),lt("#addissue").onclick=()=>Cm()}function Tm(n){let t=ki.find(i=>i.id===n);if(!t)return;if(t.p<0){Cm(t);return}let e=Le.list.filter(i=>i.p===t.p).sort((i,s)=>s.top-i.top)[0];Fn({kind:"lot",p:t.p,b:e?e.i:-1}),bn([[t.at[0],0,t.at[1]],t.shape?.kind==="stadium"?520:300,.95,Te.getAzimuthalAngle()]),be&&Mr(null)}function Am(n){let t=ki.filter(i=>i.p===n.p);if(!t.length)return;let e=(i,s)=>s?.length?`<h3>${i}</h3><ul class="pts">${s.map(r=>`<li>${Vt(r)}</li>`).join("")}</ul>`:"";lt("#info header").insertAdjacentHTML("afterend",t.map(i=>`<section class="issue"><h3>${Vt(i.title)}</h3><p><b class="st ${Vt(i.stage)}">${oy[i.stage]||""}</b></p>${i.what?`<p>${Vt(i.what)}</p>`:""}
    ${i.steps?.length?`<ol class="steps">${i.steps.map(s=>`<li><b>${ly(s[0])}</b> ${Vt(s[1])}</li>`).join("")}</ol>`:""}${i.next?`<p><b>Next:</b> ${Vt(i.next)}</p>`:""}
    ${i.shape?.kind==="stadium"?`<h3>See the traffic</h3><div class="seg two-up"><button data-day="" aria-pressed="${_t.game?.()!=="cass"}">No game</button><button data-day="cass" aria-pressed="${_t.game?.()==="cass"}">Game day</button></div>`:""}
    ${e("Reasons given for it",i.pro)}${e("Reasons given against it",i.con)}
    ${i.shape?`<label class="check"><input type="checkbox" data-show="${Vt(i.id)}" ${Si.has(i.id)?"checked":""}> Show a stand-in on the map</label><p class="note">${Vt(i.shape.note||`A plain block ${i.shape.ft} ft tall that fills the whole lot. A real building would be smaller.`)}</p>`:""}
    <p class="src">${(i.links||[]).filter(s=>ay(s[1])).map(s=>`<a href="${Vt(s[1])}" target="_blank" rel="noopener">${Vt(s[0])}</a>`).join("")}<button class="link" data-edit="${Vt(i.id)}">Edit</button></p></section>`).join("")),lt("#info").querySelectorAll("[data-show]").forEach(i=>i.onchange=()=>{i.checked?Si.add(i.dataset.show):Si.delete(i.dataset.show),Ui()}),lt("#info").querySelectorAll("[data-day]").forEach(i=>i.onclick=()=>{_t.setGame(i.dataset.day||null),Mr("plan"),hi()}),lt("#info").querySelectorAll("[data-edit]").forEach(i=>i.onclick=()=>Cm(ki.find(s=>s.id===i.dataset.edit)))}var cd=lt("#pins");function q2(){cd.innerHTML=ki.filter(n=>n.p>=0).map(n=>`<button class="pin ${Vt(n.stage)}" data-pin="${Vt(n.id)}"><i></i><span>${Vt(n.short||n.title)}</span></button>`).join(""),cd.querySelectorAll("[data-pin]").forEach(n=>n.onclick=()=>Tm(n.dataset.pin))}function Rm(){let n=k.mode!=="traffic"||lt("#issues").classList.contains("open");if(cd.hidden=!n,!!n)for(let t of cd.children){let e=ki.find(r=>r.id===t.dataset.pin);if(!e)continue;let i=e.roof??=Math.max(fe.h(...e.at),...Le.list.filter(r=>r.p===e.p).map(r=>r.top));ua.set(e.at[0],i+6,e.at[1]).project(se);let s=ua.z<1&&Math.abs(ua.x)<1.02&&Math.abs(ua.y)<1.02;t.style.visibility=s?"":"hidden",s&&(t.style.transform=`translate(${((ua.x+1)/2*innerWidth).toFixed(1)}px,${((1-ua.y)/2*innerHeight).toFixed(1)}px)`)}}var tc=lt("#issued"),Mn=n=>lt("#if-"+n),hd=null,br=-1,Y2=n=>n<0?"":Wt[n][2]||Wt[n][1];function Cm(n){hd=n||null,lt("#ifh").textContent=n?"Edit this issue":"Add an issue",br=n?n.p:k.sel?.kind==="lot"?k.sel.p:-1,(n||!Mn("title").value)&&(Mn("title").value=n?.title||"",Mn("what").value=n?.what||"",Mn("stage").value=n?.stage||"board",Mn("next").value=n?.next||"",Mn("link").value=n?.links?.[0]?.[1]||"",Mn("ft").value=n?.shape?.kind==="block"?n.shape.ft:""),Mn("lot").value=Y2(br)||Mn("lot").value,Mn("ft").closest("label").hidden=n?.shape?.kind==="stadium",lt("#ifdel").hidden=!n,lt("#iferr").textContent=Em?"":"Heads up: this view can't save, so changes last only until you reload.",tc.showModal()}Mn("lot").oninput=()=>{let n=Mn("lot").value.trim().toLowerCase();br=-1,lt("#iflots").innerHTML=n.length<2?"":Wt.filter(e=>e[2].toLowerCase().startsWith(n)).slice(0,8).map(e=>`<option value="${Vt(e[2])}">`).join("");let t=Wt.findIndex(e=>e[2].toLowerCase()===n);t>=0&&(br=t)};lt("#issuef").onsubmit=async n=>{n.preventDefault();let t=l=>lt("#iferr").textContent=l,e=Mn("title").value.trim(),i=Mn("link").value.trim();if(!e)return t("Give it a name first.");if(br<0){let l=Mn("lot").value.trim().toLowerCase();br=Wt.findIndex(h=>h[2].toLowerCase()===l)}if(br<0)return t("Pick an address from the list, or close this and click the lot on the map first.");if(i&&!ay(i))return t("The link has to start with https://");let s=Zl(+Mn("ft").value||0,0,600),r=hd,o=r?.id||"i"+Date.now().toString(36),a=r?.shape?.kind==="stadium"?r.shape:s?{kind:"block",ft:s}:null,c={title:e,what:Mn("what").value.trim(),stage:Mn("stage").value,next:Mn("next").value.trim(),lot:Wt[br][1],shape:a,date:r?.date||new Date(Date.now()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,10),links:i?[[r?.links?.[0]?.[1]===i?r.links[0][0]:"Source",i],...(r?.links||[]).slice(1)]:[]};if(r?.stage&&r.stage!==c.stage&&(c.date=new Date(Date.now()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,10)),r&&r.title!==e&&(c.short=e),!await cy(o,{...eo[o]||{},...c}))return t("That didn't save. Only people who can edit this page can add issues.");a&&Si.add(o),lt("#issuef").reset(),tc.close(),pa(),Tm(o)};lt("#ifdel").onclick=async()=>{if(lt("#ifdel").dataset.sure!=="1"){lt("#ifdel").dataset.sure="1",lt("#ifdel").textContent="Click again to remove it";return}if(!await cy(hd.id,{gone:!0})){lt("#iferr").textContent="That didn't save. Only people who can edit this page can remove issues.";return}Si.delete(hd.id),lt("#issuef").reset(),tc.close(),pa()};tc.addEventListener("close",()=>{delete lt("#ifdel").dataset.sure,lt("#ifdel").textContent="Remove"});lt("#ifx").onclick=()=>tc.close();async function cy(n,t){if(Em)try{await ad.doc("issues/"+n).set(t)}catch(e){return console.warn(e),!1}return eo={...eo,[n]:t},!0}(async()=>{ad=await window.claude?.use?.("db"),ad&&(Em=!0,ad.collection("issues").onSnapshot(n=>{let t={};n.docs.forEach(e=>t[e.id]=e.data()),eo=t,pa()},n=>console.warn(n)))})().catch(n=>console.warn(n));var jl={plan:lt("#plan"),issues:lt("#issues")};function Mr(n){for(let t in jl){let e=t===n;jl[t].classList.toggle("open",e),jl[t].firstElementChild.setAttribute("aria-expanded",e)}}lt("#planb").onclick=()=>Mr(jl.plan.classList.contains("open")?null:"plan");lt("#issueb").onclick=()=>Mr(jl.issues.classList.contains("open")?null:"issues");var Sr=new z,xd={fitz:{name:"Fitzpatrick Stadium",tag:"now",x:-1042,z:38,fans:6240,away:.3,lots:[[84,2],[86,2],[88,1.5],[89,1.5],[103,1],[101,1],[87,1]],where:"About 3 in 10 cars are assumed to park at the USM garage, which is off the peninsula, so they are left out."},cass:{name:"Cassidy Point",tag:"proposed",x:-1235,z:1800,fans:1e4,away:0,site:250,near:1500,lots:[[109,3],[110,1],[111,1],[108,3],[98,.6],[95,.6],[94,.6]],where:"The club has talked about 250 spaces on site and about 1,500 in nearby lots. Nothing is final."}},Cn=19,Z2=2.5,Im=.7,gy=.85,K2=800,$e=null,nc=.7,fn={},Lm=null,wi=null,hy=0,J2=Zn,Bn=mt.zones.length,dd=mt.gates,vd=n=>$e?n>=Cn-1.5&&n<Cn+.1?"arrive":n>=Cn+.1&&n<Cn+1.95?"play":n>=Cn+1.95&&n<Cn+3?"leave":null:null,ic={arrive:[Cn-.6,"Before","the hour before kickoff"],play:[Cn+1,"During","during the game"],leave:[Cn+2.3,"After","the hour after the game"]};async function fd(n,t,e){let i=Sl(mt,n),s=await gu(i,mt.zones,t,{iters:14,scale:e}),r=mt.edges.length,o=new Float64Array(r),a=new Float64Array(r),c=new Uint8Array(r);for(let l=0;l<i.m;l++)s.v[l]/=e,o[i.edge[l]]+=s.v[l],a[i.edge[l]]+=i.cap[l],c[i.edge[l]]|=i.dir[l]>0?1:2;return{g:i,r:s,ev:o,cp:a,both:c,vht:s.vht,lost:s.lost,vmt:mt.edges.reduce((l,h,d)=>l+o[d]*e*h.len,0)/1609.34,od:t,k:e}}var xy=n=>zs.map(t=>({g:t,d:Math.hypot(t.spots[0].x-n.x,t.spots[0].z-n.z)})).filter(t=>t.d<K2).sort((t,e)=>t.d-e.d);function j2(n){let t=xd[n],e=t.fans*nc/Z2,i=e*(1-t.away),s=xy(t);for(let c of Mi)c.game=0;let r=s.flatMap(c=>Di(c.g.e)?[]:c.g.spots).filter(c=>c.rank>=ca(c.g.area,Cn)),o=Math.min(Math.round(r.length*.94),Math.round(i*.5));r.slice(0,o).forEach((c,l)=>c.game=.05+.95*l/o);let a=s.reduce((c,l)=>c+(Di(l.g.e)?0:l.g.spots.length),0);return{v:t,cars:e,here:i,take:o,all:a,before:a-r.length,off:Math.max(0,i-o-(t.site||0))}}function Q2(n,t,e){let i=n.v,s=(_t.trips?.()||Rn).slice(),r=Qu(e==="arrive"?Cn-.6:Cn+2.3)/9,o=e==="arrive"?Im:gy,a=new Float64Array(Bn),c=f=>mt.nodes[mt.zones[f]].map(p=>p/10);for(let f of xy(i)){let p=f.g.spots.filter(m=>m.game).length;if(!p)continue;let x=-1,g=1e9;for(let m=dd;m<Bn;m++){let v=c(m),_=Math.hypot(v[0]-f.g.spots[0].x,v[1]-f.g.spots[0].z);_<g&&(g=_,x=m)}a[x]+=p}i.site&&(a[112]+=Math.min(i.site,n.here));let l=i.lots.reduce((f,p)=>f+p[1],0);i.lots.forEach(([f,p])=>a[f]+=n.off*p/l);let h=new Float64Array(Bn),d=0,u=0;for(let f=0;f<Bn;f++){let p=0;for(let x=0;x<Bn;x++)p+=e==="arrive"?Rn[f*Bn+x]:Rn[x*Bn+f];h[f]=p,f<dd?d+=p:u+=p}for(let f=0;f<Bn;f++){let p=f<dd?.9*h[f]/d:.1*h[f]/u;if(p)for(let x=dd;x<Bn;x++)a[x]&&x!==f&&(s[e==="arrive"?f*Bn+x:x*Bn+f]+=p*a[x]*o/r)}return{od:s,k:r}}var ec=new Map;async function uy(n,t){let e=[n,nc,k.weekend,[...t].join(),_t.planLink?.()].join("|"),i=j2(n);if(ec.has(e))return{...ec.get(e),c:i};let s={};for(let r of["arrive","leave"]){let{od:o,k:a}=Q2(i,n,r),c="base"+a,l=ec.get(c)||await fd(new Map,Rn,a);ec.set(c,l),s[r]={base:l,after:await fd(t,o,a),k:a}}return ec.set(e,s),{...s,c:i}}async function rc(){let n=++hy;if(lt("#plan").classList.add("busy"),await new Promise(r=>setTimeout(r)),!$e)for(let r of Mi)r.game=0;let t=_t.trips?.(),e=k.changes.size||t?await fd(k.changes,t||Rn,1):null,i=$e==="cass"?await uy("fitz",new Map):null,s=$e?await uy($e,k.changes):{};n===hy&&(Lm=e,fn={...s,other:i},lt("#plan").classList.remove("busy"),pd())}_t.recalc=rc;function pd(){wi=vd(k.hour);let n=fn[wi];H_(n?n.base:J2),k.after=n?n.after:Lm,_t.k=n?n.k:1,_t.now=n?[wi==="arrive"?"Normal, 6 PM":"Normal, 9 PM","Cars an hour at this time without a game","Game day"]:null,!k.after&&k.view==="diff"&&(k.view="after"),k.after&&k.want&&(k.view=k.want,k.want=null),cm(k.view==="before"||!k.after?Zn:k.after),F_(),ma()}var no=null,dy=n=>{n==="weekend"!==k.weekend&&(lt("#wk").value=n,lt("#wk").dispatchEvent(new Event("change")))};function Nm(n){n&&!$e&&(no={hour:k.hour,day:k.weekend?"weekend":"weekday",season:k.season,mode:k.mode});let t=$e;if($e=n,fn={},n){t||(dy("weekend"),/winter|fall/.test(k.season)&&yr("summer")),vd(k.hour)===null&&bi(ic.arrive[0]),k.want="diff",Ni("traffic"),n==="cass"&&(Si.add("cassidy"),Ui());let e=xd[n];bn([[e.x+(be?0:60),0,e.z-(n==="cass"?230:0)],be?2100:1500,.82,-.35])}else no&&(yr(no.season),dy(no.day),bi(no.hour),k.changes.size||Ni(no.mode),no=null);ma(),rc(),k.sel?.kind==="lot"&&hi()}var Ji=n=>n>=1e3?Math.round(n/50)*50:n>=95?Math.round(n/10)*10:Math.round(n/5)*5,md=(n,t)=>n>20?Math.round((t/n-1)*100):null,vy=n=>n===null?"":Math.abs(n)<1?"about the same":n>=95&&n<115?"about double":n>=115?`${(n/100+1).toFixed(1)} times normal`:`${Math.abs(n)}% ${n>0?"more":"less"}`;_t.delta=(n,t)=>{let e=Ji(Math.abs(t-n));return e<5?"About the same":`${ie(e)} ${t>n?"more":"fewer"}${md(n,t)===null?"":", "+vy(md(n,t))}`};function gd(n,t){let e=t.k||1,i={},s=(l,h)=>Math.max(0,mt.edges[l].v*.09+(h===n?0:h.ev[l]-n.ev[l]))*(h.cp[l]?1:0)*e;mt.edges.forEach((l,h)=>{if(l.L<20||/Ramp|Rinv|Rd Inv|Cut|Unnamed|295|Crossover|Z.Rd/.test(l.n))return;let d=s(h,n),u=s(h,t),f=u-d,p=i[l.n]??={n:l.n,up:0,dn:0};f>p.up&&Object.assign(p,{up:f,ua:d,ub:u,ui:h}),f<p.dn&&Object.assign(p,{dn:f,da:d,db:u,di:h})});let r=Object.values(i),o=(l,h)=>Math.abs(h)>=25&&Math.abs(h)>=l*.04,a=r.filter(l=>l.up>=-l.dn&&o(l.ua,l.up)).map(l=>({n:l.n,d:l.up,a:l.ua,b:l.ub,i:l.ui})).sort((l,h)=>h.d-l.d),c=r.filter(l=>-l.dn>l.up&&o(l.da,l.dn)).map(l=>({n:l.n,d:l.dn,a:l.da,b:l.db,i:l.di})).sort((l,h)=>l.d-h.d);return{up:a,down:c,secs:tR(n,t),lost:t.lost}}function fy(n){if(n.times)return n.times;let{g:t,r:e}=n,i=e.trees[e.trees.length-1],s=new Float64Array(Bn*Bn).fill(-1);for(let r=0;r<Bn;r++)for(let o=0;o<Bn;o++){if(!Rn[r*Bn+o]||r===o)continue;let a=mt.zones[o],c=0;for(;a!==mt.zones[r];){let l=i[r][a];if(l<0){c=-1;break}c+=e.t[l],a=t.from[l]}s[r*Bn+o]=c}return n.times=s}function tR(n,t){let e=fy(n),i=fy(t),s=0,r=0;for(let o=0;o<e.length;o++)e[o]>=0&&i[o]>=0&&(s+=Rn[o]*(i[o]-e[o]),r+=Rn[o]);return s/r}var _y=n=>{let t=Math.abs(n);return t<60?`${Math.round(t)} seconds`:`${(t/60).toFixed(t<600?1:0)} minutes`};function eR(n,t){if(t)return n.secs>12?["more","More traffic across the peninsula"]:n.up.length?["more","More traffic near the stadium"]:["same","No real change"];let e=n.secs,i=n.up.length,s=n.down.length;return e>3?["more",e>25?"A lot more traffic":"More traffic"]:e<-3?["less","Less traffic"]:!k.changes.size&&(i||s)?i>s?["more","A bit more traffic nearby"]:["less","Some streets get quieter"]:["same",i||s?"About the same overall, but it moves around":"No real change"]}function yy(){let n=fn[wi],t=[],e=h=>h.length>1?h.slice(0,-1).join(", ")+" and "+h[h.length-1]:h[0]||"",i=h=>`<b>${Vt(h.n)}</b>`;if(!k.after)return $e&&wi==="play"?{v:["same","Roads are close to normal"],p:["Most fans are in their seats, so few extra cars are moving.",py()]}:$e?{v:["same","No game traffic right now"],p:["Kickoff is at 7 PM. Cars start arriving around 5:30 and are mostly gone by 10."]}:null;let s=gd(Zn,k.after),r=eR(s,!!n),o=Math.abs(s.secs)<3;n&&t.push(`In ${ic[wi][2]}, about <b>${ie(Ji(fn.c.here*(wi==="arrive"?Im:gy)))} extra cars</b> ${wi==="arrive"?"head for":"leave"} ${Vt(fn.c.v.name)}.`);let a=_t.plans?.().reduce((h,d)=>h+d.trips,0)||0;!n&&Math.abs(a)>=1&&t.push(`New buildings ${a>0?"add":"remove"} about <b>${ie(Math.round(Math.abs(a)))} car trip${Math.round(Math.abs(a))===1?"":"s"}</b> in the busiest hour.`);let c=_t.shift?.cut()||0;!n&&c&&t.push(`About <b>${ie(Ji(c))} short drives</b> become walks, bike rides or bus trips.`),o?n?t.push("Away from the stadium, an ordinary trip takes about as long as usual."):(s.up.length||s.down.length)&&t.push(k.changes.size?"Drivers find other ways around, so the average trip takes about as long as before.":"The average trip takes about as long as before."):t.push(`An ordinary trip takes about ${_y(s.secs)} ${s.secs>0?"longer":"less"}.`),s.up[0]&&t.push(`${i(s.up[0])} gets the busiest bump: about ${ie(Ji(s.up[0].d))} more cars an hour${md(s.up[0].a,s.up[0].b)===null?"":` (${vy(md(s.up[0].a,s.up[0].b))})`}.`),s.down[0]&&!n&&t.push(`${e(s.down.slice(0,2).map(i))} ${s.down.length>1?"get":"gets"} quieter.`),s.lost>1&&t.push(`About ${ie(Ji(s.lost))} trips an hour can't get where they're going by car.`);let l=[...k.changes.keys()].filter(Di).flatMap(h=>Bs.get(h)||[]).reduce((h,d)=>h+d.spots.length,0);return l&&t.push(`About ${ie(Ji(l))} curb parking spaces are lost.`),n&&t.push(py()),{v:r,p:t,c:s}}function py(){let n=fn.c;if(!n)return"";let t=Math.round(n.before/n.all*100),e=Math.round((n.before+n.take)/n.all*100);return`Street parking within a 10-minute walk goes from ${t}% to <b>${e}% full</b>. About ${ie(Ji(n.off))} more cars need a lot or garage.${n.v.near&&n.off>n.v.near*1.05?` That is about ${ie(Ji(n.off-n.v.near))} more than the 1,500 nearby spaces the club has talked about.`:""}`}function nR(){if($e!=="cass"||!fn.other||!fn.arrive)return"";let n=gd(fn.other.arrive.base,fn.other.arrive.after),t=gd(fn.arrive.base,fn.arrive.after),e=(i,s,r)=>`<tr><th scope="row">${i}</th><td>${ie(Ji(r.here*Im))}</td><td>${s.secs<3?"Almost none":"+"+_y(s.secs).replace(" seconds"," sec").replace(" minutes"," min")}</td><td>${Vt(s.up[0]?.n||"None")}</td></tr>`;return`<h3>Hour before kickoff, side by side</h3><table class="vs"><thead><tr><th></th><th>Extra cars</th><th>Added to a trip</th><th>Hit hardest</th></tr></thead><tbody><tr><th scope="row">No game</th><td>0</td><td>None</td><td>None</td></tr>${e("Fitzpatrick, now",n,fn.other.c)}${e("Cassidy Point",t,fn.c)}</tbody></table>`}var my=[["Make State and High two-way","The city endorsed this in October 2024",n=>/^(State St|High St)$/.test(n.n)&&!(n.lf&&n.lb),"two","State and High two-way"],["Close Commercial Street","See where waterfront traffic goes",n=>n.n==="Commercial St","closed","Commercial St closed"],["Close Exchange Street","An Old Port block for walking only",n=>n.n==="Exchange St","closed","Exchange St closed"]];function ma(){let n=lt("#planbody"),t=_t.plans?.()||[],e=_t.shift?.get()||0,i=k.labels.length+t.length+(e?1:0)+($e?1:0);lt("#count").textContent=i||"",lt("#count").hidden=!i;let s=(k.changes.size||t.length||e)&&!Lm||$e&&!fn.arrive,r=!s&&yy(),o=(p,x,g)=>`<div class="seg" role="group">${x.map(([m,v])=>`<button data-${p}="${m}" aria-pressed="${m===g}">${v}</button>`).join("")}</div>`,a=(p,x)=>`<li><button data-street="${p.i}"><span>${Vt(p.n)}</span><i><u class="${p.d>0?"up":"dn"}" style="width:${Math.max(4,Math.abs(p.d)/x*100)}%"></u></i><b>${ie(Ji(Math.abs(p.d)))} ${p.d>0?"more":"fewer"}</b></button></li>`,c=r?.c,l=c?Math.max(1,c.up[0]?.d||0,-(c.down[0]?.d||0)):1,h=`<h3>Hearts of Pine game day</h3>${o("game",[["","No game"],["fitz","Fitzpatrick"],["cass","Cassidy Pt"]],$e||"")}`;n.innerHTML=`
    ${$e?h+o("phase",Object.entries(ic).map(([p,x])=>[p,x[1]]),wi):""}
    ${t.length?`<ul class="chgs">${t.map((p,x)=>`<li><button class="go2" data-plan="${x}">${Vt(p.text)}</button><button data-unplan="${x}" aria-label="Remove ${Vt(p.text)}"><svg viewBox="0 0 20 20"><path d="M5 5l10 10M15 5L5 15"/></svg></button></li>`).join("")}</ul>`:""}
    ${k.labels.length?`<ul class="chgs">${k.labels.map((p,x)=>`<li>${Vt(p.text)}<button data-rm="${x}" aria-label="Remove ${Vt(p.text)}"><svg viewBox="0 0 20 20"><path d="M5 5l10 10M15 5L5 15"/></svg></button></li>`).join("")}</ul>`:""}
    ${s?'<p class="lead" role="status">Rerouting traffic\u2026</p>':""}
    ${r?`<div class="story ${r.v[0]}" role="status"><h3>${r.v[0]==="more"?"\u25B2 ":r.v[0]==="less"?"\u25BC ":""}${r.v[1]}</h3>${r.p.filter(Boolean).map(p=>`<p>${p}</p>`).join("")}</div>`:""}
    ${k.after&&!s?`${o("view",[["before","Normal"],["after",$e?"Game day":"With change"],["diff","Difference"]],k.view)}
      ${c.up.length?`<h3>Busier streets</h3><ul class="bars2">${c.up.slice(0,5).map(p=>a(p,l)).join("")}</ul>`:""}${c.down.length?`<h3>Quieter streets</h3><ul class="bars2">${c.down.slice(0,4).map(p=>a(p,l)).join("")}</ul>`:""}
      ${c.up.length||c.down.length?`<small>Cars an hour on the block that changes most, ${fn[wi]?ic[wi][2]:"at the busiest time of day"}.</small>`:""}`:""}
    ${$e?`${s?"":nR()}<label class="rng">Fans who come by car <b>${Math.round(nc*100)}%</b><input type="range" id="share" min="20" max="95" step="5" value="${Math.round(nc*100)}"></label>
      <p class="note">${$e==="fitz"?"A sold-out game as things are today, with 6,240 fans.":"A full house of 10,000 at the proposed stadium. On days without a game, a stadium adds almost no cars."} ${xd[$e].where} Nobody has published how many fans drive, so that slider is a guess. Backups at lights and crowds crossing streets aren't modeled, so real delays could be longer.</p>`:`${h}${k.labels.length?"":'<p class="lead">Compare a normal night with a game today, or at the proposed stadium.</p>'}`}
    ${k.labels.length?"":`<h3>New buildings</h3><p class="lead">Click any lot, then \u201CPut a building here\u201D.</p><h3>Short drives</h3><label class="rng">Drives under a mile that switch to walking, biking or the bus <b id="v-shift">${e}%</b><input type="range" id="shift" min="0" max="50" step="5" value="${e}"></label><p class="lead">About ${Math.round((_t.shift?.share||0)*100)}% of busiest-hour drives in this model are that short.</p><h3>Street changes</h3><p class="lead">Pick one, or click any street.</p><ul class="pre">${my.map((p,x)=>`<li><button data-pre="${x}"><strong>${p[0]}</strong><span>${p[1]}</span></button></li>`).join("")}</ul>`}
    ${k.after?`<p class="note"><strong>An estimate, not a forecast.</strong> It assumes ${e?"everyone else still drives":"people still make the same trips by car"} and take${e?"s":""} the quickest way.${t.length?" For new buildings, some people walk, bike or take the bus, at Census commuting rates.":""}</p>`:""}`;let d=(p,x)=>n.querySelectorAll(p).forEach(g=>g.onclick=()=>x(g));d("[data-pre]",p=>{let x=my[p.dataset.pre];k.want="diff",td(mt.edges.flatMap((g,m)=>x[2](g)?[m]:[]),x[3],x[4]),Ni("traffic")});let u=lt("#shift");u&&(u.oninput=()=>{lt("#v-shift").textContent=u.value+"%"},u.onchange=()=>{k.want="diff",_t.shift.set(+u.value)}),d("[data-plan]",p=>t[p.dataset.plan].open()),d("[data-unplan]",p=>t[p.dataset.unplan].remove()),d("[data-rm]",p=>{let x=k.labels[p.dataset.rm];k.undo=(k.undo||[]).concat([[new Map(k.changes),k.labels.slice()]]),x.ids.forEach(g=>k.changes.delete(g)),k.labels=k.labels.filter(g=>g!==x),k.want=k.view==="diff"?"diff":null,rc()}),d("[data-view]",p=>{k.view=p.dataset.view,k.mode!=="traffic"&&Ni("traffic"),pd()}),d("[data-game]",p=>Nm(p.dataset.game||null)),d("[data-phase]",p=>{k.want="diff",bi(ic[p.dataset.phase][0]),vd(k.hour)===wi&&pd()}),d("[data-street]",p=>{let x=+p.dataset.street,g=mt.edges[x].P,m=g[g.length>>1];Fn({kind:"street",e:x}),bn([[m[0],0,m[1]],700,.9,Te.getAzimuthalAngle()])});let f=lt("#share");f&&(f.oninput=()=>f.previousElementSibling.textContent=f.value+"%",f.onchange=()=>{nc=f.value/100,k.want=k.view==="diff"?"diff":null,rc()}),iR(c)}_t.panel=ma;var sc=[];function iR(n){let t=lt("#tags");if(sc=n&&k.view==="diff"&&k.mode==="traffic"?[...n.up.slice(0,4),...n.down.slice(0,3)]:[],$e&&k.mode==="traffic"){let i=xd[$e];sc.unshift({here:[i.x,i.z],n:i.name})}t.innerHTML=sc.map(i=>i.here?`<span class="here"><b>${Vt(i.n)}</b>Kickoff 7 PM</span>`:`<span class="${i.d>0?"up":"dn"}"><b>${i.d>0?"\u25B2":"\u25BC"} ${ie(Ji(Math.abs(i.d)))} ${i.d>0?"more":"fewer"}</b>${Vt(i.n)}</span>`).join("")}function sR(){let n=lt("#tags");if(n.hidden=!sc.length||k.mode!=="traffic",n.hidden)return;let t=[];sc.forEach((e,i)=>{let s=mt.edges[e.i],r=s?s.P.length>>1:0,o=n.children[i];e.here?Sr.set(e.here[0],fe.h(...e.here)+16,e.here[1]):Sr.set(s.P[r][0],s.y[r]+4,s.P[r][1]),Sr.project(se);let a=(Sr.x+1)/2*innerWidth,c=(1-Sr.y)/2*innerHeight,l=Sr.z<1&&Math.abs(Sr.x)<1&&Math.abs(Sr.y)<1&&!t.some(h=>Math.abs(h[0]-a)<118&&Math.abs(h[1]-c)<44);o.style.visibility=l?"":"hidden",l&&(t.push([a,c]),o.style.transform=`translate(${a.toFixed(1)}px,${c.toFixed(1)}px) translate(-50%,-100%)`)})}_t.gameParking=(n,t)=>$e&&n.game>0&&(t>=Cn-1.5&&t<Cn+1.95?(t-Cn+1.5)/1.4>n.game:t>=Cn+1.95&&t<Cn+2.8&&(t-Cn-1.95)/.8<n.game);_t.game=()=>$e;_t.setGame=Nm;function by(){$e&&vd(k.hour)!==wi&&!lt("#plan").classList.contains("busy")&&fn.arrive&&((k.view==="after"||!k.after)&&(k.want="diff"),pd()),sR()}lt("#wk").addEventListener("change",()=>{$e&&fn.arrive&&rc()});document.querySelectorAll("[data-mode]").forEach(n=>n.addEventListener("click",()=>k.after&&ma()));var io={compare:gd,simulate:fd,setGame:Nm,story:yy,get game(){return $e},get sims(){return fn}};var Fm={};ao(Fm,{fillLots:()=>_d,lotParking:()=>Om,lotsFrame:()=>Um,spaces:()=>wr});var Ty=await Hs("lots.json");await ra;var oR=["#83888a","#b3a994","#8e9292","#b9b09c","#7f8587"].map(qt),aR=[.3,.28,.24,.22,.26],lR=qt("#e6e4dc"),cR=qt("#dcb548"),hR=[.1,.08,.07,.07,.08,.12,.22,.42,.64,.76,.8,.81,.8,.8,.78,.74,.66,.54,.44,.38,.31,.24,.18,.13],uR=[.88,.9,.9,.9,.9,.87,.78,.62,.5,.45,.43,.43,.44,.44,.46,.52,.6,.7,.76,.8,.83,.85,.87,.88],dR=(n,t)=>{let e=Math.floor(t)%24;return n[e]+(n[(e+1)%24]-n[e])*(t-Math.floor(t))},wr=[],km=new an,Ay=new Ue,Dm=new Ue,ga=260,ac=new Map,fR=new ae,My=new Fe,pR=new z,mR=new z(1,1,1),gR=new z(0,1,0);for(let[n,t]of Ty.ground){let e=[];for(let i=0;i<t.length;i+=2)e.push([t[i]/10,t[i+1]/10]);Zr(Ay,e,aR[n],oR[n],fe,be?18:9)}for(let[n,t,e,i,s,r,o,a,c]of Ty.rows){let l=t/10,h=e/10,d=[i/100,s/100],u=r/10*Math.PI/180,f=[Math.cos(u),Math.sin(u)],p=a/10,x=n===2?cR:lR;if(n){for(let v=0;v<=o;v++){let _=[l+d[0]*v,h+d[1]*v];ds(Dm,[_,[_[0]+f[0]*p,_[1]+f[1]*p]],.12,.36,x,fe)}c===1&&ds(Dm,[[l+f[0]*p,h+f[1]*p],[l+d[0]*o+f[0]*p,h+d[1]*o+f[1]*p]],.12,.36,x,fe)}let g=um(l+d[0]*o/2+f[0]*p/2,h+d[1]*o/2+f[1]*p/2),m=g>=0&&/home|apartment|resid|condo|family/i.test(Fl(Wt[g][3]).name);for(let v=0;v<o;v++){let _=wr.length,y=la(_+4e3),M=l+d[0]*(v+.5)+f[0]*(p/2+(y-.5)*.5),S=h+d[1]*(v+.5)+f[1]*(p/2+(y-.5)*.5),b=fe.h(M,S)+.3,w=la(_+9e3)<.2?Math.PI:0,P=Math.atan2(fe.h(M+f[0]*2,S+f[1]*2)-fe.h(M-f[0]*2,S-f[1]*2),4)*(w?-1:1);My.setFromAxisAngle(gR,-u+w+(y-.5)*.05).multiply(new Fe().setFromAxisAngle(new z(0,0,1),P));let A={x:M,z:S,p:g,home:m,painted:!!n,rank:la(_+77),m:fR.compose(pR.set(M,b,S),My,mR).toArray(),car:Us.paint()},L=`${Math.floor(M/ga)},${Math.floor(S/ga)}`;wr.push(A),(ac.get(L)||ac.set(L,{x:(Math.floor(M/ga)+.5)*ga,z:(Math.floor(S/ga)+.5)*ga,all:[]}).get(L)).all.push(A)}}var Ry=(n,t)=>{let e=new de(n.build(),t);return e.receiveShadow=!0,km.add(e),e},oc=new _e({vertexColors:!0,roughness:.95}),xR=new _e({color:"#b2b8b8",roughness:.95});ta(oc,.6);var Sy=Ry(Ay,oc),vR=Ry(Dm,new _e({vertexColors:!0,roughness:.9,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}));for(let n of ac.values())n.meshes=ha.map((t,e)=>{let i=n.all.filter(r=>r.car.body===e),s=new Wn(t,rd,i.length);return s.all=i,s.body=e,s.count=0,s.frustumCulled=!1,s.receiveShadow=!0,s.castShadow=!be,s.setColorAt(0,new Rt),i.length&&km.add(s),s}).filter(t=>t.all.length);Ye.add(km);var _R=n=>dR(n.home?uR:hR,k.hour)*(k.weekend&&!n.home?.72:1),wy="",Ey=null;function _d(){for(let n of ac.values())for(let t of n.meshes){let e=0;for(let i of t.all)i.rank<_R(i)&&!_t.covered?.(i.x,i.z)&&(t.instanceMatrix.array.set(i.m,e*16),i.car.toArray(t.instanceColor.array,e*3),e++);t.count=e,t.instanceMatrix.needsUpdate=t.instanceColor.needsUpdate=!0}}function Um(n,t){let e=`${Math.round(k.hour*8)},${k.weekend}`;e!==wy&&(wy=e,_d()),Ey!==k.mode&&(Ey=k.mode,Sy.material=k.mode==="model"?oc:xR);let i=/model|traffic|parking/.test(k.mode);Sy.visible=i,vR.visible=i&&n<1500;let s=i&&n<3600,r=be?900:2600;for(let o of ac.values()){let a=Math.hypot(o.x-t.x,t.y-fe.h(o.x,o.z),o.z-t.z),c=s&&a<r+n*.4+400,l=a<id?ha:sd;for(let h of o.meshes)h.visible=c&&h.count>0,h.geometry=l[h.body]}oc.emissive.set("#e2c4a0"),oc.emissiveIntensity=Ze.night.value*.03}function Om(n){let t=wr.filter(i=>i.p===n);if(!t.length)return"";let e=t.some(i=>i.painted);return ue("Parking spaces off the street",`About ${ie(t.length)}`,"o",e?"Counted from lines in the 2022 aerial photo":"A guess from the size of the lot. No painted lines show in the photo")}var yR=["east","southeast","south","southwest","west","northwest","north","northeast"],yd=(n,t)=>yR[Math.round(Math.atan2(t,n)/Math.PI*4+8)%8],Bm=n=>{let t=n.P,e=t[0],i=t[t.length-1];return[i[0]-e[0],i[1]-e[1]]},bd=3,Cy=n=>mt.edges.flatMap((t,e)=>t.n===mt.edges[n].n?[e]:[]);function bR(n,t,e){let i=1/0,s=n.L/2;for(let r=0;r<n.P.length-1;r++){let[o,a]=n.P[r],[c,l]=n.P[r+1],h=c-o,d=l-a,u=h*h+d*d||1,f=Math.min(1,Math.max(0,((t-o)*h+(e-a)*d)/u)),p=(o+h*f-t)**2+(a+d*f-e)**2;p<i&&(i=p,s=n.S[r]+Math.sqrt(u)*f)}return s}var lc=(n,t)=>`${n} lane${n>1?"s":""} ${t}`;function MR(n,t,e){let i=mt.edges[n],s=k.whole?Cy(n):[n],r=Bm(i),[o,a]=[yd(...r),yd(-r[0],-r[1])];k.undo=(k.undo||[]).concat([[new Map(k.changes),k.labels.slice()]]).slice(-20);for(let u of s){let f=Bm(mt.edges[u]),p=f[0]*r[0]+f[1]*r[1]>=0===t,x=vi(mt.edges[u],k.changes.get(u)),g=vi(mt.edges[u]),m=p?x.f&&Math.min(bd,Math.max(1,x.f+e)):x.f,v=p?x.b:x.b&&Math.min(bd,Math.max(1,x.b+e));m===x.f&&v===x.b||(m===g.f&&v===g.b?k.changes.delete(u):k.changes.set(u,`L${m},${v}`))}let c=vi(i,k.changes.get(n)),l=t?c.f:c.b,h=t?o:a,d=k.whole&&s.length>1?`${i.n}: ${lc(l,h)} along the street`:`${i.n}: ${c.b?c.f?c.f===c.b?`${lc(c.f,"each way")}`:`${c.f} ${o}, ${c.b} ${a}`:lc(c.b,a):lc(c.f,o)}${s.length===1&&Cy(n).length>1?" (one block)":""}`;k.labels=k.labels.filter(u=>!u.ids.some(f=>s.includes(f))),s.some(u=>k.changes.has(u))&&k.labels.push({ids:s.filter(u=>k.changes.has(u)),text:d}),_t.recalc?.()}function Py(n){let t=n.e,e=mt.edges[t],i=document.querySelector("#info section"),s=De;if(!i||!s?.sim)return;let r=vi(e,k.changes.get(t)),o=Bm(e),a=[[!0,yd(...o),r.f],[!1,yd(-o[0],-o[1]),r.b]].filter(_=>_[2]>0);if(!a.length)return;let c=Math.max(e.lf+e.lb,Math.min(2*bd,Math.floor(e.w/3.2))),l=(_,y,M,S,b)=>`<button data-live="${_}" aria-pressed="${!!M}"${b?` aria-label="${b}"`:""}${S?" disabled":""}>${y}</button>`,h=a.map(([_,y,M])=>`<span>${lc(M,y)}</span>`+l(`${_?"f":"b"}-`,"\u2212",!1,M<=1,`One fewer lane heading ${y}`)+l(`${_?"f":"b"}+`,"+",!1,M>=bd||r.f+r.b>=c,`One more lane heading ${y}`)).join(""),d=a.map(([_,y])=>{let M=s.blocked(t,_),S=s.canBlock(t,_);return l(`x${_?"f":"b"}`,`${M?S?"Close another lane":"Lane closed":"Close a lane"} heading ${y}`,M,!S)}).join(""),u=a.some(([_])=>s.blocked(t,_)),f=a.some(([_])=>s.canBlock(t,_))||u,p=s.live.limits.get(t),x=e.sp,g=[...new Set([x-10,x-5,x,x+5,x+10].filter(_=>_>=10&&_<=70))];i.insertAdjacentHTML("afterend",`<div id="live"><section><h3>Lanes</h3><div class="opts" style="grid-template-columns:minmax(0,1fr) 52px 52px;align-items:center">${h}</div></section>
<section><h3>Crash or roadwork</h3><div class="opts" style="grid-template-columns:1fr">${d}</div>${u?'<button class="link" data-live="clear">Clear the cones</button>':""}<small style="margin-top:6px">${f?"Only cars already driving react. Their routes stay the same.":"Cones need a block with two lanes one way. Use Closed instead."}</small></section>
<section><h3>Speed limit <span>Posted ${x} mph</span></h3><div class="opts" style="grid-template-columns:repeat(${g.length},1fr)">${g.map(_=>l(`s${_}`,`${_}`,(p||x)===_,!1,`${_} mph`)).join("")}</div></section></div>`);let m=document.getElementById("live"),v=n.x==null?null:bR(e,n.x,n.z);m.querySelectorAll("[data-live]").forEach(_=>_.onclick=()=>{let y=_.dataset.live;if(y==="clear")s.clearBlocks(t);else if(y[0]==="x")s.blockLane(t,y[1]==="f",v);else if(y[0]==="s")s.setLimit(t,+y.slice(1)===x?null:+y.slice(1));else{MR(t,y[0]==="f",y[1]==="+"?1:-1);return}hi()})}var Pd={};ao(Pd,{MIL:()=>Er,card:()=>eg,gripFrame:()=>tg,keep:()=>ig,look:()=>rg,open:()=>Cd,plans:()=>Ke,put:()=>sg,read:()=>ng,trips:()=>$y});var zm=["car","walk","bus","bike"];function Iy(n,t,e){let i={car:1,walk:Math.exp(e.walk[0]-e.walk[1]*n),bus:t?Math.exp(e.bus):0,bike:Math.exp(e.bike[0]-e.bike[1]*n)},s=i.car+i.walk+i.bus+i.bike;return{car:i.car/s,walk:i.walk/s,bus:i.bus/s,bike:i.bike/s}}function Ly(n,t,e,i,s,r,o){let a=n[o],c=(g,m)=>i.some(v=>Math.hypot(v[0]-g,v[1]-m)<n.stop),l=c(s,r),h=a.to.reduce((g,m)=>g+m,0),d={car:0,walk:0,bus:0,bike:0},u=new Float64Array(t.length),f=0,p=(g,m)=>{for(let v of zm)d[v]+=g*m[v];return g*m.car};n.near??=t.map(g=>c(g[0],g[1])),a.to.forEach((g,m)=>{g&&m>=e&&(u[m]=p(a.inside*g/h,Iy(Math.max(.2,Math.hypot(t[m][0]-s,t[m][1]-r)*n.detour/1e3),l&&n.near[m],n.fit)))});let x=a.far.reduce((g,m)=>g+m[2],0);for(let[g,m,v]of a.far)f+=p((1-a.inside)*v/x,Iy(g,l&&!!m,n.fit));return{...d,inside:u,far:f}}var ui={apts:{name:"Apartments",use:"21 PLUS FAMILY",like:/^(5 TO 10|11 TO 20|21 PLUS) FAMILY$/,story:3.1,homes:!0},condos:{name:"Condos",use:"CONDOMINIUMS",like:/^CONDO/,story:3.2,homes:!0},mixed:{name:"Homes over shops",use:"MULTI-USE COMMERCIAL",like:/^MULTI-USE/,story:3.3,homes:!0,shop:!0},office:{name:"Offices",use:"OFFICE BUSINESS",like:/^OFFICE/,story:3.8},shops:{name:"Shops",use:"RETAIL SERVICES",like:/^RETAIL/,story:4.2}},Hm={home:[.39,.61],office:[1.44,.17],shops:[6.59,.5]},cc=n=>Math.abs(n.reduce((t,e,i)=>{let s=n[(i+1)%n.length];return t+e[0]*s[1]-s[0]*e[1]},0))/2,va=({x:n,z:t,w:e,d:i,turn:s})=>{let r=Math.cos(s),o=Math.sin(s);return[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,c])=>[n+a*e/2*r-c*i/2*o,t+a*e/2*o+c*i/2*r])};function xa(n,t){let e=va(t),i=s=>n.some(r=>Un(r,s[0],s[1]));return e.every((s,r)=>{let o=e[(r+1)%4],a=Math.ceil(Math.hypot(o[0]-s[0],o[1]-s[1])/2)+1;for(let c=0;c<=a;c++)if(!i([t.x+(s[0]+(o[0]-s[0])*c/a-t.x)*.985,t.z+(s[1]+(o[1]-s[1])*c/a-t.z)*.985]))return!1;return!0})}function Ny(n){if(!n.length)return null;let t=n.reduce((h,d)=>cc(d)>cc(h)?d:h),e=t.map((h,d)=>{let u=t[(d+1)%t.length];return[Math.hypot(u[0]-h[0],u[1]-h[1]),Math.atan2(u[1]-h[1],u[0]-h[0])]}).sort((h,d)=>d[0]-h[0]).slice(0,3),i=n.flat().map(h=>h[0]),s=n.flat().map(h=>h[1]),r=Math.min(...i),o=Math.max(...i),a=Math.min(...s),c=Math.max(...s),l=null;for(let[,h]of e)for(let d=1;d<10;d++)for(let u=1;u<10;u++){let f={x:r+(o-r)*d/10,z:a+(c-a)*u/10,w:3,d:3,turn:h};if(xa(n,f)){for(let p=8;p>=.5;p/=2)for(let x=!0;x;){x=!1;for(let[g,m]of[["w",1],["w",-1],["d",1],["d",-1]]){let v=Md(f,g,m,p);v[g]<=90&&xa(n,v)&&(Object.assign(f,v),x=!0)}}(!l||f.w*f.d>l.w*l.d)&&(l=f)}}return l&&{...l,w:Math.max(3,l.w-2),d:Math.max(3,l.d-2)}}function Md(n,t,e,i){let s=n.turn+(t==="d"?Math.PI/2:0);return{...n,[t]:n[t]+i,x:n.x+Math.cos(s)*e*i/2,z:n.z+Math.sin(s)*e*i/2}}var Sd=n=>n.floors*ui[n.use].story+(ui[n.use].shop?1.1:0)+.6,so=(n,t,e)=>[[n,Hm.home],[t,Hm.office],[e,Hm.shops]].reduce((i,[s,[r,o]])=>[i[0]+s*r*o,i[1]+s*r*(1-o)],[0,0]),wR=11,Gs=(n,t,e)=>Math.min(e,Math.max(t,n)),Dy=(n,t)=>[t,n.use,n.floors,n.set?n.homes:"",n.spaces,n.cars,...[n.x,n.z,n.w,n.d].map(e=>Math.round(e*10)),Math.round(n.turn*1e3)].join("~");function ky(n){let t=n.split("~"),e=t.slice(2).map(Number);if(t.length!==wR||!Object.hasOwn(ui,t[1])||e.some(s=>!Number.isFinite(s)))return null;let i={id:t[0],use:t[1],floors:Gs(Math.round(e[0]),1,25),spaces:Gs(Math.round(e[2]),0,300),cars:Gs(e[3],0,2),x:e[4]/10,z:e[5]/10,w:Gs(e[6]/10,3,120),d:Gs(e[7]/10,3,120),turn:e[8]/1e3};return t[3]!==""&&(i.set=!0,i.homes=Gs(Math.round(e[1]),1,2e3)),i}var Gm=3.2808,dc=10.764,Er=12.58,ER=400,qm=12,TR=2,AR=n=>Wt[n][2]||Wt[n][13]||"lot "+Wt[n][1],zy=n=>Wt[n][1].replace(/\s+/g,"_"),RR=n=>n>=1e3?Math.round(n/50)*50:n>=100?Math.round(n/10)*10:Math.round(n),Vm=n=>`${Math.round(n*100)}%`,CR=n=>`${100-["walk","bus","bike"].reduce((t,e)=>t+Math.round(n[e]*100),0)}%`,ro=n=>n>=1e6?`$${(n/1e6).toFixed(n<1e7?1:0)} million`:`$${ie(Math.round(n/1e3)*1e3)}`,Ke=[],Ma=n=>Wt[n].twins??=Wt.flatMap((t,e)=>t[15]===Wt[n][15]&&t.box.every((i,s)=>Math.abs(i-Wt[n].box[s])<.3)?[e]:[]),Ym=n=>Ke.find(t=>Ma(t.p).includes(n)),Td=n=>n.w*n.d*n.floors*dc,Hy=(n,t)=>Math.max(1,n.floors||Math.round(n.h/3.3)),Wm={};function Gy(n){if(Wm[n])return Wm[n];let t=new Map,e=new Set,i=[],s=[];for(let o of Le.list)o.p>=0&&t.set(o.p,(t.get(o.p)||0)+cc(o.ring)*dc*Hy(o));Wt.forEach((o,a)=>{let c=o.box.join();if(!ui[n].like.test(o[3])||e.has(c)||!o[9])return;e.add(c);let l=Ma(a).reduce((h,d)=>h+(t.get(d)||0),0);l<400||(i.push(o[9]/l),o.homes>3&&s.push(l/o.homes))});let r=(o,a)=>o.sort((c,l)=>c-l)[Math.floor(o.length*a)];return Wm[n]={lo:r(i,.25),hi:r(i,.75),n:i.length,size:r(s,.5)||1050}}var Zm=n=>ui[n.use].homes?Math.max(1,Math.floor(n.w*n.d*(n.floors-(ui[n.use].shop?1:0))*dc/Gy("apts").size)):0,Sa=n=>ui[n.use].homes&&n.floors>(ui[n.use].shop?1:0)?n.homes??Zm(n):0,Km=n=>n.use==="shops"?Td(n)/1e3:ui[n.use].shop?n.w*n.d*dc/1e3:0,Jm=n=>n.use==="office"?Td(n)/1e3:0,Vy=(n,t)=>{let e=va(n);return t.some(i=>Un(e,i[0],i[1]))||e.some(i=>Un(t,i[0],i[1]))||Un(t,n.x,n.z)},PR=n=>Le.list.filter(t=>Ma(n.p).includes(t.p)&&Vy(n,t.ring));function IR(n){let t=Le.list.filter(a=>Ma(n.p).includes(a.p)),e=PR(n),i=a=>a.reduce((c,l)=>c+cc(l.ring)*Hy(l),0),s=Wt[n.p],r=t.length?i(e)/i(t):0,o=i(e)*dc/1e3;return{n:e.length,share:r,homes:Math.round((s.homes||s[5]||0)*r),office:/^OFFICE/.test(s[3])?o:0,shops:/^RETAIL|^MULTI-USE COM/.test(s[3])?o/(s[5]?3:1):0}}var[Wy,LR]=await Promise.all(["travel.json","transit.json"].map(Hs)),hc=mt.zones.map(n=>[mt.nodes[n][0]/10,mt.nodes[n][1]/10]),NR=LR.stops.map(n=>{let t=mt.edges[n.e],e=1;for(;e<t.S.length-1&&t.S[e]<n.d;)e++;let i=(n.d-t.S[e-1])/(t.S[e]-t.S[e-1]||1),s=t.P[e-1],r=t.P[e];return[s[0]+(r[0]-s[0])*i,s[1]+(r[1]-s[1])*i]}),wd=(n,t)=>Ly(Wy,hc,mt.gates,NR,n.x,n.z,t);function DR(n,t){let e=(r,o)=>[r[0]-o[0],r[1]-o[1]],i=e(so(Sa(n),0,0),so(t.homes,0,0)),s=e(so(0,Jm(n),Km(n)),so(0,t.office,t.shops));return[["homes",...i,wd(n,"homes")],["jobs",...s,wd(n,"jobs")]]}function kR(n){let t=so(Sa(n),0,0),e=so(0,Jm(n),Km(n)),i=t[0]+t[1],s=e[0]+e[1],r=wd(n,"homes"),o=wd(n,"jobs");return Object.fromEntries(zm.map(a=>[a,(r[a]*i+o[a]*s)/(i+s||1)]))}function fc(n){let t=IR(n),e=DR(n,t),i=e.reduce((g,[,m,v,_])=>g+(m+v)*_.car,0),s=Wt[n.p],r=Gy(n.use),o=va(n),a=wr.filter(g=>Un(o,g.x,g.z)).length,c=Sa(n)*n.cars,l=(Jm(n)+Km(n))*TR,h=c>=l?21:12,d=Math.max(0,(h===21?c:l)-n.spaces),u=s[8]||0,f=(s[9]||0)*(1-t.share),p=u+(s[9]||0),x=Td(n);return{g:t,parts:e,trips:i,mix:kR(n),lost:a,night:c,day:l,when:h,over:d,now:p,lo:u+f+x*r.lo,hi:u+f+x*r.hi,tax:(s.net||0)*Er/1e3,v:r,acres:s[15]/43560}}function jm(n,t){let e=zs.filter(c=>!Di(c.e)).map(c=>({g:c,d:Math.hypot(c.spots[0].x-n.x,c.spots[0].z-n.z)})).filter(c=>c.d<ER).sort((c,l)=>c.d-l.d),i=e.flatMap(c=>c.g.spots),s=c=>c.rank<ca(c.g.area,t.when)||c.plan&&c.plan.b!==n&&c.plan.when===t.when,r=i.filter(s).length,o=i.filter(c=>!s(c)),a=Math.min(o.length,Math.round(t.over));return{all:i.length,before:r,take:a,free:o,none:Math.round(t.over)-a}}var UR=n=>{let t=mt.gates,e=1e9;for(let i=mt.gates;i<mt.zones.length;i++){let s=mt.nodes[mt.zones[i]],r=Math.hypot(s[0]/10-n.x,s[1]/10-n.z);r<e&&(e=r,t=i)}return t},Ei=0,OR=1.609,Qm=[];for(let n=mt.gates;n<mt.zones.length;n++)for(let t=mt.gates;t<mt.zones.length;t++)n!==t&&Math.hypot(hc[n][0]-hc[t][0],hc[n][1]-hc[t][1])*Wy.detour/1e3<OR&&Qm.push(n*mt.zones.length+t);var Uy=Qm.reduce((n,t)=>n+Rn[t],0);_t.shift={get:()=>Ei,set:n=>{Ei=Gs(Math.round(n)||0,0,50),Rd(),_t.recalc?.()},cut:()=>Uy*Ei/100,share:Uy/Rn.reduce((n,t)=>n+t,0)};function $y(){if(!Ke.length&&!Ei)return null;let n=mt.zones.length,t=Rn.slice(),e=new Float64Array(n),i=new Float64Array(n);for(let r=0;r<n;r++)for(let o=0;o<n;o++){let a=Rn[r*n+o];i[r]+=a,e[o]+=a}if(Ei)for(let r of Qm)t[r]*=1-Ei/100;let s=[0,0];for(let r=0;r<mt.gates;r++)s=[s[0]+i[r],s[1]+e[r]];for(let r of Ke){let o=UR(r);for(let[,a,c,l]of fc(r).parts)for(let h=0;h<n;h++){if(h===o)continue;let d=h<mt.gates;t[h*n+o]=Math.max(0,t[h*n+o]+a*(d?l.far*i[h]/s[0]:l.inside[h])),t[o*n+h]=Math.max(0,t[o*n+h]+c*(d?l.far*e[h]/s[1]:l.inside[h]))}}return t}_t.trips=$y;_t.plans=()=>Ke.map(n=>({text:`${FR(n)}, ${AR(n.p)}`,trips:fc(n).trips,remove:()=>Yy(n),open:()=>Fn({kind:"lot",p:n.p,b:-1},!0)}));var FR=n=>`${n.floors}-floor ${ui[n.use].name.toLowerCase()}`;function Ad(){for(let n of zs)for(let t of n.spots)t.plan=null;for(let n of Ke){let t=fc(n),e=jm(n,t);e.free.slice(0,e.take).forEach(i=>i.plan={b:n,when:t.when})}}_t.newParking=(n,t)=>n.plan&&(n.plan.when===21?t>=18||t<8:t>=9&&t<17);var uc=new an,BR=Cu(Ze),zR=new Io({color:"#c21583",toneMapped:!1});Ye.add(uc);function Tr(){for(let n of uc.children)n.geometry.dispose();uc.clear();for(let n of Ke){let t=va(n),e=Math.min(...t.map(c=>fe.h(...c))),i=t.reduce((c,l)=>c+fe.h(...l),0)/4,s=i+Sd(n),r=new de(pv(t,e-.8,i,s,n.floors,{use:ui[n.use].use,h:Sd(n)},n.p,mt),BR);r.castShadow=r.receiveShadow=!0,n.low=e,n.top=s,n.ring=t,uc.add(r);let o=[];t.forEach((c,l)=>{let h=t[(l+1)%4];o.push(c[0],s+.15,c[1],h[0],s+.15,h[1],c[0],e,c[1],c[0],s+.15,c[1],c[0],fe.h(...c)+.5,c[1],h[0],fe.h(...h)+.5,h[1])});let a=new Je;a.setAttribute("position",new he(o,3)),uc.add(new Ja(a,zR))}Ui()}_t.built={hides:n=>Ke.some(t=>Ma(t.p).includes(n.p)&&Vy(t,n.ring)),any:()=>Ke.length>0,covers:(n,t)=>Ke.some(e=>Un(e.ring||va(e),n,t))};_t.hit=(n,t,e)=>{let i=Ke.find(s=>s.ring&&t<s.top&&Un(s.ring,n,e));return i?{kind:"lot",p:i.p,b:-1}:null};var ya=document.createElement("div");ya.id="grips";ya.hidden=!0;lt("#names").after(ya);var Xy=[["move","Move the building"],["w","Right side",1],["w","Left side",-1],["d","Back side",1],["d","Front side",-1],["turn","Turn the building"]],Xe=null,Oy=new As,Fy=new Ln,$m=new z,oo=new z,HR=(n,[t,,e])=>{let i=Math.cos(n.turn),s=Math.sin(n.turn);return t==="w"?[n.x+i*e*n.w/2,n.z+s*e*n.w/2]:t==="d"?[n.x-s*e*n.d/2,n.z+i*e*n.d/2]:t==="turn"?[n.x+i*n.w/2-s*n.d/2,n.z+s*n.w/2+i*n.d/2]:[n.x,n.z]},_a=n=>n.w<3||n.d<3||n.w>120||n.d>120||!xa(Wt[n.p].R,n)?!1:(Object.assign(Xe,{x:n.x,z:n.z,w:n.w,d:n.d,turn:n.turn}),Xe.set||(Xe.homes=void 0),Tr(),Ed(),!0),GR=(n,t,e)=>_a(n==="turn"?{...Xe,turn:Xe.turn+e*.05}:Md(Xe,n,t,e));Xy.forEach(n=>{let t=ya.appendChild(document.createElement("button"));t.className=n[0],t.setAttribute("aria-label",`${n[1]}. Drag, or use the arrow keys.`),t.onpointerdown=e=>{e.preventDefault(),t.setPointerCapture(e.pointerId),t.focus();let i={...Xe},s=By(e);s&&(t.onpointermove=r=>{let o=By(r);if(!o)return;let a=o[0]-s[0],c=o[1]-s[1],l=i.turn+(n[0]==="d"?Math.PI/2:0);n[0]==="move"?_a({...i,x:i.x+a,z:i.z+c}):n[0]==="turn"?_a({...i,turn:i.turn+Math.atan2(o[1]-i.z,o[0]-i.x)-Math.atan2(s[1]-i.z,s[0]-i.x)}):_a(Md(i,n[0],n[2],(a*Math.cos(l)+c*Math.sin(l))*n[2]))},t.onpointerup=t.onpointercancel=()=>{t.onpointermove=t.onpointerup=t.onpointercancel=null,ba()})},t.onkeydown=e=>{let i={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key];if(i){if(e.preventDefault(),e.stopPropagation(),n[0]==="move"){let s=Te.getAzimuthalAngle(),r=Math.cos(s),o=Math.sin(s);_a({...Xe,x:Xe.x+i[0]*r+i[1]*o,z:Xe.z-i[0]*o+i[1]*r})}else GR(n[0],n[2],i[0]-i[1]);clearTimeout(t.wait),t.wait=setTimeout(ba,500)}}});function By(n){return Oy.setFromCamera(new Dt(n.clientX/innerWidth*2-1,1-n.clientY/innerHeight*2),se),Fy.set(oo.set(0,1,0),-(Xe.top??fe.h(Xe.x,Xe.z))),Oy.ray.intersectPlane(Fy,$m)?[$m.x,$m.z]:null}function tg(){let n=Xe&&k.sel?.kind==="lot"&&Ym(k.sel.p)===Xe;ya.hidden=!n,n&&Xy.forEach((t,e)=>{let[i,s]=HR(Xe,t);oo.set(i,Xe.top+.3,s).project(se);let r=ya.children[e],o=oo.z<1&&Math.abs(oo.x)<1&&Math.abs(oo.y)<1;r.style.visibility=o?"":"hidden",o&&(r.style.transform=`translate(${((oo.x+1)/2*innerWidth).toFixed(1)}px,${((1-oo.y)/2*innerHeight).toFixed(1)}px) translate(-50%,-50%)`)})}function qy(n){if(!be)return;let t=Te.getAzimuthalAngle();bn([[n.x+Math.sin(t)*45,0,n.z+Math.cos(t)*45],300,.8,t])}function ba(){Ad(),Rd(),_t.changed?.(),Ed(),_t.recalc?.()}function VR(n){if(Ke.length>=qm)return;let t=Ny(Wt[n].R);if(!t)return lt("#nofit").hidden=!1;Xe={p:n,use:"apts",floors:4,spaces:0,cars:1,...t},Ke.push(Xe),Tr(),ba(),hi(),be||Mr("plan"),qy(Xe),k.want="diff"}function Yy(n){Ke.splice(Ke.indexOf(n),1),Xe===n&&(Xe=null),Tr(),ba(),k.sel?.kind==="lot"&&hi()}function eg(n){let t=Ym(n.p);if(Xe=t||null,!t){let s=Wt[n.p].R.length&&Ke.length<qm;lt("#info header").insertAdjacentHTML("afterend",`<section class="new"><button class="add" id="newb" ${s?"":"disabled"}>Put a building here</button><p class="note" id="nofit" hidden>This lot is too narrow for a building.</p></section>`),lt("#newb").onclick=()=>VR(n.p);return}let e=(s,r,o,a,c,l)=>`<label class="rng">${r} <b id="v-${s}"></b><input type="range" id="b-${s}" min="${o}" max="${a}" step="${c}" value="${l}"></label>`,i=ui[t.use].homes;lt("#info header").insertAdjacentHTML("afterend",`<section class="new"><h3>Your building<span>A what-if, not a real proposal</span></h3>
    <label class="pickuse">What it's for<select id="b-use">${Object.entries(ui).map(([s,r])=>`<option value="${s}" ${s===t.use?"selected":""}>${r.name}</option>`).join("")}</select></label>
    ${e("floors","Floors",1,25,1,t.floors)}${i?e("homes","Homes",1,Math.max(2,Zm(t)*2),1,Sa(t)):""}${e("spaces","Parking spaces built",0,300,1,t.spaces)}${i?e("cars","Cars per home",0,2,.1,t.cars):""}
    <p class="lead">Drag the dots on the map to move, stretch or turn it.</p><dl id="b-out"></dl>
    <div class="two"><button class="add" id="b-link">Copy link</button><button class="link" id="b-rm">Remove</button></div><p class="note" id="b-said" role="status"></p></section>`),lt("#b-use").onchange=s=>{t.use=s.target.value,t.homes=void 0,t.set=!1,Tr(),ba(),hi()};for(let s of["floors","homes","spaces","cars"]){let r=lt("#b-"+s);r&&(r.oninput=()=>{t[s]=+r.value,s==="homes"&&(t.set=!0),s==="floors"&&(t.set||(t.homes=void 0),Tr()),Ed()},r.onchange=ba)}lt("#b-rm").onclick=()=>Yy(t),lt("#b-link").onclick=async()=>{Rd();try{await navigator.clipboard.writeText(location.href),lt("#b-said").textContent="Link copied. Anyone who opens it sees your buildings."}catch{lt("#b-said").textContent="Copy the address at the top of your browser. It holds your buildings."}},Ed()}function Ed(){let n=Xe,t=lt("#b-out");if(!n||!t)return;let e=fc(n),i=jm(n,e),s=(f,p)=>{let x=lt("#v-"+f);x&&(x.textContent=p)},r=Sa(n),o=lt("#b-homes");o&&(o.max=Math.max(2,Zm(n)*2,r),o.value=r),s("floors",`${n.floors}, about ${Math.round(Sd(n)*Gm)} ft`),s("homes",r),s("spaces",n.spaces),s("cars",n.cars.toFixed(1));let a=Wt[n.p],c=Math.round(e.trips),l=e.lo*Er/1e3,h=e.hi*Er/1e3,d=f=>i.all?Math.round(f/i.all*100):0,u=f=>ro(f/e.acres);t.innerHTML=ue("Floor space",`${ie(RR(Td(n)))} sq ft`,"o",`${Math.round(n.w*Gm)} by ${Math.round(n.d*Gm)} ft`)+(e.g.n?ue("Replaces",`${e.g.n} building${e.g.n>1?"s":""}${e.g.homes?`, ${e.g.homes} home${e.g.homes>1?"s":""}`:""}`,"o"):"")+ue("Car trips, busiest hour",`${c>0?"+":""}${ie(c)}`,"o","National averages, cut to the share of people who would drive from here.")+ue("How people travel",`${CR(e.mix)} drive`,"o",`${Vm(e.mix.walk)} walk, ${Vm(e.mix.bus)} take the bus, ${Vm(e.mix.bike)} bike. From distances to real homes and jobs, matched to how Greater Portland commutes.`)+ue("Cars needing a space",`${ie(Math.round(Math.max(e.night,e.day)))} ${e.when===21?"at night":"at midday"}`,"g",`${n.spaces?`${ie(n.spaces)} fit on site. `:""}${e.over>=1?`${ie(i.take)} would park on the street.${i.none>0?` ${ie(i.none)} would find no space within a 5-minute walk.`:""}`:"All of them fit on site."}${e.lost?` It removes about ${ie(e.lost)} parking spaces.`:""}`)+(i.all?ue("Street parking nearby",`${d(i.before)}% \u2192 ${d(i.before+i.take)}% full`,"o",`${ie(i.all)} spaces within a 5-minute walk, at ${e.when===21?"9 PM":"noon"}`):ue("Street parking nearby","None mapped","",""))+(a[8]+a[9]?ue("Property value",`${ro(e.lo)} to ${ro(e.hi)}`,"g",`${ro(e.now)} today. The range is the middle half of ${ie(e.v.n)} similar lots on the peninsula. New buildings are often worth more.`)+ue("Property tax a year",`${ro(l)} to ${ro(h)}`,"g",`${e.tax?`About ${ro(e.tax)} today`:"No tax today"}, at $${Er} per $1,000. Leaves out any tax breaks.`)+ue("Value per acre",`${u(e.lo)} to ${u(e.hi)}`,"g",`${u(e.now)} today`):ue("Property value","",""))}var Xm=()=>[Ke.length&&"b="+Ke.map(n=>encodeURIComponent(Dy(n,zy(n.p)))).join("!"),Ei&&"s="+Ei].filter(Boolean).join("&");function Rd(){location.hash==="#shot"||k.story||history.replaceState(null,"",Xm()?"#"+Xm():location.pathname+location.search)}_t.planLink=Xm;_t.saveLink=Rd;_t.planAt=n=>n>=0?Ym(n):null;function ng(n){let t=/[#&]b=([^&]*)/.exec(n)?.[1];if(!t)return[];let e=new Map(Wt.map((s,r)=>[zy(r),r])),i=[];for(let s of t.split("!").slice(0,qm)){let r;try{r=ky(decodeURIComponent(s))}catch{continue}let o=r&&e.get(r.id);o!=null&&(delete r.id,r.p=o,xa(Wt[o].R,r)||(r.w-=.4,r.d-=.4),xa(Wt[o].R,r)&&!i.some(a=>Ma(a.p).includes(o))&&i.push(r))}return i}var ig=()=>({list:Ke.map(n=>({...n})),shift:Ei});function sg(n){Ke.splice(0,Ke.length,...n.list.map(t=>({...t}))),Ei=n.shift,Xe=null,Tr(),Ad(),_t.changed?.()}var rg=()=>{let n=Ke[0],t=fc(n);return{...t,homes:Sa(n),curb:jm(n,t)}},Zy=n=>Gs(Number(/[#&]s=(\d{1,2})(?:&|$)/.exec(n)?.[1])||0,0,50);function Cd(){let n=ng(location.hash);if(Ei=Zy(location.hash),!n.length){Ei&&(k.want="diff",_t.recalc?.());return}Ke.splice(0,Ke.length,...n),Tr(),Ad(),_t.changed?.(),_t.recalc?.(),be||Mr("plan"),k.want="diff",Fn({kind:"lot",p:n[0].p,b:-1},!0),qy(n[0])}addEventListener("hashchange",()=>{Ke.length=0,Xe=null,Ei=0;let n=ng(location.hash);(n.length||Zy(location.hash))&&Cd(),n.length||(Tr(),Ad(),_t.changed?.(),_t.recalc?.(),k.sel?.kind==="lot"&&hi())});var kd={};ao(kd,{card:()=>lg,enter:()=>Aa,free:()=>Ea,leave:()=>Ra,open:()=>Dd,read:()=>ag,spotFor:()=>Ta,where:()=>QR});var WR=1.65,$R=.42,XR=5.5,qR=1.5,YR=90,re={x:0,z:0,y:0,yaw:0,pitch:0},ps=new Set,Ky=se.fov,Jy=(n,t)=>D_(n,t).some(e=>!_t.built?.hides(Le.list[e])&&Un(Le.list[e].ring,n,t))||!!_t.built?.covers(n,t);function jy(n,t,e){let i=fe.h(n,t),s=ed(n,t,4);if(s<0)return i;let r=mt.edges[s],o=i,a=1e9;for(let c=1;c<r.P.length;c++){let l=r.P[c-1],h=r.P[c],d=h[0]-l[0],u=h[1]-l[1],f=Math.max(0,Math.min(1,((n-l[0])*d+(t-l[1])*u)/(d*d+u*u||1))),p=Math.hypot(n-l[0]-d*f,t-l[1]-u*f);p<a&&(a=p,o=r.y[c-1]+(r.y[c]-r.y[c-1])*f)}return e!==void 0&&Math.abs(o-e)>3&&Math.abs(i-e)<Math.abs(o-e)?i:Math.max(o,i)}var ZR=(n,t)=>fe.h(n,t)<.4&&ed(n,t,3)<0,Ea=(n,t)=>![[0,0],[.6,0],[-.6,0],[0,.6],[0,-.6]].some(([e,i])=>Jy(n+e,t+i))&&!ZR(n,t),KR=/295|Ramp|Rinv|Rd Inv|Connector/i,JR=Array.from({length:Yn.trees.length/4},(n,t)=>({x:Yn.trees[t*4]/10,z:Yn.trees[t*4+1]/10}));function Ta(n,t,e){let i=Math.max(16,e*.75+9),s=[...Mi,...wr,...JR].filter(a=>Math.hypot(a.x-n,a.z-t)<200),r=null,o=1e9;for(let a of mt.edges)if(!KR.test(a.n))for(let c=1;c<a.P.length;c++){let l=a.P[c-1],h=a.P[c],d=Math.hypot(h[0]-l[0],h[1]-l[1]);if(!(!d||Math.hypot(l[0]-n,l[1]-t)>130+d))for(let u=0;u<=d;u+=6)for(let f of[-1,1]){let p=f*(a.w/2+2.2),x=l[0]+(h[0]-l[0])*u/d-(h[1]-l[1])/d*p,g=l[1]+(h[1]-l[1])*u/d+(h[0]-l[0])/d*p,m=Math.hypot(x-n,g-t),v=Math.abs(m-i)+(m<i*.6?40:0);if(!(v>=o||!Ea(x,g)||s.some(_=>Math.hypot(_.x-x,_.z-g)<3.1))){for(let _=2;_<m-e*.5;_+=2)if(Jy(x+(n-x)*_/m,g+(t-g)*_/m)){v+=60;break}v<o&&(o=v,r={x,z:g,yaw:Math.atan2(x-n,g-t),pitch:.1})}}}return r}var jR=n=>{let t=mt.edges[n.e],e=n.x===void 0?t.P[t.P.length>>1]:[n.x,n.z],i=Ta(e[0],e[1],0);if(!i)return null;let s=t.P[0],r=t.P.at(-1);return{...i,yaw:Math.atan2(s[0]-r[0],s[1]-r[1]),pitch:.04}};function Aa(n){return n?(Object.assign(re,n),re.y=jy(re.x,re.z),k.foot||(Ky=se.fov),k.foot=!0,Te.enabled=!1,Fn(null),Ni("model"),document.body.classList.add("foot"),Vs.hidden=!1,og.textContent="",Qy(),lt("#f-on").focus({preventScroll:!0}),!0):!1}function Ra(){k.foot&&(k.foot=!1,ps.clear(),Te.enabled=!0,se.fov=Ky,Vs.hidden=!0,document.body.classList.remove("foot"),_t.saveLink?.(),bn([[re.x-Math.sin(re.yaw)*20,0,re.z-Math.cos(re.yaw)*20],260,.95,re.yaw]))}function Qy(){se.fov=innerWidth<innerHeight?72:56,se.rotation.order="YXZ",oa()}_t.foot=n=>{let t=(ps.has("on")?1:0)-(ps.has("back")?1:0),e=(ps.has("left")?1:0)-(ps.has("right")?1:0);if(re.yaw+=e*qR*n,t){let s=t*XR*n,r=-Math.sin(re.yaw)*s,o=-Math.cos(re.yaw)*s;Ea(re.x+r,re.z+o)?(re.x+=r,re.z+=o):Ea(re.x+r,re.z)?re.x+=r:Ea(re.x,re.z+o)&&(re.z+=o)}let i=jy(re.x,re.z,re.y);return re.y+=(i-re.y)*Math.min(1,n*8),(t||e)&&oa(),se.position.set(re.x,re.y+$R+WR,re.z),se.rotation.set(re.pitch,re.yaw,0,"YXZ"),Te.target.set(re.x-Math.sin(re.yaw)*45,re.y,re.z-Math.cos(re.yaw)*45),YR};var QR=()=>({...re}),Vs=document.createElement("section");Vs.id="foot";Vs.className="panel";Vs.hidden=!0;Vs.setAttribute("aria-label","Walk around");var Id=n=>`<svg viewBox="0 0 20 20"><path d="${n}"/></svg>`;Vs.innerHTML=`<button id="f-left" data-go="left" aria-label="Turn left">${Id("M12 4l-6 6 6 6")}</button><button id="f-on" data-go="on" aria-label="Walk forward">${Id("M4 12l6-6 6 6")}</button><button id="f-back" data-go="back" aria-label="Walk back">${Id("M4 8l6 6 6-6")}</button><button id="f-right" data-go="right" aria-label="Turn right">${Id("M8 4l6 6-6 6")}</button><p>${be?"Hold a button to walk. Drag to look.":"Arrow keys walk. Drag to look."}<span role="status" id="f-said"></span></p><button class="link" id="f-link">Copy link</button><button class="add" id="f-out">Leave</button>`;document.body.append(Vs);var og=lt("#f-said");Vs.querySelectorAll("[data-go]").forEach(n=>{n.onpointerdown=t=>{t.preventDefault(),n.setPointerCapture(t.pointerId),ps.add(n.dataset.go)},n.onpointerup=n.onpointercancel=n.onlostpointercapture=()=>ps.delete(n.dataset.go),n.oncontextmenu=t=>t.preventDefault()});lt("#f-out").onclick=Ra;var t3=()=>"v="+[re.x*10,re.z*10,re.yaw*1e3,re.pitch*1e3].map(Math.round).join("~");lt("#f-link").onclick=async()=>{let n=_t.planLink?.();history.replaceState(null,"","#"+[n,t3()].filter(Boolean).join("&"));try{await navigator.clipboard.writeText(location.href),og.textContent=" Link copied."}catch{og.textContent=" Copy the address at the top of your browser."}};function ag(n){let t=/[#&]v=([-\d]+)~([-\d]+)~([-\d]+)~([-\d]+)(?:&|$)/.exec(n);if(!t)return null;let[e,i,s,r]=t.slice(1).map(Number);if(![e,i,s,r].every(Number.isFinite))return null;let o={x:e/10,z:i/10,yaw:s/1e3,pitch:Math.max(-1,Math.min(1.2,r/1e3))};return Math.abs(o.x)<6e3&&Math.abs(o.z)<6e3&&Ea(o.x,o.z)?o:null}var Ld={ArrowUp:"on",KeyW:"on",ArrowDown:"back",KeyS:"back",ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right"};addEventListener("keydown",n=>{if(!(!k.foot||n.metaKey||n.ctrlKey||n.altKey)){if(n.key==="Escape")return n.stopPropagation(),Ra();Ld[n.code]&&!/INPUT|SELECT|TEXTAREA/.test(n.target.tagName)&&(n.preventDefault(),ps.add(Ld[n.code]))}},!0);addEventListener("keyup",n=>{Ld[n.code]&&ps.delete(Ld[n.code])});addEventListener("blur",()=>ps.clear());addEventListener("resize",()=>{k.foot&&Qy()});var wa=null,Nd=lt("#c");Nd.addEventListener("pointerdown",n=>{k.foot&&(wa=[n.clientX,n.clientY],Nd.setPointerCapture(n.pointerId))});Nd.addEventListener("pointermove",n=>{!k.foot||!wa||(re.yaw+=(n.clientX-wa[0])*.0035,re.pitch=Math.max(-1,Math.min(1.2,re.pitch+(n.clientY-wa[1])*.003)),wa=[n.clientX,n.clientY],oa())});for(let n of["pointerup","pointercancel"])Nd.addEventListener(n,()=>{wa=null});function lg(n){let t=_t.planAt?.(n.p),e=n.kind==="lot"&&Wt[n.p].box,i=!t&&n.b>=0&&Le.list[n.b],s=i&&i.box;lt("#info header").insertAdjacentHTML("afterend",'<section class="stand"><button class="link" id="stand">See it from the sidewalk</button></section>'),lt("#stand").onclick=()=>Aa(n.kind==="street"?jR(n):t?Ta(t.x,t.z,Math.max(t.w,t.d)):(r=>Ta((r[0]+r[2])/2,(r[1]+r[3])/2,Math.max(r[2]-r[0],r[3]-r[1])))(s||e))}function Dd(){let n=ag(location.hash);n&&Aa(n)}addEventListener("hashchange",()=>{ag(location.hash)&&Dd()});var vg={};ao(vg,{STORIES:()=>Bd,leave:()=>Fd,menu:()=>o1,open:()=>zd,read:()=>xg,start:()=>gg,where:()=>r3});var s1=n=>mt.edges.flatMap((t,e)=>t.n===n?[e]:[]),t1=n=>ie(Math.round(Math.max(...s1(n).map(t=>mt.edges[t].v))/100)*100),e1=()=>({changes:["State St","High St"].flatMap(s1).filter(n=>!(mt.edges[n].lf&&mt.edges[n].lb)).map(n=>[n,"two"]),label:"State and High two-way"}),ug=Wt.findIndex(n=>n[1].replace(/\s+/g,"_")==="025_D009001"),cg=n=>({p:ug,use:"apts",floors:n,spaces:0,cars:1,x:235.9,z:-356.4,w:35.3,d:22,turn:.79}),Ud=n=>n>=1e6?`$${(n/1e6).toFixed(1)} million`:`$${ie(Math.round(n/1e3)*1e3)}`,Ca=(n=0,t)=>io.story()?.p.slice(n,t).join(" ")||"",n1=[[-60,0,480],be?1700:1250,.72,-.6],i1=[[-300,0,350],be?3600:2500,.82,-.4],Od=[[236,0,-340],be?330:300,.92,-.5],e3={x:-332.6,z:289.6,yaw:-2.769,pitch:.04},hg={x:662.3,z:15.4,yaw:.876,pitch:.06},Bd=[{id:"state",name:"Make State and High two-way",about:"A change the city has endorsed",steps:[{title:"Two one-way streets",view:n1,mode:"traffic",hour:17,text:()=>`State and High each run one way through the peninsula. Their busiest blocks carry about <b>${t1("State St")}</b> and <b>${t1("High St")}</b> cars a day, from state counts and estimates.`},{title:"From the sidewalk",spot:e3,hour:17,text:()=>"This is State Street at 5 PM. Every lane goes the same way. Drag to look around."},{title:"Now make them two-way",...e1(),view:n1,mode:"traffic",hour:17,text:()=>`The city endorsed this in October 2024. ${Ca(0,2)} Pink streets get busier and teal streets get quieter.`},{title:"Your turn",...e1(),view:i1,mode:"traffic",hour:17,text:()=>"This is an estimate, not a forecast. It assumes people make the same trips and pick the quickest way. After this story, click any street to change it yourself."}]},{id:"game",name:"Hearts of Pine game night",about:"Today\u2019s stadium and the proposed one",steps:[{title:"A normal summer evening",view:i1,mode:"traffic",hour:18.4,season:"summer",weekend:!0,text:()=>"Saturday, about half past six. No game tonight. Green streets are flowing freely."},{title:"Fans arrive",game:"fitz",view:[[-900,0,100],be?2100:1500,.82,-.35],mode:"traffic",hour:18.4,season:"summer",weekend:!0,text:()=>`A 7 PM game at Fitzpatrick Stadium. ${Ca(0,1)} ${Ca(-1)}`},{title:"What if it moved?",game:"cass",view:[[-1100,0,1500],be?2300:1700,.8,-.35],mode:"traffic",hour:18.4,season:"summer",weekend:!0,text:()=>`The same night at the stadium proposed for Cassidy Point. ${Ca(0,1)} ${Ca(-1)}`},{title:"Everyone leaves at once",game:"cass",view:[[-1100,0,1500],be?2300:1700,.8,-.35],mode:"traffic",hour:21.3,season:"summer",weekend:!0,text:()=>`${Ca(0,1)} How many fans drive is a guess. After this story, you can change it under \u201CTry a change\u201D.`}]},{id:"homes",name:"A parking lot becomes homes",about:"A made-up building in Bayside",steps:[{title:"A parking lot today",view:Od,hour:14,text:()=>`This lot on Chestnut Street is assessed at <b>${Ud(Wt[ug][8]+Wt[ug][9])}</b> (city records, April 2025).`},{title:"Six floors of apartments",plan:6,view:Od,hour:14,text:n=>`Say someone built this. It\u2019s our example, not a real proposal. It would hold about <b>${ie(n.homes)} homes</b> and add about <b>${ie(Math.round(n.trips))} car trips</b> in the busiest hour. About ${Math.round(n.mix.walk*100)}% of the people going to and from it would walk.`},{title:"Where would they park?",plan:6,view:Od,mode:"parking",hour:21,text:n=>`At one car per home, a rough guess, <b>${ie(Math.round(n.over))} cars</b> would look for street parking at night. Nearby streets would go from ${Math.round(n.curb.before/n.curb.all*100)}% to <b>${Math.round((n.curb.before+n.curb.take)/n.curb.all*100)}% full</b>.`},{title:"What the city gets",plan:6,view:Od,hour:14,text:n=>`Property tax here could go from about ${Ud(n.tax)} a year to somewhere between <b>${Ud(n.lo*Er/1e3)}</b> and <b>${Ud(n.hi*Er/1e3)}</b>. That range is a rough guess from similar buildings.`},{title:"How big would it feel?",plan:6,stand:!0,hour:14,text:()=>"Here it is from the sidewalk. Drag to look up. After this story, click any lot to build your own."}]},{id:"exchange",name:"A day on Exchange Street",about:"One Old Port block, from the sidewalk",steps:[{title:"Summer, noon",spot:hg,hour:12,season:"summer",text:()=>`Exchange Street runs downhill through the Old Port. ${be?"Drag to look around.":"Drag to look, and use the arrow keys to walk."}`},{title:"Fall, late afternoon",spot:hg,hour:16.6,season:"fall",text:()=>"The same spot in fall. Low sun, long shadows."},{title:"Winter, after dark",spot:hg,hour:18,season:"winter",text:()=>"And in winter, at 6 PM. The people and cars are simulated. The streets and building shapes come from public records."}]}],on=document.createElement("section");on.id="tour";on.className="panel";on.hidden=!0;on.setAttribute("aria-label","Guided stories");document.body.append(on);var si=null,mg=0,dg=null,fg=0,r1='<svg viewBox="0 0 20 20"><path d="M5 5l10 10M15 5L5 15"/></svg>',n3=n=>{if(k.weekend!==n){let t=lt("#wk");t.value=n?"weekend":"weekday",t.dispatchEvent(new Event("change"))}},i3=()=>`#t=${si.id}~${mg+1}`;function o1(){on.hidden=!1,on.innerHTML=`<header><h2>Take a tour</h2><button class="x" aria-label="Close">${r1}</button></header><div class="pre">${Bd.map(n=>`<button data-story="${n.id}"><strong>${Vt(n.name)}</strong><span>${Vt(n.about)}</span></button>`).join("")}</div>`,on.querySelector(".x").onclick=()=>{on.hidden=!0,lt("#tourb").focus()},on.querySelectorAll("[data-story]").forEach(n=>{n.onclick=()=>gg(n.dataset.story,0)}),on.querySelector("[data-story]").focus({preventScroll:!0})}function gg(n,t=0){let e=Bd.find(i=>i.id===n);if(!e)return!1;if(!si){let i=se.position.clone().sub(Te.target),s=i.length();dg={changes:new Map(k.changes),labels:k.labels.slice(),undo:(k.undo||[]).slice(),built:ig(),shown:new Set(Si),game:io.game,hour:k.hour,season:k.season,weekend:k.weekend,mode:k.mode,play:k.play,view:k.foot?null:[Te.target.toArray(),s,Math.acos(i.y/s),Math.atan2(i.x,i.z)]}}return k.foot&&Ra(),si=e,k.story=!0,k.play&&lt("#play").click(),document.body.classList.add("story"),Fn(null),pg(Math.max(0,Math.min(e.steps.length-1,t)))}var s3=([n,t,e,i])=>be?[[n[0]+t*.2*Math.sin(i),0,n[2]+t*.2*Math.cos(i)],t,e,i]:[n,t,e,i];async function a1(n){k.foot&&Ra(),k.changes=new Map(n.changes||[]),k.labels=n.labels||(n.changes?[{ids:n.changes.map(t=>t[0]),text:n.label}]:[]),sg(n.built||{list:n.plan?[cg(n.plan)]:[],shift:0}),(io.game||null)!==(n.game||null)&&io.setGame(n.game||null),n3(!!n.weekend),k.season!==(n.season||"fall")&&yr(n.season||"fall"),bi(n.hour),Ni(n.mode||"model"),n.view&&bn(si?s3(n.view):n.view),n.spot&&Aa(n.spot),n.stand&&Aa(Ta(cg(1).x,cg(1).z,36)),k.want="diff",await _t.recalc()}async function pg(n){mg=n;let t=++fg,e=si.steps[n];history.replaceState(null,"",i3());let i=n===si.steps.length-1;return on.hidden=!1,on.innerHTML=`<header><div><p>${Vt(si.name)}, ${n+1} of ${si.steps.length}</p><h2 tabindex="-1">${Vt(e.title)}</h2></div><button class="x" aria-label="Leave the story">${r1}</button></header><p class="say" aria-live="polite">Working it out\u2026</p><footer><button class="link" data-link>Copy link</button><span role="status"></span><button class="back" ${n?"":"disabled"}>Back</button><button class="add">${i?"Finish":"Next"}</button></footer>`,on.querySelector(".x").onclick=Fd,on.querySelector(".back").onclick=()=>pg(n-1),on.querySelector(".add").onclick=()=>i?Fd():pg(n+1),on.querySelector("[data-link]").onclick=async()=>{let s=on.querySelector("[role=status]");try{await navigator.clipboard.writeText(location.href),s.textContent="Copied"}catch{s.textContent="Copy the address above"}},on.querySelector("h2").focus({preventScroll:!0}),await a1(e),t!==fg||!si?!1:(on.querySelector(".say").innerHTML=e.text(e.plan?rg():null),!0)}async function Fd(){if(!si)return;let n=dg;fg++,si=dg=null,on.hidden=!0,document.body.classList.remove("story"),await a1({...n,changes:[...n.changes],hour:n.hour}),k.story=!1,Si.clear(),n.shown.forEach(t=>Si.add(t)),Ui(),k.undo=n.undo,_t.saveLink?.(),_t.changed?.(),n.view&&bn(n.view),n.play&&lt("#play").click()}var r3=()=>si&&[si.id,mg];function xg(n){let t=/[#&]t=([a-z]+)~(\d)(?:&|$)/.exec(n);return t&&Bd.some(e=>e.id===t[1])?[t[1],t[2]-1]:null}function zd(){let n=xg(location.hash);n&&gg(...n)}addEventListener("hashchange",()=>{xg(location.hash)&&zd()});addEventListener("keydown",n=>{n.key==="Escape"&&(si||!on.hidden)&&(n.stopPropagation(),si?Fd():on.hidden=!0)},!0);lt("#top").insertAdjacentHTML("beforeend",'<button class="link" id="tourb">Take a tour</button>');lt("#tourb").onclick=o1;_t.card=n=>{n?.kind==="lot"&&n.p>=0&&(wm(n),Am(n),lt("#info dl")?.insertAdjacentHTML("beforeend",Om(n.p)),eg(n)),n?.kind==="street"&&lt("#info section:last-child").insertAdjacentHTML("beforebegin",`<section>${na("Street parking","Signs from the city, the rest estimated")}<dl id="parkhere">${Jl(n.e)}</dl></section>`),n?.kind==="street"&&Py(n),(n?.kind==="street"||n?.kind==="lot"&&n.p>=0)&&lg(n),fa&&Ui()};_t.legend=n=>n==="heights"?Sm():vm();_t.changed=()=>{Kl(),Yl()};_t.frame=(n,t)=>{by(),gm(n,t),Rm(),tg(),Um(t,se.position)};_t.ghosts=()=>_d();lt("#info").addEventListener("change",n=>{n.target.id==="whole"&&(lt("#parkhere").innerHTML=Jl(k.sel.e))});Kl();pa();ma();Cd();Dd();zd();Object.assign(window.twin,{build:Pd,foot:kd,stories:vg,lots:Fm,parking:_m,planning:Pm,games:io});
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
