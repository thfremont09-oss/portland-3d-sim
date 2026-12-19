var l_=Object.defineProperty;var Vh=(i,t)=>{for(var e in t)l_(i,e,{get:t[e],enumerable:!0})};var ii={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},pi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},cp=0,bu=1,hp=2;var Js=1,up=2,kr=3,Es=0,Fn=1,Ti=2,js=0,Br=1,Mu=2,Su=3,wu=4,dp=5;var Qs=100,fp=101,pp=102,mp=103,gp=104,_p=200,xp=201,yp=202,vp=203,Eu=204,Tu=205,bp=206,Mp=207,Sp=208,wp=209,Ep=210,Tp=211,Ap=212,Rp=213,Cp=214,Ml=0,Sl=1,wl=2,Rr=3,El=4,Tl=5,Al=6,Rl=7,Au=0,Pp=1,Ip=2,Ai=0,Ru=1,Cu=2,Pu=3,Iu=4,Lu=5,Du=6,na=7;var Nu=300,tr=301,zr=302,jl=303,Ql=304,Cl=1e3,Si=1001,Pl=1002,mn=1003,Lp=1004;var ia=1005;var Un=1006,tc=1007;var Ki=1008;var zn=1009,Uu=1010,Ou=1011,Hr=1012,ec=1013,mi=1014,si=1015,gi=1016,nc=1017,ic=1018,er=1020,Fu=35902,ku=35899,Bu=1021,zu=1022,_i=1023,Xi=1026,Ji=1027,sc=1028,rc=1029,Ts=1030,oc=1031;var ac=1033,sa=33776,ra=33777,oa=33778,aa=33779,lc=35840,cc=35841,hc=35842,uc=35843,dc=36196,fc=37492,pc=37496,mc=37488,gc=37489,la=37490,_c=37491,xc=37808,yc=37809,vc=37810,bc=37811,Mc=37812,Sc=37813,wc=37814,Ec=37815,Tc=37816,Ac=37817,Rc=37818,Cc=37819,Pc=37820,Ic=37821,Lc=36492,Dc=36494,Nc=36495,Uc=36283,Oc=36284,ca=36285,Fc=36286;var Po=2300,Il=2301,vl=2302,hu=2303,uu=2400,du=2401,fu=2402;var Dp=3200;var kc=0,Np=1,ji="",xn="srgb",Io="srgb-linear",Lo="linear",ve="srgb";var bl=7680;var Up=519,Op=512,Fp=513,kp=514,Hu=515,Bp=516,zp=517,Gu=518,Vu=519,Hp=35044;var Wu="300 es",ti=2e3,Cr=2001;function c_(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function h_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Do(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Gp(){let i=Do("canvas");return i.style.display="block",i}var Lf={},Pr=null;function Xu(...i){let t="THREE."+i.shift();Pr?Pr("log",t,...i):console.log(t,...i)}function Vp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Wt(...i){i=Vp(i);let t="THREE."+i.shift();if(Pr)Pr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Xt(...i){i=Vp(i);let t="THREE."+i.shift();if(Pr)Pr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ao(...i){let t=i.join(" ");t in Lf||(Lf[t]=!0,Wt(...i))}function Wp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Xp={[Ml]:Ml,[wl]:Al,[El]:El,[Rr]:Tl,[Sl]:Sl,[Al]:wl,[Rl]:Rl,[Tl]:Rr},fi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Df=1234567,Ro=Math.PI/180,Ir=180/Math.PI;function Gr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Sn[i&255]+Sn[i>>8&255]+Sn[i>>16&255]+Sn[i>>24&255]+"-"+Sn[t&255]+Sn[t>>8&255]+"-"+Sn[t>>16&15|64]+Sn[t>>24&255]+"-"+Sn[e&63|128]+Sn[e>>8&255]+"-"+Sn[e>>16&255]+Sn[e>>24&255]+Sn[n&255]+Sn[n>>8&255]+Sn[n>>16&255]+Sn[n>>24&255]).toLowerCase()}function se(i,t,e){return Math.max(t,Math.min(e,i))}function $u(i,t){return(i%t+t)%t}function u_(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function d_(i,t,e){return i!==t?(e-i)/(t-i):0}function Co(i,t,e){return(1-e)*i+e*t}function f_(i,t,e,n){return Co(i,t,1-Math.exp(-e*n))}function p_(i,t=1){return t-Math.abs($u(i,t*2)-t)}function m_(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function g_(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function __(i,t){return i+Math.floor(Math.random()*(t-i+1))}function x_(i,t){return i+Math.random()*(t-i)}function y_(i){return i*(.5-Math.random())}function v_(i){i!==void 0&&(Df=i);let t=Df+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function b_(i){return i*Ro}function M_(i){return i*Ir}function S_(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function w_(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function qu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function E_(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),d=r((t-n)/2),u=o((t-n)/2),f=r((n-t)/2),m=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*d,c*u,a*l);break;case"YZY":i.set(c*u,a*h,c*d,a*l);break;case"ZXZ":i.set(c*d,c*u,a*h,a*l);break;case"XZX":i.set(a*h,c*m,c*f,a*l);break;case"YXY":i.set(c*f,a*h,c*m,a*l);break;case"ZYZ":i.set(c*m,c*f,a*h,a*l);break;default:Wt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Yu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function $p(i,t){if(t.constructor===Float32Array)return i;let e=Yu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function qp(i,t){if(t.constructor===Float32Array)return i;let e=Yu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Qi={DEG2RAD:Ro,RAD2DEG:Ir,generateUUID:Gr,clamp:se,euclideanModulo:$u,mapLinear:u_,inverseLerp:d_,lerp:Co,damp:f_,pingpong:p_,smoothstep:m_,smootherstep:g_,randInt:__,randFloat:x_,randFloatSpread:y_,seededRandom:v_,degToRad:b_,radToDeg:M_,isPowerOfTwo:S_,ceilPowerOfTwo:w_,floorPowerOfTwo:qu,setQuaternionFromProperEuler:E_,normalize:qp,denormalize:$p},Ot=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Le=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3],u=r[o+0],f=r[o+1],m=r[o+2],_=r[o+3];if(d!==_||c!==u||l!==f||h!==m){let g=c*u+l*f+h*m+d*_;g<0&&(u=-u,f=-f,m=-m,_=-_,g=-g);let p=1-a;if(g<.9995){let x=Math.acos(g),y=Math.sin(x);p=Math.sin(p*x)/y,a=Math.sin(a*x)/y,c=c*p+u*a,l=l*p+f*a,h=h*p+m*a,d=d*p+_*a}else{c=c*p+u*a,l=l*p+f*a,h=h*p+m*a,d=d*p+_*a;let x=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=x,l*=x,h*=x,d*=x}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[o],u=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+h*d+c*f-l*u,t[e+1]=c*m+h*u+l*d-a*f,t[e+2]=l*m+h*f+a*u-c*d,t[e+3]=h*m-a*d-c*u-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),d=a(r/2),u=c(n/2),f=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=u*h*d+l*f*m,this._y=l*f*d-u*h*m,this._z=l*h*m+u*f*d,this._w=l*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+l*f*m,this._y=l*f*d-u*h*m,this._z=l*h*m-u*f*d,this._w=l*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-l*f*m,this._y=l*f*d+u*h*m,this._z=l*h*m+u*f*d,this._w=l*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-l*f*m,this._y=l*f*d+u*h*m,this._z=l*h*m-u*f*d,this._w=l*h*d+u*f*m;break;case"YZX":this._x=u*h*d+l*f*m,this._y=l*f*d+u*h*m,this._z=l*h*m-u*f*d,this._w=l*h*d-u*f*m;break;case"XZY":this._x=u*h*d-l*f*m,this._y=l*f*d-u*h*m,this._z=l*h*m+u*f*d,this._w=l*h*d+u*f*m;break;default:Wt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Nf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Nf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+c*l+o*d-a*h,this.y=n+c*h+a*l-r*d,this.z=s+c*d+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Wh.copy(this).projectOnVector(t),this.sub(Wh)}reflect(t){return this.sub(Wh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Wh=new F,Nf=new Le,Yt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],f=n[5],m=n[8],_=s[0],g=s[3],p=s[6],x=s[1],y=s[4],v=s[7],M=s[2],S=s[5],b=s[8];return r[0]=o*_+a*x+c*M,r[3]=o*g+a*y+c*S,r[6]=o*p+a*v+c*b,r[1]=l*_+h*x+d*M,r[4]=l*g+h*y+d*S,r[7]=l*p+h*v+d*b,r[2]=u*_+f*x+m*M,r[5]=u*g+f*y+m*S,r[8]=u*p+f*v+m*b,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=h*o-a*l,u=a*c-h*r,f=l*r-o*c,m=e*d+n*u+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return t[0]=d*_,t[1]=(s*l-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=u*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return Ao("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Xh.makeScale(t,e)),this}rotate(t){return Ao("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Xh.makeRotation(-t)),this}translate(t,e){return Ao("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Xh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Xh=new Yt,Uf=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Of=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function T_(){let i={enabled:!0,workingColorSpace:Io,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ve&&(s.r=Wi(s.r),s.g=Wi(s.g),s.b=Wi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ve&&(s.r=Ar(s.r),s.g=Ar(s.g),s.b=Ar(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ji?Lo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Io]:{primaries:t,whitePoint:n,transfer:Lo,toXYZ:Uf,fromXYZ:Of,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:xn},outputColorSpaceConfig:{drawingBufferColorSpace:xn}},[xn]:{primaries:t,whitePoint:n,transfer:ve,toXYZ:Uf,fromXYZ:Of,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:xn}}}),i}var ce=T_();function Wi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ar(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var fr,Ll=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{fr===void 0&&(fr=Do("canvas")),fr.width=t.width,fr.height=t.height;let s=fr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=fr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Do("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Wi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Wi(e[n]/255)*255):e[n]=Wi(e[n]);return{data:e,width:t.width,height:t.height}}else return Wt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},A_=0,Lr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:A_++}),this.uuid=Gr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push($h(s[o].image)):r.push($h(s[o]))}else r=$h(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function $h(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ll.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Wt("Texture: Unable to serialize Texture."),{})}var R_=0,qh=new F,On=class i extends fi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Si,s=Si,r=Un,o=Ki,a=_i,c=zn,l=i.DEFAULT_ANISOTROPY,h=ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:R_++}),this.uuid=Gr(),this.name="",this.source=new Lr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ot(0,0),this.repeat=new Ot(1,1),this.center=new Ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(qh).x}get height(){return this.source.getSize(qh).y}get depth(){return this.source.getSize(qh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Wt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Wt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Nu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Cl:t.x=t.x-Math.floor(t.x);break;case Si:t.x=t.x<0?0:1;break;case Pl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Cl:t.y=t.y-Math.floor(t.y);break;case Si:t.y=t.y<0?0:1;break;case Pl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};On.DEFAULT_IMAGE=null;On.DEFAULT_MAPPING=Nu;On.DEFAULT_ANISOTROPY=1;var He=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],m=c[9],_=c[2],g=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(l+1)/2,v=(f+1)/2,M=(p+1)/2,S=(h+u)/4,b=(d+_)/4,w=(m+g)/4;return y>v&&y>M?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=S/n,r=b/n):v>M?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=S/s,r=w/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=b/r,s=w/r),this.set(n,s,r,e),this}let x=Math.sqrt((g-m)*(g-m)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(d-_)/x,this.z=(u-h)/x,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Dl=class extends fi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Un,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new He(0,0,t,e),this.scissorTest=!1,this.viewport=new He(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new On({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Un,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Lr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},$n=class extends Dl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},No=class extends On{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Nl=class extends On{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var te=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,c,l,h,d,u,f,m,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,d,u,f,m,_,g)}set(t,e,n,s,r,o,a,c,l,h,d,u,f,m,_,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/pr.setFromMatrixColumn(t,0).length(),r=1/pr.setFromMatrixColumn(t,1).length(),o=1/pr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*h,f=o*d,m=a*h,_=a*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=f+m*l,e[5]=u-_*l,e[9]=-a*c,e[2]=_-u*l,e[6]=m+f*l,e[10]=o*c}else if(t.order==="YXZ"){let u=c*h,f=c*d,m=l*h,_=l*d;e[0]=u+_*a,e[4]=m*a-f,e[8]=o*l,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-m,e[6]=_+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*h,f=c*d,m=l*h,_=l*d;e[0]=u-_*a,e[4]=-o*d,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*h,e[9]=_-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*h,f=o*d,m=a*h,_=a*d;e[0]=c*h,e[4]=m*l-f,e[8]=u*l+_,e[1]=c*d,e[5]=_*l+u,e[9]=f*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,f=o*l,m=a*c,_=a*l;e[0]=c*h,e[4]=_-u*d,e[8]=m*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*d+m,e[10]=u-_*d}else if(t.order==="XZY"){let u=o*c,f=o*l,m=a*c,_=a*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=u*d+_,e[5]=o*h,e[9]=f*d-m,e[2]=m*d-f,e[6]=a*h,e[10]=_*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(C_,t,P_)}lookAt(t,e,n){let s=this.elements;return Wn.subVectors(t,e),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),hs.crossVectors(n,Wn),hs.lengthSq()===0&&(Math.abs(n.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),hs.crossVectors(n,Wn)),hs.normalize(),Ja.crossVectors(Wn,hs),s[0]=hs.x,s[4]=Ja.x,s[8]=Wn.x,s[1]=hs.y,s[5]=Ja.y,s[9]=Wn.y,s[2]=hs.z,s[6]=Ja.z,s[10]=Wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],f=n[13],m=n[2],_=n[6],g=n[10],p=n[14],x=n[3],y=n[7],v=n[11],M=n[15],S=s[0],b=s[4],w=s[8],R=s[12],A=s[1],N=s[5],D=s[9],V=s[13],I=s[2],q=s[6],tt=s[10],C=s[14],X=s[3],G=s[7],j=s[11],Q=s[15];return r[0]=o*S+a*A+c*I+l*X,r[4]=o*b+a*N+c*q+l*G,r[8]=o*w+a*D+c*tt+l*j,r[12]=o*R+a*V+c*C+l*Q,r[1]=h*S+d*A+u*I+f*X,r[5]=h*b+d*N+u*q+f*G,r[9]=h*w+d*D+u*tt+f*j,r[13]=h*R+d*V+u*C+f*Q,r[2]=m*S+_*A+g*I+p*X,r[6]=m*b+_*N+g*q+p*G,r[10]=m*w+_*D+g*tt+p*j,r[14]=m*R+_*V+g*C+p*Q,r[3]=x*S+y*A+v*I+M*X,r[7]=x*b+y*N+v*q+M*G,r[11]=x*w+y*D+v*tt+M*j,r[15]=x*R+y*V+v*C+M*Q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],d=t[6],u=t[10],f=t[14],m=t[3],_=t[7],g=t[11],p=t[15],x=c*f-l*u,y=a*f-l*d,v=a*u-c*d,M=o*f-l*h,S=o*u-c*h,b=o*d-a*h;return e*(_*x-g*y+p*v)-n*(m*x-g*M+p*S)+s*(m*y-_*M+p*b)-r*(m*v-_*S+g*b)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],h=t[10];return e*(o*h-a*l)-n*(r*h-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=t[9],u=t[10],f=t[11],m=t[12],_=t[13],g=t[14],p=t[15],x=e*a-n*o,y=e*c-s*o,v=e*l-r*o,M=n*c-s*a,S=n*l-r*a,b=s*l-r*c,w=h*_-d*m,R=h*g-u*m,A=h*p-f*m,N=d*g-u*_,D=d*p-f*_,V=u*p-f*g,I=x*V-y*D+v*N+M*A-S*R+b*w;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/I;return t[0]=(a*V-c*D+l*N)*q,t[1]=(s*D-n*V-r*N)*q,t[2]=(_*b-g*S+p*M)*q,t[3]=(u*S-d*b-f*M)*q,t[4]=(c*A-o*V-l*R)*q,t[5]=(e*V-s*A+r*R)*q,t[6]=(g*v-m*b-p*y)*q,t[7]=(h*b-u*v+f*y)*q,t[8]=(o*D-a*A+l*w)*q,t[9]=(n*A-e*D-r*w)*q,t[10]=(m*S-_*v+p*x)*q,t[11]=(d*v-h*S-f*x)*q,t[12]=(a*R-o*N-c*w)*q,t[13]=(e*N-n*R+s*w)*q,t[14]=(_*y-m*M-g*x)*q,t[15]=(h*M-d*y+u*x)*q,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,d=a+a,u=r*l,f=r*h,m=r*d,_=o*h,g=o*d,p=a*d,x=c*l,y=c*h,v=c*d,M=n.x,S=n.y,b=n.z;return s[0]=(1-(_+p))*M,s[1]=(f+v)*M,s[2]=(m-y)*M,s[3]=0,s[4]=(f-v)*S,s[5]=(1-(u+p))*S,s[6]=(g+x)*S,s[7]=0,s[8]=(m+y)*b,s[9]=(g-x)*b,s[10]=(1-(u+_))*b,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=pr.set(s[0],s[1],s[2]).length(),a=pr.set(s[4],s[5],s[6]).length(),c=pr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),hi.copy(this);let l=1/o,h=1/a,d=1/c;return hi.elements[0]*=l,hi.elements[1]*=l,hi.elements[2]*=l,hi.elements[4]*=h,hi.elements[5]*=h,hi.elements[6]*=h,hi.elements[8]*=d,hi.elements[9]*=d,hi.elements[10]*=d,e.setFromRotationMatrix(hi),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,s,r,o,a=ti,c=!1){let l=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),m,_;if(c)m=r/(o-r),_=o*r/(o-r);else if(a===ti)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Cr)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ti,c=!1){let l=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),m,_;if(c)m=1/(o-r),_=o/(o-r);else if(a===ti)m=-2/(o-r),_=-(o+r)/(o-r);else if(a===Cr)m=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},pr=new F,hi=new te,C_=new F(0,0,0),P_=new F(1,1,1),hs=new F,Ja=new F,Wn=new F,Ff=new te,kf=new Le,$i=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(se(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-se(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(se(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Wt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ff.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ff,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return kf.setFromEuler(this),this.setFromQuaternion(kf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$i.DEFAULT_ORDER="XYZ";var Dr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},I_=0,Bf=new F,mr=new Le,Bi=new te,ja=new F,vo=new F,L_=new F,D_=new Le,zf=new F(1,0,0),Hf=new F(0,1,0),Gf=new F(0,0,1),Vf={type:"added"},N_={type:"removed"},gr={type:"childadded",child:null},Yh={type:"childremoved",child:null},En=class i extends fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:I_++}),this.uuid=Gr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new F,e=new $i,n=new Le,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new te},normalMatrix:{value:new Yt}}),this.matrix=new te,this.matrixWorld=new te,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Dr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return mr.setFromAxisAngle(t,e),this.quaternion.multiply(mr),this}rotateOnWorldAxis(t,e){return mr.setFromAxisAngle(t,e),this.quaternion.premultiply(mr),this}rotateX(t){return this.rotateOnAxis(zf,t)}rotateY(t){return this.rotateOnAxis(Hf,t)}rotateZ(t){return this.rotateOnAxis(Gf,t)}translateOnAxis(t,e){return Bf.copy(t).applyQuaternion(this.quaternion),this.position.add(Bf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(zf,t)}translateY(t){return this.translateOnAxis(Hf,t)}translateZ(t){return this.translateOnAxis(Gf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Bi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ja.copy(t):ja.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),vo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bi.lookAt(vo,ja,this.up):Bi.lookAt(ja,vo,this.up),this.quaternion.setFromRotationMatrix(Bi),s&&(Bi.extractRotation(s.matrixWorld),mr.setFromRotationMatrix(Bi),this.quaternion.premultiply(mr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Xt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Vf),gr.child=t,this.dispatchEvent(gr),gr.child=null):Xt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(N_),Yh.child=t,this.dispatchEvent(Yh),Yh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Bi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Bi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Bi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Vf),gr.child=t,this.dispatchEvent(gr),gr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vo,t,L_),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vo,D_,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};En.DEFAULT_UP=new F(0,1,0);En.DEFAULT_MATRIX_AUTO_UPDATE=!0;En.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Qe=class extends En{constructor(){super(),this.isGroup=!0,this.type="Group"}},U_={type:"move"},Nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,n),p=this._getHandJoint(l,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;l.inputState.pinching&&u>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(U_)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Qe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Yp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},us={h:0,s:0,l:0},Qa={h:0,s:0,l:0};function Zh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Pt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=xn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,ce.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ce.workingColorSpace){if(t=$u(t,1),e=se(e,0,1),n=se(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Zh(o,r,t+1/3),this.g=Zh(o,r,t),this.b=Zh(o,r,t-1/3)}return ce.colorSpaceToWorking(this,s),this}setStyle(t,e=xn){function n(r){r!==void 0&&parseFloat(r)<1&&Wt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Wt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Wt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=xn){let n=Yp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Wt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Wi(t.r),this.g=Wi(t.g),this.b=Wi(t.b),this}copyLinearToSRGB(t){return this.r=Ar(t.r),this.g=Ar(t.g),this.b=Ar(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=xn){return ce.workingToColorSpace(wn.copy(this),t),Math.round(se(wn.r*255,0,255))*65536+Math.round(se(wn.g*255,0,255))*256+Math.round(se(wn.b*255,0,255))}getHexString(t=xn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.workingToColorSpace(wn.copy(this),e);let n=wn.r,s=wn.g,r=wn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ce.workingColorSpace){return ce.workingToColorSpace(wn.copy(this),e),t.r=wn.r,t.g=wn.g,t.b=wn.b,t}getStyle(t=xn){ce.workingToColorSpace(wn.copy(this),t);let e=wn.r,n=wn.g,s=wn.b;return t!==xn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(us),this.setHSL(us.h+t,us.s+e,us.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(us),t.getHSL(Qa);let n=Co(us.h,Qa.h,e),s=Co(us.s,Qa.s,e),r=Co(us.l,Qa.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wn=new Pt;Pt.NAMES=Yp;var Uo=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Pt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Oo=class extends En{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $i,this.environmentIntensity=1,this.environmentRotation=new $i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ui=new F,zi=new F,Kh=new F,Hi=new F,_r=new F,xr=new F,Wf=new F,Jh=new F,jh=new F,Qh=new F,tu=new He,eu=new He,nu=new He,ms=class i{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ui.subVectors(t,e),s.cross(ui);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ui.subVectors(s,e),zi.subVectors(n,e),Kh.subVectors(t,e);let o=ui.dot(ui),a=ui.dot(zi),c=ui.dot(Kh),l=zi.dot(zi),h=zi.dot(Kh),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(l*c-a*h)*u,m=(o*h-a*c)*u;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Hi)===null?!1:Hi.x>=0&&Hi.y>=0&&Hi.x+Hi.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Hi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Hi.x),c.addScaledVector(o,Hi.y),c.addScaledVector(a,Hi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return tu.setScalar(0),eu.setScalar(0),nu.setScalar(0),tu.fromBufferAttribute(t,e),eu.fromBufferAttribute(t,n),nu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(tu,r.x),o.addScaledVector(eu,r.y),o.addScaledVector(nu,r.z),o}static isFrontFacing(t,e,n,s){return ui.subVectors(n,e),zi.subVectors(t,e),ui.cross(zi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ui.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),ui.cross(zi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;_r.subVectors(s,n),xr.subVectors(r,n),Jh.subVectors(t,n);let c=_r.dot(Jh),l=xr.dot(Jh);if(c<=0&&l<=0)return e.copy(n);jh.subVectors(t,s);let h=_r.dot(jh),d=xr.dot(jh);if(h>=0&&d<=h)return e.copy(s);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),e.copy(n).addScaledVector(_r,o);Qh.subVectors(t,r);let f=_r.dot(Qh),m=xr.dot(Qh);if(m>=0&&f<=m)return e.copy(r);let _=f*l-c*m;if(_<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(n).addScaledVector(xr,a);let g=h*m-f*d;if(g<=0&&d-h>=0&&f-m>=0)return Wf.subVectors(r,s),a=(d-h)/(d-h+(f-m)),e.copy(s).addScaledVector(Wf,a);let p=1/(g+_+u);return o=_*p,a=u*p,e.copy(n).addScaledVector(_r,o).addScaledVector(xr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},wi=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(di.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(di.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=di.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,di):di.fromBufferAttribute(r,o),di.applyMatrix4(t.matrixWorld),this.expandByPoint(di);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),tl.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),tl.copy(n.boundingBox)),tl.applyMatrix4(t.matrixWorld),this.union(tl)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,di),di.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(bo),el.subVectors(this.max,bo),yr.subVectors(t.a,bo),vr.subVectors(t.b,bo),br.subVectors(t.c,bo),ds.subVectors(vr,yr),fs.subVectors(br,vr),Gs.subVectors(yr,br);let e=[0,-ds.z,ds.y,0,-fs.z,fs.y,0,-Gs.z,Gs.y,ds.z,0,-ds.x,fs.z,0,-fs.x,Gs.z,0,-Gs.x,-ds.y,ds.x,0,-fs.y,fs.x,0,-Gs.y,Gs.x,0];return!iu(e,yr,vr,br,el)||(e=[1,0,0,0,1,0,0,0,1],!iu(e,yr,vr,br,el))?!1:(nl.crossVectors(ds,fs),e=[nl.x,nl.y,nl.z],iu(e,yr,vr,br,el))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,di).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(di).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Gi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Gi=[new F,new F,new F,new F,new F,new F,new F,new F],di=new F,tl=new wi,yr=new F,vr=new F,br=new F,ds=new F,fs=new F,Gs=new F,bo=new F,el=new F,nl=new F,Vs=new F;function iu(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Vs.fromArray(i,r);let a=s.x*Math.abs(Vs.x)+s.y*Math.abs(Vs.y)+s.z*Math.abs(Vs.z),c=t.dot(Vs),l=e.dot(Vs),h=n.dot(Vs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var je=new F,il=new Ot,O_=0,yn=class extends fi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:O_++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Hp,this.updateRanges=[],this.gpuType=si,this.version=0,this._normalizationScale=t!==void 0?Yu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)il.fromBufferAttribute(this,e),il.applyMatrix3(t),this.setXY(e,il.x,il.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix3(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):$p(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):qp(t,this.array)}};var Fo=class extends yn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ko=class extends yn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ee=class extends yn{constructor(t,e,n){super(new Float32Array(t),e,n)}},F_=new wi,Mo=new F,su=new F,gs=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):F_.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Mo.subVectors(t,this.center);let e=Mo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Mo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(su.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Mo.copy(t.center).add(su)),this.expandByPoint(Mo.copy(t.center).sub(su))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},k_=0,Qn=new te,ru=new En,Mr=new F,Xn=new wi,So=new wi,pn=new F,tn=class i extends fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:k_++}),this.uuid=Gr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(c_(t)?ko:Fo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Yt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Qn.makeRotationFromQuaternion(t),this.applyMatrix4(Qn),this}rotateX(t){return Qn.makeRotationX(t),this.applyMatrix4(Qn),this}rotateY(t){return Qn.makeRotationY(t),this.applyMatrix4(Qn),this}rotateZ(t){return Qn.makeRotationZ(t),this.applyMatrix4(Qn),this}translate(t,e,n){return Qn.makeTranslation(t,e,n),this.applyMatrix4(Qn),this}scale(t,e,n){return Qn.makeScale(t,e,n),this.applyMatrix4(Qn),this}lookAt(t){return ru.lookAt(t),ru.updateMatrix(),this.applyMatrix4(ru.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mr).negate(),this.translate(Mr.x,Mr.y,Mr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ee(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Wt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Xn.setFromBufferAttribute(r),this.morphTargetsRelative?(pn.addVectors(this.boundingBox.min,Xn.min),this.boundingBox.expandByPoint(pn),pn.addVectors(this.boundingBox.max,Xn.max),this.boundingBox.expandByPoint(pn)):(this.boundingBox.expandByPoint(Xn.min),this.boundingBox.expandByPoint(Xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(Xn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];So.setFromBufferAttribute(a),this.morphTargetsRelative?(pn.addVectors(Xn.min,So.min),Xn.expandByPoint(pn),pn.addVectors(Xn.max,So.max),Xn.expandByPoint(pn)):(Xn.expandByPoint(So.min),Xn.expandByPoint(So.max))}Xn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)pn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(pn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)pn.fromBufferAttribute(a,l),c&&(Mr.fromBufferAttribute(t,l),pn.add(Mr)),s=Math.max(s,n.distanceToSquared(pn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Xt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Xt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new yn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let R=0;R<n.count;R++)a[R]=new F,c[R]=new F;let h=new F,d=new F,u=new F,f=new Ot,m=new Ot,_=new Ot,g=new F,p=new F;function x(R,A,N){l[R]=l[A]=l[N]=1,h.fromBufferAttribute(n,R),d.fromBufferAttribute(n,A),u.fromBufferAttribute(n,N),f.fromBufferAttribute(r,R),m.fromBufferAttribute(r,A),_.fromBufferAttribute(r,N),d.sub(h),u.sub(h),m.sub(f),_.sub(f);let D=1/(m.x*_.y-_.x*m.y);isFinite(D)&&(g.copy(d).multiplyScalar(_.y).addScaledVector(u,-m.y).multiplyScalar(D),p.copy(u).multiplyScalar(m.x).addScaledVector(d,-_.x).multiplyScalar(D),a[R].add(g),a[A].add(g),a[N].add(g),c[R].add(p),c[A].add(p),c[N].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let R=0,A=y.length;R<A;++R){let N=y[R],D=N.start,V=N.count;for(let I=D,q=D+V;I<q;I+=3)x(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let v=new F,M=new F,S=new F,b=new F;function w(R){S.fromBufferAttribute(s,R),b.copy(S);let A=a[R];v.copy(A),v.sub(S.multiplyScalar(S.dot(A))).normalize(),M.crossVectors(b,A);let D=M.dot(c[R])<0?-1:1;o.setXYZW(R,v.x,v.y,v.z,D)}for(let R=0,A=n.count;R<A;++R)l[R]&&w(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new yn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new F,r=new F,o=new F,a=new F,c=new F,l=new F,h=new F,d=new F;if(t)for(let u=0,f=t.count;u<f;u+=3){let m=t.getX(u+0),_=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)pn.fromBufferAttribute(t,e),pn.normalize(),t.setXYZ(e,pn.x,pn.y,pn.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,d=a.normalized,u=new l.constructor(c.length*h),f=0,m=0;for(let _=0,g=c.length;_<g;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*h;for(let p=0;p<h;p++)u[m++]=l[f++]}return new yn(u,h,d)}if(this.index===null)return Wt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,d=l.length;h<d;h++){let u=l[h],f=t(u,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let f=l[d];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],d=r[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ou=new F,B_=new F,z_=new Yt,Dn=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ou.subVectors(n,e).cross(B_.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(ou),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||z_.getNormalMatrix(t),s=this.coplanarPoint(ou).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},H_=0,_s=class extends fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:H_++}),this.uuid=Gr(),this.name="",this.type="Material",this.blending=Br,this.side=Es,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Eu,this.blendDst=Tu,this.blendEquation=Qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pt(0,0,0),this.blendAlpha=0,this.depthFunc=Rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Up,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bl,this.stencilZFail=bl,this.stencilZPass=bl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Wt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Wt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Pt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Dn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ot().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ot().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Vi=new F,au=new F,sl=new F,rl=new F,$s=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Vi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Vi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Vi.copy(this.origin).addScaledVector(this.direction,e),Vi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){au.copy(t).add(e).multiplyScalar(.5),sl.copy(e).sub(t).normalize(),rl.copy(this.origin).sub(au);let r=t.distanceTo(e)*.5,o=-this.direction.dot(sl),a=rl.dot(this.direction),c=-rl.dot(sl),l=rl.lengthSq(),h=Math.abs(1-o*o),d,u,f,m;if(h>0)if(d=o*c-a,u=o*a-c,m=r*h,d>=0)if(u>=-m)if(u<=m){let _=1/h;d*=_,u*=_,f=d*(d+o*u+2*a)+u*(o*d+u+2*c)+l}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u<=-m?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l):u<=m?(d=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(au).addScaledVector(sl,u),f}intersectSphere(t,e){if(t.radius<0)return null;Vi.subVectors(t.center,this.origin);let n=Vi.dot(this.direction),s=Vi.dot(Vi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Vi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,d=t.x-o.x,u=t.y-o.y,f=t.z-o.z,m=e.x-o.x,_=e.y-o.y,g=e.z-o.z,p=n.x-o.x,x=n.y-o.y,y=n.z-o.z,v=Math.abs(c),M=Math.abs(l),S=Math.abs(h),b,w,R,A,N,D,V,I,q,tt,C,X;if(v>=M&&v>=S?(R=c,D=d,q=m,X=p,c>=0?(b=l,w=h,A=u,N=f,V=_,I=g,tt=x,C=y):(b=h,w=l,A=f,N=u,V=g,I=_,tt=y,C=x)):M>=S?(R=l,D=u,q=_,X=x,l>=0?(b=h,w=c,A=f,N=d,V=g,I=m,tt=y,C=p):(b=c,w=h,A=d,N=f,V=m,I=g,tt=p,C=y)):(R=h,D=f,q=g,X=y,h>=0?(b=c,w=l,A=d,N=u,V=m,I=_,tt=p,C=x):(b=l,w=c,A=u,N=d,V=_,I=m,tt=x,C=p)),R===0)return null;let G=b/R,j=w/R,Q=1/R,U=A-G*D,ut=N-j*D,B=V-G*q,it=I-j*q,W=tt-G*X,nt=C-j*X,L=W*it-nt*B,$=U*nt-ut*W,rt=B*ut-it*U;if(s){if(L<0||$<0||rt<0)return null}else if((L<0||$<0||rt<0)&&(L>0||$>0||rt>0))return null;let J=L+$+rt;if(J===0)return null;let ct=Q*(L*D+$*q+rt*X);return(J>0?ct<0:ct>0)?null:this.at(ct/J,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ei=class extends _s{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.combine=Au,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Xf=new te,Ws=new $s,ol=new gs,$f=new F,al=new F,ll=new F,cl=new F,lu=new F,hl=new F,qf=new F,ul=new F,oe=class extends En{constructor(t=new tn,e=new ei){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){hl.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],d=r[c];h!==0&&(lu.fromBufferAttribute(d,t),o?hl.addScaledVector(lu,h):hl.addScaledVector(lu.sub(e),h))}e.add(hl)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ol.copy(n.boundingSphere),ol.applyMatrix4(r),Ws.copy(t.ray).recast(t.near),!(ol.containsPoint(Ws.origin)===!1&&(Ws.intersectSphere(ol,$f)===null||Ws.origin.distanceToSquared($f)>(t.far-t.near)**2))&&(Xf.copy(r).invert(),Ws.copy(t.ray).applyMatrix4(Xf),!(n.boundingBox!==null&&Ws.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ws)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=u.length;m<_;m++){let g=u[m],p=o[g.materialIndex],x=Math.max(g.start,f.start),y=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let v=x,M=y;v<M;v+=3){let S=a.getX(v),b=a.getX(v+1),w=a.getX(v+2);s=dl(this,p,t,n,l,h,d,S,b,w),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){let x=a.getX(g),y=a.getX(g+1),v=a.getX(g+2);s=dl(this,o,t,n,l,h,d,x,y,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,_=u.length;m<_;m++){let g=u[m],p=o[g.materialIndex],x=Math.max(g.start,f.start),y=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let v=x,M=y;v<M;v+=3){let S=v,b=v+1,w=v+2;s=dl(this,p,t,n,l,h,d,S,b,w),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){let x=g,y=g+1,v=g+2;s=dl(this,o,t,n,l,h,d,x,y,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function G_(i,t,e,n,s,r,o,a){let c;if(t.side===Fn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Es,a),c===null)return null;ul.copy(a),ul.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(ul);return l<e.near||l>e.far?null:{distance:l,point:ul.clone(),object:i}}function dl(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,al),i.getVertexPosition(c,ll),i.getVertexPosition(l,cl);let h=G_(i,t,e,n,al,ll,cl,qf);if(h){let d=new F;ms.getBarycoord(qf,al,ll,cl,d),s&&(h.uv=ms.getInterpolatedAttribute(s,a,c,l,d,new Ot)),r&&(h.uv1=ms.getInterpolatedAttribute(r,a,c,l,d,new Ot)),o&&(h.normal=ms.getInterpolatedAttribute(o,a,c,l,d,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new F,materialIndex:0};ms.getNormal(al,ll,cl,u.normal),h.face=u,h.barycoord=d}return h}var Bo=class extends On{constructor(t=null,e=1,n=1,s,r,o,a,c,l=mn,h=mn,d,u){super(null,o,a,c,l,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zo=class extends yn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Sr=new te,Yf=new te,fl=[],Zf=new wi,V_=new te,wo=new oe,Eo=new gs,Tn=class extends oe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new zo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,V_)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new wi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Sr),Zf.copy(t.boundingBox).applyMatrix4(Sr),this.boundingBox.union(Zf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new gs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Sr),Eo.copy(t.boundingSphere).applyMatrix4(Sr),this.boundingSphere.union(Eo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(wo.geometry=this.geometry,wo.material=this.material,wo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Eo.copy(this.boundingSphere),Eo.applyMatrix4(n),t.ray.intersectsSphere(Eo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Sr),Yf.multiplyMatrices(n,Sr),wo.matrixWorld=Yf,wo.raycast(t,fl);for(let o=0,a=fl.length;o<a;o++){let c=fl[o];c.instanceId=r,c.object=this,e.push(c)}fl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new zo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Bo(new Float32Array(s*this.count),s,this.count,sc,si));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Xs=new gs,W_=new Ot(.5,.5),pl=new F,xs=class{constructor(t=new Dn,e=new Dn,n=new Dn,s=new Dn,r=new Dn,o=new Dn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ti,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],d=r[5],u=r[6],f=r[7],m=r[8],_=r[9],g=r[10],p=r[11],x=r[12],y=r[13],v=r[14],M=r[15];if(s[0].setComponents(l-o,f-h,p-m,M-x).normalize(),s[1].setComponents(l+o,f+h,p+m,M+x).normalize(),s[2].setComponents(l+a,f+d,p+_,M+y).normalize(),s[3].setComponents(l-a,f-d,p-_,M-y).normalize(),n)s[4].setComponents(c,u,g,v).normalize(),s[5].setComponents(l-c,f-u,p-g,M-v).normalize();else if(s[4].setComponents(l-c,f-u,p-g,M-v).normalize(),e===ti)s[5].setComponents(l+c,f+u,p+g,M+v).normalize();else if(e===Cr)s[5].setComponents(c,u,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Xs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Xs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Xs)}intersectsSprite(t){Xs.center.set(0,0,0);let e=W_.distanceTo(t.center);return Xs.radius=.7071067811865476+e,Xs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Xs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(pl.x=s.normal.x>0?t.max.x:t.min.x,pl.y=s.normal.y>0?t.max.y:t.min.y,pl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(pl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Kf=new te,Ul=class i{constructor(){this.coordinateSystem=ti,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Kf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new xs),n[s].setFromProjectionMatrix(Kf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new xs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ho=class extends On{constructor(t=[],e=tr,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},qs=class extends On{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var qi=class extends On{constructor(t,e,n=mi,s,r,o,a=mn,c=mn,l,h=Xi,d=1){if(h!==Xi&&h!==Ji)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Lr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Go=class extends qi{constructor(t,e=mi,n=tr,s,r,o=mn,a=mn,c,l=Xi){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Vo=class extends On{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ys=class i extends tn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],d=[],u=0,f=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ee(l,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(d,2));function m(_,g,p,x,y,v,M,S,b,w,R){let A=v/b,N=M/w,D=v/2,V=M/2,I=S/2,q=b+1,tt=w+1,C=0,X=0,G=new F;for(let j=0;j<tt;j++){let Q=j*N-V;for(let U=0;U<q;U++){let ut=U*A-D;G[_]=ut*x,G[g]=Q*y,G[p]=I,l.push(G.x,G.y,G.z),G[_]=0,G[g]=0,G[p]=S>0?1:-1,h.push(G.x,G.y,G.z),d.push(U/b),d.push(1-j/w),C+=1}}for(let j=0;j<w;j++)for(let Q=0;Q<b;Q++){let U=u+Q+q*j,ut=u+Q+q*(j+1),B=u+(Q+1)+q*(j+1),it=u+(Q+1)+q*j;c.push(U,ut,it),c.push(ut,B,it),X+=6}a.addGroup(f,X,R),f+=X,u+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Wo=class i extends tn{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],h=e/2,d=Math.PI/2*t,u=e,f=2*d+u,m=n*2+r,_=s+1,g=new F,p=new F;for(let x=0;x<=m;x++){let y=0,v=0,M=0,S=0;if(x<=n){let R=x/n,A=R*Math.PI/2;v=-h-t*Math.cos(A),M=t*Math.sin(A),S=-t*Math.cos(A),y=R*d}else if(x<=n+r){let R=(x-n)/r;v=-h+R*e,M=t,S=0,y=d+R*u}else{let R=(x-n-r)/n,A=R*Math.PI/2;v=h+t*Math.sin(A),M=t*Math.cos(A),S=t*Math.sin(A),y=d+u+R*d}let b=Math.max(0,Math.min(1,y/f)),w=0;x===0?w=.5/s:x===m&&(w=-.5/s);for(let R=0;R<=s;R++){let A=R/s,N=A*Math.PI*2,D=Math.sin(N),V=Math.cos(N);p.x=-M*V,p.y=v,p.z=M*D,a.push(p.x,p.y,p.z),g.set(-M*V,S,M*D),g.normalize(),c.push(g.x,g.y,g.z),l.push(A+w,b)}if(x>0){let R=(x-1)*_;for(let A=0;A<s;A++){let N=R+A,D=R+A+1,V=x*_+A,I=x*_+A+1;o.push(N,D,V),o.push(D,I,V)}}}this.setIndex(o),this.setAttribute("position",new ee(a,3)),this.setAttribute("normal",new ee(c,3)),this.setAttribute("uv",new ee(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Yi=class i extends tn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new F,h=new Ot;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=n+d/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,c.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ee(o,3)),this.setAttribute("normal",new ee(a,3)),this.setAttribute("uv",new ee(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},vs=class i extends tn{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],m=0,_=[],g=n/2,p=0;x(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ee(d,3)),this.setAttribute("normal",new ee(u,3)),this.setAttribute("uv",new ee(f,2));function x(){let v=new F,M=new F,S=0,b=(e-t)/n;for(let w=0;w<=r;w++){let R=[],A=w/r,N=A*(e-t)+t;for(let D=0;D<=s;D++){let V=D/s,I=V*c+a,q=Math.sin(I),tt=Math.cos(I);M.x=N*q,M.y=-A*n+g,M.z=N*tt,d.push(M.x,M.y,M.z),v.set(q,b,tt).normalize(),u.push(v.x,v.y,v.z),f.push(V,1-A),R.push(m++)}_.push(R)}for(let w=0;w<s;w++)for(let R=0;R<r;R++){let A=_[R][w],N=_[R+1][w],D=_[R+1][w+1],V=_[R][w+1];(t>0||R!==0)&&(h.push(A,N,V),S+=3),(e>0||R!==r-1)&&(h.push(N,D,V),S+=3)}l.addGroup(p,S,0),p+=S}function y(v){let M=m,S=new Ot,b=new F,w=0,R=v===!0?t:e,A=v===!0?1:-1;for(let D=1;D<=s;D++)d.push(0,g*A,0),u.push(0,A,0),f.push(.5,.5),m++;let N=m;for(let D=0;D<=s;D++){let I=D/s*c+a,q=Math.cos(I),tt=Math.sin(I);b.x=R*tt,b.y=g*A,b.z=R*q,d.push(b.x,b.y,b.z),u.push(0,A,0),S.x=q*.5+.5,S.y=tt*.5*A+.5,f.push(S.x,S.y),m++}for(let D=0;D<s;D++){let V=M+D,I=N+D;v===!0?h.push(I,I+1,V):h.push(I+1,I,V),w+=3}l.addGroup(p,w,v===!0?1:2),p+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Zi=class i extends vs{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ol=class i extends tn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new ee(r,3)),this.setAttribute("normal",new ee(r.slice(),3)),this.setAttribute("uv",new ee(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let y=new F,v=new F,M=new F;for(let S=0;S<e.length;S+=3)f(e[S+0],y),f(e[S+1],v),f(e[S+2],M),c(y,v,M,x)}function c(x,y,v,M){let S=M+1,b=[];for(let w=0;w<=S;w++){b[w]=[];let R=x.clone().lerp(v,w/S),A=y.clone().lerp(v,w/S),N=S-w;for(let D=0;D<=N;D++)D===0&&w===S?b[w][D]=R:b[w][D]=R.clone().lerp(A,D/N)}for(let w=0;w<S;w++)for(let R=0;R<2*(S-w)-1;R++){let A=Math.floor(R/2);R%2===0?(u(b[w][A+1]),u(b[w+1][A]),u(b[w][A])):(u(b[w][A+1]),u(b[w+1][A+1]),u(b[w+1][A]))}}function l(x){let y=new F;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(x),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function h(){let x=new F;for(let y=0;y<r.length;y+=3){x.x=r[y+0],x.y=r[y+1],x.z=r[y+2];let v=g(x)/2/Math.PI+.5,M=p(x)/Math.PI+.5;o.push(v,1-M)}m(),d()}function d(){for(let x=0;x<o.length;x+=6){let y=o[x+0],v=o[x+2],M=o[x+4],S=Math.max(y,v,M),b=Math.min(y,v,M);S>.9&&b<.1&&(y<.2&&(o[x+0]+=1),v<.2&&(o[x+2]+=1),M<.2&&(o[x+4]+=1))}}function u(x){r.push(x.x,x.y,x.z)}function f(x,y){let v=x*3;y.x=t[v+0],y.y=t[v+1],y.z=t[v+2]}function m(){let x=new F,y=new F,v=new F,M=new F,S=new Ot,b=new Ot,w=new Ot;for(let R=0,A=0;R<r.length;R+=9,A+=6){x.set(r[R+0],r[R+1],r[R+2]),y.set(r[R+3],r[R+4],r[R+5]),v.set(r[R+6],r[R+7],r[R+8]),S.set(o[A+0],o[A+1]),b.set(o[A+2],o[A+3]),w.set(o[A+4],o[A+5]),M.copy(x).add(y).add(v).divideScalar(3);let N=g(M);_(S,A+0,x,N),_(b,A+2,y,N),_(w,A+4,v,N)}}function _(x,y,v,M){M<0&&x.x===1&&(o[y]=x.x-1),v.x===0&&v.z===0&&(o[y]=M/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};function X_(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Zp(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=K_(i,t,r,e)),i.length>80*e){a=i[0],c=i[1];let h=a,d=c;for(let u=e;u<s;u+=e){let f=i[u],m=i[u+1];f<a&&(a=f),m<c&&(c=m),f>h&&(h=f),m>d&&(d=m)}l=Math.max(h-a,d-c),l=l!==0?32767/l:0}return Xo(r,o,e,a,c,l,0),o}function Zp(i,t,e,n,s){let r;if(s===ax(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Jf(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Jf(o/n|0,i[o],i[o+1],r);return r&&Ur(r,r.next)&&(qo(r),r=r.next),r}function Ys(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ur(e,e.next)||Ve(e.prev,e,e.next)===0)){if(qo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Xo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&ex(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?q_(i,n,s,r):$_(i)){t.push(c.i,i.i,l.i),qo(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Y_(Ys(i),t),Xo(i,t,e,n,s,r,2)):o===2&&Z_(i,t,e,n,s,r):Xo(Ys(i),t,e,n,s,r,1);break}}}function $_(i){let t=i.prev,e=i,n=i.next;if(Ve(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(s,r,o),d=Math.min(a,c,l),u=Math.max(s,r,o),f=Math.max(a,c,l),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=u&&m.y>=d&&m.y<=f&&To(s,a,r,c,o,l,m.x,m.y)&&Ve(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function q_(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ve(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,d=r.y,u=o.y,f=Math.min(a,c,l),m=Math.min(h,d,u),_=Math.max(a,c,l),g=Math.max(h,d,u),p=pu(f,m,t,e,n),x=pu(_,g,t,e,n),y=i.prevZ,v=i.nextZ;for(;y&&y.z>=p&&v&&v.z<=x;){if(y.x>=f&&y.x<=_&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&To(a,h,c,d,l,u,y.x,y.y)&&Ve(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=f&&v.x<=_&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&To(a,h,c,d,l,u,v.x,v.y)&&Ve(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=p;){if(y.x>=f&&y.x<=_&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&To(a,h,c,d,l,u,y.x,y.y)&&Ve(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=x;){if(v.x>=f&&v.x<=_&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&To(a,h,c,d,l,u,v.x,v.y)&&Ve(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Y_(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Ur(n,s)&&Jp(n,e,e.next,s)&&$o(n,s)&&$o(s,n)&&(t.push(n.i,e.i,s.i),qo(e),qo(e.next),e=i=s),e=e.next}while(e!==i);return Ys(e)}function Z_(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&sx(o,a)){let c=jp(o,a);o=Ys(o,o.next),c=Ys(c,c.next),Xo(o,t,e,n,s,r,0),Xo(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function K_(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=Zp(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(ix(l))}s.sort(J_);for(let r=0;r<s.length;r++)e=j_(s[r],e);return e}function J_(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function j_(i,t){let e=Q_(i,t);if(!e)return t;let n=jp(e,i);return Ys(n,n.next),Ys(e,e.next)}function Q_(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Ur(i,e))return e;do{if(Ur(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Kp(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);$o(e,i)&&(d<h||d===h&&(e.x>o.x||e.x===o.x&&tx(o,e)))&&(o=e,h=d)}e=e.next}while(e!==a);return o}function tx(i,t){return Ve(i.prev,i,t.prev)<0&&Ve(t.next,i,i.next)<0}function ex(i,t,e,n){let s=i;do s.z===0&&(s.z=pu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,nx(s)}function nx(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function pu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function ix(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Kp(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function To(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Kp(i,t,e,n,s,r,o,a)}function sx(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!rx(i,t)&&($o(i,t)&&$o(t,i)&&ox(i,t)&&(Ve(i.prev,i,t.prev)||Ve(i,t.prev,t))||Ur(i,t)&&Ve(i.prev,i,i.next)>0&&Ve(t.prev,t,t.next)>0)}function Ve(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ur(i,t){return i.x===t.x&&i.y===t.y}function Jp(i,t,e,n){let s=gl(Ve(i,t,e)),r=gl(Ve(i,t,n)),o=gl(Ve(e,n,i)),a=gl(Ve(e,n,t));return!!(s!==r&&o!==a||s===0&&ml(i,e,t)||r===0&&ml(i,n,t)||o===0&&ml(e,i,n)||a===0&&ml(e,t,n))}function ml(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function gl(i){return i>0?1:i<0?-1:0}function rx(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Jp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function $o(i,t){return Ve(i.prev,i,i.next)<0?Ve(i,t,i.next)>=0&&Ve(i,i.prev,t)>=0:Ve(i,t,i.prev)<0||Ve(i,i.next,t)<0}function ox(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function jp(i,t){let e=mu(i.i,i.x,i.y),n=mu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Jf(i,t,e,n){let s=mu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function qo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function mu(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ax(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var gu=class{static triangulate(t,e,n=2){return X_(t,e,n)}},Ei=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];jf(t),Qf(n,t);let o=t.length;e.forEach(jf);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Qf(n,e[c]);let a=gu.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function jf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Qf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Yo=class i extends Ol{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var bs=class i extends tn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,d=t/a,u=e/c,f=[],m=[],_=[],g=[];for(let p=0;p<h;p++){let x=p*u-o;for(let y=0;y<l;y++){let v=y*d-r;m.push(v,-x,0),_.push(0,0,1),g.push(y/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<a;x++){let y=x+l*p,v=x+l*(p+1),M=x+1+l*(p+1),S=x+1+l*p;f.push(y,v,S),f.push(v,M,S)}this.setIndex(f),this.setAttribute("position",new ee(m,3)),this.setAttribute("normal",new ee(_,3)),this.setAttribute("uv",new ee(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Zs=class i extends tn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],d=new F,u=new F,f=[],m=[],_=[],g=[];for(let p=0;p<=n;p++){let x=[],y=p/n,v=o+y*a,M=t*Math.cos(v),S=Math.sqrt(t*t-M*M),b=0;p===0&&o===0?b=.5/e:p===n&&c===Math.PI&&(b=-.5/e);for(let w=0;w<=e;w++){let R=w/e,A=s+R*r;d.x=-S*Math.cos(A),d.y=M,d.z=S*Math.sin(A),m.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),g.push(R+b,1-y),x.push(l++)}h.push(x)}for(let p=0;p<n;p++)for(let x=0;x<e;x++){let y=h[p][x+1],v=h[p][x],M=h[p+1][x],S=h[p+1][x+1];(p!==0||o>0)&&f.push(y,v,S),(p!==n-1||c<Math.PI)&&f.push(v,M,S)}this.setIndex(f),this.setAttribute("position",new ee(m,3)),this.setAttribute("normal",new ee(_,3)),this.setAttribute("uv",new ee(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function nr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(tp(s))s.isRenderTargetTexture?(Wt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(tp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function An(i){let t={};for(let e=0;e<i.length;e++){let n=nr(i[e]);for(let s in n)t[s]=n[s]}return t}function tp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function lx(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Zu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}var Qp={clone:nr,merge:An},cx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ni=class extends _s{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cx,this.fragmentShader=hx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=nr(t.uniforms),this.uniformsGroups=lx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Pt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ot().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new He().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Yt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new te().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Fl=class extends ni{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},re=class extends _s{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=kc,this.normalScale=new Ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var kl=class extends _s{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Dp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Bl=class extends _s{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function wr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function _l(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ms=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},zl=class extends Ms{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:uu,endingEnd:uu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case du:r=t,a=2*e-n;break;case fu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case du:o=t,c=2*n-e;break;case fu:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(n-e)/(s-e),_=m*m,g=_*m,p=-u*g+2*u*_-u*m,x=(1+u)*g+(-1.5-2*u)*_+(-.5+u)*m+1,y=(-1-f)*g+(1.5+f)*_+.5*m,v=f*g-f*_;for(let M=0;M!==a;++M)r[M]=p*o[h+M]+x*o[l+M]+y*o[c+M]+v*o[d+M];return r}},Hl=class extends Ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==a;++u)r[u]=o[l+u]*d+o[c+u]*h;return r}},Gl=class extends Ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Vl=class extends Ms{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let m=(n-e)/(s-e),_=1-m;for(let g=0;g!==a;++g)r[g]=o[l+g]*_+o[c+g]*m;return r}let u=a*2,f=t-1;for(let m=0;m!==a;++m){let _=o[l+m],g=o[c+m],p=f*u+m*2,x=d[p],y=d[p+1],v=t*u+m*2,M=h[v],S=h[v+1],b=dx(n,e,x,M,s);r[m]=tm(b,_,y,S,g)}return r}};function tm(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function ux(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function dx(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=tm(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let c=ux(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var qn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=wr(e,this.TimeBufferType),this.values=wr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:wr(t.times,Array),values:wr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),_l(t.settings)&&(n.settings={inTangents:wr(t.settings.inTangents,Array),outTangents:wr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Gl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Hl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new zl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Vl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Po:e=this.InterpolantFactoryMethodDiscrete;break;case Il:e=this.InterpolantFactoryMethodLinear;break;case vl:e=this.InterpolantFactoryMethodSmooth;break;case hu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Wt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Po;case this.InterpolantFactoryMethodLinear:return Il;case this.InterpolantFactoryMethodSmooth:return vl;case this.InterpolantFactoryMethodBezier:return hu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;_l(this.settings)&&(ep(this.settings.inTangents,t),ep(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;_l(this.settings)&&(np(this.settings.inTangents,t),np(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Xt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Xt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){Xt("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){Xt("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&h_(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Xt("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===vl,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let d=a*n,u=d-n,f=d+n;for(let m=0;m!==n;++m){let _=e[d+m];if(_!==e[u+m]||_!==e[f+m]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let d=a*n,u=o*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,_l(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ep(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function np(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}qn.prototype.ValueTypeName="";qn.prototype.TimeBufferType=Float32Array;qn.prototype.ValueBufferType=Float32Array;qn.prototype.DefaultInterpolation=Il;var Ss=class extends qn{constructor(t,e,n){super(t,e,n)}};Ss.prototype.ValueTypeName="bool";Ss.prototype.ValueBufferType=Array;Ss.prototype.DefaultInterpolation=Po;Ss.prototype.InterpolantFactoryMethodLinear=void 0;Ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Wl=class extends qn{constructor(t,e,n,s){super(t,e,n,s)}};Wl.prototype.ValueTypeName="color";var Xl=class extends qn{constructor(t,e,n,s){super(t,e,n,s)}};Xl.prototype.ValueTypeName="number";var $l=class extends Ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Le.slerpFlat(r,0,o,l-a,o,l,c);return r}},Zo=class extends qn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new $l(this.times,this.values,this.getValueSize(),t)}};Zo.prototype.ValueTypeName="quaternion";Zo.prototype.InterpolantFactoryMethodSmooth=void 0;var ws=class extends qn{constructor(t,e,n){super(t,e,n)}};ws.prototype.ValueTypeName="string";ws.prototype.ValueBufferType=Array;ws.prototype.DefaultInterpolation=Po;ws.prototype.InterpolantFactoryMethodLinear=void 0;ws.prototype.InterpolantFactoryMethodSmooth=void 0;var ql=class extends qn{constructor(t,e,n,s){super(t,e,n,s)}};ql.prototype.ValueTypeName="vector";var Yl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let f=l[d],m=l[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},em=new Yl,Zl=class{constructor(t){this.manager=t!==void 0?t:em,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Zl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ko=class extends En{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Pt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Jo=class extends Ko{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},cu=new te,ip=new F,sp=new F,Kl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ot(512,512),this.mapType=zn,this.map=null,this.mapPass=null,this.matrix=new te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xs,this._frameExtents=new Ot(1,1),this._viewportCount=1,this._viewports=[new He(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;ip.setFromMatrixPosition(t.matrixWorld),e.position.copy(ip),sp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(sp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){cu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(cu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===Cr||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(cu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},xl=new F,yl=new Le,Mi=new F,jo=class extends En{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new te,this.projectionMatrix=new te,this.projectionMatrixInverse=new te,this.coordinateSystem=ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(xl,yl,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xl,yl,Mi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(xl,yl,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xl,yl,Mi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ps=new F,rp=new Ot,op=new Ot,Nn=class extends jo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ir*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ro*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ir*2*Math.atan(Math.tan(Ro*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ps.x,ps.y).multiplyScalar(-t/ps.z),ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ps.x,ps.y).multiplyScalar(-t/ps.z)}getViewSize(t,e){return this.getViewBounds(t,rp,op),e.subVectors(op,rp)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ro*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Qo=class extends jo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},_u=class extends Kl{constructor(){super(new Qo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ta=class extends Ko{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.target=new En,this.shadow=new _u}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Er=-90,Tr=1,Or=class extends En{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Nn(Er,Tr,t,e);s.layers=this.layers,this.add(s);let r=new Nn(Er,Tr,t,e);r.layers=this.layers,this.add(r);let o=new Nn(Er,Tr,t,e);o.layers=this.layers,this.add(o);let a=new Nn(Er,Tr,t,e);a.layers=this.layers,this.add(a);let c=new Nn(Er,Tr,t,e);c.layers=this.layers,this.add(c);let l=new Nn(Er,Tr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===ti)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Cr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Jl=class extends Nn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Ku="\\[\\]\\.:\\/",fx=new RegExp("["+Ku+"]","g"),Ju="[^"+Ku+"]",px="[^"+Ku.replace("\\.","")+"]",mx=/((?:WC+[\/:])*)/.source.replace("WC",Ju),gx=/(WCOD+)?/.source.replace("WCOD",px),_x=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ju),xx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ju),yx=new RegExp("^"+mx+gx+_x+xx+"$"),vx=["material","materials","bones","map"],xu=class{constructor(t,e,n){let s=n||ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ke=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(fx,"")}static parseTrackName(t){let e=yx.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);vx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Wt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Xt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Xt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Xt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Xt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Xt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;Xt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ke.Composite=xu;ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ke.prototype.GetterByBindingType=[ke.prototype._getValue_direct,ke.prototype._getValue_array,ke.prototype._getValue_arrayElement,ke.prototype._getValue_toArray];ke.prototype.SetterByBindingTypeAndVersioning=[[ke.prototype._setValue_direct,ke.prototype._setValue_direct_setNeedsUpdate,ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_array,ke.prototype._setValue_array_setNeedsUpdate,ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_arrayElement,ke.prototype._setValue_arrayElement_setNeedsUpdate,ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_fromArray,ke.prototype._setValue_fromArray_setNeedsUpdate,ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Cw=new Float32Array(1);var ap=new te,Ks=class{constructor(t,e,n=0,s=1/0){this.ray=new $s(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Dr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Xt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ap.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ap),this}intersectObject(t,e=!0,n=[]){return yu(t,this,n,e),n.sort(lp),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)yu(t[s],this,n,e);return n.sort(lp),n}};function lp(i,t){return i.distance-t.distance}function yu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)yu(r[o],t,e,!0)}}var Fr=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=se(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(se(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var vu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var ea=class extends fi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function ju(i,t,e,n){let s=bx(n);switch(e){case Bu:return i*t;case sc:return i*t/s.components*s.byteLength;case rc:return i*t/s.components*s.byteLength;case Ts:return i*t*2/s.components*s.byteLength;case oc:return i*t*2/s.components*s.byteLength;case zu:return i*t*3/s.components*s.byteLength;case _i:return i*t*4/s.components*s.byteLength;case ac:return i*t*4/s.components*s.byteLength;case sa:case ra:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case oa:case aa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case cc:case uc:return Math.max(i,16)*Math.max(t,8)/4;case lc:case hc:return Math.max(i,8)*Math.max(t,8)/2;case dc:case fc:case mc:case gc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case pc:case la:case _c:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case yc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case vc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case bc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Mc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Sc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case wc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ec:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Tc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ac:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Rc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Cc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Pc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ic:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Lc:case Dc:case Nc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Uc:case Oc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ca:case Fc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function bx(i){switch(i){case zn:case Uu:return{byteLength:1,components:1};case Hr:case Ou:case gi:return{byteLength:2,components:1};case nc:case ic:return{byteLength:2,components:4};case mi:case ec:case si:return{byteLength:4,components:1};case Fu:case ku:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Wt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Sm(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Sx(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,d=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){let h=c.array,d=c.updateRanges;if(i.bindBuffer(l,a),d.length===0)i.bufferSubData(l,0,h);else{d.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<d.length;f++){let m=d[u],_=d[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++u,d[u]=_)}d.length=u+1;for(let f=0,m=d.length;f<m;f++){let _=d[f];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var wx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ex=`#ifdef USE_ALPHAHASH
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
#endif`,Tx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ax=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Px=`#ifdef USE_AOMAP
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
#endif`,Ix=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lx=`#ifdef USE_BATCHING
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
#endif`,Dx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Nx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ux=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ox=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Fx=`#ifdef USE_IRIDESCENCE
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
#endif`,kx=`#ifdef USE_BUMPMAP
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
#endif`,Bx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Wx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Xx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,$x=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,qx=`#define PI 3.141592653589793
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
} // validated`,Yx=`vec3 transformedNormal = objectNormal;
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
#endif`,Zx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Kx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qx="gl_FragColor = linearToOutputTexel( gl_FragColor );",ty=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ey=`#ifdef USE_ENVMAP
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
#endif`,ny=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,iy=`#ifdef USE_ENVMAP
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
#endif`,sy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ry=`#ifdef USE_ENVMAP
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
#endif`,oy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ay=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ly=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hy=`#ifdef USE_GRADIENTMAP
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
}`,uy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,py=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,my=`#ifdef USE_ENVMAP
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
#endif`,gy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_y=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vy=`PhysicalMaterial material;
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
#endif`,by=`uniform sampler2D dfgLUT;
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
}`,My=`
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
#endif`,Sy=`#if defined( RE_IndirectDiffuse )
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
#endif`,wy=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ey=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ty=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ay=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ry=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Py=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Iy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ly=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Dy=`#if defined( USE_POINTS_UV )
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
#endif`,Ny=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Uy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Oy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fy=`#if defined( USE_MORPHCOLORS )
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
#endif`,ky=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,By=`#ifdef USE_MORPHTARGETS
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
#endif`,zy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,$y=`#ifdef USE_NORMALMAP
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
#endif`,qy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ky=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ev=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,nv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,iv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ov=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,av=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,lv=`float getShadowMask() {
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
}`,cv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hv=`#ifdef USE_SKINNING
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
#endif`,uv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dv=`#ifdef USE_SKINNING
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
#endif`,fv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_v=`#ifdef USE_TRANSMISSION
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
#endif`,xv=`#ifdef USE_TRANSMISSION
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
#endif`,yv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Sv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wv=`uniform sampler2D t2D;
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
}`,Ev=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tv=`uniform float backgroundBlurriness;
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
}`,Av=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cv=`#include <common>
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
}`,Pv=`#if DEPTH_PACKING == 3200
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
}`,Iv=`#define DISTANCE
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
}`,Lv=`#define DISTANCE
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
}`,Dv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Nv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Uv=`uniform float scale;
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
}`,Ov=`uniform vec3 diffuse;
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
}`,Fv=`#include <common>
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
}`,kv=`uniform vec3 diffuse;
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
}`,Bv=`#define LAMBERT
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
}`,zv=`#define LAMBERT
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
}`,Hv=`#define MATCAP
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
}`,Gv=`#define MATCAP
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
}`,Vv=`#define NORMAL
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
}`,Wv=`#define NORMAL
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
}`,Xv=`#define PHONG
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
}`,$v=`#define PHONG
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
}`,qv=`#define STANDARD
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
}`,Yv=`#define STANDARD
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
}`,Zv=`#define TOON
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
}`,Kv=`#define TOON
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
}`,Jv=`uniform float size;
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
}`,jv=`uniform vec3 diffuse;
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
}`,Qv=`#include <common>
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
}`,tb=`uniform vec3 color;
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
}`,eb=`uniform float rotation;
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
}`,nb=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:wx,alphahash_pars_fragment:Ex,alphamap_fragment:Tx,alphamap_pars_fragment:Ax,alphatest_fragment:Rx,alphatest_pars_fragment:Cx,aomap_fragment:Px,aomap_pars_fragment:Ix,batching_pars_vertex:Lx,batching_vertex:Dx,begin_vertex:Nx,beginnormal_vertex:Ux,bsdfs:Ox,iridescence_fragment:Fx,bumpmap_pars_fragment:kx,clipping_planes_fragment:Bx,clipping_planes_pars_fragment:zx,clipping_planes_pars_vertex:Hx,clipping_planes_vertex:Gx,color_fragment:Vx,color_pars_fragment:Wx,color_pars_vertex:Xx,color_vertex:$x,common:qx,defaultnormal_vertex:Yx,displacementmap_pars_vertex:Zx,displacementmap_vertex:Kx,emissivemap_fragment:Jx,emissivemap_pars_fragment:jx,colorspace_fragment:Qx,colorspace_pars_fragment:ty,envmap_fragment:ey,envmap_common_pars_fragment:ny,envmap_pars_fragment:iy,envmap_pars_vertex:sy,envmap_physical_pars_fragment:my,envmap_vertex:ry,fog_vertex:oy,fog_pars_vertex:ay,fog_fragment:ly,fog_pars_fragment:cy,gradientmap_pars_fragment:hy,lightmap_pars_fragment:uy,lights_lambert_fragment:dy,lights_lambert_pars_fragment:fy,lights_pars_begin:py,lights_toon_fragment:gy,lights_toon_pars_fragment:_y,lights_phong_fragment:xy,lights_phong_pars_fragment:yy,lights_physical_fragment:vy,lights_physical_pars_fragment:by,lights_fragment_begin:My,lights_fragment_maps:Sy,lights_fragment_end:wy,lightprobes_pars_fragment:Ey,logdepthbuf_fragment:Ty,logdepthbuf_pars_fragment:Ay,logdepthbuf_pars_vertex:Ry,logdepthbuf_vertex:Cy,map_fragment:Py,map_pars_fragment:Iy,map_particle_fragment:Ly,map_particle_pars_fragment:Dy,metalnessmap_fragment:Ny,metalnessmap_pars_fragment:Uy,morphinstance_vertex:Oy,morphcolor_vertex:Fy,morphnormal_vertex:ky,morphtarget_pars_vertex:By,morphtarget_vertex:zy,normal_fragment_begin:Hy,normal_fragment_maps:Gy,normal_pars_fragment:Vy,normal_pars_vertex:Wy,normal_vertex:Xy,normalmap_pars_fragment:$y,clearcoat_normal_fragment_begin:qy,clearcoat_normal_fragment_maps:Yy,clearcoat_pars_fragment:Zy,iridescence_pars_fragment:Ky,opaque_fragment:Jy,packing:jy,premultiplied_alpha_fragment:Qy,project_vertex:tv,dithering_fragment:ev,dithering_pars_fragment:nv,roughnessmap_fragment:iv,roughnessmap_pars_fragment:sv,shadowmap_pars_fragment:rv,shadowmap_pars_vertex:ov,shadowmap_vertex:av,shadowmask_pars_fragment:lv,skinbase_vertex:cv,skinning_pars_vertex:hv,skinning_vertex:uv,skinnormal_vertex:dv,specularmap_fragment:fv,specularmap_pars_fragment:pv,tonemapping_fragment:mv,tonemapping_pars_fragment:gv,transmission_fragment:_v,transmission_pars_fragment:xv,uv_pars_fragment:yv,uv_pars_vertex:vv,uv_vertex:bv,worldpos_vertex:Mv,background_vert:Sv,background_frag:wv,backgroundCube_vert:Ev,backgroundCube_frag:Tv,cube_vert:Av,cube_frag:Rv,depth_vert:Cv,depth_frag:Pv,distance_vert:Iv,distance_frag:Lv,equirect_vert:Dv,equirect_frag:Nv,linedashed_vert:Uv,linedashed_frag:Ov,meshbasic_vert:Fv,meshbasic_frag:kv,meshlambert_vert:Bv,meshlambert_frag:zv,meshmatcap_vert:Hv,meshmatcap_frag:Gv,meshnormal_vert:Vv,meshnormal_frag:Wv,meshphong_vert:Xv,meshphong_frag:$v,meshphysical_vert:qv,meshphysical_frag:Yv,meshtoon_vert:Zv,meshtoon_frag:Kv,points_vert:Jv,points_frag:jv,shadow_vert:Qv,shadow_frag:tb,sprite_vert:eb,sprite_frag:nb},Rt={common:{diffuse:{value:new Pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new Ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new Pt(16777215)},opacity:{value:1},center:{value:new Ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},Ci={basic:{uniforms:An([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:An([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Pt(0)},envMapIntensity:{value:1}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:An([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Pt(0)},specular:{value:new Pt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:An([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new Pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:An([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new Pt(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:An([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:An([Rt.points,Rt.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:An([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:An([Rt.common,Rt.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:An([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:An([Rt.sprite,Rt.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distance:{uniforms:An([Rt.common,Rt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distance_vert,fragmentShader:ie.distance_frag},shadow:{uniforms:An([Rt.lights,Rt.fog,{color:{value:new Pt(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};Ci.physical={uniforms:An([Ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new Ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Yt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new Pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new Ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new Pt(0)},specularColor:{value:new Pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new Ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};var Bc={r:0,b:0,g:0},ib=new te,wm=new Yt;wm.set(-1,0,0,0,1,0,0,0,1);function sb(i,t,e,n,s,r){let o=new Pt(0),a=s===!0?0:1,c,l,h=null,d=0,u=null;function f(x){let y=x.isScene===!0?x.background:null;if(y&&y.isTexture){let v=x.backgroundBlurriness>0;y=t.get(y,v)}return y}function m(x){let y=!1,v=f(x);v===null?g(o,a):v&&v.isColor&&(g(v,1),y=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(x,y){let v=f(y);v&&v.isCubeTexture?(l===void 0&&(l=new oe(new ys(1,1,1),new ni({name:"BackgroundCubeMaterial",uniforms:nr(Ci.backgroundCube.uniforms),vertexShader:Ci.backgroundCube.vertexShader,fragmentShader:Ci.backgroundCube.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(M,S,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(ib.makeRotationFromEuler(y.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(wm),l.material.toneMapped=ce.getTransfer(v.colorSpace)!==ve,(h!==v||d!==v.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,d=v.version,u=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new oe(new bs(2,2),new ni({name:"BackgroundMaterial",uniforms:nr(Ci.background.uniforms),vertexShader:Ci.background.vertexShader,fragmentShader:Ci.background.fragmentShader,side:Es,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=ce.getTransfer(v.colorSpace)!==ve,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,d=v.version,u=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function g(x,y){x.getRGB(Bc,Zu(i)),e.buffers.color.setClear(Bc.r,Bc.g,Bc.b,y,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,y=1){o.set(x),a=y,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,g(o,a)},render:m,addToRenderList:_,dispose:p}}function rb(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(N,D,V,I,q){let tt=!1,C=d(N,I,V,D);r!==C&&(r=C,l(r.object)),tt=f(N,I,V,q),tt&&m(N,I,V,q),q!==null&&t.update(q,i.ELEMENT_ARRAY_BUFFER),(tt||o)&&(o=!1,v(N,D,V,I),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function c(){return i.createVertexArray()}function l(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function d(N,D,V,I){let q=I.wireframe===!0,tt=n[D.id];tt===void 0&&(tt={},n[D.id]=tt);let C=N.isInstancedMesh===!0?N.id:0,X=tt[C];X===void 0&&(X={},tt[C]=X);let G=X[V.id];G===void 0&&(G={},X[V.id]=G);let j=G[q];return j===void 0&&(j=u(c()),G[q]=j),j}function u(N){let D=[],V=[],I=[];for(let q=0;q<e;q++)D[q]=0,V[q]=0,I[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:V,attributeDivisors:I,object:N,attributes:{},index:null}}function f(N,D,V,I){let q=r.attributes,tt=D.attributes,C=0,X=V.getAttributes();for(let G in X)if(X[G].location>=0){let Q=q[G],U=tt[G];if(U===void 0&&(G==="instanceMatrix"&&N.instanceMatrix&&(U=N.instanceMatrix),G==="instanceColor"&&N.instanceColor&&(U=N.instanceColor)),Q===void 0||Q.attribute!==U||U&&Q.data!==U.data)return!0;C++}return r.attributesNum!==C||r.index!==I}function m(N,D,V,I){let q={},tt=D.attributes,C=0,X=V.getAttributes();for(let G in X)if(X[G].location>=0){let Q=tt[G];Q===void 0&&(G==="instanceMatrix"&&N.instanceMatrix&&(Q=N.instanceMatrix),G==="instanceColor"&&N.instanceColor&&(Q=N.instanceColor));let U={};U.attribute=Q,Q&&Q.data&&(U.data=Q.data),q[G]=U,C++}r.attributes=q,r.attributesNum=C,r.index=I}function _(){let N=r.newAttributes;for(let D=0,V=N.length;D<V;D++)N[D]=0}function g(N){p(N,0)}function p(N,D){let V=r.newAttributes,I=r.enabledAttributes,q=r.attributeDivisors;V[N]=1,I[N]===0&&(i.enableVertexAttribArray(N),I[N]=1),q[N]!==D&&(i.vertexAttribDivisor(N,D),q[N]=D)}function x(){let N=r.newAttributes,D=r.enabledAttributes;for(let V=0,I=D.length;V<I;V++)D[V]!==N[V]&&(i.disableVertexAttribArray(V),D[V]=0)}function y(N,D,V,I,q,tt,C){C===!0?i.vertexAttribIPointer(N,D,V,q,tt):i.vertexAttribPointer(N,D,V,I,q,tt)}function v(N,D,V,I){_();let q=I.attributes,tt=V.getAttributes(),C=D.defaultAttributeValues;for(let X in tt){let G=tt[X];if(G.location>=0){let j=q[X];if(j===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(j=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(j=N.instanceColor)),j!==void 0){let Q=j.normalized,U=j.itemSize,ut=t.get(j);if(ut===void 0)continue;let B=ut.buffer,it=ut.type,W=ut.bytesPerElement,nt=it===i.INT||it===i.UNSIGNED_INT||j.gpuType===ec;if(j.isInterleavedBufferAttribute){let L=j.data,$=L.isInterleavedBuffer===!0?L.stride:L.itemSize,rt=j.offset;if(L.isInstancedInterleavedBuffer||L.isInstancedBufferAttribute){for(let J=0;J<G.locationSize;J++)p(G.location+J,L.meshPerAttribute);N.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=L.meshPerAttribute*L.count)}else for(let J=0;J<G.locationSize;J++)g(G.location+J);i.bindBuffer(i.ARRAY_BUFFER,B);for(let J=0;J<G.locationSize;J++)y(G.location+J,U/G.locationSize,it,Q,$*W,(rt+U/G.locationSize*J)*W,nt)}else{if(j.isInstancedBufferAttribute){for(let L=0;L<G.locationSize;L++)p(G.location+L,j.meshPerAttribute);N.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let L=0;L<G.locationSize;L++)g(G.location+L);i.bindBuffer(i.ARRAY_BUFFER,B);for(let L=0;L<G.locationSize;L++)y(G.location+L,U/G.locationSize,it,Q,U*W,U/G.locationSize*L*W,nt)}}else if(C!==void 0){let Q=C[X];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv(G.location,Q);break;case 3:i.vertexAttrib3fv(G.location,Q);break;case 4:i.vertexAttrib4fv(G.location,Q);break;default:i.vertexAttrib1fv(G.location,Q)}}}}x()}function M(){R();for(let N in n){let D=n[N];for(let V in D){let I=D[V];for(let q in I){let tt=I[q];for(let C in tt)h(tt[C].object),delete tt[C];delete I[q]}}delete n[N]}}function S(N){if(n[N.id]===void 0)return;let D=n[N.id];for(let V in D){let I=D[V];for(let q in I){let tt=I[q];for(let C in tt)h(tt[C].object),delete tt[C];delete I[q]}}delete n[N.id]}function b(N){for(let D in n){let V=n[D];for(let I in V){let q=V[I];if(q[N.id]===void 0)continue;let tt=q[N.id];for(let C in tt)h(tt[C].object),delete tt[C];delete q[N.id]}}}function w(N){for(let D in n){let V=n[D],I=N.isInstancedMesh===!0?N.id:0,q=V[I];if(q!==void 0){for(let tt in q){let C=q[tt];for(let X in C)h(C[X].object),delete C[X];delete q[tt]}delete V[I],Object.keys(V).length===0&&delete n[D]}}}function R(){A(),o=!0,r!==s&&(r=s,l(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:A,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:b,initAttributes:_,enableAttribute:g,disableUnusedAttributes:x}}function ob(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function o(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function a(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let f=0;f<h;f++)u+=l[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function ab(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let b=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(b){return!(b!==_i&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){let w=b===gi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==zn&&b!==si&&!w&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Wt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Wt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Wt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:v,maxSamples:M,samples:S}}function lb(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Dn,a=new Yt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let m=d.clippingPlanes,_=d.clipIntersection,g=d.clipShadows,p=i.get(d);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{let x=r?0:n,y=x*4,v=p.clippingState||null;c.value=v,v=h(m,u,y,f);for(let M=0;M!==y;++M)v[M]=e[M];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,m){let _=d!==null?d.length:0,g=null;if(_!==0){if(g=c.value,m!==!0||g===null){let p=f+_*4,x=u.matrixWorldInverse;a.getNormalMatrix(x),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,v=f;y!==_;++y,v+=4)o.copy(d[y]).applyMatrix4(x,a),o.normal.toArray(g,v),g[v+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}var da=class extends $n{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ho(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ys(5,5,5),r=new ni({name:"CubemapFromEquirect",uniforms:nr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Fn,blending:js});r.uniforms.tEquirect.value=e;let o=new oe(s,r),a=e.minFilter;return e.minFilter===Ki&&(e.minFilter=Un),new Or(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},nm=256,cb=3,hb=20,Em=256,Tm=16,ub=3,db=new F,fb=new Pt,Hc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Or(1,10,null),this._boxMesh=new oe(new ys(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=db}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,u=c.autoClearColor,f=c.autoClearDepth,m=c.autoClearStencil,_=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(t.background=c.getClearColor(fb));let g=new Or(n,s,h);return g.position.copy(a),g.update(c,t),c.autoClear=d,c.autoClearColor=u,c.autoClearDepth=f,c.autoClearStencil=m,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(nm,qu(t))}_fromTexture(t,e){t.mapping===tr||t.mapping===zr?this._setSize(t.image.length===0?nm:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=im(t,!1,!1),n=Math.log2(t)-cb;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=im(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===tr||t.mapping===zr?(this._cubemapMaterial===null&&(this._cubemapMaterial=rm()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=sm()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=pb(),this._integrationMaterial=mb());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Tm);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-ub)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(Em*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=gb());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function im(i,t,e){return new da(i,{minFilter:Ki,generateMipmaps:t,type:gi,colorSpace:Io,depthBuffer:e})}function fa(i,t,e){return new ni({name:i,uniforms:t,vertexShader:ie.cube_vert,fragmentShader:e,side:Fn,blending:js,depthTest:!1,depthWrite:!1})}function pb(){return fa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Em}u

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
	`)}function mb(){return fa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Tm}},`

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
	`)}function gb(){return fa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${hb}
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
	`)}function sm(){return fa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function rm(){return fa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function _b(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===jl||f===Ql)if(t.has(u)){let m=t.get(u).texture;return a(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let _=new da(m.height);return _.fromEquirectangularTexture(i,u),t.set(u,_),u.addEventListener("dispose",l),a(_.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,m=f===jl||f===Ql,_=f===tr||f===zr;if(m||_){let g=e.get(u),p=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new Hc(i)),g=m?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let x=u.image;return m&&x&&x.height>0||_&&x&&c(x)?(n===null&&(n=new Hc(i)),g=m?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function a(u,f){return f===jl?u.mapping=tr:f===Ql&&(u.mapping=zr),u}function c(u){let f=0,m=6;for(let _=0;_<m;_++)u[_]!==void 0&&f++;return f===m}function l(u){let f=u.target;f.removeEventListener("dispose",l);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function xb(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ao("WebGLRenderer: "+n+" extension not supported."),s}}}function yb(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){c(m.target)}function c(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let _=r.get(m);_&&(t.remove(_),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function l(m,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function h(m){let _=m.attributes;for(let g in _)t.update(_[g],i.ARRAY_BUFFER)}function d(m){let _=m.index,g=m.attributes.position,p=0;if(g===void 0)return;let x=_!==null?_.array.length:g.array.length/3-1,y=g.count>=65535?ko:Fo,v=new y(Math.ceil(x/3)*6,1),M=v.array;if(_!==null){let b=_.array;p=_.version;for(let w=0,R=0;w<x;w+=3){let A=b[w+0],N=b[w+1],D=b[w+2];M[R++]=A,M[R++]=N,M[R++]=N,M[R++]=D,M[R++]=D,M[R++]=A}}else{p=g.version;for(let b=0,w=0;b<x;b+=3){let R=b+0,A=b+1,N=b+2;M[w++]=R,M[w++]=A,M[w++]=A,M[w++]=N,M[w++]=N,M[w++]=R}}v.version=p;let S=r.get(m);S&&t.remove(S),r.set(m,v)}function u(m){let _=r.get(m);if(_){let g=m.index;g!==null&&_.version<g.version&&d(m)}else d(m);return r.get(m)}function f(){for(let m in s){let _=s[m].deref();_!==void 0&&c(_)}}return{get:l,update:h,getWireframeAttribute:u,dispose:f}}function vb(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,u){i.drawElements(n,u,r,d*o),e.update(u,n,1)}function l(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*o,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let _=0;for(let g=0;g<f;g++)_+=u[g];e.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function bb(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Xt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Mb(i,t,e){let n=new WeakMap,s=new He;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let R=function(){b.dispose(),n.delete(a),a.removeEventListener("dispose",R)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],y=0;f===!0&&(y=1),m===!0&&(y=2),_===!0&&(y=3);let v=a.attributes.position.count*y,M=1;v>t.maxTextureSize&&(M=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let S=new Float32Array(v*M*4*d),b=new No(S,v,M,d);b.type=si,b.needsUpdate=!0;let w=y*4;for(let A=0;A<d;A++){let N=g[A],D=p[A],V=x[A],I=v*M*4*A;for(let q=0;q<N.count;q++){let tt=q*w;f===!0&&(s.fromBufferAttribute(N,q),S[I+tt+0]=s.x,S[I+tt+1]=s.y,S[I+tt+2]=s.z,S[I+tt+3]=0),m===!0&&(s.fromBufferAttribute(D,q),S[I+tt+4]=s.x,S[I+tt+5]=s.y,S[I+tt+6]=s.z,S[I+tt+7]=0),_===!0&&(s.fromBufferAttribute(V,q),S[I+tt+8]=s.x,S[I+tt+9]=s.y,S[I+tt+10]=s.z,S[I+tt+11]=V.itemSize===4?s.w:1)}}u={count:d,texture:b,size:new Ot(v,M)},n.set(a,u),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];let m=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Sb(i,t,e,n,s){let r=new WeakMap;function o(l){let h=s.render.frame,d=l.geometry,u=t.get(l,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var wb={[Ru]:"LINEAR_TONE_MAPPING",[Cu]:"REINHARD_TONE_MAPPING",[Pu]:"CINEON_TONE_MAPPING",[Iu]:"ACES_FILMIC_TONE_MAPPING",[Du]:"AGX_TONE_MAPPING",[na]:"NEUTRAL_TONE_MAPPING",[Lu]:"CUSTOM_TONE_MAPPING"};function Eb(i,t,e,n,s,r){let o=new $n(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new tn;h.setAttribute("position",new ee([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ee([0,2,0,0,2,0],2));let d=new Fl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new oe(h,d),f=new Qo(-1,1,1,-1,0,1),m=null,_=null,g=!1,p,x=null,y=[],v=!1;this.setSize=function(M,S){o.setSize(M,S),a!==null&&a.setSize(M,S),c!==null&&c.setSize(M,S);for(let b=0;b<y.length;b++){let w=y[b];w.setSize&&w.setSize(M,S)}},this.setEffects=function(M){y=M,v=y.length>0&&y[0].isRenderPass===!0;let S=o.width,b=o.height;y.length>0&&a===null&&(a=new $n(S,b,{type:gi,depthBuffer:!1,stencilBuffer:!1}),c=new $n(S,b,{type:gi,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&y.some(R=>R.needsDepthTexture===!0);w!==(o.depthTexture!==null)&&(w===!0&&l===null&&(l=new qi(S,b),r===!0&&(l.format=Ji,l.type=er)),o.dispose(),o.depthTexture=w?l:null,o.resolveDepthBuffer=w,o.storeMultisampledDepthBuffer=w);for(let R=0;R<y.length;R++){let A=y[R];A.setSize&&A.setSize(S,b),w&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(l)}},this.begin=function(M,S){if(g||M.toneMapping===Ai&&y.length===0)return!1;if(x=S,S!==null){let b=S.width,w=S.height;(o.width!==b||o.height!==w)&&this.setSize(b,w)}return v===!1&&M.setRenderTarget(o),p=M.toneMapping,M.toneMapping=Ai,!0},this.hasRenderPass=function(){return v},this.end=function(M,S){M.toneMapping=p,g=!0;let b=o,w=a;for(let R=0;R<y.length;R++){let A=y[R];A.enabled!==!1&&(A.render(M,w,b,S),A.needsSwap!==!1&&(b=w,w=w===a?c:a))}if(m!==M.outputColorSpace||_!==M.toneMapping){m=M.outputColorSpace,_=M.toneMapping,d.defines={},ce.getTransfer(m)===ve&&(d.defines.SRGB_TRANSFER="");let R=wb[_];R&&(d.defines[R]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=b.texture,M.setRenderTarget(x),M.render(u,f),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Am=new On,Rm=new qi(1,1),Cm=new Go(1),Pm=new No,Im=new Nl,Lm=new Ho,om=[],am=[],lm=new Float32Array(16),cm=new Float32Array(9),hm=new Float32Array(4);function Wr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=om[s];if(r===void 0&&(r=new Float32Array(s),om[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function on(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function an(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Vc(i,t){let e=am[t];e===void 0&&(e=new Int32Array(t),am[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Tb(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Ab(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2fv(this.addr,t),an(e,t)}}function Rb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(on(e,t))return;i.uniform3fv(this.addr,t),an(e,t)}}function Cb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4fv(this.addr,t),an(e,t)}}function Pb(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),an(e,t)}else{if(on(e,n))return;hm.set(n),i.uniformMatrix2fv(this.addr,!1,hm),an(e,n)}}function Ib(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),an(e,t)}else{if(on(e,n))return;cm.set(n),i.uniformMatrix3fv(this.addr,!1,cm),an(e,n)}}function Lb(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),an(e,t)}else{if(on(e,n))return;lm.set(n),i.uniformMatrix4fv(this.addr,!1,lm),an(e,n)}}function Db(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Nb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2iv(this.addr,t),an(e,t)}}function Ub(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;i.uniform3iv(this.addr,t),an(e,t)}}function Ob(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4iv(this.addr,t),an(e,t)}}function Fb(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function kb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2uiv(this.addr,t),an(e,t)}}function Bb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;i.uniform3uiv(this.addr,t),an(e,t)}}function zb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4uiv(this.addr,t),an(e,t)}}function Wc(i){return i.version===0&&(i.compareFunction=Vu,i.needsUpdate=!0),i}function Hb(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Wc(Rm):r=Am,e.setTexture2D(t||r,s)}function Gb(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Im,s)}function Vb(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Wc(Cm):r=Lm,e.setTextureCube(t||r,s)}function Wb(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Pm,s)}function Xb(i){switch(i){case 5126:return Tb;case 35664:return Ab;case 35665:return Rb;case 35666:return Cb;case 35674:return Pb;case 35675:return Ib;case 35676:return Lb;case 5124:case 35670:return Db;case 35667:case 35671:return Nb;case 35668:case 35672:return Ub;case 35669:case 35673:return Ob;case 5125:return Fb;case 36294:return kb;case 36295:return Bb;case 36296:return zb;case 35678:case 36198:case 36298:case 36306:case 35682:return Hb;case 35679:case 36299:case 36307:return Gb;case 35680:case 36300:case 36308:case 36293:return Vb;case 36289:case 36303:case 36311:case 36292:return Wb}}function $b(i,t){i.uniform1fv(this.addr,t)}function qb(i,t){let e=Wr(t,this.size,2);i.uniform2fv(this.addr,e)}function Yb(i,t){let e=Wr(t,this.size,3);i.uniform3fv(this.addr,e)}function Zb(i,t){let e=Wr(t,this.size,4);i.uniform4fv(this.addr,e)}function Kb(i,t){let e=Wr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Jb(i,t){let e=Wr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function jb(i,t){let e=Wr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Qb(i,t){i.uniform1iv(this.addr,t)}function tM(i,t){i.uniform2iv(this.addr,t)}function eM(i,t){i.uniform3iv(this.addr,t)}function nM(i,t){i.uniform4iv(this.addr,t)}function iM(i,t){i.uniform1uiv(this.addr,t)}function sM(i,t){i.uniform2uiv(this.addr,t)}function rM(i,t){i.uniform3uiv(this.addr,t)}function oM(i,t){i.uniform4uiv(this.addr,t)}function aM(i,t,e){let n=this.cache,s=t.length,r=Vc(e,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Wc(Rm):o=Am;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function lM(i,t,e){let n=this.cache,s=t.length,r=Vc(e,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Im,r[o])}function cM(i,t,e){let n=this.cache,s=t.length,r=Vc(e,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Wc(Cm):o=Lm;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function hM(i,t,e){let n=this.cache,s=t.length,r=Vc(e,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Pm,r[o])}function uM(i){switch(i){case 5126:return $b;case 35664:return qb;case 35665:return Yb;case 35666:return Zb;case 35674:return Kb;case 35675:return Jb;case 35676:return jb;case 5124:case 35670:return Qb;case 35667:case 35671:return tM;case 35668:case 35672:return eM;case 35669:case 35673:return nM;case 5125:return iM;case 36294:return sM;case 36295:return rM;case 36296:return oM;case 35678:case 36198:case 36298:case 36306:case 35682:return aM;case 35679:case 36299:case 36307:return lM;case 35680:case 36300:case 36308:case 36293:return cM;case 36289:case 36303:case 36311:case 36292:return hM}}var ed=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Xb(e.type)}},nd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=uM(e.type)}},id=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Qu=/(\w+)(\])?(\[|\.)?/g;function um(i,t){i.seq.push(t),i.map[t.id]=t}function dM(i,t,e){let n=i.name,s=n.length;for(Qu.lastIndex=0;;){let r=Qu.exec(n),o=Qu.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){um(e,l===void 0?new ed(a,i,t):new nd(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new id(a),um(e,d)),e=d}}}var Vr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);dM(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function dm(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var fM=37297,pM=0;function mM(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var fm=new Yt;function gM(i){ce._getMatrix(fm,ce.workingColorSpace,i);let t=`mat3( ${fm.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(i)){case Lo:return[t,"LinearTransferOETF"];case ve:return[t,"sRGBTransferOETF"];default:return Wt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function pm(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+mM(i.getShaderSource(t),a)}else return r}function _M(i,t){let e=gM(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var xM={[Ru]:"Linear",[Cu]:"Reinhard",[Pu]:"Cineon",[Iu]:"ACESFilmic",[Du]:"AgX",[na]:"Neutral",[Lu]:"Custom"};function yM(i,t){let e=xM[t];return e===void 0?(Wt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var zc=new F;function vM(){ce.getLuminanceCoefficients(zc);let i=zc.x.toFixed(4),t=zc.y.toFixed(4),e=zc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function bM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ua).join(`
`)}function MM(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function SM(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ua(i){return i!==""}function mm(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function gm(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var wM=/^[ \t]*#include +<([\w\d./]+)>/gm;function sd(i){return i.replace(wM,EM)}function EM(i,t){let e=ie[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return sd(e)}var TM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _m(i){return i.replace(TM,AM)}function AM(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xm(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var RM={[Js]:"SHADOWMAP_TYPE_PCF",[kr]:"SHADOWMAP_TYPE_VSM"};function CM(i){return RM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var PM={[zr]:"ENVMAP_MODE_REFRACTION"};function IM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":PM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var LM={[Au]:"ENVMAP_BLENDING_MULTIPLY",[Pp]:"ENVMAP_BLENDING_MIX",[Ip]:"ENVMAP_BLENDING_ADD"};function DM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":LM[i.combine]||"ENVMAP_BLENDING_NONE"}function NM(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=CM(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=IM(e),d=DM(e),u=bM(e),f=MM(r),m=s.createProgram(),_,g,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ua).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ua).join(`
`),g.length>0&&(g+=`
`)):(_=[xm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ua).join(`
`),g=[xm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ai?"#define TONE_MAPPING":"",e.toneMapping!==Ai?ie.tonemapping_pars_fragment:"",e.toneMapping!==Ai?yM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,_M("linearToOutputTexel",e.outputColorSpace),vM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ua).join(`
`)),o=sd(o),o=mm(o,e),o=gm(o,e),a=sd(a),a=mm(a,e),a=gm(a,e),o=_m(o),a=_m(a),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",e.glslVersion===Wu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Wu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=p+_+o,y=p+g+a,v=dm(s,s.VERTEX_SHADER,x),M=dm(s,s.FRAGMENT_SHADER,y);s.attachShader(m,v),s.attachShader(m,M),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function S(A){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(m)||"",D=s.getShaderInfoLog(v)||"",V=s.getShaderInfoLog(M)||"",I=N.trim(),q=D.trim(),tt=V.trim(),C=!0,X=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(C=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,v,M);else{let G=pm(s,v,"vertex"),j=pm(s,M,"fragment");Xt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+I+`
`+G+`
`+j)}else I!==""?Wt("WebGLProgram: Program Info Log:",I):(q===""||tt==="")&&(X=!1);X&&(A.diagnostics={runnable:C,programLog:I,vertexShader:{log:q,prefix:_},fragmentShader:{log:tt,prefix:g}})}s.deleteShader(v),s.deleteShader(M),b=new Vr(s,m),w=SM(s,m)}let b;this.getUniforms=function(){return b===void 0&&S(this),b};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(m,fM)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=pM++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=v,this.fragmentShader=M,this}var UM=0,rd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new od(t),e.set(t,n)),n}},od=class{constructor(t){this.id=UM++,this.code=t,this.usedTimes=0}};function OM(i){return i===Ts||i===la||i===ca}function FM(i,t,e,n,s,r){let o=new Dr,a=new rd,c=new Set,l=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,w,R,A,N,D){let V=A.fog,I=N.geometry,q=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?A.environment:null,tt=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,C=t.get(b.envMap||q,tt),X=u[b.type],G=n.precision;b.precision!==null&&(G=n.getMaxPrecision(b.precision),G!==b.precision&&Wt("WebGLProgram.getParameters:",b.precision,"not supported, using",G,"instead."));let j=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,Q=j!==void 0?j.length:0,U=0;I.morphAttributes.position!==void 0&&(U=1),I.morphAttributes.normal!==void 0&&(U=2),I.morphAttributes.color!==void 0&&(U=3);let ut,B,it,W;if(X){let At=Ci[X];ut=At.vertexShader,B=At.fragmentShader}else{ut=b.vertexShader,B=b.fragmentShader;let At=a.getVertexShaderStage(b),we=a.getFragmentShaderStage(b);a.update(b,At,we),it=At.id,W=we.id}let nt=i.getRenderTarget(),L=i.state.buffers.depth.getReversed(),$=N.isInstancedMesh===!0,rt=N.isBatchedMesh===!0,J=!!b.map,ct=!!b.matcap,Mt=!!C,mt=Mt&&C.isPMREMTexture===!0,Bt=!!b.aoMap,Lt=!!b.lightMap,_t=!!b.bumpMap&&b.wireframe===!1,Ft=!!b.normalMap,ge=!!b.displacementMap,qt=!!b.emissiveMap,pe=!!b.metalnessMap,ue=!!b.roughnessMap,jt=b.anisotropy>0,H=b.clearcoat>0,Pe=b.diffuseRoughness>0,me=b.dispersion>0,_e=b.retroreflectivity>0,Tt=b.iridescence>0,Fe=b.sheen>0,Gt=b.transmission>0,zt=jt&&!!b.anisotropyMap,P=H&&!!b.clearcoatMap,E=H&&!!b.clearcoatNormalMap,Z=H&&!!b.clearcoatRoughnessMap,ft=Pe&&!!b.diffuseRoughnessMap,ht=Tt&&!!b.iridescenceMap,xt=Tt&&!!b.iridescenceThicknessMap,wt=Fe&&!!b.sheenColorMap,ot=Fe&&!!b.sheenRoughnessMap,at=!!b.specularMap,vt=!!b.specularColorMap,O=!!b.specularIntensityMap,lt=Gt&&!!b.transmissionMap,st=Gt&&!!b.thicknessMap,bt=!!b.gradientMap,gt=!!b.alphaMap,yt=b.alphaTest>0,Ht=!!b.alphaHash,ne=!!b.extensions,pt=Ai;b.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(pt=i.toneMapping);let Vt=mt?C.isCompressedCubeTexture?C.image[0].mipmaps:C.mipmaps:null,Qt={shaderID:X,shaderType:b.type,shaderName:b.name,vertexShader:ut,fragmentShader:B,defines:b.defines,customVertexShaderID:it,customFragmentShaderID:W,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:G,batching:rt,batchingColor:rt&&N._colorsTexture!==null,instancing:$,instancingColor:$&&N.instanceColor!==null,instancingMorph:$&&N.morphTexture!==null,outputColorSpace:nt===null?i.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:ce.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:J,matcap:ct,envMap:Mt,envMapMode:Mt&&C.mapping,envMapPMREM:mt,envMapMaxLod:mt?Vt.length-1:null,envMapSize:mt?Vt[0].width:null,aoMap:Bt,lightMap:Lt,bumpMap:_t,normalMap:Ft,displacementMap:ge,emissiveMap:qt,normalMapObjectSpace:Ft&&b.normalMapType===Np,normalMapTangentSpace:Ft&&b.normalMapType===kc,packedNormalMap:Ft&&b.normalMapType===kc&&OM(b.normalMap.format),metalnessMap:pe,roughnessMap:ue,anisotropy:jt,anisotropyMap:zt,clearcoat:H,clearcoatMap:P,clearcoatNormalMap:E,clearcoatRoughnessMap:Z,diffuseRoughness:Pe,diffuseRoughnessMap:ft,dispersion:me,retroreflection:_e,iridescence:Tt,iridescenceMap:ht,iridescenceThicknessMap:xt,sheen:Fe,sheenColorMap:wt,sheenRoughnessMap:ot,specularMap:at,specularColorMap:vt,specularIntensityMap:O,transmission:Gt,transmissionMap:lt,thicknessMap:st,gradientMap:bt,opaque:b.transparent===!1&&b.blending===Br&&b.alphaToCoverage===!1,alphaMap:gt,alphaTest:yt,alphaHash:Ht,combine:b.combine,mapUv:J&&f(b.map.channel),aoMapUv:Bt&&f(b.aoMap.channel),lightMapUv:Lt&&f(b.lightMap.channel),bumpMapUv:_t&&f(b.bumpMap.channel),normalMapUv:Ft&&f(b.normalMap.channel),displacementMapUv:ge&&f(b.displacementMap.channel),emissiveMapUv:qt&&f(b.emissiveMap.channel),metalnessMapUv:pe&&f(b.metalnessMap.channel),roughnessMapUv:ue&&f(b.roughnessMap.channel),anisotropyMapUv:zt&&f(b.anisotropyMap.channel),clearcoatMapUv:P&&f(b.clearcoatMap.channel),clearcoatNormalMapUv:E&&f(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&f(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ft&&f(b.diffuseRoughnessMap.channel),iridescenceMapUv:ht&&f(b.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&f(b.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&f(b.sheenColorMap.channel),sheenRoughnessMapUv:ot&&f(b.sheenRoughnessMap.channel),specularMapUv:at&&f(b.specularMap.channel),specularColorMapUv:vt&&f(b.specularColorMap.channel),specularIntensityMapUv:O&&f(b.specularIntensityMap.channel),transmissionMapUv:lt&&f(b.transmissionMap.channel),thicknessMapUv:st&&f(b.thicknessMap.channel),alphaMapUv:gt&&f(b.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Ft||jt),vertexNormals:!!I.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!I.attributes.uv&&(J||gt),fog:!!V,useFog:b.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||I.attributes.normal===void 0&&Ft===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:L,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:U,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:D.filter(At=>At.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:pt,decodeVideoTexture:J&&b.map.isVideoTexture===!0&&ce.getTransfer(b.map.colorSpace)===ve,decodeVideoTextureEmissive:qt&&b.emissiveMap.isVideoTexture===!0&&ce.getTransfer(b.emissiveMap.colorSpace)===ve,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ti,flipSided:b.side===Fn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:ne&&b.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ne&&b.extensions.multiDraw===!0||rt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Qt.vertexUv1s=c.has(1),Qt.vertexUv2s=c.has(2),Qt.vertexUv3s=c.has(3),c.clear(),Qt}function _(b){let w=[];if(b.shaderID?w.push(b.shaderID):(w.push(b.customVertexShaderID),w.push(b.customFragmentShaderID)),b.defines!==void 0)for(let R in b.defines)w.push(R),w.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(g(w,b),p(w,b),w.push(i.outputColorSpace)),w.push(b.customProgramCacheKey),w.join()}function g(b,w){b.push(w.precision),b.push(w.outputColorSpace),b.push(w.envMapMode),b.push(w.envMapPMREM),b.push(w.envMapMaxLod),b.push(w.envMapSize),b.push(w.mapUv),b.push(w.alphaMapUv),b.push(w.lightMapUv),b.push(w.aoMapUv),b.push(w.bumpMapUv),b.push(w.normalMapUv),b.push(w.displacementMapUv),b.push(w.emissiveMapUv),b.push(w.metalnessMapUv),b.push(w.roughnessMapUv),b.push(w.anisotropyMapUv),b.push(w.clearcoatMapUv),b.push(w.clearcoatNormalMapUv),b.push(w.clearcoatRoughnessMapUv),b.push(w.diffuseRoughnessMapUv),b.push(w.iridescenceMapUv),b.push(w.iridescenceThicknessMapUv),b.push(w.sheenColorMapUv),b.push(w.sheenRoughnessMapUv),b.push(w.specularMapUv),b.push(w.specularColorMapUv),b.push(w.specularIntensityMapUv),b.push(w.transmissionMapUv),b.push(w.thicknessMapUv),b.push(w.combine),b.push(w.fogExp2),b.push(w.sizeAttenuation),b.push(w.morphTargetsCount),b.push(w.numSunLights),b.push(w.numDirLights),b.push(w.numPointLights),b.push(w.numSpotLights),b.push(w.numSpotLightMaps),b.push(w.numHemiLights),b.push(w.numRectAreaLights),b.push(w.numSunLightShadows),b.push(w.numDirLightShadows),b.push(w.numPointLightShadows),b.push(w.numSpotLightShadows),b.push(w.numSpotLightShadowsWithMaps),b.push(w.numLightProbes),b.push(w.numLightProbeGrids),b.push(w.shadowMapType),b.push(w.toneMapping),b.push(w.numClippingPlanes),b.push(w.numClipIntersection),b.push(w.depthPacking)}function p(b,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),b.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),b.push(o.mask)}function x(b){let w=u[b.type],R;if(w){let A=Ci[w];R=Qp.clone(A.uniforms)}else R=b.uniforms;return R}function y(b,w){let R=h.get(w);return R!==void 0?++R.usedTimes:(R=new NM(i,w,b,s),l.push(R),h.set(w,R)),R}function v(b){if(--b.usedTimes===0){let w=l.indexOf(b);l[w]=l[l.length-1],l.pop(),h.delete(b.cacheKey),b.destroy()}}function M(b){a.remove(b)}function S(){a.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:x,acquireProgram:y,releaseProgram:v,releaseShaderCache:M,programs:l,dispose:S}}function kM(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function BM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function ym(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function vm(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,m,_,g,p){let x=i[t];return x===void 0?(x={id:u.id,object:u,geometry:f,material:m,materialVariant:o(u),groupOrder:_,renderOrder:u.renderOrder,z:g,group:p},i[t]=x):(x.id=u.id,x.object=u,x.geometry=f,x.material=m,x.materialVariant=o(u),x.groupOrder=_,x.renderOrder=u.renderOrder,x.z=g,x.group=p),t++,x}function c(u,f,m,_,g,p,x){x.reversedDepth===!0&&(g=-g);let y=a(u,f,m,_,g,p);m.transmission>0?n.push(y):m.transparent===!0?s.push(y):e.push(y)}function l(u,f,m,_,g,p){let x=a(u,f,m,_,g,p);m.transmission>0?n.unshift(x):m.transparent===!0?s.unshift(x):e.unshift(x)}function h(u,f){e.length>1&&e.sort(u||BM),n.length>1&&n.sort(f||ym),s.length>1&&s.sort(f||ym)}function d(){for(let u=t,f=i.length;u<f;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:d,sort:h}}function zM(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new vm,i.set(n,[o])):s>=r.length?(o=new vm,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function HM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new Pt};break;case"SpotLight":e={position:new F,direction:new F,color:new Pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Pt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Pt,groundColor:new Pt};break;case"RectAreaLight":e={color:new Pt,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function GM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var VM=0;function WM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function XM(i){let t=new HM,e=GM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new F);let s=new F,r=new te,o=new te;function a(l){let h=0,d=0,u=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let f=0,m=0,_=0,g=0,p=0,x=0,y=0,v=0,M=0,S=0,b=0,w=0,R=0,A=0;l.sort(WM);for(let D=0,V=l.length;D<V;D++){let I=l[D],q=I.color,tt=I.intensity,C=I.distance,X=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Ts?X=I.shadow.map.texture:X=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=q.r*tt,d+=q.g*tt,u+=q.b*tt;else if(I.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(I.sh.coefficients[G],tt);A++}else if(I.isSunLight){let G=t.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let j=I.shadow,Q=e.get(I);Q.shadowIntensity=j.intensity,Q.shadowBias=j.bias,Q.shadowNormalBias=j.normalBias,Q.shadowRadius=j.radius,Q.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),n.sunShadow[m]=Q,n.sunShadowMap[m]=X;let U=j.getViewportCount();for(let ut=0;ut<U;ut++)n.sunShadowMatrix[_+ut]=j.getMatrix(ut),n.sunShadowCascade[_+ut]=j._cascadeData[ut];_+=U,m++}n.sun[f]=G,f++}else if(I.isDirectionalLight){let G=t.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let j=I.shadow,Q=e.get(I);Q.shadowIntensity=j.intensity,Q.shadowBias=j.bias,Q.shadowNormalBias=j.normalBias,Q.shadowRadius=j.radius,Q.shadowMapSize=j.mapSize,n.directionalShadow[g]=Q,n.directionalShadowMap[g]=X,n.directionalShadowMatrix[g]=I.shadow.matrix,M++}n.directional[g]=G,g++}else if(I.isSpotLight){let G=t.get(I);G.position.setFromMatrixPosition(I.matrixWorld),G.color.copy(q).multiplyScalar(tt),G.distance=C,G.coneCos=Math.cos(I.angle),G.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),G.decay=I.decay,n.spot[x]=G;let j=I.shadow;if(I.map&&(n.spotLightMap[w]=I.map,w++,j.updateMatrices(I),I.castShadow&&R++),n.spotLightMatrix[x]=j.matrix,I.castShadow){let Q=e.get(I);Q.shadowIntensity=j.intensity,Q.shadowBias=j.bias,Q.shadowNormalBias=j.normalBias,Q.shadowRadius=j.radius,Q.shadowMapSize=j.mapSize,n.spotShadow[x]=Q,n.spotShadowMap[x]=X,b++}x++}else if(I.isRectAreaLight){let G=t.get(I);G.color.copy(q).multiplyScalar(tt),G.halfWidth.set(I.width*.5,0,0),G.halfHeight.set(0,I.height*.5,0),n.rectArea[y]=G,y++}else if(I.isPointLight){let G=t.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),G.distance=I.distance,G.decay=I.decay,I.castShadow){let j=I.shadow,Q=e.get(I);Q.shadowIntensity=j.intensity,Q.shadowBias=j.bias,Q.shadowNormalBias=j.normalBias,Q.shadowRadius=j.radius,Q.shadowMapSize=j.mapSize,Q.shadowCameraNear=j.camera.near,Q.shadowCameraFar=j.camera.far,n.pointShadow[p]=Q,n.pointShadowMap[p]=X,n.pointShadowMatrix[p]=I.shadow.matrix,S++}n.point[p]=G,p++}else if(I.isHemisphereLight){let G=t.get(I);G.skyColor.copy(I.color).multiplyScalar(tt),G.groundColor.copy(I.groundColor).multiplyScalar(tt),n.hemi[v]=G,v++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Rt.LTC_FLOAT_1,n.rectAreaLTC2=Rt.LTC_FLOAT_2):(n.rectAreaLTC1=Rt.LTC_HALF_1,n.rectAreaLTC2=Rt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let N=n.hash;(N.sunLength!==f||N.directionalLength!==g||N.pointLength!==p||N.spotLength!==x||N.rectAreaLength!==y||N.hemiLength!==v||N.numSunShadows!==m||N.numDirectionalShadows!==M||N.numPointShadows!==S||N.numSpotShadows!==b||N.numSpotMaps!==w||N.numLightProbes!==A)&&(n.sun.length=f,n.directional.length=g,n.spot.length=x,n.rectArea.length=y,n.point.length=p,n.hemi.length=v,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=b,n.spotShadowMap.length=b,n.spotLightMatrix.length=b+w-R,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=A,N.sunLength=f,N.directionalLength=g,N.pointLength=p,N.spotLength=x,N.rectAreaLength=y,N.hemiLength=v,N.numSunShadows=m,N.numDirectionalShadows=M,N.numPointShadows=S,N.numSpotShadows=b,N.numSpotMaps=w,N.numLightProbes=A,n.version=VM++)}function c(l,h){let d=0,u=0,f=0,m=0,_=0,g=0,p=h.matrixWorldInverse;for(let x=0,y=l.length;x<y;x++){let v=l[x];if(v.isSunLight){let M=n.sun[d];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(p),d++}else if(v.isDirectionalLight){let M=n.directional[u];M.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),u++}else if(v.isSpotLight){let M=n.spot[m];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(p),M.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),m++}else if(v.isRectAreaLight){let M=n.rectArea[_];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(p),o.identity(),r.copy(v.matrixWorld),r.premultiply(p),o.extractRotation(r),M.halfWidth.set(v.width*.5,0,0),M.halfHeight.set(0,v.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),_++}else if(v.isPointLight){let M=n.point[f];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(p),f++}else if(v.isHemisphereLight){let M=n.hemi[g];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(p),g++}}}return{setup:a,setupView:c,state:n}}function bm(i){let t=new XM(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):e.push(d)}function a(d){n.push(d)}function c(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function l(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function $M(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new bm(i),t.set(s,[a])):r>=o.length?(a=new bm(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var qM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,YM=`uniform sampler2D shadow_pass;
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
}`,ZM=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],KM=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Mm=new te,ha=new F,td=new F;function JM(i,t,e){let n=new xs,s=new Ot,r=new Ot,o=new He,a=new kl,c=new Bl,l={},h=e.maxTextureSize,d={[Es]:Fn,[Fn]:Es,[Ti]:Ti},u=new ni({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ot},radius:{value:4}},vertexShader:qM,fragmentShader:YM}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new tn;m.setAttribute("position",new yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new oe(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Js;let p=this.type;this.render=function(S,b,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===up&&(Wt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Js);let R=i.getRenderTarget(),A=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),D=i.state;D.setBlending(js),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let V=p!==this.type;V&&b.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(q=>q.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,q=S.length;I<q;I++){let tt=S[I],C=tt.shadow;if(C===void 0){Wt("WebGLShadowMap:",tt,"has no shadow.");continue}if(C.autoUpdate===!1&&C.needsUpdate===!1)continue;s.copy(C.mapSize);let X=C.getFrameExtents();s.multiply(X),r.copy(C.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/X.x),s.x=r.x*X.x,C.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/X.y),s.y=r.y*X.y,C.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(C.camera._reversedDepth=G,C.map===null||V===!0){if(C.map!==null&&(C.map.depthTexture!==null&&(C.map.depthTexture.dispose(),C.map.depthTexture=null),C.map.dispose()),this.type===kr){if(tt.isPointLight){Wt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}C.map=new $n(s.x,s.y,{format:Ts,type:gi,minFilter:Un,magFilter:Un,generateMipmaps:!1}),C.map.texture.name=tt.name+".shadowMap",C.map.depthTexture=new qi(s.x,s.y,si),C.map.depthTexture.name=tt.name+".shadowMapDepth",C.map.depthTexture.format=Xi,C.map.depthTexture.compareFunction=null,C.map.depthTexture.minFilter=mn,C.map.depthTexture.magFilter=mn}else tt.isPointLight?(C.map=new da(s.x),C.map.depthTexture=new Go(s.x,mi)):(C.map=new $n(s.x,s.y),C.map.depthTexture=new qi(s.x,s.y,mi)),C.map.depthTexture.name=tt.name+".shadowMap",C.map.depthTexture.format=Xi,this.type===Js?(C.map.depthTexture.compareFunction=G?Gu:Hu,C.map.depthTexture.minFilter=Un,C.map.depthTexture.magFilter=Un):(C.map.depthTexture.compareFunction=null,C.map.depthTexture.minFilter=mn,C.map.depthTexture.magFilter=mn);C.camera.updateProjectionMatrix()}C.map.isWebGLCubeRenderTarget!==!0&&(C.map.width!==s.x||C.map.height!==s.y)&&C.map.setSize(s.x,s.y);let j=C.map.isWebGLCubeRenderTarget?6:C.getViewportCount();tt.isPointLight!==!0&&C.updateMatrices(tt,w);let Q=(C.camera.layers.mask&4294967294)!==0?C.camera.layers:w.layers;for(let U=0;U<j;U++){let ut=C.getCamera(U);if(tt.isPointLight){let B=C.camera,it=C.matrix,W=tt.distance||B.far;W!==B.far&&(B.far=W,B.updateProjectionMatrix()),ha.setFromMatrixPosition(tt.matrixWorld),B.position.copy(ha),td.copy(B.position),td.add(ZM[U]),B.up.copy(KM[U]),B.lookAt(td),B.updateMatrixWorld(),it.makeTranslation(-ha.x,-ha.y,-ha.z),Mm.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),C._frustum.setFromProjectionMatrix(Mm,B.coordinateSystem,B.reversedDepth)}if(C.map.isWebGLCubeRenderTarget)i.setRenderTarget(C.map,U),i.clear();else{U===0&&(i.setRenderTarget(C.map),i.clear());let B=C.getViewport(U);o.set(r.x*B.x,r.y*B.y,r.x*B.z,r.y*B.w),D.viewport(o)}n=C.getFrustum(U),v(b,w,ut,tt,Q,this.type)}C.isPointLightShadow!==!0&&this.type===kr&&x(C,w),C.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(R,A,N)};function x(S,b){let w=t.update(_);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new $n(s.x,s.y,{format:Ts,type:gi}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(b,null,w,u,_,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(b,null,w,f,_,null)}function y(S,b,w,R){let A=null,N=w.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(N!==void 0)A=N;else if(A=w.isPointLight===!0?c:a,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let D=A.uuid,V=b.uuid,I=l[D];I===void 0&&(I={},l[D]=I);let q=I[V];q===void 0&&(q=A.clone(),I[V]=q,b.addEventListener("dispose",M)),A=q}if(A.visible=b.visible,A.wireframe=b.wireframe,R===kr?A.side=b.shadowSide!==null?b.shadowSide:b.side:A.side=b.shadowSide!==null?b.shadowSide:d[b.side],A.alphaMap=b.alphaMap,A.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,A.map=b.map,A.clipShadows=b.clipShadows,A.clippingPlanes=b.clippingPlanes,A.clipIntersection=b.clipIntersection,A.displacementMap=b.displacementMap,A.displacementScale=b.displacementScale,A.displacementBias=b.displacementBias,A.wireframeLinewidth=b.wireframeLinewidth,A.linewidth=b.linewidth,w.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let D=i.properties.get(A);D.light=w}return A}function v(S,b,w,R,A,N){if(S.visible===!1)return;if(S.layers.test(A)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&N===kr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,S.matrixWorld);let I=t.update(S),q=S.material;if(Array.isArray(q)){let tt=I.groups;for(let C=0,X=tt.length;C<X;C++){let G=tt[C],j=q[G.materialIndex];if(j&&j.visible){let Q=y(S,j,R,N);S.onBeforeShadow(i,S,b,w,I,Q,G),i.renderBufferDirect(w,null,I,Q,S,G),S.onAfterShadow(i,S,b,w,I,Q,G)}}}else if(q.visible){let tt=y(S,q,R,N);S.onBeforeShadow(i,S,b,w,I,tt,null),i.renderBufferDirect(w,null,I,tt,S,null),S.onAfterShadow(i,S,b,w,I,tt,null)}}let V=S.children;for(let I=0,q=V.length;I<q;I++)v(V[I],b,w,R,A,N)}function M(S){S.target.removeEventListener("dispose",M);for(let w in l){let R=l[w],A=S.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function jM(i,t){function e(){let O=!1,lt=new He,st=null,bt=new He(0,0,0,0);return{setMask:function(gt){st!==gt&&!O&&(i.colorMask(gt,gt,gt,gt),st=gt)},setLocked:function(gt){O=gt},setClear:function(gt,yt,Ht,ne,pt){pt===!0&&(gt*=ne,yt*=ne,Ht*=ne),lt.set(gt,yt,Ht,ne),bt.equals(lt)===!1&&(i.clearColor(gt,yt,Ht,ne),bt.copy(lt))},reset:function(){O=!1,st=null,bt.set(-1,0,0,0)}}}function n(){let O=!1,lt=!1,st=null,bt=null,gt=null;return{setReversed:function(yt){if(lt!==yt){let Ht=t.get("EXT_clip_control");yt?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT),lt=yt;let ne=gt;gt=null,this.setClear(ne)}},getReversed:function(){return lt},setTest:function(yt){yt?L(i.DEPTH_TEST):$(i.DEPTH_TEST)},setMask:function(yt){st!==yt&&!O&&(i.depthMask(yt),st=yt)},setFunc:function(yt){if(lt&&(yt=Xp[yt]),bt!==yt){switch(yt){case Ml:i.depthFunc(i.NEVER);break;case Sl:i.depthFunc(i.ALWAYS);break;case wl:i.depthFunc(i.LESS);break;case Rr:i.depthFunc(i.LEQUAL);break;case El:i.depthFunc(i.EQUAL);break;case Tl:i.depthFunc(i.GEQUAL);break;case Al:i.depthFunc(i.GREATER);break;case Rl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}bt=yt}},setLocked:function(yt){O=yt},setClear:function(yt){gt!==yt&&(gt=yt,lt&&(yt=1-yt),i.clearDepth(yt))},reset:function(){O=!1,st=null,bt=null,gt=null,lt=!1}}}function s(){let O=!1,lt=null,st=null,bt=null,gt=null,yt=null,Ht=null,ne=null,pt=null;return{setTest:function(Vt){O||(Vt?L(i.STENCIL_TEST):$(i.STENCIL_TEST))},setMask:function(Vt){lt!==Vt&&!O&&(i.stencilMask(Vt),lt=Vt)},setFunc:function(Vt,Qt,At){(st!==Vt||bt!==Qt||gt!==At)&&(i.stencilFunc(Vt,Qt,At),st=Vt,bt=Qt,gt=At)},setOp:function(Vt,Qt,At){(yt!==Vt||Ht!==Qt||ne!==At)&&(i.stencilOp(Vt,Qt,At),yt=Vt,Ht=Qt,ne=At)},setLocked:function(Vt){O=Vt},setClear:function(Vt){pt!==Vt&&(i.clearStencil(Vt),pt=Vt)},reset:function(){O=!1,lt=null,st=null,bt=null,gt=null,yt=null,Ht=null,ne=null,pt=null}}}let r=new e,o=new n,a=new s,c={},l=new WeakMap,h={},d={},u={},f=new WeakMap,m=[],_=null,g=!1,p=null,x=null,y=null,v=null,M=null,S=null,b=null,w=new Pt(0,0,0),R=0,A=!1,N=null,D=null,V=null,I=null,q=null,tt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),C=!1,X=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(G)[1]),C=X>=1):G.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),C=X>=2);let j=null,Q={},U=i.getParameter(i.SCISSOR_BOX),ut=i.getParameter(i.VIEWPORT),B=new He().fromArray(U),it=new He().fromArray(ut);function W(O,lt,st,bt){let gt=new Uint8Array(4),yt=i.createTexture();i.bindTexture(O,yt),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ht=0;Ht<st;Ht++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(lt,0,i.RGBA,1,1,bt,0,i.RGBA,i.UNSIGNED_BYTE,gt):i.texImage2D(lt+Ht,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,gt);return yt}let nt={};nt[i.TEXTURE_2D]=W(i.TEXTURE_2D,i.TEXTURE_2D,1),nt[i.TEXTURE_CUBE_MAP]=W(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),nt[i.TEXTURE_2D_ARRAY]=W(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),nt[i.TEXTURE_3D]=W(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),L(i.DEPTH_TEST),o.setFunc(Rr),_t(!1),Ft(bu),L(i.CULL_FACE),Bt(js);function L(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function $(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function rt(O,lt){return u[O]!==lt?(i.bindFramebuffer(O,lt),u[O]=lt,O===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=lt),O===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=lt),!0):!1}function J(O,lt){let st=m,bt=!1;if(O){st=f.get(lt),st===void 0&&(st=[],f.set(lt,st));let gt=O.textures;if(st.length!==gt.length||st[0]!==i.COLOR_ATTACHMENT0){for(let yt=0,Ht=gt.length;yt<Ht;yt++)st[yt]=i.COLOR_ATTACHMENT0+yt;st.length=gt.length,bt=!0}}else st[0]!==i.BACK&&(st[0]=i.BACK,bt=!0);bt&&i.drawBuffers(st)}function ct(O){return _!==O?(i.useProgram(O),_=O,!0):!1}let Mt={[Qs]:i.FUNC_ADD,[fp]:i.FUNC_SUBTRACT,[pp]:i.FUNC_REVERSE_SUBTRACT};Mt[mp]=i.MIN,Mt[gp]=i.MAX;let mt={[_p]:i.ZERO,[xp]:i.ONE,[yp]:i.SRC_COLOR,[Eu]:i.SRC_ALPHA,[Ep]:i.SRC_ALPHA_SATURATE,[Sp]:i.DST_COLOR,[bp]:i.DST_ALPHA,[vp]:i.ONE_MINUS_SRC_COLOR,[Tu]:i.ONE_MINUS_SRC_ALPHA,[wp]:i.ONE_MINUS_DST_COLOR,[Mp]:i.ONE_MINUS_DST_ALPHA,[Tp]:i.CONSTANT_COLOR,[Ap]:i.ONE_MINUS_CONSTANT_COLOR,[Rp]:i.CONSTANT_ALPHA,[Cp]:i.ONE_MINUS_CONSTANT_ALPHA};function Bt(O,lt,st,bt,gt,yt,Ht,ne,pt,Vt){if(O===js){g===!0&&($(i.BLEND),g=!1);return}if(g===!1&&(L(i.BLEND),g=!0),O!==dp){if(O!==p||Vt!==A){if((x!==Qs||M!==Qs)&&(i.blendEquation(i.FUNC_ADD),x=Qs,M=Qs),Vt)switch(O){case Br:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mu:i.blendFunc(i.ONE,i.ONE);break;case Su:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case wu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Xt("WebGLState: Invalid blending: ",O);break}else switch(O){case Br:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Su:Xt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wu:Xt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xt("WebGLState: Invalid blending: ",O);break}y=null,v=null,S=null,b=null,w.set(0,0,0),R=0,p=O,A=Vt}return}gt=gt||lt,yt=yt||st,Ht=Ht||bt,(lt!==x||gt!==M)&&(i.blendEquationSeparate(Mt[lt],Mt[gt]),x=lt,M=gt),(st!==y||bt!==v||yt!==S||Ht!==b)&&(i.blendFuncSeparate(mt[st],mt[bt],mt[yt],mt[Ht]),y=st,v=bt,S=yt,b=Ht),(ne.equals(w)===!1||pt!==R)&&(i.blendColor(ne.r,ne.g,ne.b,pt),w.copy(ne),R=pt),p=O,A=!1}function Lt(O,lt){O.side===Ti?$(i.CULL_FACE):L(i.CULL_FACE);let st=O.side===Fn;lt&&(st=!st),_t(st),O.blending===Br&&O.transparent===!1?Bt(js):Bt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let bt=O.stencilWrite;a.setTest(bt),bt&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),qt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?L(i.SAMPLE_ALPHA_TO_COVERAGE):$(i.SAMPLE_ALPHA_TO_COVERAGE)}function _t(O){N!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),N=O)}function Ft(O){O!==cp?(L(i.CULL_FACE),O!==D&&(O===bu?i.cullFace(i.BACK):O===hp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):$(i.CULL_FACE),D=O}function ge(O){O!==V&&(C&&i.lineWidth(O),V=O)}function qt(O,lt,st){O?(L(i.POLYGON_OFFSET_FILL),(I!==lt||q!==st)&&(I=lt,q=st,o.getReversed()&&(lt=-lt,st=-st),i.polygonOffset(lt,st))):$(i.POLYGON_OFFSET_FILL)}function pe(O){O?L(i.SCISSOR_TEST):$(i.SCISSOR_TEST)}function ue(O){O===void 0&&(O=i.TEXTURE0+tt-1),j!==O&&(i.activeTexture(O),j=O)}function jt(O,lt,st){st===void 0&&(j===null?st=i.TEXTURE0+tt-1:st=j);let bt=Q[st];bt===void 0&&(bt={type:void 0,texture:void 0},Q[st]=bt),(bt.type!==O||bt.texture!==lt)&&(j!==st&&(i.activeTexture(st),j=st),i.bindTexture(O,lt||nt[O]),bt.type=O,bt.texture=lt)}function H(){let O=Q[j];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Pe(){try{i.compressedTexImage2D(...arguments)}catch(O){Xt("WebGLState:",O)}}function me(){try{i.compressedTexImage3D(...arguments)}catch(O){Xt("WebGLState:",O)}}function _e(){try{i.texSubImage2D(...arguments)}catch(O){Xt("WebGLState:",O)}}function Tt(){try{i.texSubImage3D(...arguments)}catch(O){Xt("WebGLState:",O)}}function Fe(){try{i.compressedTexSubImage2D(...arguments)}catch(O){Xt("WebGLState:",O)}}function Gt(){try{i.compressedTexSubImage3D(...arguments)}catch(O){Xt("WebGLState:",O)}}function zt(){try{i.texStorage2D(...arguments)}catch(O){Xt("WebGLState:",O)}}function P(){try{i.texStorage3D(...arguments)}catch(O){Xt("WebGLState:",O)}}function E(){try{i.texImage2D(...arguments)}catch(O){Xt("WebGLState:",O)}}function Z(){try{i.texImage3D(...arguments)}catch(O){Xt("WebGLState:",O)}}function ft(O){return d[O]!==void 0?d[O]:i.getParameter(O)}function ht(O,lt){d[O]!==lt&&(i.pixelStorei(O,lt),d[O]=lt)}function xt(O){B.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),B.copy(O))}function wt(O){it.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),it.copy(O))}function ot(O,lt){let st=l.get(lt);st===void 0&&(st=new WeakMap,l.set(lt,st));let bt=st.get(O);bt===void 0&&(bt=i.getUniformBlockIndex(lt,O.name),i.uniformBlockBinding(lt,bt,bt),st.set(O,bt))}function at(O,lt,st){let gt=l.get(lt).get(O);c[gt]!==st&&(i.bindBufferBase(i.UNIFORM_BUFFER,gt,st),c[gt]=st)}function vt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},j=null,Q={},u={},c={},f=new WeakMap,m=[],_=null,g=!1,p=null,x=null,y=null,v=null,M=null,S=null,b=null,w=new Pt(0,0,0),R=0,A=!1,N=null,D=null,V=null,I=null,q=null,B.set(0,0,i.canvas.width,i.canvas.height),it.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:L,disable:$,bindFramebuffer:rt,drawBuffers:J,useProgram:ct,setBlending:Bt,setMaterial:Lt,setFlipSided:_t,setCullFace:Ft,setLineWidth:ge,setPolygonOffset:qt,setScissorTest:pe,activeTexture:ue,bindTexture:jt,unbindTexture:H,compressedTexImage2D:Pe,compressedTexImage3D:me,texImage2D:E,texImage3D:Z,pixelStorei:ht,getParameter:ft,updateUBOMapping:ot,uniformBlockBinding:at,texStorage2D:zt,texStorage3D:P,texSubImage2D:_e,texSubImage3D:Tt,compressedTexSubImage2D:Fe,compressedTexSubImage3D:Gt,scissor:xt,viewport:wt,reset:vt}}function QM(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ot,h=new WeakMap,d=new Set,u,f=new WeakMap,m=new Set,_=new FinalizationRegistry(P=>m.delete(P)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(P,E){return g?new OffscreenCanvas(P,E):Do("canvas")}function x(P,E,Z){let ft=1,ht=zt(P);if((ht.width>Z||ht.height>Z)&&(ft=Z/Math.max(ht.width,ht.height)),ft<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let xt=Math.floor(ft*ht.width),wt=Math.floor(ft*ht.height);u===void 0&&(u=p(xt,wt));let ot=E?p(xt,wt):u;return ot.width=xt,ot.height=wt,ot.getContext("2d").drawImage(P,0,0,xt,wt),Wt("WebGLRenderer: Texture has been resized from ("+ht.width+"x"+ht.height+") to ("+xt+"x"+wt+")."),ot}else return"data"in P&&Wt("WebGLRenderer: Image in DataTexture is too big ("+ht.width+"x"+ht.height+")."),P;return P}function y(P){return P.generateMipmaps}function v(P){i.generateMipmap(P)}function M(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(P,E,Z,ft,ht,xt=!1){if(P!==null){if(i[P]!==void 0)return i[P];Wt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let wt;ft&&(wt=t.get("EXT_texture_norm16"),wt||Wt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ot=E;if(E===i.RED&&(Z===i.FLOAT&&(ot=i.R32F),Z===i.HALF_FLOAT&&(ot=i.R16F),Z===i.UNSIGNED_BYTE&&(ot=i.R8),Z===i.UNSIGNED_SHORT&&wt&&(ot=wt.R16_EXT),Z===i.SHORT&&wt&&(ot=wt.R16_SNORM_EXT)),E===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ot=i.R8UI),Z===i.UNSIGNED_SHORT&&(ot=i.R16UI),Z===i.UNSIGNED_INT&&(ot=i.R32UI),Z===i.BYTE&&(ot=i.R8I),Z===i.SHORT&&(ot=i.R16I),Z===i.INT&&(ot=i.R32I)),E===i.RG&&(Z===i.FLOAT&&(ot=i.RG32F),Z===i.HALF_FLOAT&&(ot=i.RG16F),Z===i.UNSIGNED_BYTE&&(ot=i.RG8),Z===i.UNSIGNED_SHORT&&wt&&(ot=wt.RG16_EXT),Z===i.SHORT&&wt&&(ot=wt.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ot=i.RG8UI),Z===i.UNSIGNED_SHORT&&(ot=i.RG16UI),Z===i.UNSIGNED_INT&&(ot=i.RG32UI),Z===i.BYTE&&(ot=i.RG8I),Z===i.SHORT&&(ot=i.RG16I),Z===i.INT&&(ot=i.RG32I)),E===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ot=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(ot=i.RGB16UI),Z===i.UNSIGNED_INT&&(ot=i.RGB32UI),Z===i.BYTE&&(ot=i.RGB8I),Z===i.SHORT&&(ot=i.RGB16I),Z===i.INT&&(ot=i.RGB32I)),E===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ot=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(ot=i.RGBA16UI),Z===i.UNSIGNED_INT&&(ot=i.RGBA32UI),Z===i.BYTE&&(ot=i.RGBA8I),Z===i.SHORT&&(ot=i.RGBA16I),Z===i.INT&&(ot=i.RGBA32I)),E===i.RGB&&(Z===i.UNSIGNED_SHORT&&wt&&(ot=wt.RGB16_EXT),Z===i.SHORT&&wt&&(ot=wt.RGB16_SNORM_EXT),Z===i.UNSIGNED_INT_5_9_9_9_REV&&(ot=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(ot=i.R11F_G11F_B10F)),E===i.RGBA){let at=xt?Lo:ce.getTransfer(ht);Z===i.FLOAT&&(ot=i.RGBA32F),Z===i.HALF_FLOAT&&(ot=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(ot=at===ve?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT&&wt&&(ot=wt.RGBA16_EXT),Z===i.SHORT&&wt&&(ot=wt.RGBA16_SNORM_EXT),Z===i.UNSIGNED_SHORT_4_4_4_4&&(ot=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(ot=i.RGB5_A1)}return(ot===i.R16F||ot===i.R32F||ot===i.RG16F||ot===i.RG32F||ot===i.RGBA16F||ot===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function b(P,E){let Z;return P?E===null||E===mi||E===er?Z=i.DEPTH24_STENCIL8:E===si?Z=i.DEPTH32F_STENCIL8:E===Hr&&(Z=i.DEPTH24_STENCIL8,Wt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===mi||E===er?Z=i.DEPTH_COMPONENT24:E===si?Z=i.DEPTH_COMPONENT32F:E===Hr&&(Z=i.DEPTH_COMPONENT16),Z}function w(P,E){return y(P)===!0||P.isFramebufferTexture&&P.minFilter!==mn&&P.minFilter!==Un?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function R(P){let E=new WeakRef(P);n.get(P).__ref=E,m.add(E),_.register(P,E,E)}function A(P){let E=n.get(P).__ref;E!==void 0&&(m.delete(E),_.unregister(E))}function N(P){V(P.target)}function D(P){I(P.target)}function V(P){P.removeEventListener("dispose",N),A(P),tt(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&d.delete(P)}function I(P){P.removeEventListener("dispose",D),A(P),X(P)}function q(){for(let P of m){let E=P.deref();E!==void 0&&(E.isRenderTarget===!0?I(E):V(E))}m.clear(),d.clear()}function tt(P){let E=n.get(P);if(E.__webglInit===void 0)return;let Z=P.source,ft=f.get(Z);if(ft){let ht=ft[E.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&C(P),Object.keys(ft).length===0&&f.delete(Z)}n.remove(P)}function C(P){let E=n.get(P);i.deleteTexture(E.__webglTexture);let Z=P.source,ft=f.get(Z);delete ft[E.__cacheKey],o.memory.textures--}function X(P){let E=n.get(P);E.__depthDisposeCallback&&E.__depthDisposeCallback();let Z=P.depthTexture;if(Z&&Z.renderTarget===P&&V(Z),P.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(E.__webglFramebuffer[ht]))for(let xt=0;xt<E.__webglFramebuffer[ht].length;xt++)i.deleteFramebuffer(E.__webglFramebuffer[ht][xt]);else i.deleteFramebuffer(E.__webglFramebuffer[ht]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[ht])}else{if(Array.isArray(E.__webglFramebuffer))for(let ht=0;ht<E.__webglFramebuffer.length;ht++)i.deleteFramebuffer(E.__webglFramebuffer[ht]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ht=0;ht<E.__webglColorRenderbuffer.length;ht++)E.__webglColorRenderbuffer[ht]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[ht]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let ft=P.textures;for(let ht=0,xt=ft.length;ht<xt;ht++){let wt=n.get(ft[ht]);wt.__webglTexture&&(i.deleteTexture(wt.__webglTexture),o.memory.textures--),n.remove(ft[ht])}n.remove(P)}let G=0;function j(){G=0}function Q(){return G}function U(P){G=P}function ut(){let P=G;return P>=s.maxTextures&&Wt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,P}function B(P){let E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.mipmapsAutoUpdate),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function it(P,E){let Z=n.get(P);if(P.isVideoTexture&&Fe(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&Z.__version!==P.version){let ft=P.image;if(ft===null)Wt("WebGLRenderer: Texture marked for update but no image data found.");else if(ft.complete===!1)Wt("WebGLRenderer: Texture marked for update but image is incomplete");else{Lt(Z,P,E);return}}else P.isExternalTexture&&(Z.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+E)}function W(P,E){let Z=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Z.__version!==P.version){Lt(Z,P,E);return}else P.isExternalTexture&&(Z.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+E)}function nt(P,E){let Z=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Z.__version!==P.version){Lt(Z,P,E);return}e.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+E)}function L(P,E){let Z=n.get(P);if(P.version>0&&Z.__version!==P.version){_t(Z,P,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+E)}let $={[Cl]:i.REPEAT,[Si]:i.CLAMP_TO_EDGE,[Pl]:i.MIRRORED_REPEAT},rt={[mn]:i.NEAREST,[Lp]:i.NEAREST_MIPMAP_NEAREST,[ia]:i.NEAREST_MIPMAP_LINEAR,[Un]:i.LINEAR,[tc]:i.LINEAR_MIPMAP_NEAREST,[Ki]:i.LINEAR_MIPMAP_LINEAR},J={[Op]:i.NEVER,[Vu]:i.ALWAYS,[Fp]:i.LESS,[Hu]:i.LEQUAL,[kp]:i.EQUAL,[Gu]:i.GEQUAL,[Bp]:i.GREATER,[zp]:i.NOTEQUAL};function ct(P,E){if(E.type===si&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Un||E.magFilter===tc||E.magFilter===ia||E.magFilter===Ki||E.minFilter===Un||E.minFilter===tc||E.minFilter===ia||E.minFilter===Ki)&&Wt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,$[E.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,$[E.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,$[E.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,rt[E.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,rt[E.minFilter]),E.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,J[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===mn||E.minFilter!==ia&&E.minFilter!==Ki||E.type===si&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let Z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Mt(P,E){let Z=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",N),R(E));let ft=E.source,ht=f.get(ft);ht===void 0&&(ht={},f.set(ft,ht));let xt=B(E);if(xt!==P.__cacheKey){ht[xt]===void 0&&(ht[xt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),ht[xt].usedTimes++;let wt=ht[P.__cacheKey];wt!==void 0&&(ht[P.__cacheKey].usedTimes--,wt.usedTimes===0&&C(E)),P.__cacheKey=xt,P.__webglTexture=ht[xt].texture}return Z}function mt(P,E,Z){return Math.floor(Math.floor(P/Z)/E)}function Bt(P,E,Z,ft){let xt=P.updateRanges;if(xt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,Z,ft,E.data);else{xt.sort((O,lt)=>O.start-lt.start);let wt=0;for(let O=1;O<xt.length;O++){let lt=xt[wt],st=xt[O],bt=lt.start+lt.count,gt=mt(st.start,E.width,4),yt=mt(lt.start,E.width,4);st.start<=bt+1&&gt===yt&&mt(st.start+st.count-1,E.width,4)===gt?lt.count=Math.max(lt.count,st.start+st.count-lt.start):(++wt,xt[wt]=st)}xt.length=wt+1;let ot=e.getParameter(i.UNPACK_ROW_LENGTH),at=e.getParameter(i.UNPACK_SKIP_PIXELS),vt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let O=0,lt=xt.length;O<lt;O++){let st=xt[O],bt=Math.floor(st.start/4),gt=Math.ceil(st.count/4),yt=bt%E.width,Ht=Math.floor(bt/E.width),ne=gt,pt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,yt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ht),e.texSubImage2D(i.TEXTURE_2D,0,yt,Ht,ne,pt,Z,ft,E.data)}P.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ot),e.pixelStorei(i.UNPACK_SKIP_PIXELS,at),e.pixelStorei(i.UNPACK_SKIP_ROWS,vt)}}function Lt(P,E,Z){let ft=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ft=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ft=i.TEXTURE_3D);let ht=Mt(P,E),xt=E.source;e.bindTexture(ft,P.__webglTexture,i.TEXTURE0+Z);let wt=n.get(xt);if(xt.version!==wt.__version||ht===!0){if(e.activeTexture(i.TEXTURE0+Z),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let pt=ce.getPrimaries(ce.workingColorSpace),Vt=E.colorSpace===ji?null:ce.getPrimaries(E.colorSpace),Qt=E.colorSpace===ji||pt===Vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt)}e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let at=x(E.image,!1,s.maxTextureSize);at=Gt(E,at);let vt=r.convert(E.format,E.colorSpace),O=r.convert(E.type),lt=S(E.internalFormat,vt,O,E.normalized,E.colorSpace,E.isVideoTexture);ct(ft,E);let st,bt=E.mipmaps,gt=E.isVideoTexture!==!0,yt=wt.__version===void 0||ht===!0,Ht=xt.dataReady,ne=w(E,at);if(E.isDepthTexture)lt=b(E.format===Ji,E.type),yt&&(gt?e.texStorage2D(i.TEXTURE_2D,1,lt,at.width,at.height):e.texImage2D(i.TEXTURE_2D,0,lt,at.width,at.height,0,vt,O,null));else if(E.isDataTexture)if(bt.length>0){gt&&yt&&e.texStorage2D(i.TEXTURE_2D,ne,lt,bt[0].width,bt[0].height);for(let pt=0,Vt=bt.length;pt<Vt;pt++)st=bt[pt],gt?Ht&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,st.width,st.height,vt,O,st.data):e.texImage2D(i.TEXTURE_2D,pt,lt,st.width,st.height,0,vt,O,st.data);E.generateMipmaps=!1}else gt?(yt&&e.texStorage2D(i.TEXTURE_2D,ne,lt,at.width,at.height),Ht&&Bt(E,at,vt,O)):e.texImage2D(i.TEXTURE_2D,0,lt,at.width,at.height,0,vt,O,at.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){gt&&yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ne,lt,bt[0].width,bt[0].height,at.depth);for(let pt=0,Vt=bt.length;pt<Vt;pt++)if(st=bt[pt],E.format!==_i)if(vt!==null)if(gt){if(Ht)if(E.layerUpdates.size>0){let Qt=ju(st.width,st.height,E.format,E.type);for(let At of E.layerUpdates){let we=st.data.subarray(At*Qt/st.data.BYTES_PER_ELEMENT,(At+1)*Qt/st.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,At,st.width,st.height,1,vt,we)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,st.width,st.height,at.depth,vt,st.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pt,lt,st.width,st.height,at.depth,0,st.data,0,0);else Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else gt?Ht&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,st.width,st.height,at.depth,vt,O,st.data):e.texImage3D(i.TEXTURE_2D_ARRAY,pt,lt,st.width,st.height,at.depth,0,vt,O,st.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{gt&&yt&&e.texStorage2D(i.TEXTURE_2D,ne,lt,bt[0].width,bt[0].height);for(let pt=0,Vt=bt.length;pt<Vt;pt++)st=bt[pt],E.format!==_i?vt!==null?gt?Ht&&e.compressedTexSubImage2D(i.TEXTURE_2D,pt,0,0,st.width,st.height,vt,st.data):e.compressedTexImage2D(i.TEXTURE_2D,pt,lt,st.width,st.height,0,st.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):gt?Ht&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,st.width,st.height,vt,O,st.data):e.texImage2D(i.TEXTURE_2D,pt,lt,st.width,st.height,0,vt,O,st.data)}else if(E.isDataArrayTexture)if(gt){if(yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ne,lt,at.width,at.height,at.depth),Ht)if(E.layerUpdates.size>0){let pt=ju(at.width,at.height,E.format,E.type);for(let Vt of E.layerUpdates){let Qt=at.data.subarray(Vt*pt/at.data.BYTES_PER_ELEMENT,(Vt+1)*pt/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Vt,at.width,at.height,1,vt,O,Qt)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,vt,O,at.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,lt,at.width,at.height,at.depth,0,vt,O,at.data);else if(E.isData3DTexture)gt?(yt&&e.texStorage3D(i.TEXTURE_3D,ne,lt,at.width,at.height,at.depth),Ht&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,vt,O,at.data)):e.texImage3D(i.TEXTURE_3D,0,lt,at.width,at.height,at.depth,0,vt,O,at.data);else if(E.isFramebufferTexture){if(yt)if(gt)e.texStorage2D(i.TEXTURE_2D,ne,lt,at.width,at.height);else{let pt=at.width,Vt=at.height;for(let Qt=0;Qt<ne;Qt++)e.texImage2D(i.TEXTURE_2D,Qt,lt,pt,Vt,0,vt,O,null),pt>>=1,Vt>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in i){let pt=i.canvas;if(pt.hasAttribute("layoutsubtree")||pt.setAttribute("layoutsubtree","true"),at.parentNode!==pt){pt.appendChild(at),d.add(E),pt.onpaint=Vt=>{let Qt=Vt.changedElements;for(let At of d)Qt.includes(At.image)&&(At.needsUpdate=!0)},pt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,at);else{let Qt=i.RGBA,At=i.RGBA,we=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Qt,At,we,at)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(bt.length>0){if(gt&&yt){let pt=zt(bt[0]);e.texStorage2D(i.TEXTURE_2D,ne,lt,pt.width,pt.height)}for(let pt=0,Vt=bt.length;pt<Vt;pt++)st=bt[pt],gt?Ht&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,vt,O,st):e.texImage2D(i.TEXTURE_2D,pt,lt,vt,O,st);E.generateMipmaps=!1}else if(gt){if(yt){let pt=zt(at);e.texStorage2D(i.TEXTURE_2D,ne,lt,pt.width,pt.height)}Ht&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt,O,at)}else e.texImage2D(i.TEXTURE_2D,0,lt,vt,O,at);y(E)&&E.mipmapsAutoUpdate===!0&&v(ft),wt.__version=xt.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function _t(P,E,Z){if(E.image.length!==6)return;let ft=Mt(P,E),ht=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+Z);let xt=n.get(ht);if(ht.version!==xt.__version||ft===!0){e.activeTexture(i.TEXTURE0+Z);let wt=ce.getPrimaries(ce.workingColorSpace),ot=E.colorSpace===ji?null:ce.getPrimaries(E.colorSpace),at=E.colorSpace===ji||wt===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let vt=E.isCompressedTexture||E.image[0].isCompressedTexture,O=E.image[0]&&E.image[0].isDataTexture,lt=[];for(let At=0;At<6;At++)!vt&&!O?lt[At]=x(E.image[At],!0,s.maxCubemapSize):lt[At]=O?E.image[At].image:E.image[At],lt[At]=Gt(E,lt[At]);let st=lt[0],bt=r.convert(E.format,E.colorSpace),gt=r.convert(E.type),yt=S(E.internalFormat,bt,gt,E.normalized,E.colorSpace),Ht=E.isVideoTexture!==!0,ne=xt.__version===void 0||ft===!0,pt=ht.dataReady,Vt=w(E,st);ct(i.TEXTURE_CUBE_MAP,E);let Qt;if(E.isDepthTexture){if(yt=b(E.format===Ji,E.type),ne)if(Ht)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,yt,st.width,st.height);else for(let At=0;At<6;At++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,yt,st.width,st.height,0,bt,gt,null)}else if(vt){Ht&&ne&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Vt,yt,st.width,st.height);for(let At=0;At<6;At++){Qt=lt[At].mipmaps;for(let we=0;we<Qt.length;we++){let dn=Qt[we];E.format!==_i?bt!==null?Ht?pt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,we,0,0,dn.width,dn.height,bt,dn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,we,yt,dn.width,dn.height,0,dn.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ht?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,we,0,0,dn.width,dn.height,bt,gt,dn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,we,yt,dn.width,dn.height,0,bt,gt,dn.data)}}}else{if(Qt=E.mipmaps,Ht&&ne){Qt.length>0&&Vt++;let At=zt(lt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Vt,yt,At.width,At.height)}for(let At=0;At<6;At++)if(O){Ht?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,lt[At].width,lt[At].height,bt,gt,lt[At].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,yt,lt[At].width,lt[At].height,0,bt,gt,lt[At].data);for(let we=0;we<Qt.length;we++){let ls=Qt[we].image[At].image;Ht?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,we+1,0,0,ls.width,ls.height,bt,gt,ls.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,we+1,yt,ls.width,ls.height,0,bt,gt,ls.data)}}else{Ht?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,bt,gt,lt[At]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,yt,bt,gt,lt[At]);for(let we=0;we<Qt.length;we++){let dn=Qt[we];Ht?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,we+1,0,0,bt,gt,dn.image[At]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,we+1,yt,bt,gt,dn.image[At])}}}y(E)&&E.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),xt.__version=ht.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function Ft(P,E,Z,ft,ht,xt){let wt=r.convert(Z.format,Z.colorSpace),ot=r.convert(Z.type),at=S(Z.internalFormat,wt,ot,Z.normalized,Z.colorSpace),vt=n.get(E),O=n.get(Z);if(O.__renderTarget=E,!vt.__hasExternalTextures){let lt=Math.max(1,E.width>>xt),st=Math.max(1,E.height>>xt);ht===i.TEXTURE_3D||ht===i.TEXTURE_2D_ARRAY?e.texImage3D(ht,xt,at,lt,st,E.depth,0,wt,ot,null):e.texImage2D(ht,xt,at,lt,st,0,wt,ot,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),Tt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,ht,O.__webglTexture,0,_e(E)):(ht===i.TEXTURE_2D||ht>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ft,ht,O.__webglTexture,xt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ge(P,E,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,P),E.depthBuffer){let ft=E.depthTexture,ht=ft&&ft.isDepthTexture?ft.type:null,xt=b(E.stencilBuffer,ht),wt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Tt(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e(E),xt,E.width,E.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e(E),xt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,xt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,P)}else{let ft=E.textures;for(let ht=0;ht<ft.length;ht++){let xt=ft[ht],wt=r.convert(xt.format,xt.colorSpace),ot=r.convert(xt.type),at=S(xt.internalFormat,wt,ot,xt.normalized,xt.colorSpace);Tt(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e(E),at,E.width,E.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e(E),at,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,at,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function qt(P,E,Z){let ft=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ht=n.get(E.depthTexture);ht.__renderTarget=E;let xt=ft?E.depthTexture.image[0]:E.depthTexture.image;(!ht.__webglTexture||xt.width!==E.width||xt.height!==E.height)&&(xt.width=E.width,xt.height=E.height,E.depthTexture.needsUpdate=!0),ft?L(E.depthTexture,0):it(E.depthTexture,0);let wt=ht.__webglTexture,ot=_e(E),at=ft?i.TEXTURE_CUBE_MAP_POSITIVE_X+Z:i.TEXTURE_2D,vt=E.depthTexture.format===Ji?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===Xi)Tt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,at,wt,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,vt,at,wt,0);else if(E.depthTexture.format===Ji)Tt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,at,wt,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,vt,at,wt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pe(P){let E=n.get(P),Z=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){let ft=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ft){let ht=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ft.removeEventListener("dispose",ht)};ft.addEventListener("dispose",ht),E.__depthDisposeCallback=ht}E.__boundDepthTexture=ft}if(P.depthTexture&&!E.__autoAllocateDepthBuffer)if(Z)for(let ft=0;ft<6;ft++)qt(E.__webglFramebuffer[ft],P,ft);else P.texture.mipmaps.length>0?qt(E.__webglFramebuffer[0],P,0):qt(E.__webglFramebuffer,P,0);else if(Z){E.__webglDepthbuffer=[];for(let ft=0;ft<6;ft++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[ft]),E.__webglDepthbuffer[ft]===void 0)E.__webglDepthbuffer[ft]=i.createRenderbuffer(),ge(E.__webglDepthbuffer[ft],P,!1);else{let ht=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=E.__webglDepthbuffer[ft];i.bindRenderbuffer(i.RENDERBUFFER,xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,xt)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),ge(E.__webglDepthbuffer,P,!1);else{let ht=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,xt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ue(P,E,Z){let ft=n.get(P);E!==void 0&&Ft(ft.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&pe(P)}function jt(P){let E=P.texture,Z=n.get(P),ft=n.get(E);P.addEventListener("dispose",D),R(P);let ht=P.textures,xt=P.isWebGLCubeRenderTarget===!0,wt=ht.length>1;if(wt||(ft.__webglTexture===void 0&&(ft.__webglTexture=i.createTexture()),ft.__version=E.version,o.memory.textures++),xt){Z.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(E.mipmaps.length>0){Z.__webglFramebuffer[ot]=[];for(let at=0;at<E.mipmaps.length;at++)Z.__webglFramebuffer[ot][at]=i.createFramebuffer()}else Z.__webglFramebuffer[ot]=i.createFramebuffer()}else{if(E.mipmaps.length>0){Z.__webglFramebuffer=[];for(let ot=0;ot<E.mipmaps.length;ot++)Z.__webglFramebuffer[ot]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(wt)for(let ot=0,at=ht.length;ot<at;ot++){let vt=n.get(ht[ot]);vt.__webglTexture===void 0&&(vt.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&Tt(P)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let ot=0;ot<ht.length;ot++){let at=ht[ot];Z.__webglColorRenderbuffer[ot]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[ot]);let vt=r.convert(at.format,at.colorSpace),O=r.convert(at.type),lt=S(at.internalFormat,vt,O,at.normalized,at.colorSpace,P.isXRRenderTarget===!0),st=_e(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,st,lt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,Z.__webglColorRenderbuffer[ot])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),ge(Z.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(xt){e.bindTexture(i.TEXTURE_CUBE_MAP,ft.__webglTexture),ct(i.TEXTURE_CUBE_MAP,E);for(let ot=0;ot<6;ot++)if(E.mipmaps.length>0)for(let at=0;at<E.mipmaps.length;at++)Ft(Z.__webglFramebuffer[ot][at],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,at);else Ft(Z.__webglFramebuffer[ot],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);y(E)?v(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(wt){for(let ot=0,at=ht.length;ot<at;ot++){let vt=ht[ot],O=n.get(vt),lt=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(lt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(lt,O.__webglTexture),ct(lt,vt),Ft(Z.__webglFramebuffer,P,vt,i.COLOR_ATTACHMENT0+ot,lt,0),y(vt)&&v(lt)}e.unbindTexture()}else{let ot=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ot=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ot,ft.__webglTexture),ct(ot,E),E.mipmaps.length>0)for(let at=0;at<E.mipmaps.length;at++)Ft(Z.__webglFramebuffer[at],P,E,i.COLOR_ATTACHMENT0,ot,at);else Ft(Z.__webglFramebuffer,P,E,i.COLOR_ATTACHMENT0,ot,0);y(E)?v(ot):E.mipmaps.length>0&&i.texParameteri(ot,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&pe(P)}function H(P){let E=P.textures;for(let Z=0,ft=E.length;Z<ft;Z++){let ht=E[Z];if(y(ht)&&ht.mipmapsAutoUpdate===!0){let xt=M(P),wt=n.get(ht).__webglTexture;e.bindTexture(xt,wt),v(xt),e.unbindTexture()}}}let Pe=[];function me(P){if(P.samples>0){if(Tt(P)===!1){let E=P.textures,Z=P.width,ft=P.height,ht=i.COLOR_BUFFER_BIT,xt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=n.get(P),ot=E.length>1;if(ot)for(let vt=0;vt<E.length;vt++)e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let vt=0;vt<E.length;vt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ht|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ht|=i.STENCIL_BUFFER_BIT)),ot){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,wt.__webglColorRenderbuffer[vt]);let O=n.get(E[vt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,O,0)}i.blitFramebuffer(0,0,Z,ft,0,0,Z,ft,ht,i.NEAREST),c===!0&&(Pe.length=0,Pe.push(i.COLOR_ATTACHMENT0+vt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Pe.push(xt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Pe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ot)for(let vt=0;vt<E.length;vt++){e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,wt.__webglColorRenderbuffer[vt]);let O=n.get(E[vt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,O,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&c){let E=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function _e(P){return Math.min(s.maxSamples,P.samples)}function Tt(P){let E=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Fe(P){let E=o.render.frame;h.get(P)!==E&&(h.set(P,E),P.update())}function Gt(P,E){let Z=P.colorSpace,ft=P.format,ht=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Z!==Io&&Z!==ji&&(ce.getTransfer(Z)===ve?(ft!==_i||ht!==zn)&&Wt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xt("WebGLTextures: Unsupported texture color space:",Z)),E}function zt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=ut,this.resetTextureUnits=j,this.getTextureUnits=Q,this.setTextureUnits=U,this.setTexture2D=it,this.setTexture2DArray=W,this.setTexture3D=nt,this.setTextureCube=L,this.rebindTextures=ue,this.setupRenderTarget=jt,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=me,this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=Ft,this.useMultisampledRTT=Tt,this.dispose=q}function t1(i,t){function e(n,s=ji){let r,o=ce.getTransfer(s);if(n===zn)return i.UNSIGNED_BYTE;if(n===nc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ic)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Fu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ku)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Uu)return i.BYTE;if(n===Ou)return i.SHORT;if(n===Hr)return i.UNSIGNED_SHORT;if(n===ec)return i.INT;if(n===mi)return i.UNSIGNED_INT;if(n===si)return i.FLOAT;if(n===gi)return i.HALF_FLOAT;if(n===Bu)return i.ALPHA;if(n===zu)return i.RGB;if(n===_i)return i.RGBA;if(n===Xi)return i.DEPTH_COMPONENT;if(n===Ji)return i.DEPTH_STENCIL;if(n===sc)return i.RED;if(n===rc)return i.RED_INTEGER;if(n===Ts)return i.RG;if(n===oc)return i.RG_INTEGER;if(n===ac)return i.RGBA_INTEGER;if(n===sa||n===ra||n===oa||n===aa)if(o===ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===sa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===sa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ra)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===aa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===lc||n===cc||n===hc||n===uc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===lc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===cc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===hc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===uc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===dc||n===fc||n===pc||n===mc||n===gc||n===la||n===_c)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===dc||n===fc)return o===ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===pc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===mc)return r.COMPRESSED_R11_EAC;if(n===gc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===la)return r.COMPRESSED_RG11_EAC;if(n===_c)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===xc||n===yc||n===vc||n===bc||n===Mc||n===Sc||n===wc||n===Ec||n===Tc||n===Ac||n===Rc||n===Cc||n===Pc||n===Ic)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===xc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===yc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===vc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===bc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Mc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Sc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===wc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ec)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Tc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ac)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Rc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Cc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Pc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ic)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Lc||n===Dc||n===Nc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Lc)return o===ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Dc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Nc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Uc||n===Oc||n===ca||n===Fc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Uc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Oc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ca)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===er?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var e1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,n1=`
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

}`,ad=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Vo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ni({vertexShader:e1,fragmentShader:n1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new oe(new bs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ld=class extends fi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,m=null,_=typeof XRWebGLBinding<"u",g=new ad,p={},x=e.getContextAttributes(),y=null,v=null,M=[],S=[],b=new Ot,w=null,R=null,A=new Nn;A.viewport=new He;let N=new Nn;N.viewport=new He;let D=[A,N],V=new Jl,I=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let it=M[B];return it===void 0&&(it=new Nr,M[B]=it),it.getTargetRaySpace()},this.getControllerGrip=function(B){let it=M[B];return it===void 0&&(it=new Nr,M[B]=it),it.getGripSpace()},this.getHand=function(B){let it=M[B];return it===void 0&&(it=new Nr,M[B]=it),it.getHandSpace()};function tt(B){let it=S.indexOf(B.inputSource);if(it===-1)return;let W=M[it];W!==void 0&&(W.update(B.inputSource,B.frame,l||o),W.dispatchEvent({type:B.type,data:B.inputSource}))}function C(){s.removeEventListener("select",tt),s.removeEventListener("selectstart",tt),s.removeEventListener("selectend",tt),s.removeEventListener("squeeze",tt),s.removeEventListener("squeezestart",tt),s.removeEventListener("squeezeend",tt),s.removeEventListener("end",C),s.removeEventListener("inputsourceschange",X);for(let B=0;B<M.length;B++){let it=S[B];it!==null&&(S[B]=null,M[B].disconnect(it))}I=null,q=null,g.reset();for(let B in p)delete p[B];if(t.setRenderTarget(y),f=null,u=null,d=null,s=null,v=null,ut.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(b.width,b.height,!1),R!==null){let B=R.camera;B.fov=R.fov,B.zoom=R.zoom,B.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,n.isPresenting===!0&&Wt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,n.isPresenting===!0&&Wt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(B){l=B},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",tt),s.addEventListener("selectstart",tt),s.addEventListener("selectend",tt),s.addEventListener("squeeze",tt),s.addEventListener("squeezestart",tt),s.addEventListener("squeezeend",tt),s.addEventListener("end",C),s.addEventListener("inputsourceschange",X),x.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(b),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let W=null,nt=null,L=null;x.depth&&(L=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,W=x.stencil?Ji:Xi,nt=x.stencil?er:mi);let $={colorFormat:e.RGBA8,depthFormat:L,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer($),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new $n(u.textureWidth,u.textureHeight,{format:_i,type:zn,depthTexture:new qi(u.textureWidth,u.textureHeight,nt,void 0,void 0,void 0,void 0,void 0,void 0,W),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let W={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,W),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new $n(f.framebufferWidth,f.framebufferHeight,{format:_i,type:zn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ut.setContext(s),ut.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function X(B){for(let it=0;it<B.removed.length;it++){let W=B.removed[it],nt=S.indexOf(W);nt>=0&&(S[nt]=null,M[nt].disconnect(W))}for(let it=0;it<B.added.length;it++){let W=B.added[it],nt=S.indexOf(W);if(nt===-1){for(let $=0;$<M.length;$++)if($>=S.length){S.push(W),nt=$;break}else if(S[$]===null){S[$]=W,nt=$;break}if(nt===-1)break}let L=M[nt];L&&L.connect(W)}}function G(B,it){it===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(it.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let it=B.near,W=B.far;g.texture!==null&&(g.depthNear>0&&(it=g.depthNear),g.depthFar>0&&(W=g.depthFar)),V.near=N.near=A.near=it,V.far=N.far=A.far=W,(I!==V.near||q!==V.far)&&(s.updateRenderState({depthNear:V.near,depthFar:V.far}),I=V.near,q=V.far),V.layers.mask=B.layers.mask|6,A.layers.mask=V.layers.mask&-5,N.layers.mask=V.layers.mask&-3;let nt=B.parent,L=V.cameras;G(V,nt);for(let $=0;$<L.length;$++)G(L[$],nt);V.projectionMatrix.copy(A.projectionMatrix),V.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&B.isPerspectiveCamera&&(R={camera:B,fov:B.fov,zoom:B.zoom}),j(B,V,nt)};function j(B,it,W){W===null?B.matrix.copy(it.matrixWorld):(B.matrix.copy(W.matrixWorld),B.matrix.invert(),B.matrix.multiply(it.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(it.projectionMatrix),B.projectionMatrixInverse.copy(it.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=Ir*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(B){c=B,u!==null&&(u.fixedFoveation=B),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=B)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(V)},this.getCameraTexture=function(B){return p[B]};let Q=null;function U(B,it){if(h=it.getViewerPose(l||o),m=it,h!==null){let W=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let nt=!1;W.length!==V.cameras.length&&(V.cameras.length=0,nt=!0);for(let J=0;J<W.length;J++){let ct=W[J],Mt=null;if(f!==null)Mt=f.getViewport(ct);else{let Bt=d.getViewSubImage(u,ct);Mt=Bt.viewport,J===0&&(t.setRenderTargetTextures(v,Bt.colorTexture,Bt.depthStencilTexture),t.setRenderTarget(v))}let mt=D[J];mt===void 0&&(mt=new Nn,mt.layers.enable(J),mt.viewport=new He,D[J]=mt),mt.matrix.fromArray(ct.transform.matrix),mt.matrix.decompose(mt.position,mt.quaternion,mt.scale),mt.projectionMatrix.fromArray(ct.projectionMatrix),mt.projectionMatrixInverse.copy(mt.projectionMatrix).invert(),mt.viewport.set(Mt.x,Mt.y,Mt.width,Mt.height),J===0&&(V.matrix.copy(mt.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),nt===!0&&V.cameras.push(mt)}let L=s.enabledFeatures;if(L&&L.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=n.getBinding();let J=d.getDepthInformation(W[0]);J&&J.isValid&&J.texture&&g.init(J,s.renderState)}if(L&&L.includes("camera-access")&&_){t.state.unbindTexture(),d=n.getBinding();for(let J=0;J<W.length;J++){let ct=W[J].camera;if(ct){let Mt=p[ct];Mt||(Mt=new Vo,p[ct]=Mt);let mt=d.getCameraImage(ct);Mt.sourceTexture=mt}}}}for(let W=0;W<M.length;W++){let nt=S[W],L=M[W];nt!==null&&L!==void 0&&L.update(nt,it,l||o)}Q&&Q(B,it),it.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:it}),m=null}let ut=new Sm;ut.setAnimationLoop(U),this.setAnimationLoop=function(B){Q=B},this.dispose=function(){}}},i1=new te,Dm=new Yt;Dm.set(-1,0,0,0,1,0,0,0,1);function s1(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Zu(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,x,y,v){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&f(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,x,y):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Fn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Fn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let x=t.get(p),y=x.envMap,v=x.envMapRotation;y&&(g.envMap.value=y,g.envMapRotation.value.setFromMatrix4(i1.makeRotationFromEuler(v)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Dm),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,x,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*x,g.scale.value=y*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,x){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Fn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){let x=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function r1(i,t,e,n){let s={},r={};function o(x,y){let v=y.program;n.uniformBlockBinding(x,v,s[x.id])}function a(x,y){let v=s[x.id];v===void 0&&(m(x),v=c(x),s[x.id]=v,x.addEventListener("dispose",g));let M=y.program;n.updateUBOMapping(x,M);let S=t.render.frame;r[x.id]!==S&&(l(x),r[x.id]=S)}function c(x){let y=i.createBuffer(),v=x.__size,M=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,v,M),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function l(x){let y=s[x.id],v=x.uniforms,M=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let S=0,b=v.length;S<b;S++){let w=v[S];if(Array.isArray(w))for(let R=0,A=w.length;R<A;R++)h(w[R],S,R,M);else h(w,S,0,M)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,y,v,M){if(u(x,y,v,M)===!0){let S=x.__offset,b=x.value;if(Array.isArray(b)){let w=0;for(let R=0;R<b.length;R++){let A=b[R],N=_(A,!0);d(A,x.__data,w),w+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else d(b,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,x.__data)}}function d(x,y,v){typeof x=="number"||typeof x=="boolean"?y[v]=x:x.isMatrix3?(y[v]=x.elements[0],y[v+1]=x.elements[1],y[v+2]=x.elements[2],y[v+3]=0,y[v+4]=x.elements[3],y[v+5]=x.elements[4],y[v+6]=x.elements[5],y[v+7]=0,y[v+8]=x.elements[6],y[v+9]=x.elements[7],y[v+10]=x.elements[8],y[v+11]=0):ArrayBuffer.isView(x)?y.set(x.subarray(0,y.length-v),v):x.toArray(y,v)}function u(x,y,v,M){let S=x.value,b=y+"_"+v;if(Array.isArray(S)){M[b]===void 0&&(M[b]=[]);let w=M[b],R=!1;for(let A=0;A<S.length;A++)f(S[A],w,A)===!0&&(R=!0);return R}return f(S,M,b)}function f(x,y,v){if(y[v]===void 0)return typeof x=="number"||typeof x=="boolean"?y[v]=x:ArrayBuffer.isView(x)?y[v]=x.slice():y[v]=x.clone(),!0;{let M=y[v];if(typeof x=="number"||typeof x=="boolean"){if(M!==x)return y[v]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(M.equals(x)===!1)return M.copy(x),!0}}return!1}function m(x){let y=x.uniforms,v=0,M=16;for(let b=0,w=y.length;b<w;b++){let R=Array.isArray(y[b])?y[b]:[y[b]];for(let A=0,N=R.length;A<N;A++){let D=R[A],V=Array.isArray(D.value)?D.value:[D.value],I=Array.isArray(y[b])||Array.isArray(D.value),q=v;for(let C=0,X=V.length;C<X;C++){let G=V[C],j=_(G,I),Q=v%M,U=Q%j.boundary,ut=Q+U;v+=U,ut!==0&&M-ut<j.storage&&(v+=M-ut),C===0&&(q=v),v+=j.storage}let tt=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new tt((v-q)/Float32Array.BYTES_PER_ELEMENT),D.__offset=q}}let S=v%M;return S>0&&(v+=M-S),x.__size=v,x.__cache={},this}function _(x,y){let v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=16,v.storage=48):x.isMatrix4?(v.boundary=16,v.storage=64):x.isTexture?Wt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(v.boundary=16,v.storage=x.byteLength):Wt("WebGLRenderer: Unsupported uniform value type.",x),y===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function g(x){let y=x.target;y.removeEventListener("dispose",g),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:o,update:a,dispose:p}}var o1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ri=null;function a1(){return Ri===null&&(Ri=new Bo(o1,16,16,Ts,gi),Ri.name="DFG_LUT",Ri.minFilter=Un,Ri.magFilter=Un,Ri.wrapS=Si,Ri.wrapT=Si,Ri.generateMipmaps=!1,Ri.needsUpdate=!0),Ri}var Gc=class{constructor(t={}){let{canvas:e=Gp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=zn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let _=f,g=new Set([ac,oc,rc]),p=new Set([zn,mi,Hr,er,nc,ic]),x=new Uint32Array(4),y=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},M=null,S=null,b=[],w=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,N=!1,D=null,V=null,I=null,q=null;this._outputColorSpace=xn;let tt=0,C=0,X=null,G=-1,j=null,Q=new He,U=new He,ut=null,B=new Pt(0),it=0,W=e.width,nt=e.height,L=1,$=null,rt=null,J=new He(0,0,W,nt),ct=new He(0,0,W,nt),Mt=!1,mt=new xs,Bt=new Ul,Lt=!1,_t=!1,Ft=new te,ge=new F,qt=new He,pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ue=!1;function jt(){return X===null?L:1}let H=n;function Pe(T,z){return e.getContext(T,z)}let me,_e,Tt,Fe,Gt,zt,P,E,Z,ft,ht,xt,wt,ot,at,vt,O,lt,st,bt,gt,yt,Ht;try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Vt,!1),e.addEventListener("webglcontextrestored",Qt,!1),e.addEventListener("webglcontextcreationerror",At,!1),H===null){let z="webgl2";if(H=Pe(z,T),H===null)throw Pe(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ne()}catch(T){throw e.removeEventListener("webglcontextlost",Vt,!1),e.removeEventListener("webglcontextrestored",Qt,!1),e.removeEventListener("webglcontextcreationerror",At,!1),Xt("WebGLRenderer: "+T.message),T}function ne(){me=new xb(H),me.init(),gt=new t1(H,me),_e=new ab(H,me,t,gt),Tt=new jM(H,me),_e.reversedDepthBuffer&&u&&Tt.buffers.depth.setReversed(!0),V=H.createFramebuffer(),I=H.createFramebuffer(),q=H.createFramebuffer(),Fe=new bb(H),Gt=new kM,zt=new QM(H,me,Tt,Gt,_e,gt,Fe),P=new _b(A),E=new Sx(H),yt=new rb(H,E),Z=new yb(H,E,Fe,yt),ft=new Sb(H,Z,E,yt,Fe),lt=new Mb(H,_e,zt),at=new lb(Gt),ht=new FM(A,P,me,_e,yt,at),xt=new s1(A,Gt),wt=new zM,ot=new $M(me),O=new sb(A,P,Tt,ft,m,c),vt=new JM(A,ft,_e),Ht=new r1(H,Fe,_e,Tt),st=new ob(H,me,Fe),bt=new vb(H,me,Fe),Fe.programs=ht.programs,A.capabilities=_e,A.extensions=me,A.properties=Gt,A.renderLists=wt,A.shadowMap=vt,A.state=Tt,A.info=Fe}_!==zn&&(R=new Eb(_,e.width,e.height,a,s,r));let pt=new ld(A,H);this.xr=pt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let T=me.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=me.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(T){T!==void 0&&(L=T,this.setSize(W,nt,!1))},this.getSize=function(T){return T.set(W,nt)},this.setSize=function(T,z,et=!0){if(pt.isPresenting){Wt("WebGLRenderer: Can't change size while VR device is presenting.");return}W=T,nt=z,e.width=Math.floor(T*L),e.height=Math.floor(z*L),et===!0&&(e.style.width=T+"px",e.style.height=z+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,T,z)},this.getDrawingBufferSize=function(T){return T.set(W*L,nt*L).floor()},this.setDrawingBufferSize=function(T,z,et){W=T,nt=z,L=et,e.width=Math.floor(T*et),e.height=Math.floor(z*et),this.setViewport(0,0,T,z)},this.setEffects=function(T){if(_===zn){Xt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let z=0;z<T.length;z++)if(T[z].isOutputPass===!0){Wt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(Q)},this.getViewport=function(T){return T.copy(J)},this.setViewport=function(T,z,et,Y){T.isVector4?J.set(T.x,T.y,T.z,T.w):J.set(T,z,et,Y),Tt.viewport(Q.copy(J).multiplyScalar(jt()).round())},this.getScissor=function(T){return T.copy(ct)},this.setScissor=function(T,z,et,Y){T.isVector4?ct.set(T.x,T.y,T.z,T.w):ct.set(T,z,et,Y),Tt.scissor(U.copy(ct).multiplyScalar(jt()).round())},this.getScissorTest=function(){return Mt},this.setScissorTest=function(T){Tt.setScissorTest(Mt=T)},this.setOpaqueSort=function(T){$=T},this.setTransparentSort=function(T){rt=T},this.getClearColor=function(T){return T.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(T=!0,z=!0,et=!0){let Y=0;if(T){let K=!1;if(X!==null){let Et=X.texture.format;K=g.has(Et)}if(K){let Et=X.texture.type,Dt=p.has(Et),St=O.getClearColor(),Ct=O.getClearAlpha(),kt=St.r,Jt=St.g,ae=St.b;Dt?(x[0]=kt,x[1]=Jt,x[2]=ae,x[3]=Ct,H.clearBufferuiv(H.COLOR,0,x)):(y[0]=kt,y[1]=Jt,y[2]=ae,y[3]=Ct,H.clearBufferiv(H.COLOR,0,y))}else Y|=H.COLOR_BUFFER_BIT}z&&(Y|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),et&&(Y|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&H.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),D=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Vt,!1),e.removeEventListener("webglcontextrestored",Qt,!1),e.removeEventListener("webglcontextcreationerror",At,!1),O.dispose(),wt.dispose(),ot.dispose(),zt.dispose(),Gt.dispose(),P.dispose(),ft.dispose(),Z.dispose(),yt.dispose(),Ht.dispose(),ht.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",Mf),pt.removeEventListener("sessionend",Sf),Bs.stop()};function Vt(T){T.preventDefault(),Xu("WebGLRenderer: Context Lost."),N=!0}function Qt(){Xu("WebGLRenderer: Context Restored."),N=!1;let T=Fe.autoReset,z=vt.enabled,et=vt.autoUpdate,Y=vt.needsUpdate,K=vt.type;ne(),Fe.autoReset=T,vt.enabled=z,vt.autoUpdate=et,vt.needsUpdate=Y,vt.type=K}function At(T){Xt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function we(T){let z=T.target;z.removeEventListener("dispose",we),dn(z)}function dn(T){ls(T),Gt.remove(T)}function ls(T){let z=Gt.get(T).programs;z!==void 0&&(z.forEach(function(et){ht.releaseProgram(et)}),T.isShaderMaterial&&ht.releaseShaderCache(T))}this.renderBufferDirect=function(T,z,et,Y,K,Et){z===null&&(z=pe);let Dt=K.isMesh&&K.matrixWorld.determinantAffine()<0,St=r_(T,z,et,Y,K);Tt.setMaterial(Y,Dt);let Ct=et.index,kt=1;if(Y.wireframe===!0){if(Ct=Z.getWireframeAttribute(et),Ct===void 0)return;kt=2}let Jt=et.drawRange,ae=et.attributes.position,Nt=Jt.start*kt,le=(Jt.start+Jt.count)*kt;Et!==null&&(Nt=Math.max(Nt,Et.start*kt),le=Math.min(le,(Et.start+Et.count)*kt)),Ct!==null?(Nt=Math.max(Nt,0),le=Math.min(le,Ct.count)):ae!=null&&(Nt=Math.max(Nt,0),le=Math.min(le,ae.count));let Je=le-Nt;if(Je<0||Je===1/0)return;yt.setup(K,Y,St,et,Ct);let Ue,Ie=st;if(Ct!==null&&(Ue=E.get(Ct),Ie=bt,Ie.setIndex(Ue)),K.isMesh)Y.wireframe===!0?(Tt.setLineWidth(Y.wireframeLinewidth*jt()),Ie.setMode(H.LINES)):Ie.setMode(H.TRIANGLES);else if(K.isLine){let bn=Y.linewidth;bn===void 0&&(bn=1),Tt.setLineWidth(bn*jt()),K.isLineSegments?Ie.setMode(H.LINES):K.isLineLoop?Ie.setMode(H.LINE_LOOP):Ie.setMode(H.LINE_STRIP)}else K.isPoints?Ie.setMode(H.POINTS):K.isSprite&&Ie.setMode(H.TRIANGLES);if(K.isBatchedMesh)if(me.get("WEBGL_multi_draw"))Ie.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let bn=K._multiDrawStarts,Ut=K._multiDrawCounts,Ln=K._multiDrawCount,xe=Ct?E.get(Ct).bytesPerElement:1,zs=Gt.get(Y).currentProgram.getUniforms();for(let Mn=0;Mn<Ln;Mn++)zs.setValue(H,"_gl_DrawID",Mn),Ie.render(bn[Mn]/xe,Ut[Mn])}else if(K.isInstancedMesh)Ie.renderInstances(Nt,Je,K.count);else if(et.isInstancedBufferGeometry){let bn=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,Ut=Math.min(et.instanceCount,bn);Ie.renderInstances(Nt,Je,Ut)}else Ie.render(Nt,Je)};function bf(T,z,et,Y){D!==null&&T.isNodeMaterial&&D.setObject(Y,T),Lt===!0&&at.setState(T,et,!1),T.transparent===!0&&T.side===Ti&&T.forceSinglePass===!1?(T.side=Fn,T.needsUpdate=!0,yo(T,z,Y),T.side=Es,T.needsUpdate=!0,yo(T,z,Y),T.side=Ti):yo(T,z,Y)}this.compile=function(T,z,et=null){et===null&&(et=T),D!==null&&D.renderStart(T,z,et),S=ot.get(et),S.init(z),w.push(S),et.traverseVisible(function(K){K.isLight&&K.layers.test(z.layers)&&(S.pushLight(K),K.castShadow&&S.pushShadow(K))}),T!==et&&T.traverseVisible(function(K){K.isLight&&K.layers.test(z.layers)&&(S.pushLight(K),K.castShadow&&S.pushShadow(K))}),S.setupLights(),D!==null&&D.updateLights(S.state.lightsArray),_t=this.localClippingEnabled,Lt=at.init(this.clippingPlanes,_t),Lt===!0&&at.setGlobalState(this.clippingPlanes,z),D!==null&&vt.render(S.state.shadowsArray,et,z);let Y=new Set;return T.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Et=K.material;if(Et)if(Array.isArray(Et))for(let Dt=0;Dt<Et.length;Dt++){let St=Et[Dt];bf(St,et,z,K),Y.add(St)}else bf(Et,et,z,K),Y.add(Et)}),S=w.pop(),D!==null&&D.renderEnd(),Y},this.compileAsync=function(T,z,et=null){let Y=this.compile(T,z,et);return new Promise(K=>{function Et(){if(Y.forEach(function(Dt){let Ct=Gt.get(Dt).currentProgram;(Ct===void 0||Ct.isReady())&&Y.delete(Dt)}),Y.size===0){K(T);return}setTimeout(Et,10)}me.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let Hh=null;function i_(T){Hh&&Hh(T)}function Mf(){Bs.stop()}function Sf(){Bs.start()}let Bs=new Sm;Bs.setAnimationLoop(i_),typeof self<"u"&&Bs.setContext(self),this.setAnimationLoop=function(T){Hh=T,pt.setAnimationLoop(T),T===null?Bs.stop():Bs.start()},pt.addEventListener("sessionstart",Mf),pt.addEventListener("sessionend",Sf),this.render=function(T,z){if(z!==void 0&&z.isCamera!==!0){Xt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;D!==null&&D.renderStart(T,z);let et=pt.enabled===!0&&pt.isPresenting===!0,Y=R!==null&&(X===null||et)&&R.begin(A,X);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(z),z=pt.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,z,X),S=ot.get(T,w.length),S.init(z),S.state.textureUnits=zt.getTextureUnits(),w.push(S),Ft.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?Bt.setFromArrayCamera(z):mt.setFromProjectionMatrix(Ft,ti,z.reversedDepth),_t=this.localClippingEnabled,Lt=at.init(this.clippingPlanes,_t),M=wt.get(T,b.length),M.init(),b.push(M),this.info.render.frame++,pt.enabled===!0&&pt.isPresenting===!0){let Dt=A.xr.getDepthSensingMesh();Dt!==null&&Gh(Dt,z,-1/0,A.sortObjects)}Gh(T,z,0,A.sortObjects),M.finish(),D!==null&&D.updateLights(S.state.lightsArray),A.sortObjects===!0&&M.sort($,rt),ue=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,ue&&O.addToRenderList(M,T),this.info.autoReset===!0&&this.info.reset(),Lt===!0&&at.beginShadows();let K=S.state.shadowsArray;if(vt.render(K,T,z),Lt===!0&&at.endShadows(),(Y&&R.hasRenderPass())===!1){let Dt=M.opaque,St=M.transmissive;if(S.setupLights(),z.isArrayCamera){let Ct=z.cameras;if(St.length>0)for(let kt=0,Jt=Ct.length;kt<Jt;kt++){let ae=Ct[kt];Ef(Dt,St,T,ae)}ue&&O.render(T);for(let kt=0,Jt=Ct.length;kt<Jt;kt++){let ae=Ct[kt];wf(M,T,ae,ae.viewport)}}else St.length>0&&Ef(Dt,St,T,z),ue&&O.render(T),wf(M,T,z)}X!==null&&C===0&&(zt.updateMultisampleRenderTarget(X),zt.updateRenderTargetMipmap(X)),Y&&R.end(A),T.isScene===!0&&T.onAfterRender(A,T,z),yt.resetDefaultState(),G=-1,j=null,w.pop(),w.length>0?(S=w[w.length-1],zt.setTextureUnits(S.state.textureUnits),Lt===!0&&at.setGlobalState(A.clippingPlanes,S.state.camera)):S=null,b.pop(),b.length>0?M=b[b.length-1]:M=null,D!==null&&D.renderEnd()};function Gh(T,z,et,Y){if(T.visible===!1)return;if(T.layers.test(z.layers)){if(T.isGroup)et=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(z);else if(T.isLight)S.pushLight(T),T.castShadow&&S.pushShadow(T);else if(T.isSprite){let Dt=z.isArrayCamera?Bt:mt;if(!T.frustumCulled||T.intersectsFrustum(Dt)){Y&&qt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Ft);let St=ft.update(T),Ct=T.material;Ct.visible&&M.push(T,St,Ct,et,qt.z,null,z)}}else if(T.isMesh||T.isLine||T.isPoints){let Dt=z.isArrayCamera?Bt:mt;if(!T.frustumCulled||T.intersectsFrustum(Dt)){let St=ft.update(T),Ct=T.material;if(Y&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),qt.copy(T.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),qt.copy(St.boundingSphere.center)),qt.applyMatrix4(T.matrixWorld).applyMatrix4(Ft)),Array.isArray(Ct)){let kt=St.groups;for(let Jt=0,ae=kt.length;Jt<ae;Jt++){let Nt=kt[Jt],le=Ct[Nt.materialIndex];le&&le.visible&&M.push(T,St,le,et,qt.z,Nt,z)}}else Ct.visible&&M.push(T,St,Ct,et,qt.z,null,z)}}}let Et=T.children;for(let Dt=0,St=Et.length;Dt<St;Dt++)Gh(Et[Dt],z,et,Y)}function wf(T,z,et,Y){let{opaque:K,transmissive:Et,transparent:Dt}=T;S.setupLightsView(et),Lt===!0&&at.setGlobalState(A.clippingPlanes,et),Y&&Tt.viewport(Q.copy(Y)),K.length>0&&Za(K,z,et),Et.length>0&&Za(Et,z,et),Dt.length>0&&Za(Dt,z,et),Tt.buffers.depth.setTest(!0),Tt.buffers.depth.setMask(!0),Tt.buffers.color.setMask(!0),Tt.setPolygonOffset(!1)}function Ef(T,z,et,Y){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[Y.id]===void 0){let Nt=me.has("EXT_color_buffer_half_float")||me.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[Y.id]=new $n(1,1,{generateMipmaps:!0,type:Nt?gi:zn,minFilter:Ki,samples:Math.max(4,_e.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ce.workingColorSpace})}let Et=S.state.transmissionRenderTarget[Y.id],Dt=Y.viewport||Q;Et.setSize(Dt.z*A.transmissionResolutionScale,Dt.w*A.transmissionResolutionScale);let St=A.getRenderTarget(),Ct=A.getActiveCubeFace(),kt=A.getActiveMipmapLevel();A.setRenderTarget(Et),A.getClearColor(B),it=A.getClearAlpha(),it<1&&A.setClearColor(16777215,.5),A.clear(),ue&&O.render(et);let Jt=A.toneMapping;A.toneMapping=Ai;let ae=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),S.setupLightsView(Y),Lt===!0&&at.setGlobalState(A.clippingPlanes,Y),Za(T,et,Y),zt.updateMultisampleRenderTarget(Et),zt.updateRenderTargetMipmap(Et),me.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let le=0,Je=z.length;le<Je;le++){let Ue=z[le],{object:Ie,geometry:bn,material:Ut,group:Ln}=Ue;if(Ut.side===Ti&&Ie.layers.test(Y.layers)){let xe=Ut.side;Ut.side=Fn,Ut.needsUpdate=!0,Tf(Ie,et,Y,bn,Ut,Ln),Ut.side=xe,Ut.needsUpdate=!0,Nt=!0}}Nt===!0&&(zt.updateMultisampleRenderTarget(Et),zt.updateRenderTargetMipmap(Et))}A.setRenderTarget(St,Ct,kt),A.setClearColor(B,it),ae!==void 0&&(Y.viewport=ae),A.toneMapping=Jt}function Za(T,z,et){let Y=z.isScene===!0?z.overrideMaterial:null;for(let K=0,Et=T.length;K<Et;K++){let Dt=T[K],{object:St,geometry:Ct,group:kt}=Dt,Jt=Dt.material;Jt.allowOverride===!0&&Y!==null&&(Jt=Y),St.layers.test(et.layers)&&Tf(St,z,et,Ct,Jt,kt)}}function Tf(T,z,et,Y,K,Et){D!==null&&K.isNodeMaterial&&D.setObject(T,K),T.onBeforeRender(A,z,et,Y,K,Et),T.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),K.onBeforeRender(A,z,et,Y,T,Et),K.transparent===!0&&K.side===Ti&&K.forceSinglePass===!1?(K.side=Fn,K.needsUpdate=!0,A.renderBufferDirect(et,z,Y,K,T,Et),K.side=Es,K.needsUpdate=!0,A.renderBufferDirect(et,z,Y,K,T,Et),K.side=Ti):A.renderBufferDirect(et,z,Y,K,T,Et),T.onAfterRender(A,z,et,Y,K,Et)}function Af(T){let z=0;for(let et of T)et.texture!==null&&z++;return z}function yo(T,z,et){z.isScene!==!0&&(z=pe);let Y=Gt.get(T),K=S.state.lights,Et=S.state.shadowsArray,Dt=K.state.version,St=ht.getParameters(T,K.state,Et,z,et,S.state.lightProbeGridArray),Ct=ht.getProgramCacheKey(St),kt=Y.programs;Y.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?z.environment:null,Y.fog=z.fog;let Jt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;Y.envMap=P.get(T.envMap||Y.environment,Jt),Y.envMapRotation=Y.environment!==null&&T.envMap===null?z.environmentRotation:T.envMapRotation,kt===void 0&&(T.addEventListener("dispose",we),kt=new Map,Y.programs=kt,Y.programVariants=new Map);let ae=kt.get(Ct);if(ae!==void 0){if(Y.currentProgram===ae&&Y.lightsStateVersion===Dt)return Cf(T,St),ae}else St.uniforms=ht.getUniforms(T),D!==null&&T.isNodeMaterial&&D.build(T,et,St),T.onBeforeCompile(St,A),ae=ht.acquireProgram(St,Ct),kt.set(Ct,ae),Y.uniforms=St.uniforms;let Nt=Y.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Nt.clippingPlanes=at.uniform),Cf(T,St),Y.needsLights=a_(T),Y.lightsStateVersion=Dt,Y.needsLights&&(Nt.ambientLightColor.value=K.state.ambient,Nt.lightProbe.value=K.state.probe,Nt.sunLights.value=K.state.sun,Nt.sunLightShadows.value=K.state.sunShadow,Nt.directionalLights.value=K.state.directional,Nt.directionalLightShadows.value=K.state.directionalShadow,Nt.spotLights.value=K.state.spot,Nt.spotLightShadows.value=K.state.spotShadow,Nt.rectAreaLights.value=K.state.rectArea,Nt.ltc_1.value=K.state.rectAreaLTC1,Nt.ltc_2.value=K.state.rectAreaLTC2,Nt.pointLights.value=K.state.point,Nt.pointLightShadows.value=K.state.pointShadow,Nt.hemisphereLights.value=K.state.hemi,Nt.sunShadowMatrix.value=K.state.sunShadowMatrix,Nt.sunShadowCascade.value=K.state.sunShadowCascade,Nt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Nt.spotLightMatrix.value=K.state.spotLightMatrix,Nt.spotLightMap.value=K.state.spotLightMap,Nt.pointShadowMatrix.value=K.state.pointShadowMatrix),Y.numLightProbeGrids=Af(S.state.lightProbeGridArray),Y.currentProgram=ae,Y.uniformsList=null,ae}function s_(T,z,et,Y,K){let Et=Gt.get(T),Dt=Et.currentProgram.id+","+Y+","+K,St=Et.programVariants.get(Dt);return St===void 0?(St=yo(T,z,et),Et.programVariants.set(Dt,St)):(Et.currentProgram=St,Et.uniformsList=null,Et.outputColorSpace=Y,Et.toneMapping=K),St}function Rf(T){if(T.uniformsList===null){let z=T.currentProgram.getUniforms();T.uniformsList=Vr.seqWithValue(z.seq,T.uniforms)}return T.uniformsList}function Cf(T,z){let et=Gt.get(T);et.outputColorSpace=z.outputColorSpace,et.batching=z.batching,et.batchingColor=z.batchingColor,et.instancing=z.instancing,et.instancingColor=z.instancingColor,et.instancingMorph=z.instancingMorph,et.skinning=z.skinning,et.morphTargets=z.morphTargets,et.morphNormals=z.morphNormals,et.morphColors=z.morphColors,et.morphTargetsCount=z.morphTargetsCount,et.numClippingPlanes=z.numClippingPlanes,et.numIntersection=z.numClipIntersection,et.vertexAlphas=z.vertexAlphas,et.vertexTangents=z.vertexTangents,et.toneMapping=z.toneMapping}function r_(T,z,et,Y,K){z.isScene!==!0&&(z=pe),zt.resetTextureUnits();let Et=z.fog,Dt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?z.environment:null,St=X===null?A.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:ce.workingColorSpace,Ct=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,kt=P.get(Y.envMap||Dt,Ct),Jt=Y.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,ae=!!et.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Nt=!!et.morphAttributes.position,le=!!et.morphAttributes.normal,Je=!!et.morphAttributes.color,Ue=Ai;Y.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Ue=A.toneMapping);let Ie=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,bn=Ie!==void 0?Ie.length:0,Ut=Gt.get(Y),Ln=S.state.lights;if(Lt===!0&&(_t===!0||T!==j)){let Ge=T===j&&Y.id===G;at.setState(Y,T,Ge)}let xe=!1,zs=!1;Y.version===Ut.__version?Ut.needsLights&&Ut.lightsStateVersion!==Ln.state.version||K.isBatchedMesh&&Ut.batching===!1||!K.isBatchedMesh&&Ut.batching===!0||K.isBatchedMesh&&Ut.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Ut.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Ut.instancing===!1||!K.isInstancedMesh&&Ut.instancing===!0||K.isSkinnedMesh&&Ut.skinning===!1||!K.isSkinnedMesh&&Ut.skinning===!0||K.isInstancedMesh&&Ut.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Ut.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Ut.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Ut.instancingMorph===!1&&K.morphTexture!==null||Ut.envMap!==kt||Y.fog===!0&&Ut.fog!==Et||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==at.numPlanes||Ut.numIntersection!==at.numIntersection)||Ut.vertexAlphas!==Jt||Ut.vertexTangents!==ae||Ut.morphTargets!==Nt||Ut.morphNormals!==le||Ut.morphColors!==Je||Ut.morphTargetsCount!==bn||Ut.numLightProbeGrids!==Af(S.state.lightProbeGridArray)?xe=!0:(Ut.outputColorSpace!==St||Ut.toneMapping!==Ue)&&(zs=!0):(xe=!0,Ut.__version=Y.version);let Mn=Ut.currentProgram;(xe===!0||zs===!0)&&(Mn=zs===!0?s_(Y,z,K,St,Ue):yo(Y,z,K),D&&Y.isNodeMaterial&&D.onUpdateProgram(Y,Mn,Ut));let Ka=!1,cs=!1,Hs=!1,de=Mn.getUniforms(),_n=Ut.uniforms;if(Tt.useProgram(Mn.program)&&(Ka=!0,cs=!0,Hs=!0),Y.id!==G&&(G=Y.id,cs=!0),Ka||j!==T){Tt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),de.setValue(H,"projectionMatrix",T.projectionMatrix),de.setValue(H,"viewMatrix",T.matrixWorldInverse);let fn=de.map.cameraPosition;fn!==void 0&&fn.setValue(H,ge.setFromMatrixPosition(T.matrixWorld)),_e.logarithmicDepthBuffer&&de.setValue(H,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&de.setValue(H,"isOrthographic",T.isOrthographicCamera===!0),j!==T&&(j=T,cs=!0,Hs=!0)}if(Ut.needsLights&&(Ln.state.sunShadowMap.length>0&&de.setValue(H,"sunShadowMap",Ln.state.sunShadowMap,zt),Ln.state.directionalShadowMap.length>0&&de.setValue(H,"directionalShadowMap",Ln.state.directionalShadowMap,zt),Ln.state.spotShadowMap.length>0&&de.setValue(H,"spotShadowMap",Ln.state.spotShadowMap,zt),Ln.state.pointShadowMap.length>0&&de.setValue(H,"pointShadowMap",Ln.state.pointShadowMap,zt)),K.isSkinnedMesh){de.setOptional(H,K,"bindMatrix"),de.setOptional(H,K,"bindMatrixInverse");let Ge=K.skeleton;Ge&&(Ge.boneTexture===null&&Ge.computeBoneTexture(),de.setValue(H,"boneTexture",Ge.boneTexture,zt))}K.isBatchedMesh&&(de.setOptional(H,K,"batchingTexture"),de.setValue(H,"batchingTexture",K._matricesTexture,zt),de.setOptional(H,K,"batchingIdTexture"),de.setValue(H,"batchingIdTexture",K._indirectTexture,zt),de.setOptional(H,K,"batchingColorTexture"),K._colorsTexture!==null&&de.setValue(H,"batchingColorTexture",K._colorsTexture,zt));let ci=et.morphAttributes;if((ci.position!==void 0||ci.normal!==void 0||ci.color!==void 0)&&lt.update(K,et,Mn),(cs||Ut.receiveShadow!==K.receiveShadow)&&(Ut.receiveShadow=K.receiveShadow,de.setValue(H,"receiveShadow",K.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&z.environment!==null&&(_n.envMapIntensity.value=z.environmentIntensity),_n.dfgLUT!==void 0&&(_n.dfgLUT.value=a1()),cs){if(de.setValue(H,"toneMappingExposure",A.toneMappingExposure),Ut.needsLights&&o_(_n,Hs),Et&&Y.fog===!0&&xt.refreshFogUniforms(_n,Et),xt.refreshMaterialUniforms(_n,Y,L,nt,S.state.transmissionRenderTarget[T.id]),Ut.needsLights&&Ut.numLightProbeGrids>0){let Ge=v,fn=0;for(let ki of S.state.lightProbeGridArray)ki.texture!==null&&(Ge.textures[fn]=ki.texture,Ge.min[fn]=ki.boundingBox.min,Ge.max[fn]=ki.boundingBox.max,Ge.resolution[fn]=ki.resolution,fn++);for(let ki in Ge)Ge[ki].length=fn;_n.probesSH.value=Ge.textures,_n.probesMin.value=Ge.min,_n.probesMax.value=Ge.max,_n.probesResolution.value=Ge.resolution}Vr.upload(H,Rf(Ut),_n,zt)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Vr.upload(H,Rf(Ut),_n,zt),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&de.setValue(H,"center",K.center),de.setValue(H,"modelViewMatrix",K.modelViewMatrix),de.setValue(H,"normalMatrix",K.normalMatrix),de.setValue(H,"modelMatrix",K.matrixWorld),Y.uniformsGroups!==void 0){let Ge=Y.uniformsGroups;for(let fn=0,ki=Ge.length;fn<ki;fn++){let If=Ge[fn];Ht.update(If,Mn),Ht.bind(If,Mn)}}return Mn}function o_(T,z){T.ambientLightColor.needsUpdate=z,T.lightProbe.needsUpdate=z,T.sunLights.needsUpdate=z,T.sunLightShadows.needsUpdate=z,T.directionalLights.needsUpdate=z,T.directionalLightShadows.needsUpdate=z,T.pointLights.needsUpdate=z,T.pointLightShadows.needsUpdate=z,T.spotLights.needsUpdate=z,T.spotLightShadows.needsUpdate=z,T.rectAreaLights.needsUpdate=z,T.hemisphereLights.needsUpdate=z}function a_(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return tt},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(T,z,et){let Y=Gt.get(T);Y.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Gt.get(T.texture).__webglTexture=z,Gt.get(T.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:et,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,z){let et=Gt.get(T);et.__webglFramebuffer=z,et.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(T,z=0,et=0){X=T,tt=z,C=et;let Y=null,K=!1,Et=!1;if(T){let St=Gt.get(T);if(St.__useDefaultFramebuffer!==void 0){Tt.bindFramebuffer(H.FRAMEBUFFER,St.__webglFramebuffer),Q.copy(T.viewport),U.copy(T.scissor),ut=T.scissorTest,Tt.viewport(Q),Tt.scissor(U),Tt.setScissorTest(ut),G=-1;return}else if(St.__webglFramebuffer===void 0)zt.setupRenderTarget(T);else if(St.__hasExternalTextures)zt.rebindTextures(T,Gt.get(T.texture).__webglTexture,Gt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Jt=T.depthTexture;if(St.__boundDepthTexture!==Jt){if(Jt!==null&&Gt.has(Jt)&&(T.width!==Jt.image.width||T.height!==Jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");zt.setupDepthRenderbuffer(T)}}let Ct=T.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(Et=!0);let kt=Gt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(kt[z])?Y=kt[z][et]:Y=kt[z],K=!0):T.samples>0&&zt.useMultisampledRTT(T)===!1?Y=Gt.get(T).__webglMultisampledFramebuffer:Array.isArray(kt)?Y=kt[et]:Y=kt,Q.copy(T.viewport),U.copy(T.scissor),ut=T.scissorTest}else Q.copy(J).multiplyScalar(L).floor(),U.copy(ct).multiplyScalar(L).floor(),ut=Mt;if(et!==0&&(Y=V),Tt.bindFramebuffer(H.FRAMEBUFFER,Y)&&Tt.drawBuffers(T,Y),Tt.viewport(Q),Tt.scissor(U),Tt.setScissorTest(ut),K){let St=Gt.get(T.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+z,St.__webglTexture,et)}else if(Et){let St=z;for(let Ct=0;Ct<T.textures.length;Ct++){let kt=Gt.get(T.textures[Ct]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Ct,kt.__webglTexture,et,St)}}else if(T!==null&&et!==0){let St=Gt.get(T.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,St.__webglTexture,et)}G=-1};function Pf(T){let z=Gt.get(T);return(z.__readFormat!==T.format||z.__readType!==T.type)&&(z.__readFormat=T.format,z.__readType=T.type,z.__formatReadable=_e.textureFormatReadable(T.format),z.__typeReadable=_e.textureTypeReadable(T.type)),z}this.readRenderTargetPixels=function(T,z,et,Y,K,Et,Dt,St=0){if(!(T&&T.isWebGLRenderTarget)){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=Gt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Dt!==void 0&&(Ct=Ct[Dt],Array.isArray(Ct)&&(Ct=Ct[0])),Ct){Tt.bindFramebuffer(H.FRAMEBUFFER,Ct);try{let kt=T.textures[St],Jt=kt.format,ae=kt.type;T.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+St);let Nt=Pf(kt);if(Nt.__formatReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Nt.__typeReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=T.width-Y&&et>=0&&et<=T.height-K&&H.readPixels(z,et,Y,K,gt.convert(Jt),gt.convert(ae),Et)}finally{let kt=X!==null?Gt.get(X).__webglFramebuffer:null;Tt.bindFramebuffer(H.FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(T,z,et,Y,K,Et,Dt,St=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=Gt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Dt!==void 0&&(Ct=Ct[Dt],Array.isArray(Ct)&&(Ct=Ct[0])),Ct)if(z>=0&&z<=T.width-Y&&et>=0&&et<=T.height-K){Tt.bindFramebuffer(H.FRAMEBUFFER,Ct);let kt=T.textures[St],Jt=kt.format,ae=kt.type;T.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+St);let Nt=Pf(kt);if(Nt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Nt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let le=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,le),H.bufferData(H.PIXEL_PACK_BUFFER,Et.byteLength,H.STREAM_READ),H.readPixels(z,et,Y,K,gt.convert(Jt),gt.convert(ae),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let Je=X!==null?Gt.get(X).__webglFramebuffer:null;Tt.bindFramebuffer(H.FRAMEBUFFER,Je);let Ue=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Wp(H,Ue,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,le),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Et),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(le),H.deleteSync(Ue),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,z=null,et=0){let Y=Math.pow(2,-et),K=Math.floor(T.image.width*Y),Et=Math.floor(T.image.height*Y),Dt=z!==null?z.x:0,St=z!==null?z.y:0;zt.setTexture2D(T,0),H.copyTexSubImage2D(H.TEXTURE_2D,et,0,0,Dt,St,K,Et),Tt.unbindTexture()},this.copyTextureToTexture=function(T,z,et=null,Y=null,K=0,Et=0){let Dt,St,Ct,kt,Jt,ae,Nt,le,Je,Ue=T.isCompressedTexture?T.mipmaps[Et]:T.image;if(et!==null)Dt=et.max.x-et.min.x,St=et.max.y-et.min.y,Ct=et.isBox3?et.max.z-et.min.z:1,kt=et.min.x,Jt=et.min.y,ae=et.isBox3?et.min.z:0;else{let de=Math.pow(2,-K);Dt=Math.floor(Ue.width*de),St=Math.floor(Ue.height*de),T.isDataArrayTexture?Ct=Ue.depth:T.isData3DTexture?Ct=Math.floor(Ue.depth*de):Ct=1,kt=0,Jt=0,ae=0}Y!==null?(Nt=Y.x,le=Y.y,Je=Y.z):(Nt=0,le=0,Je=0);let Ie=gt.convert(z.format),bn=gt.convert(z.type),Ut;z.isData3DTexture?(zt.setTexture3D(z,0),Ut=H.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(zt.setTexture2DArray(z,0),Ut=H.TEXTURE_2D_ARRAY):(zt.setTexture2D(z,0),Ut=H.TEXTURE_2D),Tt.activeTexture(H.TEXTURE0),Tt.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,z.flipY),Tt.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),Tt.pixelStorei(H.UNPACK_ALIGNMENT,z.unpackAlignment);let Ln=Tt.getParameter(H.UNPACK_ROW_LENGTH),xe=Tt.getParameter(H.UNPACK_IMAGE_HEIGHT),zs=Tt.getParameter(H.UNPACK_SKIP_PIXELS),Mn=Tt.getParameter(H.UNPACK_SKIP_ROWS),Ka=Tt.getParameter(H.UNPACK_SKIP_IMAGES);Tt.pixelStorei(H.UNPACK_ROW_LENGTH,Ue.width),Tt.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ue.height),Tt.pixelStorei(H.UNPACK_SKIP_PIXELS,kt),Tt.pixelStorei(H.UNPACK_SKIP_ROWS,Jt),Tt.pixelStorei(H.UNPACK_SKIP_IMAGES,ae);let cs=T.isDataArrayTexture||T.isData3DTexture,Hs=z.isDataArrayTexture||z.isData3DTexture;if(T.isDepthTexture){let de=Gt.get(T),_n=Gt.get(z),ci=Gt.get(de.__renderTarget),Ge=Gt.get(_n.__renderTarget);Tt.bindFramebuffer(H.READ_FRAMEBUFFER,ci.__webglFramebuffer),Tt.bindFramebuffer(H.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer);for(let fn=0;fn<Ct;fn++)cs&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Gt.get(T).__webglTexture,K,ae+fn),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Gt.get(z).__webglTexture,Et,Je+fn)),H.blitFramebuffer(kt,Jt,kt+Dt,Jt+St,Nt,le,Nt+Dt,le+St,H.DEPTH_BUFFER_BIT,H.NEAREST);Tt.bindFramebuffer(H.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(K!==0||T.isRenderTargetTexture||Gt.has(T)){let de=Gt.get(T),_n=Gt.get(z);Tt.bindFramebuffer(H.READ_FRAMEBUFFER,I),Tt.bindFramebuffer(H.DRAW_FRAMEBUFFER,q);for(let ci=0;ci<Ct;ci++)cs?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,de.__webglTexture,K,ae+ci):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,de.__webglTexture,K),Hs?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,_n.__webglTexture,Et,Je+ci):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,_n.__webglTexture,Et),K!==0?H.blitFramebuffer(kt,Jt,kt+Dt,Jt+St,Nt,le,Nt+Dt,le+St,H.COLOR_BUFFER_BIT,H.NEAREST):Hs?H.copyTexSubImage3D(Ut,Et,Nt,le,Je+ci,kt,Jt,Dt,St):H.copyTexSubImage2D(Ut,Et,Nt,le,kt,Jt,Dt,St);Tt.bindFramebuffer(H.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Hs?T.isDataTexture||T.isData3DTexture?H.texSubImage3D(Ut,Et,Nt,le,Je,Dt,St,Ct,Ie,bn,Ue.data):z.isCompressedArrayTexture?H.compressedTexSubImage3D(Ut,Et,Nt,le,Je,Dt,St,Ct,Ie,Ue.data):H.texSubImage3D(Ut,Et,Nt,le,Je,Dt,St,Ct,Ie,bn,Ue):T.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Et,Nt,le,Dt,St,Ie,bn,Ue.data):T.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Et,Nt,le,Ue.width,Ue.height,Ie,Ue.data):H.texSubImage2D(H.TEXTURE_2D,Et,Nt,le,Dt,St,Ie,bn,Ue);Tt.pixelStorei(H.UNPACK_ROW_LENGTH,Ln),Tt.pixelStorei(H.UNPACK_IMAGE_HEIGHT,xe),Tt.pixelStorei(H.UNPACK_SKIP_PIXELS,zs),Tt.pixelStorei(H.UNPACK_SKIP_ROWS,Mn),Tt.pixelStorei(H.UNPACK_SKIP_IMAGES,Ka),Et===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&H.generateMipmap(Ut),Tt.unbindTexture()},this.initRenderTarget=function(T){Gt.get(T).__webglFramebuffer===void 0&&zt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?zt.setTextureCube(T,0):T.isData3DTexture?zt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?zt.setTexture2DArray(T,0):zt.setTexture2D(T,0),Tt.unbindTexture()},this.resetState=function(){tt=0,C=0,X=null,Tt.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}};var Nm={type:"change"},hd={type:"start"},Om={type:"end"},Xc=new $s,Um=new Dn,l1=Math.cos(70*Qi.DEG2RAD),ln=new F,Hn=2*Math.PI,ye={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},cd=1e-6,$c=class extends ea{constructor(t,e=null){super(t,e),this.state=ye.NONE,this.target=new F,this.cursor=new F,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ii.ROTATE,MIDDLE:ii.DOLLY,RIGHT:ii.PAN},this.touches={ONE:pi.ROTATE,TWO:pi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new F,this._lastQuaternion=new Le,this._lastTargetPosition=new F,this._quat=new Le().setFromUnitVectors(t.up,new F(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Fr,this._sphericalDelta=new Fr,this._scale=1,this._panOffset=new F,this._rotateStart=new Ot,this._rotateEnd=new Ot,this._rotateDelta=new Ot,this._panStart=new Ot,this._panEnd=new Ot,this._panDelta=new Ot,this._dollyStart=new Ot,this._dollyEnd=new Ot,this._dollyDelta=new Ot,this._dollyDirection=new F,this._mouse=new Ot,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=h1.bind(this),this._onPointerDown=c1.bind(this),this._onPointerUp=u1.bind(this),this._onContextMenu=x1.bind(this),this._onMouseWheel=p1.bind(this),this._onKeyDown=m1.bind(this),this._onTouchStart=g1.bind(this),this._onTouchMove=_1.bind(this),this._onMouseDown=d1.bind(this),this._onMouseMove=f1.bind(this),this._interceptControlDown=y1.bind(this),this._interceptControlUp=v1.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=ye.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Nm),this.update(),this.state=ye.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;ln.copy(e).sub(this.target),ln.applyQuaternion(this._quat),this._spherical.setFromVector3(ln),this.autoRotate&&this.state===ye.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Hn:n>Math.PI&&(n-=Hn),s<-Math.PI?s+=Hn:s>Math.PI&&(s-=Hn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(ln.setFromSpherical(this._spherical),ln.applyQuaternion(this._quatInverse),e.copy(this.target).add(ln),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=ln.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new F(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new F(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=ln.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Xc.origin.copy(this.object.position),Xc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Xc.direction))<l1?this.object.lookAt(this.target):(Um.setFromNormalAndCoplanarPoint(this.object.up,this.target),Xc.intersectPlane(Um,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>cd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>cd||this._lastTargetPosition.distanceToSquared(this.target)>cd?(this.dispatchEvent(Nm),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Hn/60*this.autoRotateSpeed*t:Hn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){ln.setFromMatrixColumn(e,0),ln.multiplyScalar(-t),this._panOffset.add(ln)}_panUp(t,e){this.screenSpacePanning===!0?ln.setFromMatrixColumn(e,1):(ln.setFromMatrixColumn(e,0),ln.crossVectors(this.object.up,ln)),ln.multiplyScalar(t),this._panOffset.add(ln)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;ln.copy(s).sub(this.target);let r=ln.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Hn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Hn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Hn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Hn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Hn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Hn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Hn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Hn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Ot,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function c1(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function h1(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function u1(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Om),this.state=ye.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function d1(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case ii.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ye.DOLLY;break;case ii.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ye.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ye.ROTATE}break;case ii.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ye.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ye.PAN}break;default:this.state=ye.NONE}this.state!==ye.NONE&&this.dispatchEvent(hd)}function f1(i){switch(this.state){case ye.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ye.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ye.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function p1(i){this.enabled===!1||this.enableZoom===!1||this.state!==ye.NONE||(i.preventDefault(),this.dispatchEvent(hd),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Om))}function m1(i){this.enabled!==!1&&this._handleKeyDown(i)}function g1(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case pi.ROTATE:if(this.enableRotate===!1){this.state=ye.NONE;break}this._handleTouchStartRotate(i),this.state=ye.TOUCH_ROTATE;break;case pi.PAN:if(this.enablePan===!1){this.state=ye.NONE;break}this._handleTouchStartPan(i),this.state=ye.TOUCH_PAN;break;default:this.state=ye.NONE}break;case 2:switch(this.touches.TWO){case pi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ye.TOUCH_DOLLY_PAN;break;case pi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ye.TOUCH_DOLLY_ROTATE;break;default:this.state=ye.NONE}break;default:this.state=ye.NONE}this.state!==ye.NONE&&this.dispatchEvent(hd)}function _1(i){switch(this._trackPointer(i),this.state){case ye.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ye.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ye.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ye.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ye.NONE}}function x1(i){this.enabled!==!1&&i.preventDefault()}function y1(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function v1(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var ud=new Dn,qc=new Ks,Xr=new Ot,dd=new F,Yc=class extends $c{constructor(t,e){super(t,e),this.screenSpacePanning=!1,this.mouseButtons={LEFT:ii.PAN,MIDDLE:ii.DOLLY,RIGHT:ii.ROTATE},this.touches={ONE:pi.PAN,TWO:pi.DOLLY_ROTATE},this._panWorldStart=new F}_handleMouseDownPan(t){if(super._handleMouseDownPan(t),this._panOffset.set(0,0,0),this.screenSpacePanning===!0)return;ud.setFromNormalAndCoplanarPoint(this.object.up,this.target);let n=this.domElement.getBoundingClientRect();Xr.x=(t.clientX-n.left)/n.width*2-1,Xr.y=-((t.clientY-n.top)/n.height)*2+1,qc.setFromCamera(Xr,this.object),qc.ray.intersectPlane(ud,this._panWorldStart)}_handleMouseMovePan(t){if(this.screenSpacePanning===!0){super._handleMouseMovePan(t);return}let n=this.domElement.getBoundingClientRect();Xr.x=(t.clientX-n.left)/n.width*2-1,Xr.y=-((t.clientY-n.top)/n.height)*2+1,qc.setFromCamera(Xr,this.object),qc.ray.intersectPlane(ud,dd)&&(dd.sub(this._panWorldStart),this._panOffset.copy(dd).negate(),this.update())}};var b1={Local:1.35,"Major Collector":1.12,"Minor Arterial":1.04};function pa(i,t=new Map){let{edges:e,nodes:n,signals:s}=i,r=new Uint8Array(n.length),o=new Set(s);for(let v of e)r[v.a]++,r[v.b]++;let a=[],c=[],l=[],h=[],d=[],u=[],f=[],m=(v,M,S,b,w,R,A)=>{let N=M.sp*.44704,D=M.len/N*(b1[M.cls]||1),V=o.has(b)?11:r[b]>2?M.cls==="Local"?6:2.5:0;a.push(S),c.push(b),l.push(v),h.push(w),f.push(R),d.push(D+(M.cls==="Interstate"?0:V)),u.push(Math.max(120,A*R))};e.forEach((v,M)=>{let S=Zn(v,t.get(M)),b=v.cap/Math.max(1,v.lf+v.lb);S.f&&m(M,v,v.a,v.b,1,S.f,b),S.b&&m(M,v,v.b,v.a,-1,S.b,b)});let _=a.length,g=n.length,p=new Int32Array(g+1),x=new Int32Array(_);for(let v of a)p[v+1]++;for(let v=0;v<g;v++)p[v+1]+=p[v];let y=p.slice();for(let v=0;v<_;v++)x[y[a[v]]++]=v;return{n:g,m:_,from:Int32Array.from(a),to:Int32Array.from(c),edge:l,dir:h,lanes:f,t0:Float64Array.from(d),cap:Float64Array.from(u),start:p,order:x}}function Zn(i,t){let e=Math.max(1,i.lf+i.lb);if(!t)return{f:i.lf,b:i.lb};if(t==="closed")return{f:0,b:0};if(t==="fwd")return{f:e,b:0};if(t==="rev")return{f:0,b:e};if(t[0]==="L"){let[n,s]=t.slice(1).split(",").map(Number);return{f:n,b:s}}return{f:Math.max(1,Math.ceil(e/2)),b:Math.max(1,Math.floor(e/2))}}function M1(i,t,e,n,s){n.fill(1/0),s.fill(-1),n[e]=0;let r=[e],o=[0];for(;r.length;){let a=r[0],c=o[0],l=r.pop(),h=o.pop();if(r.length){let d=0;for(;;){let u=2*d+1;if(u>=r.length||(u+1<r.length&&o[u+1]<o[u]&&u++,o[u]>=h))break;r[d]=r[u],o[d]=o[u],d=u}r[d]=l,o[d]=h}if(!(c>n[a]))for(let d=i.start[a];d<i.start[a+1];d++){let u=i.order[d],f=i.to[u],m=c+t[u];if(m<n[f]-1e-9){n[f]=m,s[f]=u;let _=r.length;for(r.push(f),o.push(m);_;){let g=_-1>>1;if(o[g]<=m)break;r[_]=r[g],o[_]=o[g],_=g}r[_]=f,o[_]=m}}}}var fd=(i,t,e)=>i.t0[t]*(1+.15*Math.min(40,(e/i.cap[t])**4));async function Zc(i,t,e,{iters:n=14,scale:s=1,tick:r,keep:o=3}={}){let a=t.length,c=new Float64Array(i.m),l=Float64Array.from(i.t0),h=new Float64Array(i.n),d=new Int32Array(i.n),u=new Float64Array(i.n),f=[],m=0;for(let p=1;p<=n;p++){let x=new Float64Array(i.m),y=p>n-o?[]:null;m=0;for(let M=0;M<a;M++){M1(i,l,t[M],h,d),y&&y.push(d.slice());for(let S=0;S<a;S++){let b=e[M*a+S]*s;if(!b||S===M)continue;let w=t[S];if(h[w]===1/0){m+=b;continue}for(;w!==t[M];){let R=d[w];x[R]+=b,w=i.from[R]}}}y&&f.push(y);let v=1/p;for(let M=0;M<i.m;M++)c[M]+=v*(x[M]-c[M]),l[M]=fd(i,M,c[M]);r&&await r(p/n)}let _=0,g=0;for(let p=0;p<i.m;p++)_+=c[p]*l[p]/3600;return{v:c,t:l,trees:f,lost:m,vht:_}}var md={left:1,straight:2,right:4},De={mergeSpeed:20,mergeLength:60,shortLink:50,throughBend:1.3,maxSetback:25,floor:3,bend:2,margin:1,minSin:.26,armSample:8,keep:8,lateral:2,fork:40,minTurn:3,near:2.2,step:.5,firstId:1e7},Gn=(i,t)=>Math.atan2(-(t[1]-i[1]),t[0]-i[0]),pd=2*Math.PI,gd=i=>(i%pd+pd)%pd,qr=i=>gd(i+Math.PI)-Math.PI;function ma(i){let t=[0];for(let e=1;e<i.length;e++)t.push(t[e-1]+Math.hypot(i[e][0]-i[e-1][0],i[e][1]-i[e-1][1]));return t}function _d(i,t,e){let n=1;for(;n<t.length-1&&t[n]<e;)n++;let s=t[n]-t[n-1],r=s>0?Math.min(1,Math.max(0,(e-t[n-1])/s)):0;return[i[n-1][0]+(i[n][0]-i[n-1][0])*r,i[n-1][1]+(i[n][1]-i[n-1][1])*r]}function S1(i,t,e){let n=ma(i),s=n[n.length-1]-e;if(t<=0&&e<=0)return i;let r=[_d(i,n,t)];for(let o=1;o<i.length-1;o++)n[o]>t&&n[o]<s&&r.push(i[o]);return r.push(_d(i,n,s)),r}function Fm(i,t=0,e=0){if(i.points.length<2)throw new Error(`edge ${i.id} needs at least two points`);let n=ma(i.points),s=n[n.length-1],r=S1(i.points,t,e),o=ma(r),a=o[o.length-1],c=(i.bay??0)>0,l=i.lanes+(c?1:0);return{...i,points:r,cum:o,length:a,fullLength:s,trimStart:t,headingIn:Gn(r[0],r[1]),headingOut:Gn(r[r.length-2],r[r.length-1]),priority:i.priority??0,inAngle:gd(Gn(r[r.length-2],r[r.length-1])+Math.PI),outAngle:gd(Gn(r[0],r[1])),exits:0,merging:!1,laneWidth:i.width?Math.min(3.2,i.width/(i.oneway?l:2*l)):3.2,totalLanes:l,bayLane:c?i.lanes:-1,bayStart:c?a-Math.min(i.bay,a):1/0}}var xd=(i,t)=>`${i}>${t}`;function w1(i){let t=new Map;for(let n of i.edges){let s=n.width??n.lanes*3.2*(n.oneway?1:2),r=(n.lanes-1)*Math.min(3.2,s/(n.oneway?n.lanes:2*n.lanes))/2;for(let[o,a,c,l]of[[n.from,n.to,n.points,2],[n.to,n.from,[...n.points].reverse(),1]]){let h=_d(c,ma(c),De.armSample),d=Gn(c[0],h),u=t.get(o)??new Map;t.set(o,u);let f=xd(n.base,a),m=u.get(f);u.set(f,{angle:d,width:Math.max(m?.width??0,s),side:Math.max(m?.side??0,r),flow:(m?.flow??0)|l})}}let e=new Map;for(let[n,s]of t)for(let[r,o]of s){let a=0;for(let[c,l]of s){if(c===r)continue;let h=Math.abs(qr(l.angle-o.angle)),d=Math.sin(h);if(d<De.minSin){Math.cos(h)>0&&o.flow!==3&&l.flow!==3&&o.flow!==l.flow&&(a=Math.max(a,(De.near+o.side+l.side)/Math.max(d,.001)));continue}a=Math.max(a,(l.width/2+o.width/2*Math.cos(h))/d)}a=Math.max(a,s.size>=3?De.floor:s.size===2?De.bend:0),e.set(`${n}:${r}`,a>0?Math.min(De.maxSetback,a+De.margin):0)}return e}var ir=class{constructor(t){this.spec=t;let e=w1(t);for(let n of t.edges){let s=ma(n.points),r=s[s.length-1],o=e.get(`${n.from}:${xd(n.base,n.to)}`)??0,a=e.get(`${n.to}:${xd(n.base,n.from)}`)??0,c=r-De.keep;if(c<=0)o=a=0;else if(o+a>c){let u=c/(o+a);o*=u,a*=u}let l=Fm(n,o,a);this.edges.set(n.id,l);let h=this.out.get(n.from)??[];h.push(l),this.out.set(n.from,h);let d=this.into.get(n.to)??[];d.push(l),this.into.set(n.to,d)}for(let n of this.edges.values()){let s=(this.out.get(n.to)??[]).filter(c=>c.base!==n.base&&!c.busOnly);if(!s.length||s.some(c=>$r(n,c)==="straight"))continue;let r=s.filter(c=>c.name&&c.name===n.name),a=(r.length?r:s.filter(c=>c.priority>=n.priority)).sort((c,l)=>Math.abs(Kc(n,c))-Math.abs(Kc(n,l)))[0];a&&Math.abs(Kc(n,a))<De.throughBend&&(n.through=a)}for(let n of this.edges.values()){for(let o of this.out.get(n.to)??[])o.base!==n.base&&!o.busOnly&&(n.exits|=md[$r(n,o)]);let s=(this.out.get(n.to)??[]).filter(o=>o.base!==n.base&&!o.busOnly&&$r(n,o)==="straight");if(s.length<2||n.lanes<2)continue;let r=s.reduce((o,a)=>a.priority*100+a.lanes>o.priority*100+o.lanes?a:o);for(let o of s){if(o===r||o.priority>=r.priority)continue;let a=Math.max(1,Math.min(o.lanes,n.lanes-1)),c=(1<<n.lanes)-1,l=E1(r,o);(n.branchLanes??=new Map).set(o.id,l?(1<<a)-1:c&~((1<<n.lanes-a)-1))}}for(let n of this.edges.values()){let s=(this.out.get(n.to)??[]).filter(c=>c.base!==n.base&&!c.busOnly);if(n.busOnly||s.length!==1)continue;let r=s[0],o=(this.into.get(n.to)??[]).filter(c=>c!==n&&!c.busOnly&&(c.priority>n.priority&&c.lanes>=n.lanes||c.priority===n.priority&&c.lanes>n.lanes&&Math.abs(Math.sin(n.headingOut-c.headingOut))<De.minSin)&&$r(c,r)==="straight"&&ts(c,r)&1),a=o[0];o.length===1&&Math.max(a.speed,n.speed)>=De.mergeSpeed&&a.length>=De.mergeLength&&(n.mergeInto=a,a.merging=!0)}for(let n of t.signals){let s={...n,cycle:n.phases.reduce((r,o)=>r+o.duration,0)};for(let r of this.edges.values())r.to===n.node&&(r.signal=s)}for(let n of t.bridges??[]){for(let s of n.gates)this.edge(s).gate=n;for(let s of n.landings)this.edge(s).landing=n}}edges=new Map;out=new Map;into=new Map;junctions=new Map;connectors=new Map;foes=new Map;nextId=De.firstId;edge(t){let e=this.edges.get(t);if(!e)throw new Error(`unknown edge ${t}`);return e}connector(t,e,n){let s=`${t.id}:${e}:${n.id}`,r=this.connectors.get(s);if(r)return r;let o=t.base===n.base?"left":$r(t,n),a=ts(t,n),c=[];for(let C=0;C<t.totalLanes;C++)a&1<<C&&c.push(C);let l=c.indexOf(e),h=n.lanes,d=Math.min(0,h-c.length),u=Math.max(0,h-c.length),f=Math.max(d,Math.min(u,Math.round((kn(n,0)-kn(t,c[0]??0))/n.laneWidth))),m=l<0?o==="left"?h-1:0:o==="left"?Math.min(h-1,Math.max(0,h-c.length+l)):o==="straight"?Math.min(h-1,Math.max(0,l+f)):Math.min(l,h-1),[_,g]=Pi(t,t.length,kn(t,e)),[p,x]=Pi(n,0,kn(n,m)),y=t.headingOut,v=n.headingIn,M=Math.hypot(p-_,x-g),S=t.base===n.base?Math.max(6,M*.6):M*(o==="straight"?.33:.45),b=[_+Math.cos(y)*S,g-Math.sin(y)*S],w=[p-Math.cos(v)*S,x+Math.sin(v)*S],R=Math.max(8,Math.ceil((M+2*S)/.75)),A=[];for(let C=0;C<=R;C++){let X=C/R,G=1-X;A.push([G*G*G*_+3*G*G*X*b[0]+3*G*X*X*w[0]+X*X*X*p,G*G*G*g+3*G*G*X*b[1]+3*G*X*X*w[1]+X*X*X*x])}M<.3&&A.splice(1,A.length-1,[_+Math.cos(y)*.5,g-Math.sin(y)*.5]);let N=Math.abs(qr(v-y)),D=Math.min(t.speed,n.speed),V=N<.25?D:Math.min(D,Math.max(De.minTurn,Math.sqrt(De.lateral*Math.max(1,M/(2*Math.sin(N/2)))))),I=this.nextId++,q=Fm({id:I,base:t.base,from:t.to,to:t.to,points:A,lanes:1,speed:V,oneway:!0,width:3.2,priority:t.priority,name:`${t.name??""} to ${n.name??""}`});q.connector={node:t.to,from:t,to:n,srcLane:e,dstLane:m,turn:o},this.edges.set(I,q),this.connectors.set(s,q);let tt=this.junctions.get(t.to)??[];return tt.push(q),this.junctions.set(t.to,tt),q}foe(t,e){let n=t.id>e.id,s=n?`${e.id}:${t.id}`:`${t.id}:${e.id}`,r=this.foes.get(s);return r===void 0&&(r=n?Bm(e,t):Bm(t,e),this.foes.set(s,r)),r&&n?{inA:r.inB,outA:r.outB,inB:r.inA,outB:r.outA,merge:r.merge}:r}};function km(i,t){let e=-1,n=-1;for(let s=0;s<=i.length+1e-9;s+=De.step){let[r,o]=As(i,s),a=1/0;for(let c=1;c<t.points.length;c++){let l=t.points[c-1],h=t.points[c],d=h[0]-l[0],u=h[1]-l[1],f=d*d+u*u,m=f>0?Math.min(1,Math.max(0,((r-l[0])*d+(o-l[1])*u)/f)):0;a=Math.min(a,Math.hypot(r-l[0]-d*m,o-l[1]-u*m))}a<De.near&&(e<0&&(e=s),n=s)}return e<0?null:[e,Math.min(i.length,n+De.step)]}function Bm(i,t){let e=i.connector,n=t.connector,s=e.to===n.to&&e.dstLane===n.dstLane,r=km(i,t),o=km(t,i);return s?{inA:r?.[0]??i.length,outA:i.length,inB:o?.[0]??t.length,outB:t.length,merge:s}:!r||!o?null:{inA:r[0],outA:r[1],inB:o[0],outB:o[1],merge:s}}function Pi(i,t,e){let{points:n,cum:s}=i,r=1;for(;r<s.length-1&&s[r]<t;)r++;let o=n[r-1],a=n[r],c=s[r]-s[r-1],l=c>0?Math.min(1,Math.max(0,(t-s[r-1])/c)):0,h=Gn(o,a),d=Math.min(4,c/2);d>0&&r>1&&t-s[r-1]<d?h=zm(Gn(n[r-2],o),h,.5+.5*(t-s[r-1])/d):d>0&&r<s.length-1&&s[r]-t<d&&(h=zm(h,Gn(a,n[r+1]),.5-.5*(s[r]-t)/d));let u=o[0]+(a[0]-o[0])*l,f=o[1]+(a[1]-o[1])*l;return[u+Math.sin(h)*e,f+Math.cos(h)*e,h]}var zm=(i,t,e)=>i+qr(t-i)*e;function As(i,t){let{points:e,cum:n}=i,s=1;for(;s<n.length-1&&n[s]<t;)s++;let r=e[s-1],o=e[s],a=n[s]-n[s-1],c=a>0?Math.min(1,Math.max(0,(t-n[s-1])/a)):0;return[r[0]+(o[0]-r[0])*c,r[1]+(o[1]-r[1])*c,Gn(r,o)]}function Kc(i,t){return qr(t.headingIn-i.headingOut)}function E1(i,t){let[e,n]=As(t,Math.min(t.length,De.fork)),s=1/0,r=0;for(let o=0;o<=Math.min(i.length,De.fork*3);o+=De.step*4){let[a,c,l]=As(i,o),h=Math.hypot(e-a,n-c);h<s&&(s=h,r=(e-a)*Math.sin(l)+(n-c)*Math.cos(l))}return r>0}function $r(i,t){if(i.through===t)return"straight";let e=Kc(i,t);return e>.5?"left":e<-.5?"right":"straight"}function kn(i,t){let e=i.totalLanes;return(i.oneway?e/2-t-.5:e-t-.5)*i.laneWidth}function ts(i,t){let e=(1<<i.lanes)-1;if(!t)return e;let n=$r(i,t),s=i.bayLane>=0?1<<i.bayLane:0,r=i.branchLanes?.get(t.id);if(r)return r;if(i.exits===md[n]||i.length<De.shortLink)return e|(n==="left"?s:0);if(!(i.exits&md.straight)&&i.lanes>1){let o=Math.ceil(i.lanes/2);if(n==="right")return(1<<o)-1;if(n==="left")return e&~((1<<i.lanes-o)-1)|s}return n==="left"?1<<i.lanes-1|s:n==="right"?1:e}var Rn={saturationPerLane:1800,yellow:3,lostPerPhase:4,minCycle:50,maxCycle:120,minGreen:7,sameAxis:.5,arterialPriority:3,maxLink:600},yd={turn:.5,minVolume:120,product:[5e4,9e4,11e4]},Gm=(i,t)=>Math.atan2(-(t[1]-i[1]),t[0]-i[0]),Rs=i=>Gm(i.points[i.points.length-2],i.points[i.points.length-1]),vd=i=>Gm(i.points[0],i.points[1]),bd=(i,t)=>Math.abs(Math.sin(i-t))<Rn.sameAxis;function T1(i){let t=0;for(let e=1;e<i.points.length;e++)t+=Math.hypot(i.points[e][0]-i.points[e-1][0],i.points[e][1]-i.points[e-1][1]);return t}function A1(i){let t=Math.min(.9,i.reduce((a,c)=>a+c,0)),e=i.length*Rn.lostPerPhase,s=Math.min(Rn.maxCycle,Math.max(Rn.minCycle,(1.5*e+5)/(1-t)))-e,r=i.reduce((a,c)=>a+Math.max(c,.01),0),o=i.map(a=>Math.max(Rn.minGreen,s*Math.max(a,.01)/r));return{cycle:o.reduce((a,c)=>a+c,0)+e,greens:o}}var R1=i=>Math.atan2(Math.sin(i),Math.cos(i));function C1(i,t,e,n){let s=f=>e(f.id)/(Rn.saturationPerLane*f.lanes),r={green:i,ratio:Math.max(...i.map(s))};if(i.length!==2)return[r];let[o,a]=i;if(Math.cos(Rs(o)-Rs(a))>-.5)return[r];let c=f=>t.filter(m=>m.base!==f.base&&R1(vd(m)-Rs(f))>yd.turn).reduce((m,_)=>m+n(f.id,_.id),0),l=(f,m)=>{let _=c(f);return _>=yd.minVolume&&_*e(m.id)>=yd.product[Math.min(m.lanes,3)-1]},h=l(o,a),d=l(a,o);if(h&&d)return[{green:[o],ratio:s(o)},{green:[a],ratio:s(a)}];let u=h?o:d?a:void 0;return u?[{green:[u],ratio:c(u)/Rn.saturationPerLane},r]:[r]}function Vm(i,t,e){let n=new Map,s=new Map;for(let o of i.edges)n.set(o.to,[...n.get(o.to)??[],o]),s.set(o.from,[...s.get(o.from)??[],o]);let r=[];for(let o of i.signals){let a=n.get(o.node)??[];if(!a.length)continue;let c=a.reduce((_,g)=>(g.priority??0)*1e4+t(g.id)>(_.priority??0)*1e4+t(_.id)?g:_),l=Rs(c),h=s.get(o.node)??[],d=e??((_,g)=>{let x=h.filter(y=>y.base!==i.edges.find(v=>v.id===_)?.base).reduce((y,v)=>y+t(v.id),0);return x?t(_)*t(g)/x:0}),f=[a.filter(_=>bd(Rs(_),l)),a.filter(_=>!bd(Rs(_),l))].filter(_=>_.length).flatMap(_=>C1(_,h,t,d)),{greens:m}=A1(f.map(_=>_.ratio));r.push({node:o.node,offset:0,yellow:Rn.yellow,source:"estimated",flowRatio:f.reduce((_,g)=>_+g.ratio,0),phases:f.map((_,g)=>({duration:m[g]+Rn.lostPerPhase,green:_.green.map(p=>p.id)}))})}return I1(i,r),r}function Hm(i,t){let e=0;for(let n of i.phases){if(n.green.some(t))return e;e+=n.duration}return 0}function P1(i,t){let e=i.phases.reduce((r,o)=>r+o.duration,0),n=i.phases.length*Rn.lostPerPhase,s=(t-n)/Math.max(1,e-n);i.phases=i.phases.map(r=>({...r,duration:(r.duration-Rn.lostPerPhase)*s+Rn.lostPerPhase}))}function I1(i,t){let e=new Map(t.map(a=>[a.node,a])),n=new Map(i.edges.map(a=>[a.id,a])),s=new Map;for(let a of i.edges)s.set(a.from,[...s.get(a.from)??[],a]);let r=new Map;for(let a of t)for(let c of s.get(a.node)??[]){if((c.priority??0)<Rn.arterialPriority)continue;let l=c,h=0,d=0,u=new Set;for(;l&&h<Rn.maxLink&&!u.has(l.id);){u.add(l.id);let f=T1(l);if(h+=f,d+=f/l.speed,e.has(l.to)&&l.to!==a.node){r.set(a.node,[...r.get(a.node)??[],{to:l.to,time:d,first:c,last:l}]);break}let m=Rs(l),_=l;l=(s.get(l.to)??[]).find(g=>g.base!==_.base&&(g.priority??0)>=Rn.arterialPriority&&Math.cos(vd(g)-m)>Math.cos(Rn.sameAxis))}}let o=new Set;for(let a of[...t].sort((c,l)=>l.flowRatio-c.flowRatio)){if(o.has(a.node))continue;o.add(a.node);let c=a.phases.reduce((h,d)=>h+d.duration,0),l=[a];for(;l.length;){let h=l.shift();for(let d of r.get(h.node)??[]){let u=e.get(d.to);if(o.has(u.node))continue;o.add(u.node),P1(u,c);let f=vd(d.first),m=Hm(h,g=>bd(Rs(n.get(g)),f)),_=Hm(u,g=>g===d.last.id);u.offset=h.offset+m+d.time-_,l.push(u)}}}}var L1=.44704,D1=52,N1=3,U1=7.3,O1=.75,F1=2.8,k1=40,B1=45,z1=.4,H1=.26,G1=/\bCrossover\b/i,Yr={name:"Casco Bay Bridge",gate:"Route 77 Sb",landing:"Route 77 Nb",warn:10,closed:420,hours:[5,13,21]},V1={Interstate:5,"Other Freeway or Expressway":5,"Other Principal Arterial":4,"Minor Arterial":3,"Major Collector":2,Local:1};function jc(i,t,e,n,s){let r=new Uint8Array(i.n),o=new Uint8Array(i.n);for(let p=0;p<i.m;p++)r[i.to[p]]++,o[i.from[p]]++;let a=Array.from({length:i.n},()=>[]);for(let p=0;p<i.m;p++)a[i.from[p]].push(p);let c=p=>{let x=t.edges[i.edge[p]].P;return i.dir[p]>0?[x[0],x[1]]:[x[x.length-1],x[x.length-2]]},l=(p,x)=>a[i.to[p]].some(y=>{if(i.edge[y]===i.edge[p]||e?.[i.edge[y]])return!1;let[v,M]=c(y),S=Math.atan2(M[1]-v[1],M[0]-v[0])-x;return Math.cos(S)>0&&Math.abs(Math.sin(S))<H1}),h=[],d=[];for(let p=0;p<i.m;p++){let x=i.edge[p],y=t.edges[x],v=i.dir[p]>0;if(G1.test(y.n??""))continue;let M=v?y.P:y.P.slice().reverse(),S=M[M.length-1],b=M[M.length-2],w=0;for(let V=1;V<M.length;V++)w+=Math.hypot(M[V][0]-M[V-1][0],M[V][1]-M[V-1][1]);let R=!e?.[x],A=i.lanes[p],D=y.w/(R?A+1:2*(A+1))>=F1&&w>=k1&&o[i.to[p]]>=3&&!(R&&l(p,Math.atan2(b[1]-S[1],b[0]-S[0])))?Math.min(B1,w*z1):0;h.push({id:p,base:x,from:i.from[p],to:i.to[p],points:M,lanes:i.lanes[p],speed:y.sp*L1,oneway:R,width:y.w,reversed:!v,priority:(V1[y.cls??""]??1)-(/\bRamp\b/i.test(y.n??"")?1:0),...D?{bay:D}:{},...y.n?{name:y.n}:{}}),d[p]=Math.abs(Math.sin(Math.atan2(S[1]-b[1],S[0]-b[0])+O1))>Math.SQRT1_2?1:0}let u=t.signals.filter(p=>r[p]>=3).map(p=>{let x=h.filter(y=>y.to===p);return{node:p,offset:-p*U1,yellow:N1,source:"guess",phases:[1,0].map(y=>({duration:D1/2,green:x.filter(v=>d[v.id]===y).map(v=>v.id)}))}}),f=h.filter(p=>p.name===Yr.gate&&!o[p.to]).map(p=>p.id),m=h.filter(p=>p.name===Yr.landing&&!r[p.from]).map(p=>p.id),_=f.length&&m.length?[{name:Yr.name,gates:f,landings:m,warn:Yr.warn,openings:Yr.hours.map(p=>({at:p*3600,duration:Yr.closed})),source:"guess"}]:[],g={version:"0.11",nodes:t.nodes.map(([p,x],y)=>({id:y,x:p/10,z:x/10})),edges:h,signals:u,bridges:_};return n&&(g.signals=Vm(g,p=>n[p]??0,s&&((p,x)=>s.get(W1(p,x))??0))),g}function Qc(i,t,e){for(let n of i.edges.values())if(!n.connector&&n.base===t&&!n.reversed===e)return n}var sr=(i,t)=>i.reversed?i.fullLength-i.trimStart-t:t-i.trimStart,Md=(i,t)=>i.reversed?i.fullLength-i.trimStart-t:i.trimStart+t,W1=(i,t)=>i*1e5+t;var Jc=class{constructor(t,e,n,s,r){this.g=t;this.zones=e;this.res=s;this.net=r;this.cum=new Float64Array(n.length);let o=0;for(let a=0;a<n.length;a++)o+=n[a],this.cum[a]=o;this.tot=o}cum;tot;route(t){let{cum:e,zones:n,res:s,g:r}=this,o=t()*this.tot,a=0,c=e.length-1;for(;a<c;){let _=a+c>>1;e[_]<o?a=_+1:c=_}let l=n.length,h=a/l|0,d=a%l;if(h===d)return null;let u=s.trees[t()*s.trees.length|0][h],f=[],m=n[d];for(;m!==n[h];){let _=u[m];if(_<0||this.net&&!this.net.edges.has(_))return null;f.push(_),m=r.from[_]}return f.reverse()}startOn(t,e){let n=0;for(let o of t)n+=this.res.t[o];let s=e()*n,r=0;for(;r<t.length-1&&(s-=this.res.t[t[r]])>0;)r++;return r}};var ri={taper:60,splay:30,blend:30,step:6,reach:400},X1=i=>{let t=[];for(let e=0;e<i.length;e+=2)t.push([i[e]/10,i[e+1]/10]);return t},$1=i=>i.flatMap(([t,e])=>[Math.round(t*10),Math.round(e*10)]);function th(i){let t=[0];for(let e=1;e<i.length;e++)t.push(t[e-1]+Math.hypot(i[e][0]-i[e-1][0],i[e][1]-i[e-1][1]));return t}function ga(i,t,e){let n=1;for(;n<t.length-1&&t[n]<e;)n++;let s=i[n-1],r=i[n],o=t[n]-t[n-1],a=o>0?Math.min(1,Math.max(0,(e-t[n-1])/o)):0;return[s[0]+(r[0]-s[0])*a,s[1]+(r[1]-s[1])*a,Gn(s,r)]}function eh(i,t,e,n){let s=1/0,r=0,o=0;for(let a=1;a<i.length;a++){let c=i[a-1],l=i[a],h=l[0]-c[0],d=l[1]-c[1],u=h*h+d*d;if(u<=0)continue;let f=Math.min(1,Math.max(0,((e-c[0])*h+(n-c[1])*d)/u)),m=Math.hypot(e-c[0]-h*f,n-c[1]-d*f);m<s&&(s=m,r=t[a-1]+f*Math.sqrt(u),o=((n-c[1])*h-(e-c[0])*d)/Math.sqrt(u))}return{u:r,side:o}}var Wm=i=>{let t=Math.min(1,Math.max(0,i));return t*t*(3-2*t)};function Xm(i,t,e,n){let[s,r,o]=ga(i,t,e);return[s+Math.sin(o)*n,r+Math.cos(o)*n]}function $m(i,t){return{need:((t.width??t.lanes*3.2)+(i.width??i.lanes*3.2))/2,lane:kn(t,0)+(i.laneWidth+t.laneWidth)/2-kn(i,i.lanes-1)}}function q1(i,t,e,n){let s=th(i),r=th(t),o=s.at(-1),a=r.at(-1),{need:c,lane:l}=$m(e,n),h=-1;for(let y=o;y>=Math.max(0,o-ri.reach);y-=1){let[v,M]=ga(i,s,y),{side:S}=eh(t,r,v,M);if(S<-1)return;if(S>=c){h=y;break}}if(h<0)return;let[d,u]=ga(i,s,h),{u:f}=eh(t,r,d,u),m=a-f;if(f<=0||m<ri.step*3)return;let _=Math.min(ri.taper,m/3),g=Math.min(ri.blend,m/3),p=y=>y>a-_?l*(a-y)/_:c+(l-c)*Wm((y-f)/g),x=i.filter((y,v)=>s[v]<h);x.push([d,u]);for(let y=f+ri.step;y<a-1e-6;y+=ri.step)x.push(Xm(t,r,y,p(y)));return x.push(i.at(-1)),x}function Y1(i,t,e,n){let s=th(i),r=th(t),o=s.at(-1),{need:a,lane:c}=$m(e,n),l=-1;for(let p=0;p<=Math.min(o,ri.reach);p+=1){let[x,y]=ga(i,s,p),{side:v}=eh(t,r,x,y);if(v<-1)return;if(v>=a){l=p;break}}if(l<0)return;let[h,d]=ga(i,s,l),{u}=eh(t,r,h,d);if(u<ri.step*3)return;let f=Math.min(ri.splay,u/3),m=Math.min(ri.blend,u/3),_=p=>p<f?c*p/f:a+(c-a)*Wm((u-p)/m),g=[i[0]];for(let p=ri.step;p<u-1e-6;p+=ri.step)g.push(Xm(t,r,p,_(p)));g.push([h,d]);for(let p=0;p<i.length;p++)s[p]>l&&g.push(i[p]);return g}function Z1(i,t){let e=(i.out.get(t.from)??[]).filter(s=>s!==t&&!s.busOnly&&s.base!==t.base&&Math.cos(s.headingIn-t.headingIn)>0&&Math.abs(Math.sin(s.headingIn-t.headingIn))<De.minSin),n=e[0];if(!(e.length!==1||!n.oneway||!(n.priority>t.priority||n.priority===t.priority&&n.lanes>t.lanes)))return Math.max(n.speed,t.speed)>=De.mergeSpeed?n:void 0}function qm(i,t){let e={...i,edges:i.edges.map(a=>({...a,P:X1(a.p)}))},n=i.edges.map(a=>a.lf>0&&a.lb>0?1:0),s=new ir(jc(t,e,n)),r=new Map(s.spec.edges.map(a=>[a.id,a.points])),o=new Map;for(let a of s.edges.values()){if(a.connector||a.busOnly||!a.oneway||o.has(a.base))continue;let c=a.mergeInto,l=Z1(s,a),h=r.get(a.id),d=c&&q1(h,r.get(c.id),a,c);d&&(h=d);let u=l&&Y1(h,r.get(l.id),a,l);u&&(h=u),(d||u)&&o.set(a.base,a.reversed?[...h].reverse():h)}for(let[a,c]of o)i.edges[a].p=$1(c);return o.size}var Jr=i=>Uint8Array.from(atob(i),t=>t.charCodeAt(0)),We=i=>i/10,xi=i=>{let t=[];for(let e=0;e<i.length;e+=2)t.push([i[e]/10,i[e+1]/10]);return t},ih=(i,t,e)=>{let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++){let o=i[s],a=i[r];o[1]>e!=a[1]>e&&t<(a[0]-o[0])*(e-o[1])/(a[1]-o[1])+o[0]&&(n=!n)}return n},es=i=>{let t=Math.sin(i*127.1+311.7)*43758.5453;return t-Math.floor(t)};function Jm(i,t=[]){let[e,n,s,r]=i.meta.frame,[o,a,c]=i.meta.grid,l=new Int16Array(Jr(i.terrain).buffer);for(let g=0;g<t.length;g+=2)l[t[g]]=t[g+1];let h=(g,p)=>{let x=Math.min(o-1.001,Math.max(0,(g-e)/c)),y=Math.min(a-1.001,Math.max(0,(p-n)/c)),v=x|0,M=y|0,S=x-v,b=y-M,w=M*o+v,R=l[w],A=l[w+1],N=l[w+o],D=l[w+o+1];return(S+b<=1?R+(A-R)*S+(N-R)*b:D+(N-D)*(1-S)+(A-D)*(1-b))/10},d=new Float32Array(o*a*3),u=new Float32Array(o*a*2),f=new Uint32Array((o-1)*(a-1)*6);for(let g=0,p=0;g<a;g++)for(let x=0;x<o;x++,p++)d.set([e+x*c,l[p]/10,n+g*c],p*3),u.set([x*c/s,1-g*c/r],p*2);let m=0;for(let g=0;g<a-1;g++)for(let p=0;p<o-1;p++){let x=g*o+p;f.set([x,x+o,x+1,x+1,x+o,x+o+1],m),m+=6}let _=new tn;return _.setAttribute("position",new yn(d,3)),_.setAttribute("uv",new yn(u,2)),_.setIndex(new yn(f,1)),_.computeVertexNormals(),{geo:_,h,x0:e,z0:n,W:s,H:r}}function jm(i,t,e,n){let s=document.createElement("canvas");s.width=s.height=n;let r=s.getContext("2d"),o=n/e.W,a=n/e.H,c=u=>{r.moveTo((We(u[0])-e.x0)*o,(We(u[1])-e.z0)*a);for(let f=2;f<u.length;f+=2)r.lineTo((We(u[f])-e.x0)*o,(We(u[f+1])-e.z0)*a);r.closePath()},l=(u,f)=>{r.fillStyle=f,r.beginPath(),u.forEach(c),r.fill("evenodd")},h=u=>{r.globalCompositeOperation="source-over",r.fillStyle="#e8dcb4",r.fillRect(0,0,n,n),l(i.pen,u?"#dcdcd4":"#c6c7b8"),t.forEach((f,m)=>l(f[0],u?u(f,m):K1(f))),u||i.parks.forEach(f=>l(f,"#86aa60")),r.lineWidth=Math.max(.6,.5*o),r.strokeStyle=u?"rgba(255,255,255,.75)":"rgba(60,60,45,.14)",r.beginPath(),t.forEach(f=>f[0].forEach(c)),r.stroke(),r.save(),r.shadowColor="rgba(20,24,28,.5)",r.shadowBlur=4.5*o,r.fillStyle="rgba(40,42,44,.55)",r.beginPath(),i.buildings.forEach(f=>c(f[0][0])),r.fill(),r.restore(),r.globalCompositeOperation="destination-out",i.ocean.forEach(f=>l(f,"#000")),r.globalCompositeOperation="source-over"},d=new qs(s);return d.colorSpace=xn,d.anisotropy=8,{tex:d,draw:u=>{h(u),d.needsUpdate=!0}}}function K1(i){let t=i[3];return/PARKING/.test(t)?"#a3a7a6":/FAMILY|ROOMING|BED/.test(t)?"#a3b580":/VACANT|LAND BANK/.test(t)?"#a5aa7b":/CONDO/.test(t)?"#b4b99a":"#c8c5b7"}function Qm(i,t){let n=document.createElement("canvas");n.width=n.height=1024;let s=n.getContext("2d",{willReadFrequently:!0});s.beginPath();for(let o of i.ocean)for(let a of o){for(let c=0;c<a.length;c+=2)s[c?"lineTo":"moveTo"]((We(a[c])-t.x0)/t.W*1024,(We(a[c+1])-t.z0)/t.H*1024);s.closePath()}s.fill("evenodd");let r=s.getImageData(0,0,1024,1024).data;return(o,a)=>{let c=(o-t.x0)/t.W*1024|0,l=(a-t.z0)/t.H*1024|0;return c<0||l<0||c>=1024||l>=1024||r[(l*1024+c)*4+3]>127}}var be=class{constructor(){this.p=[],this.n=[],this.c=[],this.w=[],this.i=[]}v(t,e,n,s,r,o,a,c){return this.p.push(t,e,n),this.n.push(s,r,o),this.c.push(a[0],a[1],a[2]),c&&this.w.push(c[0],c[1],c[2],c[3]),this.p.length/3-1}tri(t,e,n){this.i.push(t,e,n)}get count(){return this.p.length/3}build(t){let e=new tn;return e.setAttribute("position",new ee(this.p,3)),e.setAttribute("normal",new ee(this.n,3)),e.setAttribute("color",new yn(new Uint8Array(this.c.map(n=>Math.round(n*255))),3,!0)),t&&e.setAttribute("wall",new ee(this.w,4)),e.setIndex(this.i),e}},Zt=i=>{let t=parseInt(i.slice(1),16),e=n=>(n/=255,n<=.04045?n/12.92:((n+.055)/1.055)**2.4);return[e(t>>16),e(t>>8&255),e(t&255)]};var J1=["#f2efe6","#e6e3d8","#cdd4d3","#b9c4c6","#8fa3a8","#d9cba6","#b7c0a4","#a9b7ad","#c9b59b","#d8d2c6","#9aa3a1","#7f8f99","#c48a72","#e9dfc7"].map(Zt),Sd=["#9c5a47","#a7634e","#8d4f40","#b0705a","#96604e","#a3715f","#7f4a3d"].map(Zt),Ym=["#c9c2b2","#b9b5aa","#d6d0c2","#a9a89f","#bfae98","#cfcac0"].map(Zt),j1=["#b5b8b5","#9fa7a8","#c5c3ba","#8c979a"].map(Zt),Zm=["#5b5f62","#4d5255","#6a6662","#73695f","#55606a"].map(Zt),Km=["#aaa9a3","#bdbbb3","#989a98","#cbc8be"].map(Zt),Cs=(i,t)=>i[Math.min(i.length-1,t*i.length|0)],Zr=Zt("#8a4236"),nh=Zt("#eeebe2"),wd=Zt("#4a4f52"),Q1={"Portland Observatory":{sides:8,height:27,rings:[[5.5,0,Zr],[4.45,5,Zr],[4.05,8,Zr],[3.6,11,Zr],[3.1,15,Zr],[2.45,19.8,Zr],[2.9,20.3,nh],[2.9,21.5,nh],[1.65,21.5,nh],[1.65,24,nh],[1.9,24.1,wd],[.5,26.2,wd],[.12,27,wd]]}};function tg(i,t,e,n={}){let s=new be,r=[],o=/FAMILY|BED|ROOMING/;i.buildings.forEach((c,l)=>{let[h,d,u,f,m,_,g,p,x]=c,y=n[l],v=y?5:_,M=t[d],S=M?M[3]:"",b=es(l+1),w=es(l*3.7+9),R=We(y?y[1]:m),A=s.i.length,N=We(u)-.8,D=y?We(y[0]):We(u+f)/2,V=s.count,I=xi(h[0]),q=o.test(S)||/CONDOMINIUMS/.test(S)&&R<13,tt=M&&(/^B-3|IS-FBC|WCZ|B-5/.test(M[10])||M[12]),C=q?S&&/THREE|FOUR|5 TO|11 TO|21/.test(S)&&w<.28||M&&M[12]&&w<.45?Cs(Sd,b):Cs(J1,b):/WAREHOUSE|MANUF|AUXIL|TRANSPORT|WHOLES/.test(S)?Cs(j1,b):tt&&R<24&&w<.72?Cs(Sd,b):Cs(Ym,b),X=(y?y[2]===1:p)?Cs(Zm,w):Cs(Km,w),G=R<4?0:q?1:/RETAIL|MULTI-USE|HOTEL|COMMERCIAL CONDOS|OFFICE/.test(S)?3:2,j=(W,nt,L)=>{let $=0;for(let J=0;J<W.length;J++){let ct=W[J],Mt=W[(J+1)%W.length];$+=ct[0]*Mt[1]-Mt[0]*ct[1]}let rt=$>0!=!!L?W:W.slice().reverse();for(let J=0;J<rt.length;J++){let ct=rt[J],Mt=rt[(J+1)%rt.length],mt=Mt[0]-ct[0],Bt=Mt[1]-ct[1],Lt=Math.hypot(mt,Bt);if(Lt<.05)continue;let _t=Bt/Lt,Ft=-mt/Lt,ge=(H,Pe)=>[H,Pe-D,Lt,G+b*.9],qt=s.v(ct[0],N,ct[1],_t,0,Ft,C,ge(0,N)),pe=s.v(Mt[0],N,Mt[1],_t,0,Ft,C,ge(Lt,N)),ue=s.v(Mt[0],nt,Mt[1],_t,0,Ft,C,ge(Lt,nt)),jt=s.v(ct[0],nt,ct[1],_t,0,Ft,C,ge(0,nt));s.tri(qt,jt,ue),s.tri(qt,ue,pe)}},Q=[0,0,-1,0],U=D+R,ut=M&&Q1[M[13]];if(ut){let W=I.reduce((nt,L)=>[nt[0]+L[0]/I.length,nt[1]+L[1]/I.length],[0,0]);U=tS(s,W,D,N,ut,Math.atan2(I[0][1]-W[1],I[0][0]-W[0]))}else if(y)U=eS(s,y,N,D,C,X,Cs(Zm,w),G+b*.9);else if(p){let W=xi(p),nt=Math.hypot(W[2][0]-W[1][0],W[2][1]-W[1][1])/2,L=Math.min(3.4,nt*.85),$=U-L*.75;j(W,$),U=$+L;let rt=W[1][0]-W[0][0],J=W[1][1]-W[0][1],ct=Math.hypot(rt,J),Mt=rt/ct*.35,mt=J/ct*.35,Bt=(W[2][0]-W[1][0])/(2*nt)*.35,Lt=(W[2][1]-W[1][1])/(2*nt)*.35,_t=[[W[0][0]-Mt-Bt,W[0][1]-mt-Lt],[W[1][0]+Mt-Bt,W[1][1]+mt-Lt],[W[2][0]+Mt+Bt,W[2][1]+mt+Lt],[W[3][0]-Mt+Bt,W[3][1]-mt+Lt]],Ft=[(_t[0][0]+_t[3][0])/2,(_t[0][1]+_t[3][1])/2],ge=[(_t[1][0]+_t[2][0])/2,(_t[1][1]+_t[2][1])/2],qt=$-.18,pe=(ue,jt,H,Pe)=>{let me=new F(ue[0],qt,ue[1]),_e=new F(jt[0],qt,jt[1]),Tt=new F(H[0],U,H[1]),Fe=_e.clone().sub(me).cross(Tt.clone().sub(me)).normalize(),Gt=Fe.y<0?-1:1;Fe.multiplyScalar(Gt);let zt=[[ue,qt],[jt,qt],[H,U],[Pe,U]].map(([P,E])=>s.v(P[0],E,P[1],Fe.x,Fe.y,Fe.z,X,Q));Gt>0?(s.tri(zt[0],zt[1],zt[2]),s.tri(zt[0],zt[2],zt[3])):(s.tri(zt[0],zt[2],zt[1]),s.tri(zt[0],zt[3],zt[2]))};pe(_t[0],_t[1],ge,Ft),pe(_t[3],_t[2],ge,Ft);for(let[ue,jt,H]of[[W[0],W[3],-1],[W[1],W[2],1]]){let Pe=[rt/ct*H,0,J/ct*H],me=[(ue[0]+jt[0])/2,(ue[1]+jt[1])/2],_e=[s.v(ue[0],$,ue[1],...Pe,C,Q),s.v(jt[0],$,jt[1],...Pe,C,Q),s.v(me[0],U-.1,me[1],...Pe,C,Q)];s.tri(..._e),s.tri(_e[0],_e[2],_e[1])}w>.45&&Kr(s,Ft[0]*.72+ge[0]*.28,U-1,Ft[1]*.72+ge[1]*.28,.8,1.9,.8,Sd[2],Q)}else{let W=h.slice(1).map(xi);j(I,U),W.forEach(J=>j(J,U,!0));let nt=J=>J.map(ct=>new Ot(ct[0],ct[1])),L=Ei.triangulateShape(nt(I),W.map(nt)),$=I.concat(...W),rt=s.count;if($.forEach(J=>s.v(J[0],U,J[1],0,1,0,X,Q)),L.forEach(([J,ct,Mt])=>{let mt=$[J],Bt=$[ct],Lt=$[Mt];(Bt[0]-mt[0])*(Lt[1]-mt[1])-(Bt[1]-mt[1])*(Lt[0]-mt[0])>0?s.tri(rt+J,rt+Mt,rt+ct):s.tri(rt+J,rt+ct,rt+Mt)}),!q&&R>9){let J=I.reduce((Bt,Lt)=>Bt+Lt[0],0)/I.length,ct=I.reduce((Bt,Lt)=>Bt+Lt[1],0)/I.length,Mt=0,mt=0;I.forEach((Bt,Lt)=>{let _t=I[(Lt+1)%I.length],Ft=Math.hypot(_t[0]-Bt[0],_t[1]-Bt[1]);Ft>Mt&&(Mt=Ft,mt=Math.atan2(_t[1]-Bt[1],_t[0]-Bt[0]))}),ih(I,J,ct)&&Kr(s,J,U,ct,5+b*4,2.4,4+w*3,Km[3],Q,mt)}}if(y&&!ut){let W=y[6];if(W){let[nt,L,$,rt,J]=W.map(We),ct=U-4;Kr(s,nt,ct,L,$*2,rt-ct,$*2,C,Q,W[5]*Math.PI/180),J>rt+1&&Ed(s,nt,rt,L,$*1.05,J-rt,X,Q)}}else if(x){let W=I.reduce((L,$)=>[L[0]+$[0]/I.length,L[1]+$[1]/I.length],[0,0]),nt=We(x);M[13].startsWith("Cath")?(Kr(s,W[0],U,W[1],8,nt*.42,8,C,Q),Ed(s,W[0],U+nt*.42,W[1],5.6,D+nt-U-nt*.42,X,Q)):(Kr(s,W[0],U,W[1],10,(D+nt-U)*.62,10,Ym[2],Q),Ed(s,W[0],U+(D+nt-U)*.62,W[1],5,(D+nt-U)*.38,Zt("#6f9a8d"),Q)),U=D+nt}let B=I.map(W=>W[0]),it=I.map(W=>W[1]);r.push({i:l,p:d,ring:I,top:U,base:D,h:ut?ut.height:x&&!y?We(x):R,method:ut?5:v,floors:g,start:V,end:s.count,tris:[A,s.i.length],box:[Math.min(...B),Math.min(...it),Math.max(...B),Math.max(...it)]})});let a=s.build(!0);return{geo:a,list:r,base:a.attributes.color.array.slice()}}function tS(i,t,e,n,{sides:s,rings:r},o){for(let a=1;a<r.length;a++){let[c,l]=r[a-1],[h,d,u]=r[a],f=a===1?n:e+l,m=d-l,_=c-h;for(let g=0;g<s;g++){let p=o+g/s*6.28319,x=o+(g+1)/s*6.28319,y=new F(Math.cos((p+x)/2)*Math.max(m,.01),_,Math.sin((p+x)/2)*Math.max(m,.01)).normalize(),v=(R,A,N)=>i.v(t[0]+Math.cos(A)*R,N,t[1]+Math.sin(A)*R,y.x,y.y,y.z,u,[0,0,-1,0]),M=v(c,p,f),S=v(c,x,f),b=v(h,x,e+d),w=v(h,p,e+d);i.tri(M,w,b),i.tri(M,b,S)}}return e+r[r.length-1][1]}function eS(i,[,,,t,e,n],s,r,o,a,c,l){let h=-1e9;for(let[d,u]of n){let f=u.map(S=>{let b=[];for(let w=0;w<S.length;w+=4)b.push([t/10+S[w]/100,e/10+S[w+1]/100,r+S[w+2]/100,S[w+3]]);return b}),m=d===null?s:r+d/100;f.forEach((S,b)=>S.forEach((w,R)=>{if(!w[3])return;let A=S[(R+1)%S.length],[N,D]=b?[A,w]:[w,A],V=D[0]-N[0],I=D[1]-N[1],q=Math.hypot(V,I);if(q<.05)return;let tt=I/q,C=-V/q,X=(ut,B,it)=>i.v(ut[0],it,ut[1],tt,0,C,o,[B,it-r,q,l]),G=X(N,0,m),j=X(D,q,m),Q=X(D,q,D[2]),U=X(N,0,N[2]);i.tri(G,U,Q),i.tri(G,Q,j)}));let _=S=>S.map(b=>new Ot(b[0],b[1])),g=f.flat(),p=[0,0,0],x=f[0];x.forEach((S,b)=>{let w=x[(b+1)%x.length];p[0]+=(S[2]-w[2])*(S[1]+w[1]),p[1]+=(S[1]-w[1])*(S[0]+w[0]),p[2]+=(S[0]-w[0])*(S[2]+w[2])});let y=Math.hypot(...p)||1,v=p[1]<0?-1/y:1/y,M=i.count;g.forEach(S=>{i.v(S[0],S[2],S[1],p[0]*v,p[1]*v,p[2]*v,Math.abs(p[1]*v)<.985?c:a,[0,0,-1,0]),h=Math.max(h,S[2])}),Ei.triangulateShape(_(x),f.slice(1).map(_)).forEach(([S,b,w])=>{let R=g[S],A=g[b],N=g[w];(A[0]-R[0])*(N[1]-R[1])-(A[1]-R[1])*(N[0]-R[0])>0?i.tri(M+S,M+w,M+b):i.tri(M+S,M+b,M+w)})}return h}function Kr(i,t,e,n,s,r,o,a,c,l=0){let h=Math.cos(l),d=Math.sin(l),u=[t-s/2,t+s/2],f=[n-o/2,n+o/2],m=(_,g)=>{let p=g.map(x=>{let y=x[0]-t,v=x[2]-n;return i.v(t+y*h-v*d,x[1],n+y*d+v*h,_[0]*h-_[2]*d,_[1],_[0]*d+_[2]*h,a,c)});i.tri(p[0],p[1],p[2]),i.tri(p[0],p[2],p[3])};m([0,1,0],[[u[0],e+r,f[0]],[u[0],e+r,f[1]],[u[1],e+r,f[1]],[u[1],e+r,f[0]]]),m([1,0,0],[[u[1],e,f[1]],[u[1],e,f[0]],[u[1],e+r,f[0]],[u[1],e+r,f[1]]]),m([-1,0,0],[[u[0],e,f[0]],[u[0],e,f[1]],[u[0],e+r,f[1]],[u[0],e+r,f[0]]]),m([0,0,1],[[u[0],e,f[1]],[u[1],e,f[1]],[u[1],e+r,f[1]],[u[0],e+r,f[1]]]),m([0,0,-1],[[u[1],e,f[0]],[u[0],e,f[0]],[u[0],e+r,f[0]],[u[1],e+r,f[0]]])}function Ed(i,t,e,n,s,r,o,a){for(let c=0;c<8;c++){let l=c/8*6.2832,h=(c+1)/8*6.2832,d=(l+h)/2,u=[Math.cos(d)*.95,.3,Math.sin(d)*.95];i.tri(i.v(t+Math.cos(l)*s,e,n+Math.sin(l)*s,...u,o,a),i.v(t,e+r,n,...u,o,a),i.v(t+Math.cos(h)*s,e,n+Math.sin(h)*s,...u,o,a))}}function eg(i,t,e,n=[],s={}){n.forEach(C=>{i.edges[C].real=!0});let r=new Uint8Array(i.nodes.length);i.edges.forEach(C=>{C.real||(r[C.a]=r[C.b]=1)});let o=i.nodes.map(([C,X])=>e(We(C),We(X))?Math.max(9,t.h(We(C),We(X))):t.h(We(C),We(X)));i.edges.forEach((C,X)=>{let G=xi(C.p),j=[];for(let B=0;B<G.length-1;B++){let it=G[B],W=G[B+1],nt=Math.hypot(W[0]-it[0],W[1]-it[1]),L=Math.max(1,Math.ceil(nt/6));for(let $=0;$<L;$++)j.push([it[0]+(W[0]-it[0])*$/L,it[1]+(W[1]-it[1])*$/L])}j.push(G[G.length-1]);let Q=[0];for(let B=1;B<j.length;B++)Q.push(Q[B-1]+Math.hypot(j[B][0]-j[B-1][0],j[B][1]-j[B-1][1]));let U=Q[Q.length-1]||1,ut=j.some(B=>e(B[0],B[1]));C.y=j.map((B,it)=>{let W=Q[it]/U;return ut?Math.max(e(B[0],B[1])?-9:t.h(B[0],B[1]),o[C.a]*(1-W)+o[C.b]*W+Math.sin(W*Math.PI)*Math.min(3,U*.01)):t.h(B[0],B[1])}),C.lift=null;for(let[B,it,W]of s.edges?.[X]||[]){let nt=B+it*(W.length-1);C.lift??=new Uint8Array(j.length),j.forEach((L,$)=>{if(Q[$]<B-.01||Q[$]>nt+.01)return;let rt=Math.min(W.length-1.001,(Q[$]-B)/it),J=rt|0,ct=(W[J]+(W[J+1]-W[J])*(rt-J))/10;ct>C.y[$]&&(C.y[$]=ct),C.y[$]-t.h(L[0],L[1])>1.5&&(C.lift[$]=1)}),B<=it&&(o[C.a]=Math.max(o[C.a],W[0]/10)),nt>=U-it&&(o[C.b]=Math.max(o[C.b],W[W.length-1]/10))}C.P=j,C.S=Q,C.L=U,C.N=j.map((B,it)=>{let W=j[Math.max(0,it-1)],nt=j[Math.min(j.length-1,it+1)],L=Math.hypot(nt[0]-W[0],nt[1]-W[1])||1;return[-(nt[1]-W[1])/L,(nt[0]-W[0])/L]})});let a=[0,1,0],c=(C,X,G,j,Q,U)=>{let ut=C.count;return X.P.forEach((B,it)=>{let W=X.N[it];for(let nt of[G,j])C.v(B[0]+W[0]*nt,X.y[it]+Q,B[1]+W[1]*nt,...a,U);if(it){let nt=ut+it*2;C.tri(nt-2,nt-1,nt),C.tri(nt,nt-1,nt+1)}}),[ut,C.count]},l=(C,X,G,j,Q,U)=>{let ut=C.count;C.v(X,G,j,...a,U);for(let B=0;B<=14;B++){let it=B/14*6.2832;C.v(X+Math.cos(it)*Q,G,j+Math.sin(it)*Q,...a,U),B&&C.tri(ut,ut+B+1,ut+B)}return[ut,C.count]},h=new be,d=new be,u=new be,f=Zt("#777c7e"),m=Zt("#84898b"),_=Zt("#d6d2c7"),g=Zt("#e2b93b"),p=Zt("#eceae2"),x=new Float32Array(i.nodes.length),y=new Uint8Array(i.nodes.length),v=C=>C.cls==="Interstate"||/Ramp|Bridge|Route 77/.test(C.n);i.edges.forEach(C=>{C.hwy=v(C),y[C.a]++,y[C.b]++,x[C.a]=Math.max(x[C.a],C.w),x[C.b]=Math.max(x[C.b],C.w)}),i.edges.forEach((C,X)=>{let G=C.w/2;if(C.r=c(h,C,-G,G,C.hwy?.46:.37+X%5*.008,C.hwy?m:f),!C.real&&(C.hwy||c(d,C,-G-2.2,G+2.2,.1,_),C.cls!=="Local"&&C.L>14))if(C.lf&&C.lb){let Q=(C.lb-C.lf)*.5*(C.w/(C.lf+C.lb));c(u,C,Q-.3,Q-.12,.56,g),c(u,C,Q+.12,Q+.3,.56,g)}else C.lf>1&&M(u,C,C.w,C.lf)});function M(C,X,G,j){for(let Q=1;Q<j;Q++){let U=-G/2+G*Q/j;for(let ut=0;ut<X.P.length-1;ut+=2){let B=C.count;for(let it of[ut,ut+1])for(let W of[U-.1,U+.1])C.v(X.P[it][0]+X.N[it][0]*W,X.y[it]+.56,X.P[it][1]+X.N[it][1]*W,...a,p);C.tri(B,B+1,B+2),C.tri(B+2,B+1,B+3)}}}let S=i.nodes.map(([C,X],G)=>{let j=We(C),Q=We(X),U=i.edges;return y[G]>1?l(h,j,o[G]+.41,Q,x[G]/2,f):null});i.nodes.forEach(([C,X],G)=>y[G]>1&&r[G]&&l(d,We(C),o[G]+.09,We(X),x[G]/2+2,_));let b=new be,w=Zt("#a9aaa5");i.edges.forEach(C=>{C.P.forEach((X,G)=>{if(!G)return;let j=C.P[G-1],Q=e(X[0],X[1])||e(j[0],j[1]);if(!(!Q&&!(C.lift?.[G]&&C.lift[G-1]))){for(let U of[-1,1]){let ut=U*(C.w/2+(C.hwy?.5:2.4)),B=[j[0]+C.N[G-1][0]*ut,j[1]+C.N[G-1][1]*ut],it=[X[0]+C.N[G][0]*ut,X[1]+C.N[G][1]*ut],W=[C.N[G][0]*U,0,C.N[G][1]*U],nt=[b.v(B[0],C.y[G-1]-1.3,B[1],...W,w),b.v(it[0],C.y[G]-1.3,it[1],...W,w),b.v(it[0],C.y[G]+1,it[1],...W,w),b.v(B[0],C.y[G-1]+1,B[1],...W,w)];b.tri(nt[0],nt[1],nt[2]),b.tri(nt[0],nt[2],nt[3])}Q&&G%5===0&&Kr(b,X[0],-2,X[1],2,C.y[G]+.6,2,w)}})});let R=h.build(),A=new Uint8Array(h.count),N=C=>{C&&A.fill(1,C[0],C[1])};i.edges.forEach(C=>C.real&&N(C.r)),S.forEach((C,X)=>!r[X]&&N(C));let D=[];for(let C=0;C<h.i.length;C+=3)A[h.i[C]]||D.push(h.i[C],h.i[C+1],h.i[C+2]);let V=s.cell||2,I=new Map,q=(C,X)=>(C+4e4)*8e4+X+4e4;for(let C=0,X=s.lift||[];C<X.length;C+=3)I.set(q(X[C],X[C+1]),X[C+2]/10);return{lift:(C,X)=>I.get(q(Math.floor(C/V),Math.floor(X/V)))??null,road:R,all:R.index,part:new yn(new Uint32Array(D),1),walk:d.build(),mark:u.build(),deck:b.build(),nodeR:S,base:R.attributes.color.array.slice(),ny:o,ribbon:c}}function ng(i,t){let e=new be,n=Zt("#8d8a80");for(let s of i.ocean)for(let r of s){let o=xi(r);for(let a=0;a<o.length;a++){let c=o[a],l=o[(a+1)%o.length],h=Math.hypot(l[0]-c[0],l[1]-c[1]);if(!h)continue;let d=m=>m[0]<=t.x0+1||m[1]<=t.z0+1||m[0]>=t.x0+t.W-1||m[1]>=t.z0+t.H-1;if(d(c)&&d(l))continue;let u=[(l[1]-c[1])/h,0,-(l[0]-c[0])/h],f=[[c,-2],[l,-2],[l,Math.max(.9,t.h(...l))+.1],[c,Math.max(.9,t.h(...c))+.1]].map(([m,_])=>e.v(m[0],_,m[1],...u,n));e.tri(f[0],f[1],f[2]),e.tri(f[0],f[2],f[3])}}return e.build()}function ig(i,t){let e=new be,n=Zt("#8d8275");return i.rail.forEach(s=>{let r=xi(s);for(let o=0;o<r.length-1;o++){let a=r[o],c=r[o+1],l=Math.hypot(c[0]-a[0],c[1]-a[1]);if(!l)continue;let h=Math.ceil(l/8),d=-(c[1]-a[1])/l,u=(c[0]-a[0])/l;for(let f=0;f<h;f++){let m=[f,f+1].map(g=>[a[0]+(c[0]-a[0])*g/h,a[1]+(c[1]-a[1])*g/h]),_=e.count;for(let g of m)for(let p of[-1.3,1.3])e.v(g[0]+d*p,Math.max(1,t.h(...g))+.22,g[1]+u*p,0,1,0,n);e.tri(_,_+2,_+1),e.tri(_+2,_+3,_+1)}}}),e.build()}var nS={signalDelay:15},ns=class{constructor(t,e,n=!1){this.net=t;this.weight=e;this.bus=n}trees=new Map;usable(t){return this.bus||!t.busOnly}cost(t){return this.weight?this.weight(t):t.length/t.speed+(t.signal?nS.signalDelay:0)}toward(t){let e=this.trees.get(t);if(e)return e;let n=new Map([[t,0]]);e=new Int32Array(this.net.spec.nodes.length+1).fill(-1);let s=new Td;for(s.push(0,t);s.size;){let[r,o]=s.pop();if(!(r>(n.get(o)??1/0)))for(let a of this.net.into.get(o)??[]){if(!this.usable(a))continue;let c=r+this.cost(a);c<(n.get(a.from)??1/0)&&(n.set(a.from,c),e[a.from]=a.id,s.push(c,a.from))}}return this.trees.set(t,e),e}closest(t,e){let n=this.path(t,e);if(n)return n;let s=new Map(this.net.spec.nodes.map(h=>[h.id,h])),r=s.get(e);if(!r)return null;let o=new Map([[t,-1]]),a=[t],c=t,l=1/0;for(let h=0;h<a.length;h++){let d=a[h],u=s.get(d),f=(u.x-r.x)**2+(u.z-r.z)**2;f<l&&(l=f,c=d);for(let m of this.net.out.get(d)??[])!m.connector&&this.usable(m)&&!o.has(m.to)&&(o.set(m.to,m.id),a.push(m.to))}return c===t?null:this.path(t,c)}exit(t){let e=new Set([t]),n=[t];for(let s=0;s<n.length;s++){let r=n[s],o=(this.net.out.get(r)??[]).filter(a=>!a.connector&&this.usable(a));if(!o.length)return this.path(t,r);for(let a of o)e.has(a.to)||(e.add(a.to),n.push(a.to))}return null}path(t,e){if(t===e)return[];let n=this.toward(e),s=[],r=t;for(;r!==e;){let o=n[r];if(o===void 0||o<0||s.length>1e4)return null;s.push(o),r=this.net.edge(o).to}return s}},Td=class{keys=[];vals=[];get size(){return this.keys.length}push(t,e){let{keys:n,vals:s}=this,r=n.length;for(n.push(t),s.push(e);r>0;){let o=r-1>>1;if(n[o]<=t)break;n[r]=n[o],s[r]=s[o],r=o}n[r]=t,s[r]=e}pop(){let{keys:t,vals:e}=this,n=[t[0],e[0]],s=t.pop(),r=e.pop();if(t.length){let o=0;for(;;){let a=2*o+1;if(a>=t.length||(a+1<t.length&&t[a+1]<t[a]&&a++,t[a]>=s))break;t[o]=t[a],e[o]=e[a],o=a}t[o]=s,e[o]=r}return n}};function _a(i,t,e){let n=((e-i.offset)%i.cycle+i.cycle)%i.cycle;for(let s of i.phases){if(n<s.duration)return s.green.includes(t)?n>=s.duration-i.yellow?"yellow":"green":"red";n-=s.duration}return"red"}function Ad(i,t,e,n){return i!=="green"}var iS=[],rr={none:0,clearing:-1,noRoom:-2},Li={car:{length:4.5,minGap:1.5,headway:1,accel:2.5,comfortDecel:2.5,maxDecel:9,jam:.5},bus:{length:12,minGap:1.5,headway:1,accel:.9144,comfortDecel:.6096,maxDecel:7,jam:.5},truck:{length:7.1,minGap:1.5,headway:1,accel:1.3,comfortDecel:4,maxDecel:7,jam:.5}},sg=Li.car,sS={car:0,bus:1,truck:2},Xe=i=>Li[i.kind],he=i=>Li[i.kind].length,Ii={lookahead:60,gapCross:4,gapMerge:3,commitDecel:4,clearance:1,zipperWait:1,zipperSpeed:5,foresee:1.5},Ee={duration:2.5,politeness:.3,threshold:.2,safeDecel:4,mandatorySafeDecel:6,zone:120,zoneSeconds:15,aheadSeconds:30,letIn:25,letInDecel:3,letInSpeed:8,missAhead:2,noWeave:30,urge:1,minGap:1,waitAt:25,giveUp:20,everySteps:5},oh=6,lg=5,sh={spacing:4,taper:12,stop:.5},rg=.5,Rd={detour:60,giveUp:900,every:25},rS={anticipate:80},fe=86400,Ps={reach:.5,look:250,firstId:16777215},og=i=>i*i*(3-2*i),Cd=i=>i>0&&i<1?6*i*(1-i):0,ag={near:6,kink:.15},$e={zone:150,minGap:1,safeDecel:4,urgentDecel:8,courtesy:.5,courtesyAhead:150,maxSideways:20,blend:2,sideSpeed:2,seek:3,coopDecel:2,coopAhead:40,coopMinSpeed:2,zipperAt:5};function rh(i,t){for(let e of i.openings){let n=((t-e.at+i.warn)%fe+fe)%fe;if(n<i.warn)return"yellow";if(n<i.warn+e.duration)return"red"}return"green"}function oi(i,t,e,n,s){let{accel:r,comfortDecel:o,minGap:a,headway:c,maxDecel:l}=i,h=1-(t/e)**4;if(n===1/0)return r*h;let d=a+Math.max(0,t*c+t*s/(2*Math.sqrt(r*o)));return Math.max(-l,r*(h-(d/Math.max(n,.1))**2))}function Pd(i,t){let e=1/0;for(let n=0;n<31;n++)t&1<<n&&(e=Math.min(e,Math.abs(n-i)));return e}var xa=class{constructor(t,e=.2){this.net=t;this.dt=e;for(let n of t.edges.values())n.mergeInto&&this.ramps.set(n.mergeInto.id,[...this.ramps.get(n.mergeInto.id)??[],n]);for(let n of t.edges.values())this.lanes.set(n.id,Array.from({length:n.totalLanes},()=>[])),this.stats.set(n.id,{meters:0,delay:0,out:0,maxQueue:0})}t=0;count=0;blocked=0;laneChanges=0;finished=[];lanes=new Map;byId=new Map;work=new Map;blocksOn=new Map;leaving=new Map;kinked=new Map;speed0=new Map;blockSeq=1;stats=new Map;detours=0;missed=0;lost=0;merges=0;gaveUp=0;crossings=null;events=[];onStop;steps=0;pending=[];time=0;timetable=[];timed=new Set;nextId=Ps.firstId;routerCache;ramps=new Map;addTrips(t){for(let e of t){if(e.route.length===0)throw new Error(`trip ${e.id} has no route`);if(e.route.some(n=>this.net.edge(n).busOnly))throw new Error(`trip ${e.id} uses a bus-only street`);for(let n=1;n<e.route.length;n++)if(this.net.edge(e.route[n-1]).to!==this.net.edge(e.route[n]).from)throw new Error(`trip ${e.id} route is not connected at position ${n}`)}this.pending.push(...t),this.pending.sort((e,n)=>e.depart-n.depart)}run(t){let e=this.t+t-1e-9;for(;this.t<e;)this.step()}step(){this.spawn(),this.serve(),this.control(),this.changeLanes(),this.merge(),this.accelerate(),this.move(),this.transfer(),this.steps%Rd.every===0&&this.detour(),this.t+=this.dt,this.time+=this.dt,this.time>=fe&&(this.time-=fe),this.steps++}get clock(){return this.time}setClock(t){this.time=(t%fe+fe)%fe;for(let e of this.timetable)e.due>this.t&&(e.due=this.dueAt(e.depart));this.timetable.sort((e,n)=>e.due-n.due)}schedule(t){let e=[];for(let n of t){let{route:s,stops:r}=this.prepare(n,e.length),o=n.id??this.nextId--;e.push(o),this.timetable.push({id:o,kind:n.kind,route:s,depart:n.depart,due:this.dueAt(n.depart),stops:r})}return this.timetable.sort((n,s)=>n.due-s.due),e}enter(t,e,n,s=0){let{stops:r}=this.prepare(t,t.id);if(!this.place(t.id,t.route,e,n,s,void 0,1,t.kind))return!1;let o=this.byId.get(t.id);return o.stops=r,this.timed.add(o),this.events.push({type:"depart",id:o.id,clock:this.time}),!0}unschedule(t){let e=new Set(t);this.timetable=this.timetable.filter(n=>!e.has(n.id));for(let n of e)this.remove(n)}prepare(t,e){let n=`scheduled vehicle ${t.id??e}`;if(t.route.length===0)throw new Error(`${n} has no route`);let s=t.route.map(o=>this.net.edge(o));for(let o=1;o<s.length;o++)if(s[o-1].to!==s[o].from)throw new Error(`${n} route is not connected at position ${o}`);let r=(t.stops??[]).map((o,a)=>{let c=this.net.edge(o.edge);if(!s.includes(c))throw new Error(`${n} stop ${a} is not on its route`);return{edge:c,s:Math.max(0,Math.min(o.s,c.length-Ps.reach)),dwell:o.dwell}});return{route:s,stops:r}}dueAt(t){return this.t+((t-this.time)%fe+fe)%fe}frame(t=0){let e=new Float32Array(this.count*oh),n=0;for(let[s,r]of this.lanes){let o=this.net.edge(s);for(let a of r)for(let c of a){let l=Math.min(o.length,c.s+c.v*t),h=kn(o,c.lane),d=kn(o,c.from)-h,u=c.change>0?Math.min(1,Math.max(0,c.change-t)/Ee.duration):0,[f,m,_]=o.connector?As(o,l):Pi(o,l,h+d*og(u)),g=c.blend>0?Math.min(1,Math.max(0,c.blend-t)/c.glide):0,p=og(g),x=-c.bx*Cd(g)/c.glide,y=-c.bz*Cd(g)/c.glide,v=-d*Cd(u)/Ee.duration+x*Math.sin(_)+y*Math.cos(_),M=_-Math.atan2(v,Math.max(c.v,2)),S=o.connector?.from??o,b=o.connector?S.length:l;e[n++]=c.id,e[n++]=f+c.bx*p,e[n++]=m+c.bz*p,e[n++]=M,e[n++]=S.base,e[n++]=S.reversed?S.fullLength-S.trimStart-b:S.trimStart+b}}return e}kinds(){let t=new Uint8Array(this.count),e=0;for(let n of this.lanes.values())for(let s of n)for(let r of s)t[e++]=sS[r.kind];return t}place(t,e,n,s,r,o,a=1,c="car",l=Li[c].minGap){if(this.byId.has(t))return!1;let h=e.map(p=>this.net.edge(p)),d=h[n];if(!d||s<0||s>d.length||c!=="bus"&&h.some(p=>p.busOnly))return!1;let u=o??this.laneOn(d,h[n+1]);if(u<0||u>=d.totalLanes||u===d.bayLane&&s<d.bayStart)return!1;let f=this.lanesOf(d)[u],m=this.slot(f,s),_=f[m-1],g=f[m];return _&&_.s-s<he(_)+l||g&&s-g.s<Li[c].length+l||l>0&&this.crowded(d,u,s,Li[c].length)?!1:(f.splice(m,0,this.car(t,this.t,h,n,u,s,Math.min(r,d.speed*a),a,c)),!0)}crowded(t,e,n,s){let r=s+Li.bus.length,o=a=>{let[c,l]=Pi(t,n,kn(t,e));for(let h of this.net.junctions.get(a)??[])for(let d of this.lanes.get(h.id)?.[0]??[]){let[u,f]=As(h,d.s);if(Math.hypot(u-c,f-l)<s+he(d))return!0}return!1};return n<r&&o(t.from)||t.length-n<r&&o(t.to)}remove(t){let e=this.byId.get(t);if(!e)return;let n=this.lanesOf(e.route[e.idx])[e.lane];return n.splice(n.indexOf(e),1),this.byId.delete(t),this.timed.delete(e),this.count--,e}block(t,e,n,s){let r=this.net.edge(t),o=this.blockSeq++,a={id:o,edge:t,lane:e,s0:Math.max(0,Math.min(n,s)),s1:Math.min(r.length,Math.max(n,s))};return this.work.set(o,a),this.blocksOn.set(t,[...this.blocksOn.get(t)??[],a]),o}unblock(t){let e=this.work.get(t);if(!e)return;this.work.delete(t);let n=this.blocksOn.get(e.edge).filter(s=>s!==e);n.length?this.blocksOn.set(e.edge,n):this.blocksOn.delete(e.edge)}setSpeed(t,e){let n=this.net.edge(t);this.speed0.has(t)||this.speed0.set(t,n.speed),n.speed=e??this.speed0.get(t)}marks(){let t=[];for(let e of this.work.values()){let n=this.net.edge(e.edge),s=kn(n,e.lane),r=n.laneWidth/2,o=e.lane===n.totalLanes-1&&e.lane>0?r:-r,a=(h,d)=>{let[u,f,m]=Pi(n,h,d);t.push(u,f,m,n.base,n.reversed?n.fullLength-n.trimStart-h:n.trimStart+h)},c=Math.min(sh.taper,e.s0),l=Math.max(1,Math.round(c/sh.spacing));for(let h=0;h<l;h++)a(e.s0-c*(1-h/l),s-o+2*o*(h/l));for(let h=e.s0;h<=e.s1+.01;h+=sh.spacing)a(h,s+o)}return Float32Array.from(t)}blockAhead(t,e,n){let s;for(let r of this.blocksOn.get(t.id)??[])r.lane===e&&r.s0>n-1&&(!s||r.s0<s.s0)&&(s=r);return s}blockedLanes(t,e,n,s){let r=0;for(let o of this.blocksOn.get(t.id)??[])o.s1+s>=e&&o.s0<=e+n&&(r|=1<<o.lane);return r}obstacle(t,e,n){let s=this.blockAhead(e,t.lane,t.s);if(!s)return;let r=s.s0-t.s;t.a=Math.min(t.a,oi(Xe(t),t.v,n,Math.max(.1,r),t.v)),t.room=Math.min(t.room,Math.max(0,r-sh.stop))}carryOver(t){let e=l=>`${l.base}:${l.from}:${l.to}`,n=new Map;for(let l of this.net.edges.values())l.connector||n.set(e(l),l);let s=new ns(this.net);this.t=t.t,this.time=t.time,this.onStop??=t.onStop,this.events.push(...t.events);let r=0,o=0,a=0,c=[...t.byId.values()].sort((l,h)=>h.s-l.s);for(let l of c){let h=!!l.route[l.idx].connector,d=l.route.slice(l.idx+(h?1:0)).filter(M=>!M.connector),u=n.get(e(d[0]));if(!u){a++;continue}let f=d.slice(1).map(M=>n.get(e(M))),m=[u.id,...f.map(M=>M?.id??-1)],_=f.every((M,S)=>M&&M.from===(S?f[S-1]:u).to);if(!_){let M=l.route[l.route.length-1].to,S=s.closest(u.to,M);m=S?[u.id,...S]:null}if(!m){a++;continue}let g=h?l.route[l.idx].connector:void 0,p=g&&n.get(e(g.from));g&&p&&(m=[this.net.connector(p,g.srcLane,u).id,...m]);let x=g?p?0:g.dstLane:Math.min(l.lane,u.totalLanes-1);if(!this.place(l.id,m,0,g?p?Math.min(l.s,this.net.edge(m[0]).length):0:Math.min(l.s,u.length),l.v,x===u.bayLane&&l.s<u.bayStart?0:x,l.speedFactor,l.kind,0)){a++;continue}let v=this.byId.get(l.id);v.depart=l.depart,v.dist=l.dist,v.stopped=l.stopped,t.timed.has(l)&&(v.stops=this.remap(l.stops,n,e),v.next=l.next,v.dwell=l.dwell,this.timed.add(v)),_?r++:o++}for(let l of t.timetable){let h=l.route.map(u=>n.get(e(u))),d=h.every((u,f)=>u&&(!f||h[f-1].to===u.from))?h:null;if(!d&&h[0]){let u=s.closest(h[0].to,l.route[l.route.length-1].to);d=u&&[h[0],...u.map(f=>this.net.edge(f))]}d&&this.timetable.push({...l,route:d,stops:this.remap(l.stops,n,e)})}return this.nextId=Math.min(this.nextId,t.nextId),{kept:r,rerouted:o,dropped:a}}remap(t,e,n){return t.map(s=>{let r=s.edge&&e.get(n(s.edge));return{...s,edge:r,s:r?Math.max(0,Math.min(s.s,r.length-Ps.reach)):s.s}})}laneOn(t,e){let n=ts(t,e),s=this.lanesOf(t),r=0,o=-1;for(let a=0;a<t.lanes;a++){if(!(n&1<<a))continue;let c=s[a],l=c.length?c[c.length-1].s:1/0;l>o&&(o=l,r=a)}return r}car(t,e,n,s,r,o,a,c,l="car"){let h={id:t,depart:e,route:n,idx:s,lane:r,s:o,v:a,a:0,speedFactor:c,hold:!1,yield:!1,waitingFor:rr.none,stuck:0,from:r,change:0,dist:0,stopped:0,bx:0,bz:0,blend:0,glide:1,room:1/0,signal:-1,kind:l,stops:iS,next:0,dwell:0};return this.byId.set(t,h),this.count++,h}findLeaving(){this.leaving.clear();for(let t of this.byId.values())t.change>0&&t.from!==t.lane&&this.leaver(t.route[t.idx].id,t)}leaver(t,e){let n=this.leaving.get(t);n?n.push(e):this.leaving.set(t,[e])}crossing(t,e,n){let s=this.leaving.get(t);if(!s)return!1;for(let r of s)if(!(r===n||r.change<=0||r.from!==e)&&(r.s>n.s?r.s-he(r)-n.s:n.s-he(n)-r.s)<Ee.minGap)return!0;return!1}gapTo(t,e,n){let s=n.s-he(n)-e.s;if(s>=ag.near||!this.kinks(t))return s;let r=t.connector?0:kn(t,e.lane),[o,a]=Pi(t,e.s,r),[c,l]=Pi(t,n.s,r);return Math.min(s,Math.hypot(c-o,l-a)-he(n))}kinks(t){let e=this.kinked.get(t.id);if(e===void 0){let n=t.points;e=!1;for(let s=2;s<n.length&&!e;s++)e=Math.abs(qr(Gn(n[s-1],n[s])-Gn(n[s-2],n[s-1])))>ag.kink;this.kinked.set(t.id,e)}return e}aside(t,e,n){let s=this.leaving.get(e.id);if(s){let r;for(let o of s)o!==t&&o.change>0&&o.from===t.lane&&o.s>t.s&&(!r||o.s<r.s)&&(r=o);r&&this.brakeFor(t,r,n)}if(t.change>0&&t.from!==t.lane){let r=this.lanes.get(e.id)[t.from],o=r?.[this.slot(r,t.s)-1];o&&o!==t&&this.brakeFor(t,o,n)}}brakeFor(t,e,n){t.a=Math.min(t.a,oi(Xe(t),t.v,n,e.s-he(e)-t.s,t.v-e.v))}slot(t,e){let n=0;for(;n<t.length&&t[n].s>=e;)n++;return n}spawn(){let t=new Set;for(let n=0;n<this.timetable.length&&this.timetable[n].due<=this.t;){let s=this.timetable[n],r=s.route[0],o=Li[s.kind],a=this.laneOn(r,s.route[1]),c=this.lanesOf(r)[a],l=c[c.length-1];if(t.has(r)||this.raised(r)||this.byId.has(s.id)||l&&l.s<he(l)+o.minGap||this.arriving(r,a,o.length)){t.add(r),n++;continue}let h=this.car(s.id,this.t,s.route,0,a,0,l?Math.min(l.v,r.speed):r.speed,1,s.kind);h.stops=s.stops,c.push(h),this.timed.add(h),this.timetable.splice(n,1),this.events.push({type:"depart",id:h.id,clock:this.time})}let e=0;for(;e<this.pending.length&&this.pending[e].depart<=this.t;){let n=this.pending[e],s=n.route.map(h=>this.net.edge(h)),r=s[0],o=this.laneOn(r,s[1]),a=this.lanes.get(r.id)[o],c=a[a.length-1];if(this.raised(r)||c&&c.s<he(c)+sg.minGap||this.arriving(r,o,sg.length)){e++;continue}let l=n.speedFactor??1;a.push(this.car(n.id,n.depart,s,0,o,0,c?Math.min(c.v,r.speed*l):r.speed*l,l)),this.pending.splice(e,1)}}serve(){for(let t of this.timed){if(t.dwell>0){t.dwell-=this.dt,t.dwell<=1e-9&&this.leave(t);continue}this.nextStop(t)!==t.idx||t.v>Math.min(rg,Xe(t).comfortDecel*this.dt)||t.stops[t.next].s-t.s>Ps.reach||(this.events.push({type:"stop",id:t.id,stop:t.next,clock:this.time}),t.dwell=this.onStop?this.onStop(t,t.next,this.time):t.stops[t.next].dwell,t.dwell>0||this.leave(t))}}leave(t){t.dwell=0,this.events.push({type:"leave",id:t.id,stop:t.next,clock:this.time}),t.next++}nextStop(t){for(;t.next<t.stops.length;t.next++){let e=t.stops[t.next];if(!e.edge)continue;if(t.route[t.idx]===e.edge&&t.s<=e.s+Ps.reach)return t.idx;let n=t.route.indexOf(e.edge,t.idx+1);if(n>=0)return n}return-1}halt(t){if(t.dwell>0){t.a=Math.min(t.a,0),t.room=0;return}let e=this.nextStop(t);if(e<0)return;let n=t.stops[t.next].s-t.s;for(let o=t.idx;o<e;o++)n+=t.route[o].length;let s=Xe(t),r=t.v*t.v;n>Math.max(Ps.look,r/s.comfortDecel)||(r/(2*Math.max(n-t.v*this.dt,.01))>=s.comfortDecel&&(t.a=Math.min(t.a,-Math.min(s.maxDecel,r/(2*Math.max(n,.01))))),e===t.idx&&(t.room=Math.min(t.room,Math.max(0,n))))}arriving(t,e,n){for(let s of this.net.junctions.get(t.from)??[])if(s.connector.to===t&&s.connector.dstLane===e&&this.lanes.get(s.id)?.[0]?.length)return!0;for(let s of this.net.into.get(t.from)??[])for(let r of this.lanes.get(s.id)){let o=r[0];if(o&&s.length-o.s<n+Xe(o).minGap+Xe(o).jam&&o.route[o.idx+1]===t)return!0}return!1}stopsFor(t,e){let n=e.length-t.s,s=Xe(t).comfortDecel;return!!e.signal&&Ad(_a(e.signal,e.id,this.t),n,t.v,s)||!!e.gate&&Ad(rh(e.gate,this.time),n,t.v,s)}raised(t){return!!t.landing&&rh(t.landing,this.time)==="red"}lanesOf(t){let e=this.lanes.get(t.id);return e||(e=Array.from({length:t.totalLanes},()=>[]),this.lanes.set(t.id,e),this.stats.set(t.id,{meters:0,delay:0,out:0,maxQueue:0})),e}router(){return this.routerCache??=new ns(this.net)}occupied(t){return(this.net.junctions.get(t)??[]).filter(e=>this.lanes.get(e.id)?.[0]?.length)}roomAfter(t,e,n){let{to:s,dstLane:r}=t.connector,o=this.lanesOf(s)[r].at(-1),a=o?o.s-he(o)+o.v*Ii.foresee:s.length;for(let c of e){if(c.connector.to!==s||c.connector.dstLane!==r)continue;let l=0;for(let h of this.lanes.get(c.id)[0])l+=he(h)+Xe(h).minGap;a-=l}return a>=Math.min(he(n)+Xe(n).minGap,s.length)}blocks(t,e){if(t===e)return!1;let n=this.net.foe(t,e);if(!n)return!1;let s=this.lanes.get(t.id)[0].at(-1);return!!s&&s.s-he(s)<n.outA+Ii.clearance}control(){for(let[t,e]of this.net.into){let n=[],s;for(let a of e)for(let c of this.lanes.get(a.id)){let l=c[0];if(!l||(l.yield=!1,l.waitingFor=rr.none,l.idx===l.route.length-1)||l.next<l.stops.length&&(l.dwell>0||this.nextStop(l)===l.idx))continue;let h=a.length-l.s;if(h>Ii.lookahead||this.stopsFor(l,a))continue;let d=l.route[l.idx+1];if(!(ts(a,d)&1<<l.lane)){if(h<Math.max(Ee.waitAt,l.v*Ee.missAhead)&&this.reroute(l,a))this.missed++,d=l.route[l.idx+1];else if(l.stuck<Ee.giveUp)continue}let u=this.net.connector(a,l.lane,d);if(s??=this.occupied(t),!this.roomAfter(u,s,l)){l.yield=!0,l.waitingFor=rr.noRoom;continue}n.push({c:l,conn:u,eta:h/Math.max(l.v,2),committed:l.v*l.v/(2*Ii.commitDecel)>h,rank:a.priority*2+(u.connector.turn==="left"?0:1)})}if(!n.length)continue;for(let a of n){if(a.c.stuck<Ii.zipperWait)continue;let c=n.filter(l=>l!==a&&this.net.foe(a.conn,l.conn));c.length&&c.every(l=>this.net.foe(a.conn,l.conn).merge&&(l.c.v<Ii.zipperSpeed||!l.committed)&&l.c.stuck<a.c.stuck)&&(a.rank=1/0)}n.sort((a,c)=>Number(c.committed)-Number(a.committed)||c.rank-a.rank||a.eta-c.eta||a.c.id-c.c.id);let r=[],o=[];for(let a of n){if(s.some(h=>this.blocks(h,a.conn))){a.c.yield=!0,a.c.waitingFor=rr.clearing,a.rank===1/0&&o.push(a);continue}let c=a.committed?void 0:o.find(h=>this.net.foe(a.conn,h.conn));if(c){a.c.yield=!0,a.c.waitingFor=c.c.id;continue}let l=r.find(h=>{let d=this.net.foe(a.conn,h.conn);return d&&h.eta<a.eta+(d.merge?Ii.gapMerge:Ii.gapCross)});if(l){a.c.yield=!0,a.c.waitingFor=l.c.id;continue}r.push(a)}}}laterLanes(t,e,n){let s=Math.max(Ee.zone,e.speed*Ee.aheadSeconds),r=(1<<e.lanes)-1;for(let o=t.idx+1;n<s&&o<t.route.length-1;o++){let a=t.route[o],c=t.route[o+1];if(a.connector)continue;let l=(1<<a.lanes)-1,h=ts(a,c)&l;if(h&&h!==l){let d=0;if(h&1){for(;h&1<<d;)d++;return{mask:(1<<Math.min(d,e.lanes))-1,dist:n}}for(let u=h;u;u&=u-1)d++;return{mask:r&~((1<<Math.max(0,e.lanes-d))-1),dist:n}}n+=a.length}}changeLanes(){this.findLeaving();for(let[t,e]of this.lanes){let n=this.net.edge(t);if(!(n.totalLanes<2))for(let s of e)for(let r of[...s]){if(r.change>0||r.s<3||r.dwell>0)continue;let o=r.route[r.idx+1],a=o?ts(n,o):(1<<n.lanes)-1;n.bayLane>=0&&r.s>=n.bayStart&&a&1<<n.bayLane&&(a=1<<n.bayLane);let c=n.length-r.s,l=Math.min(n.length,Math.max(Ee.zone,n.speed*Ee.zoneSeconds)),h=Math.max(Ee.zone,n.speed*Ee.zoneSeconds),d=this.blocksOn.has(n.id)?this.blockedLanes(n,r.s,h,he(r)):0;if(d){let x=(1<<n.totalLanes)-1&~d,y=d&1<<r.lane?this.blockAhead(n,r.lane,r.s):void 0;y&&x?(a=a&x||x,c=y.s0-r.s,l=h):a&x&&(a&=x)}if(r.next<r.stops.length&&this.nextStop(r)===r.idx)a=1,c=r.stops[r.next].s-r.s;else if(!Pd(r.lane,a)){let x=this.laterLanes(r,n,c);x&&x.mask&a&&(a&=x.mask,c=x.dist,l=Math.max(Ee.zone,n.speed*Ee.zoneSeconds))}let f=Pd(r.lane,a),m=f>0&&c<l;if(m||(r.signal=-1),!m&&(r.id+this.steps)%Ee.everySteps!==0||!m&&c<Ee.noWeave)continue;let _=-1,g=Ee.threshold;for(let x of[1,-1]){let y=r.lane+x;if(y<0||y>=n.totalLanes||d&1<<y||y===n.bayLane&&(r.s<n.bayStart||!(a&1<<y)))continue;let v=Pd(y,a);if(c<l&&v>f||m&&v>=f)continue;let M=e[y],S=this.slot(M,r.s),b=M[S-1],w=M[S];if(b&&b.s-he(b)-r.s<Ee.minGap||w&&r.s-he(r)-w.s<Ee.minGap||this.crossing(t,y,r))continue;let R=n.speed*r.speedFactor,A=b?void 0:this.gapAhead(r,n,y),D=(b?oi(Xe(r),r.v,R,b.s-he(b)-r.s,r.v-b.v):oi(Xe(r),r.v,R,A.gap,A.dv))-r.a;if(n.merging&&c<$e.zone+$e.courtesyAhead&&(D+=y===0?-$e.courtesy:r.lane===0?$e.courtesy:0),w){let V=oi(Xe(w),w.v,n.speed*w.speedFactor,r.s-he(r)-w.s,w.v-r.v);if(V<-(m?Ee.mandatorySafeDecel:Ee.safeDecel))continue;D+=Ee.politeness*(V-w.a)}m&&(D=Math.max(D,0)+Ee.urge*(2-c/l)),D>g&&(g=D,_=y)}if(_<0){m&&(r.signal=r.lane+(a&(1<<r.lane)-1?-1:1));continue}r.signal=-1,s.splice(s.indexOf(r),1);let p=e[_];p.splice(this.slot(p,r.s),0,r),r.from=r.lane,r.lane=_,r.change=Ee.duration,this.leaver(t,r),this.laneChanges++}}}accelerate(){for(let[t,e]of this.lanes){let n=this.net.edge(t);for(let s of e)s.forEach((r,o)=>{let a=(n.mergeInto&&n.length-r.s<=$e.zone?Math.max(n.speed,n.mergeInto.speed):n.speed)*r.speedFactor;if(n.mergeInto&&n.length-r.s<=$e.zone){let m=n.mergeInto.length-(n.length-r.s),_,g;for(let y of this.lanesOf(n.mergeInto)[0])if(y.s>=m)_=y;else{g=y;break}let p=_?_.s-he(_)-m:1/0,x=g?m-he(r)-g.s:1/0;_&&p<x?a=Math.max(1,Math.min(a,_.v-$e.seek)):_&&(a=Math.max(1,Math.min(a,_.v+$e.seek)))}let c=s[o-1],l=Math.min((r.lane===0&&n.merging?this.cooperate(r,n,a):0)||1/0,this.letIn(r,n,a)||1/0);if(c){r.hold=!1,r.room=1/0,r.a=Math.min(oi(Xe(r),r.v,a,this.gapTo(n,r,c),r.v-c.v),l),this.aside(r,n,a),this.blocksOn.has(n.id)&&this.obstacle(r,n,a),r.next<r.stops.length&&this.halt(r);return}let{gap:h,dv:d,hold:u}=this.gapAhead(r,n,r.lane);r.hold=u,r.room=u?h:h-Xe(r).jam,r.a=Math.min(oi(Xe(r),r.v,a,h,d),l);let f=n.length-r.s;if(r.idx<r.route.length-1&&f<rS.anticipate){let m=r.route[r.idx+1],_=(n.connector?m.speed:this.net.connector(n,r.lane,m).speed)*r.speedFactor;r.v>_&&(r.a=Math.min(r.a,Math.max(-Xe(r).maxDecel,(_*_-r.v*r.v)/(2*Math.max(f,1)))))}this.aside(r,n,a),this.blocksOn.has(n.id)&&this.obstacle(r,n,a),r.next<r.stops.length&&this.halt(r)})}}letIn(t,e,n){if(e.connector||t.signal>=0||t.v>Ee.letInSpeed)return 0;let s=this.lanes.get(e.id),r;for(let o of[-1,1])for(let a of s[t.lane+o]??[]){if(a.s<=t.s+.5)break;a.signal===t.lane&&a.s<t.s+Ee.letIn&&!(a.hold&&a.s-he(a)<t.s)&&(!r||a.s<r.s)&&(r=a)}return r?Math.max(-Ee.letInDecel,oi(Xe(t),t.v,n,r.s-he(r)-t.s,t.v-r.v)):0}cooperate(t,e,n){let s=0;for(let r of this.ramps.get(e.id)??[])for(let o of this.lanesOf(r))for(let a of o){let c=r.length-a.s;if(c>$e.zone)break;let l=e.length-c,h=c<$e.zipperAt&&a.stuck>=Ii.zipperWait&&t.v<Ii.zipperSpeed;if(a.v<$e.coopMinSpeed&&!h||a.waitingFor===t.id||l<=t.s+he(a)||l>t.s+$e.coopAhead)continue;let d=Math.max(-$e.coopDecel,oi(Xe(t),t.v,n,l-he(a)-t.s,t.v-a.v));s=s?Math.min(s,d):d}return s}rearOf(t,e){let n=this.lanesOf(t)[e].at(-1);for(let s of this.leaving.get(t.id)??[])s.change>0&&s.from===e&&(!n||s.s<n.s)&&(n=s);return n}gapAhead(t,e,n){let s=e.length-t.s;if(t.idx===t.route.length-1)return e.gate&&this.stopsFor(t,e)?{gap:s,dv:t.v,hold:!0}:{gap:1/0,dv:0,hold:!1};let r=t.route[t.idx+1];if(e.connector){let h=this.rearOf(r,e.connector.dstLane);return h?{gap:s+h.s-he(h),dv:t.v-h.v,hold:!1}:{gap:1/0,dv:0,hold:!1}}let o=!(ts(e,r)&1<<n)&&s<Ee.waitAt&&t.stuck<Ee.giveUp,a=o?void 0:this.net.connector(e,n,r),c=a&&this.lanesOf(a)[0].at(-1);if(this.stopsFor(t,e)||n===t.lane&&t.yield||o)return{gap:c?Math.min(s,s+c.s-he(c)):s,dv:t.v,hold:!0};if(c)return{gap:s+c.s-he(c),dv:t.v-c.v,hold:!1};let l=this.rearOf(r,a.connector.dstLane);return l?{gap:s+a.length+l.s-he(l),dv:t.v-l.v,hold:!1}:{gap:1/0,dv:0,hold:!1}}move(){let t=this.dt;for(let[e,n]of this.lanes){let s=this.net.edge(e),r=this.stats.get(e);for(let o of n){let a,c=0;for(let l of o){let h=Math.max(0,l.v+l.a*t),d=l.s+(l.v+h)/2*t;l.v=h;let u=a?a.s-he(a)-Xe(l).jam:1/0,f=l.s+l.room;d>Math.min(u,f)&&(d=Math.max(l.s,Math.min(u,f)),l.v=u<=f?Math.min(l.v,a.v):Math.min(l.v,(d-l.s)/t)),r.meters+=d-l.s,l.dist+=d-l.s,l.s=d,l.stuck=l.v<.2&&l.dwell<=0?l.stuck+t:0,l.change=Math.max(0,l.change-t),l.blend=Math.max(0,l.blend-t),l.v<rg&&(l.stopped+=t,r.delay+=t,c++),a=l}c>r.maxQueue&&(r.maxQueue=c)}}}merge(){for(let[t,e]of this.lanes){let n=this.net.edge(t),s=n.mergeInto;if(!s)continue;let r=this.lanes.get(s.id)[0];for(let o of e)for(let a of[...o]){let c=n.length-a.s;if(c>$e.zone)break;if(a.route[a.idx+1]?.from!==n.to)continue;let l=s.length-c;if(l<he(a))continue;let h=$e.safeDecel+($e.urgentDecel-$e.safeDecel)*(1-c/$e.zone),d=this.slot(r,l),u=r[d-1],f=r[d],m=s.speed*a.speedFactor;if(u){let y=u.s-he(u)-l;if(y<$e.minGap||oi(Xe(a),a.v,m,y,a.v-u.v)<-h)continue}else{let y=a.route[a.idx+1],v=this.lanesOf(y)[this.laneOn(y,a.route[a.idx+2])].at(-1);if(v&&oi(Xe(a),a.v,m,s.length-l+v.s-he(v),a.v-v.v)<-h)continue}if(f){let y=l-he(a)-f.s;if(y<$e.minGap||oi(Xe(f),f.v,s.speed*f.speedFactor,y,f.v-a.v)<-h)continue}let[_,g]=Pi(n,a.s,kn(n,a.lane)),[p,x]=Pi(s,l,kn(s,0));Math.hypot(_-p,g-x)>$e.maxSideways||(a.bx=_-p,a.bz=g-x,a.blend=a.glide=Math.max($e.blend,Math.hypot(a.bx,a.bz)/$e.sideSpeed),o.splice(o.indexOf(a),1),r.splice(d,0,a),this.stats.get(t).out++,a.route=[...a.route.slice(0,a.idx+1),s,...a.route.slice(a.idx+1)],a.idx++,Object.assign(a,{s:l,lane:0,from:0,change:0,stuck:0,hold:!1,yield:!1,waitingFor:rr.none}),this.merges++)}}}reroute(t,e,n,s=!1){let r=t.route[t.route.length-1].to,o=t.route[t.idx+1],a=this.router(),c,l=1/0;for(let h of this.net.out.get(e.to)??[]){if(h===o||h.base===e.base||h.busOnly&&t.kind!=="bus"||!(ts(e,h)&1<<t.lane)||n&&!this.roomAfter(this.net.connector(e,t.lane,h),n,t))continue;let d=h.to===r?[]:s?a.exit(h.to):a.path(h.to,r);if(!d)continue;let u=d.map(m=>this.net.edge(m)),f=u.reduce((m,_)=>m+a.cost(_),a.cost(h));f<l&&(l=f,c=[h,...u])}return c?(t.route=[...t.route.slice(0,t.idx+1),...c],!0):!1}detour(){for(let[t,e]of this.net.into){let n;for(let s of e)for(let r of this.lanes.get(s.id)){let o=r[0];if(!(!o||o.stuck<Rd.detour||o.idx===o.route.length-1)){if(o.stuck>=Rd.giveUp){this.remove(o.id),this.gaveUp++;continue}if(o.waitingFor===rr.noRoom){if(n??=this.occupied(t),!this.reroute(o,s,n)){if(!this.reroute(o,s,n,!0))continue;this.lost++}o.stuck=0,o.waitingFor=rr.none,this.detours++}}}}}transfer(){for(let[t,e]of this.lanes){let n=this.net.edge(t);for(let s of e)for(;s.length&&s[0].s>=n.length;){let r=s[0];if(r.hold&&!n.connector){r.s=n.length,r.v=0;break}if(r.idx===r.route.length-1){s.shift(),this.byId.delete(r.id),this.count--,this.stats.get(t).out++,this.finished.push({id:r.id,depart:r.depart,arrive:this.t+this.dt,dist:r.dist,stopped:r.stopped,origin:r.route[0].base,kind:r.kind}),this.timed.delete(r)&&this.events.push({type:"arrive",id:r.id,clock:(this.time+this.dt)%fe});continue}let o=r.route[r.idx+1],a=n.connector?o:this.net.connector(n,r.lane,o),c=n.connector?n.connector.dstLane:0,l=this.lanesOf(a)[c],h=l[l.length-1],d=r.s-n.length,u=h?h.s-he(h):1/0;if(!h&&a.connector){let f=this.lanesOf(o)[a.connector.dstLane].at(-1);f&&(u=a.length+f.s-he(f))}if(u-d<Xe(r).jam){r.s=n.length,r.v=0,this.blocked++;break}s.shift(),this.stats.get(t).out++,n.connector||(r.route.splice(r.idx+1,0,a),this.crossings?.push({id:r.id,node:n.to,from:n.id,to:o.id,lane:r.lane,t:this.t})),r.idx++,r.lane=c,r.from=c,r.change=0,r.s=d,l.push(r)}}}};var ya={early:60,late:360,bunched:.5};function cg(i){let t=i.departures,e=t.length||1,n=new Map;for(let l of t)n.set(`${l.line}:${l.stop}`,[...n.get(`${l.line}:${l.stop}`)??[],l]);let s=[],r=[],o=0;for(let l of n.values()){l.sort((h,d)=>h.sched-d.sched);for(let h=1;h<l.length;h++){let d=l[h].sched-l[h-1].sched,u=d+l[h].late-l[h-1].late;d<=0||(r.push(d),s.push(u-d),u<d*ya.bunched&&o++)}}let a=l=>l.reduce((h,d)=>h+d,0)/(l.length||1),c=a(s);return{buses:i.buses,riders:i.boarded,leftBehind:i.left,peakLoad:i.peak,peakLine:i.peakLine,meanDwell:a(i.dwell),departures:t.length,meanLate:a(t.map(l=>l.late))/60,onTime:t.filter(l=>l.late>-ya.early&&l.late<ya.late).length/e,early:t.filter(l=>l.late<=-ya.early).length/e,late:t.filter(l=>l.late>=ya.late).length/e,headways:r.length,headwayCv:r.length?Math.sqrt(a(s.map(l=>(l-c)**2)))/a(r):0,bunched:r.length?o/r.length:0}}var ah={weekday:1,saturday:2,sunday:4},yi={seats:37,capacity:74,door:4,board:3.5,alight:2.1,standee:.5,walk:400,wait:3600,lead:30,firstId:16e6},jr={year2019:21e5,share:.64,weekdays:260,saturdays:52,sundays:52,seed:11},lh=i=>Math.atan2(i[i.length-1][1]-i[i.length-2][1],i[i.length-1][0]-i[i.length-2][0]);function ug(i,t){let e=[...i.edges],n=i.signals.map(r=>({...r,phases:r.phases.map(o=>({...o,green:[...o.green]}))})),s=e.reduce((r,o)=>Math.max(r,o.id),0)+1;for(let r of t){let o=e.filter(u=>u.base===r);if(o.length!==1)continue;let{bay:a,...c}=o[0];e[e.indexOf(o[0])]={...o[0],oneway:!1};let l={...c,id:s++,from:c.to,to:c.from,points:[...c.points].reverse(),lanes:1,oneway:!1,reversed:!c.reversed,busOnly:!0};e.push(l);let h=n.find(u=>u.node===l.to),d=e.filter(u=>u.to===l.to&&u!==l).sort((u,f)=>Math.cos(lh(f.points)-lh(l.points))-Math.cos(lh(u.points)-lh(l.points)))[0];if(h&&d)for(let u of h.phases)u.green.includes(d.id)&&u.green.push(l.id)}return{...i,edges:e,signals:n}}var hg=i=>((i+fe/2)%fe+fe)%fe-fe/2;function oS(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var ch=class i{constructor(t,e,n={}){this.file=t;this.net=e;this.people=n.people??[],this.gates=n.gates??[];let s=new Map;for(let o of e.edges.values())o.connector||s.set(`${o.base}:${o.reversed?1:0}`,o);this.where=t.stops.map(o=>{let a=s.get(`${o.e}:${o.s}`);return a?As(a,Math.max(0,Math.min(sr(a,o.d),a.length))).slice(0,2):[NaN,NaN]}),this.lines=t.patterns.map((o,a)=>{let c=o.e.map((f,m)=>s.get(`${f}:${o.d[m]}`));if(c.some((f,m)=>!f||m>0&&c[m-1].to!==f.from))return this.unroutable.push(a),null;let l=c,h=[0];for(let f of l)h.push(h[h.length-1]+f.length);let d=o.pi.map((f,m)=>({idx:f,s:Math.max(0,Math.min(sr(l[f],t.stops[o.st[m]].d),l[f].length-Ps.reach))})),u=t.routes[o.r];return{pattern:a,name:`${u.s}:${o.dir}`,route:l.map(f=>f.id),edges:l,cum:h,at:d,stops:o.st,gi:o.gi,go:o.go}});let r=o=>t.trips.filter(a=>a[1]&o&&this.lines[a[0]]).length;this.perRun=n.perRun??jr.year2019*jr.share/(jr.weekdays*r(ah.weekday)+jr.saturdays*r(ah.saturday)+jr.sundays*r(ah.sunday))}lines;unroutable=[];perRun;unassigned=0;log=i.empty();days=new Map;live=new Map;chained;where;people;gates;static empty(){return{departures:[],dwell:[],boarded:0,left:0,peak:0,peakLine:"",buses:0}}runs(t){let e=this.days.get(t);if(e)return e;let n=[];return this.file.trips.forEach(([s,r,o,a,c],l)=>{let h=this.lines[s];if(!h||!(r&ah[t]))return;let d=h.edges[0],u=c.length-1,f=h.gi>=0?o:c[0]-(h.cum[h.at[0].idx]+h.at[0].s)/d.speed-yi.lead;n.push({trip:l,line:h,times:c,tin:o,tout:a,start:f,end:h.go>=0?a:c[u],want:new Map,boards:[]})}),this.assign(n,t),this.days.set(t,n),n}assign(t,e){let n=new Map(this.net.spec.nodes.map(u=>[u.id,u])),s=new Set(this.gates),r=[...new Set(t.map(u=>u.line.gi).filter(u=>u>=0))],o=[...new Set(t.map(u=>u.line.go).filter(u=>u>=0))],a=(u,f)=>{let m=n.get(u);return f.reduce((_,g)=>Math.hypot(n.get(g).x-m.x,n.get(g).z-m.z)<Math.hypot(n.get(_).x-m.x,n.get(_).z-m.z)?g:_,f[0]??-1)},c=new Map,l=u=>{let f=c.get(u);if(!f){let m=n.get(u);f=new Set(this.where.flatMap(([_,g],p)=>Math.hypot(_-m.x,g-m.z)<=yi.walk?[p]:[])),c.set(u,f)}return f},h=0;if(this.unassigned=0,e==="weekday"){for(let u of this.people)if(u.mode==="transit")for(let[f,m,_]of[[u.am,u.home,u.work],[u.pm,u.work,u.home]]){let g=s.has(m)?a(m,r):-1,p=s.has(_)?a(_,o):-1,x=g<0?l(m):void 0,y=p<0?l(_):void 0,v;for(let S of t){let{line:b,times:w}=S,R=w.length,A=-2,N=0;if(g>=0)b.gi===g&&(A=-1,N=S.tin);else for(let I=0;I<R;I++)if(x.has(b.stops[I])&&w[I]>=f){A=I,N=w[I];break}if(A===-2||N<f||N-f>yi.wait)continue;let D=-2,V=0;if(p>=0)b.go===p&&(D=R,V=S.tout);else for(let I=A+1;I<R;I++)if(y.has(b.stops[I])){D=I,V=w[I];break}D===-2||v&&V>=v.ta||(v={run:S,b:A,a:D,ta:V})}if(!v){this.unassigned++;continue}let M=v.run.want.get(v.b)??[];M.push(v.a),v.run.want.set(v.b,M),v.run.boards.push(v.b),h++}}let d=Math.max(0,this.perRun-h/Math.max(1,t.length));for(let u of t){let f=oS(jr.seed*100003+u.trip),m=u.times.length,_=[...u.line.gi>=0?[-1]:[],...u.times.map((p,x)=>x),...u.line.go>=0?[m]:[]],g=Math.floor(d)+(f()<d%1?1:0);for(let p=0;p<g&&_.length>1;p++){let x=f()*_.length|0,y=f()*(_.length-1)|0;y>=x&&y++;let[v,M]=[_[Math.min(x,y)],_[Math.max(x,y)]],S=u.want.get(v)??[];S.push(M),u.want.set(v,S)}}}serve(t,e,n){this.clear(t),t.onStop!==this.onStop&&(this.chained=t.onStop,t.onStop=this.onStop);let s=t.clock,r={scheduled:0,placed:0,missed:0};for(let o of this.runs(e)){let a=yi.firstId+o.trip;if(o.start<=s&&s<o.end)this.place(t,o,a,s)?r.placed++:r.missed++;else if(o.start>=s&&o.start<n){let c=this.bus(o,-1/0);this.log.boarded+=c.load,this.log.left+=c.left,t.schedule([{id:a,kind:"bus",route:o.line.route,depart:(o.start%fe+fe)%fe,stops:this.stops(c)}]),this.live.set(a,c),r.scheduled++}}return this.log.buses=r.scheduled+r.placed,r}clear(t){t.unschedule(this.live.keys()),this.live.clear(),this.log=i.empty()}measures(){return cg(this.log)}dist(t,e){let n=t.at[e];return t.cum[n.idx]+n.s}bus(t,e){let n={run:t,served:[],onboard:new Map,load:0,left:0};this.ride(n,-1);for(let s=0;s<t.times.length&&this.dist(t.line,s)<e;s++)this.ride(n,s);return n}ride(t,e){let n=t.onboard.get(e)??0;t.onboard.delete(e),t.load-=n;let s=0;for(let r of t.run.want.get(e)??[]){if(t.load>=yi.capacity){t.left++;continue}t.onboard.set(r,(t.onboard.get(r)??0)+1),t.load++,s++}return{on:s,off:n}}stops(t,e=-1/0){let{line:n,want:s}=t.run,r=new Set([...s.values()].flat());return t.served=n.at.flatMap((o,a)=>(s.has(a)||r.has(a)||a===0&&n.gi<0)&&this.dist(n,a)>=e?[a]:[]),t.served.map(o=>({edge:n.route[n.at[o].idx],s:n.at[o].s,dwell:yi.door}))}place(t,e,n,s){let{line:r,times:o}=e,a=[[e.start,0],...o.map((m,_)=>[m,this.dist(r,_)])];r.gi>=0&&(a[0]=[e.tin,0]),r.go>=0&&a.push([e.tout,r.cum[r.cum.length-1]]);let c=0;for(;c<a.length-2&&a[c+1][0]<=s;)c++;let[l,h]=a[c],[d,u]=a[c+1]??a[c],f=h+(d>l?(s-l)/(d-l)*(u-h):0);for(let m of[0,10,20,30,45,60,80,100]){let _=Math.max(0,f-m),g=0;for(;g<r.edges.length-1&&r.cum[g+1]<=_;)g++;let p=this.bus(e,_);if(t.enter({id:n,kind:"bus",route:r.route,depart:s,stops:this.stops(p,_)},g,Math.min(_-r.cum[g],r.edges[g].length)))return p.left=0,this.live.set(n,p),!0}return!1}onStop=(t,e,n)=>{let s=this.live.get(t.id);if(!s)return this.chained?this.chained(t,e,n):t.stops[e].dwell;let r=s.served[e],{run:o}=s,{line:a}=o,c=s.left,{on:l,off:h}=this.ride(s,r),d=this.log;d.boarded+=l,d.left+=s.left-c,s.load>d.peak&&(d.peak=s.load,d.peakLine=a.name);let u=yi.door+Math.max(l*(yi.board+(s.load>yi.seats?yi.standee:0)),h*yi.alight);d.dwell.push(u);let f=o.times[r],m=r===0&&a.gi<0?Math.max(u,hg(f-n)):u;return d.departures.push({line:a.name,stop:a.stops[r],sched:f,late:hg(n+m-f)}),m}};var aS=new Pt("#ff2a1a"),dg=new Pt("#3a1a18"),fg=1.4,hh=class{constructor(t){this.group=new Qe,t.add(this.group),this.list=[]}build(t){this.group.clear(),this.list=[];let e=t.sim;if(!e)return;let n=new re({color:"#d8d6cf",roughness:.6}),s=new re({color:"#f4f2ea",roughness:.5}),r=new re({color:"#c8261c",roughness:.5});for(let o of e.net.spec.bridges??[])for(let a of[...o.gates,...o.landings]){let c=e.net.edge(a),l=c.points,h=o.gates.includes(a),[d,u]=h?[l.at(-2),l.at(-1)]:[l[1],l[0]],f=Math.hypot(u[0]-d[0],u[1]-d[1])||1,m=(u[0]-d[0])/f,_=(u[1]-d[1])/f,g=-_,p=m,x=(c.width??c.lanes*3.3)/2+.8,y=u[0]+g*x,v=u[1]+p*x,M=this.ground(t,c,u),S=new Qe;S.position.set(y,M,v),this.group.add(S);let b=new oe(new vs(.12,.14,1.3,10),n);b.position.y=.65,S.add(b);let w=new Qe;w.position.y=1.1,w.rotation.y=Math.atan2(p,-g),S.add(w);let R=new Qe;w.add(R);let A=x*2-.6;for(let D=0;D<A;D+=.6){let V=new oe(new ys(Math.min(.6,A-D),.1,.1),D/.6%2?r:s);V.position.x=D+Math.min(.6,A-D)/2,R.add(V)}let N=[-.18,.18].map(D=>{let V=new oe(new Zs(.11,10,8),new ei({color:dg,toneMapped:!1}));return V.position.set(m*-.15+g*D,1.55,_*-.15+p*D),S.add(V),V});R.rotation.z=fg,this.list.push({bridge:o,arm:R,lamps:N})}}ground(t,e,n){let s=t.net.edges[e.base];if(!s?.P)return 0;let r=0,o=1/0;return s.P.forEach((a,c)=>{let l=Math.hypot(a[0]-n[0],a[1]-n[1]);l<o&&(o=l,r=c)}),s.y[r]+.36}update(t){if(!this.list.length||!t.sim)return;let e=t.sim.clock;for(let n of this.list){let s=rh(n.bridge,e),r=s!=="green";n.arm.rotation.z+=((r?0:fg)-n.arm.rotation.z)*.06,n.lamps.forEach((o,a)=>o.material.color.copy(r&&Math.floor(e*1.5)%2===a?aS:dg))}}};function Id(i){let t=[],e=[],n=[],s=[],r=(l,h,d,u,f,m,_,g=0,p=0)=>{let x=[[l,d,f],[h,d,f],[h,d,m],[l,d,m],[l+p,u,f+p*.3],[h-p,u,f+p*.3],[h-p,u,m-p*.3],[l+p,u,m-p*.3]],y=(v,M)=>[0,1,2,0,2,3].forEach(S=>{t.push(...x[v[S]]),e.push(...M),n.push(_,_,_),s.push(g)});y([4,7,6,5],[0,1,0]),y([0,4,5,1],[0,0,-1]),y([2,6,7,3],[0,0,1]),y([1,5,6,2],[1,0,0]),y([3,7,4,0],[-1,0,0])};i(r,(l,h,d,u)=>{r(l-.05,l+.06,h,h+.28,-d,-d+u,1,1),r(l-.05,l+.06,h,h+.28,d-u,d,1,1)},(l,h,d,u)=>{r(l-.06,l+.05,h,h+.3,-d,-d+u,1,2),r(l-.06,l+.05,h,h+.3,d-u,d,1,2)});let c=new tn;return c.setAttribute("position",new ee(t,3)),c.setAttribute("normal",new ee(e,3)),c.setAttribute("color",new ee(n,3)),c.setAttribute("glow",new ee(s,1)),c}var pg=()=>Id((i,t,e)=>{i(-2.2,2.2,.25,.95,-.9,.9,1),i(-1.5,1.1,.95,1.5,-.78,.78,.13,0,.42),t(2.2,.5,.8,.4),e(-2.2,.55,.8,.4)}),mg=()=>Id((i,t,e)=>{i(-3.55,1.45,.45,3.3,-1.2,1.2,1),i(-3.55,3.55,.3,.55,-1.05,1.05,.25),i(1.6,3.55,.55,1.55,-1.1,1.1,1),i(1.6,3.2,1.55,2.45,-1.05,1.05,1,0,.1),i(3.21,3.3,1.6,2.35,-.95,.95,.13),t(3.55,.7,1.05,.35),e(-3.55,.6,1.1,.3)}),gg=()=>Id((i,t,e)=>{i(-6,6,.35,3.05,-1.27,1.27,1),i(-5.6,5.4,1.35,2.45,-1.29,1.29,.13),i(5.9,6.03,.95,2.65,-1.15,1.15,.13),i(-6,6,.25,.4,-1.2,1.2,.25),t(6,.6,1.15,.4),e(-6,.7,1.15,.3)});var uh=class{constructor(t,e){this.sim=t,this.corners=new Map;for(let n of t.net.edges.values()){let s=n.connector||n.signal?void 0:e.get(n.base*2+(n.reversed?0:1));if(s===void 0)continue;let r={duration:1,green:[]};n.signal={node:n.to,offset:0,yellow:0,cycle:1,phases:[r]},this.corners.has(n.to)||this.corners.set(n.to,{next:0,signs:[]}),this.corners.get(n.to).signs.push({e:n,all:s,phase:r,wait:new Map,ok:new Set})}}step(t){let{sim:e}=this;for(let n of this.corners.values()){let s=[];for(let r of n.signs){let o=[];for(let a of e.lanes.get(r.e.id)){let c=a[0];c&&c.idx<c.route.length-1&&r.e.length-c.s<15&&o.push(c)}for(let a of r.wait.keys())o.some(c=>c.id===a)||(r.wait.delete(a),r.ok.delete(a));for(let a of o){if(r.ok.has(a.id))continue;let c=r.e.length-a.s<4&&a.v<.5,l=c?(r.wait.get(a.id)||0)+t:0;r.wait.set(a.id,l),l>=1&&s.push({s:r,c:a,w:l})}r.first=o}s.sort((r,o)=>o.w-r.w);for(let{s:r,c:o}of s){if(r.all){if(e.t<n.next)continue;n.next=e.t+1.7}r.ok.add(o.id)}for(let r of n.signs)r.phase.green=r.first.length&&r.first.every(o=>r.ok.has(o.id))?[r.e.id]:[]}}};var _g=["#e9ebea","#c5cacc","#8b9296","#33393d","#1f2427","#8d2f2b","#2f4f73","#4f6a58","#b9a37c","#f4f2ea"],dh=.2,Ld=0,lS=["car","bus","truck"],cS=new Pt("#e9ebea"),hS=.44704,va={length:36,min:40,edge:15,cones:800},is=class i{constructor(t,e,n){this.net=e,this.max=n,this.info=new Map,this.scale=1,this.due=0,this.nextId=1,this.night={value:0},this.gates=new hh(t);let s=(o,a)=>{let c=new Tn(o,this.material(),a);return c.frustumCulled=!1,c.castShadow=!0,c.count=0,t.add(c),c};this.mesh=s(pg(),n),this.trucks=s(mg(),Math.max(50,Math.ceil(n*Ld*2))),this.buses=s(gg(),200),this.live={blocks:[],limits:new Map};let r=new Zi(.24,.72,10).translate(0,.36,0);this.cones=new Tn(r,new re({color:"#ff5a14",roughness:.6,emissive:"#5a1400"}),va.cones),this.cones.frustumCulled=!1,this.cones.castShadow=!0,this.cones.count=0,t.add(this.cones),this.m=new te,this.q=new Le,this.v=new F,this.s=new F,this.up=new F(0,1,0)}rules({lights:t,stopArcs:e}){this.lights=t,this.stopAt=new Map(e)}get clock(){return this.sim?.t??0}static paint(){return new Pt(_g[Math.random()**1.3*_g.length|0])}static truckPaint(){return new Pt(["#f4f2ea","#f4f2ea","#e9ebea","#c5cacc","#8d2f2b","#2f4f73"][Math.random()*6|0])}material(){let t=new re({vertexColors:!0,roughness:.45,metalness:.1}),e=this.night;return t.onBeforeCompile=n=>{n.uniforms.uN=e,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute float glow; varying float vG;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vG=glow;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying float vG; uniform float uN;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
if(vG>.5) totalEmissiveRadiance += (vG>1.5 ? vec3(1.6,.06,.04) : vec3(2.4,2.0,1.35))*(.12+uN);`)},t}get cars(){return this.sim?[...this.sim.byId.values()]:[]}setFlows(t,e,n,s){this.g=t,this.res=s,this.flows=[t,e,n,s];let r=jc(t,{...this.net,signals:this.lights??this.net.signals},this.both,s.v);this.timetable&&(r=ug(r,this.timetable.stats.wrongWayEdges??[]));let o=this.sim;this.sim=new xa(new ir(r),dh),this.transit=this.timetable&&new ch(this.timetable,this.sim.net,{gates:this.net.zones.slice(0,this.net.gates)}),this.plans=new Map;for(let a of this.sim.net.edges.values())a.signal&&this.plans.set(a.to,a.signal);if(this.signs=new uh(this.sim,this.stopAt??new Map),this.routes=new Jc(t,e,n,s,this.sim.net),this.applyLive(),o){this.edit=this.sim.carryOver(o);for(let a of this.info.keys())this.sim.byId.has(a)||this.info.delete(a)}else this.due=0,this.info.clear(),this.hour!==void 0&&this.sim.setClock(this.hour*3600);this.serve(),this.gates.build(this),this.setLevel(this.level??1,!0)}useTimetable(t){this.timetable=t,this.flows&&this.setFlows(...this.flows)}setHour(t,e){this.hour=t;let n=this.sim,s=e!==this.day;if(this.day=e,!n)return;(Math.abs(((t*3600-n.clock)%fe+fe*1.5)%fe-fe/2)>900||s)&&(n.setClock(t*3600),this.serve())}serve(){this.transit&&this.transit.serve(this.sim,this.day??"weekday",fe+7200)}applyLive(){let{sim:t,live:e}=this;if(t){for(let n of[...t.work.keys()])t.unblock(n);for(let n of e.blocks){let s=Qc(t.net,n.base,n.forward);!s||n.lane>=s.lanes-1||t.block(s.id,n.lane,sr(s,n.S0),sr(s,n.S1))}for(let n of t.net.edges.values())n.connector||t.setSpeed(n.id,e.limits.has(n.base)?e.limits.get(n.base)*hS:void 0)}}blocked(t,e){return this.live.blocks.filter(n=>n.base===t&&n.forward===e).length}canBlock(t,e){let n=this.sim&&Qc(this.sim.net,t,e);return!!n&&n.length>=va.min&&this.blocked(t,e)<n.lanes-1}blockLane(t,e,n){if(!this.canBlock(t,e))return!1;let s=Qc(this.sim.net,t,e),r=this.live.blocks.filter(l=>l.base===t&&l.forward===e),o=0;for(;r.some(l=>l.lane===o);)o++;let a,c;if(r.length)({S0:a,S1:c}=r[0]);else{let l=Math.min(va.length,s.length*.5),h=Math.min(s.length-l/2-2,Math.max(va.edge+l/2,n==null?s.length/2:sr(s,n)));a=Md(s,h-l/2),c=Md(s,h+l/2)}return this.live.blocks.push({base:t,forward:e,lane:o,S0:a,S1:c}),this.applyLive(),!0}clearBlocks(t){this.live.blocks=this.live.blocks.filter(e=>e.base!==t),this.applyLive()}setLimit(t,e){e?this.live.limits.set(t,e):this.live.limits.delete(t),this.applyLive()}setLevel(t){this.level=t;let{g:e,res:n,sim:s}=this;if(!e)return;let r=0;for(let a=0;a<e.m;a++){let c=n.v[a]*t;r+=c*fd(e,a,c)/3600}this.modelled=Math.round(r),this.want=Math.min(this.max,this.modelled);let o=this.want*3;for(;s.count<this.want&&o-- >0;)this.spawn(!0);for(let a of s.byId.keys()){if(s.count<=this.want)break;this.drop(a)}}spawn(t){let e=this.routes.route(Math.random);if(!e||!e.length)return;let n=t?this.routes.startOn(e,Math.random):0,s=this.sim.net.edge(e[n]),r=this.nextId++,o=Ld&&Math.random()<Ld?"truck":"car";this.sim.place(r,e,n,t?Math.random()*s.length:0,s.speed*.5,void 0,.85+Math.random()*.3,o)&&this.info.set(r,{color:o==="truck"?i.truckPaint():i.paint(),kind:o})}drop(t){this.sim.remove(t),this.info.delete(t)}join(t,e,n){let s=this.sim.net.edges.get(t);if(!s)return!1;e=Math.min(s.length,Math.max(0,e-s.trimStart));let r=[t];for(let a of this.sim.byId.values()){let c=a.route.findIndex((l,h)=>h>=a.idx&&l.id===t);if(c>=0){r=a.route.slice(c).map(l=>l.id);break}}let o=this.nextId++;return this.sim.place(o,r,0,e,1.5,0)?(this.info.set(o,{color:n,kind:"car"}),!0):!1}takeNear(t,e,n){for(let s of this.sim.lanes.get(t)||[])for(let r of s){let o=this.info.get(r.id);if(o&&o.kind==="car"&&Math.abs(r.s-e)<n)return this.drop(r.id),o.color}return null}green(t,e){let n=this.sim?.net.edges.get(t);return!n?.signal||n.to!==e||_a(n.signal,t,this.sim.t)!=="red"}signal(t,e){let n=this.sim?.net.edges.get(t);return!n?.signal||n.to!==e?2:{red:0,yellow:1,green:2}[_a(n.signal,t,this.sim.t)]}crossing(t,e){let n=this.plans?.get(t);if(!n)return!1;let s=((this.sim.t-n.offset)%n.cycle+n.cycle)%n.cycle;for(let r of n.phases){if(s<r.duration)return s<r.duration*.6&&r.green.length>0&&r.green.every(o=>Math.abs(Math.sin(this.sim.net.edge(o).headingOut+e))<.7071);s-=r.duration}return!1}step(t){let e=this.sim;if(e){for(this.due+=Math.min(t,.1);this.due>=dh;)this.signs.step(dh),e.step(),this.due-=dh;for(let n of e.finished)this.info.delete(n.id);e.finished.length=0;for(let n of e.byId.values())n.stuck>75&&n.kind!=="bus"&&this.drop(n.id);for(let n=0;n<12&&e.count<this.want;n++)this.spawn(n>8)}}draw(t){let{sim:e,net:n,m:s,q:r,v:o,s:a,up:c}=this;if(!e)return;let l=this.scale=1,h=e.frame(this.due),d=e.kinds(),u=[this.mesh,this.buses,this.trucks],f=[0,0,0];for(let g of u)g.material=this.mesh.material;for(let g=0;g<h.length;g+=oh){let p=d[g/oh],x=this.info.get(h[g]);if(!x&&p!==1)continue;let y=u[p]||this.mesh,v=f[p]??0;if(v>=y.instanceMatrix.count)continue;let M=h[g+3],S=Li[lS[p]||"car"].length/2;o.set(h[g+1]-Math.cos(M)*S,this.height(n.edges[h[g+4]],h[g+5])+.24,h[g+2]+Math.sin(M)*S),r.setFromAxisAngle(c,M),a.set(l,l,l),s.compose(o,r,a),y.setMatrixAt(v,s),y.setColorAt(v,x?.color||cS),f[p]=v+1}u.forEach((g,p)=>{g.count=f[p],g.instanceMatrix.needsUpdate=!0,g.instanceColor&&(g.instanceColor.needsUpdate=!0)});let m=e.work.size?e.marks():null,_=0;if(a.set(l,l,l),m)for(let g=0;g<m.length&&_<va.cones;g+=lg)o.set(m[g],this.height(n.edges[m[g+3]],m[g+4])+.24,m[g+1]),r.setFromAxisAngle(c,m[g+2]),s.compose(o,r,a),this.cones.setMatrixAt(_++,s);(_||this.cones.count)&&(this.cones.count=_,this.cones.instanceMatrix.needsUpdate=!0),this.gates.update(this)}height(t,e){let n=Math.min(t.P.length-2,e/t.L*(t.P.length-1)|0);for(;n>0&&t.S[n]>e;)n--;for(;n<t.P.length-2&&t.S[n+1]<e;)n++;let s=Math.min(1,Math.max(0,(e-t.S[n])/(t.S[n+1]-t.S[n]||1)));return t.y[n]+(t.y[n+1]-t.y[n])*s}};function xg(i,t){let e=Uint8Array.from(atob(i.data),u=>u.charCodeAt(0)),n=new Uint16Array(e.buffer,e.byteOffset,e.byteLength/2),s=i.fields.length,r=u=>i.fields.indexOf(u),[o,a,c,l,h]=["home","work","am","pm","mode"].map(r),d=[];for(let u=0;u<n.length;u+=s)d.push({home:t[n[u+o]],work:t[n[u+a]],am:n[u+c]*i.unit,pm:n[u+l]*i.unit,mode:i.modes[n[u+h]]});return d}function yg(i,t){let e=[...t],n=new Map(i.spec.nodes.map(o=>[o.id,o])),s=new Map,r=(o,a)=>(a?i.out:i.into).get(o)?.some(c=>!c.connector&&!c.busOnly)??!1;return(o,a)=>{if(r(o,a)||!e.includes(o))return o;let c=`${o}:${a}`,l=n.get(o);return s.has(c)||s.set(c,e.filter(h=>r(h,a)).reduce((h,d)=>h===o||Math.hypot(n.get(d).x-l.x,n.get(d).z-l.z)<Math.hypot(n.get(h).x-l.x,n.get(h).z-l.z)?d:h,o)),s.get(c)}}var vg={strip:2.2,disc:2},uS=/Ramp|Bridge|Route 77/,dS=i=>i.cls!=="Interstate"&&!uS.test(i.n??"");function bg(i,t,e){let n=0;for(;n<i.length-2&&Math.hypot(i[n+1][0]-i[n][0],i[n+1][1]-i[n][1])<t;)t-=Math.hypot(i[n+1][0]-i[n][0],i[n+1][1]-i[n][1]),n++;let[s,r]=i[n],[o,a]=i[n+1],c=Math.hypot(o-s,a-r)||1,l=Math.min(1,t/c);return[s+(o-s)*l-(a-r)/c*e,r+(a-r)*l+(o-s)/c*e]}function fS(i,t,e,n){let s=[bg(i,t,n)],r=0;for(let o=1;o<i.length-1;o++){if(r+=Math.hypot(i[o][0]-i[o-1][0],i[o][1]-i[o-1][1]),r<=t||r>=e)continue;let[a,c]=i[o-1],[l,h]=i[o],[d,u]=i[o+1],f=Math.hypot(l-a,h-c)||1,m=Math.hypot(d-l,u-h)||1,_=-((h-c)/f+(u-h)/m),g=(l-a)/f+(d-l)/m,p=Math.hypot(_,g)||1;s.push([l+_/p*n,h+g/p*n])}return s.push(bg(i,e,n)),s}var Mg=i=>i.reduce((t,e,n)=>n?t+Math.hypot(e[0]-i[n-1][0],e[1]-i[n-1][1]):0,0);function Sg(i,t,e=[]){let n=new Uint16Array(i.length),s=new Float64Array(i.length);for(let d of t)for(let u of[d.a,d.b])n[u]++,s[u]=Math.max(s[u],d.w);let r=new Set(e),o=[],a=[],c=new Map,l=(d,u,f,m,_={})=>a.push({id:a.length,from:d,to:u,kind:f,length:Mg(m),points:m,..._});t.forEach((d,u)=>{if(!dS(d)||d.a===d.b)return;let f=d.w/2+vg.strip/2,m=Mg(d.P),_=b=>n[b]>1?Math.sqrt(Math.max(0,(s[b]/2+vg.disc)**2-f**2)):0,g=_(d.a),p=_(d.b);if(g+p>m*.9){let b=m*.9/(g+p);g*=b,p*=b}let x={};for(let[b,w]of[["R",f],["L",-f]]){let R=fS(d.P,g,m-p,w);x[`a${b}`]=o.push(R[0])-1,x[`b${b}`]=o.push(R[R.length-1])-1,l(x[`a${b}`],x[`b${b}`],"side",R,{street:u})}let[y,v]=[d.P[0],d.P[1]],[M,S]=[d.P[d.P.length-1],d.P[d.P.length-2]];(c.get(d.a)??c.set(d.a,[]).get(d.a)).push({right:x.aR,left:x.aL,angle:Math.atan2(v[1]-y[1],v[0]-y[0])}),(c.get(d.b)??c.set(d.b,[]).get(d.b)).push({right:x.bL,left:x.bR,angle:Math.atan2(S[1]-M[1],S[0]-M[0])})});for(let[d,u]of c){if(u.sort((f,m)=>f.angle-m.angle),u.length===1){let[f]=u;l(f.right,f.left,"crossing",[o[f.right],o[f.left]],{node:d});continue}u.forEach((f,m)=>{let _=u[(m+1)%u.length];l(f.right,_.left,"corner",[o[f.right],o[_.left]],{node:d}),u.length>=3&&l(f.right,f.left,"crossing",[o[f.right],o[f.left]],{node:d,...r.has(d)?{signal:!0}:{}})})}let h=o.map(()=>[]);for(let d of a)h[d.from].push(d.id),h[d.to].push(d.id);return{points:o,links:a,out:h}}function wg(i,t,e){let n=new Float64Array(i.points.length).fill(1/0),s=new Int32Array(i.points.length).fill(-1),r=new Uint8Array(i.points.length),o=[[0,t]];n[t]=0;let a=(h,d)=>{o.push([h,d]);for(let u=o.length-1;u>0;){let f=u-1>>1;if(o[f][0]<=o[u][0])break;[o[u],o[f]]=[o[f],o[u]],u=f}},c=()=>{let h=o[0],d=o.pop();if(o.length){o[0]=d;for(let u=0;;){let f=2*u+1,m=f+1,_=u;if(f<o.length&&o[f][0]<o[_][0]&&(_=f),m<o.length&&o[m][0]<o[_][0]&&(_=m),_===u)break;[o[u],o[_]]=[o[_],o[u]],u=_}}return h};for(;o.length;){let[h,d]=c();if(!r[d]){if(r[d]=1,d===e)break;for(let u of i.out[d]){let f=i.links[u],m=f.from===d?f.to:f.from;h+f.length<n[m]&&(n[m]=h+f.length,s[m]=u,a(n[m],m))}}}if(!r[e])return;let l=[];for(let h=e;h!==t;){let d=i.links[s[h]];l.push(d.id),h=d.from===h?d.to:d.from}return l.reverse()}var Re={extra:.38,midday:.5,near:400,walkReach:800,walkSpeed:1.3,lunch:[41400,48600],lunchStay:[1800,3600],errandStay:[600,1800],shopHours:[32400,72e3],byCar:.33,byFoot:.17,schoolWalk:1600,early:[300,1200],late:[0,900],dropOff:[30,90],lunchKinds:["food","cafe"],errandKinds:["grocery","shop","food","cafe","drink"],parkWalk:[60,400],parkSpots:6};function Eg(i,t,e,n,s,r=7,o=[]){let a=r>>>0,c=()=>{a=a+1831565813|0;let U=Math.imul(a^a>>>15,1|a);return U=U+Math.imul(U^U>>>7,61|U)^U,((U^U>>>14)>>>0)/4294967296},l=([U,ut])=>U+(ut-U)*c(),h=new Set(s),d=new ns(e),u=yg(e,h),f=new Map(e.spec.nodes.map(U=>[U.id,[U.x,U.z]])),m=(U,ut)=>Math.hypot(U[0]-ut[0],U[1]-ut[1]),_=(U,ut)=>ut.reduce((B,it,W)=>m(U,it)<m(U,ut[B])?W:B,0),g=[...f.keys()].filter(U=>[e.out.get(U),e.into.get(U)].every(ut=>ut?.some(B=>!B.connector&&!B.busOnly&&B.speed<De.mergeSpeed))),p=g.map(U=>f.get(U)),x=U=>({node:g[_(U,p)],point:_(U,n.points)}),y=t.places.map(U=>x([U.x,U.z])),v=new Map,M=U=>v.get(U)??v.set(U,_(f.get(U),n.points)).get(U),S=[],b=[],w=0,R=(U,ut)=>{let B=U===ut?void 0:d.path(u(U,!0),u(ut,!1));return B?.length?{route:B,time:B.reduce((it,W)=>it+d.cost(e.edge(W)),0)}:void 0},A=(U,ut,B,it,W,nt=0,L=!1)=>{if(U===ut)return;let $=R(U,ut);if(!$){w++;return}let{route:rt,time:J}=$,ct=e.edge(rt.at(-1));return S.push({kind:"car",route:rt,depart:L?B-J:B,purpose:it,...W===void 0?{}:{place:W},...nt?{stops:[{edge:ct.id,s:ct.length/2,dwell:nt}]}:{}}),L?nt:J+nt},N=new Map,D=(U,ut,B,it,W,nt=!1)=>{let L=`${U}>${ut}`;N.has(L)||N.set(L,U===ut?void 0:wg(n,U,ut));let $=N.get(L);if(!$?.length)return;let rt=$.reduce((ct,Mt)=>ct+n.links[Mt].length,0),J=rt/Re.walkSpeed;return b.push({depart:nt?B-J:B,links:$,length:rt,purpose:it,...W===void 0?{}:{place:W}}),nt?0:J},V=new Map,I=(U,ut)=>{let B=`${U}:${ut.join()}`,it=V.get(B);if(!it){let nt=f.get(U);it=t.places.flatMap((L,$)=>{let rt=m(nt,[L.x,L.z]);return ut.includes(L.kind)&&rt<=Re.walkReach?[{place:$,w:Math.exp(-rt/Re.near)}]:[]}),V.set(B,it)}let W=c()*it.reduce((nt,L)=>nt+L.w,0);return it.find(nt=>(W-=nt.w)<0)?.place},q=new Map,tt=U=>{let ut=q.get(U);if(!ut){let B=f.get(U),[it,W]=Re.parkWalk,nt=n.points.flatMap((L,$)=>m(B,L)>=it&&m(B,L)<=W?[$]:[]);ut=nt.length?Array.from({length:Re.parkSpots},()=>nt[Math.floor(c()*nt.length)]):[],q.set(U,ut)}return ut.length?ut[Math.floor(c()*ut.length)]:void 0},C=new Map,X=U=>(C.has(U)||C.set(U,o.length?_(o[_(f.get(U),o)],n.points):void 0),C.get(U)),G=Re.extra*Re.midday/2,j=Re.extra*(1-Re.midday);for(let U of i){if(U.mode==="home")continue;let ut=!h.has(U.work),B=!h.has(U.home);if(ut&&c()<G){let L=I(U.work,Re.lunchKinds);if(L!==void 0){let $=l(Re.lunch),rt=D(M(U.work),y[L].point,$,"lunch",L);rt!==void 0&&D(y[L].point,M(U.work),$+rt+l(Re.lunchStay),"lunch",L)}}let it=U.pm>=Re.shopHours[0]&&U.pm<Re.shopHours[1],W=ut&&it&&c()<j&&(U.mode==="drive"||U.mode==="walk"&&B)?I(U.work,Re.errandKinds):void 0,nt=W===void 0?void 0:y[W];if(U.mode==="drive"||U.mode==="passenger"){let L=U.mode==="drive"?A(U.home,U.work,U.am,"commute"):R(U.home,U.work)?.time,$=ut?tt(U.work):void 0;$!==void 0&&(L!==void 0&&D($,M(U.work),U.am+L,"commute"),D(M(U.work),$,U.pm,"commute",void 0,!0))}if(U.mode==="transit"){let L=R(U.home,U.work)?.time,$=B?X(U.home):void 0,rt=ut?X(U.work):void 0;$!==void 0&&(D(M(U.home),$,U.am,"commute"),L!==void 0&&D($,M(U.home),U.pm+L,"commute")),rt!==void 0&&(L!==void 0&&D(rt,M(U.work),U.am+L,"commute"),D(M(U.work),rt,U.pm,"commute"))}if(U.mode==="drive"){let L=nt&&A(U.work,nt.node,U.pm,"errand",W);!nt||L===void 0?A(U.work,U.home,U.pm,"commute"):A(nt.node,U.home,U.pm+L+l(Re.errandStay),"errand",W)}else if(U.mode==="walk"&&ut&&B){D(M(U.home),M(U.work),U.am,"commute");let L=nt&&D(M(U.work),nt.point,U.pm,"errand",W);!nt||L===void 0?D(M(U.work),M(U.home),U.pm,"commute"):D(nt.point,M(U.home),U.pm+L+l(Re.errandStay),"errand",W)}}let Q=i.filter(U=>U.mode!=="home"&&!h.has(U.home)).map(U=>U.home);for(let U of t.schools){let ut=t.places[U.place],B=y[U.place],it=[ut.x,ut.z];for(let nt=Math.round(U.students*Re.byCar);nt>0&&Q.length;nt--){let L=Q[Math.floor(c()*Q.length)];for(let $ of[U.start-l(Re.early),U.end+l(Re.late)]){let rt=A(L,B.node,$,"school",U.place,l(Re.dropOff),!0);rt!==void 0&&A(B.node,L,$+rt,"school",U.place)}}let W=Q.filter(nt=>m(f.get(nt),it)<=Re.schoolWalk);for(let nt=Math.round(U.students*Re.byFoot);nt>0&&W.length;nt--){let L=M(W[Math.floor(c()*W.length)]);D(L,B.point,U.start-l(Re.early),"school",U.place,!0)!==void 0&&D(B.point,L,U.end+l(Re.late),"school",U.place)}}return{cars:S,walks:b,unrouted:w}}var Tg=["#2f4f73","#8d2f2b","#4f6a58","#c5cacc","#33393d","#b9a37c","#6b4f7a","#d9893a","#e9ebea","#1f2427"].map(i=>new Pt(i)),Dd=6e3,pS=60,mS=.5,gS=2600,Nd=i=>(i%fe+fe)%fe,fh=class{constructor(t,e){this.T=e,this.active=[],this.walks=[],this.next=0,this.at=void 0;let n=new Wo(.22,1.15,3,8).translate(0,.8,0);this.mesh=new Tn(n,new re({roughness:.8}),Dd),this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,this.mesh.count=0,t.add(this.mesh),this.m=new te,this.q=new Le,this.v=new F,this.size=new F(1,1,1),this.up=new F(0,1,0)}async plan(t,e){let[n,s]=await Promise.all(["population","places"].map(o=>fetch(`data/${o}.json`).then(a=>a.json())));this.w=Sg(t.nodes.map(([o,a])=>[o/10,a/10]),t.edges,[...e.plans?.keys()??[]]);let r=Eg(xg(n,t.zones),s,e.sim.net,this.w,t.zones.slice(0,t.gates),7,(e.transit?.where??[]).filter(([o])=>Number.isFinite(o)));this.walks=r.walks.map((o,a)=>({...o,depart:Nd(o.depart),shirt:Tg[a%Tg.length],lane:(a*.618034%1-.5)*1.4,start:this.startOf(o.links)})).sort((o,a)=>o.depart-a.depart),this.at=void 0}startOf(t){let e=this.w.links[t[0]],n=this.w.links[t[1]];return!n||e.to===n.from||e.to===n.to?e.from:e.to}place(t,e){let n={walk:t,i:0,s:0,from:t.start};for(let s=e;n.i<t.links.length;n.i++){let r=this.w.links[t.links[n.i]];if(s<r.length)return n.s=s,n;s-=r.length,n.from=r.from===n.from?r.to:r.from}return null}sync(t){this.active=[],this.next=0;for(let e of this.walks){let n=Nd(t-e.depart)*Re.walkSpeed;if(n<e.length){let s=this.place(e,n);s&&this.active.push(s)}}this.next=this.walks.findIndex(e=>e.depart>t),this.next<0&&(this.next=this.walks.length)}step(t,e){if(!this.walks.length||!e.sim)return;let n=e.sim.clock;if(this.at===void 0||Math.abs(Nd(n-this.at+fe/2)-fe/2)>pS)this.sync(n);else for(n<this.at&&(this.next=0);this.next<this.walks.length&&this.walks[this.next].depart<=n&&this.active.length<Dd;){let s=this.place(this.walks[this.next++],0);s&&this.active.push(s)}this.at=n,this.active=this.active.filter(s=>{for(let r=t*Re.walkSpeed;r>0;){let o=this.w.links[s.walk.links[s.i]];if(s.s===0&&o.signal&&!e.crossing(o.node,this.angle(o,s.from)))return!0;let a=Math.min(r,o.length-s.s);if(s.s+=a,r-=a,s.s>=o.length-1e-6&&(s.from=o.from===s.from?o.to:o.from,s.i++,s.s=0,s.i>=s.walk.links.length))return!1}return!0})}angle(t,e){let[n,s]=t.from===e?[t.points[0],t.points.at(-1)]:[t.points.at(-1),t.points[0]];return Math.atan2(s[1]-n[1],s[0]-n[0])}spot(t){let e=this.w.links[t.walk.links[t.i]],n=e.from===t.from?e.points:[...e.points].reverse(),s=t.s;for(let r=1;r<n.length;r++){let o=n[r-1],a=n[r],c=Math.hypot(a[0]-o[0],a[1]-o[1]);if(s<=c||r===n.length-1){let l=c?Math.min(1,s/c):0,h=c?t.walk.lane/c:0;return[o[0]+(a[0]-o[0])*l-(a[1]-o[1])*h,o[1]+(a[1]-o[1])*l+(a[0]-o[0])*h,Math.atan2(a[1]-o[1],a[0]-o[0]),e.kind==="crossing"]}s-=c}}draw(t,e,n){let{mesh:s,m:r,q:o,v:a,size:c,up:l,T:h}=this;if(n||t>gS||!/model/.test(e)){s.count=0;return}let d=0;c.setScalar(Math.min(2.6,Math.max(1,t/220)));for(let u of this.active){if(d>=Dd)break;let f=this.spot(u);if(!f)continue;let[m,_,g,p]=f;a.set(m,h.h(m,_)+(p?.38:mS),_),o.setFromAxisAngle(l,-g),r.compose(a,o,c),s.setMatrixAt(d,r),s.setColorAt(d,u.walk.shirt),d++}s.count=d,s.instanceMatrix.needsUpdate=!0,s.instanceColor&&(s.instanceColor.needsUpdate=!0)}};function ph(i,t,e,n){let s=[];for(let r=0;r<i.length;r++){let o=i[r],a=i[(r+1)%i.length],c=n(o[t],e),l=n(a[t],e);if(c&&s.push(o),c!==l){let h=(e-o[t])/(a[t]-o[t]);s.push([o[0]+(a[0]-o[0])*h,o[1]+(a[1]-o[1])*h])}}return s}var Ag=(i,t)=>i>=t,Rg=(i,t)=>i<=t;function or(i,t,e,n,s,r=6){let o=t.map(u=>u[0]),a=t.map(u=>u[1]),c=Math.max(...o),l=Math.max(...a),h=s.x0,d=s.z0;for(let u=h+Math.floor((Math.min(...o)-h)/r)*r;u<c;u+=r){let f=ph(ph(t,0,u,Ag),0,u+r,Rg);if(f.length<3)continue;let m=1e9,_=-1e9;for(let g of f)m=Math.min(m,g[1]),_=Math.max(_,g[1]);for(let g=d+Math.floor((m-d)/r)*r;g<_;g+=r){let p=ph(ph(f,1,g,Ag),1,g+r,Rg);if(p.length<3)continue;let x=i.count;if(p.forEach(y=>i.v(y[0],s.h(y[0],y[1])+e,y[1],0,1,0,n)),p.length===4&&p.every(y=>(y[0]===u||y[0]===u+r)&&(y[1]===g||y[1]===g+r))){let y=p.map((v,M)=>[M,(v[0]>u?1:0)+(v[1]>g?2:0)]).sort((v,M)=>v[1]-M[1]).map(v=>x+v[0]);i.tri(y[0],y[2],y[1]),i.tri(y[1],y[2],y[3]);continue}Ei.triangulateShape(p.map(y=>new Ot(y[0],y[1])),[]).forEach(([y,v,M])=>{let S=p[y],b=p[v],w=p[M];(b[0]-S[0])*(w[1]-S[1])-(b[1]-S[1])*(w[0]-S[0])>0?i.tri(x+y,x+M,x+v):i.tri(x+y,x+v,x+M)})}}}function Di(i,t,e,n,s,r,o=0,a=0){let c=o,l=!0;for(let h=1;h<t.length;h++){let d=t[h-1],u=t[h],f=Math.hypot(u[0]-d[0],u[1]-d[1]);if(f<.01)continue;let m=(u[0]-d[0])/f,_=(u[1]-d[1])/f,g=(x,y)=>{let v=Math.max(1,Math.ceil((y-x)/5)),M=i.count;for(let S=0;S<=v;S++){let b=x+(y-x)*S/v;for(let w of[-1,1]){let R=d[0]+m*b-_*e/2*w,A=d[1]+_*b+m*e/2*w;i.v(R,r.h(R,A)+n,A,0,1,0,s)}if(S){let w=M+S*2;i.tri(w-2,w-1,w),i.tri(w-1,w+1,w)}}};if(!o){g(-e/2,f+e/2);continue}let p=0;for(;p<f;){let x=Math.min(f,p+c);l&&g(p,x),c-=x-p,p=x,c<=.001&&(l=!l,c=l?o:a)}}}function hn(i,t,e,n,s){let r=new F(...t),o=new F(...e),a=o.clone().sub(r).normalize(),c=(Math.abs(a.y)>.9?new F(1,0,0):new F(0,1,0)).cross(a).normalize(),l=a.clone().cross(c),h=i.count;for(let d=0;d<4;d++){let u=d*1.5708+.785,f=c.clone().multiplyScalar(Math.cos(u)).addScaledVector(l,Math.sin(u));for(let m of[r,o])i.v(m.x+f.x*n,m.y+f.y*n,m.z+f.z*n,f.x,f.y,f.z,s)}for(let d=0;d<4;d++){let u=h+d*2,f=h+(d+1)%4*2;i.tri(u,u+1,f+1),i.tri(u,f+1,f)}}var cn=(i,t,e,n)=>{let s=t.map(r=>i.v(...r,...e,n));i.tri(s[0],s[1],s[2]),i.tri(s[0],s[2],s[3])};function mh(i,t,e,n,s,r,o,a,c,l){let h=(d,u,f)=>[t-r*d*o/2+s*f*c/2,e+u*a/2,n+s*d*o/2+r*f*c/2];cn(i,[h(-1,-1,1),h(1,-1,1),h(1,1,1),h(-1,1,1)],[s,0,r],l),cn(i,[h(-1,-1,-1),h(1,-1,-1),h(1,1,-1),h(-1,1,-1)],[-s,0,-r],l);for(let d of[-1,1])cn(i,[h(d,-1,-1),h(d,-1,1),h(d,1,1),h(d,1,-1)],[-r*d,0,s*d],l);cn(i,[h(-1,1,-1),h(1,1,-1),h(1,1,1),h(-1,1,1)],[0,1,0],l),cn(i,[h(-1,-1,-1),h(1,-1,-1),h(1,-1,1),h(-1,-1,1)],[0,-1,0],l)}var Ye=Object.fromEntries(Object.entries({turf:"#2f6e40",grass:"#47793a",worn:"#8b8f58",dirt:"#97603f",clay:"#8f847a",sand:"#e2d2a4",asphalt:"#85898b",track:"#944033","court red":"#853628","court green":"#5a8a72","court blue":"#3c5e88",navy:"#1b2c4d",white:"#f6f6f0",lane:"#e9cfc6",faint:"#c5dcc4",yellow:"#ffe36b",green:"#3a6b50",net:"#dfe3e2",steel:"#dfe3e4",rise:"#aab2b5",pole:"#8f989b",lamp:"#f7f4e2",gold:"#e8c33c"}).map(([i,t])=>[i,Zt(t)]));function Cg(i,t){let e=new be,n=new be,s=r=>{let o=[];for(let a=0;a<r.length;a+=2)o.push([r[a]/10,r[a+1]/10]);return o};i.areas.forEach(([r,o,a])=>or(e,s(a),.1+o*.03,Ye[r],t)),i.lines.forEach(([r,o,a])=>Di(e,s(a),o/100,.3,Ye[r],t));for(let[r,o,a]of i.goals.map(c=>[c[0],c.slice(1,-1),c[c.length-1]/100])){let c=s(o.flat()),[l,h,d]=c,u=t.h(l[0],l[1]),f=[(l[0]+h[0])/2,(l[1]+h[1])/2];if(r==="soccer"){let m=d[0]-f[0],_=d[1]-f[1],g=p=>[p[0],p[1]];for(let p of[l,h])hn(n,[...g(p).slice(0,1),u,p[1]],[p[0],u+a,p[1]],.09,Ye.white),hn(n,[p[0],u+a,p[1]],[p[0]+m,u+.1,p[1]+_],.05,Ye.white);hn(n,[l[0],u+a,l[1]],[h[0],u+a,h[1]],.09,Ye.white),hn(n,[l[0]+m,u+.1,l[1]+_],[h[0]+m,u+.1,h[1]+_],.05,Ye.white)}if(r==="football"){hn(n,[f[0],u,f[1]],[f[0],u+3.05,f[1]],.12,Ye.gold),hn(n,[l[0],u+3.05,l[1]],[h[0],u+3.05,h[1]],.09,Ye.gold);for(let m of[l,h])hn(n,[m[0],u+3.05,m[1]],[m[0],u+a,m[1]],.07,Ye.gold)}if(r==="hoop"){let m=h[0]-l[0],_=h[1]-l[1],g=Math.hypot(m,_),p=-_/g*.9,x=m/g*.9,y=[l[0]+m*.75,l[1]+_*.75];hn(n,[l[0],u,l[1]],[l[0],u+3.2,l[1]],.08,Ye.pole),hn(n,[l[0],u+3.2,l[1]],[y[0],u+3.3,y[1]],.06,Ye.pole);for(let v of[1,-1])cn(n,[[y[0]-p*v,u+2.9,y[1]-x*v],[y[0]+p*v,u+2.9,y[1]+x*v],[y[0]+p*v,u+3.95,y[1]+x*v],[y[0]-p*v,u+3.95,y[1]-x*v]],[m/g*v,0,_/g*v],Ye.white)}}for(let[r,o,a,c]of i.stands){let[l,h,d,u]=s(r),f=(y,v)=>{let M=l[0]+(u[0]-l[0])*y,S=l[1]+(u[1]-l[1])*y,b=h[0]+(d[0]-h[0])*y,w=h[1]+(d[1]-h[1])*y;return[M+(b-M)*v,S+(w-S)*v]},m=[l[0]-u[0],l[1]-u[1]],_=Math.hypot(...m),g=[m[0]/_,0,m[1]/_],p=Math.min(t.h(...l),t.h(...h),t.h(...u),t.h(...d))-.5,x=y=>o/100+(a-o)/100*y/(c-1);for(let y=0;y<c;y++){let v=y/c,M=(y+1)/c,S=x(y),b=y?x(y-1):p,w=f(v,0),R=f(v,1),A=f(M,0),N=f(M,1);cn(n,[[w[0],S,w[1]],[R[0],S,R[1]],[N[0],S,N[1]],[A[0],S,A[1]]],[0,1,0],Ye.steel),cn(n,[[w[0],b,w[1]],[R[0],b,R[1]],[R[0],S,R[1]],[w[0],S,w[1]]],g,Ye.rise);for(let[D,V]of[[w,A],[R,N]])cn(n,[[D[0],p,D[1]],[V[0],p,V[1]],[V[0],S,V[1]],[D[0],S,D[1]]],[g[2],0,-g[0]],Ye.rise)}cn(n,[[u[0],p,u[1]],[d[0],p,d[1]],[d[0],x(c-1)+1,d[1]],[u[0],x(c-1)+1,u[1]]],[-g[0],0,-g[2]],Ye.rise)}for(let[r,o]of i.fences)for(let a=3;a<o.length;a+=3){let[c,l,h,d,u,f]=o.slice(a-3,a+3).map(p=>p/10),m=Math.hypot(d-c,u-l)||1,_=t.h(c,l)-.3,g=t.h(d,u)-.3;cn(n,[[c,_,l],[d,g,u],[d,g+.3+f,u],[c,_+.3+h,l]],[(u-l)/m,0,-(d-c)/m],Ye[r])}for(let[r,o,a,c]of i.posts.map(l=>[l[0]/10,l[1]/10,l[2]/10,l[3]*Math.PI/180])){let l=t.h(r,o),h=Math.cos(c),d=Math.sin(c);hn(n,[r,l,o],[r,l+a,o],.28,Ye.pole);for(let u of[0,1,2]){let m=l+a-1.7*u,_=m-1.3,g=(p,x)=>[r+h*.5-d*2.6*p,x,o+d*.5+h*2.6*p];cn(n,[g(-1,_),g(1,_),g(1,m),g(-1,m)],[h,.2,d],Ye.lamp),cn(n,[g(-1,_),g(1,_),g(1,m),g(-1,m)],[-h,0,-d],Ye.pole)}}if(i.seats){let r=i.seats,o=new Map,a=(l,h)=>l*1e3+h,c=l=>(l/=255,l<=.04045?l/12.92:((l+.055)/1.055)**2.4);for(let[l,h,d,u]of r.rows){let f=Jr(d),m=Jr(u);for(let _=0;_<f.length;_++)o.set(a(l,h+_),[r.base+f[_]/12,[c(m[_*3]),c(m[_*3+1]),c(m[_*3+2])]])}o.forEach(([l,h],d)=>{let u=Math.floor(d/1e3),f=d%1e3,m=r.x+f,_=r.z+u,g=(M,S)=>{let b=0,w=0;for(let R of[M-1,M])for(let A of[S-1,S]){let N=o.get(a(R,A));N&&Math.abs(N[0]-l)<.9&&(b+=N[0],w++)}return w?b/w:l},p=[[m,g(u,f),_],[m,g(u+1,f),_+1],[m+1,g(u+1,f+1),_+1],[m+1,g(u,f+1),_]],x=new F(p[1][0]-p[0][0],p[1][1]-p[0][1],p[1][2]-p[0][2]),y=new F(p[3][0]-p[0][0],p[3][1]-p[0][1],p[3][2]-p[0][2]),v=x.cross(y).normalize();cn(n,p,[v.x,v.y,v.z],h);for(let[M,S,b,w,R]of[[0,1,3,2,[1,0,0]],[0,-1,0,1,[-1,0,0]],[1,0,1,2,[0,0,1]],[-1,0,0,3,[0,0,-1]]]){let A=o.get(a(u+M,f+S));if(A&&A[0]>l-.9)continue;let N=A?A[0]:t.h(m+.5+S,_+.5+M)-.3;N<l-.05&&cn(n,[[p[b][0],N,p[b][2]],[p[w][0],N,p[w][2]],p[w],p[b]],R,Ye.rise)}})}return{flat:e.build(),up:n.build()}}var Oe=Object.fromEntries(Object.entries({road:"#777c7e",cobble:"#85796d",brick:"#7c5143",concrete:"#bdb9ae",tar:"#8f9293",curb:"#aaa9a3",white:"#eceae2",yellow:"#dfb33a",green:"#4f9a68",pole:"#59636a",dark:"#1d2427",post:"#8d9498",sign:"#d5dd2a",amber:"#8a5a14",back:"#9aa1a4"}).map(([i,t])=>[i,Zt(t)])),_S=[Oe.brick,Oe.concrete,Oe.tar,Oe.cobble],xS=.36,Ud=.5,Qr=.42,Pg=new Pt("#ff3b2f"),Od=new Pt("#ffb020"),yS=new Pt("#2fe08a"),to=new Pt("#2a2f31"),vS=new Pt("#f4f7f2"),Ig=new Pt("#ff7a1f"),ba=i=>{let t=[];for(let e=0;e<i.length;e+=2)t.push([i[e]/10,i[e+1]/10]);return t},Kn=i=>i*Math.PI/180,Ma=[[[-.1,-1.5],[.1,-1.5],[.1,.6],[-.1,.6]],[[-.4,.6],[.4,.6],[0,1.6]]],Is=i=>[[[-.1,-1.5],[.1,-1.5],[.1,.55],[-.1,.55]],[[.1*-i,.35],[.75*i,.35],[.75*i,.55],[.1*-i,.55]],[[.75*i,0],[.75*i,.9],[1.5*i,.45]]],Lg=[[[-.5,-.9],[-.1,-.9],[-.1,-.5],[-.5,-.5]],[[.1,.1],[.5,.1],[.5,.5],[.1,.5]],[[-.35,-.6],[-.2,-.7],[.35,.25],[.2,.35]]],bS=[[[-.5,.9],[0,1.4],[0,1.65],[-.5,1.15]],[[.5,.9],[0,1.4],[0,1.65],[.5,1.15]]],MS=[Is(-1),Ma,Is(1),[...Ma,...Is(-1)],[...Ma,...Is(1)],[...Is(-1),...Is(1)],[...Ma,...Is(-1),...Is(1)],Lg,[...Lg,...bS],Ma];function Dg(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new qs(n);return s.colorSpace=xn,s.anisotropy=8,s}var Ng=(i,t,e)=>{i.beginPath();for(let n=0;n<8;n++)i.lineTo(e/2+Math.cos(Kn(22.5+n*45))*t,e/2+Math.sin(Kn(22.5+n*45))*t);i.closePath(),i.fill()};function Ug(i,t,e){let n=new be,s=new be,r=new be,o=new be,a=e?18:9,c=new Qe,l=L=>new re({vertexColors:!0,roughness:.93,...L});i.road.forEach(([L,$])=>or(n,ba($),xS,L?Oe.cobble:Oe.road,t,a));let h=(L,$)=>{let rt=ba(L);or(s,rt,Ud,$,t,a);let J=0;rt.forEach((ct,Mt)=>{let mt=rt[(Mt+1)%rt.length];J+=ct[0]*mt[1]-mt[0]*ct[1]}),rt.forEach((ct,Mt)=>{let mt=rt[(Mt+1)%rt.length];J<0&&([ct,mt]=[mt,ct]);let Bt=Math.hypot(mt[0]-ct[0],mt[1]-ct[1]);if(Bt<.2)return;let Lt=t.h(...ct),_t=t.h(...mt);cn(s,[[ct[0],Lt+.2,ct[1]],[mt[0],_t+.2,mt[1]],[mt[0],_t+Ud,mt[1]],[ct[0],Lt+Ud,ct[1]]],[(mt[1]-ct[1])/Bt,0,-(mt[0]-ct[0])/Bt],Oe.curb)})};i.walk.forEach(([L,$])=>h($,_S[L])),i.median.forEach(L=>h(L,Oe.concrete));for(let[L,$,rt]of i.lines){let J=ba(rt),ct=$/100;if(L===2)for(let Mt of[-.12,.12])Di(r,J.map((mt,Bt)=>{let Lt=J[Math.max(0,Bt-1)],_t=J[Math.min(J.length-1,Bt+1)],Ft=Math.hypot(_t[0]-Lt[0],_t[1]-Lt[1])||1;return[mt[0]-(_t[1]-Lt[1])/Ft*Mt,mt[1]+(_t[0]-Lt[0])/Ft*Mt]}),ct,Qr,Oe.yellow,t);else Di(r,J,ct,Qr,L===3||L===4?Oe.yellow:L===5?Oe.green:Oe.white,t,L===1||L===4?3:L===5?1.2:0,L===1||L===4?6:L===5?1.2:0)}for(let L of i.cross){let $=ba(L),rt=.5;for(let J=1;J<$.length;J++){let ct=$[J-1],Mt=$[J],mt=Math.hypot(Mt[0]-ct[0],Mt[1]-ct[1]),Bt=(Mt[0]-ct[0])/mt,Lt=(Mt[1]-ct[1])/mt;for(;rt<mt-.2;rt+=1.2){let _t=ct[0]+Bt*rt,Ft=ct[1]+Lt*rt;Di(r,[[_t-Lt*1.2,Ft+Bt*1.2],[_t+Lt*1.2,Ft-Bt*1.2]],.6,Qr,Oe.white,t)}rt-=mt}}i.bars.forEach(L=>Di(r,ba(L),.5,Qr,Oe.white,t));for(let[L,$,rt,J]of i.arrows){let ct=$/10,Mt=rt/10,mt=Math.sin(Kn(J)),Bt=Math.cos(Kn(J)),Lt=t.h(ct,Mt)+Qr+.01;for(let _t of MS[L]){let Ft=r.count;_t.forEach(([qt,pe])=>{let ue=ct+qt*Bt+pe*mt,jt=Mt+qt*mt-pe*Bt;r.v(ue,t.h(ue,jt)+Qr+.01,jt,0,1,0,Oe.white)});let ge=(_t[1][0]-_t[0][0])*(_t[2][1]-_t[0][1])-(_t[1][1]-_t[0][1])*(_t[2][0]-_t[0][0])>0;for(let qt=2;qt<_t.length;qt++)ge?r.tri(Ft,Ft+qt-1,Ft+qt):r.tri(Ft,Ft+qt,Ft+qt-1)}}let d=(L,$,rt)=>{let J=new oe(L.build(),$);return J.receiveShadow=!0,J.castShadow=!!rt,J.matrixAutoUpdate=!1,c.add(J),J},u=d(n,l()),f=d(s,l()),m=d(r,l({polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4})),_=new Map,g=new Set,p=[],x=L=>t.h(L[0],L[1])+.4;for(let[L,$,rt,J,ct,Mt,mt,Bt]of i.heads){let Lt=[L/10,$/10],_t=[Mt/10,mt/10],Ft=x(_t)+(Bt?5.4:3.5);if(p.push({p:Lt,turn:Kn(rt),arc:J,node:ct,y:Ft}),Bt){let ge=Math.round(Math.atan2(Lt[1]-_t[1],Lt[0]-_t[0])*4),qt=`${Mt},${mt},${ge}`,pe=Math.hypot(Lt[0]-_t[0],Lt[1]-_t[1]);g.add(`${Mt},${mt}`),_.get(qt)?.l>pe||_.set(qt,{p:Lt,q:_t,l:pe,arm:Bt})}}for(let[L,$]of i.poles){let rt=[L/10,$/10],J=x(rt),ct=g.has(`${L},${$}`);hn(o,[rt[0],J-.3,rt[1]],[rt[0],J+(ct?6.6:4),rt[1]],ct?.15:.09,Oe.pole)}_.forEach(({p:L,q:$,arm:rt})=>{let J=x($)+6.15;hn(o,[$[0],J-(rt===1?.35:0),$[1]],[L[0],J,L[1]],rt===1?.09:.03,Oe.pole)});for(let L of p)mh(o,L.p[0],L.y+.05,L.p[1],Math.cos(L.turn),Math.sin(L.turn),.5,1.35,.28,Oe.dark);let y=i.peds.map(([L,$,rt,J])=>({p:[L/10,$/10],turn:Kn(rt),node:J,y:x([L/10,$/10])+2.5}));for(let L of y)mh(o,L.p[0],L.y,L.p[1],Math.cos(L.turn),Math.sin(L.turn),.42,.42,.24,Oe.dark);let v=[],M=new Set;for(let[L,$,rt,J,ct,Mt,mt,Bt,Lt]of i.flash){let _t=[$/10,rt/10],Ft=Math.cos(Kn(J)),ge=Math.sin(Kn(J)),qt=[[Mt,mt],[Bt,Lt]].filter(jt=>jt[0]!==void 0).map(jt=>[jt[0]/10,jt[1]/10]),pe=x(qt[0]||_t),ue=qt.length?5.2:L===2?4.8:L===1?3.5:2;qt.length||hn(o,[_t[0],pe-.3,_t[1]],[_t[0],pe+(L===2?5:3.3),_t[1]],.05,Oe.post);for(let jt of qt){let H=jt.join(),Pe=x(jt);M.has(H)||(M.add(H),hn(o,[jt[0],Pe-.3,jt[1]],[jt[0],Pe+6.4,jt[1]],.12,Oe.pole)),hn(o,[jt[0],Pe+6.1,jt[1]],[_t[0],pe+ue+.55,_t[1]],qt.length>1?.025:.07,Oe.pole)}if(qt.length&&hn(o,[_t[0],pe+ue,_t[1]],[_t[0],pe+ue+.57,_t[1]],.025,Oe.pole),L<2){let jt=qt.length?ue-.95:2.75,H=(Pe,me)=>[_t[0]+Ft*.08-ge*Pe,pe+jt+me,_t[1]+ge*.08+Ft*Pe];cn(o,[H(0,-.6),H(.6,0),H(0,.6),H(-.6,0)],[Ft,0,ge],Oe.sign)}mh(o,_t[0]+Ft*.1,pe+ue,_t[1]+ge*.1,Ft,ge,L===0?.7:.42,L===0?.16:.42,.16,Oe.dark),v.push({k:L,red:ct,p:[_t[0]+Ft*.2,_t[1]+ge*.2],y:pe+ue,turn:Kn(J)})}for(let[L,$]of i.stops){let rt=[L/10,$/10],J=x(rt);hn(o,[rt[0],J-.3,rt[1]],[rt[0],J+2.35,rt[1]],.04,Oe.post)}let S=d(o,l({roughness:.6,side:2}),!0),b=new te,w=new Le,R=new F,A=new F(1,1,1),N=new F(0,1,0),D=(L,$,rt,J)=>{let ct=new Tn(L,$,rt.length);return rt.forEach((Mt,mt)=>{let[Bt,Lt,_t,Ft]=J(Mt);w.setFromAxisAngle(N,Math.PI/2-Ft),ct.setMatrixAt(mt,b.compose(R.set(Bt,Lt,_t),w,A))}),ct.frustumCulled=!1,c.add(ct),ct},V=new ei({toneMapped:!1}),I=new Yi(.19,12),q=p.flatMap(L=>[0,1,2].map($=>({h:L,k:$}))),tt=D(I,V,q,({h:L,k:$})=>[L.p[0]+Math.cos(L.turn)*.16,L.y+.45-$*.4,L.p[1]+Math.sin(L.turn)*.16,L.turn]),C=D(new bs(.3,.3),V,y,L=>[L.p[0]+Math.cos(L.turn)*.13,L.y,L.p[1]+Math.sin(L.turn)*.13,L.turn]),X=D(new Yi(.15,12),V,v,L=>[L.p[0],L.y,L.p[1],L.turn]);q.forEach((L,$)=>tt.setColorAt($,to)),y.forEach((L,$)=>C.setColorAt($,Ig)),v.forEach((L,$)=>X.setColorAt($,to));let G=Dg(256,256,(L,$)=>{L.fillStyle="#fff",Ng(L,128,$),L.fillStyle="#b3171d",Ng(L,117,$),L.fillStyle="#fff",L.font='700 84px "Highway Gothic", Overpass, Arial, sans-serif',L.textAlign="center",L.textBaseline="middle",L.fillText("STOP",$/2,$/2+6)}),j=L=>[L[0]/10+Math.cos(Kn(L[2]))*.07,x([L[0]/10,L[1]/10])+2.55,L[1]/10+Math.sin(Kn(L[2]))*.07,Kn(L[2])],Q=new Yi(.52,8,Kn(22.5));D(Q,new re({map:G,roughness:.6}),i.stops,j),D(Q.clone().rotateY(Math.PI).translate(0,0,-.14),new re({color:"#9aa1a4",roughness:.5}),i.stops,j),["","4-WAY","ALL WAY","3-WAY"].forEach((L,$)=>{let rt=i.stops.filter(J=>J[3]===$);!$||!rt.length||D(new bs(.78,.3),new re({map:Dg(256,98,(J,ct,Mt)=>{J.fillStyle="#fff",J.fillRect(0,0,ct,Mt),J.fillStyle="#b3171d",J.fillRect(6,6,ct-12,Mt-12),J.fillStyle="#fff",J.font='700 58px "Highway Gothic", Overpass, Arial, sans-serif',J.textAlign="center",J.textBaseline="middle",J.fillText(L,ct/2,Mt/2+4)}),roughness:.6}),rt,J=>{let ct=j(J);return ct[1]-=.72,ct})});let U=f.material,ut=l({vertexColors:!1,color:"#d6d2c7",polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:4}),B=ut.clone(),it=(L,$)=>{L.position.y=$,L.updateMatrix()},W,nt=0;return B.color.set("#c9ccca"),{group:c,roads:u,marks:m,sidewalks:f,heads:p,show(L,$){let rt=/traffic|parking/.test($);u.material!==B&&(W=u.material),u.material=rt?B:W,it(u,rt?-.16:0),it(f,rt?-.26:0),m.visible=!rt&&L<2400,f.material=$==="model"?U:ut;let J=L<1500&&!/zoning|heights|use|value/.test($);c.children.forEach(ct=>{ct!==u&&ct!==m&&ct!==f&&(ct.visible=J)})},night(L){for(let[$,rt,J]of[[U,"#b98552",.09],[m.material,"#ffd9a0",.22]])$.emissive.set(rt),$.emissiveIntensity=L*J},update(L){if(!L.g||nt++%10)return;let $=L.clock;p.forEach((rt,J)=>{let ct=L.arcOf?.get(rt.arc),Mt=ct===void 0?0:L.signal(ct,rt.node);for(let mt of[0,1,2])tt.setColorAt(J*3+mt,mt===0&&Mt===0?Pg:mt===1&&Mt===1?Od:mt===2&&Mt===2?yS:to)}),y.forEach((rt,J)=>C.setColorAt(J,L.crossing(rt.node,rt.turn)?vS:Ig)),v.forEach((rt,J)=>X.setColorAt(J,rt.k===2?$%1.4<.7?rt.red?Pg:Od:to:rt.k===0&&($+J*37)%90<12&&$%.5<.25?Od:to)),tt.instanceColor.needsUpdate=C.instanceColor.needsUpdate=X.instanceColor.needsUpdate=!0}}}var Ze=(i,t,e,n)=>({name:i,color:t,soft:e,test:n}),Og=[Ze("Homes, lower density (RN-1 to RN-3)","#f0d66b","#f7eab0",/^RN-[123]/),Ze("Homes, medium density (RN-4)","#e3ae45","#f1d9a0",/^RN-4/),Ze("Homes, higher density (RN-5, RN-6)","#b97a35","#dfc09c",/^RN-[56]/),Ze("Neighborhood business (B-1, B-2)","#ef9a86","#f7cfc5",/^B-[12]/),Ze("Downtown business (B-3)","#c9352f","#e9aaa6",/^B-3/),Ze("Mixed-use business (B-5, B-6)","#9b3f55","#d5adb8",/^B-[56]/),Ze("India Street code (IS-FBC)","#d8709c","#efc6d7",/^IS/),Ze("Transit-oriented (TOD)","#ef7b3c","#f8cdb2",/^TOD/),Ze("Waterfront (WCZ, WPDZ, EWPZ)","#3f86b0","#b4d2e2",/^(WCZ|WPDZ|EWPZ)/),Ze("Industrial (I)","#8a72ad","#cfc4de",/^I-/),Ze("Open space (OS)","#6fa05a","#c3d9b8",/^OS/),Ze("Site-specific agreement (C)","#8d9a9c","#d0d6d7",/^C\d/),Ze("Other","#b5b8b4","#dcdedb",/.*/)],Fg=[Ze("Houses, 1 to 4 homes","#f0d66b","#f7eab0",/^(SINGLE|TWO|THREE|FOUR) FAMILY/),Ze("Apartments and condos","#cf8f3c","#ecd2a8",/FAMILY|^CONDO|ROOMING|APARTMENT|MULTI-USE RES/),Ze("Shops, offices, hotels","#c9453c","#ebb3ae",/RETAIL|OFFICE|COMMERCIAL|HOTEL|BED &|PRIVATE CLUB/),Ze("Industry and storage","#8a72ad","#cfc4de",/WAREHOUSE|MANUF|WHOLESALE|INDUSTRIAL|TRANSPORT|COMMUNICATION|AUXILIARY/),Ze("Public, school, church, nonprofit","#3f86b0","#b4d2e2",/GOVERN|LITERARY|RELIG|BENEV|EXEMPT/),Ze("Parking lots","#5d676a","#b6bcbd",/PARKING/),Ze("Vacant or land bank","#9db487","#d8e1cd",/VACANT|LAND BANK/),Ze("Not recorded","#b5b8b4","#dcdedb",/.*/)],kg=(i,t={})=>e=>t[e]??=i.find(n=>n.test.test(e||"")),gh=kg(Og),Sa=kg(Fg),Fd={zones:Og,uses:Fg},kd={weekday:[.8,.5,.4,.4,.7,1.7,3.9,6.4,7.1,5.8,5.3,5.7,6.2,6.2,6.6,7.5,8.5,9,7.2,5.4,4.2,3.4,2.4,1.5],weekend:[1.4,1,.8,.5,.5,.8,1.6,2.7,4,5.2,6,6.6,7,6.9,6.7,6.6,6.4,6.1,5.6,4.8,4,3.4,2.7,2]};var dt=i=>document.querySelector(i),$t=i=>String(i??"").replace(/[&<>"']/g,t=>"&#"+t.charCodeAt(0)+";"),Ne=i=>Math.round(i).toLocaleString("en-US"),Bd=i=>"$"+Ne(i),sn=matchMedia("(max-width: 760px)").matches,Vd=matchMedia("(prefers-reduced-motion: reduce)").matches,oo=/shot/.test(location.hash),k={hour:16.4,play:!1,weekend:!1,season:"fall",mode:"model",sel:null,changes:new Map,labels:[],view:"after",live:!Vd},Kt={k:1},ss,Se,It,_h,eo,ar,Me;var Bg,en,qe,Ae,Pa,In,qg,Jn,Ke,Ce,Bn,Be,Pn,Ra,Ls,Ta,Aa,zg,lr,Wd,Ca,Ns=!0,Ds=!0,Yg,Zg,Kg,nn={night:{value:0},snow:{value:0},plan:{value:0},time:{value:0}};async function no(i,t){let e=await fetch(i);if(!e.ok)throw new Error(i+" "+e.status);if(!e.body)return e.json();let n=e.body.getReader(),s=[];for(;;){let{done:r,value:o}=await n.read();if(r)break;s.push(o),no.got=(no.got||0)+o.length,dt("#bar").style.width=Math.min(92,no.got/27e3)+"%",dt("#loadn").textContent=(no.got/1e6).toFixed(1)+" MB of map data"}return JSON.parse(await new Blob(s).text())}var zd=()=>new Promise(i=>setTimeout(i));async function SS(){let i,t;if([ss,Se,It,i,_h,eo,t]=await Promise.all(["city","parcels","net","roofs","fields","streets","bridges"].map(c=>no(`data/${c}.json`))),qm(It,pa(It)),i.buildings!==ss.buildings.length)throw new Error("roofs.json does not match city.json. Run scripts/roofs.py again.");dt("#loadn").textContent="Raising 4,592 buildings",await zd(),Me=Jm(ss,_h.terrain),Bg=Qm(ss,Me),wS(),Ta=jm(ss,Se,Me,sn?2048:4096),Ta.draw(),Bn.initTexture?.(Ta.tex);let e=new re({map:Ta.tex,alphaTest:.5,roughness:.95,polygonOffset:!0,polygonOffsetFactor:.6,polygonOffsetUnits:2});io(e,0),Ni(new oe(Me.geo,e),0,1),Ni(new oe(ng(ss,Me),new re({vertexColors:!0,roughness:.9,side:2})),0,1),en=tg(ss,Se,Me,i.roofs),zg=ES(),en.mesh=Ni(new oe(en.geo,zg),1,1),await zd(),qe=eg(It,Me,Bg,eo.covered,t),lr=new re({vertexColors:!0,roughness:.92});let n=new re({vertexColors:!0,roughness:.95});io(n,.7),Object.assign(n,{polygonOffset:!0,polygonOffsetFactor:.35,polygonOffsetUnits:1}),qe.walkMesh=Ni(new oe(qe.walk,n),0,1),qe.mesh=Ni(new oe(qe.road,lr),0,1),qe.markMesh=Ni(new oe(qe.mark,new re({vertexColors:!0,roughness:.8})),0,1),Ni(new oe(qe.deck,new re({vertexColors:!0,side:2})),1,1),Ni(new oe(ig(ss,Me),new re({vertexColors:!0,side:2})),0,1);let s=Cg(_h,Me),r=new re({vertexColors:!0,roughness:.95});io(r,.5),Object.assign(r,{polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),Ni(new oe(s.flat,r),0,1),Ni(new oe(s.up,new re({vertexColors:!0,roughness:.8,side:2})),1,1),ar=Ug(eo,{...Me,h:(c,l)=>qe.lift(c,l)??Me.h(c,l)},sn),ar.roads.material=lr,io(ar.sidewalks.material,.7),Ke.add(ar.group),TS(),Ca={g:new Qe},Ke.add(Ca.g),DS();let o=Jr(It.od),a=It.zones.length;Jn=new Float64Array(a*a);for(let c=0;c<a*a;c++)Jn[c]=(o[c*2]|o[c*2+1]<<8)/20;dt("#loadn").textContent="Working out where traffic goes",await zd(),Ae=new is(Ke,It,sn?700:1800),Ae.rules(eo),Ae.night=nn.night,Ae.mesh.material=Ae.material(),In=await RS(new Map),qg=In,Xd(In),Pa=new fh(Ke,Me),no("data/transit.json").then(c=>Ae.useTimetable(c)).then(()=>Pa.plan(It,Ae)).catch(c=>console.warn("buses or walkers did not load",c)),BS(),vi(k.hour),lo(k.season),Us("model"),Qg(!0),dt("#bar").style.width="100%",document.body.classList.add("ready"),requestAnimationFrame(o0),!Vd&&!oo&&AS()}var Ni=(i,t,e)=>(i.castShadow=!!t,i.receiveShadow=!!e,i.matrixAutoUpdate=!1,Ke.add(i),i);function wS(){Bn=new Gc({canvas:dt("#c"),antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:oo}),Bn.setPixelRatio(Math.min(devicePixelRatio,sn?1.6:2)),Bn.shadowMap.enabled=!0,Bn.shadowMap.type=Js,Bn.shadowMap.autoUpdate=!1,Bn.toneMapping=na,Ke=new Oo,Ke.fog=new Uo("#cfd9dc",3500,11e3),Ce=new Nn(32,1,4,16e3),Be=new Yc(Ce,dt("#c")),Object.assign(Be,{enableDamping:!0,dampingFactor:.09,maxPolarAngle:1.46,minDistance:70,maxDistance:7200,screenSpacePanning:!1,zoomToCursor:!0,zoomSpeed:1.3}),Be.addEventListener("change",()=>{Ns=Ds=!0}),Be.addEventListener("start",()=>{Cn=null}),Ra=new Jo("#dfeaf0","#8c866f",1.3),Pn=new ta("#fff",3),Pn.castShadow=!0,Pn.shadow.mapSize.set(sn?2048:4096,sn?2048:4096),Pn.shadow.bias=-4e-4,Pn.shadow.normalBias=.6,Ke.add(Ra,Pn,Pn.target),Ls=new oe(new Zs(13e3,24,14),new ni({side:1,depthWrite:!1,fog:!1,uniforms:{a:{value:new Pt},b:{value:new Pt},s:{value:new F},g:{value:new Pt}},vertexShader:"varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform vec3 a,b,s,g;void main(){vec3 n=normalize(d);float h=clamp(n.y*2.2,0.,1.);vec3 c=mix(a,b,pow(h,.6));c+=g*pow(max(dot(n,s),0.),18.)*.55;gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})),Ls.renderOrder=-1,Ke.add(Ls);let i=new re({color:"#3f7f90",roughness:.28,metalness:.05,polygonOffset:!0,polygonOffsetFactor:3,polygonOffsetUnits:12});i.onBeforeCompile=t=>{t.uniforms.uT=nn.time,t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=(modelMatrix*vec4(position,1.)).xyz;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;uniform float uT;
float wv(vec2 p){return sin(p.x*.061+uT*.5)*.5+sin(p.y*.083-uT*.42+p.x*.03)*.5+sin((p.x+p.y)*.21+uT*.9)*.28+sin((p.x*.7-p.y)*.37-uT*1.1)*.2;}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
float fd=length(vViewPosition);float am=.07/(1.+fd*.0016);vec2 e=vec2(.8,0.);float w0=wv(vW.xz);normal=normalize(normal+(viewMatrix*vec4((w0-wv(vW.xz+e.xy))*am,0.,(w0-wv(vW.xz+e.yx))*am,0.)).xyz);`)},Aa=new oe(new Yi(12500,48).rotateX(-Math.PI/2),i),Aa.position.y=.55,Aa.receiveShadow=!0,Ke.add(Aa),addEventListener("resize",Hd),Hd()}function Hd(){let i=innerWidth,t=innerHeight;Bn.setSize(i,t,!1),Ce.aspect=i/t,Ce.updateProjectionMatrix(),Ns=!0}function io(i,t){i.onBeforeCompile=e=>{e.uniforms.uS=nn.snow,e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform float uS;`).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.89,.92),uS*${(1-t).toFixed(2)}*.82);`)}}function ES(){let i=new re({vertexColors:!0,roughness:.86});return i.onBeforeCompile=t=>{Object.assign(t.uniforms,{uN:nn.night,uS:nn.snow,uP:nn.plan}),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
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
totalEmissiveRadiance+=gE;`)},i}function TS(){let i=ss.trees,t=i.length/4,e=[[],[]];for(let h=0;h<t;h++)e[i[h*4+2]===5?1:0].push(h);let n=(h,d,u)=>{let f=new vs(u*.7,u,d,5,1,!0).toNonIndexed();return f.translate(0,d/2,0),f},s=(h,d,u)=>{h=h.index?h.toNonIndexed():h;let f=[...h.attributes.position.array,...d.attributes.position.array],m=[...h.attributes.normal.array,...d.attributes.normal.array],_=h.attributes.position.count,g=d.attributes.position.count,p=[];for(let y=0;y<_;y++)p.push(1);for(let y=0;y<g;y++)p.push(0);let x=new tn;return x.setAttribute("position",new ee(f,3)),x.setAttribute("normal",new ee(m,3)),x.setAttribute("leaf",new ee(p,1)),x},r=()=>{let h=[],d=[],u=new F,f=new Le,m=new F(0,1,0);for(let g=0;g<9;g++){let p=g*2.4,x=.35+.55*(g%3)/3+.1,y=.34+.16*es(g+3),v=new Zi(.016,y,3,1,!0).toNonIndexed();v.translate(0,y/2,0),f.setFromUnitVectors(m,u.set(Math.cos(p)*Math.sin(x),Math.cos(x),Math.sin(p)*Math.sin(x))),v.applyQuaternion(f),v.translate(0,.3+.028*g,0),h.push(...v.attributes.position.array),d.push(...v.attributes.normal.array)}let _=new Zi(.026,.62,4,1,!0).toNonIndexed();return _.translate(0,.62,0),h.push(..._.attributes.position.array),d.push(..._.attributes.normal.array),{P:h,N:d}},o=new Yo(.5,1),a=o.attributes.position;for(let h=0;h<a.count;h++){let d=.86+.3*es(Math.round(a.getX(h)*50)+Math.round(a.getY(h)*50)*7+Math.round(a.getZ(h)*50)*13);a.setXYZ(h,a.getX(h)*d,a.getY(h)*d*.95+.62,a.getZ(h)*d)}o.computeVertexNormals();for(let h=0,d=o.attributes.normal;h<d.count;h++){let u=new F(a.getX(h),a.getY(h)-.55,a.getZ(h)).normalize().lerp(new F(d.getX(h),d.getY(h),d.getZ(h)),.45).normalize();d.setXYZ(h,u.x,u.y,u.z)}let c=new Zi(.3,.9,7).translate(0,.55,0),l=[s(o,n(0,.35,.035)),s(c,n(0,.2,.03))];{let h=l[0],d=r(),u=(m,_,g)=>h.setAttribute(m,new ee([...h.attributes[m].array,..._],g)),f=d.P.length/3;u("position",d.P,3),u("normal",d.N,3),u("leaf",new Array(f).fill(.25),1)}nn.leaf={value:1},Wd=e.map((h,d)=>{let u=new re({roughness:1});u.onBeforeCompile=p=>{p.uniforms.uL=nn.leaf,p.uniforms.uS=nn.snow,p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
attribute float leaf;varying float vF;varying vec3 vP;uniform float uL;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vF=leaf;vP=position;${d?"":"if((leaf>.5&&uL<.5)||(leaf>.1&&leaf<.5&&uL>.5))transformed=vec3(0.,.1,0.);"}`),p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
varying float vF;varying vec3 vP;uniform float uL,uS;`).replace("#include <color_fragment>",`#include <color_fragment>
if(vF<.5)diffuseColor.rgb=mix(vec3(.17,.13,.10),vec3(.42,.38,.35),uS*.4);else{ diffuseColor.rgb*=.72+.5*vP.y; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.85,.89,.92),uS*${d?".55":".25"}*step(.6,vP.y)); }`)};let f=new Tn(l[d],u,h.length),m=new te,_=new Le,g=new F(0,1,0);return h.forEach((p,x)=>{let y=i[p*4]/10,v=i[p*4+1]/10,M=i[p*4+3],S=es(p),b=(d?5:4)+M*.34+S*2.2,w=b*(d?1:.62+S*.22);m.compose(new F(y,Me.h(y,v)-.1,v),_.setFromAxisAngle(g,S*6.28),new F(w,b,w)),f.setMatrixAt(x,m)}),f.castShadow=!0,f.receiveShadow=!1,f.frustumCulled=!1,f.ids=h,Ke.add(f),f})}var Jg={winter:[15,"#cfd3cf","#c8ccc8"],spring:[110,"#8fae5a","#a6c06a"],summer:[196,"#4f7a3a","#5f8a42"],fall:[288,"#b8632c","#d39a35"]};function vi(i){k.hour=(i+24)%24;let t=Jg[k.season][0],e=.7622,n=-.4093*Math.cos(2*Math.PI*(t+10)/365),s=t>66&&t<305?1:0,r=(k.hour-s+.316-12)*Math.PI/12,o=Math.asin(Math.sin(e)*Math.sin(n)+Math.cos(e)*Math.cos(n)*Math.cos(r)),a=Math.atan2(Math.sin(r),Math.cos(r)*Math.sin(e)-Math.tan(n)*Math.cos(e)),c=new F(-Math.sin(a)*Math.cos(o),Math.sin(o),Math.cos(a)*Math.cos(o)),l=o*57.3,h=Qi.smoothstep(l,-5,9),d=Qi.smoothstep(l,-6,2)*(1-Qi.smoothstep(l,6,24)),u=(g,p,x)=>new Pt(g).lerp(new Pt(p),x);k.dir=c,l<-3&&(k.dir=new F(.45,.8,.35).normalize()),Pn.color=l<-3?new Pt("#8fb0e0"):u("#fff8ec","#ffa766",d),Pn.intensity=l<-3?.5:3.7*Qi.smoothstep(l,-3,12)+.25,Ra.intensity=.62+1.5*h,Ra.color=u("#31456b","#dbe8f0",h),Ra.groundColor=u("#1a2130","#a8a290",h);let f=u(u("#141f33","#c9d9df",h),"#f0b98c",d*.75),m=u(u("#070d1b","#6ea3c4",h),"#6b88ab",d*.5);Ls.material.uniforms.a.value=f,Ls.material.uniforms.b.value=m,Ls.material.uniforms.s.value=c,Ls.material.uniforms.g.value=u("#000","#ffc48a",Math.max(d,h*.3)),Ke.fog.color=f.clone(),Aa.material.color=u(u("#0c2030","#3f8a9e",h),"#7f989c",d*.3),nn.night.value=1-Qi.smoothstep(l,-5,7),lr&&(lr.emissive.set("#c98a4a"),lr.emissiveIntensity=nn.night.value*(k.mode==="traffic"?0:.13)),ar?.night(nn.night.value),Bn.toneMappingExposure=1.13+nn.night.value*.55,Ds=Ns=!0,Ae?.setHour(k.hour,k.weekend?"saturday":"weekday");let _=jg();Ae&&Math.abs(_-(k.lv??-1))>.02&&(k.lv=_,Ae.setLevel(_),k.mode==="traffic"&&La()),kS()}var yh=i=>{let t=kd[k.weekend?"weekend":"weekday"],e=Math.floor(i)%24,n=i-Math.floor(i);return t[e]*(1-n)+t[(e+1)%24]*n},jg=()=>yh(k.hour)/(.09*100);function lo(i){k.season=i,nn.snow.value=i==="winter"?1:0,nn.leaf.value=i==="winter"?0:1;let[,t,e]=Jg[i],n=new Pt(t),s=new Pt(e),r=new Pt,o=["#8f4a38","#a8713f","#b39549","#7a573d","#6f7d4a","#7f864f","#9a6040","#61734a"].map(a=>new Pt(a));Wd.forEach((a,c)=>{a.ids.forEach((l,h)=>{let d=es(l+5);c?r.set("#2f5238").lerp(new Pt("#466a45"),d):i==="fall"?r.copy(o[d*8|0]).multiplyScalar(.85+es(l)*.3):r.copy(n).lerp(s,d).multiplyScalar(.85+es(l)*.3),a.setColorAt(h,r)}),a.instanceColor.needsUpdate=!0}),document.querySelectorAll("[data-season]").forEach(a=>a.setAttribute("aria-pressed",a.dataset.season===i)),vi(k.hour)}var Cn=null,Ia={home:[[60,0,260],3350,.93,-.5],"Old Port":[[620,0,190],560,1,-.9],Downtown:[[120,0,10],720,1.02,-.35],"West End":[[-1020,0,690],720,.95,.35],"Munjoy Hill":[[1420,0,-900],820,.98,-.8],Bayside:[[250,0,-560],760,.95,2.5],Waterfront:[[330,0,620],640,1.12,-.2]};function ai([i,t,e,n],s){let r=new F(i[0],Me.h(i[0],i[2]),i[2]),o=new F().setFromSphericalCoords(t,e,n).add(r);if(s||Vd||oo){Be.target.copy(r),Ce.position.copy(o),Be.update(),Ns=Ds=!0;return}Cn={t:0,a:Be.target.clone(),b:r,p:Ce.position.clone(),q:o,dur:1.5}}var Qg=i=>ai(sn?[[60,0,200],5200,.8,-.5]:Ia.home,i);function AS(){let[i,t,e,n]=sn?[[60,0,200],5200,.8,-.5]:Ia.home;ai([i,t*1.5,e*.72,n-.5],!0),Cn=null,ai([i,t,e,n]),Ce.position.setFromSphericalCoords(t*1.5,e*.72,n-.5).add(Be.target),Cn={t:0,a:Be.target.clone(),b:Be.target.clone(),p:Ce.position.clone(),q:new F().setFromSphericalCoords(t,e,n).add(Be.target),dur:3}}async function RS(i,t){let e=pa(It,i),n=await Zc(e,It.zones,Jn,{iters:14,tick:t}),s=new Float64Array(It.edges.length),r=new Float64Array(It.edges.length),o=new Uint8Array(It.edges.length);for(let c=0;c<e.m;c++)s[e.edge[c]]+=n.v[c],r[e.edge[c]]+=e.cap[c],o[e.edge[c]]|=e.dir[c]>0?1:2;let a=0;return It.edges.forEach((c,l)=>a+=s[l]*c.len),{g:e,r:n,ev:s,cp:r,both:o,vht:n.vht,lost:n.lost,vmt:a/1609.34}}function Xd(i){qg=i,Ae.both=i.both.map(t=>t===3?1:0),Ae.setFlows(i.g,It.zones,i.od||Jn,i.r),Ae.arcOf=new Map;for(let t=0;t<i.g.m;t++)Ae.arcOf.set(i.g.edge[t]*2+(i.g.dir[t]>0?1:0),t);k.lv=-1,vi(k.hour)}var so=(i,t)=>Math.max(0,It.edges[i].v*.09+(t===In?0:t.ev[i]-In.ev[i]))*(t.cp[i]?1:0),$d=()=>Kt.recalc?.(),vh=(i,t,e)=>{let n=new Map(k.changes);i.forEach(r=>{let o=It.edges[r],a=Zn(o);t==="reset"||t==="two"&&a.f&&a.b||t==="fwd"&&a.f&&!a.b?k.changes.delete(r):k.changes.set(r,t)}),k.undo=(k.undo||[]).concat([[n,k.labels.slice()]]).slice(-20),k.labels=k.labels.filter(r=>!r.ids.some(o=>i.includes(o)));let s=i.filter(r=>k.changes.has(r));s.length&&k.labels.push({ids:s,text:e}),$d()};function CS(i){let t=en.geo.attributes.color.array;if(!i)t.set(en.base);else for(let e of en.list){let n=i(e);for(let s=e.start;s<e.end;s++)t[s*3]=n[0]*255,t[s*3+1]=n[1]*255,t[s*3+2]=n[2]*255}en.geo.attributes.color.needsUpdate=!0,nn.plan.value=i?1:0,Ns=Ds=!0}var ao=(i,t)=>{t=Math.min(.9999,Math.max(0,t))*(i.length-1);let e=t|0,n=i[e],s=i[e+1]||n;return n.map((r,o)=>r+(s[o]-r)*(t-e))},PS=["#3f9e86","#8fb35a","#d9b92f","#dd7a2e","#ab2038"].map(Zt),IS=["#0b7f8f","#86bcc2","#8b9092","#e08fbf","#b5157a"].map(Zt),Hg=["#f3e7c3","#e7c27d","#d08c4a","#9c4a3c","#54233b"].map(Zt),LS=Zt("#8b9092");function La(){let i=qe.road.attributes.color.array;if(k.mode!=="traffic")i.set(qe.base),k.mode==="parking"&&Kt.paintParking?.(i,qe.nodeR);else{let t=([o,a],c)=>{for(let l=o;l<a;l++)i[l*3]=c[0]*255,i[l*3+1]=c[1]*255,i[l*3+2]=c[2]*255},e=new Map,n=k.after&&k.view==="diff",s=k.view==="before"?In:k.after||In,r=jg();It.edges.forEach((o,a)=>{let c=n?so(a,k.after)-so(a,In):0,l=n?ao(IS,.5+Math.sign(c)*Math.min(.5,Math.sqrt(Math.abs(c)/600)*.5)):s.cp[a]?ao(PS,so(a,s)*r/s.cp[a]/1.05):Zt("#1f2a2e");t(o.r,l);let h=n?Math.abs(c):so(a,s)/(s.cp[a]||1);for(let d of[o.a,o.b])e.get(d)?.[0]>=h||e.set(d,[h,l])}),qe.nodeR.forEach((o,a)=>o&&t(o,e.get(a)?.[1]||LS))}qe.road.attributes.color.needsUpdate=!0,qe.markMesh.visible=k.mode!=="traffic",lr.emissiveIntensity=k.mode==="traffic"?0:nn.night.value*.13,Ns=!0}function Us(i){k.mode=i,qe.road.setIndex(/traffic|parking/.test(i)?qe.all:qe.part),document.querySelectorAll("[data-mode]").forEach(s=>s.setAttribute("aria-pressed",s.dataset.mode===i));let t=s=>Se[s],e=Zt("#e4e3dc"),n={model:null,zoning:s=>gh(s[10]).soft,use:s=>Sa(s[3]).soft,value:s=>{let r=(s[8]+s[9])/(s[15]||1);return r?"#"+new Pt(...ao(Hg,Math.log2(r/15+1)/5)).lerp(new Pt("#fff"),.45).getHexString():"#dedede"},traffic:()=>"#dfe0da",parking:()=>"#dfe0da",heights:(s,r)=>Kt.lotColor?.(r)||"#dedede"}[i];Ta.draw(n),CS({model:null,zoning:s=>s.p<0?e:Zt(gh(t(s.p)[10]).color),use:s=>s.p<0?e:Zt(Sa(t(s.p)[3]).color),value:s=>{let r=t(s.p),o=r&&(r[8]+r[9])/(r[15]||1);return o?ao(Hg,Math.log2(o/15+1)/5):e},traffic:()=>Zt("#eeece4"),parking:()=>Zt("#eeece4"),heights:s=>s.p<0?e:Zt(Kt.lotColor?.(s.p)||"#dedede")}[i]),La(),Wd.forEach(s=>s.visible=i==="model"),t0(),bh()}function t0(){let i=dt("#legend"),t=(n,s)=>`<li><i style="background:${n}"></i>${$t(s)}</li>`,e=(n,s,r)=>`<div class="grad" style="background:linear-gradient(90deg,${n})"></div><div class="ends"><span>${s}</span><span>${r}</span></div>`;i.hidden=k.mode==="model",i.classList.toggle("big",/zoning|use|heights/.test(k.mode)),i.innerHTML={model:"",parking:Kt.legend?.("parking")||"",heights:Kt.legend?.("heights")||"",zoning:`<h2>Zoning</h2><ul>${Fd.zones.map(n=>t(n.color,n.name)).join("")}</ul><p>City zoning map, May 1, 2026.</p>`,use:`<h2>Land use</h2><ul>${Fd.uses.map(n=>t(n.color,n.name)).join("")}</ul><p>City assessor records.</p>`,value:`<h2>Assessed value per square foot of land</h2>${e("#f3e7c3,#e7c27d,#d08c4a,#9c4a3c,#54233b","$0","$465 or more")}<p>City assessor records. Not a sale price.</p>`,traffic:k.after&&k.view==="diff"?`<h2>More or less traffic?</h2>${e("#0b7f8f,#86bcc2,#8b9092,#e08fbf,#b5157a","Less","More")}<p>Our estimate. Pink streets get busier. Teal streets get quieter. The strongest colors mean about 600 cars an hour.</p>`:`<h2>How full each street is</h2>${e("#3f9e86,#8fb35a,#d9b92f,#dd7a2e,#ab2038","Flowing","Full")}<p>State traffic figures for 2025, shaped to this hour with a typical daily pattern.</p>`}[k.mode]}function DS(){let i=(e,n,s)=>{let r=new Map;return e.forEach((o,a)=>{let c=n(o,a);for(let l=Math.floor(c[0]/s);l<=Math.floor(c[2]/s);l++)for(let h=Math.floor(c[1]/s);h<=Math.floor(c[3]/s);h++){let d=l*4096+h;(r.get(d)||r.set(d,[]).get(d)).push(a)}}),(o,a)=>r.get(Math.floor(o/s)*4096+Math.floor(a/s))||[]};Zg=i(en.list,e=>e.box,30);let t=e=>{let n=e.map(r=>r[0]),s=e.map(r=>r[1]);return[Math.min(...n),Math.min(...s),Math.max(...n),Math.max(...s)]};Se.forEach(e=>{e.R=e[0].map(xi),e.box=t(e.R.flat())}),Yg=i(Se,e=>e.box,60),Kg=i(It.edges,e=>{let n=t(e.P);return[n[0]-30,n[1]-30,n[2]+30,n[3]+30]},60)}var qd=(i,t)=>{let e=-1,n=1e12;for(let s of Yg(i,t))Se[s].R.some(r=>ih(r,i,t))&&Se[s][15]<n&&(e=s,n=Se[s][15]);return e};function NS(i,t,e){let n=-1,s=1e9;for(let r of Kg(i,t)){let o=It.edges[r];for(let a=1;a<o.P.length;a++){let c=o.P[a-1],l=o.P[a],h=l[0]-c[0],d=l[1]-c[1],u=Math.max(0,Math.min(1,((i-c[0])*h+(t-c[1])*d)/(h*h+d*d||1))),f=Math.hypot(i-c[0]-h*u,t-c[1]-d*u)-o.w/2;f<s&&(s=f,n=r)}}return s<e?n:-1}function e0(i,t){let e=new Ks;e.setFromCamera(new Ot(i/innerWidth*2-1,1-t/innerHeight*2),Ce);let n=e.ray.origin,s=e.ray.direction;if(s.y>-.01)return null;let r=Math.max(0,(70-n.y)/s.y),o=/traffic|parking/.test(k.mode);for(let a=0;a<6e3;a++,r+=.8){let c=n.x+s.x*r,l=n.y+s.y*r,h=n.z+s.z*r;if(l<-1)break;if(!o)for(let d of Zg(c,h)){let u=en.list[d];if(l<u.top&&ih(u.ring,c,h))return{kind:"lot",b:d,p:u.p}}if(l<=Math.max(.5,Me.h(c,h))+.2){let d=NS(c,h,o?14+r*.004:1.5);if(d>=0)return{kind:"street",e:d,x:c,z:h};let u=qd(c,h);return u>=0?{kind:"lot",b:-1,p:u}:null}}return null}var wa=Zt("#c21583");function Ui(i,t){if(k.sel=i,bh(),rs(),t&&i){let e=i.kind==="lot"?Se[i.p].box:(()=>{let n=It.edges[i.e].P,s=n[n.length>>1];return[s[0],s[1],s[0],s[1]]})();ai([[(e[0]+e[2])/2,0,(e[1]+e[3])/2],i.kind==="lot"?330:520,.95,Be.getAzimuthalAngle()])}}function bh(){for(let n of Ca.g.children)n.geometry.dispose();Ca.g.clear();let i=(n,s=1)=>{let r=n.build(),o=new oe(r,new ei({vertexColors:!0,side:2,transparent:s<1,opacity:s,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}));o.renderOrder=3,Ca.g.add(o)},t=(n,s)=>{let r=new be,o=It.edges[n],a=o.w/2+.6;qe.ribbon(r,o,-a,a,.62,wa),i(r,s)};if(k.mode==="traffic"){let n=new be;k.changes.forEach((s,r)=>{let o=It.edges[r],a=o.w/2;qe.ribbon(n,o,-a-3.4,-a-1.2,.7,wa),qe.ribbon(n,o,a+1.2,a+3.4,.7,wa)}),n.count&&i(n)}else k.changes.forEach((n,s)=>t(s,.55));let e=k.sel;if(e?.kind==="street"&&(k.whole?n0(e.e):[e.e]).forEach(n=>t(n,.9)),e?.kind==="lot"){let n=(s,r,o,a)=>{let c=new be;s.forEach((l,h)=>{let d=s[(h+1)%s.length],u=Math.hypot(d[0]-l[0],d[1]-l[1]);if(!u)return;let f=Math.max(1,Math.ceil(u/5)),m=-(d[1]-l[1])/u*o,_=(d[0]-l[0])/u*o;for(let g=0;g<f;g++){let p=[g/f,(g+1)/f].map(y=>[l[0]+(d[0]-l[0])*y,l[1]+(d[1]-l[1])*y]),x=c.count;for(let y of p)for(let v of[-1,1])c.v(y[0]+m*v,a??Me.h(y[0],y[1])+r,y[1]+_*v,0,1,0,wa);c.tri(x,x+1,x+2),c.tri(x+1,x+3,x+2)}}),i(c)};if(e.p>=0&&Se[e.p].R.forEach(s=>n(s,.7,.55)),e.b>=0){let s=en.list[e.b],r=new be,o=en.geo.attributes.position,a=en.geo.index,c=new Map,l=h=>(c.has(h)||c.set(h,r.v(o.getX(h),o.getY(h),o.getZ(h),0,1,0,wa)),c.get(h));for(let h=s.tris[0];h<s.tris[1];h+=3)r.tri(l(a.getX(h)),l(a.getX(h+1)),l(a.getX(h+2)));i(r,.42)}}Ns=!0}var n0=i=>{let t=It.edges[i].n,e=[];return It.edges.forEach((n,s)=>n.n===t&&e.push(s)),e},Gg={m:["Measured","ok"],e:["State estimate",""],o:["Our estimate","est"],c:["City record","ok"],p:["Published","ok"],g:["Rough guess","est"]},US=i=>`<b class="tag ${Gg[i][1]}">${Gg[i][0]}</b>`,ro=(i,t)=>`<h3>${i}${t?`<span>${t}</span>`:""}</h3>`,Te=(i,t,e,n)=>t===""||t==null?`<div><dt>${i}</dt><dd class="none">Not in the city's data</dd></div>`:`<div><dt>${i}</dt><dd>${t}${e&&e!=="c"&&e!=="s"?" "+US(e):""}${n?`<small>${n}</small>`:""}</dd></div>`,Vg=[["p","Published height"],["o","From the assessor's floor count"],["o","From the number of homes"],["g","Typical for this kind of building"],["o","From assessed building value"],["m","From a 2020 laser scan"]],Gd=i=>i?i[0]+i.slice(1).toLowerCase().replace(/ w- adu/," with small second unit"):"";function rs(){OS(),Kt.card?.(k.sel)}function OS(){let i=dt("#info"),t=k.sel;if(i.hidden=!t,document.body.classList.toggle("picked",!!t),!t)return;let e=(n,s)=>`<header><div><h2>${$t(n)}</h2><p>${s}</p></div><button class="x" id="close" aria-label="Close details"><svg viewBox="0 0 20 20"><path d="M5 5l10 10M15 5L5 15"/></svg></button></header>`;if(t.kind==="lot"){let n=en.list[t.b],s=Se[t.p],r=n&&`<section>${ro("Building","City records unless marked")}<dl>${Te("Height",Ne(n.h*3.2808)+" ft",Vg[n.method][0],n.method?Vg[n.method][1]:"")}${n.floors?Te("Floors",n.floors,n.method===5?"o":n.method<2?n.method?"c":"p":"o"):""}${Te("Footprint",Ne(FS(n.ring)*10.764)+" sq ft","c")}${s?Te("Built",s[7]||"","c"):""}</dl></section>`;if(!s)i.innerHTML=e("Building","No matching tax lot")+r;else{let o=gh(s[10]),a=s[8]+s[9];i.innerHTML=e(s[13]||s[2]||"Lot without an address",$t(s[13]?s[2]:Gd(s[3])))+`<section>${ro("Lot","City records")}<dl>${Te("Current use",$t(Gd(s[3])),"c")}${Te("Lot size",s[4]?Ne(s[4])+" sq ft":Ne(s[15])+" sq ft",s[4]?"c":"o")}${Te("Homes",s[5]||"","c")}${Te("Assessed value",a?Bd(a):"","c",a?`Land ${Bd(s[8])}, building ${Bd(s[9])}`:"")}${Te("City lot number",$t(s[1]),"")}</dl></section>${r||""}<section>${ro("Rules that apply here","City maps")}<dl>${Te("Zone",`<i class="dot" style="background:${o.color}"></i>${$t(s[10])} <small>${$t(o.name)}</small>`,"c")}${Te("Extra rules",$t(s[11].split(";").filter(Boolean).join(", "))||"None mapped","c")}${Te("Historic district",s[12]?$t(s[12]):"No","c")}</dl><div id="rules"></div></section>`}}else{let n=It.edges[t.e],s=Zn(n,k.changes.get(t.e)),r=k.after||In,o=so(t.e,In)*Kt.k,a=so(t.e,r)*Kt.k,c=k.changes.has(t.e),l=n0(t.e),h=Zn(n),d=n.P,u=d[d.length-1][0]-d[0][0],f=d[d.length-1][1]-d[0][1],m=(y,v)=>["east","southeast","south","southwest","west","northwest","north","northeast"][Math.round(Math.atan2(v,y)/Math.PI*4+8)%8],_=m(u,f),g=m(-u,-f),p=!s.f&&!s.b?"Closed":s.f&&s.b?"Two-way":"One-way "+(s.f?_:g),x=(y,v,M)=>`<button data-set="${y}" aria-pressed="${M}">${v}</button>`;i.innerHTML=e(n.n,n.cls==="Local"?"Local street":$t({"Major Collector":"Busy connecting street","Minor Arterial":"Main street","Other Principal Arterial":"Main road",Interstate:"Interstate highway"}[n.cls]||n.cls))+`<section><h3>Change this street</h3><label class="check"><input type="checkbox" id="whole" ${k.whole?"checked":""}> All of ${$t(n.n)}</label><div class="opts${c?" ch":""}">${x("two","Two-way",!!(s.f&&s.b))}${x("fwd","One-way "+_,!!(s.f&&!s.b))}${x("rev","One-way "+g,!!(!s.f&&s.b))}${x("closed","Closed",!s.f&&!s.b)}</div>${c?'<button class="link" data-set="reset">Put it back to how it is today</button>':""}</section><section><h3>Traffic</h3><dl>${Te("Cars per day",Ne(n.v),n.m?"m":"e",`2025 figure${n.lc?`, last counted in ${n.lc}`:", no count on record"}`)}${Te(Kt.now?.[0]||"Busiest hour",Ne(o),"o",Kt.now?.[1]||"9% of the day, a common planning rule")}${k.after?Te(Kt.now?.[2]||"With your changes",`${Ne(a)}<small class="chg">${Kt.delta?.(o,a)||""}</small>`,"o"):""}</dl></section><section>${ro("Street","State records unless marked")}<dl>${Te("Direction",p)}${Te("Lanes",s.f+s.b||"0")}${Te("Speed limit",n.sp+" mph",n.spm?"c":"g",n.spm?"":"No posted limit in the data")}${Te("Can carry",r.cp[t.e]?Ne(r.cp[t.e])+" cars an hour":"0")}</dl></section>`,dt("#whole").onchange=y=>{k.whole=y.target.checked,bh()},i.querySelectorAll("[data-set]").forEach(y=>y.onclick=()=>{let v=y.dataset.set,M=k.whole?l:[t.e],S=v;if(k.whole&&(v==="fwd"||v==="rev")){let b=v==="fwd"?[u,f]:[-u,-f],w=new Map(k.changes);k.undo=(k.undo||[]).concat([[w,k.labels.slice()]]),M.forEach(R=>{let A=It.edges[R].P,N=A[0],D=A[A.length-1],V=(D[0]-N[0])*b[0]+(D[1]-N[1])*b[1]>=0?"fwd":"rev",I=Zn(It.edges[R]);(V==="fwd"?I.f&&!I.b:!I.f&&I.b)?k.changes.delete(R):k.changes.set(R,V)}),k.labels=k.labels.filter(R=>!R.ids.some(A=>M.includes(A))),k.labels.push({ids:M,text:`${n.n} one-way ${v==="fwd"?_:g}`}),$d();return}vh(M,S,`${n.n} ${v==="two"?"two-way":v==="closed"?"closed":"one-way "+(v==="fwd"?_:g)}${k.whole||l.length===1?"":" (one block)"}`)})}dt("#close").onclick=()=>Ui(null)}var FS=i=>Math.abs(i.reduce((t,e,n)=>{let s=i[(n+1)%i.length];return t+e[0]*s[1]-s[0]*e[1]},0)/2),i0=()=>Kt.panel?.();function s0(){k.want&&k.after&&(k.view=k.want,k.want=null,i0()),k.mode==="traffic"&&La(),t0(),bh(),k.sel?.kind==="street"&&rs(),Kt.changed?.(),dt("#undo").hidden=!k.undo?.length}function kS(){let i=Math.floor(k.hour),t=Math.floor((k.hour-i)*60/5)*5;dt("#clock").textContent=`${i%12||12}:${String(t).padStart(2,"0")} ${i<12?"AM":"PM"}`;let e=dt("#time");(document.activeElement!==e||k.play)&&(e.value=k.hour),e.setAttribute("aria-valuetext",dt("#clock").textContent),Ae&&(dt("#carn").textContent=`${Ne(Ae.modelled)} cars moving`);let n=k.hour/24*100;dt("#nowline").setAttribute("x1",n),dt("#nowline").setAttribute("x2",n)}function Wg(){let i=kd[k.weekend?"weekend":"weekday"];dt("#prof").setAttribute("d","M0 30 "+Array.from({length:49},(t,e)=>{let n=e/2;return`L${(n/24*100).toFixed(1)} ${(30-yh(n%24)/9*26).toFixed(1)}`}).join(" ")+" L100 30Z")}function BS(){document.querySelectorAll("[data-mode]").forEach(h=>h.onclick=()=>Us(h.dataset.mode)),document.querySelectorAll("[data-season]").forEach(h=>h.onclick=()=>lo(h.dataset.season)),dt("#time").oninput=h=>vi(+h.target.value),dt("#wk").onchange=h=>{k.weekend=h.target.value==="weekend",Wg(),k.lv=-1,vi(k.hour)},dt("#play").onclick=()=>{k.play=!k.play,dt("#play").setAttribute("aria-pressed",k.play),dt("#play").setAttribute("aria-label",k.play?"Pause the day":"Play the day")},dt("#undo").onclick=()=>{let h=k.undo.pop();h&&(k.changes=h[0],k.labels=h[1],$d())},dt("#homeb").onclick=()=>Qg();for(let[h,d]of[["#zin",.62],["#zout",1.6]])dt(h).onclick=()=>{let u=Ce.position.clone().sub(Be.target),f=Math.min(7e3,Math.max(80,u.length()*d));Cn={t:0,a:Be.target.clone(),b:Be.target.clone(),p:Ce.position.clone(),q:u.setLength(f).add(Be.target),dur:.4}};dt("#place").onchange=h=>{Ia[h.target.value]&&ai(Ia[h.target.value]),h.target.value=""};let i=dt("#about");dt("#aboutb").onclick=()=>i.showModal(),dt("#aboutx").onclick=()=>i.close(),i.onclick=h=>h.target===i&&i.close(),dt("#fit").textContent=`The model's busiest-hour flows explain ${Math.round(It.fit.measured.r2*100)}% of the variation in ${It.fit.measured.n} measured street directions, with a typical error of ${Math.round(It.fit.measured.rmse)}%. It was tuned to those same counts, so this shows fit, not proof that it predicts the future.`,sn&&(dt("#plan").classList.remove("open"),dt("#planb").setAttribute("aria-expanded",!1));let t=dt("#c"),e=null;t.addEventListener("pointerdown",h=>e=[h.clientX,h.clientY,performance.now()]),t.addEventListener("pointerup",h=>{e&&Math.hypot(h.clientX-e[0],h.clientY-e[1])<6&&performance.now()-e[2]<600&&h.button===0&&Ui(e0(h.clientX,h.clientY)),e=null}),addEventListener("keydown",h=>{h.key==="Escape"&&!i.open&&(dt("#hits").hidden=!0,Ui(null))});let n=[...new Set(It.edges.map(h=>h.n))].filter(h=>!/Rd Inv|Rinv|Ramp|Unnamed|^Cut|Crossover/.test(h)),s=dt("#q"),r=dt("#hits"),o=[],a=-1,c=()=>{r.innerHTML=o.map((h,d)=>`<li role="option" id="h${d}" aria-selected="${d===a}">${$t(h.t)}<span>${$t(h.s)}</span></li>`).join("")||'<li class="none">Nothing on the peninsula matches. Try a street name.</li>',r.hidden=!1,s.setAttribute("aria-expanded",!0),s.setAttribute("aria-activedescendant",a>=0?"h"+a:"")},l=h=>{r.hidden=!0,s.setAttribute("aria-expanded",!1),s.value=h.t,s.blur(),h.at?(Ui(null),ai([h.at,330,.95,Be.getAzimuthalAngle()])):Ui(h.sel,!0)};s.oninput=()=>{let h=s.value.trim().toLowerCase();if(a=-1,h.length<2){r.hidden=!0;return}let d=n.filter(f=>f.toLowerCase().includes(h)).slice(0,4).map(f=>({t:f,s:"Street",sel:{kind:"street",e:It.edges.reduce((m,_,g)=>_.n===f&&(m<0||_.v>It.edges[m].v)?g:m,-1)}})),u=[];for(let f=0;f<Se.length&&u.length<6;f++){let m=Se[f];(m[2].toLowerCase().startsWith(h)||m[13].toLowerCase().includes(h))&&u.push({t:m[13]||m[2],s:m[13]?m[2]:Gd(m[3]),sel:{kind:"lot",p:f,b:en.list.filter(_=>_.p===f).sort((_,g)=>g.top-_.top)[0]?.i??-1}})}o=_h.places.filter(f=>f[0].toLowerCase().includes(h)).slice(0,3).map(f=>({t:f[0],s:f[1],at:[f[2],0,f[3]]})).concat(d,u).slice(0,8),c()},s.onkeydown=h=>{r.hidden||((h.key==="ArrowDown"||h.key==="ArrowUp")&&(h.preventDefault(),a=(a+(h.key==="ArrowDown"?1:-1)+o.length)%o.length,c()),h.key==="Enter"&&o.length&&l(o[Math.max(0,a)]))},r.onpointerdown=h=>{let d=h.target.closest("[role=option]");d&&(h.preventDefault(),l(o[+d.id.slice(1)]))},s.onblur=()=>setTimeout(()=>r.hidden=!0,150),Wg(),i0()}var Xg=0,$g=0,Ea=0;function r0(i){if(Cn){Cn.t=Math.min(1,Cn.t+i/Cn.dur);let n=1-(1-Cn.t)**4;Be.target.lerpVectors(Cn.a,Cn.b,n),Ce.position.lerpVectors(Cn.p,Cn.q,n),Ds=!0,Cn.t>=1&&(Cn=null)}Be.update();let t=Ce.position.distanceTo(Be.target);Ce.near=Math.max(2,t*.03),Ce.far=t+14e3,Ce.updateProjectionMatrix(),Ke.fog.near=t+2200,Ke.fog.far=t+9500,Ls.position.copy(Ce.position);let e=Me.h(Ce.position.x,Ce.position.z)+6;if(Ce.position.y<e&&(Ce.position.y=e),k.play&&vi(k.hour+i*.4),k.live&&(nn.time.value+=i,Ae.step(i),Pa?.step(i,Ae)),Ae.draw(t),Pa?.draw(t,k.mode,k.weekend),Kt.frame?.(i,t),ar.show(t,k.mode),ar.update(Ae),qe.markMesh.visible=k.mode!=="traffic"&&t<2200,Ds&&($g+=i)>.06||oo){$g=0,Ds=!1;let n=Math.min(2900,Math.max(130,t*.62)),s=Be.target,r=Pn.shadow.camera,o=n*2/Pn.shadow.mapSize.x;r.left=r.bottom=-n,r.right=r.top=n,r.near=10,r.far=9e3,r.updateProjectionMatrix(),Pn.target.position.set(Math.round(s.x/o)*o,0,Math.round(s.z/o)*o),Pn.position.copy(Pn.target.position).addScaledVector(k.dir,4200),Pn.target.updateMatrixWorld(),Pn.updateMatrixWorld(),Bn.shadowMap.needsUpdate=!0}else t<700&&!k.lite&&(Bn.shadowMap.needsUpdate=!0);Bn.render(Ke,Ce)}function o0(i){let t=Math.min(.1,(i-Xg)/1e3||.016);Xg=i,!oo&&!document.hidden&&(r0(t),Ea=t>.045?Ea+1:Math.max(0,Ea-.5),Ea>50&&Bn.getPixelRatio()>.9&&(Bn.setPixelRatio(Math.max(.85,Bn.getPixelRatio()*.78)),Hd(),Ea=0,k.lite=!0)),oo||requestAnimationFrame(o0)}window.twin={S:k,goTo:ai,PLACES:Ia,setMode:Us,setTime:vi,setSeason:lo,select:Ui,pick:e0,frame:r0,step:(i,t=.1)=>{for(let e=0;e<i;e++)Ae.step(t)},get cars(){return Ae},get walkers(){return Pa},get net(){return It},get parcels(){return Se},get B(){return en},change:vh,hooks:Kt,get after(){return k.after},get base(){return In}};var co=SS().catch(i=>{console.error(i),dt("#load").innerHTML=`<h1>The city didn't load</h1><p>${/WebGL/i.test(i.message)?"This browser has 3D graphics turned off. Try Chrome or Safari on a computer.":"Some map data didn't arrive. Check your connection and reload the page."}</p>`}),a0=()=>{Ns=Ds=!0},l0=i=>{In=i};var Qd={};Vh(Qd,{afterParking:()=>Da,byEdge:()=>os,clamp:()=>Na,closed:()=>Oi,fullAt:()=>Mh,groups:()=>ho,hash:()=>uo,load:()=>hr,parkLine:()=>Jd,parked:()=>Vn,parkingFrame:()=>Kd,parkingLegend:()=>jd,settle:()=>Ua,spots:()=>bi,streetParking:()=>Oa,tally:()=>Sh});var hr=i=>fetch("data/"+i).then(t=>{if(!t.ok)throw Error(i+" "+t.status);return t.json()}),Na=(i,t,e)=>Math.min(e,Math.max(t,i)),uo=i=>{let t=Math.sin(i*127.1+311.7)*43758.5453;return t-Math.floor(t)},zS=await hr("parking.json");await co;var HS={d:[.34,.28,.24,.22,.22,.25,.34,.5,.68,.8,.86,.89,.92,.91,.88,.86,.85,.86,.89,.88,.8,.68,.54,.42],b:[.5,.48,.47,.47,.47,.48,.5,.56,.64,.7,.74,.77,.8,.78,.75,.74,.75,.78,.8,.78,.72,.64,.57,.52],r:[.9,.91,.92,.92,.91,.88,.82,.72,.62,.57,.55,.54,.55,.55,.56,.6,.67,.74,.79,.82,.85,.87,.89,.9]},Mh=(i,t)=>{t=(t+24)%24;let e=HS[i],n=t|0,s=e[n]+(e[(n+1)%24]-e[n])*(t-n);return k.weekend?Na(i==="d"?s*(t>9&&t<17?.9:1.04):s*1.03,0,.97):s},bi=[],os=new Map;for(let[i,t,e,n,s,r]of zS){let o=It.edges[i],a={e:i,side:t,type:e,area:n,limit:s,spots:[]},c=eo.curb[`${i},${t}`]||[];for(let[l,h]of r.entries()){if(c[l]===0)continue;let d=1;for(;d<o.S.length-1&&o.S[d]<h;)d++;let u=o.P[d-1],f=o.P[d],m=o.S[d]-o.S[d-1]||1,_=(h-o.S[d-1])/m,g=(f[0]-u[0])/m,p=(f[1]-u[1])/m,x=c[l]>0?c[l]/10-1.1:o.w/2-1.15,y=t*x,v=!(o.lf&&o.lb),M=v?!!o.lf:t>0,S={i:bi.length,g:a,s:h,far:x,car:null,move:null,rank:uo(bi.length+9),x:u[0]+g*m*_-p*y,z:u[1]+p*m*_+g*y,y:o.y[d-1]+(o.y[d]-o.y[d-1])*_+.22,turn:Math.atan2(-p,g)+(M?0:Math.PI),nx:p*t,nz:-g*t,fx:M?g:-g,fz:M?p:-p};bi.push(S),a.spots.push(S)}a.spots.length&&(os.get(i)||os.set(i,[]).get(i)).push(a)}var ho=[...os.values()].flat(),Vn=(()=>{let i=new be,t=(n,s,r,o,a,c,l=0)=>{let h=[[n,r,-a],[s,r,-a],[s,r,a],[n,r,a],[n+l,o,-a+l*.3],[s-l,o,-a+l*.3],[s-l,o,a-l*.3],[n+l,o,a-l*.3]];for(let[d,u]of[[[4,7,6,5],[0,1,0]],[[0,4,5,1],[0,0,-1]],[[2,6,7,3],[0,0,1]],[[1,5,6,2],[1,0,0]],[[3,7,4,0],[-1,0,0]]]){let f=d.map(m=>i.v(...h[m],...u,[c,c,c]));i.tri(f[0],f[1],f[2]),i.tri(f[0],f[2],f[3])}};t(-2.2,2.2,.25,.95,.9,1),t(-1.5,1.1,.95,1.5,.78,.13,.42);let e=new Tn(i.build(),new re({vertexColors:!0,roughness:.45,metalness:.1}),bi.length);return e.frustumCulled=!1,e.receiveShadow=!0,e.castShadow=!sn,Ke.add(e),e})(),c0=new te,h0=new Le,u0=new F,d0=new F,GS=new F(0,1,0),v0=new te().makeScale(0,0,0),b0=new Pt("#fff");function Zd(i,t=0){if(!i.car){Vn.setMatrixAt(i.i,v0);return}let e=It.edges[i.g.e],n=i.far-(e.lf&&e.lb?1.55:0),s=i.move?.dir||1,r=Math.sin(t*Math.PI)*s*n;h0.setFromAxisAngle(GS,t?Math.atan2(-(i.fz*5+i.nz*r),i.fx*5+i.nx*r):i.turn),u0.set(i.x+i.nx*n*t+i.fx*5*t*s,i.y,i.z+i.nz*n*t+i.fz*5*t*s),d0.setScalar(1),c0.compose(u0,h0,d0),Vn.setMatrixAt(i.i,c0)}var M0=i=>Vn.setColorAt(i.i,i.car||b0);for(let i of bi)i.car=null,Vn.setMatrixAt(i.i,v0),Vn.setColorAt(i.i,b0);var Oi=i=>{let t=Zn(It.edges[i],k.changes.get(i));return!t.f&&!t.b},S0=(i,t)=>!t&&(i.rank<Mh(i.g.area,k.hour)||!!Kt.gameParking?.(i,k.hour)),cr=new Set;function Ua(){for(let i of os.values()){let t=Oi(i[0].e);for(let e of i)for(let n of e.spots){let s=S0(n,t);n.move=null,s!==!!n.car&&(n.car=s?is.paint():null,M0(n)),Zd(n)}}cr.clear(),Vn.instanceMatrix.needsUpdate=Vn.instanceColor.needsUpdate=!0}var VS=i=>[1,0].map(t=>Ae.arcOf.get(i.g.e*2+t)).filter(t=>t!==void 0),w0=i=>{let t=VS(i),e=Ae.g;return t.find(n=>e.dir[n]>0==i.g.side>0)??t[0]};function f0(i){i.move={dir:1,t:0,d:1.5},cr.add(i)}function WS(i){let t=w0(i),e=Ae;if(t!==void 0&&e.sim){let n=It.edges[i.g.e].L;e.join(t,Na((e.g.dir[t]>0?i.s:n-i.s)+5,0,n-1),i.car)}i.car=null}function p0(i){let t=w0(i),e=Ae,n=null;if(t!==void 0&&e.sim){let s=It.edges[i.g.e].L;n=e.takeNear(t,e.g.dir[t]>0?i.s:s-i.s,12)}return!n&&t!==void 0&&Math.random()>.25?!1:(i.car=n||is.paint(),M0(i),i.move={dir:-1,t:0,d:1.7},cr.add(i),!0)}var m0=-9,g0,Yd=0,_0=0;function Kd(i,t){let e=/model|traffic|parking/.test(k.mode)&&t<3600;Vn.visible=e;let n=Math.abs(k.hour-m0),s=Math.min(n,24-n)>.12||g0!==k.weekend;if(m0=k.hour,g0=k.weekend,s||!k.live){s&&(Ua(),Da());return}let r=!1;for(let o of cr){o.move.t+=i/o.move.d;let a=Math.min(1,o.move.t),c=a*a*(3-2*a);Zd(o,o.move.dir>0?c:1-c),r=!0,a>=1&&(o.move.dir>0&&WS(o),o.move=null,Zd(o),cr.delete(o))}if(Yd+=i,Yd>.12){Yd=0;for(let l=0;l<500;l++){let h=bi[_0=(_0+1)%bi.length],d=S0(h,Oi(h.g.e));h.move||d===!!h.car||cr.size>60||(d?p0(h):f0(h))}let o=ho[Math.random()*ho.length|0],a=o.spots.filter(l=>l.car&&!l.move),c=o.spots.filter(l=>!l.car&&!l.move);if(a.length&&c.length&&cr.size<40&&Math.random()<(o.area==="r"?.3:.9)){let l=a[Math.random()*a.length|0],h=c[Math.random()*c.length|0];[l.rank,h.rank]=[h.rank,l.rank],f0(l),p0(h)}r=!0}r&&(Vn.instanceMatrix.needsUpdate=Vn.instanceColor.needsUpdate=!0),(x0+=i)>2&&(x0=0,Da())}var x0=0,Sh=i=>{let t=0,e=0;for(let n of i){t+=n.spots.length;for(let s of n.spots)s.car&&s.move?.dir!==1&&e++}return{all:t,full:e}},XS=["#3f9e86","#8fb35a","#d9b92f","#dd7a2e","#ab2038"].map(Zt),y0=Zt("#a9aeb0");Kt.paintParking=(i,t)=>{t.forEach(e=>{if(e)for(let n=e[0];n<e[1];n++)for(let s=0;s<3;s++)i[n*3+s]=y0[s]*255}),It.edges.forEach((e,n)=>{let s=os.get(n),r=s&&Sh(s),o=r&&!Oi(n)?ao(XS,(r.full/r.all-.4)/.58):y0;for(let a=e.r[0];a<e.r[1];a++)for(let c=0;c<3;c++)i[a*3+c]=o[c]*255})};function Da(){if(k.mode==="parking"){La();let t=dt("#parkn");t&&(t.textContent=Jd())}let i=dt("#parkhere");i&&k.sel?.kind==="street"&&(i.innerHTML=Oa(k.sel.e))}var Jd=()=>{let i=Sh(ho.filter(t=>!Oi(t.e)));return`About ${Ne(i.full)} of ${Ne(i.all)} spaces full at this hour.`},$S={M:"Pay to park",T:"Time limit",L:"Mostly loading or short stops",F:"No time limit signs"};function Oa(i){let t=It.edges[i].n,n=(k.whole?It.edges.flatMap((c,l)=>c.n===t?[l]:[]):[i]).flatMap(c=>os.get(c)||[]),s=n.filter(c=>!Oi(c.e)),r=Sh(s);if(!n.length)return Te("Spaces","None","","Signs say no parking, or the street is too narrow or too busy");if(!s.length)return Te("Spaces","None while closed");let o={};for(let c of s){let l=$S[c.type]+(c.limit?`, ${c.limit} hour${c.limit>1?"s":""}`:"");o[l]=(o[l]||0)+c.spots.length}let a=Object.entries(o).sort((c,l)=>l[1]-c[1]);return Te("Spaces",Ne(r.all),"o")+Te("Full at this hour",`${Math.round(r.full/r.all*100)}%`,"o")+Te("Rules",$t(a[0][0]),"c",a[1]?"Also: "+$t(a.slice(1,3).map(c=>c[0].toLowerCase()).join("; ")):"")}var jd=()=>`<h2>How full street parking is</h2><div class="grad" style="background:linear-gradient(90deg,#3f9e86,#8fb35a,#d9b92f,#dd7a2e,#ab2038)"></div><div class="ends"><span>Easy to find</span><span>Full</span></div><p id="parkn">${Jd()}</p><p><b>Simulated, not live.</b> Where you can park comes from the city's 2017 and 2018 sign survey. How full it gets is our estimate. Gray streets have no curb parking.</p>`;var uf={};Vh(uf,{boxOn:()=>mo,ghosts:()=>Fs,heightLegend:()=>sf,issueCard:()=>lf,issues:()=>li,limit:()=>Ch,merge:()=>go,pinFrame:()=>cf,rulesCard:()=>rf,shown:()=>as,toggle:()=>za});var[ef,nf]=await Promise.all([hr("rules.json"),hr("issues.json")]);await co;var fo=new F,R0=[[45,"#6fc1c0","35 to 45 ft"],[55,"#b7cf94","50 to 55 ft"],[65,"#8dc75a","65 ft"],[85,"#f6dc4f","75 to 85 ft"],[125,"#e08a45","105 to 125 ft"],[180,"#c9829c","180 ft"],[250,"#a476c0","250 ft"],[999,"#614796","325 ft"]];function Ch(i){let t=Se[i],e=ef.zones[t[10]],n=ef.lots[t[1]];return n?{ft:n[0],lo:n[1],hi:n[2],map:!0,z:e}:e?{ft:e.ft,up:e.up,why:e.why,z:e}:{ft:0,why:/^C\d/.test(t[10])?"This lot has its own agreement with the city, which sets the rules.":"Not in the zoning tables."}}Kt.lotColor=i=>{let t=Ch(i);return t.ft?R0.find(e=>(t.up||t.ft)<=e[0])[1]:"#c3c8c9"};var E0=(i,t)=>`<li><i style="background:${i}"></i>${t}</li>`,sf=()=>`<h2>Tallest building allowed</h2><ul>${R0.map(i=>E0(i[1],i[2])).join("")}${E0("#c3c8c9","Set another way")}</ul><p>City land use code, August 2026. Click a lot for exceptions.</p>`,tf=(i,t)=>t?.length?`<div><dt>${i}</dt><dd>${$t(t.join(", "))}</dd></div>`:"";function rf(i){let t=dt("#rules");if(!t)return;let e=Se[i.p],n=Ch(i.p),s=n.z,r=/^RN-[1-4]/.test(e[10]),o=n.why||"";n.map&&(o=`From the city's Height Map.${n.lo?` Part of the lot is ${n.lo} ft.`:""}${n.hi?` Part of the lot is ${n.hi} ft.`:""}${r||/^B-2/.test(e[10])?" Lower next to some home zones.":""}`),/MMC IOZ/.test(e[11])&&(o+=" Maine Medical Center has its own height map."),/Fort Sumner/.test(e[11])&&(o+=" The Fort Sumner Park overlay also limits height to protect the view."),e[12]&&(o+=" New work here also gets historic review."),t.innerHTML=`<dl>${Te("Tallest allowed",n.ft?`${n.ft}${n.up?" to "+n.up:""} ft`:"See the city map",n.ft?"c":"",$t(o.trim()))}${tf("Allowed here",s?.uses?.yes)}${tf("Needs approval",s?.uses?.ask)}${tf("Not allowed",s?.uses?.no)}${s?.note?`<div><dt>Uses</dt><dd>${$t(s.note)}</dd></div>`:""}</dl>
    ${n.ft?`<label class="check"><input type="checkbox" id="box" ${mo?"checked":""}> Show that height on the lot</label>`:""}
    <p class="note">From the city's <a href="${ef.url}" target="_blank" rel="noopener">land use code</a>, revised August 24, 2026. Setbacks and lot coverage aren't in here, so a real building usually has to be smaller. Ask the city before relying on this.</p>`;let a=dt("#box");a&&(a.onchange=()=>{mo=a.checked,Fs()})}var mo=!1,ka=new Qe;Ke.add(ka);var C0=new re({vertexColors:!0,roughness:.8,side:2}),T0=new ei({vertexColors:!0,transparent:!0,opacity:.34,side:2,depthWrite:!1,toneMapped:!1});function A0(i,t,e,n){let s=new be,r=Zt(e),o=xi(i[0][0]),a=Math.min(...o.map(u=>Me.h(...u))),c=a+t*.3048,l=Ei.triangulateShape(o.map(u=>new Ot(...u)),[]),h=s.count;o.forEach(u=>s.v(u[0],c,u[1],0,1,0,r)),l.forEach(u=>s.tri(h+u[0],h+u[2],h+u[1])),o.forEach((u,f)=>{let m=o[(f+1)%o.length],_=Math.hypot(m[0]-u[0],m[1]-u[1]);if(_<.05)return;let g=[(m[1]-u[1])/_,0,-(m[0]-u[0])/_],p=[[u,a-.5],[m,a-.5],[m,c],[u,c]].map(([x,y])=>s.v(x[0],y,x[1],...g,r));s.tri(p[0],p[1],p[2]),s.tri(p[0],p[2],p[3])});let d=new oe(s.build(),n);d.renderOrder=4,d.castShadow=n===C0,ka.add(d)}function qS({x:i,z:t,turn:e,w:n=76,d:s=54,ft:r=45}){let o=new be,a=56,c=Math.max(Me.h(i,t),3)+.4,l=r*.3048,h=Math.cos(e),d=Math.sin(e),u=(x,y)=>[i+x*h-y*d,t+x*d+y*h],f=(x,y,v)=>{let M=x/a*6.28318,S=b=>Math.sign(b)*Math.abs(b)**.62;return u(y*S(Math.cos(M)),v*S(Math.sin(M)))},m=(x,y,v,M,S,b,w)=>{let R=Zt(w),A=o.count;for(let N=0;N<=a;N++){let D=f(N,x,y),V=f(N,M,S),I=b===v?0:(D[0]-i)/x,q=b===v?0:(D[1]-t)/y;if(o.v(D[0],c+v,D[1],I,.6,q,R),o.v(V[0],c+b,V[1],I,.6,q,R),N){let tt=A+N*2;o.tri(tt-2,tt-1,tt),o.tri(tt,tt-1,tt+1)}}};m(n,s,-4,n,s,l,"#d9dcd8"),m(n,s,l,n-3,s-3,l,"#f3f2ec");for(let x=0;x<6;x++){let y=x/6,v=(x+1)/6,M=60,S=40;m(n-3+(M-n+3)*y,s-3+(S-s+3)*y,l*(1-y),n-3+(M-n+3)*v,s-3+(S-s+3)*v,l*(1-v)+.4,x%2?"#2f5d50":"#3d7263")}let _=(x,y,v,M,S,b)=>{let w=Zt(b),R=[[x,y],[v,y],[v,M],[x,M]].map(A=>u(...A)).map(A=>o.v(A[0],c+S,A[1],0,1,0,w));o.tri(R[0],R[2],R[1]),o.tri(R[0],R[3],R[2])};m(60,40,.3,.01,.01,.3,"#5f7f52");for(let x=0;x<10;x++)_(-52.5+x*10.5,-34,-42+x*10.5,34,.42,x%2?"#5b9a45":"#67a950");let g=(x,y,v,M)=>_(x,y,v,M,.5,"#f4f4ee");g(-52.5,-34,52.5,-33.6),g(-52.5,33.6,52.5,34),g(-52.5,-34,-52.1,34),g(52.1,-34,52.5,34),g(-.2,-34,.2,34);for(let x of[-1,1])g(x*36,-20,x*36.4,20),g(Math.min(x*36,x*52.5),-20,Math.max(x*36,x*52.5),-19.6),g(Math.min(x*36,x*52.5),19.6,Math.max(x*36,x*52.5),20);for(let x=0;x<28;x++){let y=x/28*6.28318,v=Math.cos(y)*9.1,M=Math.sin(y)*9.1;g(v-.35,M-.35,v+.35,M+.35)}let p=new oe(o.build(),C0);p.castShadow=p.receiveShadow=!0,ka.add(p)}var wh=en.geo.attributes.position,po=new Map,P0=(i,t,e)=>{let n=t-i.x,s=e-i.z,r=Math.cos(i.turn),o=Math.sin(i.turn);return Math.abs(n*r+s*o)<79&&Math.abs(s*r-n*o)<57};function YS(i){for(let[e,n]of po)for(let s=e.start;s<e.end;s++)wh.setY(s,n[s-e.start]);let t=po.size;po.clear();for(let e of i)for(let n of en.list){let s=a=>P0(e,a[0],a[1]);if(!(e.kind==="stadium"?n.ring.some(s):n.p===e.p)||po.has(n))continue;let o=[];for(let a=n.start;a<n.end;a++)o.push(wh.getY(a)),wh.setY(a,-60);po.set(n,o)}(t||po.size)&&(wh.needsUpdate=!0)}function Fs(){for(let t of ka.children)t.geometry.dispose();ka.clear();let i=[];for(let t of li)!t.shape||!as.has(t.id)||t.p<0||(t.shape.kind==="stadium"?(qS(t.shape),i.push(t.shape)):t.shape.ft>0&&A0(Se[t.p],t.shape.ft,"#c21583",T0));if(YS(i),Kt.covered=i.length?(t,e)=>i.some(n=>P0(n,t,e)):null,Kt.ghosts?.(),mo&&k.sel?.kind==="lot"&&k.sel.p>=0){let t=Ch(k.sel.p);t.ft&&A0(Se[k.sel.p],t.ft,"#0b7f8f",T0)}a0()}var I0={board:"Before the Planning Board",council:"Up to the City Council",yes:"Approved",no:"Turned down"},Th=new Set(["board","council"]),ZS=new Map(Se.map((i,t)=>[i[1].replace(/\s+/g," "),t])),ur={},Eh=null,of=!1,li=[],as=new Set(nf.filter(i=>i.shape&&i.show).map(i=>i.id)),L0=i=>/^https:\/\//.test(i||"")?i:"";function go(){let i=new Map(nf.map(t=>[t.id,t]));for(let t in ur)ur[t].gone?i.delete(t):i.set(t,{...i.get(t)||{},...ur[t],id:t,mine:!nf.some(e=>e.id===t)});li=[...i.values()].map(t=>({...t,p:ZS.get(String(t.lot||"").replace(/\s+/g," "))??-1})),li.sort((t,e)=>Th.has(e.stage)-Th.has(t.stage)||String(e.date||"").localeCompare(String(t.date||"")));for(let t of li)if(t.p>=0){let e=xi(Se[t.p][0][0]),n=e.length;t.at=t.shape?.x?[t.shape.x,t.shape.z]:[e.reduce((s,r)=>s+r[0],0)/n,e.reduce((s,r)=>s+r[1],0)/n]}KS(),JS(),Fs(),k.sel?.kind==="lot"&&rs()}var D0=i=>{let t=new Date(i+"T12:00");return isNaN(t)?$t(i||""):t.toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"})};function KS(){let i=n=>`<li><button data-issue="${$t(n.id)}"><strong>${$t(n.title)}</strong><span><b class="st ${$t(n.stage)}">${I0[n.stage]||""}</b> ${n.date?D0(n.date):""}</span></button></li>`,t=li.filter(n=>Th.has(n.stage)),e=li.filter(n=>!Th.has(n.stage));dt("#icount").textContent=t.length||"",dt("#icount").hidden=!t.length,dt("#issuebody").innerHTML=`${t.length?`<h3>Still being decided</h3><ul class="pre">${t.map(i).join("")}</ul>`:'<p class="lead">Nothing is waiting on a decision.</p>'}${e.length?`<h3>Decided lately</h3><ul class="pre">${e.map(i).join("")}</ul>`:""}<button class="add" id="addissue">Add an issue</button>`,dt("#issuebody").querySelectorAll("[data-issue]").forEach(n=>n.onclick=()=>af(n.dataset.issue)),dt("#addissue").onclick=()=>hf()}function af(i){let t=li.find(n=>n.id===i);if(!t)return;if(t.p<0){hf(t);return}let e=en.list.filter(n=>n.p===t.p).sort((n,s)=>s.top-n.top)[0];Ui({kind:"lot",p:t.p,b:e?e.i:-1}),ai([[t.at[0],0,t.at[1]],t.shape?.kind==="stadium"?520:300,.95,Be.getAzimuthalAngle()]),sn&&za(null)}function lf(i){let t=li.filter(n=>n.p===i.p);if(!t.length)return;let e=(n,s)=>s?.length?`<h3>${n}</h3><ul class="pts">${s.map(r=>`<li>${$t(r)}</li>`).join("")}</ul>`:"";dt("#info header").insertAdjacentHTML("afterend",t.map(n=>`<section class="issue"><h3>${$t(n.title)}</h3><p><b class="st ${$t(n.stage)}">${I0[n.stage]||""}</b></p>${n.what?`<p>${$t(n.what)}</p>`:""}
    ${n.steps?.length?`<ol class="steps">${n.steps.map(s=>`<li><b>${D0(s[0])}</b> ${$t(s[1])}</li>`).join("")}</ol>`:""}${n.next?`<p><b>Next:</b> ${$t(n.next)}</p>`:""}
    ${n.shape?.kind==="stadium"?`<h3>See the traffic</h3><div class="seg two-up"><button data-day="" aria-pressed="${Kt.game?.()!=="cass"}">No game</button><button data-day="cass" aria-pressed="${Kt.game?.()==="cass"}">Game day</button></div>`:""}
    ${e("Reasons given for it",n.pro)}${e("Reasons given against it",n.con)}
    ${n.shape?`<label class="check"><input type="checkbox" data-show="${$t(n.id)}" ${as.has(n.id)?"checked":""}> Show a stand-in on the map</label><p class="note">${$t(n.shape.note||`A plain block ${n.shape.ft} ft tall that fills the whole lot. A real building would be smaller.`)}</p>`:""}
    <p class="src">${(n.links||[]).filter(s=>L0(s[1])).map(s=>`<a href="${$t(s[1])}" target="_blank" rel="noopener">${$t(s[0])}</a>`).join("")}<button class="link" data-edit="${$t(n.id)}">Edit</button></p></section>`).join("")),dt("#info").querySelectorAll("[data-show]").forEach(n=>n.onchange=()=>{n.checked?as.add(n.dataset.show):as.delete(n.dataset.show),Fs()}),dt("#info").querySelectorAll("[data-day]").forEach(n=>n.onclick=()=>{Kt.setGame(n.dataset.day||null),za("plan"),rs()}),dt("#info").querySelectorAll("[data-edit]").forEach(n=>n.onclick=()=>hf(li.find(s=>s.id===n.dataset.edit)))}var Ah=dt("#pins");function JS(){Ah.innerHTML=li.filter(i=>i.p>=0).map(i=>`<button class="pin ${$t(i.stage)}" data-pin="${$t(i.id)}"><i></i><span>${$t(i.short||i.title)}</span></button>`).join(""),Ah.querySelectorAll("[data-pin]").forEach(i=>i.onclick=()=>af(i.dataset.pin))}function cf(){let i=k.mode!=="traffic"||dt("#issues").classList.contains("open");if(Ah.hidden=!i,!!i)for(let t of Ah.children){let e=li.find(r=>r.id===t.dataset.pin);if(!e)continue;let n=e.roof??=Math.max(Me.h(...e.at),...en.list.filter(r=>r.p===e.p).map(r=>r.top));fo.set(e.at[0],n+6,e.at[1]).project(Ce);let s=fo.z<1&&Math.abs(fo.x)<1.02&&Math.abs(fo.y)<1.02;t.style.visibility=s?"":"hidden",s&&(t.style.transform=`translate(${((fo.x+1)/2*innerWidth).toFixed(1)}px,${((1-fo.y)/2*innerHeight).toFixed(1)}px)`)}}var Ba=dt("#issued"),un=i=>dt("#if-"+i),Rh=null,Os=-1,jS=i=>i<0?"":Se[i][2]||Se[i][1];function hf(i){Rh=i||null,dt("#ifh").textContent=i?"Edit this issue":"Add an issue",Os=i?i.p:k.sel?.kind==="lot"?k.sel.p:-1,(i||!un("title").value)&&(un("title").value=i?.title||"",un("what").value=i?.what||"",un("stage").value=i?.stage||"board",un("next").value=i?.next||"",un("link").value=i?.links?.[0]?.[1]||"",un("ft").value=i?.shape?.kind==="block"?i.shape.ft:""),un("lot").value=jS(Os)||un("lot").value,un("ft").closest("label").hidden=i?.shape?.kind==="stadium",dt("#ifdel").hidden=!i,dt("#iferr").textContent=of?"":"Heads up: this view can't save, so changes last only until you reload.",Ba.showModal()}un("lot").oninput=()=>{let i=un("lot").value.trim().toLowerCase();Os=-1,dt("#iflots").innerHTML=i.length<2?"":Se.filter(e=>e[2].toLowerCase().startsWith(i)).slice(0,8).map(e=>`<option value="${$t(e[2])}">`).join("");let t=Se.findIndex(e=>e[2].toLowerCase()===i);t>=0&&(Os=t)};dt("#issuef").onsubmit=async i=>{i.preventDefault();let t=l=>dt("#iferr").textContent=l,e=un("title").value.trim(),n=un("link").value.trim();if(!e)return t("Give it a name first.");if(Os<0){let l=un("lot").value.trim().toLowerCase();Os=Se.findIndex(h=>h[2].toLowerCase()===l)}if(Os<0)return t("Pick an address from the list, or close this and click the lot on the map first.");if(n&&!L0(n))return t("The link has to start with https://");let s=Na(+un("ft").value||0,0,600),r=Rh,o=r?.id||"i"+Date.now().toString(36),a=r?.shape?.kind==="stadium"?r.shape:s?{kind:"block",ft:s}:null,c={title:e,what:un("what").value.trim(),stage:un("stage").value,next:un("next").value.trim(),lot:Se[Os][1],shape:a,date:r?.date||new Date(Date.now()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,10),links:n?[[r?.links?.[0]?.[1]===n?r.links[0][0]:"Source",n],...(r?.links||[]).slice(1)]:[]};if(r?.stage&&r.stage!==c.stage&&(c.date=new Date(Date.now()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,10)),r&&r.title!==e&&(c.short=e),!await N0(o,{...ur[o]||{},...c}))return t("That didn't save. Only people who can edit this page can add issues.");a&&as.add(o),dt("#issuef").reset(),Ba.close(),go(),af(o)};dt("#ifdel").onclick=async()=>{if(dt("#ifdel").dataset.sure!=="1"){dt("#ifdel").dataset.sure="1",dt("#ifdel").textContent="Click again to remove it";return}if(!await N0(Rh.id,{gone:!0})){dt("#iferr").textContent="That didn't save. Only people who can edit this page can remove issues.";return}as.delete(Rh.id),dt("#issuef").reset(),Ba.close(),go()};Ba.addEventListener("close",()=>{delete dt("#ifdel").dataset.sure,dt("#ifdel").textContent="Remove"});dt("#ifx").onclick=()=>Ba.close();async function N0(i,t){if(of)try{await Eh.doc("issues/"+i).set(t)}catch(e){return console.warn(e),!1}return ur={...ur,[i]:t},!0}(async()=>{Eh=await window.claude?.use?.("db"),Eh&&(of=!0,Eh.collection("issues").onSnapshot(i=>{let t={};i.docs.forEach(e=>t[e.id]=e.data()),ur=t,go()},i=>console.warn(i)))})().catch(i=>console.warn(i));var Fa={plan:dt("#plan"),issues:dt("#issues")};function za(i){for(let t in Fa){let e=t===i;Fa[t].classList.toggle("open",e),Fa[t].firstElementChild.setAttribute("aria-expanded",e)}}dt("#planb").onclick=()=>za(Fa.plan.classList.contains("open")?null:"plan");dt("#issueb").onclick=()=>za(Fa.issues.classList.contains("open")?null:"issues");var ks=new F,Uh={fitz:{name:"Fitzpatrick Stadium",tag:"now",x:-1042,z:38,fans:6240,away:.3,lots:[[84,2],[86,2],[88,1.5],[89,1.5],[103,1],[101,1],[87,1]],where:"About 3 in 10 cars are assumed to park at the USM garage, which is off the peninsula, so they are left out."},cass:{name:"Cassidy Point",tag:"proposed",x:-1235,z:1800,fans:1e4,away:0,site:250,near:1500,lots:[[109,3],[110,1],[111,1],[108,3],[98,.6],[95,.6],[94,.6]],where:"The club has talked about 250 spaces on site and about 1,500 in nearby lots. Nothing is final."}},gn=19,QS=2.5,df=.7,H0=.85,tw=800,ze=null,Ga=.7,rn={},ff=null,jn=null,U0=0,ew=In,vn=It.zones.length,Ph=It.gates,Oh=i=>ze?i>=gn-1.5&&i<gn+.1?"arrive":i>=gn+.1&&i<gn+1.95?"play":i>=gn+1.95&&i<gn+3?"leave":null:null,Va={arrive:[gn-.6,"Before","the hour before kickoff"],play:[gn+1,"During","during the game"],leave:[gn+2.3,"After","the hour after the game"]};async function Ih(i,t,e){let n=pa(It,i),s=await Zc(n,It.zones,t,{iters:14,scale:e}),r=It.edges.length,o=new Float64Array(r),a=new Float64Array(r),c=new Uint8Array(r);for(let l=0;l<n.m;l++)s.v[l]/=e,o[n.edge[l]]+=s.v[l],a[n.edge[l]]+=n.cap[l],c[n.edge[l]]|=n.dir[l]>0?1:2;return{g:n,r:s,ev:o,cp:a,both:c,vht:s.vht,lost:s.lost,vmt:It.edges.reduce((l,h,d)=>l+o[d]*e*h.len,0)/1609.34,od:t,k:e}}var G0=i=>ho.map(t=>({g:t,d:Math.hypot(t.spots[0].x-i.x,t.spots[0].z-i.z)})).filter(t=>t.d<tw).sort((t,e)=>t.d-e.d);function nw(i){let t=Uh[i],e=t.fans*Ga/QS,n=e*(1-t.away),s=G0(t);for(let c of bi)c.game=0;let r=s.flatMap(c=>Oi(c.g.e)?[]:c.g.spots).filter(c=>c.rank>=Mh(c.g.area,gn)),o=Math.min(Math.round(r.length*.94),Math.round(n*.5));r.slice(0,o).forEach((c,l)=>c.game=.05+.95*l/o);let a=s.reduce((c,l)=>c+(Oi(l.g.e)?0:l.g.spots.length),0);return{v:t,cars:e,here:n,take:o,all:a,before:a-r.length,off:Math.max(0,n-o-(t.site||0))}}function iw(i,t,e){let n=i.v,s=Jn.slice(),r=yh(e==="arrive"?gn-.6:gn+2.3)/9,o=e==="arrive"?df:H0,a=new Float64Array(vn),c=f=>It.nodes[It.zones[f]].map(m=>m/10);for(let f of G0(n)){let m=f.g.spots.filter(p=>p.game).length;if(!m)continue;let _=-1,g=1e9;for(let p=Ph;p<vn;p++){let x=c(p),y=Math.hypot(x[0]-f.g.spots[0].x,x[1]-f.g.spots[0].z);y<g&&(g=y,_=p)}a[_]+=m}n.site&&(a[112]+=Math.min(n.site,i.here));let l=n.lots.reduce((f,m)=>f+m[1],0);n.lots.forEach(([f,m])=>a[f]+=i.off*m/l);let h=new Float64Array(vn),d=0,u=0;for(let f=0;f<vn;f++){let m=0;for(let _=0;_<vn;_++)m+=e==="arrive"?Jn[f*vn+_]:Jn[_*vn+f];h[f]=m,f<Ph?d+=m:u+=m}for(let f=0;f<vn;f++){let m=f<Ph?.9*h[f]/d:.1*h[f]/u;if(m)for(let _=Ph;_<vn;_++)a[_]&&_!==f&&(s[e==="arrive"?f*vn+_:_*vn+f]+=m*a[_]*o/r)}return{od:s,k:r}}var Ha=new Map;async function O0(i,t){let e=[i,Ga,k.weekend,[...t].join()].join("|"),n=nw(i);if(Ha.has(e))return{...Ha.get(e),c:n};let s={};for(let r of["arrive","leave"]){let{od:o,k:a}=iw(n,i,r),c="base"+a,l=Ha.get(c)||await Ih(new Map,Jn,a);Ha.set(c,l),s[r]={base:l,after:await Ih(t,o,a),k:a}}return Ha.set(e,s),{...s,c:n}}async function Xa(){let i=++U0;if(dt("#plan").classList.add("busy"),await new Promise(s=>setTimeout(s)),!ze)for(let s of bi)s.game=0;let t=k.changes.size?await Ih(k.changes,Jn,1):null,e=ze==="cass"?await O0("fitz",new Map):null,n=ze?await O0(ze,k.changes):{};i===U0&&(ff=t,rn={...n,other:e},dt("#plan").classList.remove("busy"),Lh())}Kt.recalc=Xa;function Lh(){jn=Oh(k.hour);let i=rn[jn];l0(i?i.base:ew),k.after=i?i.after:ff,Kt.k=i?i.k:1,Kt.now=i?[jn==="arrive"?"Normal, 6 PM":"Normal, 9 PM","Cars an hour at this time without a game","Game day"]:null,!k.after&&k.view==="diff"&&(k.view="after"),k.after&&k.want&&(k.view=k.want,k.want=null),Xd(k.view==="before"||!k.after?In:k.after),s0(),_o()}var dr=null,F0=i=>{i==="weekend"!==k.weekend&&(dt("#wk").value=i,dt("#wk").dispatchEvent(new Event("change")))};function pf(i){i&&!ze&&(dr={hour:k.hour,day:k.weekend?"weekend":"weekday",season:k.season,mode:k.mode});let t=ze;if(ze=i,rn={},i){t||(F0("weekend"),/winter|fall/.test(k.season)&&lo("summer")),Oh(k.hour)===null&&vi(Va.arrive[0]),k.want="diff",Us("traffic"),i==="cass"&&(as.add("cassidy"),Fs());let e=Uh[i];ai([[e.x+(sn?0:60),0,e.z-(i==="cass"?230:0)],sn?2100:1500,.82,-.35])}else dr&&(lo(dr.season),F0(dr.day),vi(dr.hour),k.changes.size||Us(dr.mode),dr=null);_o(),Xa(),k.sel?.kind==="lot"&&rs()}var Fi=i=>i>=1e3?Math.round(i/50)*50:i>=95?Math.round(i/10)*10:Math.round(i/5)*5,Dh=(i,t)=>i>20?Math.round((t/i-1)*100):null,V0=i=>i===null?"":Math.abs(i)<1?"about the same":i>=95&&i<115?"about double":i>=115?`${(i/100+1).toFixed(1)} times normal`:`${Math.abs(i)}% ${i>0?"more":"less"}`;Kt.delta=(i,t)=>{let e=Fi(Math.abs(t-i));return e<5?"About the same":`${Ne(e)} ${t>i?"more":"fewer"}${Dh(i,t)===null?"":", "+V0(Dh(i,t))}`};function Nh(i,t){let e=t.k||1,n={},s=(l,h)=>Math.max(0,It.edges[l].v*.09+(h===i?0:h.ev[l]-i.ev[l]))*(h.cp[l]?1:0)*e;It.edges.forEach((l,h)=>{if(l.L<20||/Ramp|Rinv|Rd Inv|Cut|Unnamed|295|Crossover|Z.Rd/.test(l.n))return;let d=s(h,i),u=s(h,t),f=u-d,m=n[l.n]??={n:l.n,up:0,dn:0};f>m.up&&Object.assign(m,{up:f,ua:d,ub:u,ui:h}),f<m.dn&&Object.assign(m,{dn:f,da:d,db:u,di:h})});let r=Object.values(n),o=(l,h)=>Math.abs(h)>=25&&Math.abs(h)>=l*.04,a=r.filter(l=>l.up>=-l.dn&&o(l.ua,l.up)).map(l=>({n:l.n,d:l.up,a:l.ua,b:l.ub,i:l.ui})).sort((l,h)=>h.d-l.d),c=r.filter(l=>-l.dn>l.up&&o(l.da,l.dn)).map(l=>({n:l.n,d:l.dn,a:l.da,b:l.db,i:l.di})).sort((l,h)=>l.d-h.d);return{up:a,down:c,secs:sw(i,t),lost:t.lost}}function k0(i){if(i.times)return i.times;let{g:t,r:e}=i,n=e.trees[e.trees.length-1],s=new Float64Array(vn*vn).fill(-1);for(let r=0;r<vn;r++)for(let o=0;o<vn;o++){if(!Jn[r*vn+o]||r===o)continue;let a=It.zones[o],c=0;for(;a!==It.zones[r];){let l=n[r][a];if(l<0){c=-1;break}c+=e.t[l],a=t.from[l]}s[r*vn+o]=c}return i.times=s}function sw(i,t){let e=k0(i),n=k0(t),s=0,r=0;for(let o=0;o<e.length;o++)e[o]>=0&&n[o]>=0&&(s+=Jn[o]*(n[o]-e[o]),r+=Jn[o]);return s/r}var W0=i=>{let t=Math.abs(i);return t<60?`${Math.round(t)} seconds`:`${(t/60).toFixed(t<600?1:0)} minutes`};function rw(i,t){if(t)return i.secs>12?["more","More traffic across the peninsula"]:i.up.length?["more","More traffic near the stadium"]:["same","No real change"];let e=i.secs,n=i.up.length,s=i.down.length;return e>3?["more",e>25?"A lot more traffic":"More traffic"]:e<-3?["less","Less traffic"]:["same",n||s?"About the same overall, but it moves around":"No real change"]}function X0(){let i=rn[jn],t=[],e=c=>c.length>1?c.slice(0,-1).join(", ")+" and "+c[c.length-1]:c[0]||"",n=c=>`<b>${$t(c.n)}</b>`;if(!k.after)return ze&&jn==="play"?{v:["same","Roads are close to normal"],p:["Most fans are in their seats, so few extra cars are moving.",B0()]}:ze?{v:["same","No game traffic right now"],p:["Kickoff is at 7 PM. Cars start arriving around 5:30 and are mostly gone by 10."]}:null;let s=Nh(In,k.after),r=rw(s,!!i),o=Math.abs(s.secs)<3;i&&t.push(`In ${Va[jn][2]}, about <b>${Ne(Fi(rn.c.here*(jn==="arrive"?df:H0)))} extra cars</b> ${jn==="arrive"?"head for":"leave"} ${$t(rn.c.v.name)}.`),o?i?t.push("Away from the stadium, an ordinary trip takes about as long as usual."):(s.up.length||s.down.length)&&t.push("Drivers find other ways around, so the average trip takes about as long as before."):t.push(`An ordinary trip takes about ${W0(s.secs)} ${s.secs>0?"longer":"less"}.`),s.up[0]&&t.push(`${n(s.up[0])} gets the busiest bump: about ${Ne(Fi(s.up[0].d))} more cars an hour${Dh(s.up[0].a,s.up[0].b)===null?"":` (${V0(Dh(s.up[0].a,s.up[0].b))})`}.`),s.down[0]&&!i&&t.push(`${e(s.down.slice(0,2).map(n))} ${s.down.length>1?"get":"gets"} quieter.`),s.lost>1&&t.push(`About ${Ne(Fi(s.lost))} trips an hour can't get where they're going by car.`);let a=[...k.changes.keys()].filter(Oi).flatMap(c=>os.get(c)||[]).reduce((c,l)=>c+l.spots.length,0);return a&&t.push(`About ${Ne(Fi(a))} curb parking spaces are lost.`),i&&t.push(B0()),{v:r,p:t,c:s}}function B0(){let i=rn.c;if(!i)return"";let t=Math.round(i.before/i.all*100),e=Math.round((i.before+i.take)/i.all*100);return`Street parking within a 10-minute walk goes from ${t}% to <b>${e}% full</b>. About ${Ne(Fi(i.off))} more cars need a lot or garage.${i.v.near&&i.off>i.v.near*1.05?` That is about ${Ne(Fi(i.off-i.v.near))} more than the 1,500 nearby spaces the club has talked about.`:""}`}function ow(){if(ze!=="cass"||!rn.other||!rn.arrive)return"";let i=Nh(rn.other.arrive.base,rn.other.arrive.after),t=Nh(rn.arrive.base,rn.arrive.after),e=(n,s,r)=>`<tr><th scope="row">${n}</th><td>${Ne(Fi(r.here*df))}</td><td>${s.secs<3?"Almost none":"+"+W0(s.secs).replace(" seconds"," sec").replace(" minutes"," min")}</td><td>${$t(s.up[0]?.n||"None")}</td></tr>`;return`<h3>Hour before kickoff, side by side</h3><table class="vs"><thead><tr><th></th><th>Extra cars</th><th>Added to a trip</th><th>Hit hardest</th></tr></thead><tbody><tr><th scope="row">No game</th><td>0</td><td>None</td><td>None</td></tr>${e("Fitzpatrick, now",i,rn.other.c)}${e("Cassidy Point",t,rn.c)}</tbody></table>`}var z0=[["Make State and High two-way","The city endorsed this in October 2024",i=>/^(State St|High St)$/.test(i.n)&&!(i.lf&&i.lb),"two","State and High two-way"],["Close Commercial Street","See where waterfront traffic goes",i=>i.n==="Commercial St","closed","Commercial St closed"],["Close Exchange Street","An Old Port block for walking only",i=>i.n==="Exchange St","closed","Exchange St closed"]];function _o(){let i=dt("#planbody"),t=k.labels.length+(ze?1:0);dt("#count").textContent=t||"",dt("#count").hidden=!t;let e=k.changes.size&&!ff||ze&&!rn.arrive,n=!e&&X0(),s=(d,u,f)=>`<div class="seg" role="group">${u.map(([m,_])=>`<button data-${d}="${m}" aria-pressed="${m===f}">${_}</button>`).join("")}</div>`,r=(d,u)=>`<li><button data-street="${d.i}"><span>${$t(d.n)}</span><i><u class="${d.d>0?"up":"dn"}" style="width:${Math.max(4,Math.abs(d.d)/u*100)}%"></u></i><b>${Ne(Fi(Math.abs(d.d)))} ${d.d>0?"more":"fewer"}</b></button></li>`,o=n?.c,a=o?Math.max(1,o.up[0]?.d||0,-(o.down[0]?.d||0)):1,c=`<h3>Hearts of Pine game day</h3>${s("game",[["","No game"],["fitz","Fitzpatrick"],["cass","Cassidy Pt"]],ze||"")}`;i.innerHTML=`
    ${ze?c+s("phase",Object.entries(Va).map(([d,u])=>[d,u[1]]),jn):""}
    ${k.labels.length?`<ul class="chgs">${k.labels.map((d,u)=>`<li>${$t(d.text)}<button data-rm="${u}" aria-label="Remove ${$t(d.text)}"><svg viewBox="0 0 20 20"><path d="M5 5l10 10M15 5L5 15"/></svg></button></li>`).join("")}</ul>`:""}
    ${e?'<p class="lead" role="status">Rerouting traffic\u2026</p>':""}
    ${n?`<div class="story ${n.v[0]}" role="status"><h3>${n.v[0]==="more"?"\u25B2 ":n.v[0]==="less"?"\u25BC ":""}${n.v[1]}</h3>${n.p.filter(Boolean).map(d=>`<p>${d}</p>`).join("")}</div>`:""}
    ${k.after&&!e?`${s("view",[["before","Normal"],["after",ze?"Game day":"With change"],["diff","Difference"]],k.view)}
      ${o.up.length?`<h3>Busier streets</h3><ul class="bars2">${o.up.slice(0,5).map(d=>r(d,a)).join("")}</ul>`:""}${o.down.length?`<h3>Quieter streets</h3><ul class="bars2">${o.down.slice(0,4).map(d=>r(d,a)).join("")}</ul>`:""}
      ${o.up.length||o.down.length?`<small>Cars an hour on the block that changes most, ${rn[jn]?Va[jn][2]:"at the busiest time of day"}.</small>`:""}`:""}
    ${ze?`${e?"":ow()}<label class="rng">Fans who come by car <b>${Math.round(Ga*100)}%</b><input type="range" id="share" min="20" max="95" step="5" value="${Math.round(Ga*100)}"></label>
      <p class="note">${ze==="fitz"?"A sold-out game as things are today, with 6,240 fans.":"A full house of 10,000 at the proposed stadium. On days without a game, a stadium adds almost no cars."} ${Uh[ze].where} Nobody has published how many fans drive, so that slider is a guess. Backups at lights and crowds crossing streets aren't modeled, so real delays could be longer.</p>`:`${c}${k.labels.length?"":'<p class="lead">Compare a normal night with a game today, or at the proposed stadium.</p>'}`}
    ${k.labels.length?"":`<h3>Street changes</h3><p class="lead">Pick one, or click any street.</p><ul class="pre">${z0.map((d,u)=>`<li><button data-pre="${u}"><strong>${d[0]}</strong><span>${d[1]}</span></button></li>`).join("")}</ul>`}
    ${k.after?'<p class="note"><strong>An estimate, not a forecast.</strong> It assumes people still make the same trips by car and take the quickest way.</p>':""}`;let l=(d,u)=>i.querySelectorAll(d).forEach(f=>f.onclick=()=>u(f));l("[data-pre]",d=>{let u=z0[d.dataset.pre];k.want="diff",vh(It.edges.flatMap((f,m)=>u[2](f)?[m]:[]),u[3],u[4]),Us("traffic")}),l("[data-rm]",d=>{let u=k.labels[d.dataset.rm];k.undo=(k.undo||[]).concat([[new Map(k.changes),k.labels.slice()]]),u.ids.forEach(f=>k.changes.delete(f)),k.labels=k.labels.filter(f=>f!==u),k.want=k.view==="diff"?"diff":null,Xa()}),l("[data-view]",d=>{k.view=d.dataset.view,k.mode!=="traffic"&&Us("traffic"),Lh()}),l("[data-game]",d=>pf(d.dataset.game||null)),l("[data-phase]",d=>{k.want="diff",vi(Va[d.dataset.phase][0]),Oh(k.hour)===jn&&Lh()}),l("[data-street]",d=>{let u=+d.dataset.street,f=It.edges[u].P,m=f[f.length>>1];Ui({kind:"street",e:u}),ai([[m[0],0,m[1]],700,.9,Be.getAzimuthalAngle()])});let h=dt("#share");h&&(h.oninput=()=>h.previousElementSibling.textContent=h.value+"%",h.onchange=()=>{Ga=h.value/100,k.want=k.view==="diff"?"diff":null,Xa()}),aw(o)}Kt.panel=_o;var Wa=[];function aw(i){let t=dt("#tags");if(Wa=i&&k.view==="diff"&&k.mode==="traffic"?[...i.up.slice(0,4),...i.down.slice(0,3)]:[],ze&&k.mode==="traffic"){let n=Uh[ze];Wa.unshift({here:[n.x,n.z],n:n.name})}t.innerHTML=Wa.map(n=>n.here?`<span class="here"><b>${$t(n.n)}</b>Kickoff 7 PM</span>`:`<span class="${n.d>0?"up":"dn"}"><b>${n.d>0?"\u25B2":"\u25BC"} ${Ne(Fi(Math.abs(n.d)))} ${n.d>0?"more":"fewer"}</b>${$t(n.n)}</span>`).join("")}function lw(){let i=dt("#tags");if(i.hidden=!Wa.length||k.mode!=="traffic",i.hidden)return;let t=[];Wa.forEach((e,n)=>{let s=It.edges[e.i],r=s?s.P.length>>1:0,o=i.children[n];e.here?ks.set(e.here[0],Me.h(...e.here)+16,e.here[1]):ks.set(s.P[r][0],s.y[r]+4,s.P[r][1]),ks.project(Ce);let a=(ks.x+1)/2*innerWidth,c=(1-ks.y)/2*innerHeight,l=ks.z<1&&Math.abs(ks.x)<1&&Math.abs(ks.y)<1&&!t.some(h=>Math.abs(h[0]-a)<118&&Math.abs(h[1]-c)<44);o.style.visibility=l?"":"hidden",l&&(t.push([a,c]),o.style.transform=`translate(${a.toFixed(1)}px,${c.toFixed(1)}px) translate(-50%,-100%)`)})}Kt.gameParking=(i,t)=>ze&&i.game>0&&(t>=gn-1.5&&t<gn+1.95?(t-gn+1.5)/1.4>i.game:t>=gn+1.95&&t<gn+2.8&&(t-gn-1.95)/.8<i.game);Kt.game=()=>ze;Kt.setGame=pf;function $0(){ze&&Oh(k.hour)!==jn&&!dt("#plan").classList.contains("busy")&&rn.arrive&&((k.view==="after"||!k.after)&&(k.want="diff"),Lh()),lw()}dt("#wk").addEventListener("change",()=>{ze&&rn.arrive&&Xa()});document.querySelectorAll("[data-mode]").forEach(i=>i.addEventListener("click",()=>k.after&&_o()));var q0={compare:Nh,simulate:Ih,setGame:pf,story:X0,get sims(){return rn}};var yf={};Vh(yf,{fillLots:()=>kh,lotParking:()=>xf,lotsFrame:()=>_f,spaces:()=>Fh});var j0=await hr("lots.json");await co;var hw=["#83888a","#b3a994","#8e9292","#b9b09c","#7f8587"].map(Zt),uw=[.3,.28,.24,.22,.26],dw=Zt("#e6e4dc"),fw=Zt("#dcb548"),pw=[.1,.08,.07,.07,.08,.12,.22,.42,.64,.76,.8,.81,.8,.8,.78,.74,.66,.54,.44,.38,.31,.24,.18,.13],mw=[.88,.9,.9,.9,.9,.87,.78,.62,.5,.45,.43,.43,.44,.44,.46,.52,.6,.7,.76,.8,.83,.85,.87,.88],gw=(i,t)=>{let e=Math.floor(t)%24;return i[e]+(i[(e+1)%24]-i[e])*(t-Math.floor(t))},Fh=[],gf=new Qe,Q0=new be,mf=new be,xo=260,qa=new Map,_w=new te,Y0=new Le,xw=new F,yw=new F(1,1,1),vw=new F(0,1,0);for(let[i,t]of j0.ground){let e=[];for(let n=0;n<t.length;n+=2)e.push([t[n]/10,t[n+1]/10]);or(Q0,e,uw[i],hw[i],Me,sn?18:9)}for(let[i,t,e,n,s,r,o,a,c]of j0.rows){let l=t/10,h=e/10,d=[n/100,s/100],u=r/10*Math.PI/180,f=[Math.cos(u),Math.sin(u)],m=a/10,_=i===2?fw:dw;if(i){for(let x=0;x<=o;x++){let y=[l+d[0]*x,h+d[1]*x];Di(mf,[y,[y[0]+f[0]*m,y[1]+f[1]*m]],.12,.36,_,Me)}c===1&&Di(mf,[[l+f[0]*m,h+f[1]*m],[l+d[0]*o+f[0]*m,h+d[1]*o+f[1]*m]],.12,.36,_,Me)}let g=qd(l+d[0]*o/2+f[0]*m/2,h+d[1]*o/2+f[1]*m/2),p=g>=0&&/home|apartment|resid|condo|family/i.test(Sa(Se[g][3]).name);for(let x=0;x<o;x++){let y=Fh.length,v=uo(y+4e3),M=l+d[0]*(x+.5)+f[0]*(m/2+(v-.5)*.5),S=h+d[1]*(x+.5)+f[1]*(m/2+(v-.5)*.5),b=Me.h(M,S)+.28,w=uo(y+9e3)<.2?Math.PI:0,R=Math.atan2(Me.h(M+f[0]*2,S+f[1]*2)-Me.h(M-f[0]*2,S-f[1]*2),4)*(w?-1:1);Y0.setFromAxisAngle(vw,-u+w+(v-.5)*.05).multiply(new Le().setFromAxisAngle(new F(0,0,1),R));let A={x:M,z:S,p:g,home:p,painted:!!i,rank:uo(y+77),m:_w.compose(xw.set(M,b,S),Y0,yw).toArray(),c:is.paint().toArray()},N=`${Math.floor(M/xo)},${Math.floor(S/xo)}`;Fh.push(A),(qa.get(N)||qa.set(N,{x:(Math.floor(M/xo)+.5)*xo,z:(Math.floor(S/xo)+.5)*xo,all:[]}).get(N)).all.push(A)}}var t_=(i,t)=>{let e=new oe(i.build(),t);return e.receiveShadow=!0,gf.add(e),e},$a=new re({vertexColors:!0,roughness:.95}),bw=new re({color:"#b2b8b8",roughness:.95});io($a,.6);var Z0=t_(Q0,$a),Mw=t_(mf,new re({vertexColors:!0,roughness:.9,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}));for(let i of qa.values())i.mesh=new Tn(Vn.geometry,Vn.material,i.all.length),i.mesh.frustumCulled=!1,i.mesh.receiveShadow=!0,i.mesh.castShadow=!sn,i.mesh.setColorAt(0,new Pt),gf.add(i.mesh);Ke.add(gf);var Sw=i=>gw(i.home?mw:pw,k.hour)*(k.weekend&&!i.home?.72:1),K0="",J0=null;function kh(){for(let i of qa.values()){let t=0;for(let e of i.all)e.rank<Sw(e)&&!Kt.covered?.(e.x,e.z)&&(i.mesh.instanceMatrix.array.set(e.m,t*16),i.mesh.instanceColor.array.set(e.c,t*3),t++);i.mesh.count=t,i.mesh.instanceMatrix.needsUpdate=i.mesh.instanceColor.needsUpdate=!0}}function _f(i,t){let e=`${Math.round(k.hour*8)},${k.weekend}`;e!==K0&&(K0=e,kh()),J0!==k.mode&&(J0=k.mode,Z0.material=k.mode==="model"?$a:bw);let n=/model|traffic|parking/.test(k.mode);Z0.visible=n,Mw.visible=n&&i<1500;let s=n&&i<3600,r=sn?900:2600;for(let o of qa.values())o.mesh.visible=s&&Math.hypot(o.x-t.x,o.z-t.z)<r+i*.4;$a.emissive.set("#b98552"),$a.emissiveIntensity=nn.night.value*.07}function xf(i){let t=Fh.filter(n=>n.p===i);if(!t.length)return"";let e=t.some(n=>n.painted);return Te("Parking spaces off the street",`About ${Ne(t.length)}`,"o",e?"Counted from lines in the 2022 aerial photo":"A guess from the size of the lot. No painted lines show in the photo")}var ww=["east","southeast","south","southwest","west","northwest","north","northeast"],Bh=(i,t)=>ww[Math.round(Math.atan2(t,i)/Math.PI*4+8)%8],vf=i=>{let t=i.P,e=t[0],n=t[t.length-1];return[n[0]-e[0],n[1]-e[1]]},zh=3,e_=i=>It.edges.flatMap((t,e)=>t.n===It.edges[i].n?[e]:[]);function Ew(i,t,e){let n=1/0,s=i.L/2;for(let r=0;r<i.P.length-1;r++){let[o,a]=i.P[r],[c,l]=i.P[r+1],h=c-o,d=l-a,u=h*h+d*d||1,f=Math.min(1,Math.max(0,((t-o)*h+(e-a)*d)/u)),m=(o+h*f-t)**2+(a+d*f-e)**2;m<n&&(n=m,s=i.S[r]+Math.sqrt(u)*f)}return s}var Ya=(i,t)=>`${i} lane${i>1?"s":""} ${t}`;function Tw(i,t,e){let n=It.edges[i],s=k.whole?e_(i):[i],r=vf(n),[o,a]=[Bh(...r),Bh(-r[0],-r[1])];k.undo=(k.undo||[]).concat([[new Map(k.changes),k.labels.slice()]]).slice(-20);for(let u of s){let f=vf(It.edges[u]),m=f[0]*r[0]+f[1]*r[1]>=0===t,_=Zn(It.edges[u],k.changes.get(u)),g=Zn(It.edges[u]),p=m?_.f&&Math.min(zh,Math.max(1,_.f+e)):_.f,x=m?_.b:_.b&&Math.min(zh,Math.max(1,_.b+e));p===_.f&&x===_.b||(p===g.f&&x===g.b?k.changes.delete(u):k.changes.set(u,`L${p},${x}`))}let c=Zn(n,k.changes.get(i)),l=t?c.f:c.b,h=t?o:a,d=k.whole&&s.length>1?`${n.n}: ${Ya(l,h)} along the street`:`${n.n}: ${c.b?c.f?c.f===c.b?`${Ya(c.f,"each way")}`:`${c.f} ${o}, ${c.b} ${a}`:Ya(c.b,a):Ya(c.f,o)}${s.length===1&&e_(i).length>1?" (one block)":""}`;k.labels=k.labels.filter(u=>!u.ids.some(f=>s.includes(f))),s.some(u=>k.changes.has(u))&&k.labels.push({ids:s.filter(u=>k.changes.has(u)),text:d}),Kt.recalc?.()}function n_(i){let t=i.e,e=It.edges[t],n=document.querySelector("#info section"),s=Ae;if(!n||!s?.sim)return;let r=Zn(e,k.changes.get(t)),o=vf(e),a=[[!0,Bh(...o),r.f],[!1,Bh(-o[0],-o[1]),r.b]].filter(y=>y[2]>0);if(!a.length)return;let c=Math.max(e.lf+e.lb,Math.min(2*zh,Math.floor(e.w/3.2))),l=(y,v,M,S,b)=>`<button data-live="${y}" aria-pressed="${!!M}"${b?` aria-label="${b}"`:""}${S?" disabled":""}>${v}</button>`,h=a.map(([y,v,M])=>`<span>${Ya(M,v)}</span>`+l(`${y?"f":"b"}-`,"\u2212",!1,M<=1,`One fewer lane heading ${v}`)+l(`${y?"f":"b"}+`,"+",!1,M>=zh||r.f+r.b>=c,`One more lane heading ${v}`)).join(""),d=a.map(([y,v])=>{let M=s.blocked(t,y),S=s.canBlock(t,y);return l(`x${y?"f":"b"}`,`${M?S?"Close another lane":"Lane closed":"Close a lane"} heading ${v}`,M,!S)}).join(""),u=a.some(([y])=>s.blocked(t,y)),f=a.some(([y])=>s.canBlock(t,y))||u,m=s.live.limits.get(t),_=e.sp,g=[...new Set([_-10,_-5,_,_+5,_+10].filter(y=>y>=10&&y<=70))];n.insertAdjacentHTML("afterend",`<div id="live"><section><h3>Lanes</h3><div class="opts" style="grid-template-columns:minmax(0,1fr) 52px 52px;align-items:center">${h}</div></section>
<section><h3>Crash or roadwork</h3><div class="opts" style="grid-template-columns:1fr">${d}</div>${u?'<button class="link" data-live="clear">Clear the cones</button>':""}<small style="margin-top:6px">${f?"Only cars already driving react. Their routes stay the same.":"Cones need a block with two lanes one way. Use Closed instead."}</small></section>
<section><h3>Speed limit <span>Posted ${_} mph</span></h3><div class="opts" style="grid-template-columns:repeat(${g.length},1fr)">${g.map(y=>l(`s${y}`,`${y}`,(m||_)===y,!1,`${y} mph`)).join("")}</div></section></div>`);let p=document.getElementById("live"),x=i.x==null?null:Ew(e,i.x,i.z);p.querySelectorAll("[data-live]").forEach(y=>y.onclick=()=>{let v=y.dataset.live;if(v==="clear")s.clearBlocks(t);else if(v[0]==="x")s.blockLane(t,v[1]==="f",x);else if(v[0]==="s")s.setLimit(t,+v.slice(1)===_?null:+v.slice(1));else{Tw(t,v[0]==="f",v[1]==="+"?1:-1);return}rs()})}Kt.card=i=>{i?.kind==="lot"&&i.p>=0&&(rf(i),lf(i),dt("#info dl")?.insertAdjacentHTML("beforeend",xf(i.p))),i?.kind==="street"&&dt("#info section:last-child").insertAdjacentHTML("beforebegin",`<section>${ro("Street parking","Signs from the city, the rest estimated")}<dl id="parkhere">${Oa(i.e)}</dl></section>`),i?.kind==="street"&&n_(i),mo&&Fs()};Kt.legend=i=>i==="heights"?sf():jd();Kt.changed=()=>{Ua(),Da()};Kt.frame=(i,t)=>{$0(),Kd(i,t),cf(),_f(t,Ce.position)};Kt.ghosts=()=>kh();dt("#info").addEventListener("change",i=>{i.target.id==="whole"&&(dt("#parkhere").innerHTML=Oa(k.sel.e))});Ua();go();_o();Object.assign(window.twin,{lots:yf,parking:Qd,planning:uf,games:q0});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
