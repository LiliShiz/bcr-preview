/*! three.js r187 (c) 2010-2026 three.js authors, MIT License. BC-RISE v3d scene. */
(()=>{var so={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ro={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Lf=0,$u=1,Nf=2;var Ao=1,Uf=2,Ta=3,oo=0,$i=1,zi=2,Zi=0,Ea=1,ao=2,ju=3,Qu=4,lh=5;var Bs=100,Ff=101,Of=102,Bf=103,zf=104,Co=200,kf=201,Gf=202,Vf=203,td=204,ed=205,yl=206,Hf=207,Ml=208,Wf=209,Xf=210,qf=211,Yf=212,Zf=213,Kf=214,Ic=0,Dc=1,Lc=2,aa=3,Nc=4,Uc=5,Fc=6,Oc=7,nd=0,Jf=1,$f=2,ar=0,Sl=1,bl=2,wl=3,Ro=4,Tl=5,El=6,Al=7;var id=300,Po=301,Aa=302,ch=303,hh=304,Fs=1e3,rr=1001,Bc=1002,Ci=1003,jf=1004;var Cl=1005;var ms=1006,uh=1007;var Qs=1008;var as=1009,sd=1010,rd=1011,Ca=1012,dh=1013,tr=1014,zs=1015,hi=1016,fh=1017,ph=1018,Fr=1020,od=35902,ad=35899,ld=1021,cd=1022,Is=1023,Ir=1026,er=1027,mh=1028,gh=1029,lo=1030,xh=1031;var _h=1033,Rl=33776,Pl=33777,Il=33778,Dl=33779,vh=35840,yh=35841,Mh=35842,Sh=35843,bh=36196,wh=37492,Th=37496,Eh=37488,Ah=37489,Ll=37490,Ch=37491,Rh=37808,Ph=37809,Ih=37810,Dh=37811,Lh=37812,Nh=37813,Uh=37814,Fh=37815,Oh=37816,Bh=37817,zh=37818,kh=37819,Gh=37820,Vh=37821,Hh=36492,Wh=36494,Xh=36495,qh=36283,Yh=36284,Nl=36285,Zh=36286;var $a=2300,zc=2301,Rc=2302,Vu=2303,Hu=2400,Wu=2401,Xu=2402;var Qf=3200;var Ul=0,tp=1,Or="",ds="srgb",bo="srgb-linear",ja="linear",zn="srgb";var Pc=7680;var ep=519,np=512,ip=513,sp=514,hd=515,rp=516,op=517,ud=518,dd=519,fd=35044,Fl=35048;var pd="300 es",Us=2e3,la=2001;function g0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function x0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Qa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ap(){let i=Qa("canvas");return i.style.display="block",i}var $d={},ca=null;function tl(...i){let t="THREE."+i.shift();ca?ca("log",t,...i):console.log(t,...i)}function lp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Be(...i){i=lp(i);let t="THREE."+i.shift();if(ca)ca("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Je(...i){i=lp(i);let t="THREE."+i.shift();if(ca)ca("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Za(...i){let t=i.join(" ");t in $d||($d[t]=!0,Be(...i))}function cp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var hp={[Ic]:Ic,[Lc]:Fc,[Nc]:Nc,[aa]:Uc,[Dc]:Dc,[Fc]:Lc,[Oc]:Oc,[Uc]:aa},$s=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},es=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],jd=1234567,Ka=Math.PI/180,ha=180/Math.PI;function co(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(es[i&255]+es[i>>8&255]+es[i>>16&255]+es[i>>24&255]+"-"+es[t&255]+es[t>>8&255]+"-"+es[t>>16&15|64]+es[t>>24&255]+"-"+es[e&63|128]+es[e>>8&255]+"-"+es[e>>16&255]+es[e>>24&255]+es[n&255]+es[n>>8&255]+es[n>>16&255]+es[n>>24&255]).toLowerCase()}function mn(i,t,e){return Math.max(t,Math.min(e,i))}function md(i,t){return(i%t+t)%t}function _0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function v0(i,t,e){return i!==t?(e-i)/(t-i):0}function Ja(i,t,e){return(1-e)*i+e*t}function y0(i,t,e,n){return Ja(i,t,1-Math.exp(-e*n))}function M0(i,t=1){return t-Math.abs(md(i,t*2)-t)}function S0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function b0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function w0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function T0(i,t){return i+Math.random()*(t-i)}function E0(i){return i*(.5-Math.random())}function A0(i){i!==void 0&&(jd=i);let t=jd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function C0(i){return i*Ka}function R0(i){return i*ha}function P0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function I0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function gd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function D0(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),m=r((t-n)/2),d=o((t-n)/2),u=r((n-t)/2),_=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*m,c*d,a*l);break;case"YZY":i.set(c*d,a*h,c*m,a*l);break;case"ZXZ":i.set(c*m,c*d,a*h,a*l);break;case"XZX":i.set(a*h,c*_,c*u,a*l);break;case"YXY":i.set(c*u,a*h,c*_,a*l);break;case"ZYZ":i.set(c*_,c*u,a*h,a*l);break;default:Be("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Kh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function xd(i,t){if(t.constructor===Float32Array)return i;let e=Kh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function _d(i,t){if(t.constructor===Float32Array)return i;let e=Kh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var ui={DEG2RAD:Ka,RAD2DEG:ha,generateUUID:co,clamp:mn,euclideanModulo:md,mapLinear:_0,inverseLerp:v0,lerp:Ja,damp:y0,pingpong:M0,smoothstep:S0,smootherstep:b0,randInt:w0,randFloat:T0,randFloatSpread:E0,seededRandom:A0,degToRad:C0,radToDeg:R0,isPowerOfTwo:P0,ceilPowerOfTwo:I0,floorPowerOfTwo:gd,setQuaternionFromProperEuler:D0,normalize:_d,denormalize:xd},wd=class wd{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=mn(this.x,t.x,e.x),this.y=mn(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=mn(this.x,t,e),this.y=mn(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(mn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};wd.prototype.isVector2=!0;var ne=wd,Ri=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],m=n[s+3],d=r[o+0],u=r[o+1],_=r[o+2],S=r[o+3];if(m!==S||c!==d||l!==u||h!==_){let x=c*d+l*u+h*_+m*S;x<0&&(d=-d,u=-u,_=-_,S=-S,x=-x);let p=1-a;if(x<.9995){let M=Math.acos(x),E=Math.sin(M);p=Math.sin(p*M)/E,a=Math.sin(a*M)/E,c=c*p+d*a,l=l*p+u*a,h=h*p+_*a,m=m*p+S*a}else{c=c*p+d*a,l=l*p+u*a,h=h*p+_*a,m=m*p+S*a;let M=1/Math.sqrt(c*c+l*l+h*h+m*m);c*=M,l*=M,h*=M,m*=M}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=m}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],m=r[o],d=r[o+1],u=r[o+2],_=r[o+3];return t[e]=a*_+h*m+c*u-l*d,t[e+1]=c*_+h*d+l*m-a*u,t[e+2]=l*_+h*u+a*d-c*m,t[e+3]=h*_-a*m-c*d-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),m=a(r/2),d=c(n/2),u=c(s/2),_=c(r/2);switch(o){case"XYZ":this._x=d*h*m+l*u*_,this._y=l*u*m-d*h*_,this._z=l*h*_+d*u*m,this._w=l*h*m-d*u*_;break;case"YXZ":this._x=d*h*m+l*u*_,this._y=l*u*m-d*h*_,this._z=l*h*_-d*u*m,this._w=l*h*m+d*u*_;break;case"ZXY":this._x=d*h*m-l*u*_,this._y=l*u*m+d*h*_,this._z=l*h*_+d*u*m,this._w=l*h*m-d*u*_;break;case"ZYX":this._x=d*h*m-l*u*_,this._y=l*u*m+d*h*_,this._z=l*h*_-d*u*m,this._w=l*h*m+d*u*_;break;case"YZX":this._x=d*h*m+l*u*_,this._y=l*u*m+d*h*_,this._z=l*h*_-d*u*m,this._w=l*h*m-d*u*_;break;case"XZY":this._x=d*h*m-l*u*_,this._y=l*u*m-d*h*_,this._z=l*h*_+d*u*m,this._w=l*h*m+d*u*_;break;default:Be("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],m=e[10],d=n+a+m;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-c)*u,this._y=(r-l)*u,this._z=(o-s)*u}else if(n>a&&n>m){let u=2*Math.sqrt(1+n-a-m);this._w=(h-c)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+l)/u}else if(a>m){let u=2*Math.sqrt(1+a-n-m);this._w=(r-l)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(c+h)/u}else{let u=2*Math.sqrt(1+m-n-a);this._w=(o-s)/u,this._x=(r+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(mn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Td=class Td{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Qd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Qd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),m=2*(r*n-o*e);return this.x=e+c*l+o*m-a*h,this.y=n+c*h+a*l-r*m,this.z=s+c*m+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=mn(this.x,t.x,e.x),this.y=mn(this.y,t.y,e.y),this.z=mn(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=mn(this.x,t,e),this.y=mn(this.y,t,e),this.z=mn(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return xu.copy(this).projectOnVector(t),this.sub(xu)}reflect(t){return this.sub(xu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(mn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Td.prototype.isVector3=!0;var I=Td,xu=new I,Qd=new Ri,Ed=class Ed{constructor(t,e,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],m=n[7],d=n[2],u=n[5],_=n[8],S=s[0],x=s[3],p=s[6],M=s[1],E=s[4],v=s[7],P=s[2],C=s[5],g=s[8];return r[0]=o*S+a*M+c*P,r[3]=o*x+a*E+c*C,r[6]=o*p+a*v+c*g,r[1]=l*S+h*M+m*P,r[4]=l*x+h*E+m*C,r[7]=l*p+h*v+m*g,r[2]=d*S+u*M+_*P,r[5]=d*x+u*E+_*C,r[8]=d*p+u*v+_*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],m=h*o-a*l,d=a*c-h*r,u=l*r-o*c,_=e*m+n*d+s*u;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/_;return t[0]=m*S,t[1]=(s*l-h*n)*S,t[2]=(a*n-s*o)*S,t[3]=d*S,t[4]=(h*e-s*c)*S,t[5]=(s*r-a*e)*S,t[6]=u*S,t[7]=(n*c-l*e)*S,t[8]=(o*e-n*r)*S,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return Za("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(_u.makeScale(t,e)),this}rotate(t){return Za("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(_u.makeRotation(-t)),this}translate(t,e){return Za("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(_u.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ed.prototype.isMatrix3=!0;var sn=Ed,_u=new sn,tf=new sn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ef=new sn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function L0(){let i={enabled:!0,workingColorSpace:bo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===zn&&(s.r=Pr(s.r),s.g=Pr(s.g),s.b=Pr(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===zn&&(s.r=oa(s.r),s.g=oa(s.g),s.b=oa(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Or?ja:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[bo]:{primaries:t,whitePoint:n,transfer:ja,toXYZ:tf,fromXYZ:ef,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ds},outputColorSpaceConfig:{drawingBufferColorSpace:ds}},[ds]:{primaries:t,whitePoint:n,transfer:zn,toXYZ:tf,fromXYZ:ef,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ds}}}),i}var vn=L0();function Pr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function oa(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Vo,kc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Vo===void 0&&(Vo=Qa("canvas")),Vo.width=t.width,Vo.height=t.height;let s=Vo.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Vo}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Qa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Pr(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Pr(e[n]/255)*255):e[n]=Pr(e[n]);return{data:e,width:t.width,height:t.height}}else return Be("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},N0=0,ua=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:N0++}),this.uuid=co(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(vu(s[o].image)):r.push(vu(s[o]))}else r=vu(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function vu(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?kc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Be("Texture: Unable to serialize Texture."),{})}var U0=0,yu=new I,gs=class i extends $s{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=rr,s=rr,r=ms,o=Qs,a=Is,c=as,l=i.DEFAULT_ANISOTROPY,h=Or){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:U0++}),this.uuid=co(),this.name="",this.source=new ua(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ne(0,0),this.repeat=new ne(1,1),this.center=new ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new sn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(yu).x}get height(){return this.source.getSize(yu).y}get depth(){return this.source.getSize(yu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Be(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Be(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==id)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Fs:t.x=t.x-Math.floor(t.x);break;case rr:t.x=t.x<0?0:1;break;case Bc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Fs:t.y=t.y-Math.floor(t.y);break;case rr:t.y=t.y<0?0:1;break;case Bc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};gs.DEFAULT_IMAGE=null;gs.DEFAULT_MAPPING=id;gs.DEFAULT_ANISOTROPY=1;var Ad=class Ad{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],m=c[8],d=c[1],u=c[5],_=c[9],S=c[2],x=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(m-S)<.01&&Math.abs(_-x)<.01){if(Math.abs(h+d)<.1&&Math.abs(m+S)<.1&&Math.abs(_+x)<.1&&Math.abs(l+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(l+1)/2,v=(u+1)/2,P=(p+1)/2,C=(h+d)/4,g=(m+S)/4,b=(_+x)/4;return E>v&&E>P?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=C/n,r=g/n):v>P?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=C/s,r=b/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=g/r,s=b/r),this.set(n,s,r,e),this}let M=Math.sqrt((x-_)*(x-_)+(m-S)*(m-S)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(x-_)/M,this.y=(m-S)/M,this.z=(d-h)/M,this.w=Math.acos((l+u+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=mn(this.x,t.x,e.x),this.y=mn(this.y,t.y,e.y),this.z=mn(this.z,t.z,e.z),this.w=mn(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=mn(this.x,t,e),this.y=mn(this.y,t,e),this.z=mn(this.z,t,e),this.w=mn(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ad.prototype.isVector4=!0;var gi=Ad,Gc=class extends $s{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ms,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new gi(0,0,t,e),this.scissorTest=!1,this.viewport=new gi(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new gs({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ms,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ua(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ii=class extends Gc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},el=class extends gs{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ci,this.minFilter=Ci,this.wrapR=rr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Vc=class extends gs{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ci,this.minFilter=Ci,this.wrapR=rr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ah=class ah{constructor(t,e,n,s,r,o,a,c,l,h,m,d,u,_,S,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,m,d,u,_,S,x)}set(t,e,n,s,r,o,a,c,l,h,m,d,u,_,S,x){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=m,p[14]=d,p[3]=u,p[7]=_,p[11]=S,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ah().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ho.setFromMatrixColumn(t,0).length(),r=1/Ho.setFromMatrixColumn(t,1).length(),o=1/Ho.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),m=Math.sin(r);if(t.order==="XYZ"){let d=o*h,u=o*m,_=a*h,S=a*m;e[0]=c*h,e[4]=-c*m,e[8]=l,e[1]=u+_*l,e[5]=d-S*l,e[9]=-a*c,e[2]=S-d*l,e[6]=_+u*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,u=c*m,_=l*h,S=l*m;e[0]=d+S*a,e[4]=_*a-u,e[8]=o*l,e[1]=o*m,e[5]=o*h,e[9]=-a,e[2]=u*a-_,e[6]=S+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,u=c*m,_=l*h,S=l*m;e[0]=d-S*a,e[4]=-o*m,e[8]=_+u*a,e[1]=u+_*a,e[5]=o*h,e[9]=S-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,u=o*m,_=a*h,S=a*m;e[0]=c*h,e[4]=_*l-u,e[8]=d*l+S,e[1]=c*m,e[5]=S*l+d,e[9]=u*l-_,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,u=o*l,_=a*c,S=a*l;e[0]=c*h,e[4]=S-d*m,e[8]=_*m+u,e[1]=m,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=u*m+_,e[10]=d-S*m}else if(t.order==="XZY"){let d=o*c,u=o*l,_=a*c,S=a*l;e[0]=c*h,e[4]=-m,e[8]=l*h,e[1]=d*m+S,e[5]=o*h,e[9]=u*m-_,e[2]=_*m-u,e[6]=a*h,e[10]=S*m+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(F0,t,O0)}lookAt(t,e,n){let s=this.elements;return As.subVectors(t,e),As.lengthSq()===0&&(As.z=1),As.normalize(),Yr.crossVectors(n,As),Yr.lengthSq()===0&&(Math.abs(n.z)===1?As.x+=1e-4:As.z+=1e-4,As.normalize(),Yr.crossVectors(n,As)),Yr.normalize(),ec.crossVectors(As,Yr),s[0]=Yr.x,s[4]=ec.x,s[8]=As.x,s[1]=Yr.y,s[5]=ec.y,s[9]=As.y,s[2]=Yr.z,s[6]=ec.z,s[10]=As.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],m=n[5],d=n[9],u=n[13],_=n[2],S=n[6],x=n[10],p=n[14],M=n[3],E=n[7],v=n[11],P=n[15],C=s[0],g=s[4],b=s[8],O=s[12],L=s[1],k=s[5],V=s[9],tt=s[13],z=s[2],nt=s[6],ct=s[10],q=s[14],at=s[3],Y=s[7],N=s[11],rt=s[15];return r[0]=o*C+a*L+c*z+l*at,r[4]=o*g+a*k+c*nt+l*Y,r[8]=o*b+a*V+c*ct+l*N,r[12]=o*O+a*tt+c*q+l*rt,r[1]=h*C+m*L+d*z+u*at,r[5]=h*g+m*k+d*nt+u*Y,r[9]=h*b+m*V+d*ct+u*N,r[13]=h*O+m*tt+d*q+u*rt,r[2]=_*C+S*L+x*z+p*at,r[6]=_*g+S*k+x*nt+p*Y,r[10]=_*b+S*V+x*ct+p*N,r[14]=_*O+S*tt+x*q+p*rt,r[3]=M*C+E*L+v*z+P*at,r[7]=M*g+E*k+v*nt+P*Y,r[11]=M*b+E*V+v*ct+P*N,r[15]=M*O+E*tt+v*q+P*rt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],m=t[6],d=t[10],u=t[14],_=t[3],S=t[7],x=t[11],p=t[15],M=c*u-l*d,E=a*u-l*m,v=a*d-c*m,P=o*u-l*h,C=o*d-c*h,g=o*m-a*h;return e*(S*M-x*E+p*v)-n*(_*M-x*P+p*C)+s*(_*E-S*P+p*g)-r*(_*v-S*C+x*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],h=t[10];return e*(o*h-a*l)-n*(r*h-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],m=t[9],d=t[10],u=t[11],_=t[12],S=t[13],x=t[14],p=t[15],M=e*a-n*o,E=e*c-s*o,v=e*l-r*o,P=n*c-s*a,C=n*l-r*a,g=s*l-r*c,b=h*S-m*_,O=h*x-d*_,L=h*p-u*_,k=m*x-d*S,V=m*p-u*S,tt=d*p-u*x,z=M*tt-E*V+v*k+P*L-C*O+g*b;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let nt=1/z;return t[0]=(a*tt-c*V+l*k)*nt,t[1]=(s*V-n*tt-r*k)*nt,t[2]=(S*g-x*C+p*P)*nt,t[3]=(d*C-m*g-u*P)*nt,t[4]=(c*L-o*tt-l*O)*nt,t[5]=(e*tt-s*L+r*O)*nt,t[6]=(x*v-_*g-p*E)*nt,t[7]=(h*g-d*v+u*E)*nt,t[8]=(o*V-a*L+l*b)*nt,t[9]=(n*L-e*V-r*b)*nt,t[10]=(_*C-S*v+p*M)*nt,t[11]=(m*v-h*C-u*M)*nt,t[12]=(a*O-o*k-c*b)*nt,t[13]=(e*k-n*O+s*b)*nt,t[14]=(S*E-_*P-x*M)*nt,t[15]=(h*P-m*E+d*M)*nt,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,m=a+a,d=r*l,u=r*h,_=r*m,S=o*h,x=o*m,p=a*m,M=c*l,E=c*h,v=c*m,P=n.x,C=n.y,g=n.z;return s[0]=(1-(S+p))*P,s[1]=(u+v)*P,s[2]=(_-E)*P,s[3]=0,s[4]=(u-v)*C,s[5]=(1-(d+p))*C,s[6]=(x+M)*C,s[7]=0,s[8]=(_+E)*g,s[9]=(x-M)*g,s[10]=(1-(d+S))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Ho.set(s[0],s[1],s[2]).length(),a=Ho.set(s[4],s[5],s[6]).length(),c=Ho.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Zs.copy(this);let l=1/o,h=1/a,m=1/c;return Zs.elements[0]*=l,Zs.elements[1]*=l,Zs.elements[2]*=l,Zs.elements[4]*=h,Zs.elements[5]*=h,Zs.elements[6]*=h,Zs.elements[8]*=m,Zs.elements[9]*=m,Zs.elements[10]*=m,e.setFromRotationMatrix(Zs),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,s,r,o,a=Us,c=!1){let l=this.elements,h=2*r/(e-t),m=2*r/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s),_,S;if(c)_=r/(o-r),S=o*r/(o-r);else if(a===Us)_=-(o+r)/(o-r),S=-2*o*r/(o-r);else if(a===la)_=-o/(o-r),S=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=m,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=S,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Us,c=!1){let l=this.elements,h=2/(e-t),m=2/(n-s),d=-(e+t)/(e-t),u=-(n+s)/(n-s),_,S;if(c)_=1/(o-r),S=o/(o-r);else if(a===Us)_=-2/(o-r),S=-(o+r)/(o-r);else if(a===la)_=-1/(o-r),S=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=m,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=_,l[14]=S,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};ah.prototype.isMatrix4=!0;var $e=ah,Ho=new I,Zs=new $e,F0=new I(0,0,0),O0=new I(1,1,1),Yr=new I,ec=new I,As=new I,nf=new $e,sf=new Ri,ss=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],m=s[2],d=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(mn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-mn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(mn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-m,u),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-mn(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(mn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-mn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:Be("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return nf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(nf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return sf.setFromEuler(this),this.setFromQuaternion(sf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ss.DEFAULT_ORDER="XYZ";var nl=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},B0=0,rf=new I,Wo=new Ri,wr=new $e,nc=new I,Ba=new I,z0=new I,k0=new Ri,of=new I(1,0,0),af=new I(0,1,0),lf=new I(0,0,1),cf={type:"added"},G0={type:"removed"},Xo={type:"childadded",child:null},Mu={type:"childremoved",child:null},si=class i extends $s{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:B0++}),this.uuid=co(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new I,e=new ss,n=new Ri,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new $e},normalMatrix:{value:new sn}}),this.matrix=new $e,this.matrixWorld=new $e,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new nl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Wo.setFromAxisAngle(t,e),this.quaternion.multiply(Wo),this}rotateOnWorldAxis(t,e){return Wo.setFromAxisAngle(t,e),this.quaternion.premultiply(Wo),this}rotateX(t){return this.rotateOnAxis(of,t)}rotateY(t){return this.rotateOnAxis(af,t)}rotateZ(t){return this.rotateOnAxis(lf,t)}translateOnAxis(t,e){return rf.copy(t).applyQuaternion(this.quaternion),this.position.add(rf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(of,t)}translateY(t){return this.translateOnAxis(af,t)}translateZ(t){return this.translateOnAxis(lf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(wr.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?nc.copy(t):nc.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ba.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wr.lookAt(Ba,nc,this.up):wr.lookAt(nc,Ba,this.up),this.quaternion.setFromRotationMatrix(wr),s&&(wr.extractRotation(s.matrixWorld),Wo.setFromRotationMatrix(wr),this.quaternion.premultiply(Wo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Je("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(cf),Xo.child=t,this.dispatchEvent(Xo),Xo.child=null):Je("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(G0),Mu.child=t,this.dispatchEvent(Mu),Mu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),wr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),wr.multiply(t.parent.matrixWorld)),t.applyMatrix4(wr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(cf),Xo.child=t,this.dispatchEvent(Xo),Xo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ba,t,z0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ba,k0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let m=c[l];r(t.shapes,m)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),m=o(t.shapes),d=o(t.skeletons),u=o(t.animations),_=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),m.length>0&&(n.shapes=m),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),_.length>0&&(n.nodes=_)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};si.DEFAULT_UP=new I(0,1,0);si.DEFAULT_MATRIX_AUTO_UPDATE=!0;si.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var qe=class extends si{constructor(){super(),this.isGroup=!0,this.type="Group"}},V0={type:"move"},da=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let S of t.hand.values()){let x=e.getJointPose(S,n),p=this._getHandJoint(l,S);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}let h=l.joints["index-finger-tip"],m=l.joints["thumb-tip"],d=h.position.distanceTo(m.position),u=.02,_=.005;l.inputState.pinching&&d>u+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=u-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(V0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new qe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},up={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zr={h:0,s:0,l:0},ic={h:0,s:0,l:0};function Su(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Bt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ds){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,vn.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=vn.workingColorSpace){return this.r=t,this.g=e,this.b=n,vn.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=vn.workingColorSpace){if(t=md(t,1),e=mn(e,0,1),n=mn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Su(o,r,t+1/3),this.g=Su(o,r,t),this.b=Su(o,r,t-1/3)}return vn.colorSpaceToWorking(this,s),this}setStyle(t,e=ds){function n(r){r!==void 0&&parseFloat(r)<1&&Be("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Be("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Be("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ds){let n=up[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Be("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Pr(t.r),this.g=Pr(t.g),this.b=Pr(t.b),this}copyLinearToSRGB(t){return this.r=oa(t.r),this.g=oa(t.g),this.b=oa(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ds){return vn.workingToColorSpace(ns.copy(this),t),Math.round(mn(ns.r*255,0,255))*65536+Math.round(mn(ns.g*255,0,255))*256+Math.round(mn(ns.b*255,0,255))}getHexString(t=ds){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=vn.workingColorSpace){vn.workingToColorSpace(ns.copy(this),e);let n=ns.r,s=ns.g,r=ns.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let m=o-a;switch(l=h<=.5?m/(o+a):m/(2-o-a),o){case n:c=(s-r)/m+(s<r?6:0);break;case s:c=(r-n)/m+2;break;case r:c=(n-s)/m+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=vn.workingColorSpace){return vn.workingToColorSpace(ns.copy(this),e),t.r=ns.r,t.g=ns.g,t.b=ns.b,t}getStyle(t=ds){vn.workingToColorSpace(ns.copy(this),t);let e=ns.r,n=ns.g,s=ns.b;return t!==ds?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Zr),this.setHSL(Zr.h+t,Zr.s+e,Zr.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Zr),t.getHSL(ic);let n=Ja(Zr.h,ic.h,e),s=Ja(Zr.s,ic.s,e),r=Ja(Zr.l,ic.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ns=new Bt;Bt.NAMES=up;var il=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Bt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},fa=class extends si{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ss,this.environmentIntensity=1,this.environmentRotation=new ss,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ks=new I,Tr=new I,bu=new I,Er=new I,qo=new I,Yo=new I,hf=new I,wu=new I,Tu=new I,Eu=new I,Au=new gi,Cu=new gi,Ru=new gi,Rr=class i{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ks.subVectors(t,e),s.cross(Ks);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ks.subVectors(s,e),Tr.subVectors(n,e),bu.subVectors(t,e);let o=Ks.dot(Ks),a=Ks.dot(Tr),c=Ks.dot(bu),l=Tr.dot(Tr),h=Tr.dot(bu),m=o*l-a*a;if(m===0)return r.set(0,0,0),null;let d=1/m,u=(l*c-a*h)*d,_=(o*h-a*c)*d;return r.set(1-u-_,_,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Er)===null?!1:Er.x>=0&&Er.y>=0&&Er.x+Er.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Er)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Er.x),c.addScaledVector(o,Er.y),c.addScaledVector(a,Er.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Au.setScalar(0),Cu.setScalar(0),Ru.setScalar(0),Au.fromBufferAttribute(t,e),Cu.fromBufferAttribute(t,n),Ru.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Au,r.x),o.addScaledVector(Cu,r.y),o.addScaledVector(Ru,r.z),o}static isFrontFacing(t,e,n,s){return Ks.subVectors(n,e),Tr.subVectors(t,e),Ks.cross(Tr).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ks.subVectors(this.c,this.b),Tr.subVectors(this.a,this.b),Ks.cross(Tr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;qo.subVectors(s,n),Yo.subVectors(r,n),wu.subVectors(t,n);let c=qo.dot(wu),l=Yo.dot(wu);if(c<=0&&l<=0)return e.copy(n);Tu.subVectors(t,s);let h=qo.dot(Tu),m=Yo.dot(Tu);if(h>=0&&m<=h)return e.copy(s);let d=c*m-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),e.copy(n).addScaledVector(qo,o);Eu.subVectors(t,r);let u=qo.dot(Eu),_=Yo.dot(Eu);if(_>=0&&u<=_)return e.copy(r);let S=u*l-c*_;if(S<=0&&l>=0&&_<=0)return a=l/(l-_),e.copy(n).addScaledVector(Yo,a);let x=h*_-u*m;if(x<=0&&m-h>=0&&u-_>=0)return hf.subVectors(r,s),a=(m-h)/(m-h+(u-_)),e.copy(s).addScaledVector(hf,a);let p=1/(x+S+d);return o=S*p,a=d*p,e.copy(n).addScaledVector(qo,o).addScaledVector(Yo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Rs=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Js.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Js.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Js.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Js):Js.fromBufferAttribute(r,o),Js.applyMatrix4(t.matrixWorld),this.expandByPoint(Js);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),sc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),sc.copy(n.boundingBox)),sc.applyMatrix4(t.matrixWorld),this.union(sc)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Js),Js.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(za),rc.subVectors(this.max,za),Zo.subVectors(t.a,za),Ko.subVectors(t.b,za),Jo.subVectors(t.c,za),Kr.subVectors(Ko,Zo),Jr.subVectors(Jo,Ko),vo.subVectors(Zo,Jo);let e=[0,-Kr.z,Kr.y,0,-Jr.z,Jr.y,0,-vo.z,vo.y,Kr.z,0,-Kr.x,Jr.z,0,-Jr.x,vo.z,0,-vo.x,-Kr.y,Kr.x,0,-Jr.y,Jr.x,0,-vo.y,vo.x,0];return!Pu(e,Zo,Ko,Jo,rc)||(e=[1,0,0,0,1,0,0,0,1],!Pu(e,Zo,Ko,Jo,rc))?!1:(oc.crossVectors(Kr,Jr),e=[oc.x,oc.y,oc.z],Pu(e,Zo,Ko,Jo,rc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Js).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Js).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ar[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ar[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ar[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ar[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ar[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ar[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ar[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ar[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ar),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ar=[new I,new I,new I,new I,new I,new I,new I,new I],Js=new I,sc=new Rs,Zo=new I,Ko=new I,Jo=new I,Kr=new I,Jr=new I,vo=new I,za=new I,rc=new I,oc=new I,yo=new I;function Pu(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){yo.fromArray(i,r);let a=s.x*Math.abs(yo.x)+s.y*Math.abs(yo.y)+s.z*Math.abs(yo.z),c=t.dot(yo),l=e.dot(yo),h=n.dot(yo);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Li=new I,ac=new ne,H0=0,ps=class extends $s{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:H0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=fd,this.updateRanges=[],this.gpuType=zs,this.version=0,this._normalizationScale=t!==void 0?Kh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ac.fromBufferAttribute(this,e),ac.applyMatrix3(t),this.setXY(e,ac.x,ac.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Li.fromBufferAttribute(this,e),Li.applyMatrix3(t),this.setXYZ(e,Li.x,Li.y,Li.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Li.fromBufferAttribute(this,e),Li.applyMatrix4(t),this.setXYZ(e,Li.x,Li.y,Li.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Li.fromBufferAttribute(this,e),Li.applyNormalMatrix(t),this.setXYZ(e,Li.x,Li.y,Li.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Li.fromBufferAttribute(this,e),Li.transformDirection(t),this.setXYZ(e,Li.x,Li.y,Li.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):xd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):_d(t,this.array)}};var sl=class extends ps{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var rl=class extends ps{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ye=class extends ps{constructor(t,e,n){super(new Float32Array(t),e,n)}},W0=new Rs,ka=new I,Iu=new I,or=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):W0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ka.subVectors(t,this.center);let e=ka.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ka,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Iu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ka.copy(t.center).add(Iu)),this.expandByPoint(ka.copy(t.center).sub(Iu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},X0=0,Ns=new $e,Du=new si,$o=new I,Cs=new Rs,Ga=new Rs,qi=new I,Un=class i extends $s{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:X0++}),this.uuid=co(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(g0(t)?rl:sl)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new sn().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ns.makeRotationFromQuaternion(t),this.applyMatrix4(Ns),this}rotateX(t){return Ns.makeRotationX(t),this.applyMatrix4(Ns),this}rotateY(t){return Ns.makeRotationY(t),this.applyMatrix4(Ns),this}rotateZ(t){return Ns.makeRotationZ(t),this.applyMatrix4(Ns),this}translate(t,e,n){return Ns.makeTranslation(t,e,n),this.applyMatrix4(Ns),this}scale(t,e,n){return Ns.makeScale(t,e,n),this.applyMatrix4(Ns),this}lookAt(t){return Du.lookAt(t),Du.updateMatrix(),this.applyMatrix4(Du.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($o).negate(),this.translate($o.x,$o.y,$o.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ye(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Be("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Cs.setFromBufferAttribute(r),this.morphTargetsRelative?(qi.addVectors(this.boundingBox.min,Cs.min),this.boundingBox.expandByPoint(qi),qi.addVectors(this.boundingBox.max,Cs.max),this.boundingBox.expandByPoint(qi)):(this.boundingBox.expandByPoint(Cs.min),this.boundingBox.expandByPoint(Cs.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new or);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(Cs.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ga.setFromBufferAttribute(a),this.morphTargetsRelative?(qi.addVectors(Cs.min,Ga.min),Cs.expandByPoint(qi),qi.addVectors(Cs.max,Ga.max),Cs.expandByPoint(qi)):(Cs.expandByPoint(Ga.min),Cs.expandByPoint(Ga.max))}Cs.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)qi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(qi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)qi.fromBufferAttribute(a,l),c&&($o.fromBufferAttribute(t,l),qi.add($o)),s=Math.max(s,n.distanceToSquared(qi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new ps(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let O=0;O<n.count;O++)a[O]=new I,c[O]=new I;let h=new I,m=new I,d=new I,u=new ne,_=new ne,S=new ne,x=new I,p=new I;function M(O,L,k){l[O]=l[L]=l[k]=1,h.fromBufferAttribute(n,O),m.fromBufferAttribute(n,L),d.fromBufferAttribute(n,k),u.fromBufferAttribute(r,O),_.fromBufferAttribute(r,L),S.fromBufferAttribute(r,k),m.sub(h),d.sub(h),_.sub(u),S.sub(u);let V=1/(_.x*S.y-S.x*_.y);isFinite(V)&&(x.copy(m).multiplyScalar(S.y).addScaledVector(d,-_.y).multiplyScalar(V),p.copy(d).multiplyScalar(_.x).addScaledVector(m,-S.x).multiplyScalar(V),a[O].add(x),a[L].add(x),a[k].add(x),c[O].add(p),c[L].add(p),c[k].add(p))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let O=0,L=E.length;O<L;++O){let k=E[O],V=k.start,tt=k.count;for(let z=V,nt=V+tt;z<nt;z+=3)M(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let v=new I,P=new I,C=new I,g=new I;function b(O){C.fromBufferAttribute(s,O),g.copy(C);let L=a[O];v.copy(L),v.sub(C.multiplyScalar(C.dot(L))).normalize(),P.crossVectors(g,L);let V=P.dot(c[O])<0?-1:1;o.setXYZW(O,v.x,v.y,v.z,V)}for(let O=0,L=n.count;O<L;++O)l[O]&&b(O);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ps(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let s=new I,r=new I,o=new I,a=new I,c=new I,l=new I,h=new I,m=new I;if(t)for(let d=0,u=t.count;d<u;d+=3){let _=t.getX(d+0),S=t.getX(d+1),x=t.getX(d+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,S),o.fromBufferAttribute(e,x),h.subVectors(o,r),m.subVectors(s,r),h.cross(m),a.fromBufferAttribute(n,_),c.fromBufferAttribute(n,S),l.fromBufferAttribute(n,x),a.add(h),c.add(h),l.add(h),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(S,c.x,c.y,c.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let d=0,u=e.count;d<u;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),m.subVectors(s,r),h.cross(m),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)qi.fromBufferAttribute(t,e),qi.normalize(),t.setXYZ(e,qi.x,qi.y,qi.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,m=a.normalized,d=new l.constructor(c.length*h),u=0,_=0;for(let S=0,x=c.length;S<x;S++){a.isInterleavedBufferAttribute?u=c[S]*a.data.stride+a.offset:u=c[S]*h;for(let p=0;p<h;p++)d[_++]=l[u++]}return new ps(d,h,m)}if(this.index===null)return Be("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,m=l.length;h<m;h++){let d=l[h],u=t(d,n);c.push(u)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let m=0,d=l.length;m<d;m++){let u=l[m];h.push(u.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],m=r[l];for(let d=0,u=m.length;d<u;d++)h.push(m[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let m=o[l];this.addGroup(m.start,m.count,m.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ol=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=fd,this.updateRanges=[],this.version=0,this.uuid=co()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=uf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=uf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function uf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=co()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var us=new I,pa=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Kh(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)us.fromBufferAttribute(this,e),us.applyMatrix4(t),this.setXYZ(e,us.x,us.y,us.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)us.fromBufferAttribute(this,e),us.applyNormalMatrix(t),this.setXYZ(e,us.x,us.y,us.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)us.fromBufferAttribute(this,e),us.transformDirection(t),this.setXYZ(e,us.x,us.y,us.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){tl("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ps(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){tl("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):xd(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):_d(t,this.data.array)}},Lu=new I,q0=new I,Y0=new sn,fs=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Lu.subVectors(n,e).cross(q0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Lu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Y0.getNormalMatrix(t),s=this.coplanarPoint(Lu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Z0=0,Os=class extends $s{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Z0++}),this.uuid=co(),this.name="",this.type="Material",this.blending=Ea,this.side=oo,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=td,this.blendDst=ed,this.blendEquation=Bs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=aa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ep,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pc,this.stencilZFail=Pc,this.stencilZPass=Pc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Be(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Be(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Bt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new fs().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ne().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ne().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},wo=class extends Os{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},jo,Va=new I,Qo=new I,ta=new I,ea=new ne,Ha=new ne,dp=new $e,lc=new I,Wa=new I,cc=new I,df=new ne,Nu=new ne,ff=new ne,ma=class extends si{constructor(t=new wo){if(super(),this.isSprite=!0,this.type="Sprite",jo===void 0){jo=new Un;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ol(e,5);jo.setIndex([0,1,2,0,2,3]),jo.setAttribute("position",new pa(n,3,0,!1)),jo.setAttribute("uv",new pa(n,2,3,!1))}this.geometry=jo,this.material=t,this.center=new ne(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Je('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Qo.setFromMatrixScale(this.matrixWorld),dp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ta.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Qo.multiplyScalar(-ta.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;hc(lc.set(-.5,-.5,0),ta,o,Qo,s,r),hc(Wa.set(.5,-.5,0),ta,o,Qo,s,r),hc(cc.set(.5,.5,0),ta,o,Qo,s,r),df.set(0,0),Nu.set(1,0),ff.set(1,1);let a=t.ray.intersectTriangle(lc,Wa,cc,!1,Va);if(a===null&&(hc(Wa.set(-.5,.5,0),ta,o,Qo,s,r),Nu.set(0,1),a=t.ray.intersectTriangle(lc,cc,Wa,!1,Va),a===null))return;let c=t.ray.origin.distanceTo(Va);c<t.near||c>t.far||e.push({distance:c,point:Va.clone(),uv:Rr.getInterpolation(Va,lc,Wa,cc,df,Nu,ff,new ne),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function hc(i,t,e,n,s,r){ea.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ha.x=r*ea.x-s*ea.y,Ha.y=s*ea.x+r*ea.y):Ha.copy(ea),i.copy(t),i.x+=Ha.x,i.y+=Ha.y,i.applyMatrix4(dp)}var Cr=new I,Uu=new I,uc=new I,dc=new I,jr=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Cr)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Cr.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Cr.copy(this.origin).addScaledVector(this.direction,e),Cr.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Uu.copy(t).add(e).multiplyScalar(.5),uc.copy(e).sub(t).normalize(),dc.copy(this.origin).sub(Uu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(uc),a=dc.dot(this.direction),c=-dc.dot(uc),l=dc.lengthSq(),h=Math.abs(1-o*o),m,d,u,_;if(h>0)if(m=o*c-a,d=o*a-c,_=r*h,m>=0)if(d>=-_)if(d<=_){let S=1/h;m*=S,d*=S,u=m*(m+o*d+2*a)+d*(o*m+d+2*c)+l}else d=r,m=Math.max(0,-(o*d+a)),u=-m*m+d*(d+2*c)+l;else d=-r,m=Math.max(0,-(o*d+a)),u=-m*m+d*(d+2*c)+l;else d<=-_?(m=Math.max(0,-(-o*r+a)),d=m>0?-r:Math.min(Math.max(-r,-c),r),u=-m*m+d*(d+2*c)+l):d<=_?(m=0,d=Math.min(Math.max(-r,-c),r),u=d*(d+2*c)+l):(m=Math.max(0,-(o*r+a)),d=m>0?r:Math.min(Math.max(-r,-c),r),u=-m*m+d*(d+2*c)+l);else d=o>0?-r:r,m=Math.max(0,-(o*d+a)),u=-m*m+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(Uu).addScaledVector(uc,d),u}intersectSphere(t,e){if(t.radius<0)return null;Cr.subVectors(t.center,this.origin);let n=Cr.dot(this.direction),s=Cr.dot(Cr)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,m=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),m>=0?(a=(t.min.z-d.z)*m,c=(t.max.z-d.z)*m):(a=(t.max.z-d.z)*m,c=(t.min.z-d.z)*m),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Cr)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,m=t.x-o.x,d=t.y-o.y,u=t.z-o.z,_=e.x-o.x,S=e.y-o.y,x=e.z-o.z,p=n.x-o.x,M=n.y-o.y,E=n.z-o.z,v=Math.abs(c),P=Math.abs(l),C=Math.abs(h),g,b,O,L,k,V,tt,z,nt,ct,q,at;if(v>=P&&v>=C?(O=c,V=m,nt=_,at=p,c>=0?(g=l,b=h,L=d,k=u,tt=S,z=x,ct=M,q=E):(g=h,b=l,L=u,k=d,tt=x,z=S,ct=E,q=M)):P>=C?(O=l,V=d,nt=S,at=M,l>=0?(g=h,b=c,L=u,k=m,tt=x,z=_,ct=E,q=p):(g=c,b=h,L=m,k=u,tt=_,z=x,ct=p,q=E)):(O=h,V=u,nt=x,at=E,h>=0?(g=c,b=l,L=m,k=d,tt=_,z=S,ct=p,q=M):(g=l,b=c,L=d,k=m,tt=S,z=_,ct=M,q=p)),O===0)return null;let Y=g/O,N=b/O,rt=1/O,Mt=L-Y*V,$t=k-N*V,$=tt-Y*nt,Et=z-N*nt,Qt=ct-Y*at,de=q-N*at,bt=Qt*Et-de*$,ve=Mt*de-$t*Qt,Ue=$*$t-Et*Mt;if(s){if(bt<0||ve<0||Ue<0)return null}else if((bt<0||ve<0||Ue<0)&&(bt>0||ve>0||Ue>0))return null;let ce=bt+ve+Ue;if(ce===0)return null;let We=rt*(bt*V+ve*nt+Ue*at);return(ce>0?We<0:We>0)?null:this.at(We/ce,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},rs=class extends Os{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ss,this.combine=nd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},pf=new $e,Mo=new jr,fc=new or,mf=new I,pc=new I,mc=new I,gc=new I,Fu=new I,xc=new I,gf=new I,_c=new I,Le=class extends si{constructor(t=new Un,e=new rs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){xc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],m=r[c];h!==0&&(Fu.fromBufferAttribute(m,t),o?xc.addScaledVector(Fu,h):xc.addScaledVector(Fu.sub(e),h))}e.add(xc)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fc.copy(n.boundingSphere),fc.applyMatrix4(r),Mo.copy(t.ray).recast(t.near),!(fc.containsPoint(Mo.origin)===!1&&(Mo.intersectSphere(fc,mf)===null||Mo.origin.distanceToSquared(mf)>(t.far-t.near)**2))&&(pf.copy(r).invert(),Mo.copy(t.ray).applyMatrix4(pf),!(n.boundingBox!==null&&Mo.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Mo)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,m=r.attributes.normal,d=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,S=d.length;_<S;_++){let x=d[_],p=o[x.materialIndex],M=Math.max(x.start,u.start),E=Math.min(a.count,Math.min(x.start+x.count,u.start+u.count));for(let v=M,P=E;v<P;v+=3){let C=a.getX(v),g=a.getX(v+1),b=a.getX(v+2);s=vc(this,p,t,n,l,h,m,C,g,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let _=Math.max(0,u.start),S=Math.min(a.count,u.start+u.count);for(let x=_,p=S;x<p;x+=3){let M=a.getX(x),E=a.getX(x+1),v=a.getX(x+2);s=vc(this,o,t,n,l,h,m,M,E,v),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let _=0,S=d.length;_<S;_++){let x=d[_],p=o[x.materialIndex],M=Math.max(x.start,u.start),E=Math.min(c.count,Math.min(x.start+x.count,u.start+u.count));for(let v=M,P=E;v<P;v+=3){let C=v,g=v+1,b=v+2;s=vc(this,p,t,n,l,h,m,C,g,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let _=Math.max(0,u.start),S=Math.min(c.count,u.start+u.count);for(let x=_,p=S;x<p;x+=3){let M=x,E=x+1,v=x+2;s=vc(this,o,t,n,l,h,m,M,E,v),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function K0(i,t,e,n,s,r,o,a){let c;if(t.side===$i?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===oo,a),c===null)return null;_c.copy(a),_c.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(_c);return l<e.near||l>e.far?null:{distance:l,point:_c.clone(),object:i}}function vc(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,pc),i.getVertexPosition(c,mc),i.getVertexPosition(l,gc);let h=K0(i,t,e,n,pc,mc,gc,gf);if(h){let m=new I;Rr.getBarycoord(gf,pc,mc,gc,m),s&&(h.uv=Rr.getInterpolatedAttribute(s,a,c,l,m,new ne)),r&&(h.uv1=Rr.getInterpolatedAttribute(r,a,c,l,m,new ne)),o&&(h.normal=Rr.getInterpolatedAttribute(o,a,c,l,m,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new I,materialIndex:0};Rr.getNormal(pc,mc,gc,d.normal),h.face=d,h.barycoord=m}return h}var Dr=class extends gs{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Ci,h=Ci,m,d){super(null,o,a,c,l,h,s,r,m,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ga=class extends ps{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},na=new $e,xf=new $e,yc=[],_f=new Rs,J0=new $e,Xa=new Le,qa=new or,Ni=class extends Le{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ga(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,J0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Rs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,na),_f.copy(t.boundingBox).applyMatrix4(na),this.boundingBox.union(_f)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new or),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,na),qa.copy(t.boundingSphere).applyMatrix4(na),this.boundingSphere.union(qa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Xa.geometry=this.geometry,Xa.material=this.material,Xa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qa.copy(this.boundingSphere),qa.applyMatrix4(n),t.ray.intersectsSphere(qa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,na),xf.multiplyMatrices(n,na),Xa.matrixWorld=xf,Xa.raycast(t,yc);for(let o=0,a=yc.length;o<a;o++){let c=yc[o];c.instanceId=r,c.object=this,e.push(c)}yc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ga(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Dr(new Float32Array(s*this.count),s,this.count,mh,zs));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},So=new or,$0=new ne(.5,.5),Mc=new I,Qr=class{constructor(t=new fs,e=new fs,n=new fs,s=new fs,r=new fs,o=new fs){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Us,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],m=r[5],d=r[6],u=r[7],_=r[8],S=r[9],x=r[10],p=r[11],M=r[12],E=r[13],v=r[14],P=r[15];if(s[0].setComponents(l-o,u-h,p-_,P-M).normalize(),s[1].setComponents(l+o,u+h,p+_,P+M).normalize(),s[2].setComponents(l+a,u+m,p+S,P+E).normalize(),s[3].setComponents(l-a,u-m,p-S,P-E).normalize(),n)s[4].setComponents(c,d,x,v).normalize(),s[5].setComponents(l-c,u-d,p-x,P-v).normalize();else if(s[4].setComponents(l-c,u-d,p-x,P-v).normalize(),e===Us)s[5].setComponents(l+c,u+d,p+x,P+v).normalize();else if(e===la)s[5].setComponents(c,d,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),So.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),So.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(So)}intersectsSprite(t){So.center.set(0,0,0);let e=$0.distanceTo(t.center);return So.radius=.7071067811865476+e,So.applyMatrix4(t.matrixWorld),this.intersectsSphere(So)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Mc.x=s.normal.x>0?t.max.x:t.min.x,Mc.y=s.normal.y>0?t.max.y:t.min.y,Mc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Mc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},vf=new $e,Hc=class i{constructor(){this.coordinateSystem=Us,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];vf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Qr),n[s].setFromProjectionMatrix(vf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Qr),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var xa=class extends Os{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Bt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Wc=new I,Xc=new I,yf=new $e,Ya=new jr,Sc=new or,Ou=new I,Mf=new I,al=class extends si{constructor(t=new Un,e=new xa){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Wc.fromBufferAttribute(e,s-1),Xc.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Wc.distanceTo(Xc);t.setAttribute("lineDistance",new Ye(n,1))}else Be("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sc.copy(n.boundingSphere),Sc.applyMatrix4(s),Sc.radius+=r,t.ray.intersectsSphere(Sc)===!1)return;yf.copy(s).invert(),Ya.copy(t.ray).applyMatrix4(yf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let u=Math.max(0,o.start),_=Math.min(h.count,o.start+o.count);for(let S=u,x=_-1;S<x;S+=l){let p=h.getX(S),M=h.getX(S+1),E=bc(this,t,Ya,c,p,M,S);E&&e.push(E)}if(this.isLineLoop){let S=h.getX(_-1),x=h.getX(u),p=bc(this,t,Ya,c,S,x,_-1);p&&e.push(p)}}else{let u=Math.max(0,o.start),_=Math.min(d.count,o.start+o.count);for(let S=u,x=_-1;S<x;S+=l){let p=bc(this,t,Ya,c,S,S+1,S);p&&e.push(p)}if(this.isLineLoop){let S=bc(this,t,Ya,c,_-1,u,_-1);S&&e.push(S)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function bc(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(Wc.fromBufferAttribute(a,s),Xc.fromBufferAttribute(a,r),e.distanceSqToSegment(Wc,Xc,Ou,Mf)>n)return;Ou.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Ou);if(!(l<t.near||l>t.far))return{distance:l,point:Mf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Lr=class extends Os{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Sf=new $e,qu=new jr,wc=new or,Tc=new I,to=class extends si{constructor(t=new Un,e=new Lr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wc.copy(n.boundingSphere),wc.applyMatrix4(s),wc.radius+=r,t.ray.intersectsSphere(wc)===!1)return;Sf.copy(s).invert(),qu.copy(t.ray).applyMatrix4(Sf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,m=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),u=Math.min(l.count,o.start+o.count);for(let _=d,S=u;_<S;_++){let x=l.getX(_);Tc.fromBufferAttribute(m,x),bf(Tc,x,c,s,t,e,this)}}else{let d=Math.max(0,o.start),u=Math.min(m.count,o.start+o.count);for(let _=d,S=u;_<S;_++)Tc.fromBufferAttribute(m,_),bf(Tc,_,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function bf(i,t,e,n,s,r,o){let a=qu.distanceSqToPoint(i);if(a<e){let c=new I;qu.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ll=class extends gs{constructor(t=[],e=Po,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Nr=class extends gs{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var js=class extends gs{constructor(t,e,n=tr,s,r,o,a=Ci,c=Ci,l,h=Ir,m=1){if(h!==Ir&&h!==er)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:m};super(d,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ua(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},cl=class extends js{constructor(t,e=tr,n=Po,s,r,o=Ci,a=Ci,c,l=Ir){let h={width:t,height:t,depth:1},m=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,c,l),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},hl=class extends gs{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},He=class i extends Un{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],m=[],d=0,u=0;_("z","y","x",-1,-1,n,e,t,o,r,0),_("z","y","x",1,-1,n,e,-t,o,r,1),_("x","z","y",1,1,t,n,e,s,o,2),_("x","z","y",1,-1,t,n,-e,s,o,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ye(l,3)),this.setAttribute("normal",new Ye(h,3)),this.setAttribute("uv",new Ye(m,2));function _(S,x,p,M,E,v,P,C,g,b,O){let L=v/g,k=P/b,V=v/2,tt=P/2,z=C/2,nt=g+1,ct=b+1,q=0,at=0,Y=new I;for(let N=0;N<ct;N++){let rt=N*k-tt;for(let Mt=0;Mt<nt;Mt++){let $t=Mt*L-V;Y[S]=$t*M,Y[x]=rt*E,Y[p]=z,l.push(Y.x,Y.y,Y.z),Y[S]=0,Y[x]=0,Y[p]=C>0?1:-1,h.push(Y.x,Y.y,Y.z),m.push(Mt/g),m.push(1-N/b),q+=1}}for(let N=0;N<b;N++)for(let rt=0;rt<g;rt++){let Mt=d+rt+nt*N,$t=d+rt+nt*(N+1),$=d+(rt+1)+nt*(N+1),Et=d+(rt+1)+nt*N;c.push(Mt,$t,Et),c.push($t,$,Et),at+=6}a.addGroup(u,at,O),u+=at,d+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},_a=class i extends Un{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],h=e/2,m=Math.PI/2*t,d=e,u=2*m+d,_=n*2+r,S=s+1,x=new I,p=new I;for(let M=0;M<=_;M++){let E=0,v=0,P=0,C=0;if(M<=n){let O=M/n,L=O*Math.PI/2;v=-h-t*Math.cos(L),P=t*Math.sin(L),C=-t*Math.cos(L),E=O*m}else if(M<=n+r){let O=(M-n)/r;v=-h+O*e,P=t,C=0,E=m+O*d}else{let O=(M-n-r)/n,L=O*Math.PI/2;v=h+t*Math.sin(L),P=t*Math.cos(L),C=t*Math.sin(L),E=m+d+O*m}let g=Math.max(0,Math.min(1,E/u)),b=0;M===0?b=.5/s:M===_&&(b=-.5/s);for(let O=0;O<=s;O++){let L=O/s,k=L*Math.PI*2,V=Math.sin(k),tt=Math.cos(k);p.x=-P*tt,p.y=v,p.z=P*V,a.push(p.x,p.y,p.z),x.set(-P*tt,C,P*V),x.normalize(),c.push(x.x,x.y,x.z),l.push(L+b,g)}if(M>0){let O=(M-1)*S;for(let L=0;L<s;L++){let k=O+L,V=O+L+1,tt=M*S+L,z=M*S+L+1;o.push(k,V,tt),o.push(V,z,tt)}}}this.setIndex(o),this.setAttribute("position",new Ye(a,3)),this.setAttribute("normal",new Ye(c,3)),this.setAttribute("uv",new Ye(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},ul=class i extends Un{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new I,h=new ne;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let m=0,d=3;m<=e;m++,d+=3){let u=n+m/e*s;l.x=t*Math.cos(u),l.y=t*Math.sin(u),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let m=1;m<=e;m++)r.push(m,m+1,0);this.setIndex(r),this.setAttribute("position",new Ye(o,3)),this.setAttribute("normal",new Ye(a,3)),this.setAttribute("uv",new Ye(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},In=class i extends Un{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],m=[],d=[],u=[],_=0,S=[],x=n/2,p=0;M(),o===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new Ye(m,3)),this.setAttribute("normal",new Ye(d,3)),this.setAttribute("uv",new Ye(u,2));function M(){let v=new I,P=new I,C=0,g=(e-t)/n;for(let b=0;b<=r;b++){let O=[],L=b/r,k=L*(e-t)+t;for(let V=0;V<=s;V++){let tt=V/s,z=tt*c+a,nt=Math.sin(z),ct=Math.cos(z);P.x=k*nt,P.y=-L*n+x,P.z=k*ct,m.push(P.x,P.y,P.z),v.set(nt,g,ct).normalize(),d.push(v.x,v.y,v.z),u.push(tt,1-L),O.push(_++)}S.push(O)}for(let b=0;b<s;b++)for(let O=0;O<r;O++){let L=S[O][b],k=S[O+1][b],V=S[O+1][b+1],tt=S[O][b+1];(t>0||O!==0)&&(h.push(L,k,tt),C+=3),(e>0||O!==r-1)&&(h.push(k,V,tt),C+=3)}l.addGroup(p,C,0),p+=C}function E(v){let P=_,C=new ne,g=new I,b=0,O=v===!0?t:e,L=v===!0?1:-1;for(let V=1;V<=s;V++)m.push(0,x*L,0),d.push(0,L,0),u.push(.5,.5),_++;let k=_;for(let V=0;V<=s;V++){let z=V/s*c+a,nt=Math.cos(z),ct=Math.sin(z);g.x=O*ct,g.y=x*L,g.z=O*nt,m.push(g.x,g.y,g.z),d.push(0,L,0),C.x=nt*.5+.5,C.y=ct*.5*L+.5,u.push(C.x,C.y),_++}for(let V=0;V<s;V++){let tt=P+V,z=k+V;v===!0?h.push(z,z+1,tt):h.push(z+1,z,tt),b+=3}l.addGroup(p,b,v===!0?1:2),p+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},To=class i extends In{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},qc=class i extends Un{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new Ye(r,3)),this.setAttribute("normal",new Ye(r.slice(),3)),this.setAttribute("uv",new Ye(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let E=new I,v=new I,P=new I;for(let C=0;C<e.length;C+=3)u(e[C+0],E),u(e[C+1],v),u(e[C+2],P),c(E,v,P,M)}function c(M,E,v,P){let C=P+1,g=[];for(let b=0;b<=C;b++){g[b]=[];let O=M.clone().lerp(v,b/C),L=E.clone().lerp(v,b/C),k=C-b;for(let V=0;V<=k;V++)V===0&&b===C?g[b][V]=O:g[b][V]=O.clone().lerp(L,V/k)}for(let b=0;b<C;b++)for(let O=0;O<2*(C-b)-1;O++){let L=Math.floor(O/2);O%2===0?(d(g[b][L+1]),d(g[b+1][L]),d(g[b][L])):(d(g[b][L+1]),d(g[b+1][L+1]),d(g[b+1][L]))}}function l(M){let E=new I;for(let v=0;v<r.length;v+=3)E.x=r[v+0],E.y=r[v+1],E.z=r[v+2],E.normalize().multiplyScalar(M),r[v+0]=E.x,r[v+1]=E.y,r[v+2]=E.z}function h(){let M=new I;for(let E=0;E<r.length;E+=3){M.x=r[E+0],M.y=r[E+1],M.z=r[E+2];let v=x(M)/2/Math.PI+.5,P=p(M)/Math.PI+.5;o.push(v,1-P)}_(),m()}function m(){for(let M=0;M<o.length;M+=6){let E=o[M+0],v=o[M+2],P=o[M+4],C=Math.max(E,v,P),g=Math.min(E,v,P);C>.9&&g<.1&&(E<.2&&(o[M+0]+=1),v<.2&&(o[M+2]+=1),P<.2&&(o[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function u(M,E){let v=M*3;E.x=t[v+0],E.y=t[v+1],E.z=t[v+2]}function _(){let M=new I,E=new I,v=new I,P=new I,C=new ne,g=new ne,b=new ne;for(let O=0,L=0;O<r.length;O+=9,L+=6){M.set(r[O+0],r[O+1],r[O+2]),E.set(r[O+3],r[O+4],r[O+5]),v.set(r[O+6],r[O+7],r[O+8]),C.set(o[L+0],o[L+1]),g.set(o[L+2],o[L+3]),b.set(o[L+4],o[L+5]),P.copy(M).add(E).add(v).divideScalar(3);let k=x(P);S(C,L+0,M,k),S(g,L+2,E,k),S(b,L+4,v,k)}}function S(M,E,v,P){P<0&&M.x===1&&(o[E]=M.x-1),v.x===0&&v.z===0&&(o[E]=P/2/Math.PI+.5)}function x(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Yc=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Be("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,u=(o-h)/d;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new ne:new I);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new I,s=[],r=[],o=[],a=new I,c=new $e;for(let u=0;u<=t;u++){let _=u/t;s[u]=this.getTangentAt(_,new I)}r[0]=new I,o[0]=new I;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),m=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),m<=l&&(l=m,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let _=Math.acos(mn(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(c.makeRotationAxis(a,_))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(mn(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let _=1;_<=t;_++)r[_].applyMatrix4(c.makeRotationAxis(s[_],u*_)),o[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}};function vd(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,m){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,u=(a-o)/h-(c-o)/(h+m)+(c-a)/m;d*=h,u*=h,s(o,a,d,u)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var wf=new I,Tf=new I,Bu=new vd,zu=new vd,ku=new vd,va=class extends Yc{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new I){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Tf.subVectors(s[0],s[1]).add(s[0]),l=Tf);let m=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(wf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=wf),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,_=Math.pow(l.distanceToSquared(m),u),S=Math.pow(m.distanceToSquared(d),u),x=Math.pow(d.distanceToSquared(h),u);S<1e-4&&(S=1),_<1e-4&&(_=S),x<1e-4&&(x=S),Bu.initNonuniformCatmullRom(l.x,m.x,d.x,h.x,_,S,x),zu.initNonuniformCatmullRom(l.y,m.y,d.y,h.y,_,S,x),ku.initNonuniformCatmullRom(l.z,m.z,d.z,h.z,_,S,x)}else this.curveType==="catmullrom"&&(Bu.initCatmullRom(l.x,m.x,d.x,h.x,this.tension),zu.initCatmullRom(l.y,m.y,d.y,h.y,this.tension),ku.initCatmullRom(l.z,m.z,d.z,h.z,this.tension));return n.set(Bu.calc(c),zu.calc(c),ku.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var ya=class i extends qc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Yi=class i extends Un{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,m=t/a,d=e/c,u=[],_=[],S=[],x=[];for(let p=0;p<h;p++){let M=p*d-o;for(let E=0;E<l;E++){let v=E*m-r;_.push(v,-M,0),S.push(0,0,1),x.push(E/a),x.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<a;M++){let E=M+l*p,v=M+l*(p+1),P=M+1+l*(p+1),C=M+1+l*p;u.push(E,v,C),u.push(v,P,C)}this.setIndex(u),this.setAttribute("position",new Ye(_,3)),this.setAttribute("normal",new Ye(S,3)),this.setAttribute("uv",new Ye(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var os=class i extends Un{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],m=new I,d=new I,u=[],_=[],S=[],x=[];for(let p=0;p<=n;p++){let M=[],E=p/n,v=o+E*a,P=t*Math.cos(v),C=Math.sqrt(t*t-P*P),g=0;p===0&&o===0?g=.5/e:p===n&&c===Math.PI&&(g=-.5/e);for(let b=0;b<=e;b++){let O=b/e,L=s+O*r;m.x=-C*Math.cos(L),m.y=P,m.z=C*Math.sin(L),_.push(m.x,m.y,m.z),d.copy(m).normalize(),S.push(d.x,d.y,d.z),x.push(O+g,1-E),M.push(l++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){let E=h[p][M+1],v=h[p][M],P=h[p+1][M],C=h[p+1][M+1];(p!==0||o>0)&&u.push(E,v,C),(p!==n-1||c<Math.PI)&&u.push(v,P,C)}this.setIndex(u),this.setAttribute("position",new Ye(_,3)),this.setAttribute("normal",new Ye(S,3)),this.setAttribute("uv",new Ye(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Io(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Ef(s))s.isRenderTargetTexture?(Be("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Ef(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function ls(i){let t={};for(let e=0;e<i.length;e++){let n=Io(i[e]);for(let s in n)t[s]=n[s]}return t}function Ef(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function j0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function yd(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:vn.workingColorSpace}var xs={clone:Io,merge:ls},Q0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ri=class extends Os{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Q0,this.fragmentShader=tm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Io(t.uniforms),this.uniformsGroups=j0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Bt().setHex(s.value);break;case"v2":this.uniforms[n].value=new ne().fromArray(s.value);break;case"v3":this.uniforms[n].value=new I().fromArray(s.value);break;case"v4":this.uniforms[n].value=new gi().fromArray(s.value);break;case"m3":this.uniforms[n].value=new sn().fromArray(s.value);break;case"m4":this.uniforms[n].value=new $e().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ma=class extends ri{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},qt=class extends Os{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ul,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ss,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var dl=class extends Os{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ul,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}};var Zc=class extends Os{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Kc=class extends Os{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ia(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ec(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var eo=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Jc=class extends eo{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hu,endingEnd:Hu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Wu:r=t,a=2*e-n;break;case Xu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Wu:o=t,c=2*n-e;break;case Xu:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,m=this._offsetNext,d=this._weightPrev,u=this._weightNext,_=(n-e)/(s-e),S=_*_,x=S*_,p=-d*x+2*d*S-d*_,M=(1+d)*x+(-1.5-2*d)*S+(-.5+d)*_+1,E=(-1-u)*x+(1.5+u)*S+.5*_,v=u*x-u*S;for(let P=0;P!==a;++P)r[P]=p*o[h+P]+M*o[l+P]+E*o[c+P]+v*o[m+P];return r}},$c=class extends eo{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),m=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*m+o[c+d]*h;return r}},jc=class extends eo{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Qc=class extends eo{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this.inTangents,m=this.outTangents;if(!h||!m){let _=(n-e)/(s-e),S=1-_;for(let x=0;x!==a;++x)r[x]=o[l+x]*S+o[c+x]*_;return r}let d=a*2,u=t-1;for(let _=0;_!==a;++_){let S=o[l+_],x=o[c+_],p=u*d+_*2,M=m[p],E=m[p+1],v=t*d+_*2,P=h[v],C=h[v+1],g=nm(n,e,M,P,s);r[_]=fp(g,S,E,C,x)}return r}};function fp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function em(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function nm(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=fp(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let c=em(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var Ps=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ia(e,this.TimeBufferType),this.values=ia(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ia(t.times,Array),values:ia(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Ec(t.settings)&&(n.settings={inTangents:ia(t.settings.inTangents,Array),outTangents:ia(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new jc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new $c(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Jc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Qc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case $a:e=this.InterpolantFactoryMethodDiscrete;break;case zc:e=this.InterpolantFactoryMethodLinear;break;case Rc:e=this.InterpolantFactoryMethodSmooth;break;case Vu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Be("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $a;case this.InterpolantFactoryMethodLinear:return zc;case this.InterpolantFactoryMethodSmooth:return Rc;case this.InterpolantFactoryMethodBezier:return Vu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Ec(this.settings)&&(Af(this.settings.inTangents,t),Af(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Ec(this.settings)&&(Cf(this.settings.inTangents,t),Cf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Je("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Je("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){Je("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){Je("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&x0(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Je("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Rc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let m=a*n,d=m-n,u=m+n;for(let _=0;_!==n;++_){let S=e[m+_];if(S!==e[d+_]||S!==e[u+_]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let m=a*n,d=o*n;for(let u=0;u!==n;++u)e[d+u]=e[m+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ec(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Af(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Cf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Ps.prototype.ValueTypeName="";Ps.prototype.TimeBufferType=Float32Array;Ps.prototype.ValueBufferType=Float32Array;Ps.prototype.DefaultInterpolation=zc;var no=class extends Ps{constructor(t,e,n){super(t,e,n)}};no.prototype.ValueTypeName="bool";no.prototype.ValueBufferType=Array;no.prototype.DefaultInterpolation=$a;no.prototype.InterpolantFactoryMethodLinear=void 0;no.prototype.InterpolantFactoryMethodSmooth=void 0;var th=class extends Ps{constructor(t,e,n,s){super(t,e,n,s)}};th.prototype.ValueTypeName="color";var eh=class extends Ps{constructor(t,e,n,s){super(t,e,n,s)}};eh.prototype.ValueTypeName="number";var nh=class extends eo{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Ri.slerpFlat(r,0,o,l-a,o,l,c);return r}},fl=class extends Ps{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new nh(this.times,this.values,this.getValueSize(),t)}};fl.prototype.ValueTypeName="quaternion";fl.prototype.InterpolantFactoryMethodSmooth=void 0;var io=class extends Ps{constructor(t,e,n){super(t,e,n)}};io.prototype.ValueTypeName="string";io.prototype.ValueBufferType=Array;io.prototype.DefaultInterpolation=$a;io.prototype.InterpolantFactoryMethodLinear=void 0;io.prototype.InterpolantFactoryMethodSmooth=void 0;var ih=class extends Ps{constructor(t,e,n,s){super(t,e,n,s)}};ih.prototype.ValueTypeName="vector";var sh=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,m){return l.push(h,m),this},this.removeHandler=function(h){let m=l.indexOf(h);return m!==-1&&l.splice(m,2),this},this.getHandler=function(h){for(let m=0,d=l.length;m<d;m+=2){let u=l[m],_=l[m+1];if(u.global&&(u.lastIndex=0),u.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},pp=new sh,rh=class{constructor(t){this.manager=t!==void 0?t:pp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};rh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Sa=class extends si{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},pl=class extends Sa{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(si.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Gu=new $e,Rf=new I,Pf=new I,ml=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ne(512,512),this.mapType=as,this.map=null,this.mapPass=null,this.matrix=new $e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qr,this._frameExtents=new ne(1,1),this._viewportCount=1,this._viewports=[new gi(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Rf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Rf),Pf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Pf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Gu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Gu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===la||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(Gu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ac=new I,Cc=new Ri,sr=new I,gl=class extends si{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $e,this.projectionMatrix=new $e,this.projectionMatrixInverse=new $e,this.coordinateSystem=Us,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ac,Cc,sr),sr.x===1&&sr.y===1&&sr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ac,Cc,sr.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Ac,Cc,sr),sr.x===1&&sr.y===1&&sr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ac,Cc,sr.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},$r=new I,If=new ne,Df=new ne,is=class extends gl{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ha*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ka*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ha*2*Math.atan(Math.tan(Ka*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){$r.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set($r.x,$r.y).multiplyScalar(-t/$r.z),$r.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set($r.x,$r.y).multiplyScalar(-t/$r.z)}getViewSize(t,e){return this.getViewBounds(t,If,Df),e.subVectors(Df,If)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ka*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Yu=class extends ml{constructor(){super(new is(90,1,.5,500)),this.isPointLightShadow=!0}},ba=class extends Sa{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Yu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Eo=class extends gl{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Zu=class extends ml{constructor(){super(new Eo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xl=class extends Sa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(si.DEFAULT_UP),this.updateMatrix(),this.target=new si,this.shadow=new Zu}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var sa=-90,ra=1,wa=class extends si{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new is(sa,ra,t,e);s.layers=this.layers,this.add(s);let r=new is(sa,ra,t,e);r.layers=this.layers,this.add(r);let o=new is(sa,ra,t,e);o.layers=this.layers,this.add(o);let a=new is(sa,ra,t,e);a.layers=this.layers,this.add(a);let c=new is(sa,ra,t,e);c.layers=this.layers,this.add(c);let l=new is(sa,ra,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Us)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===la)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,m=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=S,t.setRenderTarget(n,5,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(m,d,u),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},oh=class extends is{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},_l=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=im.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function im(){this._document.hidden===!1&&this.reset()}var Md="\\[\\]\\.:\\/",sm=new RegExp("["+Md+"]","g"),Sd="[^"+Md+"]",rm="[^"+Md.replace("\\.","")+"]",om=/((?:WC+[\/:])*)/.source.replace("WC",Sd),am=/(WCOD+)?/.source.replace("WCOD",rm),lm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sd),cm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sd),hm=new RegExp("^"+om+am+lm+cm+"$"),um=["material","materials","bones","map"],Ku=class{constructor(t,e,n){let s=n||ci.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ci=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(sm,"")}static parseTrackName(t){let e=hm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);um.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Be("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;Je("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ci.Composite=Ku;ci.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ci.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ci.prototype.GetterByBindingType=[ci.prototype._getValue_direct,ci.prototype._getValue_array,ci.prototype._getValue_arrayElement,ci.prototype._getValue_toArray];ci.prototype.SetterByBindingTypeAndVersioning=[[ci.prototype._setValue_direct,ci.prototype._setValue_direct_setNeedsUpdate,ci.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ci.prototype._setValue_array,ci.prototype._setValue_array_setNeedsUpdate,ci.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ci.prototype._setValue_arrayElement,ci.prototype._setValue_arrayElement_setNeedsUpdate,ci.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ci.prototype._setValue_fromArray,ci.prototype._setValue_fromArray_setNeedsUpdate,ci.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ty=new Float32Array(1);var Ur=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=mn(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(mn(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Cd=class Cd{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Cd.prototype.isMatrix2=!0;var Ju=Cd;var vl=class extends $s{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function bd(i,t,e,n){let s=dm(n);switch(e){case ld:return i*t;case mh:return i*t/s.components*s.byteLength;case gh:return i*t/s.components*s.byteLength;case lo:return i*t*2/s.components*s.byteLength;case xh:return i*t*2/s.components*s.byteLength;case cd:return i*t*3/s.components*s.byteLength;case Is:return i*t*4/s.components*s.byteLength;case _h:return i*t*4/s.components*s.byteLength;case Rl:case Pl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Il:case Dl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case yh:case Sh:return Math.max(i,16)*Math.max(t,8)/4;case vh:case Mh:return Math.max(i,8)*Math.max(t,8)/2;case bh:case wh:case Eh:case Ah:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Th:case Ll:case Ch:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Rh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ph:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ih:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Dh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Lh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Nh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Uh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Fh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Oh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Bh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case zh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case kh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Gh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Vh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Hh:case Wh:case Xh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case qh:case Yh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Nl:case Zh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function dm(i){switch(i){case as:case sd:return{byteLength:1,components:1};case Ca:case rd:case hi:return{byteLength:2,components:1};case fh:case ph:return{byteLength:2,components:4};case tr:case dh:case zs:return{byteLength:4,components:1};case od:case ad:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?Be("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Fp(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function xm(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,m=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let u;if(l instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array!="undefined"&&l instanceof Float16Array)u=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=i.SHORT;else if(l instanceof Uint32Array)u=i.UNSIGNED_INT;else if(l instanceof Int32Array)u=i.INT;else if(l instanceof Int8Array)u=i.BYTE;else if(l instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:m}}function n(a,c,l){let h=c.array,m=c.updateRanges;if(i.bindBuffer(l,a),m.length===0)i.bufferSubData(l,0,h);else{m.sort((u,_)=>u.start-_.start);let d=0;for(let u=1;u<m.length;u++){let _=m[d],S=m[u];S.start<=_.start+_.count+1?_.count=Math.max(_.count,S.start+S.count-_.start):(++d,m[d]=S)}m.length=d+1;for(let u=0,_=m.length;u<_;u++){let S=m[u];i.bufferSubData(l,S.start*h.BYTES_PER_ELEMENT,h,S.start,S.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var _m=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vm=`#ifdef USE_ALPHAHASH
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
#endif`,ym=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wm=`#ifdef USE_AOMAP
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
#endif`,Tm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Em=`#ifdef USE_BATCHING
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
#endif`,Am=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Im=`#ifdef USE_IRIDESCENCE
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
#endif`,Dm=`#ifdef USE_BUMPMAP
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
#endif`,Lm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Nm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Um=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Om=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Bm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,zm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,km=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Gm=`#define PI 3.141592653589793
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
} // validated`,Vm=`vec3 transformedNormal = objectNormal;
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
#endif`,Hm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ym="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Km=`#ifdef USE_ENVMAP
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
#endif`,Jm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,$m=`#ifdef USE_ENVMAP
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
#endif`,jm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qm=`#ifdef USE_ENVMAP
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
#endif`,tg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,eg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ng=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ig=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sg=`#ifdef USE_GRADIENTMAP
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
}`,rg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,og=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ag=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,cg=`#ifdef USE_ENVMAP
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
#endif`,hg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pg=`PhysicalMaterial material;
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
#endif`,mg=`uniform sampler2D dfgLUT;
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
}`,gg=`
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
#endif`,xg=`#if defined( RE_IndirectDiffuse )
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
#endif`,_g=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,yg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Eg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ag=`#if defined( USE_POINTS_UV )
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
#endif`,Cg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ig=`#if defined( USE_MORPHCOLORS )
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
#endif`,Dg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lg=`#ifdef USE_MORPHTARGETS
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
#endif`,Ng=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ug=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Fg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Og=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,kg=`#ifdef USE_NORMALMAP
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
#endif`,Gg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Yg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Kg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$g=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ex=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,nx=`float getShadowMask() {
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
}`,ix=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sx=`#ifdef USE_SKINNING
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
#endif`,rx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ox=`#ifdef USE_SKINNING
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
#endif`,ax=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ux=`#ifdef USE_TRANSMISSION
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
#endif`,dx=`#ifdef USE_TRANSMISSION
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
#endif`,fx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,px=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,xx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_x=`uniform sampler2D t2D;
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
}`,vx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yx=`uniform float backgroundBlurriness;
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
}`,Mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bx=`#include <common>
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
}`,wx=`#if DEPTH_PACKING == 3200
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
}`,Tx=`#define DISTANCE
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
}`,Ex=`#define DISTANCE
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
}`,Ax=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rx=`uniform float scale;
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
}`,Px=`uniform vec3 diffuse;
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
}`,Ix=`#include <common>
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
}`,Dx=`uniform vec3 diffuse;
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
}`,Lx=`#define LAMBERT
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
}`,Nx=`#define LAMBERT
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
}`,Ux=`#define MATCAP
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
}`,Fx=`#define MATCAP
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
}`,Ox=`#define NORMAL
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
}`,Bx=`#define NORMAL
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
}`,zx=`#define PHONG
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
}`,kx=`#define PHONG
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
}`,Gx=`#define STANDARD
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
}`,Vx=`#define STANDARD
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
}`,Hx=`#define TOON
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
}`,Wx=`#define TOON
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
}`,Xx=`uniform float size;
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
}`,qx=`uniform vec3 diffuse;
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
}`,Yx=`#include <common>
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
}`,Zx=`uniform vec3 color;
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
}`,Kx=`uniform float rotation;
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
}`,Jx=`uniform vec3 diffuse;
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
}`,gn={alphahash_fragment:_m,alphahash_pars_fragment:vm,alphamap_fragment:ym,alphamap_pars_fragment:Mm,alphatest_fragment:Sm,alphatest_pars_fragment:bm,aomap_fragment:wm,aomap_pars_fragment:Tm,batching_pars_vertex:Em,batching_vertex:Am,begin_vertex:Cm,beginnormal_vertex:Rm,bsdfs:Pm,iridescence_fragment:Im,bumpmap_pars_fragment:Dm,clipping_planes_fragment:Lm,clipping_planes_pars_fragment:Nm,clipping_planes_pars_vertex:Um,clipping_planes_vertex:Fm,color_fragment:Om,color_pars_fragment:Bm,color_pars_vertex:zm,color_vertex:km,common:Gm,defaultnormal_vertex:Vm,displacementmap_pars_vertex:Hm,displacementmap_vertex:Wm,emissivemap_fragment:Xm,emissivemap_pars_fragment:qm,colorspace_fragment:Ym,colorspace_pars_fragment:Zm,envmap_fragment:Km,envmap_common_pars_fragment:Jm,envmap_pars_fragment:$m,envmap_pars_vertex:jm,envmap_physical_pars_fragment:cg,envmap_vertex:Qm,fog_vertex:tg,fog_pars_vertex:eg,fog_fragment:ng,fog_pars_fragment:ig,gradientmap_pars_fragment:sg,lightmap_pars_fragment:rg,lights_lambert_fragment:og,lights_lambert_pars_fragment:ag,lights_pars_begin:lg,lights_toon_fragment:hg,lights_toon_pars_fragment:ug,lights_phong_fragment:dg,lights_phong_pars_fragment:fg,lights_physical_fragment:pg,lights_physical_pars_fragment:mg,lights_fragment_begin:gg,lights_fragment_maps:xg,lights_fragment_end:_g,lightprobes_pars_fragment:vg,logdepthbuf_fragment:yg,logdepthbuf_pars_fragment:Mg,logdepthbuf_pars_vertex:Sg,logdepthbuf_vertex:bg,map_fragment:wg,map_pars_fragment:Tg,map_particle_fragment:Eg,map_particle_pars_fragment:Ag,metalnessmap_fragment:Cg,metalnessmap_pars_fragment:Rg,morphinstance_vertex:Pg,morphcolor_vertex:Ig,morphnormal_vertex:Dg,morphtarget_pars_vertex:Lg,morphtarget_vertex:Ng,normal_fragment_begin:Ug,normal_fragment_maps:Fg,normal_pars_fragment:Og,normal_pars_vertex:Bg,normal_vertex:zg,normalmap_pars_fragment:kg,clearcoat_normal_fragment_begin:Gg,clearcoat_normal_fragment_maps:Vg,clearcoat_pars_fragment:Hg,iridescence_pars_fragment:Wg,opaque_fragment:Xg,packing:qg,premultiplied_alpha_fragment:Yg,project_vertex:Zg,dithering_fragment:Kg,dithering_pars_fragment:Jg,roughnessmap_fragment:$g,roughnessmap_pars_fragment:jg,shadowmap_pars_fragment:Qg,shadowmap_pars_vertex:tx,shadowmap_vertex:ex,shadowmask_pars_fragment:nx,skinbase_vertex:ix,skinning_pars_vertex:sx,skinning_vertex:rx,skinnormal_vertex:ox,specularmap_fragment:ax,specularmap_pars_fragment:lx,tonemapping_fragment:cx,tonemapping_pars_fragment:hx,transmission_fragment:ux,transmission_pars_fragment:dx,uv_pars_fragment:fx,uv_pars_vertex:px,uv_vertex:mx,worldpos_vertex:gx,background_vert:xx,background_frag:_x,backgroundCube_vert:vx,backgroundCube_frag:yx,cube_vert:Mx,cube_frag:Sx,depth_vert:bx,depth_frag:wx,distance_vert:Tx,distance_frag:Ex,equirect_vert:Ax,equirect_frag:Cx,linedashed_vert:Rx,linedashed_frag:Px,meshbasic_vert:Ix,meshbasic_frag:Dx,meshlambert_vert:Lx,meshlambert_frag:Nx,meshmatcap_vert:Ux,meshmatcap_frag:Fx,meshnormal_vert:Ox,meshnormal_frag:Bx,meshphong_vert:zx,meshphong_frag:kx,meshphysical_vert:Gx,meshphysical_frag:Vx,meshtoon_vert:Hx,meshtoon_frag:Wx,points_vert:Xx,points_frag:qx,shadow_vert:Yx,shadow_frag:Zx,sprite_vert:Kx,sprite_frag:Jx},re={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new sn},alphaMap:{value:null},alphaMapTransform:{value:new sn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new sn}},envmap:{envMap:{value:null},envMapRotation:{value:new sn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new sn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new sn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new sn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new sn},normalScale:{value:new ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new sn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new sn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new sn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new sn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new sn},alphaTest:{value:0},uvTransform:{value:new sn}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new sn},alphaMap:{value:null},alphaMapTransform:{value:new sn},alphaTest:{value:0}}},cr={basic:{uniforms:ls([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.fog]),vertexShader:gn.meshbasic_vert,fragmentShader:gn.meshbasic_frag},lambert:{uniforms:ls([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new Bt(0)},envMapIntensity:{value:1}}]),vertexShader:gn.meshlambert_vert,fragmentShader:gn.meshlambert_frag},phong:{uniforms:ls([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:gn.meshphong_vert,fragmentShader:gn.meshphong_frag},standard:{uniforms:ls([re.common,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.roughnessmap,re.metalnessmap,re.fog,re.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:gn.meshphysical_vert,fragmentShader:gn.meshphysical_frag},toon:{uniforms:ls([re.common,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.gradientmap,re.fog,re.lights,{emissive:{value:new Bt(0)}}]),vertexShader:gn.meshtoon_vert,fragmentShader:gn.meshtoon_frag},matcap:{uniforms:ls([re.common,re.bumpmap,re.normalmap,re.displacementmap,re.fog,{matcap:{value:null}}]),vertexShader:gn.meshmatcap_vert,fragmentShader:gn.meshmatcap_frag},points:{uniforms:ls([re.points,re.fog]),vertexShader:gn.points_vert,fragmentShader:gn.points_frag},dashed:{uniforms:ls([re.common,re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:gn.linedashed_vert,fragmentShader:gn.linedashed_frag},depth:{uniforms:ls([re.common,re.displacementmap]),vertexShader:gn.depth_vert,fragmentShader:gn.depth_frag},normal:{uniforms:ls([re.common,re.bumpmap,re.normalmap,re.displacementmap,{opacity:{value:1}}]),vertexShader:gn.meshnormal_vert,fragmentShader:gn.meshnormal_frag},sprite:{uniforms:ls([re.sprite,re.fog]),vertexShader:gn.sprite_vert,fragmentShader:gn.sprite_frag},background:{uniforms:{uvTransform:{value:new sn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:gn.background_vert,fragmentShader:gn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new sn}},vertexShader:gn.backgroundCube_vert,fragmentShader:gn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:gn.cube_vert,fragmentShader:gn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:gn.equirect_vert,fragmentShader:gn.equirect_frag},distance:{uniforms:ls([re.common,re.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:gn.distance_vert,fragmentShader:gn.distance_frag},shadow:{uniforms:ls([re.lights,re.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:gn.shadow_vert,fragmentShader:gn.shadow_frag}};cr.physical={uniforms:ls([cr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new sn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new sn},clearcoatNormalScale:{value:new ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new sn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new sn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new sn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new sn},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new sn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new sn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new sn},transmissionSamplerSize:{value:new ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new sn},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new sn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new sn},anisotropyVector:{value:new ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new sn}}]),vertexShader:gn.meshphysical_vert,fragmentShader:gn.meshphysical_frag};var Jh={r:0,b:0,g:0},$x=new $e,Op=new sn;Op.set(-1,0,0,0,1,0,0,0,1);function jx(i,t,e,n,s,r){let o=new Bt(0),a=s===!0?0:1,c,l,h=null,m=0,d=null;function u(M){let E=M.isScene===!0?M.background:null;if(E&&E.isTexture){let v=M.backgroundBlurriness>0;E=t.get(E,v)}return E}function _(M){let E=!1,v=u(M);v===null?x(o,a):v&&v.isColor&&(x(v,1),E=!0);let P=i.xr.getEnvironmentBlendMode();P==="additive"?e.buffers.color.setClear(0,0,0,1,r):P==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(M,E){let v=u(E);v&&v.isCubeTexture?(l===void 0&&(l=new Le(new He(1,1,1),new ri({name:"BackgroundCubeMaterial",uniforms:Io(cr.backgroundCube.uniforms),vertexShader:cr.backgroundCube.vertexShader,fragmentShader:cr.backgroundCube.fragmentShader,side:$i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(P,C,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4($x.makeRotationFromEuler(E.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Op),l.material.toneMapped=vn.getTransfer(v.colorSpace)!==zn,(h!==v||m!==v.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,m=v.version,d=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Le(new Yi(2,2),new ri({name:"BackgroundMaterial",uniforms:Io(cr.background.uniforms),vertexShader:cr.background.vertexShader,fragmentShader:cr.background.fragmentShader,side:oo,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=vn.getTransfer(v.colorSpace)!==zn,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||m!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,m=v.version,d=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function x(M,E){M.getRGB(Jh,yd(i)),e.buffers.color.setClear(Jh.r,Jh.g,Jh.b,E,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,E=1){o.set(M),a=E,x(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(M){a=M,x(o,a)},render:_,addToRenderList:S,dispose:p}}function Qx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(k,V,tt,z,nt){let ct=!1,q=m(k,z,tt,V);r!==q&&(r=q,l(r.object)),ct=u(k,z,tt,nt),ct&&_(k,z,tt,nt),nt!==null&&t.update(nt,i.ELEMENT_ARRAY_BUFFER),(ct||o)&&(o=!1,v(k,V,tt,z),nt!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(nt).buffer))}function c(){return i.createVertexArray()}function l(k){return i.bindVertexArray(k)}function h(k){return i.deleteVertexArray(k)}function m(k,V,tt,z){let nt=z.wireframe===!0,ct=n[V.id];ct===void 0&&(ct={},n[V.id]=ct);let q=k.isInstancedMesh===!0?k.id:0,at=ct[q];at===void 0&&(at={},ct[q]=at);let Y=at[tt.id];Y===void 0&&(Y={},at[tt.id]=Y);let N=Y[nt];return N===void 0&&(N=d(c()),Y[nt]=N),N}function d(k){let V=[],tt=[],z=[];for(let nt=0;nt<e;nt++)V[nt]=0,tt[nt]=0,z[nt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:tt,attributeDivisors:z,object:k,attributes:{},index:null}}function u(k,V,tt,z){let nt=r.attributes,ct=V.attributes,q=0,at=tt.getAttributes();for(let Y in at)if(at[Y].location>=0){let rt=nt[Y],Mt=ct[Y];if(Mt===void 0&&(Y==="instanceMatrix"&&k.instanceMatrix&&(Mt=k.instanceMatrix),Y==="instanceColor"&&k.instanceColor&&(Mt=k.instanceColor)),rt===void 0||rt.attribute!==Mt||Mt&&rt.data!==Mt.data)return!0;q++}return r.attributesNum!==q||r.index!==z}function _(k,V,tt,z){let nt={},ct=V.attributes,q=0,at=tt.getAttributes();for(let Y in at)if(at[Y].location>=0){let rt=ct[Y];rt===void 0&&(Y==="instanceMatrix"&&k.instanceMatrix&&(rt=k.instanceMatrix),Y==="instanceColor"&&k.instanceColor&&(rt=k.instanceColor));let Mt={};Mt.attribute=rt,rt&&rt.data&&(Mt.data=rt.data),nt[Y]=Mt,q++}r.attributes=nt,r.attributesNum=q,r.index=z}function S(){let k=r.newAttributes;for(let V=0,tt=k.length;V<tt;V++)k[V]=0}function x(k){p(k,0)}function p(k,V){let tt=r.newAttributes,z=r.enabledAttributes,nt=r.attributeDivisors;tt[k]=1,z[k]===0&&(i.enableVertexAttribArray(k),z[k]=1),nt[k]!==V&&(i.vertexAttribDivisor(k,V),nt[k]=V)}function M(){let k=r.newAttributes,V=r.enabledAttributes;for(let tt=0,z=V.length;tt<z;tt++)V[tt]!==k[tt]&&(i.disableVertexAttribArray(tt),V[tt]=0)}function E(k,V,tt,z,nt,ct,q){q===!0?i.vertexAttribIPointer(k,V,tt,nt,ct):i.vertexAttribPointer(k,V,tt,z,nt,ct)}function v(k,V,tt,z){S();let nt=z.attributes,ct=tt.getAttributes(),q=V.defaultAttributeValues;for(let at in ct){let Y=ct[at];if(Y.location>=0){let N=nt[at];if(N===void 0&&(at==="instanceMatrix"&&k.instanceMatrix&&(N=k.instanceMatrix),at==="instanceColor"&&k.instanceColor&&(N=k.instanceColor)),N!==void 0){let rt=N.normalized,Mt=N.itemSize,$t=t.get(N);if($t===void 0)continue;let $=$t.buffer,Et=$t.type,Qt=$t.bytesPerElement,de=Et===i.INT||Et===i.UNSIGNED_INT||N.gpuType===dh;if(N.isInterleavedBufferAttribute){let bt=N.data,ve=bt.isInterleavedBuffer===!0?bt.stride:bt.itemSize,Ue=N.offset;if(bt.isInstancedInterleavedBuffer||bt.isInstancedBufferAttribute){for(let ce=0;ce<Y.locationSize;ce++)p(Y.location+ce,bt.meshPerAttribute);k.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=bt.meshPerAttribute*bt.count)}else for(let ce=0;ce<Y.locationSize;ce++)x(Y.location+ce);i.bindBuffer(i.ARRAY_BUFFER,$);for(let ce=0;ce<Y.locationSize;ce++)E(Y.location+ce,Mt/Y.locationSize,Et,rt,ve*Qt,(Ue+Mt/Y.locationSize*ce)*Qt,de)}else{if(N.isInstancedBufferAttribute){for(let bt=0;bt<Y.locationSize;bt++)p(Y.location+bt,N.meshPerAttribute);k.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let bt=0;bt<Y.locationSize;bt++)x(Y.location+bt);i.bindBuffer(i.ARRAY_BUFFER,$);for(let bt=0;bt<Y.locationSize;bt++)E(Y.location+bt,Mt/Y.locationSize,Et,rt,Mt*Qt,Mt/Y.locationSize*bt*Qt,de)}}else if(q!==void 0){let rt=q[at];if(rt!==void 0)switch(rt.length){case 2:i.vertexAttrib2fv(Y.location,rt);break;case 3:i.vertexAttrib3fv(Y.location,rt);break;case 4:i.vertexAttrib4fv(Y.location,rt);break;default:i.vertexAttrib1fv(Y.location,rt)}}}}M()}function P(){O();for(let k in n){let V=n[k];for(let tt in V){let z=V[tt];for(let nt in z){let ct=z[nt];for(let q in ct)h(ct[q].object),delete ct[q];delete z[nt]}}delete n[k]}}function C(k){if(n[k.id]===void 0)return;let V=n[k.id];for(let tt in V){let z=V[tt];for(let nt in z){let ct=z[nt];for(let q in ct)h(ct[q].object),delete ct[q];delete z[nt]}}delete n[k.id]}function g(k){for(let V in n){let tt=n[V];for(let z in tt){let nt=tt[z];if(nt[k.id]===void 0)continue;let ct=nt[k.id];for(let q in ct)h(ct[q].object),delete ct[q];delete nt[k.id]}}}function b(k){for(let V in n){let tt=n[V],z=k.isInstancedMesh===!0?k.id:0,nt=tt[z];if(nt!==void 0){for(let ct in nt){let q=nt[ct];for(let at in q)h(q[at].object),delete q[at];delete nt[ct]}delete tt[z],Object.keys(tt).length===0&&delete n[V]}}}function O(){L(),o=!0,r!==s&&(r=s,l(r.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:O,resetDefaultState:L,dispose:P,releaseStatesOfGeometry:C,releaseStatesOfObject:b,releaseStatesOfProgram:g,initAttributes:S,enableAttribute:x,disableUnusedAttributes:M}}function t_(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function o(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function a(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let d=0;for(let u=0;u<h;u++)d+=l[u];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function e_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==Is&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let b=g===hi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==as&&g!==zs&&!b&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Be("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&m===!1;e.reversedDepthBuffer===!0&&m===!1&&Be("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&m===!0&&Be("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=i.getParameter(i.MAX_SAMPLES),C=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:m,maxTextures:u,maxVertexTextures:_,maxTextureSize:S,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:M,maxVaryings:E,maxFragmentUniforms:v,maxSamples:P,samples:C}}function n_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new fs,a=new sn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(m,d){let u=m.length!==0||d||n!==0||s;return s=d,n=m.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,d){e=h(m,d,0)},this.setState=function(m,d,u){let _=m.clippingPlanes,S=m.clipIntersection,x=m.clipShadows,p=i.get(m);if(!s||_===null||_.length===0||r&&!x)r?h(null):l();else{let M=r?0:n,E=M*4,v=p.clippingState||null;c.value=v,v=h(_,d,E,u);for(let P=0;P!==E;++P)v[P]=e[P];p.clippingState=v,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(m,d,u,_){let S=m!==null?m.length:0,x=null;if(S!==0){if(x=c.value,_!==!0||x===null){let p=u+S*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(x===null||x.length<p)&&(x=new Float32Array(p));for(let E=0,v=u;E!==S;++E,v+=4)o.copy(m[E]).applyMatrix4(M,a),o.normal.toArray(x,v),x[v+3]=o.constant}c.value=x,c.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,x}}var Do=class extends ii{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ll(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new He(5,5,5),r=new ri({name:"CubemapFromEquirect",uniforms:Io(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$i,blending:Zi});r.uniforms.tEquirect.value=e;let o=new Le(s,r),a=e.minFilter;return e.minFilter===Qs&&(e.minFilter=ms),new wa(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},mp=256,i_=3,s_=20,Bp=256,zp=16,r_=3,o_=new I,a_=new Bt,Pa=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new wa(1,10,null),this._boxMesh=new Le(new He(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=o_}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let m=c.autoClear,d=c.autoClearColor,u=c.autoClearDepth,_=c.autoClearStencil,S=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,S===null&&(t.background=c.getClearColor(a_));let x=new wa(n,s,h);return x.position.copy(a),x.update(c,t),c.autoClear=m,c.autoClearColor=d,c.autoClearDepth=u,c.autoClearStencil=_,t.background=S,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_p(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(mp,gd(t))}_fromTexture(t,e){t.mapping===Po||t.mapping===Aa?this._setSize(t.image.length===0?mp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=gp(t,!1,!1),n=Math.log2(t)-i_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=gp(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Po||t.mapping===Aa?(this._cubemapMaterial===null&&(this._cubemapMaterial=_p()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=xp()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=l_(),this._integrationMaterial=c_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/zp);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-r_)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(Bp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=h_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function gp(i,t,e){return new Do(i,{minFilter:Qs,generateMipmaps:t,type:hi,colorSpace:bo,depthBuffer:e})}function zl(i,t,e){return new ri({name:i,uniforms:t,vertexShader:gn.cube_vert,fragmentShader:e,side:$i,blending:Zi,depthTest:!1,depthWrite:!1})}function l_(){return zl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Bp}u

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
	`)}function c_(){return zl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:zp}},`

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
	`)}function h_(){return zl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${s_}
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
	`)}function xp(){return zl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function _p(){return zl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function u_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,u=!1){return d==null?null:u?o(d):r(d)}function r(d){if(d&&d.isTexture){let u=d.mapping;if(u===ch||u===hh)if(t.has(d)){let _=t.get(d).texture;return a(_,d.mapping)}else{let _=d.image;if(_&&_.height>0){let S=new Do(_.height);return S.fromEquirectangularTexture(i,d),t.set(d,S),d.addEventListener("dispose",l),a(S.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let u=d.mapping,_=u===ch||u===hh,S=u===Po||u===Aa;if(_||S){let x=e.get(d),p=x!==void 0?x.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new Pa(i)),x=_?n.fromEquirectangular(d,x):n.fromCubemap(d,x),x.texture.pmremVersion=d.pmremVersion,e.set(d,x),x.texture;if(x!==void 0)return x.texture;{let M=d.image;return _&&M&&M.height>0||S&&M&&c(M)?(n===null&&(n=new Pa(i)),x=_?n.fromEquirectangular(d):n.fromCubemap(d),x.texture.pmremVersion=d.pmremVersion,e.set(d,x),d.addEventListener("dispose",h),x.texture):null}}}return d}function a(d,u){return u===ch?d.mapping=Po:u===hh&&(d.mapping=Aa),d}function c(d){let u=0,_=6;for(let S=0;S<_;S++)d[S]!==void 0&&u++;return u===_}function l(d){let u=d.target;u.removeEventListener("dispose",l);let _=t.get(u);_!==void 0&&(t.delete(u),_.dispose())}function h(d){let u=d.target;u.removeEventListener("dispose",h);let _=e.get(u);_!==void 0&&(e.delete(u),_.dispose())}function m(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:m}}function d_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Za("WebGLRenderer: "+n+" extension not supported."),s}}}function f_(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(_=>delete s[_]);function a(_){c(_.target)}function c(_){_.index!==null&&t.remove(_.index);for(let x in _.attributes)t.remove(_.attributes[x]);_.removeEventListener("dispose",a),delete s[_.id],o.unregister(_);let S=r.get(_);S&&(t.remove(S),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function l(_,S){return s[S.id]!==void 0||(S.addEventListener("dispose",a),s[S.id]=new WeakRef(S),o.register(S,S.id,S),e.memory.geometries++),S}function h(_){let S=_.attributes;for(let x in S)t.update(S[x],i.ARRAY_BUFFER)}function m(_){let S=_.index,x=_.attributes.position,p=0;if(x===void 0)return;let M=S!==null?S.array.length:x.array.length/3-1,E=x.count>=65535?rl:sl,v=new E(Math.ceil(M/3)*6,1),P=v.array;if(S!==null){let g=S.array;p=S.version;for(let b=0,O=0;b<M;b+=3){let L=g[b+0],k=g[b+1],V=g[b+2];P[O++]=L,P[O++]=k,P[O++]=k,P[O++]=V,P[O++]=V,P[O++]=L}}else{p=x.version;for(let g=0,b=0;g<M;g+=3){let O=g+0,L=g+1,k=g+2;P[b++]=O,P[b++]=L,P[b++]=L,P[b++]=k,P[b++]=k,P[b++]=O}}v.version=p;let C=r.get(_);C&&t.remove(C),r.set(_,v)}function d(_){let S=r.get(_);if(S){let x=_.index;x!==null&&S.version<x.version&&m(_)}else m(_);return r.get(_)}function u(){for(let _ in s){let S=s[_].deref();S!==void 0&&c(S)}}return{get:l,update:h,getWireframeAttribute:d,dispose:u}}function p_(i,t,e){let n;function s(m){n=m}let r,o;function a(m){r=m.type,o=m.bytesPerElement}function c(m,d){i.drawElements(n,d,r,m*o),e.update(d,n,1)}function l(m,d,u){u!==0&&(i.drawElementsInstanced(n,d,r,m*o,u),e.update(d,n,u))}function h(m,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,m,0,u);let S=0;for(let x=0;x<u;x++)S+=d[x];e.update(S,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function m_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Je("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function g_(i,t,e){let n=new WeakMap,s=new gi;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,m=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==m){let O=function(){g.dispose(),n.delete(a),a.removeEventListener("dispose",O)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,S=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],E=0;u===!0&&(E=1),_===!0&&(E=2),S===!0&&(E=3);let v=a.attributes.position.count*E,P=1;v>t.maxTextureSize&&(P=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let C=new Float32Array(v*P*4*m),g=new el(C,v,P,m);g.type=zs,g.needsUpdate=!0;let b=E*4;for(let L=0;L<m;L++){let k=x[L],V=p[L],tt=M[L],z=v*P*4*L;for(let nt=0;nt<k.count;nt++){let ct=nt*b;u===!0&&(s.fromBufferAttribute(k,nt),C[z+ct+0]=s.x,C[z+ct+1]=s.y,C[z+ct+2]=s.z,C[z+ct+3]=0),_===!0&&(s.fromBufferAttribute(V,nt),C[z+ct+4]=s.x,C[z+ct+5]=s.y,C[z+ct+6]=s.z,C[z+ct+7]=0),S===!0&&(s.fromBufferAttribute(tt,nt),C[z+ct+8]=s.x,C[z+ct+9]=s.y,C[z+ct+10]=s.z,C[z+ct+11]=tt.itemSize===4?s.w:1)}}d={count:m,texture:g,size:new ne(v,P)},n.set(a,d),a.addEventListener("dispose",O)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let u=0;for(let S=0;S<l.length;S++)u+=l[S];let _=a.morphTargetsRelative?1:1-u;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function x_(i,t,e,n,s){let r=new WeakMap;function o(l){let h=s.render.frame,m=l.geometry,d=t.get(l,m);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let u=l.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return d}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var __={[Sl]:"LINEAR_TONE_MAPPING",[bl]:"REINHARD_TONE_MAPPING",[wl]:"CINEON_TONE_MAPPING",[Ro]:"ACES_FILMIC_TONE_MAPPING",[El]:"AGX_TONE_MAPPING",[Al]:"NEUTRAL_TONE_MAPPING",[Tl]:"CUSTOM_TONE_MAPPING"};function v_(i,t,e,n,s,r){let o=new ii(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new Un;h.setAttribute("position",new Ye([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ye([0,2,0,0,2,0],2));let m=new Ma({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Le(h,m),u=new Eo(-1,1,1,-1,0,1),_=null,S=null,x=!1,p,M=null,E=[],v=!1;this.setSize=function(P,C){o.setSize(P,C),a!==null&&a.setSize(P,C),c!==null&&c.setSize(P,C);for(let g=0;g<E.length;g++){let b=E[g];b.setSize&&b.setSize(P,C)}},this.setEffects=function(P){E=P,v=E.length>0&&E[0].isRenderPass===!0;let C=o.width,g=o.height;E.length>0&&a===null&&(a=new ii(C,g,{type:hi,depthBuffer:!1,stencilBuffer:!1}),c=new ii(C,g,{type:hi,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&E.some(O=>O.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&l===null&&(l=new js(C,g),r===!0&&(l.format=er,l.type=Fr)),o.dispose(),o.depthTexture=b?l:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let O=0;O<E.length;O++){let L=E[O];L.setSize&&L.setSize(C,g),b&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(l)}},this.begin=function(P,C){if(x||P.toneMapping===ar&&E.length===0)return!1;if(M=C,C!==null){let g=C.width,b=C.height;(o.width!==g||o.height!==b)&&this.setSize(g,b)}return v===!1&&P.setRenderTarget(o),p=P.toneMapping,P.toneMapping=ar,!0},this.hasRenderPass=function(){return v},this.end=function(P,C){P.toneMapping=p,x=!0;let g=o,b=a;for(let O=0;O<E.length;O++){let L=E[O];L.enabled!==!1&&(L.render(P,b,g,C),L.needsSwap!==!1&&(g=b,b=b===a?c:a))}if(_!==P.outputColorSpace||S!==P.toneMapping){_=P.outputColorSpace,S=P.toneMapping,m.defines={},vn.getTransfer(_)===zn&&(m.defines.SRGB_TRANSFER="");let O=__[S];O&&(m.defines[O]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=g.texture,P.setRenderTarget(M),P.render(d,u),M=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),m.dispose()}}var kp=new gs,Gp=new js(1,1),Vp=new cl(1),Hp=new el,Wp=new Vc,Xp=new ll,vp=[],yp=[],Mp=new Float32Array(16),Sp=new Float32Array(9),bp=new Float32Array(4);function Ia(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=vp[s];if(r===void 0&&(r=new Float32Array(s),vp[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function ki(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Gi(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Qh(i,t){let e=yp[t];e===void 0&&(e=new Int32Array(t),yp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function y_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function M_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ki(e,t))return;i.uniform2fv(this.addr,t),Gi(e,t)}}function S_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ki(e,t))return;i.uniform3fv(this.addr,t),Gi(e,t)}}function b_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ki(e,t))return;i.uniform4fv(this.addr,t),Gi(e,t)}}function w_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ki(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Gi(e,t)}else{if(ki(e,n))return;bp.set(n),i.uniformMatrix2fv(this.addr,!1,bp),Gi(e,n)}}function T_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ki(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Gi(e,t)}else{if(ki(e,n))return;Sp.set(n),i.uniformMatrix3fv(this.addr,!1,Sp),Gi(e,n)}}function E_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ki(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Gi(e,t)}else{if(ki(e,n))return;Mp.set(n),i.uniformMatrix4fv(this.addr,!1,Mp),Gi(e,n)}}function A_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function C_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ki(e,t))return;i.uniform2iv(this.addr,t),Gi(e,t)}}function R_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ki(e,t))return;i.uniform3iv(this.addr,t),Gi(e,t)}}function P_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ki(e,t))return;i.uniform4iv(this.addr,t),Gi(e,t)}}function I_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function D_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ki(e,t))return;i.uniform2uiv(this.addr,t),Gi(e,t)}}function L_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ki(e,t))return;i.uniform3uiv(this.addr,t),Gi(e,t)}}function N_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ki(e,t))return;i.uniform4uiv(this.addr,t),Gi(e,t)}}function tu(i){return i.version===0&&(i.compareFunction=dd,i.needsUpdate=!0),i}function U_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=tu(Gp):r=kp,e.setTexture2D(t||r,s)}function F_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Wp,s)}function O_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=tu(Vp):r=Xp,e.setTextureCube(t||r,s)}function B_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Hp,s)}function z_(i){switch(i){case 5126:return y_;case 35664:return M_;case 35665:return S_;case 35666:return b_;case 35674:return w_;case 35675:return T_;case 35676:return E_;case 5124:case 35670:return A_;case 35667:case 35671:return C_;case 35668:case 35672:return R_;case 35669:case 35673:return P_;case 5125:return I_;case 36294:return D_;case 36295:return L_;case 36296:return N_;case 35678:case 36198:case 36298:case 36306:case 35682:return U_;case 35679:case 36299:case 36307:return F_;case 35680:case 36300:case 36308:case 36293:return O_;case 36289:case 36303:case 36311:case 36292:return B_}}function k_(i,t){i.uniform1fv(this.addr,t)}function G_(i,t){let e=Ia(t,this.size,2);i.uniform2fv(this.addr,e)}function V_(i,t){let e=Ia(t,this.size,3);i.uniform3fv(this.addr,e)}function H_(i,t){let e=Ia(t,this.size,4);i.uniform4fv(this.addr,e)}function W_(i,t){let e=Ia(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function X_(i,t){let e=Ia(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function q_(i,t){let e=Ia(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Y_(i,t){i.uniform1iv(this.addr,t)}function Z_(i,t){i.uniform2iv(this.addr,t)}function K_(i,t){i.uniform3iv(this.addr,t)}function J_(i,t){i.uniform4iv(this.addr,t)}function $_(i,t){i.uniform1uiv(this.addr,t)}function j_(i,t){i.uniform2uiv(this.addr,t)}function Q_(i,t){i.uniform3uiv(this.addr,t)}function tv(i,t){i.uniform4uiv(this.addr,t)}function ev(i,t,e){let n=this.cache,s=t.length,r=Qh(e,s);ki(n,r)||(i.uniform1iv(this.addr,r),Gi(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=tu(Gp):o=kp;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function nv(i,t,e){let n=this.cache,s=t.length,r=Qh(e,s);ki(n,r)||(i.uniform1iv(this.addr,r),Gi(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Wp,r[o])}function iv(i,t,e){let n=this.cache,s=t.length,r=Qh(e,s);ki(n,r)||(i.uniform1iv(this.addr,r),Gi(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=tu(Vp):o=Xp;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function sv(i,t,e){let n=this.cache,s=t.length,r=Qh(e,s);ki(n,r)||(i.uniform1iv(this.addr,r),Gi(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Hp,r[o])}function rv(i){switch(i){case 5126:return k_;case 35664:return G_;case 35665:return V_;case 35666:return H_;case 35674:return W_;case 35675:return X_;case 35676:return q_;case 5124:case 35670:return Y_;case 35667:case 35671:return Z_;case 35668:case 35672:return K_;case 35669:case 35673:return J_;case 5125:return $_;case 36294:return j_;case 36295:return Q_;case 36296:return tv;case 35678:case 36198:case 36298:case 36306:case 35682:return ev;case 35679:case 36299:case 36307:return nv;case 35680:case 36300:case 36308:case 36293:return iv;case 36289:case 36303:case 36311:case 36292:return sv}}var Id=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=z_(e.type)}},Dd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=rv(e.type)}},Ld=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Rd=/(\w+)(\])?(\[|\.)?/g;function wp(i,t){i.seq.push(t),i.map[t.id]=t}function ov(i,t,e){let n=i.name,s=n.length;for(Rd.lastIndex=0;;){let r=Rd.exec(n),o=Rd.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){wp(e,l===void 0?new Id(a,i,t):new Dd(a,i,t));break}else{let m=e.map[a];m===void 0&&(m=new Ld(a),wp(e,m)),e=m}}}var Ra=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);ov(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Tp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var av=37297,lv=0;function cv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Ep=new sn;function hv(i){vn._getMatrix(Ep,vn.workingColorSpace,i);let t=`mat3( ${Ep.elements.map(e=>e.toFixed(4))} )`;switch(vn.getTransfer(i)){case ja:return[t,"LinearTransferOETF"];case zn:return[t,"sRGBTransferOETF"];default:return Be("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ap(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+cv(i.getShaderSource(t),a)}else return r}function uv(i,t){let e=hv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var dv={[Sl]:"Linear",[bl]:"Reinhard",[wl]:"Cineon",[Ro]:"ACESFilmic",[El]:"AgX",[Al]:"Neutral",[Tl]:"Custom"};function fv(i,t){let e=dv[t];return e===void 0?(Be("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var $h=new I;function pv(){vn.getLuminanceCoefficients($h);let i=$h.x.toFixed(4),t=$h.y.toFixed(4),e=$h.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Bl).join(`
`)}function gv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function xv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Bl(i){return i!==""}function Cp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Rp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var _v=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nd(i){return i.replace(_v,vv)}function vv(i,t){let e=gn[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Nd(e)}var yv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pp(i){return i.replace(yv,Mv)}function Mv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ip(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Sv={[Ao]:"SHADOWMAP_TYPE_PCF",[Ta]:"SHADOWMAP_TYPE_VSM"};function bv(i){return Sv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var wv={[Aa]:"ENVMAP_MODE_REFRACTION"};function Tv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":wv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ev={[nd]:"ENVMAP_BLENDING_MULTIPLY",[Jf]:"ENVMAP_BLENDING_MIX",[$f]:"ENVMAP_BLENDING_ADD"};function Av(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ev[i.combine]||"ENVMAP_BLENDING_NONE"}function Cv(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=bv(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Tv(e),m=Av(e),d=mv(e),u=gv(r),_=s.createProgram(),S,x,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(S=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Bl).join(`
`),S.length>0&&(S+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Bl).join(`
`),x.length>0&&(x+=`
`)):(S=[Ip(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Bl).join(`
`),x=[Ip(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+m:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ar?"#define TONE_MAPPING":"",e.toneMapping!==ar?gn.tonemapping_pars_fragment:"",e.toneMapping!==ar?fv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",gn.colorspace_pars_fragment,uv("linearToOutputTexel",e.outputColorSpace),pv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Bl).join(`
`)),o=Nd(o),o=Cp(o,e),o=Rp(o,e),a=Nd(a),a=Cp(a,e),a=Rp(a,e),o=Pp(o),a=Pp(a),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,S=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,x=["#define varying in",e.glslVersion===pd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===pd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let M=p+S+o,E=p+x+a,v=Tp(s,s.VERTEX_SHADER,M),P=Tp(s,s.FRAGMENT_SHADER,E);s.attachShader(_,v),s.attachShader(_,P),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function C(L){if(i.debug.checkShaderErrors){let k=s.getProgramInfoLog(_)||"",V=s.getShaderInfoLog(v)||"",tt=s.getShaderInfoLog(P)||"",z=k.trim(),nt=V.trim(),ct=tt.trim(),q=!0,at=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,v,P);else{let Y=Ap(s,v,"vertex"),N=Ap(s,P,"fragment");Je("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+z+`
`+Y+`
`+N)}else z!==""?Be("WebGLProgram: Program Info Log:",z):(nt===""||ct==="")&&(at=!1);at&&(L.diagnostics={runnable:q,programLog:z,vertexShader:{log:nt,prefix:S},fragmentShader:{log:ct,prefix:x}})}s.deleteShader(v),s.deleteShader(P),g=new Ra(s,_),b=xv(s,_)}let g;this.getUniforms=function(){return g===void 0&&C(this),g};let b;this.getAttributes=function(){return b===void 0&&C(this),b};let O=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=s.getProgramParameter(_,av)),O},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=lv++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=v,this.fragmentShader=P,this}var Rv=0,Ud=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Fd(t),e.set(t,n)),n}},Fd=class{constructor(t){this.id=Rv++,this.code=t,this.usedTimes=0}};function Pv(i){return i===lo||i===Ll||i===Nl}function Iv(i,t,e,n,s,r){let o=new nl,a=new Ud,c=new Set,l=[],h=new Map,m=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(g){return c.add(g),g===0?"uv":`uv${g}`}function _(g,b,O,L,k,V){let tt=L.fog,z=k.geometry,nt=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?L.environment:null,ct=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,q=t.get(g.envMap||nt,ct),at=d[g.type],Y=n.precision;g.precision!==null&&(Y=n.getMaxPrecision(g.precision),Y!==g.precision&&Be("WebGLProgram.getParameters:",g.precision,"not supported, using",Y,"instead."));let N=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,rt=N!==void 0?N.length:0,Mt=0;z.morphAttributes.position!==void 0&&(Mt=1),z.morphAttributes.normal!==void 0&&(Mt=2),z.morphAttributes.color!==void 0&&(Mt=3);let $t,$,Et,Qt;if(at){let kt=cr[at];$t=kt.vertexShader,$=kt.fragmentShader}else{$t=g.vertexShader,$=g.fragmentShader;let kt=a.getVertexShaderStage(g),Ze=a.getFragmentShaderStage(g);a.update(g,kt,Ze),Et=kt.id,Qt=Ze.id}let de=i.getRenderTarget(),bt=i.state.buffers.depth.getReversed(),ve=k.isInstancedMesh===!0,Ue=k.isBatchedMesh===!0,ce=!!g.map,We=!!g.matcap,en=!!q,rn=en&&q.isPMREMTexture===!0,me=!!g.aoMap,En=!!g.lightMap,Dn=!!g.bumpMap&&g.wireframe===!1,dn=!!g.normalMap,Kn=!!g.displacementMap,Xn=!!g.emissiveMap,ti=!!g.metalnessMap,ei=!!g.roughnessMap,zt=g.anisotropy>0,X=g.clearcoat>0,Jn=g.diffuseRoughness>0,ln=g.dispersion>0,xn=g.retroreflectivity>0,At=g.iridescence>0,Fn=g.sheen>0,Me=g.transmission>0,oe=zt&&!!g.anisotropyMap,T=X&&!!g.clearcoatMap,w=X&&!!g.clearcoatNormalMap,F=X&&!!g.clearcoatRoughnessMap,K=Jn&&!!g.diffuseRoughnessMap,ft=At&&!!g.iridescenceMap,ut=At&&!!g.iridescenceThicknessMap,dt=Fn&&!!g.sheenColorMap,et=Fn&&!!g.sheenRoughnessMap,ht=!!g.specularMap,Nt=!!g.specularColorMap,B=!!g.specularIntensityMap,mt=Me&&!!g.transmissionMap,lt=Me&&!!g.thicknessMap,Zt=!!g.gradientMap,Ut=!!g.alphaMap,Wt=g.alphaTest>0,he=!!g.alphaHash,je=!!g.extensions,Rt=ar;g.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(Rt=i.toneMapping);let be=rn?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,Qe={shaderID:at,shaderType:g.type,shaderName:g.name,vertexShader:$t,fragmentShader:$,defines:g.defines,customVertexShaderID:Et,customFragmentShaderID:Qt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:Y,batching:Ue,batchingColor:Ue&&k._colorsTexture!==null,instancing:ve,instancingColor:ve&&k.instanceColor!==null,instancingMorph:ve&&k.morphTexture!==null,outputColorSpace:de===null?i.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:vn.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:ce,matcap:We,envMap:en,envMapMode:en&&q.mapping,envMapPMREM:rn,envMapMaxLod:rn?be.length-1:null,envMapSize:rn?be[0].width:null,aoMap:me,lightMap:En,bumpMap:Dn,normalMap:dn,displacementMap:Kn,emissiveMap:Xn,normalMapObjectSpace:dn&&g.normalMapType===tp,normalMapTangentSpace:dn&&g.normalMapType===Ul,packedNormalMap:dn&&g.normalMapType===Ul&&Pv(g.normalMap.format),metalnessMap:ti,roughnessMap:ei,anisotropy:zt,anisotropyMap:oe,clearcoat:X,clearcoatMap:T,clearcoatNormalMap:w,clearcoatRoughnessMap:F,diffuseRoughness:Jn,diffuseRoughnessMap:K,dispersion:ln,retroreflection:xn,iridescence:At,iridescenceMap:ft,iridescenceThicknessMap:ut,sheen:Fn,sheenColorMap:dt,sheenRoughnessMap:et,specularMap:ht,specularColorMap:Nt,specularIntensityMap:B,transmission:Me,transmissionMap:mt,thicknessMap:lt,gradientMap:Zt,opaque:g.transparent===!1&&g.blending===Ea&&g.alphaToCoverage===!1,alphaMap:Ut,alphaTest:Wt,alphaHash:he,combine:g.combine,mapUv:ce&&u(g.map.channel),aoMapUv:me&&u(g.aoMap.channel),lightMapUv:En&&u(g.lightMap.channel),bumpMapUv:Dn&&u(g.bumpMap.channel),normalMapUv:dn&&u(g.normalMap.channel),displacementMapUv:Kn&&u(g.displacementMap.channel),emissiveMapUv:Xn&&u(g.emissiveMap.channel),metalnessMapUv:ti&&u(g.metalnessMap.channel),roughnessMapUv:ei&&u(g.roughnessMap.channel),anisotropyMapUv:oe&&u(g.anisotropyMap.channel),clearcoatMapUv:T&&u(g.clearcoatMap.channel),clearcoatNormalMapUv:w&&u(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&u(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:K&&u(g.diffuseRoughnessMap.channel),iridescenceMapUv:ft&&u(g.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&u(g.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&u(g.sheenColorMap.channel),sheenRoughnessMapUv:et&&u(g.sheenRoughnessMap.channel),specularMapUv:ht&&u(g.specularMap.channel),specularColorMapUv:Nt&&u(g.specularColorMap.channel),specularIntensityMapUv:B&&u(g.specularIntensityMap.channel),transmissionMapUv:mt&&u(g.transmissionMap.channel),thicknessMapUv:lt&&u(g.thicknessMap.channel),alphaMapUv:Ut&&u(g.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(dn||zt),vertexNormals:!!z.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!z.attributes.uv&&(ce||Ut),fog:!!tt,useFog:g.fog===!0,fogExp2:!!tt&&tt.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||z.attributes.normal===void 0&&dn===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:bt,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:Mt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:V.filter(kt=>kt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&O.length>0,shadowMapType:i.shadowMap.type,toneMapping:Rt,decodeVideoTexture:ce&&g.map.isVideoTexture===!0&&vn.getTransfer(g.map.colorSpace)===zn,decodeVideoTextureEmissive:Xn&&g.emissiveMap.isVideoTexture===!0&&vn.getTransfer(g.emissiveMap.colorSpace)===zn,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===zi,flipSided:g.side===$i,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:je&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(je&&g.extensions.multiDraw===!0||Ue)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Qe.vertexUv1s=c.has(1),Qe.vertexUv2s=c.has(2),Qe.vertexUv3s=c.has(3),c.clear(),Qe}function S(g){let b=[];if(g.shaderID?b.push(g.shaderID):(b.push(g.customVertexShaderID),b.push(g.customFragmentShaderID)),g.defines!==void 0)for(let O in g.defines)b.push(O),b.push(g.defines[O]);return g.isRawShaderMaterial===!1&&(x(b,g),p(b,g),b.push(i.outputColorSpace)),b.push(g.customProgramCacheKey),b.join()}function x(g,b){g.push(b.precision),g.push(b.outputColorSpace),g.push(b.envMapMode),g.push(b.envMapPMREM),g.push(b.envMapMaxLod),g.push(b.envMapSize),g.push(b.mapUv),g.push(b.alphaMapUv),g.push(b.lightMapUv),g.push(b.aoMapUv),g.push(b.bumpMapUv),g.push(b.normalMapUv),g.push(b.displacementMapUv),g.push(b.emissiveMapUv),g.push(b.metalnessMapUv),g.push(b.roughnessMapUv),g.push(b.anisotropyMapUv),g.push(b.clearcoatMapUv),g.push(b.clearcoatNormalMapUv),g.push(b.clearcoatRoughnessMapUv),g.push(b.diffuseRoughnessMapUv),g.push(b.iridescenceMapUv),g.push(b.iridescenceThicknessMapUv),g.push(b.sheenColorMapUv),g.push(b.sheenRoughnessMapUv),g.push(b.specularMapUv),g.push(b.specularColorMapUv),g.push(b.specularIntensityMapUv),g.push(b.transmissionMapUv),g.push(b.thicknessMapUv),g.push(b.combine),g.push(b.fogExp2),g.push(b.sizeAttenuation),g.push(b.morphTargetsCount),g.push(b.numSunLights),g.push(b.numDirLights),g.push(b.numPointLights),g.push(b.numSpotLights),g.push(b.numSpotLightMaps),g.push(b.numHemiLights),g.push(b.numRectAreaLights),g.push(b.numSunLightShadows),g.push(b.numDirLightShadows),g.push(b.numPointLightShadows),g.push(b.numSpotLightShadows),g.push(b.numSpotLightShadowsWithMaps),g.push(b.numLightProbes),g.push(b.numLightProbeGrids),g.push(b.shadowMapType),g.push(b.toneMapping),g.push(b.numClippingPlanes),g.push(b.numClipIntersection),g.push(b.depthPacking)}function p(g,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function M(g){let b=d[g.type],O;if(b){let L=cr[b];O=xs.clone(L.uniforms)}else O=g.uniforms;return O}function E(g,b){let O=h.get(b);return O!==void 0?++O.usedTimes:(O=new Cv(i,b,g,s),l.push(O),h.set(b,O)),O}function v(g){if(--g.usedTimes===0){let b=l.indexOf(g);l[b]=l[l.length-1],l.pop(),h.delete(g.cacheKey),g.destroy()}}function P(g){a.remove(g)}function C(){a.dispose()}return{getParameters:_,getProgramCacheKey:S,getUniforms:M,acquireProgram:E,releaseProgram:v,releaseShaderCache:P,programs:l,dispose:C}}function Dv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Lv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Dp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Lp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function a(d,u,_,S,x,p){let M=i[t];return M===void 0?(M={id:d.id,object:d,geometry:u,material:_,materialVariant:o(d),groupOrder:S,renderOrder:d.renderOrder,z:x,group:p},i[t]=M):(M.id=d.id,M.object=d,M.geometry=u,M.material=_,M.materialVariant=o(d),M.groupOrder=S,M.renderOrder=d.renderOrder,M.z=x,M.group=p),t++,M}function c(d,u,_,S,x,p,M){M.reversedDepth===!0&&(x=-x);let E=a(d,u,_,S,x,p);_.transmission>0?n.push(E):_.transparent===!0?s.push(E):e.push(E)}function l(d,u,_,S,x,p){let M=a(d,u,_,S,x,p);_.transmission>0?n.unshift(M):_.transparent===!0?s.unshift(M):e.unshift(M)}function h(d,u){e.length>1&&e.sort(d||Lv),n.length>1&&n.sort(u||Dp),s.length>1&&s.sort(u||Dp)}function m(){for(let d=t,u=i.length;d<u;d++){let _=i[d];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:m,sort:h}}function Nv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Lp,i.set(n,[o])):s>=r.length?(o=new Lp,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Uv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new I,color:new Bt};break;case"SpotLight":e={position:new I,direction:new I,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function Fv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Ov=0;function Bv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function zv(i){let t=new Uv,e=Fv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new I);let s=new I,r=new $e,o=new $e;function a(l){let h=0,m=0,d=0;for(let V=0;V<9;V++)n.probe[V].set(0,0,0);let u=0,_=0,S=0,x=0,p=0,M=0,E=0,v=0,P=0,C=0,g=0,b=0,O=0,L=0;l.sort(Bv);for(let V=0,tt=l.length;V<tt;V++){let z=l[V],nt=z.color,ct=z.intensity,q=z.distance,at=null;if(z.shadow&&z.shadow.map&&(z.shadow.map.texture.format===lo?at=z.shadow.map.texture:at=z.shadow.map.depthTexture||z.shadow.map.texture),z.isAmbientLight)h+=nt.r*ct,m+=nt.g*ct,d+=nt.b*ct;else if(z.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(z.sh.coefficients[Y],ct);L++}else if(z.isSunLight){let Y=t.get(z);if(Y.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let N=z.shadow,rt=e.get(z);rt.shadowIntensity=N.intensity,rt.shadowBias=N.bias,rt.shadowNormalBias=N.normalBias,rt.shadowRadius=N.radius,rt.shadowMapSize.copy(N.mapSize).multiply(N.getFrameExtents()),n.sunShadow[_]=rt,n.sunShadowMap[_]=at;let Mt=N.getViewportCount();for(let $t=0;$t<Mt;$t++)n.sunShadowMatrix[S+$t]=N.getMatrix($t),n.sunShadowCascade[S+$t]=N._cascadeData[$t];S+=Mt,_++}n.sun[u]=Y,u++}else if(z.isDirectionalLight){let Y=t.get(z);if(Y.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let N=z.shadow,rt=e.get(z);rt.shadowIntensity=N.intensity,rt.shadowBias=N.bias,rt.shadowNormalBias=N.normalBias,rt.shadowRadius=N.radius,rt.shadowMapSize=N.mapSize,n.directionalShadow[x]=rt,n.directionalShadowMap[x]=at,n.directionalShadowMatrix[x]=z.shadow.matrix,P++}n.directional[x]=Y,x++}else if(z.isSpotLight){let Y=t.get(z);Y.position.setFromMatrixPosition(z.matrixWorld),Y.color.copy(nt).multiplyScalar(ct),Y.distance=q,Y.coneCos=Math.cos(z.angle),Y.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),Y.decay=z.decay,n.spot[M]=Y;let N=z.shadow;if(z.map&&(n.spotLightMap[b]=z.map,b++,N.updateMatrices(z),z.castShadow&&O++),n.spotLightMatrix[M]=N.matrix,z.castShadow){let rt=e.get(z);rt.shadowIntensity=N.intensity,rt.shadowBias=N.bias,rt.shadowNormalBias=N.normalBias,rt.shadowRadius=N.radius,rt.shadowMapSize=N.mapSize,n.spotShadow[M]=rt,n.spotShadowMap[M]=at,g++}M++}else if(z.isRectAreaLight){let Y=t.get(z);Y.color.copy(nt).multiplyScalar(ct),Y.halfWidth.set(z.width*.5,0,0),Y.halfHeight.set(0,z.height*.5,0),n.rectArea[E]=Y,E++}else if(z.isPointLight){let Y=t.get(z);if(Y.color.copy(z.color).multiplyScalar(z.intensity),Y.distance=z.distance,Y.decay=z.decay,z.castShadow){let N=z.shadow,rt=e.get(z);rt.shadowIntensity=N.intensity,rt.shadowBias=N.bias,rt.shadowNormalBias=N.normalBias,rt.shadowRadius=N.radius,rt.shadowMapSize=N.mapSize,rt.shadowCameraNear=N.camera.near,rt.shadowCameraFar=N.camera.far,n.pointShadow[p]=rt,n.pointShadowMap[p]=at,n.pointShadowMatrix[p]=z.shadow.matrix,C++}n.point[p]=Y,p++}else if(z.isHemisphereLight){let Y=t.get(z);Y.skyColor.copy(z.color).multiplyScalar(ct),Y.groundColor.copy(z.groundColor).multiplyScalar(ct),n.hemi[v]=Y,v++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=re.LTC_FLOAT_1,n.rectAreaLTC2=re.LTC_FLOAT_2):(n.rectAreaLTC1=re.LTC_HALF_1,n.rectAreaLTC2=re.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=m,n.ambient[2]=d;let k=n.hash;(k.sunLength!==u||k.directionalLength!==x||k.pointLength!==p||k.spotLength!==M||k.rectAreaLength!==E||k.hemiLength!==v||k.numSunShadows!==_||k.numDirectionalShadows!==P||k.numPointShadows!==C||k.numSpotShadows!==g||k.numSpotMaps!==b||k.numLightProbes!==L)&&(n.sun.length=u,n.directional.length=x,n.spot.length=M,n.rectArea.length=E,n.point.length=p,n.hemi.length=v,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=P,n.directionalShadowMap.length=P,n.directionalShadowMatrix.length=P,n.pointShadow.length=C,n.pointShadowMap.length=C,n.pointShadowMatrix.length=C,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+b-O,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=O,n.numLightProbes=L,k.sunLength=u,k.directionalLength=x,k.pointLength=p,k.spotLength=M,k.rectAreaLength=E,k.hemiLength=v,k.numSunShadows=_,k.numDirectionalShadows=P,k.numPointShadows=C,k.numSpotShadows=g,k.numSpotMaps=b,k.numLightProbes=L,n.version=Ov++)}function c(l,h){let m=0,d=0,u=0,_=0,S=0,x=0,p=h.matrixWorldInverse;for(let M=0,E=l.length;M<E;M++){let v=l[M];if(v.isSunLight){let P=n.sun[m];P.direction.setFromMatrixPosition(v.matrixWorld),P.direction.transformDirection(p),m++}else if(v.isDirectionalLight){let P=n.directional[d];P.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(p),d++}else if(v.isSpotLight){let P=n.spot[_];P.position.setFromMatrixPosition(v.matrixWorld),P.position.applyMatrix4(p),P.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(p),_++}else if(v.isRectAreaLight){let P=n.rectArea[S];P.position.setFromMatrixPosition(v.matrixWorld),P.position.applyMatrix4(p),o.identity(),r.copy(v.matrixWorld),r.premultiply(p),o.extractRotation(r),P.halfWidth.set(v.width*.5,0,0),P.halfHeight.set(0,v.height*.5,0),P.halfWidth.applyMatrix4(o),P.halfHeight.applyMatrix4(o),S++}else if(v.isPointLight){let P=n.point[u];P.position.setFromMatrixPosition(v.matrixWorld),P.position.applyMatrix4(p),u++}else if(v.isHemisphereLight){let P=n.hemi[x];P.direction.setFromMatrixPosition(v.matrixWorld),P.direction.transformDirection(p),x++}}}return{setup:a,setupView:c,state:n}}function Np(i){let t=new zv(i),e=[],n=[],s=[];function r(m){h.camera=m,e.length=0,n.length=0,s.length=0}function o(m){m.isLightProbeGrid?s.push(m):e.push(m)}function a(m){n.push(m)}function c(){t.setup(e),s.sort((m,d)=>m.priority-d.priority||m.id-d.id)}function l(m){t.setupView(e,m)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function kv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Np(i),t.set(s,[a])):r>=o.length?(a=new Np(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Gv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Vv=`uniform sampler2D shadow_pass;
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
}`,Hv=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],Wv=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],Up=new $e,Ol=new I,Pd=new I;function Xv(i,t,e){let n=new Qr,s=new ne,r=new ne,o=new gi,a=new Zc,c=new Kc,l={},h=e.maxTextureSize,m={[oo]:$i,[$i]:oo,[zi]:zi},d=new ri({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ne},radius:{value:4}},vertexShader:Gv,fragmentShader:Vv}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let _=new Un;_.setAttribute("position",new ps(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new Le(_,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ao;let p=this.type;this.render=function(C,g,b){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||C.length===0)return;this.type===Uf&&(Be("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ao);let O=i.getRenderTarget(),L=i.getActiveCubeFace(),k=i.getActiveMipmapLevel(),V=i.state;V.setBlending(Zi),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let tt=p!==this.type;tt&&g.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(nt=>nt.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,nt=C.length;z<nt;z++){let ct=C[z],q=ct.shadow;if(q===void 0){Be("WebGLShadowMap:",ct,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let at=q.getFrameExtents();s.multiply(at),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/at.x),s.x=r.x*at.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/at.y),s.y=r.y*at.y,q.mapSize.y=r.y));let Y=i.state.buffers.depth.getReversed();if(q.camera._reversedDepth=Y,q.map===null||tt===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===Ta){if(ct.isPointLight){Be("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new ii(s.x,s.y,{format:lo,type:hi,minFilter:ms,magFilter:ms,generateMipmaps:!1}),q.map.texture.name=ct.name+".shadowMap",q.map.depthTexture=new js(s.x,s.y,zs),q.map.depthTexture.name=ct.name+".shadowMapDepth",q.map.depthTexture.format=Ir,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Ci,q.map.depthTexture.magFilter=Ci}else ct.isPointLight?(q.map=new Do(s.x),q.map.depthTexture=new cl(s.x,tr)):(q.map=new ii(s.x,s.y),q.map.depthTexture=new js(s.x,s.y,tr)),q.map.depthTexture.name=ct.name+".shadowMap",q.map.depthTexture.format=Ir,this.type===Ao?(q.map.depthTexture.compareFunction=Y?ud:hd,q.map.depthTexture.minFilter=ms,q.map.depthTexture.magFilter=ms):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Ci,q.map.depthTexture.magFilter=Ci);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==s.x||q.map.height!==s.y)&&q.map.setSize(s.x,s.y);let N=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();ct.isPointLight!==!0&&q.updateMatrices(ct,b);let rt=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:b.layers;for(let Mt=0;Mt<N;Mt++){let $t=q.getCamera(Mt);if(ct.isPointLight){let $=q.camera,Et=q.matrix,Qt=ct.distance||$.far;Qt!==$.far&&($.far=Qt,$.updateProjectionMatrix()),Ol.setFromMatrixPosition(ct.matrixWorld),$.position.copy(Ol),Pd.copy($.position),Pd.add(Hv[Mt]),$.up.copy(Wv[Mt]),$.lookAt(Pd),$.updateMatrixWorld(),Et.makeTranslation(-Ol.x,-Ol.y,-Ol.z),Up.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),q._frustum.setFromProjectionMatrix(Up,$.coordinateSystem,$.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)i.setRenderTarget(q.map,Mt),i.clear();else{Mt===0&&(i.setRenderTarget(q.map),i.clear());let $=q.getViewport(Mt);o.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),V.viewport(o)}n=q.getFrustum(Mt),v(g,b,$t,ct,rt,this.type)}q.isPointLightShadow!==!0&&this.type===Ta&&M(q,b),q.needsUpdate=!1}p=this.type,x.needsUpdate=!1,i.setRenderTarget(O,L,k)};function M(C,g){let b=t.update(S);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,u.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),C.mapPass===null?C.mapPass=new ii(s.x,s.y,{format:lo,type:hi}):(C.mapPass.width!==C.map.width||C.mapPass.height!==C.map.height)&&C.mapPass.setSize(C.map.width,C.map.height),d.uniforms.shadow_pass.value=C.map.depthTexture,d.uniforms.resolution.value.set(C.map.width,C.map.height),d.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(g,null,b,d,S,null),u.uniforms.shadow_pass.value=C.mapPass.texture,u.uniforms.resolution.value.set(C.map.width,C.map.height),u.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(g,null,b,u,S,null)}function E(C,g,b,O){let L=null,k=b.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(k!==void 0)L=k;else if(L=b.isPointLight===!0?c:a,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let V=L.uuid,tt=g.uuid,z=l[V];z===void 0&&(z={},l[V]=z);let nt=z[tt];nt===void 0&&(nt=L.clone(),z[tt]=nt,g.addEventListener("dispose",P)),L=nt}if(L.visible=g.visible,L.wireframe=g.wireframe,O===Ta?L.side=g.shadowSide!==null?g.shadowSide:g.side:L.side=g.shadowSide!==null?g.shadowSide:m[g.side],L.alphaMap=g.alphaMap,L.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,L.map=g.map,L.clipShadows=g.clipShadows,L.clippingPlanes=g.clippingPlanes,L.clipIntersection=g.clipIntersection,L.displacementMap=g.displacementMap,L.displacementScale=g.displacementScale,L.displacementBias=g.displacementBias,L.wireframeLinewidth=g.wireframeLinewidth,L.linewidth=g.linewidth,b.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let V=i.properties.get(L);V.light=b}return L}function v(C,g,b,O,L,k){if(C.visible===!1)return;if(C.layers.test(L)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&k===Ta)&&(!C.frustumCulled||C.intersectsFrustum(n))){C.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,C.matrixWorld);let z=t.update(C),nt=C.material;if(Array.isArray(nt)){let ct=z.groups;for(let q=0,at=ct.length;q<at;q++){let Y=ct[q],N=nt[Y.materialIndex];if(N&&N.visible){let rt=E(C,N,O,k);C.onBeforeShadow(i,C,g,b,z,rt,Y),i.renderBufferDirect(b,null,z,rt,C,Y),C.onAfterShadow(i,C,g,b,z,rt,Y)}}}else if(nt.visible){let ct=E(C,nt,O,k);C.onBeforeShadow(i,C,g,b,z,ct,null),i.renderBufferDirect(b,null,z,ct,C,null),C.onAfterShadow(i,C,g,b,z,ct,null)}}let tt=C.children;for(let z=0,nt=tt.length;z<nt;z++)v(tt[z],g,b,O,L,k)}function P(C){C.target.removeEventListener("dispose",P);for(let b in l){let O=l[b],L=C.target.uuid;L in O&&(O[L].dispose(),delete O[L])}}}function qv(i,t){function e(){let B=!1,mt=new gi,lt=null,Zt=new gi(0,0,0,0);return{setMask:function(Ut){lt!==Ut&&!B&&(i.colorMask(Ut,Ut,Ut,Ut),lt=Ut)},setLocked:function(Ut){B=Ut},setClear:function(Ut,Wt,he,je,Rt){Rt===!0&&(Ut*=je,Wt*=je,he*=je),mt.set(Ut,Wt,he,je),Zt.equals(mt)===!1&&(i.clearColor(Ut,Wt,he,je),Zt.copy(mt))},reset:function(){B=!1,lt=null,Zt.set(-1,0,0,0)}}}function n(){let B=!1,mt=!1,lt=null,Zt=null,Ut=null;return{setReversed:function(Wt){if(mt!==Wt){let he=t.get("EXT_clip_control");Wt?he.clipControlEXT(he.LOWER_LEFT_EXT,he.ZERO_TO_ONE_EXT):he.clipControlEXT(he.LOWER_LEFT_EXT,he.NEGATIVE_ONE_TO_ONE_EXT),mt=Wt;let je=Ut;Ut=null,this.setClear(je)}},getReversed:function(){return mt},setTest:function(Wt){Wt?bt(i.DEPTH_TEST):ve(i.DEPTH_TEST)},setMask:function(Wt){lt!==Wt&&!B&&(i.depthMask(Wt),lt=Wt)},setFunc:function(Wt){if(mt&&(Wt=hp[Wt]),Zt!==Wt){switch(Wt){case Ic:i.depthFunc(i.NEVER);break;case Dc:i.depthFunc(i.ALWAYS);break;case Lc:i.depthFunc(i.LESS);break;case aa:i.depthFunc(i.LEQUAL);break;case Nc:i.depthFunc(i.EQUAL);break;case Uc:i.depthFunc(i.GEQUAL);break;case Fc:i.depthFunc(i.GREATER);break;case Oc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Zt=Wt}},setLocked:function(Wt){B=Wt},setClear:function(Wt){Ut!==Wt&&(Ut=Wt,mt&&(Wt=1-Wt),i.clearDepth(Wt))},reset:function(){B=!1,lt=null,Zt=null,Ut=null,mt=!1}}}function s(){let B=!1,mt=null,lt=null,Zt=null,Ut=null,Wt=null,he=null,je=null,Rt=null;return{setTest:function(be){B||(be?bt(i.STENCIL_TEST):ve(i.STENCIL_TEST))},setMask:function(be){mt!==be&&!B&&(i.stencilMask(be),mt=be)},setFunc:function(be,Qe,kt){(lt!==be||Zt!==Qe||Ut!==kt)&&(i.stencilFunc(be,Qe,kt),lt=be,Zt=Qe,Ut=kt)},setOp:function(be,Qe,kt){(Wt!==be||he!==Qe||je!==kt)&&(i.stencilOp(be,Qe,kt),Wt=be,he=Qe,je=kt)},setLocked:function(be){B=be},setClear:function(be){Rt!==be&&(i.clearStencil(be),Rt=be)},reset:function(){B=!1,mt=null,lt=null,Zt=null,Ut=null,Wt=null,he=null,je=null,Rt=null}}}let r=new e,o=new n,a=new s,c={},l=new WeakMap,h={},m={},d={},u=new WeakMap,_=[],S=null,x=!1,p=null,M=null,E=null,v=null,P=null,C=null,g=null,b=new Bt(0,0,0),O=0,L=!1,k=null,V=null,tt=null,z=null,nt=null,ct=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,at=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(at=parseFloat(/^WebGL (\d)/.exec(Y)[1]),q=at>=1):Y.indexOf("OpenGL ES")!==-1&&(at=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),q=at>=2);let N=null,rt={},Mt=i.getParameter(i.SCISSOR_BOX),$t=i.getParameter(i.VIEWPORT),$=new gi().fromArray(Mt),Et=new gi().fromArray($t);function Qt(B,mt,lt,Zt){let Ut=new Uint8Array(4),Wt=i.createTexture();i.bindTexture(B,Wt),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let he=0;he<lt;he++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(mt,0,i.RGBA,1,1,Zt,0,i.RGBA,i.UNSIGNED_BYTE,Ut):i.texImage2D(mt+he,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ut);return Wt}let de={};de[i.TEXTURE_2D]=Qt(i.TEXTURE_2D,i.TEXTURE_2D,1),de[i.TEXTURE_CUBE_MAP]=Qt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[i.TEXTURE_2D_ARRAY]=Qt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),de[i.TEXTURE_3D]=Qt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),bt(i.DEPTH_TEST),o.setFunc(aa),Dn(!1),dn($u),bt(i.CULL_FACE),me(Zi);function bt(B){h[B]!==!0&&(i.enable(B),h[B]=!0)}function ve(B){h[B]!==!1&&(i.disable(B),h[B]=!1)}function Ue(B,mt){return d[B]!==mt?(i.bindFramebuffer(B,mt),d[B]=mt,B===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=mt),B===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=mt),!0):!1}function ce(B,mt){let lt=_,Zt=!1;if(B){lt=u.get(mt),lt===void 0&&(lt=[],u.set(mt,lt));let Ut=B.textures;if(lt.length!==Ut.length||lt[0]!==i.COLOR_ATTACHMENT0){for(let Wt=0,he=Ut.length;Wt<he;Wt++)lt[Wt]=i.COLOR_ATTACHMENT0+Wt;lt.length=Ut.length,Zt=!0}}else lt[0]!==i.BACK&&(lt[0]=i.BACK,Zt=!0);Zt&&i.drawBuffers(lt)}function We(B){return S!==B?(i.useProgram(B),S=B,!0):!1}let en={[Bs]:i.FUNC_ADD,[Ff]:i.FUNC_SUBTRACT,[Of]:i.FUNC_REVERSE_SUBTRACT};en[Bf]=i.MIN,en[zf]=i.MAX;let rn={[Co]:i.ZERO,[kf]:i.ONE,[Gf]:i.SRC_COLOR,[td]:i.SRC_ALPHA,[Xf]:i.SRC_ALPHA_SATURATE,[Ml]:i.DST_COLOR,[yl]:i.DST_ALPHA,[Vf]:i.ONE_MINUS_SRC_COLOR,[ed]:i.ONE_MINUS_SRC_ALPHA,[Wf]:i.ONE_MINUS_DST_COLOR,[Hf]:i.ONE_MINUS_DST_ALPHA,[qf]:i.CONSTANT_COLOR,[Yf]:i.ONE_MINUS_CONSTANT_COLOR,[Zf]:i.CONSTANT_ALPHA,[Kf]:i.ONE_MINUS_CONSTANT_ALPHA};function me(B,mt,lt,Zt,Ut,Wt,he,je,Rt,be){if(B===Zi){x===!0&&(ve(i.BLEND),x=!1);return}if(x===!1&&(bt(i.BLEND),x=!0),B!==lh){if(B!==p||be!==L){if((M!==Bs||P!==Bs)&&(i.blendEquation(i.FUNC_ADD),M=Bs,P=Bs),be)switch(B){case Ea:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ao:i.blendFunc(i.ONE,i.ONE);break;case ju:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Qu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Je("WebGLState: Invalid blending: ",B);break}else switch(B){case Ea:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ao:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ju:Je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qu:Je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Je("WebGLState: Invalid blending: ",B);break}E=null,v=null,C=null,g=null,b.set(0,0,0),O=0,p=B,L=be}return}Ut=Ut||mt,Wt=Wt||lt,he=he||Zt,(mt!==M||Ut!==P)&&(i.blendEquationSeparate(en[mt],en[Ut]),M=mt,P=Ut),(lt!==E||Zt!==v||Wt!==C||he!==g)&&(i.blendFuncSeparate(rn[lt],rn[Zt],rn[Wt],rn[he]),E=lt,v=Zt,C=Wt,g=he),(je.equals(b)===!1||Rt!==O)&&(i.blendColor(je.r,je.g,je.b,Rt),b.copy(je),O=Rt),p=B,L=!1}function En(B,mt){B.side===zi?ve(i.CULL_FACE):bt(i.CULL_FACE);let lt=B.side===$i;mt&&(lt=!lt),Dn(lt),B.blending===Ea&&B.transparent===!1?me(Zi):me(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let Zt=B.stencilWrite;a.setTest(Zt),Zt&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Xn(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?bt(i.SAMPLE_ALPHA_TO_COVERAGE):ve(i.SAMPLE_ALPHA_TO_COVERAGE)}function Dn(B){k!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),k=B)}function dn(B){B!==Lf?(bt(i.CULL_FACE),B!==V&&(B===$u?i.cullFace(i.BACK):B===Nf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ve(i.CULL_FACE),V=B}function Kn(B){B!==tt&&(q&&i.lineWidth(B),tt=B)}function Xn(B,mt,lt){B?(bt(i.POLYGON_OFFSET_FILL),(z!==mt||nt!==lt)&&(z=mt,nt=lt,o.getReversed()&&(mt=-mt,lt=-lt),i.polygonOffset(mt,lt))):ve(i.POLYGON_OFFSET_FILL)}function ti(B){B?bt(i.SCISSOR_TEST):ve(i.SCISSOR_TEST)}function ei(B){B===void 0&&(B=i.TEXTURE0+ct-1),N!==B&&(i.activeTexture(B),N=B)}function zt(B,mt,lt){lt===void 0&&(N===null?lt=i.TEXTURE0+ct-1:lt=N);let Zt=rt[lt];Zt===void 0&&(Zt={type:void 0,texture:void 0},rt[lt]=Zt),(Zt.type!==B||Zt.texture!==mt)&&(N!==lt&&(i.activeTexture(lt),N=lt),i.bindTexture(B,mt||de[B]),Zt.type=B,Zt.texture=mt)}function X(){let B=rt[N];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function Jn(){try{i.compressedTexImage2D(...arguments)}catch(B){Je("WebGLState:",B)}}function ln(){try{i.compressedTexImage3D(...arguments)}catch(B){Je("WebGLState:",B)}}function xn(){try{i.texSubImage2D(...arguments)}catch(B){Je("WebGLState:",B)}}function At(){try{i.texSubImage3D(...arguments)}catch(B){Je("WebGLState:",B)}}function Fn(){try{i.compressedTexSubImage2D(...arguments)}catch(B){Je("WebGLState:",B)}}function Me(){try{i.compressedTexSubImage3D(...arguments)}catch(B){Je("WebGLState:",B)}}function oe(){try{i.texStorage2D(...arguments)}catch(B){Je("WebGLState:",B)}}function T(){try{i.texStorage3D(...arguments)}catch(B){Je("WebGLState:",B)}}function w(){try{i.texImage2D(...arguments)}catch(B){Je("WebGLState:",B)}}function F(){try{i.texImage3D(...arguments)}catch(B){Je("WebGLState:",B)}}function K(B){return m[B]!==void 0?m[B]:i.getParameter(B)}function ft(B,mt){m[B]!==mt&&(i.pixelStorei(B,mt),m[B]=mt)}function ut(B){$.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),$.copy(B))}function dt(B){Et.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),Et.copy(B))}function et(B,mt){let lt=l.get(mt);lt===void 0&&(lt=new WeakMap,l.set(mt,lt));let Zt=lt.get(B);Zt===void 0&&(Zt=i.getUniformBlockIndex(mt,B.name),i.uniformBlockBinding(mt,Zt,Zt),lt.set(B,Zt))}function ht(B,mt,lt){let Ut=l.get(mt).get(B);c[Ut]!==lt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ut,lt),c[Ut]=lt)}function Nt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},m={},N=null,rt={},d={},c={},u=new WeakMap,_=[],S=null,x=!1,p=null,M=null,E=null,v=null,P=null,C=null,g=null,b=new Bt(0,0,0),O=0,L=!1,k=null,V=null,tt=null,z=null,nt=null,$.set(0,0,i.canvas.width,i.canvas.height),Et.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:bt,disable:ve,bindFramebuffer:Ue,drawBuffers:ce,useProgram:We,setBlending:me,setMaterial:En,setFlipSided:Dn,setCullFace:dn,setLineWidth:Kn,setPolygonOffset:Xn,setScissorTest:ti,activeTexture:ei,bindTexture:zt,unbindTexture:X,compressedTexImage2D:Jn,compressedTexImage3D:ln,texImage2D:w,texImage3D:F,pixelStorei:ft,getParameter:K,updateUBOMapping:et,uniformBlockBinding:ht,texStorage2D:oe,texStorage3D:T,texSubImage2D:xn,texSubImage3D:At,compressedTexSubImage2D:Fn,compressedTexSubImage3D:Me,scissor:ut,viewport:dt,reset:Nt}}function Yv(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ne,h=new WeakMap,m=new Set,d,u=new WeakMap,_=new Set,S=new FinalizationRegistry(T=>_.delete(T)),x=!1;try{x=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(T,w){return x?new OffscreenCanvas(T,w):Qa("canvas")}function M(T,w,F){let K=1,ft=oe(T);if((ft.width>F||ft.height>F)&&(K=F/Math.max(ft.width,ft.height)),K<1)if(typeof HTMLImageElement!="undefined"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&T instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&T instanceof ImageBitmap||typeof VideoFrame!="undefined"&&T instanceof VideoFrame){let ut=Math.floor(K*ft.width),dt=Math.floor(K*ft.height);d===void 0&&(d=p(ut,dt));let et=w?p(ut,dt):d;return et.width=ut,et.height=dt,et.getContext("2d").drawImage(T,0,0,ut,dt),Be("WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+ut+"x"+dt+")."),et}else return"data"in T&&Be("WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),T;return T}function E(T){return T.generateMipmaps}function v(T){i.generateMipmap(T)}function P(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function C(T,w,F,K,ft,ut=!1){if(T!==null){if(i[T]!==void 0)return i[T];Be("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let dt;K&&(dt=t.get("EXT_texture_norm16"),dt||Be("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let et=w;if(w===i.RED&&(F===i.FLOAT&&(et=i.R32F),F===i.HALF_FLOAT&&(et=i.R16F),F===i.UNSIGNED_BYTE&&(et=i.R8),F===i.UNSIGNED_SHORT&&dt&&(et=dt.R16_EXT),F===i.SHORT&&dt&&(et=dt.R16_SNORM_EXT)),w===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(et=i.R8UI),F===i.UNSIGNED_SHORT&&(et=i.R16UI),F===i.UNSIGNED_INT&&(et=i.R32UI),F===i.BYTE&&(et=i.R8I),F===i.SHORT&&(et=i.R16I),F===i.INT&&(et=i.R32I)),w===i.RG&&(F===i.FLOAT&&(et=i.RG32F),F===i.HALF_FLOAT&&(et=i.RG16F),F===i.UNSIGNED_BYTE&&(et=i.RG8),F===i.UNSIGNED_SHORT&&dt&&(et=dt.RG16_EXT),F===i.SHORT&&dt&&(et=dt.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(et=i.RG8UI),F===i.UNSIGNED_SHORT&&(et=i.RG16UI),F===i.UNSIGNED_INT&&(et=i.RG32UI),F===i.BYTE&&(et=i.RG8I),F===i.SHORT&&(et=i.RG16I),F===i.INT&&(et=i.RG32I)),w===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(et=i.RGB8UI),F===i.UNSIGNED_SHORT&&(et=i.RGB16UI),F===i.UNSIGNED_INT&&(et=i.RGB32UI),F===i.BYTE&&(et=i.RGB8I),F===i.SHORT&&(et=i.RGB16I),F===i.INT&&(et=i.RGB32I)),w===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(et=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(et=i.RGBA16UI),F===i.UNSIGNED_INT&&(et=i.RGBA32UI),F===i.BYTE&&(et=i.RGBA8I),F===i.SHORT&&(et=i.RGBA16I),F===i.INT&&(et=i.RGBA32I)),w===i.RGB&&(F===i.UNSIGNED_SHORT&&dt&&(et=dt.RGB16_EXT),F===i.SHORT&&dt&&(et=dt.RGB16_SNORM_EXT),F===i.UNSIGNED_INT_5_9_9_9_REV&&(et=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(et=i.R11F_G11F_B10F)),w===i.RGBA){let ht=ut?ja:vn.getTransfer(ft);F===i.FLOAT&&(et=i.RGBA32F),F===i.HALF_FLOAT&&(et=i.RGBA16F),F===i.UNSIGNED_BYTE&&(et=ht===zn?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT&&dt&&(et=dt.RGBA16_EXT),F===i.SHORT&&dt&&(et=dt.RGBA16_SNORM_EXT),F===i.UNSIGNED_SHORT_4_4_4_4&&(et=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(et=i.RGB5_A1)}return(et===i.R16F||et===i.R32F||et===i.RG16F||et===i.RG32F||et===i.RGBA16F||et===i.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function g(T,w){let F;return T?w===null||w===tr||w===Fr?F=i.DEPTH24_STENCIL8:w===zs?F=i.DEPTH32F_STENCIL8:w===Ca&&(F=i.DEPTH24_STENCIL8,Be("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===tr||w===Fr?F=i.DEPTH_COMPONENT24:w===zs?F=i.DEPTH_COMPONENT32F:w===Ca&&(F=i.DEPTH_COMPONENT16),F}function b(T,w){return E(T)===!0||T.isFramebufferTexture&&T.minFilter!==Ci&&T.minFilter!==ms?Math.log2(Math.max(w.width,w.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?w.mipmaps.length:1}function O(T){let w=new WeakRef(T);n.get(T).__ref=w,_.add(w),S.register(T,w,w)}function L(T){let w=n.get(T).__ref;w!==void 0&&(_.delete(w),S.unregister(w))}function k(T){tt(T.target)}function V(T){z(T.target)}function tt(T){T.removeEventListener("dispose",k),L(T),ct(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&m.delete(T)}function z(T){T.removeEventListener("dispose",V),L(T),at(T)}function nt(){for(let T of _){let w=T.deref();w!==void 0&&(w.isRenderTarget===!0?z(w):tt(w))}_.clear(),m.clear()}function ct(T){let w=n.get(T);if(w.__webglInit===void 0)return;let F=T.source,K=u.get(F);if(K){let ft=K[w.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&q(T),Object.keys(K).length===0&&u.delete(F)}n.remove(T)}function q(T){let w=n.get(T);i.deleteTexture(w.__webglTexture);let F=T.source,K=u.get(F);delete K[w.__cacheKey],o.memory.textures--}function at(T){let w=n.get(T);w.__depthDisposeCallback&&w.__depthDisposeCallback();let F=T.depthTexture;if(F&&F.renderTarget===T&&tt(F),T.isWebGLCubeRenderTarget)for(let ft=0;ft<6;ft++){if(Array.isArray(w.__webglFramebuffer[ft]))for(let ut=0;ut<w.__webglFramebuffer[ft].length;ut++)i.deleteFramebuffer(w.__webglFramebuffer[ft][ut]);else i.deleteFramebuffer(w.__webglFramebuffer[ft]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[ft])}else{if(Array.isArray(w.__webglFramebuffer))for(let ft=0;ft<w.__webglFramebuffer.length;ft++)i.deleteFramebuffer(w.__webglFramebuffer[ft]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ft=0;ft<w.__webglColorRenderbuffer.length;ft++)w.__webglColorRenderbuffer[ft]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[ft]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let K=T.textures;for(let ft=0,ut=K.length;ft<ut;ft++){let dt=n.get(K[ft]);dt.__webglTexture&&(i.deleteTexture(dt.__webglTexture),o.memory.textures--),n.remove(K[ft])}n.remove(T)}let Y=0;function N(){Y=0}function rt(){return Y}function Mt(T){Y=T}function $t(){let T=Y;return T>=s.maxTextures&&Be("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,T}function $(T){let w=[];return w.push(T.wrapS),w.push(T.wrapT),w.push(T.wrapR||0),w.push(T.magFilter),w.push(T.minFilter),w.push(T.anisotropy),w.push(T.internalFormat),w.push(T.format),w.push(T.type),w.push(T.generateMipmaps),w.push(T.mipmapsAutoUpdate),w.push(T.premultiplyAlpha),w.push(T.flipY),w.push(T.unpackAlignment),w.push(T.colorSpace),w.join()}function Et(T,w){let F=n.get(T);if(T.isVideoTexture&&Fn(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&F.__version!==T.version){let K=T.image;if(K===null)Be("WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)Be("WebGLRenderer: Texture marked for update but image is incomplete");else{En(F,T,w);return}}else T.isExternalTexture&&(F.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+w)}function Qt(T,w){let F=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&F.__version!==T.version){En(F,T,w);return}else T.isExternalTexture&&(F.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+w)}function de(T,w){let F=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&F.__version!==T.version){En(F,T,w);return}e.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+w)}function bt(T,w){let F=n.get(T);if(T.version>0&&F.__version!==T.version){Dn(F,T,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+w)}let ve={[Fs]:i.REPEAT,[rr]:i.CLAMP_TO_EDGE,[Bc]:i.MIRRORED_REPEAT},Ue={[Ci]:i.NEAREST,[jf]:i.NEAREST_MIPMAP_NEAREST,[Cl]:i.NEAREST_MIPMAP_LINEAR,[ms]:i.LINEAR,[uh]:i.LINEAR_MIPMAP_NEAREST,[Qs]:i.LINEAR_MIPMAP_LINEAR},ce={[np]:i.NEVER,[dd]:i.ALWAYS,[ip]:i.LESS,[hd]:i.LEQUAL,[sp]:i.EQUAL,[ud]:i.GEQUAL,[rp]:i.GREATER,[op]:i.NOTEQUAL};function We(T,w){if(w.type===zs&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===ms||w.magFilter===uh||w.magFilter===Cl||w.magFilter===Qs||w.minFilter===ms||w.minFilter===uh||w.minFilter===Cl||w.minFilter===Qs)&&Be("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,ve[w.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,ve[w.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,ve[w.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,Ue[w.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,Ue[w.minFilter]),w.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,ce[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Ci||w.minFilter!==Cl&&w.minFilter!==Qs||w.type===zs&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let F=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function en(T,w){let F=!1;T.__webglInit===void 0&&(T.__webglInit=!0,w.addEventListener("dispose",k),O(w));let K=w.source,ft=u.get(K);ft===void 0&&(ft={},u.set(K,ft));let ut=$(w);if(ut!==T.__cacheKey){ft[ut]===void 0&&(ft[ut]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,F=!0),ft[ut].usedTimes++;let dt=ft[T.__cacheKey];dt!==void 0&&(ft[T.__cacheKey].usedTimes--,dt.usedTimes===0&&q(w)),T.__cacheKey=ut,T.__webglTexture=ft[ut].texture}return F}function rn(T,w,F){return Math.floor(Math.floor(T/F)/w)}function me(T,w,F,K){let ut=T.updateRanges;if(ut.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,F,K,w.data);else{ut.sort((B,mt)=>B.start-mt.start);let dt=0;for(let B=1;B<ut.length;B++){let mt=ut[dt],lt=ut[B],Zt=mt.start+mt.count,Ut=rn(lt.start,w.width,4),Wt=rn(mt.start,w.width,4);lt.start<=Zt+1&&Ut===Wt&&rn(lt.start+lt.count-1,w.width,4)===Ut?mt.count=Math.max(mt.count,lt.start+lt.count-mt.start):(++dt,ut[dt]=lt)}ut.length=dt+1;let et=e.getParameter(i.UNPACK_ROW_LENGTH),ht=e.getParameter(i.UNPACK_SKIP_PIXELS),Nt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let B=0,mt=ut.length;B<mt;B++){let lt=ut[B],Zt=Math.floor(lt.start/4),Ut=Math.ceil(lt.count/4),Wt=Zt%w.width,he=Math.floor(Zt/w.width),je=Ut,Rt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Wt),e.pixelStorei(i.UNPACK_SKIP_ROWS,he),e.texSubImage2D(i.TEXTURE_2D,0,Wt,he,je,Rt,F,K,w.data)}T.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,et),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ht),e.pixelStorei(i.UNPACK_SKIP_ROWS,Nt)}}function En(T,w,F){let K=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(K=i.TEXTURE_3D);let ft=en(T,w),ut=w.source;e.bindTexture(K,T.__webglTexture,i.TEXTURE0+F);let dt=n.get(ut);if(ut.version!==dt.__version||ft===!0){if(e.activeTexture(i.TEXTURE0+F),(typeof ImageBitmap!="undefined"&&w.image instanceof ImageBitmap)===!1){let Rt=vn.getPrimaries(vn.workingColorSpace),be=w.colorSpace===Or?null:vn.getPrimaries(w.colorSpace),Qe=w.colorSpace===Or||Rt===be?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let ht=M(w.image,!1,s.maxTextureSize);ht=Me(w,ht);let Nt=r.convert(w.format,w.colorSpace),B=r.convert(w.type),mt=C(w.internalFormat,Nt,B,w.normalized,w.colorSpace,w.isVideoTexture);We(K,w);let lt,Zt=w.mipmaps,Ut=w.isVideoTexture!==!0,Wt=dt.__version===void 0||ft===!0,he=ut.dataReady,je=b(w,ht);if(w.isDepthTexture)mt=g(w.format===er,w.type),Wt&&(Ut?e.texStorage2D(i.TEXTURE_2D,1,mt,ht.width,ht.height):e.texImage2D(i.TEXTURE_2D,0,mt,ht.width,ht.height,0,Nt,B,null));else if(w.isDataTexture)if(Zt.length>0){Ut&&Wt&&e.texStorage2D(i.TEXTURE_2D,je,mt,Zt[0].width,Zt[0].height);for(let Rt=0,be=Zt.length;Rt<be;Rt++)lt=Zt[Rt],Ut?he&&e.texSubImage2D(i.TEXTURE_2D,Rt,0,0,lt.width,lt.height,Nt,B,lt.data):e.texImage2D(i.TEXTURE_2D,Rt,mt,lt.width,lt.height,0,Nt,B,lt.data);w.generateMipmaps=!1}else Ut?(Wt&&e.texStorage2D(i.TEXTURE_2D,je,mt,ht.width,ht.height),he&&me(w,ht,Nt,B)):e.texImage2D(i.TEXTURE_2D,0,mt,ht.width,ht.height,0,Nt,B,ht.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Ut&&Wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,je,mt,Zt[0].width,Zt[0].height,ht.depth);for(let Rt=0,be=Zt.length;Rt<be;Rt++)if(lt=Zt[Rt],w.format!==Is)if(Nt!==null)if(Ut){if(he)if(w.layerUpdates.size>0){let Qe=bd(lt.width,lt.height,w.format,w.type);for(let kt of w.layerUpdates){let Ze=lt.data.subarray(kt*Qe/lt.data.BYTES_PER_ELEMENT,(kt+1)*Qe/lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Rt,0,0,kt,lt.width,lt.height,1,Nt,Ze)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Rt,0,0,0,lt.width,lt.height,ht.depth,Nt,lt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Rt,mt,lt.width,lt.height,ht.depth,0,lt.data,0,0);else Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ut?he&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Rt,0,0,0,lt.width,lt.height,ht.depth,Nt,B,lt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Rt,mt,lt.width,lt.height,ht.depth,0,Nt,B,lt.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{Ut&&Wt&&e.texStorage2D(i.TEXTURE_2D,je,mt,Zt[0].width,Zt[0].height);for(let Rt=0,be=Zt.length;Rt<be;Rt++)lt=Zt[Rt],w.format!==Is?Nt!==null?Ut?he&&e.compressedTexSubImage2D(i.TEXTURE_2D,Rt,0,0,lt.width,lt.height,Nt,lt.data):e.compressedTexImage2D(i.TEXTURE_2D,Rt,mt,lt.width,lt.height,0,lt.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ut?he&&e.texSubImage2D(i.TEXTURE_2D,Rt,0,0,lt.width,lt.height,Nt,B,lt.data):e.texImage2D(i.TEXTURE_2D,Rt,mt,lt.width,lt.height,0,Nt,B,lt.data)}else if(w.isDataArrayTexture)if(Ut){if(Wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,je,mt,ht.width,ht.height,ht.depth),he)if(w.layerUpdates.size>0){let Rt=bd(ht.width,ht.height,w.format,w.type);for(let be of w.layerUpdates){let Qe=ht.data.subarray(be*Rt/ht.data.BYTES_PER_ELEMENT,(be+1)*Rt/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,be,ht.width,ht.height,1,Nt,B,Qe)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,Nt,B,ht.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,mt,ht.width,ht.height,ht.depth,0,Nt,B,ht.data);else if(w.isData3DTexture)Ut?(Wt&&e.texStorage3D(i.TEXTURE_3D,je,mt,ht.width,ht.height,ht.depth),he&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,Nt,B,ht.data)):e.texImage3D(i.TEXTURE_3D,0,mt,ht.width,ht.height,ht.depth,0,Nt,B,ht.data);else if(w.isFramebufferTexture){if(Wt)if(Ut)e.texStorage2D(i.TEXTURE_2D,je,mt,ht.width,ht.height);else{let Rt=ht.width,be=ht.height;for(let Qe=0;Qe<je;Qe++)e.texImage2D(i.TEXTURE_2D,Qe,mt,Rt,be,0,Nt,B,null),Rt>>=1,be>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in i){let Rt=i.canvas;if(Rt.hasAttribute("layoutsubtree")||Rt.setAttribute("layoutsubtree","true"),ht.parentNode!==Rt){Rt.appendChild(ht),m.add(w),Rt.onpaint=be=>{let Qe=be.changedElements;for(let kt of m)Qe.includes(kt.image)&&(kt.needsUpdate=!0)},Rt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ht);else{let Qe=i.RGBA,kt=i.RGBA,Ze=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Qe,kt,Ze,ht)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Zt.length>0){if(Ut&&Wt){let Rt=oe(Zt[0]);e.texStorage2D(i.TEXTURE_2D,je,mt,Rt.width,Rt.height)}for(let Rt=0,be=Zt.length;Rt<be;Rt++)lt=Zt[Rt],Ut?he&&e.texSubImage2D(i.TEXTURE_2D,Rt,0,0,Nt,B,lt):e.texImage2D(i.TEXTURE_2D,Rt,mt,Nt,B,lt);w.generateMipmaps=!1}else if(Ut){if(Wt){let Rt=oe(ht);e.texStorage2D(i.TEXTURE_2D,je,mt,Rt.width,Rt.height)}he&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Nt,B,ht)}else e.texImage2D(i.TEXTURE_2D,0,mt,Nt,B,ht);E(w)&&w.mipmapsAutoUpdate===!0&&v(K),dt.__version=ut.version,w.onUpdate&&w.onUpdate(w)}T.__version=w.version}function Dn(T,w,F){if(w.image.length!==6)return;let K=en(T,w),ft=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+F);let ut=n.get(ft);if(ft.version!==ut.__version||K===!0){e.activeTexture(i.TEXTURE0+F);let dt=vn.getPrimaries(vn.workingColorSpace),et=w.colorSpace===Or?null:vn.getPrimaries(w.colorSpace),ht=w.colorSpace===Or||dt===et?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);let Nt=w.isCompressedTexture||w.image[0].isCompressedTexture,B=w.image[0]&&w.image[0].isDataTexture,mt=[];for(let kt=0;kt<6;kt++)!Nt&&!B?mt[kt]=M(w.image[kt],!0,s.maxCubemapSize):mt[kt]=B?w.image[kt].image:w.image[kt],mt[kt]=Me(w,mt[kt]);let lt=mt[0],Zt=r.convert(w.format,w.colorSpace),Ut=r.convert(w.type),Wt=C(w.internalFormat,Zt,Ut,w.normalized,w.colorSpace),he=w.isVideoTexture!==!0,je=ut.__version===void 0||K===!0,Rt=ft.dataReady,be=b(w,lt);We(i.TEXTURE_CUBE_MAP,w);let Qe;if(w.isDepthTexture){if(Wt=g(w.format===er,w.type),je)if(he)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Wt,lt.width,lt.height);else for(let kt=0;kt<6;kt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,Wt,lt.width,lt.height,0,Zt,Ut,null)}else if(Nt){he&&je&&e.texStorage2D(i.TEXTURE_CUBE_MAP,be,Wt,lt.width,lt.height);for(let kt=0;kt<6;kt++){Qe=mt[kt].mipmaps;for(let Ze=0;Ze<Qe.length;Ze++){let di=Qe[Ze];w.format!==Is?Zt!==null?he?Rt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,Ze,0,0,di.width,di.height,Zt,di.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,Ze,Wt,di.width,di.height,0,di.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):he?Rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,Ze,0,0,di.width,di.height,Zt,Ut,di.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,Ze,Wt,di.width,di.height,0,Zt,Ut,di.data)}}}else{if(Qe=w.mipmaps,he&&je){Qe.length>0&&be++;let kt=oe(mt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,be,Wt,kt.width,kt.height)}for(let kt=0;kt<6;kt++)if(B){he?Rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,0,0,mt[kt].width,mt[kt].height,Zt,Ut,mt[kt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,Wt,mt[kt].width,mt[kt].height,0,Zt,Ut,mt[kt].data);for(let Ze=0;Ze<Qe.length;Ze++){let Zn=Qe[Ze].image[kt].image;he?Rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,Ze+1,0,0,Zn.width,Zn.height,Zt,Ut,Zn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,Ze+1,Wt,Zn.width,Zn.height,0,Zt,Ut,Zn.data)}}else{he?Rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,0,0,Zt,Ut,mt[kt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,Wt,Zt,Ut,mt[kt]);for(let Ze=0;Ze<Qe.length;Ze++){let di=Qe[Ze];he?Rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,Ze+1,0,0,Zt,Ut,di.image[kt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,Ze+1,Wt,Zt,Ut,di.image[kt])}}}E(w)&&w.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),ut.__version=ft.version,w.onUpdate&&w.onUpdate(w)}T.__version=w.version}function dn(T,w,F,K,ft,ut){let dt=r.convert(F.format,F.colorSpace),et=r.convert(F.type),ht=C(F.internalFormat,dt,et,F.normalized,F.colorSpace),Nt=n.get(w),B=n.get(F);if(B.__renderTarget=w,!Nt.__hasExternalTextures){let mt=Math.max(1,w.width>>ut),lt=Math.max(1,w.height>>ut);ft===i.TEXTURE_3D||ft===i.TEXTURE_2D_ARRAY?e.texImage3D(ft,ut,ht,mt,lt,w.depth,0,dt,et,null):e.texImage2D(ft,ut,ht,mt,lt,0,dt,et,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),At(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,ft,B.__webglTexture,0,xn(w)):(ft===i.TEXTURE_2D||ft>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,ft,B.__webglTexture,ut),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Kn(T,w,F){if(i.bindRenderbuffer(i.RENDERBUFFER,T),w.depthBuffer){let K=w.depthTexture,ft=K&&K.isDepthTexture?K.type:null,ut=g(w.stencilBuffer,ft),dt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;At(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xn(w),ut,w.width,w.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,xn(w),ut,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ut,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,T)}else{let K=w.textures;for(let ft=0;ft<K.length;ft++){let ut=K[ft],dt=r.convert(ut.format,ut.colorSpace),et=r.convert(ut.type),ht=C(ut.internalFormat,dt,et,ut.normalized,ut.colorSpace);At(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xn(w),ht,w.width,w.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,xn(w),ht,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ht,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Xn(T,w,F){let K=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ft=n.get(w.depthTexture);ft.__renderTarget=w;let ut=K?w.depthTexture.image[0]:w.depthTexture.image;(!ft.__webglTexture||ut.width!==w.width||ut.height!==w.height)&&(ut.width=w.width,ut.height=w.height,w.depthTexture.needsUpdate=!0),K?bt(w.depthTexture,0):Et(w.depthTexture,0);let dt=ft.__webglTexture,et=xn(w),ht=K?i.TEXTURE_CUBE_MAP_POSITIVE_X+F:i.TEXTURE_2D,Nt=w.depthTexture.format===er?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===Ir)At(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Nt,ht,dt,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,Nt,ht,dt,0);else if(w.depthTexture.format===er)At(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Nt,ht,dt,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,Nt,ht,dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ti(T){let w=n.get(T),F=T.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==T.depthTexture){let K=T.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),K){let ft=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,K.removeEventListener("dispose",ft)};K.addEventListener("dispose",ft),w.__depthDisposeCallback=ft}w.__boundDepthTexture=K}if(T.depthTexture&&!w.__autoAllocateDepthBuffer)if(F)for(let K=0;K<6;K++)Xn(w.__webglFramebuffer[K],T,K);else T.texture.mipmaps.length>0?Xn(w.__webglFramebuffer[0],T,0):Xn(w.__webglFramebuffer,T,0);else if(F){w.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[K]),w.__webglDepthbuffer[K]===void 0)w.__webglDepthbuffer[K]=i.createRenderbuffer(),Kn(w.__webglDepthbuffer[K],T,!1);else{let ft=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=w.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,ut)}}else if(T.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Kn(w.__webglDepthbuffer,T,!1);else{let ft=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,ut)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ei(T,w,F){let K=n.get(T);w!==void 0&&dn(K.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&ti(T)}function zt(T){let w=T.texture,F=n.get(T),K=n.get(w);T.addEventListener("dispose",V),O(T);let ft=T.textures,ut=T.isWebGLCubeRenderTarget===!0,dt=ft.length>1;if(dt||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=w.version,o.memory.textures++),ut){F.__webglFramebuffer=[];for(let et=0;et<6;et++)if(w.mipmaps.length>0){F.__webglFramebuffer[et]=[];for(let ht=0;ht<w.mipmaps.length;ht++)F.__webglFramebuffer[et][ht]=i.createFramebuffer()}else F.__webglFramebuffer[et]=i.createFramebuffer()}else{if(w.mipmaps.length>0){F.__webglFramebuffer=[];for(let et=0;et<w.mipmaps.length;et++)F.__webglFramebuffer[et]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(dt)for(let et=0,ht=ft.length;et<ht;et++){let Nt=n.get(ft[et]);Nt.__webglTexture===void 0&&(Nt.__webglTexture=i.createTexture(),o.memory.textures++)}if(T.samples>0&&At(T)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let et=0;et<ft.length;et++){let ht=ft[et];F.__webglColorRenderbuffer[et]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[et]);let Nt=r.convert(ht.format,ht.colorSpace),B=r.convert(ht.type),mt=C(ht.internalFormat,Nt,B,ht.normalized,ht.colorSpace,T.isXRRenderTarget===!0),lt=xn(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,lt,mt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+et,i.RENDERBUFFER,F.__webglColorRenderbuffer[et])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),Kn(F.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ut){e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),We(i.TEXTURE_CUBE_MAP,w);for(let et=0;et<6;et++)if(w.mipmaps.length>0)for(let ht=0;ht<w.mipmaps.length;ht++)dn(F.__webglFramebuffer[et][ht],T,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,ht);else dn(F.__webglFramebuffer[et],T,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);E(w)?v(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(dt){for(let et=0,ht=ft.length;et<ht;et++){let Nt=ft[et],B=n.get(Nt),mt=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(mt=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(mt,B.__webglTexture),We(mt,Nt),dn(F.__webglFramebuffer,T,Nt,i.COLOR_ATTACHMENT0+et,mt,0),E(Nt)&&v(mt)}e.unbindTexture()}else{let et=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(et=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(et,K.__webglTexture),We(et,w),w.mipmaps.length>0)for(let ht=0;ht<w.mipmaps.length;ht++)dn(F.__webglFramebuffer[ht],T,w,i.COLOR_ATTACHMENT0,et,ht);else dn(F.__webglFramebuffer,T,w,i.COLOR_ATTACHMENT0,et,0);E(w)?v(et):w.mipmaps.length>0&&i.texParameteri(et,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}T.depthBuffer&&ti(T)}function X(T){let w=T.textures;for(let F=0,K=w.length;F<K;F++){let ft=w[F];if(E(ft)&&ft.mipmapsAutoUpdate===!0){let ut=P(T),dt=n.get(ft).__webglTexture;e.bindTexture(ut,dt),v(ut),e.unbindTexture()}}}let Jn=[];function ln(T){if(T.samples>0){if(At(T)===!1){let w=T.textures,F=T.width,K=T.height,ft=i.COLOR_BUFFER_BIT,ut=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=n.get(T),et=w.length>1;if(et)for(let Nt=0;Nt<w.length;Nt++)e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let Nt=0;Nt<w.length;Nt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(ft|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(ft|=i.STENCIL_BUFFER_BIT)),et){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,dt.__webglColorRenderbuffer[Nt]);let B=n.get(w[Nt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,B,0)}i.blitFramebuffer(0,0,F,K,0,0,F,K,ft,i.NEAREST),c===!0&&(Jn.length=0,Jn.push(i.COLOR_ATTACHMENT0+Nt),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&Jn.push(ut),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Jn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),et)for(let Nt=0;Nt<w.length;Nt++){e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.RENDERBUFFER,dt.__webglColorRenderbuffer[Nt]);let B=n.get(w[Nt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.TEXTURE_2D,B,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&c){let w=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function xn(T){return Math.min(s.maxSamples,T.samples)}function At(T){let w=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Fn(T){let w=o.render.frame;h.get(T)!==w&&(h.set(T,w),T.update())}function Me(T,w){let F=T.colorSpace,K=T.format,ft=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||F!==bo&&F!==Or&&(vn.getTransfer(F)===zn?(K!==Is||ft!==as)&&Be("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Je("WebGLTextures: Unsupported texture color space:",F)),w}function oe(T){return typeof HTMLImageElement!="undefined"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame!="undefined"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=$t,this.resetTextureUnits=N,this.getTextureUnits=rt,this.setTextureUnits=Mt,this.setTexture2D=Et,this.setTexture2DArray=Qt,this.setTexture3D=de,this.setTextureCube=bt,this.rebindTextures=ei,this.setupRenderTarget=zt,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=ln,this.setupDepthRenderbuffer=ti,this.setupFrameBufferTexture=dn,this.useMultisampledRTT=At,this.dispose=nt}function Zv(i,t){function e(n,s=Or){let r,o=vn.getTransfer(s);if(n===as)return i.UNSIGNED_BYTE;if(n===fh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ph)return i.UNSIGNED_SHORT_5_5_5_1;if(n===od)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ad)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===sd)return i.BYTE;if(n===rd)return i.SHORT;if(n===Ca)return i.UNSIGNED_SHORT;if(n===dh)return i.INT;if(n===tr)return i.UNSIGNED_INT;if(n===zs)return i.FLOAT;if(n===hi)return i.HALF_FLOAT;if(n===ld)return i.ALPHA;if(n===cd)return i.RGB;if(n===Is)return i.RGBA;if(n===Ir)return i.DEPTH_COMPONENT;if(n===er)return i.DEPTH_STENCIL;if(n===mh)return i.RED;if(n===gh)return i.RED_INTEGER;if(n===lo)return i.RG;if(n===xh)return i.RG_INTEGER;if(n===_h)return i.RGBA_INTEGER;if(n===Rl||n===Pl||n===Il||n===Dl)if(o===zn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Rl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Pl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Il)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Dl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Rl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Pl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Il)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Dl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===vh||n===yh||n===Mh||n===Sh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===vh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===yh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Mh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Sh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===bh||n===wh||n===Th||n===Eh||n===Ah||n===Ll||n===Ch)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===bh||n===wh)return o===zn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Th)return o===zn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Eh)return r.COMPRESSED_R11_EAC;if(n===Ah)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ll)return r.COMPRESSED_RG11_EAC;if(n===Ch)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Rh||n===Ph||n===Ih||n===Dh||n===Lh||n===Nh||n===Uh||n===Fh||n===Oh||n===Bh||n===zh||n===kh||n===Gh||n===Vh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Rh)return o===zn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ph)return o===zn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ih)return o===zn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Dh)return o===zn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Lh)return o===zn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Nh)return o===zn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Uh)return o===zn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fh)return o===zn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Oh)return o===zn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Bh)return o===zn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===zh)return o===zn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===kh)return o===zn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Gh)return o===zn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Vh)return o===zn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Hh||n===Wh||n===Xh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Hh)return o===zn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===qh||n===Yh||n===Nl||n===Zh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===qh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Yh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Nl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Zh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Fr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Kv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jv=`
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

}`,Od=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new hl(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ri({vertexShader:Kv,fragmentShader:Jv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Le(new Yi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bd=class extends $s{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,m=null,d=null,u=null,_=null,S=typeof XRWebGLBinding!="undefined",x=new Od,p={},M=e.getContextAttributes(),E=null,v=null,P=[],C=[],g=new ne,b=null,O=null,L=new is;L.viewport=new gi;let k=new is;k.viewport=new gi;let V=[L,k],tt=new oh,z=null,nt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let Et=P[$];return Et===void 0&&(Et=new da,P[$]=Et),Et.getTargetRaySpace()},this.getControllerGrip=function($){let Et=P[$];return Et===void 0&&(Et=new da,P[$]=Et),Et.getGripSpace()},this.getHand=function($){let Et=P[$];return Et===void 0&&(Et=new da,P[$]=Et),Et.getHandSpace()};function ct($){let Et=C.indexOf($.inputSource);if(Et===-1)return;let Qt=P[Et];Qt!==void 0&&(Qt.update($.inputSource,$.frame,l||o),Qt.dispatchEvent({type:$.type,data:$.inputSource}))}function q(){s.removeEventListener("select",ct),s.removeEventListener("selectstart",ct),s.removeEventListener("selectend",ct),s.removeEventListener("squeeze",ct),s.removeEventListener("squeezestart",ct),s.removeEventListener("squeezeend",ct),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",at);for(let $=0;$<P.length;$++){let Et=C[$];Et!==null&&(C[$]=null,P[$].disconnect(Et))}z=null,nt=null,x.reset();for(let $ in p)delete p[$];if(t.setRenderTarget(E),u=null,d=null,m=null,s=null,v=null,$t.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(g.width,g.height,!1),O!==null){let $=O.camera;$.fov=O.fov,$.zoom=O.zoom,$.updateProjectionMatrix(),O=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&Be("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&Be("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return m===null&&S&&(m=new XRWebGLBinding(s,e)),m},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",ct),s.addEventListener("selectstart",ct),s.addEventListener("selectend",ct),s.addEventListener("squeeze",ct),s.addEventListener("squeezestart",ct),s.addEventListener("squeezeend",ct),s.addEventListener("end",q),s.addEventListener("inputsourceschange",at),M.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(g),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let Qt=null,de=null,bt=null;M.depth&&(bt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Qt=M.stencil?er:Ir,de=M.stencil?Fr:tr);let ve={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:r};m=this.getBinding(),d=m.createProjectionLayer(ve),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new ii(d.textureWidth,d.textureHeight,{format:Is,type:as,depthTexture:new js(d.textureWidth,d.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,Qt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Qt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,Qt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),v=new ii(u.framebufferWidth,u.framebufferHeight,{format:Is,type:as,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),$t.setContext(s),$t.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function at($){for(let Et=0;Et<$.removed.length;Et++){let Qt=$.removed[Et],de=C.indexOf(Qt);de>=0&&(C[de]=null,P[de].disconnect(Qt))}for(let Et=0;Et<$.added.length;Et++){let Qt=$.added[Et],de=C.indexOf(Qt);if(de===-1){for(let ve=0;ve<P.length;ve++)if(ve>=C.length){C.push(Qt),de=ve;break}else if(C[ve]===null){C[ve]=Qt,de=ve;break}if(de===-1)break}let bt=P[de];bt&&bt.connect(Qt)}}function Y($,Et){Et===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(Et.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let Et=$.near,Qt=$.far;x.texture!==null&&(x.depthNear>0&&(Et=x.depthNear),x.depthFar>0&&(Qt=x.depthFar)),tt.near=k.near=L.near=Et,tt.far=k.far=L.far=Qt,(z!==tt.near||nt!==tt.far)&&(s.updateRenderState({depthNear:tt.near,depthFar:tt.far}),z=tt.near,nt=tt.far),tt.layers.mask=$.layers.mask|6,L.layers.mask=tt.layers.mask&-5,k.layers.mask=tt.layers.mask&-3;let de=$.parent,bt=tt.cameras;Y(tt,de);for(let ve=0;ve<bt.length;ve++)Y(bt[ve],de);tt.projectionMatrix.copy(L.projectionMatrix),tt.projectionMatrixInverse.copy(L.projectionMatrixInverse),O===null&&$.isPerspectiveCamera&&(O={camera:$,fov:$.fov,zoom:$.zoom}),N($,tt,de)};function N($,Et,Qt){Qt===null?$.matrix.copy(Et.matrixWorld):($.matrix.copy(Qt.matrixWorld),$.matrix.invert(),$.matrix.multiply(Et.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(Et.projectionMatrix),$.projectionMatrixInverse.copy(Et.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=ha*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return tt},this.getFoveation=function(){if(!(d===null&&u===null))return c},this.setFoveation=function($){c=$,d!==null&&(d.fixedFoveation=$),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=$)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(tt)},this.getCameraTexture=function($){return p[$]};let rt=null;function Mt($,Et){if(h=Et.getViewerPose(l||o),_=Et,h!==null){let Qt=h.views;u!==null&&(t.setRenderTargetFramebuffer(v,u.framebuffer),t.setRenderTarget(v));let de=!1;Qt.length!==tt.cameras.length&&(tt.cameras.length=0,de=!0);for(let ce=0;ce<Qt.length;ce++){let We=Qt[ce],en=null;if(u!==null)en=u.getViewport(We);else{let me=m.getViewSubImage(d,We);en=me.viewport,ce===0&&(t.setRenderTargetTextures(v,me.colorTexture,me.depthStencilTexture),t.setRenderTarget(v))}let rn=V[ce];rn===void 0&&(rn=new is,rn.layers.enable(ce),rn.viewport=new gi,V[ce]=rn),rn.matrix.fromArray(We.transform.matrix),rn.matrix.decompose(rn.position,rn.quaternion,rn.scale),rn.projectionMatrix.fromArray(We.projectionMatrix),rn.projectionMatrixInverse.copy(rn.projectionMatrix).invert(),rn.viewport.set(en.x,en.y,en.width,en.height),ce===0&&(tt.matrix.copy(rn.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale)),de===!0&&tt.cameras.push(rn)}let bt=s.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){m=n.getBinding();let ce=m.getDepthInformation(Qt[0]);ce&&ce.isValid&&ce.texture&&x.init(ce,s.renderState)}if(bt&&bt.includes("camera-access")&&S){t.state.unbindTexture(),m=n.getBinding();for(let ce=0;ce<Qt.length;ce++){let We=Qt[ce].camera;if(We){let en=p[We];en||(en=new hl,p[We]=en);let rn=m.getCameraImage(We);en.sourceTexture=rn}}}}for(let Qt=0;Qt<P.length;Qt++){let de=C[Qt],bt=P[Qt];de!==null&&bt!==void 0&&bt.update(de,Et,l||o)}rt&&rt($,Et),Et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Et}),_=null}let $t=new Fp;$t.setAnimationLoop(Mt),this.setAnimationLoop=function($){rt=$},this.dispose=function(){}}},$v=new $e,qp=new sn;qp.set(-1,0,0,0,1,0,0,0,1);function jv(i,t){function e(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function n(x,p){p.color.getRGB(x.fogColor.value,yd(i)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function s(x,p,M,E,v){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(x,p):p.isMeshLambertMaterial?(r(x,p),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(x,p),m(x,p)):p.isMeshPhongMaterial?(r(x,p),h(x,p),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(x,p),d(x,p),p.isMeshPhysicalMaterial&&u(x,p,v)):p.isMeshMatcapMaterial?(r(x,p),_(x,p)):p.isMeshDepthMaterial?r(x,p):p.isMeshDistanceMaterial?(r(x,p),S(x,p)):p.isMeshNormalMaterial?r(x,p):p.isLineBasicMaterial?(o(x,p),p.isLineDashedMaterial&&a(x,p)):p.isPointsMaterial?c(x,p,M,E):p.isSpriteMaterial?l(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,e(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===$i&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,e(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===$i&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,e(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,e(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);let M=t.get(p),E=M.envMap,v=M.envMapRotation;E&&(x.envMap.value=E,x.envMapRotation.value.setFromMatrix4($v.makeRotationFromEuler(v)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(qp),x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,x.aoMapTransform))}function o(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform))}function a(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function c(x,p,M,E){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*M,x.scale.value=E*.5,p.map&&(x.map.value=p.map,e(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function l(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function h(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function m(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function d(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function u(x,p,M){x.ior.value=p.ior,p.diffuseRoughness>0&&(x.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===$i&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.retroreflectivity>0&&(x.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=M.texture,x.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,x.specularIntensityMapTransform))}function _(x,p){p.matcap&&(x.matcap.value=p.matcap)}function S(x,p){let M=t.get(p).light;x.referencePosition.value.setFromMatrixPosition(M.matrixWorld),x.nearDistance.value=M.shadow.camera.near,x.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Qv(i,t,e,n){let s={},r={};function o(M,E){let v=E.program;n.uniformBlockBinding(M,v,s[M.id])}function a(M,E){let v=s[M.id];v===void 0&&(_(M),v=c(M),s[M.id]=v,M.addEventListener("dispose",x));let P=E.program;n.updateUBOMapping(M,P);let C=t.render.frame;r[M.id]!==C&&(l(M),r[M.id]=C)}function c(M){let E=i.createBuffer(),v=M.__size,P=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,v,P),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function l(M){let E=s[M.id],v=M.uniforms,P=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let C=0,g=v.length;C<g;C++){let b=v[C];if(Array.isArray(b))for(let O=0,L=b.length;O<L;O++)h(b[O],C,O,P);else h(b,C,0,P)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,E,v,P){if(d(M,E,v,P)===!0){let C=M.__offset,g=M.value;if(Array.isArray(g)){let b=0;for(let O=0;O<g.length;O++){let L=g[O],k=S(L,!0);m(L,M.__data,b),b+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else m(g,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,C,M.__data)}}function m(M,E,v){typeof M=="number"||typeof M=="boolean"?E[v]=M:M.isMatrix3?(E[v]=M.elements[0],E[v+1]=M.elements[1],E[v+2]=M.elements[2],E[v+3]=0,E[v+4]=M.elements[3],E[v+5]=M.elements[4],E[v+6]=M.elements[5],E[v+7]=0,E[v+8]=M.elements[6],E[v+9]=M.elements[7],E[v+10]=M.elements[8],E[v+11]=0):ArrayBuffer.isView(M)?E.set(M.subarray(0,E.length-v),v):M.toArray(E,v)}function d(M,E,v,P){let C=M.value,g=E+"_"+v;if(Array.isArray(C)){P[g]===void 0&&(P[g]=[]);let b=P[g],O=!1;for(let L=0;L<C.length;L++)u(C[L],b,L)===!0&&(O=!0);return O}return u(C,P,g)}function u(M,E,v){if(E[v]===void 0)return typeof M=="number"||typeof M=="boolean"?E[v]=M:ArrayBuffer.isView(M)?E[v]=M.slice():E[v]=M.clone(),!0;{let P=E[v];if(typeof M=="number"||typeof M=="boolean"){if(P!==M)return E[v]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(P.equals(M)===!1)return P.copy(M),!0}}return!1}function _(M){let E=M.uniforms,v=0,P=16;for(let g=0,b=E.length;g<b;g++){let O=Array.isArray(E[g])?E[g]:[E[g]];for(let L=0,k=O.length;L<k;L++){let V=O[L],tt=Array.isArray(V.value)?V.value:[V.value],z=Array.isArray(E[g])||Array.isArray(V.value),nt=v;for(let q=0,at=tt.length;q<at;q++){let Y=tt[q],N=S(Y,z),rt=v%P,Mt=rt%N.boundary,$t=rt+Mt;v+=Mt,$t!==0&&P-$t<N.storage&&(v+=P-$t),q===0&&(nt=v),v+=N.storage}let ct=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new ct((v-nt)/Float32Array.BYTES_PER_ELEMENT),V.__offset=nt}}let C=v%P;return C>0&&(v+=P-C),M.__size=v,M.__cache={},this}function S(M,E){let v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=16,v.storage=48):M.isMatrix4?(v.boundary=16,v.storage=64):M.isTexture?Be("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(v.boundary=16,v.storage=M.byteLength):Be("WebGLRenderer: Unsupported uniform value type.",M),E===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function x(M){let E=M.target;E.removeEventListener("dispose",x),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function p(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:p}}var ty=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),lr=null;function ey(){return lr===null&&(lr=new Dr(ty,16,16,lo,hi),lr.name="DFG_LUT",lr.minFilter=ms,lr.magFilter=ms,lr.wrapS=rr,lr.wrapT=rr,lr.generateMipmaps=!1,lr.needsUpdate=!0),lr}var jh=class{constructor(t={}){let{canvas:e=ap(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:d=!1,outputBufferType:u=as}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=o;let S=u,x=new Set([_h,xh,gh]),p=new Set([as,tr,Ca,Fr,fh,ph]),M=new Uint32Array(4),E=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},P=null,C=null,g=[],b=[],O=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ar,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,k=!1,V=null,tt=null,z=null,nt=null;this._outputColorSpace=ds;let ct=0,q=0,at=null,Y=-1,N=null,rt=new gi,Mt=new gi,$t=null,$=new Bt(0),Et=0,Qt=e.width,de=e.height,bt=1,ve=null,Ue=null,ce=new gi(0,0,Qt,de),We=new gi(0,0,Qt,de),en=!1,rn=new Qr,me=new Hc,En=!1,Dn=!1,dn=new $e,Kn=new I,Xn=new gi,ti={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ei=!1;function zt(){return at===null?bt:1}let X=n;function Jn(f,U){return e.getContext(f,U)}let ln,xn,At,Fn,Me,oe,T,w,F,K,ft,ut,dt,et,ht,Nt,B,mt,lt,Zt,Ut,Wt,he;try{let f={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",be,!1),e.addEventListener("webglcontextrestored",Qe,!1),e.addEventListener("webglcontextcreationerror",kt,!1),X===null){let U="webgl2";if(X=Jn(U,f),X===null)throw Jn(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}je()}catch(f){throw e.removeEventListener("webglcontextlost",be,!1),e.removeEventListener("webglcontextrestored",Qe,!1),e.removeEventListener("webglcontextcreationerror",kt,!1),Je("WebGLRenderer: "+f.message),f}function je(){ln=new d_(X),ln.init(),Ut=new Zv(X,ln),xn=new e_(X,ln,t,Ut),At=new qv(X,ln),xn.reversedDepthBuffer&&d&&At.buffers.depth.setReversed(!0),tt=X.createFramebuffer(),z=X.createFramebuffer(),nt=X.createFramebuffer(),Fn=new m_(X),Me=new Dv,oe=new Yv(X,ln,At,Me,xn,Ut,Fn),T=new u_(L),w=new xm(X),Wt=new Qx(X,w),F=new f_(X,w,Fn,Wt),K=new x_(X,F,w,Wt,Fn),mt=new g_(X,xn,oe),ht=new n_(Me),ft=new Iv(L,T,ln,xn,Wt,ht),ut=new jv(L,Me),dt=new Nv,et=new kv(ln),B=new jx(L,T,At,K,_,c),Nt=new Xv(L,K,xn),he=new Qv(X,Fn,xn,At),lt=new t_(X,ln,Fn),Zt=new p_(X,ln,Fn),Fn.programs=ft.programs,L.capabilities=xn,L.extensions=ln,L.properties=Me,L.renderLists=dt,L.shadowMap=Nt,L.state=At,L.info=Fn}S!==as&&(O=new v_(S,e.width,e.height,a,s,r));let Rt=new Bd(L,X);this.xr=Rt,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let f=ln.get("WEBGL_lose_context");f&&f.loseContext()},this.forceContextRestore=function(){let f=ln.get("WEBGL_lose_context");f&&f.restoreContext()},this.getPixelRatio=function(){return bt},this.setPixelRatio=function(f){f!==void 0&&(bt=f,this.setSize(Qt,de,!1))},this.getSize=function(f){return f.set(Qt,de)},this.setSize=function(f,U,J=!0){if(Rt.isPresenting){Be("WebGLRenderer: Can't change size while VR device is presenting.");return}Qt=f,de=U,e.width=Math.floor(f*bt),e.height=Math.floor(U*bt),J===!0&&(e.style.width=f+"px",e.style.height=U+"px"),O!==null&&O.setSize(e.width,e.height),this.setViewport(0,0,f,U)},this.getDrawingBufferSize=function(f){return f.set(Qt*bt,de*bt).floor()},this.setDrawingBufferSize=function(f,U,J){Qt=f,de=U,bt=J,e.width=Math.floor(f*J),e.height=Math.floor(U*J),this.setViewport(0,0,f,U)},this.setEffects=function(f){if(S===as){Je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(f){for(let U=0;U<f.length;U++)if(f[U].isOutputPass===!0){Be("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(f||[])},this.getCurrentViewport=function(f){return f.copy(rt)},this.getViewport=function(f){return f.copy(ce)},this.setViewport=function(f,U,J,Q){f.isVector4?ce.set(f.x,f.y,f.z,f.w):ce.set(f,U,J,Q),At.viewport(rt.copy(ce).multiplyScalar(zt()).round())},this.getScissor=function(f){return f.copy(We)},this.setScissor=function(f,U,J,Q){f.isVector4?We.set(f.x,f.y,f.z,f.w):We.set(f,U,J,Q),At.scissor(Mt.copy(We).multiplyScalar(zt()).round())},this.getScissorTest=function(){return en},this.setScissorTest=function(f){At.setScissorTest(en=f)},this.setOpaqueSort=function(f){ve=f},this.setTransparentSort=function(f){Ue=f},this.getClearColor=function(f){return f.copy(B.getClearColor())},this.setClearColor=function(){B.setClearColor(...arguments)},this.getClearAlpha=function(){return B.getClearAlpha()},this.setClearAlpha=function(){B.setClearAlpha(...arguments)},this.clear=function(f=!0,U=!0,J=!0){let Q=0;if(f){let j=!1;if(at!==null){let Gt=at.texture.format;j=x.has(Gt)}if(j){let Gt=at.texture.type,te=p.has(Gt),Xt=B.getClearColor(),Ot=B.getClearAlpha(),ie=Xt.r,Fe=Xt.g,cn=Xt.b;te?(M[0]=ie,M[1]=Fe,M[2]=cn,M[3]=Ot,X.clearBufferuiv(X.COLOR,0,M)):(E[0]=ie,E[1]=Fe,E[2]=cn,E[3]=Ot,X.clearBufferiv(X.COLOR,0,E))}else Q|=X.COLOR_BUFFER_BIT}U&&(Q|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(Q|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&X.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(f){f.setRenderer(this),V=f},this.dispose=function(){e.removeEventListener("webglcontextlost",be,!1),e.removeEventListener("webglcontextrestored",Qe,!1),e.removeEventListener("webglcontextcreationerror",kt,!1),B.dispose(),dt.dispose(),et.dispose(),oe.dispose(),Me.dispose(),T.dispose(),K.dispose(),F.dispose(),Wt.dispose(),he.dispose(),ft.dispose(),Rt.dispose(),Rt.removeEventListener("sessionstart",po),Rt.removeEventListener("sessionend",Fi),Wi.stop()};function be(f){f.preventDefault(),tl("WebGLRenderer: Context Lost."),k=!0}function Qe(){tl("WebGLRenderer: Context Restored."),k=!1;let f=Fn.autoReset,U=Nt.enabled,J=Nt.autoUpdate,Q=Nt.needsUpdate,j=Nt.type;je(),Fn.autoReset=f,Nt.enabled=U,Nt.autoUpdate=J,Nt.needsUpdate=Q,Nt.type=j}function kt(f){Je("WebGLRenderer: A WebGL context could not be created. Reason: ",f.statusMessage)}function Ze(f){let U=f.target;U.removeEventListener("dispose",Ze),di(U)}function di(f){Zn(f),Me.remove(f)}function Zn(f){let U=Me.get(f).programs;U!==void 0&&(U.forEach(function(J){ft.releaseProgram(J)}),f.isShaderMaterial&&ft.releaseShaderCache(f))}this.renderBufferDirect=function(f,U,J,Q,j,Gt){U===null&&(U=ti);let te=j.isMesh&&j.matrixWorld.determinantAffine()<0,Xt=Yl(f,U,J,Q,j);At.setMaterial(Q,te);let Ot=J.index,ie=1;if(Q.wireframe===!0){if(Ot=F.getWireframeAttribute(J),Ot===void 0)return;ie=2}let Fe=J.drawRange,cn=J.attributes.position,ye=Fe.start*ie,se=(Fe.start+Fe.count)*ie;Gt!==null&&(ye=Math.max(ye,Gt.start*ie),se=Math.min(se,(Gt.start+Gt.count)*ie)),Ot!==null?(ye=Math.max(ye,0),se=Math.min(se,Ot.count)):cn!=null&&(ye=Math.max(ye,0),se=Math.min(se,cn.count));let Oe=se-ye;if(Oe<0||Oe===1/0)return;Wt.setup(j,Q,Xt,J,Ot);let Mn,De=lt;if(Ot!==null&&(Mn=w.get(Ot),De=Zt,De.setIndex(Mn)),j.isMesh)Q.wireframe===!0?(At.setLineWidth(Q.wireframeLinewidth*zt()),De.setMode(X.LINES)):De.setMode(X.TRIANGLES);else if(j.isLine){let fi=Q.linewidth;fi===void 0&&(fi=1),At.setLineWidth(fi*zt()),j.isLineSegments?De.setMode(X.LINES):j.isLineLoop?De.setMode(X.LINE_LOOP):De.setMode(X.LINE_STRIP)}else j.isPoints?De.setMode(X.POINTS):j.isSprite&&De.setMode(X.TRIANGLES);if(j.isBatchedMesh)if(ln.get("WEBGL_multi_draw"))De.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let fi=j._multiDrawStarts,Pt=j._multiDrawCounts,ni=j._multiDrawCount,Sn=Ot?w.get(Ot).bytesPerElement:1,Ms=Me.get(Q).currentProgram.getUniforms();for(let wi=0;wi<ni;wi++)Ms.setValue(X,"_gl_DrawID",wi),De.render(fi[wi]/Sn,Pt[wi])}else if(j.isInstancedMesh)De.renderInstances(ye,Oe,j.count);else if(J.isInstancedBufferGeometry){let fi=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Pt=Math.min(J.instanceCount,fi);De.renderInstances(ye,Oe,Pt)}else De.render(ye,Oe)};function fr(f,U,J,Q){V!==null&&f.isNodeMaterial&&V.setObject(Q,f),En===!0&&ht.setState(f,J,!1),f.transparent===!0&&f.side===zi&&f.forceSinglePass===!1?(f.side=$i,f.needsUpdate=!0,ys(f,U,Q),f.side=oo,f.needsUpdate=!0,ys(f,U,Q),f.side=zi):ys(f,U,Q)}this.compile=function(f,U,J=null){J===null&&(J=f),V!==null&&V.renderStart(f,U,J),C=et.get(J),C.init(U),b.push(C),J.traverseVisible(function(j){j.isLight&&j.layers.test(U.layers)&&(C.pushLight(j),j.castShadow&&C.pushShadow(j))}),f!==J&&f.traverseVisible(function(j){j.isLight&&j.layers.test(U.layers)&&(C.pushLight(j),j.castShadow&&C.pushShadow(j))}),C.setupLights(),V!==null&&V.updateLights(C.state.lightsArray),Dn=this.localClippingEnabled,En=ht.init(this.clippingPlanes,Dn),En===!0&&ht.setGlobalState(this.clippingPlanes,U),V!==null&&Nt.render(C.state.shadowsArray,J,U);let Q=new Set;return f.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let Gt=j.material;if(Gt)if(Array.isArray(Gt))for(let te=0;te<Gt.length;te++){let Xt=Gt[te];fr(Xt,J,U,j),Q.add(Xt)}else fr(Gt,J,U,j),Q.add(Gt)}),C=b.pop(),V!==null&&V.renderEnd(),Q},this.compileAsync=function(f,U,J=null){let Q=this.compile(f,U,J);return new Promise(j=>{function Gt(){if(Q.forEach(function(te){let Ot=Me.get(te).currentProgram;(Ot===void 0||Ot.isReady())&&Q.delete(te)}),Q.size===0){j(f);return}setTimeout(Gt,10)}ln.get("KHR_parallel_shader_compile")!==null?Gt():setTimeout(Gt,10)})};let ir=null;function kr(f){ir&&ir(f)}function po(){Wi.stop()}function Fi(){Wi.start()}let Wi=new Fp;Wi.setAnimationLoop(kr),typeof self!="undefined"&&Wi.setContext(self),this.setAnimationLoop=function(f){ir=f,Rt.setAnimationLoop(f),f===null?Wi.stop():Wi.start()},Rt.addEventListener("sessionstart",po),Rt.addEventListener("sessionend",Fi),this.render=function(f,U){if(U!==void 0&&U.isCamera!==!0){Je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;V!==null&&V.renderStart(f,U);let J=Rt.enabled===!0&&Rt.isPresenting===!0,Q=O!==null&&(at===null||J)&&O.begin(L,at);if(f.matrixWorldAutoUpdate===!0&&f.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),Rt.enabled===!0&&Rt.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(Rt.cameraAutoUpdate===!0&&Rt.updateCamera(U),U=Rt.getCamera()),f.isScene===!0&&f.onBeforeRender(L,f,U,at),C=et.get(f,b.length),C.init(U),C.state.textureUnits=oe.getTextureUnits(),b.push(C),dn.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?me.setFromArrayCamera(U):rn.setFromProjectionMatrix(dn,Us,U.reversedDepth),Dn=this.localClippingEnabled,En=ht.init(this.clippingPlanes,Dn),P=dt.get(f,g.length),P.init(),g.push(P),this.info.render.frame++,Rt.enabled===!0&&Rt.isPresenting===!0){let te=L.xr.getDepthSensingMesh();te!==null&&bs(te,U,-1/0,L.sortObjects)}bs(f,U,0,L.sortObjects),P.finish(),V!==null&&V.updateLights(C.state.lightsArray),L.sortObjects===!0&&P.sort(ve,Ue),ei=Rt.enabled===!1||Rt.isPresenting===!1||Rt.hasDepthSensing()===!1,ei&&B.addToRenderList(P,f),this.info.autoReset===!0&&this.info.reset(),En===!0&&ht.beginShadows();let j=C.state.shadowsArray;if(Nt.render(j,f,U),En===!0&&ht.endShadows(),(Q&&O.hasRenderPass())===!1){let te=P.opaque,Xt=P.transmissive;if(C.setupLights(),U.isArrayCamera){let Ot=U.cameras;if(Xt.length>0)for(let ie=0,Fe=Ot.length;ie<Fe;ie++){let cn=Ot[ie];mo(te,Xt,f,cn)}ei&&B.render(f);for(let ie=0,Fe=Ot.length;ie<Fe;ie++){let cn=Ot[ie];Gs(P,f,cn,cn.viewport)}}else Xt.length>0&&mo(te,Xt,f,U),ei&&B.render(f),Gs(P,f,U)}at!==null&&q===0&&(oe.updateMultisampleRenderTarget(at),oe.updateRenderTargetMipmap(at)),Q&&O.end(L),f.isScene===!0&&f.onAfterRender(L,f,U),Wt.resetDefaultState(),Y=-1,N=null,b.pop(),b.length>0?(C=b[b.length-1],oe.setTextureUnits(C.state.textureUnits),En===!0&&ht.setGlobalState(L.clippingPlanes,C.state.camera)):C=null,g.pop(),g.length>0?P=g[g.length-1]:P=null,V!==null&&V.renderEnd()};function bs(f,U,J,Q){if(f.visible===!1)return;if(f.layers.test(U.layers)){if(f.isGroup)J=f.renderOrder;else if(f.isLOD)f.autoUpdate===!0&&f.update(U);else if(f.isLight)C.pushLight(f),f.castShadow&&C.pushShadow(f);else if(f.isSprite){let te=U.isArrayCamera?me:rn;if(!f.frustumCulled||f.intersectsFrustum(te)){Q&&Xn.setFromMatrixPosition(f.matrixWorld).applyMatrix4(dn);let Xt=K.update(f),Ot=f.material;Ot.visible&&P.push(f,Xt,Ot,J,Xn.z,null,U)}}else if(f.isMesh||f.isLine||f.isPoints){let te=U.isArrayCamera?me:rn;if(!f.frustumCulled||f.intersectsFrustum(te)){let Xt=K.update(f),Ot=f.material;if(Q&&(f.boundingSphere!==void 0?(f.boundingSphere===null&&f.computeBoundingSphere(),Xn.copy(f.boundingSphere.center)):(Xt.boundingSphere===null&&Xt.computeBoundingSphere(),Xn.copy(Xt.boundingSphere.center)),Xn.applyMatrix4(f.matrixWorld).applyMatrix4(dn)),Array.isArray(Ot)){let ie=Xt.groups;for(let Fe=0,cn=ie.length;Fe<cn;Fe++){let ye=ie[Fe],se=Ot[ye.materialIndex];se&&se.visible&&P.push(f,Xt,se,J,Xn.z,ye,U)}}else Ot.visible&&P.push(f,Xt,Ot,J,Xn.z,null,U)}}}let Gt=f.children;for(let te=0,Xt=Gt.length;te<Xt;te++)bs(Gt[te],U,J,Q)}function Gs(f,U,J,Q){let{opaque:j,transmissive:Gt,transparent:te}=f;C.setupLightsView(J),En===!0&&ht.setGlobalState(L.clippingPlanes,J),Q&&At.viewport(rt.copy(Q)),j.length>0&&pr(j,U,J),Gt.length>0&&pr(Gt,U,J),te.length>0&&pr(te,U,J),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function mo(f,U,J,Q){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[Q.id]===void 0){let ye=ln.has("EXT_color_buffer_half_float")||ln.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[Q.id]=new ii(1,1,{generateMipmaps:!0,type:ye?hi:as,minFilter:Qs,samples:Math.max(4,xn.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:vn.workingColorSpace})}let Gt=C.state.transmissionRenderTarget[Q.id],te=Q.viewport||rt;Gt.setSize(te.z*L.transmissionResolutionScale,te.w*L.transmissionResolutionScale);let Xt=L.getRenderTarget(),Ot=L.getActiveCubeFace(),ie=L.getActiveMipmapLevel();L.setRenderTarget(Gt),L.getClearColor($),Et=L.getClearAlpha(),Et<1&&L.setClearColor(16777215,.5),L.clear(),ei&&B.render(J);let Fe=L.toneMapping;L.toneMapping=ar;let cn=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),C.setupLightsView(Q),En===!0&&ht.setGlobalState(L.clippingPlanes,Q),pr(f,J,Q),oe.updateMultisampleRenderTarget(Gt),oe.updateRenderTargetMipmap(Gt),ln.has("WEBGL_multisampled_render_to_texture")===!1){let ye=!1;for(let se=0,Oe=U.length;se<Oe;se++){let Mn=U[se],{object:De,geometry:fi,material:Pt,group:ni}=Mn;if(Pt.side===zi&&De.layers.test(Q.layers)){let Sn=Pt.side;Pt.side=$i,Pt.needsUpdate=!0,mr(De,J,Q,fi,Pt,ni),Pt.side=Sn,Pt.needsUpdate=!0,ye=!0}}ye===!0&&(oe.updateMultisampleRenderTarget(Gt),oe.updateRenderTargetMipmap(Gt))}L.setRenderTarget(Xt,Ot,ie),L.setClearColor($,Et),cn!==void 0&&(Q.viewport=cn),L.toneMapping=Fe}function pr(f,U,J){let Q=U.isScene===!0?U.overrideMaterial:null;for(let j=0,Gt=f.length;j<Gt;j++){let te=f[j],{object:Xt,geometry:Ot,group:ie}=te,Fe=te.material;Fe.allowOverride===!0&&Q!==null&&(Fe=Q),Xt.layers.test(J.layers)&&mr(Xt,U,J,Ot,Fe,ie)}}function mr(f,U,J,Q,j,Gt){V!==null&&j.isNodeMaterial&&V.setObject(f,j),f.onBeforeRender(L,U,J,Q,j,Gt),f.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,f.matrixWorld),f.normalMatrix.getNormalMatrix(f.modelViewMatrix),j.onBeforeRender(L,U,J,Q,f,Gt),j.transparent===!0&&j.side===zi&&j.forceSinglePass===!1?(j.side=$i,j.needsUpdate=!0,L.renderBufferDirect(J,U,Q,j,f,Gt),j.side=oo,j.needsUpdate=!0,L.renderBufferDirect(J,U,Q,j,f,Gt),j.side=zi):L.renderBufferDirect(J,U,Q,j,f,Gt),f.onAfterRender(L,U,J,Q,j,Gt)}function ji(f){let U=0;for(let J of f)J.texture!==null&&U++;return U}function ys(f,U,J){U.isScene!==!0&&(U=ti);let Q=Me.get(f),j=C.state.lights,Gt=C.state.shadowsArray,te=j.state.version,Xt=ft.getParameters(f,j.state,Gt,U,J,C.state.lightProbeGridArray),Ot=ft.getProgramCacheKey(Xt),ie=Q.programs;Q.environment=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?U.environment:null,Q.fog=U.fog;let Fe=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap;Q.envMap=T.get(f.envMap||Q.environment,Fe),Q.envMapRotation=Q.environment!==null&&f.envMap===null?U.environmentRotation:f.envMapRotation,ie===void 0&&(f.addEventListener("dispose",Ze),ie=new Map,Q.programs=ie,Q.programVariants=new Map);let cn=ie.get(Ot);if(cn!==void 0){if(Q.currentProgram===cn&&Q.lightsStateVersion===te)return go(f,Xt),cn}else Xt.uniforms=ft.getUniforms(f),V!==null&&f.isNodeMaterial&&V.build(f,J,Xt),f.onBeforeCompile(Xt,L),cn=ft.acquireProgram(Xt,Ot),ie.set(Ot,cn),Q.uniforms=Xt.uniforms;let ye=Q.uniforms;return(!f.isShaderMaterial&&!f.isRawShaderMaterial||f.clipping===!0)&&(ye.clippingPlanes=ht.uniform),go(f,Xt),Q.needsLights=Ua(f),Q.lightsStateVersion=te,Q.needsLights&&(ye.ambientLightColor.value=j.state.ambient,ye.lightProbe.value=j.state.probe,ye.sunLights.value=j.state.sun,ye.sunLightShadows.value=j.state.sunShadow,ye.directionalLights.value=j.state.directional,ye.directionalLightShadows.value=j.state.directionalShadow,ye.spotLights.value=j.state.spot,ye.spotLightShadows.value=j.state.spotShadow,ye.rectAreaLights.value=j.state.rectArea,ye.ltc_1.value=j.state.rectAreaLTC1,ye.ltc_2.value=j.state.rectAreaLTC2,ye.pointLights.value=j.state.point,ye.pointLightShadows.value=j.state.pointShadow,ye.hemisphereLights.value=j.state.hemi,ye.sunShadowMatrix.value=j.state.sunShadowMatrix,ye.sunShadowCascade.value=j.state.sunShadowCascade,ye.directionalShadowMatrix.value=j.state.directionalShadowMatrix,ye.spotLightMatrix.value=j.state.spotLightMatrix,ye.spotLightMap.value=j.state.spotLightMap,ye.pointShadowMatrix.value=j.state.pointShadowMatrix),Q.numLightProbeGrids=ji(C.state.lightProbeGridArray),Q.currentProgram=cn,Q.uniformsList=null,cn}function vi(f,U,J,Q,j){let Gt=Me.get(f),te=Gt.currentProgram.id+","+Q+","+j,Xt=Gt.programVariants.get(te);return Xt===void 0?(Xt=ys(f,U,J),Gt.programVariants.set(te,Xt)):(Gt.currentProgram=Xt,Gt.uniformsList=null,Gt.outputColorSpace=Q,Gt.toneMapping=j),Xt}function $n(f){if(f.uniformsList===null){let U=f.currentProgram.getUniforms();f.uniformsList=Ra.seqWithValue(U.seq,f.uniforms)}return f.uniformsList}function go(f,U){let J=Me.get(f);J.outputColorSpace=U.outputColorSpace,J.batching=U.batching,J.batchingColor=U.batchingColor,J.instancing=U.instancing,J.instancingColor=U.instancingColor,J.instancingMorph=U.instancingMorph,J.skinning=U.skinning,J.morphTargets=U.morphTargets,J.morphNormals=U.morphNormals,J.morphColors=U.morphColors,J.morphTargetsCount=U.morphTargetsCount,J.numClippingPlanes=U.numClippingPlanes,J.numIntersection=U.numClipIntersection,J.vertexAlphas=U.vertexAlphas,J.vertexTangents=U.vertexTangents,J.toneMapping=U.toneMapping}function Yl(f,U,J,Q,j){U.isScene!==!0&&(U=ti),oe.resetTextureUnits();let Gt=U.fog,te=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?U.environment:null,Xt=at===null?L.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:vn.workingColorSpace,Ot=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,ie=T.get(Q.envMap||te,Ot),Fe=Q.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,cn=!!J.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),ye=!!J.morphAttributes.position,se=!!J.morphAttributes.normal,Oe=!!J.morphAttributes.color,Mn=ar;Q.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(Mn=L.toneMapping);let De=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,fi=De!==void 0?De.length:0,Pt=Me.get(Q),ni=C.state.lights;if(En===!0&&(Dn===!0||f!==N)){let Gn=f===N&&Q.id===Y;ht.setState(Q,f,Gn)}let Sn=!1,Ms=!1;Q.version===Pt.__version?Pt.needsLights&&Pt.lightsStateVersion!==ni.state.version||j.isBatchedMesh&&Pt.batching===!1||!j.isBatchedMesh&&Pt.batching===!0||j.isBatchedMesh&&Pt.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&Pt.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&Pt.instancing===!1||!j.isInstancedMesh&&Pt.instancing===!0||j.isSkinnedMesh&&Pt.skinning===!1||!j.isSkinnedMesh&&Pt.skinning===!0||j.isInstancedMesh&&Pt.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Pt.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Pt.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Pt.instancingMorph===!1&&j.morphTexture!==null||Pt.envMap!==ie||Q.fog===!0&&Pt.fog!==Gt||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==ht.numPlanes||Pt.numIntersection!==ht.numIntersection)||Pt.vertexAlphas!==Fe||Pt.vertexTangents!==cn||Pt.morphTargets!==ye||Pt.morphNormals!==se||Pt.morphColors!==Oe||Pt.morphTargetsCount!==fi||Pt.numLightProbeGrids!==ji(C.state.lightProbeGridArray)?Sn=!0:(Pt.outputColorSpace!==Xt||Pt.toneMapping!==Mn)&&(Ms=!0):(Sn=!0,Pt.__version=Q.version);let wi=Pt.currentProgram;(Sn===!0||Ms===!0)&&(wi=Ms===!0?vi(Q,U,j,Xt,Mn):ys(Q,U,j),V&&Q.isNodeMaterial&&V.onUpdateProgram(Q,wi,Pt));let oi=!1,Qi=!1,Bi=!1,un=wi.getUniforms(),kn=Pt.uniforms;if(At.useProgram(wi.program)&&(oi=!0,Qi=!0,Bi=!0),Q.id!==Y&&(Y=Q.id,Qi=!0),oi||N!==f){At.buffers.depth.getReversed()&&f.reversedDepth!==!0&&(f._reversedDepth=!0,f.updateProjectionMatrix()),un.setValue(X,"projectionMatrix",f.projectionMatrix),un.setValue(X,"viewMatrix",f.matrixWorldInverse);let pi=un.map.cameraPosition;pi!==void 0&&pi.setValue(X,Kn.setFromMatrixPosition(f.matrixWorld)),xn.logarithmicDepthBuffer&&un.setValue(X,"logDepthBufFC",2/(Math.log(f.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&un.setValue(X,"isOrthographic",f.isOrthographicCamera===!0),N!==f&&(N=f,Qi=!0,Bi=!0)}if(Pt.needsLights&&(ni.state.sunShadowMap.length>0&&un.setValue(X,"sunShadowMap",ni.state.sunShadowMap,oe),ni.state.directionalShadowMap.length>0&&un.setValue(X,"directionalShadowMap",ni.state.directionalShadowMap,oe),ni.state.spotShadowMap.length>0&&un.setValue(X,"spotShadowMap",ni.state.spotShadowMap,oe),ni.state.pointShadowMap.length>0&&un.setValue(X,"pointShadowMap",ni.state.pointShadowMap,oe)),j.isSkinnedMesh){un.setOptional(X,j,"bindMatrix"),un.setOptional(X,j,"bindMatrixInverse");let Gn=j.skeleton;Gn&&(Gn.boneTexture===null&&Gn.computeBoneTexture(),un.setValue(X,"boneTexture",Gn.boneTexture,oe))}j.isBatchedMesh&&(un.setOptional(X,j,"batchingTexture"),un.setValue(X,"batchingTexture",j._matricesTexture,oe),un.setOptional(X,j,"batchingIdTexture"),un.setValue(X,"batchingIdTexture",j._indirectTexture,oe),un.setOptional(X,j,"batchingColorTexture"),j._colorsTexture!==null&&un.setValue(X,"batchingColorTexture",j._colorsTexture,oe));let ai=J.morphAttributes;if((ai.position!==void 0||ai.normal!==void 0||ai.color!==void 0)&&mt.update(j,J,wi),(Qi||Pt.receiveShadow!==j.receiveShadow)&&(Pt.receiveShadow=j.receiveShadow,un.setValue(X,"receiveShadow",j.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&U.environment!==null&&(kn.envMapIntensity.value=U.environmentIntensity),kn.dfgLUT!==void 0&&(kn.dfgLUT.value=ey()),Qi){if(un.setValue(X,"toneMappingExposure",L.toneMappingExposure),Pt.needsLights&&Oi(kn,Bi),Gt&&Q.fog===!0&&ut.refreshFogUniforms(kn,Gt),ut.refreshMaterialUniforms(kn,Q,bt,de,C.state.transmissionRenderTarget[f.id]),Pt.needsLights&&Pt.numLightProbeGrids>0){let Gn=v,pi=0;for(let ws of C.state.lightProbeGridArray)ws.texture!==null&&(Gn.textures[pi]=ws.texture,Gn.min[pi]=ws.boundingBox.min,Gn.max[pi]=ws.boundingBox.max,Gn.resolution[pi]=ws.resolution,pi++);for(let ws in Gn)Gn[ws].length=pi;kn.probesSH.value=Gn.textures,kn.probesMin.value=Gn.min,kn.probesMax.value=Gn.max,kn.probesResolution.value=Gn.resolution}Ra.upload(X,$n(Pt),kn,oe)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Ra.upload(X,$n(Pt),kn,oe),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&un.setValue(X,"center",j.center),un.setValue(X,"modelViewMatrix",j.modelViewMatrix),un.setValue(X,"normalMatrix",j.normalMatrix),un.setValue(X,"modelMatrix",j.matrixWorld),Q.uniformsGroups!==void 0){let Gn=Q.uniformsGroups;for(let pi=0,ws=Gn.length;pi<ws;pi++){let Bo=Gn[pi];he.update(Bo,wi),he.bind(Bo,wi)}}return wi}function Oi(f,U){f.ambientLightColor.needsUpdate=U,f.lightProbe.needsUpdate=U,f.sunLights.needsUpdate=U,f.sunLightShadows.needsUpdate=U,f.directionalLights.needsUpdate=U,f.directionalLightShadows.needsUpdate=U,f.pointLights.needsUpdate=U,f.pointLightShadows.needsUpdate=U,f.spotLights.needsUpdate=U,f.spotLightShadows.needsUpdate=U,f.rectAreaLights.needsUpdate=U,f.hemisphereLights.needsUpdate=U}function Ua(f){return f.isMeshLambertMaterial||f.isMeshToonMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isShadowMaterial||f.isShaderMaterial&&f.lights===!0}this.getActiveCubeFace=function(){return ct},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return at},this.setRenderTargetTextures=function(f,U,J){let Q=Me.get(f);Q.__autoAllocateDepthBuffer=f.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),Me.get(f.texture).__webglTexture=U,Me.get(f.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:J,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(f,U){let J=Me.get(f);J.__webglFramebuffer=U,J.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(f,U=0,J=0){at=f,ct=U,q=J;let Q=null,j=!1,Gt=!1;if(f){let Xt=Me.get(f);if(Xt.__useDefaultFramebuffer!==void 0){At.bindFramebuffer(X.FRAMEBUFFER,Xt.__webglFramebuffer),rt.copy(f.viewport),Mt.copy(f.scissor),$t=f.scissorTest,At.viewport(rt),At.scissor(Mt),At.setScissorTest($t),Y=-1;return}else if(Xt.__webglFramebuffer===void 0)oe.setupRenderTarget(f);else if(Xt.__hasExternalTextures)oe.rebindTextures(f,Me.get(f.texture).__webglTexture,Me.get(f.depthTexture).__webglTexture);else if(f.depthBuffer){let Fe=f.depthTexture;if(Xt.__boundDepthTexture!==Fe){if(Fe!==null&&Me.has(Fe)&&(f.width!==Fe.image.width||f.height!==Fe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");oe.setupDepthRenderbuffer(f)}}let Ot=f.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(Gt=!0);let ie=Me.get(f).__webglFramebuffer;f.isWebGLCubeRenderTarget?(Array.isArray(ie[U])?Q=ie[U][J]:Q=ie[U],j=!0):f.samples>0&&oe.useMultisampledRTT(f)===!1?Q=Me.get(f).__webglMultisampledFramebuffer:Array.isArray(ie)?Q=ie[J]:Q=ie,rt.copy(f.viewport),Mt.copy(f.scissor),$t=f.scissorTest}else rt.copy(ce).multiplyScalar(bt).floor(),Mt.copy(We).multiplyScalar(bt).floor(),$t=en;if(J!==0&&(Q=tt),At.bindFramebuffer(X.FRAMEBUFFER,Q)&&At.drawBuffers(f,Q),At.viewport(rt),At.scissor(Mt),At.setScissorTest($t),j){let Xt=Me.get(f.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+U,Xt.__webglTexture,J)}else if(Gt){let Xt=U;for(let Ot=0;Ot<f.textures.length;Ot++){let ie=Me.get(f.textures[Ot]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+Ot,ie.__webglTexture,J,Xt)}}else if(f!==null&&J!==0){let Xt=Me.get(f.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Xt.__webglTexture,J)}Y=-1};function _i(f){let U=Me.get(f);return(U.__readFormat!==f.format||U.__readType!==f.type)&&(U.__readFormat=f.format,U.__readType=f.type,U.__formatReadable=xn.textureFormatReadable(f.format),U.__typeReadable=xn.textureTypeReadable(f.type)),U}this.readRenderTargetPixels=function(f,U,J,Q,j,Gt,te,Xt=0){if(!(f&&f.isWebGLRenderTarget)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=Me.get(f).__webglFramebuffer;if(f.isWebGLCubeRenderTarget&&te!==void 0&&(Ot=Ot[te],Array.isArray(Ot)&&(Ot=Ot[0])),Ot){At.bindFramebuffer(X.FRAMEBUFFER,Ot);try{let ie=f.textures[Xt],Fe=ie.format,cn=ie.type;f.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Xt);let ye=_i(ie);if(ye.__formatReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ye.__typeReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=f.width-Q&&J>=0&&J<=f.height-j&&X.readPixels(U,J,Q,j,Ut.convert(Fe),Ut.convert(cn),Gt)}finally{let ie=at!==null?Me.get(at).__webglFramebuffer:null;At.bindFramebuffer(X.FRAMEBUFFER,ie)}}},this.readRenderTargetPixelsAsync=async function(f,U,J,Q,j,Gt,te,Xt=0){if(!(f&&f.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=Me.get(f).__webglFramebuffer;if(f.isWebGLCubeRenderTarget&&te!==void 0&&(Ot=Ot[te],Array.isArray(Ot)&&(Ot=Ot[0])),Ot)if(U>=0&&U<=f.width-Q&&J>=0&&J<=f.height-j){At.bindFramebuffer(X.FRAMEBUFFER,Ot);let ie=f.textures[Xt],Fe=ie.format,cn=ie.type;f.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Xt);let ye=_i(ie);if(ye.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ye.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let se=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,se),X.bufferData(X.PIXEL_PACK_BUFFER,Gt.byteLength,X.STREAM_READ),X.readPixels(U,J,Q,j,Ut.convert(Fe),Ut.convert(cn),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null);let Oe=at!==null?Me.get(at).__webglFramebuffer:null;At.bindFramebuffer(X.FRAMEBUFFER,Oe);let Mn=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await cp(X,Mn,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,se),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Gt),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(se),X.deleteSync(Mn),Gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(f,U=null,J=0){let Q=Math.pow(2,-J),j=Math.floor(f.image.width*Q),Gt=Math.floor(f.image.height*Q),te=U!==null?U.x:0,Xt=U!==null?U.y:0;oe.setTexture2D(f,0),X.copyTexSubImage2D(X.TEXTURE_2D,J,0,0,te,Xt,j,Gt),At.unbindTexture()},this.copyTextureToTexture=function(f,U,J=null,Q=null,j=0,Gt=0){let te,Xt,Ot,ie,Fe,cn,ye,se,Oe,Mn=f.isCompressedTexture?f.mipmaps[Gt]:f.image;if(J!==null)te=J.max.x-J.min.x,Xt=J.max.y-J.min.y,Ot=J.isBox3?J.max.z-J.min.z:1,ie=J.min.x,Fe=J.min.y,cn=J.isBox3?J.min.z:0;else{let un=Math.pow(2,-j);te=Math.floor(Mn.width*un),Xt=Math.floor(Mn.height*un),f.isDataArrayTexture?Ot=Mn.depth:f.isData3DTexture?Ot=Math.floor(Mn.depth*un):Ot=1,ie=0,Fe=0,cn=0}Q!==null?(ye=Q.x,se=Q.y,Oe=Q.z):(ye=0,se=0,Oe=0);let De=Ut.convert(U.format),fi=Ut.convert(U.type),Pt;U.isData3DTexture?(oe.setTexture3D(U,0),Pt=X.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(oe.setTexture2DArray(U,0),Pt=X.TEXTURE_2D_ARRAY):(oe.setTexture2D(U,0),Pt=X.TEXTURE_2D),At.activeTexture(X.TEXTURE0),At.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,U.flipY),At.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),At.pixelStorei(X.UNPACK_ALIGNMENT,U.unpackAlignment);let ni=At.getParameter(X.UNPACK_ROW_LENGTH),Sn=At.getParameter(X.UNPACK_IMAGE_HEIGHT),Ms=At.getParameter(X.UNPACK_SKIP_PIXELS),wi=At.getParameter(X.UNPACK_SKIP_ROWS),oi=At.getParameter(X.UNPACK_SKIP_IMAGES);At.pixelStorei(X.UNPACK_ROW_LENGTH,Mn.width),At.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Mn.height),At.pixelStorei(X.UNPACK_SKIP_PIXELS,ie),At.pixelStorei(X.UNPACK_SKIP_ROWS,Fe),At.pixelStorei(X.UNPACK_SKIP_IMAGES,cn);let Qi=f.isDataArrayTexture||f.isData3DTexture,Bi=U.isDataArrayTexture||U.isData3DTexture;if(f.isDepthTexture){let un=Me.get(f),kn=Me.get(U),ai=Me.get(un.__renderTarget),Gn=Me.get(kn.__renderTarget);At.bindFramebuffer(X.READ_FRAMEBUFFER,ai.__webglFramebuffer),At.bindFramebuffer(X.DRAW_FRAMEBUFFER,Gn.__webglFramebuffer);for(let pi=0;pi<Ot;pi++)Qi&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Me.get(f).__webglTexture,j,cn+pi),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Me.get(U).__webglTexture,Gt,Oe+pi)),X.blitFramebuffer(ie,Fe,ie+te,Fe+Xt,ye,se,ye+te,se+Xt,X.DEPTH_BUFFER_BIT,X.NEAREST);At.bindFramebuffer(X.READ_FRAMEBUFFER,null),At.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(j!==0||f.isRenderTargetTexture||Me.has(f)){let un=Me.get(f),kn=Me.get(U);At.bindFramebuffer(X.READ_FRAMEBUFFER,z),At.bindFramebuffer(X.DRAW_FRAMEBUFFER,nt);for(let ai=0;ai<Ot;ai++)Qi?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,un.__webglTexture,j,cn+ai):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,un.__webglTexture,j),Bi?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,kn.__webglTexture,Gt,Oe+ai):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,kn.__webglTexture,Gt),j!==0?X.blitFramebuffer(ie,Fe,ie+te,Fe+Xt,ye,se,ye+te,se+Xt,X.COLOR_BUFFER_BIT,X.NEAREST):Bi?X.copyTexSubImage3D(Pt,Gt,ye,se,Oe+ai,ie,Fe,te,Xt):X.copyTexSubImage2D(Pt,Gt,ye,se,ie,Fe,te,Xt);At.bindFramebuffer(X.READ_FRAMEBUFFER,null),At.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else Bi?f.isDataTexture||f.isData3DTexture?X.texSubImage3D(Pt,Gt,ye,se,Oe,te,Xt,Ot,De,fi,Mn.data):U.isCompressedArrayTexture?X.compressedTexSubImage3D(Pt,Gt,ye,se,Oe,te,Xt,Ot,De,Mn.data):X.texSubImage3D(Pt,Gt,ye,se,Oe,te,Xt,Ot,De,fi,Mn):f.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,Gt,ye,se,te,Xt,De,fi,Mn.data):f.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,Gt,ye,se,Mn.width,Mn.height,De,Mn.data):X.texSubImage2D(X.TEXTURE_2D,Gt,ye,se,te,Xt,De,fi,Mn);At.pixelStorei(X.UNPACK_ROW_LENGTH,ni),At.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Sn),At.pixelStorei(X.UNPACK_SKIP_PIXELS,Ms),At.pixelStorei(X.UNPACK_SKIP_ROWS,wi),At.pixelStorei(X.UNPACK_SKIP_IMAGES,oi),Gt===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&X.generateMipmap(Pt),At.unbindTexture()},this.initRenderTarget=function(f){Me.get(f).__webglFramebuffer===void 0&&oe.setupRenderTarget(f)},this.initTexture=function(f){f.isCubeTexture?oe.setTextureCube(f,0):f.isData3DTexture?oe.setTexture3D(f,0):f.isDataArrayTexture||f.isCompressedArrayTexture?oe.setTexture2DArray(f,0):oe.setTexture2D(f,0),At.unbindTexture()},this.resetState=function(){ct=0,q=0,at=null,At.reset(),Wt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Us}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=vn._getDrawingBufferColorSpace(t),e.unpackColorSpace=vn._getUnpackColorSpace()}};var Yp={type:"change"},kd={type:"start"},Kp={type:"end"},eu=new jr,Zp=new fs,ny=Math.cos(70*ui.DEG2RAD),Vi=new I,Ss=2*Math.PI,Hn={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},zd=1e-6,nu=class extends vl{constructor(t,e=null){super(t,e),this.state=Hn.NONE,this.target=new I,this.cursor=new I,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:so.ROTATE,MIDDLE:so.DOLLY,RIGHT:so.PAN},this.touches={ONE:ro.ROTATE,TWO:ro.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new I,this._lastQuaternion=new Ri,this._lastTargetPosition=new I,this._quat=new Ri().setFromUnitVectors(t.up,new I(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ur,this._sphericalDelta=new Ur,this._scale=1,this._panOffset=new I,this._rotateStart=new ne,this._rotateEnd=new ne,this._rotateDelta=new ne,this._panStart=new ne,this._panEnd=new ne,this._panDelta=new ne,this._dollyStart=new ne,this._dollyEnd=new ne,this._dollyDelta=new ne,this._dollyDirection=new I,this._mouse=new ne,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=sy.bind(this),this._onPointerDown=iy.bind(this),this._onPointerUp=ry.bind(this),this._onContextMenu=dy.bind(this),this._onMouseWheel=ly.bind(this),this._onKeyDown=cy.bind(this),this._onTouchStart=hy.bind(this),this._onTouchMove=uy.bind(this),this._onMouseDown=oy.bind(this),this._onMouseMove=ay.bind(this),this._interceptControlDown=fy.bind(this),this._interceptControlUp=py.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Hn.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Yp),this.update(),this.state=Hn.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Vi.copy(e).sub(this.target),Vi.applyQuaternion(this._quat),this._spherical.setFromVector3(Vi),this.autoRotate&&this.state===Hn.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Ss:n>Math.PI&&(n-=Ss),s<-Math.PI?s+=Ss:s>Math.PI&&(s-=Ss),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Vi.setFromSpherical(this._spherical),Vi.applyQuaternion(this._quatInverse),e.copy(this.target).add(Vi),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Vi.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new I(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new I(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=Vi.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(eu.origin.copy(this.object.position),eu.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(eu.direction))<ny?this.object.lookAt(this.target):(Zp.setFromNormalAndCoplanarPoint(this.object.up,this.target),eu.intersectPlane(Zp,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>zd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>zd||this._lastTargetPosition.distanceToSquared(this.target)>zd?(this.dispatchEvent(Yp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Ss/60*this.autoRotateSpeed*t:Ss/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Vi.setFromMatrixColumn(e,0),Vi.multiplyScalar(-t),this._panOffset.add(Vi)}_panUp(t,e){this.screenSpacePanning===!0?Vi.setFromMatrixColumn(e,1):(Vi.setFromMatrixColumn(e,0),Vi.crossVectors(this.object.up,Vi)),Vi.multiplyScalar(t),this._panOffset.add(Vi)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Vi.copy(s).sub(this.target);let r=Vi.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Ss*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ss*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Ss*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Ss*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Ss*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Ss*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Ss*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ss*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new ne,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function iy(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function sy(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function ry(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Kp),this.state=Hn.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function oy(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case so.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Hn.DOLLY;break;case so.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Hn.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Hn.ROTATE}break;case so.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Hn.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Hn.PAN}break;default:this.state=Hn.NONE}this.state!==Hn.NONE&&this.dispatchEvent(kd)}function ay(i){switch(this.state){case Hn.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Hn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Hn.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function ly(i){this.enabled===!1||this.enableZoom===!1||this.state!==Hn.NONE||(i.preventDefault(),this.dispatchEvent(kd),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Kp))}function cy(i){this.enabled!==!1&&this._handleKeyDown(i)}function hy(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case ro.ROTATE:if(this.enableRotate===!1){this.state=Hn.NONE;break}this._handleTouchStartRotate(i),this.state=Hn.TOUCH_ROTATE;break;case ro.PAN:if(this.enablePan===!1){this.state=Hn.NONE;break}this._handleTouchStartPan(i),this.state=Hn.TOUCH_PAN;break;default:this.state=Hn.NONE}break;case 2:switch(this.touches.TWO){case ro.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Hn.TOUCH_DOLLY_PAN;break;case ro.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Hn.TOUCH_DOLLY_ROTATE;break;default:this.state=Hn.NONE}break;default:this.state=Hn.NONE}this.state!==Hn.NONE&&this.dispatchEvent(kd)}function uy(i){switch(this._trackPointer(i),this.state){case Hn.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Hn.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Hn.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Hn.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Hn.NONE}}function dy(i){this.enabled!==!1&&i.preventDefault()}function fy(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function py(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ks(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Un;c.morphTargetsRelative=a;let l=0;for(let h=0;h<i.length;++h){let m=i[h],d=0,u=0;if(e!==(m.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let _ in m.attributes){if(!n.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+_+'" attribute exists among all geometries, or in none of them.'),null;r[_]===void 0&&(r[_]=[]),r[_].push(m.attributes[_]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==m.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let _ in m.morphAttributes){if(!s.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(m.morphAttributes[_].length!==i[0].morphAttributes[_].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+_+'" morph attribute.'),null;o[_]===void 0&&(o[_]=[]),o[_].push(m.morphAttributes[_]),u++}if(u!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let _;if(e)_=m.index.count;else if(m.attributes.position!==void 0)_=m.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,_,h),l+=_}}if(e){let h=0,m=[];for(let d=0;d<i.length;++d){let u=i[d].index;for(let _=0;_<u.count;++_)m.push(u.getX(_)+h);h+=i[d].attributes.position.count}c.setIndex(m)}for(let h in r){let m=Jp(r[h]);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,m)}for(let h in o){let m=o[h][0].length;if(m!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<m;++d){let u=[];for(let S=0;S<o[h].length;++S)u.push(o[h][S][d]);let _=Jp(u);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(_)}}}return c}function Jp(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new ps(o,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let m=c/e;for(let d=0,u=h.count;d<u;d++)for(let _=0;_<e;_++){let S=h.getComponent(d,_);a.setComponent(d+m,_,S)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function $p(i,t=Math.PI/3){let e=i.index?i.toNonIndexed():i,n=e.attributes.position,s=n.count,r;if(n.isBufferAttribute===!0&&n.itemSize===3&&n.normalized===!1)r=n.array;else{r=new Float64Array(s*3);for(let v=0;v<s;v++)r[3*v+0]=n.getX(v),r[3*v+1]=n.getY(v),r[3*v+2]=n.getZ(v)}let o=Math.cos(t),a=(1+1e-10)*100,c=s/3,l=new Float64Array(c*3);for(let v=0;v<c;v++){let P=9*v,C=r[P+0],g=r[P+1],b=r[P+2],O=r[P+3],L=r[P+4],k=r[P+5],V=r[P+6],tt=r[P+7],z=r[P+8],nt=V-O,ct=tt-L,q=z-k,at=C-O,Y=g-L,N=b-k,rt=ct*N-q*Y,Mt=q*at-nt*N,$t=nt*Y-ct*at,$=1/(Math.sqrt(rt*rt+Mt*Mt+$t*$t)||1);l[3*v+0]=rt*$,l[3*v+1]=Mt*$,l[3*v+2]=$t*$}let h=new Int32Array(s),m=new Float64Array(s*3),d=1;for(;d<s*2;)d<<=1;let u=d-1,_=new Int32Array(d),S=0;for(let v=0;v<s;v++){let P=3*v,C=Math.trunc(r[P+0]*a),g=Math.trunc(r[P+1]*a),b=Math.trunc(r[P+2]*a),O=(Math.imul(C,73856093)^Math.imul(g,19349663)^Math.imul(b,83492791))&u;for(;;){let L=_[O];if(L===0){let V=3*S;m[V+0]=C,m[V+1]=g,m[V+2]=b,_[O]=S+1,h[v]=S++;break}let k=3*(L-1);if(m[k+0]===C&&m[k+1]===g&&m[k+2]===b){h[v]=L-1;break}O=O+1&u}}let x=new Int32Array(S+1);for(let v=0;v<s;v++)x[h[v]+1]++;for(let v=0;v<S;v++)x[v+1]+=x[v];let p=new Int32Array(s),M=x.slice(0,S);for(let v=0;v<c;v++){let P=3*v;p[M[h[P+0]]++]=v,p[M[h[P+1]]++]=v,p[M[h[P+2]]++]=v}let E=new Float32Array(s*3);for(let v=0;v<c;v++){let P=3*v,C=l[P+0],g=l[P+1],b=l[P+2];for(let O=0;O<3;O++){let L=P+O,k=h[L],V=0,tt=0,z=0;for(let ct=x[k],q=x[k+1];ct<q;ct++){let at=3*p[ct],Y=l[at+0],N=l[at+1],rt=l[at+2];C*Y+g*N+b*rt>o&&(V+=Y,tt+=N,z+=rt)}let nt=1/(Math.sqrt(V*V+tt*tt+z*z)||1);E[3*L+0]=V*nt,E[3*L+1]=tt*nt,E[3*L+2]=z*nt}}return e.setAttribute("normal",new ps(E,3,!1)),e}function hr(i){let t=Math.sin(i*127.1+311.7)*43758.5453;return t-Math.floor(t)}function ho(i){let t=i>>>0||1;return()=>(t=t*16807%2147483647)/2147483647}function kl(i,t,e,n){let s=i.attributes.position.count,r=new Float32Array(s*3),o=i.attributes.position;for(let a=0;a<s;a++){let c=1+(hr(a*3.1+n+o.getY(a)*7)-.5)*e;r[a*3]=t.r*c,r[a*3+1]=t.g*c,r[a*3+2]=t.b*c}return i.setAttribute("color",new Ye(r,3)),i}function Lo(i){let t=i.index?i.toNonIndexed():i;return t.attributes.uv||t.setAttribute("uv",new Ye(new Float32Array(t.attributes.position.count*2),2)),t}function Gd(i){let t=ho(i*977+13),e=[],n=new In(.018,.03,.22,6,1);n.translate(0,.11,0),e.push(kl(Lo(n),new Bt("#4A3A2E"),.2,i));let s=8;for(let o=0;o<s;o++){let a=o/(s-1),c=.27*(1-a*.86)*(.9+t()*.2),l=.2*(1-a*.35),h=new To(c,l,11,2,!0),m=h.attributes.position;for(let u=0;u<m.count;u++){let _=m.getY(u);if(_<l/2-.001){let S=m.getX(u),x=m.getZ(u),p=Math.atan2(x,S),M=1+(hr(p*5.3+o*17+i)-.5)*.45;m.setX(u,S*M),m.setZ(u,x*M),m.setY(u,_-(_<-l/2+.001?.035*M:0))}}h.rotateY(t()*6.28),h.translate((t()-.5)*.01,.16+a*.72+l/2,(t()-.5)*.01),h.computeVertexNormals();let d=new Bt("#2E4536").lerp(new Bt("#3D5A45"),a*.6);e.push(kl(Lo(h),d,.22,i+o))}let r=ks(e);return r.computeBoundingSphere(),r}function jp(i){let t=ho(i*31+7),e=[],n=new In(.022,.04,.78,7,14);n.translate(0,.39,0);let s=n.attributes.position,r=[];for(let o=0;o<s.count;o++){let a=s.getY(o),c=Math.atan2(s.getZ(o),s.getX(o)),h=hr(Math.floor(a*26)*3.7+Math.floor((c+3.2)*1.4)*11+i)>.8||a<.05?.16:.9+hr(o+i)*.06;r.push(h,h*.985,h*.96)}n.setAttribute("color",new Ye(r,3)),e.push(Lo(n));for(let o=0;o<3;o++){let a=new In(.006,.012,.28,5,1);a.translate(0,.14,0),a.rotateZ(.7+t()*.3),a.rotateY(o*2.1+t()),a.translate(0,.42+o*.1,0),e.push(kl(Lo(a),new Bt("#D9D4CA"),.2,i+o))}return ks(e)}function iu(i,t,e,n,s){let r=ho(i*53+3),o=[];for(let a=0;a<t;a++){let c=new ya(n*(.7+r()*.45),1),l=c.attributes.position;for(let d=0;d<l.count;d++){let u=1+(hr(l.getX(d)*13+l.getY(d)*7+l.getZ(d)*5+a+i)-.5)*.35;l.setXYZ(d,l.getX(d)*u,l.getY(d)*u*.9,l.getZ(d)*u)}let h=r()*6.28,m=e*Math.sqrt(r());c.translate(Math.cos(h)*m,s+r()*e*1.3,Math.sin(h)*m),c.computeVertexNormals(),o.push(kl(Lo(c),new Bt(1,1,1),.25,i+a))}return ks(o)}function Qp(){let i=new Yi(.075,.2,1,3),t=i.attributes.position;for(let e=0;e<t.count;e++){let n=(t.getY(e)+.1)/.2;t.setX(e,t.getX(e)*(1-n*.85)),t.setZ(e,n*n*.05),t.setY(e,n*.2)}return i.computeVertexNormals(),i}function Vd(i,t,e,n,s){let r=[],o=[],a=ho(n);for(let l=0;l<=s;l++){let h=l/s*Math.PI*2,m=Math.sin(h*3+n)*.5+Math.sin(h*7.3+n*2)*.3,d=(l%2?.35:1)*(.6+a()*.6),u=t+m*e+d*e*.9,_=Math.cos(h)*i,S=Math.sin(h)*i;r.push(_,-4,S,_,u,S)}for(let l=0;l<s;l++){let h=l*2;o.push(h,h+1,h+2,h+1,h+3,h+2)}let c=new Un;return c.setAttribute("position",new Ye(r,3)),c.setIndex(o),c.computeVertexNormals(),c}function t0(i){let t=ho(i*71+5),e=[],n=new I(0,1,0),s=new Bt("#E4E8EC"),r=new Bt("#6E655E"),o=new Bt("#F4F6F8"),a=(l,h,m,d,u)=>{let _=new I().subVectors(h,l),S=_.length(),x=new In(d,m,S,5,1,!0);x.translate(0,S/2,0);let p=new I().copy(_).normalize(),M=new I().crossVectors(n,p),E=Math.acos(ui.clamp(n.dot(p),-1,1));M.lengthSq()>1e-8&&x.applyMatrix4(new $e().makeRotationAxis(M.normalize(),E)),x.translate(l.x,l.y,l.z);let v=x.attributes.position,P=[];for(let C=0;C<v.count;C++){let g=ui.clamp((v.getY(C)-l.y)/Math.max(.001,h.y-l.y+.001),0,1),b=u.clone().lerp(s,.35+g*.6);P.push(b.r,b.g,b.b)}x.setAttribute("color",new Ye(P,3)),e.push(Lo(x))},c=4;for(let l=0;l<c;l++){let h=l/c*Math.PI*2+t()*.6,m=new I(0,.46+l*.05,0),d=new I(Math.cos(h)*.2,.86+t()*.1,Math.sin(h)*.2);a(m,d,.011,.004,r);for(let u=0;u<9;u++){let _=.25+u/9*.7,S=new I().lerpVectors(m,d,_),x=h+(t()-.5)*2.2,p=.09+t()*.1,M=new I(S.x+Math.cos(x)*p,S.y+.03+t()*.09,S.z+Math.sin(x)*p);a(S,M,.0045,.0015,r);let E=new I(M.x+Math.cos(x)*.03,M.y-.08-t()*.06,M.z+Math.sin(x)*.03);if(a(M,E,.0016,8e-4,r),u%3===1){let v=new ya(.018+t()*.012,0);v.scale(1.4,.6,1.4),v.translate(S.x,S.y+.012,S.z),e.push(kl(Lo(v),o,.04,u))}}}return ks(e)}var Br=i=>i<=0?0:i>=1?1:i*i*(3-2*i),No=(i,t,e)=>Br((i-t)/(e-t)),su=(i,t,e)=>i+(t-i)*e,e0=[.55,-.75,-2.05,-3.35];function n0(i,t){let e={crane:new qt({color:new Bt("#FFC014"),roughness:.45,metalness:.25}),cab:new qt({color:new Bt("#ECEBE6"),roughness:.35,metalness:.2}),dark:new qt({color:new Bt("#26282C"),roughness:.6,metalness:.3}),tyre:new qt({color:new Bt("#1C1D20"),roughness:.9}),rim:new qt({color:new Bt("#B9BDC3"),roughness:.3,metalness:.8}),glass:new qt({color:new Bt("#3A4A58"),roughness:.05,metalness:.7}),bed:new qt({color:new Bt("#6F7378"),roughness:.7,metalness:.3}),wood:new qt({color:new Bt("#9B7350"),roughness:.85}),light:new qt({color:new Bt("#FFF6DC"),emissive:new Bt("#FFE7B0"),emissiveIntensity:.6}),stripe:new qt({color:new Bt("#D9442E"),roughness:.6}),cable:new qt({color:new Bt("#2A2A2A"),roughness:.6})},n=(q,at,Y,N,rt,Mt,$t,$)=>{let Et=new Le(new He(q,at,Y),$t);return Et.position.set(N,rt,Mt),Et.castShadow=Et.receiveShadow=!0,($||r).add(Et),Et},s=new qe,r=new qe;s.add(r),n(1,.28,8.2,0,.82,-.2,e.dark),n(2.35,1.45,1.75,0,1.75,3.25,e.cab),n(2.35,.35,1.85,0,1,3.3,e.dark),n(2.2,.62,.05,0,2.05,4.14,e.glass),n(.05,.5,1,1.18,2.1,3.35,e.glass),n(.05,.5,1,-1.18,2.1,3.35,e.glass),n(2,.32,.06,0,1.25,4.16,e.dark),n(2.45,.22,.25,0,.82,4.2,e.dark),n(.3,.14,.05,-.85,1.12,4.18,e.light),n(.3,.14,.05,.85,1.12,4.18,e.light),n(2.35,.08,1.75,0,2.5,3.25,e.crane),n(.06,.3,.2,1.3,2.2,3.9,e.dark),n(.06,.3,.2,-1.3,2.2,3.9,e.dark),n(2.4,.16,5.7,0,1.22,-1.55,e.bed);for(let q of[-1,1])n(.06,.42,5.7,q*1.17,1.5,-1.55,e.bed);n(2.4,.42,.06,0,1.5,-4.38,e.bed),n(2.4,.06,.06,0,1.72,-4.38,e.stripe);let o=[];for(let q of[3.2,-2.1,-3.45])for(let at of[-1,1]){let Y=new qe;Y.position.set(at*1.05,.52,q);let N=new Le(new In(.52,.52,.36,18),e.tyre);N.rotation.z=Math.PI/2,N.castShadow=!0;let rt=new Le(new In(.28,.28,.38,10),e.rim);rt.rotation.z=Math.PI/2,Y.add(N,rt),r.add(Y),o.push(Y)}let a=e0.map(q=>{let at=Gl(e.wood,i,t);return at.position.set(0,1.3,q),r.add(at),at}),c=[];for(let q of[-1,1]){let at=new qe;at.position.set(0,.9,1.95);let Y=new Le(new He(1.3,.2,.24),e.crane);Y.position.x=q*.65,Y.castShadow=!0;let N=new Le(new He(.14,.9,.14),e.crane);N.position.set(q*1.25,-.45,0);let rt=new Le(new He(.42,.06,.42),e.dark);rt.position.set(q*1.25,-.88,0);let Mt=new Le(new He(.32,.21,.05),e.stripe);Mt.position.set(q*1.2,0,.13),at.add(Y,N,rt,Mt),at.userData.sx=q,at.userData.leg=N,at.userData.pad=rt,r.add(at),c.push(at)}let l=new qe;l.position.set(0,1.35,2.15),r.add(l),n(.9,.35,.9,0,.17,0,e.crane,l);let h=new Le(new In(.2,.26,1.3,14),e.crane);h.position.y=.95,h.castShadow=!0,l.add(h);let m=1.55,d=new qe;d.position.set(0,m,0),l.add(d);let u=new Le(new He(.26,.3,3.6),e.crane);u.position.z=-1.8,u.castShadow=!0,d.add(u);let _=new qe;_.position.z=-3.4,d.add(_);let S=new Le(new He(.18,.2,4.4),e.crane);S.position.z=-.2,S.castShadow=!0,_.add(S);let x=2.4,p=new qe;p.position.z=-x,_.add(p);let M=new qe;p.add(M);let E=new Le(new He(.025,1,.025),e.cable);M.add(E);let v=new Le(new He(.16,.22,.12),e.dark);M.add(v);let P=new qe;M.add(P);let C=new Le(new In(.06,.06,1.2,8),e.rim);C.castShadow=!0,l.add(C);let g=0,b=null,O=0;function L(q,at){let Y=0,N=[];for(let Mt=1;Mt<q.length;Mt++){let $t=Math.hypot(q[Mt][0]-q[Mt-1][0],q[Mt][1]-q[Mt-1][1]);N.push($t),Y+=$t}let rt=at*Y;for(let Mt=0;Mt<N.length;Mt++){if(rt<=N[Mt]||Mt===N.length-1){let $t=N[Mt]?Math.min(1,rt/N[Mt]):0,$=q[Mt],Et=q[Mt+1];return[$[0]+(Et[0]-$[0])*$t,$[1]+(Et[1]-$[1])*$t,Mt,$t,at*Y]}rt-=N[Mt]}}let k=(q,at,Y)=>{let N=at-q;for(;N>Math.PI;)N-=2*Math.PI;for(;N<-Math.PI;)N+=2*Math.PI;return q+N*Y};function V(q,at,Y,N){b===null&&(b=s.position.x);let rt=N+1.05,Mt=b;s.visible=q>.001&&at<.999;let $t=Mt,$=Y,Et=0,Qt=0;if(at>.4){let bt=No(at,.4,1),ve=Math.min(1,bt/.45),Ue=Math.min(1,Math.max(0,(bt-.45)/.15)),ce=Math.max(0,(bt-.6)/.4);$=Y+(rt-2.5-Y)*Br(ve),Ue>0&&(Et=k(0,-Math.PI/2+Math.PI,Br(Ue)),$t=Mt+2.5*Br(Ue),$=rt-2.5+2.5*Math.sin(Br(Ue)*Math.PI/2)),ce>0&&(Et=Math.PI/2,$t=Mt+2.5+70*ce*ce,$=rt),Qt=Math.abs($-Y)+Math.abs($t-Mt)}else if(q<.65){let bt=No(q,0,.65),ve=Math.min(1,bt/.45),Ue=Math.min(1,Math.max(0,(bt-.45)/.15)),ce=Math.max(0,(bt-.6)/.4);Et=-Math.PI/2,$t=Mt+2.5+70*(1-ve)*(1-ve),$=rt,Ue>0&&(Et=k(-Math.PI/2,0,Br(Ue)),$t=Mt+2.5*(1-Math.sin(Br(Ue)*Math.PI/2)),$=rt+2.5*(1-Math.cos(Br(Ue)*Math.PI/2))),ce>0&&(Et=0,$t=Mt,$=rt+2.5+(Y-rt-2.5)*Br(ce)),Qt=100-(Math.abs($t-Mt)+Math.abs($-Y))}s.position.x=$t,s.position.z=$,s.rotation.y=Et,o.forEach(bt=>bt.rotation.x=Qt/.52);let de=No(q,.65,1)*(1-No(at,0,.4));return c.forEach(bt=>{let ve=No(de,0,.5);bt.position.x=bt.userData.sx*.95*ve,bt.userData.leg.scale.y=.2+.8*No(de,.3,.6),bt.userData.leg.position.y=-.45*bt.userData.leg.scale.y,bt.userData.pad.position.y=-.9*bt.userData.leg.scale.y+.02}),g=No(de,.4,1),g}let tt=new I,z=new I;function nt(q,at,Y){s.updateMatrixWorld(!0),l.updateMatrixWorld(!0);let N=0,rt=ui.degToRad(3),Mt=0,$t=.35;if(q){tt.copy(q),r.worldToLocal(tt),z.set(l.position.x,l.position.y+m,l.position.z);let de=tt.x-z.x,bt=tt.z-z.z;N=Math.atan2(-de,-bt);let ve=Math.max(.5,Math.hypot(de,bt)),Ue=tt.y+at-z.y,ce=Math.hypot(ve,Math.max(.3,Ue));Mt=ui.clamp(ce-(3.4+x),0,2);let We=3.4+x+Mt;rt=Math.acos(Math.min(1,ve/We));let en=z.y+Math.sin(rt)*We;$t=Math.max(.3,en-tt.y-.2)}let $=Y;l.rotation.y=su(0,N,$),d.rotation.x=su(ui.degToRad(3),rt,$);let Et=su(0,Mt,$);_.position.z=-3.4-Et;let Qt=su(.35,$t,$);M.rotation.x=-d.rotation.x,E.scale.y=Qt,E.position.y=-Qt/2,v.position.y=-Qt-.08,P.position.y=-Qt-.2,C.position.set(0,1.1+Math.sin(d.rotation.x)*.6,-.55),C.rotation.x=-.6+d.rotation.x*.7}let ct=new I;return{group:s,pose:V,aim:nt,sling:P,setBase(q){b=q,s.position.x=q},setCargo(q){a.forEach((at,Y)=>at.visible=Y<q)},cargoVis(q){a.forEach((at,Y)=>at.visible=q(Y))},bedSlot(q,at){return(at||ct).set(0,1.3,e0[q]).applyMatrix4((s.updateMatrixWorld(!0),r.matrixWorld))},hookPoint(q){return P.updateWorldMatrix(!0,!1),(q||ct).setFromMatrixPosition(P.matrixWorld)},boomPoints(){s.updateMatrixWorld(!0);let q=[];for(let at=0;at<=12;at++){let Y=at/12,N=3.4+x+(-3.4-_.position.z);q.push(new I(0,0,-N*Y).applyMatrix4(d.matrixWorld))}return q}}}function Gl(i,t,e){let n=new qe,s=new Le(new He(1.2,.14,1),i);s.position.y=.07,s.castShadow=s.receiveShadow=!0;let r=new qe;r.position.y=.14,n.add(s,r);let o=new Le(new He(1.15,.95,.95),t);o.position.y=.475,o.castShadow=o.receiveShadow=!0;let a=new Le(new He(1.2,1,1),e);return a.position.y=.5,r.add(o,a),n.userData.stack=r,n.userData.film=a,n}var _s=(i,t,e)=>i+(t-i)*e,ru=(i,t,e)=>{let n=t-i;for(;n>Math.PI;)n-=2*Math.PI;for(;n<-Math.PI;)n+=2*Math.PI;return i+n*e},ou=i=>i<0?0:i>1?1:i,wn=i=>(i=ou(i),i*i*(3-2*i)),an=(i,t,e)=>ou((i-t)/(e-t)),fn=i=>new Bt(i),my=new I(0,-1,0);function i0(){let i=new qe;i.name="life";let t=new _a(.5,1,4,10),e=new os(.5,14,10),n=new In(.5,.43,1,10,1),s=160,r=new qt({color:16777215,roughness:.82}),o=new Ni(t,r,s),a=new Ni(e,r,s),c=new Ni(n,r,s);[o,a,c].forEach(y=>{y.instanceMatrix.setUsage(Fl),y.frustumCulled=!1,y.castShadow=!0,y.receiveShadow=!0,y.count=0}),i.add(o,a,c);let l={cap:[],sph:[],cyl:[]},h=new $e,m=new $e,d=new Ri,u=new $e().makeScale(0,0,0),_=null;function S(y,A,D,Z,it,_t){let St={node:A,off:new I(...D),scl:new I(...Z),rot:_t?new ss(..._t):null,color:fn(it),idx:l[y].length,kind:y,owner:_};return l[y].push(St),St}let x=(y,A,D,Z)=>{let it=new si;return it.position.set(A||0,D||0,Z||0),y.add(it),it};function p(y,A,D,Z){let it=new si;it.name=y,i.add(it),_=it;let _t=!!D.kid,St=!!D.female,wt=A*D.leg,pt=A*D.head,It=A*D.neck,we=A-wt-It-1.02*pt,Re=A*(_t?.2:St?.185:.205),on=A*(_t?.13:.12),Xe=x(it,0,wt,0),Ln=x(Xe,0,0,0);S("sph",Xe,[0,.012*A,0],[Re*.94,.13*A,on*1.04],Z.bottom),S("cap",Ln,[0,(we+.03*A)/2,0],[Re,(we-.03*A)/2,on],Z.top),S("cap",Ln,[0,we+It*.4,0],[.062*A,(It+.05*A)/2,.062*A],Z.skin);let Tn=x(Ln,0,we+It+pt/2,0);Tn.rotation.order="YXZ",S("sph",Tn,[0,0,0],[pt*.95,pt*1.04,pt],Z.skin),Z.hat?S("sph",Tn,[0,pt*.18,-pt*.02],[pt*1.08,pt*.78,pt*1.08],Z.hat):(S("sph",Tn,[0,pt*.14,-pt*.07],[pt*1.02,pt*.82,pt*1.07],Z.hair),St&&S("cap",Tn,[0,-pt*.25,-pt*.34],[pt*.8,pt*.38,pt*.4],Z.hair)),S("sph",Tn,[0,-pt*.06,pt*.48],[pt*.13,pt*.16,pt*.14],Z.skin);for(let ts of[-1,1])S("sph",Tn,[ts*pt*.17,pt*.06,pt*.43],[pt*.1,pt*.1,pt*.06],"#2A2220");let ke=D.arm||1,Te=.19*A*ke,bn=.155*A*ke,pn=.045*A*ke,Vn=A*(_t?.064:.058),nn=Vn*.84,Qn=[],Si=[];for(let ts of[-1,1]){let Ji=x(Ln,ts*(Re*.42+Vn*.3),we*.87,0);S("sph",Ji,[0,0,0],[Vn*1.15,Vn*1.15,Vn*1.15],Z.top),S("cyl",Ji,[0,-Te/2,0],[Vn,Te,Vn],Z.top);let Ls=x(Ji,0,-Te,0);S("sph",Ls,[0,0,0],[nn*1.12,nn*1.12,nn*1.12],Z.top),S("cyl",Ls,[0,-bn/2,0],[nn,bn,nn],Z.sleeve||Z.top),S("sph",Ls,[0,-(bn+pn),0],[.032*A*ke,.095*A*ke,.052*A*ke],Z.skin),Qn.push(Ji),Si.push(Ls)}let Ei=wt*.5,jt=.04*A,hn=wt-Ei-jt,Pe=A*(_t?.1:.09),Ai=Pe*.74,Es=[],Xi=[],br=[];for(let ts of[-1,1]){let Ji=x(Xe,ts*A*.053,0,0);S("cyl",Ji,[0,-Ei/2,0],[Pe,Ei,Pe],Z.bottom);let Ls=x(Ji,0,-Ei,0);S("sph",Ls,[0,0,0],[Ai*1.12,Ai*1.12,Ai*1.12],Z.bottom),S("cyl",Ls,[0,-hn/2,0],[Ai,hn,Ai],Z.bottom);let jl=x(Ls,0,-hn,0),cs=.055*A;S("sph",jl,[0,-jt+cs/2,.035*A],[.062*A,cs,.16*A],Z.shoe),Es.push(Ji),Xi.push(Ls),br.push(jl)}return{root:it,hips:Xe,torso:Ln,head:Tn,sh:Qn,el:Si,hip:Es,knee:Xi,ank:br,H:A,legL:wt,torsoL:we,neckL:It,headD:pt,tw:Re,td:on,U:Te,F:bn,G:bn+pn,T:Ei,Sn:hn,ankleH:jt,kid:_t,name:y,homeY:wt}}function M(){let y=new si;y.name="dog",i.add(y),_=y;let A=x(y,0,.36,0),D="#C9974F",Z="#8E6532",it=[];S("cap",A,[0,0,0],[.25,.3,.23],D,[Math.PI/2,0,0]),S("cap",A,[0,.07,.25],[.15,.12,.13],D,[.9,0,0]);let _t=x(A,0,.16,.36);S("sph",_t,[0,0,0],[.2,.19,.21],D),S("cap",_t,[0,-.01,.11],[.1,.07,.09],D,[Math.PI/2,0,0]),S("sph",_t,[0,.005,.2],[.045,.04,.04],"#1E1A17");for(let It of[-1,1])S("sph",_t,[It*.09,-.02,-.01],[.05,.13,.08],Z,[0,0,It*.2]),it.push(S("sph",_t,[It*.05,.04,.08],[.025,.025,.02],"#1E1A17"));let St=x(_t,0,-.045,.04);S("cap",St,[0,0,.07],[.08,.06,.05],D,[Math.PI/2,0,0]);let wt=[];for(let[It,we]of[[-.08,.22],[.08,.22],[-.08,-.2],[.08,-.2]]){let Re=x(A,It,-.02,we);S("cap",Re,[0,-.17,0],[.075,.17,.075],D),S("sph",Re,[0,-.325,.02],[.08,.05,.1],D),wt.push(Re)}let pt=x(A,0,.06,-.33);return S("cap",pt,[0,.12,-.04],[.06,.13,.06],D,[-.6,0,0]),{root:y,body:A,head:_t,jaw:St,legs:wt,tail:pt,eyes:it}}let E={dad:p("dad",1.75,{leg:.48,head:.145,neck:.035},{top:"#3D5873",bottom:"#2E3137",skin:"#E2B896",hair:"#4A3528",shoe:"#2A2420"}),mom:p("mom",1.65,{leg:.48,head:.145,neck:.035,female:!0},{top:"#C66B4B",bottom:"#3A3F47",skin:"#EAC4A2",hair:"#6B4430",shoe:"#2A2420"}),kid1:p("kid1",1.3,{leg:.46,head:.17,neck:.03,kid:!0},{top:"#FFC014",bottom:"#33506B",skin:"#EBC6A5",hair:"#7A5636",shoe:"#C23C2A"}),kid2:p("kid2",1,{leg:.42,head:.2,neck:.03,kid:!0,female:!0,arm:.97},{top:"#3E8C86",bottom:"#5B4E7A",skin:"#EBC6A5",hair:"#9A6B3F",shoe:"#F2EEE6"})},v=M(),P=[E.dad,E.mom,E.kid1,E.kid2];for(let y of["cap","sph","cyl"]){let A={cap:o,sph:a,cyl:c}[y];A.count=l[y].length,l[y].forEach(D=>A.setColorAt(D.idx,D.color))}let C=[];P.forEach((y,A)=>{let D=l.sph.find(Z=>Z.node===y.head&&Z.off.y>.1*y.headD);D&&C.push({p:D,base:D.color.clone(),hat:fn(["#B7392C","#E9E1D2","#2E6E8E","#D94E7A"][A])})});let g={wood:new qt({color:fn("#9B7350"),roughness:.8}),cushion:new qt({color:fn("#D8D2C6"),roughness:.95}),plaid1:new qt({color:fn("#B6463A"),roughness:.95}),plaid2:new qt({color:fn("#D9C39A"),roughness:.95}),mug:new qt({color:fn("#F2EEE6"),roughness:.5}),snow:new qt({color:fn("#F4F6F8"),roughness:.9}),carrot:new qt({color:fn("#E2772C"),roughness:.7}),coal:new qt({color:fn("#222222"),roughness:.8}),stick:new qt({color:fn("#5A4232"),roughness:.9}),soil:new qt({color:fn("#4E3B2C"),roughness:1}),pot:new qt({color:fn("#B8653F"),roughness:.85}),green:new qt({color:fn("#5E8F3E"),roughness:.9}),can:new qt({color:fn("#3E8C86"),roughness:.5,metalness:.3}),kite:new qt({color:fn("#E8473A"),roughness:.6,side:zi}),kite2:new qt({color:fn("#FFC014"),roughness:.6,side:zi}),ribbon:new qt({color:fn("#3E8CC9"),roughness:.6,side:zi}),frame:new qt({color:fn("#2B2D31"),roughness:.5,metalness:.4}),steel:new qt({color:fn("#B9BDC2"),roughness:.35,metalness:.8}),lounger:new qt({color:fn("#EDE6D8"),roughness:.9}),book:new qt({color:fn("#2E6E8E"),roughness:.8}),page:new qt({color:fn("#F7F3EA"),roughness:.9,side:zi}),grill:new qt({color:fn("#1F2124"),roughness:.45,metalness:.5}),coals:new qt({color:fn("#3A1A10"),emissive:fn("#FF6A2A"),emissiveIntensity:.8}),sausage:new qt({color:fn("#9E4A2C"),roughness:.55}),frisbee:new qt({color:fn("#FF5A3C"),roughness:.5}),glass:new qt({color:fn("#1B1D20"),roughness:.1,metalness:.6}),drink:new qt({color:fn("#F2C25B"),roughness:.2,transparent:!0,opacity:.85})},b=(y,A,D,Z,it,_t)=>{let St=new Le(y,A);return St.position.set(Z||0,it||0,_t||0),St.castShadow=St.receiveShadow=!0,(D||i).add(St),St},O=new He(1,1,1),L={winter:new qe,spring:new qe,summer:new qe};Object.values(L).forEach(y=>{y.visible=!1,i.add(y)});let k=L.winter,V=new qe;k.add(V);let tt=.44;b(new He(1.9,.2,.8),g.wood,V,0,.2,0),b(new He(1.7,.14,.66),g.cushion,V,0,.37,.05),b(new He(1.9,.62,.14),g.wood,V,0,.51,-.33),b(new He(1.7,.36,.12),g.cushion,V,0,.62,-.21).rotation.x=-.12;for(let y of[-1,1])b(new He(.12,.5,.8),g.wood,V,y*.9,.35,0),b(new He(.08,.1,.08),g.wood,V,y*.85,.05,.3);let z=12,nt=9,ct=[0,1].map(y=>{let A=new Un;A.setAttribute("position",new Ye(new Float32Array(z*nt*3),3));let D=[];for(let it=0;it<z-1;it++)for(let _t=0;_t<nt-1;_t++){let St=it*nt+_t;D.push(St,St+nt,St+1,St+1,St+nt,St+nt+1)}A.setIndex(D);let Z=new Le(A,new qt({color:fn(y?"#D9C39A":"#B6463A"),roughness:.95,side:zi}));return Z.castShadow=Z.receiveShadow=!0,Z.frustumCulled=!1,k.add(Z),Z}),q=[new I,new I,new I,new I];function at(y,A,D,Z,it){let _t=y.geometry.attributes.position.array,St=A[0].distanceTo(A[1]),wt=A[1].distanceTo(A[2]),pt=St+wt;for(let It=0;It<z;It++){let we=It/(z-1)*pt,Re=we<St?q[3].lerpVectors(A[0],A[1],we/St):q[3].lerpVectors(A[1],A[2],(we-St)/wt);for(let on=0;on<nt;on++){let Xe=on/(nt-1)*2-1,Ln=Math.max(0,Math.abs(Xe)-.45)/.55,Tn=(It*nt+on)*3;_t[Tn]=Re.x+D.x*Xe*Z*.5*(1-Ln*.25),_t[Tn+1]=Re.y-Ln*Ln*it+Math.cos(Xe*3.1)*.012,_t[Tn+2]=Re.z+D.z*Xe*Z*.5*(1-Ln*.25)}}y.geometry.attributes.position.needsUpdate=!0,y.geometry.computeVertexNormals()}let Y=[0,1].map(()=>{let y=new qe;return k.add(y),b(new In(.042,.038,.1,12),g.mug,y),b(new In(.036,.036,.005,12),g.coal,y,0,.046,0),y}),N=new qe;k.add(N),[[.42,.42],[.31,1.06],[.22,1.52]].forEach(([y,A])=>b(new os(y,18,12),g.snow,N,0,A,0)),b(new To(.045,.2,8),g.carrot,N,0,1.52,.29).rotation.x=Math.PI/2;for(let y of[-1,1])b(new os(.028,6,5),g.coal,N,y*.08,1.6,.19);for(let y of[-1,1]){let A=b(new In(.015,.02,.6,5),g.stick,N,y*.48,1.2,0);A.rotation.z=y*1}b(new In(.24,.26,.07,14),g.plaid1,N,0,1.33,0);let rt=b(new os(.065,10,8),g.snow,k),Mt=[0,1,2].map(()=>b(new os(.09,10,7),g.snow,k)),$t=L.spring,$=new qe;$t.add($),b(new He(2.2,.16,.6),g.soil,$,0,.08,0),b(new He(2.3,.18,.08),g.wood,$,0,.09,.34),b(new He(2.3,.18,.08),g.wood,$,0,.09,-.34);for(let y of[-1,1])b(new He(.08,.18,.6),g.wood,$,y*1.11,.09,0);let Et=["#F2C14E","#E85D75","#FFFFFF","#B57BD6","#F28C38"],Qt=new Ni(new os(.045,8,6),new qt({color:16777215,roughness:.7}),30),de=new Ni(new In(.008,.01,.16,4),g.green,30);{let y=new si;for(let A=0;A<30;A++){let D=-1+A%6*.17+A*37%7*.01,Z=-.2+Math.floor(A/6)*.1;y.position.set(D,.24,Z),y.scale.setScalar(.8+A*13%5*.1),y.updateMatrix(),Qt.setMatrixAt(A,y.matrix),Qt.setColorAt(A,fn(Et[A%Et.length])),y.position.set(D,.16,Z),y.scale.setScalar(1),y.updateMatrix(),de.setMatrixAt(A,y.matrix)}$.add(Qt,de)}let bt=new In(.075,.055,.12,10),ve=[];for(let y=0;y<3;y++){let A=b(bt,g.pot,$t);b(new os(.07,8,6),g.green,A,0,.09,0),ve.push(A)}let Ue=new qe;$t.add(Ue),b(new os(.06,8,6),g.green,Ue,0,.07,0),b(new os(.035,8,6),new qt({color:fn("#E85D75"),roughness:.7}),Ue,.02,.13,.01),b(new In(.05,.04,.05,8),g.soil,Ue,0,.02,0);let ce=new qe;$t.add(ce),b(new In(.1,.11,.22,12),g.can,ce,0,.11,0),b(new In(.012,.018,.3,6),g.can,ce,.17,.2,0).rotation.z=-.9;{let y=b(new He(.02,.03,.16),g.can,ce,0,.25,0);y.rotation.z=0}let We=new qe;$t.add(We),b(new In(.016,.018,.11,8),g.wood,We,0,0,0),b(new He(.065,.12,.012),g.steel,We,0,-.115,0);let en=new qe;$t.add(en);{let y=new Un;y.setAttribute("position",new Ye([0,.5,0,-.38,0,0,0,-.75,0,0,.5,0,0,-.75,0,.38,0,0],3)),y.computeVertexNormals(),en.add(new Le(y,g.kite));let A=new Un;A.setAttribute("position",new Ye([0,.5,.01,.38,0,.01,0,0,.01,0,0,.01,-.38,0,.01,0,-.75,.01],3)),A.computeVertexNormals(),en.add(new Le(A,g.kite2))}let rn=[];for(let y=0;y<2;y++){let A=new Yi(.07,1.8,1,10);A.translate(0,-.9,0);let D=new Le(A,y?g.kite2:g.ribbon);$t.add(D),rn.push(D),A.userData.base=A.attributes.position.array.slice()}let me=14,En=new al(new Un().setAttribute("position",new Ye(new Float32Array(me*3),3)),new xa({color:16119285,transparent:!0,opacity:.85}));En.frustumCulled=!1,$t.add(En);let Dn=L.summer,dn=new qe;Dn.add(dn);let Kn=.4,Xn=.86;b(new He(.62,.07,1.2),g.lounger,dn,0,Kn-.035,.35);{let A=b(new He(.62,.07,.85),g.lounger,dn);A.rotation.x=Xn,A.position.set(0,Kn-.035+Math.sin(Xn)*.85/2,-.25-Math.cos(Xn)*.85/2)}for(let[y,A,D]of[[-.27,.9,Kn-.07],[.27,.9,Kn-.07],[-.27,-.2,Kn-.07],[.27,-.2,Kn-.07]])b(new He(.05,D,.05),g.frame,dn,y,D/2,A);for(let y of[-.27,.27]){let A=b(new He(.04,.04,.66),g.frame,dn,y,.3,-.52);A.rotation.x=-.55}let ti=new qe;Dn.add(ti),b(new In(.24,.24,.04,16),g.wood,ti,0,.5,0),b(new In(.03,.04,.5,8),g.frame,ti,0,.25,0),b(new In(.04,.035,.14,10),g.drink,ti,.06,.59,0);let ei=new qe;Dn.add(ei);for(let y of[-1,1])b(new In(.024,.024,.008,12),g.glass,ei,y*.034,0,0).rotation.x=Math.PI/2;b(new He(.03,.006,.006),g.glass,ei,0,.004,0);let zt=new qe;Dn.add(zt);let X=.15,Jn=.22,ln=.22;for(let y of[-1,1]){let A=new qe;zt.add(A),A.rotation.y=-y*ln,b(new He(X,Jn,.006),g.book,A,y*X/2,0,-.012),b(new He(X-.008,Jn-.01,.016),g.page,A,y*(X/2-.004),0,0)}let xn=new qe;zt.add(xn),b(new Yi(X-.01,Jn-.012),g.page,xn,(X-.01)/2,0,0);let At=new qe;Dn.add(At),b(new He(.75,.28,.45),g.grill,At,0,.82,0),b(new He(.7,.03,.4),g.coals,At,0,.95,0);{let y=b(new He(.75,.42,.04),g.grill,At,0,1.12,.3);y.rotation.x=.55}for(let[y,A]of[[-.32,.18],[.32,.18],[-.32,-.18],[.32,-.18]])b(new He(.04,.7,.04),g.grill,At,y,.35,A);b(new He(.75,.02,.4),g.grill,At,0,.3,0);let Fn=[0,1,2,3].map(y=>{let A=b(new _a(.018,.11,3,6),g.sausage,Dn);return A.userData.i=y,A}),Me=new qe;Dn.add(Me);for(let y of[-1,1]){let A=b(new He(.012,.006,.34),g.steel,Me,y*.012,0,.17);A.rotation.y=-y*.035}let oe=b(new In(.12,.11,.028,18),g.frisbee,Dn),T=new qe;T.name="car",i.add(T);let w=new qt({color:fn("#4B545C"),roughness:.38,metalness:.05}),F=new qt({color:fn("#26323B"),roughness:.12,metalness:.5,side:zi}),K=new qt({color:fn("#2A2C2F"),roughness:.8}),ft=new qt({color:fn("#FFFFFF"),emissive:fn("#FFF6E0"),emissiveIntensity:.7}),ut=new qt({color:fn("#C4231B"),emissive:fn("#E0281E"),emissiveIntensity:.35,roughness:.4}),dt=new qt({color:fn("#B9BEC2"),roughness:.35,metalness:.4}),et=(y,A)=>{let D=[],Z=[],it=0;y.forEach(St=>{let wt=A(St),pt=wt.concat(wt.slice(1,-1).reverse().map(([It,we])=>[-It,we]));it=pt.length,pt.forEach(([It,we])=>D.push(It,we,St[0]))});for(let St=0;St<y.length-1;St++)for(let wt=0;wt<it;wt++){let pt=St*it+wt,It=St*it+(wt+1)%it;Z.push(pt,It,pt+it,It,It+it,pt+it)}for(let St of[0,y.length-1])for(let wt=1;wt<it-1;wt++)St?Z.push(St*it,St*it+wt,St*it+wt+1):Z.push(0,wt+1,wt);let _t=new Un;return _t.setAttribute("position",new Ye(D,3)),_t.setIndex(Z),$p(_t,.62)},ht=(y,A,D,Z,it,_t,St)=>{let wt=new He(y,A,D).toNonIndexed();return wt.deleteAttribute("uv"),St&&wt.rotateY(St),wt.translate(Z,it,_t)},Nt=(y,A,D,Z,it,_t)=>{let St=new In(y,y,A,_t||24).toNonIndexed();return St.deleteAttribute("uv"),St.rotateZ(Math.PI/2).translate(D,Z,it)},B=y=>[y(-1),y(1)],mt=(y,A,D,Z)=>{let it=new Un;return it.setAttribute("position",new Ye([...y,...A,...D,...y,...D,...Z],3)),it.computeVertexNormals(),it},lt=y=>.86-.16*(y-.95),Zt=y=>1.12-(y-.97)*.86,Ut=y=>-2.2+(y-.97)*.2,Wt=et([[-2.3,.85,.42,.99],[-2.23,.91,.36,1.04],[-1.2,.93,.32,1.05],[1.1,.93,.32,1.05],[2.02,.91,.34,.99],[2.2,.88,.36,.95],[2.29,.81,.42,.87]],([,y,A,D])=>[[0,A],[y-.09,A],[y-.025,A+.05],[y,A+.14],[y,D-.13],[y-.025,D-.05],[y-.09,D],[0,D+.015]]),he=et([[-2.2,.98],[Ut(1.62),1.62],[-1.93,1.71],[-1,1.75],[-.1,1.75],[.3,1.71],[Zt(1.62),1.62],[1.11,.98]].map(([y,A])=>[y,A]),([,y])=>{let A=Math.max(.96,y-.07),D=lt(A);return[[0,.94],[.86,.94],[D,A],[D-.025,y-.02],[D-.09,y],[0,y+.02]]});b(ks([Wt,he,...B(y=>ht(.17,.14,.1,y*1,1.12,.78))]),w,T);let je=1.09,Rt=1.57,be=(y,A,D,Z)=>B(it=>{let _t=it*(lt(je)+.012),St=it*(lt(Rt)+.012);return mt([_t,je,y],[_t,je,A],[St,Rt,Z],[St,Rt,D])}),Qe=(y,A,D,Z)=>mt([-(lt(A)-.07),A,y(A)+Z],[lt(A)-.07,A,y(A)+Z],[lt(D)-.08,D,y(D)+Z],[-(lt(D)-.08),D,y(D)+Z]);b(ks([...be(-.17,.86,-.17,.44),...be(-1.13,-.27,-1.13,-.27),...be(-2.02,-1.24,-1.93,-1.24),Qe(Zt,1.07,1.6,.02),Qe(Ut,1.12,1.56,-.015)]),F,T);let kt=.82,Ze=1.38,di=.38;b(ks([...[-1,1].flatMap(y=>[-Ze,Ze].map(A=>Nt(.44,.25,y*.822,.4,A,28))),...B(y=>ht(.06,.16,1.9,y*.915,.4,0)),ht(1.66,.2,.1,0,.45,2.25),ht(1.7,.2,.1,0,.45,-2.27),ht(.94,.17,.04,0,.74,2.285),...B(y=>ht(.05,.05,1.75,y*.645,1.785,-.82)),...B(y=>ht(.015,.5,.014,y*.928,.74,.8)),...B(y=>ht(.015,.5,.014,y*.928,.74,-.22)),...B(y=>ht(.03,.03,.16,y*.932,.93,-.06)),...B(y=>ht(.03,.03,.16,y*.932,.93,-1))]),K,T),b(ks([...B(y=>ht(.24,.17,.05,y*.62,.74,2.275)),ht(.5,.11,.02,0,.71,-2.305),ht(.5,.11,.02,0,.47,2.31)]),ft,T),b(ks(B(y=>ht(.13,.3,.06,y*.76,.8,-2.275))),ut,T);let Zn=[],fr=Nt(di,.26,0,0,0,28),ir=Nt(.25,.275,0,0,0,20),kr=ks([0,1,2,3,4].map(y=>ht(.284,.12,.085,0,.155,0).rotateX(y*Math.PI*.4)));for(let[y,A]of[[-kt,Ze],[kt,Ze],[-kt,-Ze],[kt,-Ze]]){let D=new qe;D.position.set(y,di,A),T.add(D),Zn.push(D),b(fr,K,D),b(ir,dt,D),b(kr,K,D)}T.visible=!1;let po=(()=>{let y=document.createElement("canvas");y.width=y.height=64;let A=y.getContext("2d"),D=A.createRadialGradient(32,32,0,32,32,32);return D.addColorStop(0,"rgba(0,0,0,0.55)"),D.addColorStop(.5,"rgba(0,0,0,0.3)"),D.addColorStop(1,"rgba(0,0,0,0)"),A.fillStyle=D,A.fillRect(0,0,64,64),new Nr(y)})(),Fi=new Ni(new Yi(1,1).rotateX(-Math.PI/2),new rs({map:po,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),6);Fi.frustumCulled=!1,Fi.renderOrder=1,i.add(Fi);let Wi=new $e,bs=new I,Gs=new Ri;function mo(){P.map(A=>[A.root,A.hips,A.H*.34,A.H*.3]).concat([[v.root,v.body,.55,.75]]).forEach(([A,D,Z,it],_t)=>{if(A.userData.hidden){Fi.setMatrixAt(_t,u);return}D.getWorldPosition(bs);let St=Math.max(0,bs.y-A.position.y-.6),wt=1/(1+St*1.5);Gs.setFromEuler(new ss(0,A.rotation.y,0)),Wi.compose(new I(bs.x,A.position.y+.012,bs.z),Gs,new I(Z*wt,1,it*wt)),Fi.setMatrixAt(_t,Wi)}),T.visible?(Wi.compose(new I(T.position.x,T.position.y+.012,T.position.z),Gs.setFromEuler(new ss(0,T.rotation.y,0)),new I(2.4,1,5.1)),Fi.setMatrixAt(5,Wi)):Fi.setMatrixAt(5,u),Fi.instanceMatrix.needsUpdate=!0,Fi.material.opacity=qr}let pr=(()=>{let y=document.createElement("canvas");y.width=y.height=32;let A=y.getContext("2d"),D=A.createRadialGradient(16,16,0,16,16,16);return D.addColorStop(0,"rgba(255,255,255,0.9)"),D.addColorStop(1,"rgba(255,255,255,0)"),A.fillStyle=D,A.fillRect(0,0,32,32),new Nr(y)})();function mr(y,A,D,Z){let it=new Un;it.setAttribute("position",new Ye(new Float32Array(y*3),3));let _t=new to(it,new Lr({size:A,map:pr,transparent:!0,opacity:Z,depthWrite:!1,color:fn(D)}));return _t.frustumCulled=!1,_t.userData.n=y,_t}let ji=mr(24,.1,"#FFFFFF",.5);k.add(ji);let ys=mr(28,.45,"#D9D6D0",.38);Dn.add(ys);let vi=null,$n={};function go(y){vi=y;let A=y.terr,D=A.z1-A.z0;y.roadZ=-(y.Dm/2+12)-3.4,y.famC=new I(y.Wm/2-2.5,0,y.Dm/2+2.2),y.carP=new I(y.Wm/2+3.3,0,-(y.Dm/2)-3.6),y.carF=new I(-y.Wm/2-2.6,0,-y.Dm/2-6),yr.clear(),Ts=null,V.position.set(A.x0+1.25,A.y,A.z0+.5),N.position.set(A.x0+.6,0,A.z1+2.6),Mt.forEach((Z,it)=>Z.position.set(N.position.x+.55+it*.16,.07,N.position.z-.35+it%2*.13)),$.position.set(A.x0+.9,0,A.z1+.6),ve.forEach((Z,it)=>Z.position.set($.position.x+1.55+it*.2,.06,$.position.z+.75+it%2*.12)),ce.position.set($.position.x-1.45,0,$.position.z+.75),ce.rotation.y=2.4,dn.position.set(A.x0+.9,A.y,A.z0+Math.min(.95,D/2-.2)),ti.position.set(dn.position.x+.75,A.y,dn.position.z+.1),At.position.set(A.x1-.6,A.y,A.z0+Math.min(1.75,D-.45)),Fn.forEach((Z,it)=>{Z.userData.home=new I(At.position.x-.18+it*.12,At.position.y+.985,At.position.z+.02),Z.rotation.set(Math.PI/2,0,0)}),$n.A=new I(A.x0-.6,0,A.z1+3),$n.B=new I(A.x1+2.2,0,A.z1+3.6),$n.dirAB=new I().subVectors($n.B,$n.A).normalize(),$n.Wt=new I().lerpVectors($n.A,$n.B,.5).add(new I(0,0,-.6)),$n.Dc=new I().lerpVectors($n.B,$n.A,.42).add(new I(0,0,.9)),$n.Ad=new I().copy($n.A).addScaledVector($n.dirAB,.86)}let Yl=new Ri,Oi=new ss;function Ua(y){y.root.rotation.set(0,y.root.rotation.y,0),y.hips.position.set(0,y.homeY,0),y.hips.rotation.set(0,0,0),y.torso.rotation.set(0,0,0),y.head.rotation.set(0,0,0),y.sh.forEach((A,D)=>A.rotation.set(.03,0,(D?1:-1)*.09)),y.el.forEach(A=>A.rotation.set(-.16,0,0)),y.hip.forEach(A=>A.rotation.set(0,0,0)),y.knee.forEach(A=>A.rotation.set(0,0,0)),y.ank.forEach(A=>A.rotation.set(0,0,0))}function _i(y,A,D,Z,it){y.root.position.set(A,it||0,D),y.root.rotation.set(0,Z,0)}let f=(y,A,D,Z)=>Math.atan2(D-y,Z-A),U=new $e,J=new $e,Q=new Ri,j=new I,Gt=new I,te=new I,Xt=new I,Ot=new I,ie=new I,Fe=new I,cn=new I;function ye(y,A,D,Z,it,_t,St){y.parent.updateWorldMatrix(!0,!1),U.copy(y.parent.matrixWorld).invert(),j.copy(it).applyMatrix4(U);let wt=y.position;Gt.subVectors(j,wt);let pt=Gt.length();pt<1e-6?Gt.set(0,-1,0):Gt.divideScalar(pt),pt=Math.min(Math.max(pt,Math.abs(D-Z)+.001),(D+Z)*.999);let It=(D*D-Z*Z+pt*pt)/(2*pt),we=Math.sqrt(Math.max(0,D*D-It*It));te.copy(_t).transformDirection(U),te.addScaledVector(Gt,-te.dot(Gt)),te.lengthSq()<1e-8&&te.set(0,0,St?1:-1),te.normalize(),Xt.copy(wt).addScaledVector(Gt,It).addScaledVector(te,we),j.copy(wt).addScaledVector(Gt,pt),Ot.subVectors(wt,Xt).normalize(),cn.subVectors(j,Xt),ie.copy(cn).addScaledVector(Ot,-cn.dot(Ot)),ie.lengthSq()<1e-8&&ie.copy(te).negate(),ie.normalize(),St&&ie.negate(),Fe.crossVectors(Ot,ie),J.makeBasis(Fe,Ot,ie),y.quaternion.setFromRotationMatrix(J),Q.copy(y.quaternion).invert(),cn.normalize().applyQuaternion(Q),A.quaternion.setFromUnitVectors(my,cn)}let se=(y,A,D,Z,it)=>it.set(A,D,Z).applyAxisAngle(Fe.set(0,1,0),y.root.rotation.y),Oe=(y,A,D,Z,it)=>(y.torso.updateWorldMatrix(!0,!1),it.set(A,D,Z).applyMatrix4(y.torso.matrixWorld)),Mn=(y,A,D,Z,it)=>it.set(A,D,Z).applyAxisAngle(Fe.set(0,1,0),y.root.rotation.y).add(y.root.position),De=new I,fi=new I;function Pt(y,A,D,Z){let it=A?1:-1;ye(y.sh[A],y.el[A],y.U,y.G,D,Z||se(y,it*.55,-.45,-.7,De),!1)}function ni(y,A,D,Z){ye(y.hip[A],y.knee[A],y.T,y.Sn,D,Z||se(y,0,.15,1,fi),!0)}let Sn=new Ri,Ms=new Ri,wi=new ss;function oi(y,A,D){y.knee[A].getWorldQuaternion(Sn),Sn.invert(),Ms.setFromEuler(wi.set(D||0,y.root.rotation.y,0,"YXZ")),y.ank[A].quaternion.copy(Sn).multiply(Ms)}let Qi=new I;function Bi(y,A,D,Z,it){y.hips.position.set(0,y.homeY+(A||0),D||0);for(let _t=0;_t<2;_t++)Mn(y,(_t?1:-1)*(y.H*.053+(Z||0)),(it||0)+y.ankleH,0,Qi),Qi.y=y.root.position.y+y.ankleH,ni(y,_t,Qi),oi(y,_t,0)}function un(y,A,D){return y.el[A].updateWorldMatrix(!0,!1),D.set(0,-y.G,0).applyMatrix4(y.el[A].matrixWorld)}let kn=new I;function ai(y,A,D){y.torso.updateWorldMatrix(!0,!1),kn.copy(A),y.torso.worldToLocal(kn),kn.sub(y.head.position);let Z=Math.max(-1.1,Math.min(1.1,Math.atan2(kn.x,kn.z))),it=Math.max(-.6,Math.min(.75,-Math.atan2(kn.y,Math.hypot(kn.x,kn.z)))),_t=D==null?1:D;y.head.rotation.set(it*_t,Z*_t,0)}function Gn(y,A,D,Z){let it=(Z?.62:.42)*D;for(let St=0;St<2;St++){let wt=A+(St?Math.PI:0);y.hip[St].rotation.set(-Math.sin(wt)*it,0,0),y.knee[St].rotation.set((.12+(Z?1.25:.75)*Math.max(0,Math.cos(wt)))*D,0,0),y.ank[St].rotation.set(-.15*Math.max(0,-Math.sin(wt))*D,0,0),y.sh[St].rotation.set(Math.sin(wt)*it*.9,0,(St?1:-1)*.1),y.el[St].rotation.set(-(Z?.95:.3)*D-.1-(Z?.25*Math.max(0,Math.sin(wt)):0),0,0)}let _t=Math.cos(A*2);y.hips.position.y=y.homeY-y.legL*(Z?.015:.008)*D+(_t*.5+.5)*y.H*(Z?.03:.012)*D,y.torso.rotation.x=(Z?.16:.04)*D,y.torso.rotation.y=Math.sin(A)*.08*D}function pi(y,A,D){y.torso.rotation.z=Math.sin(A*.9+D)*.015,y.head.rotation.y=Math.sin(A*.5+D*2)*.25,y.sh[0].rotation.z=-.09-Math.sin(A*1.1+D)*.015,y.sh[1].rotation.z=.09+Math.sin(A*1.1+D)*.015}function ws(y,A,D,Z){y.hips.position.set(0,A+y.H*.055,0);for(let it=0;it<2;it++)Mn(y,(it?1:-1)*(y.H*.053+(Z||.03)),y.ankleH,D,Qi),ni(y,it,Qi,se(y,0,.6,1,fi)),oi(y,it,0)}let Bo=()=>{v.root.rotation.set(0,v.root.rotation.y,0),v.body.position.set(0,.36,0),v.body.rotation.set(0,0,0),v.head.rotation.set(0,0,0),v.jaw.rotation.set(0,0,0),v.legs.forEach(y=>{y.rotation.set(0,0,0),y.scale.set(1,1,1)}),v.tail.rotation.set(0,0,0),v.body.scale.set(1,1,1),v.head.position.set(0,.16,.36),v.eyes.forEach(y=>y.scl.y=.025)};function gr(y,A){let D=.75*A;v.legs[0].rotation.x=Math.sin(y)*D,v.legs[1].rotation.x=Math.sin(y+.4)*D,v.legs[2].rotation.x=-Math.sin(y)*D,v.legs[3].rotation.x=-Math.sin(y+.4)*D,v.body.rotation.x=Math.sin(y)*.08*A,v.body.position.y=.36+Math.abs(Math.sin(y))*.03*A;let Z=[Math.cos(y),Math.cos(y+.4),-Math.cos(y),-Math.cos(y+.4)];v.legs.forEach((it,_t)=>it.scale.set(1,1-.32*A*Math.max(0,-Z[_t]),1)),v.tail.rotation.x=.5+Math.sin(y*2)*.3}function Vs(){v.body.rotation.x=-.6,v.body.position.y=.3,v.body.position.z=.05,v.legs[0].rotation.x=.6,v.legs[1].rotation.x=.6,v.legs[2].rotation.x=-1,v.legs[3].rotation.x=-1,v.head.rotation.x=.5}function On(y){let A=(y%9+9)%9,D=wn(an(A,5,5.8)),Z=wn(an(A,7,7.8)),it=Math.PI*(D+Z),_t=Math.sin(it*.5)**2;v.body.rotation.z=it,v.body.position.y=.15+.08*_t;let St=A>5.8&&A<7?Math.sin((A-5.8)*9)*.35*Math.sin(Math.PI*an(A,5.8,7)):0,wt=[-1.45,-1.35,-1.4,-1.5];v.legs.forEach((It,we)=>{It.rotation.x=_s(wt[we],we<2?-.5:.6,_t)+(we%2?St:-St),It.rotation.z=we<2?0:(we===2?.3:-.3)*(1-_t)}),v.head.position.set(.02,0+.06*_t,.42),v.head.rotation.x=_s(.2,-.3,_t),v.head.rotation.z=.25;let pt=Math.max(0,Math.sin(Math.PI*an(A,2.5,2.8)))*.4;v.head.rotation.y=pt*.15,v.eyes.forEach(It=>It.scl.y=.004),v.body.scale.set(1+Math.sin(y*1.6)*.025,1+Math.sin(y*1.6)*.035,1),v.tail.rotation.x=-1.6+Math.sin(y*.7)*.06+Math.max(0,Math.sin(Math.PI*an(A,3.6,4)))*.5}function xo(y){v.body.rotation.x=-.5*y,v.legs[0].rotation.x=-1*y,v.legs[1].rotation.x=-1*y,v.legs[2].rotation.x=.8*y,v.legs[3].rotation.x=.8*y,v.head.rotation.x=-.25*y,v.tail.rotation.x=.2}let _n=4*.34*Math.sin(.75);function Gr(y){if(y<=0)return;let A=[.6,.6,-1,-1];v.body.rotation.x=_s(v.body.rotation.x,-.6,y),v.body.position.y=_s(v.body.position.y,.3,y),v.body.position.z=_s(v.body.position.z,.05,y),v.legs.forEach((D,Z)=>D.rotation.x=_s(D.rotation.x,A[Z],y)),v.head.rotation.x=_s(v.head.rotation.x,.5,y)}let xr=y=>(v.head.updateWorldMatrix(!0,!1),y.set(0,-.055,.2).applyMatrix4(v.head.matrixWorld)),jn=y=>y.set(Math.sin(v.root.rotation.y),0,Math.cos(v.root.rotation.y)),An=(y,A,D,Z)=>{v.root.position.set(y,A,D),v.root.rotation.set(0,Z,0)},xe=new I,Ne=new I,Bn=new I,li=new I,Ki=new I,Cn=new I,_r=new Ri,vr=new ss,Fa=new I(0,1,0);function pu(y,A,D,Z,it,_t){y.position.lerpVectors(A,D,.5),y.up.copy(_t||Fa),y.lookAt(D),y.scale.set(Z,it,A.distanceTo(D))}function Vr(y){let A=vi.terr,D=V.position.x,Z=V.position.z;[[E.dad,-.42,0],[E.mom,.43,1]].forEach(([jt,hn,Pe])=>{_i(jt,D+hn,Z-.04,Pe?-.1:.06,A.y),ws(jt,tt,.5,.02),jt.torso.rotation.x=-.14;let Ai=wn(Math.sin(y*.55+Pe*2.2)*3-2),Es=jt.torsoL+jt.neckL+jt.headD/2;Oe(jt,0,_s(jt.torsoL*.7,Es-jt.headD*.48,Ai),_s(jt.td/2+.13,jt.td/2+jt.headD*.42+.04,Ai),xe);let Xi=Y[Pe];Xi.position.copy(xe),jt.torso.getWorldQuaternion(_r),Xi.quaternion.copy(_r).multiply(Q.setFromEuler(vr.set(.14+Ai*.55,0,0))),Xi.updateMatrixWorld(),Pt(jt,0,Ne.set(-.068,-.005,-.008).applyMatrix4(Xi.matrixWorld),se(jt,-.3,-1,-.2,De)),Pt(jt,1,Bn.set(.068,-.005,-.008).applyMatrix4(Xi.matrixWorld),se(jt,.3,-1,-.2,De)),jt.head.rotation.set(-.02-Ai*.18,Math.sin(y*.3+Pe)*.25*(1-Ai)+(Pe?-.12:.12),0),jt.root.updateMatrixWorld(!0),xe.setFromMatrixPosition(jt.hip[0].matrixWorld).add(li.setFromMatrixPosition(jt.hip[1].matrixWorld)).multiplyScalar(.5),Ne.setFromMatrixPosition(jt.knee[0].matrixWorld).add(li.setFromMatrixPosition(jt.knee[1].matrixWorld)).multiplyScalar(.5),Bn.setFromMatrixPosition(jt.ank[0].matrixWorld).add(li.setFromMatrixPosition(jt.ank[1].matrixWorld)).multiplyScalar(.5);let br=se(jt,0,0,1,Ki),ts=jt.H*.09;xe.y+=ts*.62,xe.addScaledVector(br,.02),Ne.y+=ts*.62,Ne.addScaledVector(br,ts*.45),Bn.addScaledVector(br,ts*.62),Bn.y=A.y+.14;let Ji=se(jt,1,0,0,Cn);at(ct[Pe],[xe,Ne,Bn],Ji,jt.H*.3,.16)});let it=N.position,_t=E.kid2,St=.75,wt=it.x+Math.sin(St)*.68,pt=it.z+Math.cos(St)*.68;_i(_t,wt,pt,f(wt,pt,it.x,it.z)),Bi(_t,-.015,0,.03),_t.torso.rotation.x=.12;for(let jt=0;jt<2;jt++){let hn=Math.max(0,Math.sin(y*5+jt*Math.PI)),Pe=f(it.x,it.z,wt,pt)+(jt?.3:-.3),Ai=.6+(jt?.04:-.02),Es=Math.sqrt(.42*.42-(Ai-.42)*(Ai-.42))+.035+hn*.07;Pt(_t,jt,xe.set(it.x+Math.sin(Pe)*Es,Ai+hn*.02,it.z+Math.cos(Pe)*Es),se(_t,(jt?1:-1)*.5,-1,-.3,De))}ai(_t,xe.set(it.x,.8,it.z));let It=E.kid1,we=it.x+2.1,Re=it.z+.6,on=it.x+4.3,Xe=it.z+1.7,Ln=4,Tn=.36,ke=.66,Te=jt=>{_i(It,we,Re,f(we,Re,on,Xe));let hn=Math.sin(Math.PI*an(jt,.78,.98));Bi(It,-It.legL*.32*hn,-.12*hn,.03),It.torso.rotation.x=.85*hn;let Pe=wn(an(jt,0,.3))*(1-wn(an(jt,.3,.38))),Ai=wn(an(jt,.3,.38)),Es=wn(an(jt,.38,.6));It.torso.rotation.y=-.35*Pe+.3*Ai*(1-Es);let Xi=It.torsoL;hn>.01?(Mn(It,-.14,.09,.32,xe),Ne.copy(xe),Oe(It,-.16,It.torsoL*.35,.12,Bn),xe.lerpVectors(Bn,Ne,wn(hn*1.3))):(Oe(It,-.17,Xi*.38,.12,Ne),Oe(It,-.2,Xi*1.12,-.16,Bn),Oe(It,-.14,Xi*.95,.38,li),Oe(It,-.1,Xi*.45,.3,Ki),jt<.3?xe.lerpVectors(Ne,Bn,Pe):jt<.38?xe.lerpVectors(Bn,li,Ai):jt<.6?xe.lerpVectors(li,Ki,wn(an(jt,.38,.5))).lerp(Ne,wn(an(jt,.5,.6))):xe.copy(Ne)),Pt(It,0,xe,se(It,-.8,-.5,-.3,De)),Oe(It,.16,Xi*.42+.1*Pe,.14+.15*Pe,Cn),Pt(It,1,Cn,se(It,.8,-.5,-.3,De)),ai(It,Cn.set(on,.6,Xe),1-hn*.5)},bn=jt=>{let hn=Math.sin(Math.PI*an(jt,ke-.14,ke+.14));An(on,hn*.5,Xe,f(on,Xe,we,Re)),hn>0?xo(hn):(Vs(),v.tail.rotation.x=.6+Math.sin(y*7)*.35),v.jaw.rotation.x=.35*Math.sin(Math.PI*an(jt,ke-.08,ke+.06))},pn=(y/Ln%1+1)%1,Vn=y-pn*Ln;Te(Tn),un(It,0,xe);let nn=xe.clone();bn(ke),xr(Ne);let Qn=Ne.clone();if(Te(pn),bn(pn),rt.visible=!0,rt.scale.setScalar(1),pn>=.9||pn<Tn)un(It,0,rt.position),pn>=.9&&rt.scale.setScalar(wn(an(pn,.9,.95)));else if(pn<ke){let jt=an(pn,Tn,ke);rt.position.lerpVectors(nn,Qn,jt),rt.position.y+=Math.sin(jt*Math.PI)*.55}else pn<.8?(xr(rt.position),rt.scale.setScalar(1-wn(an(pn,.72,.8)))):rt.visible=!1;let Si=ji.geometry.attributes.position.array,Ei=ji.userData.n;for(let jt=0;jt<Ei;jt++){let hn=Y[jt%2].position,Pe=(y*.45+jt/Ei)%1;Si[jt*3]=hn.x+Math.sin(y*2+jt)*.04*Pe,Si[jt*3+1]=hn.y+.07+Pe*.38,Si[jt*3+2]=hn.z+Math.cos(y*1.7+jt)*.03*Pe}ji.geometry.attributes.position.needsUpdate=!0}function Oa(y){let A=vi.terr;An(A.x1-1,A.y,A.z0+1.45,1.9),On(y);let D=$.position,Z=D.z+.38,it=(nn,Qn)=>{let Si=Z+.1+nn.T*.35;_i(nn,Qn,Si+nn.T*.34,Math.PI);let Ei=nn.H*.035;nn.hips.position.set(0,Ei+nn.T*.92,0);for(let jt=0;jt<2;jt++)Mn(nn,(jt?1:-1)*nn.H*.06,0,-(nn.Sn*.97-nn.T*.36),xe),xe.y=Ei+.015,ni(nn,jt,xe,se(nn,0,-.35,1,fi)),oi(nn,jt,Math.PI*.92);nn.torso.rotation.x=.7},_t=E.dad,St=E.mom;it(_t,D.x+.42);let wt=y*.8%1,pt=Math.sin(wt*Math.PI*2);xe.set(D.x+.32+pt*.03,.2+Math.max(0,pt)*.07,D.z+.06-pt*.06),Ne.set(0,.09+Math.max(0,-pt)*.04,.13).add(xe),We.position.copy(Ne),We.up.set(0,0,-1),We.lookAt(xe),We.rotateX(-Math.PI/2),We.updateMatrixWorld(),Pt(_t,0,Bn.set(0,.015,0).applyMatrix4(We.matrixWorld)),Pt(_t,1,li.set(D.x+.75,.2,Z-.02),se(_t,.9,-.3,-.3,De)),ai(_t,xe),it(St,D.x+.98-.2);let It=(y*.35+.3)%1,we=wn(an(It,.1,.45))*(1-wn(an(It,.85,1)));Ki.set(D.x+.75,_s(.42,.17,we),_s(Z+.02,D.z+.08,we)),Ue.position.copy(Ki),Pt(St,0,xe.copy(Ki).add(Ne.set(.075,.03,.01)),se(St,-.9,-.4,-.3,De)),Pt(St,1,xe.copy(Ki).add(Ne.set(-.075,.03,.01)),se(St,.9,-.4,-.3,De)),ai(St,Ki);let Re=A.x1+2,on=A.z1+3.2,Xe=1.6,Ln=.72,Tn=y*Ln,ke=y*Ln-.6,Te=E.kid1,bn=E.kid2;_i(Te,Re+Math.cos(Tn)*Xe,on+Math.sin(Tn)*Xe,Math.atan2(-Math.sin(Tn),Math.cos(Tn))),Gn(Te,Tn*Xe/(4*Te.legL*Math.sin(.62*.9))*2*Math.PI,.9,!0),_i(bn,Re+Math.cos(ke)*(Xe+.6),on+Math.sin(ke)*(Xe+.6),Math.atan2(-Math.sin(ke),Math.cos(ke))),Gn(bn,ke*(Xe+.6)/(4*bn.legL*Math.sin(.62))*2*Math.PI+1,1,!0),en.position.set(Re+2.2+Math.sin(y*.7)*.6,5.2+Math.sin(y*1.1)*.35,on-2.2+Math.cos(y*.6)*.4),en.rotation.set(-.35+Math.sin(y*1.3)*.1,-.5,Math.sin(y*.9)*.22),en.updateMatrixWorld(),Ne.set(0,-.12,.02).applyMatrix4(en.matrixWorld),Te.root.updateMatrixWorld(!0),xe.setFromMatrixPosition(Te.sh[1].matrixWorld),Bn.subVectors(Ne,xe).normalize(),li.copy(xe).addScaledVector(Bn,Te.U+Te.G*.92),Pt(Te,1,li,se(Te,.6,-.8,.1,De)),ai(Te,Ne,.8),ai(bn,en.position,.6),un(Te,1,xe);let pn=En.geometry.attributes.position.array,Vn=xe.distanceTo(Ne);for(let nn=0;nn<me;nn++){let Qn=nn/(me-1);pn[nn*3]=_s(xe.x,Ne.x,Qn),pn[nn*3+1]=_s(xe.y,Ne.y,Qn)-Math.sin(Qn*Math.PI)*Vn*.05,pn[nn*3+2]=_s(xe.z,Ne.z,Qn)}En.geometry.attributes.position.needsUpdate=!0,Bn.set(0,-.75,0).applyMatrix4(en.matrixWorld),rn.forEach((nn,Qn)=>{let Si=nn.geometry,Ei=Si.userData.base,jt=Si.attributes.position.array;for(let hn=0;hn<jt.length;hn+=3){let Pe=-Ei[hn+1]/1.8;jt[hn]=Ei[hn]+Math.sin(y*6+Pe*6+Qn)*.18*Pe,jt[hn+2]=Math.cos(y*5+Pe*5+Qn)*.12*Pe}Si.attributes.position.needsUpdate=!0,nn.position.copy(Bn).add(Ki.set(Qn?.03:-.03,0,0)),nn.rotation.set(0,-.6,.35+Math.sin(y*1.5+Qn)*.12)})}function _o(y){let A=vi.terr,D=E.mom,Z=dn.position;_i(D,Z.x,Z.z-.1,0,A.y),D.hips.position.set(0,Kn+D.H*.05,0),D.torso.rotation.x=-(Math.PI/2-Xn)-.06;for(let ke=0;ke<2;ke++){let Te=ke?1:-1,bn=ke===1;Mn(D,Te*D.H*.06,0,bn?.5:.72,xe),xe.y=A.y+Kn+(bn?D.ankleH:D.ankleH*1.6),ni(D,ke,xe,se(D,Te*.15,1,.3,fi)),oi(D,ke,bn?0:-.9)}let it=D.torsoL+D.neckL+D.headD/2,_t=Math.sin(y*1.2)*.004;Oe(D,.02,D.torsoL*.82+_t,D.td/2+.26,xe),Oe(D,0,it+D.headD*.06,D.headD*.43,Ne),zt.position.copy(xe),Bn.subVectors(Ne,xe).normalize(),D.torso.updateWorldMatrix(!0,!1),li.set(0,1,0).transformDirection(D.torso.matrixWorld),li.addScaledVector(Bn,-li.dot(Bn)).normalize(),Ki.crossVectors(li,Bn),J.makeBasis(Ki,li,Bn),zt.quaternion.setFromRotationMatrix(J),zt.updateMatrixWorld();let St=y/6%1,wt=wn(an(St,.82,.97));if(xn.visible=wt>0&&wt<1,xn.rotation.set(0,-ln-wt*(Math.PI-2*ln),0),xn.position.set(0,0,.012+Math.sin(wt*Math.PI)*.01),Pt(D,0,xe.set(X*.88,-Jn*.32,-.03).applyMatrix4(zt.matrixWorld),se(D,-.35,-1,-.15,De)),Pt(D,1,xe.set(-X*.88,-Jn*.32,-.03).applyMatrix4(zt.matrixWorld),se(D,.35,-1,-.15,De)),wt>0&&wt<1){let ke=Math.sin(Math.PI*an(wt,0,.7));xe.set(X*.88,-Jn*.32,-.03).applyMatrix4(zt.matrixWorld),Ne.set(X-.03,Jn*.18,.03).applyMatrix4(xn.matrixWorld),Pt(D,0,Cn.lerpVectors(xe,Ne,ke),se(D,-.35,-1,-.15,De))}ai(D,zt.position),D.head.updateWorldMatrix(!0,!1),ei.position.set(0,D.headD*.06,D.headD*.5).applyMatrix4(D.head.matrixWorld),D.head.getWorldQuaternion(ei.quaternion);let pt=E.dad,It=At.position;_i(pt,It.x-.05,It.z-.6,0,A.y),Bi(pt,-.01,0,.04),pt.torso.rotation.x=.16;let we=y/2.2%1,Re=(Math.floor(y/2.2)%4+4)%4,on=Math.sin(Math.PI*an(we,.25,.75));Fn.forEach((ke,Te)=>{ke.position.copy(ke.userData.home),ke.rotation.set(Math.PI/2,0,Te===Re?Math.PI*wn(an(we,.3,.7))*0:0)});let Xe=Fn[Re];xe.copy(Xe.userData.home),xe.y+=on*.09,Xe.position.copy(xe),Xe.rotation.set(Math.PI/2+Math.PI*wn(an(we,.3,.7)),0,0),Ne.copy(xe).add(Bn.set(.04,.15,-.28)),Me.position.copy(Ne),Me.up.set(0,1,0),Me.lookAt(xe),Pt(pt,0,Ne,se(pt,-.8,-.6,-.2,De)),Oe(pt,.2,pt.torsoL*.12,.05,li),Pt(pt,1,li,se(pt,1,-.1,-.4,De)),ai(pt,xe);let Ln=ys.geometry.attributes.position.array,Tn=ys.userData.n;for(let ke=0;ke<Tn;ke++){let Te=(y*.3+ke/Tn)%1;Ln[ke*3]=It.x+Math.sin(y+ke*1.3)*.1+Te*.6,Ln[ke*3+1]=It.y+1+Te*2.4,Ln[ke*3+2]=It.z+Math.cos(y*.8+ke)*.1+Te*.2}ys.geometry.attributes.position.needsUpdate=!0,Kl(y)}let Ae={CYC:9,R1:.6,C1:2,R2:3.2,C2:4.45,RUN:4.85,GIVE:6.7,TAKE:7.3,BACK:7.6},Hr=(y,A)=>se(y,0,0,.1,A);function Zl(y,A,D,Z){let it=y.torsoL,_t=wn(an(A,D-.6,D-.12)),St=wn(an(A,D-.12,D)),wt=wn(an(A,D,D+.35)),pt=wn(an(A,D+.35,D+.9));return Oe(y,-.08,it*.55,.26,Bn),Oe(y,.16,it*.62,.2,li),Oe(y,-.26,it*.7,.38,Ki),Oe(y,-.34,it*.72,.18,Cn),Z.copy(Bn).lerp(li,_t).lerp(Ki,St).lerp(Cn,wt).lerp(Bn,pt),y.torso.rotation.y+=.45*_t-.75*St*(1-pt),Z}let Ti=new I,yi=new I,Wr=new I;function Ce(y,A){let D=E.kid1,Z=E.kid2,it=$n.A,_t=$n.B;_i(D,it.x,it.z,f(it.x,it.z,_t.x,_t.z));let St=Math.sin(Math.PI*an(y,Ae.GIVE-.3,Ae.TAKE+.6));Bi(D,-D.legL*.3*St,-.1*St,.04),D.torso.rotation.x=.7*St,St>.01?(xr(Ti),jn(yi),Ti.addScaledVector(yi,.1),Hr(D,yi),Wr.copy(Ti).sub(yi),Oe(D,-.1,D.torsoL*.5,.25,yi),Wr.lerpVectors(yi,Wr,wn(St*1.4)),Pt(D,0,Wr)):Pt(D,0,Zl(D,y<Ae.CYC/2?y:y-Ae.CYC,Ae.R1,Ti)),Oe(D,.2,D.torsoL*.08,.07,yi),Pt(D,1,yi,se(D,.5,-.2,-1,De)),_i(Z,_t.x,_t.z,f(_t.x,_t.z,it.x,it.z)),Bi(Z,-.006,0,.03);let wt=wn(an(y,Ae.C1-.6,Ae.C1-.1))*(1-wn(an(y,Ae.C1+.2,Ae.C1+.7)));y<Ae.C1+.7&&wt>.001?(Oe(Z,-.08,Z.torsoL*.55,.26,Ti),Oe(Z,-.12,Z.torsoL*.85,.36,yi),Pt(Z,0,Wr.lerpVectors(Ti,yi,wt)),Oe(Z,.12,Z.torsoL*.8,.34,yi),Oe(Z,.14,Z.torsoL*.4,.1,Ti),Pt(Z,1,Wr.lerpVectors(Ti,yi,wt))):(Pt(Z,0,Zl(Z,y,Ae.R2,Ti)),Oe(Z,.19,Z.torsoL*.1,.08,yi),Pt(Z,1,yi,se(Z,.5,-.2,-1,De)));let pt=$n.Wt,It=$n.Dc,we=$n.Ad,Re=A;if(Re<Ae.R2){let on=wn(Re/.8);An(pt.x,0,pt.z,ru(f(we.x,we.z,pt.x,pt.z),f(pt.x,pt.z,_t.x,_t.z),on)),Vs(),v.tail.rotation.x=.6+Math.sin(Hs*6)*.35}else if(Re<Ae.RUN){let on=wn(an(Re,Ae.R2,Ae.C2-.25));Ti.lerpVectors(pt,It,on);let Xe=Math.sin(Math.PI*an(Re,Ae.C2-.35,Ae.C2+.35)),Ln=ru(f(pt.x,pt.z,_t.x,_t.z),f(pt.x,pt.z,It.x,It.z),wn(an(Re,Ae.R2,Ae.R2+.35)));An(Ti.x,Xe*.45,Ti.z,ru(Ln,f(It.x,It.z,_t.x,_t.z),wn(an(Re,Ae.C2-.6,Ae.C2-.3)))),Xe>0?xo(Xe):(gr(on*pt.distanceTo(It)/_n*2*Math.PI,1),Gr(1-wn(an(Re,Ae.R2,Ae.R2+.35)))),v.jaw.rotation.x=.35*Math.sin(Math.PI*an(Re,Ae.C2-.3,Ae.C2+.05))}else if(Re<Ae.GIVE){let on=wn(an(Re,Ae.RUN,Ae.GIVE));Ti.lerpVectors(It,we,on),An(Ti.x,0,Ti.z,ru(f(It.x,It.z,we.x,we.z),f(we.x,we.z,it.x,it.z),wn(an(on,.8,1)))),gr(on*It.distanceTo(we)/_n*2*Math.PI,1-wn(an(on,.85,1))),v.jaw.rotation.x=.12}else if(An(we.x,0,we.z,f(we.x,we.z,it.x,it.z)),v.body.position.y=.34,v.head.rotation.x=-.1,v.jaw.rotation.x=Re<Ae.TAKE?.12:.3,v.tail.rotation.x=.6+Math.sin(Hs*8)*.4,Re>Ae.BACK){let on=wn(an(Re,Ae.BACK,Ae.CYC-.35)),Xe=wn(an(Re,Ae.CYC-.45,Ae.CYC));Ti.lerpVectors(we,pt,on),Bo(),An(Ti.x,0,Ti.z,f(we.x,we.z,pt.x,pt.z)),Xe>0?(Vs(),v.body.rotation.x*=Xe,v.body.position.y=_s(.36,.3,Xe),v.body.position.z=.05*Xe,v.legs.forEach(Ln=>Ln.rotation.x*=Xe),v.head.rotation.x*=Xe):gr(on*we.distanceTo(pt)/_n*2*Math.PI,1-wn(an(Re,Ae.CYC-.7,Ae.CYC-.35))*.5),v.jaw.rotation.x=0,v.tail.rotation.x=.6+Math.sin(Hs*6)*.35}}let Hs=0;function Kl(y){Hs=y;let A=Ae.CYC,D=(y%A+A)%A,Z=new I,it=new I,_t=E.kid1,St=E.kid2,wt=(Re,on)=>un(Re,0,on).add(Hr(Re,xe)),pt=Re=>(xr(Re),Re.add(jn(xe).multiplyScalar(.1))),It=(Re,on,Xe,Ln,Tn)=>{oe.position.lerpVectors(Re,on,Xe),oe.position.y+=Math.sin(Xe*Math.PI)*Ln,Ne.subVectors(on,Re),Ne.set(-Ne.z,0,Ne.x).normalize(),oe.position.addScaledVector(Ne,Math.sin(Xe*Math.PI)*Tn)};D<Ae.R1||D>=Ae.TAKE?(Ce(D,D),wt(_t,oe.position)):D<Ae.C1?(Ce(Ae.R1,Ae.R1),wt(_t,Z),Ce(Ae.C1,Ae.C1),wt(St,it),Ce(D,D),It(Z,it,1-Math.pow(1-an(D,Ae.R1,Ae.C1),1.25),.7,.5)):D<Ae.R2?(Ce(D,D),wt(St,oe.position)):D<Ae.C2?(Ce(Ae.R2,Ae.R2),wt(St,Z),Ce(Ae.C2,Ae.C2),pt(it),Ce(D,D),It(Z,it,1-Math.pow(1-an(D,Ae.R2,Ae.C2),1.25),.8,-.4)):(Ce(D,D),pt(oe.position));let we=D>=Ae.R1&&D<Ae.C1||D>=Ae.R2&&D<Ae.C2;oe.rotation.set(we?.12*Math.sin(y*3):0,we?y*18:0,we?.1:0),ai(_t,oe.position,D>=Ae.R1+.1&&D<Ae.GIVE-.4?.8:1),ai(St,oe.position,.9)}let zo=14,ko=null,yr=new Map,Ts=null;function Mr(y,A,D,Z,it,_t){let St=y.x.toFixed(2)+y.z.toFixed(2)+A.x.toFixed(2)+A.z.toFixed(2)+D,wt=yr.get(St);if(!wt){let pt=vi.Wm/2+2+D*.3,It=vi.Dm/2+2.3+D*.3;wt=new va([y.clone(),new I((y.x+pt)/2,0,It),new I(pt-.3,0,It-.15),new I(pt,0,vi.Dm/2+.9),new I(pt,0,-vi.Dm/2-.8),A.clone()],!1,"centripetal"),wt.arcLengthDivisions=80,wt.userData={len:wt.getLength()},yr.set(St,wt)}return Z>0?(wt.getPointAt(Math.min(1,Z),it),_t&&wt.getTangentAt(Math.min(1,Z),_t)):(it.copy(y),_t&&wt.getTangentAt(0,_t)),it.y=0,wt.userData.len}let Mi=new I,Xr={dad:.15,mom:.75,kid1:.45,kid2:1.05},Sr=(y,A,D)=>D.set(y,0,A).applyAxisAngle(Fe.set(0,1,0),T.rotation.y).add(T.position),Jl=()=>[[E.dad,-.27,-.2,.95,.35,0,2.4],[E.mom,.27,-.24,.95,-.5,.15,2.35],[E.kid1,-.28,.22,.95,-.62,.3,2.6],[E.kid2,.2,.2,.95,-.45,.4,2.55]];function $l(y,A){let D=vi.famC,Z=.28,it=Math.cos(Z),_t=Math.sin(Z),St=(Te,bn,pn)=>pn.set(D.x+Te*it+bn*_t,0,D.z-Te*_t+bn*it);T.visible=!0,T.position.copy(vi.carP),T.rotation.set(0,Math.PI,0),Zn.forEach(Te=>Te.rotation.set(0,0,0));let wt=A.famGo,pt=wt*zo,It=Jl(),we=0,Re=new I,on=new I;It.forEach(([Te,bn,pn,Vn,nn,Qn,Si])=>{St(bn,pn,Re),Sr(Vn+.55,nn,on);let Ei=Qn+Mr(Re,on,Xr[Te.name],0,Cn)/Si;we=Math.max(we,Ei),Te.root.userData.hidden=wt>0&&pt>Ei+.25});let Xe=St(.72,.36,new I),Ln=Sr(1.4,-.55,new I),Tn=.3+Mr(Xe,Ln,1.3,0,Cn)/3;we=Math.max(we,Tn+.4);let ke=we+.9;if(ko=ke,wt<=0){It.forEach(([Te,bn,pn],Vn)=>{St(bn,pn,Cn),_i(Te,Cn.x,Cn.z,Z+(Vn===0?.12:Vn===1?-.12:0)),pi(Te,y,Vn),Te.head.rotation.y*=.4}),An(Xe.x,0,Xe.z,Z-.35),Vs(),v.tail.rotation.x=.6+Math.sin(y*6)*.35,v.head.rotation.y=Math.sin(y*.7)*.3,v.root.userData.hidden=!1,mu(y);return}It.forEach(([Te,bn,pn,Vn,nn,Qn,Si],Ei)=>{St(bn,pn,Re),Sr(Vn+.55,nn,on);let jt=Mr(Re,on,Xr[Te.name],0,Cn),hn=Math.max(0,Math.min(jt,(pt-Qn)*Si));if(Mr(Re,on,Xr[Te.name],jt>0?hn/jt:1,Cn,Mi),pt<Qn){_i(Te,Cn.x,Cn.z,Z),pi(Te,y,Ei);return}if(hn>=jt){_i(Te,Cn.x,Cn.z,f(Cn.x,Cn.z,T.position.x,T.position.z));let Pe=ou((pt-Qn-jt/Si)/.25);Bi(Te,-Te.legL*.35*Pe,-.08*Pe,.03),Te.torso.rotation.x=.5*Pe;return}_i(Te,Cn.x,Cn.z,Math.atan2(Mi.x,Mi.z)),Gn(Te,hn/(4*Te.legL*Math.sin(Si>2?.62:.42))*2*Math.PI,1,Si>2)});{let Te=Mr(Xe,Ln,1.3,0,Cn),bn=Math.max(0,Math.min(Te,(pt-.3)*3));if(Mr(Xe,Ln,1.3,bn/Te,Cn,Mi),bn<Te)An(Cn.x,0,Cn.z,Math.atan2(Mi.x,Mi.z)),gr(y*12,1);else{let pn=ou((pt-Tn)/.4);Sr(1.4-.9*pn,-.55,Cn),An(Cn.x,Math.sin(pn*Math.PI)*.45+pn*.2,Cn.z,T.rotation.y-Math.PI/2),xo(Math.sin(pn*Math.PI))}v.root.userData.hidden=pt>Tn+.4}if(pt>ke){let Te=pt-ke,bn=1.5*Math.min(Te,3.7)**2+Math.max(0,Te-3.7)*11.1;if(!Ts){let Vn=vi.carP,nn=vi.roadZ+1.05;Ts=new va([Vn.clone(),new I(Vn.x,0,nn+4.5),new I(Vn.x-1.2,0,nn+1.6),new I(Vn.x-4.5,0,nn),new I(Vn.x-90,0,nn)],!1,"centripetal"),Ts.arcLengthDivisions=120,Ts.userData={len:Ts.getLength()}}let pn=Math.min(1,bn/Ts.userData.len);Ts.getPointAt(pn,T.position),Ts.getTangentAt(pn,Mi),T.rotation.set(0,Math.atan2(Mi.x,Mi.z),0),Zn.forEach(Vn=>Vn.rotation.x=bn/di),T.visible=bn<75}}function mu(y){let A=E.dad,D=E.mom,Z=E.kid1,it=E.kid2;i.updateMatrixWorld(!0);let _t=Math.sin(y*1.1)*.004;Pt(A,1,Oe(D,.07,D.torsoL*.86+_t,-.08,xe),se(A,.3,-.6,-1,De)),Pt(A,0,Oe(Z,-.05,Z.torsoL*.93,0,xe),se(A,-.8,-.5,-.3,De)),Pt(D,0,Oe(A,.06,A.torsoL*.35,-.1,xe),se(D,-.2,-.6,-1,De)),Pt(D,1,Oe(it,.06,it.torsoL*.93,0,xe),se(D,.8,-.5,-.3,De)),Z.root.updateMatrixWorld(!0),it.root.updateMatrixWorld(!0),xe.setFromMatrixPosition(Z.sh[1].matrixWorld),Ne.setFromMatrixPosition(it.sh[0].matrixWorld),Bn.lerpVectors(xe,Ne,.5),Bn.y=Math.min(xe.y-Z.U-Z.F*.6,Ne.y-it.U-it.F*.5),Bn.addScaledVector(se(Z,0,0,1,li),.06),Pt(Z,1,Ki.copy(Bn).add(li.set(-.025,0,0)),se(Z,.6,-.6,-.4,De)),Pt(it,0,Ki.copy(Bn).add(li.set(.025,0,0)),se(it,-.6,-.6,-.4,De))}let qr=1;function gu(y,A){if(!vi)return;let D=A.life,Z=A.fam>.001&&A.famGo<.999,it=D>.001?"life":Z?"fam":null,_t=!!A.car&&it!=="fam";if(i.visible=!!it||_t,T.visible=_t&&!A.carOff,T.visible&&(T.position.copy(vi.carF),T.rotation.set(0,Math.PI,0),Zn.forEach(wt=>wt.rotation.set(0,0,0))),P.concat([v]).forEach(wt=>wt.root.userData.hidden=!it||!!(A.peopleOff&&it==="life")),Object.entries(L).forEach(([wt,pt])=>pt.visible=it==="life"&&A.scene===wt&&!A.peopleOff),!it&&!_t)return!1;if(!it)return i.updateMatrixWorld(!0),[[l.cap,o],[l.sph,a],[l.cyl,c]].forEach(([wt,pt])=>{wt.forEach(It=>pt.setMatrixAt(It.idx,u)),pt.instanceMatrix.needsUpdate=!0}),mo(),!0;C.forEach(wt=>{let pt=A.scene==="winter"&&it==="life"?wt.hat:wt.base;wt.p.color.equals(pt)||(wt.p.color.copy(pt),a.setColorAt(wt.p.idx,pt),a.instanceColor.needsUpdate=!0)}),P.forEach(Ua),Bo(),qr=it==="life"?wn(D/.5):1,it==="fam"?$l(y,A):A.scene==="winter"?Vr(y):A.scene==="spring"?Oa(y):A.scene==="summer"&&_o(y),i.updateMatrixWorld(!0);let St=(wt,pt)=>{for(let It of wt){if(It.owner&&It.owner.userData.hidden){pt.setMatrixAt(It.idx,u);continue}h.compose(It.off,It.rot?d.setFromEuler(It.rot):d.identity(),It.scl),m.multiplyMatrices(It.node.matrixWorld,h),pt.setMatrixAt(It.idx,m)}pt.instanceMatrix.needsUpdate=!0};return St(l.cap,o),St(l.sph,a),St(l.cyl,c),mo(),r.transparent=qr<.999,r.opacity=qr,!0}return{group:i,layout:go,update:gu,setShadows(y){o.castShadow=a.castShadow=c.castShadow=y},heights(){i.updateMatrixWorld(!0);let y={};return P.forEach(A=>{A.head.updateWorldMatrix(!0,!1);let D=xe.set(0,A.headD*.52,0).applyMatrix4(A.head.matrixWorld).y;y[A.name]=+(D-A.root.position.y).toFixed(3)}),v.body.updateWorldMatrix(!0,!1),y.dog=+(xe.set(0,.125,0).applyMatrix4(v.body.matrixWorld).y-v.root.position.y).toFixed(3),y},points(){i.updateMatrixWorld(!0);let y={},A=D=>{let Z=new I;return D.getWorldPosition(Z),[+Z.x.toFixed(3),+Z.y.toFixed(3),+Z.z.toFixed(3)]};return P.forEach(D=>{y[D.name]={root:A(D.root),head:A(D.head),torso:A(D.torso),yaw:D.root.rotation.y}}),P.forEach(D=>{y[D.name].feet=D.ank.map(A),y[D.name].hidden=!!D.root.userData.hidden}),y.dog={root:A(v.root),head:A(v.head),yaw:v.root.rotation.y,feet:v.legs.map(D=>{let Z=new I(0,-.34,.02);return D.localToWorld(Z),[+Z.x.toFixed(3),+Z.y.toFixed(3),+Z.z.toFixed(3)]})},y.frisbee=A(oe),y.snowball=A(rt),y.kite=A(en),y.book=A(zt),y.grill=A(At),y.lounger=A(dn),y.sofa=A(V),y.snowman=A(N),y.bed=A($),y},famGoneAt(){return ko==null?.6:Math.min(1,(ko+3)/zo)},info(){return{visible:i.visible,car:T.visible&&i.visible,people:i.visible&&!E.dad.root.userData.hidden,opacity:qr,scenes:Object.fromEntries(Object.entries(L).map(([y,A])=>[y,A.visible]))}}}}var gy=`
float h3d_hash(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float h3d_noise(vec3 x){ vec3 i = floor(x); vec3 f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(h3d_hash(i), h3d_hash(i + vec3(1,0,0)), f.x), mix(h3d_hash(i + vec3(0,1,0)), h3d_hash(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(h3d_hash(i + vec3(0,0,1)), h3d_hash(i + vec3(1,0,1)), f.x), mix(h3d_hash(i + vec3(0,1,1)), h3d_hash(i + vec3(1,1,1)), f.x), f.y), f.z); }
`;function au(i){i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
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
`+gy)}function s0(i){i.onBeforeCompile=t=>{au(t),t.fragmentShader=t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec2 e = min(vH3dUv, 1.0 - vH3dUv);
      float seam = smoothstep(0.012, 0.045, min(e.x, e.y));
      float pores = h3d_noise(vH3dW * 55.0);
      float big = h3d_noise(vH3dW * 2.3);
      diffuseColor.rgb *= (0.93 + 0.07 * big) * (0.95 + 0.06 * pores);
      diffuseColor.rgb = mix(diffuseColor.rgb * vec3(0.80, 0.80, 0.81), diffuseColor.rgb, seam);`)},i.customProgramCacheKey=()=>"h3d-block"}function r0(i){i.onBeforeCompile=t=>{au(t),t.fragmentShader=t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float n1 = h3d_noise(vH3dW * 70.0), n2 = h3d_noise(vH3dW * 1.7);
      diffuseColor.rgb *= 0.965 + 0.045 * n1 + 0.03 * (n2 - 0.5);`)},i.customProgramCacheKey=()=>"h3d-plaster"}function o0(i){i.onBeforeCompile=t=>{au(t),t.fragmentShader=t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float g1 = h3d_noise(vH3dW * 0.11), g2 = h3d_noise(vH3dW * 0.9), g3 = h3d_noise(vH3dW * 7.0);
      diffuseColor.rgb *= 0.86 + 0.16 * g1 + 0.07 * g2 + 0.06 * g3;
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.06, 1.0, 0.86), smoothstep(0.55, 0.8, g1) * 0.5);`)},i.customProgramCacheKey=()=>"h3d-ground"}function a0(i){i.onBeforeCompile=t=>{au(t),t.fragmentShader=t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      diffuseColor.rgb *= 0.94 + 0.08 * h3d_noise(vec3(vH3dW.x * 9.0, vH3dW.y * 0.5, vH3dW.z * 0.5));`)},i.customProgramCacheKey=()=>"h3d-metal"}function l0(i,t){i.onBeforeCompile=e=>{Object.assign(e.uniforms,t),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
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
 diffuseColor.rgb *= mix(0.72, 1.04, vTip);`)},i.customProgramCacheKey=()=>"h3d-grass"}var ur={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var vs=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},xy=new Eo(-1,1,1,-1,0,1),Hd=class extends Un{constructor(){super(),this.setAttribute("position",new Ye([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ye([0,2,0,0,2,0],2))}},_y=new Hd,dr=class{constructor(t){this._mesh=new Le(_y,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,xy)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Da=class extends vs{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof ri?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=xs.clone(t.uniforms),this.material=new ri({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new dr(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Vl=class extends vs{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},lu=class extends vs{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var cu=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new ne);this._width=n.width,this._height=n.height,e=new ii(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:hi}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Da(ur),this.copyPass.material.blending=Zi,this.timer=new _l}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Vl!==void 0&&(o instanceof Vl?n=!0:o instanceof lu&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new ne);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var hu=class extends vs{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Bt}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var c0={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Bt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var La=class i extends vs{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new ne(t.x,t.y):new ne(256,256),this.clearColor=new Bt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new ii(r,o,{type:hi,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let m=new ii(r,o,{type:hi,depthBuffer:!1});m.texture.name="UnrealBloomPass.h"+h,m.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(m);let d=new ii(r,o,{type:hi,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=c0;this.highPassUniforms=xs.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ri({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ne(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=xs.clone(ur.uniforms),this.blendMaterial=new ri({uniforms:this.copyUniforms,vertexShader:ur.vertexShader,fragmentShader:ur.fragmentShader,premultipliedAlpha:!0,blending:ao,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Bt,this._oldClearAlpha=1,this._basic=new rs,this._fsQuad=new dr(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ne(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],c=o+1<t?e[o+1]:0,l=a+c;s.push((o*a+(o+1)*c)/l),r.push(l)}return new ri({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new ne(.5,.5)},direction:{value:new ne(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new ri({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};La.BlurDirectionX=new ne(1,0);La.BlurDirectionY=new ne(0,1);var Hl={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var uu=class extends vs{constructor(){super(),this.isOutputPass=!0,this.uniforms=xs.clone(Hl.uniforms),this.material=new Ma({name:Hl.name,uniforms:this.uniforms,vertexShader:Hl.vertexShader,fragmentShader:Hl.fragmentShader}),this._fsQuad=new dr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},vn.getTransfer(this._outputColorSpace)===zn&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Sl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===bl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===wl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ro?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===El?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Al?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Tl&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Wl={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new ne},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new $e},cameraProjectionMatrixInverse:{value:new $e},cameraWorldMatrix:{value:new $e},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new I(-1,-1,-1)},sceneBoxMax:{value:new I(1,1,1)}},vertexShader:`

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
		}`},Xl={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},du={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function h0(i=5){let t=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),e=vy(t),n=e.length,s=new Uint8Array(n*4);for(let o=0;o<n;++o){let a=e[o],c=2*Math.PI*a/n,l=new I(Math.cos(c),Math.sin(c),0).normalize();s[o*4]=(l.x*.5+.5)*255,s[o*4+1]=(l.y*.5+.5)*255,s[o*4+2]=127,s[o*4+3]=255}let r=new Dr(s,t,t);return r.wrapS=Fs,r.wrapT=Fs,r.needsUpdate=!0,r}function vy(i){let t=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),e=t*t,n=Array(e).fill(0),s=Math.floor(t/2),r=t-1;for(let o=1;o<=e;){if(s===-1&&r===t?(r=t-2,s=0):(r===t&&(r=0),s<0&&(s=t-1)),n[s*t+r]!==0){r-=2,s++;continue}else n[s*t+r]=o++;r++,s--}return n}var ql={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:Wd(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new ne},cameraProjectionMatrixInverse:{value:new $e},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function Wd(i,t,e){let n=yy(i,t,e),s="vec3[SAMPLES](";for(let r=0;r<i;r++){let o=n[r];s+=`vec3(${o.x}, ${o.y}, ${o.z})${r<i-1?",":")"}`}return s}function yy(i,t,e){let n=[];for(let s=0;s<i;s++){let r=2*Math.PI*t*s/i,o=Math.pow(s/(i-1),e);n.push(new I(Math.cos(r),Math.sin(r),o))}return n}var fu=class{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(t,e){let n,s,r,o=.5*(Math.sqrt(3)-1),a=(t+e)*o,c=Math.floor(t+a),l=Math.floor(e+a),h=(3-Math.sqrt(3))/6,m=(c+l)*h,d=c-m,u=l-m,_=t-d,S=e-u,x,p;_>S?(x=1,p=0):(x=0,p=1);let M=_-x+h,E=S-p+h,v=_-1+2*h,P=S-1+2*h,C=c&255,g=l&255,b=this.perm[C+this.perm[g]]%12,O=this.perm[C+x+this.perm[g+p]]%12,L=this.perm[C+1+this.perm[g+1]]%12,k=.5-_*_-S*S;k<0?n=0:(k*=k,n=k*k*this._dot(this.grad3[b],_,S));let V=.5-M*M-E*E;V<0?s=0:(V*=V,s=V*V*this._dot(this.grad3[O],M,E));let tt=.5-v*v-P*P;return tt<0?r=0:(tt*=tt,r=tt*tt*this._dot(this.grad3[L],v,P)),70*(n+s+r)}noise3d(t,e,n){let s,r,o,a,l=(t+e+n)*.3333333333333333,h=Math.floor(t+l),m=Math.floor(e+l),d=Math.floor(n+l),u=1/6,_=(h+m+d)*u,S=h-_,x=m-_,p=d-_,M=t-S,E=e-x,v=n-p,P,C,g,b,O,L;M>=E?E>=v?(P=1,C=0,g=0,b=1,O=1,L=0):M>=v?(P=1,C=0,g=0,b=1,O=0,L=1):(P=0,C=0,g=1,b=1,O=0,L=1):E<v?(P=0,C=0,g=1,b=0,O=1,L=1):M<v?(P=0,C=1,g=0,b=0,O=1,L=1):(P=0,C=1,g=0,b=1,O=1,L=0);let k=M-P+u,V=E-C+u,tt=v-g+u,z=M-b+2*u,nt=E-O+2*u,ct=v-L+2*u,q=M-1+3*u,at=E-1+3*u,Y=v-1+3*u,N=h&255,rt=m&255,Mt=d&255,$t=this.perm[N+this.perm[rt+this.perm[Mt]]]%12,$=this.perm[N+P+this.perm[rt+C+this.perm[Mt+g]]]%12,Et=this.perm[N+b+this.perm[rt+O+this.perm[Mt+L]]]%12,Qt=this.perm[N+1+this.perm[rt+1+this.perm[Mt+1]]]%12,de=.6-M*M-E*E-v*v;de<0?s=0:(de*=de,s=de*de*this._dot3(this.grad3[$t],M,E,v));let bt=.6-k*k-V*V-tt*tt;bt<0?r=0:(bt*=bt,r=bt*bt*this._dot3(this.grad3[$],k,V,tt));let ve=.6-z*z-nt*nt-ct*ct;ve<0?o=0:(ve*=ve,o=ve*ve*this._dot3(this.grad3[Et],z,nt,ct));let Ue=.6-q*q-at*at-Y*Y;return Ue<0?a=0:(Ue*=Ue,a=Ue*Ue*this._dot3(this.grad3[Qt],q,at,Y)),32*(s+r+o+a)}noise4d(t,e,n,s){let r=this.grad4,o=this.simplex,a=this.perm,c=(Math.sqrt(5)-1)/4,l=(5-Math.sqrt(5))/20,h,m,d,u,_,S=(t+e+n+s)*c,x=Math.floor(t+S),p=Math.floor(e+S),M=Math.floor(n+S),E=Math.floor(s+S),v=(x+p+M+E)*l,P=x-v,C=p-v,g=M-v,b=E-v,O=t-P,L=e-C,k=n-g,V=s-b,tt=O>L?32:0,z=O>k?16:0,nt=L>k?8:0,ct=O>V?4:0,q=L>V?2:0,at=k>V?1:0,Y=tt+z+nt+ct+q+at,N=o[Y][0]>=3?1:0,rt=o[Y][1]>=3?1:0,Mt=o[Y][2]>=3?1:0,$t=o[Y][3]>=3?1:0,$=o[Y][0]>=2?1:0,Et=o[Y][1]>=2?1:0,Qt=o[Y][2]>=2?1:0,de=o[Y][3]>=2?1:0,bt=o[Y][0]>=1?1:0,ve=o[Y][1]>=1?1:0,Ue=o[Y][2]>=1?1:0,ce=o[Y][3]>=1?1:0,We=O-N+l,en=L-rt+l,rn=k-Mt+l,me=V-$t+l,En=O-$+2*l,Dn=L-Et+2*l,dn=k-Qt+2*l,Kn=V-de+2*l,Xn=O-bt+3*l,ti=L-ve+3*l,ei=k-Ue+3*l,zt=V-ce+3*l,X=O-1+4*l,Jn=L-1+4*l,ln=k-1+4*l,xn=V-1+4*l,At=x&255,Fn=p&255,Me=M&255,oe=E&255,T=a[At+a[Fn+a[Me+a[oe]]]]%32,w=a[At+N+a[Fn+rt+a[Me+Mt+a[oe+$t]]]]%32,F=a[At+$+a[Fn+Et+a[Me+Qt+a[oe+de]]]]%32,K=a[At+bt+a[Fn+ve+a[Me+Ue+a[oe+ce]]]]%32,ft=a[At+1+a[Fn+1+a[Me+1+a[oe+1]]]]%32,ut=.6-O*O-L*L-k*k-V*V;ut<0?h=0:(ut*=ut,h=ut*ut*this._dot4(r[T],O,L,k,V));let dt=.6-We*We-en*en-rn*rn-me*me;dt<0?m=0:(dt*=dt,m=dt*dt*this._dot4(r[w],We,en,rn,me));let et=.6-En*En-Dn*Dn-dn*dn-Kn*Kn;et<0?d=0:(et*=et,d=et*et*this._dot4(r[F],En,Dn,dn,Kn));let ht=.6-Xn*Xn-ti*ti-ei*ei-zt*zt;ht<0?u=0:(ht*=ht,u=ht*ht*this._dot4(r[K],Xn,ti,ei,zt));let Nt=.6-X*X-Jn*Jn-ln*ln-xn*xn;return Nt<0?_=0:(Nt*=Nt,_=Nt*Nt*this._dot4(r[ft],X,Jn,ln,xn)),27*(h+m+d+u+_)}_dot(t,e,n){return t[0]*e+t[1]*n}_dot3(t,e,n,s){return t[0]*e+t[1]*n+t[2]*s}_dot4(t,e,n,s,r){return t[0]*e+t[1]*n+t[2]*s+t[3]*r}};var Na=class i extends vs{constructor(t,e,n=512,s=512,r,o,a){super(),this.width=n,this.height=s,this.clear=!0,this.camera=e,this.scene=t,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=h0(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new ii(this.width,this.height,{type:hi,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new ri({defines:Object.assign({},Wl.defines),uniforms:xs.clone(Wl.uniforms),vertexShader:Wl.vertexShader,fragmentShader:Wl.fragmentShader,blending:Zi,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new dl,this.normalMaterial.blending=Zi,this.pdMaterial=new ri({defines:Object.assign({},ql.defines),uniforms:xs.clone(ql.uniforms),vertexShader:ql.vertexShader,fragmentShader:ql.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new ri({defines:Object.assign({},Xl.defines),uniforms:xs.clone(Xl.uniforms),vertexShader:Xl.vertexShader,fragmentShader:Xl.fragmentShader,blending:Zi}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new ri({uniforms:xs.clone(ur.uniforms),vertexShader:ur.vertexShader,fragmentShader:ur.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Ml,blendDst:Co,blendEquation:Bs,blendSrcAlpha:yl,blendDstAlpha:Co,blendEquationAlpha:Bs}),this.blendMaterial=new ri({uniforms:xs.clone(du.uniforms),vertexShader:du.vertexShader,fragmentShader:du.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:lh,blendSrc:Ml,blendDst:Co,blendEquation:Bs,blendSrcAlpha:yl,blendDstAlpha:Co,blendEquationAlpha:Bs}),this._fsQuad=new dr(null),this._originalClearColor=new Bt,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}setSize(t,e){this.width=t,this.height=e,this.gtaoRenderTarget.setSize(t,e),this.normalRenderTarget&&this.normalRenderTarget.setSize(t,e),this.pdRenderTarget.setSize(t,e),this.gtaoMaterial.uniforms.resolution.value.set(t,e),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(t,e),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(t,e){if(t!==void 0)this.depthTexture=t,this.normalTexture=e,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){let s=new js;s.format=er,s.type=Fr,this.normalRenderTarget=new ii(this.width,this.height,{minFilter:Ci,magFilter:Ci,type:hi,depthTexture:s})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}let n=this.normalTexture?1:0;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(t){t?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(t.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(t.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(t){t.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=t.radius),t.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=t.distanceExponent),t.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=t.thickness),t.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=t.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),t.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=t.scale),t.samples!==void 0&&t.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=t.samples,this.gtaoMaterial.needsUpdate=!0),t.screenSpaceRadius!==void 0&&(t.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=t.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(t){let e=!1;t.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=t.lumaPhi),t.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=t.depthPhi),t.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=t.normalPhi),t.radius!==void 0&&t.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=t.radius),t.radiusExponent!==void 0&&t.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=t.radiusExponent,e=!0),t.rings!==void 0&&t.rings!==this.pdRings&&(this.pdRings=t.rings,e=!0),t.samples!==void 0&&t.samples!==this.pdSamples&&(this.pdSamples=t.samples,e=!0),e&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Wd(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,e,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case i.OUTPUT.Off:break;case i.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Zi,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=Zi,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=Zi,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=Zi,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Zi,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(t,this.blendMaterial,this.renderToScreen?null:e);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(t,e,n,s,r){t.getClearColor(this._originalClearColor);let o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this._fsQuad.material=e,this._fsQuad.render(t),t.autoClear=a,t.setClearColor(this._originalClearColor),t.setClearAlpha(o)}_renderOverride(t,e,n,s,r){t.getClearColor(this._originalClearColor);let o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,s=e.clearColor||s,r=e.clearAlpha||r,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this.scene.overrideMaterial=e,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=a,t.setClearColor(this._originalClearColor),t.setClearAlpha(o)}_overrideVisibility(){let t=this.scene,e=this._visibilityCache;t.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,e.push(n))})}_restoreVisibility(){let t=this._visibilityCache;for(let e=0;e<t.length;e++)t[e].visible=!0;t.length=0}_generateNoise(t=64){let e=new fu,n=t*t*4,s=new Uint8Array(n);for(let o=0;o<t;o++)for(let a=0;a<t;a++){let c=o,l=a;s[(o*t+a)*4]=(e.noise(c,l)*.5+.5)*255,s[(o*t+a)*4+1]=(e.noise(c+t,l)*.5+.5)*255,s[(o*t+a)*4+2]=(e.noise(c,l+t)*.5+.5)*255,s[(o*t+a)*4+3]=(e.noise(c+t,l+t)*.5+.5)*255}let r=new Dr(s,t,t,Is,as);return r.wrapS=Fs,r.wrapT=Fs,r.needsUpdate=!0,r}};Na.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var My={uniforms:{tDiffuse:{value:null},uTime:{value:0},uVig:{value:.32},uGrain:{value:.035},uNight:{value:0},uRes:{value:new ne(1,1)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
    }`};function u0(i,t,e,n,s,r){if(n==="low")return null;let o=new ii(s,r,{type:hi,samples:n==="high"?4:0}),a=new cu(i,o);a.addPass(new hu(t,e));let c=null;if(n==="high"){c=new Na(t,e,s,r),c.output=Na.OUTPUT.Default,c.blendIntensity=.85,c.updateGtaoMaterial({radius:.55,distanceExponent:1.4,thickness:1.2,scale:1,samples:12}),c.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:6,rings:2,samples:12});let m=c.setSize.bind(c);c.setSize=(d,u)=>m(Math.max(1,d>>1),Math.max(1,u>>1)),a.addPass(c)}let l=new La(new ne(s/2,r/2),0,.55,1.6);l.enabled=!1,a.addPass(l),a.addPass(new uu);let h=new Da(My);return a.addPass(h),{composer:a,bloom:l,grade:h,gtao:c,setSize(m,d,u){a.setPixelRatio(u),a.setSize(m,d),l.resolution.set(m*u/2,d*u/2),h.uniforms.uRes.value.set(m*u,d*u)},dispose(){a.dispose(),c&&c.dispose()}}}var Ds=window.gsap,Wn=i=>i<0?0:i>1?1:i,uo=i=>1-Math.pow(1-i,3),d0=i=>1+2.4*Math.pow(i-1,3)+1.4*Math.pow(i-1,2),yn=(i,t,e)=>i+(t-i)*e,Lt=i=>new Bt(i),Xd=(i,t,e,n)=>i.copy(t).lerp(e,n),Pi=12400,xi=1e4,bi=400,Sy=[[2400,400,2500,3300],[4e3,400,4100,2e3],[5700,400,5800,2e3],[2500,2e3,8700,2100],[400,3300,7600,3400],[6e3,3400,6100,9600],[7500,3400,7600,5900],[6100,5900,8700,6e3],[8700,400,8800,9600],[8800,3300,12e3,3400],[8800,5e3,12e3,5100]],qd=[["N",900,1800,"wh"],["N",7300,8100,"wh"],["N",9700,11100,"w"],["N",3e3,4e3,"d"],["E",3700,4700,"w"],["E",6400,7800,"w"],["S",9700,11300,"w"],["S",6700,8100,"w"],["S",800,2400,"w"],["S",3300,5100,"d"],["W",7300,8900,"w"],["W",4300,5700,"w"]],by=[["h",2700,800,2050],["h",4600,700,2050],["h",6100,700,2050],["v",2350,800,2450],["v",2350,800,8750],["v",3550,800,8750],["v",5150,700,8750],["v",5050,700,7550],["h",7800,800,5950],["h",2700,1600,3350]],fo=[8800,3400,12e3,5e3],zr=[800,1e4,5800,12500],Uo=[2500,-1400,4500,0],ze=.4,Ui=.25,Fo=11,Oo=.25,nr=ze+Fo*Ui+Oo,Ii=ui.degToRad(30),Hi=.5,tn={block:Lt("#DAD7D0"),concrete:Lt("#A9A7A1"),sand:Lt("#C9B28C"),earth:Lt("#5E5042"),xps:Lt("#B8C3C4"),pile:Lt("#3A3C41"),wood:Lt("#B08D66"),yellow:Lt("#FFC014"),metal:Lt("#555B64"),plaster:Lt("#E9E3D7"),plinth:Lt("#3B3C40"),frame:Lt("#26282C"),glass:Lt("#56677A"),deck:Lt("#8A684A"),picket:Lt("#7E6853"),paver:Lt("#A6A197"),spruce:Lt("#FFFFFF"),grassDry:Lt("#95A178"),grass:Lt("#6F8A4E"),snow:Lt("#F1F3F5"),autumnGrass:Lt("#B09A62"),birchLeaf:Lt("#86A05E"),autumnLeaf:Lt("#D99A35"),bush:Lt("#56714A"),warm:Lt("#FFB46A"),soffit:Lt("#D9D3C7"),sill:Lt("#A3A7AD")};function wy(i,t){t=t||{};let e=!!t.reduce;Ds&&Ds.ticker.lagSmoothing(250,50);let n=t.onEvent||function(){},s=Math.min(window.innerWidth,window.innerHeight)<600||/Mobi|Android/i.test(navigator.userAgent),r=t.gl&&t.gl.context&&!t.gl.context.isContextLost()?{canvas:t.gl.canvas,context:t.gl.context}:{},o=new jh(Object.assign({antialias:!0,alpha:!1,powerPreference:"high-performance"},r)),a=o.getContext(),c=a.getExtension("WEBGL_debug_renderer_info"),l=c?String(a.getParameter(c.UNMASKED_RENDERER_WEBGL)):"",h=new URLSearchParams(location.search).get("q"),m=/SwiftShader|llvmpipe|Mali-(4|T[67])|Adreno \(TM\) [345]\d\d|PowerVR SGX|Intel\(R\) HD Graphics [2-5]\d{2,3}\b/i.test(l),d=/Radeon\(TM\) Vega \d|Vega \d Graphics|UHD Graphics|HD Graphics|Iris/i.test(l),u=h||(m?"low":s||d?"medium":"high"),_={high:1.5,medium:s?1.5:1.25,low:1},S=Math.min(window.devicePixelRatio||1,_[u]);o.setPixelRatio(S),i.clientWidth&&i.clientHeight&&o.setSize(i.clientWidth,i.clientHeight,!1),o.outputColorSpace=ds,o.toneMapping=Ro,o.toneMappingExposure=1,o.shadowMap.enabled=!0,o.shadowMap.type=Ao,o.shadowMap.autoUpdate=!1,o.localClippingEnabled=!0;let x=o.domElement;x.className="h3d__canvas",x.style.cssText+=";position:absolute;left:0;top:0;width:100%;height:100%",getComputedStyle(i).position==="static"&&(i.style.position="relative",i.style.height="260px",i.style.overflow="hidden"),i.appendChild(x),i.classList.add("q-"+u);let p=new fa,M=new is(30,1,.5,600),E={top:{value:Lt("#9DB4C8")},hor:{value:Lt("#E8E3D8")},sunDir:{value:new I(.5,.4,.6).normalize()},sunCol:{value:Lt("#FFE2B8")},sunAmt:{value:.35}},v=new ri({side:$i,depthWrite:!1,fog:!1,uniforms:E,vertexShader:"varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:"uniform vec3 top; uniform vec3 hor; uniform vec3 sunDir; uniform vec3 sunCol; uniform float sunAmt; varying vec3 vP;void main(){ float h = clamp(vP.y, 0.0, 1.0); vec3 c = mix(hor, top, pow(h, 0.5));float s = max(dot(normalize(vP), sunDir), 0.0); c += sunCol * (pow(s, 6.0) * 0.4 + pow(s, 900.0) * 2.0) * sunAmt;gl_FragColor = vec4(c, 1.0); }"});p.add(new Le(new os(500,32,16),v)),p.fog=new il(Lt("#E6D7C2"),75,300);let P=new pl(Lt("#C9D7E4"),Lt("#857A69"),1.25);p.add(P);let C=new xl(Lt("#FFF1DE"),2.4);C.castShadow=!0;let g=u==="high"&&!s?2048:1024;C.shadow.mapSize.set(g,g),C.shadow.bias=-4e-4,C.shadow.normalBias=.03,C.shadow.radius=4;let b=C.shadow.camera;b.left=-21,b.right=21,b.top=21,b.bottom=-21,b.near=5,b.far=100,p.add(C,C.target);let O=new ba(Lt("#FFB46A"),0,8,1.6),L=new ba(Lt("#FFB46A"),0,9,1.6);p.add(O,L);let k=new Do(256,{type:hi,colorSpace:bo,minFilter:Qs,generateMipmaps:!1,depthBuffer:!1}),V=k.texture;V.isPMREMTexture=!0;for(let R=0;R<=5;R++)V.mipmaps.push({width:256>>R,height:256>>R});{let R=Lt("#9DA6B0"),G=Lt("#B3AFA6"),H=Lt("#5E604E"),W=[G,G,R,H,G,G],vt=o.getRenderTarget(),Ft=o.getClearColor(new Bt),Vt=o.getClearAlpha();try{for(let pe=0;pe<6;pe++)for(let ee=0;ee<=5;ee++)o.setRenderTarget(k,pe,ee),o.setClearColor(W[pe],1),o.clear(!0,!1,!1)}catch{}o.setRenderTarget(vt),o.setClearColor(Ft,Vt)}p.environment=V,p.environmentIntensity=.6;let tt=u!=="low"?new ii(1,1,{type:hi}):null,z=[];function nt(R){let G=o.getRenderTarget();try{o.setRenderTarget(tt),z.push(o.compileAsync(R,M,p))}catch{}o.setRenderTarget(G)}function ct(R,G){let H=o.render,W=[];o.render=(vt,Ft)=>{vt!==G&&W.push(o.compileAsync(vt,Ft))};try{R()}catch{}return o.render=H,o.setRenderTarget(null),W}let q=new Pa(o),at=new fa;at.add(new Le(new os(50,24,12),v));let Y=new Le(new ul(49,24),new rs({color:9078384}));Y.rotation.x=-Math.PI/2,Y.position.y=-1,at.add(Y);let N={block:new qt({color:16777215,roughness:.95}),concrete:new qt({color:tn.concrete,roughness:.9}),sand:new qt({color:tn.sand,roughness:1}),earth:new qt({color:tn.earth,roughness:1,transparent:!0,opacity:0,polygonOffset:!0,polygonOffsetFactor:-2,depthWrite:!1}),xps:new qt({color:tn.xps,roughness:.8}),pile:new qt({color:tn.pile,roughness:.45,metalness:.6}),wood:new qt({color:tn.wood,roughness:.85}),yellow:new qt({color:tn.yellow,roughness:.6,emissive:tn.yellow,emissiveIntensity:.15}),metal:new qt({color:tn.metal,roughness:.5,metalness:.2}),rib:new qt({color:Lt("#7E858F"),roughness:.3,metalness:.35}),plaster:new qt({color:tn.plaster.clone(),roughness:.93,clippingPlanes:[new fs(new I(0,-1,0),0)]}),plinth:new qt({color:tn.plinth,roughness:.8}),frame:new qt({color:tn.frame,roughness:.55,metalness:.25}),glass:new qt({color:tn.glass,roughness:.04,metalness:.65,emissive:tn.warm,emissiveIntensity:0}),deck:new qt({color:16777215,roughness:.82}),picket:new qt({color:tn.picket,roughness:.85}),post:new qt({color:tn.frame,roughness:.5,metalness:.4}),paver:new qt({color:16777215,roughness:.95}),spruce:new qt({color:16777215,roughness:1,vertexColors:!0}),trunk:new qt({color:16777215,roughness:.9,vertexColors:!0}),leaf:new qt({color:tn.birchLeaf.clone(),roughness:1,vertexColors:!0}),bush:new qt({color:tn.bush.clone(),roughness:1,vertexColors:!0}),twig:new qt({color:16777215,roughness:.85,vertexColors:!0}),haze:new qt({color:Lt("#B9B2AA"),roughness:1,transparent:!0,opacity:.34,depthWrite:!1}),office:new rs({color:tn.yellow,transparent:!0,opacity:0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4}),roofSnow:new qt({color:tn.snow,roughness:.9,transparent:!0,opacity:0}),soffit:new qt({color:tn.soffit,roughness:.9}),sill:new qt({color:tn.sill,roughness:.4,metalness:.5}),chrome:new qt({color:Lt("#D2D5DA"),roughness:.25,metalness:.9}),lamp:new qt({color:Lt("#FFF0D8"),emissive:tn.warm,emissiveIntensity:0,roughness:.5}),film:new qt({color:Lt("#DCE5EA"),roughness:.12,metalness:.1,transparent:!0,opacity:.32,depthWrite:!1}),bag:new qt({color:Lt("#E6E2DA"),roughness:.9}),truck:new qt({color:16777215,roughness:.5,metalness:.15,vertexColors:!0})};s0(N.block),r0(N.plaster),a0(N.metal),N.plinth.clippingPlanes=N.plaster.clippingPlanes;{let R=document.createElement("canvas");R.width=64,R.height=8;let G=R.getContext("2d");G.fillStyle="#808080",G.fillRect(0,0,64,8),G.fillStyle="#9a9a9a",G.fillRect(30,0,4,8);let H=new Nr(R);H.wrapS=H.wrapT=Fs,N.metal.bumpMap=H,N.metal.bumpScale=.6}let rt=u==="low"?80:140,Mt=new Yi(640,640,rt,rt),$t=(R,G)=>{let H=Math.hypot(R,G),W=ui.smoothstep(H,26,70);return(Math.sin(R*.04)*Math.cos(G*.045)*3+Math.sin(R*.09+G*.06)*1.1)*W};{let R=Mt.attributes.position.array,G=Mt.attributes.normal.array,H=rt+1;for(let W=0;W<R.length;W+=3){let vt=R[W],Ft=-R[W+1];R[W+1]=$t(vt,Ft),R[W+2]=Ft}for(let W=0;W<H;W++)for(let vt=0;vt<H;vt++){let Ft=W*H+vt,Vt=vt>0?Ft-1:Ft,pe=vt<rt?Ft+1:Ft,ee=W>0?Ft-H:Ft,ot=W<rt?Ft+H:Ft,Ht=(R[pe*3+1]-R[Vt*3+1])/(R[pe*3]-R[Vt*3]),Kt=(R[ot*3+1]-R[ee*3+1])/(R[ot*3+2]-R[ee*3+2]),st=1/Math.sqrt(Ht*Ht+1+Kt*Kt);G[Ft*3]=-Ht*st,G[Ft*3+1]=st,G[Ft*3+2]=-Kt*st}}let $=new qt({color:tn.grassDry.clone(),roughness:1});o0($);let Et=new Le(Mt,$);Et.receiveShadow=!0,p.add(Et);let Qt=(R,G)=>{let H=document.createElement("canvas");H.width=H.height=G;let W=H.getContext("2d"),vt=W.createRadialGradient(G/2,G/2,0,G/2,G/2,G/2);return R.forEach(([Ft,Vt])=>vt.addColorStop(Ft,Vt)),W.fillStyle=vt,W.fillRect(0,0,G,G),new Nr(H)},de=Qt([[0,"rgba(0,0,0,0.55)"],[.15,"rgba(0,0,0,0.5)"],[1,"rgba(0,0,0,0)"]],128),bt=Qt([[0,"rgba(255,200,130,1)"],[.35,"rgba(255,170,90,0.35)"],[1,"rgba(255,150,70,0)"]],64),ve=Qt([[0,"rgba(255,255,255,1)"],[1,"rgba(255,255,255,0)"]],32),Ue=new Le(new Yi(1,1),new rs({map:de,transparent:!0,depthWrite:!1,opacity:0,polygonOffset:!0,polygonOffsetFactor:-3}));Ue.rotation.x=-Math.PI/2,Ue.position.y=.02,p.add(Ue);let ce=[new rs({color:Lt("#3E5548"),fog:!0}),new rs({color:Lt("#6E8584"),fog:!0})],We=[Lt("#3E5548"),Lt("#738A88")],en=new Le(Vd(190,8,7,3,260),ce[0]),rn=new Le(Vd(290,16,12,9,200),ce[1]);p.add(en,rn),p.children.forEach(R=>{R.isMesh&&nt(R)});let me=new He(1,1,1),En=new In(.5,.5,1,12),Dn=[Gd(1),Gd(2)],dn=jp(5),Kn=iu(7,7,.17,.13,.6),Xn=iu(11,4,.35,.42,.3),ti=t0(9),ei=iu(13,5,.15,.12,.62),zt=new si,X=null,Jn=[];{let R=u==="low"?80:u==="medium"?120:170,G=new Ni(Dn[0],N.spruce,R),H=new Ni(dn,N.trunk,40),W=new Ni(Kn,N.leaf,40),vt=new Ni(ti,N.twig,40),Ft=new Ni(ei,N.haze,40),Vt=ho(17),pe=0,ee=0;for(let ot=0;ot<R*2&&pe<R;ot++){let Ht=Vt()*Math.PI*2,Kt=38+Math.pow(Vt(),.7)*95,st=Math.sin(Ht),xt=Math.cos(Ht);if(xt>.15&&Kt<110)continue;let ae=st*Kt,gt=xt*Kt,Ct=$t(ae,gt);if(Vt()<.18&&ee<40&&Kt<80){let yt=9+Vt()*5;zt.position.set(ae,Ct,gt),zt.scale.set(yt,yt,yt),zt.rotation.set(0,Vt()*6,0),zt.updateMatrix(),H.setMatrixAt(ee,zt.matrix),W.setMatrixAt(ee,zt.matrix),vt.setMatrixAt(ee,zt.matrix),Ft.setMatrixAt(ee,zt.matrix),ee++;continue}let fe=11+Vt()*10;zt.position.set(ae,Ct-.3,gt),zt.scale.set(fe*(.9+Vt()*.3),fe,fe*(.9+Vt()*.3)),zt.rotation.set(0,Vt()*6,0),zt.updateMatrix(),G.setMatrixAt(pe++,zt.matrix)}G.count=pe,H.count=ee,W.count=ee,vt.count=ee,Ft.count=ee,vt.visible=Ft.visible=!1,p.add(G,H,W,vt,Ft),X=W,Jn=[vt,Ft],[G,H,W].forEach(nt)}let ln={uTime:{value:0},uWind:{value:u==="low"?0:1},uZone:{value:[0,0,1,1]},uZoneK:{value:0},uHouse:{value:[0,0,1,1]},uHouseK:{value:0},uSnow:{value:0},uGrow:{value:1},uPath:{value:[0,0,.1,.1]},uPathK:{value:0}},xn=new qt({color:Lt("#FFFFFF"),roughness:.95,side:zi});l0(xn,ln);let At=s?5e3:26e3,Fn={high:At,medium:s?At:Math.round(At*.55),low:s?2200:2500},Me=Qp();{let R=Me.attributes.normal;for(let G=0;G<R.count;G++)R.setXYZ(G,0,1,0)}let oe=new Ni(Me,xn,At);{let R=ho(99),G=new Bt,H=[Lt("#7C9457"),Lt("#718C4E"),Lt("#87995D"),Lt("#93A062"),Lt("#6A8449")];for(let W=0;W<At;W++){let vt,Ft,Vt=s?30:34,pe=s?-19:-21,ee=s?35:38,ot=s?12:14,Ht=s?16:22;if(W%3)vt=(R()-.5)*Vt,Ft=pe+R()*ee;else{let st=R()*6.283,xt=ot+R()*Ht;vt=Math.cos(st)*xt,Ft=Math.sin(st)*xt}let Kt=.8+R()*.5;zt.position.set(vt,$t(vt,Ft),Ft),zt.rotation.set((R()-.5)*.3,R()*6.28,0),zt.scale.set(Kt,Kt*(.75+R()*.5),Kt),zt.updateMatrix(),oe.setMatrixAt(W,zt.matrix),oe.setColorAt(W,G.copy(H[R()*H.length|0]).multiplyScalar(.94+R()*.14))}oe.count=Fn[u],oe.frustumCulled=!1,oe.receiveShadow=!0,p.add(oe),nt(oe)}class T{constructor(G,H,W,vt,Ft){Ft=Ft||{},this.items=W,this.mode=vt,this.d=Ft.d||.12,this.h=Ft.h||1.6,this.mesh=new Ni(G,H,Math.max(1,W.length)),this.mesh.count=W.length,this.mesh.instanceMatrix.setUsage(Fl),this.mesh.castShadow=Ft.cast!==!1,this.mesh.receiveShadow=Ft.receive!==!1,this.mesh.frustumCulled=!1,Ft.colors&&W.forEach((Vt,pe)=>this.mesh.setColorAt(pe,Vt.c)),this.last=-1,this.update(0,!0)}update(G,H){if(!H&&Math.abs(G-this.last)<1e-5)return!1;this.last=G;let W=this.d,vt=this.items,Ft=this.mode,Vt=!1,pe=!1;for(let ee=0;ee<vt.length;ee++){let ot=vt[ee],Ht=Wn((G-ot.t*(1-W))/W),Kt=Ht<=.001?0:Ht>=1?2:1;if(Kt!==0&&(Vt=!0),!(!H&&Kt!==1&&ot._s===Kt)){if(ot._s=Kt,pe=!0,Ht<=.001)zt.scale.set(0,0,0),zt.position.set(ot.x,ot.y,ot.z),zt.rotation.set(0,0,0);else if(zt.rotation.set(ot.rx||0,ot.ry||0,ot.rz||0,"YXZ"),Ft==="drop"){let st=uo(Math.min(1,Ht/.8)),xt=Ht>.72?Math.sin((Ht-.72)/.28*Math.PI)*.06:0;zt.position.set(ot.x,ot.y+(1-st)*this.h-ot.sy*xt/2,ot.z),zt.scale.set(ot.sx*(1+xt*.4),ot.sy*(1-xt),ot.sz*(1+xt*.4))}else if(Ft==="grow"){let st=uo(Ht);zt.position.set(ot.x,ot.y-ot.sy/2+ot.sy*st/2,ot.z),zt.scale.set(ot.sx,Math.max(1e-4,ot.sy*st),ot.sz)}else if(Ft==="growBase"){let st=d0(Ht);zt.position.set(ot.x,ot.y,ot.z),zt.scale.set(ot.sx*st,ot.sy*st,ot.sz*st)}else if(Ft==="screw"){let st=uo(Ht);zt.position.set(ot.x,ot.y+(1-st)*this.h,ot.z),zt.rotation.y=(1-st)*14,zt.scale.set(ot.sx,ot.sy,ot.sz)}else if(Ft==="slideX"){let st=uo(Ht);zt.position.set(ot.x-ot.sx/2+ot.sx*st/2,ot.y,ot.z),zt.scale.set(Math.max(1e-4,ot.sx*st),ot.sy,ot.sz)}else{let st=d0(Ht);zt.position.set(ot.x,ot.y,ot.z),zt.scale.set(ot.sx*st,ot.sy*st,ot.sz*st)}zt.updateMatrix(),this.mesh.setMatrixAt(ee,zt.matrix)}}return pe&&(this.mesh.instanceMatrix.needsUpdate=!0),this.mesh.visible=Vt,!0}}let w=null,F={},K={},ft={},ut=1,dt=R=>(R-Pi/2)/1e3*ut,et=R=>(R-xi/2)/1e3*ut,ht=new Set([me,En,Me,dn,Kn,Xn,ti,ei,...Dn]);function Nt(R,G,H,W,vt){let Ft=[],Vt=R,pe=vt.slice().sort((ot,Ht)=>ot[0]-Ht[0]);for(let ot of pe)ot[1]<=Vt||ot[0]>=G||(ot[0]>Vt&&Ft.push([Vt,ot[0]]),Vt=Math.max(Vt,ot[1]));Vt<G&&Ft.push([Vt,G]);let ee=[];for(let[ot,Ht]of Ft){let Kt=ot,st=R+W+Math.ceil((Kt-R-W)/H+1e-6)*H;for(st-Kt<.08*H&&(st+=H);Kt<Ht-1e-4;){let xt=Math.min(st,Ht);xt-Kt>.02&&ee.push([Kt,xt]),Kt=xt,st+=H}}return ee}let B=R=>R==="d"?[0,8]:R==="wh"?[5,8]:[3,8];function mt(R){w&&(p.remove(w),w.traverse(gt=>{gt.geometry&&!ht.has(gt.geometry)&&gt.geometry.dispose(),gt.isInstancedMesh&&gt.dispose()})),ut=R,w=new qe,F={},K={},ft={};let G=Pi/1e3*ut,H=xi/1e3*ut,W=bi/1e3*ut,vt={N:{fixed:"z",c:et(bi/2)},S:{fixed:"z",c:et(xi-bi/2)},W:{fixed:"x",c:dt(bi/2)},E:{fixed:"x",c:dt(Pi-bi/2)}};{let Ct=[[-G/2,-H/2],[G/2,-H/2],[G/2,H/2],[-G/2,H/2]],fe=[],yt=[];Ct.forEach(([Ee,ge],ue)=>{let Jt=Math.sign(Ee),Tt=Math.sign(ge);[[Ee+Jt*1.2,ge],[Ee,ge+Tt*1.2]].forEach(([le,Ie],Se)=>{let _e=(ue*2+Se)/8;fe.push({x:le,y:.3,z:Ie,sx:.06,sy:.6,sz:.06,t:_e}),yt.push({x:le,y:.62,z:Ie,sx:.07,sy:.06,sz:.07,t:_e})})}),F.stake=new T(me,N.wood,fe,"grow",{d:.3}),F.stakeTip=new T(me,N.yellow,yt,"pop",{d:.3});let Dt=.5,Yt=.014;F.string=new T(me,N.yellow,[{x:0,y:Dt,z:-H/2,sx:G+2*1.2,sy:Yt,sz:Yt,t:.2},{x:G/2,y:Dt,z:0,sx:Yt,sy:Yt,sz:H+2*1.2,t:.4},{x:0,y:Dt,z:H/2,sx:G+2*1.2,sy:Yt,sz:Yt,t:.6},{x:-G/2,y:Dt,z:0,sx:Yt,sy:Yt,sz:H+2*1.2,t:.8}],"slideX",{d:.35,cast:!1}),F.lime=new T(me,new rs({color:15987178}),[{x:0,y:.012,z:-H/2,sx:G,sy:.01,sz:.05,t:.3},{x:G/2,y:.012,z:0,sx:.05,sy:.01,sz:H,t:.5},{x:0,y:.012,z:H/2,sx:G,sy:.01,sz:.05,t:.7},{x:-G/2,y:.012,z:0,sx:.05,sy:.01,sz:H,t:.9}],"slideX",{d:.4,cast:!1}),ft.dimW=new I(-G*.3,.5,H/2+1.2+.2),ft.dimD=new I(G/2+1.2+.2,.5,0),ft.found=new I(G/2,ze,H/2)}K.earth=new Le(new Yi(G+3,H+3),N.earth),K.earth.rotation.x=-Math.PI/2,K.earth.position.y=.015,K.earth.receiveShadow=!0,w.add(K.earth),K.sand=new Le(me,N.sand),K.sand.receiveShadow=!0,w.add(K.sand);{let gt=[],Ct=1.2*ut,fe=.6*ut,yt=G+.3,Dt=H+.3,Yt=Math.ceil(yt/Ct)+1,Ee=Math.ceil(Dt/fe);for(let ge=0;ge<Yt;ge++)for(let ue=0;ue<Ee;ue++){let Jt=ue%2*Ct*.5,Tt=Math.max(-yt/2,-yt/2+ge*Ct-Jt),le=Math.min(-yt/2+(ge+1)*Ct-Jt,yt/2);if(le-Tt<.05)continue;let Ie=-Dt/2+ue*fe,Se=Math.min(Ie+fe,Dt/2),_e=(Tt+le)/2,Ge=(Ie+Se)/2;gt.push({x:_e,y:.21,z:Ge,sx:le-Tt-.015,sy:.1,sz:Se-Ie-.015,t:Wn((_e+yt/2)/yt*.75+(Ge+Dt/2)/Dt*.25)})}F.xps=new T(me,N.xps,gt,"drop",{d:.12,h:1.2})}K.slab=new Le(me,N.concrete),K.slab.castShadow=K.slab.receiveShadow=!0,w.add(K.slab);{let gt=[],Ct=[],fe=(ue,Jt,Tt,le,Ie)=>{let Se=Math.hypot(Tt-ue,le-Jt),_e=Math.max(1,Math.round(Se/Ie));for(let Ge=0;Ge<=_e;Ge++)Ct.push([yn(ue,Tt,Ge/_e),yn(Jt,le,Ge/_e)])},yt=G/2-W/2,Dt=H/2-W/2;fe(-yt,-Dt,yt,-Dt,2.1*ut),fe(-yt,Dt,yt,Dt,2.1*ut),fe(-yt,-Dt,-yt,Dt,2.1*ut),fe(yt,-Dt,yt,Dt,2.1*ut),fe(dt(8750),-Dt,dt(8750),Dt,2.1*ut),fe(-yt,et(3350),dt(8750),et(3350),2.1*ut);let Yt=new Set;Ct.forEach(([ue,Jt])=>{let Tt=Math.round(ue*4)+":"+Math.round(Jt*4);Yt.has(Tt)||(Yt.add(Tt),gt.push({x:ue,y:.15-1.4,z:Jt,sx:.12,sy:2.8,sz:.12,t:Wn((ue+G/2)/G*.7+(Jt+H/2)/H*.3)}))}),F.piles=new T(En,N.pile,gt,"screw",{d:.1,h:2.6});let Ee=.25,ge=.3;F.grill=new T(me,N.concrete,[{x:0,y:Ee,z:-Dt,sx:G,sy:ge,sz:W,t:0},{x:yt,y:Ee,z:0,sx:W,sy:ge,sz:H,t:.2},{x:0,y:Ee,z:Dt,sx:G,sy:ge,sz:W,t:.4},{x:-yt,y:Ee,z:0,sx:W,sy:ge,sz:H,t:.6},{x:dt(8750),y:Ee,z:0,sx:.3*ut,sy:ge,sz:H-W,t:.8},{x:(dt(8750)-yt)/2,y:Ee,z:et(3350),sx:dt(8750)+yt,sy:ge,sz:.3*ut,t:.9}],"slideX",{d:.35}),K.floor=new Le(me,N.concrete),K.floor.castShadow=K.floor.receiveShadow=!0,w.add(K.floor)}K.office=new Le(new Yi(1,1),N.office),K.office.rotation.x=-Math.PI/2,K.office.position.set((dt(fo[0])+dt(fo[2]))/2,ze+.012,(et(fo[1])+et(fo[3]))/2),K.office.scale.set(dt(fo[2])-dt(fo[0]),et(fo[3])-et(fo[1]),1),w.add(K.office),ft.office=K.office.position.clone().setY(ze+.3);let Ft=[],Vt=[],pe=(gt,Ct)=>new Bt(tn.block).multiplyScalar(.93+.09*hr(gt*.013+Ct*7.7));for(let gt=0;gt<Fo;gt++){let Ct=ze+gt*Ui+Ui/2,fe=gt%2===1;for(let yt of["N","S","W","E"]){let Dt=vt[yt],Yt,Ee;yt==="N"||yt==="S"?(Yt=fe?bi:0,Ee=fe?Pi-bi:Pi):(Yt=fe?0:bi,Ee=fe?xi:xi-bi);let ge=[],ue=[];qd.filter(Jt=>Jt[0]===yt).forEach(Jt=>{let[Tt,le]=B(Jt[3]);gt>=Tt&&gt<=le&&ge.push([Jt[1],Jt[2]]),gt===le+1&&ue.push([Jt[1]-250,Jt[2]+250])}),Nt(Yt,Ee,600,fe?300:0,ge.concat(ue)).forEach(([Jt,Tt])=>{let le=(Jt+Tt)/2,Ie=(Tt-Jt)/1e3*ut,Se=yt==="N"?le/Pi*.25:yt==="E"?.25+le/xi*.25:yt==="S"?.5+(1-le/Pi)*.25:.75+(1-le/xi)*.25,_e=Wn((gt+Se*.9)/(Fo+.2)),Ge=Dt.fixed==="z"?{x:dt(le),y:Ct,z:Dt.c,sx:Ie-.01,sy:Ui-.01,sz:W,t:_e}:{x:Dt.c,y:Ct,z:et(le),sx:W,sy:Ui-.01,sz:Ie-.01,t:_e};Ge.c=pe(le+yt.charCodeAt(0)*97,gt),Ft.push(Ge)}),ue.forEach(([Jt,Tt])=>{let le=(Jt+Tt)/2,Ie=(Tt-Jt)/1e3*ut,Se=Dt.fixed==="z"?{x:dt(le),y:Ct,z:Dt.c,sx:Ie,sy:Ui,sz:W*.98}:{x:Dt.c,y:Ct,z:et(le),sx:W*.98,sy:Ui,sz:Ie};Se.t=Vt.length%13/13,Vt.push(Se)})}Sy.forEach((yt,Dt)=>{let Yt=yt[2]-yt[0]>yt[3]-yt[1],Ee=Yt?yt[0]:yt[1],ge=Yt?yt[2]:yt[3],ue=Yt?(yt[1]+yt[3])/2:(yt[0]+yt[2])/2,Jt=[];by.forEach(Tt=>{Tt[0]==="h"!==Yt||Math.abs(Tt[3]-ue)>60||gt<=8&&Jt.push([Tt[1],Tt[1]+Tt[2]])}),Nt(Ee,ge,600,fe?300:0,Jt).forEach(([Tt,le])=>{let Ie=(Tt+le)/2,Se=(le-Tt)/1e3*ut,_e=Wn((gt+.95)/(Fo+.2)),Ge=Yt?{x:dt(Ie),y:Ct,z:et(ue),sx:Se-.01,sy:Ui-.01,sz:.1*ut,t:_e}:{x:dt(ue),y:Ct,z:et(Ie),sx:.1*ut,sy:Ui-.01,sz:Se-.01,t:_e};Ge.c=pe(Ie+Dt*31,gt).multiplyScalar(1.02),Ft.push(Ge)})})}F.walls=new T(me,N.block,Ft,"drop",{d:.06,h:1.4,colors:!0}),F.lintel=new T(me,N.concrete,Vt,"drop",{d:.25,h:.8});{let gt=ze+Fo*Ui+Oo/2;F.belt=new T(me,N.concrete,[{x:0,y:gt,z:et(bi/2),sx:G,sy:Oo,sz:W,t:0},{x:dt(Pi-bi/2),y:gt,z:0,sx:W,sy:Oo,sz:H-2*W,t:.25},{x:0,y:gt,z:et(xi-bi/2),sx:G,sy:Oo,sz:W,t:.5},{x:dt(bi/2),y:gt,z:0,sx:W,sy:Oo,sz:H-2*W,t:.75}],"grow",{d:.3}),ft.belt=new I(dt(Pi-bi/2),gt+.2,et(xi-bi/2)),ft.walls=new I(dt(Pi*.62),ze+1.6,et(xi))}{let gt=[];for(let Ct=0;Ct<12;Ct++){let fe=xi/2e3*ut-(Ct+1)*Ui/Math.tan(Ii)-.05;if(fe<.15)break;let yt=nr+Ct*Ui+Ui/2;for(let Dt of[dt(bi/2),dt(Pi-bi/2)])Nt(-fe*1e3,fe*1e3,600*ut,Ct%2?300*ut:0,[]).forEach(([Yt,Ee])=>{gt.push({x:Dt,y:yt,z:(Yt+Ee)/2e3,sx:W,sy:Ui-.01,sz:(Ee-Yt)/1e3-.01,t:Wn(Ct/11+(Dt>0?.04:0)),c:pe(Yt+Dt*7,Ct+20)})})}F.gable=new T(me,N.block,gt,"drop",{d:.12,h:1,colors:!0})}let ee=xi/2e3*ut,ot=(ee+Hi)/Math.cos(Ii),Ht=-G/2-Hi,Kt=G/2+Hi,st=nr+ee*Math.tan(Ii),xt=st-(ee+Hi)*Math.tan(Ii),ae=(gt,Ct)=>{let fe=gt*(ee+Hi)/2;return{y:st-(ee+Hi)/2*Math.tan(Ii)+Math.cos(Ii)*Ct,z:fe+gt*Math.sin(Ii)*Ct}};{let gt=[],Ct=[],fe=[],yt=[],Dt=[];for(let Jt of[1,-1]){let Tt=Math.round((Kt-Ht)/.6);for(let _e=0;_e<=Tt;_e++){let Ge=yn(Ht+.05,Kt-.05,_e/Tt),Ke=ae(Jt,.1);gt.push({x:Ge,y:Ke.y,z:Ke.z,sx:.06,sy:.2,sz:ot,rx:Jt*Ii,t:Wn(_e/Tt*.85+(Jt<0?.1:0))})}let le=.5,Ie=Math.ceil((Kt-Ht)/le);for(let _e=0;_e<Ie;_e++){let Ge=Ht+_e*le,Ke=Math.min(Ge+le,Kt),Yn=Wn(_e/Ie*.9+(Jt<0?.06:0)),Ve=ae(Jt,.215),Rn=ae(Jt,.245),Pn=ae(Jt,.27);Ct.push({x:(Ge+Ke)/2,y:Ve.y,z:Ve.z,sx:Ke-Ge-.004,sy:.02,sz:ot+.06,rx:Jt*Ii,t:Yn}),fe.push({x:Ke,y:Rn.y,z:Rn.z,sx:.05,sy:.055,sz:ot+.06,rx:Jt*Ii,t:Yn}),yt.push({x:(Ge+Ke)/2,y:Pn.y+.02,z:Pn.z,sx:Ke-Ge,sy:.08,sz:ot-.35,rx:Jt*Ii,t:0})}let Se=.9;for(let _e of[0,.1]){let Ge=Jt*(ee+Hi-(Se+_e)*Math.cos(Ii)),Ke=xt+(Se+_e)*Math.sin(Ii)+.3;Dt.push({x:0,y:Ke-.02,z:Ge,sx:G*.9,sy:.018,sz:.018,t:0})}}F.rafters=new T(me,N.wood,gt,"drop",{d:.15,h:1.2}),F.metal=new T(me,N.metal,Ct,"drop",{d:.14,h:1.6}),F.ribs=new T(me,N.rib,fe,"drop",{d:.14,h:1.6,cast:!1}),F.roofSnow=new T(me,N.roofSnow,yt,"pop",{d:.01,cast:!1}),F.guards=new T(me,N.frame,Dt,"pop",{d:1,cast:!1});let Yt=[],Ee=[],ge=[],ue=[];for(let Jt of[1,-1]){Yt.push({x:0,y:xt+.08,z:Jt*(ee+Hi+.02),sx:Kt-Ht+.06,sy:.24,sz:.04,t:0}),Ee.push({x:0,y:xt-.03,z:Jt*(ee+Hi/2+.03),sx:Kt-Ht,sy:.02,sz:Hi-.02,t:0}),ge.push({x:0,y:xt+.02,z:Jt*(ee+Hi+.12),sx:Kt-Ht+.1,sy:.12,sz:.14,t:0});for(let Tt of[-1,1])ue.push({x:Tt*(G/2+.15),y:(xt+.02)/2,z:Jt*(ee+Hi+.12),sx:.09,sy:xt+.02,sz:.09,t:0})}for(let Jt of[Ht-.02,Kt+.02])for(let Tt of[1,-1]){let le=ae(Tt,.1);Yt.push({x:Jt,y:le.y,z:le.z,sx:.04,sy:.28,sz:ot+.05,rx:Tt*Ii,t:0});let Ie=ae(Tt,-.02);Ee.push({x:Jt+Math.sign(Jt)*-.25,y:Ie.y,z:Ie.z,sx:.48,sy:.02,sz:ot,rx:Tt*Ii,t:0})}F.fascia=new T(me,N.frame,Yt,"pop",{d:1}),F.soffit=new T(me,N.soffit,Ee,"pop",{d:1,cast:!1}),F.gutter=new T(me,N.frame,ge,"pop",{d:1,cast:!1}),F.pipes=new T(En,N.frame,ue,"grow",{d:1}),K.ridge=new Le(me,N.metal),K.ridge.position.set(0,st+.26,0),K.ridge.rotation.x=Math.PI/4,K.ridge.userData.size=[Kt-Ht,.24,.24],K.ridge.castShadow=!0,w.add(K.ridge),ft.roof=new I(-G*.18,st-.6,ee*.45)}{let gt=[],Ct=[],fe=[],yt=[],Dt=[],Yt=[],Ee=[];qd.forEach(([ge,ue,Jt,Tt])=>{let[le,Ie]=B(Tt),Se=ze+le*Ui,_e=ze+(Ie+1)*Ui,Ge=(ue+Jt)/2,Ke=(Jt-ue)/1e3*ut,Yn=vt[ge],Ve=ge==="N"||ge==="W"?-1:1,Rn=W*.12*Ve,Pn=.065,Nn=(hs,qs,Ys)=>Yn.fixed==="z"?{x:dt(Ge)+hs,y:qs,z:Yn.c+(Ys===void 0?Rn:Ys)}:{x:Yn.c+(Ys===void 0?Rn:Ys),y:qs,z:et(Ge)+hs},qn=(hs,qs,Ys)=>Yn.fixed==="z"?{sx:hs,sy:qs,sz:Ys||.1}:{sx:Ys||.1,sy:qs,sz:hs},mi=Wn(gt.length/80),Ws=(hs,qs,Ys,tc)=>gt.push(Object.assign(Nn(hs,qs),qn(Ys,tc),{t:mi}));Ws(0,_e-Pn/2,Ke,Pn),Ws(0,Se+Pn/2,Ke,Pn),Ws(-Ke/2+Pn/2,(Se+_e)/2,Pn,_e-Se),Ws(Ke/2-Pn/2,(Se+_e)/2,Pn,_e-Se),Tt!=="d"&&Ke>1.1&&Ws(0,(Se+_e)/2,Pn*.8,_e-Se),Tt==="w"&&Ws(0,Se+(_e-Se)*.72,Ke,Pn*.7),Tt==="d"&&Ke>1.2&&Ws(0,(Se+_e)/2,Pn,_e-Se);let Xs=Object.assign(Nn(0,(Se+_e)/2),qn(Ke-.06,_e-Se-.06,.03),{t:mi,door:Tt==="d"&&Ke<1.2});if(Xs.door?yt.push(Xs):(Tt==="d"&&(Xs.terraceDoor=!0),ge==="S"&&Tt==="w"&&(Xs.southWin=Ke),Ct.push(Xs)),Tt!=="d"&&fe.push(Object.assign(Nn(0,Se-.02,Ve*(W/2+.11)),qn(Ke+.1,.03,.2),{t:mi})),Xs.door){Dt.push(Object.assign(Nn(Ke*.36,ze+1.05,Rn+Ve*.06),qn(.04,.45,.04),{t:mi}));for(let hs of[-1,1])Ee.push(Object.assign(Nn(hs*(Ke/2+.35),ze+2.05,Ve*(W/2+.12)),qn(.14,.26,.14),{t:mi})),Yt.push(Object.assign(Nn(hs*(Ke/2+.35),ze+1.95,Ve*(W/2+.17)),qn(.09,.12,.05),{t:mi}))}Tt==="d"&&Ke>1.2&&(Ee.push(Object.assign(Nn(Ke/2+.4,ze+2.05,Ve*(W/2+.12)),qn(.14,.26,.14),{t:mi})),Yt.push(Object.assign(Nn(Ke/2+.4,ze+1.95,Ve*(W/2+.17)),qn(.09,.12,.05),{t:mi})))}),F.frames=new T(me,N.frame,gt,"pop",{d:.2}),F.glass=new T(me,N.glass,Ct,"pop",{d:.2,cast:!1}),F.door=new T(me,N.frame,yt,"pop",{d:.5}),F.handle=new T(me,N.chrome,Dt,"pop",{d:.5,cast:!1}),F.sill=new T(me,N.sill,fe,"pop",{d:.3}),F.lampBody=new T(me,N.frame,Ee,"pop",{d:.5,cast:!1}),F.lamp=new T(me,N.lamp,Yt,"pop",{d:.5,cast:!1}),K.glows=new qe,Ct.concat(Yt).forEach((ge,ue)=>{let Jt=ue>=Ct.length,Tt=new ma(new wo({map:bt,color:16777215,transparent:!0,opacity:0,depthWrite:!1,blending:ao,fog:!1})),le=Jt?1.4:Math.max(ge.sx,ge.sz,.8)*2.2;Tt.scale.set(le,le*.9,1),Tt.position.set(ge.x,ge.y,ge.z),Tt.userData.lamp=Jt,K.glows.add(Tt)}),w.add(K.glows)}{let gt=W/2+.035,Ct=.07,fe=[],yt=[];for(let Yt of["N","S","W","E"]){let Ee=vt[Yt],ge=Yt==="N"||Yt==="W"?-1:1,ue=Yt==="N"||Yt==="S",Jt=ue?-Ct*1e3/ut:bi,Tt=ue?Pi+Ct*1e3/ut:xi-bi,le=qd.filter(Se=>Se[0]===Yt),Ie=[0,3,5,9,Fo];for(let Se=0;Se<Ie.length-1;Se++){let _e=Ie[Se],Ge=Ie[Se+1],Ke=[];le.forEach(Yn=>{let[Ve,Rn]=B(Yn[3]);Ve<Ge&&Rn+1>_e&&Ke.push([Yn[1],Yn[2]])}),Nt(Jt,Tt,1e9,0,Ke).forEach(([Yn,Ve])=>{let Rn=(Yn+Ve)/2,Pn=(Ve-Yn)/1e3*ut,Nn=ze+_e*Ui+(_e===0?.04:0),qn=ze+Ge*Ui+(Ge===Fo?Oo:0);fe.push(ue?{x:dt(Rn),y:(Nn+qn)/2,z:Ee.c+ge*gt,sx:Pn,sy:qn-Nn,sz:Ct}:{x:Ee.c+ge*gt,y:(Nn+qn)/2,z:et(Rn),sx:Ct,sy:qn-Nn,sz:Pn})})}le.forEach(([,Se,_e,Ge])=>{let[Ke,Yn]=B(Ge),Ve=ze+Ke*Ui,Rn=ze+(Yn+1)*Ui,Pn=W*.38,Nn=Ee.c+ge*(W/2-Pn/2+.035);for(let Ws of[Se,_e])fe.push(ue?{x:dt(Ws),y:(Ve+Rn)/2,z:Nn,sx:.03,sy:Rn-Ve,sz:Pn}:{x:Nn,y:(Ve+Rn)/2,z:et(Ws),sx:Pn,sy:Rn-Ve,sz:.03});let qn=(Se+_e)/2,mi=(_e-Se)/1e3*ut;fe.push(ue?{x:dt(qn),y:Rn-.015,z:Nn,sx:mi,sy:.03,sz:Pn}:{x:Nn,y:Rn-.015,z:et(qn),sx:Pn,sy:.03,sz:mi})}),yt.push(ue?{x:0,y:ze/2+.02,z:Ee.c+ge*gt,sx:G+2*Ct,sy:ze+.04,sz:Ct+.01}:{x:Ee.c+ge*gt,y:ze/2+.02,z:0,sx:Ct+.01,sy:ze+.04,sz:H}),yt.push(ue?{x:0,y:ze+.05,z:Ee.c+ge*(gt+.05),sx:G+2*Ct+.1,sy:.025,sz:.12}:{x:Ee.c+ge*(gt+.05),y:ze+.05,z:0,sx:.12,sy:.025,sz:H+.1})}for(let Yt of[dt(bi/2),dt(Pi-bi/2)]){let Ee=Yt<0?-1:1;for(let ge=0;ge<24;ge++){let ue=nr+ge*.125,Jt=xi/2e3*ut-(ge+1)*.125/Math.tan(Ii)+.06;if(Jt<.05)break;fe.push({x:Yt+Ee*gt,y:ue+.0625,z:0,sx:Ct,sy:.126,sz:Jt*2})}}let Dt=(Yt,Ee)=>{let ge=new Ni(me,Ee,Yt.length);return Yt.forEach((ue,Jt)=>{zt.position.set(ue.x,ue.y,ue.z),zt.rotation.set(0,0,0),zt.scale.set(ue.sx,ue.sy,ue.sz),zt.updateMatrix(),ge.setMatrixAt(Jt,zt.matrix)}),ge.castShadow=ge.receiveShadow=!0,ge.frustumCulled=!1,ge};K.plaster=Dt(fe,N.plaster),K.plinth=Dt(yt,N.plinth),w.add(K.plaster,K.plinth),ft.plaster=new I(dt(Pi),ze+1.9,et(xi*.3))}{let gt=[],Ct=dt(zr[0]),fe=dt(zr[2]),yt=et(zr[1]),Dt=et(zr[3]),Yt=Math.round((Dt-yt)/.15);for(let Ve=0;Ve<Yt;Ve++){let Rn=yt+(Ve+.5)*(Dt-yt)/Yt;gt.push({x:(Ct+fe)/2,y:ze-.06,z:Rn,sx:fe-Ct,sy:.04,sz:(Dt-yt)/Yt-.012,t:Ve/Yt,c:new Bt(tn.deck).multiplyScalar(.9+hr(Ve*3.3)*.2)})}for(let Ve=0;Ve<2;Ve++)gt.push({x:(Ct+fe)/2,y:(ze-.08)*(1-Ve*.5)/2,z:Dt+.17+Ve*.32,sx:1.8*ut,sy:(ze-.08)*(1-Ve*.5),sz:.32,t:1,c:tn.deck.clone()});F.deck=new T(me,N.deck,gt,"slideX",{d:.25,colors:!0});let Ee=[],ge=[],ue=ze-.04,Jt=.9,Tt=(Ct+fe)/2,le=.95*ut,Ie=(Ve,Rn,Pn,Nn,qn)=>{for(let mi=0;mi<=qn;mi++)Ee.push({x:yn(Ve,Pn,mi/qn),y:ue+Jt/2,z:yn(Rn,Nn,mi/qn),sx:.07,sy:Jt,sz:.07,t:mi/qn})};Ie(Ct+.05,Dt-.05,Tt-le,Dt-.05,3),Ie(Tt+le,Dt-.05,fe-.05,Dt-.05,2),Ie(Ct+.05,yt+.3,Ct+.05,Dt-.05,2);let Se=(Ve,Rn,Pn,Nn)=>{let qn=Math.hypot(Pn-Ve,Nn-Rn),mi=Math.atan2(Pn-Ve,Nn-Rn);Ee.push({x:(Ve+Pn)/2,y:ue+Jt,z:(Rn+Nn)/2,sx:.06,sy:.07,sz:qn,ry:mi,t:1}),ge.push({x:(Ve+Pn)/2,y:ue+Jt+.06,z:(Rn+Nn)/2,sx:.1,sy:.05,sz:qn,ry:mi,t:0})};Se(Ct+.05,Dt-.05,Tt-le,Dt-.05),Se(Tt+le,Dt-.05,fe-.05,Dt-.05),Se(Ct+.05,yt+.3,Ct+.05,Dt-.05),F.rail=new T(me,N.deck,Ee.map(Ve=>Object.assign(Ve,{c:tn.deck.clone().multiplyScalar(.85)})),"grow",{d:.3,colors:!0}),F.railSnow=new T(me,N.roofSnow,ge,"pop",{d:1,cast:!1}),K.deckBase=new Le(me,N.concrete),K.deckBase.position.set((Ct+fe)/2,(ze-.08)/2,(yt+Dt)/2),K.deckBase.userData.size=[fe-Ct-.1,ze-.08,Dt-yt-.1],K.deckBase.castShadow=K.deckBase.receiveShadow=!0,w.add(K.deckBase),ft.terrace=new I((Ct+fe)/2,ze+.1,Dt),L.position.set(dt(5600),ze+2.2,et(xi)+.6);let _e=dt(Uo[0]),Ge=dt(Uo[2]),Ke=et(Uo[1]),Yn=et(Uo[3]);F.porch=new T(me,N.concrete,[{x:(_e+Ge)/2,y:(ze-.02)/2,z:(Ke+Yn)/2,sx:Ge-_e,sy:ze-.02,sz:Yn-Ke,t:0},{x:(_e+Ge)/2,y:(ze-.2)/2,z:Ke-.17,sx:Ge-_e-.3,sy:ze-.2,sz:.34,t:.15},{x:(_e+Ge)/2,y:(ze-.3)/2,z:Ke-.47,sx:Ge-_e-.6,sy:ze-.3,sz:.3,t:.25}],"grow",{d:.4}),F.porchPost=new T(me,N.post,[{x:_e+.1,y:ze+1.25,z:Ke+.1,sx:.1,sy:2.5,sz:.1,t:.35},{x:Ge-.1,y:ze+1.25,z:Ke+.1,sx:.1,sy:2.5,sz:.1,t:.45}],"grow",{d:.4}),F.canopy=new T(me,N.metal,[{x:(_e+Ge)/2,y:ze+2.6,z:(Ke+Yn)/2-.15,sx:Ge-_e+.5,sy:.08,sz:Yn-Ke+.6,rx:-.12,t:0}],"pop",{d:1}),O.position.set((_e+Ge)/2,ze+2.2,Ke+.3),ft.porch=new I(Ge+.4,ze+2.6,Ke)}{let gt=G/2,Ct=H/2,fe=.03,yt=nr,Dt=nr+ee*Math.tan(Ii),Yt=[],Ee=(ue,Jt)=>{let Tt=new I(Jt[0]-ue[0],Jt[1]-ue[1],Jt[2]-ue[2]),le=Tt.length();Tt.normalize();let Ie=Math.max(1,Math.floor(le/.62));for(let Se=0;Se<Ie;Se++){let _e=(Se+.3)*(le/Ie),Ge=new I(ue[0],ue[1],ue[2]).addScaledVector(Tt,_e),Ke=Math.atan2(Tt.x,Tt.z),Yn=-Math.asin(ui.clamp(Tt.y,-1,1));Yt.push({x:Ge.x,y:Ge.y,z:Ge.z,sx:.04,sy:.04,sz:Math.min(.36,le/Ie*.6),ry:Ke,rx:Yn,t:0})}},ge=[[-gt,Ct],[gt,Ct],[gt,-Ct],[-gt,-Ct]];for(let ue=0;ue<4;ue++){let Jt=ge[ue],Tt=ge[(ue+1)%4];Ee([Jt[0],fe,Jt[1]],[Tt[0],fe,Tt[1]]),Ee([Jt[0],yt,Jt[1]],[Tt[0],yt,Tt[1]]),Ee([Jt[0],fe,Jt[1]],[Jt[0],yt,Jt[1]])}Ee([-gt,Dt,0],[gt,Dt,0]);for(let ue of[-gt,gt])Ee([ue,yt,-Ct],[ue,Dt,0]),Ee([ue,yt,Ct],[ue,Dt,0]);N.ghost=N.ghost||new rs({color:2369066,transparent:!0,opacity:.55,depthWrite:!1}),F.ghost=new T(me,N.ghost,Yt,"pop",{d:1,cast:!1,receive:!1}),K.ghost=F.ghost.mesh}Object.values(F).forEach(gt=>w.add(gt.mesh)),Ue.scale.set(G*1.9,H*2.1,1),p.add(w),Zt(),di(),typeof Gr!="undefined"&&(Gr.life={az:-6,pol:69,r:17.5+5*ut,ty:1.9,tx:dt(5300),tz:et(zr[3])-.6,abs:!0}),Zn.layout({Wm:G,Dm:H,terr:{x0:dt(zr[0]),x1:dt(zr[2]),z0:et(zr[1]),z1:et(zr[3]),y:ze-.04}}),ln.uZone.value=[0,0,G/2+4,H/2+4],ln.uHouse.value=[0,(-H/2-1.9+H/2+2.9)/2,G/2+.3,(H+4.8)/2],J=!0,Vs(!0)}let lt=null;function Zt(){lt&&p.remove(lt),lt=new qe;let R=Pi/1e3*ut,G=xi/1e3*ut,H=Math.max(14,R/2+8),W=-(G/2+12),vt=G/2+12.5,Ft=[],Vt=[],pe=[],ee=[dt(3500)-1.4,dt(3500)+1.4],ot=(Tt,le,Ie,Se,_e,Ge)=>{let Ke=Math.hypot(Ie-Tt,Se-le),Yn=Math.ceil(Ke/2.5),Ve=le===Se;for(let Rn=0;Rn<=Yn;Rn++){let Pn=Rn/Yn,Nn=yn(Tt,Ie,Pn),qn=yn(le,Se,Pn),mi=yn(_e,Ge,Pn);if(Ve&&le===W&&Nn>ee[0]&&Nn<ee[1]||Ft.push({x:Nn,y:.8,z:qn,sx:.08,sy:1.6,sz:.08,t:mi}),Rn===Yn)continue;let Xs=yn(Tt,Ie,(Rn+1)/Yn),hs=yn(le,Se,(Rn+1)/Yn),qs=(Nn+Xs)/2;if(Ve&&le===W&&qs>ee[0]-1.25&&qs<ee[1]+1.25)continue;for(let Go of[.35,1.2])Vt.push({x:qs,y:Go,z:(qn+hs)/2,sx:Ve?Math.abs(Xs-Nn):.04,sy:.05,sz:Ve?.04:Math.abs(hs-qn),t:mi});let Ys=Math.hypot(Xs-Nn,hs-qn),tc=Math.floor(Ys/.17);for(let Go=0;Go<tc;Go++){let Kd=(Go+.5)/tc,p0=yn(Nn,Xs,Kd),m0=yn(qn,hs,Kd),Jd=1.42+Go%2*.04;pe.push({x:p0+(Ve?0:.03),y:.12+Jd/2,z:m0+(Ve?.03:0),sx:Ve?.09:.02,sy:Jd,sz:Ve?.02:.09,t:Wn(mi+.01)})}}};ot(-H,vt,H,vt,0,.25),ot(H,vt,H,W,.25,.5),ot(H,W,-H,W,.5,.75),ot(-H,W,-H,vt,.75,1),F.fencePost=new T(me,N.post,Ft,"grow",{d:.05}),F.fenceRail=new T(me,N.post,Vt,"grow",{d:.05,cast:!1}),F.picket=new T(me,N.picket,pe,"grow",{d:.04});let Ht=[],Kt=et(Uo[1])-.75,st=0;for(let Tt=W+.3;Tt<Kt;Tt+=.54){for(let le of[-.27,.27])Ht.push({x:dt(3500)+le,y:.03,z:Tt,sx:.5,sy:.06,sz:.5,t:0,c:new Bt(tn.paver).multiplyScalar(.9+hr(st*1.7)*.18)});st++}Ht.forEach((Tt,le)=>Tt.t=le/Ht.length),F.paver=new T(me,N.paver,Ht,"drop",{d:.15,h:.5,cast:!1,colors:!0});let xt=[],ae=[];for(let Tt=0;Tt<4;Tt++){let le=yn(W+2,Kt-1,Tt/3),Ie=dt(3500)+(Tt%2?.85:-.85);xt.push({x:Ie,y:.3,z:le,sx:.1,sy:.6,sz:.1,t:Tt/4}),ae.push({x:Ie,y:.56,z:le,sx:.12,sy:.08,sz:.12,t:Tt/4})}F.bollard=new T(En,N.post,xt,"grow",{d:.4,cast:!1}),F.bollardTop=new T(En,N.lamp,ae,"pop",{d:.4,cast:!1}),K.bolGlow=new qe,ae.forEach(Tt=>{let le=new ma(new wo({map:bt,transparent:!0,opacity:0,depthWrite:!1,blending:ao,fog:!1}));le.scale.set(1.2,1.2,1),le.position.set(Tt.x,Tt.y,Tt.z),K.bolGlow.add(le)}),lt.add(K.bolGlow);let gt=[],Ct=[],fe=[],yt=[],Dt=[],Yt=[[-H+2.2,-3.5,9],[-H+3.5,W+4,11],[H-2.5,W+3,10.5],[-H+1.8,W+8.5,8],[H-1.8,-6.5,7.5],[-H+6.5,W+1.8,7],[1.5,W+2.2,9],[H-5,W+1.5,8]],Ee=[[H-3.2,-1.2,9],[-H+3.2,2.8,8.5],[R/2+3.4,W+4.5,9.5],[-H+2.6,vt-2.2,7.5],[H-2.4,4.6,8]];Bi={SP:Yt.slice(),BT:Ee.slice()},Yt.forEach(([Tt,le,Ie],Se)=>{let _e={x:Tt,y:0,z:le,sx:Ie*.95,sy:Ie,sz:Ie*.95,ry:Se*1.3,t:Se/Yt.length};(Se%2?Ct:gt).push(_e)}),Ee.forEach(([Tt,le,Ie],Se)=>{let _e={x:Tt,y:0,z:le,sx:Ie,sy:Ie,sz:Ie,ry:Se*2.1,t:Wn(.25+Se/Ee.length*.6)};fe.push(_e),yt.push(Object.assign({},_e))});let ge=[[-R/2-1.2,-G/2+1],[-R/2-1.3,2.5],[R/2+1.2,-2],[R/2+1.3,1.8],[dt(2e3),et(Uo[1])-.3],[dt(5200),et(Uo[1])-.2],[-H+1,vt-1],[H-1,vt-1.2],[H-1,0],[-H+1,-8],[dt(6500),G/2+1.1],[dt(9e3),G/2+1.2],[dt(11500),G/2+1.1]];ge.forEach(([Tt,le],Ie)=>{let Se=.9+hr(Ie*2.7)*.6;Dt.push({x:Tt,y:0,z:le,sx:Se,sy:Se*.85,sz:Se,ry:Ie,t:Wn(.4+Ie/ge.length*.55)})}),F.sprA=new T(Dn[0],N.spruce,gt,"growBase",{d:.3}),F.sprB=new T(Dn[1],N.spruce,Ct,"growBase",{d:.3}),F.birchT=new T(dn,N.trunk,fe,"growBase",{d:.3}),F.birchC=new T(Kn,N.leaf,yt,"growBase",{d:.3}),F.birchW=new T(ti,N.twig,yt.map(Tt=>Object.assign({},Tt)),"growBase",{d:.3,cast:!1}),F.birchH=new T(ei,N.haze,yt.map(Tt=>Object.assign({},Tt)),"growBase",{d:.3,cast:!1}),F.bush=new T(Xn,N.bush,Dt,"growBase",{d:.3});let ue=new Yi(H*2,vt-W);ue.rotateX(-Math.PI/2),K.lawn=new Le(ue,new qt({color:tn.grass.clone(),roughness:1,transparent:!0,opacity:0,polygonOffset:!0,polygonOffsetFactor:-1,depthWrite:!1})),K.lawn.position.set(0,.01,(W+vt)/2),K.lawn.receiveShadow=!0,lt.add(K.lawn);let Jt=new Le(new Yi(400,4.2),new qt({color:Lt("#BDB3A0"),roughness:1,polygonOffset:!0,polygonOffsetFactor:-1}));Jt.rotation.x=-Math.PI/2,Jt.position.set(0,.03,W-3.4),Jt.receiveShadow=!0,lt.add(Jt),["fencePost","fenceRail","picket","paver","bollard","bollardTop","sprA","sprB","birchT","birchC","birchW","birchH","bush"].forEach(Tt=>lt.add(F[Tt].mesh)),ln.uPath.value=[dt(3500),(W+Kt)/2,.6,(Kt-W)/2+.4],ft.site=new I(H,1.6,vt),p.add(lt)}let Ut=null,Wt={parkZ:-1,roadZ:-20},he=n0(N.block,N.film);p.add(he.group);let je=0,Rt=[],be=[],Qe=[],kt=null,Ze=null;function di(){Ut&&p.remove(Ut),Ut=new qe;let R=Pi/1e3*ut,G=xi/1e3*ut,H=R/2+2,W=1.7;be=[0,1,2,3].map(vt=>new I(H+vt%2*1.5,0,W-Math.floor(vt/2)*1.4)),Rt=be.map(vt=>{let Ft=Gl(N.wood,N.block,N.film);return Ft.position.copy(vt),Ft.visible=!1,Ut.add(Ft),Ft}),Qe=[2.4,.8,-.8,-2.4].map(vt=>new I(R/2-bi/2e3*1,0,vt*Math.min(1,G/10))),kt||(kt=Gl(N.wood,N.block,N.film),kt.visible=!1,p.add(kt)),Ze||(Ze=Gl(N.wood,N.block,N.film).userData.stack,Ze.visible=!1,p.add(Ze)),he.setBase(R/2+6.6),Wt={parkZ:-1,roadZ:-(G/2+12)-3.4},p.add(Ut)}let Zn=i0();p.add(Zn.group),Zn.setShadows(!1);{let R=Zn.group.getObjectByName("car");R&&(R.visible=!0),nt(Zn.group),R&&(R.visible=!1)}let fr=s?380:700,ir=new Un,kr=new Float32Array(fr*3),po=new Float32Array(fr);for(let R=0;R<fr;R++)kr[R*3]=(Math.random()-.5)*50,kr[R*3+1]=Math.random()*18,kr[R*3+2]=(Math.random()-.5)*50,po[R]=.6+Math.random()*.8;ir.setAttribute("position",new Ye(kr,3));let Fi=new Lr({size:.16,map:ve,transparent:!0,opacity:0,depthWrite:!1,color:16777215}),Wi=new to(ir,Fi);Wi.frustumCulled=!1,p.add(Wi);let bs=90,Gs=new Un,mo=new Float32Array(bs*3),pr=new Float32Array(bs);for(let R=0;R<bs;R++)pr[R]=Math.random();Gs.setAttribute("position",new Ye(mo,3));let mr=new Lr({size:.9,map:ve,transparent:!0,opacity:0,depthWrite:!1,color:Lt("#CFC6B6")}),ji=new to(Gs,mr);ji.frustumCulled=!1,p.add(ji);let ys=null,vi=0;function $n(){if(vi<2)return;Y.material.color.copy($.color).multiplyScalar(.7);let R=q.fromScene(at,.02);ys&&ys.dispose(),ys=R,p.environment=R.texture,p.environmentIntensity=.6,J=!0}let go=(R,G)=>window.requestIdleCallback?window.requestIdleCallback(R,{timeout:G||1200}):setTimeout(R,60);function Yl(){if(vi||/[?&]envstub/.test(location.search))return;vi=1;let R=[];try{R=ct(()=>q.fromScene(at,.02).dispose())}catch{}let G=()=>{vi=2;try{$n(),k.dispose()}catch{}};Promise.all(R).then(()=>go(G),()=>go(G))}let Oi=[["mark",1.4],["fam",1],["famGo",14],["dig",.6],["truckIn",2.6],["yard",6],["sand",.8],["xps",1.4],["piles",2.2],["grill",1.2],["slab",1.4],["floor",.6],["walls",8],["truckOut",2.6],["lintel",.6],["belt",.8],["gable",1],["rafters",1.1],["metal",1.4],["win",.9],["plaster",1.6],["porch",.8],["deck",.9],["lawn",1],["path",.7],["fence",1.8],["trees",1.4],["season",1.4],["gold",1.6],["dusk",1.8],["light",1.2],["door",.9],["wopen",1.2],["life",2.4]],Ua=Object.fromEntries(Oi),_i={mark:"area",fam:"area",famGo:"base",truckIn:"base",truckOut:"pack",gold:"final",door:"final",wopen:"final",life:"final",dig:"base",yard:"base",sand:"base",xps:"base",piles:"base",grill:"base",slab:"base",floor:"base",walls:"pack",lintel:"pack",belt:"pack",gable:"pack",rafters:"pack",metal:"pack",win:"pack",plaster:"pack",porch:"pack",deck:"pack",lawn:"site",path:"site",fence:"site",trees:"site",season:"start",dusk:"final",light:"final"},f={};Oi.forEach(([R])=>f[R]=0),f.snow=0,f.autumn=0,f.spring=0;let U=Object.assign({},f),J=!0,Q=3,j=new Bt,Gt=new Bt,te={day:{top:Lt("#6F90B2"),hor:Lt("#F1D9BA"),sun:Lt("#FFD7A6"),sunI:3,hemiS:Lt("#B7CBE3"),hemiG:Lt("#9C8F78"),hemiI:1.15,fog:Lt("#E9D6BE")},winter:{top:Lt("#8FA8C2"),hor:Lt("#E6EBEF"),sun:Lt("#FFF1E0"),sunI:2.3,hemiS:Lt("#CFDDEA"),hemiG:Lt("#A9AEB4"),hemiI:1.3,fog:Lt("#E4E9ED")},autumn:{top:Lt("#8EA2B6"),hor:Lt("#EED6B4"),sun:Lt("#FFD49C"),sunI:2.8,hemiS:Lt("#C9D2DA"),hemiG:Lt("#8E7656"),hemiI:1.1,fog:Lt("#E8D5BA")},spring:{top:Lt("#5E95D0"),hor:Lt("#DDE9F0"),sun:Lt("#FFF3DC"),sunI:3.4,hemiS:Lt("#BFD8F0"),hemiG:Lt("#7E9A55"),hemiI:1.15,fog:Lt("#DCE6EA")},gold:{top:Lt("#5D7FAA"),hor:Lt("#F7C487"),sun:Lt("#FFB766"),sunI:3.4,hemiS:Lt("#B4BFD6"),hemiG:Lt("#9A7A52"),hemiI:.95,fog:Lt("#EFC9A0")},duskWarm:{top:Lt("#2C416D"),hor:Lt("#F0A062"),sun:Lt("#FF9A50"),sunI:1.3,hemiS:Lt("#7F95C2"),hemiG:Lt("#4A4440"),hemiI:.8,fog:Lt("#B08A7E")},duskCold:{top:Lt("#121F3B"),hor:Lt("#4F6E9E"),sun:Lt("#8EA8DA"),sunI:.55,hemiS:Lt("#6886BC"),hemiG:Lt("#2B3448"),hemiI:.95,fog:Lt("#3E5276")}},Xt={top:new Bt,hor:new Bt,sun:new Bt,hemiS:new Bt,hemiG:new Bt,fog:new Bt,sunI:0,hemiI:0},Ot={top:new Bt,hor:new Bt,sun:new Bt,hemiS:new Bt,hemiG:new Bt,fog:new Bt,sunI:0,hemiI:0};function ie(R,G,H){H<=0||(R.top.lerp(G.top,H),R.hor.lerp(G.hor,H),R.sun.lerp(G.sun,H),R.hemiS.lerp(G.hemiS,H),R.hemiG.lerp(G.hemiG,H),R.fog.lerp(G.fog,H),R.sunI=yn(R.sunI,G.sunI,H),R.hemiI=yn(R.hemiI,G.hemiI,H))}function Fe(R,G){R.top.copy(G.top),R.hor.copy(G.hor),R.sun.copy(G.sun),R.hemiS.copy(G.hemiS),R.hemiG.copy(G.hemiG),R.fog.copy(G.fog),R.sunI=G.sunI,R.hemiI=G.hemiI}function cn(R){Fe(Ot,te.day),ie(Ot,te.spring,f.spring*f.season),ie(Ot,te.autumn,f.autumn*f.season),ie(Ot,te.winter,f.snow*f.season),Fe(Xt,te.duskWarm),ie(Xt,te.duskCold,R),ie(Ot,te.gold,f.gold),ie(Ot,Xt,f.dusk)}let ye=new Rs,se=new I,Oe=new I,Mn=new I,De=new I,fi=null,Pt=R=>R<=0?0:R>=1?1:R*R*(3-2*R),ni=1.19;function Sn(){let R=f.yard,G=f.walls,H=G>=.999&&R<.98||f.lawn>.5,W=st=>R>=(st+.86)/4,vt=st=>R>=(st+.27)/4,Ft=st=>G>=(st+.3)/4,Vt=st=>G>=(st+.9)/4;Rt.forEach((st,xt)=>{st.visible=W(xt)&&!H,st.userData.stack.visible=!Ft(xt),st.userData.film.visible=!Ft(xt)});let pe=he.pose(f.truckIn,f.truckOut,Wt.parkZ,Wt.roadZ);he.cargoVis(st=>!vt(st));let ee=ze+(nr-ze)*G;De.set(be[0].x+.75,4.2,be[0].z-.7);let ot=De,Ht=1.8;kt.visible=!1,Ze.visible=!1;let Kt=(st,xt,ae,gt)=>{let Ct=(fe,yt)=>yt.set(fe.x,Math.max(gt,fe.y+1),fe.z);return st<.18?se.lerpVectors(De,Ct(xt,Oe),Pt(st/.18)):st<.3?se.lerpVectors(Ct(xt,Oe),xt,Pt((st-.18)/.12)):st<.4?se.lerpVectors(xt,Ct(xt,Oe),Pt((st-.3)/.1)):st<.75?se.lerpVectors(Ct(xt,Oe),Ct(ae,Mn),Pt((st-.4)/.35)):st<.88?se.lerpVectors(Ct(ae,Mn),ae,Pt((st-.75)/.13)):se.lerpVectors(ae,Ct(ae,Mn),Pt((st-.88)/.12)).lerp(De,Pt((st-.94)/.06))};if(R>.001&&R<.999&&G<.001){let st=Math.min(3,Math.floor(R*4)),xt=R*4-st,ae=he.bedSlot(st,new I);ae.y+=ni;let gt=be[st].clone();gt.y+=ni,ot=Kt(xt,ae,gt,ae.y+.9),xt>=.27&&xt<.86&&(kt.visible=!0,kt.userData.film.visible=!0,kt.userData.stack.visible=!0)}else if(G>.001&&G<.999){let st=Math.min(3,Math.floor(G*4)),xt=G*4-st,ae=be[st].clone();ae.y+=ni;let gt=Qe[st].clone();gt.y=ee+1.05,ot=Kt(xt,ae,gt,ee+1.05+.7),xt>=.3&&xt<.9&&(Ze.visible=!0),Ht=Math.max(1.8,ee+2.6-ot.y)}if(he.aim(ot,Ht,pe),fi={target:ot.toArray().map(st=>+st.toFixed(3)),hook:he.hookPoint(Oe).toArray().map(st=>+st.toFixed(3))},kt.visible||Ze.visible){let st=he.hookPoint(Mn);kt.visible&&kt.position.set(st.x,st.y-ni,st.z),Ze.visible&&Ze.position.set(st.x,st.y-ni+.14,st.z)}he.group.visible&&wi()&&je++}let Ms=new Rs;function wi(){if(!he.group.visible)return!1;let R=Pi/1e3*ut,G=xi/1e3*ut,H=f.rafters>.01?nr+G/2*Math.tan(Ii)+.5:ze+(nr-ze)*f.walls+.15,W=f.rafters>.01?Hi+.2:.1;return Ms.min.set(-R/2-W,0,-G/2-W),Ms.max.set(R/2+W,H,G/2+W),he.boomPoints().some(vt=>Ms.containsPoint(vt))}let oi=null;function Qi(){let R=f.win>.99?uo(f.wopen):0,G=F.glass?F.glass.items.filter(W=>W.southWin):[];if((!oi||oi.userData.n!==G.length*2||oi.parent!==w)&&(oi&&w.remove(oi),oi=new Ni(me,N.glass,Math.max(1,G.length*2)),oi.userData.n=G.length*2,oi.frustumCulled=!1,w.add(oi)),oi.visible=R>.001,!oi.visible)return;let H=0;for(F.glass.items.forEach((W,vt)=>{if(!W.southWin)return;zt.position.set(0,-10,0),zt.scale.set(0,0,0),zt.rotation.set(0,0,0),zt.updateMatrix(),F.glass.mesh.setMatrixAt(vt,zt.matrix),F.glass.mesh.instanceMatrix.needsUpdate=!0,F.glass.last=-1;let Ft=W.southWin>1.1,Vt=Ft?W.sx/2:W.sx,pe=1.15*R;for(let ee of Ft?[-1,1]:[-1]){let ot=W.x+ee*W.sx/2;zt.position.set(ot-ee*Math.cos(pe)*Vt/2,W.y,W.z+Math.sin(pe)*Vt/2+.02),zt.rotation.set(0,ee*pe,0),zt.scale.set(Vt-.02,W.sy,W.sz),zt.updateMatrix(),oi.setMatrixAt(H++,zt.matrix)}});H<oi.userData.n;H++)zt.scale.set(0,0,0),zt.updateMatrix(),oi.setMatrixAt(H,zt.matrix);oi.instanceMatrix.needsUpdate=!0}let Bi=null,un=new Map,kn=new I,ai=new I,Gn=new I,pi=new $e;function ws(R){if(!Bi||!F.sprA||!(Ne||un.size>0))return;let H=Pi/1e3*ut,W=xi/1e3*ut,vt=[[0,2.2,0],[H*.35,2,0],[-H*.35,2,0],[0,4.5,0],[0,1.2,W*.35],[0,1.2,-W*.35]],Ft=(pe,ee,ot)=>{Gn.set(pe,ot*.55,ee);let Ht=ot*.34;for(let Kt of vt){kn.copy(M.position),ai.set(Kt[0],Kt[1],Kt[2]);let st=ai.sub(kn),xt=st.lengthSq(),ae=Math.max(0,Math.min(1,Gn.clone().sub(kn).dot(st)/xt));if(kn.addScaledVector(st,ae).distanceTo(Gn)<Ht)return!0}return!1},Vt=[];Bi.SP.forEach(([pe,ee,ot],Ht)=>Vt.push({key:"s"+Ht,x:pe,z:ee,h:ot,parts:[[Ht%2?F.sprB:F.sprA,Math.floor(Ht/2)]]})),Bi.BT.forEach(([pe,ee,ot],Ht)=>Vt.push({key:"b"+Ht,x:pe,z:ee,h:ot,parts:["birchT","birchC","birchW","birchH"].map(Kt=>[F[Kt],Ht])}));for(let pe of Vt){let ee=Ne&&Ft(pe.x,pe.z,pe.h)?1:0,ot=un.get(pe.key),Ht=ot?ot.f:0,Kt=Ht+(ee-Ht)*Math.min(1,R*3.5);!ot&&Kt<.01||(ot||(ot={f:0,ghosts:[]},un.set(pe.key,ot)),ot.f=Kt,pe.parts.forEach(([st,xt],ae)=>{if(!st||xt>=st.items.length)return;let gt=ot.ghosts[ae];if(!gt){let Ct=st.mesh.material.clone();Ct.transparent=!0,Ct.depthWrite=!1,gt=new Le(st.mesh.geometry,Ct),gt.matrixAutoUpdate=!1,gt.castShadow=!1,gt.receiveShadow=!0,p.add(gt),ot.ghosts[ae]=gt,st.mesh.getMatrixAt(xt,pi),gt.userData.m=pi.clone(),gt.userData.vis=st.mesh.visible}gt.matrix.copy(gt.userData.m),gt.visible=st.mesh.visible&&Kt>.01,gt.material.opacity=1-.8*Kt,Kt>.01?(zt.position.set(0,-50,0),zt.scale.set(0,0,0),zt.rotation.set(0,0,0),zt.updateMatrix(),st.mesh.setMatrixAt(xt,zt.matrix)):st.mesh.setMatrixAt(xt,gt.userData.m),st.mesh.instanceMatrix.needsUpdate=!0}),Kt<=.01&&(ot.ghosts.forEach(st=>{st&&(p.remove(st),st.material.dispose())}),un.delete(pe.key)))}J=!0}function Bo(){let R=Pi/1e3*ut,G=xi/1e3*ut,H=nr+G/2*Math.tan(Ii)+.5;return ye.set(new I(-R/2-Hi-.25,0,-G/2-Hi-.3),new I(R/2+Hi+.25,H,G/2+Hi+.3))}function gr(R,G,H,W,vt){if(H<=.001){R.visible=!1;return}R.visible=!0;let[Ft,Vt,pe]=G;vt==="y"?(R.scale.set(Ft,Vt*H,pe),R.position.y=W+Vt*H/2):(R.scale.set(Ft*H,Vt,pe*H),R.position.y=W+Vt/2)}function Vs(R){let G=Pi/1e3*ut,H=xi/1e3*ut,W=(yt,Dt)=>F[yt].update(Dt,R);W("stake",f.mark),W("stakeTip",f.mark),W("string",Wn(f.mark*1.1-.1)),W("lime",Wn(f.mark*1.2-.2)),F.string.mesh.visible=F.string.mesh.visible&&f.walls<.25,F.stake.mesh.visible=F.stake.mesh.visible&&f.lawn<.3,F.stakeTip.mesh.visible=F.stakeTip.mesh.visible&&f.lawn<.3,F.lime.mesh.visible=F.lime.mesh.visible&&f.sand+f.piles<.6,N.earth.opacity=f.dig*(1-f.lawn),K.earth.visible=N.earth.opacity>.001,K.earth.scale.setScalar(.6+.4*uo(f.dig)),gr(K.sand,[G+1,.16,H+1],f.sand,0,"y"),W("xps",f.xps),gr(K.slab,[G+.1,ze-.26,H+.1],f.slab,.26,"y"),W("piles",f.piles),W("grill",f.grill),gr(K.floor,[G-.1,.12,H-.1],f.floor,ze-.12,"y"),W("walls",f.walls),W("lintel",f.lintel),W("belt",f.belt),W("gable",f.gable),W("rafters",f.rafters),W("metal",f.metal),W("ribs",f.metal);let vt=f.metal>.9?1:0;W("fascia",vt),W("soffit",vt),W("gutter",vt),W("pipes",vt),W("guards",vt),K.ridge.visible=f.metal>.9,K.ridge.scale.set(...K.ridge.userData.size),W("frames",f.win),W("glass",f.win),W("door",f.win),W("handle",f.win),W("sill",f.win),f.win>.99&&F.glass.items.forEach((yt,Dt)=>{if(!yt.terraceDoor)return;let Yt=uo(f.door);zt.position.set(yt.x-yt.sx*.48*Yt,yt.y,yt.z-.06*Yt),zt.rotation.set(0,0,0),zt.scale.set(yt.sx,yt.sy,yt.sz),zt.updateMatrix(),F.glass.mesh.setMatrixAt(Dt,zt.matrix),F.glass.mesh.instanceMatrix.needsUpdate=!0,F.glass.last=-1}),Qi();let Ft=f.porch>.9?1:0;W("lampBody",Ft),W("lamp",Ft);let Vt=f.plaster;K.plaster.visible=K.plinth.visible=Vt>.001;let pe=nr+xi/2e3*ut*Math.tan(Ii)+.2;N.plaster.clippingPlanes[0].constant=yn(0,pe,uo(Vt)),Xd(N.plaster.color,j.set("#C9C2B4"),tn.plaster,Wn(Vt*1.4-.3)),W("porch",f.porch),W("porchPost",Wn(f.porch*1.3-.3)),W("canopy",Wn(f.porch*1.6-.6)),W("deck",f.deck),W("rail",f.deck),gr(K.deckBase,K.deckBase.userData.size,f.deck,0,"y"),N.office.opacity=.42*Wn(f.walls*3)*(1-Wn(f.rafters*2)),K.office.visible=N.office.opacity>.01,N.ghost.opacity=.6*(1-Wn(f.walls*2.5))*(1-Wn((f.slab+f.floor)*.5)),F.ghost.update(1,R),K.ghost.visible=N.ghost.opacity>.01,Ue.material.opacity=.8*Wn(f.walls*2),Sn(),K.lawn.material.opacity=f.lawn,W("paver",f.path),W("bollard",f.path),W("bollardTop",f.path),W("fencePost",f.fence),W("fenceRail",Wn(f.fence*1.1-.1)),W("picket",Wn(f.fence*1.15-.15));let ee=f.season,ot=f.snow*ee,Ht=f.autumn*ee,Kt=f.spring*ee;W("sprA",f.trees),W("sprB",f.trees),W("birchT",f.trees),W("bush",f.trees),W("birchC",f.trees*Wn(1-ot*1.6)),W("birchW",f.trees*Wn(ot*1.6-.2)),W("birchH",f.trees*Wn(ot*1.6-.2)),X.visible=ot<.5,Jn.forEach(yt=>yt.visible=ot>=.5),N.twig.color.set(16777215).multiplyScalar(yn(1,.75,f.dusk)),ln.uZoneK.value=Wn(f.dig*2)*(1-f.lawn),ln.uHouseK.value=Wn((f.sand+f.piles+f.slab)*2),ln.uPathK.value=f.path,ln.uSnow.value=ot,Xd($.color,tn.grassDry,tn.grass,Wn(Kt*.6+.35*f.lawn)),$.color.lerp(j.set("#86A84A"),Kt*.6).lerp(tn.autumnGrass,Ht*.6).lerp(tn.snow,ot),xn.color.set(16777215).lerp(j.set("#C8B070"),Ht*.55).lerp(Gt.set("#C4F07A"),Kt*.55),K.lawn.material.color.copy(tn.grass).lerp(j.set("#79A83E"),Kt*.8).lerp(tn.autumnGrass,Ht*.5).lerp(tn.snow,ot),Xd(N.leaf.color,tn.birchLeaf,tn.autumnLeaf,Ht),N.spruce.color.set(16777215).lerp(j.set("#DDE6EA"),ot*.55),N.bush.color.copy(tn.bush).lerp(j.set("#A88A4A"),Ht*.6).lerp(Gt.set("#C9D2D8"),ot*.7),N.roofSnow.opacity=ot,F.railSnow.update(ot>.01&&f.deck>.95?1:0,R),F.roofSnow.update(ot>.01&&f.metal>.95?1:0,R),N.sand.color.copy(tn.sand).lerp(tn.snow,ot*.5),Fi.opacity=Math.max(ot*.9,Ht*.9),Fi.color.copy(ot>=Ht?tn.snow:tn.autumnLeaf),Fi.size=ot>=Ht?.13:.2,Wi.visible=Fi.opacity>.01;let st=Math.sin(Math.PI*f.slab)+Math.sin(Math.PI*f.floor)*.6+Math.sin(Math.PI*f.walls)*.35+Math.sin(Math.PI*f.xps)*.3;mr.opacity=Wn(st)*.22,ji.visible=mr.opacity>.01,ji.userData.W=G,ji.userData.D=H,cn(f.snow),E.top.value.copy(Ot.top),E.hor.value.copy(Ot.hor),E.sunCol.value.copy(Ot.sun),p.fog.color.copy(Ot.fog),P.color.copy(Ot.hemiS),P.groundColor.copy(Ot.hemiG),P.intensity=Ot.hemiI,C.color.copy(Ot.sun),C.intensity=Ot.sunI;let xt=ui.degToRad(yn(yn(yn(yn(-42,-38,ot),-30,Kt),-72,f.gold),yn(-75,-110,f.snow),f.dusk)),ae=ui.degToRad(yn(yn(yn(yn(30,22,ot),42,Kt*(1-f.gold)),11,f.gold),yn(7,22,f.snow),f.dusk));C.position.set(Math.sin(xt)*Math.cos(ae)*50,Math.sin(ae)*50,Math.cos(xt)*Math.cos(ae)*50),E.sunDir.value.copy(C.position).normalize(),E.sunAmt.value=yn(.35,yn(1,.25,f.snow),f.dusk),o.toneMappingExposure=yn(1,yn(1.08,1.2,f.snow),f.dusk);let gt=yn(1,yn(.42,.5,f.snow),f.dusk);ce[0].color.copy(We[0]).lerp(j.set("#A8B4BC"),ot*.5).multiplyScalar(gt),ce[1].color.copy(We[1]).lerp(j.set("#C2CCD3"),ot*.5).multiplyScalar(gt);let Ct=f.light;N.glass.emissiveIntensity=Ct*(On?1.9:2.4),N.glass.color.copy(tn.glass).lerp(j.set("#5A4630"),Ct*.6),N.lamp.emissiveIntensity=Ct*7;let fe=!On;K.glows&&K.glows.children.forEach((yt,Dt)=>{yt.material.opacity=Ct*(yt.userData.lamp?Ft?.9:0:(.5+.15*Math.sin(Dt*2.3))*(f.win>.9?1:0)),yt.visible=fe&&yt.material.opacity>.01}),K.bolGlow&&K.bolGlow.children.forEach(yt=>{yt.material.opacity=Ct*.8*(f.path>.9?1:0),yt.visible=fe&&yt.material.opacity>.01}),O.intensity=Ct*6*Ft,L.intensity=Ct*6*(f.deck>.9?1:0),On&&(On.bloom.enabled=f.dusk>.02,On.bloom.strength=yn(.08,.42,f.dusk),On.bloom.threshold=yn(2.6,1.25,f.dusk),On.grade.uniforms.uNight.value=f.dusk,On.grade.uniforms.uVig.value=yn(.28,.42,f.dusk)),i.classList.toggle("is-dusk",f.dusk>.5),J=!0,Q=3}let On=null;function xo(){On&&(On.dispose(),On=null);let R=i.clientWidth||540,G=i.clientHeight||450;On=u0(o,p,M,u,R,G),i.classList.toggle("no-post",!On),On&&On.setSize(R,G,S),i.classList.remove("q-high","q-medium","q-low"),i.classList.add("q-"+u),oe.count=Fn[u],ln.uWind.value=u==="low"?0:1}let _n=new nu(M,x);_n.enableDamping=!0,_n.dampingFactor=.08,_n.enablePan=!1,_n.enableZoom=!s,_n.minDistance=20,_n.maxDistance=80,_n.minPolarAngle=ui.degToRad(s?40:28),_n.maxPolarAngle=ui.degToRad(s?76:80),_n.rotateSpeed=.55,_n.autoRotateSpeed=.5,x.style.touchAction="pan-y";let Gr={plot:{az:28,pol:66,r:42,ty:2.2},mark:{az:16,pol:64,r:29.5,ty:1.2,tz:2.4,abs:!0},found:{az:38,pol:54,r:32,ty:.6,tx:2.6},walls:{az:26,pol:37,r:34,ty:1.4},roof:{az:36,pol:62,r:35,ty:3.4},finish:{az:22,pol:73,r:32,ty:2.5},site:{az:38,pol:64,r:50,ty:2,tz:-2},season:{az:30,pol:74,r:39,ty:2.7},final0:{az:6,pol:73,r:37,ty:2.6},fam:{az:8,pol:69,r:14.5,ty:1,tx:4.6,tz:4,abs:!0}},xr={fam:"fam",famGo:"found",truckIn:"found",truckOut:"roof",mark:"mark",dig:"found",yard:"found",sand:"found",xps:"found",piles:"found",grill:"found",slab:"found",floor:"found",walls:"walls",lintel:"walls",belt:"walls",gable:"roof",rafters:"roof",metal:"roof",win:"roof",plaster:"finish",porch:"finish",deck:"finish",lawn:"site",path:"site",fence:"site",trees:"site",season:"season"},jn={az:28,pol:66,r:42,ty:2.2,tz:0,tx:0},An=null,xe=-1e9,Ne=!1,Bn=Math.tan(ui.degToRad(15));function li(){let R=M.aspect||1.2;return Math.max(.76,Bn*1.2/(Bn*R))}let Ki={life:1.24,plot:.86,mark:1,found:1.12,walls:1.08,roof:1.12,finish:1.18,site:.9,season:1.06},Cn=R=>i.clientWidth<600&&Ki[R]||1,_r=!1;function vr(){_n.minDistance=_r?Math.min(20,jn.r*li()):20;let R=new Ur(jn.r*li(),ui.degToRad(jn.pol),ui.degToRad(jn.az));_n.target.set(jn.tx||0,jn.ty,jn.tz||0),M.position.setFromSpherical(R).add(_n.target),M.lookAt(_n.target)}function Fa(){let R=new Ur().setFromVector3(M.position.clone().sub(_n.target));jn.r=R.radius/li(),jn.pol=ui.radToDeg(R.phi),jn.az=ui.radToDeg(R.theta),jn.ty=_n.target.y,jn.tz=_n.target.z,jn.tx=_n.target.x}let pu=R=>R==="fam"&&window.innerWidth>768?"mark":R;function Vr(R,G){R=pu(R);let H=Gr[R];if(!H||Ne||performance.now()-xe<2500||Mi&&R!=="final0")return;Fa();let W=H.az;for(;W-jn.az>180;)W-=360;for(;W-jn.az<-180;)W+=360;An&&An.kill();let vt=H.r*(R==="plot"||H.abs?1:ut)*Cn(R);if(_r=_r||R==="fam",!Ds){_r=R==="fam",Object.assign(jn,{az:W,pol:H.pol,r:vt,ty:H.ty,tz:H.tz||0,tx:H.tx||0}),vr(),J=!0;return}An=Ds.to(jn,{az:W,pol:H.pol,r:vt,ty:H.ty,tz:H.tz||0,tx:H.tx||0,duration:G||2,ease:"power3.inOut",onUpdate:()=>{vr(),J=!0},onComplete:()=>{_r=R==="fam",vr()}})}_n.addEventListener("start",()=>{xe=performance.now(),An&&An.kill(),_n.autoRotate=!1,Ne&&Xe(!0)}),_n.addEventListener("end",()=>{xe=performance.now()}),_n.addEventListener("change",()=>{J=!0});let Oa=document.createElement("div");Oa.className="h3d__tags",i.appendChild(Oa);let _o={},Ae={},Hr=[];function Zl(R){if(!_o[R]){let G=document.createElement("span");G.className="h3d__tag"+(R==="office"?" h3d__tag--y":R.indexOf("dim")===0?" h3d__tag--dim":""),G.innerHTML="<i></i><b></b>",Oa.appendChild(G),_o[R]=G}return _o[R]}let Ti={mark:["dimW","dimD"],dig:["found"],yard:["found"],sand:["found"],xps:["found"],piles:["found"],grill:["found"],slab:["found"],floor:["found"],walls:["walls","office"],lintel:["belt","office"],belt:["belt","office"],gable:["roof"],rafters:["roof"],metal:["roof"],win:["roof"],plaster:["plaster"],porch:["porch"],deck:["terrace"]},yi=new I;function Wr(){let R=null;Oi.forEach(([vt])=>{f[vt]>.02&&Ti[vt]&&(R=vt)});let G=i.clientWidth<600&&window.innerWidth<960;Hr=!Mi&&R&&f.lawn<.05?Ti[R]:[],G&&(Hr=Hr.filter(vt=>vt!=="office"));let H=i.clientWidth,W=i.clientHeight;Object.keys(_o).forEach(vt=>{Hr.indexOf(vt)<0&&_o[vt].classList.remove("is-on")}),Hr.forEach(vt=>{let Ft=ft[vt];if(!Ft||!Ae[vt])return;let Vt=Zl(vt);Vt.lastChild.textContent=Ae[vt],yi.copy(Ft).project(M);let pe=(yi.x*.5+.5)*H,ee=(-yi.y*.5+.5)*W;Vt.classList.toggle("is-on",yi.z<1&&pe>8&&pe<H-8&&ee>8&&ee<W-8),Vt.style.transform="translate3d("+pe.toFixed(1)+"px,"+ee.toFixed(1)+"px,0)",Vt.classList.toggle("is-left",pe>H*.62)})}let Ce=null,Hs=null;function Kl(R){let G=null;return Oi.forEach(([H])=>{R[H]>.01&&xr[H]&&(G=H)}),G}function zo(R){let G="none";return Oi.forEach(([H])=>{R[H]>.01&&(G=_i[H])}),R.season>.01&&R.dusk<.01&&(G="start"),G}let ko=2.4,yr=[],Ts=0,Mr=2.6,Mi=null,Xr=[],Sr=0;function Jl(){let R=Ce.time(),G=Sr-R;return Xr.forEach(([H,W])=>{G-=Math.max(0,Math.min(W,Sr)-Math.max(H,R))*2/3}),G}function $l(){Mi={k:Math.max(1,Jl()/Mr),end:performance.now()+Mr*1e3},Vr("final0",1.6),n({type:"rush"})}function mu(){return Math.max(Mi.k,Math.min(40,Jl()/Math.max(.15,(Mi.end-performance.now())/1e3)))}let qr=()=>Oi.some(([R])=>["area","base","pack","site"].indexOf(_i[R])>=0&&Math.abs(f[R]-U[R])>.001);function gu(){if(Ce&&Mi){let H=Ce.time();return mu()*(Xr.some(([W,vt])=>H>=W&&H<vt)?3:1)}if(!Ce)return 1;let R=Ce.time();return yr.filter(H=>H>R+.001).length>=2?1.4:1}function y(){Ce&&Ce.timeScale(gu())}function A(R,G){let H={};R.forEach(([vt,Ft])=>{if(vt==="famGo"||vt==="yard"||vt==="truckIn")return;let Vt=vt==="yard"&&U.yard<G("yard")?"site":_i[vt];H[Vt]=(H[Vt]||0)+Math.max(.3,Ft*Math.abs(U[vt]-G(vt)))});let W={};return Object.keys(H).forEach(vt=>W[vt]=Math.min(1.25,H[vt]>12?H[vt]/12:1)),W}let D=0;function Z(R,G,H,W){let vt=A(R,H),Ft=null,Vt=Math.max(Ts,Ce.time()),pe=Vt,ee=null,ot=!1,Ht=null;G.final&&R.length&&Ce.add(()=>{Mi||Vr("final0",1.6)},Vt);let Kt=st=>st==="yard"&&U.yard<H("yard")?"site":_i[st];R.forEach(([st,xt],ae)=>{let gt=Kt(st),Ct=R[ae-1],fe=st==="truckIn"||st==="yard"&&U.yard>H("yard");(!Ct||Kt(Ct[0])!==gt)&&(ot=!1,gt!=="area"&&gt!=="base"&&(Vt=Math.max(Vt,D)),yr.push(Vt),Ce.add(()=>{n({type:"start",group:gt}),y()},Vt));let yt=xr[st];if(fe){let Yt=ee!=null?ee+Math.max(0,Zn.famGoneAt()-H("famGo"))*Ua.famGo:0,Ee=Math.max(pe,D,st==="truckIn"?Yt:0),ge=Math.max(.8,xt*Math.abs(U[st]-H(st)));Ce.to(f,{[st]:U[st],duration:ge,ease:st==="yard"?"sine.inOut":"power3.inOut"},Ee),(st==="truckIn"||Ht==null)&&(Ht=Ee),D=Ee+ge}else{ot=!0,yt&&yt!==Ft&&!G.final&&(Ft=yt,Ce.add(()=>Vr(yt,2),Vt)),st==="season"&&W&&Ce.add(()=>{f.snow=U.snow,f.autumn=U.autumn,f.spring=U.spring},Vt),st==="dusk"&&(Vt+=.25),st==="famGo"&&(ee=Vt),Ce.add(()=>{Hs=st},Vt);let Yt=st==="walls"||st==="yard"||st==="xps"||st==="metal"||st==="rafters"||st==="piles"||st==="fence",Ee=st==="season"&&W?0:H(st),ge=Math.max(.8,xt*Math.abs(U[st]-Ee)/(st==="famGo"||st==="walls"||st==="yard"?1:vt[gt]||1))*(U[st]<Ee?.6:1);Ce.to(f,{[st]:U[st],duration:ge,ease:st==="famGo"?"none":Yt?"sine.inOut":"power3.inOut"},Vt),Vt+=st==="famGo"?0:ge}let Dt=R[ae+1];(!Dt||Kt(Dt[0])!==gt)&&(ot?gt==="base"&&D>Vt+.05&&(Ce.add(()=>{Hs=null},Vt+.01),Ce.add(()=>{Hs="yard"},Math.max(Vt+.02,Ht))):Vt=Math.max(Vt,D),Ce.add(()=>{n({type:"done",group:gt}),y()},Vt),gt!=="final"&&(Xr.push([Vt,Vt+ko]),Vt+=ko))}),Sr=R.length?Math.max(0,Vt-1.2):Ce.duration(),G.final&&Ce.add(()=>Ln(),Sr),Ts=Vt}function it(R,G){G=G||{};let H=Object.assign({},U);Object.assign(U,R),Mi=null,Ne&&(An&&An.kill(),Ne=!1);let W=["snow","autumn","spring"],vt=G.final&&performance.now()-xe>=2500;G.final&&(St=f.life>.999);let Ft=W.some(xt=>U[xt]!==H[xt]);if(Ce&&!G.instant&&Ds&&Oi.every(([xt])=>xt==="yard"||!(U[xt]<H[xt]-1e-4))&&(!Ft||H.season<1e-4)){let xt=Oi.filter(([ae])=>U[ae]>H[ae]+1e-4&&!(vt&&ae==="life"));if(U.yard<H.yard-1e-4){let ae=xt.findIndex(([gt])=>_i[gt]==="site");xt.splice(ae<0?xt.length:ae,0,["yard",1.4])}Z(xt,G,ae=>H[ae],Ft),G.final&&qr()&&$l(),y(),Te=1/0;return}let pe=W.some(xt=>R[xt]!==void 0&&R[xt]!==f[xt]);if(Ce&&Ce.kill(),yr=[],D=0,Xr=[],G.instant||!Ds){if(Oi.forEach(([xt])=>f[xt]=U[xt]),pt=U.life>.5,f.snow=U.snow,f.autumn=U.autumn,f.spring=U.spring,Vs(),$n(),G.shot!==!1){let xt=G.final?"life":pu(xr[_t()]||"plot"),ae=Gr[xt];ae&&(_r=xt==="fam",Object.assign(jn,{az:ae.az,pol:ae.pol,ty:ae.ty,r:ae.r*(ae===Gr.plot||ae.abs?1:ut)*Cn(xt),tz:ae.tz||0,tx:ae.tx||0}),vr())}n({type:"done",group:zo(U)}),J=!0;return}Ce=Ds.timeline({onUpdate:()=>{let xt=performance.now();Mi&&y(),Vs();let ae=performance.now();n({type:"progress",key:Mi?"rush":Hs,p:Ce?Ce.progress():1}),Pe.app+=ae-xt,Pe.ev+=performance.now()-ae,Pe.tn++},onComplete:()=>{Oi.forEach(([xt])=>{(xt!=="life"||St)&&(f[xt]=U[xt])}),f.snow=U.snow,f.autumn=U.autumn,f.spring=U.spring,Vs(!0),Ce=null,Hs=null,Mi=null,yr=[],Te=performance.now(),$n(),n({type:"done",group:zo(U)})}});let ee=f.life>.001&&U.life<f.life-1e-4;ee?Ce.to(f,{life:U.life,duration:.45,ease:"power2.in",onComplete:()=>{pt=!1,J=!0}}):U.life<.5&&(pt=!1);let ot=Oi.filter(([xt])=>U[xt]<f[xt]-1e-4&&!(ee&&xt==="life")).reverse(),Ht=Oi.filter(([xt])=>U[xt]>f[xt]+1e-4&&!(vt&&xt==="life"));pe&&U.season>0&&!Ht.some(([xt])=>xt==="season")&&Ht.push(["season",1.4]),Ht.sort((xt,ae)=>Oi.findIndex(gt=>gt[0]===xt[0])-Oi.findIndex(gt=>gt[0]===ae[0]));let Kt=0;ot.forEach(([xt,ae])=>Kt+=ae*.5*Math.abs(f[xt]-U[xt]));let st=Math.min(2.5,Kt>4?Kt/4:1);pe&&f.season>0&&Ce.to(f,{season:0,duration:.6,ease:"power2.inOut"}),pe&&!Ht.some(([xt])=>xt==="season")&&Ce.add(()=>{f.snow=U.snow,f.autumn=U.autumn,f.spring=U.spring}),ot.length&&Ce.add(()=>Vr(xr[Kl(U)]||"plot",1.6)),ot.forEach(([xt,ae])=>{pe&&xt==="season"||(Ce.add(()=>{Hs="-"+xt}),Ce.to(f,{[xt]:U[xt],duration:Math.max(.25,ae*.5*Math.abs(f[xt]-U[xt]))/st,ease:"power2.inOut"}))}),ot.length&&Ce.add(()=>n({type:"start",group:zo(U)})),Ts=Ce.duration(),Z(Ht,G,xt=>f[xt],pe),G.final&&!ot.length&&qr()&&$l(),y(),Te=1/0}function _t(){return Kl(f)}let St=!0,wt=null,pt=!1,It=null;function we(){pt||U.life<.5||(pt=!0,J=!0,It={cam:M.position.toArray().map(R=>+R.toFixed(3)),at:_n.target.toArray().map(R=>+R.toFixed(3)),t:cs})}function Re(R){St||U.life<.5||(St=!0,we(),R&&Ds?Ds.to(f,{life:1,duration:1.2,ease:"power2.out",onUpdate:()=>{J=!0}}):(f.life=1,J=!0),wt={cam:M.position.toArray().map(G=>+G.toFixed(3)),at:_n.target.toArray().map(G=>+G.toFixed(3)),soft:!!R,t:cs})}let on=_n.maxPolarAngle;function Xe(R){Ne=!1,_n.maxPolarAngle=on,St||Re(!0),R||(Te=performance.now()-2e3)}function Ln(){if(!Ds||performance.now()-xe<2500){Re(!0);return}Fa(),An&&An.kill(),Ne=!0;let R=Gr.life,G=180;for(;G<jn.az+60;)G+=360;for(;G-jn.az>300;)G-=360;_n.maxPolarAngle=ui.degToRad(88);let H=W=>W*ut*Cn("season");An=Ds.timeline({onUpdate:()=>{vr(),J=!0},onComplete:()=>Xe(!1)}),An.add(()=>we(),.15),An.to(jn,{az:G-90,pol:76,r:H(36),ty:2.2,tx:0,tz:0,duration:2.6,ease:"sine.in"}),An.to(jn,{az:G-8,pol:81,r:H(21),ty:2,duration:2,ease:"none"}),An.add(()=>Re(!1)),An.to(jn,{az:G+90,pol:76,r:H(36),ty:2.2,duration:2.4,ease:"none"}),An.to(jn,{az:G+180+R.az,pol:R.pol,r:R.r*Cn("life"),ty:R.ty,tx:R.tx,tz:R.tz,duration:3.4,ease:"sine.out"})}let Tn=!0,ke=!1,Te=performance.now(),bn=performance.now(),pn=0,Vn=performance.now(),nn=0,Qn=0,Si=0,Ei=s?.025:.036,jt=s?.5:.6,hn={fps:0,dpr:S,frames:0,tier:u},Pe={upd:0,rnd:0,n:0,sh:0,app:0,ev:0,tn:0,tag:0},Ai="IntersectionObserver"in window?new IntersectionObserver(R=>{Tn=R[0].isIntersecting,Tn&&ts()},{threshold:.01}):null;Ai&&Ai.observe(i),document.addEventListener("visibilitychange",()=>{document.hidden||ts()});let Es=!1,Xi=!1,br=null;function ts(){Es&&!ke&&(ke=!0,bn=performance.now(),requestAnimationFrame(Zd))}function Ji(){let R=i.clientWidth,G=i.clientHeight;!R||!G||(o.setSize(R,G,!1),M.aspect=R/G,M.updateProjectionMatrix(),On&&On.setSize(R,G,S),Fa(),vr(),J=!0)}let Ls="ResizeObserver"in window?new ResizeObserver(Ji):null;Ls?Ls.observe(i):window.addEventListener("resize",Ji);function jl(){if(u==="high")u="medium";else if(u==="medium")u="low";else if(S>1)S=Math.max(1,S-.25);else return;S=Math.min(S,_[u],window.devicePixelRatio||1),o.setPixelRatio(S),xo(),Ji(),Vs(!0),hn.tier=u,hn.dpr=S}let cs=0,Yd=0,Di={cam:null,at:null,fov:M.fov,t:null};function Zd(R){if(!Tn||document.hidden){ke=!1;return}requestAnimationFrame(Zd);let G=performance.now(),H=Math.min(.05,(R-bn)/1e3);bn=R,cs+=H,Di.t!=null&&(cs=Di.t);let W=!Ce&&!Ne&&(!An||!An.isActive())&&R-xe>6e3&&R-Te>3500;_n.autoRotate=W&&!e&&f.life<.5;let vt=_n.update(H);Di.cam&&(M.position.set(...Di.cam),M.lookAt(...Di.at),M.fov!==Di.fov&&(M.fov=Di.fov,M.updateProjectionMatrix()),vt=!0);let Ft=!1;if(Wi.visible&&Di.t==null){let ot=ir.attributes.position.array,Ht=Fi.color.equals(tn.autumnLeaf);for(let Kt=0;Kt<fr;Kt++)ot[Kt*3+1]-=po[Kt]*H*(Ht?1.1:1.4),ot[Kt*3]+=Math.sin(cs+Kt)*H*(Ht?.9:.35),ot[Kt*3+1]<0&&(ot[Kt*3+1]+=18);ir.attributes.position.needsUpdate=!0,Ft=!0}if(ji.visible){let ot=Gs.attributes.position.array,Ht=ji.userData.W/2+.6,Kt=ji.userData.D/2+.6;for(let st=0;st<bs;st++){let xt=pr[st],ae=(cs*.25+xt)%1,gt=xt*4|0,Ct=xt*7.3%1,fe=gt<2?yn(-Ht,Ht,Ct):gt===2?-Ht:Ht,yt=gt<2?gt?-Kt:Kt:yn(-Kt,Kt,Ct);ot[st*3]=fe+Math.sin(xt*40+cs)*ae*1.2,ot[st*3+1]=.2+ae*2.2,ot[st*3+2]=yt+Math.cos(xt*30+cs)*ae*1.2}Gs.attributes.position.needsUpdate=!0,Ft=!0}ws(H),!Ce&&!Ne&&Ds&&R-Yd>800&&(Yd=R,(Oi.some(([Ht])=>Ht!=="life"&&Math.abs(f[Ht]-U[Ht])>.001)||U.life>.5&&f.life<.5)&&it(Object.assign({},U),{final:U.life>.5})),Zn.update(cs,{car:pt,carOff:Di.carOff,peopleOff:Di.peopleOff,fam:f.fam,famGo:f.famGo,life:f.life,scene:f.snow>.5?"winter":f.spring>.5?"spring":"summer"})&&(Ft=!0),Di.lifeOff&&(Zn.group.visible=!1);let pe=performance.now(),ee=oe.count>0&&ln.uWind.value>0;if(ln.uTime.value=cs,J||vt||_n.autoRotate||Q>0||Ft){let ot=Q>0&&(!Ce||R-Si>(s?160:50));o.shadowMap.needsUpdate=ot,ot&&(Q--,Si=R),On?(On.grade.uniforms.uTime.value=cs*7.3%100,On.composer.render(H)):o.render(p,M),Xi||(br={cam:M.position.toArray(),at:_n.target.toArray(),fov:M.fov,t:cs,w:i.clientWidth,h:i.clientHeight,dpr:S,tier:u,env:vi}),Xi||(Xi=!0,requestAnimationFrame(()=>{n({type:"ready"}),setTimeout(Yl,0)}));let Ht=performance.now();Wr(),Pe.tag+=performance.now()-Ht,Pe.upd+=pe-G,Pe.rnd+=Ht-pe,Pe.n++,o.shadowMap.needsUpdate&&Pe.sh++,J=ee&&(_n.autoRotate||Ft),pn++,hn.frames++,H>Ei&&nn++,R-Vn>1e3&&(hn.fps=Math.round(pn*1e3/(R-Vn)),Qn=pn>4&&nn/pn>jt?Qn+1:0,Qn>=2&&!h&&(jl(),Qn=0),pn=0,Vn=R,nn=0)}}mt(1),xo(),Ji(),vr(),$n();function Ql(){Es||(Es=!0,ts(),setTimeout(()=>(window.requestIdleCallback||setTimeout)(f0),300))}Promise.resolve().then(()=>{try{let R=[];p.traverseVisible(W=>{(W.isMesh||W.isPoints||W.isLine||W.isSprite)&&R.push(W)});let G=o.getRenderTarget();On&&o.setRenderTarget(On.composer.readBuffer);let H=R.map(W=>o.compileAsync(W,M,p));o.setRenderTarget(G),On&&H.push(...ct(()=>On.composer.render(0),p)),H.push(...z),Promise.all(H).then(Ql,Ql)}catch{Ql()}}),setTimeout(Ql,6e3);function f0(){let R=[];p.traverse(W=>{W.visible||(R.push(W),W.visible=!0)});let G=null,H=o.getRenderTarget();try{On&&o.setRenderTarget(On.composer.readBuffer),G=o.compileAsync(p,M)}catch{}o.setRenderTarget(H),R.forEach(W=>W.visible=!1),J=!0,G&&G.then(()=>{J=!0},()=>{})}return{stats:hn,rushing(){return!!Mi},busy(){return!!Ce||Ne||!!(An&&An.isActive&&An.isActive())},setScale(R,G){Math.abs(R-ut)<.001||(mt(R),!G&&Ds&&Vr("mark",1.2))},set(R,G){it(R,G)},tags(R){Ae=R,J=!0},setQuality(R){u=R,S=Math.min(window.devicePixelRatio||1,_[R]),o.setPixelRatio(S),xo(),Ji(),hn.tier=u,hn.dpr=S},shot:Vr,flyby:Ln,canvas:x,debug(R){if(!R){Di.cam=null,Di.t=null,M.fov=30,M.updateProjectionMatrix(),J=!0;return}R.cam&&(Di.cam=R.cam,Di.at=R.at,Di.fov=R.fov||M.fov,An&&An.kill(),Ne=!1,_n.autoRotate=!1),"t"in R&&(Di.t=R.t),"lifeOff"in R&&(Di.lifeOff=R.lifeOff),"carOff"in R&&(Di.carOff=R.carOff),"peopleOff"in R&&(Di.peopleOff=R.peopleOff),J=!0,ts()},lifePoints(){return Zn.points()},craneInfo(){return fi},targets(){return Object.assign({},U)},sceneObjs(){return{life:Zn.info(),yard:Rt.some(R=>R.visible),carry:!!(kt&&kt.visible)||!!(Ze&&Ze.visible),truck:he.group.visible,flying:Ne,busy:!!Ce||Ne}},debugP(R){Ce&&(Ce.kill(),Ce=null),Object.assign(f,R),Object.assign(U,R),Vs(!0),J=!0,Q=3,ts()},lifeSample(R){let G={fam:f.fam,famGo:f.famGo,life:f.life,scene:f.snow>.5?"winter":f.spring>.5?"spring":"summer"},H=R.map(W=>(Zn.update(W,G),Zn.points()));return J=!0,H},revealInfo(){return wt},firstFrame(){return br},revealCarInfo(){return It},state(){return Object.assign({_ts:Ce?+Ce.timeScale().toFixed(2):0,_tt:Ce?+Ce.time().toFixed(2):0,_td:Ce?+Ce.duration().toFixed(2):0,_pend:yr.map(R=>+R.toFixed(2))},f)},perfSet(R){"grass"in R&&(oe.count=R.grass),"shadow"in R&&(o.shadowMap.enabled=R.shadow,p.traverse(G=>{G.material&&(G.material.needsUpdate=!0)})),"post"in R&&!R.post&&On&&(On.dispose(),On=null),"dpr"in R&&(S=R.dpr,o.setPixelRatio(S),Ji()),J=!0},perf(){let R=Math.max(1,Pe.n),G={updMs:+(Pe.upd/R).toFixed(2),rndMs:+(Pe.rnd/R).toFixed(2),tagMs:+(Pe.tag/R).toFixed(2),applyMs:+(Pe.app/Math.max(1,Pe.tn)).toFixed(2),eventMs:+(Pe.ev/Math.max(1,Pe.tn)).toFixed(2),shadowShare:+(Pe.sh/R).toFixed(2),tier:u,dpr:S,grass:oe.count,shadowMap:C.shadow.mapSize.x,post:!!On,calls:o.info.render.calls,tris:o.info.render.triangles,objs:(()=>{let H=0,W=0;return p.traverse(vt=>{H++,vt.visible&&W++}),H+"/"+W})(),programs:o.info.programs.length};return Pe.upd=Pe.rnd=Pe.n=Pe.sh=Pe.app=Pe.ev=Pe.tn=Pe.tag=0,G},inspect(){let R=Pi/1e3*ut,G=xi/1e3*ut,H=G/2,W=nr+H*Math.tan(Ii)+.3,vt=f.walls>.02,Ft=vt?R/2+Hi:R/2+.6,Vt=vt?H+Hi:H+.6,pe=vt?W:.5,ee=i.clientWidth,ot=i.clientHeight,Ht=1e9,Kt=1e9,st=-1e9,xt=-1e9;for(let Yt of[-1,1])for(let Ee of[0,1])for(let ge of[-1,1]){yi.set(Yt*Ft,Ee*pe,ge*Vt).project(M);let ue=(yi.x*.5+.5)*ee,Jt=(-yi.y*.5+.5)*ot;Ht=Math.min(Ht,ue),st=Math.max(st,ue),Kt=Math.min(Kt,Jt),xt=Math.max(xt,Jt)}let ae=0,gt=!1;p.traverseVisible(Yt=>{(Yt.isMesh||Yt.isPoints||Yt.isSprite)&&ae++});let Ct=Yt=>Number.isFinite(Yt),fe=Oi.map(Yt=>Yt[0]).concat(["snow","autumn","spring"]),yt={};fe.forEach(Yt=>{yt[Yt]=f[Yt],Ct(f[Yt])||(gt=!0)}),[M.position.x,M.position.y,M.position.z,_n.target.x,_n.target.y].forEach(Yt=>{Ct(Yt)||(gt=!0)});let Dt=Yt=>!!(Yt&&Yt.visible);return{P:yt,S:ut,nan:gt,meshes:ae,tier:u,w:ee,h:ot,box:{x0:Ht,y0:Kt,x1:st,y1:xt},vis:{slab:Dt(K.slab),floor:Dt(K.floor),sand:Dt(K.sand),xps:Dt(F.xps.mesh),piles:Dt(F.piles.mesh),grill:Dt(F.grill.mesh),walls:Dt(F.walls.mesh),metal:Dt(F.metal.mesh),glass:Dt(F.glass.mesh),plaster:Dt(K.plaster),deck:Dt(F.deck.mesh),porch:Dt(F.porch.mesh),yard:Rt.some(Yt=>Yt.visible),truck:he.group.visible,fence:Dt(F.picket.mesh),paver:Dt(F.paver.mesh),lawn:K.lawn.material.opacity>.5,trees:Dt(F.sprA.mesh),leaf:Dt(F.birchC.mesh),twig:Dt(F.birchW.mesh),roofSnow:Dt(F.roofSnow.mesh)&&N.roofSnow.opacity>.5,precip:Dt(Wi),lightOn:N.glass.emissiveIntensity>.5},groundColor:$.color.getHexString(),truckHits:je,truckNow:wi(),life:Zn.info(),heights:Zn.heights()}}}}window.BCR3D={createScene:wy};})();
