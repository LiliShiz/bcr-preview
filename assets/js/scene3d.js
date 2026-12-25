/*! three.js r187 (c) 2010-2026 three.js authors, MIT License. BC-RISE v3d scene. */
(()=>{var to={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},eo={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Df=0,Zu=1,Lf=2;var bo=1,Nf=2,Ta=3,no=0,Ji=1,Wi=2,Xi=0,Ea=1,io=2,Ku=3,Ju=4,rh=5;var zs=100,Uf=101,Ff=102,Of=103,Bf=104,wo=200,zf=201,kf=202,Gf=203,$u=204,ju=205,Ml=206,Vf=207,Sl=208,Hf=209,Wf=210,Xf=211,qf=212,Yf=213,Zf=214,Cc=0,Rc=1,Pc=2,aa=3,Ic=4,Dc=5,Lc=6,Nc=7,Qu=0,Kf=1,Jf=2,dr=0,bl=1,wl=2,Tl=3,To=4,El=5,Al=6,Cl=7;var td=300,Eo=301,Aa=302,oh=303,ah=304,Os=1e3,hr=1001,Uc=1002,Ai=1003,$f=1004;var Rl=1005;var ps=1006,lh=1007;var er=1008;var os=1009,ed=1010,nd=1011,Ca=1012,ch=1013,nr=1014,ks=1015,hi=1016,hh=1017,uh=1018,Pr=1020,id=35902,sd=35899,rd=1021,od=1022,Rs=1023,Tr=1026,ir=1027,dh=1028,fh=1029,so=1030,ph=1031;var mh=1033,Pl=33776,Il=33777,Dl=33778,Ll=33779,gh=35840,xh=35841,_h=35842,vh=35843,yh=36196,Mh=37492,Sh=37496,bh=37488,wh=37489,Nl=37490,Th=37491,Eh=37808,Ah=37809,Ch=37810,Rh=37811,Ph=37812,Ih=37813,Dh=37814,Lh=37815,Nh=37816,Uh=37817,Fh=37818,Oh=37819,Bh=37820,zh=37821,kh=36492,Gh=36494,Vh=36495,Hh=36283,Wh=36284,Ul=36285,Xh=36286;var ja=2300,Fc=2301,Ec=2302,zu=2303,ku=2400,Gu=2401,Vu=2402;var jf=3200;var Fl=0,Qf=1,Ir="",ds="srgb",vo="srgb-linear",Qa="linear",Fn="srgb";var Ac=7680;var tp=519,ep=512,np=513,ip=514,ad=515,sp=516,rp=517,ld=518,cd=519,hd=35044,Ol=35048;var ud="300 es",Fs=2e3,la=2001;function m0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function g0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function tl(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function op(){let i=tl("canvas");return i.style.display="block",i}var Jd={},ca=null;function el(...i){let t="THREE."+i.shift();ca?ca("log",t,...i):console.log(t,...i)}function ap(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ke(...i){i=ap(i);let t="THREE."+i.shift();if(ca)ca("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ke(...i){i=ap(i);let t="THREE."+i.shift();if(ca)ca("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ka(...i){let t=i.join(" ");t in Jd||(Jd[t]=!0,ke(...i))}function lp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var cp={[Cc]:Cc,[Pc]:Lc,[Ic]:Ic,[aa]:Dc,[Rc]:Rc,[Lc]:Pc,[Nc]:Nc,[Dc]:aa},Qs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},ts=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],$d=1234567,Ja=Math.PI/180,ha=180/Math.PI;function ro(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ts[i&255]+ts[i>>8&255]+ts[i>>16&255]+ts[i>>24&255]+"-"+ts[t&255]+ts[t>>8&255]+"-"+ts[t>>16&15|64]+ts[t>>24&255]+"-"+ts[e&63|128]+ts[e>>8&255]+"-"+ts[e>>16&255]+ts[e>>24&255]+ts[n&255]+ts[n>>8&255]+ts[n>>16&255]+ts[n>>24&255]).toLowerCase()}function _n(i,t,e){return Math.max(t,Math.min(e,i))}function dd(i,t){return(i%t+t)%t}function x0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function _0(i,t,e){return i!==t?(e-i)/(t-i):0}function $a(i,t,e){return(1-e)*i+e*t}function v0(i,t,e,n){return $a(i,t,1-Math.exp(-e*n))}function y0(i,t=1){return t-Math.abs(dd(i,t*2)-t)}function M0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function S0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function b0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function w0(i,t){return i+Math.random()*(t-i)}function T0(i){return i*(.5-Math.random())}function E0(i){i!==void 0&&($d=i);let t=$d+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function A0(i){return i*Ja}function C0(i){return i*ha}function R0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function P0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function fd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function I0(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),m=r((t-n)/2),d=o((t-n)/2),u=r((n-t)/2),_=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*m,c*d,a*l);break;case"YZY":i.set(c*d,a*h,c*m,a*l);break;case"ZXZ":i.set(c*m,c*d,a*h,a*l);break;case"XZX":i.set(a*h,c*_,c*u,a*l);break;case"YXY":i.set(c*u,a*h,c*_,a*l);break;case"ZYZ":i.set(c*_,c*u,a*h,a*l);break;default:ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function qh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function pd(i,t){if(t.constructor===Float32Array)return i;let e=qh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function md(i,t){if(t.constructor===Float32Array)return i;let e=qh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var ui={DEG2RAD:Ja,RAD2DEG:ha,generateUUID:ro,clamp:_n,euclideanModulo:dd,mapLinear:x0,inverseLerp:_0,lerp:$a,damp:v0,pingpong:y0,smoothstep:M0,smootherstep:S0,randInt:b0,randFloat:w0,randFloatSpread:T0,seededRandom:E0,degToRad:A0,radToDeg:C0,isPowerOfTwo:R0,ceilPowerOfTwo:P0,floorPowerOfTwo:fd,setQuaternionFromProperEuler:I0,normalize:md,denormalize:pd},Md=class Md{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=_n(this.x,t.x,e.x),this.y=_n(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=_n(this.x,t,e),this.y=_n(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_n(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(_n(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Md.prototype.isVector2=!0;var ie=Md,Ci=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],m=n[s+3],d=r[o+0],u=r[o+1],_=r[o+2],S=r[o+3];if(m!==S||c!==d||l!==u||h!==_){let x=c*d+l*u+h*_+m*S;x<0&&(d=-d,u=-u,_=-_,S=-S,x=-x);let p=1-a;if(x<.9995){let M=Math.acos(x),A=Math.sin(M);p=Math.sin(p*M)/A,a=Math.sin(a*M)/A,c=c*p+d*a,l=l*p+u*a,h=h*p+_*a,m=m*p+S*a}else{c=c*p+d*a,l=l*p+u*a,h=h*p+_*a,m=m*p+S*a;let M=1/Math.sqrt(c*c+l*l+h*h+m*m);c*=M,l*=M,h*=M,m*=M}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=m}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],m=r[o],d=r[o+1],u=r[o+2],_=r[o+3];return t[e]=a*_+h*m+c*u-l*d,t[e+1]=c*_+h*d+l*m-a*u,t[e+2]=l*_+h*u+a*d-c*m,t[e+3]=h*_-a*m-c*d-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),m=a(r/2),d=c(n/2),u=c(s/2),_=c(r/2);switch(o){case"XYZ":this._x=d*h*m+l*u*_,this._y=l*u*m-d*h*_,this._z=l*h*_+d*u*m,this._w=l*h*m-d*u*_;break;case"YXZ":this._x=d*h*m+l*u*_,this._y=l*u*m-d*h*_,this._z=l*h*_-d*u*m,this._w=l*h*m+d*u*_;break;case"ZXY":this._x=d*h*m-l*u*_,this._y=l*u*m+d*h*_,this._z=l*h*_+d*u*m,this._w=l*h*m-d*u*_;break;case"ZYX":this._x=d*h*m-l*u*_,this._y=l*u*m+d*h*_,this._z=l*h*_-d*u*m,this._w=l*h*m+d*u*_;break;case"YZX":this._x=d*h*m+l*u*_,this._y=l*u*m+d*h*_,this._z=l*h*_-d*u*m,this._w=l*h*m-d*u*_;break;case"XZY":this._x=d*h*m-l*u*_,this._y=l*u*m-d*h*_,this._z=l*h*_+d*u*m,this._w=l*h*m+d*u*_;break;default:ke("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],m=e[10],d=n+a+m;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-c)*u,this._y=(r-l)*u,this._z=(o-s)*u}else if(n>a&&n>m){let u=2*Math.sqrt(1+n-a-m);this._w=(h-c)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+l)/u}else if(a>m){let u=2*Math.sqrt(1+a-n-m);this._w=(r-l)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(c+h)/u}else{let u=2*Math.sqrt(1+m-n-a);this._w=(o-s)/u,this._x=(r+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(_n(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Sd=class Sd{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(jd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(jd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),m=2*(r*n-o*e);return this.x=e+c*l+o*m-a*h,this.y=n+c*h+a*l-r*m,this.z=s+c*m+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=_n(this.x,t.x,e.x),this.y=_n(this.y,t.y,e.y),this.z=_n(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=_n(this.x,t,e),this.y=_n(this.y,t,e),this.z=_n(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_n(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return pu.copy(this).projectOnVector(t),this.sub(pu)}reflect(t){return this.sub(pu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(_n(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Sd.prototype.isVector3=!0;var P=Sd,pu=new P,jd=new Ci,bd=class bd{constructor(t,e,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],m=n[7],d=n[2],u=n[5],_=n[8],S=s[0],x=s[3],p=s[6],M=s[1],A=s[4],v=s[7],I=s[2],R=s[5],g=s[8];return r[0]=o*S+a*M+c*I,r[3]=o*x+a*A+c*R,r[6]=o*p+a*v+c*g,r[1]=l*S+h*M+m*I,r[4]=l*x+h*A+m*R,r[7]=l*p+h*v+m*g,r[2]=d*S+u*M+_*I,r[5]=d*x+u*A+_*R,r[8]=d*p+u*v+_*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],m=h*o-a*l,d=a*c-h*r,u=l*r-o*c,_=e*m+n*d+s*u;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/_;return t[0]=m*S,t[1]=(s*l-h*n)*S,t[2]=(a*n-s*o)*S,t[3]=d*S,t[4]=(h*e-s*c)*S,t[5]=(s*r-a*e)*S,t[6]=u*S,t[7]=(n*c-l*e)*S,t[8]=(o*e-n*r)*S,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return Ka("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(mu.makeScale(t,e)),this}rotate(t){return Ka("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(mu.makeRotation(-t)),this}translate(t,e){return Ka("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(mu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};bd.prototype.isMatrix3=!0;var nn=bd,mu=new nn,Qd=new nn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),tf=new nn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function D0(){let i={enabled:!0,workingColorSpace:vo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Fn&&(s.r=wr(s.r),s.g=wr(s.g),s.b=wr(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Fn&&(s.r=oa(s.r),s.g=oa(s.g),s.b=oa(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ir?Qa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[vo]:{primaries:t,whitePoint:n,transfer:Qa,toXYZ:Qd,fromXYZ:tf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ds},outputColorSpaceConfig:{drawingBufferColorSpace:ds}},[ds]:{primaries:t,whitePoint:n,transfer:Fn,toXYZ:Qd,fromXYZ:tf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ds}}}),i}var Sn=D0();function wr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function oa(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Vo,Oc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Vo===void 0&&(Vo=tl("canvas")),Vo.width=t.width,Vo.height=t.height;let s=Vo.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Vo}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=tl("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=wr(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(wr(e[n]/255)*255):e[n]=wr(e[n]);return{data:e,width:t.width,height:t.height}}else return ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},L0=0,ua=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:L0++}),this.uuid=ro(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(gu(s[o].image)):r.push(gu(s[o]))}else r=gu(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function gu(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?Oc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ke("Texture: Unable to serialize Texture."),{})}var N0=0,xu=new P,ms=class i extends Qs{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=hr,s=hr,r=ps,o=er,a=Rs,c=os,l=i.DEFAULT_ANISOTROPY,h=Ir){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:N0++}),this.uuid=ro(),this.name="",this.source=new ua(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(xu).x}get height(){return this.source.getSize(xu).y}get depth(){return this.source.getSize(xu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ke(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ke(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==td)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Os:t.x=t.x-Math.floor(t.x);break;case hr:t.x=t.x<0?0:1;break;case Uc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Os:t.y=t.y-Math.floor(t.y);break;case hr:t.y=t.y<0?0:1;break;case Uc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ms.DEFAULT_IMAGE=null;ms.DEFAULT_MAPPING=td;ms.DEFAULT_ANISOTROPY=1;var wd=class wd{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],m=c[8],d=c[1],u=c[5],_=c[9],S=c[2],x=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(m-S)<.01&&Math.abs(_-x)<.01){if(Math.abs(h+d)<.1&&Math.abs(m+S)<.1&&Math.abs(_+x)<.1&&Math.abs(l+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(l+1)/2,v=(u+1)/2,I=(p+1)/2,R=(h+d)/4,g=(m+S)/4,b=(_+x)/4;return A>v&&A>I?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=R/n,r=g/n):v>I?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=R/s,r=b/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=g/r,s=b/r),this.set(n,s,r,e),this}let M=Math.sqrt((x-_)*(x-_)+(m-S)*(m-S)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(x-_)/M,this.y=(m-S)/M,this.z=(d-h)/M,this.w=Math.acos((l+u+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=_n(this.x,t.x,e.x),this.y=_n(this.y,t.y,e.y),this.z=_n(this.z,t.z,e.z),this.w=_n(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=_n(this.x,t,e),this.y=_n(this.y,t,e),this.z=_n(this.z,t,e),this.w=_n(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_n(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};wd.prototype.isVector4=!0;var mi=wd,Bc=class extends Qs{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ps,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new mi(0,0,t,e),this.scissorTest=!1,this.viewport=new mi(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new ms({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ps,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ua(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ni=class extends Bc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},nl=class extends ms{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ai,this.minFilter=Ai,this.wrapR=hr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var zc=class extends ms{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ai,this.minFilter=Ai,this.wrapR=hr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var sh=class sh{constructor(t,e,n,s,r,o,a,c,l,h,m,d,u,_,S,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,m,d,u,_,S,x)}set(t,e,n,s,r,o,a,c,l,h,m,d,u,_,S,x){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=m,p[14]=d,p[3]=u,p[7]=_,p[11]=S,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new sh().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ho.setFromMatrixColumn(t,0).length(),r=1/Ho.setFromMatrixColumn(t,1).length(),o=1/Ho.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),m=Math.sin(r);if(t.order==="XYZ"){let d=o*h,u=o*m,_=a*h,S=a*m;e[0]=c*h,e[4]=-c*m,e[8]=l,e[1]=u+_*l,e[5]=d-S*l,e[9]=-a*c,e[2]=S-d*l,e[6]=_+u*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,u=c*m,_=l*h,S=l*m;e[0]=d+S*a,e[4]=_*a-u,e[8]=o*l,e[1]=o*m,e[5]=o*h,e[9]=-a,e[2]=u*a-_,e[6]=S+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,u=c*m,_=l*h,S=l*m;e[0]=d-S*a,e[4]=-o*m,e[8]=_+u*a,e[1]=u+_*a,e[5]=o*h,e[9]=S-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,u=o*m,_=a*h,S=a*m;e[0]=c*h,e[4]=_*l-u,e[8]=d*l+S,e[1]=c*m,e[5]=S*l+d,e[9]=u*l-_,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,u=o*l,_=a*c,S=a*l;e[0]=c*h,e[4]=S-d*m,e[8]=_*m+u,e[1]=m,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=u*m+_,e[10]=d-S*m}else if(t.order==="XZY"){let d=o*c,u=o*l,_=a*c,S=a*l;e[0]=c*h,e[4]=-m,e[8]=l*h,e[1]=d*m+S,e[5]=o*h,e[9]=u*m-_,e[2]=_*m-u,e[6]=a*h,e[10]=S*m+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(U0,t,F0)}lookAt(t,e,n){let s=this.elements;return Ts.subVectors(t,e),Ts.lengthSq()===0&&(Ts.z=1),Ts.normalize(),Hr.crossVectors(n,Ts),Hr.lengthSq()===0&&(Math.abs(n.z)===1?Ts.x+=1e-4:Ts.z+=1e-4,Ts.normalize(),Hr.crossVectors(n,Ts)),Hr.normalize(),jl.crossVectors(Ts,Hr),s[0]=Hr.x,s[4]=jl.x,s[8]=Ts.x,s[1]=Hr.y,s[5]=jl.y,s[9]=Ts.y,s[2]=Hr.z,s[6]=jl.z,s[10]=Ts.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],m=n[5],d=n[9],u=n[13],_=n[2],S=n[6],x=n[10],p=n[14],M=n[3],A=n[7],v=n[11],I=n[15],R=s[0],g=s[4],b=s[8],O=s[12],L=s[1],G=s[5],W=s[9],et=s[13],B=s[2],nt=s[6],ut=s[10],q=s[14],ct=s[3],Y=s[7],U=s[11],rt=s[15];return r[0]=o*R+a*L+c*B+l*ct,r[4]=o*g+a*G+c*nt+l*Y,r[8]=o*b+a*W+c*ut+l*U,r[12]=o*O+a*et+c*q+l*rt,r[1]=h*R+m*L+d*B+u*ct,r[5]=h*g+m*G+d*nt+u*Y,r[9]=h*b+m*W+d*ut+u*U,r[13]=h*O+m*et+d*q+u*rt,r[2]=_*R+S*L+x*B+p*ct,r[6]=_*g+S*G+x*nt+p*Y,r[10]=_*b+S*W+x*ut+p*U,r[14]=_*O+S*et+x*q+p*rt,r[3]=M*R+A*L+v*B+I*ct,r[7]=M*g+A*G+v*nt+I*Y,r[11]=M*b+A*W+v*ut+I*U,r[15]=M*O+A*et+v*q+I*rt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],m=t[6],d=t[10],u=t[14],_=t[3],S=t[7],x=t[11],p=t[15],M=c*u-l*d,A=a*u-l*m,v=a*d-c*m,I=o*u-l*h,R=o*d-c*h,g=o*m-a*h;return e*(S*M-x*A+p*v)-n*(_*M-x*I+p*R)+s*(_*A-S*I+p*g)-r*(_*v-S*R+x*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],h=t[10];return e*(o*h-a*l)-n*(r*h-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],m=t[9],d=t[10],u=t[11],_=t[12],S=t[13],x=t[14],p=t[15],M=e*a-n*o,A=e*c-s*o,v=e*l-r*o,I=n*c-s*a,R=n*l-r*a,g=s*l-r*c,b=h*S-m*_,O=h*x-d*_,L=h*p-u*_,G=m*x-d*S,W=m*p-u*S,et=d*p-u*x,B=M*et-A*W+v*G+I*L-R*O+g*b;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let nt=1/B;return t[0]=(a*et-c*W+l*G)*nt,t[1]=(s*W-n*et-r*G)*nt,t[2]=(S*g-x*R+p*I)*nt,t[3]=(d*R-m*g-u*I)*nt,t[4]=(c*L-o*et-l*O)*nt,t[5]=(e*et-s*L+r*O)*nt,t[6]=(x*v-_*g-p*A)*nt,t[7]=(h*g-d*v+u*A)*nt,t[8]=(o*W-a*L+l*b)*nt,t[9]=(n*L-e*W-r*b)*nt,t[10]=(_*R-S*v+p*M)*nt,t[11]=(m*v-h*R-u*M)*nt,t[12]=(a*O-o*G-c*b)*nt,t[13]=(e*G-n*O+s*b)*nt,t[14]=(S*A-_*I-x*M)*nt,t[15]=(h*I-m*A+d*M)*nt,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,m=a+a,d=r*l,u=r*h,_=r*m,S=o*h,x=o*m,p=a*m,M=c*l,A=c*h,v=c*m,I=n.x,R=n.y,g=n.z;return s[0]=(1-(S+p))*I,s[1]=(u+v)*I,s[2]=(_-A)*I,s[3]=0,s[4]=(u-v)*R,s[5]=(1-(d+p))*R,s[6]=(x+M)*R,s[7]=0,s[8]=(_+A)*g,s[9]=(x-M)*g,s[10]=(1-(d+S))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Ho.set(s[0],s[1],s[2]).length(),a=Ho.set(s[4],s[5],s[6]).length(),c=Ho.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Js.copy(this);let l=1/o,h=1/a,m=1/c;return Js.elements[0]*=l,Js.elements[1]*=l,Js.elements[2]*=l,Js.elements[4]*=h,Js.elements[5]*=h,Js.elements[6]*=h,Js.elements[8]*=m,Js.elements[9]*=m,Js.elements[10]*=m,e.setFromRotationMatrix(Js),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,s,r,o,a=Fs,c=!1){let l=this.elements,h=2*r/(e-t),m=2*r/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s),_,S;if(c)_=r/(o-r),S=o*r/(o-r);else if(a===Fs)_=-(o+r)/(o-r),S=-2*o*r/(o-r);else if(a===la)_=-o/(o-r),S=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=m,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=S,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Fs,c=!1){let l=this.elements,h=2/(e-t),m=2/(n-s),d=-(e+t)/(e-t),u=-(n+s)/(n-s),_,S;if(c)_=1/(o-r),S=o/(o-r);else if(a===Fs)_=-2/(o-r),S=-(o+r)/(o-r);else if(a===la)_=-1/(o-r),S=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=m,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=_,l[14]=S,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};sh.prototype.isMatrix4=!0;var Je=sh,Ho=new P,Js=new Je,U0=new P(0,0,0),F0=new P(1,1,1),Hr=new P,jl=new P,Ts=new P,ef=new Je,nf=new Ci,is=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],m=s[2],d=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(_n(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-_n(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(_n(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-m,u),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-_n(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(_n(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-_n(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ef.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ef,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return nf.setFromEuler(this),this.setFromQuaternion(nf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};is.DEFAULT_ORDER="XYZ";var il=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},O0=0,sf=new P,Wo=new Ci,_r=new Je,Ql=new P,za=new P,B0=new P,z0=new Ci,rf=new P(1,0,0),of=new P(0,1,0),af=new P(0,0,1),lf={type:"added"},k0={type:"removed"},Xo={type:"childadded",child:null},_u={type:"childremoved",child:null},ii=class i extends Qs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:O0++}),this.uuid=ro(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new P,e=new is,n=new Ci,s=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Je},normalMatrix:{value:new nn}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new il,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Wo.setFromAxisAngle(t,e),this.quaternion.multiply(Wo),this}rotateOnWorldAxis(t,e){return Wo.setFromAxisAngle(t,e),this.quaternion.premultiply(Wo),this}rotateX(t){return this.rotateOnAxis(rf,t)}rotateY(t){return this.rotateOnAxis(of,t)}rotateZ(t){return this.rotateOnAxis(af,t)}translateOnAxis(t,e){return sf.copy(t).applyQuaternion(this.quaternion),this.position.add(sf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(rf,t)}translateY(t){return this.translateOnAxis(of,t)}translateZ(t){return this.translateOnAxis(af,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(_r.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ql.copy(t):Ql.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),za.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_r.lookAt(za,Ql,this.up):_r.lookAt(Ql,za,this.up),this.quaternion.setFromRotationMatrix(_r),s&&(_r.extractRotation(s.matrixWorld),Wo.setFromRotationMatrix(_r),this.quaternion.premultiply(Wo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ke("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(lf),Xo.child=t,this.dispatchEvent(Xo),Xo.child=null):Ke("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(k0),_u.child=t,this.dispatchEvent(_u),_u.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),_r.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),_r.multiply(t.parent.matrixWorld)),t.applyMatrix4(_r),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(lf),Xo.child=t,this.dispatchEvent(Xo),Xo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(za,t,B0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(za,z0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let m=c[l];r(t.shapes,m)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),m=o(t.shapes),d=o(t.skeletons),u=o(t.animations),_=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),m.length>0&&(n.shapes=m),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),_.length>0&&(n.nodes=_)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ii.DEFAULT_UP=new P(0,1,0);ii.DEFAULT_MATRIX_AUTO_UPDATE=!0;ii.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var qe=class extends ii{constructor(){super(),this.isGroup=!0,this.type="Group"}},G0={type:"move"},da=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let S of t.hand.values()){let x=e.getJointPose(S,n),p=this._getHandJoint(l,S);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}let h=l.joints["index-finger-tip"],m=l.joints["thumb-tip"],d=h.position.distanceTo(m.position),u=.02,_=.005;l.inputState.pinching&&d>u+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=u-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(G0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new qe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},hp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wr={h:0,s:0,l:0},tc={h:0,s:0,l:0};function vu(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var kt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ds){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Sn.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Sn.workingColorSpace){return this.r=t,this.g=e,this.b=n,Sn.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Sn.workingColorSpace){if(t=dd(t,1),e=_n(e,0,1),n=_n(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=vu(o,r,t+1/3),this.g=vu(o,r,t),this.b=vu(o,r,t-1/3)}return Sn.colorSpaceToWorking(this,s),this}setStyle(t,e=ds){function n(r){r!==void 0&&parseFloat(r)<1&&ke("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ke("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ke("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ds){let n=hp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ke("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=wr(t.r),this.g=wr(t.g),this.b=wr(t.b),this}copyLinearToSRGB(t){return this.r=oa(t.r),this.g=oa(t.g),this.b=oa(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ds){return Sn.workingToColorSpace(es.copy(this),t),Math.round(_n(es.r*255,0,255))*65536+Math.round(_n(es.g*255,0,255))*256+Math.round(_n(es.b*255,0,255))}getHexString(t=ds){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Sn.workingColorSpace){Sn.workingToColorSpace(es.copy(this),e);let n=es.r,s=es.g,r=es.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let m=o-a;switch(l=h<=.5?m/(o+a):m/(2-o-a),o){case n:c=(s-r)/m+(s<r?6:0);break;case s:c=(r-n)/m+2;break;case r:c=(n-s)/m+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Sn.workingColorSpace){return Sn.workingToColorSpace(es.copy(this),e),t.r=es.r,t.g=es.g,t.b=es.b,t}getStyle(t=ds){Sn.workingToColorSpace(es.copy(this),t);let e=es.r,n=es.g,s=es.b;return t!==ds?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Wr),this.setHSL(Wr.h+t,Wr.s+e,Wr.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Wr),t.getHSL(tc);let n=$a(Wr.h,tc.h,e),s=$a(Wr.s,tc.s,e),r=$a(Wr.l,tc.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},es=new kt;kt.NAMES=hp;var sl=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new kt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},fa=class extends ii{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new is,this.environmentIntensity=1,this.environmentRotation=new is,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},$s=new P,vr=new P,yu=new P,yr=new P,qo=new P,Yo=new P,cf=new P,Mu=new P,Su=new P,bu=new P,wu=new mi,Tu=new mi,Eu=new mi,br=class i{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),$s.subVectors(t,e),s.cross($s);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){$s.subVectors(s,e),vr.subVectors(n,e),yu.subVectors(t,e);let o=$s.dot($s),a=$s.dot(vr),c=$s.dot(yu),l=vr.dot(vr),h=vr.dot(yu),m=o*l-a*a;if(m===0)return r.set(0,0,0),null;let d=1/m,u=(l*c-a*h)*d,_=(o*h-a*c)*d;return r.set(1-u-_,_,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,yr)===null?!1:yr.x>=0&&yr.y>=0&&yr.x+yr.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,yr)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,yr.x),c.addScaledVector(o,yr.y),c.addScaledVector(a,yr.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return wu.setScalar(0),Tu.setScalar(0),Eu.setScalar(0),wu.fromBufferAttribute(t,e),Tu.fromBufferAttribute(t,n),Eu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(wu,r.x),o.addScaledVector(Tu,r.y),o.addScaledVector(Eu,r.z),o}static isFrontFacing(t,e,n,s){return $s.subVectors(n,e),vr.subVectors(t,e),$s.cross(vr).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $s.subVectors(this.c,this.b),vr.subVectors(this.a,this.b),$s.cross(vr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;qo.subVectors(s,n),Yo.subVectors(r,n),Mu.subVectors(t,n);let c=qo.dot(Mu),l=Yo.dot(Mu);if(c<=0&&l<=0)return e.copy(n);Su.subVectors(t,s);let h=qo.dot(Su),m=Yo.dot(Su);if(h>=0&&m<=h)return e.copy(s);let d=c*m-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),e.copy(n).addScaledVector(qo,o);bu.subVectors(t,r);let u=qo.dot(bu),_=Yo.dot(bu);if(_>=0&&u<=_)return e.copy(r);let S=u*l-c*_;if(S<=0&&l>=0&&_<=0)return a=l/(l-_),e.copy(n).addScaledVector(Yo,a);let x=h*_-u*m;if(x<=0&&m-h>=0&&u-_>=0)return cf.subVectors(r,s),a=(m-h)/(m-h+(u-_)),e.copy(s).addScaledVector(cf,a);let p=1/(x+S+d);return o=S*p,a=d*p,e.copy(n).addScaledVector(qo,o).addScaledVector(Yo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},As=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(js.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(js.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=js.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,js):js.fromBufferAttribute(r,o),js.applyMatrix4(t.matrixWorld),this.expandByPoint(js);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ec.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ec.copy(n.boundingBox)),ec.applyMatrix4(t.matrixWorld),this.union(ec)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,js),js.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ka),nc.subVectors(this.max,ka),Zo.subVectors(t.a,ka),Ko.subVectors(t.b,ka),Jo.subVectors(t.c,ka),Xr.subVectors(Ko,Zo),qr.subVectors(Jo,Ko),mo.subVectors(Zo,Jo);let e=[0,-Xr.z,Xr.y,0,-qr.z,qr.y,0,-mo.z,mo.y,Xr.z,0,-Xr.x,qr.z,0,-qr.x,mo.z,0,-mo.x,-Xr.y,Xr.x,0,-qr.y,qr.x,0,-mo.y,mo.x,0];return!Au(e,Zo,Ko,Jo,nc)||(e=[1,0,0,0,1,0,0,0,1],!Au(e,Zo,Ko,Jo,nc))?!1:(ic.crossVectors(Xr,qr),e=[ic.x,ic.y,ic.z],Au(e,Zo,Ko,Jo,nc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,js).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(js).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Mr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Mr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Mr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Mr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Mr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Mr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Mr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Mr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Mr),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Mr=[new P,new P,new P,new P,new P,new P,new P,new P],js=new P,ec=new As,Zo=new P,Ko=new P,Jo=new P,Xr=new P,qr=new P,mo=new P,ka=new P,nc=new P,ic=new P,go=new P;function Au(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){go.fromArray(i,r);let a=s.x*Math.abs(go.x)+s.y*Math.abs(go.y)+s.z*Math.abs(go.z),c=t.dot(go),l=e.dot(go),h=n.dot(go);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Li=new P,sc=new ie,V0=0,Ms=class extends Qs{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:V0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=hd,this.updateRanges=[],this.gpuType=ks,this.version=0,this._normalizationScale=t!==void 0?qh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)sc.fromBufferAttribute(this,e),sc.applyMatrix3(t),this.setXY(e,sc.x,sc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Li.fromBufferAttribute(this,e),Li.applyMatrix3(t),this.setXYZ(e,Li.x,Li.y,Li.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Li.fromBufferAttribute(this,e),Li.applyMatrix4(t),this.setXYZ(e,Li.x,Li.y,Li.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Li.fromBufferAttribute(this,e),Li.applyNormalMatrix(t),this.setXYZ(e,Li.x,Li.y,Li.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Li.fromBufferAttribute(this,e),Li.transformDirection(t),this.setXYZ(e,Li.x,Li.y,Li.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):pd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):md(t,this.array)}};var rl=class extends Ms{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ol=class extends Ms{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var $e=class extends Ms{constructor(t,e,n){super(new Float32Array(t),e,n)}},H0=new As,Ga=new P,Cu=new P,ur=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):H0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ga.subVectors(t,this.center);let e=Ga.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ga,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Cu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ga.copy(t.center).add(Cu)),this.expandByPoint(Ga.copy(t.center).sub(Cu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},W0=0,Us=new Je,Ru=new ii,$o=new P,Es=new As,Va=new As,Vi=new P,On=class i extends Qs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:W0++}),this.uuid=ro(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(m0(t)?ol:rl)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new nn().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Us.makeRotationFromQuaternion(t),this.applyMatrix4(Us),this}rotateX(t){return Us.makeRotationX(t),this.applyMatrix4(Us),this}rotateY(t){return Us.makeRotationY(t),this.applyMatrix4(Us),this}rotateZ(t){return Us.makeRotationZ(t),this.applyMatrix4(Us),this}translate(t,e,n){return Us.makeTranslation(t,e,n),this.applyMatrix4(Us),this}scale(t,e,n){return Us.makeScale(t,e,n),this.applyMatrix4(Us),this}lookAt(t){return Ru.lookAt(t),Ru.updateMatrix(),this.applyMatrix4(Ru.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($o).negate(),this.translate($o.x,$o.y,$o.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new $e(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new As);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Es.setFromBufferAttribute(r),this.morphTargetsRelative?(Vi.addVectors(this.boundingBox.min,Es.min),this.boundingBox.expandByPoint(Vi),Vi.addVectors(this.boundingBox.max,Es.max),this.boundingBox.expandByPoint(Vi)):(this.boundingBox.expandByPoint(Es.min),this.boundingBox.expandByPoint(Es.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ur);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let n=this.boundingSphere.center;if(Es.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Va.setFromBufferAttribute(a),this.morphTargetsRelative?(Vi.addVectors(Es.min,Va.min),Es.expandByPoint(Vi),Vi.addVectors(Es.max,Va.max),Es.expandByPoint(Vi)):(Es.expandByPoint(Va.min),Es.expandByPoint(Va.max))}Es.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Vi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Vi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Vi.fromBufferAttribute(a,l),c&&($o.fromBufferAttribute(t,l),Vi.add($o)),s=Math.max(s,n.distanceToSquared(Vi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ms(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let O=0;O<n.count;O++)a[O]=new P,c[O]=new P;let h=new P,m=new P,d=new P,u=new ie,_=new ie,S=new ie,x=new P,p=new P;function M(O,L,G){l[O]=l[L]=l[G]=1,h.fromBufferAttribute(n,O),m.fromBufferAttribute(n,L),d.fromBufferAttribute(n,G),u.fromBufferAttribute(r,O),_.fromBufferAttribute(r,L),S.fromBufferAttribute(r,G),m.sub(h),d.sub(h),_.sub(u),S.sub(u);let W=1/(_.x*S.y-S.x*_.y);isFinite(W)&&(x.copy(m).multiplyScalar(S.y).addScaledVector(d,-_.y).multiplyScalar(W),p.copy(d).multiplyScalar(_.x).addScaledVector(m,-S.x).multiplyScalar(W),a[O].add(x),a[L].add(x),a[G].add(x),c[O].add(p),c[L].add(p),c[G].add(p))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let O=0,L=A.length;O<L;++O){let G=A[O],W=G.start,et=G.count;for(let B=W,nt=W+et;B<nt;B+=3)M(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let v=new P,I=new P,R=new P,g=new P;function b(O){R.fromBufferAttribute(s,O),g.copy(R);let L=a[O];v.copy(L),v.sub(R.multiplyScalar(R.dot(L))).normalize(),I.crossVectors(g,L);let W=I.dot(c[O])<0?-1:1;o.setXYZW(O,v.x,v.y,v.z,W)}for(let O=0,L=n.count;O<L;++O)l[O]&&b(O);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ms(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let s=new P,r=new P,o=new P,a=new P,c=new P,l=new P,h=new P,m=new P;if(t)for(let d=0,u=t.count;d<u;d+=3){let _=t.getX(d+0),S=t.getX(d+1),x=t.getX(d+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,S),o.fromBufferAttribute(e,x),h.subVectors(o,r),m.subVectors(s,r),h.cross(m),a.fromBufferAttribute(n,_),c.fromBufferAttribute(n,S),l.fromBufferAttribute(n,x),a.add(h),c.add(h),l.add(h),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(S,c.x,c.y,c.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let d=0,u=e.count;d<u;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),m.subVectors(s,r),h.cross(m),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Vi.fromBufferAttribute(t,e),Vi.normalize(),t.setXYZ(e,Vi.x,Vi.y,Vi.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,m=a.normalized,d=new l.constructor(c.length*h),u=0,_=0;for(let S=0,x=c.length;S<x;S++){a.isInterleavedBufferAttribute?u=c[S]*a.data.stride+a.offset:u=c[S]*h;for(let p=0;p<h;p++)d[_++]=l[u++]}return new Ms(d,h,m)}if(this.index===null)return ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,m=l.length;h<m;h++){let d=l[h],u=t(d,n);c.push(u)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let m=0,d=l.length;m<d;m++){let u=l[m];h.push(u.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],m=r[l];for(let d=0,u=m.length;d<u;d++)h.push(m[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let m=o[l];this.addGroup(m.start,m.count,m.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},al=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=hd,this.updateRanges=[],this.version=0,this.uuid=ro()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=hf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=hf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function hf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ro()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var us=new P,pa=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?qh(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)us.fromBufferAttribute(this,e),us.applyMatrix4(t),this.setXYZ(e,us.x,us.y,us.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)us.fromBufferAttribute(this,e),us.applyNormalMatrix(t),this.setXYZ(e,us.x,us.y,us.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)us.fromBufferAttribute(this,e),us.transformDirection(t),this.setXYZ(e,us.x,us.y,us.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){el("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ms(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){el("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):pd(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):md(t,this.data.array)}},Pu=new P,X0=new P,q0=new nn,fs=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Pu.subVectors(n,e).cross(X0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Pu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||q0.getNormalMatrix(t),s=this.coplanarPoint(Pu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Y0=0,Bs=class extends Qs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Y0++}),this.uuid=ro(),this.name="",this.type="Material",this.blending=Ea,this.side=no,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$u,this.blendDst=ju,this.blendEquation=zs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new kt(0,0,0),this.blendAlpha=0,this.depthFunc=aa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ac,this.stencilZFail=Ac,this.stencilZPass=Ac,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ke(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ke(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new kt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new fs().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ie().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ie().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},yo=class extends Bs{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new kt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},jo,Ha=new P,Qo=new P,ta=new P,ea=new ie,Wa=new ie,up=new Je,rc=new P,Xa=new P,oc=new P,uf=new ie,Iu=new ie,df=new ie,ma=class extends ii{constructor(t=new yo){if(super(),this.isSprite=!0,this.type="Sprite",jo===void 0){jo=new On;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new al(e,5);jo.setIndex([0,1,2,0,2,3]),jo.setAttribute("position",new pa(n,3,0,!1)),jo.setAttribute("uv",new pa(n,2,3,!1))}this.geometry=jo,this.material=t,this.center=new ie(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Ke('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Qo.setFromMatrixScale(this.matrixWorld),up.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ta.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Qo.multiplyScalar(-ta.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;ac(rc.set(-.5,-.5,0),ta,o,Qo,s,r),ac(Xa.set(.5,-.5,0),ta,o,Qo,s,r),ac(oc.set(.5,.5,0),ta,o,Qo,s,r),uf.set(0,0),Iu.set(1,0),df.set(1,1);let a=t.ray.intersectTriangle(rc,Xa,oc,!1,Ha);if(a===null&&(ac(Xa.set(-.5,.5,0),ta,o,Qo,s,r),Iu.set(0,1),a=t.ray.intersectTriangle(rc,oc,Xa,!1,Ha),a===null))return;let c=t.ray.origin.distanceTo(Ha);c<t.near||c>t.far||e.push({distance:c,point:Ha.clone(),uv:br.getInterpolation(Ha,rc,Xa,oc,uf,Iu,df,new ie),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function ac(i,t,e,n,s,r){ea.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Wa.x=r*ea.x-s*ea.y,Wa.y=s*ea.x+r*ea.y):Wa.copy(ea),i.copy(t),i.x+=Wa.x,i.y+=Wa.y,i.applyMatrix4(up)}var Sr=new P,Du=new P,lc=new P,cc=new P,Zr=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Sr)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Sr.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Sr.copy(this.origin).addScaledVector(this.direction,e),Sr.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Du.copy(t).add(e).multiplyScalar(.5),lc.copy(e).sub(t).normalize(),cc.copy(this.origin).sub(Du);let r=t.distanceTo(e)*.5,o=-this.direction.dot(lc),a=cc.dot(this.direction),c=-cc.dot(lc),l=cc.lengthSq(),h=Math.abs(1-o*o),m,d,u,_;if(h>0)if(m=o*c-a,d=o*a-c,_=r*h,m>=0)if(d>=-_)if(d<=_){let S=1/h;m*=S,d*=S,u=m*(m+o*d+2*a)+d*(o*m+d+2*c)+l}else d=r,m=Math.max(0,-(o*d+a)),u=-m*m+d*(d+2*c)+l;else d=-r,m=Math.max(0,-(o*d+a)),u=-m*m+d*(d+2*c)+l;else d<=-_?(m=Math.max(0,-(-o*r+a)),d=m>0?-r:Math.min(Math.max(-r,-c),r),u=-m*m+d*(d+2*c)+l):d<=_?(m=0,d=Math.min(Math.max(-r,-c),r),u=d*(d+2*c)+l):(m=Math.max(0,-(o*r+a)),d=m>0?r:Math.min(Math.max(-r,-c),r),u=-m*m+d*(d+2*c)+l);else d=o>0?-r:r,m=Math.max(0,-(o*d+a)),u=-m*m+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(Du).addScaledVector(lc,d),u}intersectSphere(t,e){if(t.radius<0)return null;Sr.subVectors(t.center,this.origin);let n=Sr.dot(this.direction),s=Sr.dot(Sr)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,m=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),m>=0?(a=(t.min.z-d.z)*m,c=(t.max.z-d.z)*m):(a=(t.max.z-d.z)*m,c=(t.min.z-d.z)*m),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Sr)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,m=t.x-o.x,d=t.y-o.y,u=t.z-o.z,_=e.x-o.x,S=e.y-o.y,x=e.z-o.z,p=n.x-o.x,M=n.y-o.y,A=n.z-o.z,v=Math.abs(c),I=Math.abs(l),R=Math.abs(h),g,b,O,L,G,W,et,B,nt,ut,q,ct;if(v>=I&&v>=R?(O=c,W=m,nt=_,ct=p,c>=0?(g=l,b=h,L=d,G=u,et=S,B=x,ut=M,q=A):(g=h,b=l,L=u,G=d,et=x,B=S,ut=A,q=M)):I>=R?(O=l,W=d,nt=S,ct=M,l>=0?(g=h,b=c,L=u,G=m,et=x,B=_,ut=A,q=p):(g=c,b=h,L=m,G=u,et=_,B=x,ut=p,q=A)):(O=h,W=u,nt=x,ct=A,h>=0?(g=c,b=l,L=m,G=d,et=_,B=S,ut=p,q=M):(g=l,b=c,L=d,G=m,et=S,B=_,ut=M,q=p)),O===0)return null;let Y=g/O,U=b/O,rt=1/O,bt=L-Y*W,ee=G-U*W,tt=et-Y*nt,At=B-U*nt,te=ut-Y*ct,fe=q-U*ct,wt=te*At-fe*tt,Me=bt*fe-ee*te,Oe=tt*ee-At*bt;if(s){if(wt<0||Me<0||Oe<0)return null}else if((wt<0||Me<0||Oe<0)&&(wt>0||Me>0||Oe>0))return null;let ue=wt+Me+Oe;if(ue===0)return null;let Xe=rt*(wt*W+Me*nt+Oe*ct);return(ue>0?Xe<0:Xe>0)?null:this.at(Xe/ue,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ss=class extends Bs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new is,this.combine=Qu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ff=new Je,xo=new Zr,hc=new ur,pf=new P,uc=new P,dc=new P,fc=new P,Lu=new P,pc=new P,mf=new P,mc=new P,Ue=class extends ii{constructor(t=new On,e=new ss){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){pc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],m=r[c];h!==0&&(Lu.fromBufferAttribute(m,t),o?pc.addScaledVector(Lu,h):pc.addScaledVector(Lu.sub(e),h))}e.add(pc)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),hc.copy(n.boundingSphere),hc.applyMatrix4(r),xo.copy(t.ray).recast(t.near),!(hc.containsPoint(xo.origin)===!1&&(xo.intersectSphere(hc,pf)===null||xo.origin.distanceToSquared(pf)>(t.far-t.near)**2))&&(ff.copy(r).invert(),xo.copy(t.ray).applyMatrix4(ff),!(n.boundingBox!==null&&xo.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,xo)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,m=r.attributes.normal,d=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,S=d.length;_<S;_++){let x=d[_],p=o[x.materialIndex],M=Math.max(x.start,u.start),A=Math.min(a.count,Math.min(x.start+x.count,u.start+u.count));for(let v=M,I=A;v<I;v+=3){let R=a.getX(v),g=a.getX(v+1),b=a.getX(v+2);s=gc(this,p,t,n,l,h,m,R,g,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let _=Math.max(0,u.start),S=Math.min(a.count,u.start+u.count);for(let x=_,p=S;x<p;x+=3){let M=a.getX(x),A=a.getX(x+1),v=a.getX(x+2);s=gc(this,o,t,n,l,h,m,M,A,v),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let _=0,S=d.length;_<S;_++){let x=d[_],p=o[x.materialIndex],M=Math.max(x.start,u.start),A=Math.min(c.count,Math.min(x.start+x.count,u.start+u.count));for(let v=M,I=A;v<I;v+=3){let R=v,g=v+1,b=v+2;s=gc(this,p,t,n,l,h,m,R,g,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let _=Math.max(0,u.start),S=Math.min(c.count,u.start+u.count);for(let x=_,p=S;x<p;x+=3){let M=x,A=x+1,v=x+2;s=gc(this,o,t,n,l,h,m,M,A,v),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function Z0(i,t,e,n,s,r,o,a){let c;if(t.side===Ji?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===no,a),c===null)return null;mc.copy(a),mc.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(mc);return l<e.near||l>e.far?null:{distance:l,point:mc.clone(),object:i}}function gc(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,uc),i.getVertexPosition(c,dc),i.getVertexPosition(l,fc);let h=Z0(i,t,e,n,uc,dc,fc,mf);if(h){let m=new P;br.getBarycoord(mf,uc,dc,fc,m),s&&(h.uv=br.getInterpolatedAttribute(s,a,c,l,m,new ie)),r&&(h.uv1=br.getInterpolatedAttribute(r,a,c,l,m,new ie)),o&&(h.normal=br.getInterpolatedAttribute(o,a,c,l,m,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new P,materialIndex:0};br.getNormal(uc,dc,fc,d.normal),h.face=d,h.barycoord=m}return h}var Er=class extends ms{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Ai,h=Ai,m,d){super(null,o,a,c,l,h,s,r,m,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ga=class extends Ms{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},na=new Je,gf=new Je,xc=[],xf=new As,K0=new Je,qa=new Ue,Ya=new ur,Ni=class extends Ue{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ga(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,K0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new As),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,na),xf.copy(t.boundingBox).applyMatrix4(na),this.boundingBox.union(xf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ur),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,na),Ya.copy(t.boundingSphere).applyMatrix4(na),this.boundingSphere.union(Ya)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(qa.geometry=this.geometry,qa.material=this.material,qa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ya.copy(this.boundingSphere),Ya.applyMatrix4(n),t.ray.intersectsSphere(Ya)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,na),gf.multiplyMatrices(n,na),qa.matrixWorld=gf,qa.raycast(t,xc);for(let o=0,a=xc.length;o<a;o++){let c=xc[o];c.instanceId=r,c.object=this,e.push(c)}xc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ga(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Er(new Float32Array(s*this.count),s,this.count,dh,ks));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},_o=new ur,J0=new ie(.5,.5),_c=new P,Kr=class{constructor(t=new fs,e=new fs,n=new fs,s=new fs,r=new fs,o=new fs){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Fs,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],m=r[5],d=r[6],u=r[7],_=r[8],S=r[9],x=r[10],p=r[11],M=r[12],A=r[13],v=r[14],I=r[15];if(s[0].setComponents(l-o,u-h,p-_,I-M).normalize(),s[1].setComponents(l+o,u+h,p+_,I+M).normalize(),s[2].setComponents(l+a,u+m,p+S,I+A).normalize(),s[3].setComponents(l-a,u-m,p-S,I-A).normalize(),n)s[4].setComponents(c,d,x,v).normalize(),s[5].setComponents(l-c,u-d,p-x,I-v).normalize();else if(s[4].setComponents(l-c,u-d,p-x,I-v).normalize(),e===Fs)s[5].setComponents(l+c,u+d,p+x,I+v).normalize();else if(e===la)s[5].setComponents(c,d,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),_o.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),_o.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(_o)}intersectsSprite(t){_o.center.set(0,0,0);let e=J0.distanceTo(t.center);return _o.radius=.7071067811865476+e,_o.applyMatrix4(t.matrixWorld),this.intersectsSphere(_o)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(_c.x=s.normal.x>0?t.max.x:t.min.x,_c.y=s.normal.y>0?t.max.y:t.min.y,_c.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(_c)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},_f=new Je,kc=class i{constructor(){this.coordinateSystem=Fs,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];_f.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Kr),n[s].setFromProjectionMatrix(_f,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Kr),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var xa=class extends Bs{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new kt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Gc=new P,Vc=new P,vf=new Je,Za=new Zr,vc=new ur,Nu=new P,yf=new P,ll=class extends ii{constructor(t=new On,e=new xa){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Gc.fromBufferAttribute(e,s-1),Vc.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Gc.distanceTo(Vc);t.setAttribute("lineDistance",new $e(n,1))}else ke("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vc.copy(n.boundingSphere),vc.applyMatrix4(s),vc.radius+=r,t.ray.intersectsSphere(vc)===!1)return;vf.copy(s).invert(),Za.copy(t.ray).applyMatrix4(vf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let u=Math.max(0,o.start),_=Math.min(h.count,o.start+o.count);for(let S=u,x=_-1;S<x;S+=l){let p=h.getX(S),M=h.getX(S+1),A=yc(this,t,Za,c,p,M,S);A&&e.push(A)}if(this.isLineLoop){let S=h.getX(_-1),x=h.getX(u),p=yc(this,t,Za,c,S,x,_-1);p&&e.push(p)}}else{let u=Math.max(0,o.start),_=Math.min(d.count,o.start+o.count);for(let S=u,x=_-1;S<x;S+=l){let p=yc(this,t,Za,c,S,S+1,S);p&&e.push(p)}if(this.isLineLoop){let S=yc(this,t,Za,c,_-1,u,_-1);S&&e.push(S)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function yc(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(Gc.fromBufferAttribute(a,s),Vc.fromBufferAttribute(a,r),e.distanceSqToSegment(Gc,Vc,Nu,yf)>n)return;Nu.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Nu);if(!(l<t.near||l>t.far))return{distance:l,point:yf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Ar=class extends Bs{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new kt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Mf=new Je,Hu=new Zr,Mc=new ur,Sc=new P,Jr=class extends ii{constructor(t=new On,e=new Ar){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Mc.copy(n.boundingSphere),Mc.applyMatrix4(s),Mc.radius+=r,t.ray.intersectsSphere(Mc)===!1)return;Mf.copy(s).invert(),Hu.copy(t.ray).applyMatrix4(Mf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,m=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),u=Math.min(l.count,o.start+o.count);for(let _=d,S=u;_<S;_++){let x=l.getX(_);Sc.fromBufferAttribute(m,x),Sf(Sc,x,c,s,t,e,this)}}else{let d=Math.max(0,o.start),u=Math.min(m.count,o.start+o.count);for(let _=d,S=u;_<S;_++)Sc.fromBufferAttribute(m,_),Sf(Sc,_,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Sf(i,t,e,n,s,r,o){let a=Hu.distanceSqToPoint(i);if(a<e){let c=new P;Hu.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var cl=class extends ms{constructor(t=[],e=Eo,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Cr=class extends ms{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var tr=class extends ms{constructor(t,e,n=nr,s,r,o,a=Ai,c=Ai,l,h=Tr,m=1){if(h!==Tr&&h!==ir)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:m};super(d,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ua(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},hl=class extends tr{constructor(t,e=nr,n=Eo,s,r,o=Ai,a=Ai,c,l=Tr){let h={width:t,height:t,depth:1},m=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,c,l),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ul=class extends ms{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},De=class i extends On{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],m=[],d=0,u=0;_("z","y","x",-1,-1,n,e,t,o,r,0),_("z","y","x",1,-1,n,e,-t,o,r,1),_("x","z","y",1,1,t,n,e,s,o,2),_("x","z","y",1,-1,t,n,-e,s,o,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new $e(l,3)),this.setAttribute("normal",new $e(h,3)),this.setAttribute("uv",new $e(m,2));function _(S,x,p,M,A,v,I,R,g,b,O){let L=v/g,G=I/b,W=v/2,et=I/2,B=R/2,nt=g+1,ut=b+1,q=0,ct=0,Y=new P;for(let U=0;U<ut;U++){let rt=U*G-et;for(let bt=0;bt<nt;bt++){let ee=bt*L-W;Y[S]=ee*M,Y[x]=rt*A,Y[p]=B,l.push(Y.x,Y.y,Y.z),Y[S]=0,Y[x]=0,Y[p]=R>0?1:-1,h.push(Y.x,Y.y,Y.z),m.push(bt/g),m.push(1-U/b),q+=1}}for(let U=0;U<b;U++)for(let rt=0;rt<g;rt++){let bt=d+rt+nt*U,ee=d+rt+nt*(U+1),tt=d+(rt+1)+nt*(U+1),At=d+(rt+1)+nt*U;c.push(bt,ee,At),c.push(ee,tt,At),ct+=6}a.addGroup(u,ct,O),u+=ct,d+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},_a=class i extends On{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],h=e/2,m=Math.PI/2*t,d=e,u=2*m+d,_=n*2+r,S=s+1,x=new P,p=new P;for(let M=0;M<=_;M++){let A=0,v=0,I=0,R=0;if(M<=n){let O=M/n,L=O*Math.PI/2;v=-h-t*Math.cos(L),I=t*Math.sin(L),R=-t*Math.cos(L),A=O*m}else if(M<=n+r){let O=(M-n)/r;v=-h+O*e,I=t,R=0,A=m+O*d}else{let O=(M-n-r)/n,L=O*Math.PI/2;v=h+t*Math.sin(L),I=t*Math.cos(L),R=t*Math.sin(L),A=m+d+O*m}let g=Math.max(0,Math.min(1,A/u)),b=0;M===0?b=.5/s:M===_&&(b=-.5/s);for(let O=0;O<=s;O++){let L=O/s,G=L*Math.PI*2,W=Math.sin(G),et=Math.cos(G);p.x=-I*et,p.y=v,p.z=I*W,a.push(p.x,p.y,p.z),x.set(-I*et,R,I*W),x.normalize(),c.push(x.x,x.y,x.z),l.push(L+b,g)}if(M>0){let O=(M-1)*S;for(let L=0;L<s;L++){let G=O+L,W=O+L+1,et=M*S+L,B=M*S+L+1;o.push(G,W,et),o.push(W,B,et)}}}this.setIndex(o),this.setAttribute("position",new $e(a,3)),this.setAttribute("normal",new $e(c,3)),this.setAttribute("uv",new $e(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},dl=class i extends On{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new P,h=new ie;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let m=0,d=3;m<=e;m++,d+=3){let u=n+m/e*s;l.x=t*Math.cos(u),l.y=t*Math.sin(u),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let m=1;m<=e;m++)r.push(m,m+1,0);this.setIndex(r),this.setAttribute("position",new $e(o,3)),this.setAttribute("normal",new $e(a,3)),this.setAttribute("uv",new $e(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Tn=class i extends On{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],m=[],d=[],u=[],_=0,S=[],x=n/2,p=0;M(),o===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new $e(m,3)),this.setAttribute("normal",new $e(d,3)),this.setAttribute("uv",new $e(u,2));function M(){let v=new P,I=new P,R=0,g=(e-t)/n;for(let b=0;b<=r;b++){let O=[],L=b/r,G=L*(e-t)+t;for(let W=0;W<=s;W++){let et=W/s,B=et*c+a,nt=Math.sin(B),ut=Math.cos(B);I.x=G*nt,I.y=-L*n+x,I.z=G*ut,m.push(I.x,I.y,I.z),v.set(nt,g,ut).normalize(),d.push(v.x,v.y,v.z),u.push(et,1-L),O.push(_++)}S.push(O)}for(let b=0;b<s;b++)for(let O=0;O<r;O++){let L=S[O][b],G=S[O+1][b],W=S[O+1][b+1],et=S[O][b+1];(t>0||O!==0)&&(h.push(L,G,et),R+=3),(e>0||O!==r-1)&&(h.push(G,W,et),R+=3)}l.addGroup(p,R,0),p+=R}function A(v){let I=_,R=new ie,g=new P,b=0,O=v===!0?t:e,L=v===!0?1:-1;for(let W=1;W<=s;W++)m.push(0,x*L,0),d.push(0,L,0),u.push(.5,.5),_++;let G=_;for(let W=0;W<=s;W++){let B=W/s*c+a,nt=Math.cos(B),ut=Math.sin(B);g.x=O*ut,g.y=x*L,g.z=O*nt,m.push(g.x,g.y,g.z),d.push(0,L,0),R.x=nt*.5+.5,R.y=ut*.5*L+.5,u.push(R.x,R.y),_++}for(let W=0;W<s;W++){let et=I+W,B=G+W;v===!0?h.push(B,B+1,et):h.push(B+1,B,et),b+=3}l.addGroup(p,b,v===!0?1:2),p+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Mo=class i extends Tn{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Hc=class i extends On{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new $e(r,3)),this.setAttribute("normal",new $e(r.slice(),3)),this.setAttribute("uv",new $e(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let A=new P,v=new P,I=new P;for(let R=0;R<e.length;R+=3)u(e[R+0],A),u(e[R+1],v),u(e[R+2],I),c(A,v,I,M)}function c(M,A,v,I){let R=I+1,g=[];for(let b=0;b<=R;b++){g[b]=[];let O=M.clone().lerp(v,b/R),L=A.clone().lerp(v,b/R),G=R-b;for(let W=0;W<=G;W++)W===0&&b===R?g[b][W]=O:g[b][W]=O.clone().lerp(L,W/G)}for(let b=0;b<R;b++)for(let O=0;O<2*(R-b)-1;O++){let L=Math.floor(O/2);O%2===0?(d(g[b][L+1]),d(g[b+1][L]),d(g[b][L])):(d(g[b][L+1]),d(g[b+1][L+1]),d(g[b+1][L]))}}function l(M){let A=new P;for(let v=0;v<r.length;v+=3)A.x=r[v+0],A.y=r[v+1],A.z=r[v+2],A.normalize().multiplyScalar(M),r[v+0]=A.x,r[v+1]=A.y,r[v+2]=A.z}function h(){let M=new P;for(let A=0;A<r.length;A+=3){M.x=r[A+0],M.y=r[A+1],M.z=r[A+2];let v=x(M)/2/Math.PI+.5,I=p(M)/Math.PI+.5;o.push(v,1-I)}_(),m()}function m(){for(let M=0;M<o.length;M+=6){let A=o[M+0],v=o[M+2],I=o[M+4],R=Math.max(A,v,I),g=Math.min(A,v,I);R>.9&&g<.1&&(A<.2&&(o[M+0]+=1),v<.2&&(o[M+2]+=1),I<.2&&(o[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function u(M,A){let v=M*3;A.x=t[v+0],A.y=t[v+1],A.z=t[v+2]}function _(){let M=new P,A=new P,v=new P,I=new P,R=new ie,g=new ie,b=new ie;for(let O=0,L=0;O<r.length;O+=9,L+=6){M.set(r[O+0],r[O+1],r[O+2]),A.set(r[O+3],r[O+4],r[O+5]),v.set(r[O+6],r[O+7],r[O+8]),R.set(o[L+0],o[L+1]),g.set(o[L+2],o[L+3]),b.set(o[L+4],o[L+5]),I.copy(M).add(A).add(v).divideScalar(3);let G=x(I);S(R,L+0,M,G),S(g,L+2,A,G),S(b,L+4,v,G)}}function S(M,A,v,I){I<0&&M.x===1&&(o[A]=M.x-1),v.x===0&&v.z===0&&(o[A]=I/2/Math.PI+.5)}function x(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Wc=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ke("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,u=(o-h)/d;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new ie:new P);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new P,s=[],r=[],o=[],a=new P,c=new Je;for(let u=0;u<=t;u++){let _=u/t;s[u]=this.getTangentAt(_,new P)}r[0]=new P,o[0]=new P;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),m=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),m<=l&&(l=m,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let _=Math.acos(_n(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(c.makeRotationAxis(a,_))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(_n(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let _=1;_<=t;_++)r[_].applyMatrix4(c.makeRotationAxis(s[_],u*_)),o[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}};function gd(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,m){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,u=(a-o)/h-(c-o)/(h+m)+(c-a)/m;d*=h,u*=h,s(o,a,d,u)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var bf=new P,wf=new P,Uu=new gd,Fu=new gd,Ou=new gd,va=class extends Wc{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new P){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(wf.subVectors(s[0],s[1]).add(s[0]),l=wf);let m=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(bf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=bf),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,_=Math.pow(l.distanceToSquared(m),u),S=Math.pow(m.distanceToSquared(d),u),x=Math.pow(d.distanceToSquared(h),u);S<1e-4&&(S=1),_<1e-4&&(_=S),x<1e-4&&(x=S),Uu.initNonuniformCatmullRom(l.x,m.x,d.x,h.x,_,S,x),Fu.initNonuniformCatmullRom(l.y,m.y,d.y,h.y,_,S,x),Ou.initNonuniformCatmullRom(l.z,m.z,d.z,h.z,_,S,x)}else this.curveType==="catmullrom"&&(Uu.initCatmullRom(l.x,m.x,d.x,h.x,this.tension),Fu.initCatmullRom(l.y,m.y,d.y,h.y,this.tension),Ou.initCatmullRom(l.z,m.z,d.z,h.z,this.tension));return n.set(Uu.calc(c),Fu.calc(c),Ou.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var ya=class i extends Hc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Hi=class i extends On{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,m=t/a,d=e/c,u=[],_=[],S=[],x=[];for(let p=0;p<h;p++){let M=p*d-o;for(let A=0;A<l;A++){let v=A*m-r;_.push(v,-M,0),S.push(0,0,1),x.push(A/a),x.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<a;M++){let A=M+l*p,v=M+l*(p+1),I=M+1+l*(p+1),R=M+1+l*p;u.push(A,v,R),u.push(v,I,R)}this.setIndex(u),this.setAttribute("position",new $e(_,3)),this.setAttribute("normal",new $e(S,3)),this.setAttribute("uv",new $e(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var rs=class i extends On{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],m=new P,d=new P,u=[],_=[],S=[],x=[];for(let p=0;p<=n;p++){let M=[],A=p/n,v=o+A*a,I=t*Math.cos(v),R=Math.sqrt(t*t-I*I),g=0;p===0&&o===0?g=.5/e:p===n&&c===Math.PI&&(g=-.5/e);for(let b=0;b<=e;b++){let O=b/e,L=s+O*r;m.x=-R*Math.cos(L),m.y=I,m.z=R*Math.sin(L),_.push(m.x,m.y,m.z),d.copy(m).normalize(),S.push(d.x,d.y,d.z),x.push(O+g,1-A),M.push(l++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){let A=h[p][M+1],v=h[p][M],I=h[p+1][M],R=h[p+1][M+1];(p!==0||o>0)&&u.push(A,v,R),(p!==n-1||c<Math.PI)&&u.push(v,I,R)}this.setIndex(u),this.setAttribute("position",new $e(_,3)),this.setAttribute("normal",new $e(S,3)),this.setAttribute("uv",new $e(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Ao(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Tf(s))s.isRenderTargetTexture?(ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Tf(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function as(i){let t={};for(let e=0;e<i.length;e++){let n=Ao(i[e]);for(let s in n)t[s]=n[s]}return t}function Tf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function $0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function xd(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Sn.workingColorSpace}var gs={clone:Ao,merge:as},j0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Q0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,si=class extends Bs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=j0,this.fragmentShader=Q0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ao(t.uniforms),this.uniformsGroups=$0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new kt().setHex(s.value);break;case"v2":this.uniforms[n].value=new ie().fromArray(s.value);break;case"v3":this.uniforms[n].value=new P().fromArray(s.value);break;case"v4":this.uniforms[n].value=new mi().fromArray(s.value);break;case"m3":this.uniforms[n].value=new nn().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Je().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ma=class extends si{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Yt=class extends Bs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fl,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new is,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var fl=class extends Bs{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fl,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}};var Xc=class extends Bs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},qc=class extends Bs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ia(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function bc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var $r=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Yc=class extends $r{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ku,endingEnd:ku}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Gu:r=t,a=2*e-n;break;case Vu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Gu:o=t,c=2*n-e;break;case Vu:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,m=this._offsetNext,d=this._weightPrev,u=this._weightNext,_=(n-e)/(s-e),S=_*_,x=S*_,p=-d*x+2*d*S-d*_,M=(1+d)*x+(-1.5-2*d)*S+(-.5+d)*_+1,A=(-1-u)*x+(1.5+u)*S+.5*_,v=u*x-u*S;for(let I=0;I!==a;++I)r[I]=p*o[h+I]+M*o[l+I]+A*o[c+I]+v*o[m+I];return r}},Zc=class extends $r{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),m=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*m+o[c+d]*h;return r}},Kc=class extends $r{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Jc=class extends $r{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this.inTangents,m=this.outTangents;if(!h||!m){let _=(n-e)/(s-e),S=1-_;for(let x=0;x!==a;++x)r[x]=o[l+x]*S+o[c+x]*_;return r}let d=a*2,u=t-1;for(let _=0;_!==a;++_){let S=o[l+_],x=o[c+_],p=u*d+_*2,M=m[p],A=m[p+1],v=t*d+_*2,I=h[v],R=h[v+1],g=em(n,e,M,I,s);r[_]=dp(g,S,A,R,x)}return r}};function dp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function tm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function em(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=dp(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let c=tm(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var Cs=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ia(e,this.TimeBufferType),this.values=ia(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ia(t.times,Array),values:ia(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),bc(t.settings)&&(n.settings={inTangents:ia(t.settings.inTangents,Array),outTangents:ia(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Kc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Zc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Yc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Jc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ja:e=this.InterpolantFactoryMethodDiscrete;break;case Fc:e=this.InterpolantFactoryMethodLinear;break;case Ec:e=this.InterpolantFactoryMethodSmooth;break;case zu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ke("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ja;case this.InterpolantFactoryMethodLinear:return Fc;case this.InterpolantFactoryMethodSmooth:return Ec;case this.InterpolantFactoryMethodBezier:return zu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;bc(this.settings)&&(Ef(this.settings.inTangents,t),Ef(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;bc(this.settings)&&(Af(this.settings.inTangents,t),Af(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ke("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ke("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){Ke("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){Ke("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&g0(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Ke("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ec,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let m=a*n,d=m-n,u=m+n;for(let _=0;_!==n;++_){let S=e[m+_];if(S!==e[d+_]||S!==e[u+_]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let m=a*n,d=o*n;for(let u=0;u!==n;++u)e[d+u]=e[m+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,bc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ef(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Af(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Cs.prototype.ValueTypeName="";Cs.prototype.TimeBufferType=Float32Array;Cs.prototype.ValueBufferType=Float32Array;Cs.prototype.DefaultInterpolation=Fc;var jr=class extends Cs{constructor(t,e,n){super(t,e,n)}};jr.prototype.ValueTypeName="bool";jr.prototype.ValueBufferType=Array;jr.prototype.DefaultInterpolation=ja;jr.prototype.InterpolantFactoryMethodLinear=void 0;jr.prototype.InterpolantFactoryMethodSmooth=void 0;var $c=class extends Cs{constructor(t,e,n,s){super(t,e,n,s)}};$c.prototype.ValueTypeName="color";var jc=class extends Cs{constructor(t,e,n,s){super(t,e,n,s)}};jc.prototype.ValueTypeName="number";var Qc=class extends $r{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Ci.slerpFlat(r,0,o,l-a,o,l,c);return r}},pl=class extends Cs{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Qc(this.times,this.values,this.getValueSize(),t)}};pl.prototype.ValueTypeName="quaternion";pl.prototype.InterpolantFactoryMethodSmooth=void 0;var Qr=class extends Cs{constructor(t,e,n){super(t,e,n)}};Qr.prototype.ValueTypeName="string";Qr.prototype.ValueBufferType=Array;Qr.prototype.DefaultInterpolation=ja;Qr.prototype.InterpolantFactoryMethodLinear=void 0;Qr.prototype.InterpolantFactoryMethodSmooth=void 0;var th=class extends Cs{constructor(t,e,n,s){super(t,e,n,s)}};th.prototype.ValueTypeName="vector";var eh=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,m){return l.push(h,m),this},this.removeHandler=function(h){let m=l.indexOf(h);return m!==-1&&l.splice(m,2),this},this.getHandler=function(h){for(let m=0,d=l.length;m<d;m+=2){let u=l[m],_=l[m+1];if(u.global&&(u.lastIndex=0),u.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},fp=new eh,nh=class{constructor(t){this.manager=t!==void 0?t:fp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};nh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Sa=class extends ii{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new kt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ml=class extends Sa{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ii.DEFAULT_UP),this.updateMatrix(),this.groundColor=new kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Bu=new Je,Cf=new P,Rf=new P,gl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ie(512,512),this.mapType=os,this.map=null,this.mapPass=null,this.matrix=new Je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Kr,this._frameExtents=new ie(1,1),this._viewportCount=1,this._viewports=[new mi(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Cf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Cf),Rf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Rf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Bu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Bu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===la||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(Bu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},wc=new P,Tc=new Ci,cr=new P,xl=class extends ii{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=Fs,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(wc,Tc,cr),cr.x===1&&cr.y===1&&cr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wc,Tc,cr.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(wc,Tc,cr),cr.x===1&&cr.y===1&&cr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wc,Tc,cr.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Yr=new P,Pf=new ie,If=new ie,ns=class extends xl{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ha*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ja*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ha*2*Math.atan(Math.tan(Ja*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Yr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Yr.x,Yr.y).multiplyScalar(-t/Yr.z),Yr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yr.x,Yr.y).multiplyScalar(-t/Yr.z)}getViewSize(t,e){return this.getViewBounds(t,Pf,If),e.subVectors(If,Pf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ja*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Wu=class extends gl{constructor(){super(new ns(90,1,.5,500)),this.isPointLightShadow=!0}},ba=class extends Sa{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Wu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},So=class extends xl{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Xu=class extends gl{constructor(){super(new So(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},_l=class extends Sa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ii.DEFAULT_UP),this.updateMatrix(),this.target=new ii,this.shadow=new Xu}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var sa=-90,ra=1,wa=class extends ii{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ns(sa,ra,t,e);s.layers=this.layers,this.add(s);let r=new ns(sa,ra,t,e);r.layers=this.layers,this.add(r);let o=new ns(sa,ra,t,e);o.layers=this.layers,this.add(o);let a=new ns(sa,ra,t,e);a.layers=this.layers,this.add(a);let c=new ns(sa,ra,t,e);c.layers=this.layers,this.add(c);let l=new ns(sa,ra,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Fs)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===la)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,m=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=S,t.setRenderTarget(n,5,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(m,d,u),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},ih=class extends ns{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},vl=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=nm.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function nm(){this._document.hidden===!1&&this.reset()}var _d="\\[\\]\\.:\\/",im=new RegExp("["+_d+"]","g"),vd="[^"+_d+"]",sm="[^"+_d.replace("\\.","")+"]",rm=/((?:WC+[\/:])*)/.source.replace("WC",vd),om=/(WCOD+)?/.source.replace("WCOD",sm),am=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vd),lm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vd),cm=new RegExp("^"+rm+om+am+lm+"$"),hm=["material","materials","bones","map"],qu=class{constructor(t,e,n){let s=n||ci.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ci=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(im,"")}static parseTrackName(t){let e=cm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);hm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;Ke("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ci.Composite=qu;ci.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ci.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ci.prototype.GetterByBindingType=[ci.prototype._getValue_direct,ci.prototype._getValue_array,ci.prototype._getValue_arrayElement,ci.prototype._getValue_toArray];ci.prototype.SetterByBindingTypeAndVersioning=[[ci.prototype._setValue_direct,ci.prototype._setValue_direct_setNeedsUpdate,ci.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ci.prototype._setValue_array,ci.prototype._setValue_array_setNeedsUpdate,ci.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ci.prototype._setValue_arrayElement,ci.prototype._setValue_arrayElement_setNeedsUpdate,ci.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ci.prototype._setValue_fromArray,ci.prototype._setValue_fromArray_setNeedsUpdate,ci.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var wy=new Float32Array(1);var Rr=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=_n(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(_n(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Td=class Td{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Td.prototype.isMatrix2=!0;var Yu=Td;var yl=class extends Qs{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function yd(i,t,e,n){let s=um(n);switch(e){case rd:return i*t;case dh:return i*t/s.components*s.byteLength;case fh:return i*t/s.components*s.byteLength;case so:return i*t*2/s.components*s.byteLength;case ph:return i*t*2/s.components*s.byteLength;case od:return i*t*3/s.components*s.byteLength;case Rs:return i*t*4/s.components*s.byteLength;case mh:return i*t*4/s.components*s.byteLength;case Pl:case Il:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Dl:case Ll:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xh:case vh:return Math.max(i,16)*Math.max(t,8)/4;case gh:case _h:return Math.max(i,8)*Math.max(t,8)/2;case yh:case Mh:case bh:case wh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Sh:case Nl:case Th:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Eh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ah:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ch:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Rh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ph:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ih:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Dh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Lh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Nh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Uh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Fh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Oh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Bh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case zh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case kh:case Gh:case Vh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Hh:case Wh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ul:case Xh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function um(i){switch(i){case os:case ed:return{byteLength:1,components:1};case Ca:case nd:case hi:return{byteLength:2,components:1};case hh:case uh:return{byteLength:2,components:4};case nr:case ch:case ks:return{byteLength:4,components:1};case id:case sd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Up(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function gm(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,m=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let u;if(l instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array!="undefined"&&l instanceof Float16Array)u=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=i.SHORT;else if(l instanceof Uint32Array)u=i.UNSIGNED_INT;else if(l instanceof Int32Array)u=i.INT;else if(l instanceof Int8Array)u=i.BYTE;else if(l instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:m}}function n(a,c,l){let h=c.array,m=c.updateRanges;if(i.bindBuffer(l,a),m.length===0)i.bufferSubData(l,0,h);else{m.sort((u,_)=>u.start-_.start);let d=0;for(let u=1;u<m.length;u++){let _=m[d],S=m[u];S.start<=_.start+_.count+1?_.count=Math.max(_.count,S.start+S.count-_.start):(++d,m[d]=S)}m.length=d+1;for(let u=0,_=m.length;u<_;u++){let S=m[u];i.bufferSubData(l,S.start*h.BYTES_PER_ELEMENT,h,S.start,S.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var xm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_m=`#ifdef USE_ALPHAHASH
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
#endif`,vm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ym=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bm=`#ifdef USE_AOMAP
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
#endif`,wm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tm=`#ifdef USE_BATCHING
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
#endif`,Em=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Am=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Rm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Pm=`#ifdef USE_IRIDESCENCE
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
#endif`,Im=`#ifdef USE_BUMPMAP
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
#endif`,Dm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Nm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Um=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Om=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Bm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,zm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,km=`#define PI 3.141592653589793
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
} // validated`,Gm=`vec3 transformedNormal = objectNormal;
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
#endif`,Vm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ym=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zm=`#ifdef USE_ENVMAP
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
#endif`,Km=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Jm=`#ifdef USE_ENVMAP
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
#endif`,$m=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jm=`#ifdef USE_ENVMAP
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
#endif`,Qm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,eg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ng=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ig=`#ifdef USE_GRADIENTMAP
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
}`,sg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,og=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ag=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lg=`#ifdef USE_ENVMAP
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
#endif`,cg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ug=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fg=`PhysicalMaterial material;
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
#endif`,pg=`uniform sampler2D dfgLUT;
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
}`,mg=`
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
#endif`,gg=`#if defined( RE_IndirectDiffuse )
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
#endif`,xg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_g=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,vg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Eg=`#if defined( USE_POINTS_UV )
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
#endif`,Ag=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Pg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ig=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dg=`#ifdef USE_MORPHTARGETS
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
#endif`,Lg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ng=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ug=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Fg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Og=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,zg=`#ifdef USE_NORMALMAP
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
#endif`,kg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Yg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Kg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$g=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ex=`float getShadowMask() {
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
}`,nx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ix=`#ifdef USE_SKINNING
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
#endif`,sx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rx=`#ifdef USE_SKINNING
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
#endif`,ox=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ax=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hx=`#ifdef USE_TRANSMISSION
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
#endif`,ux=`#ifdef USE_TRANSMISSION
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
#endif`,dx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,px=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,gx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xx=`uniform sampler2D t2D;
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
}`,_x=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vx=`uniform float backgroundBlurriness;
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
}`,yx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sx=`#include <common>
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
}`,bx=`#if DEPTH_PACKING == 3200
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
}`,wx=`#define DISTANCE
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
}`,Tx=`#define DISTANCE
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
}`,Ex=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ax=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cx=`uniform float scale;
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
}`,Rx=`uniform vec3 diffuse;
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
}`,Px=`#include <common>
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
}`,Ix=`uniform vec3 diffuse;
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
}`,Dx=`#define LAMBERT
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
}`,Lx=`#define LAMBERT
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
}`,Nx=`#define MATCAP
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
}`,Ux=`#define MATCAP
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
}`,Fx=`#define NORMAL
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
}`,Ox=`#define NORMAL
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
}`,Bx=`#define PHONG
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
}`,zx=`#define PHONG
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
}`,kx=`#define STANDARD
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
}`,Gx=`#define STANDARD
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
}`,Vx=`#define TOON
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
}`,Hx=`#define TOON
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
}`,Wx=`uniform float size;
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
}`,Xx=`uniform vec3 diffuse;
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
}`,qx=`#include <common>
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
}`,Yx=`uniform vec3 color;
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
}`,Zx=`uniform float rotation;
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
}`,Kx=`uniform vec3 diffuse;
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
}`,vn={alphahash_fragment:xm,alphahash_pars_fragment:_m,alphamap_fragment:vm,alphamap_pars_fragment:ym,alphatest_fragment:Mm,alphatest_pars_fragment:Sm,aomap_fragment:bm,aomap_pars_fragment:wm,batching_pars_vertex:Tm,batching_vertex:Em,begin_vertex:Am,beginnormal_vertex:Cm,bsdfs:Rm,iridescence_fragment:Pm,bumpmap_pars_fragment:Im,clipping_planes_fragment:Dm,clipping_planes_pars_fragment:Lm,clipping_planes_pars_vertex:Nm,clipping_planes_vertex:Um,color_fragment:Fm,color_pars_fragment:Om,color_pars_vertex:Bm,color_vertex:zm,common:km,defaultnormal_vertex:Gm,displacementmap_pars_vertex:Vm,displacementmap_vertex:Hm,emissivemap_fragment:Wm,emissivemap_pars_fragment:Xm,colorspace_fragment:qm,colorspace_pars_fragment:Ym,envmap_fragment:Zm,envmap_common_pars_fragment:Km,envmap_pars_fragment:Jm,envmap_pars_vertex:$m,envmap_physical_pars_fragment:lg,envmap_vertex:jm,fog_vertex:Qm,fog_pars_vertex:tg,fog_fragment:eg,fog_pars_fragment:ng,gradientmap_pars_fragment:ig,lightmap_pars_fragment:sg,lights_lambert_fragment:rg,lights_lambert_pars_fragment:og,lights_pars_begin:ag,lights_toon_fragment:cg,lights_toon_pars_fragment:hg,lights_phong_fragment:ug,lights_phong_pars_fragment:dg,lights_physical_fragment:fg,lights_physical_pars_fragment:pg,lights_fragment_begin:mg,lights_fragment_maps:gg,lights_fragment_end:xg,lightprobes_pars_fragment:_g,logdepthbuf_fragment:vg,logdepthbuf_pars_fragment:yg,logdepthbuf_pars_vertex:Mg,logdepthbuf_vertex:Sg,map_fragment:bg,map_pars_fragment:wg,map_particle_fragment:Tg,map_particle_pars_fragment:Eg,metalnessmap_fragment:Ag,metalnessmap_pars_fragment:Cg,morphinstance_vertex:Rg,morphcolor_vertex:Pg,morphnormal_vertex:Ig,morphtarget_pars_vertex:Dg,morphtarget_vertex:Lg,normal_fragment_begin:Ng,normal_fragment_maps:Ug,normal_pars_fragment:Fg,normal_pars_vertex:Og,normal_vertex:Bg,normalmap_pars_fragment:zg,clearcoat_normal_fragment_begin:kg,clearcoat_normal_fragment_maps:Gg,clearcoat_pars_fragment:Vg,iridescence_pars_fragment:Hg,opaque_fragment:Wg,packing:Xg,premultiplied_alpha_fragment:qg,project_vertex:Yg,dithering_fragment:Zg,dithering_pars_fragment:Kg,roughnessmap_fragment:Jg,roughnessmap_pars_fragment:$g,shadowmap_pars_fragment:jg,shadowmap_pars_vertex:Qg,shadowmap_vertex:tx,shadowmask_pars_fragment:ex,skinbase_vertex:nx,skinning_pars_vertex:ix,skinning_vertex:sx,skinnormal_vertex:rx,specularmap_fragment:ox,specularmap_pars_fragment:ax,tonemapping_fragment:lx,tonemapping_pars_fragment:cx,transmission_fragment:hx,transmission_pars_fragment:ux,uv_pars_fragment:dx,uv_pars_vertex:fx,uv_vertex:px,worldpos_vertex:mx,background_vert:gx,background_frag:xx,backgroundCube_vert:_x,backgroundCube_frag:vx,cube_vert:yx,cube_frag:Mx,depth_vert:Sx,depth_frag:bx,distance_vert:wx,distance_frag:Tx,equirect_vert:Ex,equirect_frag:Ax,linedashed_vert:Cx,linedashed_frag:Rx,meshbasic_vert:Px,meshbasic_frag:Ix,meshlambert_vert:Dx,meshlambert_frag:Lx,meshmatcap_vert:Nx,meshmatcap_frag:Ux,meshnormal_vert:Fx,meshnormal_frag:Ox,meshphong_vert:Bx,meshphong_frag:zx,meshphysical_vert:kx,meshphysical_frag:Gx,meshtoon_vert:Vx,meshtoon_frag:Hx,points_vert:Wx,points_frag:Xx,shadow_vert:qx,shadow_frag:Yx,sprite_vert:Zx,sprite_frag:Kx},ae={common:{diffuse:{value:new kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nn},alphaMap:{value:null},alphaMapTransform:{value:new nn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nn}},envmap:{envMap:{value:null},envMapRotation:{value:new nn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nn},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nn},alphaTest:{value:0},uvTransform:{value:new nn}},sprite:{diffuse:{value:new kt(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nn},alphaMap:{value:null},alphaMapTransform:{value:new nn},alphaTest:{value:0}}},pr={basic:{uniforms:as([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.fog]),vertexShader:vn.meshbasic_vert,fragmentShader:vn.meshbasic_frag},lambert:{uniforms:as([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new kt(0)},envMapIntensity:{value:1}}]),vertexShader:vn.meshlambert_vert,fragmentShader:vn.meshlambert_frag},phong:{uniforms:as([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new kt(0)},specular:{value:new kt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:vn.meshphong_vert,fragmentShader:vn.meshphong_frag},standard:{uniforms:as([ae.common,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.roughnessmap,ae.metalnessmap,ae.fog,ae.lights,{emissive:{value:new kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:vn.meshphysical_vert,fragmentShader:vn.meshphysical_frag},toon:{uniforms:as([ae.common,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.gradientmap,ae.fog,ae.lights,{emissive:{value:new kt(0)}}]),vertexShader:vn.meshtoon_vert,fragmentShader:vn.meshtoon_frag},matcap:{uniforms:as([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,{matcap:{value:null}}]),vertexShader:vn.meshmatcap_vert,fragmentShader:vn.meshmatcap_frag},points:{uniforms:as([ae.points,ae.fog]),vertexShader:vn.points_vert,fragmentShader:vn.points_frag},dashed:{uniforms:as([ae.common,ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:vn.linedashed_vert,fragmentShader:vn.linedashed_frag},depth:{uniforms:as([ae.common,ae.displacementmap]),vertexShader:vn.depth_vert,fragmentShader:vn.depth_frag},normal:{uniforms:as([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,{opacity:{value:1}}]),vertexShader:vn.meshnormal_vert,fragmentShader:vn.meshnormal_frag},sprite:{uniforms:as([ae.sprite,ae.fog]),vertexShader:vn.sprite_vert,fragmentShader:vn.sprite_frag},background:{uniforms:{uvTransform:{value:new nn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:vn.background_vert,fragmentShader:vn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nn}},vertexShader:vn.backgroundCube_vert,fragmentShader:vn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:vn.cube_vert,fragmentShader:vn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:vn.equirect_vert,fragmentShader:vn.equirect_frag},distance:{uniforms:as([ae.common,ae.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:vn.distance_vert,fragmentShader:vn.distance_frag},shadow:{uniforms:as([ae.lights,ae.fog,{color:{value:new kt(0)},opacity:{value:1}}]),vertexShader:vn.shadow_vert,fragmentShader:vn.shadow_frag}};pr.physical={uniforms:as([pr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nn},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new nn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nn},sheen:{value:0},sheenColor:{value:new kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nn},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nn},attenuationDistance:{value:0},attenuationColor:{value:new kt(0)},specularColor:{value:new kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nn},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nn}}]),vertexShader:vn.meshphysical_vert,fragmentShader:vn.meshphysical_frag};var Yh={r:0,b:0,g:0},Jx=new Je,Fp=new nn;Fp.set(-1,0,0,0,1,0,0,0,1);function $x(i,t,e,n,s,r){let o=new kt(0),a=s===!0?0:1,c,l,h=null,m=0,d=null;function u(M){let A=M.isScene===!0?M.background:null;if(A&&A.isTexture){let v=M.backgroundBlurriness>0;A=t.get(A,v)}return A}function _(M){let A=!1,v=u(M);v===null?x(o,a):v&&v.isColor&&(x(v,1),A=!0);let I=i.xr.getEnvironmentBlendMode();I==="additive"?e.buffers.color.setClear(0,0,0,1,r):I==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||A)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(M,A){let v=u(A);v&&v.isCubeTexture?(l===void 0&&(l=new Ue(new De(1,1,1),new si({name:"BackgroundCubeMaterial",uniforms:Ao(pr.backgroundCube.uniforms),vertexShader:pr.backgroundCube.vertexShader,fragmentShader:pr.backgroundCube.fragmentShader,side:Ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(I,R,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Jx.makeRotationFromEuler(A.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Fp),l.material.toneMapped=Sn.getTransfer(v.colorSpace)!==Fn,(h!==v||m!==v.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,m=v.version,d=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Ue(new Hi(2,2),new si({name:"BackgroundMaterial",uniforms:Ao(pr.background.uniforms),vertexShader:pr.background.vertexShader,fragmentShader:pr.background.fragmentShader,side:no,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.toneMapped=Sn.getTransfer(v.colorSpace)!==Fn,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||m!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,m=v.version,d=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function x(M,A){M.getRGB(Yh,xd(i)),e.buffers.color.setClear(Yh.r,Yh.g,Yh.b,A,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,A=1){o.set(M),a=A,x(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(M){a=M,x(o,a)},render:_,addToRenderList:S,dispose:p}}function jx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(G,W,et,B,nt){let ut=!1,q=m(G,B,et,W);r!==q&&(r=q,l(r.object)),ut=u(G,B,et,nt),ut&&_(G,B,et,nt),nt!==null&&t.update(nt,i.ELEMENT_ARRAY_BUFFER),(ut||o)&&(o=!1,v(G,W,et,B),nt!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(nt).buffer))}function c(){return i.createVertexArray()}function l(G){return i.bindVertexArray(G)}function h(G){return i.deleteVertexArray(G)}function m(G,W,et,B){let nt=B.wireframe===!0,ut=n[W.id];ut===void 0&&(ut={},n[W.id]=ut);let q=G.isInstancedMesh===!0?G.id:0,ct=ut[q];ct===void 0&&(ct={},ut[q]=ct);let Y=ct[et.id];Y===void 0&&(Y={},ct[et.id]=Y);let U=Y[nt];return U===void 0&&(U=d(c()),Y[nt]=U),U}function d(G){let W=[],et=[],B=[];for(let nt=0;nt<e;nt++)W[nt]=0,et[nt]=0,B[nt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:W,enabledAttributes:et,attributeDivisors:B,object:G,attributes:{},index:null}}function u(G,W,et,B){let nt=r.attributes,ut=W.attributes,q=0,ct=et.getAttributes();for(let Y in ct)if(ct[Y].location>=0){let rt=nt[Y],bt=ut[Y];if(bt===void 0&&(Y==="instanceMatrix"&&G.instanceMatrix&&(bt=G.instanceMatrix),Y==="instanceColor"&&G.instanceColor&&(bt=G.instanceColor)),rt===void 0||rt.attribute!==bt||bt&&rt.data!==bt.data)return!0;q++}return r.attributesNum!==q||r.index!==B}function _(G,W,et,B){let nt={},ut=W.attributes,q=0,ct=et.getAttributes();for(let Y in ct)if(ct[Y].location>=0){let rt=ut[Y];rt===void 0&&(Y==="instanceMatrix"&&G.instanceMatrix&&(rt=G.instanceMatrix),Y==="instanceColor"&&G.instanceColor&&(rt=G.instanceColor));let bt={};bt.attribute=rt,rt&&rt.data&&(bt.data=rt.data),nt[Y]=bt,q++}r.attributes=nt,r.attributesNum=q,r.index=B}function S(){let G=r.newAttributes;for(let W=0,et=G.length;W<et;W++)G[W]=0}function x(G){p(G,0)}function p(G,W){let et=r.newAttributes,B=r.enabledAttributes,nt=r.attributeDivisors;et[G]=1,B[G]===0&&(i.enableVertexAttribArray(G),B[G]=1),nt[G]!==W&&(i.vertexAttribDivisor(G,W),nt[G]=W)}function M(){let G=r.newAttributes,W=r.enabledAttributes;for(let et=0,B=W.length;et<B;et++)W[et]!==G[et]&&(i.disableVertexAttribArray(et),W[et]=0)}function A(G,W,et,B,nt,ut,q){q===!0?i.vertexAttribIPointer(G,W,et,nt,ut):i.vertexAttribPointer(G,W,et,B,nt,ut)}function v(G,W,et,B){S();let nt=B.attributes,ut=et.getAttributes(),q=W.defaultAttributeValues;for(let ct in ut){let Y=ut[ct];if(Y.location>=0){let U=nt[ct];if(U===void 0&&(ct==="instanceMatrix"&&G.instanceMatrix&&(U=G.instanceMatrix),ct==="instanceColor"&&G.instanceColor&&(U=G.instanceColor)),U!==void 0){let rt=U.normalized,bt=U.itemSize,ee=t.get(U);if(ee===void 0)continue;let tt=ee.buffer,At=ee.type,te=ee.bytesPerElement,fe=At===i.INT||At===i.UNSIGNED_INT||U.gpuType===ch;if(U.isInterleavedBufferAttribute){let wt=U.data,Me=wt.isInterleavedBuffer===!0?wt.stride:wt.itemSize,Oe=U.offset;if(wt.isInstancedInterleavedBuffer||wt.isInstancedBufferAttribute){for(let ue=0;ue<Y.locationSize;ue++)p(Y.location+ue,wt.meshPerAttribute);G.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=wt.meshPerAttribute*wt.count)}else for(let ue=0;ue<Y.locationSize;ue++)x(Y.location+ue);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let ue=0;ue<Y.locationSize;ue++)A(Y.location+ue,bt/Y.locationSize,At,rt,Me*te,(Oe+bt/Y.locationSize*ue)*te,fe)}else{if(U.isInstancedBufferAttribute){for(let wt=0;wt<Y.locationSize;wt++)p(Y.location+wt,U.meshPerAttribute);G.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let wt=0;wt<Y.locationSize;wt++)x(Y.location+wt);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let wt=0;wt<Y.locationSize;wt++)A(Y.location+wt,bt/Y.locationSize,At,rt,bt*te,bt/Y.locationSize*wt*te,fe)}}else if(q!==void 0){let rt=q[ct];if(rt!==void 0)switch(rt.length){case 2:i.vertexAttrib2fv(Y.location,rt);break;case 3:i.vertexAttrib3fv(Y.location,rt);break;case 4:i.vertexAttrib4fv(Y.location,rt);break;default:i.vertexAttrib1fv(Y.location,rt)}}}}M()}function I(){O();for(let G in n){let W=n[G];for(let et in W){let B=W[et];for(let nt in B){let ut=B[nt];for(let q in ut)h(ut[q].object),delete ut[q];delete B[nt]}}delete n[G]}}function R(G){if(n[G.id]===void 0)return;let W=n[G.id];for(let et in W){let B=W[et];for(let nt in B){let ut=B[nt];for(let q in ut)h(ut[q].object),delete ut[q];delete B[nt]}}delete n[G.id]}function g(G){for(let W in n){let et=n[W];for(let B in et){let nt=et[B];if(nt[G.id]===void 0)continue;let ut=nt[G.id];for(let q in ut)h(ut[q].object),delete ut[q];delete nt[G.id]}}}function b(G){for(let W in n){let et=n[W],B=G.isInstancedMesh===!0?G.id:0,nt=et[B];if(nt!==void 0){for(let ut in nt){let q=nt[ut];for(let ct in q)h(q[ct].object),delete q[ct];delete nt[ut]}delete et[B],Object.keys(et).length===0&&delete n[W]}}}function O(){L(),o=!0,r!==s&&(r=s,l(r.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:O,resetDefaultState:L,dispose:I,releaseStatesOfGeometry:R,releaseStatesOfObject:b,releaseStatesOfProgram:g,initAttributes:S,enableAttribute:x,disableUnusedAttributes:M}}function Qx(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function o(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function a(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let d=0;for(let u=0;u<h;u++)d+=l[u];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function t_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==Rs&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let b=g===hi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==os&&g!==ks&&!b&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(ke("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&m===!1;e.reversedDepthBuffer===!0&&m===!1&&ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&m===!0&&ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=i.getParameter(i.MAX_SAMPLES),R=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:m,maxTextures:u,maxVertexTextures:_,maxTextureSize:S,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:M,maxVaryings:A,maxFragmentUniforms:v,maxSamples:I,samples:R}}function e_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new fs,a=new nn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(m,d){let u=m.length!==0||d||n!==0||s;return s=d,n=m.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,d){e=h(m,d,0)},this.setState=function(m,d,u){let _=m.clippingPlanes,S=m.clipIntersection,x=m.clipShadows,p=i.get(m);if(!s||_===null||_.length===0||r&&!x)r?h(null):l();else{let M=r?0:n,A=M*4,v=p.clippingState||null;c.value=v,v=h(_,d,A,u);for(let I=0;I!==A;++I)v[I]=e[I];p.clippingState=v,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(m,d,u,_){let S=m!==null?m.length:0,x=null;if(S!==0){if(x=c.value,_!==!0||x===null){let p=u+S*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(x===null||x.length<p)&&(x=new Float32Array(p));for(let A=0,v=u;A!==S;++A,v+=4)o.copy(m[A]).applyMatrix4(M,a),o.normal.toArray(x,v),x[v+3]=o.constant}c.value=x,c.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,x}}var Co=class extends ni{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new cl(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new De(5,5,5),r=new si({name:"CubemapFromEquirect",uniforms:Ao(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ji,blending:Xi});r.uniforms.tEquirect.value=e;let o=new Ue(s,r),a=e.minFilter;return e.minFilter===er&&(e.minFilter=ps),new wa(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},pp=256,n_=3,i_=20,Op=256,Bp=16,s_=3,r_=new P,o_=new kt,Pa=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new wa(1,10,null),this._boxMesh=new Ue(new De(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=r_}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let m=c.autoClear,d=c.autoClearColor,u=c.autoClearDepth,_=c.autoClearStencil,S=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,S===null&&(t.background=c.getClearColor(o_));let x=new wa(n,s,h);return x.position.copy(a),x.update(c,t),c.autoClear=m,c.autoClearColor=d,c.autoClearDepth=u,c.autoClearStencil=_,t.background=S,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(pp,fd(t))}_fromTexture(t,e){t.mapping===Eo||t.mapping===Aa?this._setSize(t.image.length===0?pp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=mp(t,!1,!1),n=Math.log2(t)-n_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=mp(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Eo||t.mapping===Aa?(this._cubemapMaterial===null&&(this._cubemapMaterial=xp()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=gp()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=a_(),this._integrationMaterial=l_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Bp);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-s_)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(Op*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=c_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function mp(i,t,e){return new Co(i,{minFilter:er,generateMipmaps:t,type:hi,colorSpace:vo,depthBuffer:e})}function kl(i,t,e){return new si({name:i,uniforms:t,vertexShader:vn.cube_vert,fragmentShader:e,side:Ji,blending:Xi,depthTest:!1,depthWrite:!1})}function a_(){return kl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Op}u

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
	`)}function l_(){return kl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Bp}},`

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
	`)}function c_(){return kl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${i_}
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
	`)}function gp(){return kl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function xp(){return kl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function h_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,u=!1){return d==null?null:u?o(d):r(d)}function r(d){if(d&&d.isTexture){let u=d.mapping;if(u===oh||u===ah)if(t.has(d)){let _=t.get(d).texture;return a(_,d.mapping)}else{let _=d.image;if(_&&_.height>0){let S=new Co(_.height);return S.fromEquirectangularTexture(i,d),t.set(d,S),d.addEventListener("dispose",l),a(S.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let u=d.mapping,_=u===oh||u===ah,S=u===Eo||u===Aa;if(_||S){let x=e.get(d),p=x!==void 0?x.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new Pa(i)),x=_?n.fromEquirectangular(d,x):n.fromCubemap(d,x),x.texture.pmremVersion=d.pmremVersion,e.set(d,x),x.texture;if(x!==void 0)return x.texture;{let M=d.image;return _&&M&&M.height>0||S&&M&&c(M)?(n===null&&(n=new Pa(i)),x=_?n.fromEquirectangular(d):n.fromCubemap(d),x.texture.pmremVersion=d.pmremVersion,e.set(d,x),d.addEventListener("dispose",h),x.texture):null}}}return d}function a(d,u){return u===oh?d.mapping=Eo:u===ah&&(d.mapping=Aa),d}function c(d){let u=0,_=6;for(let S=0;S<_;S++)d[S]!==void 0&&u++;return u===_}function l(d){let u=d.target;u.removeEventListener("dispose",l);let _=t.get(u);_!==void 0&&(t.delete(u),_.dispose())}function h(d){let u=d.target;u.removeEventListener("dispose",h);let _=e.get(u);_!==void 0&&(e.delete(u),_.dispose())}function m(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:m}}function u_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ka("WebGLRenderer: "+n+" extension not supported."),s}}}function d_(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(_=>delete s[_]);function a(_){c(_.target)}function c(_){_.index!==null&&t.remove(_.index);for(let x in _.attributes)t.remove(_.attributes[x]);_.removeEventListener("dispose",a),delete s[_.id],o.unregister(_);let S=r.get(_);S&&(t.remove(S),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function l(_,S){return s[S.id]!==void 0||(S.addEventListener("dispose",a),s[S.id]=new WeakRef(S),o.register(S,S.id,S),e.memory.geometries++),S}function h(_){let S=_.attributes;for(let x in S)t.update(S[x],i.ARRAY_BUFFER)}function m(_){let S=_.index,x=_.attributes.position,p=0;if(x===void 0)return;let M=S!==null?S.array.length:x.array.length/3-1,A=x.count>=65535?ol:rl,v=new A(Math.ceil(M/3)*6,1),I=v.array;if(S!==null){let g=S.array;p=S.version;for(let b=0,O=0;b<M;b+=3){let L=g[b+0],G=g[b+1],W=g[b+2];I[O++]=L,I[O++]=G,I[O++]=G,I[O++]=W,I[O++]=W,I[O++]=L}}else{p=x.version;for(let g=0,b=0;g<M;g+=3){let O=g+0,L=g+1,G=g+2;I[b++]=O,I[b++]=L,I[b++]=L,I[b++]=G,I[b++]=G,I[b++]=O}}v.version=p;let R=r.get(_);R&&t.remove(R),r.set(_,v)}function d(_){let S=r.get(_);if(S){let x=_.index;x!==null&&S.version<x.version&&m(_)}else m(_);return r.get(_)}function u(){for(let _ in s){let S=s[_].deref();S!==void 0&&c(S)}}return{get:l,update:h,getWireframeAttribute:d,dispose:u}}function f_(i,t,e){let n;function s(m){n=m}let r,o;function a(m){r=m.type,o=m.bytesPerElement}function c(m,d){i.drawElements(n,d,r,m*o),e.update(d,n,1)}function l(m,d,u){u!==0&&(i.drawElementsInstanced(n,d,r,m*o,u),e.update(d,n,u))}function h(m,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,m,0,u);let S=0;for(let x=0;x<u;x++)S+=d[x];e.update(S,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function p_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Ke("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function m_(i,t,e){let n=new WeakMap,s=new mi;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,m=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==m){let O=function(){g.dispose(),n.delete(a),a.removeEventListener("dispose",O)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,S=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],A=0;u===!0&&(A=1),_===!0&&(A=2),S===!0&&(A=3);let v=a.attributes.position.count*A,I=1;v>t.maxTextureSize&&(I=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let R=new Float32Array(v*I*4*m),g=new nl(R,v,I,m);g.type=ks,g.needsUpdate=!0;let b=A*4;for(let L=0;L<m;L++){let G=x[L],W=p[L],et=M[L],B=v*I*4*L;for(let nt=0;nt<G.count;nt++){let ut=nt*b;u===!0&&(s.fromBufferAttribute(G,nt),R[B+ut+0]=s.x,R[B+ut+1]=s.y,R[B+ut+2]=s.z,R[B+ut+3]=0),_===!0&&(s.fromBufferAttribute(W,nt),R[B+ut+4]=s.x,R[B+ut+5]=s.y,R[B+ut+6]=s.z,R[B+ut+7]=0),S===!0&&(s.fromBufferAttribute(et,nt),R[B+ut+8]=s.x,R[B+ut+9]=s.y,R[B+ut+10]=s.z,R[B+ut+11]=et.itemSize===4?s.w:1)}}d={count:m,texture:g,size:new ie(v,I)},n.set(a,d),a.addEventListener("dispose",O)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let u=0;for(let S=0;S<l.length;S++)u+=l[S];let _=a.morphTargetsRelative?1:1-u;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function g_(i,t,e,n,s){let r=new WeakMap;function o(l){let h=s.render.frame,m=l.geometry,d=t.get(l,m);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let u=l.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return d}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var x_={[bl]:"LINEAR_TONE_MAPPING",[wl]:"REINHARD_TONE_MAPPING",[Tl]:"CINEON_TONE_MAPPING",[To]:"ACES_FILMIC_TONE_MAPPING",[Al]:"AGX_TONE_MAPPING",[Cl]:"NEUTRAL_TONE_MAPPING",[El]:"CUSTOM_TONE_MAPPING"};function __(i,t,e,n,s,r){let o=new ni(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new On;h.setAttribute("position",new $e([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new $e([0,2,0,0,2,0],2));let m=new Ma({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ue(h,m),u=new So(-1,1,1,-1,0,1),_=null,S=null,x=!1,p,M=null,A=[],v=!1;this.setSize=function(I,R){o.setSize(I,R),a!==null&&a.setSize(I,R),c!==null&&c.setSize(I,R);for(let g=0;g<A.length;g++){let b=A[g];b.setSize&&b.setSize(I,R)}},this.setEffects=function(I){A=I,v=A.length>0&&A[0].isRenderPass===!0;let R=o.width,g=o.height;A.length>0&&a===null&&(a=new ni(R,g,{type:hi,depthBuffer:!1,stencilBuffer:!1}),c=new ni(R,g,{type:hi,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&A.some(O=>O.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&l===null&&(l=new tr(R,g),r===!0&&(l.format=ir,l.type=Pr)),o.dispose(),o.depthTexture=b?l:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let O=0;O<A.length;O++){let L=A[O];L.setSize&&L.setSize(R,g),b&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(l)}},this.begin=function(I,R){if(x||I.toneMapping===dr&&A.length===0)return!1;if(M=R,R!==null){let g=R.width,b=R.height;(o.width!==g||o.height!==b)&&this.setSize(g,b)}return v===!1&&I.setRenderTarget(o),p=I.toneMapping,I.toneMapping=dr,!0},this.hasRenderPass=function(){return v},this.end=function(I,R){I.toneMapping=p,x=!0;let g=o,b=a;for(let O=0;O<A.length;O++){let L=A[O];L.enabled!==!1&&(L.render(I,b,g,R),L.needsSwap!==!1&&(g=b,b=b===a?c:a))}if(_!==I.outputColorSpace||S!==I.toneMapping){_=I.outputColorSpace,S=I.toneMapping,m.defines={},Sn.getTransfer(_)===Fn&&(m.defines.SRGB_TRANSFER="");let O=x_[S];O&&(m.defines[O]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=g.texture,I.setRenderTarget(M),I.render(d,u),M=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),m.dispose()}}var zp=new ms,kp=new tr(1,1),Gp=new hl(1),Vp=new nl,Hp=new zc,Wp=new cl,_p=[],vp=[],yp=new Float32Array(16),Mp=new Float32Array(9),Sp=new Float32Array(4);function Ia(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=_p[s];if(r===void 0&&(r=new Float32Array(s),_p[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Fi(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Oi(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Jh(i,t){let e=vp[t];e===void 0&&(e=new Int32Array(t),vp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function v_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function y_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fi(e,t))return;i.uniform2fv(this.addr,t),Oi(e,t)}}function M_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Fi(e,t))return;i.uniform3fv(this.addr,t),Oi(e,t)}}function S_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fi(e,t))return;i.uniform4fv(this.addr,t),Oi(e,t)}}function b_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Fi(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Oi(e,t)}else{if(Fi(e,n))return;Sp.set(n),i.uniformMatrix2fv(this.addr,!1,Sp),Oi(e,n)}}function w_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Fi(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Oi(e,t)}else{if(Fi(e,n))return;Mp.set(n),i.uniformMatrix3fv(this.addr,!1,Mp),Oi(e,n)}}function T_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Fi(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Oi(e,t)}else{if(Fi(e,n))return;yp.set(n),i.uniformMatrix4fv(this.addr,!1,yp),Oi(e,n)}}function E_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function A_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fi(e,t))return;i.uniform2iv(this.addr,t),Oi(e,t)}}function C_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fi(e,t))return;i.uniform3iv(this.addr,t),Oi(e,t)}}function R_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fi(e,t))return;i.uniform4iv(this.addr,t),Oi(e,t)}}function P_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function I_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fi(e,t))return;i.uniform2uiv(this.addr,t),Oi(e,t)}}function D_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fi(e,t))return;i.uniform3uiv(this.addr,t),Oi(e,t)}}function L_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fi(e,t))return;i.uniform4uiv(this.addr,t),Oi(e,t)}}function $h(i){return i.version===0&&(i.compareFunction=cd,i.needsUpdate=!0),i}function N_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=$h(kp):r=zp,e.setTexture2D(t||r,s)}function U_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Hp,s)}function F_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=$h(Gp):r=Wp,e.setTextureCube(t||r,s)}function O_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Vp,s)}function B_(i){switch(i){case 5126:return v_;case 35664:return y_;case 35665:return M_;case 35666:return S_;case 35674:return b_;case 35675:return w_;case 35676:return T_;case 5124:case 35670:return E_;case 35667:case 35671:return A_;case 35668:case 35672:return C_;case 35669:case 35673:return R_;case 5125:return P_;case 36294:return I_;case 36295:return D_;case 36296:return L_;case 35678:case 36198:case 36298:case 36306:case 35682:return N_;case 35679:case 36299:case 36307:return U_;case 35680:case 36300:case 36308:case 36293:return F_;case 36289:case 36303:case 36311:case 36292:return O_}}function z_(i,t){i.uniform1fv(this.addr,t)}function k_(i,t){let e=Ia(t,this.size,2);i.uniform2fv(this.addr,e)}function G_(i,t){let e=Ia(t,this.size,3);i.uniform3fv(this.addr,e)}function V_(i,t){let e=Ia(t,this.size,4);i.uniform4fv(this.addr,e)}function H_(i,t){let e=Ia(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function W_(i,t){let e=Ia(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function X_(i,t){let e=Ia(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function q_(i,t){i.uniform1iv(this.addr,t)}function Y_(i,t){i.uniform2iv(this.addr,t)}function Z_(i,t){i.uniform3iv(this.addr,t)}function K_(i,t){i.uniform4iv(this.addr,t)}function J_(i,t){i.uniform1uiv(this.addr,t)}function $_(i,t){i.uniform2uiv(this.addr,t)}function j_(i,t){i.uniform3uiv(this.addr,t)}function Q_(i,t){i.uniform4uiv(this.addr,t)}function tv(i,t,e){let n=this.cache,s=t.length,r=Jh(e,s);Fi(n,r)||(i.uniform1iv(this.addr,r),Oi(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=$h(kp):o=zp;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function ev(i,t,e){let n=this.cache,s=t.length,r=Jh(e,s);Fi(n,r)||(i.uniform1iv(this.addr,r),Oi(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Hp,r[o])}function nv(i,t,e){let n=this.cache,s=t.length,r=Jh(e,s);Fi(n,r)||(i.uniform1iv(this.addr,r),Oi(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=$h(Gp):o=Wp;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function iv(i,t,e){let n=this.cache,s=t.length,r=Jh(e,s);Fi(n,r)||(i.uniform1iv(this.addr,r),Oi(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Vp,r[o])}function sv(i){switch(i){case 5126:return z_;case 35664:return k_;case 35665:return G_;case 35666:return V_;case 35674:return H_;case 35675:return W_;case 35676:return X_;case 5124:case 35670:return q_;case 35667:case 35671:return Y_;case 35668:case 35672:return Z_;case 35669:case 35673:return K_;case 5125:return J_;case 36294:return $_;case 36295:return j_;case 36296:return Q_;case 35678:case 36198:case 36298:case 36306:case 35682:return tv;case 35679:case 36299:case 36307:return ev;case 35680:case 36300:case 36308:case 36293:return nv;case 36289:case 36303:case 36311:case 36292:return iv}}var Cd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=B_(e.type)}},Rd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=sv(e.type)}},Pd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Ed=/(\w+)(\])?(\[|\.)?/g;function bp(i,t){i.seq.push(t),i.map[t.id]=t}function rv(i,t,e){let n=i.name,s=n.length;for(Ed.lastIndex=0;;){let r=Ed.exec(n),o=Ed.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){bp(e,l===void 0?new Cd(a,i,t):new Rd(a,i,t));break}else{let m=e.map[a];m===void 0&&(m=new Pd(a),bp(e,m)),e=m}}}var Ra=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);rv(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function wp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var ov=37297,av=0;function lv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Tp=new nn;function cv(i){Sn._getMatrix(Tp,Sn.workingColorSpace,i);let t=`mat3( ${Tp.elements.map(e=>e.toFixed(4))} )`;switch(Sn.getTransfer(i)){case Qa:return[t,"LinearTransferOETF"];case Fn:return[t,"sRGBTransferOETF"];default:return ke("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ep(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+lv(i.getShaderSource(t),a)}else return r}function hv(i,t){let e=cv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var uv={[bl]:"Linear",[wl]:"Reinhard",[Tl]:"Cineon",[To]:"ACESFilmic",[Al]:"AgX",[Cl]:"Neutral",[El]:"Custom"};function dv(i,t){let e=uv[t];return e===void 0?(ke("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Zh=new P;function fv(){Sn.getLuminanceCoefficients(Zh);let i=Zh.x.toFixed(4),t=Zh.y.toFixed(4),e=Zh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function pv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zl).join(`
`)}function mv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function gv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function zl(i){return i!==""}function Ap(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Cp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var xv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Id(i){return i.replace(xv,_v)}function _v(i,t){let e=vn[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Id(e)}var vv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rp(i){return i.replace(vv,yv)}function yv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Pp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Mv={[bo]:"SHADOWMAP_TYPE_PCF",[Ta]:"SHADOWMAP_TYPE_VSM"};function Sv(i){return Mv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var bv={[Aa]:"ENVMAP_MODE_REFRACTION"};function wv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":bv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Tv={[Qu]:"ENVMAP_BLENDING_MULTIPLY",[Kf]:"ENVMAP_BLENDING_MIX",[Jf]:"ENVMAP_BLENDING_ADD"};function Ev(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Tv[i.combine]||"ENVMAP_BLENDING_NONE"}function Av(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Sv(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=wv(e),m=Ev(e),d=pv(e),u=mv(r),_=s.createProgram(),S,x,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(S=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(zl).join(`
`),S.length>0&&(S+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(zl).join(`
`),x.length>0&&(x+=`
`)):(S=[Pp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zl).join(`
`),x=[Pp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+m:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==dr?"#define TONE_MAPPING":"",e.toneMapping!==dr?vn.tonemapping_pars_fragment:"",e.toneMapping!==dr?dv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",vn.colorspace_pars_fragment,hv("linearToOutputTexel",e.outputColorSpace),fv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(zl).join(`
`)),o=Id(o),o=Ap(o,e),o=Cp(o,e),a=Id(a),a=Ap(a,e),a=Cp(a,e),o=Rp(o),a=Rp(a),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,S=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,x=["#define varying in",e.glslVersion===ud?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ud?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let M=p+S+o,A=p+x+a,v=wp(s,s.VERTEX_SHADER,M),I=wp(s,s.FRAGMENT_SHADER,A);s.attachShader(_,v),s.attachShader(_,I),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function R(L){if(i.debug.checkShaderErrors){let G=s.getProgramInfoLog(_)||"",W=s.getShaderInfoLog(v)||"",et=s.getShaderInfoLog(I)||"",B=G.trim(),nt=W.trim(),ut=et.trim(),q=!0,ct=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,v,I);else{let Y=Ep(s,v,"vertex"),U=Ep(s,I,"fragment");Ke("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+B+`
`+Y+`
`+U)}else B!==""?ke("WebGLProgram: Program Info Log:",B):(nt===""||ut==="")&&(ct=!1);ct&&(L.diagnostics={runnable:q,programLog:B,vertexShader:{log:nt,prefix:S},fragmentShader:{log:ut,prefix:x}})}s.deleteShader(v),s.deleteShader(I),g=new Ra(s,_),b=gv(s,_)}let g;this.getUniforms=function(){return g===void 0&&R(this),g};let b;this.getAttributes=function(){return b===void 0&&R(this),b};let O=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=s.getProgramParameter(_,ov)),O},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=av++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=v,this.fragmentShader=I,this}var Cv=0,Dd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ld(t),e.set(t,n)),n}},Ld=class{constructor(t){this.id=Cv++,this.code=t,this.usedTimes=0}};function Rv(i){return i===so||i===Nl||i===Ul}function Pv(i,t,e,n,s,r){let o=new il,a=new Dd,c=new Set,l=[],h=new Map,m=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(g){return c.add(g),g===0?"uv":`uv${g}`}function _(g,b,O,L,G,W){let et=L.fog,B=G.geometry,nt=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?L.environment:null,ut=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,q=t.get(g.envMap||nt,ut),ct=d[g.type],Y=n.precision;g.precision!==null&&(Y=n.getMaxPrecision(g.precision),Y!==g.precision&&ke("WebGLProgram.getParameters:",g.precision,"not supported, using",Y,"instead."));let U=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,rt=U!==void 0?U.length:0,bt=0;B.morphAttributes.position!==void 0&&(bt=1),B.morphAttributes.normal!==void 0&&(bt=2),B.morphAttributes.color!==void 0&&(bt=3);let ee,tt,At,te;if(ct){let Xt=pr[ct];ee=Xt.vertexShader,tt=Xt.fragmentShader}else{ee=g.vertexShader,tt=g.fragmentShader;let Xt=a.getVertexShaderStage(g),Ge=a.getFragmentShaderStage(g);a.update(g,Xt,Ge),At=Xt.id,te=Ge.id}let fe=i.getRenderTarget(),wt=i.state.buffers.depth.getReversed(),Me=G.isInstancedMesh===!0,Oe=G.isBatchedMesh===!0,ue=!!g.map,Xe=!!g.matcap,tn=!!q,sn=tn&&q.isPMREMTexture===!0,xe=!!g.aoMap,Rn=!!g.lightMap,Dn=!!g.bumpMap&&g.wireframe===!1,hn=!!g.normalMap,Yn=!!g.displacementMap,Gn=!!g.emissiveMap,$n=!!g.metalnessMap,jn=!!g.roughnessMap,Gt=g.anisotropy>0,X=g.clearcoat>0,Zn=g.diffuseRoughness>0,an=g.dispersion>0,yn=g.retroreflectivity>0,Ct=g.iridescence>0,Un=g.sheen>0,Se=g.transmission>0,le=Gt&&!!g.anisotropyMap,T=X&&!!g.clearcoatMap,w=X&&!!g.clearcoatNormalMap,F=X&&!!g.clearcoatRoughnessMap,J=Zn&&!!g.diffuseRoughnessMap,ft=Ct&&!!g.iridescenceMap,ot=Ct&&!!g.iridescenceThicknessMap,dt=Un&&!!g.sheenColorMap,Q=Un&&!!g.sheenRoughnessMap,at=!!g.specularMap,It=!!g.specularColorMap,z=!!g.specularIntensityMap,mt=Se&&!!g.transmissionMap,ht=Se&&!!g.thicknessMap,jt=!!g.gradientMap,Lt=!!g.alphaMap,Ot=g.alphaTest>0,oe=!!g.alphaHash,Ye=!!g.extensions,Nt=dr;g.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(Nt=i.toneMapping);let Ie=sn?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,en={shaderID:ct,shaderType:g.type,shaderName:g.name,vertexShader:ee,fragmentShader:tt,defines:g.defines,customVertexShaderID:At,customFragmentShaderID:te,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:Y,batching:Oe,batchingColor:Oe&&G._colorsTexture!==null,instancing:Me,instancingColor:Me&&G.instanceColor!==null,instancingMorph:Me&&G.morphTexture!==null,outputColorSpace:fe===null?i.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:Sn.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:ue,matcap:Xe,envMap:tn,envMapMode:tn&&q.mapping,envMapPMREM:sn,envMapMaxLod:sn?Ie.length-1:null,envMapSize:sn?Ie[0].width:null,aoMap:xe,lightMap:Rn,bumpMap:Dn,normalMap:hn,displacementMap:Yn,emissiveMap:Gn,normalMapObjectSpace:hn&&g.normalMapType===Qf,normalMapTangentSpace:hn&&g.normalMapType===Fl,packedNormalMap:hn&&g.normalMapType===Fl&&Rv(g.normalMap.format),metalnessMap:$n,roughnessMap:jn,anisotropy:Gt,anisotropyMap:le,clearcoat:X,clearcoatMap:T,clearcoatNormalMap:w,clearcoatRoughnessMap:F,diffuseRoughness:Zn,diffuseRoughnessMap:J,dispersion:an,retroreflection:yn,iridescence:Ct,iridescenceMap:ft,iridescenceThicknessMap:ot,sheen:Un,sheenColorMap:dt,sheenRoughnessMap:Q,specularMap:at,specularColorMap:It,specularIntensityMap:z,transmission:Se,transmissionMap:mt,thicknessMap:ht,gradientMap:jt,opaque:g.transparent===!1&&g.blending===Ea&&g.alphaToCoverage===!1,alphaMap:Lt,alphaTest:Ot,alphaHash:oe,combine:g.combine,mapUv:ue&&u(g.map.channel),aoMapUv:xe&&u(g.aoMap.channel),lightMapUv:Rn&&u(g.lightMap.channel),bumpMapUv:Dn&&u(g.bumpMap.channel),normalMapUv:hn&&u(g.normalMap.channel),displacementMapUv:Yn&&u(g.displacementMap.channel),emissiveMapUv:Gn&&u(g.emissiveMap.channel),metalnessMapUv:$n&&u(g.metalnessMap.channel),roughnessMapUv:jn&&u(g.roughnessMap.channel),anisotropyMapUv:le&&u(g.anisotropyMap.channel),clearcoatMapUv:T&&u(g.clearcoatMap.channel),clearcoatNormalMapUv:w&&u(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&u(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:J&&u(g.diffuseRoughnessMap.channel),iridescenceMapUv:ft&&u(g.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&u(g.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&u(g.sheenColorMap.channel),sheenRoughnessMapUv:Q&&u(g.sheenRoughnessMap.channel),specularMapUv:at&&u(g.specularMap.channel),specularColorMapUv:It&&u(g.specularColorMap.channel),specularIntensityMapUv:z&&u(g.specularIntensityMap.channel),transmissionMapUv:mt&&u(g.transmissionMap.channel),thicknessMapUv:ht&&u(g.thicknessMap.channel),alphaMapUv:Lt&&u(g.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(hn||Gt),vertexNormals:!!B.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!B.attributes.uv&&(ue||Lt),fog:!!et,useFog:g.fog===!0,fogExp2:!!et&&et.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||B.attributes.normal===void 0&&hn===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:wt,skinning:G.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:bt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:W.filter(Xt=>Xt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&O.length>0,shadowMapType:i.shadowMap.type,toneMapping:Nt,decodeVideoTexture:ue&&g.map.isVideoTexture===!0&&Sn.getTransfer(g.map.colorSpace)===Fn,decodeVideoTextureEmissive:Gn&&g.emissiveMap.isVideoTexture===!0&&Sn.getTransfer(g.emissiveMap.colorSpace)===Fn,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Wi,flipSided:g.side===Ji,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Ye&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&g.extensions.multiDraw===!0||Oe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return en.vertexUv1s=c.has(1),en.vertexUv2s=c.has(2),en.vertexUv3s=c.has(3),c.clear(),en}function S(g){let b=[];if(g.shaderID?b.push(g.shaderID):(b.push(g.customVertexShaderID),b.push(g.customFragmentShaderID)),g.defines!==void 0)for(let O in g.defines)b.push(O),b.push(g.defines[O]);return g.isRawShaderMaterial===!1&&(x(b,g),p(b,g),b.push(i.outputColorSpace)),b.push(g.customProgramCacheKey),b.join()}function x(g,b){g.push(b.precision),g.push(b.outputColorSpace),g.push(b.envMapMode),g.push(b.envMapPMREM),g.push(b.envMapMaxLod),g.push(b.envMapSize),g.push(b.mapUv),g.push(b.alphaMapUv),g.push(b.lightMapUv),g.push(b.aoMapUv),g.push(b.bumpMapUv),g.push(b.normalMapUv),g.push(b.displacementMapUv),g.push(b.emissiveMapUv),g.push(b.metalnessMapUv),g.push(b.roughnessMapUv),g.push(b.anisotropyMapUv),g.push(b.clearcoatMapUv),g.push(b.clearcoatNormalMapUv),g.push(b.clearcoatRoughnessMapUv),g.push(b.diffuseRoughnessMapUv),g.push(b.iridescenceMapUv),g.push(b.iridescenceThicknessMapUv),g.push(b.sheenColorMapUv),g.push(b.sheenRoughnessMapUv),g.push(b.specularMapUv),g.push(b.specularColorMapUv),g.push(b.specularIntensityMapUv),g.push(b.transmissionMapUv),g.push(b.thicknessMapUv),g.push(b.combine),g.push(b.fogExp2),g.push(b.sizeAttenuation),g.push(b.morphTargetsCount),g.push(b.numSunLights),g.push(b.numDirLights),g.push(b.numPointLights),g.push(b.numSpotLights),g.push(b.numSpotLightMaps),g.push(b.numHemiLights),g.push(b.numRectAreaLights),g.push(b.numSunLightShadows),g.push(b.numDirLightShadows),g.push(b.numPointLightShadows),g.push(b.numSpotLightShadows),g.push(b.numSpotLightShadowsWithMaps),g.push(b.numLightProbes),g.push(b.numLightProbeGrids),g.push(b.shadowMapType),g.push(b.toneMapping),g.push(b.numClippingPlanes),g.push(b.numClipIntersection),g.push(b.depthPacking)}function p(g,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function M(g){let b=d[g.type],O;if(b){let L=pr[b];O=gs.clone(L.uniforms)}else O=g.uniforms;return O}function A(g,b){let O=h.get(b);return O!==void 0?++O.usedTimes:(O=new Av(i,b,g,s),l.push(O),h.set(b,O)),O}function v(g){if(--g.usedTimes===0){let b=l.indexOf(g);l[b]=l[l.length-1],l.pop(),h.delete(g.cacheKey),g.destroy()}}function I(g){a.remove(g)}function R(){a.dispose()}return{getParameters:_,getProgramCacheKey:S,getUniforms:M,acquireProgram:A,releaseProgram:v,releaseShaderCache:I,programs:l,dispose:R}}function Iv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Dv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Ip(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Dp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function a(d,u,_,S,x,p){let M=i[t];return M===void 0?(M={id:d.id,object:d,geometry:u,material:_,materialVariant:o(d),groupOrder:S,renderOrder:d.renderOrder,z:x,group:p},i[t]=M):(M.id=d.id,M.object=d,M.geometry=u,M.material=_,M.materialVariant=o(d),M.groupOrder=S,M.renderOrder=d.renderOrder,M.z=x,M.group=p),t++,M}function c(d,u,_,S,x,p,M){M.reversedDepth===!0&&(x=-x);let A=a(d,u,_,S,x,p);_.transmission>0?n.push(A):_.transparent===!0?s.push(A):e.push(A)}function l(d,u,_,S,x,p){let M=a(d,u,_,S,x,p);_.transmission>0?n.unshift(M):_.transparent===!0?s.unshift(M):e.unshift(M)}function h(d,u){e.length>1&&e.sort(d||Dv),n.length>1&&n.sort(u||Ip),s.length>1&&s.sort(u||Ip)}function m(){for(let d=t,u=i.length;d<u;d++){let _=i[d];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:m,sort:h}}function Lv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Dp,i.set(n,[o])):s>=r.length?(o=new Dp,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Nv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new P,color:new kt};break;case"SpotLight":e={position:new P,direction:new P,color:new kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new kt,groundColor:new kt};break;case"RectAreaLight":e={color:new kt,position:new P,halfWidth:new P,halfHeight:new P};break}return i[t.id]=e,e}}}function Uv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Fv=0;function Ov(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Bv(i){let t=new Nv,e=Uv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new P);let s=new P,r=new Je,o=new Je;function a(l){let h=0,m=0,d=0;for(let W=0;W<9;W++)n.probe[W].set(0,0,0);let u=0,_=0,S=0,x=0,p=0,M=0,A=0,v=0,I=0,R=0,g=0,b=0,O=0,L=0;l.sort(Ov);for(let W=0,et=l.length;W<et;W++){let B=l[W],nt=B.color,ut=B.intensity,q=B.distance,ct=null;if(B.shadow&&B.shadow.map&&(B.shadow.map.texture.format===so?ct=B.shadow.map.texture:ct=B.shadow.map.depthTexture||B.shadow.map.texture),B.isAmbientLight)h+=nt.r*ut,m+=nt.g*ut,d+=nt.b*ut;else if(B.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(B.sh.coefficients[Y],ut);L++}else if(B.isSunLight){let Y=t.get(B);if(Y.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let U=B.shadow,rt=e.get(B);rt.shadowIntensity=U.intensity,rt.shadowBias=U.bias,rt.shadowNormalBias=U.normalBias,rt.shadowRadius=U.radius,rt.shadowMapSize.copy(U.mapSize).multiply(U.getFrameExtents()),n.sunShadow[_]=rt,n.sunShadowMap[_]=ct;let bt=U.getViewportCount();for(let ee=0;ee<bt;ee++)n.sunShadowMatrix[S+ee]=U.getMatrix(ee),n.sunShadowCascade[S+ee]=U._cascadeData[ee];S+=bt,_++}n.sun[u]=Y,u++}else if(B.isDirectionalLight){let Y=t.get(B);if(Y.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let U=B.shadow,rt=e.get(B);rt.shadowIntensity=U.intensity,rt.shadowBias=U.bias,rt.shadowNormalBias=U.normalBias,rt.shadowRadius=U.radius,rt.shadowMapSize=U.mapSize,n.directionalShadow[x]=rt,n.directionalShadowMap[x]=ct,n.directionalShadowMatrix[x]=B.shadow.matrix,I++}n.directional[x]=Y,x++}else if(B.isSpotLight){let Y=t.get(B);Y.position.setFromMatrixPosition(B.matrixWorld),Y.color.copy(nt).multiplyScalar(ut),Y.distance=q,Y.coneCos=Math.cos(B.angle),Y.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),Y.decay=B.decay,n.spot[M]=Y;let U=B.shadow;if(B.map&&(n.spotLightMap[b]=B.map,b++,U.updateMatrices(B),B.castShadow&&O++),n.spotLightMatrix[M]=U.matrix,B.castShadow){let rt=e.get(B);rt.shadowIntensity=U.intensity,rt.shadowBias=U.bias,rt.shadowNormalBias=U.normalBias,rt.shadowRadius=U.radius,rt.shadowMapSize=U.mapSize,n.spotShadow[M]=rt,n.spotShadowMap[M]=ct,g++}M++}else if(B.isRectAreaLight){let Y=t.get(B);Y.color.copy(nt).multiplyScalar(ut),Y.halfWidth.set(B.width*.5,0,0),Y.halfHeight.set(0,B.height*.5,0),n.rectArea[A]=Y,A++}else if(B.isPointLight){let Y=t.get(B);if(Y.color.copy(B.color).multiplyScalar(B.intensity),Y.distance=B.distance,Y.decay=B.decay,B.castShadow){let U=B.shadow,rt=e.get(B);rt.shadowIntensity=U.intensity,rt.shadowBias=U.bias,rt.shadowNormalBias=U.normalBias,rt.shadowRadius=U.radius,rt.shadowMapSize=U.mapSize,rt.shadowCameraNear=U.camera.near,rt.shadowCameraFar=U.camera.far,n.pointShadow[p]=rt,n.pointShadowMap[p]=ct,n.pointShadowMatrix[p]=B.shadow.matrix,R++}n.point[p]=Y,p++}else if(B.isHemisphereLight){let Y=t.get(B);Y.skyColor.copy(B.color).multiplyScalar(ut),Y.groundColor.copy(B.groundColor).multiplyScalar(ut),n.hemi[v]=Y,v++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ae.LTC_FLOAT_1,n.rectAreaLTC2=ae.LTC_FLOAT_2):(n.rectAreaLTC1=ae.LTC_HALF_1,n.rectAreaLTC2=ae.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=m,n.ambient[2]=d;let G=n.hash;(G.sunLength!==u||G.directionalLength!==x||G.pointLength!==p||G.spotLength!==M||G.rectAreaLength!==A||G.hemiLength!==v||G.numSunShadows!==_||G.numDirectionalShadows!==I||G.numPointShadows!==R||G.numSpotShadows!==g||G.numSpotMaps!==b||G.numLightProbes!==L)&&(n.sun.length=u,n.directional.length=x,n.spot.length=M,n.rectArea.length=A,n.point.length=p,n.hemi.length=v,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=I,n.directionalShadowMap.length=I,n.directionalShadowMatrix.length=I,n.pointShadow.length=R,n.pointShadowMap.length=R,n.pointShadowMatrix.length=R,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+b-O,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=O,n.numLightProbes=L,G.sunLength=u,G.directionalLength=x,G.pointLength=p,G.spotLength=M,G.rectAreaLength=A,G.hemiLength=v,G.numSunShadows=_,G.numDirectionalShadows=I,G.numPointShadows=R,G.numSpotShadows=g,G.numSpotMaps=b,G.numLightProbes=L,n.version=Fv++)}function c(l,h){let m=0,d=0,u=0,_=0,S=0,x=0,p=h.matrixWorldInverse;for(let M=0,A=l.length;M<A;M++){let v=l[M];if(v.isSunLight){let I=n.sun[m];I.direction.setFromMatrixPosition(v.matrixWorld),I.direction.transformDirection(p),m++}else if(v.isDirectionalLight){let I=n.directional[d];I.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(p),d++}else if(v.isSpotLight){let I=n.spot[_];I.position.setFromMatrixPosition(v.matrixWorld),I.position.applyMatrix4(p),I.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(p),_++}else if(v.isRectAreaLight){let I=n.rectArea[S];I.position.setFromMatrixPosition(v.matrixWorld),I.position.applyMatrix4(p),o.identity(),r.copy(v.matrixWorld),r.premultiply(p),o.extractRotation(r),I.halfWidth.set(v.width*.5,0,0),I.halfHeight.set(0,v.height*.5,0),I.halfWidth.applyMatrix4(o),I.halfHeight.applyMatrix4(o),S++}else if(v.isPointLight){let I=n.point[u];I.position.setFromMatrixPosition(v.matrixWorld),I.position.applyMatrix4(p),u++}else if(v.isHemisphereLight){let I=n.hemi[x];I.direction.setFromMatrixPosition(v.matrixWorld),I.direction.transformDirection(p),x++}}}return{setup:a,setupView:c,state:n}}function Lp(i){let t=new Bv(i),e=[],n=[],s=[];function r(m){h.camera=m,e.length=0,n.length=0,s.length=0}function o(m){m.isLightProbeGrid?s.push(m):e.push(m)}function a(m){n.push(m)}function c(){t.setup(e),s.sort((m,d)=>m.priority-d.priority||m.id-d.id)}function l(m){t.setupView(e,m)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function zv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Lp(i),t.set(s,[a])):r>=o.length?(a=new Lp(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var kv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gv=`uniform sampler2D shadow_pass;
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
}`,Vv=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],Hv=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],Np=new Je,Bl=new P,Ad=new P;function Wv(i,t,e){let n=new Kr,s=new ie,r=new ie,o=new mi,a=new Xc,c=new qc,l={},h=e.maxTextureSize,m={[no]:Ji,[Ji]:no,[Wi]:Wi},d=new si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:kv,fragmentShader:Gv}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let _=new On;_.setAttribute("position",new Ms(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new Ue(_,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bo;let p=this.type;this.render=function(R,g,b){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||R.length===0)return;this.type===Nf&&(ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=bo);let O=i.getRenderTarget(),L=i.getActiveCubeFace(),G=i.getActiveMipmapLevel(),W=i.state;W.setBlending(Xi),W.buffers.depth.getReversed()===!0?W.buffers.color.setClear(0,0,0,0):W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let et=p!==this.type;et&&g.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(nt=>nt.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,nt=R.length;B<nt;B++){let ut=R[B],q=ut.shadow;if(q===void 0){ke("WebGLShadowMap:",ut,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let ct=q.getFrameExtents();s.multiply(ct),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ct.x),s.x=r.x*ct.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ct.y),s.y=r.y*ct.y,q.mapSize.y=r.y));let Y=i.state.buffers.depth.getReversed();if(q.camera._reversedDepth=Y,q.map===null||et===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===Ta){if(ut.isPointLight){ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new ni(s.x,s.y,{format:so,type:hi,minFilter:ps,magFilter:ps,generateMipmaps:!1}),q.map.texture.name=ut.name+".shadowMap",q.map.depthTexture=new tr(s.x,s.y,ks),q.map.depthTexture.name=ut.name+".shadowMapDepth",q.map.depthTexture.format=Tr,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Ai,q.map.depthTexture.magFilter=Ai}else ut.isPointLight?(q.map=new Co(s.x),q.map.depthTexture=new hl(s.x,nr)):(q.map=new ni(s.x,s.y),q.map.depthTexture=new tr(s.x,s.y,nr)),q.map.depthTexture.name=ut.name+".shadowMap",q.map.depthTexture.format=Tr,this.type===bo?(q.map.depthTexture.compareFunction=Y?ld:ad,q.map.depthTexture.minFilter=ps,q.map.depthTexture.magFilter=ps):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Ai,q.map.depthTexture.magFilter=Ai);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==s.x||q.map.height!==s.y)&&q.map.setSize(s.x,s.y);let U=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();ut.isPointLight!==!0&&q.updateMatrices(ut,b);let rt=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:b.layers;for(let bt=0;bt<U;bt++){let ee=q.getCamera(bt);if(ut.isPointLight){let tt=q.camera,At=q.matrix,te=ut.distance||tt.far;te!==tt.far&&(tt.far=te,tt.updateProjectionMatrix()),Bl.setFromMatrixPosition(ut.matrixWorld),tt.position.copy(Bl),Ad.copy(tt.position),Ad.add(Vv[bt]),tt.up.copy(Hv[bt]),tt.lookAt(Ad),tt.updateMatrixWorld(),At.makeTranslation(-Bl.x,-Bl.y,-Bl.z),Np.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),q._frustum.setFromProjectionMatrix(Np,tt.coordinateSystem,tt.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)i.setRenderTarget(q.map,bt),i.clear();else{bt===0&&(i.setRenderTarget(q.map),i.clear());let tt=q.getViewport(bt);o.set(r.x*tt.x,r.y*tt.y,r.x*tt.z,r.y*tt.w),W.viewport(o)}n=q.getFrustum(bt),v(g,b,ee,ut,rt,this.type)}q.isPointLightShadow!==!0&&this.type===Ta&&M(q,b),q.needsUpdate=!1}p=this.type,x.needsUpdate=!1,i.setRenderTarget(O,L,G)};function M(R,g){let b=t.update(S);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,u.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),R.mapPass===null?R.mapPass=new ni(s.x,s.y,{format:so,type:hi}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),d.uniforms.shadow_pass.value=R.map.depthTexture,d.uniforms.resolution.value.set(R.map.width,R.map.height),d.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(g,null,b,d,S,null),u.uniforms.shadow_pass.value=R.mapPass.texture,u.uniforms.resolution.value.set(R.map.width,R.map.height),u.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(g,null,b,u,S,null)}function A(R,g,b,O){let L=null,G=b.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(G!==void 0)L=G;else if(L=b.isPointLight===!0?c:a,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let W=L.uuid,et=g.uuid,B=l[W];B===void 0&&(B={},l[W]=B);let nt=B[et];nt===void 0&&(nt=L.clone(),B[et]=nt,g.addEventListener("dispose",I)),L=nt}if(L.visible=g.visible,L.wireframe=g.wireframe,O===Ta?L.side=g.shadowSide!==null?g.shadowSide:g.side:L.side=g.shadowSide!==null?g.shadowSide:m[g.side],L.alphaMap=g.alphaMap,L.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,L.map=g.map,L.clipShadows=g.clipShadows,L.clippingPlanes=g.clippingPlanes,L.clipIntersection=g.clipIntersection,L.displacementMap=g.displacementMap,L.displacementScale=g.displacementScale,L.displacementBias=g.displacementBias,L.wireframeLinewidth=g.wireframeLinewidth,L.linewidth=g.linewidth,b.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let W=i.properties.get(L);W.light=b}return L}function v(R,g,b,O,L,G){if(R.visible===!1)return;if(R.layers.test(L)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&G===Ta)&&(!R.frustumCulled||R.intersectsFrustum(n))){R.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,R.matrixWorld);let B=t.update(R),nt=R.material;if(Array.isArray(nt)){let ut=B.groups;for(let q=0,ct=ut.length;q<ct;q++){let Y=ut[q],U=nt[Y.materialIndex];if(U&&U.visible){let rt=A(R,U,O,G);R.onBeforeShadow(i,R,g,b,B,rt,Y),i.renderBufferDirect(b,null,B,rt,R,Y),R.onAfterShadow(i,R,g,b,B,rt,Y)}}}else if(nt.visible){let ut=A(R,nt,O,G);R.onBeforeShadow(i,R,g,b,B,ut,null),i.renderBufferDirect(b,null,B,ut,R,null),R.onAfterShadow(i,R,g,b,B,ut,null)}}let et=R.children;for(let B=0,nt=et.length;B<nt;B++)v(et[B],g,b,O,L,G)}function I(R){R.target.removeEventListener("dispose",I);for(let b in l){let O=l[b],L=R.target.uuid;L in O&&(O[L].dispose(),delete O[L])}}}function Xv(i,t){function e(){let z=!1,mt=new mi,ht=null,jt=new mi(0,0,0,0);return{setMask:function(Lt){ht!==Lt&&!z&&(i.colorMask(Lt,Lt,Lt,Lt),ht=Lt)},setLocked:function(Lt){z=Lt},setClear:function(Lt,Ot,oe,Ye,Nt){Nt===!0&&(Lt*=Ye,Ot*=Ye,oe*=Ye),mt.set(Lt,Ot,oe,Ye),jt.equals(mt)===!1&&(i.clearColor(Lt,Ot,oe,Ye),jt.copy(mt))},reset:function(){z=!1,ht=null,jt.set(-1,0,0,0)}}}function n(){let z=!1,mt=!1,ht=null,jt=null,Lt=null;return{setReversed:function(Ot){if(mt!==Ot){let oe=t.get("EXT_clip_control");Ot?oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.ZERO_TO_ONE_EXT):oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.NEGATIVE_ONE_TO_ONE_EXT),mt=Ot;let Ye=Lt;Lt=null,this.setClear(Ye)}},getReversed:function(){return mt},setTest:function(Ot){Ot?wt(i.DEPTH_TEST):Me(i.DEPTH_TEST)},setMask:function(Ot){ht!==Ot&&!z&&(i.depthMask(Ot),ht=Ot)},setFunc:function(Ot){if(mt&&(Ot=cp[Ot]),jt!==Ot){switch(Ot){case Cc:i.depthFunc(i.NEVER);break;case Rc:i.depthFunc(i.ALWAYS);break;case Pc:i.depthFunc(i.LESS);break;case aa:i.depthFunc(i.LEQUAL);break;case Ic:i.depthFunc(i.EQUAL);break;case Dc:i.depthFunc(i.GEQUAL);break;case Lc:i.depthFunc(i.GREATER);break;case Nc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}jt=Ot}},setLocked:function(Ot){z=Ot},setClear:function(Ot){Lt!==Ot&&(Lt=Ot,mt&&(Ot=1-Ot),i.clearDepth(Ot))},reset:function(){z=!1,ht=null,jt=null,Lt=null,mt=!1}}}function s(){let z=!1,mt=null,ht=null,jt=null,Lt=null,Ot=null,oe=null,Ye=null,Nt=null;return{setTest:function(Ie){z||(Ie?wt(i.STENCIL_TEST):Me(i.STENCIL_TEST))},setMask:function(Ie){mt!==Ie&&!z&&(i.stencilMask(Ie),mt=Ie)},setFunc:function(Ie,en,Xt){(ht!==Ie||jt!==en||Lt!==Xt)&&(i.stencilFunc(Ie,en,Xt),ht=Ie,jt=en,Lt=Xt)},setOp:function(Ie,en,Xt){(Ot!==Ie||oe!==en||Ye!==Xt)&&(i.stencilOp(Ie,en,Xt),Ot=Ie,oe=en,Ye=Xt)},setLocked:function(Ie){z=Ie},setClear:function(Ie){Nt!==Ie&&(i.clearStencil(Ie),Nt=Ie)},reset:function(){z=!1,mt=null,ht=null,jt=null,Lt=null,Ot=null,oe=null,Ye=null,Nt=null}}}let r=new e,o=new n,a=new s,c={},l=new WeakMap,h={},m={},d={},u=new WeakMap,_=[],S=null,x=!1,p=null,M=null,A=null,v=null,I=null,R=null,g=null,b=new kt(0,0,0),O=0,L=!1,G=null,W=null,et=null,B=null,nt=null,ut=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,ct=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(ct=parseFloat(/^WebGL (\d)/.exec(Y)[1]),q=ct>=1):Y.indexOf("OpenGL ES")!==-1&&(ct=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),q=ct>=2);let U=null,rt={},bt=i.getParameter(i.SCISSOR_BOX),ee=i.getParameter(i.VIEWPORT),tt=new mi().fromArray(bt),At=new mi().fromArray(ee);function te(z,mt,ht,jt){let Lt=new Uint8Array(4),Ot=i.createTexture();i.bindTexture(z,Ot),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let oe=0;oe<ht;oe++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(mt,0,i.RGBA,1,1,jt,0,i.RGBA,i.UNSIGNED_BYTE,Lt):i.texImage2D(mt+oe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Lt);return Ot}let fe={};fe[i.TEXTURE_2D]=te(i.TEXTURE_2D,i.TEXTURE_2D,1),fe[i.TEXTURE_CUBE_MAP]=te(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),fe[i.TEXTURE_2D_ARRAY]=te(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),fe[i.TEXTURE_3D]=te(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),wt(i.DEPTH_TEST),o.setFunc(aa),Dn(!1),hn(Zu),wt(i.CULL_FACE),xe(Xi);function wt(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function Me(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function Oe(z,mt){return d[z]!==mt?(i.bindFramebuffer(z,mt),d[z]=mt,z===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=mt),z===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=mt),!0):!1}function ue(z,mt){let ht=_,jt=!1;if(z){ht=u.get(mt),ht===void 0&&(ht=[],u.set(mt,ht));let Lt=z.textures;if(ht.length!==Lt.length||ht[0]!==i.COLOR_ATTACHMENT0){for(let Ot=0,oe=Lt.length;Ot<oe;Ot++)ht[Ot]=i.COLOR_ATTACHMENT0+Ot;ht.length=Lt.length,jt=!0}}else ht[0]!==i.BACK&&(ht[0]=i.BACK,jt=!0);jt&&i.drawBuffers(ht)}function Xe(z){return S!==z?(i.useProgram(z),S=z,!0):!1}let tn={[zs]:i.FUNC_ADD,[Uf]:i.FUNC_SUBTRACT,[Ff]:i.FUNC_REVERSE_SUBTRACT};tn[Of]=i.MIN,tn[Bf]=i.MAX;let sn={[wo]:i.ZERO,[zf]:i.ONE,[kf]:i.SRC_COLOR,[$u]:i.SRC_ALPHA,[Wf]:i.SRC_ALPHA_SATURATE,[Sl]:i.DST_COLOR,[Ml]:i.DST_ALPHA,[Gf]:i.ONE_MINUS_SRC_COLOR,[ju]:i.ONE_MINUS_SRC_ALPHA,[Hf]:i.ONE_MINUS_DST_COLOR,[Vf]:i.ONE_MINUS_DST_ALPHA,[Xf]:i.CONSTANT_COLOR,[qf]:i.ONE_MINUS_CONSTANT_COLOR,[Yf]:i.CONSTANT_ALPHA,[Zf]:i.ONE_MINUS_CONSTANT_ALPHA};function xe(z,mt,ht,jt,Lt,Ot,oe,Ye,Nt,Ie){if(z===Xi){x===!0&&(Me(i.BLEND),x=!1);return}if(x===!1&&(wt(i.BLEND),x=!0),z!==rh){if(z!==p||Ie!==L){if((M!==zs||I!==zs)&&(i.blendEquation(i.FUNC_ADD),M=zs,I=zs),Ie)switch(z){case Ea:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case io:i.blendFunc(i.ONE,i.ONE);break;case Ku:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ju:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ke("WebGLState: Invalid blending: ",z);break}else switch(z){case Ea:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case io:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ku:Ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ju:Ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ke("WebGLState: Invalid blending: ",z);break}A=null,v=null,R=null,g=null,b.set(0,0,0),O=0,p=z,L=Ie}return}Lt=Lt||mt,Ot=Ot||ht,oe=oe||jt,(mt!==M||Lt!==I)&&(i.blendEquationSeparate(tn[mt],tn[Lt]),M=mt,I=Lt),(ht!==A||jt!==v||Ot!==R||oe!==g)&&(i.blendFuncSeparate(sn[ht],sn[jt],sn[Ot],sn[oe]),A=ht,v=jt,R=Ot,g=oe),(Ye.equals(b)===!1||Nt!==O)&&(i.blendColor(Ye.r,Ye.g,Ye.b,Nt),b.copy(Ye),O=Nt),p=z,L=!1}function Rn(z,mt){z.side===Wi?Me(i.CULL_FACE):wt(i.CULL_FACE);let ht=z.side===Ji;mt&&(ht=!ht),Dn(ht),z.blending===Ea&&z.transparent===!1?xe(Xi):xe(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let jt=z.stencilWrite;a.setTest(jt),jt&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Gn(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?wt(i.SAMPLE_ALPHA_TO_COVERAGE):Me(i.SAMPLE_ALPHA_TO_COVERAGE)}function Dn(z){G!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),G=z)}function hn(z){z!==Df?(wt(i.CULL_FACE),z!==W&&(z===Zu?i.cullFace(i.BACK):z===Lf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Me(i.CULL_FACE),W=z}function Yn(z){z!==et&&(q&&i.lineWidth(z),et=z)}function Gn(z,mt,ht){z?(wt(i.POLYGON_OFFSET_FILL),(B!==mt||nt!==ht)&&(B=mt,nt=ht,o.getReversed()&&(mt=-mt,ht=-ht),i.polygonOffset(mt,ht))):Me(i.POLYGON_OFFSET_FILL)}function $n(z){z?wt(i.SCISSOR_TEST):Me(i.SCISSOR_TEST)}function jn(z){z===void 0&&(z=i.TEXTURE0+ut-1),U!==z&&(i.activeTexture(z),U=z)}function Gt(z,mt,ht){ht===void 0&&(U===null?ht=i.TEXTURE0+ut-1:ht=U);let jt=rt[ht];jt===void 0&&(jt={type:void 0,texture:void 0},rt[ht]=jt),(jt.type!==z||jt.texture!==mt)&&(U!==ht&&(i.activeTexture(ht),U=ht),i.bindTexture(z,mt||fe[z]),jt.type=z,jt.texture=mt)}function X(){let z=rt[U];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function Zn(){try{i.compressedTexImage2D(...arguments)}catch(z){Ke("WebGLState:",z)}}function an(){try{i.compressedTexImage3D(...arguments)}catch(z){Ke("WebGLState:",z)}}function yn(){try{i.texSubImage2D(...arguments)}catch(z){Ke("WebGLState:",z)}}function Ct(){try{i.texSubImage3D(...arguments)}catch(z){Ke("WebGLState:",z)}}function Un(){try{i.compressedTexSubImage2D(...arguments)}catch(z){Ke("WebGLState:",z)}}function Se(){try{i.compressedTexSubImage3D(...arguments)}catch(z){Ke("WebGLState:",z)}}function le(){try{i.texStorage2D(...arguments)}catch(z){Ke("WebGLState:",z)}}function T(){try{i.texStorage3D(...arguments)}catch(z){Ke("WebGLState:",z)}}function w(){try{i.texImage2D(...arguments)}catch(z){Ke("WebGLState:",z)}}function F(){try{i.texImage3D(...arguments)}catch(z){Ke("WebGLState:",z)}}function J(z){return m[z]!==void 0?m[z]:i.getParameter(z)}function ft(z,mt){m[z]!==mt&&(i.pixelStorei(z,mt),m[z]=mt)}function ot(z){tt.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),tt.copy(z))}function dt(z){At.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),At.copy(z))}function Q(z,mt){let ht=l.get(mt);ht===void 0&&(ht=new WeakMap,l.set(mt,ht));let jt=ht.get(z);jt===void 0&&(jt=i.getUniformBlockIndex(mt,z.name),i.uniformBlockBinding(mt,jt,jt),ht.set(z,jt))}function at(z,mt,ht){let Lt=l.get(mt).get(z);c[Lt]!==ht&&(i.bindBufferBase(i.UNIFORM_BUFFER,Lt,ht),c[Lt]=ht)}function It(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},m={},U=null,rt={},d={},c={},u=new WeakMap,_=[],S=null,x=!1,p=null,M=null,A=null,v=null,I=null,R=null,g=null,b=new kt(0,0,0),O=0,L=!1,G=null,W=null,et=null,B=null,nt=null,tt.set(0,0,i.canvas.width,i.canvas.height),At.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:wt,disable:Me,bindFramebuffer:Oe,drawBuffers:ue,useProgram:Xe,setBlending:xe,setMaterial:Rn,setFlipSided:Dn,setCullFace:hn,setLineWidth:Yn,setPolygonOffset:Gn,setScissorTest:$n,activeTexture:jn,bindTexture:Gt,unbindTexture:X,compressedTexImage2D:Zn,compressedTexImage3D:an,texImage2D:w,texImage3D:F,pixelStorei:ft,getParameter:J,updateUBOMapping:Q,uniformBlockBinding:at,texStorage2D:le,texStorage3D:T,texSubImage2D:yn,texSubImage3D:Ct,compressedTexSubImage2D:Un,compressedTexSubImage3D:Se,scissor:ot,viewport:dt,reset:It}}function qv(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ie,h=new WeakMap,m=new Set,d,u=new WeakMap,_=new Set,S=new FinalizationRegistry(T=>_.delete(T)),x=!1;try{x=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(T,w){return x?new OffscreenCanvas(T,w):tl("canvas")}function M(T,w,F){let J=1,ft=le(T);if((ft.width>F||ft.height>F)&&(J=F/Math.max(ft.width,ft.height)),J<1)if(typeof HTMLImageElement!="undefined"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&T instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&T instanceof ImageBitmap||typeof VideoFrame!="undefined"&&T instanceof VideoFrame){let ot=Math.floor(J*ft.width),dt=Math.floor(J*ft.height);d===void 0&&(d=p(ot,dt));let Q=w?p(ot,dt):d;return Q.width=ot,Q.height=dt,Q.getContext("2d").drawImage(T,0,0,ot,dt),ke("WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+ot+"x"+dt+")."),Q}else return"data"in T&&ke("WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),T;return T}function A(T){return T.generateMipmaps}function v(T){i.generateMipmap(T)}function I(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function R(T,w,F,J,ft,ot=!1){if(T!==null){if(i[T]!==void 0)return i[T];ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let dt;J&&(dt=t.get("EXT_texture_norm16"),dt||ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=w;if(w===i.RED&&(F===i.FLOAT&&(Q=i.R32F),F===i.HALF_FLOAT&&(Q=i.R16F),F===i.UNSIGNED_BYTE&&(Q=i.R8),F===i.UNSIGNED_SHORT&&dt&&(Q=dt.R16_EXT),F===i.SHORT&&dt&&(Q=dt.R16_SNORM_EXT)),w===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(Q=i.R8UI),F===i.UNSIGNED_SHORT&&(Q=i.R16UI),F===i.UNSIGNED_INT&&(Q=i.R32UI),F===i.BYTE&&(Q=i.R8I),F===i.SHORT&&(Q=i.R16I),F===i.INT&&(Q=i.R32I)),w===i.RG&&(F===i.FLOAT&&(Q=i.RG32F),F===i.HALF_FLOAT&&(Q=i.RG16F),F===i.UNSIGNED_BYTE&&(Q=i.RG8),F===i.UNSIGNED_SHORT&&dt&&(Q=dt.RG16_EXT),F===i.SHORT&&dt&&(Q=dt.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(Q=i.RG8UI),F===i.UNSIGNED_SHORT&&(Q=i.RG16UI),F===i.UNSIGNED_INT&&(Q=i.RG32UI),F===i.BYTE&&(Q=i.RG8I),F===i.SHORT&&(Q=i.RG16I),F===i.INT&&(Q=i.RG32I)),w===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),F===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),F===i.UNSIGNED_INT&&(Q=i.RGB32UI),F===i.BYTE&&(Q=i.RGB8I),F===i.SHORT&&(Q=i.RGB16I),F===i.INT&&(Q=i.RGB32I)),w===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),F===i.UNSIGNED_INT&&(Q=i.RGBA32UI),F===i.BYTE&&(Q=i.RGBA8I),F===i.SHORT&&(Q=i.RGBA16I),F===i.INT&&(Q=i.RGBA32I)),w===i.RGB&&(F===i.UNSIGNED_SHORT&&dt&&(Q=dt.RGB16_EXT),F===i.SHORT&&dt&&(Q=dt.RGB16_SNORM_EXT),F===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),w===i.RGBA){let at=ot?Qa:Sn.getTransfer(ft);F===i.FLOAT&&(Q=i.RGBA32F),F===i.HALF_FLOAT&&(Q=i.RGBA16F),F===i.UNSIGNED_BYTE&&(Q=at===Fn?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT&&dt&&(Q=dt.RGBA16_EXT),F===i.SHORT&&dt&&(Q=dt.RGBA16_SNORM_EXT),F===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function g(T,w){let F;return T?w===null||w===nr||w===Pr?F=i.DEPTH24_STENCIL8:w===ks?F=i.DEPTH32F_STENCIL8:w===Ca&&(F=i.DEPTH24_STENCIL8,ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===nr||w===Pr?F=i.DEPTH_COMPONENT24:w===ks?F=i.DEPTH_COMPONENT32F:w===Ca&&(F=i.DEPTH_COMPONENT16),F}function b(T,w){return A(T)===!0||T.isFramebufferTexture&&T.minFilter!==Ai&&T.minFilter!==ps?Math.log2(Math.max(w.width,w.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?w.mipmaps.length:1}function O(T){let w=new WeakRef(T);n.get(T).__ref=w,_.add(w),S.register(T,w,w)}function L(T){let w=n.get(T).__ref;w!==void 0&&(_.delete(w),S.unregister(w))}function G(T){et(T.target)}function W(T){B(T.target)}function et(T){T.removeEventListener("dispose",G),L(T),ut(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&m.delete(T)}function B(T){T.removeEventListener("dispose",W),L(T),ct(T)}function nt(){for(let T of _){let w=T.deref();w!==void 0&&(w.isRenderTarget===!0?B(w):et(w))}_.clear(),m.clear()}function ut(T){let w=n.get(T);if(w.__webglInit===void 0)return;let F=T.source,J=u.get(F);if(J){let ft=J[w.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&q(T),Object.keys(J).length===0&&u.delete(F)}n.remove(T)}function q(T){let w=n.get(T);i.deleteTexture(w.__webglTexture);let F=T.source,J=u.get(F);delete J[w.__cacheKey],o.memory.textures--}function ct(T){let w=n.get(T);w.__depthDisposeCallback&&w.__depthDisposeCallback();let F=T.depthTexture;if(F&&F.renderTarget===T&&et(F),T.isWebGLCubeRenderTarget)for(let ft=0;ft<6;ft++){if(Array.isArray(w.__webglFramebuffer[ft]))for(let ot=0;ot<w.__webglFramebuffer[ft].length;ot++)i.deleteFramebuffer(w.__webglFramebuffer[ft][ot]);else i.deleteFramebuffer(w.__webglFramebuffer[ft]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[ft])}else{if(Array.isArray(w.__webglFramebuffer))for(let ft=0;ft<w.__webglFramebuffer.length;ft++)i.deleteFramebuffer(w.__webglFramebuffer[ft]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ft=0;ft<w.__webglColorRenderbuffer.length;ft++)w.__webglColorRenderbuffer[ft]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[ft]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let J=T.textures;for(let ft=0,ot=J.length;ft<ot;ft++){let dt=n.get(J[ft]);dt.__webglTexture&&(i.deleteTexture(dt.__webglTexture),o.memory.textures--),n.remove(J[ft])}n.remove(T)}let Y=0;function U(){Y=0}function rt(){return Y}function bt(T){Y=T}function ee(){let T=Y;return T>=s.maxTextures&&ke("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,T}function tt(T){let w=[];return w.push(T.wrapS),w.push(T.wrapT),w.push(T.wrapR||0),w.push(T.magFilter),w.push(T.minFilter),w.push(T.anisotropy),w.push(T.internalFormat),w.push(T.format),w.push(T.type),w.push(T.generateMipmaps),w.push(T.mipmapsAutoUpdate),w.push(T.premultiplyAlpha),w.push(T.flipY),w.push(T.unpackAlignment),w.push(T.colorSpace),w.join()}function At(T,w){let F=n.get(T);if(T.isVideoTexture&&Un(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&F.__version!==T.version){let J=T.image;if(J===null)ke("WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)ke("WebGLRenderer: Texture marked for update but image is incomplete");else{Rn(F,T,w);return}}else T.isExternalTexture&&(F.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+w)}function te(T,w){let F=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&F.__version!==T.version){Rn(F,T,w);return}else T.isExternalTexture&&(F.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+w)}function fe(T,w){let F=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&F.__version!==T.version){Rn(F,T,w);return}e.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+w)}function wt(T,w){let F=n.get(T);if(T.version>0&&F.__version!==T.version){Dn(F,T,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+w)}let Me={[Os]:i.REPEAT,[hr]:i.CLAMP_TO_EDGE,[Uc]:i.MIRRORED_REPEAT},Oe={[Ai]:i.NEAREST,[$f]:i.NEAREST_MIPMAP_NEAREST,[Rl]:i.NEAREST_MIPMAP_LINEAR,[ps]:i.LINEAR,[lh]:i.LINEAR_MIPMAP_NEAREST,[er]:i.LINEAR_MIPMAP_LINEAR},ue={[ep]:i.NEVER,[cd]:i.ALWAYS,[np]:i.LESS,[ad]:i.LEQUAL,[ip]:i.EQUAL,[ld]:i.GEQUAL,[sp]:i.GREATER,[rp]:i.NOTEQUAL};function Xe(T,w){if(w.type===ks&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===ps||w.magFilter===lh||w.magFilter===Rl||w.magFilter===er||w.minFilter===ps||w.minFilter===lh||w.minFilter===Rl||w.minFilter===er)&&ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,Me[w.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,Me[w.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,Me[w.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,Oe[w.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,Oe[w.minFilter]),w.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,ue[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Ai||w.minFilter!==Rl&&w.minFilter!==er||w.type===ks&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let F=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function tn(T,w){let F=!1;T.__webglInit===void 0&&(T.__webglInit=!0,w.addEventListener("dispose",G),O(w));let J=w.source,ft=u.get(J);ft===void 0&&(ft={},u.set(J,ft));let ot=tt(w);if(ot!==T.__cacheKey){ft[ot]===void 0&&(ft[ot]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,F=!0),ft[ot].usedTimes++;let dt=ft[T.__cacheKey];dt!==void 0&&(ft[T.__cacheKey].usedTimes--,dt.usedTimes===0&&q(w)),T.__cacheKey=ot,T.__webglTexture=ft[ot].texture}return F}function sn(T,w,F){return Math.floor(Math.floor(T/F)/w)}function xe(T,w,F,J){let ot=T.updateRanges;if(ot.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,F,J,w.data);else{ot.sort((z,mt)=>z.start-mt.start);let dt=0;for(let z=1;z<ot.length;z++){let mt=ot[dt],ht=ot[z],jt=mt.start+mt.count,Lt=sn(ht.start,w.width,4),Ot=sn(mt.start,w.width,4);ht.start<=jt+1&&Lt===Ot&&sn(ht.start+ht.count-1,w.width,4)===Lt?mt.count=Math.max(mt.count,ht.start+ht.count-mt.start):(++dt,ot[dt]=ht)}ot.length=dt+1;let Q=e.getParameter(i.UNPACK_ROW_LENGTH),at=e.getParameter(i.UNPACK_SKIP_PIXELS),It=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let z=0,mt=ot.length;z<mt;z++){let ht=ot[z],jt=Math.floor(ht.start/4),Lt=Math.ceil(ht.count/4),Ot=jt%w.width,oe=Math.floor(jt/w.width),Ye=Lt,Nt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Ot),e.pixelStorei(i.UNPACK_SKIP_ROWS,oe),e.texSubImage2D(i.TEXTURE_2D,0,Ot,oe,Ye,Nt,F,J,w.data)}T.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Q),e.pixelStorei(i.UNPACK_SKIP_PIXELS,at),e.pixelStorei(i.UNPACK_SKIP_ROWS,It)}}function Rn(T,w,F){let J=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(J=i.TEXTURE_3D);let ft=tn(T,w),ot=w.source;e.bindTexture(J,T.__webglTexture,i.TEXTURE0+F);let dt=n.get(ot);if(ot.version!==dt.__version||ft===!0){if(e.activeTexture(i.TEXTURE0+F),(typeof ImageBitmap!="undefined"&&w.image instanceof ImageBitmap)===!1){let Nt=Sn.getPrimaries(Sn.workingColorSpace),Ie=w.colorSpace===Ir?null:Sn.getPrimaries(w.colorSpace),en=w.colorSpace===Ir||Nt===Ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,en)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let at=M(w.image,!1,s.maxTextureSize);at=Se(w,at);let It=r.convert(w.format,w.colorSpace),z=r.convert(w.type),mt=R(w.internalFormat,It,z,w.normalized,w.colorSpace,w.isVideoTexture);Xe(J,w);let ht,jt=w.mipmaps,Lt=w.isVideoTexture!==!0,Ot=dt.__version===void 0||ft===!0,oe=ot.dataReady,Ye=b(w,at);if(w.isDepthTexture)mt=g(w.format===ir,w.type),Ot&&(Lt?e.texStorage2D(i.TEXTURE_2D,1,mt,at.width,at.height):e.texImage2D(i.TEXTURE_2D,0,mt,at.width,at.height,0,It,z,null));else if(w.isDataTexture)if(jt.length>0){Lt&&Ot&&e.texStorage2D(i.TEXTURE_2D,Ye,mt,jt[0].width,jt[0].height);for(let Nt=0,Ie=jt.length;Nt<Ie;Nt++)ht=jt[Nt],Lt?oe&&e.texSubImage2D(i.TEXTURE_2D,Nt,0,0,ht.width,ht.height,It,z,ht.data):e.texImage2D(i.TEXTURE_2D,Nt,mt,ht.width,ht.height,0,It,z,ht.data);w.generateMipmaps=!1}else Lt?(Ot&&e.texStorage2D(i.TEXTURE_2D,Ye,mt,at.width,at.height),oe&&xe(w,at,It,z)):e.texImage2D(i.TEXTURE_2D,0,mt,at.width,at.height,0,It,z,at.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Lt&&Ot&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ye,mt,jt[0].width,jt[0].height,at.depth);for(let Nt=0,Ie=jt.length;Nt<Ie;Nt++)if(ht=jt[Nt],w.format!==Rs)if(It!==null)if(Lt){if(oe)if(w.layerUpdates.size>0){let en=yd(ht.width,ht.height,w.format,w.type);for(let Xt of w.layerUpdates){let Ge=ht.data.subarray(Xt*en/ht.data.BYTES_PER_ELEMENT,(Xt+1)*en/ht.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Nt,0,0,Xt,ht.width,ht.height,1,It,Ge)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Nt,0,0,0,ht.width,ht.height,at.depth,It,ht.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Nt,mt,ht.width,ht.height,at.depth,0,ht.data,0,0);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Lt?oe&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Nt,0,0,0,ht.width,ht.height,at.depth,It,z,ht.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Nt,mt,ht.width,ht.height,at.depth,0,It,z,ht.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{Lt&&Ot&&e.texStorage2D(i.TEXTURE_2D,Ye,mt,jt[0].width,jt[0].height);for(let Nt=0,Ie=jt.length;Nt<Ie;Nt++)ht=jt[Nt],w.format!==Rs?It!==null?Lt?oe&&e.compressedTexSubImage2D(i.TEXTURE_2D,Nt,0,0,ht.width,ht.height,It,ht.data):e.compressedTexImage2D(i.TEXTURE_2D,Nt,mt,ht.width,ht.height,0,ht.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Lt?oe&&e.texSubImage2D(i.TEXTURE_2D,Nt,0,0,ht.width,ht.height,It,z,ht.data):e.texImage2D(i.TEXTURE_2D,Nt,mt,ht.width,ht.height,0,It,z,ht.data)}else if(w.isDataArrayTexture)if(Lt){if(Ot&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ye,mt,at.width,at.height,at.depth),oe)if(w.layerUpdates.size>0){let Nt=yd(at.width,at.height,w.format,w.type);for(let Ie of w.layerUpdates){let en=at.data.subarray(Ie*Nt/at.data.BYTES_PER_ELEMENT,(Ie+1)*Nt/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ie,at.width,at.height,1,It,z,en)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,It,z,at.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,mt,at.width,at.height,at.depth,0,It,z,at.data);else if(w.isData3DTexture)Lt?(Ot&&e.texStorage3D(i.TEXTURE_3D,Ye,mt,at.width,at.height,at.depth),oe&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,It,z,at.data)):e.texImage3D(i.TEXTURE_3D,0,mt,at.width,at.height,at.depth,0,It,z,at.data);else if(w.isFramebufferTexture){if(Ot)if(Lt)e.texStorage2D(i.TEXTURE_2D,Ye,mt,at.width,at.height);else{let Nt=at.width,Ie=at.height;for(let en=0;en<Ye;en++)e.texImage2D(i.TEXTURE_2D,en,mt,Nt,Ie,0,It,z,null),Nt>>=1,Ie>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in i){let Nt=i.canvas;if(Nt.hasAttribute("layoutsubtree")||Nt.setAttribute("layoutsubtree","true"),at.parentNode!==Nt){Nt.appendChild(at),m.add(w),Nt.onpaint=Ie=>{let en=Ie.changedElements;for(let Xt of m)en.includes(Xt.image)&&(Xt.needsUpdate=!0)},Nt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,at);else{let en=i.RGBA,Xt=i.RGBA,Ge=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,en,Xt,Ge,at)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(jt.length>0){if(Lt&&Ot){let Nt=le(jt[0]);e.texStorage2D(i.TEXTURE_2D,Ye,mt,Nt.width,Nt.height)}for(let Nt=0,Ie=jt.length;Nt<Ie;Nt++)ht=jt[Nt],Lt?oe&&e.texSubImage2D(i.TEXTURE_2D,Nt,0,0,It,z,ht):e.texImage2D(i.TEXTURE_2D,Nt,mt,It,z,ht);w.generateMipmaps=!1}else if(Lt){if(Ot){let Nt=le(at);e.texStorage2D(i.TEXTURE_2D,Ye,mt,Nt.width,Nt.height)}oe&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,It,z,at)}else e.texImage2D(i.TEXTURE_2D,0,mt,It,z,at);A(w)&&w.mipmapsAutoUpdate===!0&&v(J),dt.__version=ot.version,w.onUpdate&&w.onUpdate(w)}T.__version=w.version}function Dn(T,w,F){if(w.image.length!==6)return;let J=tn(T,w),ft=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+F);let ot=n.get(ft);if(ft.version!==ot.__version||J===!0){e.activeTexture(i.TEXTURE0+F);let dt=Sn.getPrimaries(Sn.workingColorSpace),Q=w.colorSpace===Ir?null:Sn.getPrimaries(w.colorSpace),at=w.colorSpace===Ir||dt===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let It=w.isCompressedTexture||w.image[0].isCompressedTexture,z=w.image[0]&&w.image[0].isDataTexture,mt=[];for(let Xt=0;Xt<6;Xt++)!It&&!z?mt[Xt]=M(w.image[Xt],!0,s.maxCubemapSize):mt[Xt]=z?w.image[Xt].image:w.image[Xt],mt[Xt]=Se(w,mt[Xt]);let ht=mt[0],jt=r.convert(w.format,w.colorSpace),Lt=r.convert(w.type),Ot=R(w.internalFormat,jt,Lt,w.normalized,w.colorSpace),oe=w.isVideoTexture!==!0,Ye=ot.__version===void 0||J===!0,Nt=ft.dataReady,Ie=b(w,ht);Xe(i.TEXTURE_CUBE_MAP,w);let en;if(w.isDepthTexture){if(Ot=g(w.format===ir,w.type),Ye)if(oe)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ot,ht.width,ht.height);else for(let Xt=0;Xt<6;Xt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,0,Ot,ht.width,ht.height,0,jt,Lt,null)}else if(It){oe&&Ye&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ie,Ot,ht.width,ht.height);for(let Xt=0;Xt<6;Xt++){en=mt[Xt].mipmaps;for(let Ge=0;Ge<en.length;Ge++){let ri=en[Ge];w.format!==Rs?jt!==null?oe?Nt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,Ge,0,0,ri.width,ri.height,jt,ri.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,Ge,Ot,ri.width,ri.height,0,ri.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):oe?Nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,Ge,0,0,ri.width,ri.height,jt,Lt,ri.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,Ge,Ot,ri.width,ri.height,0,jt,Lt,ri.data)}}}else{if(en=w.mipmaps,oe&&Ye){en.length>0&&Ie++;let Xt=le(mt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ie,Ot,Xt.width,Xt.height)}for(let Xt=0;Xt<6;Xt++)if(z){oe?Nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,0,0,0,mt[Xt].width,mt[Xt].height,jt,Lt,mt[Xt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,0,Ot,mt[Xt].width,mt[Xt].height,0,jt,Lt,mt[Xt].data);for(let Ge=0;Ge<en.length;Ge++){let Xn=en[Ge].image[Xt].image;oe?Nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,Ge+1,0,0,Xn.width,Xn.height,jt,Lt,Xn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,Ge+1,Ot,Xn.width,Xn.height,0,jt,Lt,Xn.data)}}else{oe?Nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,0,0,0,jt,Lt,mt[Xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,0,Ot,jt,Lt,mt[Xt]);for(let Ge=0;Ge<en.length;Ge++){let ri=en[Ge];oe?Nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,Ge+1,0,0,jt,Lt,ri.image[Xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,Ge+1,Ot,jt,Lt,ri.image[Xt])}}}A(w)&&w.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),ot.__version=ft.version,w.onUpdate&&w.onUpdate(w)}T.__version=w.version}function hn(T,w,F,J,ft,ot){let dt=r.convert(F.format,F.colorSpace),Q=r.convert(F.type),at=R(F.internalFormat,dt,Q,F.normalized,F.colorSpace),It=n.get(w),z=n.get(F);if(z.__renderTarget=w,!It.__hasExternalTextures){let mt=Math.max(1,w.width>>ot),ht=Math.max(1,w.height>>ot);ft===i.TEXTURE_3D||ft===i.TEXTURE_2D_ARRAY?e.texImage3D(ft,ot,at,mt,ht,w.depth,0,dt,Q,null):e.texImage2D(ft,ot,at,mt,ht,0,dt,Q,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),Ct(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,ft,z.__webglTexture,0,yn(w)):(ft===i.TEXTURE_2D||ft>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,ft,z.__webglTexture,ot),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Yn(T,w,F){if(i.bindRenderbuffer(i.RENDERBUFFER,T),w.depthBuffer){let J=w.depthTexture,ft=J&&J.isDepthTexture?J.type:null,ot=g(w.stencilBuffer,ft),dt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ct(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yn(w),ot,w.width,w.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,yn(w),ot,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ot,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,T)}else{let J=w.textures;for(let ft=0;ft<J.length;ft++){let ot=J[ft],dt=r.convert(ot.format,ot.colorSpace),Q=r.convert(ot.type),at=R(ot.internalFormat,dt,Q,ot.normalized,ot.colorSpace);Ct(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yn(w),at,w.width,w.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,yn(w),at,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,at,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Gn(T,w,F){let J=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ft=n.get(w.depthTexture);ft.__renderTarget=w;let ot=J?w.depthTexture.image[0]:w.depthTexture.image;(!ft.__webglTexture||ot.width!==w.width||ot.height!==w.height)&&(ot.width=w.width,ot.height=w.height,w.depthTexture.needsUpdate=!0),J?wt(w.depthTexture,0):At(w.depthTexture,0);let dt=ft.__webglTexture,Q=yn(w),at=J?i.TEXTURE_CUBE_MAP_POSITIVE_X+F:i.TEXTURE_2D,It=w.depthTexture.format===ir?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===Tr)Ct(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,It,at,dt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,It,at,dt,0);else if(w.depthTexture.format===ir)Ct(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,It,at,dt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,It,at,dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function $n(T){let w=n.get(T),F=T.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==T.depthTexture){let J=T.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),J){let ft=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,J.removeEventListener("dispose",ft)};J.addEventListener("dispose",ft),w.__depthDisposeCallback=ft}w.__boundDepthTexture=J}if(T.depthTexture&&!w.__autoAllocateDepthBuffer)if(F)for(let J=0;J<6;J++)Gn(w.__webglFramebuffer[J],T,J);else T.texture.mipmaps.length>0?Gn(w.__webglFramebuffer[0],T,0):Gn(w.__webglFramebuffer,T,0);else if(F){w.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[J]),w.__webglDepthbuffer[J]===void 0)w.__webglDepthbuffer[J]=i.createRenderbuffer(),Yn(w.__webglDepthbuffer[J],T,!1);else{let ft=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=w.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,ot)}}else if(T.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Yn(w.__webglDepthbuffer,T,!1);else{let ft=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,ot)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function jn(T,w,F){let J=n.get(T);w!==void 0&&hn(J.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&$n(T)}function Gt(T){let w=T.texture,F=n.get(T),J=n.get(w);T.addEventListener("dispose",W),O(T);let ft=T.textures,ot=T.isWebGLCubeRenderTarget===!0,dt=ft.length>1;if(dt||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=w.version,o.memory.textures++),ot){F.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(w.mipmaps.length>0){F.__webglFramebuffer[Q]=[];for(let at=0;at<w.mipmaps.length;at++)F.__webglFramebuffer[Q][at]=i.createFramebuffer()}else F.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(w.mipmaps.length>0){F.__webglFramebuffer=[];for(let Q=0;Q<w.mipmaps.length;Q++)F.__webglFramebuffer[Q]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(dt)for(let Q=0,at=ft.length;Q<at;Q++){let It=n.get(ft[Q]);It.__webglTexture===void 0&&(It.__webglTexture=i.createTexture(),o.memory.textures++)}if(T.samples>0&&Ct(T)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let Q=0;Q<ft.length;Q++){let at=ft[Q];F.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[Q]);let It=r.convert(at.format,at.colorSpace),z=r.convert(at.type),mt=R(at.internalFormat,It,z,at.normalized,at.colorSpace,T.isXRRenderTarget===!0),ht=yn(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,ht,mt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,F.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),Yn(F.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ot){e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),Xe(i.TEXTURE_CUBE_MAP,w);for(let Q=0;Q<6;Q++)if(w.mipmaps.length>0)for(let at=0;at<w.mipmaps.length;at++)hn(F.__webglFramebuffer[Q][at],T,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,at);else hn(F.__webglFramebuffer[Q],T,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);A(w)?v(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(dt){for(let Q=0,at=ft.length;Q<at;Q++){let It=ft[Q],z=n.get(It),mt=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(mt=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(mt,z.__webglTexture),Xe(mt,It),hn(F.__webglFramebuffer,T,It,i.COLOR_ATTACHMENT0+Q,mt,0),A(It)&&v(mt)}e.unbindTexture()}else{let Q=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Q=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Q,J.__webglTexture),Xe(Q,w),w.mipmaps.length>0)for(let at=0;at<w.mipmaps.length;at++)hn(F.__webglFramebuffer[at],T,w,i.COLOR_ATTACHMENT0,Q,at);else hn(F.__webglFramebuffer,T,w,i.COLOR_ATTACHMENT0,Q,0);A(w)?v(Q):w.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}T.depthBuffer&&$n(T)}function X(T){let w=T.textures;for(let F=0,J=w.length;F<J;F++){let ft=w[F];if(A(ft)&&ft.mipmapsAutoUpdate===!0){let ot=I(T),dt=n.get(ft).__webglTexture;e.bindTexture(ot,dt),v(ot),e.unbindTexture()}}}let Zn=[];function an(T){if(T.samples>0){if(Ct(T)===!1){let w=T.textures,F=T.width,J=T.height,ft=i.COLOR_BUFFER_BIT,ot=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=n.get(T),Q=w.length>1;if(Q)for(let It=0;It<w.length;It++)e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let It=0;It<w.length;It++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(ft|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(ft|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,dt.__webglColorRenderbuffer[It]);let z=n.get(w[It]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,z,0)}i.blitFramebuffer(0,0,F,J,0,0,F,J,ft,i.NEAREST),c===!0&&(Zn.length=0,Zn.push(i.COLOR_ATTACHMENT0+It),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&Zn.push(ot),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Zn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let It=0;It<w.length;It++){e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,dt.__webglColorRenderbuffer[It]);let z=n.get(w[It]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,z,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&c){let w=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function yn(T){return Math.min(s.maxSamples,T.samples)}function Ct(T){let w=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Un(T){let w=o.render.frame;h.get(T)!==w&&(h.set(T,w),T.update())}function Se(T,w){let F=T.colorSpace,J=T.format,ft=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||F!==vo&&F!==Ir&&(Sn.getTransfer(F)===Fn?(J!==Rs||ft!==os)&&ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ke("WebGLTextures: Unsupported texture color space:",F)),w}function le(T){return typeof HTMLImageElement!="undefined"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame!="undefined"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=ee,this.resetTextureUnits=U,this.getTextureUnits=rt,this.setTextureUnits=bt,this.setTexture2D=At,this.setTexture2DArray=te,this.setTexture3D=fe,this.setTextureCube=wt,this.rebindTextures=jn,this.setupRenderTarget=Gt,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=an,this.setupDepthRenderbuffer=$n,this.setupFrameBufferTexture=hn,this.useMultisampledRTT=Ct,this.dispose=nt}function Yv(i,t){function e(n,s=Ir){let r,o=Sn.getTransfer(s);if(n===os)return i.UNSIGNED_BYTE;if(n===hh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===uh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===id)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===sd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ed)return i.BYTE;if(n===nd)return i.SHORT;if(n===Ca)return i.UNSIGNED_SHORT;if(n===ch)return i.INT;if(n===nr)return i.UNSIGNED_INT;if(n===ks)return i.FLOAT;if(n===hi)return i.HALF_FLOAT;if(n===rd)return i.ALPHA;if(n===od)return i.RGB;if(n===Rs)return i.RGBA;if(n===Tr)return i.DEPTH_COMPONENT;if(n===ir)return i.DEPTH_STENCIL;if(n===dh)return i.RED;if(n===fh)return i.RED_INTEGER;if(n===so)return i.RG;if(n===ph)return i.RG_INTEGER;if(n===mh)return i.RGBA_INTEGER;if(n===Pl||n===Il||n===Dl||n===Ll)if(o===Fn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Pl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Il)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Dl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ll)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Pl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Il)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Dl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ll)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===gh||n===xh||n===_h||n===vh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===gh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_h)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===vh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===yh||n===Mh||n===Sh||n===bh||n===wh||n===Nl||n===Th)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===yh||n===Mh)return o===Fn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Sh)return o===Fn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===bh)return r.COMPRESSED_R11_EAC;if(n===wh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Nl)return r.COMPRESSED_RG11_EAC;if(n===Th)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Eh||n===Ah||n===Ch||n===Rh||n===Ph||n===Ih||n===Dh||n===Lh||n===Nh||n===Uh||n===Fh||n===Oh||n===Bh||n===zh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Eh)return o===Fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ah)return o===Fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ch)return o===Fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Rh)return o===Fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ph)return o===Fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ih)return o===Fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Dh)return o===Fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Lh)return o===Fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Nh)return o===Fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Uh)return o===Fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fh)return o===Fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Oh)return o===Fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Bh)return o===Fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===zh)return o===Fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===kh||n===Gh||n===Vh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===kh)return o===Fn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Gh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Vh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Hh||n===Wh||n===Ul||n===Xh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Hh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Wh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ul)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Pr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Zv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Kv=`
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

}`,Nd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ul(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new si({vertexShader:Zv,fragmentShader:Kv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ue(new Hi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ud=class extends Qs{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,m=null,d=null,u=null,_=null,S=typeof XRWebGLBinding!="undefined",x=new Nd,p={},M=e.getContextAttributes(),A=null,v=null,I=[],R=[],g=new ie,b=null,O=null,L=new ns;L.viewport=new mi;let G=new ns;G.viewport=new mi;let W=[L,G],et=new ih,B=null,nt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let At=I[tt];return At===void 0&&(At=new da,I[tt]=At),At.getTargetRaySpace()},this.getControllerGrip=function(tt){let At=I[tt];return At===void 0&&(At=new da,I[tt]=At),At.getGripSpace()},this.getHand=function(tt){let At=I[tt];return At===void 0&&(At=new da,I[tt]=At),At.getHandSpace()};function ut(tt){let At=R.indexOf(tt.inputSource);if(At===-1)return;let te=I[At];te!==void 0&&(te.update(tt.inputSource,tt.frame,l||o),te.dispatchEvent({type:tt.type,data:tt.inputSource}))}function q(){s.removeEventListener("select",ut),s.removeEventListener("selectstart",ut),s.removeEventListener("selectend",ut),s.removeEventListener("squeeze",ut),s.removeEventListener("squeezestart",ut),s.removeEventListener("squeezeend",ut),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",ct);for(let tt=0;tt<I.length;tt++){let At=R[tt];At!==null&&(R[tt]=null,I[tt].disconnect(At))}B=null,nt=null,x.reset();for(let tt in p)delete p[tt];if(t.setRenderTarget(A),u=null,d=null,m=null,s=null,v=null,ee.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(g.width,g.height,!1),O!==null){let tt=O.camera;tt.fov=O.fov,tt.zoom=O.zoom,tt.updateProjectionMatrix(),O=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,n.isPresenting===!0&&ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){a=tt,n.isPresenting===!0&&ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(tt){l=tt},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return m===null&&S&&(m=new XRWebGLBinding(s,e)),m},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",ut),s.addEventListener("selectstart",ut),s.addEventListener("selectend",ut),s.addEventListener("squeeze",ut),s.addEventListener("squeezestart",ut),s.addEventListener("squeezeend",ut),s.addEventListener("end",q),s.addEventListener("inputsourceschange",ct),M.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(g),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let te=null,fe=null,wt=null;M.depth&&(wt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,te=M.stencil?ir:Tr,fe=M.stencil?Pr:nr);let Me={colorFormat:e.RGBA8,depthFormat:wt,scaleFactor:r};m=this.getBinding(),d=m.createProjectionLayer(Me),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new ni(d.textureWidth,d.textureHeight,{format:Rs,type:os,depthTexture:new tr(d.textureWidth,d.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let te={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,te),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),v=new ni(u.framebufferWidth,u.framebufferHeight,{format:Rs,type:os,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ee.setContext(s),ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function ct(tt){for(let At=0;At<tt.removed.length;At++){let te=tt.removed[At],fe=R.indexOf(te);fe>=0&&(R[fe]=null,I[fe].disconnect(te))}for(let At=0;At<tt.added.length;At++){let te=tt.added[At],fe=R.indexOf(te);if(fe===-1){for(let Me=0;Me<I.length;Me++)if(Me>=R.length){R.push(te),fe=Me;break}else if(R[Me]===null){R[Me]=te,fe=Me;break}if(fe===-1)break}let wt=I[fe];wt&&wt.connect(te)}}function Y(tt,At){At===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(At.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;let At=tt.near,te=tt.far;x.texture!==null&&(x.depthNear>0&&(At=x.depthNear),x.depthFar>0&&(te=x.depthFar)),et.near=G.near=L.near=At,et.far=G.far=L.far=te,(B!==et.near||nt!==et.far)&&(s.updateRenderState({depthNear:et.near,depthFar:et.far}),B=et.near,nt=et.far),et.layers.mask=tt.layers.mask|6,L.layers.mask=et.layers.mask&-5,G.layers.mask=et.layers.mask&-3;let fe=tt.parent,wt=et.cameras;Y(et,fe);for(let Me=0;Me<wt.length;Me++)Y(wt[Me],fe);et.projectionMatrix.copy(L.projectionMatrix),et.projectionMatrixInverse.copy(L.projectionMatrixInverse),O===null&&tt.isPerspectiveCamera&&(O={camera:tt,fov:tt.fov,zoom:tt.zoom}),U(tt,et,fe)};function U(tt,At,te){te===null?tt.matrix.copy(At.matrixWorld):(tt.matrix.copy(te.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(At.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(At.projectionMatrix),tt.projectionMatrixInverse.copy(At.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=ha*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return et},this.getFoveation=function(){if(!(d===null&&u===null))return c},this.setFoveation=function(tt){c=tt,d!==null&&(d.fixedFoveation=tt),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=tt)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(et)},this.getCameraTexture=function(tt){return p[tt]};let rt=null;function bt(tt,At){if(h=At.getViewerPose(l||o),_=At,h!==null){let te=h.views;u!==null&&(t.setRenderTargetFramebuffer(v,u.framebuffer),t.setRenderTarget(v));let fe=!1;te.length!==et.cameras.length&&(et.cameras.length=0,fe=!0);for(let ue=0;ue<te.length;ue++){let Xe=te[ue],tn=null;if(u!==null)tn=u.getViewport(Xe);else{let xe=m.getViewSubImage(d,Xe);tn=xe.viewport,ue===0&&(t.setRenderTargetTextures(v,xe.colorTexture,xe.depthStencilTexture),t.setRenderTarget(v))}let sn=W[ue];sn===void 0&&(sn=new ns,sn.layers.enable(ue),sn.viewport=new mi,W[ue]=sn),sn.matrix.fromArray(Xe.transform.matrix),sn.matrix.decompose(sn.position,sn.quaternion,sn.scale),sn.projectionMatrix.fromArray(Xe.projectionMatrix),sn.projectionMatrixInverse.copy(sn.projectionMatrix).invert(),sn.viewport.set(tn.x,tn.y,tn.width,tn.height),ue===0&&(et.matrix.copy(sn.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale)),fe===!0&&et.cameras.push(sn)}let wt=s.enabledFeatures;if(wt&&wt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){m=n.getBinding();let ue=m.getDepthInformation(te[0]);ue&&ue.isValid&&ue.texture&&x.init(ue,s.renderState)}if(wt&&wt.includes("camera-access")&&S){t.state.unbindTexture(),m=n.getBinding();for(let ue=0;ue<te.length;ue++){let Xe=te[ue].camera;if(Xe){let tn=p[Xe];tn||(tn=new ul,p[Xe]=tn);let sn=m.getCameraImage(Xe);tn.sourceTexture=sn}}}}for(let te=0;te<I.length;te++){let fe=R[te],wt=I[te];fe!==null&&wt!==void 0&&wt.update(fe,At,l||o)}rt&&rt(tt,At),At.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:At}),_=null}let ee=new Up;ee.setAnimationLoop(bt),this.setAnimationLoop=function(tt){rt=tt},this.dispose=function(){}}},Jv=new Je,Xp=new nn;Xp.set(-1,0,0,0,1,0,0,0,1);function $v(i,t){function e(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function n(x,p){p.color.getRGB(x.fogColor.value,xd(i)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function s(x,p,M,A,v){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(x,p):p.isMeshLambertMaterial?(r(x,p),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(x,p),m(x,p)):p.isMeshPhongMaterial?(r(x,p),h(x,p),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(x,p),d(x,p),p.isMeshPhysicalMaterial&&u(x,p,v)):p.isMeshMatcapMaterial?(r(x,p),_(x,p)):p.isMeshDepthMaterial?r(x,p):p.isMeshDistanceMaterial?(r(x,p),S(x,p)):p.isMeshNormalMaterial?r(x,p):p.isLineBasicMaterial?(o(x,p),p.isLineDashedMaterial&&a(x,p)):p.isPointsMaterial?c(x,p,M,A):p.isSpriteMaterial?l(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,e(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===Ji&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,e(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===Ji&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,e(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,e(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);let M=t.get(p),A=M.envMap,v=M.envMapRotation;A&&(x.envMap.value=A,x.envMapRotation.value.setFromMatrix4(Jv.makeRotationFromEuler(v)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(Xp),x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,x.aoMapTransform))}function o(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform))}function a(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function c(x,p,M,A){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*M,x.scale.value=A*.5,p.map&&(x.map.value=p.map,e(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function l(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function h(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function m(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function d(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function u(x,p,M){x.ior.value=p.ior,p.diffuseRoughness>0&&(x.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ji&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.retroreflectivity>0&&(x.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=M.texture,x.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,x.specularIntensityMapTransform))}function _(x,p){p.matcap&&(x.matcap.value=p.matcap)}function S(x,p){let M=t.get(p).light;x.referencePosition.value.setFromMatrixPosition(M.matrixWorld),x.nearDistance.value=M.shadow.camera.near,x.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function jv(i,t,e,n){let s={},r={};function o(M,A){let v=A.program;n.uniformBlockBinding(M,v,s[M.id])}function a(M,A){let v=s[M.id];v===void 0&&(_(M),v=c(M),s[M.id]=v,M.addEventListener("dispose",x));let I=A.program;n.updateUBOMapping(M,I);let R=t.render.frame;r[M.id]!==R&&(l(M),r[M.id]=R)}function c(M){let A=i.createBuffer(),v=M.__size,I=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,v,I),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function l(M){let A=s[M.id],v=M.uniforms,I=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let R=0,g=v.length;R<g;R++){let b=v[R];if(Array.isArray(b))for(let O=0,L=b.length;O<L;O++)h(b[O],R,O,I);else h(b,R,0,I)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,A,v,I){if(d(M,A,v,I)===!0){let R=M.__offset,g=M.value;if(Array.isArray(g)){let b=0;for(let O=0;O<g.length;O++){let L=g[O],G=S(L,!0);m(L,M.__data,b),b+=G.storage/Float32Array.BYTES_PER_ELEMENT}}else m(g,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,R,M.__data)}}function m(M,A,v){typeof M=="number"||typeof M=="boolean"?A[v]=M:M.isMatrix3?(A[v]=M.elements[0],A[v+1]=M.elements[1],A[v+2]=M.elements[2],A[v+3]=0,A[v+4]=M.elements[3],A[v+5]=M.elements[4],A[v+6]=M.elements[5],A[v+7]=0,A[v+8]=M.elements[6],A[v+9]=M.elements[7],A[v+10]=M.elements[8],A[v+11]=0):ArrayBuffer.isView(M)?A.set(M.subarray(0,A.length-v),v):M.toArray(A,v)}function d(M,A,v,I){let R=M.value,g=A+"_"+v;if(Array.isArray(R)){I[g]===void 0&&(I[g]=[]);let b=I[g],O=!1;for(let L=0;L<R.length;L++)u(R[L],b,L)===!0&&(O=!0);return O}return u(R,I,g)}function u(M,A,v){if(A[v]===void 0)return typeof M=="number"||typeof M=="boolean"?A[v]=M:ArrayBuffer.isView(M)?A[v]=M.slice():A[v]=M.clone(),!0;{let I=A[v];if(typeof M=="number"||typeof M=="boolean"){if(I!==M)return A[v]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(I.equals(M)===!1)return I.copy(M),!0}}return!1}function _(M){let A=M.uniforms,v=0,I=16;for(let g=0,b=A.length;g<b;g++){let O=Array.isArray(A[g])?A[g]:[A[g]];for(let L=0,G=O.length;L<G;L++){let W=O[L],et=Array.isArray(W.value)?W.value:[W.value],B=Array.isArray(A[g])||Array.isArray(W.value),nt=v;for(let q=0,ct=et.length;q<ct;q++){let Y=et[q],U=S(Y,B),rt=v%I,bt=rt%U.boundary,ee=rt+bt;v+=bt,ee!==0&&I-ee<U.storage&&(v+=I-ee),q===0&&(nt=v),v+=U.storage}let ut=W.type==="int"?Int32Array:W.type==="uint"?Uint32Array:Float32Array;W.__data=new ut((v-nt)/Float32Array.BYTES_PER_ELEMENT),W.__offset=nt}}let R=v%I;return R>0&&(v+=I-R),M.__size=v,M.__cache={},this}function S(M,A){let v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=16,v.storage=48):M.isMatrix4?(v.boundary=16,v.storage=64):M.isTexture?ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(v.boundary=16,v.storage=M.byteLength):ke("WebGLRenderer: Unsupported uniform value type.",M),A===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function x(M){let A=M.target;A.removeEventListener("dispose",x),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function p(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:p}}var Qv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),fr=null;function ty(){return fr===null&&(fr=new Er(Qv,16,16,so,hi),fr.name="DFG_LUT",fr.minFilter=ps,fr.magFilter=ps,fr.wrapS=hr,fr.wrapT=hr,fr.generateMipmaps=!1,fr.needsUpdate=!0),fr}var Kh=class{constructor(t={}){let{canvas:e=op(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:d=!1,outputBufferType:u=os}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=o;let S=u,x=new Set([mh,ph,fh]),p=new Set([os,nr,Ca,Pr,hh,uh]),M=new Uint32Array(4),A=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},I=null,R=null,g=[],b=[],O=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=dr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,G=!1,W=null,et=null,B=null,nt=null;this._outputColorSpace=ds;let ut=0,q=0,ct=null,Y=-1,U=null,rt=new mi,bt=new mi,ee=null,tt=new kt(0),At=0,te=e.width,fe=e.height,wt=1,Me=null,Oe=null,ue=new mi(0,0,te,fe),Xe=new mi(0,0,te,fe),tn=!1,sn=new Kr,xe=new kc,Rn=!1,Dn=!1,hn=new Je,Yn=new P,Gn=new mi,$n={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},jn=!1;function Gt(){return ct===null?wt:1}let X=n;function Zn(f,N){return e.getContext(f,N)}let an,yn,Ct,Un,Se,le,T,w,F,J,ft,ot,dt,Q,at,It,z,mt,ht,jt,Lt,Ot,oe;try{let f={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Ie,!1),e.addEventListener("webglcontextrestored",en,!1),e.addEventListener("webglcontextcreationerror",Xt,!1),X===null){let N="webgl2";if(X=Zn(N,f),X===null)throw Zn(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ye()}catch(f){throw e.removeEventListener("webglcontextlost",Ie,!1),e.removeEventListener("webglcontextrestored",en,!1),e.removeEventListener("webglcontextcreationerror",Xt,!1),Ke("WebGLRenderer: "+f.message),f}function Ye(){an=new u_(X),an.init(),Lt=new Yv(X,an),yn=new t_(X,an,t,Lt),Ct=new Xv(X,an),yn.reversedDepthBuffer&&d&&Ct.buffers.depth.setReversed(!0),et=X.createFramebuffer(),B=X.createFramebuffer(),nt=X.createFramebuffer(),Un=new p_(X),Se=new Iv,le=new qv(X,an,Ct,Se,yn,Lt,Un),T=new h_(L),w=new gm(X),Ot=new jx(X,w),F=new d_(X,w,Un,Ot),J=new g_(X,F,w,Ot,Un),mt=new m_(X,yn,le),at=new e_(Se),ft=new Pv(L,T,an,yn,Ot,at),ot=new $v(L,Se),dt=new Lv,Q=new zv(an),z=new $x(L,T,Ct,J,_,c),It=new Wv(L,J,yn),oe=new jv(X,Un,yn,Ct),ht=new Qx(X,an,Un),jt=new f_(X,an,Un),Un.programs=ft.programs,L.capabilities=yn,L.extensions=an,L.properties=Se,L.renderLists=dt,L.shadowMap=It,L.state=Ct,L.info=Un}S!==os&&(O=new __(S,e.width,e.height,a,s,r));let Nt=new Ud(L,X);this.xr=Nt,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let f=an.get("WEBGL_lose_context");f&&f.loseContext()},this.forceContextRestore=function(){let f=an.get("WEBGL_lose_context");f&&f.restoreContext()},this.getPixelRatio=function(){return wt},this.setPixelRatio=function(f){f!==void 0&&(wt=f,this.setSize(te,fe,!1))},this.getSize=function(f){return f.set(te,fe)},this.setSize=function(f,N,K=!0){if(Nt.isPresenting){ke("WebGLRenderer: Can't change size while VR device is presenting.");return}te=f,fe=N,e.width=Math.floor(f*wt),e.height=Math.floor(N*wt),K===!0&&(e.style.width=f+"px",e.style.height=N+"px"),O!==null&&O.setSize(e.width,e.height),this.setViewport(0,0,f,N)},this.getDrawingBufferSize=function(f){return f.set(te*wt,fe*wt).floor()},this.setDrawingBufferSize=function(f,N,K){te=f,fe=N,wt=K,e.width=Math.floor(f*K),e.height=Math.floor(N*K),this.setViewport(0,0,f,N)},this.setEffects=function(f){if(S===os){Ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(f){for(let N=0;N<f.length;N++)if(f[N].isOutputPass===!0){ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(f||[])},this.getCurrentViewport=function(f){return f.copy(rt)},this.getViewport=function(f){return f.copy(ue)},this.setViewport=function(f,N,K,$){f.isVector4?ue.set(f.x,f.y,f.z,f.w):ue.set(f,N,K,$),Ct.viewport(rt.copy(ue).multiplyScalar(Gt()).round())},this.getScissor=function(f){return f.copy(Xe)},this.setScissor=function(f,N,K,$){f.isVector4?Xe.set(f.x,f.y,f.z,f.w):Xe.set(f,N,K,$),Ct.scissor(bt.copy(Xe).multiplyScalar(Gt()).round())},this.getScissorTest=function(){return tn},this.setScissorTest=function(f){Ct.setScissorTest(tn=f)},this.setOpaqueSort=function(f){Me=f},this.setTransparentSort=function(f){Oe=f},this.getClearColor=function(f){return f.copy(z.getClearColor())},this.setClearColor=function(){z.setClearColor(...arguments)},this.getClearAlpha=function(){return z.getClearAlpha()},this.setClearAlpha=function(){z.setClearAlpha(...arguments)},this.clear=function(f=!0,N=!0,K=!0){let $=0;if(f){let j=!1;if(ct!==null){let Qt=ct.texture.format;j=x.has(Qt)}if(j){let Qt=ct.texture.type,Et=p.has(Qt),St=z.getClearColor(),Bt=z.getClearAlpha(),qt=St.r,Be=St.g,be=St.b;Et?(M[0]=qt,M[1]=Be,M[2]=be,M[3]=Bt,X.clearBufferuiv(X.COLOR,0,M)):(A[0]=qt,A[1]=Be,A[2]=be,A[3]=Bt,X.clearBufferiv(X.COLOR,0,A))}else $|=X.COLOR_BUFFER_BIT}N&&($|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&($|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&X.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(f){f.setRenderer(this),W=f},this.dispose=function(){e.removeEventListener("webglcontextlost",Ie,!1),e.removeEventListener("webglcontextrestored",en,!1),e.removeEventListener("webglcontextcreationerror",Xt,!1),z.dispose(),dt.dispose(),Q.dispose(),le.dispose(),Se.dispose(),T.dispose(),J.dispose(),F.dispose(),Ot.dispose(),oe.dispose(),ft.dispose(),Nt.dispose(),Nt.removeEventListener("sessionstart",Ur),Nt.removeEventListener("sessionend",_s),ki.stop()};function Ie(f){f.preventDefault(),el("WebGLRenderer: Context Lost."),G=!0}function en(){el("WebGLRenderer: Context Restored."),G=!1;let f=Un.autoReset,N=It.enabled,K=It.autoUpdate,$=It.needsUpdate,j=It.type;Ye(),Un.autoReset=f,It.enabled=N,It.autoUpdate=K,It.needsUpdate=$,It.type=j}function Xt(f){Ke("WebGLRenderer: A WebGL context could not be created. Reason: ",f.statusMessage)}function Ge(f){let N=f.target;N.removeEventListener("dispose",Ge),ri(N)}function ri(f){Xn(f),Se.remove(f)}function Xn(f){let N=Se.get(f).programs;N!==void 0&&(N.forEach(function(K){ft.releaseProgram(K)}),f.isShaderMaterial&&ft.releaseShaderCache(f))}this.renderBufferDirect=function(f,N,K,$,j,Qt){N===null&&(N=$n);let Et=j.isMesh&&j.matrixWorld.determinantAffine()<0,St=ho(f,N,K,$,j);Ct.setMaterial($,Et);let Bt=K.index,qt=1;if($.wireframe===!0){if(Bt=F.getWireframeAttribute(K),Bt===void 0)return;qt=2}let Be=K.drawRange,be=K.attributes.position,_e=Be.start*qt,je=(Be.start+Be.count)*qt;Qt!==null&&(_e=Math.max(_e,Qt.start*qt),je=Math.min(je,(Qt.start+Qt.count)*qt)),Bt!==null?(_e=Math.max(_e,0),je=Math.min(je,Bt.count)):be!=null&&(_e=Math.max(_e,0),je=Math.min(je,be.count));let Hn=je-_e;if(Hn<0||Hn===1/0)return;Ot.setup(j,$,St,K,Bt);let Ln,wn=ht;if(Bt!==null&&(Ln=w.get(Bt),wn=jt,wn.setIndex(Ln)),j.isMesh)$.wireframe===!0?(Ct.setLineWidth($.wireframeLinewidth*Gt()),wn.setMode(X.LINES)):wn.setMode(X.TRIANGLES);else if(j.isLine){let oi=$.linewidth;oi===void 0&&(oi=1),Ct.setLineWidth(oi*Gt()),j.isLineSegments?wn.setMode(X.LINES):j.isLineLoop?wn.setMode(X.LINE_LOOP):wn.setMode(X.LINE_STRIP)}else j.isPoints?wn.setMode(X.POINTS):j.isSprite&&wn.setMode(X.TRIANGLES);if(j.isBatchedMesh)if(an.get("WEBGL_multi_draw"))wn.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let oi=j._multiDrawStarts,se=j._multiDrawCounts,Qn=j._multiDrawCount,un=Bt?w.get(Bt).bytesPerElement:1,Si=Se.get($).currentProgram.getUniforms();for(let vi=0;vi<Qn;vi++)Si.setValue(X,"_gl_DrawID",vi),wn.render(oi[vi]/un,se[vi])}else if(j.isInstancedMesh)wn.renderInstances(_e,Hn,j.count);else if(K.isInstancedBufferGeometry){let oi=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,se=Math.min(K.instanceCount,oi);wn.renderInstances(_e,Hn,se)}else wn.render(_e,Hn)};function Gs(f,N,K,$){W!==null&&f.isNodeMaterial&&W.setObject($,f),Rn===!0&&at.setState(f,K,!1),f.transparent===!0&&f.side===Wi&&f.forceSinglePass===!1?(f.side=Ji,f.needsUpdate=!0,di(f,N,$),f.side=no,f.needsUpdate=!0,di(f,N,$),f.side=Wi):di(f,N,$)}this.compile=function(f,N,K=null){K===null&&(K=f),W!==null&&W.renderStart(f,N,K),R=Q.get(K),R.init(N),b.push(R),K.traverseVisible(function(j){j.isLight&&j.layers.test(N.layers)&&(R.pushLight(j),j.castShadow&&R.pushShadow(j))}),f!==K&&f.traverseVisible(function(j){j.isLight&&j.layers.test(N.layers)&&(R.pushLight(j),j.castShadow&&R.pushShadow(j))}),R.setupLights(),W!==null&&W.updateLights(R.state.lightsArray),Dn=this.localClippingEnabled,Rn=at.init(this.clippingPlanes,Dn),Rn===!0&&at.setGlobalState(this.clippingPlanes,N),W!==null&&It.render(R.state.shadowsArray,K,N);let $=new Set;return f.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let Qt=j.material;if(Qt)if(Array.isArray(Qt))for(let Et=0;Et<Qt.length;Et++){let St=Qt[Et];Gs(St,K,N,j),$.add(St)}else Gs(Qt,K,N,j),$.add(Qt)}),R=b.pop(),W!==null&&W.renderEnd(),$},this.compileAsync=function(f,N,K=null){let $=this.compile(f,N,K);return new Promise(j=>{function Qt(){if($.forEach(function(Et){let Bt=Se.get(Et).currentProgram;(Bt===void 0||Bt.isReady())&&$.delete(Et)}),$.size===0){j(f);return}setTimeout(Qt,10)}an.get("KHR_parallel_shader_compile")!==null?Qt():setTimeout(Qt,10)})};let Vs=null;function Nr(f){Vs&&Vs(f)}function Ur(){ki.stop()}function _s(){ki.start()}let ki=new Up;ki.setAnimationLoop(Nr),typeof self!="undefined"&&ki.setContext(self),this.setAnimationLoop=function(f){Vs=f,Nt.setAnimationLoop(f),f===null?ki.stop():ki.start()},Nt.addEventListener("sessionstart",Ur),Nt.addEventListener("sessionend",_s),this.render=function(f,N){if(N!==void 0&&N.isCamera!==!0){Ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;W!==null&&W.renderStart(f,N);let K=Nt.enabled===!0&&Nt.isPresenting===!0,$=O!==null&&(ct===null||K)&&O.begin(L,ct);if(f.matrixWorldAutoUpdate===!0&&f.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),Nt.enabled===!0&&Nt.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(Nt.cameraAutoUpdate===!0&&Nt.updateCamera(N),N=Nt.getCamera()),f.isScene===!0&&f.onBeforeRender(L,f,N,ct),R=Q.get(f,b.length),R.init(N),R.state.textureUnits=le.getTextureUnits(),b.push(R),hn.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?xe.setFromArrayCamera(N):sn.setFromProjectionMatrix(hn,Fs,N.reversedDepth),Dn=this.localClippingEnabled,Rn=at.init(this.clippingPlanes,Dn),I=dt.get(f,g.length),I.init(),g.push(I),this.info.render.frame++,Nt.enabled===!0&&Nt.isPresenting===!0){let Et=L.xr.getDepthSensingMesh();Et!==null&&xi(Et,N,-1/0,L.sortObjects)}xi(f,N,0,L.sortObjects),I.finish(),W!==null&&W.updateLights(R.state.lightsArray),L.sortObjects===!0&&I.sort(Me,Oe),jn=Nt.enabled===!1||Nt.isPresenting===!1||Nt.hasDepthSensing()===!1,jn&&z.addToRenderList(I,f),this.info.autoReset===!0&&this.info.reset(),Rn===!0&&at.beginShadows();let j=R.state.shadowsArray;if(It.render(j,f,N),Rn===!0&&at.endShadows(),($&&O.hasRenderPass())===!1){let Et=I.opaque,St=I.transmissive;if(R.setupLights(),N.isArrayCamera){let Bt=N.cameras;if(St.length>0)for(let qt=0,Be=Bt.length;qt<Be;qt++){let be=Bt[qt];No(Et,St,f,be)}jn&&z.render(f);for(let qt=0,Be=Bt.length;qt<Be;qt++){let be=Bt[qt];Kn(I,f,be,be.viewport)}}else St.length>0&&No(Et,St,f,N),jn&&z.render(f),Kn(I,f,N)}ct!==null&&q===0&&(le.updateMultisampleRenderTarget(ct),le.updateRenderTargetMipmap(ct)),$&&O.end(L),f.isScene===!0&&f.onAfterRender(L,f,N),Ot.resetDefaultState(),Y=-1,U=null,b.pop(),b.length>0?(R=b[b.length-1],le.setTextureUnits(R.state.textureUnits),Rn===!0&&at.setGlobalState(L.clippingPlanes,R.state.camera)):R=null,g.pop(),g.length>0?I=g[g.length-1]:I=null,W!==null&&W.renderEnd()};function xi(f,N,K,$){if(f.visible===!1)return;if(f.layers.test(N.layers)){if(f.isGroup)K=f.renderOrder;else if(f.isLOD)f.autoUpdate===!0&&f.update(N);else if(f.isLight)R.pushLight(f),f.castShadow&&R.pushShadow(f);else if(f.isSprite){let Et=N.isArrayCamera?xe:sn;if(!f.frustumCulled||f.intersectsFrustum(Et)){$&&Gn.setFromMatrixPosition(f.matrixWorld).applyMatrix4(hn);let St=J.update(f),Bt=f.material;Bt.visible&&I.push(f,St,Bt,K,Gn.z,null,N)}}else if(f.isMesh||f.isLine||f.isPoints){let Et=N.isArrayCamera?xe:sn;if(!f.frustumCulled||f.intersectsFrustum(Et)){let St=J.update(f),Bt=f.material;if($&&(f.boundingSphere!==void 0?(f.boundingSphere===null&&f.computeBoundingSphere(),Gn.copy(f.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),Gn.copy(St.boundingSphere.center)),Gn.applyMatrix4(f.matrixWorld).applyMatrix4(hn)),Array.isArray(Bt)){let qt=St.groups;for(let Be=0,be=qt.length;Be<be;Be++){let _e=qt[Be],je=Bt[_e.materialIndex];je&&je.visible&&I.push(f,St,je,K,Gn.z,_e,N)}}else Bt.visible&&I.push(f,St,Bt,K,Gn.z,null,N)}}}let Qt=f.children;for(let Et=0,St=Qt.length;Et<St;Et++)xi(Qt[Et],N,K,$)}function Kn(f,N,K,$){let{opaque:j,transmissive:Qt,transparent:Et}=f;R.setupLightsView(K),Rn===!0&&at.setGlobalState(L.clippingPlanes,K),$&&Ct.viewport(rt.copy($)),j.length>0&&Fr(j,N,K),Qt.length>0&&Fr(Qt,N,K),Et.length>0&&Fr(Et,N,K),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function No(f,N,K,$){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[$.id]===void 0){let _e=an.has("EXT_color_buffer_half_float")||an.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[$.id]=new ni(1,1,{generateMipmaps:!0,type:_e?hi:os,minFilter:er,samples:Math.max(4,yn.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Sn.workingColorSpace})}let Qt=R.state.transmissionRenderTarget[$.id],Et=$.viewport||rt;Qt.setSize(Et.z*L.transmissionResolutionScale,Et.w*L.transmissionResolutionScale);let St=L.getRenderTarget(),Bt=L.getActiveCubeFace(),qt=L.getActiveMipmapLevel();L.setRenderTarget(Qt),L.getClearColor(tt),At=L.getClearAlpha(),At<1&&L.setClearColor(16777215,.5),L.clear(),jn&&z.render(K);let Be=L.toneMapping;L.toneMapping=dr;let be=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),R.setupLightsView($),Rn===!0&&at.setGlobalState(L.clippingPlanes,$),Fr(f,K,$),le.updateMultisampleRenderTarget(Qt),le.updateRenderTargetMipmap(Qt),an.has("WEBGL_multisampled_render_to_texture")===!1){let _e=!1;for(let je=0,Hn=N.length;je<Hn;je++){let Ln=N[je],{object:wn,geometry:oi,material:se,group:Qn}=Ln;if(se.side===Wi&&wn.layers.test($.layers)){let un=se.side;se.side=Ji,se.needsUpdate=!0,co(wn,K,$,oi,se,Qn),se.side=un,se.needsUpdate=!0,_e=!0}}_e===!0&&(le.updateMultisampleRenderTarget(Qt),le.updateRenderTargetMipmap(Qt))}L.setRenderTarget(St,Bt,qt),L.setClearColor(tt,At),be!==void 0&&($.viewport=be),L.toneMapping=Be}function Fr(f,N,K){let $=N.isScene===!0?N.overrideMaterial:null;for(let j=0,Qt=f.length;j<Qt;j++){let Et=f[j],{object:St,geometry:Bt,group:qt}=Et,Be=Et.material;Be.allowOverride===!0&&$!==null&&(Be=$),St.layers.test(K.layers)&&co(St,N,K,Bt,Be,qt)}}function co(f,N,K,$,j,Qt){W!==null&&j.isNodeMaterial&&W.setObject(f,j),f.onBeforeRender(L,N,K,$,j,Qt),f.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,f.matrixWorld),f.normalMatrix.getNormalMatrix(f.modelViewMatrix),j.onBeforeRender(L,N,K,$,f,Qt),j.transparent===!0&&j.side===Wi&&j.forceSinglePass===!1?(j.side=Ji,j.needsUpdate=!0,L.renderBufferDirect(K,N,$,j,f,Qt),j.side=no,j.needsUpdate=!0,L.renderBufferDirect(K,N,$,j,f,Qt),j.side=Wi):L.renderBufferDirect(K,N,$,j,f,Qt),f.onAfterRender(L,N,K,$,j,Qt)}function bs(f){let N=0;for(let K of f)K.texture!==null&&N++;return N}function di(f,N,K){N.isScene!==!0&&(N=$n);let $=Se.get(f),j=R.state.lights,Qt=R.state.shadowsArray,Et=j.state.version,St=ft.getParameters(f,j.state,Qt,N,K,R.state.lightProbeGridArray),Bt=ft.getProgramCacheKey(St),qt=$.programs;$.environment=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?N.environment:null,$.fog=N.fog;let Be=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap;$.envMap=T.get(f.envMap||$.environment,Be),$.envMapRotation=$.environment!==null&&f.envMap===null?N.environmentRotation:f.envMapRotation,qt===void 0&&(f.addEventListener("dispose",Ge),qt=new Map,$.programs=qt,$.programVariants=new Map);let be=qt.get(Bt);if(be!==void 0){if($.currentProgram===be&&$.lightsStateVersion===Et)return or(f,St),be}else St.uniforms=ft.getUniforms(f),W!==null&&f.isNodeMaterial&&W.build(f,K,St),f.onBeforeCompile(St,L),be=ft.acquireProgram(St,Bt),qt.set(Bt,be),$.uniforms=St.uniforms;let _e=$.uniforms;return(!f.isShaderMaterial&&!f.isRawShaderMaterial||f.clipping===!0)&&(_e.clippingPlanes=at.uniform),or(f,St),$.needsLights=Is(f),$.lightsStateVersion=Et,$.needsLights&&(_e.ambientLightColor.value=j.state.ambient,_e.lightProbe.value=j.state.probe,_e.sunLights.value=j.state.sun,_e.sunLightShadows.value=j.state.sunShadow,_e.directionalLights.value=j.state.directional,_e.directionalLightShadows.value=j.state.directionalShadow,_e.spotLights.value=j.state.spot,_e.spotLightShadows.value=j.state.spotShadow,_e.rectAreaLights.value=j.state.rectArea,_e.ltc_1.value=j.state.rectAreaLTC1,_e.ltc_2.value=j.state.rectAreaLTC2,_e.pointLights.value=j.state.point,_e.pointLightShadows.value=j.state.pointShadow,_e.hemisphereLights.value=j.state.hemi,_e.sunShadowMatrix.value=j.state.sunShadowMatrix,_e.sunShadowCascade.value=j.state.sunShadowCascade,_e.directionalShadowMatrix.value=j.state.directionalShadowMatrix,_e.spotLightMatrix.value=j.state.spotLightMatrix,_e.spotLightMap.value=j.state.spotLightMap,_e.pointShadowMatrix.value=j.state.pointShadowMatrix),$.numLightProbeGrids=bs(R.state.lightProbeGridArray),$.currentProgram=be,$.uniformsList=null,be}function fi(f,N,K,$,j){let Qt=Se.get(f),Et=Qt.currentProgram.id+","+$+","+j,St=Qt.programVariants.get(Et);return St===void 0?(St=di(f,N,K),Qt.programVariants.set(Et,St)):(Qt.currentProgram=St,Qt.uniformsList=null,Qt.outputColorSpace=$,Qt.toneMapping=j),St}function Hs(f){if(f.uniformsList===null){let N=f.currentProgram.getUniforms();f.uniformsList=Ra.seqWithValue(N.seq,f.uniforms)}return f.uniformsList}function or(f,N){let K=Se.get(f);K.outputColorSpace=N.outputColorSpace,K.batching=N.batching,K.batchingColor=N.batchingColor,K.instancing=N.instancing,K.instancingColor=N.instancingColor,K.instancingMorph=N.instancingMorph,K.skinning=N.skinning,K.morphTargets=N.morphTargets,K.morphNormals=N.morphNormals,K.morphColors=N.morphColors,K.morphTargetsCount=N.morphTargetsCount,K.numClippingPlanes=N.numClippingPlanes,K.numIntersection=N.numClipIntersection,K.vertexAlphas=N.vertexAlphas,K.vertexTangents=N.vertexTangents,K.toneMapping=N.toneMapping}function ho(f,N,K,$,j){N.isScene!==!0&&(N=$n),le.resetTextureUnits();let Qt=N.fog,Et=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?N.environment:null,St=ct===null?L.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:Sn.workingColorSpace,Bt=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,qt=T.get($.envMap||Et,Bt),Be=$.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,be=!!K.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),_e=!!K.morphAttributes.position,je=!!K.morphAttributes.normal,Hn=!!K.morphAttributes.color,Ln=dr;$.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(Ln=L.toneMapping);let wn=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,oi=wn!==void 0?wn.length:0,se=Se.get($),Qn=R.state.lights;if(Rn===!0&&(Dn===!0||f!==U)){let Bn=f===U&&$.id===Y;at.setState($,f,Bn)}let un=!1,Si=!1;$.version===se.__version?se.needsLights&&se.lightsStateVersion!==Qn.state.version||j.isBatchedMesh&&se.batching===!1||!j.isBatchedMesh&&se.batching===!0||j.isBatchedMesh&&se.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&se.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&se.instancing===!1||!j.isInstancedMesh&&se.instancing===!0||j.isSkinnedMesh&&se.skinning===!1||!j.isSkinnedMesh&&se.skinning===!0||j.isInstancedMesh&&se.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&se.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&se.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&se.instancingMorph===!1&&j.morphTexture!==null||se.envMap!==qt||$.fog===!0&&se.fog!==Qt||se.numClippingPlanes!==void 0&&(se.numClippingPlanes!==at.numPlanes||se.numIntersection!==at.numIntersection)||se.vertexAlphas!==Be||se.vertexTangents!==be||se.morphTargets!==_e||se.morphNormals!==je||se.morphColors!==Hn||se.morphTargetsCount!==oi||se.numLightProbeGrids!==bs(R.state.lightProbeGridArray)?un=!0:(se.outputColorSpace!==St||se.toneMapping!==Ln)&&(Si=!0):(un=!0,se.__version=$.version);let vi=se.currentProgram;(un===!0||Si===!0)&&(vi=Si===!0?fi($,N,j,St,Ln):di($,N,j),W&&$.isNodeMaterial&&W.onUpdateProgram($,vi,se));let yi=!1,Ds=!1,ls=!1,ln=vi.getUniforms(),Jn=se.uniforms;if(Ct.useProgram(vi.program)&&(yi=!0,Ds=!0,ls=!0),$.id!==Y&&(Y=$.id,Ds=!0),yi||U!==f){Ct.buffers.depth.getReversed()&&f.reversedDepth!==!0&&(f._reversedDepth=!0,f.updateProjectionMatrix()),ln.setValue(X,"projectionMatrix",f.projectionMatrix),ln.setValue(X,"viewMatrix",f.matrixWorldInverse);let ai=ln.map.cameraPosition;ai!==void 0&&ai.setValue(X,Yn.setFromMatrixPosition(f.matrixWorld)),yn.logarithmicDepthBuffer&&ln.setValue(X,"logDepthBufFC",2/(Math.log(f.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&ln.setValue(X,"isOrthographic",f.isOrthographicCamera===!0),U!==f&&(U=f,Ds=!0,ls=!0)}if(se.needsLights&&(Qn.state.sunShadowMap.length>0&&ln.setValue(X,"sunShadowMap",Qn.state.sunShadowMap,le),Qn.state.directionalShadowMap.length>0&&ln.setValue(X,"directionalShadowMap",Qn.state.directionalShadowMap,le),Qn.state.spotShadowMap.length>0&&ln.setValue(X,"spotShadowMap",Qn.state.spotShadowMap,le),Qn.state.pointShadowMap.length>0&&ln.setValue(X,"pointShadowMap",Qn.state.pointShadowMap,le)),j.isSkinnedMesh){ln.setOptional(X,j,"bindMatrix"),ln.setOptional(X,j,"bindMatrixInverse");let Bn=j.skeleton;Bn&&(Bn.boneTexture===null&&Bn.computeBoneTexture(),ln.setValue(X,"boneTexture",Bn.boneTexture,le))}j.isBatchedMesh&&(ln.setOptional(X,j,"batchingTexture"),ln.setValue(X,"batchingTexture",j._matricesTexture,le),ln.setOptional(X,j,"batchingIdTexture"),ln.setValue(X,"batchingIdTexture",j._indirectTexture,le),ln.setOptional(X,j,"batchingColorTexture"),j._colorsTexture!==null&&ln.setValue(X,"batchingColorTexture",j._colorsTexture,le));let $i=K.morphAttributes;if(($i.position!==void 0||$i.normal!==void 0||$i.color!==void 0)&&mt.update(j,K,vi),(Ds||se.receiveShadow!==j.receiveShadow)&&(se.receiveShadow=j.receiveShadow,ln.setValue(X,"receiveShadow",j.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&N.environment!==null&&(Jn.envMapIntensity.value=N.environmentIntensity),Jn.dfgLUT!==void 0&&(Jn.dfgLUT.value=ty()),Ds){if(ln.setValue(X,"toneMappingExposure",L.toneMappingExposure),se.needsLights&&_i(Jn,ls),Qt&&$.fog===!0&&ot.refreshFogUniforms(Jn,Qt),ot.refreshMaterialUniforms(Jn,$,wt,fe,R.state.transmissionRenderTarget[f.id]),se.needsLights&&se.numLightProbeGrids>0){let Bn=v,ai=0;for(let ws of R.state.lightProbeGridArray)ws.texture!==null&&(Bn.textures[ai]=ws.texture,Bn.min[ai]=ws.boundingBox.min,Bn.max[ai]=ws.boundingBox.max,Bn.resolution[ai]=ws.resolution,ai++);for(let ws in Bn)Bn[ws].length=ai;Jn.probesSH.value=Bn.textures,Jn.probesMin.value=Bn.min,Jn.probesMax.value=Bn.max,Jn.probesResolution.value=Bn.resolution}Ra.upload(X,Hs(se),Jn,le)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Ra.upload(X,Hs(se),Jn,le),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&ln.setValue(X,"center",j.center),ln.setValue(X,"modelViewMatrix",j.modelViewMatrix),ln.setValue(X,"normalMatrix",j.normalMatrix),ln.setValue(X,"modelMatrix",j.matrixWorld),$.uniformsGroups!==void 0){let Bn=$.uniformsGroups;for(let ai=0,ws=Bn.length;ai<ws;ai++){let Or=Bn[ai];oe.update(Or,vi),oe.bind(Or,vi)}}return vi}function _i(f,N){f.ambientLightColor.needsUpdate=N,f.lightProbe.needsUpdate=N,f.sunLights.needsUpdate=N,f.sunLightShadows.needsUpdate=N,f.directionalLights.needsUpdate=N,f.directionalLightShadows.needsUpdate=N,f.pointLights.needsUpdate=N,f.pointLightShadows.needsUpdate=N,f.spotLights.needsUpdate=N,f.spotLightShadows.needsUpdate=N,f.rectAreaLights.needsUpdate=N,f.hemisphereLights.needsUpdate=N}function Is(f){return f.isMeshLambertMaterial||f.isMeshToonMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isShadowMaterial||f.isShaderMaterial&&f.lights===!0}this.getActiveCubeFace=function(){return ut},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return ct},this.setRenderTargetTextures=function(f,N,K){let $=Se.get(f);$.__autoAllocateDepthBuffer=f.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Se.get(f.texture).__webglTexture=N,Se.get(f.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:K,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(f,N){let K=Se.get(f);K.__webglFramebuffer=N,K.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(f,N=0,K=0){ct=f,ut=N,q=K;let $=null,j=!1,Qt=!1;if(f){let St=Se.get(f);if(St.__useDefaultFramebuffer!==void 0){Ct.bindFramebuffer(X.FRAMEBUFFER,St.__webglFramebuffer),rt.copy(f.viewport),bt.copy(f.scissor),ee=f.scissorTest,Ct.viewport(rt),Ct.scissor(bt),Ct.setScissorTest(ee),Y=-1;return}else if(St.__webglFramebuffer===void 0)le.setupRenderTarget(f);else if(St.__hasExternalTextures)le.rebindTextures(f,Se.get(f.texture).__webglTexture,Se.get(f.depthTexture).__webglTexture);else if(f.depthBuffer){let Be=f.depthTexture;if(St.__boundDepthTexture!==Be){if(Be!==null&&Se.has(Be)&&(f.width!==Be.image.width||f.height!==Be.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");le.setupDepthRenderbuffer(f)}}let Bt=f.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(Qt=!0);let qt=Se.get(f).__webglFramebuffer;f.isWebGLCubeRenderTarget?(Array.isArray(qt[N])?$=qt[N][K]:$=qt[N],j=!0):f.samples>0&&le.useMultisampledRTT(f)===!1?$=Se.get(f).__webglMultisampledFramebuffer:Array.isArray(qt)?$=qt[K]:$=qt,rt.copy(f.viewport),bt.copy(f.scissor),ee=f.scissorTest}else rt.copy(ue).multiplyScalar(wt).floor(),bt.copy(Xe).multiplyScalar(wt).floor(),ee=tn;if(K!==0&&($=et),Ct.bindFramebuffer(X.FRAMEBUFFER,$)&&Ct.drawBuffers(f,$),Ct.viewport(rt),Ct.scissor(bt),Ct.setScissorTest(ee),j){let St=Se.get(f.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+N,St.__webglTexture,K)}else if(Qt){let St=N;for(let Bt=0;Bt<f.textures.length;Bt++){let qt=Se.get(f.textures[Bt]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+Bt,qt.__webglTexture,K,St)}}else if(f!==null&&K!==0){let St=Se.get(f.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,St.__webglTexture,K)}Y=-1};function Yi(f){let N=Se.get(f);return(N.__readFormat!==f.format||N.__readType!==f.type)&&(N.__readFormat=f.format,N.__readType=f.type,N.__formatReadable=yn.textureFormatReadable(f.format),N.__typeReadable=yn.textureTypeReadable(f.type)),N}this.readRenderTargetPixels=function(f,N,K,$,j,Qt,Et,St=0){if(!(f&&f.isWebGLRenderTarget)){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=Se.get(f).__webglFramebuffer;if(f.isWebGLCubeRenderTarget&&Et!==void 0&&(Bt=Bt[Et],Array.isArray(Bt)&&(Bt=Bt[0])),Bt){Ct.bindFramebuffer(X.FRAMEBUFFER,Bt);try{let qt=f.textures[St],Be=qt.format,be=qt.type;f.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+St);let _e=Yi(qt);if(_e.__formatReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(_e.__typeReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=f.width-$&&K>=0&&K<=f.height-j&&X.readPixels(N,K,$,j,Lt.convert(Be),Lt.convert(be),Qt)}finally{let qt=ct!==null?Se.get(ct).__webglFramebuffer:null;Ct.bindFramebuffer(X.FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(f,N,K,$,j,Qt,Et,St=0){if(!(f&&f.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Bt=Se.get(f).__webglFramebuffer;if(f.isWebGLCubeRenderTarget&&Et!==void 0&&(Bt=Bt[Et],Array.isArray(Bt)&&(Bt=Bt[0])),Bt)if(N>=0&&N<=f.width-$&&K>=0&&K<=f.height-j){Ct.bindFramebuffer(X.FRAMEBUFFER,Bt);let qt=f.textures[St],Be=qt.format,be=qt.type;f.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+St);let _e=Yi(qt);if(_e.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(_e.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let je=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,je),X.bufferData(X.PIXEL_PACK_BUFFER,Qt.byteLength,X.STREAM_READ),X.readPixels(N,K,$,j,Lt.convert(Be),Lt.convert(be),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null);let Hn=ct!==null?Se.get(ct).__webglFramebuffer:null;Ct.bindFramebuffer(X.FRAMEBUFFER,Hn);let Ln=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await lp(X,Ln,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,je),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Qt),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(je),X.deleteSync(Ln),Qt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(f,N=null,K=0){let $=Math.pow(2,-K),j=Math.floor(f.image.width*$),Qt=Math.floor(f.image.height*$),Et=N!==null?N.x:0,St=N!==null?N.y:0;le.setTexture2D(f,0),X.copyTexSubImage2D(X.TEXTURE_2D,K,0,0,Et,St,j,Qt),Ct.unbindTexture()},this.copyTextureToTexture=function(f,N,K=null,$=null,j=0,Qt=0){let Et,St,Bt,qt,Be,be,_e,je,Hn,Ln=f.isCompressedTexture?f.mipmaps[Qt]:f.image;if(K!==null)Et=K.max.x-K.min.x,St=K.max.y-K.min.y,Bt=K.isBox3?K.max.z-K.min.z:1,qt=K.min.x,Be=K.min.y,be=K.isBox3?K.min.z:0;else{let ln=Math.pow(2,-j);Et=Math.floor(Ln.width*ln),St=Math.floor(Ln.height*ln),f.isDataArrayTexture?Bt=Ln.depth:f.isData3DTexture?Bt=Math.floor(Ln.depth*ln):Bt=1,qt=0,Be=0,be=0}$!==null?(_e=$.x,je=$.y,Hn=$.z):(_e=0,je=0,Hn=0);let wn=Lt.convert(N.format),oi=Lt.convert(N.type),se;N.isData3DTexture?(le.setTexture3D(N,0),se=X.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(le.setTexture2DArray(N,0),se=X.TEXTURE_2D_ARRAY):(le.setTexture2D(N,0),se=X.TEXTURE_2D),Ct.activeTexture(X.TEXTURE0),Ct.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,N.flipY),Ct.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),Ct.pixelStorei(X.UNPACK_ALIGNMENT,N.unpackAlignment);let Qn=Ct.getParameter(X.UNPACK_ROW_LENGTH),un=Ct.getParameter(X.UNPACK_IMAGE_HEIGHT),Si=Ct.getParameter(X.UNPACK_SKIP_PIXELS),vi=Ct.getParameter(X.UNPACK_SKIP_ROWS),yi=Ct.getParameter(X.UNPACK_SKIP_IMAGES);Ct.pixelStorei(X.UNPACK_ROW_LENGTH,Ln.width),Ct.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Ln.height),Ct.pixelStorei(X.UNPACK_SKIP_PIXELS,qt),Ct.pixelStorei(X.UNPACK_SKIP_ROWS,Be),Ct.pixelStorei(X.UNPACK_SKIP_IMAGES,be);let Ds=f.isDataArrayTexture||f.isData3DTexture,ls=N.isDataArrayTexture||N.isData3DTexture;if(f.isDepthTexture){let ln=Se.get(f),Jn=Se.get(N),$i=Se.get(ln.__renderTarget),Bn=Se.get(Jn.__renderTarget);Ct.bindFramebuffer(X.READ_FRAMEBUFFER,$i.__webglFramebuffer),Ct.bindFramebuffer(X.DRAW_FRAMEBUFFER,Bn.__webglFramebuffer);for(let ai=0;ai<Bt;ai++)Ds&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Se.get(f).__webglTexture,j,be+ai),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Se.get(N).__webglTexture,Qt,Hn+ai)),X.blitFramebuffer(qt,Be,qt+Et,Be+St,_e,je,_e+Et,je+St,X.DEPTH_BUFFER_BIT,X.NEAREST);Ct.bindFramebuffer(X.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(j!==0||f.isRenderTargetTexture||Se.has(f)){let ln=Se.get(f),Jn=Se.get(N);Ct.bindFramebuffer(X.READ_FRAMEBUFFER,B),Ct.bindFramebuffer(X.DRAW_FRAMEBUFFER,nt);for(let $i=0;$i<Bt;$i++)Ds?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,ln.__webglTexture,j,be+$i):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,ln.__webglTexture,j),ls?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Jn.__webglTexture,Qt,Hn+$i):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Jn.__webglTexture,Qt),j!==0?X.blitFramebuffer(qt,Be,qt+Et,Be+St,_e,je,_e+Et,je+St,X.COLOR_BUFFER_BIT,X.NEAREST):ls?X.copyTexSubImage3D(se,Qt,_e,je,Hn+$i,qt,Be,Et,St):X.copyTexSubImage2D(se,Qt,_e,je,qt,Be,Et,St);Ct.bindFramebuffer(X.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else ls?f.isDataTexture||f.isData3DTexture?X.texSubImage3D(se,Qt,_e,je,Hn,Et,St,Bt,wn,oi,Ln.data):N.isCompressedArrayTexture?X.compressedTexSubImage3D(se,Qt,_e,je,Hn,Et,St,Bt,wn,Ln.data):X.texSubImage3D(se,Qt,_e,je,Hn,Et,St,Bt,wn,oi,Ln):f.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,Qt,_e,je,Et,St,wn,oi,Ln.data):f.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,Qt,_e,je,Ln.width,Ln.height,wn,Ln.data):X.texSubImage2D(X.TEXTURE_2D,Qt,_e,je,Et,St,wn,oi,Ln);Ct.pixelStorei(X.UNPACK_ROW_LENGTH,Qn),Ct.pixelStorei(X.UNPACK_IMAGE_HEIGHT,un),Ct.pixelStorei(X.UNPACK_SKIP_PIXELS,Si),Ct.pixelStorei(X.UNPACK_SKIP_ROWS,vi),Ct.pixelStorei(X.UNPACK_SKIP_IMAGES,yi),Qt===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&X.generateMipmap(se),Ct.unbindTexture()},this.initRenderTarget=function(f){Se.get(f).__webglFramebuffer===void 0&&le.setupRenderTarget(f)},this.initTexture=function(f){f.isCubeTexture?le.setTextureCube(f,0):f.isData3DTexture?le.setTexture3D(f,0):f.isDataArrayTexture||f.isCompressedArrayTexture?le.setTexture2DArray(f,0):le.setTexture2D(f,0),Ct.unbindTexture()},this.resetState=function(){ut=0,q=0,ct=null,Ct.reset(),Ot.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Sn._getDrawingBufferColorSpace(t),e.unpackColorSpace=Sn._getUnpackColorSpace()}};var qp={type:"change"},Od={type:"start"},Zp={type:"end"},jh=new Zr,Yp=new fs,ey=Math.cos(70*ui.DEG2RAD),Bi=new P,Ss=2*Math.PI,zn={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Fd=1e-6,Qh=class extends yl{constructor(t,e=null){super(t,e),this.state=zn.NONE,this.target=new P,this.cursor=new P,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:to.ROTATE,MIDDLE:to.DOLLY,RIGHT:to.PAN},this.touches={ONE:eo.ROTATE,TWO:eo.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new P,this._lastQuaternion=new Ci,this._lastTargetPosition=new P,this._quat=new Ci().setFromUnitVectors(t.up,new P(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Rr,this._sphericalDelta=new Rr,this._scale=1,this._panOffset=new P,this._rotateStart=new ie,this._rotateEnd=new ie,this._rotateDelta=new ie,this._panStart=new ie,this._panEnd=new ie,this._panDelta=new ie,this._dollyStart=new ie,this._dollyEnd=new ie,this._dollyDelta=new ie,this._dollyDirection=new P,this._mouse=new ie,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=iy.bind(this),this._onPointerDown=ny.bind(this),this._onPointerUp=sy.bind(this),this._onContextMenu=uy.bind(this),this._onMouseWheel=ay.bind(this),this._onKeyDown=ly.bind(this),this._onTouchStart=cy.bind(this),this._onTouchMove=hy.bind(this),this._onMouseDown=ry.bind(this),this._onMouseMove=oy.bind(this),this._interceptControlDown=dy.bind(this),this._interceptControlUp=fy.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=zn.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(qp),this.update(),this.state=zn.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Bi.copy(e).sub(this.target),Bi.applyQuaternion(this._quat),this._spherical.setFromVector3(Bi),this.autoRotate&&this.state===zn.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Ss:n>Math.PI&&(n-=Ss),s<-Math.PI?s+=Ss:s>Math.PI&&(s-=Ss),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Bi.setFromSpherical(this._spherical),Bi.applyQuaternion(this._quatInverse),e.copy(this.target).add(Bi),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Bi.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new P(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new P(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=Bi.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(jh.origin.copy(this.object.position),jh.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(jh.direction))<ey?this.object.lookAt(this.target):(Yp.setFromNormalAndCoplanarPoint(this.object.up,this.target),jh.intersectPlane(Yp,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Fd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Fd||this._lastTargetPosition.distanceToSquared(this.target)>Fd?(this.dispatchEvent(qp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Ss/60*this.autoRotateSpeed*t:Ss/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Bi.setFromMatrixColumn(e,0),Bi.multiplyScalar(-t),this._panOffset.add(Bi)}_panUp(t,e){this.screenSpacePanning===!0?Bi.setFromMatrixColumn(e,1):(Bi.setFromMatrixColumn(e,0),Bi.crossVectors(this.object.up,Bi)),Bi.multiplyScalar(t),this._panOffset.add(Bi)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Bi.copy(s).sub(this.target);let r=Bi.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Ss*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ss*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Ss*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Ss*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Ss*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Ss*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Ss*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ss*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new ie,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function ny(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function iy(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function sy(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Zp),this.state=zn.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function ry(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case to.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=zn.DOLLY;break;case to.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=zn.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=zn.ROTATE}break;case to.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=zn.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=zn.PAN}break;default:this.state=zn.NONE}this.state!==zn.NONE&&this.dispatchEvent(Od)}function oy(i){switch(this.state){case zn.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case zn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case zn.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function ay(i){this.enabled===!1||this.enableZoom===!1||this.state!==zn.NONE||(i.preventDefault(),this.dispatchEvent(Od),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Zp))}function ly(i){this.enabled!==!1&&this._handleKeyDown(i)}function cy(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case eo.ROTATE:if(this.enableRotate===!1){this.state=zn.NONE;break}this._handleTouchStartRotate(i),this.state=zn.TOUCH_ROTATE;break;case eo.PAN:if(this.enablePan===!1){this.state=zn.NONE;break}this._handleTouchStartPan(i),this.state=zn.TOUCH_PAN;break;default:this.state=zn.NONE}break;case 2:switch(this.touches.TWO){case eo.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=zn.TOUCH_DOLLY_PAN;break;case eo.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=zn.TOUCH_DOLLY_ROTATE;break;default:this.state=zn.NONE}break;default:this.state=zn.NONE}this.state!==zn.NONE&&this.dispatchEvent(Od)}function hy(i){switch(this._trackPointer(i),this.state){case zn.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case zn.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case zn.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case zn.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=zn.NONE}}function uy(i){this.enabled!==!1&&i.preventDefault()}function dy(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function fy(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function sr(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new On;c.morphTargetsRelative=a;let l=0;for(let h=0;h<i.length;++h){let m=i[h],d=0,u=0;if(e!==(m.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let _ in m.attributes){if(!n.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+_+'" attribute exists among all geometries, or in none of them.'),null;r[_]===void 0&&(r[_]=[]),r[_].push(m.attributes[_]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==m.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let _ in m.morphAttributes){if(!s.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(m.morphAttributes[_].length!==i[0].morphAttributes[_].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+_+'" morph attribute.'),null;o[_]===void 0&&(o[_]=[]),o[_].push(m.morphAttributes[_]),u++}if(u!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let _;if(e)_=m.index.count;else if(m.attributes.position!==void 0)_=m.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,_,h),l+=_}}if(e){let h=0,m=[];for(let d=0;d<i.length;++d){let u=i[d].index;for(let _=0;_<u.count;++_)m.push(u.getX(_)+h);h+=i[d].attributes.position.count}c.setIndex(m)}for(let h in r){let m=Kp(r[h]);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,m)}for(let h in o){let m=o[h][0].length;if(m!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<m;++d){let u=[];for(let S=0;S<o[h].length;++S)u.push(o[h][S][d]);let _=Kp(u);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(_)}}}return c}function Kp(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Ms(o,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let m=c/e;for(let d=0,u=h.count;d<u;d++)for(let _=0;_<e;_++){let S=h.getComponent(d,_);a.setComponent(d+m,_,S)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function mr(i){let t=Math.sin(i*127.1+311.7)*43758.5453;return t-Math.floor(t)}function oo(i){let t=i>>>0||1;return()=>(t=t*16807%2147483647)/2147483647}function Gl(i,t,e,n){let s=i.attributes.position.count,r=new Float32Array(s*3),o=i.attributes.position;for(let a=0;a<s;a++){let c=1+(mr(a*3.1+n+o.getY(a)*7)-.5)*e;r[a*3]=t.r*c,r[a*3+1]=t.g*c,r[a*3+2]=t.b*c}return i.setAttribute("color",new $e(r,3)),i}function Ro(i){let t=i.index?i.toNonIndexed():i;return t.attributes.uv||t.setAttribute("uv",new $e(new Float32Array(t.attributes.position.count*2),2)),t}function Bd(i){let t=oo(i*977+13),e=[],n=new Tn(.018,.03,.22,6,1);n.translate(0,.11,0),e.push(Gl(Ro(n),new kt("#4A3A2E"),.2,i));let s=8;for(let o=0;o<s;o++){let a=o/(s-1),c=.27*(1-a*.86)*(.9+t()*.2),l=.2*(1-a*.35),h=new Mo(c,l,11,2,!0),m=h.attributes.position;for(let u=0;u<m.count;u++){let _=m.getY(u);if(_<l/2-.001){let S=m.getX(u),x=m.getZ(u),p=Math.atan2(x,S),M=1+(mr(p*5.3+o*17+i)-.5)*.45;m.setX(u,S*M),m.setZ(u,x*M),m.setY(u,_-(_<-l/2+.001?.035*M:0))}}h.rotateY(t()*6.28),h.translate((t()-.5)*.01,.16+a*.72+l/2,(t()-.5)*.01),h.computeVertexNormals();let d=new kt("#2E4536").lerp(new kt("#3D5A45"),a*.6);e.push(Gl(Ro(h),d,.22,i+o))}let r=sr(e);return r.computeBoundingSphere(),r}function Jp(i){let t=oo(i*31+7),e=[],n=new Tn(.022,.04,.78,7,14);n.translate(0,.39,0);let s=n.attributes.position,r=[];for(let o=0;o<s.count;o++){let a=s.getY(o),c=Math.atan2(s.getZ(o),s.getX(o)),h=mr(Math.floor(a*26)*3.7+Math.floor((c+3.2)*1.4)*11+i)>.8||a<.05?.16:.9+mr(o+i)*.06;r.push(h,h*.985,h*.96)}n.setAttribute("color",new $e(r,3)),e.push(Ro(n));for(let o=0;o<3;o++){let a=new Tn(.006,.012,.28,5,1);a.translate(0,.14,0),a.rotateZ(.7+t()*.3),a.rotateY(o*2.1+t()),a.translate(0,.42+o*.1,0),e.push(Gl(Ro(a),new kt("#D9D4CA"),.2,i+o))}return sr(e)}function tu(i,t,e,n,s){let r=oo(i*53+3),o=[];for(let a=0;a<t;a++){let c=new ya(n*(.7+r()*.45),1),l=c.attributes.position;for(let d=0;d<l.count;d++){let u=1+(mr(l.getX(d)*13+l.getY(d)*7+l.getZ(d)*5+a+i)-.5)*.35;l.setXYZ(d,l.getX(d)*u,l.getY(d)*u*.9,l.getZ(d)*u)}let h=r()*6.28,m=e*Math.sqrt(r());c.translate(Math.cos(h)*m,s+r()*e*1.3,Math.sin(h)*m),c.computeVertexNormals(),o.push(Gl(Ro(c),new kt(1,1,1),.25,i+a))}return sr(o)}function $p(){let i=new Hi(.075,.2,1,3),t=i.attributes.position;for(let e=0;e<t.count;e++){let n=(t.getY(e)+.1)/.2;t.setX(e,t.getX(e)*(1-n*.85)),t.setZ(e,n*n*.05),t.setY(e,n*.2)}return i.computeVertexNormals(),i}function zd(i,t,e,n,s){let r=[],o=[],a=oo(n);for(let l=0;l<=s;l++){let h=l/s*Math.PI*2,m=Math.sin(h*3+n)*.5+Math.sin(h*7.3+n*2)*.3,d=(l%2?.35:1)*(.6+a()*.6),u=t+m*e+d*e*.9,_=Math.cos(h)*i,S=Math.sin(h)*i;r.push(_,-4,S,_,u,S)}for(let l=0;l<s;l++){let h=l*2;o.push(h,h+1,h+2,h+1,h+3,h+2)}let c=new On;return c.setAttribute("position",new $e(r,3)),c.setIndex(o),c.computeVertexNormals(),c}function jp(i){let t=oo(i*71+5),e=[],n=new P(0,1,0),s=new kt("#E4E8EC"),r=new kt("#6E655E"),o=new kt("#F4F6F8"),a=(l,h,m,d,u)=>{let _=new P().subVectors(h,l),S=_.length(),x=new Tn(d,m,S,5,1,!0);x.translate(0,S/2,0);let p=new P().copy(_).normalize(),M=new P().crossVectors(n,p),A=Math.acos(ui.clamp(n.dot(p),-1,1));M.lengthSq()>1e-8&&x.applyMatrix4(new Je().makeRotationAxis(M.normalize(),A)),x.translate(l.x,l.y,l.z);let v=x.attributes.position,I=[];for(let R=0;R<v.count;R++){let g=ui.clamp((v.getY(R)-l.y)/Math.max(.001,h.y-l.y+.001),0,1),b=u.clone().lerp(s,.35+g*.6);I.push(b.r,b.g,b.b)}x.setAttribute("color",new $e(I,3)),e.push(Ro(x))},c=4;for(let l=0;l<c;l++){let h=l/c*Math.PI*2+t()*.6,m=new P(0,.46+l*.05,0),d=new P(Math.cos(h)*.2,.86+t()*.1,Math.sin(h)*.2);a(m,d,.011,.004,r);for(let u=0;u<9;u++){let _=.25+u/9*.7,S=new P().lerpVectors(m,d,_),x=h+(t()-.5)*2.2,p=.09+t()*.1,M=new P(S.x+Math.cos(x)*p,S.y+.03+t()*.09,S.z+Math.sin(x)*p);a(S,M,.0045,.0015,r);let A=new P(M.x+Math.cos(x)*.03,M.y-.08-t()*.06,M.z+Math.sin(x)*.03);if(a(M,A,.0016,8e-4,r),u%3===1){let v=new ya(.018+t()*.012,0);v.scale(1.4,.6,1.4),v.translate(S.x,S.y+.012,S.z),e.push(Gl(Ro(v),o,.04,u))}}}return sr(e)}var Dr=i=>i<=0?0:i>=1?1:i*i*(3-2*i),Po=(i,t,e)=>Dr((i-t)/(e-t)),eu=(i,t,e)=>i+(t-i)*e,Qp=[.55,-.75,-2.05,-3.35];function t0(i,t){let e={crane:new Yt({color:new kt("#FFC014"),roughness:.45,metalness:.25}),cab:new Yt({color:new kt("#ECEBE6"),roughness:.35,metalness:.2}),dark:new Yt({color:new kt("#26282C"),roughness:.6,metalness:.3}),tyre:new Yt({color:new kt("#1C1D20"),roughness:.9}),rim:new Yt({color:new kt("#B9BDC3"),roughness:.3,metalness:.8}),glass:new Yt({color:new kt("#3A4A58"),roughness:.05,metalness:.7}),bed:new Yt({color:new kt("#6F7378"),roughness:.7,metalness:.3}),wood:new Yt({color:new kt("#9B7350"),roughness:.85}),light:new Yt({color:new kt("#FFF6DC"),emissive:new kt("#FFE7B0"),emissiveIntensity:.6}),stripe:new Yt({color:new kt("#D9442E"),roughness:.6}),cable:new Yt({color:new kt("#2A2A2A"),roughness:.6})},n=(q,ct,Y,U,rt,bt,ee,tt)=>{let At=new Ue(new De(q,ct,Y),ee);return At.position.set(U,rt,bt),At.castShadow=At.receiveShadow=!0,(tt||r).add(At),At},s=new qe,r=new qe;s.add(r),n(1,.28,8.2,0,.82,-.2,e.dark),n(2.35,1.45,1.75,0,1.75,3.25,e.cab),n(2.35,.35,1.85,0,1,3.3,e.dark),n(2.2,.62,.05,0,2.05,4.14,e.glass),n(.05,.5,1,1.18,2.1,3.35,e.glass),n(.05,.5,1,-1.18,2.1,3.35,e.glass),n(2,.32,.06,0,1.25,4.16,e.dark),n(2.45,.22,.25,0,.82,4.2,e.dark),n(.3,.14,.05,-.85,1.12,4.18,e.light),n(.3,.14,.05,.85,1.12,4.18,e.light),n(2.35,.08,1.75,0,2.5,3.25,e.crane),n(.06,.3,.2,1.3,2.2,3.9,e.dark),n(.06,.3,.2,-1.3,2.2,3.9,e.dark),n(2.4,.16,5.7,0,1.22,-1.55,e.bed);for(let q of[-1,1])n(.06,.42,5.7,q*1.17,1.5,-1.55,e.bed);n(2.4,.42,.06,0,1.5,-4.38,e.bed),n(2.4,.06,.06,0,1.72,-4.38,e.stripe);let o=[];for(let q of[3.2,-2.1,-3.45])for(let ct of[-1,1]){let Y=new qe;Y.position.set(ct*1.05,.52,q);let U=new Ue(new Tn(.52,.52,.36,18),e.tyre);U.rotation.z=Math.PI/2,U.castShadow=!0;let rt=new Ue(new Tn(.28,.28,.38,10),e.rim);rt.rotation.z=Math.PI/2,Y.add(U,rt),r.add(Y),o.push(Y)}let a=Qp.map(q=>{let ct=Vl(e.wood,i,t);return ct.position.set(0,1.3,q),r.add(ct),ct}),c=[];for(let q of[-1,1]){let ct=new qe;ct.position.set(0,.9,1.95);let Y=new Ue(new De(1.3,.2,.24),e.crane);Y.position.x=q*.65,Y.castShadow=!0;let U=new Ue(new De(.14,.9,.14),e.crane);U.position.set(q*1.25,-.45,0);let rt=new Ue(new De(.42,.06,.42),e.dark);rt.position.set(q*1.25,-.88,0);let bt=new Ue(new De(.32,.21,.05),e.stripe);bt.position.set(q*1.2,0,.13),ct.add(Y,U,rt,bt),ct.userData.sx=q,ct.userData.leg=U,ct.userData.pad=rt,r.add(ct),c.push(ct)}let l=new qe;l.position.set(0,1.35,2.15),r.add(l),n(.9,.35,.9,0,.17,0,e.crane,l);let h=new Ue(new Tn(.2,.26,1.3,14),e.crane);h.position.y=.95,h.castShadow=!0,l.add(h);let m=1.55,d=new qe;d.position.set(0,m,0),l.add(d);let u=new Ue(new De(.26,.3,3.6),e.crane);u.position.z=-1.8,u.castShadow=!0,d.add(u);let _=new qe;_.position.z=-3.4,d.add(_);let S=new Ue(new De(.18,.2,4.4),e.crane);S.position.z=-.2,S.castShadow=!0,_.add(S);let x=2.4,p=new qe;p.position.z=-x,_.add(p);let M=new qe;p.add(M);let A=new Ue(new De(.025,1,.025),e.cable);M.add(A);let v=new Ue(new De(.16,.22,.12),e.dark);M.add(v);let I=new qe;M.add(I);let R=new Ue(new Tn(.06,.06,1.2,8),e.rim);R.castShadow=!0,l.add(R);let g=0,b=null,O=0;function L(q,ct){let Y=0,U=[];for(let bt=1;bt<q.length;bt++){let ee=Math.hypot(q[bt][0]-q[bt-1][0],q[bt][1]-q[bt-1][1]);U.push(ee),Y+=ee}let rt=ct*Y;for(let bt=0;bt<U.length;bt++){if(rt<=U[bt]||bt===U.length-1){let ee=U[bt]?Math.min(1,rt/U[bt]):0,tt=q[bt],At=q[bt+1];return[tt[0]+(At[0]-tt[0])*ee,tt[1]+(At[1]-tt[1])*ee,bt,ee,ct*Y]}rt-=U[bt]}}let G=(q,ct,Y)=>{let U=ct-q;for(;U>Math.PI;)U-=2*Math.PI;for(;U<-Math.PI;)U+=2*Math.PI;return q+U*Y};function W(q,ct,Y,U){b===null&&(b=s.position.x);let rt=U+1.05,bt=b;s.visible=q>.001&&ct<.999;let ee=bt,tt=Y,At=0,te=0;if(ct>.4){let wt=Po(ct,.4,1),Me=Math.min(1,wt/.45),Oe=Math.min(1,Math.max(0,(wt-.45)/.15)),ue=Math.max(0,(wt-.6)/.4);tt=Y+(rt-2.5-Y)*Dr(Me),Oe>0&&(At=G(0,-Math.PI/2+Math.PI,Dr(Oe)),ee=bt+2.5*Dr(Oe),tt=rt-2.5+2.5*Math.sin(Dr(Oe)*Math.PI/2)),ue>0&&(At=Math.PI/2,ee=bt+2.5+70*ue*ue,tt=rt),te=Math.abs(tt-Y)+Math.abs(ee-bt)}else if(q<.65){let wt=Po(q,0,.65),Me=Math.min(1,wt/.45),Oe=Math.min(1,Math.max(0,(wt-.45)/.15)),ue=Math.max(0,(wt-.6)/.4);At=-Math.PI/2,ee=bt+2.5+70*(1-Me)*(1-Me),tt=rt,Oe>0&&(At=G(-Math.PI/2,0,Dr(Oe)),ee=bt+2.5*(1-Math.sin(Dr(Oe)*Math.PI/2)),tt=rt+2.5*(1-Math.cos(Dr(Oe)*Math.PI/2))),ue>0&&(At=0,ee=bt,tt=rt+2.5+(Y-rt-2.5)*Dr(ue)),te=100-(Math.abs(ee-bt)+Math.abs(tt-Y))}s.position.x=ee,s.position.z=tt,s.rotation.y=At,o.forEach(wt=>wt.rotation.x=te/.52);let fe=Po(q,.65,1)*(1-Po(ct,0,.4));return c.forEach(wt=>{let Me=Po(fe,0,.5);wt.position.x=wt.userData.sx*.95*Me,wt.userData.leg.scale.y=.2+.8*Po(fe,.3,.6),wt.userData.leg.position.y=-.45*wt.userData.leg.scale.y,wt.userData.pad.position.y=-.9*wt.userData.leg.scale.y+.02}),g=Po(fe,.4,1),g}let et=new P,B=new P;function nt(q,ct,Y){s.updateMatrixWorld(!0),l.updateMatrixWorld(!0);let U=0,rt=ui.degToRad(3),bt=0,ee=.35;if(q){et.copy(q),r.worldToLocal(et),B.set(l.position.x,l.position.y+m,l.position.z);let fe=et.x-B.x,wt=et.z-B.z;U=Math.atan2(-fe,-wt);let Me=Math.max(.5,Math.hypot(fe,wt)),Oe=et.y+ct-B.y,ue=Math.hypot(Me,Math.max(.3,Oe));bt=ui.clamp(ue-(3.4+x),0,2);let Xe=3.4+x+bt;rt=Math.acos(Math.min(1,Me/Xe));let tn=B.y+Math.sin(rt)*Xe;ee=Math.max(.3,tn-et.y-.2)}let tt=Y;l.rotation.y=eu(0,U,tt),d.rotation.x=eu(ui.degToRad(3),rt,tt);let At=eu(0,bt,tt);_.position.z=-3.4-At;let te=eu(.35,ee,tt);M.rotation.x=-d.rotation.x,A.scale.y=te,A.position.y=-te/2,v.position.y=-te-.08,I.position.y=-te-.2,R.position.set(0,1.1+Math.sin(d.rotation.x)*.6,-.55),R.rotation.x=-.6+d.rotation.x*.7}let ut=new P;return{group:s,pose:W,aim:nt,sling:I,setBase(q){b=q,s.position.x=q},setCargo(q){a.forEach((ct,Y)=>ct.visible=Y<q)},cargoVis(q){a.forEach((ct,Y)=>ct.visible=q(Y))},bedSlot(q,ct){return(ct||ut).set(0,1.3,Qp[q]).applyMatrix4((s.updateMatrixWorld(!0),r.matrixWorld))},hookPoint(q){return I.updateWorldMatrix(!0,!1),(q||ut).setFromMatrixPosition(I.matrixWorld)},boomPoints(){s.updateMatrixWorld(!0);let q=[];for(let ct=0;ct<=12;ct++){let Y=ct/12,U=3.4+x+(-3.4-_.position.z);q.push(new P(0,0,-U*Y).applyMatrix4(d.matrixWorld))}return q}}}function Vl(i,t,e){let n=new qe,s=new Ue(new De(1.2,.14,1),i);s.position.y=.07,s.castShadow=s.receiveShadow=!0;let r=new qe;r.position.y=.14,n.add(s,r);let o=new Ue(new De(1.15,.95,.95),t);o.position.y=.475,o.castShadow=o.receiveShadow=!0;let a=new Ue(new De(1.2,1,1),e);return a.position.y=.5,r.add(o,a),n.userData.stack=r,n.userData.film=a,n}var qi=(i,t,e)=>i+(t-i)*e,nu=(i,t,e)=>{let n=t-i;for(;n>Math.PI;)n-=2*Math.PI;for(;n<-Math.PI;)n+=2*Math.PI;return i+n*e},iu=i=>i<0?0:i>1?1:i,En=i=>(i=iu(i),i*i*(3-2*i)),on=(i,t,e)=>iu((i-t)/(e-t)),fn=i=>new kt(i),py=new P(0,-1,0);function e0(){let i=new qe;i.name="life";let t=new _a(.5,1,4,10),e=new rs(.5,14,10),n=new Tn(.5,.43,1,10,1),s=160,r=new Yt({color:16777215,roughness:.82}),o=new Ni(t,r,s),a=new Ni(e,r,s),c=new Ni(n,r,s);[o,a,c].forEach(y=>{y.instanceMatrix.setUsage(Ol),y.frustumCulled=!1,y.castShadow=!0,y.receiveShadow=!0,y.count=0}),i.add(o,a,c);let l={cap:[],sph:[],cyl:[]},h=new Je,m=new Je,d=new Ci,u=new Je().makeScale(0,0,0),_=null;function S(y,E,D,Z,lt,Mt){let Pt={node:E,off:new P(...D),scl:new P(...Z),rot:Mt?new is(...Mt):null,color:fn(lt),idx:l[y].length,kind:y,owner:_};return l[y].push(Pt),Pt}let x=(y,E,D,Z)=>{let lt=new ii;return lt.position.set(E||0,D||0,Z||0),y.add(lt),lt};function p(y,E,D,Z){let lt=new ii;lt.name=y,i.add(lt),_=lt;let Mt=!!D.kid,Pt=!!D.female,zt=E*D.leg,gt=E*D.head,_t=E*D.neck,re=E-zt-_t-1.02*gt,me=E*(Mt?.2:Pt?.185:.205),Ae=E*(Mt?.13:.12),Ce=x(lt,0,zt,0),Mn=x(Ce,0,0,0);S("sph",Ce,[0,.012*E,0],[me*.94,.13*E,Ae*1.04],Z.bottom),S("cap",Mn,[0,(re+.03*E)/2,0],[me,(re-.03*E)/2,Ae],Z.top),S("cap",Mn,[0,re+_t*.4,0],[.062*E,(_t+.05*E)/2,.062*E],Z.skin);let pn=x(Mn,0,re+_t+gt/2,0);pn.rotation.order="YXZ",S("sph",pn,[0,0,0],[gt*.95,gt*1.04,gt],Z.skin),Z.hat?S("sph",pn,[0,gt*.18,-gt*.02],[gt*1.08,gt*.78,gt*1.08],Z.hat):(S("sph",pn,[0,gt*.14,-gt*.07],[gt*1.02,gt*.82,gt*1.07],Z.hair),Pt&&S("cap",pn,[0,-gt*.25,-gt*.34],[gt*.8,gt*.38,gt*.4],Z.hair)),S("sph",pn,[0,-gt*.06,gt*.48],[gt*.13,gt*.16,gt*.14],Z.skin);for(let Ls of[-1,1])S("sph",pn,[Ls*gt*.17,gt*.06,gt*.43],[gt*.1,gt*.1,gt*.06],"#2A2220");let ze=D.arm||1,Re=.19*E*ze,gn=.155*E*ze,mn=.045*E*ze,xn=E*(Mt?.064:.058),rn=xn*.84,ei=[],Mi=[];for(let Ls of[-1,1]){let Gi=x(Mn,Ls*(me*.42+xn*.3),re*.87,0);S("sph",Gi,[0,0,0],[xn*1.15,xn*1.15,xn*1.15],Z.top),S("cyl",Gi,[0,-Re/2,0],[xn,Re,xn],Z.top);let Cn=x(Gi,0,-Re,0);S("sph",Cn,[0,0,0],[rn*1.12,rn*1.12,rn*1.12],Z.top),S("cyl",Cn,[0,-gn/2,0],[rn,gn,rn],Z.sleeve||Z.top),S("sph",Cn,[0,-(gn+mn),0],[.032*E*ze,.095*E*ze,.052*E*ze],Z.skin),ei.push(Gi),Mi.push(Cn)}let li=zt*.5,Kt=.04*E,dn=zt-li-Kt,An=E*(Mt?.1:.09),bi=An*.74,ys=[],Ki=[],Vr=[];for(let Ls of[-1,1]){let Gi=x(Ce,Ls*E*.053,0,0);S("cyl",Gi,[0,-li/2,0],[An,li,An],Z.bottom);let Cn=x(Gi,0,-li,0);S("sph",Cn,[0,0,0],[bi*1.12,bi*1.12,bi*1.12],Z.bottom),S("cyl",Cn,[0,-dn/2,0],[bi,dn,bi],Z.bottom);let Oa=x(Cn,0,-dn,0),zo=.055*E;S("sph",Oa,[0,-Kt+zo/2,.035*E],[.062*E,zo,.16*E],Z.shoe),ys.push(Gi),Ki.push(Cn),Vr.push(Oa)}return{root:lt,hips:Ce,torso:Mn,head:pn,sh:ei,el:Mi,hip:ys,knee:Ki,ank:Vr,H:E,legL:zt,torsoL:re,neckL:_t,headD:gt,tw:me,td:Ae,U:Re,F:gn,G:gn+mn,T:li,Sn:dn,ankleH:Kt,kid:Mt,name:y,homeY:zt}}function M(){let y=new ii;y.name="dog",i.add(y),_=y;let E=x(y,0,.36,0),D="#C9974F",Z="#8E6532",lt=[];S("cap",E,[0,0,0],[.25,.3,.23],D,[Math.PI/2,0,0]),S("cap",E,[0,.07,.25],[.15,.12,.13],D,[.9,0,0]);let Mt=x(E,0,.16,.36);S("sph",Mt,[0,0,0],[.2,.19,.21],D),S("cap",Mt,[0,-.01,.11],[.1,.07,.09],D,[Math.PI/2,0,0]),S("sph",Mt,[0,.005,.2],[.045,.04,.04],"#1E1A17");for(let _t of[-1,1])S("sph",Mt,[_t*.09,-.02,-.01],[.05,.13,.08],Z,[0,0,_t*.2]),lt.push(S("sph",Mt,[_t*.05,.04,.08],[.025,.025,.02],"#1E1A17"));let Pt=x(Mt,0,-.045,.04);S("cap",Pt,[0,0,.07],[.08,.06,.05],D,[Math.PI/2,0,0]);let zt=[];for(let[_t,re]of[[-.08,.22],[.08,.22],[-.08,-.2],[.08,-.2]]){let me=x(E,_t,-.02,re);S("cap",me,[0,-.17,0],[.075,.17,.075],D),S("sph",me,[0,-.325,.02],[.08,.05,.1],D),zt.push(me)}let gt=x(E,0,.06,-.33);return S("cap",gt,[0,.12,-.04],[.06,.13,.06],D,[-.6,0,0]),{root:y,body:E,head:Mt,jaw:Pt,legs:zt,tail:gt,eyes:lt}}let A={dad:p("dad",1.75,{leg:.48,head:.145,neck:.035},{top:"#3D5873",bottom:"#2E3137",skin:"#E2B896",hair:"#4A3528",shoe:"#2A2420"}),mom:p("mom",1.65,{leg:.48,head:.145,neck:.035,female:!0},{top:"#C66B4B",bottom:"#3A3F47",skin:"#EAC4A2",hair:"#6B4430",shoe:"#2A2420"}),kid1:p("kid1",1.3,{leg:.46,head:.17,neck:.03,kid:!0},{top:"#FFC014",bottom:"#33506B",skin:"#EBC6A5",hair:"#7A5636",shoe:"#C23C2A"}),kid2:p("kid2",1,{leg:.42,head:.2,neck:.03,kid:!0,female:!0,arm:.97},{top:"#3E8C86",bottom:"#5B4E7A",skin:"#EBC6A5",hair:"#9A6B3F",shoe:"#F2EEE6"})},v=M(),I=[A.dad,A.mom,A.kid1,A.kid2];for(let y of["cap","sph","cyl"]){let E={cap:o,sph:a,cyl:c}[y];E.count=l[y].length,l[y].forEach(D=>E.setColorAt(D.idx,D.color))}let R=[];I.forEach((y,E)=>{let D=l.sph.find(Z=>Z.node===y.head&&Z.off.y>.1*y.headD);D&&R.push({p:D,base:D.color.clone(),hat:fn(["#B7392C","#E9E1D2","#2E6E8E","#D94E7A"][E])})});let g={wood:new Yt({color:fn("#9B7350"),roughness:.8}),cushion:new Yt({color:fn("#D8D2C6"),roughness:.95}),plaid1:new Yt({color:fn("#B6463A"),roughness:.95}),plaid2:new Yt({color:fn("#D9C39A"),roughness:.95}),mug:new Yt({color:fn("#F2EEE6"),roughness:.5}),snow:new Yt({color:fn("#F4F6F8"),roughness:.9}),carrot:new Yt({color:fn("#E2772C"),roughness:.7}),coal:new Yt({color:fn("#222222"),roughness:.8}),stick:new Yt({color:fn("#5A4232"),roughness:.9}),soil:new Yt({color:fn("#4E3B2C"),roughness:1}),pot:new Yt({color:fn("#B8653F"),roughness:.85}),green:new Yt({color:fn("#5E8F3E"),roughness:.9}),can:new Yt({color:fn("#3E8C86"),roughness:.5,metalness:.3}),kite:new Yt({color:fn("#E8473A"),roughness:.6,side:Wi}),kite2:new Yt({color:fn("#FFC014"),roughness:.6,side:Wi}),ribbon:new Yt({color:fn("#3E8CC9"),roughness:.6,side:Wi}),frame:new Yt({color:fn("#2B2D31"),roughness:.5,metalness:.4}),steel:new Yt({color:fn("#B9BDC2"),roughness:.35,metalness:.8}),lounger:new Yt({color:fn("#EDE6D8"),roughness:.9}),book:new Yt({color:fn("#2E6E8E"),roughness:.8}),page:new Yt({color:fn("#F7F3EA"),roughness:.9,side:Wi}),grill:new Yt({color:fn("#1F2124"),roughness:.45,metalness:.5}),coals:new Yt({color:fn("#3A1A10"),emissive:fn("#FF6A2A"),emissiveIntensity:.8}),sausage:new Yt({color:fn("#9E4A2C"),roughness:.55}),frisbee:new Yt({color:fn("#FF5A3C"),roughness:.5}),glass:new Yt({color:fn("#1B1D20"),roughness:.1,metalness:.6}),drink:new Yt({color:fn("#F2C25B"),roughness:.2,transparent:!0,opacity:.85})},b=(y,E,D,Z,lt,Mt)=>{let Pt=new Ue(y,E);return Pt.position.set(Z||0,lt||0,Mt||0),Pt.castShadow=Pt.receiveShadow=!0,(D||i).add(Pt),Pt},O=new De(1,1,1),L={winter:new qe,spring:new qe,summer:new qe};Object.values(L).forEach(y=>{y.visible=!1,i.add(y)});let G=L.winter,W=new qe;G.add(W);let et=.44;b(new De(1.9,.2,.8),g.wood,W,0,.2,0),b(new De(1.7,.14,.66),g.cushion,W,0,.37,.05),b(new De(1.9,.62,.14),g.wood,W,0,.51,-.33),b(new De(1.7,.36,.12),g.cushion,W,0,.62,-.21).rotation.x=-.12;for(let y of[-1,1])b(new De(.12,.5,.8),g.wood,W,y*.9,.35,0),b(new De(.08,.1,.08),g.wood,W,y*.85,.05,.3);let B=12,nt=9,ut=[0,1].map(y=>{let E=new On;E.setAttribute("position",new $e(new Float32Array(B*nt*3),3));let D=[];for(let lt=0;lt<B-1;lt++)for(let Mt=0;Mt<nt-1;Mt++){let Pt=lt*nt+Mt;D.push(Pt,Pt+nt,Pt+1,Pt+1,Pt+nt,Pt+nt+1)}E.setIndex(D);let Z=new Ue(E,new Yt({color:fn(y?"#D9C39A":"#B6463A"),roughness:.95,side:Wi}));return Z.castShadow=Z.receiveShadow=!0,Z.frustumCulled=!1,G.add(Z),Z}),q=[new P,new P,new P,new P];function ct(y,E,D,Z,lt){let Mt=y.geometry.attributes.position.array,Pt=E[0].distanceTo(E[1]),zt=E[1].distanceTo(E[2]),gt=Pt+zt;for(let _t=0;_t<B;_t++){let re=_t/(B-1)*gt,me=re<Pt?q[3].lerpVectors(E[0],E[1],re/Pt):q[3].lerpVectors(E[1],E[2],(re-Pt)/zt);for(let Ae=0;Ae<nt;Ae++){let Ce=Ae/(nt-1)*2-1,Mn=Math.max(0,Math.abs(Ce)-.45)/.55,pn=(_t*nt+Ae)*3;Mt[pn]=me.x+D.x*Ce*Z*.5*(1-Mn*.25),Mt[pn+1]=me.y-Mn*Mn*lt+Math.cos(Ce*3.1)*.012,Mt[pn+2]=me.z+D.z*Ce*Z*.5*(1-Mn*.25)}}y.geometry.attributes.position.needsUpdate=!0,y.geometry.computeVertexNormals()}let Y=[0,1].map(()=>{let y=new qe;return G.add(y),b(new Tn(.042,.038,.1,12),g.mug,y),b(new Tn(.036,.036,.005,12),g.coal,y,0,.046,0),y}),U=new qe;G.add(U),[[.42,.42],[.31,1.06],[.22,1.52]].forEach(([y,E])=>b(new rs(y,18,12),g.snow,U,0,E,0)),b(new Mo(.045,.2,8),g.carrot,U,0,1.52,.29).rotation.x=Math.PI/2;for(let y of[-1,1])b(new rs(.028,6,5),g.coal,U,y*.08,1.6,.19);for(let y of[-1,1]){let E=b(new Tn(.015,.02,.6,5),g.stick,U,y*.48,1.2,0);E.rotation.z=y*1}b(new Tn(.24,.26,.07,14),g.plaid1,U,0,1.33,0);let rt=b(new rs(.065,10,8),g.snow,G),bt=[0,1,2].map(()=>b(new rs(.09,10,7),g.snow,G)),ee=L.spring,tt=new qe;ee.add(tt),b(new De(2.2,.16,.6),g.soil,tt,0,.08,0),b(new De(2.3,.18,.08),g.wood,tt,0,.09,.34),b(new De(2.3,.18,.08),g.wood,tt,0,.09,-.34);for(let y of[-1,1])b(new De(.08,.18,.6),g.wood,tt,y*1.11,.09,0);let At=["#F2C14E","#E85D75","#FFFFFF","#B57BD6","#F28C38"],te=new Ni(new rs(.045,8,6),new Yt({color:16777215,roughness:.7}),30),fe=new Ni(new Tn(.008,.01,.16,4),g.green,30);{let y=new ii;for(let E=0;E<30;E++){let D=-1+E%6*.17+E*37%7*.01,Z=-.2+Math.floor(E/6)*.1;y.position.set(D,.24,Z),y.scale.setScalar(.8+E*13%5*.1),y.updateMatrix(),te.setMatrixAt(E,y.matrix),te.setColorAt(E,fn(At[E%At.length])),y.position.set(D,.16,Z),y.scale.setScalar(1),y.updateMatrix(),fe.setMatrixAt(E,y.matrix)}tt.add(te,fe)}let wt=new Tn(.075,.055,.12,10),Me=[];for(let y=0;y<3;y++){let E=b(wt,g.pot,ee);b(new rs(.07,8,6),g.green,E,0,.09,0),Me.push(E)}let Oe=new qe;ee.add(Oe),b(new rs(.06,8,6),g.green,Oe,0,.07,0),b(new rs(.035,8,6),new Yt({color:fn("#E85D75"),roughness:.7}),Oe,.02,.13,.01),b(new Tn(.05,.04,.05,8),g.soil,Oe,0,.02,0);let ue=new qe;ee.add(ue),b(new Tn(.1,.11,.22,12),g.can,ue,0,.11,0),b(new Tn(.012,.018,.3,6),g.can,ue,.17,.2,0).rotation.z=-.9;{let y=b(new De(.02,.03,.16),g.can,ue,0,.25,0);y.rotation.z=0}let Xe=new qe;ee.add(Xe),b(new Tn(.016,.018,.11,8),g.wood,Xe,0,0,0),b(new De(.065,.12,.012),g.steel,Xe,0,-.115,0);let tn=new qe;ee.add(tn);{let y=new On;y.setAttribute("position",new $e([0,.5,0,-.38,0,0,0,-.75,0,0,.5,0,0,-.75,0,.38,0,0],3)),y.computeVertexNormals(),tn.add(new Ue(y,g.kite));let E=new On;E.setAttribute("position",new $e([0,.5,.01,.38,0,.01,0,0,.01,0,0,.01,-.38,0,.01,0,-.75,.01],3)),E.computeVertexNormals(),tn.add(new Ue(E,g.kite2))}let sn=[];for(let y=0;y<2;y++){let E=new Hi(.07,1.8,1,10);E.translate(0,-.9,0);let D=new Ue(E,y?g.kite2:g.ribbon);ee.add(D),sn.push(D),E.userData.base=E.attributes.position.array.slice()}let xe=14,Rn=new ll(new On().setAttribute("position",new $e(new Float32Array(xe*3),3)),new xa({color:16119285,transparent:!0,opacity:.85}));Rn.frustumCulled=!1,ee.add(Rn);let Dn=L.summer,hn=new qe;Dn.add(hn);let Yn=.4,Gn=.86;b(new De(.62,.07,1.2),g.lounger,hn,0,Yn-.035,.35);{let E=b(new De(.62,.07,.85),g.lounger,hn);E.rotation.x=Gn,E.position.set(0,Yn-.035+Math.sin(Gn)*.85/2,-.25-Math.cos(Gn)*.85/2)}for(let[y,E,D]of[[-.27,.9,Yn-.07],[.27,.9,Yn-.07],[-.27,-.2,Yn-.07],[.27,-.2,Yn-.07]])b(new De(.05,D,.05),g.frame,hn,y,D/2,E);for(let y of[-.27,.27]){let E=b(new De(.04,.04,.66),g.frame,hn,y,.3,-.52);E.rotation.x=-.55}let $n=new qe;Dn.add($n),b(new Tn(.24,.24,.04,16),g.wood,$n,0,.5,0),b(new Tn(.03,.04,.5,8),g.frame,$n,0,.25,0),b(new Tn(.04,.035,.14,10),g.drink,$n,.06,.59,0);let jn=new qe;Dn.add(jn);for(let y of[-1,1])b(new Tn(.024,.024,.008,12),g.glass,jn,y*.034,0,0).rotation.x=Math.PI/2;b(new De(.03,.006,.006),g.glass,jn,0,.004,0);let Gt=new qe;Dn.add(Gt);let X=.15,Zn=.22,an=.22;for(let y of[-1,1]){let E=new qe;Gt.add(E),E.rotation.y=-y*an,b(new De(X,Zn,.006),g.book,E,y*X/2,0,-.012),b(new De(X-.008,Zn-.01,.016),g.page,E,y*(X/2-.004),0,0)}let yn=new qe;Gt.add(yn),b(new Hi(X-.01,Zn-.012),g.page,yn,(X-.01)/2,0,0);let Ct=new qe;Dn.add(Ct),b(new De(.75,.28,.45),g.grill,Ct,0,.82,0),b(new De(.7,.03,.4),g.coals,Ct,0,.95,0);{let y=b(new De(.75,.42,.04),g.grill,Ct,0,1.12,.3);y.rotation.x=.55}for(let[y,E]of[[-.32,.18],[.32,.18],[-.32,-.18],[.32,-.18]])b(new De(.04,.7,.04),g.grill,Ct,y,.35,E);b(new De(.75,.02,.4),g.grill,Ct,0,.3,0);let Un=[0,1,2,3].map(y=>{let E=b(new _a(.018,.11,3,6),g.sausage,Dn);return E.userData.i=y,E}),Se=new qe;Dn.add(Se);for(let y of[-1,1]){let E=b(new De(.012,.006,.34),g.steel,Se,y*.012,0,.17);E.rotation.y=-y*.035}let le=b(new Tn(.12,.11,.028,18),g.frisbee,Dn),T=new qe;T.name="car",i.add(T);let w=new Yt({color:fn("#6E93A6"),roughness:.26,metalness:.4}),F=new Yt({color:fn("#161C22"),roughness:.07,metalness:.6}),J=new Yt({color:fn("#1D1F22"),roughness:.75}),ft=new Yt({color:fn("#FFFFFF"),emissive:fn("#F3F8FF"),emissiveIntensity:.9}),ot=new Yt({color:fn("#C4231B"),emissive:fn("#E0281E"),emissiveIntensity:.45,roughness:.4}),dt=new Yt({color:fn("#C9CED2"),roughness:.3,metalness:.5}),Q=(y,E,D)=>{let Z=[],lt=[],Mt=(_t,re,me,Ae,Ce)=>.5*(2*re+(me-_t)*Ce+(2*_t-5*re+4*me-Ae)*Ce*Ce+(3*re-_t-3*me+Ae)*Ce*Ce*Ce),Pt=0,zt=0;for(let _t=0;_t<y.length-1;_t++)for(let re=0;re<E+(_t===y.length-2?1:0);re++){let me=y[Math.max(0,_t-1)],Ae=y[_t],Ce=y[_t+1],Mn=y[Math.min(y.length-1,_t+2)],pn=re/E,ze=Ae.map((mn,xn)=>xn?Mt(me[xn],Ae[xn],Ce[xn],Mn[xn],pn):qi(Ae[0],Ce[0],pn)),Re=D(ze),gn=Re.concat(Re.slice(1,-1).reverse().map(([mn,xn])=>[-mn,xn]));Pt=gn.length,zt++,gn.forEach(([mn,xn])=>Z.push(mn,xn,ze[0]))}for(let _t=0;_t<zt-1;_t++)for(let re=0;re<Pt;re++){let me=_t*Pt+re,Ae=_t*Pt+(re+1)%Pt;lt.push(me,Ae,me+Pt,Ae,Ae+Pt,me+Pt)}for(let _t of[0,zt-1]){let re=0;for(let Ae=0;Ae<Pt;Ae++)re+=Z[(_t*Pt+Ae)*3+1]/Pt;let me=Z.length/3;Z.push(0,re,Z[_t*Pt*3+2]);for(let Ae=0;Ae<Pt;Ae++){let Ce=_t*Pt+Ae,Mn=_t*Pt+(Ae+1)%Pt;_t?lt.push(me,Ce,Mn):lt.push(me,Mn,Ce)}}let gt=new On;return gt.setAttribute("position",new $e(Z,3)),gt.setIndex(lt),gt.computeVertexNormals(),gt},at=(y,E,D,Z,lt,Mt)=>(y.deleteAttribute("uv"),Mt&&y.rotateZ(Mt),lt&&y.rotateY(lt),y.translate(E,D,Z)),It=y=>[y(-1),y(1)],z=Q([[-2.25,.66,.5,.84,.88],[-2.12,.83,.36,.95,.99],[-1.35,.92,.27,.97,1],[0,.9,.24,.92,.95],[1.05,.92,.26,.9,.95],[1.7,.88,.28,.8,.86],[2.1,.76,.33,.68,.72],[2.25,.58,.42,.58,.6]],5,([,y,E,D,Z])=>[[0,E],[y*.84,E],[y*.95,E+.07],[y*.985,E+.4*(D-E)],[y,E+.72*(D-E)],[y*.975,D-.03],[y*.9,D],[y*.5,Z],[0,Z]]),ht=Q([[-2.02,.7,.66,.99],[-1.55,.78,.62,1.3],[-.9,.81,.63,1.48],[-.2,.82,.64,1.53],[.35,.81,.63,1.43],[.8,.79,.66,1.15],[1.15,.74,.68,.94]],4,([,y,E,D])=>[[0,.8],[y,.8],[y,.9],[qi(y,E,.55),qi(.9,D,.55)],[E,D-.05],[E*.86,D],[0,D+.02]]),jt=Q([[-1.78,.64,1.2],[-1.55,.65,1.32],[-.9,.665,1.5],[-.2,.675,1.55],[.3,.66,1.46]],4,([,y,E])=>[[0,E-.07],[y*.97,E-.09],[y,E-.045],[y*.87,E+.008],[0,E+.03]]);b(sr([z,jt,...It(y=>at(new De(.18,.09,.1),y*.91,.99,.74,y*-.25))]),w,T).name="carBody",b(ht,F,T);let Lt=.815,Ot=1.36,oe=.37;b(sr([...[-1,1].flatMap(y=>[-Ot,Ot].map(E=>at(new Tn(.425,.425,.25,28),y*.802,.39,E,0,Math.PI/2))),...It(y=>at(new De(.06,.12,1.95),y*.885,.31,0)),...It(y=>at(new De(.02,.44,.012),y*.905,.64,.62)),...It(y=>at(new De(.02,.44,.012),y*.896,.64,-.3)),at(new De(1,.1,.06),0,.43,2.2),at(new De(1.15,.14,.06),0,.5,-2.23)]),J,T),b(sr([at(new De(1.1,.03,.05),0,.55,2.24),...It(y=>at(new De(.27,.055,.05),y*.665,.555,2.18,y*.69))]),ft,T),b(sr([at(new De(1.28,.045,.05),0,.77,-2.24),...It(y=>at(new De(.25,.045,.05),y*.735,.77,-2.185,y*-.65))]),ot,T);let Ye=[],Nt=at(new Tn(oe,oe,.25,28),0,0,0,0,Math.PI/2),Ie=at(new Tn(.285,.285,.264,24),0,0,0,0,Math.PI/2),en=sr([0,1,2,3,4].map(y=>{let E=new De(.272,.15,.1);return E.deleteAttribute("uv"),E.translate(0,.17,0),E.rotateX(y*Math.PI*.4)}));for(let[y,E]of[[-Lt,Ot],[Lt,Ot],[-Lt,-Ot],[Lt,-Ot]]){let D=new qe;D.position.set(y,oe,E),T.add(D),Ye.push(D),b(Nt,J,D),b(Ie,dt,D),b(en,J,D)}T.visible=!1;let Xt=(()=>{let y=document.createElement("canvas");y.width=y.height=64;let E=y.getContext("2d"),D=E.createRadialGradient(32,32,0,32,32,32);return D.addColorStop(0,"rgba(0,0,0,0.55)"),D.addColorStop(.5,"rgba(0,0,0,0.3)"),D.addColorStop(1,"rgba(0,0,0,0)"),E.fillStyle=D,E.fillRect(0,0,64,64),new Cr(y)})(),Ge=new Ni(new Hi(1,1).rotateX(-Math.PI/2),new ss({map:Xt,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),6);Ge.frustumCulled=!1,Ge.renderOrder=1,i.add(Ge);let ri=new Je,Xn=new P,Gs=new Ci;function Vs(){I.map(E=>[E.root,E.hips,E.H*.34,E.H*.3]).concat([[v.root,v.body,.55,.75]]).forEach(([E,D,Z,lt],Mt)=>{if(E.userData.hidden){Ge.setMatrixAt(Mt,u);return}D.getWorldPosition(Xn);let Pt=Math.max(0,Xn.y-E.position.y-.6),zt=1/(1+Pt*1.5);Gs.setFromEuler(new is(0,E.rotation.y,0)),ri.compose(new P(Xn.x,E.position.y+.012,Xn.z),Gs,new P(Z*zt,1,lt*zt)),Ge.setMatrixAt(Mt,ri)}),T.visible?(ri.compose(new P(T.position.x,T.position.y+.012,T.position.z),Gs.setFromEuler(new is(0,T.rotation.y,0)),new P(2.4,1,5.1)),Ge.setMatrixAt(5,ri)):Ge.setMatrixAt(5,u),Ge.instanceMatrix.needsUpdate=!0,Ge.material.opacity=Gr}let Nr=(()=>{let y=document.createElement("canvas");y.width=y.height=32;let E=y.getContext("2d"),D=E.createRadialGradient(16,16,0,16,16,16);return D.addColorStop(0,"rgba(255,255,255,0.9)"),D.addColorStop(1,"rgba(255,255,255,0)"),E.fillStyle=D,E.fillRect(0,0,32,32),new Cr(y)})();function Ur(y,E,D,Z){let lt=new On;lt.setAttribute("position",new $e(new Float32Array(y*3),3));let Mt=new Jr(lt,new Ar({size:E,map:Nr,transparent:!0,opacity:Z,depthWrite:!1,color:fn(D)}));return Mt.frustumCulled=!1,Mt.userData.n=y,Mt}let _s=Ur(24,.1,"#FFFFFF",.5);G.add(_s);let ki=Ur(28,.45,"#D9D6D0",.38);Dn.add(ki);let xi=null,Kn={};function No(y){xi=y;let E=y.terr,D=E.z1-E.z0;y.roadZ=-(y.Dm/2+12)-3.4,y.famC=new P(y.Wm/2-2.5,0,y.Dm/2+2.2),y.carP=new P(y.Wm/2+3.3,0,-(y.Dm/2)-3.6),y.carF=new P(-y.Wm/2-2.6,0,-y.Dm/2-6),Ws.clear(),Xs=null,W.position.set(E.x0+1.25,E.y,E.z0+.5),U.position.set(E.x0+.6,0,E.z1+2.6),bt.forEach((Z,lt)=>Z.position.set(U.position.x+.55+lt*.16,.07,U.position.z-.35+lt%2*.13)),tt.position.set(E.x0+.9,0,E.z1+.6),Me.forEach((Z,lt)=>Z.position.set(tt.position.x+1.55+lt*.2,.06,tt.position.z+.75+lt%2*.12)),ue.position.set(tt.position.x-1.45,0,tt.position.z+.75),ue.rotation.y=2.4,hn.position.set(E.x0+.9,E.y,E.z0+Math.min(.95,D/2-.2)),$n.position.set(hn.position.x+.75,E.y,hn.position.z+.1),Ct.position.set(E.x1-.6,E.y,E.z0+Math.min(1.75,D-.45)),Un.forEach((Z,lt)=>{Z.userData.home=new P(Ct.position.x-.18+lt*.12,Ct.position.y+.985,Ct.position.z+.02),Z.rotation.set(Math.PI/2,0,0)}),Kn.A=new P(E.x0-.6,0,E.z1+3),Kn.B=new P(E.x1+2.2,0,E.z1+3.6),Kn.dirAB=new P().subVectors(Kn.B,Kn.A).normalize(),Kn.Wt=new P().lerpVectors(Kn.A,Kn.B,.5).add(new P(0,0,-.6)),Kn.Dc=new P().lerpVectors(Kn.B,Kn.A,.42).add(new P(0,0,.9)),Kn.Ad=new P().copy(Kn.A).addScaledVector(Kn.dirAB,.86)}let Fr=new Ci,co=new is;function bs(y){y.root.rotation.set(0,y.root.rotation.y,0),y.hips.position.set(0,y.homeY,0),y.hips.rotation.set(0,0,0),y.torso.rotation.set(0,0,0),y.head.rotation.set(0,0,0),y.sh.forEach((E,D)=>E.rotation.set(.03,0,(D?1:-1)*.09)),y.el.forEach(E=>E.rotation.set(-.16,0,0)),y.hip.forEach(E=>E.rotation.set(0,0,0)),y.knee.forEach(E=>E.rotation.set(0,0,0)),y.ank.forEach(E=>E.rotation.set(0,0,0))}function di(y,E,D,Z,lt){y.root.position.set(E,lt||0,D),y.root.rotation.set(0,Z,0)}let fi=(y,E,D,Z)=>Math.atan2(D-y,Z-E),Hs=new Je,or=new Je,ho=new Ci,_i=new P,Is=new P,Yi=new P,f=new P,N=new P,K=new P,$=new P,j=new P;function Qt(y,E,D,Z,lt,Mt,Pt){y.parent.updateWorldMatrix(!0,!1),Hs.copy(y.parent.matrixWorld).invert(),_i.copy(lt).applyMatrix4(Hs);let zt=y.position;Is.subVectors(_i,zt);let gt=Is.length();gt<1e-6?Is.set(0,-1,0):Is.divideScalar(gt),gt=Math.min(Math.max(gt,Math.abs(D-Z)+.001),(D+Z)*.999);let _t=(D*D-Z*Z+gt*gt)/(2*gt),re=Math.sqrt(Math.max(0,D*D-_t*_t));Yi.copy(Mt).transformDirection(Hs),Yi.addScaledVector(Is,-Yi.dot(Is)),Yi.lengthSq()<1e-8&&Yi.set(0,0,Pt?1:-1),Yi.normalize(),f.copy(zt).addScaledVector(Is,_t).addScaledVector(Yi,re),_i.copy(zt).addScaledVector(Is,gt),N.subVectors(zt,f).normalize(),j.subVectors(_i,f),K.copy(j).addScaledVector(N,-j.dot(N)),K.lengthSq()<1e-8&&K.copy(Yi).negate(),K.normalize(),Pt&&K.negate(),$.crossVectors(N,K),or.makeBasis($,N,K),y.quaternion.setFromRotationMatrix(or),ho.copy(y.quaternion).invert(),j.normalize().applyQuaternion(ho),E.quaternion.setFromUnitVectors(py,j)}let Et=(y,E,D,Z,lt)=>lt.set(E,D,Z).applyAxisAngle($.set(0,1,0),y.root.rotation.y),St=(y,E,D,Z,lt)=>(y.torso.updateWorldMatrix(!0,!1),lt.set(E,D,Z).applyMatrix4(y.torso.matrixWorld)),Bt=(y,E,D,Z,lt)=>lt.set(E,D,Z).applyAxisAngle($.set(0,1,0),y.root.rotation.y).add(y.root.position),qt=new P,Be=new P;function be(y,E,D,Z){let lt=E?1:-1;Qt(y.sh[E],y.el[E],y.U,y.G,D,Z||Et(y,lt*.55,-.45,-.7,qt),!1)}function _e(y,E,D,Z){Qt(y.hip[E],y.knee[E],y.T,y.Sn,D,Z||Et(y,0,.15,1,Be),!0)}let je=new Ci,Hn=new Ci,Ln=new is;function wn(y,E,D){y.knee[E].getWorldQuaternion(je),je.invert(),Hn.setFromEuler(Ln.set(D||0,y.root.rotation.y,0,"YXZ")),y.ank[E].quaternion.copy(je).multiply(Hn)}let oi=new P;function se(y,E,D,Z,lt){y.hips.position.set(0,y.homeY+(E||0),D||0);for(let Mt=0;Mt<2;Mt++)Bt(y,(Mt?1:-1)*(y.H*.053+(Z||0)),(lt||0)+y.ankleH,0,oi),oi.y=y.root.position.y+y.ankleH,_e(y,Mt,oi),wn(y,Mt,0)}function Qn(y,E,D){return y.el[E].updateWorldMatrix(!0,!1),D.set(0,-y.G,0).applyMatrix4(y.el[E].matrixWorld)}let un=new P;function Si(y,E,D){y.torso.updateWorldMatrix(!0,!1),un.copy(E),y.torso.worldToLocal(un),un.sub(y.head.position);let Z=Math.max(-1.1,Math.min(1.1,Math.atan2(un.x,un.z))),lt=Math.max(-.6,Math.min(.75,-Math.atan2(un.y,Math.hypot(un.x,un.z)))),Mt=D==null?1:D;y.head.rotation.set(lt*Mt,Z*Mt,0)}function vi(y,E,D,Z){let lt=(Z?.62:.42)*D;for(let Pt=0;Pt<2;Pt++){let zt=E+(Pt?Math.PI:0);y.hip[Pt].rotation.set(-Math.sin(zt)*lt,0,0),y.knee[Pt].rotation.set((.12+(Z?1.25:.75)*Math.max(0,Math.cos(zt)))*D,0,0),y.ank[Pt].rotation.set(-.15*Math.max(0,-Math.sin(zt))*D,0,0),y.sh[Pt].rotation.set(Math.sin(zt)*lt*.9,0,(Pt?1:-1)*.1),y.el[Pt].rotation.set(-(Z?.95:.3)*D-.1-(Z?.25*Math.max(0,Math.sin(zt)):0),0,0)}let Mt=Math.cos(E*2);y.hips.position.y=y.homeY-y.legL*(Z?.015:.008)*D+(Mt*.5+.5)*y.H*(Z?.03:.012)*D,y.torso.rotation.x=(Z?.16:.04)*D,y.torso.rotation.y=Math.sin(E)*.08*D}function yi(y,E,D){y.torso.rotation.z=Math.sin(E*.9+D)*.015,y.head.rotation.y=Math.sin(E*.5+D*2)*.25,y.sh[0].rotation.z=-.09-Math.sin(E*1.1+D)*.015,y.sh[1].rotation.z=.09+Math.sin(E*1.1+D)*.015}function Ds(y,E,D,Z){y.hips.position.set(0,E+y.H*.055,0);for(let lt=0;lt<2;lt++)Bt(y,(lt?1:-1)*(y.H*.053+(Z||.03)),y.ankleH,D,oi),_e(y,lt,oi,Et(y,0,.6,1,Be)),wn(y,lt,0)}let ls=()=>{v.root.rotation.set(0,v.root.rotation.y,0),v.body.position.set(0,.36,0),v.body.rotation.set(0,0,0),v.head.rotation.set(0,0,0),v.jaw.rotation.set(0,0,0),v.legs.forEach(y=>{y.rotation.set(0,0,0),y.scale.set(1,1,1)}),v.tail.rotation.set(0,0,0),v.body.scale.set(1,1,1),v.head.position.set(0,.16,.36),v.eyes.forEach(y=>y.scl.y=.025)};function ln(y,E){let D=.75*E;v.legs[0].rotation.x=Math.sin(y)*D,v.legs[1].rotation.x=Math.sin(y+.4)*D,v.legs[2].rotation.x=-Math.sin(y)*D,v.legs[3].rotation.x=-Math.sin(y+.4)*D,v.body.rotation.x=Math.sin(y)*.08*E,v.body.position.y=.36+Math.abs(Math.sin(y))*.03*E;let Z=[Math.cos(y),Math.cos(y+.4),-Math.cos(y),-Math.cos(y+.4)];v.legs.forEach((lt,Mt)=>lt.scale.set(1,1-.32*E*Math.max(0,-Z[Mt]),1)),v.tail.rotation.x=.5+Math.sin(y*2)*.3}function Jn(){v.body.rotation.x=-.6,v.body.position.y=.3,v.body.position.z=.05,v.legs[0].rotation.x=.6,v.legs[1].rotation.x=.6,v.legs[2].rotation.x=-1,v.legs[3].rotation.x=-1,v.head.rotation.x=.5}function $i(y){let E=(y%9+9)%9,D=En(on(E,5,5.8)),Z=En(on(E,7,7.8)),lt=Math.PI*(D+Z),Mt=Math.sin(lt*.5)**2;v.body.rotation.z=lt,v.body.position.y=.15+.08*Mt;let Pt=E>5.8&&E<7?Math.sin((E-5.8)*9)*.35*Math.sin(Math.PI*on(E,5.8,7)):0,zt=[-1.45,-1.35,-1.4,-1.5];v.legs.forEach((_t,re)=>{_t.rotation.x=qi(zt[re],re<2?-.5:.6,Mt)+(re%2?Pt:-Pt),_t.rotation.z=re<2?0:(re===2?.3:-.3)*(1-Mt)}),v.head.position.set(.02,0+.06*Mt,.42),v.head.rotation.x=qi(.2,-.3,Mt),v.head.rotation.z=.25;let gt=Math.max(0,Math.sin(Math.PI*on(E,2.5,2.8)))*.4;v.head.rotation.y=gt*.15,v.eyes.forEach(_t=>_t.scl.y=.004),v.body.scale.set(1+Math.sin(y*1.6)*.025,1+Math.sin(y*1.6)*.035,1),v.tail.rotation.x=-1.6+Math.sin(y*.7)*.06+Math.max(0,Math.sin(Math.PI*on(E,3.6,4)))*.5}function Bn(y){v.body.rotation.x=-.5*y,v.legs[0].rotation.x=-1*y,v.legs[1].rotation.x=-1*y,v.legs[2].rotation.x=.8*y,v.legs[3].rotation.x=.8*y,v.head.rotation.x=-.25*y,v.tail.rotation.x=.2}let ai=4*.34*Math.sin(.75);function ws(y){if(y<=0)return;let E=[.6,.6,-1,-1];v.body.rotation.x=qi(v.body.rotation.x,-.6,y),v.body.position.y=qi(v.body.position.y,.3,y),v.body.position.z=qi(v.body.position.z,.05,y),v.legs.forEach((D,Z)=>D.rotation.x=qi(D.rotation.x,E[Z],y)),v.head.rotation.x=qi(v.head.rotation.x,.5,y)}let Or=y=>(v.head.updateWorldMatrix(!0,!1),y.set(0,-.055,.2).applyMatrix4(v.head.matrixWorld)),uo=y=>y.set(Math.sin(v.root.rotation.y),0,Math.cos(v.root.rotation.y)),Zi=(y,E,D,Z)=>{v.root.position.set(y,E,D),v.root.rotation.set(0,Z,0)},Vt=new P,cn=new P,Ee=new P,qn=new P,Ii=new P,Fe=new P,ti=new Ci,Br=new is,ji=new P(0,1,0);function uu(y,E,D,Z,lt,Mt){y.position.lerpVectors(E,D,.5),y.up.copy(Mt||ji),y.lookAt(D),y.scale.set(Z,lt,E.distanceTo(D))}function Ua(y){let E=xi.terr,D=W.position.x,Z=W.position.z;[[A.dad,-.42,0],[A.mom,.43,1]].forEach(([Kt,dn,An])=>{di(Kt,D+dn,Z-.04,An?-.1:.06,E.y),Ds(Kt,et,.5,.02),Kt.torso.rotation.x=-.14;let bi=En(Math.sin(y*.55+An*2.2)*3-2),ys=Kt.torsoL+Kt.neckL+Kt.headD/2;St(Kt,0,qi(Kt.torsoL*.7,ys-Kt.headD*.48,bi),qi(Kt.td/2+.13,Kt.td/2+Kt.headD*.42+.04,bi),Vt);let Ki=Y[An];Ki.position.copy(Vt),Kt.torso.getWorldQuaternion(ti),Ki.quaternion.copy(ti).multiply(ho.setFromEuler(Br.set(.14+bi*.55,0,0))),Ki.updateMatrixWorld(),be(Kt,0,cn.set(-.068,-.005,-.008).applyMatrix4(Ki.matrixWorld),Et(Kt,-.3,-1,-.2,qt)),be(Kt,1,Ee.set(.068,-.005,-.008).applyMatrix4(Ki.matrixWorld),Et(Kt,.3,-1,-.2,qt)),Kt.head.rotation.set(-.02-bi*.18,Math.sin(y*.3+An)*.25*(1-bi)+(An?-.12:.12),0),Kt.root.updateMatrixWorld(!0),Vt.setFromMatrixPosition(Kt.hip[0].matrixWorld).add(qn.setFromMatrixPosition(Kt.hip[1].matrixWorld)).multiplyScalar(.5),cn.setFromMatrixPosition(Kt.knee[0].matrixWorld).add(qn.setFromMatrixPosition(Kt.knee[1].matrixWorld)).multiplyScalar(.5),Ee.setFromMatrixPosition(Kt.ank[0].matrixWorld).add(qn.setFromMatrixPosition(Kt.ank[1].matrixWorld)).multiplyScalar(.5);let Vr=Et(Kt,0,0,1,Ii),Ls=Kt.H*.09;Vt.y+=Ls*.62,Vt.addScaledVector(Vr,.02),cn.y+=Ls*.62,cn.addScaledVector(Vr,Ls*.45),Ee.addScaledVector(Vr,Ls*.62),Ee.y=E.y+.14;let Gi=Et(Kt,1,0,0,Fe);ct(ut[An],[Vt,cn,Ee],Gi,Kt.H*.3,.16)});let lt=U.position,Mt=A.kid2,Pt=.75,zt=lt.x+Math.sin(Pt)*.68,gt=lt.z+Math.cos(Pt)*.68;di(Mt,zt,gt,fi(zt,gt,lt.x,lt.z)),se(Mt,-.015,0,.03),Mt.torso.rotation.x=.12;for(let Kt=0;Kt<2;Kt++){let dn=Math.max(0,Math.sin(y*5+Kt*Math.PI)),An=fi(lt.x,lt.z,zt,gt)+(Kt?.3:-.3),bi=.6+(Kt?.04:-.02),ys=Math.sqrt(.42*.42-(bi-.42)*(bi-.42))+.035+dn*.07;be(Mt,Kt,Vt.set(lt.x+Math.sin(An)*ys,bi+dn*.02,lt.z+Math.cos(An)*ys),Et(Mt,(Kt?1:-1)*.5,-1,-.3,qt))}Si(Mt,Vt.set(lt.x,.8,lt.z));let _t=A.kid1,re=lt.x+2.1,me=lt.z+.6,Ae=lt.x+4.3,Ce=lt.z+1.7,Mn=4,pn=.36,ze=.66,Re=Kt=>{di(_t,re,me,fi(re,me,Ae,Ce));let dn=Math.sin(Math.PI*on(Kt,.78,.98));se(_t,-_t.legL*.32*dn,-.12*dn,.03),_t.torso.rotation.x=.85*dn;let An=En(on(Kt,0,.3))*(1-En(on(Kt,.3,.38))),bi=En(on(Kt,.3,.38)),ys=En(on(Kt,.38,.6));_t.torso.rotation.y=-.35*An+.3*bi*(1-ys);let Ki=_t.torsoL;dn>.01?(Bt(_t,-.14,.09,.32,Vt),cn.copy(Vt),St(_t,-.16,_t.torsoL*.35,.12,Ee),Vt.lerpVectors(Ee,cn,En(dn*1.3))):(St(_t,-.17,Ki*.38,.12,cn),St(_t,-.2,Ki*1.12,-.16,Ee),St(_t,-.14,Ki*.95,.38,qn),St(_t,-.1,Ki*.45,.3,Ii),Kt<.3?Vt.lerpVectors(cn,Ee,An):Kt<.38?Vt.lerpVectors(Ee,qn,bi):Kt<.6?Vt.lerpVectors(qn,Ii,En(on(Kt,.38,.5))).lerp(cn,En(on(Kt,.5,.6))):Vt.copy(cn)),be(_t,0,Vt,Et(_t,-.8,-.5,-.3,qt)),St(_t,.16,Ki*.42+.1*An,.14+.15*An,Fe),be(_t,1,Fe,Et(_t,.8,-.5,-.3,qt)),Si(_t,Fe.set(Ae,.6,Ce),1-dn*.5)},gn=Kt=>{let dn=Math.sin(Math.PI*on(Kt,ze-.14,ze+.14));Zi(Ae,dn*.5,Ce,fi(Ae,Ce,re,me)),dn>0?Bn(dn):(Jn(),v.tail.rotation.x=.6+Math.sin(y*7)*.35),v.jaw.rotation.x=.35*Math.sin(Math.PI*on(Kt,ze-.08,ze+.06))},mn=(y/Mn%1+1)%1,xn=y-mn*Mn;Re(pn),Qn(_t,0,Vt);let rn=Vt.clone();gn(ze),Or(cn);let ei=cn.clone();if(Re(mn),gn(mn),rt.visible=!0,rt.scale.setScalar(1),mn>=.9||mn<pn)Qn(_t,0,rt.position),mn>=.9&&rt.scale.setScalar(En(on(mn,.9,.95)));else if(mn<ze){let Kt=on(mn,pn,ze);rt.position.lerpVectors(rn,ei,Kt),rt.position.y+=Math.sin(Kt*Math.PI)*.55}else mn<.8?(Or(rt.position),rt.scale.setScalar(1-En(on(mn,.72,.8)))):rt.visible=!1;let Mi=_s.geometry.attributes.position.array,li=_s.userData.n;for(let Kt=0;Kt<li;Kt++){let dn=Y[Kt%2].position,An=(y*.45+Kt/li)%1;Mi[Kt*3]=dn.x+Math.sin(y*2+Kt)*.04*An,Mi[Kt*3+1]=dn.y+.07+An*.38,Mi[Kt*3+2]=dn.z+Math.cos(y*1.7+Kt)*.03*An}_s.geometry.attributes.position.needsUpdate=!0}function du(y){let E=xi.terr;Zi(E.x1-1,E.y,E.z0+1.45,1.9),$i(y);let D=tt.position,Z=D.z+.38,lt=(rn,ei)=>{let Mi=Z+.1+rn.T*.35;di(rn,ei,Mi+rn.T*.34,Math.PI);let li=rn.H*.035;rn.hips.position.set(0,li+rn.T*.92,0);for(let Kt=0;Kt<2;Kt++)Bt(rn,(Kt?1:-1)*rn.H*.06,0,-(rn.Sn*.97-rn.T*.36),Vt),Vt.y=li+.015,_e(rn,Kt,Vt,Et(rn,0,-.35,1,Be)),wn(rn,Kt,Math.PI*.92);rn.torso.rotation.x=.7},Mt=A.dad,Pt=A.mom;lt(Mt,D.x+.42);let zt=y*.8%1,gt=Math.sin(zt*Math.PI*2);Vt.set(D.x+.32+gt*.03,.2+Math.max(0,gt)*.07,D.z+.06-gt*.06),cn.set(0,.09+Math.max(0,-gt)*.04,.13).add(Vt),Xe.position.copy(cn),Xe.up.set(0,0,-1),Xe.lookAt(Vt),Xe.rotateX(-Math.PI/2),Xe.updateMatrixWorld(),be(Mt,0,Ee.set(0,.015,0).applyMatrix4(Xe.matrixWorld)),be(Mt,1,qn.set(D.x+.75,.2,Z-.02),Et(Mt,.9,-.3,-.3,qt)),Si(Mt,Vt),lt(Pt,D.x+.98-.2);let _t=(y*.35+.3)%1,re=En(on(_t,.1,.45))*(1-En(on(_t,.85,1)));Ii.set(D.x+.75,qi(.42,.17,re),qi(Z+.02,D.z+.08,re)),Oe.position.copy(Ii),be(Pt,0,Vt.copy(Ii).add(cn.set(.075,.03,.01)),Et(Pt,-.9,-.4,-.3,qt)),be(Pt,1,Vt.copy(Ii).add(cn.set(-.075,.03,.01)),Et(Pt,.9,-.4,-.3,qt)),Si(Pt,Ii);let me=E.x1+2,Ae=E.z1+3.2,Ce=1.6,Mn=.72,pn=y*Mn,ze=y*Mn-.6,Re=A.kid1,gn=A.kid2;di(Re,me+Math.cos(pn)*Ce,Ae+Math.sin(pn)*Ce,Math.atan2(-Math.sin(pn),Math.cos(pn))),vi(Re,pn*Ce/(4*Re.legL*Math.sin(.62*.9))*2*Math.PI,.9,!0),di(gn,me+Math.cos(ze)*(Ce+.6),Ae+Math.sin(ze)*(Ce+.6),Math.atan2(-Math.sin(ze),Math.cos(ze))),vi(gn,ze*(Ce+.6)/(4*gn.legL*Math.sin(.62))*2*Math.PI+1,1,!0),tn.position.set(me+2.2+Math.sin(y*.7)*.6,5.2+Math.sin(y*1.1)*.35,Ae-2.2+Math.cos(y*.6)*.4),tn.rotation.set(-.35+Math.sin(y*1.3)*.1,-.5,Math.sin(y*.9)*.22),tn.updateMatrixWorld(),cn.set(0,-.12,.02).applyMatrix4(tn.matrixWorld),Re.root.updateMatrixWorld(!0),Vt.setFromMatrixPosition(Re.sh[1].matrixWorld),Ee.subVectors(cn,Vt).normalize(),qn.copy(Vt).addScaledVector(Ee,Re.U+Re.G*.92),be(Re,1,qn,Et(Re,.6,-.8,.1,qt)),Si(Re,cn,.8),Si(gn,tn.position,.6),Qn(Re,1,Vt);let mn=Rn.geometry.attributes.position.array,xn=Vt.distanceTo(cn);for(let rn=0;rn<xe;rn++){let ei=rn/(xe-1);mn[rn*3]=qi(Vt.x,cn.x,ei),mn[rn*3+1]=qi(Vt.y,cn.y,ei)-Math.sin(ei*Math.PI)*xn*.05,mn[rn*3+2]=qi(Vt.z,cn.z,ei)}Rn.geometry.attributes.position.needsUpdate=!0,Ee.set(0,-.75,0).applyMatrix4(tn.matrixWorld),sn.forEach((rn,ei)=>{let Mi=rn.geometry,li=Mi.userData.base,Kt=Mi.attributes.position.array;for(let dn=0;dn<Kt.length;dn+=3){let An=-li[dn+1]/1.8;Kt[dn]=li[dn]+Math.sin(y*6+An*6+ei)*.18*An,Kt[dn+2]=Math.cos(y*5+An*5+ei)*.12*An}Mi.attributes.position.needsUpdate=!0,rn.position.copy(Ee).add(Ii.set(ei?.03:-.03,0,0)),rn.rotation.set(0,-.6,.35+Math.sin(y*1.5+ei)*.12)})}function Uo(y){let E=xi.terr,D=A.mom,Z=hn.position;di(D,Z.x,Z.z-.1,0,E.y),D.hips.position.set(0,Yn+D.H*.05,0),D.torso.rotation.x=-(Math.PI/2-Gn)-.06;for(let ze=0;ze<2;ze++){let Re=ze?1:-1,gn=ze===1;Bt(D,Re*D.H*.06,0,gn?.5:.72,Vt),Vt.y=E.y+Yn+(gn?D.ankleH:D.ankleH*1.6),_e(D,ze,Vt,Et(D,Re*.15,1,.3,Be)),wn(D,ze,gn?0:-.9)}let lt=D.torsoL+D.neckL+D.headD/2,Mt=Math.sin(y*1.2)*.004;St(D,.02,D.torsoL*.82+Mt,D.td/2+.26,Vt),St(D,0,lt+D.headD*.06,D.headD*.43,cn),Gt.position.copy(Vt),Ee.subVectors(cn,Vt).normalize(),D.torso.updateWorldMatrix(!0,!1),qn.set(0,1,0).transformDirection(D.torso.matrixWorld),qn.addScaledVector(Ee,-qn.dot(Ee)).normalize(),Ii.crossVectors(qn,Ee),or.makeBasis(Ii,qn,Ee),Gt.quaternion.setFromRotationMatrix(or),Gt.updateMatrixWorld();let Pt=y/6%1,zt=En(on(Pt,.82,.97));if(yn.visible=zt>0&&zt<1,yn.rotation.set(0,-an-zt*(Math.PI-2*an),0),yn.position.set(0,0,.012+Math.sin(zt*Math.PI)*.01),be(D,0,Vt.set(X*.88,-Zn*.32,-.03).applyMatrix4(Gt.matrixWorld),Et(D,-.35,-1,-.15,qt)),be(D,1,Vt.set(-X*.88,-Zn*.32,-.03).applyMatrix4(Gt.matrixWorld),Et(D,.35,-1,-.15,qt)),zt>0&&zt<1){let ze=Math.sin(Math.PI*on(zt,0,.7));Vt.set(X*.88,-Zn*.32,-.03).applyMatrix4(Gt.matrixWorld),cn.set(X-.03,Zn*.18,.03).applyMatrix4(yn.matrixWorld),be(D,0,Fe.lerpVectors(Vt,cn,ze),Et(D,-.35,-1,-.15,qt))}Si(D,Gt.position),D.head.updateWorldMatrix(!0,!1),jn.position.set(0,D.headD*.06,D.headD*.5).applyMatrix4(D.head.matrixWorld),D.head.getWorldQuaternion(jn.quaternion);let gt=A.dad,_t=Ct.position;di(gt,_t.x-.05,_t.z-.6,0,E.y),se(gt,-.01,0,.04),gt.torso.rotation.x=.16;let re=y/2.2%1,me=(Math.floor(y/2.2)%4+4)%4,Ae=Math.sin(Math.PI*on(re,.25,.75));Un.forEach((ze,Re)=>{ze.position.copy(ze.userData.home),ze.rotation.set(Math.PI/2,0,Re===me?Math.PI*En(on(re,.3,.7))*0:0)});let Ce=Un[me];Vt.copy(Ce.userData.home),Vt.y+=Ae*.09,Ce.position.copy(Vt),Ce.rotation.set(Math.PI/2+Math.PI*En(on(re,.3,.7)),0,0),cn.copy(Vt).add(Ee.set(.04,.15,-.28)),Se.position.copy(cn),Se.up.set(0,1,0),Se.lookAt(Vt),be(gt,0,cn,Et(gt,-.8,-.6,-.2,qt)),St(gt,.2,gt.torsoL*.12,.05,qn),be(gt,1,qn,Et(gt,1,-.1,-.4,qt)),Si(gt,Vt);let Mn=ki.geometry.attributes.position.array,pn=ki.userData.n;for(let ze=0;ze<pn;ze++){let Re=(y*.3+ze/pn)%1;Mn[ze*3]=_t.x+Math.sin(y+ze*1.3)*.1+Re*.6,Mn[ze*3+1]=_t.y+1+Re*2.4,Mn[ze*3+2]=_t.z+Math.cos(y*.8+ze)*.1+Re*.2}ki.geometry.attributes.position.needsUpdate=!0,fo(y)}let we={CYC:9,R1:.6,C1:2,R2:3.2,C2:4.45,RUN:4.85,GIVE:6.7,TAKE:7.3,BACK:7.6},ar=(y,E)=>Et(y,0,0,.1,E);function Fo(y,E,D,Z){let lt=y.torsoL,Mt=En(on(E,D-.6,D-.12)),Pt=En(on(E,D-.12,D)),zt=En(on(E,D,D+.35)),gt=En(on(E,D+.35,D+.9));return St(y,-.08,lt*.55,.26,Ee),St(y,.16,lt*.62,.2,qn),St(y,-.26,lt*.7,.38,Ii),St(y,-.34,lt*.72,.18,Fe),Z.copy(Ee).lerp(qn,Mt).lerp(Ii,Pt).lerp(Fe,zt).lerp(Ee,gt),y.torso.rotation.y+=.45*Mt-.75*Pt*(1-gt),Z}let Ti=new P,Ei=new P,lr=new P;function cs(y,E){let D=A.kid1,Z=A.kid2,lt=Kn.A,Mt=Kn.B;di(D,lt.x,lt.z,fi(lt.x,lt.z,Mt.x,Mt.z));let Pt=Math.sin(Math.PI*on(y,we.GIVE-.3,we.TAKE+.6));se(D,-D.legL*.3*Pt,-.1*Pt,.04),D.torso.rotation.x=.7*Pt,Pt>.01?(Or(Ti),uo(Ei),Ti.addScaledVector(Ei,.1),ar(D,Ei),lr.copy(Ti).sub(Ei),St(D,-.1,D.torsoL*.5,.25,Ei),lr.lerpVectors(Ei,lr,En(Pt*1.4)),be(D,0,lr)):be(D,0,Fo(D,y<we.CYC/2?y:y-we.CYC,we.R1,Ti)),St(D,.2,D.torsoL*.08,.07,Ei),be(D,1,Ei,Et(D,.5,-.2,-1,qt)),di(Z,Mt.x,Mt.z,fi(Mt.x,Mt.z,lt.x,lt.z)),se(Z,-.006,0,.03);let zt=En(on(y,we.C1-.6,we.C1-.1))*(1-En(on(y,we.C1+.2,we.C1+.7)));y<we.C1+.7&&zt>.001?(St(Z,-.08,Z.torsoL*.55,.26,Ti),St(Z,-.12,Z.torsoL*.85,.36,Ei),be(Z,0,lr.lerpVectors(Ti,Ei,zt)),St(Z,.12,Z.torsoL*.8,.34,Ei),St(Z,.14,Z.torsoL*.4,.1,Ti),be(Z,1,lr.lerpVectors(Ti,Ei,zt))):(be(Z,0,Fo(Z,y,we.R2,Ti)),St(Z,.19,Z.torsoL*.1,.08,Ei),be(Z,1,Ei,Et(Z,.5,-.2,-1,qt)));let gt=Kn.Wt,_t=Kn.Dc,re=Kn.Ad,me=E;if(me<we.R2){let Ae=En(me/.8);Zi(gt.x,0,gt.z,nu(fi(re.x,re.z,gt.x,gt.z),fi(gt.x,gt.z,Mt.x,Mt.z),Ae)),Jn(),v.tail.rotation.x=.6+Math.sin(zr*6)*.35}else if(me<we.RUN){let Ae=En(on(me,we.R2,we.C2-.25));Ti.lerpVectors(gt,_t,Ae);let Ce=Math.sin(Math.PI*on(me,we.C2-.35,we.C2+.35)),Mn=nu(fi(gt.x,gt.z,Mt.x,Mt.z),fi(gt.x,gt.z,_t.x,_t.z),En(on(me,we.R2,we.R2+.35)));Zi(Ti.x,Ce*.45,Ti.z,nu(Mn,fi(_t.x,_t.z,Mt.x,Mt.z),En(on(me,we.C2-.6,we.C2-.3)))),Ce>0?Bn(Ce):(ln(Ae*gt.distanceTo(_t)/ai*2*Math.PI,1),ws(1-En(on(me,we.R2,we.R2+.35)))),v.jaw.rotation.x=.35*Math.sin(Math.PI*on(me,we.C2-.3,we.C2+.05))}else if(me<we.GIVE){let Ae=En(on(me,we.RUN,we.GIVE));Ti.lerpVectors(_t,re,Ae),Zi(Ti.x,0,Ti.z,nu(fi(_t.x,_t.z,re.x,re.z),fi(re.x,re.z,lt.x,lt.z),En(on(Ae,.8,1)))),ln(Ae*_t.distanceTo(re)/ai*2*Math.PI,1-En(on(Ae,.85,1))),v.jaw.rotation.x=.12}else if(Zi(re.x,0,re.z,fi(re.x,re.z,lt.x,lt.z)),v.body.position.y=.34,v.head.rotation.x=-.1,v.jaw.rotation.x=me<we.TAKE?.12:.3,v.tail.rotation.x=.6+Math.sin(zr*8)*.4,me>we.BACK){let Ae=En(on(me,we.BACK,we.CYC-.35)),Ce=En(on(me,we.CYC-.45,we.CYC));Ti.lerpVectors(re,gt,Ae),ls(),Zi(Ti.x,0,Ti.z,fi(re.x,re.z,gt.x,gt.z)),Ce>0?(Jn(),v.body.rotation.x*=Ce,v.body.position.y=qi(.36,.3,Ce),v.body.position.z=.05*Ce,v.legs.forEach(Mn=>Mn.rotation.x*=Ce),v.head.rotation.x*=Ce):ln(Ae*re.distanceTo(gt)/ai*2*Math.PI,1-En(on(me,we.CYC-.7,we.CYC-.35))*.5),v.jaw.rotation.x=0,v.tail.rotation.x=.6+Math.sin(zr*6)*.35}}let zr=0;function fo(y){zr=y;let E=we.CYC,D=(y%E+E)%E,Z=new P,lt=new P,Mt=A.kid1,Pt=A.kid2,zt=(me,Ae)=>Qn(me,0,Ae).add(ar(me,Vt)),gt=me=>(Or(me),me.add(uo(Vt).multiplyScalar(.1))),_t=(me,Ae,Ce,Mn,pn)=>{le.position.lerpVectors(me,Ae,Ce),le.position.y+=Math.sin(Ce*Math.PI)*Mn,cn.subVectors(Ae,me),cn.set(-cn.z,0,cn.x).normalize(),le.position.addScaledVector(cn,Math.sin(Ce*Math.PI)*pn)};D<we.R1||D>=we.TAKE?(cs(D,D),zt(Mt,le.position)):D<we.C1?(cs(we.R1,we.R1),zt(Mt,Z),cs(we.C1,we.C1),zt(Pt,lt),cs(D,D),_t(Z,lt,1-Math.pow(1-on(D,we.R1,we.C1),1.25),.7,.5)):D<we.R2?(cs(D,D),zt(Pt,le.position)):D<we.C2?(cs(we.R2,we.R2),zt(Pt,Z),cs(we.C2,we.C2),gt(lt),cs(D,D),_t(Z,lt,1-Math.pow(1-on(D,we.R2,we.C2),1.25),.8,-.4)):(cs(D,D),gt(le.position));let re=D>=we.R1&&D<we.C1||D>=we.R2&&D<we.C2;le.rotation.set(re?.12*Math.sin(y*3):0,re?y*18:0,re?.1:0),Si(Mt,le.position,D>=we.R1+.1&&D<we.GIVE-.4?.8:1),Si(Pt,le.position,.9)}let Zl=14,Oo=null,Ws=new Map,Xs=null;function Ne(y,E,D,Z,lt,Mt){let Pt=y.x.toFixed(2)+y.z.toFixed(2)+E.x.toFixed(2)+E.z.toFixed(2)+D,zt=Ws.get(Pt);if(!zt){let gt=xi.Wm/2+2+D*.3,_t=xi.Dm/2+2.3+D*.3;zt=new va([y.clone(),new P((y.x+gt)/2,0,_t),new P(gt-.3,0,_t-.15),new P(gt,0,xi.Dm/2+.9),new P(gt,0,-xi.Dm/2-.8),E.clone()],!1,"centripetal"),zt.arcLengthDivisions=80,zt.userData={len:zt.getLength()},Ws.set(Pt,zt)}return Z>0?(zt.getPointAt(Math.min(1,Z),lt),Mt&&zt.getTangentAt(Math.min(1,Z),Mt)):(lt.copy(y),Mt&&zt.getTangentAt(0,Mt)),lt.y=0,zt.userData.len}let Qi=new P,Bo={dad:.15,mom:.75,kid1:.45,kid2:1.05},kr=(y,E,D)=>D.set(y,0,E).applyAxisAngle($.set(0,1,0),T.rotation.y).add(T.position),Kl=()=>[[A.dad,-.27,-.2,.95,.35,0,2.4],[A.mom,.27,-.24,.95,-.5,.15,2.35],[A.kid1,-.28,.22,.95,-.62,.3,2.6],[A.kid2,.2,.2,.95,-.45,.4,2.55]];function po(y,E){let D=xi.famC,Z=.28,lt=Math.cos(Z),Mt=Math.sin(Z),Pt=(Re,gn,mn)=>mn.set(D.x+Re*lt+gn*Mt,0,D.z-Re*Mt+gn*lt);T.visible=!0,T.position.copy(xi.carP),T.rotation.set(0,Math.PI,0),Ye.forEach(Re=>Re.rotation.set(0,0,0));let zt=E.famGo,gt=zt*Zl,_t=Kl(),re=0,me=new P,Ae=new P;_t.forEach(([Re,gn,mn,xn,rn,ei,Mi])=>{Pt(gn,mn,me),kr(xn+.55,rn,Ae);let li=ei+Ne(me,Ae,Bo[Re.name],0,Fe)/Mi;re=Math.max(re,li),Re.root.userData.hidden=zt>0&&gt>li+.25});let Ce=Pt(.72,.36,new P),Mn=kr(1.4,-.55,new P),pn=.3+Ne(Ce,Mn,1.3,0,Fe)/3;re=Math.max(re,pn+.4);let ze=re+.9;if(Oo=ze,zt<=0){_t.forEach(([Re,gn,mn],xn)=>{Pt(gn,mn,Fe),di(Re,Fe.x,Fe.z,Z+(xn===0?.12:xn===1?-.12:0)),yi(Re,y,xn),Re.head.rotation.y*=.4}),Zi(Ce.x,0,Ce.z,Z-.35),Jn(),v.tail.rotation.x=.6+Math.sin(y*6)*.35,v.head.rotation.y=Math.sin(y*.7)*.3,v.root.userData.hidden=!1,Fa(y);return}_t.forEach(([Re,gn,mn,xn,rn,ei,Mi],li)=>{Pt(gn,mn,me),kr(xn+.55,rn,Ae);let Kt=Ne(me,Ae,Bo[Re.name],0,Fe),dn=Math.max(0,Math.min(Kt,(gt-ei)*Mi));if(Ne(me,Ae,Bo[Re.name],Kt>0?dn/Kt:1,Fe,Qi),gt<ei){di(Re,Fe.x,Fe.z,Z),yi(Re,y,li);return}if(dn>=Kt){di(Re,Fe.x,Fe.z,fi(Fe.x,Fe.z,T.position.x,T.position.z));let An=iu((gt-ei-Kt/Mi)/.25);se(Re,-Re.legL*.35*An,-.08*An,.03),Re.torso.rotation.x=.5*An;return}di(Re,Fe.x,Fe.z,Math.atan2(Qi.x,Qi.z)),vi(Re,dn/(4*Re.legL*Math.sin(Mi>2?.62:.42))*2*Math.PI,1,Mi>2)});{let Re=Ne(Ce,Mn,1.3,0,Fe),gn=Math.max(0,Math.min(Re,(gt-.3)*3));if(Ne(Ce,Mn,1.3,gn/Re,Fe,Qi),gn<Re)Zi(Fe.x,0,Fe.z,Math.atan2(Qi.x,Qi.z)),ln(y*12,1);else{let mn=iu((gt-pn)/.4);kr(1.4-.9*mn,-.55,Fe),Zi(Fe.x,Math.sin(mn*Math.PI)*.45+mn*.2,Fe.z,T.rotation.y-Math.PI/2),Bn(Math.sin(mn*Math.PI))}v.root.userData.hidden=gt>pn+.4}if(gt>ze){let Re=gt-ze,gn=1.5*Math.min(Re,3.7)**2+Math.max(0,Re-3.7)*11.1;if(!Xs){let xn=xi.carP,rn=xi.roadZ+1.05;Xs=new va([xn.clone(),new P(xn.x,0,rn+4.5),new P(xn.x-1.2,0,rn+1.6),new P(xn.x-4.5,0,rn),new P(xn.x-90,0,rn)],!1,"centripetal"),Xs.arcLengthDivisions=120,Xs.userData={len:Xs.getLength()}}let mn=Math.min(1,gn/Xs.userData.len);Xs.getPointAt(mn,T.position),Xs.getTangentAt(mn,Qi),T.rotation.set(0,Math.atan2(Qi.x,Qi.z),0),Ye.forEach(xn=>xn.rotation.x=gn/oe),T.visible=gn<75}}function Fa(y){let E=A.dad,D=A.mom,Z=A.kid1,lt=A.kid2;i.updateMatrixWorld(!0);let Mt=Math.sin(y*1.1)*.004;be(E,1,St(D,.07,D.torsoL*.86+Mt,-.08,Vt),Et(E,.3,-.6,-1,qt)),be(E,0,St(Z,-.05,Z.torsoL*.93,0,Vt),Et(E,-.8,-.5,-.3,qt)),be(D,0,St(E,.06,E.torsoL*.35,-.1,Vt),Et(D,-.2,-.6,-1,qt)),be(D,1,St(lt,.06,lt.torsoL*.93,0,Vt),Et(D,.8,-.5,-.3,qt)),Z.root.updateMatrixWorld(!0),lt.root.updateMatrixWorld(!0),Vt.setFromMatrixPosition(Z.sh[1].matrixWorld),cn.setFromMatrixPosition(lt.sh[0].matrixWorld),Ee.lerpVectors(Vt,cn,.5),Ee.y=Math.min(Vt.y-Z.U-Z.F*.6,cn.y-lt.U-lt.F*.5),Ee.addScaledVector(Et(Z,0,0,1,qn),.06),be(Z,1,Ii.copy(Ee).add(qn.set(-.025,0,0)),Et(Z,.6,-.6,-.4,qt)),be(lt,0,Ii.copy(Ee).add(qn.set(.025,0,0)),Et(lt,-.6,-.6,-.4,qt))}let Gr=1;function vs(y,E){if(!xi)return;let D=E.life,Z=E.fam>.001&&E.famGo<.999,lt=D>.001?"life":Z?"fam":null,Mt=!!E.car&&lt!=="fam";if(i.visible=!!lt||Mt,T.visible=Mt&&!E.carOff,T.visible&&(T.position.copy(xi.carF),T.rotation.set(0,Math.PI,0),Ye.forEach(zt=>zt.rotation.set(0,0,0))),I.concat([v]).forEach(zt=>zt.root.userData.hidden=!lt||!!(E.peopleOff&&lt==="life")),Object.entries(L).forEach(([zt,gt])=>gt.visible=lt==="life"&&E.scene===zt&&!E.peopleOff),!lt&&!Mt)return!1;if(!lt)return i.updateMatrixWorld(!0),[[l.cap,o],[l.sph,a],[l.cyl,c]].forEach(([zt,gt])=>{zt.forEach(_t=>gt.setMatrixAt(_t.idx,u)),gt.instanceMatrix.needsUpdate=!0}),Vs(),!0;R.forEach(zt=>{let gt=E.scene==="winter"&&lt==="life"?zt.hat:zt.base;zt.p.color.equals(gt)||(zt.p.color.copy(gt),a.setColorAt(zt.p.idx,gt),a.instanceColor.needsUpdate=!0)}),I.forEach(bs),ls(),Gr=lt==="life"?En(D/.5):1,lt==="fam"?po(y,E):E.scene==="winter"?Ua(y):E.scene==="spring"?du(y):E.scene==="summer"&&Uo(y),i.updateMatrixWorld(!0);let Pt=(zt,gt)=>{for(let _t of zt){if(_t.owner&&_t.owner.userData.hidden){gt.setMatrixAt(_t.idx,u);continue}h.compose(_t.off,_t.rot?d.setFromEuler(_t.rot):d.identity(),_t.scl),m.multiplyMatrices(_t.node.matrixWorld,h),gt.setMatrixAt(_t.idx,m)}gt.instanceMatrix.needsUpdate=!0};return Pt(l.cap,o),Pt(l.sph,a),Pt(l.cyl,c),Vs(),r.transparent=Gr<.999,r.opacity=Gr,!0}return{group:i,layout:No,update:vs,setShadows(y){o.castShadow=a.castShadow=c.castShadow=y},heights(){i.updateMatrixWorld(!0);let y={};return I.forEach(E=>{E.head.updateWorldMatrix(!0,!1);let D=Vt.set(0,E.headD*.52,0).applyMatrix4(E.head.matrixWorld).y;y[E.name]=+(D-E.root.position.y).toFixed(3)}),v.body.updateWorldMatrix(!0,!1),y.dog=+(Vt.set(0,.125,0).applyMatrix4(v.body.matrixWorld).y-v.root.position.y).toFixed(3),y},points(){i.updateMatrixWorld(!0);let y={},E=D=>{let Z=new P;return D.getWorldPosition(Z),[+Z.x.toFixed(3),+Z.y.toFixed(3),+Z.z.toFixed(3)]};return I.forEach(D=>{y[D.name]={root:E(D.root),head:E(D.head),torso:E(D.torso),yaw:D.root.rotation.y}}),I.forEach(D=>{y[D.name].feet=D.ank.map(E),y[D.name].hidden=!!D.root.userData.hidden}),y.dog={root:E(v.root),head:E(v.head),yaw:v.root.rotation.y,feet:v.legs.map(D=>{let Z=new P(0,-.34,.02);return D.localToWorld(Z),[+Z.x.toFixed(3),+Z.y.toFixed(3),+Z.z.toFixed(3)]})},y.frisbee=E(le),y.snowball=E(rt),y.kite=E(tn),y.book=E(Gt),y.grill=E(Ct),y.lounger=E(hn),y.sofa=E(W),y.snowman=E(U),y.bed=E(tt),y},famGoneAt(){return Oo==null?.6:Math.min(1,(Oo+3)/Zl)},info(){return{visible:i.visible,car:T.visible&&i.visible,people:i.visible&&!A.dad.root.userData.hidden,opacity:Gr,scenes:Object.fromEntries(Object.entries(L).map(([y,E])=>[y,E.visible]))}}}}var my=`
float h3d_hash(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float h3d_noise(vec3 x){ vec3 i = floor(x); vec3 f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(h3d_hash(i), h3d_hash(i + vec3(1,0,0)), f.x), mix(h3d_hash(i + vec3(0,1,0)), h3d_hash(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(h3d_hash(i + vec3(0,0,1)), h3d_hash(i + vec3(1,0,1)), f.x), mix(h3d_hash(i + vec3(0,1,1)), h3d_hash(i + vec3(1,1,1)), f.x), f.y), f.z); }
`;function su(i){i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vH3dW;
varying vec2 vH3dUv;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vec4 h3dW = vec4(transformed, 1.0);
      #ifdef USE_INSTANCING
        h3dW = instanceMatrix * h3dW;
      #endif
      vH3dW = (modelMatrix * h3dW).xyz;
      vH3dUv = uv;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vH3dW;
varying vec2 vH3dUv;
`+my)}function n0(i){i.onBeforeCompile=t=>{su(t),t.fragmentShader=t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec2 e = min(vH3dUv, 1.0 - vH3dUv);
      float seam = smoothstep(0.012, 0.045, min(e.x, e.y));
      float pores = h3d_noise(vH3dW * 55.0);
      float big = h3d_noise(vH3dW * 2.3);
      diffuseColor.rgb *= (0.93 + 0.07 * big) * (0.95 + 0.06 * pores);
      diffuseColor.rgb = mix(diffuseColor.rgb * vec3(0.80, 0.80, 0.81), diffuseColor.rgb, seam);`)},i.customProgramCacheKey=()=>"h3d-block"}function i0(i){i.onBeforeCompile=t=>{su(t),t.fragmentShader=t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float n1 = h3d_noise(vH3dW * 70.0), n2 = h3d_noise(vH3dW * 1.7);
      diffuseColor.rgb *= 0.965 + 0.045 * n1 + 0.03 * (n2 - 0.5);`)},i.customProgramCacheKey=()=>"h3d-plaster"}function s0(i){i.onBeforeCompile=t=>{su(t),t.fragmentShader=t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float g1 = h3d_noise(vH3dW * 0.11), g2 = h3d_noise(vH3dW * 0.9), g3 = h3d_noise(vH3dW * 7.0);
      diffuseColor.rgb *= 0.86 + 0.16 * g1 + 0.07 * g2 + 0.06 * g3;
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.06, 1.0, 0.86), smoothstep(0.55, 0.8, g1) * 0.5);`)},i.customProgramCacheKey=()=>"h3d-ground"}function r0(i){i.onBeforeCompile=t=>{su(t),t.fragmentShader=t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      diffuseColor.rgb *= 0.94 + 0.08 * h3d_noise(vec3(vH3dW.x * 9.0, vH3dW.y * 0.5, vH3dW.z * 0.5));`)},i.customProgramCacheKey=()=>"h3d-metal"}function o0(i,t){i.onBeforeCompile=e=>{Object.assign(e.uniforms,t),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
        uniform float uTime; uniform float uWind; uniform vec4 uZone; uniform float uZoneK; uniform vec4 uHouse; uniform float uHouseK;
        uniform float uSnow; uniform float uGrow; uniform vec4 uPath; uniform float uPathK; varying float vTip;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vec3 ip = vec3(instanceMatrix[3][0], 0.0, instanceMatrix[3][2]);
        float k = uGrow;
        // \u0437\u043E\u043D\u0430 \u0441\u0442\u0440\u043E\u0439\u043A\u0438: \u0442\u0440\u0430\u0432\u0430 \u0432\u044B\u0442\u043E\u043F\u0442\u0430\u043D\u0430, \u043F\u043E\u043A\u0430 \u043D\u0435 \u043F\u043E\u044F\u0432\u0438\u043B\u0441\u044F \u0433\u0430\u0437\u043E\u043D
        if (abs(ip.x - uZone.x) < uZone.z && abs(ip.z - uZone.y) < uZone.w) k *= 1.0 - uZoneK;
        if (abs(ip.x - uHouse.x) < uHouse.z && abs(ip.z - uHouse.y) < uHouse.w) k *= 1.0 - uHouseK;
        if (abs(ip.x - uPath.x) < uPath.z && abs(ip.z - uPath.y) < uPath.w) k *= 1.0 - uPathK;
        k *= 1.0 - uSnow;   // \u043F\u043E\u0434 \u0441\u043D\u0435\u0433\u043E\u043C \u0442\u0440\u0430\u0432\u044B \u043D\u0435 \u0432\u0438\u0434\u043D\u043E
        float tip = uv.y * uv.y; vTip = uv.y;
        transformed.y *= k;
        float w = sin(uTime * 1.6 + ip.x * 0.35 + ip.z * 0.27) * 0.6 + sin(uTime * 2.7 + ip.x * 1.3) * 0.25;
        transformed.x += w * uWind * tip * 0.09;
        transformed.z += w * uWind * tip * 0.05;`),e.fragmentShader=e.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
 normal = normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz);`).replace("#include <common>",`#include <common>
 varying float vTip;`).replace("#include <color_fragment>",`#include <color_fragment>
 // \u043E\u0441\u043D\u043E\u0432\u0430\u043D\u0438\u0435 \u0442\u0440\u0430\u0432\u0438\u043D\u043A\u0438 \u0432 \u0442\u0435\u043D\u0438 \u0441\u043E\u0441\u0435\u0434\u043D\u0438\u0445, \u043A\u043E\u043D\u0447\u0438\u043A \u0441\u0432\u0435\u0442\u043B\u0435\u0435: \u0433\u0430\u0437\u043E\u043D \u0447\u0438\u0442\u0430\u0435\u0442\u0441\u044F \u043E\u0431\u044A\u0451\u043C\u043E\u043C, \u0431\u0435\u0437 \u0441\u0432\u0435\u0442\u043B\u044B\u0445 \u0448\u0442\u0440\u0438\u0445\u043E\u0432-\xAB\u043A\u0430\u043F\u0435\u043B\u044C\xBB
 diffuseColor.rgb *= mix(0.72, 1.04, vTip);`)},i.customProgramCacheKey=()=>"h3d-grass"}var gr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var xs=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},gy=new So(-1,1,1,-1,0,1),kd=class extends On{constructor(){super(),this.setAttribute("position",new $e([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new $e([0,2,0,0,2,0],2))}},xy=new kd,xr=class{constructor(t){this._mesh=new Ue(xy,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,gy)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Da=class extends xs{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof si?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=gs.clone(t.uniforms),this.material=new si({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new xr(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Hl=class extends xs{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},ru=class extends xs{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var ou=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new ie);this._width=n.width,this._height=n.height,e=new ni(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:hi}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Da(gr),this.copyPass.material.blending=Xi,this.timer=new vl}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Hl!==void 0&&(o instanceof Hl?n=!0:o instanceof ru&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new ie);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var au=class extends xs{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new kt}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var a0={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new kt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var La=class i extends xs{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new ie(t.x,t.y):new ie(256,256),this.clearColor=new kt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new ni(r,o,{type:hi,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let m=new ni(r,o,{type:hi,depthBuffer:!1});m.texture.name="UnrealBloomPass.h"+h,m.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(m);let d=new ni(r,o,{type:hi,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=a0;this.highPassUniforms=gs.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new si({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ie(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=gs.clone(gr.uniforms),this.blendMaterial=new si({uniforms:this.copyUniforms,vertexShader:gr.vertexShader,fragmentShader:gr.fragmentShader,premultipliedAlpha:!0,blending:io,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new kt,this._oldClearAlpha=1,this._basic=new ss,this._fsQuad=new xr(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ie(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],c=o+1<t?e[o+1]:0,l=a+c;s.push((o*a+(o+1)*c)/l),r.push(l)}return new si({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new ie(.5,.5)},direction:{value:new ie(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new si({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};La.BlurDirectionX=new ie(1,0);La.BlurDirectionY=new ie(0,1);var Wl={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var lu=class extends xs{constructor(){super(),this.isOutputPass=!0,this.uniforms=gs.clone(Wl.uniforms),this.material=new Ma({name:Wl.name,uniforms:this.uniforms,vertexShader:Wl.vertexShader,fragmentShader:Wl.fragmentShader}),this._fsQuad=new xr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Sn.getTransfer(this._outputColorSpace)===Fn&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===bl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===wl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Tl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===To?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Al?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Cl?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===El&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Xl={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new ie},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new Je},cameraProjectionMatrixInverse:{value:new Je},cameraWorldMatrix:{value:new Je},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new P(-1,-1,-1)},sceneBoxMax:{value:new P(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);

			#ifdef USE_REVERSED_DEPTH_BUFFER
				if (depth <= 0.0) {
					discard;
					return;
				}
			#else
				if (depth >= 1.0) {
					discard;
					return;
				}
			#endif
			
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				#if PERSPECTIVE_CAMERA == 1
					vec3 viewDir = normalize(-viewPos.xyz);
				#else
					vec3 viewDir = vec3(0., 0., 1.);
				#endif
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},ql={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},cu={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function l0(i=5){let t=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),e=_y(t),n=e.length,s=new Uint8Array(n*4);for(let o=0;o<n;++o){let a=e[o],c=2*Math.PI*a/n,l=new P(Math.cos(c),Math.sin(c),0).normalize();s[o*4]=(l.x*.5+.5)*255,s[o*4+1]=(l.y*.5+.5)*255,s[o*4+2]=127,s[o*4+3]=255}let r=new Er(s,t,t);return r.wrapS=Os,r.wrapT=Os,r.needsUpdate=!0,r}function _y(i){let t=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),e=t*t,n=Array(e).fill(0),s=Math.floor(t/2),r=t-1;for(let o=1;o<=e;){if(s===-1&&r===t?(r=t-2,s=0):(r===t&&(r=0),s<0&&(s=t-1)),n[s*t+r]!==0){r-=2,s++;continue}else n[s*t+r]=o++;r++,s--}return n}var Yl={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:Gd(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new ie},cameraProjectionMatrixInverse:{value:new Je},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;

		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;

			denoised += w * neighborColor;
			totalWeight += w;
		}

		void main() {
			float depth = getDepth(vUv.xy);
			vec3 viewNormal = getViewNormal(vUv);
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}

			if (totalWeight > 0.) {
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function Gd(i,t,e){let n=vy(i,t,e),s="vec3[SAMPLES](";for(let r=0;r<i;r++){let o=n[r];s+=`vec3(${o.x}, ${o.y}, ${o.z})${r<i-1?",":")"}`}return s}function vy(i,t,e){let n=[];for(let s=0;s<i;s++){let r=2*Math.PI*t*s/i,o=Math.pow(s/(i-1),e);n.push(new P(Math.cos(r),Math.sin(r),o))}return n}var hu=class{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(t,e){let n,s,r,o=.5*(Math.sqrt(3)-1),a=(t+e)*o,c=Math.floor(t+a),l=Math.floor(e+a),h=(3-Math.sqrt(3))/6,m=(c+l)*h,d=c-m,u=l-m,_=t-d,S=e-u,x,p;_>S?(x=1,p=0):(x=0,p=1);let M=_-x+h,A=S-p+h,v=_-1+2*h,I=S-1+2*h,R=c&255,g=l&255,b=this.perm[R+this.perm[g]]%12,O=this.perm[R+x+this.perm[g+p]]%12,L=this.perm[R+1+this.perm[g+1]]%12,G=.5-_*_-S*S;G<0?n=0:(G*=G,n=G*G*this._dot(this.grad3[b],_,S));let W=.5-M*M-A*A;W<0?s=0:(W*=W,s=W*W*this._dot(this.grad3[O],M,A));let et=.5-v*v-I*I;return et<0?r=0:(et*=et,r=et*et*this._dot(this.grad3[L],v,I)),70*(n+s+r)}noise3d(t,e,n){let s,r,o,a,l=(t+e+n)*.3333333333333333,h=Math.floor(t+l),m=Math.floor(e+l),d=Math.floor(n+l),u=1/6,_=(h+m+d)*u,S=h-_,x=m-_,p=d-_,M=t-S,A=e-x,v=n-p,I,R,g,b,O,L;M>=A?A>=v?(I=1,R=0,g=0,b=1,O=1,L=0):M>=v?(I=1,R=0,g=0,b=1,O=0,L=1):(I=0,R=0,g=1,b=1,O=0,L=1):A<v?(I=0,R=0,g=1,b=0,O=1,L=1):M<v?(I=0,R=1,g=0,b=0,O=1,L=1):(I=0,R=1,g=0,b=1,O=1,L=0);let G=M-I+u,W=A-R+u,et=v-g+u,B=M-b+2*u,nt=A-O+2*u,ut=v-L+2*u,q=M-1+3*u,ct=A-1+3*u,Y=v-1+3*u,U=h&255,rt=m&255,bt=d&255,ee=this.perm[U+this.perm[rt+this.perm[bt]]]%12,tt=this.perm[U+I+this.perm[rt+R+this.perm[bt+g]]]%12,At=this.perm[U+b+this.perm[rt+O+this.perm[bt+L]]]%12,te=this.perm[U+1+this.perm[rt+1+this.perm[bt+1]]]%12,fe=.6-M*M-A*A-v*v;fe<0?s=0:(fe*=fe,s=fe*fe*this._dot3(this.grad3[ee],M,A,v));let wt=.6-G*G-W*W-et*et;wt<0?r=0:(wt*=wt,r=wt*wt*this._dot3(this.grad3[tt],G,W,et));let Me=.6-B*B-nt*nt-ut*ut;Me<0?o=0:(Me*=Me,o=Me*Me*this._dot3(this.grad3[At],B,nt,ut));let Oe=.6-q*q-ct*ct-Y*Y;return Oe<0?a=0:(Oe*=Oe,a=Oe*Oe*this._dot3(this.grad3[te],q,ct,Y)),32*(s+r+o+a)}noise4d(t,e,n,s){let r=this.grad4,o=this.simplex,a=this.perm,c=(Math.sqrt(5)-1)/4,l=(5-Math.sqrt(5))/20,h,m,d,u,_,S=(t+e+n+s)*c,x=Math.floor(t+S),p=Math.floor(e+S),M=Math.floor(n+S),A=Math.floor(s+S),v=(x+p+M+A)*l,I=x-v,R=p-v,g=M-v,b=A-v,O=t-I,L=e-R,G=n-g,W=s-b,et=O>L?32:0,B=O>G?16:0,nt=L>G?8:0,ut=O>W?4:0,q=L>W?2:0,ct=G>W?1:0,Y=et+B+nt+ut+q+ct,U=o[Y][0]>=3?1:0,rt=o[Y][1]>=3?1:0,bt=o[Y][2]>=3?1:0,ee=o[Y][3]>=3?1:0,tt=o[Y][0]>=2?1:0,At=o[Y][1]>=2?1:0,te=o[Y][2]>=2?1:0,fe=o[Y][3]>=2?1:0,wt=o[Y][0]>=1?1:0,Me=o[Y][1]>=1?1:0,Oe=o[Y][2]>=1?1:0,ue=o[Y][3]>=1?1:0,Xe=O-U+l,tn=L-rt+l,sn=G-bt+l,xe=W-ee+l,Rn=O-tt+2*l,Dn=L-At+2*l,hn=G-te+2*l,Yn=W-fe+2*l,Gn=O-wt+3*l,$n=L-Me+3*l,jn=G-Oe+3*l,Gt=W-ue+3*l,X=O-1+4*l,Zn=L-1+4*l,an=G-1+4*l,yn=W-1+4*l,Ct=x&255,Un=p&255,Se=M&255,le=A&255,T=a[Ct+a[Un+a[Se+a[le]]]]%32,w=a[Ct+U+a[Un+rt+a[Se+bt+a[le+ee]]]]%32,F=a[Ct+tt+a[Un+At+a[Se+te+a[le+fe]]]]%32,J=a[Ct+wt+a[Un+Me+a[Se+Oe+a[le+ue]]]]%32,ft=a[Ct+1+a[Un+1+a[Se+1+a[le+1]]]]%32,ot=.6-O*O-L*L-G*G-W*W;ot<0?h=0:(ot*=ot,h=ot*ot*this._dot4(r[T],O,L,G,W));let dt=.6-Xe*Xe-tn*tn-sn*sn-xe*xe;dt<0?m=0:(dt*=dt,m=dt*dt*this._dot4(r[w],Xe,tn,sn,xe));let Q=.6-Rn*Rn-Dn*Dn-hn*hn-Yn*Yn;Q<0?d=0:(Q*=Q,d=Q*Q*this._dot4(r[F],Rn,Dn,hn,Yn));let at=.6-Gn*Gn-$n*$n-jn*jn-Gt*Gt;at<0?u=0:(at*=at,u=at*at*this._dot4(r[J],Gn,$n,jn,Gt));let It=.6-X*X-Zn*Zn-an*an-yn*yn;return It<0?_=0:(It*=It,_=It*It*this._dot4(r[ft],X,Zn,an,yn)),27*(h+m+d+u+_)}_dot(t,e,n){return t[0]*e+t[1]*n}_dot3(t,e,n,s){return t[0]*e+t[1]*n+t[2]*s}_dot4(t,e,n,s,r){return t[0]*e+t[1]*n+t[2]*s+t[3]*r}};var Na=class i extends xs{constructor(t,e,n=512,s=512,r,o,a){super(),this.width=n,this.height=s,this.clear=!0,this.camera=e,this.scene=t,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=l0(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new ni(this.width,this.height,{type:hi,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new si({defines:Object.assign({},Xl.defines),uniforms:gs.clone(Xl.uniforms),vertexShader:Xl.vertexShader,fragmentShader:Xl.fragmentShader,blending:Xi,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new fl,this.normalMaterial.blending=Xi,this.pdMaterial=new si({defines:Object.assign({},Yl.defines),uniforms:gs.clone(Yl.uniforms),vertexShader:Yl.vertexShader,fragmentShader:Yl.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new si({defines:Object.assign({},ql.defines),uniforms:gs.clone(ql.uniforms),vertexShader:ql.vertexShader,fragmentShader:ql.fragmentShader,blending:Xi}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new si({uniforms:gs.clone(gr.uniforms),vertexShader:gr.vertexShader,fragmentShader:gr.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Sl,blendDst:wo,blendEquation:zs,blendSrcAlpha:Ml,blendDstAlpha:wo,blendEquationAlpha:zs}),this.blendMaterial=new si({uniforms:gs.clone(cu.uniforms),vertexShader:cu.vertexShader,fragmentShader:cu.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:rh,blendSrc:Sl,blendDst:wo,blendEquation:zs,blendSrcAlpha:Ml,blendDstAlpha:wo,blendEquationAlpha:zs}),this._fsQuad=new xr(null),this._originalClearColor=new kt,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}setSize(t,e){this.width=t,this.height=e,this.gtaoRenderTarget.setSize(t,e),this.normalRenderTarget&&this.normalRenderTarget.setSize(t,e),this.pdRenderTarget.setSize(t,e),this.gtaoMaterial.uniforms.resolution.value.set(t,e),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(t,e),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(t,e){if(t!==void 0)this.depthTexture=t,this.normalTexture=e,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){let s=new tr;s.format=ir,s.type=Pr,this.normalRenderTarget=new ni(this.width,this.height,{minFilter:Ai,magFilter:Ai,type:hi,depthTexture:s})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}let n=this.normalTexture?1:0;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(t){t?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(t.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(t.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(t){t.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=t.radius),t.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=t.distanceExponent),t.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=t.thickness),t.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=t.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),t.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=t.scale),t.samples!==void 0&&t.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=t.samples,this.gtaoMaterial.needsUpdate=!0),t.screenSpaceRadius!==void 0&&(t.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=t.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(t){let e=!1;t.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=t.lumaPhi),t.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=t.depthPhi),t.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=t.normalPhi),t.radius!==void 0&&t.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=t.radius),t.radiusExponent!==void 0&&t.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=t.radiusExponent,e=!0),t.rings!==void 0&&t.rings!==this.pdRings&&(this.pdRings=t.rings,e=!0),t.samples!==void 0&&t.samples!==this.pdSamples&&(this.pdSamples=t.samples,e=!0),e&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Gd(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,e,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case i.OUTPUT.Off:break;case i.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Xi,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=Xi,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=Xi,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=Xi,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Xi,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(t,this.blendMaterial,this.renderToScreen?null:e);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(t,e,n,s,r){t.getClearColor(this._originalClearColor);let o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this._fsQuad.material=e,this._fsQuad.render(t),t.autoClear=a,t.setClearColor(this._originalClearColor),t.setClearAlpha(o)}_renderOverride(t,e,n,s,r){t.getClearColor(this._originalClearColor);let o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,s=e.clearColor||s,r=e.clearAlpha||r,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this.scene.overrideMaterial=e,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=a,t.setClearColor(this._originalClearColor),t.setClearAlpha(o)}_overrideVisibility(){let t=this.scene,e=this._visibilityCache;t.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,e.push(n))})}_restoreVisibility(){let t=this._visibilityCache;for(let e=0;e<t.length;e++)t[e].visible=!0;t.length=0}_generateNoise(t=64){let e=new hu,n=t*t*4,s=new Uint8Array(n);for(let o=0;o<t;o++)for(let a=0;a<t;a++){let c=o,l=a;s[(o*t+a)*4]=(e.noise(c,l)*.5+.5)*255,s[(o*t+a)*4+1]=(e.noise(c+t,l)*.5+.5)*255,s[(o*t+a)*4+2]=(e.noise(c,l+t)*.5+.5)*255,s[(o*t+a)*4+3]=(e.noise(c+t,l+t)*.5+.5)*255}let r=new Er(s,t,t,Rs,os);return r.wrapS=Os,r.wrapT=Os,r.needsUpdate=!0,r}};Na.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var yy={uniforms:{tDiffuse:{value:null},uTime:{value:0},uVig:{value:.32},uGrain:{value:.035},uNight:{value:0},uRes:{value:new ie(1,1)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
    uniform sampler2D tDiffuse; uniform float uTime; uniform float uVig; uniform float uGrain; uniform float uNight; uniform vec2 uRes;
    varying vec2 vUv;
    float rnd(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233)) + uTime) * 43758.5453); }
    void main(){
      vec3 c = texture2D(tDiffuse, vUv).rgb;
      float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
      // \u0441\u043F\u043B\u0438\u0442-\u0442\u043E\u043D\u0438\u043D\u0433: \u0442\u0435\u043D\u0438 \u0447\u0443\u0442\u044C \u0445\u043E\u043B\u043E\u0434\u043D\u0435\u0435, \u0441\u0432\u0435\u0442\u0430 \u0442\u0435\u043F\u043B\u0435\u0435; \u043C\u044F\u0433\u043A\u0430\u044F S-\u043A\u0440\u0438\u0432\u0430\u044F
      c = mix(c, c * vec3(0.94, 0.99, 1.07), (1.0 - smoothstep(0.0, 0.45, l)) * 0.55);
      c = mix(c, c * vec3(1.05, 1.01, 0.94), smoothstep(0.55, 1.0, l) * 0.45);
      c = mix(c, c * c * (3.0 - 2.0 * c), 0.18);
      c = mix(vec3(l), c, 1.04 + uNight * 0.04);
      // \u0432\u0438\u043D\u044C\u0435\u0442\u043A\u0430
      vec2 q = vUv - 0.5; q.x *= uRes.x / uRes.y * 0.8;
      c *= 1.0 - uVig * smoothstep(0.25, 0.95, dot(q, q) * 2.2);
      // \u043F\u043B\u0451\u043D\u043E\u0447\u043D\u043E\u0435 \u0437\u0435\u0440\u043D\u043E, \u0441\u0438\u043B\u044C\u043D\u0435\u0435 \u0432 \u0442\u0435\u043D\u044F\u0445
      c += (rnd(vUv * uRes) - 0.5) * uGrain * (1.15 - l);
      gl_FragColor = vec4(c, 1.0);
    }`};function c0(i,t,e,n,s,r){if(n==="low")return null;let o=new ni(s,r,{type:hi,samples:n==="high"?4:0}),a=new ou(i,o);a.addPass(new au(t,e));let c=null;if(n==="high"){c=new Na(t,e,s,r),c.output=Na.OUTPUT.Default,c.blendIntensity=.85,c.updateGtaoMaterial({radius:.55,distanceExponent:1.4,thickness:1.2,scale:1,samples:12}),c.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:6,rings:2,samples:12});let m=c.setSize.bind(c);c.setSize=(d,u)=>m(Math.max(1,d>>1),Math.max(1,u>>1)),a.addPass(c)}let l=new La(new ie(s/2,r/2),0,.55,1.6);l.enabled=!1,a.addPass(l),a.addPass(new lu);let h=new Da(yy);return a.addPass(h),{composer:a,bloom:l,grade:h,gtao:c,setSize(m,d,u){a.setPixelRatio(u),a.setSize(m,d),l.resolution.set(m*u/2,d*u/2),h.uniforms.uRes.value.set(m*u,d*u)},dispose(){a.dispose(),c&&c.dispose()}}}var Ps=window.gsap,kn=i=>i<0?0:i>1?1:i,ao=i=>1-Math.pow(1-i,3),h0=i=>1+2.4*Math.pow(i-1,3)+1.4*Math.pow(i-1,2),bn=(i,t,e)=>i+(t-i)*e,Ut=i=>new kt(i),Vd=(i,t,e,n)=>i.copy(t).lerp(e,n),Ri=12400,gi=1e4,wi=400,My=[[2400,400,2500,3300],[4e3,400,4100,2e3],[5700,400,5800,2e3],[2500,2e3,8700,2100],[400,3300,7600,3400],[6e3,3400,6100,9600],[7500,3400,7600,5900],[6100,5900,8700,6e3],[8700,400,8800,9600],[8800,3300,12e3,3400],[8800,5e3,12e3,5100]],Hd=[["N",900,1800,"wh"],["N",7300,8100,"wh"],["N",9700,11100,"w"],["N",3e3,4e3,"d"],["E",3700,4700,"w"],["E",6400,7800,"w"],["S",9700,11300,"w"],["S",6700,8100,"w"],["S",800,2400,"w"],["S",3300,5100,"d"],["W",7300,8900,"w"],["W",4300,5700,"w"]],Sy=[["h",2700,800,2050],["h",4600,700,2050],["h",6100,700,2050],["v",2350,800,2450],["v",2350,800,8750],["v",3550,800,8750],["v",5150,700,8750],["v",5050,700,7550],["h",7800,800,5950],["h",2700,1600,3350]],lo=[8800,3400,12e3,5e3],Lr=[800,1e4,5800,12500],Io=[2500,-1400,4500,0],Ve=.4,Ui=.25,Do=11,Lo=.25,rr=Ve+Do*Ui+Lo,Pi=ui.degToRad(30),zi=.5,Qe={block:Ut("#DAD7D0"),concrete:Ut("#A9A7A1"),sand:Ut("#C9B28C"),earth:Ut("#5E5042"),xps:Ut("#B8C3C4"),pile:Ut("#3A3C41"),wood:Ut("#B08D66"),yellow:Ut("#FFC014"),metal:Ut("#555B64"),plaster:Ut("#E9E3D7"),plinth:Ut("#3B3C40"),frame:Ut("#26282C"),glass:Ut("#56677A"),deck:Ut("#8A684A"),picket:Ut("#7E6853"),paver:Ut("#A6A197"),spruce:Ut("#FFFFFF"),grassDry:Ut("#95A178"),grass:Ut("#6F8A4E"),snow:Ut("#F1F3F5"),autumnGrass:Ut("#B09A62"),birchLeaf:Ut("#86A05E"),autumnLeaf:Ut("#D99A35"),bush:Ut("#56714A"),warm:Ut("#FFB46A"),soffit:Ut("#D9D3C7"),sill:Ut("#A3A7AD")};function by(i,t){t=t||{};let e=!!t.reduce;Ps&&Ps.ticker.lagSmoothing(250,50);let n=t.onEvent||function(){},s=Math.min(window.innerWidth,window.innerHeight)<600||/Mobi|Android/i.test(navigator.userAgent),r=t.gl&&t.gl.context&&!t.gl.context.isContextLost()?{canvas:t.gl.canvas,context:t.gl.context}:{},o=new Kh(Object.assign({antialias:!0,alpha:!1,powerPreference:"high-performance"},r)),a=o.getContext(),c=a.getExtension("WEBGL_debug_renderer_info"),l=c?String(a.getParameter(c.UNMASKED_RENDERER_WEBGL)):"",h=new URLSearchParams(location.search).get("q"),m=/SwiftShader|llvmpipe|Mali-(4|T[67])|Adreno \(TM\) [345]\d\d|PowerVR SGX|Intel\(R\) HD Graphics [2-5]\d{2,3}\b/i.test(l),d=/Radeon\(TM\) Vega \d|Vega \d Graphics|UHD Graphics|HD Graphics|Iris/i.test(l),u=h||(m?"low":s||d?"medium":"high"),_={high:1.5,medium:s?1.5:1.25,low:1},S=Math.min(window.devicePixelRatio||1,_[u]);o.setPixelRatio(S),i.clientWidth&&i.clientHeight&&o.setSize(i.clientWidth,i.clientHeight,!1),o.outputColorSpace=ds,o.toneMapping=To,o.toneMappingExposure=1,o.shadowMap.enabled=!0,o.shadowMap.type=bo,o.shadowMap.autoUpdate=!1,o.localClippingEnabled=!0;let x=o.domElement;x.className="h3d__canvas",i.appendChild(x),i.classList.add("q-"+u);let p=new fa,M=new ns(30,1,.5,600),A={top:{value:Ut("#9DB4C8")},hor:{value:Ut("#E8E3D8")},sunDir:{value:new P(.5,.4,.6).normalize()},sunCol:{value:Ut("#FFE2B8")},sunAmt:{value:.35}},v=new si({side:Ji,depthWrite:!1,fog:!1,uniforms:A,vertexShader:"varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:"uniform vec3 top; uniform vec3 hor; uniform vec3 sunDir; uniform vec3 sunCol; uniform float sunAmt; varying vec3 vP;void main(){ float h = clamp(vP.y, 0.0, 1.0); vec3 c = mix(hor, top, pow(h, 0.5));float s = max(dot(normalize(vP), sunDir), 0.0); c += sunCol * (pow(s, 6.0) * 0.4 + pow(s, 900.0) * 2.0) * sunAmt;gl_FragColor = vec4(c, 1.0); }"});p.add(new Ue(new rs(500,32,16),v)),p.fog=new sl(Ut("#E6D7C2"),75,300);let I=new ml(Ut("#C9D7E4"),Ut("#857A69"),1.25);p.add(I);let R=new _l(Ut("#FFF1DE"),2.4);R.castShadow=!0;let g=u==="high"&&!s?2048:1024;R.shadow.mapSize.set(g,g),R.shadow.bias=-4e-4,R.shadow.normalBias=.03,R.shadow.radius=4;let b=R.shadow.camera;b.left=-21,b.right=21,b.top=21,b.bottom=-21,b.near=5,b.far=100,p.add(R,R.target);let O=new ba(Ut("#FFB46A"),0,8,1.6),L=new ba(Ut("#FFB46A"),0,9,1.6);p.add(O,L);let G=new Co(256,{type:hi,colorSpace:vo,minFilter:er,generateMipmaps:!1,depthBuffer:!1}),W=G.texture;W.isPMREMTexture=!0;for(let C=0;C<=5;C++)W.mipmaps.push({width:256>>C,height:256>>C});{let C=Ut("#9DA6B0"),k=Ut("#B3AFA6"),V=Ut("#5E604E"),H=[k,k,C,V,k,k],vt=o.getRenderTarget(),Ft=o.getClearColor(new kt),Ht=o.getClearAlpha();try{for(let ge=0;ge<6;ge++)for(let ne=0;ne<=5;ne++)o.setRenderTarget(G,ge,ne),o.setClearColor(H[ge],1),o.clear(!0,!1,!1)}catch{}o.setRenderTarget(vt),o.setClearColor(Ft,Ht)}p.environment=W,p.environmentIntensity=.6;let et=u!=="low"?new ni(1,1,{type:hi}):null,B=[];function nt(C){let k=o.getRenderTarget();try{o.setRenderTarget(et),B.push(o.compileAsync(C,M,p))}catch{}o.setRenderTarget(k)}function ut(C,k){let V=o.render,H=[];o.render=(vt,Ft)=>{vt!==k&&H.push(o.compileAsync(vt,Ft))};try{C()}catch{}return o.render=V,o.setRenderTarget(null),H}let q=new Pa(o),ct=new fa;ct.add(new Ue(new rs(50,24,12),v));let Y=new Ue(new dl(49,24),new ss({color:9078384}));Y.rotation.x=-Math.PI/2,Y.position.y=-1,ct.add(Y);let U={block:new Yt({color:16777215,roughness:.95}),concrete:new Yt({color:Qe.concrete,roughness:.9}),sand:new Yt({color:Qe.sand,roughness:1}),earth:new Yt({color:Qe.earth,roughness:1,transparent:!0,opacity:0,polygonOffset:!0,polygonOffsetFactor:-2,depthWrite:!1}),xps:new Yt({color:Qe.xps,roughness:.8}),pile:new Yt({color:Qe.pile,roughness:.45,metalness:.6}),wood:new Yt({color:Qe.wood,roughness:.85}),yellow:new Yt({color:Qe.yellow,roughness:.6,emissive:Qe.yellow,emissiveIntensity:.15}),metal:new Yt({color:Qe.metal,roughness:.5,metalness:.2}),rib:new Yt({color:Ut("#7E858F"),roughness:.3,metalness:.35}),plaster:new Yt({color:Qe.plaster.clone(),roughness:.93,clippingPlanes:[new fs(new P(0,-1,0),0)]}),plinth:new Yt({color:Qe.plinth,roughness:.8}),frame:new Yt({color:Qe.frame,roughness:.55,metalness:.25}),glass:new Yt({color:Qe.glass,roughness:.04,metalness:.65,emissive:Qe.warm,emissiveIntensity:0}),deck:new Yt({color:16777215,roughness:.82}),picket:new Yt({color:Qe.picket,roughness:.85}),post:new Yt({color:Qe.frame,roughness:.5,metalness:.4}),paver:new Yt({color:16777215,roughness:.95}),spruce:new Yt({color:16777215,roughness:1,vertexColors:!0}),trunk:new Yt({color:16777215,roughness:.9,vertexColors:!0}),leaf:new Yt({color:Qe.birchLeaf.clone(),roughness:1,vertexColors:!0}),bush:new Yt({color:Qe.bush.clone(),roughness:1,vertexColors:!0}),twig:new Yt({color:16777215,roughness:.85,vertexColors:!0}),haze:new Yt({color:Ut("#B9B2AA"),roughness:1,transparent:!0,opacity:.34,depthWrite:!1}),office:new ss({color:Qe.yellow,transparent:!0,opacity:0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4}),roofSnow:new Yt({color:Qe.snow,roughness:.9,transparent:!0,opacity:0}),soffit:new Yt({color:Qe.soffit,roughness:.9}),sill:new Yt({color:Qe.sill,roughness:.4,metalness:.5}),chrome:new Yt({color:Ut("#D2D5DA"),roughness:.25,metalness:.9}),lamp:new Yt({color:Ut("#FFF0D8"),emissive:Qe.warm,emissiveIntensity:0,roughness:.5}),film:new Yt({color:Ut("#DCE5EA"),roughness:.12,metalness:.1,transparent:!0,opacity:.32,depthWrite:!1}),bag:new Yt({color:Ut("#E6E2DA"),roughness:.9}),truck:new Yt({color:16777215,roughness:.5,metalness:.15,vertexColors:!0})};n0(U.block),i0(U.plaster),r0(U.metal),U.plinth.clippingPlanes=U.plaster.clippingPlanes;{let C=document.createElement("canvas");C.width=64,C.height=8;let k=C.getContext("2d");k.fillStyle="#808080",k.fillRect(0,0,64,8),k.fillStyle="#9a9a9a",k.fillRect(30,0,4,8);let V=new Cr(C);V.wrapS=V.wrapT=Os,U.metal.bumpMap=V,U.metal.bumpScale=.6}let rt=u==="low"?80:140,bt=new Hi(640,640,rt,rt),ee=(C,k)=>{let V=Math.hypot(C,k),H=ui.smoothstep(V,26,70);return(Math.sin(C*.04)*Math.cos(k*.045)*3+Math.sin(C*.09+k*.06)*1.1)*H};{let C=bt.attributes.position.array,k=bt.attributes.normal.array,V=rt+1;for(let H=0;H<C.length;H+=3){let vt=C[H],Ft=-C[H+1];C[H+1]=ee(vt,Ft),C[H+2]=Ft}for(let H=0;H<V;H++)for(let vt=0;vt<V;vt++){let Ft=H*V+vt,Ht=vt>0?Ft-1:Ft,ge=vt<rt?Ft+1:Ft,ne=H>0?Ft-V:Ft,st=H<rt?Ft+V:Ft,Wt=(C[ge*3+1]-C[Ht*3+1])/(C[ge*3]-C[Ht*3]),Jt=(C[st*3+1]-C[ne*3+1])/(C[st*3+2]-C[ne*3+2]),it=1/Math.sqrt(Wt*Wt+1+Jt*Jt);k[Ft*3]=-Wt*it,k[Ft*3+1]=it,k[Ft*3+2]=-Jt*it}}let tt=new Yt({color:Qe.grassDry.clone(),roughness:1});s0(tt);let At=new Ue(bt,tt);At.receiveShadow=!0,p.add(At);let te=(C,k)=>{let V=document.createElement("canvas");V.width=V.height=k;let H=V.getContext("2d"),vt=H.createRadialGradient(k/2,k/2,0,k/2,k/2,k/2);return C.forEach(([Ft,Ht])=>vt.addColorStop(Ft,Ht)),H.fillStyle=vt,H.fillRect(0,0,k,k),new Cr(V)},fe=te([[0,"rgba(0,0,0,0.55)"],[.15,"rgba(0,0,0,0.5)"],[1,"rgba(0,0,0,0)"]],128),wt=te([[0,"rgba(255,200,130,1)"],[.35,"rgba(255,170,90,0.35)"],[1,"rgba(255,150,70,0)"]],64),Me=te([[0,"rgba(255,255,255,1)"],[1,"rgba(255,255,255,0)"]],32),Oe=new Ue(new Hi(1,1),new ss({map:fe,transparent:!0,depthWrite:!1,opacity:0,polygonOffset:!0,polygonOffsetFactor:-3}));Oe.rotation.x=-Math.PI/2,Oe.position.y=.02,p.add(Oe);let ue=[new ss({color:Ut("#3E5548"),fog:!0}),new ss({color:Ut("#6E8584"),fog:!0})],Xe=[Ut("#3E5548"),Ut("#738A88")],tn=new Ue(zd(190,8,7,3,260),ue[0]),sn=new Ue(zd(290,16,12,9,200),ue[1]);p.add(tn,sn),p.children.forEach(C=>{C.isMesh&&nt(C)});let xe=new De(1,1,1),Rn=new Tn(.5,.5,1,12),Dn=[Bd(1),Bd(2)],hn=Jp(5),Yn=tu(7,7,.17,.13,.6),Gn=tu(11,4,.35,.42,.3),$n=jp(9),jn=tu(13,5,.15,.12,.62),Gt=new ii,X=null,Zn=[];{let C=u==="low"?80:u==="medium"?120:170,k=new Ni(Dn[0],U.spruce,C),V=new Ni(hn,U.trunk,40),H=new Ni(Yn,U.leaf,40),vt=new Ni($n,U.twig,40),Ft=new Ni(jn,U.haze,40),Ht=oo(17),ge=0,ne=0;for(let st=0;st<C*2&&ge<C;st++){let Wt=Ht()*Math.PI*2,Jt=38+Math.pow(Ht(),.7)*95,it=Math.sin(Wt),xt=Math.cos(Wt);if(xt>.15&&Jt<110)continue;let ce=it*Jt,pt=xt*Jt,Rt=ee(ce,pt);if(Ht()<.18&&ne<40&&Jt<80){let yt=9+Ht()*5;Gt.position.set(ce,Rt,pt),Gt.scale.set(yt,yt,yt),Gt.rotation.set(0,Ht()*6,0),Gt.updateMatrix(),V.setMatrixAt(ne,Gt.matrix),H.setMatrixAt(ne,Gt.matrix),vt.setMatrixAt(ne,Gt.matrix),Ft.setMatrixAt(ne,Gt.matrix),ne++;continue}let pe=11+Ht()*10;Gt.position.set(ce,Rt-.3,pt),Gt.scale.set(pe*(.9+Ht()*.3),pe,pe*(.9+Ht()*.3)),Gt.rotation.set(0,Ht()*6,0),Gt.updateMatrix(),k.setMatrixAt(ge++,Gt.matrix)}k.count=ge,V.count=ne,H.count=ne,vt.count=ne,Ft.count=ne,vt.visible=Ft.visible=!1,p.add(k,V,H,vt,Ft),X=H,Zn=[vt,Ft],[k,V,H].forEach(nt)}let an={uTime:{value:0},uWind:{value:u==="low"?0:1},uZone:{value:[0,0,1,1]},uZoneK:{value:0},uHouse:{value:[0,0,1,1]},uHouseK:{value:0},uSnow:{value:0},uGrow:{value:1},uPath:{value:[0,0,.1,.1]},uPathK:{value:0}},yn=new Yt({color:Ut("#FFFFFF"),roughness:.95,side:Wi});o0(yn,an);let Ct=s?5e3:26e3,Un={high:Ct,medium:s?Ct:Math.round(Ct*.55),low:s?2200:2500},Se=$p();{let C=Se.attributes.normal;for(let k=0;k<C.count;k++)C.setXYZ(k,0,1,0)}let le=new Ni(Se,yn,Ct);{let C=oo(99),k=new kt,V=[Ut("#7C9457"),Ut("#718C4E"),Ut("#87995D"),Ut("#93A062"),Ut("#6A8449")];for(let H=0;H<Ct;H++){let vt,Ft,Ht=s?30:34,ge=s?-19:-21,ne=s?35:38,st=s?12:14,Wt=s?16:22;if(H%3)vt=(C()-.5)*Ht,Ft=ge+C()*ne;else{let it=C()*6.283,xt=st+C()*Wt;vt=Math.cos(it)*xt,Ft=Math.sin(it)*xt}let Jt=.8+C()*.5;Gt.position.set(vt,ee(vt,Ft),Ft),Gt.rotation.set((C()-.5)*.3,C()*6.28,0),Gt.scale.set(Jt,Jt*(.75+C()*.5),Jt),Gt.updateMatrix(),le.setMatrixAt(H,Gt.matrix),le.setColorAt(H,k.copy(V[C()*V.length|0]).multiplyScalar(.94+C()*.14))}le.count=Un[u],le.frustumCulled=!1,le.receiveShadow=!0,p.add(le),nt(le)}class T{constructor(k,V,H,vt,Ft){Ft=Ft||{},this.items=H,this.mode=vt,this.d=Ft.d||.12,this.h=Ft.h||1.6,this.mesh=new Ni(k,V,Math.max(1,H.length)),this.mesh.count=H.length,this.mesh.instanceMatrix.setUsage(Ol),this.mesh.castShadow=Ft.cast!==!1,this.mesh.receiveShadow=Ft.receive!==!1,this.mesh.frustumCulled=!1,Ft.colors&&H.forEach((Ht,ge)=>this.mesh.setColorAt(ge,Ht.c)),this.last=-1,this.update(0,!0)}update(k,V){if(!V&&Math.abs(k-this.last)<1e-5)return!1;this.last=k;let H=this.d,vt=this.items,Ft=this.mode,Ht=!1,ge=!1;for(let ne=0;ne<vt.length;ne++){let st=vt[ne],Wt=kn((k-st.t*(1-H))/H),Jt=Wt<=.001?0:Wt>=1?2:1;if(Jt!==0&&(Ht=!0),!(!V&&Jt!==1&&st._s===Jt)){if(st._s=Jt,ge=!0,Wt<=.001)Gt.scale.set(0,0,0),Gt.position.set(st.x,st.y,st.z),Gt.rotation.set(0,0,0);else if(Gt.rotation.set(st.rx||0,st.ry||0,st.rz||0,"YXZ"),Ft==="drop"){let it=ao(Math.min(1,Wt/.8)),xt=Wt>.72?Math.sin((Wt-.72)/.28*Math.PI)*.06:0;Gt.position.set(st.x,st.y+(1-it)*this.h-st.sy*xt/2,st.z),Gt.scale.set(st.sx*(1+xt*.4),st.sy*(1-xt),st.sz*(1+xt*.4))}else if(Ft==="grow"){let it=ao(Wt);Gt.position.set(st.x,st.y-st.sy/2+st.sy*it/2,st.z),Gt.scale.set(st.sx,Math.max(1e-4,st.sy*it),st.sz)}else if(Ft==="growBase"){let it=h0(Wt);Gt.position.set(st.x,st.y,st.z),Gt.scale.set(st.sx*it,st.sy*it,st.sz*it)}else if(Ft==="screw"){let it=ao(Wt);Gt.position.set(st.x,st.y+(1-it)*this.h,st.z),Gt.rotation.y=(1-it)*14,Gt.scale.set(st.sx,st.sy,st.sz)}else if(Ft==="slideX"){let it=ao(Wt);Gt.position.set(st.x-st.sx/2+st.sx*it/2,st.y,st.z),Gt.scale.set(Math.max(1e-4,st.sx*it),st.sy,st.sz)}else{let it=h0(Wt);Gt.position.set(st.x,st.y,st.z),Gt.scale.set(st.sx*it,st.sy*it,st.sz*it)}Gt.updateMatrix(),this.mesh.setMatrixAt(ne,Gt.matrix)}}return ge&&(this.mesh.instanceMatrix.needsUpdate=!0),this.mesh.visible=Ht,!0}}let w=null,F={},J={},ft={},ot=1,dt=C=>(C-Ri/2)/1e3*ot,Q=C=>(C-gi/2)/1e3*ot,at=new Set([xe,Rn,Se,hn,Yn,Gn,$n,jn,...Dn]);function It(C,k,V,H,vt){let Ft=[],Ht=C,ge=vt.slice().sort((st,Wt)=>st[0]-Wt[0]);for(let st of ge)st[1]<=Ht||st[0]>=k||(st[0]>Ht&&Ft.push([Ht,st[0]]),Ht=Math.max(Ht,st[1]));Ht<k&&Ft.push([Ht,k]);let ne=[];for(let[st,Wt]of Ft){let Jt=st,it=C+H+Math.ceil((Jt-C-H)/V+1e-6)*V;for(it-Jt<.08*V&&(it+=V);Jt<Wt-1e-4;){let xt=Math.min(it,Wt);xt-Jt>.02&&ne.push([Jt,xt]),Jt=xt,it+=V}}return ne}let z=C=>C==="d"?[0,8]:C==="wh"?[5,8]:[3,8];function mt(C){w&&(p.remove(w),w.traverse(pt=>{pt.geometry&&!at.has(pt.geometry)&&pt.geometry.dispose(),pt.isInstancedMesh&&pt.dispose()})),ot=C,w=new qe,F={},J={},ft={};let k=Ri/1e3*ot,V=gi/1e3*ot,H=wi/1e3*ot,vt={N:{fixed:"z",c:Q(wi/2)},S:{fixed:"z",c:Q(gi-wi/2)},W:{fixed:"x",c:dt(wi/2)},E:{fixed:"x",c:dt(Ri-wi/2)}};{let Rt=[[-k/2,-V/2],[k/2,-V/2],[k/2,V/2],[-k/2,V/2]],pe=[],yt=[];Rt.forEach(([Pe,ve],de)=>{let $t=Math.sign(Pe),Tt=Math.sign(ve);[[Pe+$t*1.2,ve],[Pe,ve+Tt*1.2]].forEach(([he,Le],Te)=>{let ye=(de*2+Te)/8;pe.push({x:he,y:.3,z:Le,sx:.06,sy:.6,sz:.06,t:ye}),yt.push({x:he,y:.62,z:Le,sx:.07,sy:.06,sz:.07,t:ye})})}),F.stake=new T(xe,U.wood,pe,"grow",{d:.3}),F.stakeTip=new T(xe,U.yellow,yt,"pop",{d:.3});let Dt=.5,Zt=.014;F.string=new T(xe,U.yellow,[{x:0,y:Dt,z:-V/2,sx:k+2*1.2,sy:Zt,sz:Zt,t:.2},{x:k/2,y:Dt,z:0,sx:Zt,sy:Zt,sz:V+2*1.2,t:.4},{x:0,y:Dt,z:V/2,sx:k+2*1.2,sy:Zt,sz:Zt,t:.6},{x:-k/2,y:Dt,z:0,sx:Zt,sy:Zt,sz:V+2*1.2,t:.8}],"slideX",{d:.35,cast:!1}),F.lime=new T(xe,new ss({color:15987178}),[{x:0,y:.012,z:-V/2,sx:k,sy:.01,sz:.05,t:.3},{x:k/2,y:.012,z:0,sx:.05,sy:.01,sz:V,t:.5},{x:0,y:.012,z:V/2,sx:k,sy:.01,sz:.05,t:.7},{x:-k/2,y:.012,z:0,sx:.05,sy:.01,sz:V,t:.9}],"slideX",{d:.4,cast:!1}),ft.dimW=new P(-k*.3,.5,V/2+1.2+.2),ft.dimD=new P(k/2+1.2+.2,.5,0),ft.found=new P(k/2,Ve,V/2)}J.earth=new Ue(new Hi(k+3,V+3),U.earth),J.earth.rotation.x=-Math.PI/2,J.earth.position.y=.015,J.earth.receiveShadow=!0,w.add(J.earth),J.sand=new Ue(xe,U.sand),J.sand.receiveShadow=!0,w.add(J.sand);{let pt=[],Rt=1.2*ot,pe=.6*ot,yt=k+.3,Dt=V+.3,Zt=Math.ceil(yt/Rt)+1,Pe=Math.ceil(Dt/pe);for(let ve=0;ve<Zt;ve++)for(let de=0;de<Pe;de++){let $t=de%2*Rt*.5,Tt=Math.max(-yt/2,-yt/2+ve*Rt-$t),he=Math.min(-yt/2+(ve+1)*Rt-$t,yt/2);if(he-Tt<.05)continue;let Le=-Dt/2+de*pe,Te=Math.min(Le+pe,Dt/2),ye=(Tt+he)/2,He=(Le+Te)/2;pt.push({x:ye,y:.21,z:He,sx:he-Tt-.015,sy:.1,sz:Te-Le-.015,t:kn((ye+yt/2)/yt*.75+(He+Dt/2)/Dt*.25)})}F.xps=new T(xe,U.xps,pt,"drop",{d:.12,h:1.2})}J.slab=new Ue(xe,U.concrete),J.slab.castShadow=J.slab.receiveShadow=!0,w.add(J.slab);{let pt=[],Rt=[],pe=(de,$t,Tt,he,Le)=>{let Te=Math.hypot(Tt-de,he-$t),ye=Math.max(1,Math.round(Te/Le));for(let He=0;He<=ye;He++)Rt.push([bn(de,Tt,He/ye),bn($t,he,He/ye)])},yt=k/2-H/2,Dt=V/2-H/2;pe(-yt,-Dt,yt,-Dt,2.1*ot),pe(-yt,Dt,yt,Dt,2.1*ot),pe(-yt,-Dt,-yt,Dt,2.1*ot),pe(yt,-Dt,yt,Dt,2.1*ot),pe(dt(8750),-Dt,dt(8750),Dt,2.1*ot),pe(-yt,Q(3350),dt(8750),Q(3350),2.1*ot);let Zt=new Set;Rt.forEach(([de,$t])=>{let Tt=Math.round(de*4)+":"+Math.round($t*4);Zt.has(Tt)||(Zt.add(Tt),pt.push({x:de,y:.15-1.4,z:$t,sx:.12,sy:2.8,sz:.12,t:kn((de+k/2)/k*.7+($t+V/2)/V*.3)}))}),F.piles=new T(Rn,U.pile,pt,"screw",{d:.1,h:2.6});let Pe=.25,ve=.3;F.grill=new T(xe,U.concrete,[{x:0,y:Pe,z:-Dt,sx:k,sy:ve,sz:H,t:0},{x:yt,y:Pe,z:0,sx:H,sy:ve,sz:V,t:.2},{x:0,y:Pe,z:Dt,sx:k,sy:ve,sz:H,t:.4},{x:-yt,y:Pe,z:0,sx:H,sy:ve,sz:V,t:.6},{x:dt(8750),y:Pe,z:0,sx:.3*ot,sy:ve,sz:V-H,t:.8},{x:(dt(8750)-yt)/2,y:Pe,z:Q(3350),sx:dt(8750)+yt,sy:ve,sz:.3*ot,t:.9}],"slideX",{d:.35}),J.floor=new Ue(xe,U.concrete),J.floor.castShadow=J.floor.receiveShadow=!0,w.add(J.floor)}J.office=new Ue(new Hi(1,1),U.office),J.office.rotation.x=-Math.PI/2,J.office.position.set((dt(lo[0])+dt(lo[2]))/2,Ve+.012,(Q(lo[1])+Q(lo[3]))/2),J.office.scale.set(dt(lo[2])-dt(lo[0]),Q(lo[3])-Q(lo[1]),1),w.add(J.office),ft.office=J.office.position.clone().setY(Ve+.3);let Ft=[],Ht=[],ge=(pt,Rt)=>new kt(Qe.block).multiplyScalar(.93+.09*mr(pt*.013+Rt*7.7));for(let pt=0;pt<Do;pt++){let Rt=Ve+pt*Ui+Ui/2,pe=pt%2===1;for(let yt of["N","S","W","E"]){let Dt=vt[yt],Zt,Pe;yt==="N"||yt==="S"?(Zt=pe?wi:0,Pe=pe?Ri-wi:Ri):(Zt=pe?0:wi,Pe=pe?gi:gi-wi);let ve=[],de=[];Hd.filter($t=>$t[0]===yt).forEach($t=>{let[Tt,he]=z($t[3]);pt>=Tt&&pt<=he&&ve.push([$t[1],$t[2]]),pt===he+1&&de.push([$t[1]-250,$t[2]+250])}),It(Zt,Pe,600,pe?300:0,ve.concat(de)).forEach(([$t,Tt])=>{let he=($t+Tt)/2,Le=(Tt-$t)/1e3*ot,Te=yt==="N"?he/Ri*.25:yt==="E"?.25+he/gi*.25:yt==="S"?.5+(1-he/Ri)*.25:.75+(1-he/gi)*.25,ye=kn((pt+Te*.9)/(Do+.2)),He=Dt.fixed==="z"?{x:dt(he),y:Rt,z:Dt.c,sx:Le-.01,sy:Ui-.01,sz:H,t:ye}:{x:Dt.c,y:Rt,z:Q(he),sx:H,sy:Ui-.01,sz:Le-.01,t:ye};He.c=ge(he+yt.charCodeAt(0)*97,pt),Ft.push(He)}),de.forEach(([$t,Tt])=>{let he=($t+Tt)/2,Le=(Tt-$t)/1e3*ot,Te=Dt.fixed==="z"?{x:dt(he),y:Rt,z:Dt.c,sx:Le,sy:Ui,sz:H*.98}:{x:Dt.c,y:Rt,z:Q(he),sx:H*.98,sy:Ui,sz:Le};Te.t=Ht.length%13/13,Ht.push(Te)})}My.forEach((yt,Dt)=>{let Zt=yt[2]-yt[0]>yt[3]-yt[1],Pe=Zt?yt[0]:yt[1],ve=Zt?yt[2]:yt[3],de=Zt?(yt[1]+yt[3])/2:(yt[0]+yt[2])/2,$t=[];Sy.forEach(Tt=>{Tt[0]==="h"!==Zt||Math.abs(Tt[3]-de)>60||pt<=8&&$t.push([Tt[1],Tt[1]+Tt[2]])}),It(Pe,ve,600,pe?300:0,$t).forEach(([Tt,he])=>{let Le=(Tt+he)/2,Te=(he-Tt)/1e3*ot,ye=kn((pt+.95)/(Do+.2)),He=Zt?{x:dt(Le),y:Rt,z:Q(de),sx:Te-.01,sy:Ui-.01,sz:.1*ot,t:ye}:{x:dt(de),y:Rt,z:Q(Le),sx:.1*ot,sy:Ui-.01,sz:Te-.01,t:ye};He.c=ge(Le+Dt*31,pt).multiplyScalar(1.02),Ft.push(He)})})}F.walls=new T(xe,U.block,Ft,"drop",{d:.06,h:1.4,colors:!0}),F.lintel=new T(xe,U.concrete,Ht,"drop",{d:.25,h:.8});{let pt=Ve+Do*Ui+Lo/2;F.belt=new T(xe,U.concrete,[{x:0,y:pt,z:Q(wi/2),sx:k,sy:Lo,sz:H,t:0},{x:dt(Ri-wi/2),y:pt,z:0,sx:H,sy:Lo,sz:V-2*H,t:.25},{x:0,y:pt,z:Q(gi-wi/2),sx:k,sy:Lo,sz:H,t:.5},{x:dt(wi/2),y:pt,z:0,sx:H,sy:Lo,sz:V-2*H,t:.75}],"grow",{d:.3}),ft.belt=new P(dt(Ri-wi/2),pt+.2,Q(gi-wi/2)),ft.walls=new P(dt(Ri*.62),Ve+1.6,Q(gi))}{let pt=[];for(let Rt=0;Rt<12;Rt++){let pe=gi/2e3*ot-(Rt+1)*Ui/Math.tan(Pi)-.05;if(pe<.15)break;let yt=rr+Rt*Ui+Ui/2;for(let Dt of[dt(wi/2),dt(Ri-wi/2)])It(-pe*1e3,pe*1e3,600*ot,Rt%2?300*ot:0,[]).forEach(([Zt,Pe])=>{pt.push({x:Dt,y:yt,z:(Zt+Pe)/2e3,sx:H,sy:Ui-.01,sz:(Pe-Zt)/1e3-.01,t:kn(Rt/11+(Dt>0?.04:0)),c:ge(Zt+Dt*7,Rt+20)})})}F.gable=new T(xe,U.block,pt,"drop",{d:.12,h:1,colors:!0})}let ne=gi/2e3*ot,st=(ne+zi)/Math.cos(Pi),Wt=-k/2-zi,Jt=k/2+zi,it=rr+ne*Math.tan(Pi),xt=it-(ne+zi)*Math.tan(Pi),ce=(pt,Rt)=>{let pe=pt*(ne+zi)/2;return{y:it-(ne+zi)/2*Math.tan(Pi)+Math.cos(Pi)*Rt,z:pe+pt*Math.sin(Pi)*Rt}};{let pt=[],Rt=[],pe=[],yt=[],Dt=[];for(let $t of[1,-1]){let Tt=Math.round((Jt-Wt)/.6);for(let ye=0;ye<=Tt;ye++){let He=bn(Wt+.05,Jt-.05,ye/Tt),Ze=ce($t,.1);pt.push({x:He,y:Ze.y,z:Ze.z,sx:.06,sy:.2,sz:st,rx:$t*Pi,t:kn(ye/Tt*.85+($t<0?.1:0))})}let he=.5,Le=Math.ceil((Jt-Wt)/he);for(let ye=0;ye<Le;ye++){let He=Wt+ye*he,Ze=Math.min(He+he,Jt),Wn=kn(ye/Le*.9+($t<0?.06:0)),We=ce($t,.215),Pn=ce($t,.245),In=ce($t,.27);Rt.push({x:(He+Ze)/2,y:We.y,z:We.z,sx:Ze-He-.004,sy:.02,sz:st+.06,rx:$t*Pi,t:Wn}),pe.push({x:Ze,y:Pn.y,z:Pn.z,sx:.05,sy:.055,sz:st+.06,rx:$t*Pi,t:Wn}),yt.push({x:(He+Ze)/2,y:In.y+.02,z:In.z,sx:Ze-He,sy:.08,sz:st-.35,rx:$t*Pi,t:0})}let Te=.9;for(let ye of[0,.1]){let He=$t*(ne+zi-(Te+ye)*Math.cos(Pi)),Ze=xt+(Te+ye)*Math.sin(Pi)+.3;Dt.push({x:0,y:Ze-.02,z:He,sx:k*.9,sy:.018,sz:.018,t:0})}}F.rafters=new T(xe,U.wood,pt,"drop",{d:.15,h:1.2}),F.metal=new T(xe,U.metal,Rt,"drop",{d:.14,h:1.6}),F.ribs=new T(xe,U.rib,pe,"drop",{d:.14,h:1.6,cast:!1}),F.roofSnow=new T(xe,U.roofSnow,yt,"pop",{d:.01,cast:!1}),F.guards=new T(xe,U.frame,Dt,"pop",{d:1,cast:!1});let Zt=[],Pe=[],ve=[],de=[];for(let $t of[1,-1]){Zt.push({x:0,y:xt+.08,z:$t*(ne+zi+.02),sx:Jt-Wt+.06,sy:.24,sz:.04,t:0}),Pe.push({x:0,y:xt-.03,z:$t*(ne+zi/2+.03),sx:Jt-Wt,sy:.02,sz:zi-.02,t:0}),ve.push({x:0,y:xt+.02,z:$t*(ne+zi+.12),sx:Jt-Wt+.1,sy:.12,sz:.14,t:0});for(let Tt of[-1,1])de.push({x:Tt*(k/2+.15),y:(xt+.02)/2,z:$t*(ne+zi+.12),sx:.09,sy:xt+.02,sz:.09,t:0})}for(let $t of[Wt-.02,Jt+.02])for(let Tt of[1,-1]){let he=ce(Tt,.1);Zt.push({x:$t,y:he.y,z:he.z,sx:.04,sy:.28,sz:st+.05,rx:Tt*Pi,t:0});let Le=ce(Tt,-.02);Pe.push({x:$t+Math.sign($t)*-.25,y:Le.y,z:Le.z,sx:.48,sy:.02,sz:st,rx:Tt*Pi,t:0})}F.fascia=new T(xe,U.frame,Zt,"pop",{d:1}),F.soffit=new T(xe,U.soffit,Pe,"pop",{d:1,cast:!1}),F.gutter=new T(xe,U.frame,ve,"pop",{d:1,cast:!1}),F.pipes=new T(Rn,U.frame,de,"grow",{d:1}),J.ridge=new Ue(xe,U.metal),J.ridge.position.set(0,it+.26,0),J.ridge.rotation.x=Math.PI/4,J.ridge.userData.size=[Jt-Wt,.24,.24],J.ridge.castShadow=!0,w.add(J.ridge),ft.roof=new P(-k*.18,it-.6,ne*.45)}{let pt=[],Rt=[],pe=[],yt=[],Dt=[],Zt=[],Pe=[];Hd.forEach(([ve,de,$t,Tt])=>{let[he,Le]=z(Tt),Te=Ve+he*Ui,ye=Ve+(Le+1)*Ui,He=(de+$t)/2,Ze=($t-de)/1e3*ot,Wn=vt[ve],We=ve==="N"||ve==="W"?-1:1,Pn=H*.12*We,In=.065,Nn=(hs,Zs,Ks)=>Wn.fixed==="z"?{x:dt(He)+hs,y:Zs,z:Wn.c+(Ks===void 0?Pn:Ks)}:{x:Wn.c+(Ks===void 0?Pn:Ks),y:Zs,z:Q(He)+hs},Vn=(hs,Zs,Ks)=>Wn.fixed==="z"?{sx:hs,sy:Zs,sz:Ks||.1}:{sx:Ks||.1,sy:Zs,sz:hs},pi=kn(pt.length/80),qs=(hs,Zs,Ks,$l)=>pt.push(Object.assign(Nn(hs,Zs),Vn(Ks,$l),{t:pi}));qs(0,ye-In/2,Ze,In),qs(0,Te+In/2,Ze,In),qs(-Ze/2+In/2,(Te+ye)/2,In,ye-Te),qs(Ze/2-In/2,(Te+ye)/2,In,ye-Te),Tt!=="d"&&Ze>1.1&&qs(0,(Te+ye)/2,In*.8,ye-Te),Tt==="w"&&qs(0,Te+(ye-Te)*.72,Ze,In*.7),Tt==="d"&&Ze>1.2&&qs(0,(Te+ye)/2,In,ye-Te);let Ys=Object.assign(Nn(0,(Te+ye)/2),Vn(Ze-.06,ye-Te-.06,.03),{t:pi,door:Tt==="d"&&Ze<1.2});if(Ys.door?yt.push(Ys):(Tt==="d"&&(Ys.terraceDoor=!0),ve==="S"&&Tt==="w"&&(Ys.southWin=Ze),Rt.push(Ys)),Tt!=="d"&&pe.push(Object.assign(Nn(0,Te-.02,We*(H/2+.11)),Vn(Ze+.1,.03,.2),{t:pi})),Ys.door){Dt.push(Object.assign(Nn(Ze*.36,Ve+1.05,Pn+We*.06),Vn(.04,.45,.04),{t:pi}));for(let hs of[-1,1])Pe.push(Object.assign(Nn(hs*(Ze/2+.35),Ve+2.05,We*(H/2+.12)),Vn(.14,.26,.14),{t:pi})),Zt.push(Object.assign(Nn(hs*(Ze/2+.35),Ve+1.95,We*(H/2+.17)),Vn(.09,.12,.05),{t:pi}))}Tt==="d"&&Ze>1.2&&(Pe.push(Object.assign(Nn(Ze/2+.4,Ve+2.05,We*(H/2+.12)),Vn(.14,.26,.14),{t:pi})),Zt.push(Object.assign(Nn(Ze/2+.4,Ve+1.95,We*(H/2+.17)),Vn(.09,.12,.05),{t:pi})))}),F.frames=new T(xe,U.frame,pt,"pop",{d:.2}),F.glass=new T(xe,U.glass,Rt,"pop",{d:.2,cast:!1}),F.door=new T(xe,U.frame,yt,"pop",{d:.5}),F.handle=new T(xe,U.chrome,Dt,"pop",{d:.5,cast:!1}),F.sill=new T(xe,U.sill,pe,"pop",{d:.3}),F.lampBody=new T(xe,U.frame,Pe,"pop",{d:.5,cast:!1}),F.lamp=new T(xe,U.lamp,Zt,"pop",{d:.5,cast:!1}),J.glows=new qe,Rt.concat(Zt).forEach((ve,de)=>{let $t=de>=Rt.length,Tt=new ma(new yo({map:wt,color:16777215,transparent:!0,opacity:0,depthWrite:!1,blending:io,fog:!1})),he=$t?1.4:Math.max(ve.sx,ve.sz,.8)*2.2;Tt.scale.set(he,he*.9,1),Tt.position.set(ve.x,ve.y,ve.z),Tt.userData.lamp=$t,J.glows.add(Tt)}),w.add(J.glows)}{let pt=H/2+.035,Rt=.07,pe=[],yt=[];for(let Zt of["N","S","W","E"]){let Pe=vt[Zt],ve=Zt==="N"||Zt==="W"?-1:1,de=Zt==="N"||Zt==="S",$t=de?-Rt*1e3/ot:wi,Tt=de?Ri+Rt*1e3/ot:gi-wi,he=Hd.filter(Te=>Te[0]===Zt),Le=[0,3,5,9,Do];for(let Te=0;Te<Le.length-1;Te++){let ye=Le[Te],He=Le[Te+1],Ze=[];he.forEach(Wn=>{let[We,Pn]=z(Wn[3]);We<He&&Pn+1>ye&&Ze.push([Wn[1],Wn[2]])}),It($t,Tt,1e9,0,Ze).forEach(([Wn,We])=>{let Pn=(Wn+We)/2,In=(We-Wn)/1e3*ot,Nn=Ve+ye*Ui+(ye===0?.04:0),Vn=Ve+He*Ui+(He===Do?Lo:0);pe.push(de?{x:dt(Pn),y:(Nn+Vn)/2,z:Pe.c+ve*pt,sx:In,sy:Vn-Nn,sz:Rt}:{x:Pe.c+ve*pt,y:(Nn+Vn)/2,z:Q(Pn),sx:Rt,sy:Vn-Nn,sz:In})})}he.forEach(([,Te,ye,He])=>{let[Ze,Wn]=z(He),We=Ve+Ze*Ui,Pn=Ve+(Wn+1)*Ui,In=H*.38,Nn=Pe.c+ve*(H/2-In/2+.035);for(let qs of[Te,ye])pe.push(de?{x:dt(qs),y:(We+Pn)/2,z:Nn,sx:.03,sy:Pn-We,sz:In}:{x:Nn,y:(We+Pn)/2,z:Q(qs),sx:In,sy:Pn-We,sz:.03});let Vn=(Te+ye)/2,pi=(ye-Te)/1e3*ot;pe.push(de?{x:dt(Vn),y:Pn-.015,z:Nn,sx:pi,sy:.03,sz:In}:{x:Nn,y:Pn-.015,z:Q(Vn),sx:In,sy:.03,sz:pi})}),yt.push(de?{x:0,y:Ve/2+.02,z:Pe.c+ve*pt,sx:k+2*Rt,sy:Ve+.04,sz:Rt+.01}:{x:Pe.c+ve*pt,y:Ve/2+.02,z:0,sx:Rt+.01,sy:Ve+.04,sz:V}),yt.push(de?{x:0,y:Ve+.05,z:Pe.c+ve*(pt+.05),sx:k+2*Rt+.1,sy:.025,sz:.12}:{x:Pe.c+ve*(pt+.05),y:Ve+.05,z:0,sx:.12,sy:.025,sz:V+.1})}for(let Zt of[dt(wi/2),dt(Ri-wi/2)]){let Pe=Zt<0?-1:1;for(let ve=0;ve<24;ve++){let de=rr+ve*.125,$t=gi/2e3*ot-(ve+1)*.125/Math.tan(Pi)+.06;if($t<.05)break;pe.push({x:Zt+Pe*pt,y:de+.0625,z:0,sx:Rt,sy:.126,sz:$t*2})}}let Dt=(Zt,Pe)=>{let ve=new Ni(xe,Pe,Zt.length);return Zt.forEach((de,$t)=>{Gt.position.set(de.x,de.y,de.z),Gt.rotation.set(0,0,0),Gt.scale.set(de.sx,de.sy,de.sz),Gt.updateMatrix(),ve.setMatrixAt($t,Gt.matrix)}),ve.castShadow=ve.receiveShadow=!0,ve.frustumCulled=!1,ve};J.plaster=Dt(pe,U.plaster),J.plinth=Dt(yt,U.plinth),w.add(J.plaster,J.plinth),ft.plaster=new P(dt(Ri),Ve+1.9,Q(gi*.3))}{let pt=[],Rt=dt(Lr[0]),pe=dt(Lr[2]),yt=Q(Lr[1]),Dt=Q(Lr[3]),Zt=Math.round((Dt-yt)/.15);for(let We=0;We<Zt;We++){let Pn=yt+(We+.5)*(Dt-yt)/Zt;pt.push({x:(Rt+pe)/2,y:Ve-.06,z:Pn,sx:pe-Rt,sy:.04,sz:(Dt-yt)/Zt-.012,t:We/Zt,c:new kt(Qe.deck).multiplyScalar(.9+mr(We*3.3)*.2)})}for(let We=0;We<2;We++)pt.push({x:(Rt+pe)/2,y:(Ve-.08)*(1-We*.5)/2,z:Dt+.17+We*.32,sx:1.8*ot,sy:(Ve-.08)*(1-We*.5),sz:.32,t:1,c:Qe.deck.clone()});F.deck=new T(xe,U.deck,pt,"slideX",{d:.25,colors:!0});let Pe=[],ve=[],de=Ve-.04,$t=.9,Tt=(Rt+pe)/2,he=.95*ot,Le=(We,Pn,In,Nn,Vn)=>{for(let pi=0;pi<=Vn;pi++)Pe.push({x:bn(We,In,pi/Vn),y:de+$t/2,z:bn(Pn,Nn,pi/Vn),sx:.07,sy:$t,sz:.07,t:pi/Vn})};Le(Rt+.05,Dt-.05,Tt-he,Dt-.05,3),Le(Tt+he,Dt-.05,pe-.05,Dt-.05,2),Le(Rt+.05,yt+.3,Rt+.05,Dt-.05,2);let Te=(We,Pn,In,Nn)=>{let Vn=Math.hypot(In-We,Nn-Pn),pi=Math.atan2(In-We,Nn-Pn);Pe.push({x:(We+In)/2,y:de+$t,z:(Pn+Nn)/2,sx:.06,sy:.07,sz:Vn,ry:pi,t:1}),ve.push({x:(We+In)/2,y:de+$t+.06,z:(Pn+Nn)/2,sx:.1,sy:.05,sz:Vn,ry:pi,t:0})};Te(Rt+.05,Dt-.05,Tt-he,Dt-.05),Te(Tt+he,Dt-.05,pe-.05,Dt-.05),Te(Rt+.05,yt+.3,Rt+.05,Dt-.05),F.rail=new T(xe,U.deck,Pe.map(We=>Object.assign(We,{c:Qe.deck.clone().multiplyScalar(.85)})),"grow",{d:.3,colors:!0}),F.railSnow=new T(xe,U.roofSnow,ve,"pop",{d:1,cast:!1}),J.deckBase=new Ue(xe,U.concrete),J.deckBase.position.set((Rt+pe)/2,(Ve-.08)/2,(yt+Dt)/2),J.deckBase.userData.size=[pe-Rt-.1,Ve-.08,Dt-yt-.1],J.deckBase.castShadow=J.deckBase.receiveShadow=!0,w.add(J.deckBase),ft.terrace=new P((Rt+pe)/2,Ve+.1,Dt),L.position.set(dt(5600),Ve+2.2,Q(gi)+.6);let ye=dt(Io[0]),He=dt(Io[2]),Ze=Q(Io[1]),Wn=Q(Io[3]);F.porch=new T(xe,U.concrete,[{x:(ye+He)/2,y:(Ve-.02)/2,z:(Ze+Wn)/2,sx:He-ye,sy:Ve-.02,sz:Wn-Ze,t:0},{x:(ye+He)/2,y:(Ve-.2)/2,z:Ze-.17,sx:He-ye-.3,sy:Ve-.2,sz:.34,t:.15},{x:(ye+He)/2,y:(Ve-.3)/2,z:Ze-.47,sx:He-ye-.6,sy:Ve-.3,sz:.3,t:.25}],"grow",{d:.4}),F.porchPost=new T(xe,U.post,[{x:ye+.1,y:Ve+1.25,z:Ze+.1,sx:.1,sy:2.5,sz:.1,t:.35},{x:He-.1,y:Ve+1.25,z:Ze+.1,sx:.1,sy:2.5,sz:.1,t:.45}],"grow",{d:.4}),F.canopy=new T(xe,U.metal,[{x:(ye+He)/2,y:Ve+2.6,z:(Ze+Wn)/2-.15,sx:He-ye+.5,sy:.08,sz:Wn-Ze+.6,rx:-.12,t:0}],"pop",{d:1}),O.position.set((ye+He)/2,Ve+2.2,Ze+.3),ft.porch=new P(He+.4,Ve+2.6,Ze)}{let pt=k/2,Rt=V/2,pe=.03,yt=rr,Dt=rr+ne*Math.tan(Pi),Zt=[],Pe=(de,$t)=>{let Tt=new P($t[0]-de[0],$t[1]-de[1],$t[2]-de[2]),he=Tt.length();Tt.normalize();let Le=Math.max(1,Math.floor(he/.62));for(let Te=0;Te<Le;Te++){let ye=(Te+.3)*(he/Le),He=new P(de[0],de[1],de[2]).addScaledVector(Tt,ye),Ze=Math.atan2(Tt.x,Tt.z),Wn=-Math.asin(ui.clamp(Tt.y,-1,1));Zt.push({x:He.x,y:He.y,z:He.z,sx:.04,sy:.04,sz:Math.min(.36,he/Le*.6),ry:Ze,rx:Wn,t:0})}},ve=[[-pt,Rt],[pt,Rt],[pt,-Rt],[-pt,-Rt]];for(let de=0;de<4;de++){let $t=ve[de],Tt=ve[(de+1)%4];Pe([$t[0],pe,$t[1]],[Tt[0],pe,Tt[1]]),Pe([$t[0],yt,$t[1]],[Tt[0],yt,Tt[1]]),Pe([$t[0],pe,$t[1]],[$t[0],yt,$t[1]])}Pe([-pt,Dt,0],[pt,Dt,0]);for(let de of[-pt,pt])Pe([de,yt,-Rt],[de,Dt,0]),Pe([de,yt,Rt],[de,Dt,0]);U.ghost=U.ghost||new ss({color:2369066,transparent:!0,opacity:.55,depthWrite:!1}),F.ghost=new T(xe,U.ghost,Zt,"pop",{d:1,cast:!1,receive:!1}),J.ghost=F.ghost.mesh}Object.values(F).forEach(pt=>w.add(pt.mesh)),Oe.scale.set(k*1.9,V*2.1,1),p.add(w),jt(),ri(),typeof qn!="undefined"&&(qn.life={az:-6,pol:69,r:17.5+5*ot,ty:1.9,tx:dt(5300),tz:Q(Lr[3])-.6,abs:!0}),Xn.layout({Wm:k,Dm:V,terr:{x0:dt(Lr[0]),x1:dt(Lr[2]),z0:Q(Lr[1]),z1:Q(Lr[3]),y:Ve-.04}}),an.uZone.value=[0,0,k/2+4,V/2+4],an.uHouse.value=[0,(-V/2-1.9+V/2+2.9)/2,k/2+.3,(V+4.8)/2],K=!0,Zi(!0)}let ht=null;function jt(){ht&&p.remove(ht),ht=new qe;let C=Ri/1e3*ot,k=gi/1e3*ot,V=Math.max(14,C/2+8),H=-(k/2+12),vt=k/2+12.5,Ft=[],Ht=[],ge=[],ne=[dt(3500)-1.4,dt(3500)+1.4],st=(Tt,he,Le,Te,ye,He)=>{let Ze=Math.hypot(Le-Tt,Te-he),Wn=Math.ceil(Ze/2.5),We=he===Te;for(let Pn=0;Pn<=Wn;Pn++){let In=Pn/Wn,Nn=bn(Tt,Le,In),Vn=bn(he,Te,In),pi=bn(ye,He,In);if(We&&he===H&&Nn>ne[0]&&Nn<ne[1]||Ft.push({x:Nn,y:.8,z:Vn,sx:.08,sy:1.6,sz:.08,t:pi}),Pn===Wn)continue;let Ys=bn(Tt,Le,(Pn+1)/Wn),hs=bn(he,Te,(Pn+1)/Wn),Zs=(Nn+Ys)/2;if(We&&he===H&&Zs>ne[0]-1.25&&Zs<ne[1]+1.25)continue;for(let Go of[.35,1.2])Ht.push({x:Zs,y:Go,z:(Vn+hs)/2,sx:We?Math.abs(Ys-Nn):.04,sy:.05,sz:We?.04:Math.abs(hs-Vn),t:pi});let Ks=Math.hypot(Ys-Nn,hs-Vn),$l=Math.floor(Ks/.17);for(let Go=0;Go<$l;Go++){let Zd=(Go+.5)/$l,f0=bn(Nn,Ys,Zd),p0=bn(Vn,hs,Zd),Kd=1.42+Go%2*.04;ge.push({x:f0+(We?0:.03),y:.12+Kd/2,z:p0+(We?.03:0),sx:We?.09:.02,sy:Kd,sz:We?.02:.09,t:kn(pi+.01)})}}};st(-V,vt,V,vt,0,.25),st(V,vt,V,H,.25,.5),st(V,H,-V,H,.5,.75),st(-V,H,-V,vt,.75,1),F.fencePost=new T(xe,U.post,Ft,"grow",{d:.05}),F.fenceRail=new T(xe,U.post,Ht,"grow",{d:.05,cast:!1}),F.picket=new T(xe,U.picket,ge,"grow",{d:.04});let Wt=[],Jt=Q(Io[1])-.75,it=0;for(let Tt=H+.3;Tt<Jt;Tt+=.54){for(let he of[-.27,.27])Wt.push({x:dt(3500)+he,y:.03,z:Tt,sx:.5,sy:.06,sz:.5,t:0,c:new kt(Qe.paver).multiplyScalar(.9+mr(it*1.7)*.18)});it++}Wt.forEach((Tt,he)=>Tt.t=he/Wt.length),F.paver=new T(xe,U.paver,Wt,"drop",{d:.15,h:.5,cast:!1,colors:!0});let xt=[],ce=[];for(let Tt=0;Tt<4;Tt++){let he=bn(H+2,Jt-1,Tt/3),Le=dt(3500)+(Tt%2?.85:-.85);xt.push({x:Le,y:.3,z:he,sx:.1,sy:.6,sz:.1,t:Tt/4}),ce.push({x:Le,y:.56,z:he,sx:.12,sy:.08,sz:.12,t:Tt/4})}F.bollard=new T(Rn,U.post,xt,"grow",{d:.4,cast:!1}),F.bollardTop=new T(Rn,U.lamp,ce,"pop",{d:.4,cast:!1}),J.bolGlow=new qe,ce.forEach(Tt=>{let he=new ma(new yo({map:wt,transparent:!0,opacity:0,depthWrite:!1,blending:io,fog:!1}));he.scale.set(1.2,1.2,1),he.position.set(Tt.x,Tt.y,Tt.z),J.bolGlow.add(he)}),ht.add(J.bolGlow);let pt=[],Rt=[],pe=[],yt=[],Dt=[],Zt=[[-V+2.2,-3.5,9],[-V+3.5,H+4,11],[V-2.5,H+3,10.5],[-V+1.8,H+8.5,8],[V-1.8,-6.5,7.5],[-V+6.5,H+1.8,7],[1.5,H+2.2,9],[V-5,H+1.5,8]],Pe=[[V-3.2,-1.2,9],[-V+3.2,2.8,8.5],[C/2+3.4,H+4.5,9.5],[-V+2.6,vt-2.2,7.5],[V-2.4,4.6,8]];ls={SP:Zt.slice(),BT:Pe.slice()},Zt.forEach(([Tt,he,Le],Te)=>{let ye={x:Tt,y:0,z:he,sx:Le*.95,sy:Le,sz:Le*.95,ry:Te*1.3,t:Te/Zt.length};(Te%2?Rt:pt).push(ye)}),Pe.forEach(([Tt,he,Le],Te)=>{let ye={x:Tt,y:0,z:he,sx:Le,sy:Le,sz:Le,ry:Te*2.1,t:kn(.25+Te/Pe.length*.6)};pe.push(ye),yt.push(Object.assign({},ye))});let ve=[[-C/2-1.2,-k/2+1],[-C/2-1.3,2.5],[C/2+1.2,-2],[C/2+1.3,1.8],[dt(2e3),Q(Io[1])-.3],[dt(5200),Q(Io[1])-.2],[-V+1,vt-1],[V-1,vt-1.2],[V-1,0],[-V+1,-8],[dt(6500),k/2+1.1],[dt(9e3),k/2+1.2],[dt(11500),k/2+1.1]];ve.forEach(([Tt,he],Le)=>{let Te=.9+mr(Le*2.7)*.6;Dt.push({x:Tt,y:0,z:he,sx:Te,sy:Te*.85,sz:Te,ry:Le,t:kn(.4+Le/ve.length*.55)})}),F.sprA=new T(Dn[0],U.spruce,pt,"growBase",{d:.3}),F.sprB=new T(Dn[1],U.spruce,Rt,"growBase",{d:.3}),F.birchT=new T(hn,U.trunk,pe,"growBase",{d:.3}),F.birchC=new T(Yn,U.leaf,yt,"growBase",{d:.3}),F.birchW=new T($n,U.twig,yt.map(Tt=>Object.assign({},Tt)),"growBase",{d:.3,cast:!1}),F.birchH=new T(jn,U.haze,yt.map(Tt=>Object.assign({},Tt)),"growBase",{d:.3,cast:!1}),F.bush=new T(Gn,U.bush,Dt,"growBase",{d:.3});let de=new Hi(V*2,vt-H);de.rotateX(-Math.PI/2),J.lawn=new Ue(de,new Yt({color:Qe.grass.clone(),roughness:1,transparent:!0,opacity:0,polygonOffset:!0,polygonOffsetFactor:-1,depthWrite:!1})),J.lawn.position.set(0,.01,(H+vt)/2),J.lawn.receiveShadow=!0,ht.add(J.lawn);let $t=new Ue(new Hi(400,4.2),new Yt({color:Ut("#BDB3A0"),roughness:1,polygonOffset:!0,polygonOffsetFactor:-1}));$t.rotation.x=-Math.PI/2,$t.position.set(0,.03,H-3.4),$t.receiveShadow=!0,ht.add($t),["fencePost","fenceRail","picket","paver","bollard","bollardTop","sprA","sprB","birchT","birchC","birchW","birchH","bush"].forEach(Tt=>ht.add(F[Tt].mesh)),an.uPath.value=[dt(3500),(H+Jt)/2,.6,(Jt-H)/2+.4],ft.site=new P(V,1.6,vt),p.add(ht)}let Lt=null,Ot={parkZ:-1,roadZ:-20},oe=t0(U.block,U.film);p.add(oe.group);let Ye=0,Nt=[],Ie=[],en=[],Xt=null,Ge=null;function ri(){Lt&&p.remove(Lt),Lt=new qe;let C=Ri/1e3*ot,k=gi/1e3*ot,V=C/2+2,H=1.7;Ie=[0,1,2,3].map(vt=>new P(V+vt%2*1.5,0,H-Math.floor(vt/2)*1.4)),Nt=Ie.map(vt=>{let Ft=Vl(U.wood,U.block,U.film);return Ft.position.copy(vt),Ft.visible=!1,Lt.add(Ft),Ft}),en=[2.4,.8,-.8,-2.4].map(vt=>new P(C/2-wi/2e3*1,0,vt*Math.min(1,k/10))),Xt||(Xt=Vl(U.wood,U.block,U.film),Xt.visible=!1,p.add(Xt)),Ge||(Ge=Vl(U.wood,U.block,U.film).userData.stack,Ge.visible=!1,p.add(Ge)),oe.setBase(C/2+6.6),Ot={parkZ:-1,roadZ:-(k/2+12)-3.4},p.add(Lt)}let Xn=e0();p.add(Xn.group),Xn.setShadows(!1);{let C=Xn.group.getObjectByName("car");C&&(C.visible=!0),nt(Xn.group),C&&(C.visible=!1)}let Gs=s?380:700,Vs=new On,Nr=new Float32Array(Gs*3),Ur=new Float32Array(Gs);for(let C=0;C<Gs;C++)Nr[C*3]=(Math.random()-.5)*50,Nr[C*3+1]=Math.random()*18,Nr[C*3+2]=(Math.random()-.5)*50,Ur[C]=.6+Math.random()*.8;Vs.setAttribute("position",new $e(Nr,3));let _s=new Ar({size:.16,map:Me,transparent:!0,opacity:0,depthWrite:!1,color:16777215}),ki=new Jr(Vs,_s);ki.frustumCulled=!1,p.add(ki);let xi=90,Kn=new On,No=new Float32Array(xi*3),Fr=new Float32Array(xi);for(let C=0;C<xi;C++)Fr[C]=Math.random();Kn.setAttribute("position",new $e(No,3));let co=new Ar({size:.9,map:Me,transparent:!0,opacity:0,depthWrite:!1,color:Ut("#CFC6B6")}),bs=new Jr(Kn,co);bs.frustumCulled=!1,p.add(bs);let di=null,fi=0;function Hs(){if(fi<2)return;Y.material.color.copy(tt.color).multiplyScalar(.7);let C=q.fromScene(ct,.02);di&&di.dispose(),di=C,p.environment=C.texture,p.environmentIntensity=.6,K=!0}let or=(C,k)=>window.requestIdleCallback?window.requestIdleCallback(C,{timeout:k||1200}):setTimeout(C,60);function ho(){if(fi||/[?&]envstub/.test(location.search))return;fi=1;let C=[];try{C=ut(()=>q.fromScene(ct,.02).dispose())}catch{}let k=()=>{fi=2;try{Hs(),G.dispose()}catch{}};Promise.all(C).then(()=>or(k),()=>or(k))}let _i=[["mark",1.4],["fam",1],["famGo",14],["dig",.6],["truckIn",2.6],["yard",6],["sand",.8],["xps",1.4],["piles",2.2],["grill",1.2],["slab",1.4],["floor",.6],["walls",8],["truckOut",2.6],["lintel",.6],["belt",.8],["gable",1],["rafters",1.1],["metal",1.4],["win",.9],["plaster",1.6],["porch",.8],["deck",.9],["lawn",1],["path",.7],["fence",1.8],["trees",1.4],["season",1.4],["gold",1.6],["dusk",1.8],["light",1.2],["door",.9],["wopen",1.2],["life",2.4]],Is=Object.fromEntries(_i),Yi={mark:"area",fam:"area",famGo:"base",truckIn:"base",truckOut:"pack",gold:"final",door:"final",wopen:"final",life:"final",dig:"base",yard:"base",sand:"base",xps:"base",piles:"base",grill:"base",slab:"base",floor:"base",walls:"pack",lintel:"pack",belt:"pack",gable:"pack",rafters:"pack",metal:"pack",win:"pack",plaster:"pack",porch:"pack",deck:"pack",lawn:"site",path:"site",fence:"site",trees:"site",season:"start",dusk:"final",light:"final"},f={};_i.forEach(([C])=>f[C]=0),f.snow=0,f.autumn=0,f.spring=0;let N=Object.assign({},f),K=!0,$=3,j=new kt,Qt=new kt,Et={day:{top:Ut("#6F90B2"),hor:Ut("#F1D9BA"),sun:Ut("#FFD7A6"),sunI:3,hemiS:Ut("#B7CBE3"),hemiG:Ut("#9C8F78"),hemiI:1.15,fog:Ut("#E9D6BE")},winter:{top:Ut("#8FA8C2"),hor:Ut("#E6EBEF"),sun:Ut("#FFF1E0"),sunI:2.3,hemiS:Ut("#CFDDEA"),hemiG:Ut("#A9AEB4"),hemiI:1.3,fog:Ut("#E4E9ED")},autumn:{top:Ut("#8EA2B6"),hor:Ut("#EED6B4"),sun:Ut("#FFD49C"),sunI:2.8,hemiS:Ut("#C9D2DA"),hemiG:Ut("#8E7656"),hemiI:1.1,fog:Ut("#E8D5BA")},spring:{top:Ut("#5E95D0"),hor:Ut("#DDE9F0"),sun:Ut("#FFF3DC"),sunI:3.4,hemiS:Ut("#BFD8F0"),hemiG:Ut("#7E9A55"),hemiI:1.15,fog:Ut("#DCE6EA")},gold:{top:Ut("#5D7FAA"),hor:Ut("#F7C487"),sun:Ut("#FFB766"),sunI:3.4,hemiS:Ut("#B4BFD6"),hemiG:Ut("#9A7A52"),hemiI:.95,fog:Ut("#EFC9A0")},duskWarm:{top:Ut("#2C416D"),hor:Ut("#F0A062"),sun:Ut("#FF9A50"),sunI:1.3,hemiS:Ut("#7F95C2"),hemiG:Ut("#4A4440"),hemiI:.8,fog:Ut("#B08A7E")},duskCold:{top:Ut("#121F3B"),hor:Ut("#4F6E9E"),sun:Ut("#8EA8DA"),sunI:.55,hemiS:Ut("#6886BC"),hemiG:Ut("#2B3448"),hemiI:.95,fog:Ut("#3E5276")}},St={top:new kt,hor:new kt,sun:new kt,hemiS:new kt,hemiG:new kt,fog:new kt,sunI:0,hemiI:0},Bt={top:new kt,hor:new kt,sun:new kt,hemiS:new kt,hemiG:new kt,fog:new kt,sunI:0,hemiI:0};function qt(C,k,V){V<=0||(C.top.lerp(k.top,V),C.hor.lerp(k.hor,V),C.sun.lerp(k.sun,V),C.hemiS.lerp(k.hemiS,V),C.hemiG.lerp(k.hemiG,V),C.fog.lerp(k.fog,V),C.sunI=bn(C.sunI,k.sunI,V),C.hemiI=bn(C.hemiI,k.hemiI,V))}function Be(C,k){C.top.copy(k.top),C.hor.copy(k.hor),C.sun.copy(k.sun),C.hemiS.copy(k.hemiS),C.hemiG.copy(k.hemiG),C.fog.copy(k.fog),C.sunI=k.sunI,C.hemiI=k.hemiI}function be(C){Be(Bt,Et.day),qt(Bt,Et.spring,f.spring*f.season),qt(Bt,Et.autumn,f.autumn*f.season),qt(Bt,Et.winter,f.snow*f.season),Be(St,Et.duskWarm),qt(St,Et.duskCold,C),qt(Bt,Et.gold,f.gold),qt(Bt,St,f.dusk)}let _e=new As,je=new P,Hn=new P,Ln=new P,wn=new P,oi=null,se=C=>C<=0?0:C>=1?1:C*C*(3-2*C),Qn=1.19;function un(){let C=f.yard,k=f.walls,V=k>=.999&&C<.98||f.lawn>.5,H=it=>C>=(it+.86)/4,vt=it=>C>=(it+.27)/4,Ft=it=>k>=(it+.3)/4,Ht=it=>k>=(it+.9)/4;Nt.forEach((it,xt)=>{it.visible=H(xt)&&!V,it.userData.stack.visible=!Ft(xt),it.userData.film.visible=!Ft(xt)});let ge=oe.pose(f.truckIn,f.truckOut,Ot.parkZ,Ot.roadZ);oe.cargoVis(it=>!vt(it));let ne=Ve+(rr-Ve)*k;wn.set(Ie[0].x+.75,4.2,Ie[0].z-.7);let st=wn,Wt=1.8;Xt.visible=!1,Ge.visible=!1;let Jt=(it,xt,ce,pt)=>{let Rt=(pe,yt)=>yt.set(pe.x,Math.max(pt,pe.y+1),pe.z);return it<.18?je.lerpVectors(wn,Rt(xt,Hn),se(it/.18)):it<.3?je.lerpVectors(Rt(xt,Hn),xt,se((it-.18)/.12)):it<.4?je.lerpVectors(xt,Rt(xt,Hn),se((it-.3)/.1)):it<.75?je.lerpVectors(Rt(xt,Hn),Rt(ce,Ln),se((it-.4)/.35)):it<.88?je.lerpVectors(Rt(ce,Ln),ce,se((it-.75)/.13)):je.lerpVectors(ce,Rt(ce,Ln),se((it-.88)/.12)).lerp(wn,se((it-.94)/.06))};if(C>.001&&C<.999&&k<.001){let it=Math.min(3,Math.floor(C*4)),xt=C*4-it,ce=oe.bedSlot(it,new P);ce.y+=Qn;let pt=Ie[it].clone();pt.y+=Qn,st=Jt(xt,ce,pt,ce.y+.9),xt>=.27&&xt<.86&&(Xt.visible=!0,Xt.userData.film.visible=!0,Xt.userData.stack.visible=!0)}else if(k>.001&&k<.999){let it=Math.min(3,Math.floor(k*4)),xt=k*4-it,ce=Ie[it].clone();ce.y+=Qn;let pt=en[it].clone();pt.y=ne+1.05,st=Jt(xt,ce,pt,ne+1.05+.7),xt>=.3&&xt<.9&&(Ge.visible=!0),Wt=Math.max(1.8,ne+2.6-st.y)}if(oe.aim(st,Wt,ge),oi={target:st.toArray().map(it=>+it.toFixed(3)),hook:oe.hookPoint(Hn).toArray().map(it=>+it.toFixed(3))},Xt.visible||Ge.visible){let it=oe.hookPoint(Ln);Xt.visible&&Xt.position.set(it.x,it.y-Qn,it.z),Ge.visible&&Ge.position.set(it.x,it.y-Qn+.14,it.z)}oe.group.visible&&vi()&&Ye++}let Si=new As;function vi(){if(!oe.group.visible)return!1;let C=Ri/1e3*ot,k=gi/1e3*ot,V=f.rafters>.01?rr+k/2*Math.tan(Pi)+.5:Ve+(rr-Ve)*f.walls+.15,H=f.rafters>.01?zi+.2:.1;return Si.min.set(-C/2-H,0,-k/2-H),Si.max.set(C/2+H,V,k/2+H),oe.boomPoints().some(vt=>Si.containsPoint(vt))}let yi=null;function Ds(){let C=f.win>.99?ao(f.wopen):0,k=F.glass?F.glass.items.filter(H=>H.southWin):[];if((!yi||yi.userData.n!==k.length*2||yi.parent!==w)&&(yi&&w.remove(yi),yi=new Ni(xe,U.glass,Math.max(1,k.length*2)),yi.userData.n=k.length*2,yi.frustumCulled=!1,w.add(yi)),yi.visible=C>.001,!yi.visible)return;let V=0;for(F.glass.items.forEach((H,vt)=>{if(!H.southWin)return;Gt.position.set(0,-10,0),Gt.scale.set(0,0,0),Gt.rotation.set(0,0,0),Gt.updateMatrix(),F.glass.mesh.setMatrixAt(vt,Gt.matrix),F.glass.mesh.instanceMatrix.needsUpdate=!0,F.glass.last=-1;let Ft=H.southWin>1.1,Ht=Ft?H.sx/2:H.sx,ge=1.15*C;for(let ne of Ft?[-1,1]:[-1]){let st=H.x+ne*H.sx/2;Gt.position.set(st-ne*Math.cos(ge)*Ht/2,H.y,H.z+Math.sin(ge)*Ht/2+.02),Gt.rotation.set(0,ne*ge,0),Gt.scale.set(Ht-.02,H.sy,H.sz),Gt.updateMatrix(),yi.setMatrixAt(V++,Gt.matrix)}});V<yi.userData.n;V++)Gt.scale.set(0,0,0),Gt.updateMatrix(),yi.setMatrixAt(V,Gt.matrix);yi.instanceMatrix.needsUpdate=!0}let ls=null,ln=new Map,Jn=new P,$i=new P,Bn=new P,ai=new Je;function ws(C){if(!ls||!F.sprA||!(ji||ln.size>0))return;let V=Ri/1e3*ot,H=gi/1e3*ot,vt=[[0,2.2,0],[V*.35,2,0],[-V*.35,2,0],[0,4.5,0],[0,1.2,H*.35],[0,1.2,-H*.35]],Ft=(ge,ne,st)=>{Bn.set(ge,st*.55,ne);let Wt=st*.34;for(let Jt of vt){Jn.copy(M.position),$i.set(Jt[0],Jt[1],Jt[2]);let it=$i.sub(Jn),xt=it.lengthSq(),ce=Math.max(0,Math.min(1,Bn.clone().sub(Jn).dot(it)/xt));if(Jn.addScaledVector(it,ce).distanceTo(Bn)<Wt)return!0}return!1},Ht=[];ls.SP.forEach(([ge,ne,st],Wt)=>Ht.push({key:"s"+Wt,x:ge,z:ne,h:st,parts:[[Wt%2?F.sprB:F.sprA,Math.floor(Wt/2)]]})),ls.BT.forEach(([ge,ne,st],Wt)=>Ht.push({key:"b"+Wt,x:ge,z:ne,h:st,parts:["birchT","birchC","birchW","birchH"].map(Jt=>[F[Jt],Wt])}));for(let ge of Ht){let ne=ji&&Ft(ge.x,ge.z,ge.h)?1:0,st=ln.get(ge.key),Wt=st?st.f:0,Jt=Wt+(ne-Wt)*Math.min(1,C*3.5);!st&&Jt<.01||(st||(st={f:0,ghosts:[]},ln.set(ge.key,st)),st.f=Jt,ge.parts.forEach(([it,xt],ce)=>{if(!it||xt>=it.items.length)return;let pt=st.ghosts[ce];if(!pt){let Rt=it.mesh.material.clone();Rt.transparent=!0,Rt.depthWrite=!1,pt=new Ue(it.mesh.geometry,Rt),pt.matrixAutoUpdate=!1,pt.castShadow=!1,pt.receiveShadow=!0,p.add(pt),st.ghosts[ce]=pt,it.mesh.getMatrixAt(xt,ai),pt.userData.m=ai.clone(),pt.userData.vis=it.mesh.visible}pt.matrix.copy(pt.userData.m),pt.visible=it.mesh.visible&&Jt>.01,pt.material.opacity=1-.8*Jt,Jt>.01?(Gt.position.set(0,-50,0),Gt.scale.set(0,0,0),Gt.rotation.set(0,0,0),Gt.updateMatrix(),it.mesh.setMatrixAt(xt,Gt.matrix)):it.mesh.setMatrixAt(xt,pt.userData.m),it.mesh.instanceMatrix.needsUpdate=!0}),Jt<=.01&&(st.ghosts.forEach(it=>{it&&(p.remove(it),it.material.dispose())}),ln.delete(ge.key)))}K=!0}function Or(){let C=Ri/1e3*ot,k=gi/1e3*ot,V=rr+k/2*Math.tan(Pi)+.5;return _e.set(new P(-C/2-zi-.25,0,-k/2-zi-.3),new P(C/2+zi+.25,V,k/2+zi+.3))}function uo(C,k,V,H,vt){if(V<=.001){C.visible=!1;return}C.visible=!0;let[Ft,Ht,ge]=k;vt==="y"?(C.scale.set(Ft,Ht*V,ge),C.position.y=H+Ht*V/2):(C.scale.set(Ft*V,Ht,ge*V),C.position.y=H+Ht/2)}function Zi(C){let k=Ri/1e3*ot,V=gi/1e3*ot,H=(yt,Dt)=>F[yt].update(Dt,C);H("stake",f.mark),H("stakeTip",f.mark),H("string",kn(f.mark*1.1-.1)),H("lime",kn(f.mark*1.2-.2)),F.string.mesh.visible=F.string.mesh.visible&&f.walls<.25,F.stake.mesh.visible=F.stake.mesh.visible&&f.lawn<.3,F.stakeTip.mesh.visible=F.stakeTip.mesh.visible&&f.lawn<.3,F.lime.mesh.visible=F.lime.mesh.visible&&f.sand+f.piles<.6,U.earth.opacity=f.dig*(1-f.lawn),J.earth.visible=U.earth.opacity>.001,J.earth.scale.setScalar(.6+.4*ao(f.dig)),uo(J.sand,[k+1,.16,V+1],f.sand,0,"y"),H("xps",f.xps),uo(J.slab,[k+.1,Ve-.26,V+.1],f.slab,.26,"y"),H("piles",f.piles),H("grill",f.grill),uo(J.floor,[k-.1,.12,V-.1],f.floor,Ve-.12,"y"),H("walls",f.walls),H("lintel",f.lintel),H("belt",f.belt),H("gable",f.gable),H("rafters",f.rafters),H("metal",f.metal),H("ribs",f.metal);let vt=f.metal>.9?1:0;H("fascia",vt),H("soffit",vt),H("gutter",vt),H("pipes",vt),H("guards",vt),J.ridge.visible=f.metal>.9,J.ridge.scale.set(...J.ridge.userData.size),H("frames",f.win),H("glass",f.win),H("door",f.win),H("handle",f.win),H("sill",f.win),f.win>.99&&F.glass.items.forEach((yt,Dt)=>{if(!yt.terraceDoor)return;let Zt=ao(f.door);Gt.position.set(yt.x-yt.sx*.48*Zt,yt.y,yt.z-.06*Zt),Gt.rotation.set(0,0,0),Gt.scale.set(yt.sx,yt.sy,yt.sz),Gt.updateMatrix(),F.glass.mesh.setMatrixAt(Dt,Gt.matrix),F.glass.mesh.instanceMatrix.needsUpdate=!0,F.glass.last=-1}),Ds();let Ft=f.porch>.9?1:0;H("lampBody",Ft),H("lamp",Ft);let Ht=f.plaster;J.plaster.visible=J.plinth.visible=Ht>.001;let ge=rr+gi/2e3*ot*Math.tan(Pi)+.2;U.plaster.clippingPlanes[0].constant=bn(0,ge,ao(Ht)),Vd(U.plaster.color,j.set("#C9C2B4"),Qe.plaster,kn(Ht*1.4-.3)),H("porch",f.porch),H("porchPost",kn(f.porch*1.3-.3)),H("canopy",kn(f.porch*1.6-.6)),H("deck",f.deck),H("rail",f.deck),uo(J.deckBase,J.deckBase.userData.size,f.deck,0,"y"),U.office.opacity=.42*kn(f.walls*3)*(1-kn(f.rafters*2)),J.office.visible=U.office.opacity>.01,U.ghost.opacity=.6*(1-kn(f.walls*2.5))*(1-kn((f.slab+f.floor)*.5)),F.ghost.update(1,C),J.ghost.visible=U.ghost.opacity>.01,Oe.material.opacity=.8*kn(f.walls*2),un(),J.lawn.material.opacity=f.lawn,H("paver",f.path),H("bollard",f.path),H("bollardTop",f.path),H("fencePost",f.fence),H("fenceRail",kn(f.fence*1.1-.1)),H("picket",kn(f.fence*1.15-.15));let ne=f.season,st=f.snow*ne,Wt=f.autumn*ne,Jt=f.spring*ne;H("sprA",f.trees),H("sprB",f.trees),H("birchT",f.trees),H("bush",f.trees),H("birchC",f.trees*kn(1-st*1.6)),H("birchW",f.trees*kn(st*1.6-.2)),H("birchH",f.trees*kn(st*1.6-.2)),X.visible=st<.5,Zn.forEach(yt=>yt.visible=st>=.5),U.twig.color.set(16777215).multiplyScalar(bn(1,.75,f.dusk)),an.uZoneK.value=kn(f.dig*2)*(1-f.lawn),an.uHouseK.value=kn((f.sand+f.piles+f.slab)*2),an.uPathK.value=f.path,an.uSnow.value=st,Vd(tt.color,Qe.grassDry,Qe.grass,kn(Jt*.6+.35*f.lawn)),tt.color.lerp(j.set("#86A84A"),Jt*.6).lerp(Qe.autumnGrass,Wt*.6).lerp(Qe.snow,st),yn.color.set(16777215).lerp(j.set("#C8B070"),Wt*.55).lerp(Qt.set("#C4F07A"),Jt*.55),J.lawn.material.color.copy(Qe.grass).lerp(j.set("#79A83E"),Jt*.8).lerp(Qe.autumnGrass,Wt*.5).lerp(Qe.snow,st),Vd(U.leaf.color,Qe.birchLeaf,Qe.autumnLeaf,Wt),U.spruce.color.set(16777215).lerp(j.set("#DDE6EA"),st*.55),U.bush.color.copy(Qe.bush).lerp(j.set("#A88A4A"),Wt*.6).lerp(Qt.set("#C9D2D8"),st*.7),U.roofSnow.opacity=st,F.railSnow.update(st>.01&&f.deck>.95?1:0,C),F.roofSnow.update(st>.01&&f.metal>.95?1:0,C),U.sand.color.copy(Qe.sand).lerp(Qe.snow,st*.5),_s.opacity=Math.max(st*.9,Wt*.9),_s.color.copy(st>=Wt?Qe.snow:Qe.autumnLeaf),_s.size=st>=Wt?.13:.2,ki.visible=_s.opacity>.01;let it=Math.sin(Math.PI*f.slab)+Math.sin(Math.PI*f.floor)*.6+Math.sin(Math.PI*f.walls)*.35+Math.sin(Math.PI*f.xps)*.3;co.opacity=kn(it)*.22,bs.visible=co.opacity>.01,bs.userData.W=k,bs.userData.D=V,be(f.snow),A.top.value.copy(Bt.top),A.hor.value.copy(Bt.hor),A.sunCol.value.copy(Bt.sun),p.fog.color.copy(Bt.fog),I.color.copy(Bt.hemiS),I.groundColor.copy(Bt.hemiG),I.intensity=Bt.hemiI,R.color.copy(Bt.sun),R.intensity=Bt.sunI;let xt=ui.degToRad(bn(bn(bn(bn(-42,-38,st),-30,Jt),-72,f.gold),bn(-75,-110,f.snow),f.dusk)),ce=ui.degToRad(bn(bn(bn(bn(30,22,st),42,Jt*(1-f.gold)),11,f.gold),bn(7,22,f.snow),f.dusk));R.position.set(Math.sin(xt)*Math.cos(ce)*50,Math.sin(ce)*50,Math.cos(xt)*Math.cos(ce)*50),A.sunDir.value.copy(R.position).normalize(),A.sunAmt.value=bn(.35,bn(1,.25,f.snow),f.dusk),o.toneMappingExposure=bn(1,bn(1.08,1.2,f.snow),f.dusk);let pt=bn(1,bn(.42,.5,f.snow),f.dusk);ue[0].color.copy(Xe[0]).lerp(j.set("#A8B4BC"),st*.5).multiplyScalar(pt),ue[1].color.copy(Xe[1]).lerp(j.set("#C2CCD3"),st*.5).multiplyScalar(pt);let Rt=f.light;U.glass.emissiveIntensity=Rt*(Vt?1.9:2.4),U.glass.color.copy(Qe.glass).lerp(j.set("#5A4630"),Rt*.6),U.lamp.emissiveIntensity=Rt*7;let pe=!Vt;J.glows&&J.glows.children.forEach((yt,Dt)=>{yt.material.opacity=Rt*(yt.userData.lamp?Ft?.9:0:(.5+.15*Math.sin(Dt*2.3))*(f.win>.9?1:0)),yt.visible=pe&&yt.material.opacity>.01}),J.bolGlow&&J.bolGlow.children.forEach(yt=>{yt.material.opacity=Rt*.8*(f.path>.9?1:0),yt.visible=pe&&yt.material.opacity>.01}),O.intensity=Rt*6*Ft,L.intensity=Rt*6*(f.deck>.9?1:0),Vt&&(Vt.bloom.enabled=f.dusk>.02,Vt.bloom.strength=bn(.08,.42,f.dusk),Vt.bloom.threshold=bn(2.6,1.25,f.dusk),Vt.grade.uniforms.uNight.value=f.dusk,Vt.grade.uniforms.uVig.value=bn(.28,.42,f.dusk)),i.classList.toggle("is-dusk",f.dusk>.5),K=!0,$=3}let Vt=null;function cn(){Vt&&(Vt.dispose(),Vt=null);let C=i.clientWidth||540,k=i.clientHeight||450;Vt=c0(o,p,M,u,C,k),i.classList.toggle("no-post",!Vt),Vt&&Vt.setSize(C,k,S),i.classList.remove("q-high","q-medium","q-low"),i.classList.add("q-"+u),le.count=Un[u],an.uWind.value=u==="low"?0:1}let Ee=new Qh(M,x);Ee.enableDamping=!0,Ee.dampingFactor=.08,Ee.enablePan=!1,Ee.enableZoom=!s,Ee.minDistance=20,Ee.maxDistance=80,Ee.minPolarAngle=ui.degToRad(s?40:28),Ee.maxPolarAngle=ui.degToRad(s?76:80),Ee.rotateSpeed=.55,Ee.autoRotateSpeed=.5,x.style.touchAction="pan-y";let qn={plot:{az:28,pol:66,r:42,ty:2.2},mark:{az:16,pol:64,r:29.5,ty:1.2,tz:2.4,abs:!0},found:{az:38,pol:54,r:32,ty:.6,tx:2.6},walls:{az:26,pol:37,r:34,ty:1.4},roof:{az:36,pol:62,r:35,ty:3.4},finish:{az:22,pol:73,r:32,ty:2.5},site:{az:38,pol:64,r:50,ty:2,tz:-2},season:{az:30,pol:74,r:39,ty:2.7},final0:{az:6,pol:73,r:37,ty:2.6},fam:{az:8,pol:69,r:14.5,ty:1,tx:4.6,tz:4,abs:!0}},Ii={fam:"fam",famGo:"found",truckIn:"found",truckOut:"roof",mark:"mark",dig:"found",yard:"found",sand:"found",xps:"found",piles:"found",grill:"found",slab:"found",floor:"found",walls:"walls",lintel:"walls",belt:"walls",gable:"roof",rafters:"roof",metal:"roof",win:"roof",plaster:"finish",porch:"finish",deck:"finish",lawn:"site",path:"site",fence:"site",trees:"site",season:"season"},Fe={az:28,pol:66,r:42,ty:2.2,tz:0,tx:0},ti=null,Br=-1e9,ji=!1,uu=Math.tan(ui.degToRad(15));function Ua(){let C=M.aspect||1.2;return Math.max(.76,uu*1.2/(uu*C))}let du={life:1.24,plot:.86,mark:1,found:1.12,walls:1.08,roof:1.12,finish:1.18,site:.9,season:1.06},Uo=C=>i.clientWidth<600&&du[C]||1,we=!1;function ar(){Ee.minDistance=we?Math.min(20,Fe.r*Ua()):20;let C=new Rr(Fe.r*Ua(),ui.degToRad(Fe.pol),ui.degToRad(Fe.az));Ee.target.set(Fe.tx||0,Fe.ty,Fe.tz||0),M.position.setFromSpherical(C).add(Ee.target),M.lookAt(Ee.target)}function Fo(){let C=new Rr().setFromVector3(M.position.clone().sub(Ee.target));Fe.r=C.radius/Ua(),Fe.pol=ui.radToDeg(C.phi),Fe.az=ui.radToDeg(C.theta),Fe.ty=Ee.target.y,Fe.tz=Ee.target.z,Fe.tx=Ee.target.x}let Ti=C=>C==="fam"&&window.innerWidth>768?"mark":C;function Ei(C,k){C=Ti(C);let V=qn[C];if(!V||ji||performance.now()-Br<2500||vs&&C!=="final0")return;Fo();let H=V.az;for(;H-Fe.az>180;)H-=360;for(;H-Fe.az<-180;)H+=360;ti&&ti.kill();let vt=V.r*(C==="plot"||V.abs?1:ot)*Uo(C);if(we=we||C==="fam",!Ps){we=C==="fam",Object.assign(Fe,{az:H,pol:V.pol,r:vt,ty:V.ty,tz:V.tz||0,tx:V.tx||0}),ar(),K=!0;return}ti=Ps.to(Fe,{az:H,pol:V.pol,r:vt,ty:V.ty,tz:V.tz||0,tx:V.tx||0,duration:k||2,ease:"power3.inOut",onUpdate:()=>{ar(),K=!0},onComplete:()=>{we=C==="fam",ar()}})}Ee.addEventListener("start",()=>{Br=performance.now(),ti&&ti.kill(),Ee.autoRotate=!1,ji&&xn(!0)}),Ee.addEventListener("end",()=>{Br=performance.now()}),Ee.addEventListener("change",()=>{K=!0});let lr=document.createElement("div");lr.className="h3d__tags",i.appendChild(lr);let cs={},zr={},fo=[];function Zl(C){if(!cs[C]){let k=document.createElement("span");k.className="h3d__tag"+(C==="office"?" h3d__tag--y":C.indexOf("dim")===0?" h3d__tag--dim":""),k.innerHTML="<i></i><b></b>",lr.appendChild(k),cs[C]=k}return cs[C]}let Oo={mark:["dimW","dimD"],dig:["found"],yard:["found"],sand:["found"],xps:["found"],piles:["found"],grill:["found"],slab:["found"],floor:["found"],walls:["walls","office"],lintel:["belt","office"],belt:["belt","office"],gable:["roof"],rafters:["roof"],metal:["roof"],win:["roof"],plaster:["plaster"],porch:["porch"],deck:["terrace"]},Ws=new P;function Xs(){let C=null;_i.forEach(([vt])=>{f[vt]>.02&&Oo[vt]&&(C=vt)});let k=i.clientWidth<600&&window.innerWidth<960;fo=!vs&&C&&f.lawn<.05?Oo[C]:[],k&&(fo=fo.filter(vt=>vt!=="office"));let V=i.clientWidth,H=i.clientHeight;Object.keys(cs).forEach(vt=>{fo.indexOf(vt)<0&&cs[vt].classList.remove("is-on")}),fo.forEach(vt=>{let Ft=ft[vt];if(!Ft||!zr[vt])return;let Ht=Zl(vt);Ht.lastChild.textContent=zr[vt],Ws.copy(Ft).project(M);let ge=(Ws.x*.5+.5)*V,ne=(-Ws.y*.5+.5)*H;Ht.classList.toggle("is-on",Ws.z<1&&ge>8&&ge<V-8&&ne>8&&ne<H-8),Ht.style.transform="translate3d("+ge.toFixed(1)+"px,"+ne.toFixed(1)+"px,0)",Ht.classList.toggle("is-left",ge>V*.62)})}let Ne=null,Qi=null;function Bo(C){let k=null;return _i.forEach(([V])=>{C[V]>.01&&Ii[V]&&(k=V)}),k}function kr(C){let k="none";return _i.forEach(([V])=>{C[V]>.01&&(k=Yi[V])}),C.season>.01&&C.dusk<.01&&(k="start"),k}let Kl=2.4,po=[],Fa=0,Gr=2.6,vs=null,y=[],E=0;function D(){let C=Ne.time(),k=E-C;return y.forEach(([V,H])=>{k-=Math.max(0,Math.min(H,E)-Math.max(V,C))*2/3}),k}function Z(){vs={k:Math.max(1,D()/Gr),end:performance.now()+Gr*1e3},Ei("final0",1.6),n({type:"rush"})}function lt(){return Math.max(vs.k,Math.min(40,D()/Math.max(.15,(vs.end-performance.now())/1e3)))}let Mt=()=>_i.some(([C])=>["area","base","pack","site"].indexOf(Yi[C])>=0&&Math.abs(f[C]-N[C])>.001);function Pt(){if(Ne&&vs){let V=Ne.time();return lt()*(y.some(([H,vt])=>V>=H&&V<vt)?3:1)}if(!Ne)return 1;let C=Ne.time();return po.filter(V=>V>C+.001).length>=2?1.4:1}function zt(){Ne&&Ne.timeScale(Pt())}function gt(C,k){let V={};C.forEach(([vt,Ft])=>{if(vt==="famGo"||vt==="yard"||vt==="truckIn")return;let Ht=vt==="yard"&&N.yard<k("yard")?"site":Yi[vt];V[Ht]=(V[Ht]||0)+Math.max(.3,Ft*Math.abs(N[vt]-k(vt)))});let H={};return Object.keys(V).forEach(vt=>H[vt]=Math.min(1.25,V[vt]>12?V[vt]/12:1)),H}let _t=0;function re(C,k,V,H){let vt=gt(C,V),Ft=null,Ht=Math.max(Fa,Ne.time()),ge=Ht,ne=null,st=!1,Wt=null;k.final&&C.length&&Ne.add(()=>{vs||Ei("final0",1.6)},Ht);let Jt=it=>it==="yard"&&N.yard<V("yard")?"site":Yi[it];C.forEach(([it,xt],ce)=>{let pt=Jt(it),Rt=C[ce-1],pe=it==="truckIn"||it==="yard"&&N.yard>V("yard");(!Rt||Jt(Rt[0])!==pt)&&(st=!1,pt!=="area"&&pt!=="base"&&(Ht=Math.max(Ht,_t)),po.push(Ht),Ne.add(()=>{n({type:"start",group:pt}),zt()},Ht));let yt=Ii[it];if(pe){let Zt=ne!=null?ne+Math.max(0,Xn.famGoneAt()-V("famGo"))*Is.famGo:0,Pe=Math.max(ge,_t,it==="truckIn"?Zt:0),ve=Math.max(.8,xt*Math.abs(N[it]-V(it)));Ne.to(f,{[it]:N[it],duration:ve,ease:it==="yard"?"sine.inOut":"power3.inOut"},Pe),(it==="truckIn"||Wt==null)&&(Wt=Pe),_t=Pe+ve}else{st=!0,yt&&yt!==Ft&&!k.final&&(Ft=yt,Ne.add(()=>Ei(yt,2),Ht)),it==="season"&&H&&Ne.add(()=>{f.snow=N.snow,f.autumn=N.autumn,f.spring=N.spring},Ht),it==="dusk"&&(Ht+=.25),it==="famGo"&&(ne=Ht),Ne.add(()=>{Qi=it},Ht);let Zt=it==="walls"||it==="yard"||it==="xps"||it==="metal"||it==="rafters"||it==="piles"||it==="fence",Pe=it==="season"&&H?0:V(it),ve=Math.max(.8,xt*Math.abs(N[it]-Pe)/(it==="famGo"||it==="walls"||it==="yard"?1:vt[pt]||1))*(N[it]<Pe?.6:1);Ne.to(f,{[it]:N[it],duration:ve,ease:it==="famGo"?"none":Zt?"sine.inOut":"power3.inOut"},Ht),Ht+=it==="famGo"?0:ve}let Dt=C[ce+1];(!Dt||Jt(Dt[0])!==pt)&&(st?pt==="base"&&_t>Ht+.05&&(Ne.add(()=>{Qi=null},Ht+.01),Ne.add(()=>{Qi="yard"},Math.max(Ht+.02,Wt))):Ht=Math.max(Ht,_t),Ne.add(()=>{n({type:"done",group:pt}),zt()},Ht),pt!=="final"&&(y.push([Ht,Ht+Kl]),Ht+=Kl))}),E=C.length?Math.max(0,Ht-1.2):Ne.duration(),k.final&&Ne.add(()=>rn(),E),Fa=Ht}function me(C,k){k=k||{};let V=Object.assign({},N);Object.assign(N,C),vs=null,ji&&(ti&&ti.kill(),ji=!1);let H=["snow","autumn","spring"],vt=k.final&&performance.now()-Br>=2500;k.final&&(Ce=f.life>.999);let Ft=H.some(xt=>N[xt]!==V[xt]);if(Ne&&!k.instant&&Ps&&_i.every(([xt])=>xt==="yard"||!(N[xt]<V[xt]-1e-4))&&(!Ft||V.season<1e-4)){let xt=_i.filter(([ce])=>N[ce]>V[ce]+1e-4&&!(vt&&ce==="life"));if(N.yard<V.yard-1e-4){let ce=xt.findIndex(([pt])=>Yi[pt]==="site");xt.splice(ce<0?xt.length:ce,0,["yard",1.4])}re(xt,k,ce=>V[ce],Ft),k.final&&Mt()&&Z(),zt(),li=1/0;return}let ge=H.some(xt=>C[xt]!==void 0&&C[xt]!==f[xt]);if(Ne&&Ne.kill(),po=[],_t=0,y=[],k.instant||!Ps){if(_i.forEach(([xt])=>f[xt]=N[xt]),pn=N.life>.5,f.snow=N.snow,f.autumn=N.autumn,f.spring=N.spring,Zi(),Hs(),k.shot!==!1){let xt=k.final?"life":Ti(Ii[Ae()]||"plot"),ce=qn[xt];ce&&(we=xt==="fam",Object.assign(Fe,{az:ce.az,pol:ce.pol,ty:ce.ty,r:ce.r*(ce===qn.plot||ce.abs?1:ot)*Uo(xt),tz:ce.tz||0,tx:ce.tx||0}),ar())}n({type:"done",group:kr(N)}),K=!0;return}Ne=Ps.timeline({onUpdate:()=>{let xt=performance.now();vs&&zt(),Zi();let ce=performance.now();n({type:"progress",key:vs?"rush":Qi,p:Ne?Ne.progress():1}),Cn.app+=ce-xt,Cn.ev+=performance.now()-ce,Cn.tn++},onComplete:()=>{_i.forEach(([xt])=>{(xt!=="life"||Ce)&&(f[xt]=N[xt])}),f.snow=N.snow,f.autumn=N.autumn,f.spring=N.spring,Zi(!0),Ne=null,Qi=null,vs=null,po=[],li=performance.now(),Hs(),n({type:"done",group:kr(N)})}});let ne=f.life>.001&&N.life<f.life-1e-4;ne?Ne.to(f,{life:N.life,duration:.45,ease:"power2.in",onComplete:()=>{pn=!1,K=!0}}):N.life<.5&&(pn=!1);let st=_i.filter(([xt])=>N[xt]<f[xt]-1e-4&&!(ne&&xt==="life")).reverse(),Wt=_i.filter(([xt])=>N[xt]>f[xt]+1e-4&&!(vt&&xt==="life"));ge&&N.season>0&&!Wt.some(([xt])=>xt==="season")&&Wt.push(["season",1.4]),Wt.sort((xt,ce)=>_i.findIndex(pt=>pt[0]===xt[0])-_i.findIndex(pt=>pt[0]===ce[0]));let Jt=0;st.forEach(([xt,ce])=>Jt+=ce*.5*Math.abs(f[xt]-N[xt]));let it=Math.min(2.5,Jt>4?Jt/4:1);ge&&f.season>0&&Ne.to(f,{season:0,duration:.6,ease:"power2.inOut"}),ge&&!Wt.some(([xt])=>xt==="season")&&Ne.add(()=>{f.snow=N.snow,f.autumn=N.autumn,f.spring=N.spring}),st.length&&Ne.add(()=>Ei(Ii[Bo(N)]||"plot",1.6)),st.forEach(([xt,ce])=>{ge&&xt==="season"||(Ne.add(()=>{Qi="-"+xt}),Ne.to(f,{[xt]:N[xt],duration:Math.max(.25,ce*.5*Math.abs(f[xt]-N[xt]))/it,ease:"power2.inOut"}))}),st.length&&Ne.add(()=>n({type:"start",group:kr(N)})),Fa=Ne.duration(),re(Wt,k,xt=>f[xt],ge),k.final&&!st.length&&Mt()&&Z(),zt(),li=1/0}function Ae(){return Bo(f)}let Ce=!0,Mn=null,pn=!1,ze=null;function Re(){pn||N.life<.5||(pn=!0,K=!0,ze={cam:M.position.toArray().map(C=>+C.toFixed(3)),at:Ee.target.toArray().map(C=>+C.toFixed(3)),t:Ns})}function gn(C){Ce||N.life<.5||(Ce=!0,Re(),C&&Ps?Ps.to(f,{life:1,duration:1.2,ease:"power2.out",onUpdate:()=>{K=!0}}):(f.life=1,K=!0),Mn={cam:M.position.toArray().map(k=>+k.toFixed(3)),at:Ee.target.toArray().map(k=>+k.toFixed(3)),soft:!!C,t:Ns})}let mn=Ee.maxPolarAngle;function xn(C){ji=!1,Ee.maxPolarAngle=mn,Ce||gn(!0),C||(li=performance.now()-2e3)}function rn(){if(!Ps||performance.now()-Br<2500){gn(!0);return}Fo(),ti&&ti.kill(),ji=!0;let C=qn.life,k=180;for(;k<Fe.az+60;)k+=360;for(;k-Fe.az>300;)k-=360;Ee.maxPolarAngle=ui.degToRad(88);let V=H=>H*ot*Uo("season");ti=Ps.timeline({onUpdate:()=>{ar(),K=!0},onComplete:()=>xn(!1)}),ti.add(()=>Re(),.15),ti.to(Fe,{az:k-90,pol:76,r:V(36),ty:2.2,tx:0,tz:0,duration:2.6,ease:"sine.in"}),ti.to(Fe,{az:k-8,pol:81,r:V(21),ty:2,duration:2,ease:"none"}),ti.add(()=>gn(!1)),ti.to(Fe,{az:k+90,pol:76,r:V(36),ty:2.2,duration:2.4,ease:"none"}),ti.to(Fe,{az:k+180+C.az,pol:C.pol,r:C.r*Uo("life"),ty:C.ty,tx:C.tx,tz:C.tz,duration:3.4,ease:"sine.out"})}let ei=!0,Mi=!1,li=performance.now(),Kt=performance.now(),dn=0,An=performance.now(),bi=0,ys=0,Ki=0,Vr=s?.025:.036,Ls=s?.5:.6,Gi={fps:0,dpr:S,frames:0,tier:u},Cn={upd:0,rnd:0,n:0,sh:0,app:0,ev:0,tn:0,tag:0},Oa="IntersectionObserver"in window?new IntersectionObserver(C=>{ei=C[0].isIntersecting,ei&&Ba()},{threshold:.01}):null;Oa&&Oa.observe(i),document.addEventListener("visibilitychange",()=>{document.hidden||Ba()});let zo=!1,fu=!1,Wd=null;function Ba(){zo&&!Mi&&(Mi=!0,Kt=performance.now(),requestAnimationFrame(Yd))}function ko(){let C=i.clientWidth,k=i.clientHeight;!C||!k||(o.setSize(C,k,!1),M.aspect=C/k,M.updateProjectionMatrix(),Vt&&Vt.setSize(C,k,S),Fo(),ar(),K=!0)}let Xd="ResizeObserver"in window?new ResizeObserver(ko):null;Xd?Xd.observe(i):window.addEventListener("resize",ko);function u0(){if(u==="high")u="medium";else if(u==="medium")u="low";else if(S>1)S=Math.max(1,S-.25);else return;S=Math.min(S,_[u],window.devicePixelRatio||1),o.setPixelRatio(S),cn(),ko(),Zi(!0),Gi.tier=u,Gi.dpr=S}let Ns=0,qd=0,Di={cam:null,at:null,fov:M.fov,t:null};function Yd(C){if(!ei||document.hidden){Mi=!1;return}requestAnimationFrame(Yd);let k=performance.now(),V=Math.min(.05,(C-Kt)/1e3);Kt=C,Ns+=V,Di.t!=null&&(Ns=Di.t);let H=!Ne&&!ji&&(!ti||!ti.isActive())&&C-Br>6e3&&C-li>3500;Ee.autoRotate=H&&!e&&f.life<.5;let vt=Ee.update(V);Di.cam&&(M.position.set(...Di.cam),M.lookAt(...Di.at),M.fov!==Di.fov&&(M.fov=Di.fov,M.updateProjectionMatrix()),vt=!0);let Ft=!1;if(ki.visible&&Di.t==null){let st=Vs.attributes.position.array,Wt=_s.color.equals(Qe.autumnLeaf);for(let Jt=0;Jt<Gs;Jt++)st[Jt*3+1]-=Ur[Jt]*V*(Wt?1.1:1.4),st[Jt*3]+=Math.sin(Ns+Jt)*V*(Wt?.9:.35),st[Jt*3+1]<0&&(st[Jt*3+1]+=18);Vs.attributes.position.needsUpdate=!0,Ft=!0}if(bs.visible){let st=Kn.attributes.position.array,Wt=bs.userData.W/2+.6,Jt=bs.userData.D/2+.6;for(let it=0;it<xi;it++){let xt=Fr[it],ce=(Ns*.25+xt)%1,pt=xt*4|0,Rt=xt*7.3%1,pe=pt<2?bn(-Wt,Wt,Rt):pt===2?-Wt:Wt,yt=pt<2?pt?-Jt:Jt:bn(-Jt,Jt,Rt);st[it*3]=pe+Math.sin(xt*40+Ns)*ce*1.2,st[it*3+1]=.2+ce*2.2,st[it*3+2]=yt+Math.cos(xt*30+Ns)*ce*1.2}Kn.attributes.position.needsUpdate=!0,Ft=!0}ws(V),!Ne&&!ji&&Ps&&C-qd>800&&(qd=C,(_i.some(([Wt])=>Wt!=="life"&&Math.abs(f[Wt]-N[Wt])>.001)||N.life>.5&&f.life<.5)&&me(Object.assign({},N),{final:N.life>.5})),Xn.update(Ns,{car:pn,carOff:Di.carOff,peopleOff:Di.peopleOff,fam:f.fam,famGo:f.famGo,life:f.life,scene:f.snow>.5?"winter":f.spring>.5?"spring":"summer"})&&(Ft=!0),Di.lifeOff&&(Xn.group.visible=!1);let ge=performance.now(),ne=le.count>0&&an.uWind.value>0;if(an.uTime.value=Ns,K||vt||Ee.autoRotate||$>0||Ft){let st=$>0&&(!Ne||C-Ki>(s?160:50));o.shadowMap.needsUpdate=st,st&&($--,Ki=C),Vt?(Vt.grade.uniforms.uTime.value=Ns*7.3%100,Vt.composer.render(V)):o.render(p,M),fu||(Wd={cam:M.position.toArray(),at:Ee.target.toArray(),fov:M.fov,t:Ns,w:i.clientWidth,h:i.clientHeight,dpr:S,tier:u,env:fi}),fu||(fu=!0,requestAnimationFrame(()=>{n({type:"ready"}),setTimeout(ho,0)}));let Wt=performance.now();Xs(),Cn.tag+=performance.now()-Wt,Cn.upd+=ge-k,Cn.rnd+=Wt-ge,Cn.n++,o.shadowMap.needsUpdate&&Cn.sh++,K=ne&&(Ee.autoRotate||Ft),dn++,Gi.frames++,V>Vr&&bi++,C-An>1e3&&(Gi.fps=Math.round(dn*1e3/(C-An)),ys=dn>4&&bi/dn>Ls?ys+1:0,ys>=2&&!h&&(u0(),ys=0),dn=0,An=C,bi=0)}}mt(1),cn(),ko(),ar(),Hs();function Jl(){zo||(zo=!0,Ba(),setTimeout(()=>(window.requestIdleCallback||setTimeout)(d0),300))}Promise.resolve().then(()=>{try{let C=[];p.traverseVisible(H=>{(H.isMesh||H.isPoints||H.isLine||H.isSprite)&&C.push(H)});let k=o.getRenderTarget();Vt&&o.setRenderTarget(Vt.composer.readBuffer);let V=C.map(H=>o.compileAsync(H,M,p));o.setRenderTarget(k),Vt&&V.push(...ut(()=>Vt.composer.render(0),p)),V.push(...B),Promise.all(V).then(Jl,Jl)}catch{Jl()}}),setTimeout(Jl,6e3);function d0(){let C=[];p.traverse(H=>{H.visible||(C.push(H),H.visible=!0)});let k=null,V=o.getRenderTarget();try{Vt&&o.setRenderTarget(Vt.composer.readBuffer),k=o.compileAsync(p,M)}catch{}o.setRenderTarget(V),C.forEach(H=>H.visible=!1),K=!0,k&&k.then(()=>{K=!0},()=>{})}return{stats:Gi,rushing(){return!!vs},busy(){return!!Ne||ji||!!(ti&&ti.isActive&&ti.isActive())},setScale(C,k){Math.abs(C-ot)<.001||(mt(C),!k&&Ps&&Ei("mark",1.2))},set(C,k){me(C,k)},tags(C){zr=C,K=!0},setQuality(C){u=C,S=Math.min(window.devicePixelRatio||1,_[C]),o.setPixelRatio(S),cn(),ko(),Gi.tier=u,Gi.dpr=S},shot:Ei,flyby:rn,canvas:x,debug(C){if(!C){Di.cam=null,Di.t=null,M.fov=30,M.updateProjectionMatrix(),K=!0;return}C.cam&&(Di.cam=C.cam,Di.at=C.at,Di.fov=C.fov||M.fov,ti&&ti.kill(),ji=!1,Ee.autoRotate=!1),"t"in C&&(Di.t=C.t),"lifeOff"in C&&(Di.lifeOff=C.lifeOff),"carOff"in C&&(Di.carOff=C.carOff),"peopleOff"in C&&(Di.peopleOff=C.peopleOff),K=!0,Ba()},lifePoints(){return Xn.points()},craneInfo(){return oi},targets(){return Object.assign({},N)},sceneObjs(){return{life:Xn.info(),yard:Nt.some(C=>C.visible),carry:!!(Xt&&Xt.visible)||!!(Ge&&Ge.visible),truck:oe.group.visible,flying:ji,busy:!!Ne||ji}},debugP(C){Ne&&(Ne.kill(),Ne=null),Object.assign(f,C),Object.assign(N,C),Zi(!0),K=!0,$=3,Ba()},lifeSample(C){let k={fam:f.fam,famGo:f.famGo,life:f.life,scene:f.snow>.5?"winter":f.spring>.5?"spring":"summer"},V=C.map(H=>(Xn.update(H,k),Xn.points()));return K=!0,V},revealInfo(){return Mn},firstFrame(){return Wd},revealCarInfo(){return ze},state(){return Object.assign({_ts:Ne?+Ne.timeScale().toFixed(2):0,_tt:Ne?+Ne.time().toFixed(2):0,_td:Ne?+Ne.duration().toFixed(2):0,_pend:po.map(C=>+C.toFixed(2))},f)},perfSet(C){"grass"in C&&(le.count=C.grass),"shadow"in C&&(o.shadowMap.enabled=C.shadow,p.traverse(k=>{k.material&&(k.material.needsUpdate=!0)})),"post"in C&&!C.post&&Vt&&(Vt.dispose(),Vt=null),"dpr"in C&&(S=C.dpr,o.setPixelRatio(S),ko()),K=!0},perf(){let C=Math.max(1,Cn.n),k={updMs:+(Cn.upd/C).toFixed(2),rndMs:+(Cn.rnd/C).toFixed(2),tagMs:+(Cn.tag/C).toFixed(2),applyMs:+(Cn.app/Math.max(1,Cn.tn)).toFixed(2),eventMs:+(Cn.ev/Math.max(1,Cn.tn)).toFixed(2),shadowShare:+(Cn.sh/C).toFixed(2),tier:u,dpr:S,grass:le.count,shadowMap:R.shadow.mapSize.x,post:!!Vt,calls:o.info.render.calls,tris:o.info.render.triangles,objs:(()=>{let V=0,H=0;return p.traverse(vt=>{V++,vt.visible&&H++}),V+"/"+H})(),programs:o.info.programs.length};return Cn.upd=Cn.rnd=Cn.n=Cn.sh=Cn.app=Cn.ev=Cn.tn=Cn.tag=0,k},inspect(){let C=Ri/1e3*ot,k=gi/1e3*ot,V=k/2,H=rr+V*Math.tan(Pi)+.3,vt=f.walls>.02,Ft=vt?C/2+zi:C/2+.6,Ht=vt?V+zi:V+.6,ge=vt?H:.5,ne=i.clientWidth,st=i.clientHeight,Wt=1e9,Jt=1e9,it=-1e9,xt=-1e9;for(let Zt of[-1,1])for(let Pe of[0,1])for(let ve of[-1,1]){Ws.set(Zt*Ft,Pe*ge,ve*Ht).project(M);let de=(Ws.x*.5+.5)*ne,$t=(-Ws.y*.5+.5)*st;Wt=Math.min(Wt,de),it=Math.max(it,de),Jt=Math.min(Jt,$t),xt=Math.max(xt,$t)}let ce=0,pt=!1;p.traverseVisible(Zt=>{(Zt.isMesh||Zt.isPoints||Zt.isSprite)&&ce++});let Rt=Zt=>Number.isFinite(Zt),pe=_i.map(Zt=>Zt[0]).concat(["snow","autumn","spring"]),yt={};pe.forEach(Zt=>{yt[Zt]=f[Zt],Rt(f[Zt])||(pt=!0)}),[M.position.x,M.position.y,M.position.z,Ee.target.x,Ee.target.y].forEach(Zt=>{Rt(Zt)||(pt=!0)});let Dt=Zt=>!!(Zt&&Zt.visible);return{P:yt,S:ot,nan:pt,meshes:ce,tier:u,w:ne,h:st,box:{x0:Wt,y0:Jt,x1:it,y1:xt},vis:{slab:Dt(J.slab),floor:Dt(J.floor),sand:Dt(J.sand),xps:Dt(F.xps.mesh),piles:Dt(F.piles.mesh),grill:Dt(F.grill.mesh),walls:Dt(F.walls.mesh),metal:Dt(F.metal.mesh),glass:Dt(F.glass.mesh),plaster:Dt(J.plaster),deck:Dt(F.deck.mesh),porch:Dt(F.porch.mesh),yard:Nt.some(Zt=>Zt.visible),truck:oe.group.visible,fence:Dt(F.picket.mesh),paver:Dt(F.paver.mesh),lawn:J.lawn.material.opacity>.5,trees:Dt(F.sprA.mesh),leaf:Dt(F.birchC.mesh),twig:Dt(F.birchW.mesh),roofSnow:Dt(F.roofSnow.mesh)&&U.roofSnow.opacity>.5,precip:Dt(ki),lightOn:U.glass.emissiveIntensity>.5},groundColor:tt.color.getHexString(),truckHits:Ye,truckNow:vi(),life:Xn.info(),heights:Xn.heights()}}}}window.BCR3D={createScene:by};})();
