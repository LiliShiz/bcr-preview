/*! three.js r187 (c) 2010-2026 three.js authors, MIT License. BC-RISE v3d scene. */
(()=>{var Zr={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Kr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},yf=0,Uu=1,Mf=2;var mo=1,Sf=2,da=3,Jr=0,Xi=1,Vi=2,Hi=0,fa=1,$r=2,Fu=3,Ou=4,Zc=5;var Os=100,bf=101,wf=102,Tf=103,Ef=104,go=200,Af=201,Cf=202,Rf=203,Bu=204,zu=205,ll=206,Pf=207,cl=208,If=209,Df=210,Lf=211,Nf=212,Uf=213,Ff=214,xc=0,_c=1,vc=2,Zo=3,yc=4,Mc=5,Sc=6,bc=7,ku=0,Of=1,Bf=2,ur=0,hl=1,ul=2,dl=3,xo=4,fl=5,pl=6,ml=7;var Gu=300,_o=301,pa=302,Kc=303,Jc=304,Us=1e3,cr=1001,wc=1002,wi=1003,zf=1004;var gl=1005;var as=1006,$c=1007;var nr=1008;var ts=1009,Vu=1010,Hu=1011,ma=1012,jc=1013,ir=1014,Bs=1015,di=1016,Qc=1017,th=1018,Pr=1020,Wu=35902,Xu=35899,qu=1021,Yu=1022,Es=1023,Tr=1026,sr=1027,eh=1028,nh=1029,jr=1030,ih=1031;var sh=1033,xl=33776,_l=33777,vl=33778,yl=33779,rh=35840,oh=35841,ah=35842,lh=35843,ch=36196,hh=37492,uh=37496,dh=37488,fh=37489,Ml=37490,ph=37491,mh=37808,gh=37809,xh=37810,_h=37811,vh=37812,yh=37813,Mh=37814,Sh=37815,bh=37816,wh=37817,Th=37818,Eh=37819,Ah=37820,Ch=37821,Rh=36492,Ph=36494,Ih=36495,Dh=36283,Lh=36284,Sl=36285,Nh=36286;var za=2300,Tc=2301,mc=2302,Eu=2303,Au=2400,Cu=2401,Ru=2402;var kf=3200;var bl=0,Gf=1,Ir="",rs="srgb",ho="srgb-linear",ka="linear",Vn="srgb";var gc=7680;var Vf=519,Hf=512,Wf=513,Xf=514,Zu=515,qf=516,Yf=517,Ku=518,Ju=519,$u=35044,wl=35048;var ju="300 es",Ns=2e3,Ko=2001;function sm(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function rm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ga(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Zf(){let i=Ga("canvas");return i.style.display="block",i}var Bd={},Jo=null;function Va(...i){let t="THREE."+i.shift();Jo?Jo("log",t,...i):console.log(t,...i)}function Kf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Fe(...i){i=Kf(i);let t="THREE."+i.shift();if(Jo)Jo("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function qe(...i){i=Kf(i);let t="THREE."+i.shift();if(Jo)Jo("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Fa(...i){let t=i.join(" ");t in Bd||(Bd[t]=!0,Fe(...i))}function Jf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var $f={[xc]:xc,[vc]:Sc,[yc]:yc,[Zo]:Mc,[_c]:_c,[Sc]:vc,[bc]:bc,[Mc]:Zo},tr=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Zi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zd=1234567,Oa=Math.PI/180,$o=180/Math.PI;function Qr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Zi[i&255]+Zi[i>>8&255]+Zi[i>>16&255]+Zi[i>>24&255]+"-"+Zi[t&255]+Zi[t>>8&255]+"-"+Zi[t>>16&15|64]+Zi[t>>24&255]+"-"+Zi[e&63|128]+Zi[e>>8&255]+"-"+Zi[e>>16&255]+Zi[e>>24&255]+Zi[n&255]+Zi[n>>8&255]+Zi[n>>16&255]+Zi[n>>24&255]).toLowerCase()}function dn(i,t,e){return Math.max(t,Math.min(e,i))}function Qu(i,t){return(i%t+t)%t}function om(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function am(i,t,e){return i!==t?(e-i)/(t-i):0}function Ba(i,t,e){return(1-e)*i+e*t}function lm(i,t,e,n){return Ba(i,t,1-Math.exp(-e*n))}function cm(i,t=1){return t-Math.abs(Qu(i,t*2)-t)}function hm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function um(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function dm(i,t){return i+Math.floor(Math.random()*(t-i+1))}function fm(i,t){return i+Math.random()*(t-i)}function pm(i){return i*(.5-Math.random())}function mm(i){i!==void 0&&(zd=i);let t=zd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function gm(i){return i*Oa}function xm(i){return i*$o}function _m(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function vm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function td(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ym(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),p=r((t-n)/2),d=o((t-n)/2),u=r((n-t)/2),x=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*p,c*d,a*l);break;case"YZY":i.set(c*d,a*h,c*p,a*l);break;case"ZXZ":i.set(c*p,c*d,a*h,a*l);break;case"XZX":i.set(a*h,c*x,c*u,a*l);break;case"YXY":i.set(c*u,a*h,c*x,a*l);break;case"ZYZ":i.set(c*x,c*u,a*h,a*l);break;default:Fe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Uh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ed(i,t){if(t.constructor===Float32Array)return i;let e=Uh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function nd(i,t){if(t.constructor===Float32Array)return i;let e=Uh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var fi={DEG2RAD:Oa,RAD2DEG:$o,generateUUID:Qr,clamp:dn,euclideanModulo:Qu,mapLinear:om,inverseLerp:am,lerp:Ba,damp:lm,pingpong:cm,smoothstep:hm,smootherstep:um,randInt:dm,randFloat:fm,randFloatSpread:pm,seededRandom:mm,degToRad:gm,radToDeg:xm,isPowerOfTwo:_m,ceilPowerOfTwo:vm,floorPowerOfTwo:td,setQuaternionFromProperEuler:ym,normalize:nd,denormalize:ed},ld=class ld{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=dn(this.x,t.x,e.x),this.y=dn(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=dn(this.x,t,e),this.y=dn(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(dn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ld.prototype.isVector2=!0;var ee=ld,Ti=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],p=n[s+3],d=r[o+0],u=r[o+1],x=r[o+2],S=r[o+3];if(p!==S||c!==d||l!==u||h!==x){let g=c*d+l*u+h*x+p*S;g<0&&(d=-d,u=-u,x=-x,S=-S,g=-g);let f=1-a;if(g<.9995){let y=Math.acos(g),E=Math.sin(y);f=Math.sin(f*y)/E,a=Math.sin(a*y)/E,c=c*f+d*a,l=l*f+u*a,h=h*f+x*a,p=p*f+S*a}else{c=c*f+d*a,l=l*f+u*a,h=h*f+x*a,p=p*f+S*a;let y=1/Math.sqrt(c*c+l*l+h*h+p*p);c*=y,l*=y,h*=y,p*=y}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],p=r[o],d=r[o+1],u=r[o+2],x=r[o+3];return t[e]=a*x+h*p+c*u-l*d,t[e+1]=c*x+h*d+l*p-a*u,t[e+2]=l*x+h*u+a*d-c*p,t[e+3]=h*x-a*p-c*d-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),p=a(r/2),d=c(n/2),u=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=d*h*p+l*u*x,this._y=l*u*p-d*h*x,this._z=l*h*x+d*u*p,this._w=l*h*p-d*u*x;break;case"YXZ":this._x=d*h*p+l*u*x,this._y=l*u*p-d*h*x,this._z=l*h*x-d*u*p,this._w=l*h*p+d*u*x;break;case"ZXY":this._x=d*h*p-l*u*x,this._y=l*u*p+d*h*x,this._z=l*h*x+d*u*p,this._w=l*h*p-d*u*x;break;case"ZYX":this._x=d*h*p-l*u*x,this._y=l*u*p+d*h*x,this._z=l*h*x-d*u*p,this._w=l*h*p+d*u*x;break;case"YZX":this._x=d*h*p+l*u*x,this._y=l*u*p+d*h*x,this._z=l*h*x-d*u*p,this._w=l*h*p-d*u*x;break;case"XZY":this._x=d*h*p-l*u*x,this._y=l*u*p-d*h*x,this._z=l*h*x+d*u*p,this._w=l*h*p+d*u*x;break;default:Fe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],p=e[10],d=n+a+p;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-c)*u,this._y=(r-l)*u,this._z=(o-s)*u}else if(n>a&&n>p){let u=2*Math.sqrt(1+n-a-p);this._w=(h-c)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+l)/u}else if(a>p){let u=2*Math.sqrt(1+a-n-p);this._w=(r-l)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(c+h)/u}else{let u=2*Math.sqrt(1+p-n-a);this._w=(o-s)/u,this._x=(r+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(dn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},cd=class cd{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(kd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(kd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),p=2*(r*n-o*e);return this.x=e+c*l+o*p-a*h,this.y=n+c*h+a*l-r*p,this.z=s+c*p+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=dn(this.x,t.x,e.x),this.y=dn(this.y,t.y,e.y),this.z=dn(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=dn(this.x,t,e),this.y=dn(this.y,t,e),this.z=dn(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return eu.copy(this).projectOnVector(t),this.sub(eu)}reflect(t){return this.sub(eu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(dn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};cd.prototype.isVector3=!0;var R=cd,eu=new R,kd=new Ti,hd=class hd{constructor(t,e,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],p=n[7],d=n[2],u=n[5],x=n[8],S=s[0],g=s[3],f=s[6],y=s[1],E=s[4],_=s[7],I=s[2],A=s[5],m=s[8];return r[0]=o*S+a*y+c*I,r[3]=o*g+a*E+c*A,r[6]=o*f+a*_+c*m,r[1]=l*S+h*y+p*I,r[4]=l*g+h*E+p*A,r[7]=l*f+h*_+p*m,r[2]=d*S+u*y+x*I,r[5]=d*g+u*E+x*A,r[8]=d*f+u*_+x*m,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],p=h*o-a*l,d=a*c-h*r,u=l*r-o*c,x=e*p+n*d+s*u;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/x;return t[0]=p*S,t[1]=(s*l-h*n)*S,t[2]=(a*n-s*o)*S,t[3]=d*S,t[4]=(h*e-s*c)*S,t[5]=(s*r-a*e)*S,t[6]=u*S,t[7]=(n*c-l*e)*S,t[8]=(o*e-n*r)*S,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return Fa("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(nu.makeScale(t,e)),this}rotate(t){return Fa("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(nu.makeRotation(-t)),this}translate(t,e){return Fa("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(nu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};hd.prototype.isMatrix3=!0;var Qe=hd,nu=new Qe,Gd=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vd=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Mm(){let i={enabled:!0,workingColorSpace:ho,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Vn&&(s.r=wr(s.r),s.g=wr(s.g),s.b=wr(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Vn&&(s.r=Yo(s.r),s.g=Yo(s.g),s.b=Yo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ir?ka:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ho]:{primaries:t,whitePoint:n,transfer:ka,toXYZ:Gd,fromXYZ:Vd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:rs},outputColorSpaceConfig:{drawingBufferColorSpace:rs}},[rs]:{primaries:t,whitePoint:n,transfer:Vn,toXYZ:Gd,fromXYZ:Vd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:rs}}}),i}var vn=Mm();function wr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Yo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ro,Ec=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ro===void 0&&(Ro=Ga("canvas")),Ro.width=t.width,Ro.height=t.height;let s=Ro.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ro}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Ga("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=wr(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(wr(e[n]/255)*255):e[n]=wr(e[n]);return{data:e,width:t.width,height:t.height}}else return Fe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Sm=0,jo=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=Qr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(iu(s[o].image)):r.push(iu(s[o]))}else r=iu(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function iu(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?Ec.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Fe("Texture: Unable to serialize Texture."),{})}var bm=0,su=new R,ls=class i extends tr{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=cr,s=cr,r=as,o=nr,a=Es,c=ts,l=i.DEFAULT_ANISOTROPY,h=Ir){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bm++}),this.uuid=Qr(),this.name="",this.source=new jo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ee(0,0),this.repeat=new ee(1,1),this.center=new ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(su).x}get height(){return this.source.getSize(su).y}get depth(){return this.source.getSize(su).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Fe(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Fe(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Gu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Us:t.x=t.x-Math.floor(t.x);break;case cr:t.x=t.x<0?0:1;break;case wc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Us:t.y=t.y-Math.floor(t.y);break;case cr:t.y=t.y<0?0:1;break;case wc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ls.DEFAULT_IMAGE=null;ls.DEFAULT_MAPPING=Gu;ls.DEFAULT_ANISOTROPY=1;var ud=class ud{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],p=c[8],d=c[1],u=c[5],x=c[9],S=c[2],g=c[6],f=c[10];if(Math.abs(h-d)<.01&&Math.abs(p-S)<.01&&Math.abs(x-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(p+S)<.1&&Math.abs(x+g)<.1&&Math.abs(l+u+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(l+1)/2,_=(u+1)/2,I=(f+1)/2,A=(h+d)/4,m=(p+S)/4,M=(x+g)/4;return E>_&&E>I?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=A/n,r=m/n):_>I?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=A/s,r=M/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=m/r,s=M/r),this.set(n,s,r,e),this}let y=Math.sqrt((g-x)*(g-x)+(p-S)*(p-S)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(g-x)/y,this.y=(p-S)/y,this.z=(d-h)/y,this.w=Math.acos((l+u+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=dn(this.x,t.x,e.x),this.y=dn(this.y,t.y,e.y),this.z=dn(this.z,t.z,e.z),this.w=dn(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=dn(this.x,t,e),this.y=dn(this.y,t,e),this.z=dn(this.z,t,e),this.w=dn(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ud.prototype.isVector4=!0;var mi=ud,Ac=class extends tr{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:as,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new mi(0,0,t,e),this.scissorTest=!1,this.viewport=new mi(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new ls({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:as,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new jo(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ri=class extends Ac{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ha=class extends ls{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=wi,this.minFilter=wi,this.wrapR=cr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Cc=class extends ls{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=wi,this.minFilter=wi,this.wrapR=cr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Yc=class Yc{constructor(t,e,n,s,r,o,a,c,l,h,p,d,u,x,S,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,p,d,u,x,S,g)}set(t,e,n,s,r,o,a,c,l,h,p,d,u,x,S,g){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=h,f[10]=p,f[14]=d,f[3]=u,f[7]=x,f[11]=S,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Yc().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Po.setFromMatrixColumn(t,0).length(),r=1/Po.setFromMatrixColumn(t,1).length(),o=1/Po.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let d=o*h,u=o*p,x=a*h,S=a*p;e[0]=c*h,e[4]=-c*p,e[8]=l,e[1]=u+x*l,e[5]=d-S*l,e[9]=-a*c,e[2]=S-d*l,e[6]=x+u*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,u=c*p,x=l*h,S=l*p;e[0]=d+S*a,e[4]=x*a-u,e[8]=o*l,e[1]=o*p,e[5]=o*h,e[9]=-a,e[2]=u*a-x,e[6]=S+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,u=c*p,x=l*h,S=l*p;e[0]=d-S*a,e[4]=-o*p,e[8]=x+u*a,e[1]=u+x*a,e[5]=o*h,e[9]=S-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,u=o*p,x=a*h,S=a*p;e[0]=c*h,e[4]=x*l-u,e[8]=d*l+S,e[1]=c*p,e[5]=S*l+d,e[9]=u*l-x,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,u=o*l,x=a*c,S=a*l;e[0]=c*h,e[4]=S-d*p,e[8]=x*p+u,e[1]=p,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=u*p+x,e[10]=d-S*p}else if(t.order==="XZY"){let d=o*c,u=o*l,x=a*c,S=a*l;e[0]=c*h,e[4]=-p,e[8]=l*h,e[1]=d*p+S,e[5]=o*h,e[9]=u*p-x,e[2]=x*p-u,e[6]=a*h,e[10]=S*p+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(wm,t,Tm)}lookAt(t,e,n){let s=this.elements;return Ss.subVectors(t,e),Ss.lengthSq()===0&&(Ss.z=1),Ss.normalize(),Or.crossVectors(n,Ss),Or.lengthSq()===0&&(Math.abs(n.z)===1?Ss.x+=1e-4:Ss.z+=1e-4,Ss.normalize(),Or.crossVectors(n,Ss)),Or.normalize(),Gl.crossVectors(Ss,Or),s[0]=Or.x,s[4]=Gl.x,s[8]=Ss.x,s[1]=Or.y,s[5]=Gl.y,s[9]=Ss.y,s[2]=Or.z,s[6]=Gl.z,s[10]=Ss.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],p=n[5],d=n[9],u=n[13],x=n[2],S=n[6],g=n[10],f=n[14],y=n[3],E=n[7],_=n[11],I=n[15],A=s[0],m=s[4],M=s[8],O=s[12],D=s[1],G=s[5],H=s[9],nt=s[13],B=s[2],it=s[6],ut=s[10],q=s[14],ct=s[3],Y=s[7],L=s[11],ot=s[15];return r[0]=o*A+a*D+c*B+l*ct,r[4]=o*m+a*G+c*it+l*Y,r[8]=o*M+a*H+c*ut+l*L,r[12]=o*O+a*nt+c*q+l*ot,r[1]=h*A+p*D+d*B+u*ct,r[5]=h*m+p*G+d*it+u*Y,r[9]=h*M+p*H+d*ut+u*L,r[13]=h*O+p*nt+d*q+u*ot,r[2]=x*A+S*D+g*B+f*ct,r[6]=x*m+S*G+g*it+f*Y,r[10]=x*M+S*H+g*ut+f*L,r[14]=x*O+S*nt+g*q+f*ot,r[3]=y*A+E*D+_*B+I*ct,r[7]=y*m+E*G+_*it+I*Y,r[11]=y*M+E*H+_*ut+I*L,r[15]=y*O+E*nt+_*q+I*ot,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],p=t[6],d=t[10],u=t[14],x=t[3],S=t[7],g=t[11],f=t[15],y=c*u-l*d,E=a*u-l*p,_=a*d-c*p,I=o*u-l*h,A=o*d-c*h,m=o*p-a*h;return e*(S*y-g*E+f*_)-n*(x*y-g*I+f*A)+s*(x*E-S*I+f*m)-r*(x*_-S*A+g*m)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],h=t[10];return e*(o*h-a*l)-n*(r*h-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],p=t[9],d=t[10],u=t[11],x=t[12],S=t[13],g=t[14],f=t[15],y=e*a-n*o,E=e*c-s*o,_=e*l-r*o,I=n*c-s*a,A=n*l-r*a,m=s*l-r*c,M=h*S-p*x,O=h*g-d*x,D=h*f-u*x,G=p*g-d*S,H=p*f-u*S,nt=d*f-u*g,B=y*nt-E*H+_*G+I*D-A*O+m*M;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let it=1/B;return t[0]=(a*nt-c*H+l*G)*it,t[1]=(s*H-n*nt-r*G)*it,t[2]=(S*m-g*A+f*I)*it,t[3]=(d*A-p*m-u*I)*it,t[4]=(c*D-o*nt-l*O)*it,t[5]=(e*nt-s*D+r*O)*it,t[6]=(g*_-x*m-f*E)*it,t[7]=(h*m-d*_+u*E)*it,t[8]=(o*H-a*D+l*M)*it,t[9]=(n*D-e*H-r*M)*it,t[10]=(x*A-S*_+f*y)*it,t[11]=(p*_-h*A-u*y)*it,t[12]=(a*O-o*G-c*M)*it,t[13]=(e*G-n*O+s*M)*it,t[14]=(S*E-x*I-g*y)*it,t[15]=(h*I-p*E+d*y)*it,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,p=a+a,d=r*l,u=r*h,x=r*p,S=o*h,g=o*p,f=a*p,y=c*l,E=c*h,_=c*p,I=n.x,A=n.y,m=n.z;return s[0]=(1-(S+f))*I,s[1]=(u+_)*I,s[2]=(x-E)*I,s[3]=0,s[4]=(u-_)*A,s[5]=(1-(d+f))*A,s[6]=(g+y)*A,s[7]=0,s[8]=(x+E)*m,s[9]=(g-y)*m,s[10]=(1-(d+S))*m,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Po.set(s[0],s[1],s[2]).length(),a=Po.set(s[4],s[5],s[6]).length(),c=Po.set(s[8],s[9],s[10]).length();r<0&&(o=-o),$s.copy(this);let l=1/o,h=1/a,p=1/c;return $s.elements[0]*=l,$s.elements[1]*=l,$s.elements[2]*=l,$s.elements[4]*=h,$s.elements[5]*=h,$s.elements[6]*=h,$s.elements[8]*=p,$s.elements[9]*=p,$s.elements[10]*=p,e.setFromRotationMatrix($s),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,s,r,o,a=Ns,c=!1){let l=this.elements,h=2*r/(e-t),p=2*r/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s),x,S;if(c)x=r/(o-r),S=o*r/(o-r);else if(a===Ns)x=-(o+r)/(o-r),S=-2*o*r/(o-r);else if(a===Ko)x=-o/(o-r),S=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=p,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=S,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Ns,c=!1){let l=this.elements,h=2/(e-t),p=2/(n-s),d=-(e+t)/(e-t),u=-(n+s)/(n-s),x,S;if(c)x=1/(o-r),S=o/(o-r);else if(a===Ns)x=-2/(o-r),S=-(o+r)/(o-r);else if(a===Ko)x=-1/(o-r),S=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=p,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=x,l[14]=S,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Yc.prototype.isMatrix4=!0;var Ye=Yc,Po=new R,$s=new Ye,wm=new R(0,0,0),Tm=new R(1,1,1),Or=new R,Gl=new R,Ss=new R,Hd=new Ye,Wd=new Ti,$i=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],p=s[2],d=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(dn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-dn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(dn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,u),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-dn(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(dn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-dn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:Fe("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Hd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Hd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Wd.setFromEuler(this),this.setFromQuaternion(Wd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$i.DEFAULT_ORDER="XYZ";var Wa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Em=0,Xd=new R,Io=new Ti,_r=new Ye,Vl=new R,Ea=new R,Am=new R,Cm=new Ti,qd=new R(1,0,0),Yd=new R(0,1,0),Zd=new R(0,0,1),Kd={type:"added"},Rm={type:"removed"},Do={type:"childadded",child:null},ru={type:"childremoved",child:null},oi=class i extends tr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Em++}),this.uuid=Qr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new R,e=new $i,n=new Ti,s=new R(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ye},normalMatrix:{value:new Qe}}),this.matrix=new Ye,this.matrixWorld=new Ye,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Io.setFromAxisAngle(t,e),this.quaternion.multiply(Io),this}rotateOnWorldAxis(t,e){return Io.setFromAxisAngle(t,e),this.quaternion.premultiply(Io),this}rotateX(t){return this.rotateOnAxis(qd,t)}rotateY(t){return this.rotateOnAxis(Yd,t)}rotateZ(t){return this.rotateOnAxis(Zd,t)}translateOnAxis(t,e){return Xd.copy(t).applyQuaternion(this.quaternion),this.position.add(Xd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(qd,t)}translateY(t){return this.translateOnAxis(Yd,t)}translateZ(t){return this.translateOnAxis(Zd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(_r.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Vl.copy(t):Vl.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ea.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_r.lookAt(Ea,Vl,this.up):_r.lookAt(Vl,Ea,this.up),this.quaternion.setFromRotationMatrix(_r),s&&(_r.extractRotation(s.matrixWorld),Io.setFromRotationMatrix(_r),this.quaternion.premultiply(Io.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(qe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Kd),Do.child=t,this.dispatchEvent(Do),Do.child=null):qe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Rm),ru.child=t,this.dispatchEvent(ru),ru.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),_r.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),_r.multiply(t.parent.matrixWorld)),t.applyMatrix4(_r),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Kd),Do.child=t,this.dispatchEvent(Do),Do.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ea,t,Am),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ea,Cm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let p=c[l];r(t.shapes,p)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),p=o(t.shapes),d=o(t.skeletons),u=o(t.animations),x=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};oi.DEFAULT_UP=new R(0,1,0);oi.DEFAULT_MATRIX_AUTO_UPDATE=!0;oi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ve=class extends oi{constructor(){super(),this.isGroup=!0,this.type="Group"}},Pm={type:"move"},Qo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let S of t.hand.values()){let g=e.getJointPose(S,n),f=this._getHandJoint(l,S);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let h=l.joints["index-finger-tip"],p=l.joints["thumb-tip"],d=h.position.distanceTo(p.position),u=.02,x=.005;l.inputState.pinching&&d>u+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=u-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Pm)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ve;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},jf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Br={h:0,s:0,l:0},Hl={h:0,s:0,l:0};function ou(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ut=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=rs){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,vn.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=vn.workingColorSpace){return this.r=t,this.g=e,this.b=n,vn.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=vn.workingColorSpace){if(t=Qu(t,1),e=dn(e,0,1),n=dn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ou(o,r,t+1/3),this.g=ou(o,r,t),this.b=ou(o,r,t-1/3)}return vn.colorSpaceToWorking(this,s),this}setStyle(t,e=rs){function n(r){r!==void 0&&parseFloat(r)<1&&Fe("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Fe("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Fe("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=rs){let n=jf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Fe("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=wr(t.r),this.g=wr(t.g),this.b=wr(t.b),this}copyLinearToSRGB(t){return this.r=Yo(t.r),this.g=Yo(t.g),this.b=Yo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=rs){return vn.workingToColorSpace(Ki.copy(this),t),Math.round(dn(Ki.r*255,0,255))*65536+Math.round(dn(Ki.g*255,0,255))*256+Math.round(dn(Ki.b*255,0,255))}getHexString(t=rs){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=vn.workingColorSpace){vn.workingToColorSpace(Ki.copy(this),e);let n=Ki.r,s=Ki.g,r=Ki.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let p=o-a;switch(l=h<=.5?p/(o+a):p/(2-o-a),o){case n:c=(s-r)/p+(s<r?6:0);break;case s:c=(r-n)/p+2;break;case r:c=(n-s)/p+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=vn.workingColorSpace){return vn.workingToColorSpace(Ki.copy(this),e),t.r=Ki.r,t.g=Ki.g,t.b=Ki.b,t}getStyle(t=rs){vn.workingToColorSpace(Ki.copy(this),t);let e=Ki.r,n=Ki.g,s=Ki.b;return t!==rs?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Br),this.setHSL(Br.h+t,Br.s+e,Br.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Br),t.getHSL(Hl);let n=Ba(Br.h,Hl.h,e),s=Ba(Br.s,Hl.s,e),r=Ba(Br.l,Hl.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ki=new Ut;Ut.NAMES=jf;var Xa=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ut(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ta=class extends oi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $i,this.environmentIntensity=1,this.environmentRotation=new $i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},js=new R,vr=new R,au=new R,yr=new R,Lo=new R,No=new R,Jd=new R,lu=new R,cu=new R,hu=new R,uu=new mi,du=new mi,fu=new mi,br=class i{constructor(t=new R,e=new R,n=new R){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),js.subVectors(t,e),s.cross(js);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){js.subVectors(s,e),vr.subVectors(n,e),au.subVectors(t,e);let o=js.dot(js),a=js.dot(vr),c=js.dot(au),l=vr.dot(vr),h=vr.dot(au),p=o*l-a*a;if(p===0)return r.set(0,0,0),null;let d=1/p,u=(l*c-a*h)*d,x=(o*h-a*c)*d;return r.set(1-u-x,x,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,yr)===null?!1:yr.x>=0&&yr.y>=0&&yr.x+yr.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,yr)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,yr.x),c.addScaledVector(o,yr.y),c.addScaledVector(a,yr.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return uu.setScalar(0),du.setScalar(0),fu.setScalar(0),uu.fromBufferAttribute(t,e),du.fromBufferAttribute(t,n),fu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(uu,r.x),o.addScaledVector(du,r.y),o.addScaledVector(fu,r.z),o}static isFrontFacing(t,e,n,s){return js.subVectors(n,e),vr.subVectors(t,e),js.cross(vr).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return js.subVectors(this.c,this.b),vr.subVectors(this.a,this.b),js.cross(vr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Lo.subVectors(s,n),No.subVectors(r,n),lu.subVectors(t,n);let c=Lo.dot(lu),l=No.dot(lu);if(c<=0&&l<=0)return e.copy(n);cu.subVectors(t,s);let h=Lo.dot(cu),p=No.dot(cu);if(h>=0&&p<=h)return e.copy(s);let d=c*p-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),e.copy(n).addScaledVector(Lo,o);hu.subVectors(t,r);let u=Lo.dot(hu),x=No.dot(hu);if(x>=0&&u<=x)return e.copy(r);let S=u*l-c*x;if(S<=0&&l>=0&&x<=0)return a=l/(l-x),e.copy(n).addScaledVector(No,a);let g=h*x-u*p;if(g<=0&&p-h>=0&&u-x>=0)return Jd.subVectors(r,s),a=(p-h)/(p-h+(u-x)),e.copy(s).addScaledVector(Jd,a);let f=1/(g+S+d);return o=S*f,a=d*f,e.copy(n).addScaledVector(Lo,o).addScaledVector(No,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ws=class{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Qs.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Qs.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Qs.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Qs):Qs.fromBufferAttribute(r,o),Qs.applyMatrix4(t.matrixWorld),this.expandByPoint(Qs);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Wl.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Wl.copy(n.boundingBox)),Wl.applyMatrix4(t.matrixWorld),this.union(Wl)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Qs),Qs.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Aa),Xl.subVectors(this.max,Aa),Uo.subVectors(t.a,Aa),Fo.subVectors(t.b,Aa),Oo.subVectors(t.c,Aa),zr.subVectors(Fo,Uo),kr.subVectors(Oo,Fo),oo.subVectors(Uo,Oo);let e=[0,-zr.z,zr.y,0,-kr.z,kr.y,0,-oo.z,oo.y,zr.z,0,-zr.x,kr.z,0,-kr.x,oo.z,0,-oo.x,-zr.y,zr.x,0,-kr.y,kr.x,0,-oo.y,oo.x,0];return!pu(e,Uo,Fo,Oo,Xl)||(e=[1,0,0,0,1,0,0,0,1],!pu(e,Uo,Fo,Oo,Xl))?!1:(ql.crossVectors(zr,kr),e=[ql.x,ql.y,ql.z],pu(e,Uo,Fo,Oo,Xl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Qs).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Qs).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Mr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Mr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Mr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Mr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Mr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Mr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Mr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Mr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Mr),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Mr=[new R,new R,new R,new R,new R,new R,new R,new R],Qs=new R,Wl=new ws,Uo=new R,Fo=new R,Oo=new R,zr=new R,kr=new R,oo=new R,Aa=new R,Xl=new R,ql=new R,ao=new R;function pu(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ao.fromArray(i,r);let a=s.x*Math.abs(ao.x)+s.y*Math.abs(ao.y)+s.z*Math.abs(ao.z),c=t.dot(ao),l=e.dot(ao),h=n.dot(ao);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Pi=new R,Yl=new ee,Im=0,gs=class extends tr{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Im++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=$u,this.updateRanges=[],this.gpuType=Bs,this.version=0,this._normalizationScale=t!==void 0?Uh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Yl.fromBufferAttribute(this,e),Yl.applyMatrix3(t),this.setXY(e,Yl.x,Yl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Pi.fromBufferAttribute(this,e),Pi.applyMatrix3(t),this.setXYZ(e,Pi.x,Pi.y,Pi.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Pi.fromBufferAttribute(this,e),Pi.applyMatrix4(t),this.setXYZ(e,Pi.x,Pi.y,Pi.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Pi.fromBufferAttribute(this,e),Pi.applyNormalMatrix(t),this.setXYZ(e,Pi.x,Pi.y,Pi.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Pi.fromBufferAttribute(this,e),Pi.transformDirection(t),this.setXYZ(e,Pi.x,Pi.y,Pi.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ed(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):nd(t,this.array)}};var qa=class extends gs{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ya=class extends gs{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ke=class extends gs{constructor(t,e,n){super(new Float32Array(t),e,n)}},Dm=new ws,Ca=new R,mu=new R,hr=class{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Dm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ca.subVectors(t,this.center);let e=Ca.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ca,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(mu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ca.copy(t.center).add(mu)),this.expandByPoint(Ca.copy(t.center).sub(mu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Lm=0,Ls=new Ye,gu=new oi,Bo=new R,bs=new ws,Ra=new ws,ki=new R,Wn=class i extends tr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Lm++}),this.uuid=Qr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(sm(t)?Ya:qa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ls.makeRotationFromQuaternion(t),this.applyMatrix4(Ls),this}rotateX(t){return Ls.makeRotationX(t),this.applyMatrix4(Ls),this}rotateY(t){return Ls.makeRotationY(t),this.applyMatrix4(Ls),this}rotateZ(t){return Ls.makeRotationZ(t),this.applyMatrix4(Ls),this}translate(t,e,n){return Ls.makeTranslation(t,e,n),this.applyMatrix4(Ls),this}scale(t,e,n){return Ls.makeScale(t,e,n),this.applyMatrix4(Ls),this}lookAt(t){return gu.lookAt(t),gu.updateMatrix(),this.applyMatrix4(gu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bo).negate(),this.translate(Bo.x,Bo.y,Bo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ke(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Fe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ws);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];bs.setFromBufferAttribute(r),this.morphTargetsRelative?(ki.addVectors(this.boundingBox.min,bs.min),this.boundingBox.expandByPoint(ki),ki.addVectors(this.boundingBox.max,bs.max),this.boundingBox.expandByPoint(ki)):(this.boundingBox.expandByPoint(bs.min),this.boundingBox.expandByPoint(bs.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){let n=this.boundingSphere.center;if(bs.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ra.setFromBufferAttribute(a),this.morphTargetsRelative?(ki.addVectors(bs.min,Ra.min),bs.expandByPoint(ki),ki.addVectors(bs.max,Ra.max),bs.expandByPoint(ki)):(bs.expandByPoint(Ra.min),bs.expandByPoint(Ra.max))}bs.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)ki.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ki));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)ki.fromBufferAttribute(a,l),c&&(Bo.fromBufferAttribute(t,l),ki.add(Bo)),s=Math.max(s,n.distanceToSquared(ki))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new gs(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let O=0;O<n.count;O++)a[O]=new R,c[O]=new R;let h=new R,p=new R,d=new R,u=new ee,x=new ee,S=new ee,g=new R,f=new R;function y(O,D,G){l[O]=l[D]=l[G]=1,h.fromBufferAttribute(n,O),p.fromBufferAttribute(n,D),d.fromBufferAttribute(n,G),u.fromBufferAttribute(r,O),x.fromBufferAttribute(r,D),S.fromBufferAttribute(r,G),p.sub(h),d.sub(h),x.sub(u),S.sub(u);let H=1/(x.x*S.y-S.x*x.y);isFinite(H)&&(g.copy(p).multiplyScalar(S.y).addScaledVector(d,-x.y).multiplyScalar(H),f.copy(d).multiplyScalar(x.x).addScaledVector(p,-S.x).multiplyScalar(H),a[O].add(g),a[D].add(g),a[G].add(g),c[O].add(f),c[D].add(f),c[G].add(f))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let O=0,D=E.length;O<D;++O){let G=E[O],H=G.start,nt=G.count;for(let B=H,it=H+nt;B<it;B+=3)y(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let _=new R,I=new R,A=new R,m=new R;function M(O){A.fromBufferAttribute(s,O),m.copy(A);let D=a[O];_.copy(D),_.sub(A.multiplyScalar(A.dot(D))).normalize(),I.crossVectors(m,D);let H=I.dot(c[O])<0?-1:1;o.setXYZW(O,_.x,_.y,_.z,H)}for(let O=0,D=n.count;O<D;++O)l[O]&&M(O);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new gs(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let s=new R,r=new R,o=new R,a=new R,c=new R,l=new R,h=new R,p=new R;if(t)for(let d=0,u=t.count;d<u;d+=3){let x=t.getX(d+0),S=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,S),o.fromBufferAttribute(e,g),h.subVectors(o,r),p.subVectors(s,r),h.cross(p),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,S),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(S,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,u=e.count;d<u;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),p.subVectors(s,r),h.cross(p),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ki.fromBufferAttribute(t,e),ki.normalize(),t.setXYZ(e,ki.x,ki.y,ki.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,p=a.normalized,d=new l.constructor(c.length*h),u=0,x=0;for(let S=0,g=c.length;S<g;S++){a.isInterleavedBufferAttribute?u=c[S]*a.data.stride+a.offset:u=c[S]*h;for(let f=0;f<h;f++)d[x++]=l[u++]}return new gs(d,h,p)}if(this.index===null)return Fe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,p=l.length;h<p;h++){let d=l[h],u=t(d,n);c.push(u)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let p=0,d=l.length;p<d;p++){let u=l[p];h.push(u.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],p=r[l];for(let d=0,u=p.length;d<u;d++)h.push(p[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let p=o[l];this.addGroup(p.start,p.count,p.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Za=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=$u,this.updateRanges=[],this.version=0,this.uuid=Qr()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=$d(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=$d(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function $d(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Qr()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var ss=new R,ea=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Uh(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ss.fromBufferAttribute(this,e),ss.applyMatrix4(t),this.setXYZ(e,ss.x,ss.y,ss.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ss.fromBufferAttribute(this,e),ss.applyNormalMatrix(t),this.setXYZ(e,ss.x,ss.y,ss.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ss.fromBufferAttribute(this,e),ss.transformDirection(t),this.setXYZ(e,ss.x,ss.y,ss.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Va("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new gs(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Va("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ed(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):nd(t,this.data.array)}},xu=new R,Nm=new R,Um=new Qe,os=class{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=xu.subVectors(n,e).cross(Nm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(xu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Um.getNormalMatrix(t),s=this.coplanarPoint(xu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Fm=0,Fs=class extends tr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fm++}),this.uuid=Qr(),this.name="",this.type="Material",this.blending=fa,this.side=Jr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bu,this.blendDst=zu,this.blendEquation=Os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=Zo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gc,this.stencilZFail=gc,this.stencilZPass=gc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Fe(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Fe(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ut().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new os().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ee().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ee().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},uo=class extends Fs{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},zo,Pa=new R,ko=new R,Go=new R,Vo=new ee,Ia=new ee,Qf=new Ye,Zl=new R,Da=new R,Kl=new R,jd=new ee,_u=new ee,Qd=new ee,na=class extends oi{constructor(t=new uo){if(super(),this.isSprite=!0,this.type="Sprite",zo===void 0){zo=new Wn;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Za(e,5);zo.setIndex([0,1,2,0,2,3]),zo.setAttribute("position",new ea(n,3,0,!1)),zo.setAttribute("uv",new ea(n,2,3,!1))}this.geometry=zo,this.material=t,this.center=new ee(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&qe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ko.setFromMatrixScale(this.matrixWorld),Qf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Go.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ko.multiplyScalar(-Go.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Jl(Zl.set(-.5,-.5,0),Go,o,ko,s,r),Jl(Da.set(.5,-.5,0),Go,o,ko,s,r),Jl(Kl.set(.5,.5,0),Go,o,ko,s,r),jd.set(0,0),_u.set(1,0),Qd.set(1,1);let a=t.ray.intersectTriangle(Zl,Da,Kl,!1,Pa);if(a===null&&(Jl(Da.set(-.5,.5,0),Go,o,ko,s,r),_u.set(0,1),a=t.ray.intersectTriangle(Zl,Kl,Da,!1,Pa),a===null))return;let c=t.ray.origin.distanceTo(Pa);c<t.near||c>t.far||e.push({distance:c,point:Pa.clone(),uv:br.getInterpolation(Pa,Zl,Da,Kl,jd,_u,Qd,new ee),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function Jl(i,t,e,n,s,r){Vo.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ia.x=r*Vo.x-s*Vo.y,Ia.y=s*Vo.x+r*Vo.y):Ia.copy(Vo),i.copy(t),i.x+=Ia.x,i.y+=Ia.y,i.applyMatrix4(Qf)}var Sr=new R,vu=new R,$l=new R,jl=new R,Vr=class{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Sr)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Sr.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Sr.copy(this.origin).addScaledVector(this.direction,e),Sr.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){vu.copy(t).add(e).multiplyScalar(.5),$l.copy(e).sub(t).normalize(),jl.copy(this.origin).sub(vu);let r=t.distanceTo(e)*.5,o=-this.direction.dot($l),a=jl.dot(this.direction),c=-jl.dot($l),l=jl.lengthSq(),h=Math.abs(1-o*o),p,d,u,x;if(h>0)if(p=o*c-a,d=o*a-c,x=r*h,p>=0)if(d>=-x)if(d<=x){let S=1/h;p*=S,d*=S,u=p*(p+o*d+2*a)+d*(o*p+d+2*c)+l}else d=r,p=Math.max(0,-(o*d+a)),u=-p*p+d*(d+2*c)+l;else d=-r,p=Math.max(0,-(o*d+a)),u=-p*p+d*(d+2*c)+l;else d<=-x?(p=Math.max(0,-(-o*r+a)),d=p>0?-r:Math.min(Math.max(-r,-c),r),u=-p*p+d*(d+2*c)+l):d<=x?(p=0,d=Math.min(Math.max(-r,-c),r),u=d*(d+2*c)+l):(p=Math.max(0,-(o*r+a)),d=p>0?r:Math.min(Math.max(-r,-c),r),u=-p*p+d*(d+2*c)+l);else d=o>0?-r:r,p=Math.max(0,-(o*d+a)),u=-p*p+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(vu).addScaledVector($l,d),u}intersectSphere(t,e){if(t.radius<0)return null;Sr.subVectors(t.center,this.origin);let n=Sr.dot(this.direction),s=Sr.dot(Sr)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),p>=0?(a=(t.min.z-d.z)*p,c=(t.max.z-d.z)*p):(a=(t.max.z-d.z)*p,c=(t.min.z-d.z)*p),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Sr)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,p=t.x-o.x,d=t.y-o.y,u=t.z-o.z,x=e.x-o.x,S=e.y-o.y,g=e.z-o.z,f=n.x-o.x,y=n.y-o.y,E=n.z-o.z,_=Math.abs(c),I=Math.abs(l),A=Math.abs(h),m,M,O,D,G,H,nt,B,it,ut,q,ct;if(_>=I&&_>=A?(O=c,H=p,it=x,ct=f,c>=0?(m=l,M=h,D=d,G=u,nt=S,B=g,ut=y,q=E):(m=h,M=l,D=u,G=d,nt=g,B=S,ut=E,q=y)):I>=A?(O=l,H=d,it=S,ct=y,l>=0?(m=h,M=c,D=u,G=p,nt=g,B=x,ut=E,q=f):(m=c,M=h,D=p,G=u,nt=x,B=g,ut=f,q=E)):(O=h,H=u,it=g,ct=E,h>=0?(m=c,M=l,D=p,G=d,nt=x,B=S,ut=f,q=y):(m=l,M=c,D=d,G=p,nt=S,B=x,ut=y,q=f)),O===0)return null;let Y=m/O,L=M/O,ot=1/O,St=D-Y*H,te=G-L*H,Q=nt-Y*it,At=B-L*it,Jt=ut-Y*ct,me=q-L*ct,wt=Jt*At-me*Q,ye=St*me-te*Jt,Ue=Q*te-At*St;if(s){if(wt<0||ye<0||Ue<0)return null}else if((wt<0||ye<0||Ue<0)&&(wt>0||ye>0||Ue>0))return null;let de=wt+ye+Ue;if(de===0)return null;let Ge=ot*(wt*H+ye*it+Ue*ct);return(de>0?Ge<0:Ge>0)?null:this.at(Ge/de,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ji=class extends Fs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.combine=ku,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},tf=new Ye,lo=new Vr,Ql=new hr,ef=new R,tc=new R,ec=new R,nc=new R,yu=new R,ic=new R,nf=new R,sc=new R,Ne=class extends oi{constructor(t=new Wn,e=new ji){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ic.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],p=r[c];h!==0&&(yu.fromBufferAttribute(p,t),o?ic.addScaledVector(yu,h):ic.addScaledVector(yu.sub(e),h))}e.add(ic)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ql.copy(n.boundingSphere),Ql.applyMatrix4(r),lo.copy(t.ray).recast(t.near),!(Ql.containsPoint(lo.origin)===!1&&(lo.intersectSphere(Ql,ef)===null||lo.origin.distanceToSquared(ef)>(t.far-t.near)**2))&&(tf.copy(r).invert(),lo.copy(t.ray).applyMatrix4(tf),!(n.boundingBox!==null&&lo.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,lo)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,d=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,S=d.length;x<S;x++){let g=d[x],f=o[g.materialIndex],y=Math.max(g.start,u.start),E=Math.min(a.count,Math.min(g.start+g.count,u.start+u.count));for(let _=y,I=E;_<I;_+=3){let A=a.getX(_),m=a.getX(_+1),M=a.getX(_+2);s=rc(this,f,t,n,l,h,p,A,m,M),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let x=Math.max(0,u.start),S=Math.min(a.count,u.start+u.count);for(let g=x,f=S;g<f;g+=3){let y=a.getX(g),E=a.getX(g+1),_=a.getX(g+2);s=rc(this,o,t,n,l,h,p,y,E,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,S=d.length;x<S;x++){let g=d[x],f=o[g.materialIndex],y=Math.max(g.start,u.start),E=Math.min(c.count,Math.min(g.start+g.count,u.start+u.count));for(let _=y,I=E;_<I;_+=3){let A=_,m=_+1,M=_+2;s=rc(this,f,t,n,l,h,p,A,m,M),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let x=Math.max(0,u.start),S=Math.min(c.count,u.start+u.count);for(let g=x,f=S;g<f;g+=3){let y=g,E=g+1,_=g+2;s=rc(this,o,t,n,l,h,p,y,E,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Om(i,t,e,n,s,r,o,a){let c;if(t.side===Xi?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Jr,a),c===null)return null;sc.copy(a),sc.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(sc);return l<e.near||l>e.far?null:{distance:l,point:sc.clone(),object:i}}function rc(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,tc),i.getVertexPosition(c,ec),i.getVertexPosition(l,nc);let h=Om(i,t,e,n,tc,ec,nc,nf);if(h){let p=new R;br.getBarycoord(nf,tc,ec,nc,p),s&&(h.uv=br.getInterpolatedAttribute(s,a,c,l,p,new ee)),r&&(h.uv1=br.getInterpolatedAttribute(r,a,c,l,p,new ee)),o&&(h.normal=br.getInterpolatedAttribute(o,a,c,l,p,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new R,materialIndex:0};br.getNormal(tc,ec,nc,d.normal),h.face=d,h.barycoord=p}return h}var Er=class extends ls{constructor(t=null,e=1,n=1,s,r,o,a,c,l=wi,h=wi,p,d){super(null,o,a,c,l,h,s,r,p,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ia=class extends gs{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ho=new Ye,sf=new Ye,oc=[],rf=new ws,Bm=new Ye,La=new Ne,Na=new hr,Ii=class extends Ne{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ia(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Bm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ws),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ho),rf.copy(t.boundingBox).applyMatrix4(Ho),this.boundingBox.union(rf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new hr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ho),Na.copy(t.boundingSphere).applyMatrix4(Ho),this.boundingSphere.union(Na)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(La.geometry=this.geometry,La.material=this.material,La.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Na.copy(this.boundingSphere),Na.applyMatrix4(n),t.ray.intersectsSphere(Na)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ho),sf.multiplyMatrices(n,Ho),La.matrixWorld=sf,La.raycast(t,oc);for(let o=0,a=oc.length;o<a;o++){let c=oc[o];c.instanceId=r,c.object=this,e.push(c)}oc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ia(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Er(new Float32Array(s*this.count),s,this.count,eh,Bs));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},co=new hr,zm=new ee(.5,.5),ac=new R,Hr=class{constructor(t=new os,e=new os,n=new os,s=new os,r=new os,o=new os){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ns,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],p=r[5],d=r[6],u=r[7],x=r[8],S=r[9],g=r[10],f=r[11],y=r[12],E=r[13],_=r[14],I=r[15];if(s[0].setComponents(l-o,u-h,f-x,I-y).normalize(),s[1].setComponents(l+o,u+h,f+x,I+y).normalize(),s[2].setComponents(l+a,u+p,f+S,I+E).normalize(),s[3].setComponents(l-a,u-p,f-S,I-E).normalize(),n)s[4].setComponents(c,d,g,_).normalize(),s[5].setComponents(l-c,u-d,f-g,I-_).normalize();else if(s[4].setComponents(l-c,u-d,f-g,I-_).normalize(),e===Ns)s[5].setComponents(l+c,u+d,f+g,I+_).normalize();else if(e===Ko)s[5].setComponents(c,d,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),co.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),co.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(co)}intersectsSprite(t){co.center.set(0,0,0);let e=zm.distanceTo(t.center);return co.radius=.7071067811865476+e,co.applyMatrix4(t.matrixWorld),this.intersectsSphere(co)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ac.x=s.normal.x>0?t.max.x:t.min.x,ac.y=s.normal.y>0?t.max.y:t.min.y,ac.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ac)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},of=new Ye,Rc=class i{constructor(){this.coordinateSystem=Ns,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];of.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Hr),n[s].setFromProjectionMatrix(of,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Hr),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var sa=class extends Fs{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ut(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Pc=new R,Ic=new R,af=new Ye,Ua=new Vr,lc=new hr,Mu=new R,lf=new R,Ka=class extends oi{constructor(t=new Wn,e=new sa){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Pc.fromBufferAttribute(e,s-1),Ic.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Pc.distanceTo(Ic);t.setAttribute("lineDistance",new Ke(n,1))}else Fe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),lc.copy(n.boundingSphere),lc.applyMatrix4(s),lc.radius+=r,t.ray.intersectsSphere(lc)===!1)return;af.copy(s).invert(),Ua.copy(t.ray).applyMatrix4(af);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let u=Math.max(0,o.start),x=Math.min(h.count,o.start+o.count);for(let S=u,g=x-1;S<g;S+=l){let f=h.getX(S),y=h.getX(S+1),E=cc(this,t,Ua,c,f,y,S);E&&e.push(E)}if(this.isLineLoop){let S=h.getX(x-1),g=h.getX(u),f=cc(this,t,Ua,c,S,g,x-1);f&&e.push(f)}}else{let u=Math.max(0,o.start),x=Math.min(d.count,o.start+o.count);for(let S=u,g=x-1;S<g;S+=l){let f=cc(this,t,Ua,c,S,S+1,S);f&&e.push(f)}if(this.isLineLoop){let S=cc(this,t,Ua,c,x-1,u,x-1);S&&e.push(S)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function cc(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(Pc.fromBufferAttribute(a,s),Ic.fromBufferAttribute(a,r),e.distanceSqToSegment(Pc,Ic,Mu,lf)>n)return;Mu.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Mu);if(!(l<t.near||l>t.far))return{distance:l,point:lf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Ar=class extends Fs{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},cf=new Ye,Pu=new Vr,hc=new hr,uc=new R,Wr=class extends oi{constructor(t=new Wn,e=new Ar){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),hc.copy(n.boundingSphere),hc.applyMatrix4(s),hc.radius+=r,t.ray.intersectsSphere(hc)===!1)return;cf.copy(s).invert(),Pu.copy(t.ray).applyMatrix4(cf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,p=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),u=Math.min(l.count,o.start+o.count);for(let x=d,S=u;x<S;x++){let g=l.getX(x);uc.fromBufferAttribute(p,g),hf(uc,g,c,s,t,e,this)}}else{let d=Math.max(0,o.start),u=Math.min(p.count,o.start+o.count);for(let x=d,S=u;x<S;x++)uc.fromBufferAttribute(p,x),hf(uc,x,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function hf(i,t,e,n,s,r,o){let a=Pu.distanceSqToPoint(i);if(a<e){let c=new R;Pu.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ja=class extends ls{constructor(t=[],e=_o,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Cr=class extends ls{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var er=class extends ls{constructor(t,e,n=ir,s,r,o,a=wi,c=wi,l,h=Tr,p=1){if(h!==Tr&&h!==sr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:p};super(d,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new jo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},$a=class extends er{constructor(t,e=ir,n=_o,s,r,o=wi,a=wi,c,l=Tr){let h={width:t,height:t,depth:1},p=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,c,l),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ja=class extends ls{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Pe=class i extends Wn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],p=[],d=0,u=0;x("z","y","x",-1,-1,n,e,t,o,r,0),x("z","y","x",1,-1,n,e,-t,o,r,1),x("x","z","y",1,1,t,n,e,s,o,2),x("x","z","y",1,-1,t,n,-e,s,o,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ke(l,3)),this.setAttribute("normal",new Ke(h,3)),this.setAttribute("uv",new Ke(p,2));function x(S,g,f,y,E,_,I,A,m,M,O){let D=_/m,G=I/M,H=_/2,nt=I/2,B=A/2,it=m+1,ut=M+1,q=0,ct=0,Y=new R;for(let L=0;L<ut;L++){let ot=L*G-nt;for(let St=0;St<it;St++){let te=St*D-H;Y[S]=te*y,Y[g]=ot*E,Y[f]=B,l.push(Y.x,Y.y,Y.z),Y[S]=0,Y[g]=0,Y[f]=A>0?1:-1,h.push(Y.x,Y.y,Y.z),p.push(St/m),p.push(1-L/M),q+=1}}for(let L=0;L<M;L++)for(let ot=0;ot<m;ot++){let St=d+ot+it*L,te=d+ot+it*(L+1),Q=d+(ot+1)+it*(L+1),At=d+(ot+1)+it*L;c.push(St,te,At),c.push(te,Q,At),ct+=6}a.addGroup(u,ct,O),u+=ct,d+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ra=class i extends Wn{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],h=e/2,p=Math.PI/2*t,d=e,u=2*p+d,x=n*2+r,S=s+1,g=new R,f=new R;for(let y=0;y<=x;y++){let E=0,_=0,I=0,A=0;if(y<=n){let O=y/n,D=O*Math.PI/2;_=-h-t*Math.cos(D),I=t*Math.sin(D),A=-t*Math.cos(D),E=O*p}else if(y<=n+r){let O=(y-n)/r;_=-h+O*e,I=t,A=0,E=p+O*d}else{let O=(y-n-r)/n,D=O*Math.PI/2;_=h+t*Math.sin(D),I=t*Math.cos(D),A=t*Math.sin(D),E=p+d+O*p}let m=Math.max(0,Math.min(1,E/u)),M=0;y===0?M=.5/s:y===x&&(M=-.5/s);for(let O=0;O<=s;O++){let D=O/s,G=D*Math.PI*2,H=Math.sin(G),nt=Math.cos(G);f.x=-I*nt,f.y=_,f.z=I*H,a.push(f.x,f.y,f.z),g.set(-I*nt,A,I*H),g.normalize(),c.push(g.x,g.y,g.z),l.push(D+M,m)}if(y>0){let O=(y-1)*S;for(let D=0;D<s;D++){let G=O+D,H=O+D+1,nt=y*S+D,B=y*S+D+1;o.push(G,H,nt),o.push(H,B,nt)}}}this.setIndex(o),this.setAttribute("position",new Ke(a,3)),this.setAttribute("normal",new Ke(c,3)),this.setAttribute("uv",new Ke(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Qa=class i extends Wn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new R,h=new ee;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let p=0,d=3;p<=e;p++,d+=3){let u=n+p/e*s;l.x=t*Math.cos(u),l.y=t*Math.sin(u),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let p=1;p<=e;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new Ke(o,3)),this.setAttribute("normal",new Ke(a,3)),this.setAttribute("uv",new Ke(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Rn=class i extends Wn{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],p=[],d=[],u=[],x=0,S=[],g=n/2,f=0;y(),o===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new Ke(p,3)),this.setAttribute("normal",new Ke(d,3)),this.setAttribute("uv",new Ke(u,2));function y(){let _=new R,I=new R,A=0,m=(e-t)/n;for(let M=0;M<=r;M++){let O=[],D=M/r,G=D*(e-t)+t;for(let H=0;H<=s;H++){let nt=H/s,B=nt*c+a,it=Math.sin(B),ut=Math.cos(B);I.x=G*it,I.y=-D*n+g,I.z=G*ut,p.push(I.x,I.y,I.z),_.set(it,m,ut).normalize(),d.push(_.x,_.y,_.z),u.push(nt,1-D),O.push(x++)}S.push(O)}for(let M=0;M<s;M++)for(let O=0;O<r;O++){let D=S[O][M],G=S[O+1][M],H=S[O+1][M+1],nt=S[O][M+1];(t>0||O!==0)&&(h.push(D,G,nt),A+=3),(e>0||O!==r-1)&&(h.push(G,H,nt),A+=3)}l.addGroup(f,A,0),f+=A}function E(_){let I=x,A=new ee,m=new R,M=0,O=_===!0?t:e,D=_===!0?1:-1;for(let H=1;H<=s;H++)p.push(0,g*D,0),d.push(0,D,0),u.push(.5,.5),x++;let G=x;for(let H=0;H<=s;H++){let B=H/s*c+a,it=Math.cos(B),ut=Math.sin(B);m.x=O*ut,m.y=g*D,m.z=O*it,p.push(m.x,m.y,m.z),d.push(0,D,0),A.x=it*.5+.5,A.y=ut*.5*D+.5,u.push(A.x,A.y),x++}for(let H=0;H<s;H++){let nt=I+H,B=G+H;_===!0?h.push(B,B+1,nt):h.push(B+1,B,nt),M+=3}l.addGroup(f,M,_===!0?1:2),f+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},fo=class i extends Rn{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Dc=class i extends Wn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new Ke(r,3)),this.setAttribute("normal",new Ke(r.slice(),3)),this.setAttribute("uv",new Ke(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let E=new R,_=new R,I=new R;for(let A=0;A<e.length;A+=3)u(e[A+0],E),u(e[A+1],_),u(e[A+2],I),c(E,_,I,y)}function c(y,E,_,I){let A=I+1,m=[];for(let M=0;M<=A;M++){m[M]=[];let O=y.clone().lerp(_,M/A),D=E.clone().lerp(_,M/A),G=A-M;for(let H=0;H<=G;H++)H===0&&M===A?m[M][H]=O:m[M][H]=O.clone().lerp(D,H/G)}for(let M=0;M<A;M++)for(let O=0;O<2*(A-M)-1;O++){let D=Math.floor(O/2);O%2===0?(d(m[M][D+1]),d(m[M+1][D]),d(m[M][D])):(d(m[M][D+1]),d(m[M+1][D+1]),d(m[M+1][D]))}}function l(y){let E=new R;for(let _=0;_<r.length;_+=3)E.x=r[_+0],E.y=r[_+1],E.z=r[_+2],E.normalize().multiplyScalar(y),r[_+0]=E.x,r[_+1]=E.y,r[_+2]=E.z}function h(){let y=new R;for(let E=0;E<r.length;E+=3){y.x=r[E+0],y.y=r[E+1],y.z=r[E+2];let _=g(y)/2/Math.PI+.5,I=f(y)/Math.PI+.5;o.push(_,1-I)}x(),p()}function p(){for(let y=0;y<o.length;y+=6){let E=o[y+0],_=o[y+2],I=o[y+4],A=Math.max(E,_,I),m=Math.min(E,_,I);A>.9&&m<.1&&(E<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),I<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function u(y,E){let _=y*3;E.x=t[_+0],E.y=t[_+1],E.z=t[_+2]}function x(){let y=new R,E=new R,_=new R,I=new R,A=new ee,m=new ee,M=new ee;for(let O=0,D=0;O<r.length;O+=9,D+=6){y.set(r[O+0],r[O+1],r[O+2]),E.set(r[O+3],r[O+4],r[O+5]),_.set(r[O+6],r[O+7],r[O+8]),A.set(o[D+0],o[D+1]),m.set(o[D+2],o[D+3]),M.set(o[D+4],o[D+5]),I.copy(y).add(E).add(_).divideScalar(3);let G=g(I);S(A,D+0,y,G),S(m,D+2,E,G),S(M,D+4,_,G)}}function S(y,E,_,I){I<0&&y.x===1&&(o[E]=y.x-1),_.x===0&&_.z===0&&(o[E]=I/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function f(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Lc=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Fe("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,u=(o-h)/d;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new ee:new R);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new R,s=[],r=[],o=[],a=new R,c=new Ye;for(let u=0;u<=t;u++){let x=u/t;s[u]=this.getTangentAt(x,new R)}r[0]=new R,o[0]=new R;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),p=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),p<=l&&(l=p,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(dn(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(c.makeRotationAxis(a,x))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(dn(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let x=1;x<=t;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],u*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}};function id(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,p){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,u=(a-o)/h-(c-o)/(h+p)+(c-a)/p;d*=h,u*=h,s(o,a,d,u)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var uf=new R,df=new R,Su=new id,bu=new id,wu=new id,oa=class extends Lc{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new R){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(df.subVectors(s[0],s[1]).add(s[0]),l=df);let p=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(uf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=uf),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(p),u),S=Math.pow(p.distanceToSquared(d),u),g=Math.pow(d.distanceToSquared(h),u);S<1e-4&&(S=1),x<1e-4&&(x=S),g<1e-4&&(g=S),Su.initNonuniformCatmullRom(l.x,p.x,d.x,h.x,x,S,g),bu.initNonuniformCatmullRom(l.y,p.y,d.y,h.y,x,S,g),wu.initNonuniformCatmullRom(l.z,p.z,d.z,h.z,x,S,g)}else this.curveType==="catmullrom"&&(Su.initCatmullRom(l.x,p.x,d.x,h.x,this.tension),bu.initCatmullRom(l.y,p.y,d.y,h.y,this.tension),wu.initCatmullRom(l.z,p.z,d.z,h.z,this.tension));return n.set(Su.calc(c),bu.calc(c),wu.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new R().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var aa=class i extends Dc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Gi=class i extends Wn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,p=t/a,d=e/c,u=[],x=[],S=[],g=[];for(let f=0;f<h;f++){let y=f*d-o;for(let E=0;E<l;E++){let _=E*p-r;x.push(_,-y,0),S.push(0,0,1),g.push(E/a),g.push(1-f/c)}}for(let f=0;f<c;f++)for(let y=0;y<a;y++){let E=y+l*f,_=y+l*(f+1),I=y+1+l*(f+1),A=y+1+l*f;u.push(E,_,A),u.push(_,I,A)}this.setIndex(u),this.setAttribute("position",new Ke(x,3)),this.setAttribute("normal",new Ke(S,3)),this.setAttribute("uv",new Ke(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Qi=class i extends Wn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],p=new R,d=new R,u=[],x=[],S=[],g=[];for(let f=0;f<=n;f++){let y=[],E=f/n,_=o+E*a,I=t*Math.cos(_),A=Math.sqrt(t*t-I*I),m=0;f===0&&o===0?m=.5/e:f===n&&c===Math.PI&&(m=-.5/e);for(let M=0;M<=e;M++){let O=M/e,D=s+O*r;p.x=-A*Math.cos(D),p.y=I,p.z=A*Math.sin(D),x.push(p.x,p.y,p.z),d.copy(p).normalize(),S.push(d.x,d.y,d.z),g.push(O+m,1-E),y.push(l++)}h.push(y)}for(let f=0;f<n;f++)for(let y=0;y<e;y++){let E=h[f][y+1],_=h[f][y],I=h[f+1][y],A=h[f+1][y+1];(f!==0||o>0)&&u.push(E,_,A),(f!==n-1||c<Math.PI)&&u.push(_,I,A)}this.setIndex(u),this.setAttribute("position",new Ke(x,3)),this.setAttribute("normal",new Ke(S,3)),this.setAttribute("uv",new Ke(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function vo(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(ff(s))s.isRenderTargetTexture?(Fe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(ff(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function es(i){let t={};for(let e=0;e<i.length;e++){let n=vo(i[e]);for(let s in n)t[s]=n[s]}return t}function ff(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function km(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function sd(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:vn.workingColorSpace}var cs={clone:vo,merge:es},Gm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ai=class extends Fs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gm,this.fragmentShader=Vm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=vo(t.uniforms),this.uniformsGroups=km(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ut().setHex(s.value);break;case"v2":this.uniforms[n].value=new ee().fromArray(s.value);break;case"v3":this.uniforms[n].value=new R().fromArray(s.value);break;case"v4":this.uniforms[n].value=new mi().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Qe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ye().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},la=class extends ai{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ht=class extends Fs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bl,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var tl=class extends Fs{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bl,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}};var Nc=class extends Fs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=kf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Uc=class extends Fs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Wo(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function dc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Xr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Fc=class extends Xr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Au,endingEnd:Au}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Cu:r=t,a=2*e-n;break;case Ru:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Cu:o=t,c=2*n-e;break;case Ru:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,p=this._offsetNext,d=this._weightPrev,u=this._weightNext,x=(n-e)/(s-e),S=x*x,g=S*x,f=-d*g+2*d*S-d*x,y=(1+d)*g+(-1.5-2*d)*S+(-.5+d)*x+1,E=(-1-u)*g+(1.5+u)*S+.5*x,_=u*g-u*S;for(let I=0;I!==a;++I)r[I]=f*o[h+I]+y*o[l+I]+E*o[c+I]+_*o[p+I];return r}},Oc=class extends Xr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),p=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*p+o[c+d]*h;return r}},Bc=class extends Xr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},zc=class extends Xr{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this.inTangents,p=this.outTangents;if(!h||!p){let x=(n-e)/(s-e),S=1-x;for(let g=0;g!==a;++g)r[g]=o[l+g]*S+o[c+g]*x;return r}let d=a*2,u=t-1;for(let x=0;x!==a;++x){let S=o[l+x],g=o[c+x],f=u*d+x*2,y=p[f],E=p[f+1],_=t*d+x*2,I=h[_],A=h[_+1],m=Wm(n,e,y,I,s);r[x]=tp(m,S,E,A,g)}return r}};function tp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Hm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Wm(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=tp(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let c=Hm(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var Ts=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Wo(e,this.TimeBufferType),this.values=Wo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Wo(t.times,Array),values:Wo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),dc(t.settings)&&(n.settings={inTangents:Wo(t.settings.inTangents,Array),outTangents:Wo(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Bc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Oc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Fc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new zc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case za:e=this.InterpolantFactoryMethodDiscrete;break;case Tc:e=this.InterpolantFactoryMethodLinear;break;case mc:e=this.InterpolantFactoryMethodSmooth;break;case Eu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Fe("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return za;case this.InterpolantFactoryMethodLinear:return Tc;case this.InterpolantFactoryMethodSmooth:return mc;case this.InterpolantFactoryMethodBezier:return Eu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;dc(this.settings)&&(pf(this.settings.inTangents,t),pf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;dc(this.settings)&&(mf(this.settings.inTangents,t),mf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(qe("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(qe("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){qe("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){qe("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&rm(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){qe("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===mc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let p=a*n,d=p-n,u=p+n;for(let x=0;x!==n;++x){let S=e[p+x];if(S!==e[d+x]||S!==e[u+x]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let p=a*n,d=o*n;for(let u=0;u!==n;++u)e[d+u]=e[p+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,dc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function pf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function mf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Ts.prototype.ValueTypeName="";Ts.prototype.TimeBufferType=Float32Array;Ts.prototype.ValueBufferType=Float32Array;Ts.prototype.DefaultInterpolation=Tc;var qr=class extends Ts{constructor(t,e,n){super(t,e,n)}};qr.prototype.ValueTypeName="bool";qr.prototype.ValueBufferType=Array;qr.prototype.DefaultInterpolation=za;qr.prototype.InterpolantFactoryMethodLinear=void 0;qr.prototype.InterpolantFactoryMethodSmooth=void 0;var kc=class extends Ts{constructor(t,e,n,s){super(t,e,n,s)}};kc.prototype.ValueTypeName="color";var Gc=class extends Ts{constructor(t,e,n,s){super(t,e,n,s)}};Gc.prototype.ValueTypeName="number";var Vc=class extends Xr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Ti.slerpFlat(r,0,o,l-a,o,l,c);return r}},el=class extends Ts{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Vc(this.times,this.values,this.getValueSize(),t)}};el.prototype.ValueTypeName="quaternion";el.prototype.InterpolantFactoryMethodSmooth=void 0;var Yr=class extends Ts{constructor(t,e,n){super(t,e,n)}};Yr.prototype.ValueTypeName="string";Yr.prototype.ValueBufferType=Array;Yr.prototype.DefaultInterpolation=za;Yr.prototype.InterpolantFactoryMethodLinear=void 0;Yr.prototype.InterpolantFactoryMethodSmooth=void 0;var Hc=class extends Ts{constructor(t,e,n,s){super(t,e,n,s)}};Hc.prototype.ValueTypeName="vector";var Wc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,p){return l.push(h,p),this},this.removeHandler=function(h){let p=l.indexOf(h);return p!==-1&&l.splice(p,2),this},this.getHandler=function(h){for(let p=0,d=l.length;p<d;p+=2){let u=l[p],x=l[p+1];if(u.global&&(u.lastIndex=0),u.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ep=new Wc,Xc=class{constructor(t){this.manager=t!==void 0?t:ep,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Xc.DEFAULT_MATERIAL_NAME="__DEFAULT";var ca=class extends oi{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ut(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},nl=class extends ca{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(oi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Tu=new Ye,gf=new R,xf=new R,il=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ee(512,512),this.mapType=ts,this.map=null,this.mapPass=null,this.matrix=new Ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hr,this._frameExtents=new ee(1,1),this._viewportCount=1,this._viewports=[new mi(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;gf.setFromMatrixPosition(t.matrixWorld),e.position.copy(gf),xf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(xf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Tu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Tu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===Ko||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(Tu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},fc=new R,pc=new Ti,lr=new R,sl=class extends oi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ye,this.projectionMatrix=new Ye,this.projectionMatrixInverse=new Ye,this.coordinateSystem=Ns,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(fc,pc,lr),lr.x===1&&lr.y===1&&lr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fc,pc,lr.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(fc,pc,lr),lr.x===1&&lr.y===1&&lr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fc,pc,lr.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Gr=new R,_f=new ee,vf=new ee,Ji=class extends sl{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=$o*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Oa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return $o*2*Math.atan(Math.tan(Oa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Gr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Gr.x,Gr.y).multiplyScalar(-t/Gr.z),Gr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gr.x,Gr.y).multiplyScalar(-t/Gr.z)}getViewSize(t,e){return this.getViewBounds(t,_f,vf),e.subVectors(vf,_f)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Oa*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Iu=class extends il{constructor(){super(new Ji(90,1,.5,500)),this.isPointLightShadow=!0}},ha=class extends ca{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Iu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},po=class extends sl{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Du=class extends il{constructor(){super(new po(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},rl=class extends ca{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(oi.DEFAULT_UP),this.updateMatrix(),this.target=new oi,this.shadow=new Du}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Xo=-90,qo=1,ua=class extends oi{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ji(Xo,qo,t,e);s.layers=this.layers,this.add(s);let r=new Ji(Xo,qo,t,e);r.layers=this.layers,this.add(r);let o=new Ji(Xo,qo,t,e);o.layers=this.layers,this.add(o);let a=new Ji(Xo,qo,t,e);a.layers=this.layers,this.add(a);let c=new Ji(Xo,qo,t,e);c.layers=this.layers,this.add(c);let l=new Ji(Xo,qo,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Ns)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ko)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,p=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=S,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(p,d,u),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},qc=class extends Ji{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},ol=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Xm.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Xm(){this._document.hidden===!1&&this.reset()}var rd="\\[\\]\\.:\\/",qm=new RegExp("["+rd+"]","g"),od="[^"+rd+"]",Ym="[^"+rd.replace("\\.","")+"]",Zm=/((?:WC+[\/:])*)/.source.replace("WC",od),Km=/(WCOD+)?/.source.replace("WCOD",Ym),Jm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",od),$m=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",od),jm=new RegExp("^"+Zm+Km+Jm+$m+"$"),Qm=["material","materials","bones","map"],Lu=class{constructor(t,e,n){let s=n||ui.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ui=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(qm,"")}static parseTrackName(t){let e=jm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Qm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Fe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;qe("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ui.Composite=Lu;ui.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ui.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ui.prototype.GetterByBindingType=[ui.prototype._getValue_direct,ui.prototype._getValue_array,ui.prototype._getValue_arrayElement,ui.prototype._getValue_toArray];ui.prototype.SetterByBindingTypeAndVersioning=[[ui.prototype._setValue_direct,ui.prototype._setValue_direct_setNeedsUpdate,ui.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ui.prototype._setValue_array,ui.prototype._setValue_array_setNeedsUpdate,ui.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ui.prototype._setValue_arrayElement,ui.prototype._setValue_arrayElement_setNeedsUpdate,ui.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ui.prototype._setValue_fromArray,ui.prototype._setValue_fromArray_setNeedsUpdate,ui.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fy=new Float32Array(1);var Rr=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=dn(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(dn(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var dd=class dd{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};dd.prototype.isMatrix2=!0;var Nu=dd;var al=class extends tr{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function ad(i,t,e,n){let s=t0(n);switch(e){case qu:return i*t;case eh:return i*t/s.components*s.byteLength;case nh:return i*t/s.components*s.byteLength;case jr:return i*t*2/s.components*s.byteLength;case ih:return i*t*2/s.components*s.byteLength;case Yu:return i*t*3/s.components*s.byteLength;case Es:return i*t*4/s.components*s.byteLength;case sh:return i*t*4/s.components*s.byteLength;case xl:case _l:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case vl:case yl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case oh:case lh:return Math.max(i,16)*Math.max(t,8)/4;case rh:case ah:return Math.max(i,8)*Math.max(t,8)/2;case ch:case hh:case dh:case fh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case uh:case Ml:case ph:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case mh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case gh:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case xh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case _h:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case vh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case yh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Mh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Sh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case bh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case wh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Th:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Eh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ah:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ch:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Rh:case Ph:case Ih:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Dh:case Lh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Sl:case Nh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function t0(i){switch(i){case ts:case Vu:return{byteLength:1,components:1};case ma:case Hu:case di:return{byteLength:2,components:1};case Qc:case th:return{byteLength:2,components:4};case ir:case jc:case Bs:return{byteLength:4,components:1};case Wu:case Xu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?Fe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function bp(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function r0(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,p=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let u;if(l instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array!="undefined"&&l instanceof Float16Array)u=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=i.SHORT;else if(l instanceof Uint32Array)u=i.UNSIGNED_INT;else if(l instanceof Int32Array)u=i.INT;else if(l instanceof Int8Array)u=i.BYTE;else if(l instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:p}}function n(a,c,l){let h=c.array,p=c.updateRanges;if(i.bindBuffer(l,a),p.length===0)i.bufferSubData(l,0,h);else{p.sort((u,x)=>u.start-x.start);let d=0;for(let u=1;u<p.length;u++){let x=p[d],S=p[u];S.start<=x.start+x.count+1?x.count=Math.max(x.count,S.start+S.count-x.start):(++d,p[d]=S)}p.length=d+1;for(let u=0,x=p.length;u<x;u++){let S=p[u];i.bufferSubData(l,S.start*h.BYTES_PER_ELEMENT,h,S.start,S.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var o0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,a0=`#ifdef USE_ALPHAHASH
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
#endif`,l0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,c0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,h0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,u0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,d0=`#ifdef USE_AOMAP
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
#endif`,f0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,p0=`#ifdef USE_BATCHING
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
#endif`,m0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,g0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,x0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,v0=`#ifdef USE_IRIDESCENCE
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
#endif`,y0=`#ifdef USE_BUMPMAP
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
#endif`,M0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,S0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,b0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,w0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,T0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,E0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,A0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,C0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,R0=`#define PI 3.141592653589793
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
} // validated`,P0=`vec3 transformedNormal = objectNormal;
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
#endif`,I0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,D0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,L0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,N0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,U0="gl_FragColor = linearToOutputTexel( gl_FragColor );",F0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,O0=`#ifdef USE_ENVMAP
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
#endif`,B0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,z0=`#ifdef USE_ENVMAP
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
#endif`,k0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,G0=`#ifdef USE_ENVMAP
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
#endif`,V0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,H0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,W0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,X0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,q0=`#ifdef USE_GRADIENTMAP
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
}`,Y0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Z0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,K0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,J0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,$0=`#ifdef USE_ENVMAP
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
#endif`,j0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ng=`PhysicalMaterial material;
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
#endif`,ig=`uniform sampler2D dfgLUT;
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
}`,sg=`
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
#endif`,rg=`#if defined( RE_IndirectDiffuse )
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
#endif`,og=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ag=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,lg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ug=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,dg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,pg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,mg=`#if defined( USE_POINTS_UV )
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
#endif`,gg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_g=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vg=`#if defined( USE_MORPHCOLORS )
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
#endif`,yg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mg=`#ifdef USE_MORPHTARGETS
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
#endif`,Sg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Tg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Eg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ag=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Cg=`#ifdef USE_NORMALMAP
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
#endif`,Rg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Pg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ig=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Dg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Lg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ng=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ug=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Fg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Og=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,kg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Wg=`float getShadowMask() {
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
}`,Xg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qg=`#ifdef USE_SKINNING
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
#endif`,Yg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zg=`#ifdef USE_SKINNING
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
#endif`,Kg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$g=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qg=`#ifdef USE_TRANSMISSION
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
#endif`,tx=`#ifdef USE_TRANSMISSION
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
#endif`,ex=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,rx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ox=`uniform sampler2D t2D;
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
}`,ax=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lx=`uniform float backgroundBlurriness;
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
}`,cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ux=`#include <common>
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
}`,dx=`#if DEPTH_PACKING == 3200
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
}`,fx=`#define DISTANCE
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
}`,px=`#define DISTANCE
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
}`,mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xx=`uniform float scale;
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
}`,_x=`uniform vec3 diffuse;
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
}`,vx=`#include <common>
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
}`,yx=`uniform vec3 diffuse;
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
}`,Mx=`#define LAMBERT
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
}`,Sx=`#define LAMBERT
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
}`,bx=`#define MATCAP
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
}`,wx=`#define MATCAP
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
}`,Tx=`#define NORMAL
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
}`,Ex=`#define NORMAL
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
}`,Ax=`#define PHONG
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
}`,Cx=`#define PHONG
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
}`,Rx=`#define STANDARD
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
}`,Px=`#define STANDARD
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
}`,Ix=`#define TOON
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
}`,Dx=`#define TOON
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
}`,Lx=`uniform float size;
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
}`,Nx=`uniform vec3 diffuse;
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
}`,Ux=`#include <common>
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
}`,Fx=`uniform vec3 color;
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
}`,Ox=`uniform float rotation;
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
}`,Bx=`uniform vec3 diffuse;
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
}`,fn={alphahash_fragment:o0,alphahash_pars_fragment:a0,alphamap_fragment:l0,alphamap_pars_fragment:c0,alphatest_fragment:h0,alphatest_pars_fragment:u0,aomap_fragment:d0,aomap_pars_fragment:f0,batching_pars_vertex:p0,batching_vertex:m0,begin_vertex:g0,beginnormal_vertex:x0,bsdfs:_0,iridescence_fragment:v0,bumpmap_pars_fragment:y0,clipping_planes_fragment:M0,clipping_planes_pars_fragment:S0,clipping_planes_pars_vertex:b0,clipping_planes_vertex:w0,color_fragment:T0,color_pars_fragment:E0,color_pars_vertex:A0,color_vertex:C0,common:R0,defaultnormal_vertex:P0,displacementmap_pars_vertex:I0,displacementmap_vertex:D0,emissivemap_fragment:L0,emissivemap_pars_fragment:N0,colorspace_fragment:U0,colorspace_pars_fragment:F0,envmap_fragment:O0,envmap_common_pars_fragment:B0,envmap_pars_fragment:z0,envmap_pars_vertex:k0,envmap_physical_pars_fragment:$0,envmap_vertex:G0,fog_vertex:V0,fog_pars_vertex:H0,fog_fragment:W0,fog_pars_fragment:X0,gradientmap_pars_fragment:q0,lightmap_pars_fragment:Y0,lights_lambert_fragment:Z0,lights_lambert_pars_fragment:K0,lights_pars_begin:J0,lights_toon_fragment:j0,lights_toon_pars_fragment:Q0,lights_phong_fragment:tg,lights_phong_pars_fragment:eg,lights_physical_fragment:ng,lights_physical_pars_fragment:ig,lights_fragment_begin:sg,lights_fragment_maps:rg,lights_fragment_end:og,lightprobes_pars_fragment:ag,logdepthbuf_fragment:lg,logdepthbuf_pars_fragment:cg,logdepthbuf_pars_vertex:hg,logdepthbuf_vertex:ug,map_fragment:dg,map_pars_fragment:fg,map_particle_fragment:pg,map_particle_pars_fragment:mg,metalnessmap_fragment:gg,metalnessmap_pars_fragment:xg,morphinstance_vertex:_g,morphcolor_vertex:vg,morphnormal_vertex:yg,morphtarget_pars_vertex:Mg,morphtarget_vertex:Sg,normal_fragment_begin:bg,normal_fragment_maps:wg,normal_pars_fragment:Tg,normal_pars_vertex:Eg,normal_vertex:Ag,normalmap_pars_fragment:Cg,clearcoat_normal_fragment_begin:Rg,clearcoat_normal_fragment_maps:Pg,clearcoat_pars_fragment:Ig,iridescence_pars_fragment:Dg,opaque_fragment:Lg,packing:Ng,premultiplied_alpha_fragment:Ug,project_vertex:Fg,dithering_fragment:Og,dithering_pars_fragment:Bg,roughnessmap_fragment:zg,roughnessmap_pars_fragment:kg,shadowmap_pars_fragment:Gg,shadowmap_pars_vertex:Vg,shadowmap_vertex:Hg,shadowmask_pars_fragment:Wg,skinbase_vertex:Xg,skinning_pars_vertex:qg,skinning_vertex:Yg,skinnormal_vertex:Zg,specularmap_fragment:Kg,specularmap_pars_fragment:Jg,tonemapping_fragment:$g,tonemapping_pars_fragment:jg,transmission_fragment:Qg,transmission_pars_fragment:tx,uv_pars_fragment:ex,uv_pars_vertex:nx,uv_vertex:ix,worldpos_vertex:sx,background_vert:rx,background_frag:ox,backgroundCube_vert:ax,backgroundCube_frag:lx,cube_vert:cx,cube_frag:hx,depth_vert:ux,depth_frag:dx,distance_vert:fx,distance_frag:px,equirect_vert:mx,equirect_frag:gx,linedashed_vert:xx,linedashed_frag:_x,meshbasic_vert:vx,meshbasic_frag:yx,meshlambert_vert:Mx,meshlambert_frag:Sx,meshmatcap_vert:bx,meshmatcap_frag:wx,meshnormal_vert:Tx,meshnormal_frag:Ex,meshphong_vert:Ax,meshphong_frag:Cx,meshphysical_vert:Rx,meshphysical_frag:Px,meshtoon_vert:Ix,meshtoon_frag:Dx,points_vert:Lx,points_frag:Nx,shadow_vert:Ux,shadow_frag:Fx,sprite_vert:Ox,sprite_frag:Bx},le={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},fr={basic:{uniforms:es([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.fog]),vertexShader:fn.meshbasic_vert,fragmentShader:fn.meshbasic_frag},lambert:{uniforms:es([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new Ut(0)},envMapIntensity:{value:1}}]),vertexShader:fn.meshlambert_vert,fragmentShader:fn.meshlambert_frag},phong:{uniforms:es([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:fn.meshphong_vert,fragmentShader:fn.meshphong_frag},standard:{uniforms:es([le.common,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.roughnessmap,le.metalnessmap,le.fog,le.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fn.meshphysical_vert,fragmentShader:fn.meshphysical_frag},toon:{uniforms:es([le.common,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.gradientmap,le.fog,le.lights,{emissive:{value:new Ut(0)}}]),vertexShader:fn.meshtoon_vert,fragmentShader:fn.meshtoon_frag},matcap:{uniforms:es([le.common,le.bumpmap,le.normalmap,le.displacementmap,le.fog,{matcap:{value:null}}]),vertexShader:fn.meshmatcap_vert,fragmentShader:fn.meshmatcap_frag},points:{uniforms:es([le.points,le.fog]),vertexShader:fn.points_vert,fragmentShader:fn.points_frag},dashed:{uniforms:es([le.common,le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fn.linedashed_vert,fragmentShader:fn.linedashed_frag},depth:{uniforms:es([le.common,le.displacementmap]),vertexShader:fn.depth_vert,fragmentShader:fn.depth_frag},normal:{uniforms:es([le.common,le.bumpmap,le.normalmap,le.displacementmap,{opacity:{value:1}}]),vertexShader:fn.meshnormal_vert,fragmentShader:fn.meshnormal_frag},sprite:{uniforms:es([le.sprite,le.fog]),vertexShader:fn.sprite_vert,fragmentShader:fn.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fn.background_vert,fragmentShader:fn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:fn.backgroundCube_vert,fragmentShader:fn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fn.cube_vert,fragmentShader:fn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fn.equirect_vert,fragmentShader:fn.equirect_frag},distance:{uniforms:es([le.common,le.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fn.distance_vert,fragmentShader:fn.distance_frag},shadow:{uniforms:es([le.lights,le.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:fn.shadow_vert,fragmentShader:fn.shadow_frag}};fr.physical={uniforms:es([fr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:fn.meshphysical_vert,fragmentShader:fn.meshphysical_frag};var Fh={r:0,b:0,g:0},zx=new Ye,wp=new Qe;wp.set(-1,0,0,0,1,0,0,0,1);function kx(i,t,e,n,s,r){let o=new Ut(0),a=s===!0?0:1,c,l,h=null,p=0,d=null;function u(y){let E=y.isScene===!0?y.background:null;if(E&&E.isTexture){let _=y.backgroundBlurriness>0;E=t.get(E,_)}return E}function x(y){let E=!1,_=u(y);_===null?g(o,a):_&&_.isColor&&(g(_,1),E=!0);let I=i.xr.getEnvironmentBlendMode();I==="additive"?e.buffers.color.setClear(0,0,0,1,r):I==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(y,E){let _=u(E);_&&_.isCubeTexture?(l===void 0&&(l=new Ne(new Pe(1,1,1),new ai({name:"BackgroundCubeMaterial",uniforms:vo(fr.backgroundCube.uniforms),vertexShader:fr.backgroundCube.vertexShader,fragmentShader:fr.backgroundCube.fragmentShader,side:Xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(I,A,m){this.matrixWorld.copyPosition(m.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=_,l.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(zx.makeRotationFromEuler(E.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(wp),l.material.toneMapped=vn.getTransfer(_.colorSpace)!==Vn,(h!==_||p!==_.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,p=_.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Ne(new Gi(2,2),new ai({name:"BackgroundMaterial",uniforms:vo(fr.background.uniforms),vertexShader:fr.background.vertexShader,fragmentShader:fr.background.fragmentShader,side:Jr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=vn.getTransfer(_.colorSpace)!==Vn,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||p!==_.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,p=_.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function g(y,E){y.getRGB(Fh,sd(i)),e.buffers.color.setClear(Fh.r,Fh.g,Fh.b,E,r)}function f(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,E=1){o.set(y),a=E,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,g(o,a)},render:x,addToRenderList:S,dispose:f}}function Gx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(G,H,nt,B,it){let ut=!1,q=p(G,B,nt,H);r!==q&&(r=q,l(r.object)),ut=u(G,B,nt,it),ut&&x(G,B,nt,it),it!==null&&t.update(it,i.ELEMENT_ARRAY_BUFFER),(ut||o)&&(o=!1,_(G,H,nt,B),it!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(it).buffer))}function c(){return i.createVertexArray()}function l(G){return i.bindVertexArray(G)}function h(G){return i.deleteVertexArray(G)}function p(G,H,nt,B){let it=B.wireframe===!0,ut=n[H.id];ut===void 0&&(ut={},n[H.id]=ut);let q=G.isInstancedMesh===!0?G.id:0,ct=ut[q];ct===void 0&&(ct={},ut[q]=ct);let Y=ct[nt.id];Y===void 0&&(Y={},ct[nt.id]=Y);let L=Y[it];return L===void 0&&(L=d(c()),Y[it]=L),L}function d(G){let H=[],nt=[],B=[];for(let it=0;it<e;it++)H[it]=0,nt[it]=0,B[it]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:nt,attributeDivisors:B,object:G,attributes:{},index:null}}function u(G,H,nt,B){let it=r.attributes,ut=H.attributes,q=0,ct=nt.getAttributes();for(let Y in ct)if(ct[Y].location>=0){let ot=it[Y],St=ut[Y];if(St===void 0&&(Y==="instanceMatrix"&&G.instanceMatrix&&(St=G.instanceMatrix),Y==="instanceColor"&&G.instanceColor&&(St=G.instanceColor)),ot===void 0||ot.attribute!==St||St&&ot.data!==St.data)return!0;q++}return r.attributesNum!==q||r.index!==B}function x(G,H,nt,B){let it={},ut=H.attributes,q=0,ct=nt.getAttributes();for(let Y in ct)if(ct[Y].location>=0){let ot=ut[Y];ot===void 0&&(Y==="instanceMatrix"&&G.instanceMatrix&&(ot=G.instanceMatrix),Y==="instanceColor"&&G.instanceColor&&(ot=G.instanceColor));let St={};St.attribute=ot,ot&&ot.data&&(St.data=ot.data),it[Y]=St,q++}r.attributes=it,r.attributesNum=q,r.index=B}function S(){let G=r.newAttributes;for(let H=0,nt=G.length;H<nt;H++)G[H]=0}function g(G){f(G,0)}function f(G,H){let nt=r.newAttributes,B=r.enabledAttributes,it=r.attributeDivisors;nt[G]=1,B[G]===0&&(i.enableVertexAttribArray(G),B[G]=1),it[G]!==H&&(i.vertexAttribDivisor(G,H),it[G]=H)}function y(){let G=r.newAttributes,H=r.enabledAttributes;for(let nt=0,B=H.length;nt<B;nt++)H[nt]!==G[nt]&&(i.disableVertexAttribArray(nt),H[nt]=0)}function E(G,H,nt,B,it,ut,q){q===!0?i.vertexAttribIPointer(G,H,nt,it,ut):i.vertexAttribPointer(G,H,nt,B,it,ut)}function _(G,H,nt,B){S();let it=B.attributes,ut=nt.getAttributes(),q=H.defaultAttributeValues;for(let ct in ut){let Y=ut[ct];if(Y.location>=0){let L=it[ct];if(L===void 0&&(ct==="instanceMatrix"&&G.instanceMatrix&&(L=G.instanceMatrix),ct==="instanceColor"&&G.instanceColor&&(L=G.instanceColor)),L!==void 0){let ot=L.normalized,St=L.itemSize,te=t.get(L);if(te===void 0)continue;let Q=te.buffer,At=te.type,Jt=te.bytesPerElement,me=At===i.INT||At===i.UNSIGNED_INT||L.gpuType===jc;if(L.isInterleavedBufferAttribute){let wt=L.data,ye=wt.isInterleavedBuffer===!0?wt.stride:wt.itemSize,Ue=L.offset;if(wt.isInstancedInterleavedBuffer||wt.isInstancedBufferAttribute){for(let de=0;de<Y.locationSize;de++)f(Y.location+de,wt.meshPerAttribute);G.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=wt.meshPerAttribute*wt.count)}else for(let de=0;de<Y.locationSize;de++)g(Y.location+de);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let de=0;de<Y.locationSize;de++)E(Y.location+de,St/Y.locationSize,At,ot,ye*Jt,(Ue+St/Y.locationSize*de)*Jt,me)}else{if(L.isInstancedBufferAttribute){for(let wt=0;wt<Y.locationSize;wt++)f(Y.location+wt,L.meshPerAttribute);G.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=L.meshPerAttribute*L.count)}else for(let wt=0;wt<Y.locationSize;wt++)g(Y.location+wt);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let wt=0;wt<Y.locationSize;wt++)E(Y.location+wt,St/Y.locationSize,At,ot,St*Jt,St/Y.locationSize*wt*Jt,me)}}else if(q!==void 0){let ot=q[ct];if(ot!==void 0)switch(ot.length){case 2:i.vertexAttrib2fv(Y.location,ot);break;case 3:i.vertexAttrib3fv(Y.location,ot);break;case 4:i.vertexAttrib4fv(Y.location,ot);break;default:i.vertexAttrib1fv(Y.location,ot)}}}}y()}function I(){O();for(let G in n){let H=n[G];for(let nt in H){let B=H[nt];for(let it in B){let ut=B[it];for(let q in ut)h(ut[q].object),delete ut[q];delete B[it]}}delete n[G]}}function A(G){if(n[G.id]===void 0)return;let H=n[G.id];for(let nt in H){let B=H[nt];for(let it in B){let ut=B[it];for(let q in ut)h(ut[q].object),delete ut[q];delete B[it]}}delete n[G.id]}function m(G){for(let H in n){let nt=n[H];for(let B in nt){let it=nt[B];if(it[G.id]===void 0)continue;let ut=it[G.id];for(let q in ut)h(ut[q].object),delete ut[q];delete it[G.id]}}}function M(G){for(let H in n){let nt=n[H],B=G.isInstancedMesh===!0?G.id:0,it=nt[B];if(it!==void 0){for(let ut in it){let q=it[ut];for(let ct in q)h(q[ct].object),delete q[ct];delete it[ut]}delete nt[B],Object.keys(nt).length===0&&delete n[H]}}}function O(){D(),o=!0,r!==s&&(r=s,l(r.object))}function D(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:O,resetDefaultState:D,dispose:I,releaseStatesOfGeometry:A,releaseStatesOfObject:M,releaseStatesOfProgram:m,initAttributes:S,enableAttribute:g,disableUnusedAttributes:y}}function Vx(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function o(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function a(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let d=0;for(let u=0;u<h;u++)d+=l[u];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Hx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(m){return!(m!==Es&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(m){let M=m===di&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==ts&&m!==Bs&&!M&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Fe("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&Fe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&Fe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:u,maxVertexTextures:x,maxTextureSize:S,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:y,maxVaryings:E,maxFragmentUniforms:_,maxSamples:I,samples:A}}function Wx(i){let t=this,e=null,n=0,s=!1,r=!1,o=new os,a=new Qe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(p,d){let u=p.length!==0||d||n!==0||s;return s=d,n=p.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,d){e=h(p,d,0)},this.setState=function(p,d,u){let x=p.clippingPlanes,S=p.clipIntersection,g=p.clipShadows,f=i.get(p);if(!s||x===null||x.length===0||r&&!g)r?h(null):l();else{let y=r?0:n,E=y*4,_=f.clippingState||null;c.value=_,_=h(x,d,E,u);for(let I=0;I!==E;++I)_[I]=e[I];f.clippingState=_,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(p,d,u,x){let S=p!==null?p.length:0,g=null;if(S!==0){if(g=c.value,x!==!0||g===null){let f=u+S*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<f)&&(g=new Float32Array(f));for(let E=0,_=u;E!==S;++E,_+=4)o.copy(p[E]).applyMatrix4(y,a),o.normal.toArray(g,_),g[_+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,g}}var yo=class extends ri{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ja(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Pe(5,5,5),r=new ai({name:"CubemapFromEquirect",uniforms:vo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xi,blending:Hi});r.uniforms.tEquirect.value=e;let o=new Ne(s,r),a=e.minFilter;return e.minFilter===nr&&(e.minFilter=as),new ua(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},np=256,Xx=3,qx=20,Tp=256,Ep=16,Yx=3,Zx=new R,Kx=new Ut,xa=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ua(1,10,null),this._boxMesh=new Ne(new Pe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Zx}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let p=c.autoClear,d=c.autoClearColor,u=c.autoClearDepth,x=c.autoClearStencil,S=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,S===null&&(t.background=c.getClearColor(Kx));let g=new ua(n,s,h);return g.position.copy(a),g.update(c,t),c.autoClear=p,c.autoClearColor=d,c.autoClearDepth=u,c.autoClearStencil=x,t.background=S,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(np,td(t))}_fromTexture(t,e){t.mapping===_o||t.mapping===pa?this._setSize(t.image.length===0?np:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=ip(t,!1,!1),n=Math.log2(t)-Xx;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ip(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===_o||t.mapping===pa?(this._cubemapMaterial===null&&(this._cubemapMaterial=rp()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=sp()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Jx(),this._integrationMaterial=$x());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Ep);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Yx)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(Tp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=jx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function ip(i,t,e){return new yo(i,{minFilter:nr,generateMipmaps:t,type:di,colorSpace:ho,depthBuffer:e})}function Al(i,t,e){return new ai({name:i,uniforms:t,vertexShader:fn.cube_vert,fragmentShader:e,side:Xi,blending:Hi,depthTest:!1,depthWrite:!1})}function Jx(){return Al("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Tp}u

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
	`)}function $x(){return Al("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ep}},`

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
	`)}function jx(){return Al("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${qx}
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
	`)}function sp(){return Al("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function rp(){return Al("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Qx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,u=!1){return d==null?null:u?o(d):r(d)}function r(d){if(d&&d.isTexture){let u=d.mapping;if(u===Kc||u===Jc)if(t.has(d)){let x=t.get(d).texture;return a(x,d.mapping)}else{let x=d.image;if(x&&x.height>0){let S=new yo(x.height);return S.fromEquirectangularTexture(i,d),t.set(d,S),d.addEventListener("dispose",l),a(S.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let u=d.mapping,x=u===Kc||u===Jc,S=u===_o||u===pa;if(x||S){let g=e.get(d),f=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==f)return n===null&&(n=new xa(i)),g=x?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{let y=d.image;return x&&y&&y.height>0||S&&y&&c(y)?(n===null&&(n=new xa(i)),g=x?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function a(d,u){return u===Kc?d.mapping=_o:u===Jc&&(d.mapping=pa),d}function c(d){let u=0,x=6;for(let S=0;S<x;S++)d[S]!==void 0&&u++;return u===x}function l(d){let u=d.target;u.removeEventListener("dispose",l);let x=t.get(u);x!==void 0&&(t.delete(u),x.dispose())}function h(d){let u=d.target;u.removeEventListener("dispose",h);let x=e.get(u);x!==void 0&&(e.delete(u),x.dispose())}function p(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function t_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Fa("WebGLRenderer: "+n+" extension not supported."),s}}}function e_(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(x=>delete s[x]);function a(x){c(x.target)}function c(x){x.index!==null&&t.remove(x.index);for(let g in x.attributes)t.remove(x.attributes[g]);x.removeEventListener("dispose",a),delete s[x.id],o.unregister(x);let S=r.get(x);S&&(t.remove(S),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function l(x,S){return s[S.id]!==void 0||(S.addEventListener("dispose",a),s[S.id]=new WeakRef(S),o.register(S,S.id,S),e.memory.geometries++),S}function h(x){let S=x.attributes;for(let g in S)t.update(S[g],i.ARRAY_BUFFER)}function p(x){let S=x.index,g=x.attributes.position,f=0;if(g===void 0)return;let y=S!==null?S.array.length:g.array.length/3-1,E=g.count>=65535?Ya:qa,_=new E(Math.ceil(y/3)*6,1),I=_.array;if(S!==null){let m=S.array;f=S.version;for(let M=0,O=0;M<y;M+=3){let D=m[M+0],G=m[M+1],H=m[M+2];I[O++]=D,I[O++]=G,I[O++]=G,I[O++]=H,I[O++]=H,I[O++]=D}}else{f=g.version;for(let m=0,M=0;m<y;m+=3){let O=m+0,D=m+1,G=m+2;I[M++]=O,I[M++]=D,I[M++]=D,I[M++]=G,I[M++]=G,I[M++]=O}}_.version=f;let A=r.get(x);A&&t.remove(A),r.set(x,_)}function d(x){let S=r.get(x);if(S){let g=x.index;g!==null&&S.version<g.version&&p(x)}else p(x);return r.get(x)}function u(){for(let x in s){let S=s[x].deref();S!==void 0&&c(S)}}return{get:l,update:h,getWireframeAttribute:d,dispose:u}}function n_(i,t,e){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function c(p,d){i.drawElements(n,d,r,p*o),e.update(d,n,1)}function l(p,d,u){u!==0&&(i.drawElementsInstanced(n,d,r,p*o,u),e.update(d,n,u))}function h(p,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,p,0,u);let S=0;for(let g=0;g<u;g++)S+=d[g];e.update(S,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function i_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:qe("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function s_(i,t,e){let n=new WeakMap,s=new mi;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==p){let O=function(){m.dispose(),n.delete(a),a.removeEventListener("dispose",O)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,S=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],E=0;u===!0&&(E=1),x===!0&&(E=2),S===!0&&(E=3);let _=a.attributes.position.count*E,I=1;_>t.maxTextureSize&&(I=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let A=new Float32Array(_*I*4*p),m=new Ha(A,_,I,p);m.type=Bs,m.needsUpdate=!0;let M=E*4;for(let D=0;D<p;D++){let G=g[D],H=f[D],nt=y[D],B=_*I*4*D;for(let it=0;it<G.count;it++){let ut=it*M;u===!0&&(s.fromBufferAttribute(G,it),A[B+ut+0]=s.x,A[B+ut+1]=s.y,A[B+ut+2]=s.z,A[B+ut+3]=0),x===!0&&(s.fromBufferAttribute(H,it),A[B+ut+4]=s.x,A[B+ut+5]=s.y,A[B+ut+6]=s.z,A[B+ut+7]=0),S===!0&&(s.fromBufferAttribute(nt,it),A[B+ut+8]=s.x,A[B+ut+9]=s.y,A[B+ut+10]=s.z,A[B+ut+11]=nt.itemSize===4?s.w:1)}}d={count:p,texture:m,size:new ee(_,I)},n.set(a,d),a.addEventListener("dispose",O)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let u=0;for(let S=0;S<l.length;S++)u+=l[S];let x=a.morphTargetsRelative?1:1-u;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function r_(i,t,e,n,s){let r=new WeakMap;function o(l){let h=s.render.frame,p=l.geometry,d=t.get(l,p);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let u=l.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return d}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var o_={[hl]:"LINEAR_TONE_MAPPING",[ul]:"REINHARD_TONE_MAPPING",[dl]:"CINEON_TONE_MAPPING",[xo]:"ACES_FILMIC_TONE_MAPPING",[pl]:"AGX_TONE_MAPPING",[ml]:"NEUTRAL_TONE_MAPPING",[fl]:"CUSTOM_TONE_MAPPING"};function a_(i,t,e,n,s,r){let o=new ri(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new Wn;h.setAttribute("position",new Ke([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ke([0,2,0,0,2,0],2));let p=new la({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ne(h,p),u=new po(-1,1,1,-1,0,1),x=null,S=null,g=!1,f,y=null,E=[],_=!1;this.setSize=function(I,A){o.setSize(I,A),a!==null&&a.setSize(I,A),c!==null&&c.setSize(I,A);for(let m=0;m<E.length;m++){let M=E[m];M.setSize&&M.setSize(I,A)}},this.setEffects=function(I){E=I,_=E.length>0&&E[0].isRenderPass===!0;let A=o.width,m=o.height;E.length>0&&a===null&&(a=new ri(A,m,{type:di,depthBuffer:!1,stencilBuffer:!1}),c=new ri(A,m,{type:di,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&E.some(O=>O.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&l===null&&(l=new er(A,m),r===!0&&(l.format=sr,l.type=Pr)),o.dispose(),o.depthTexture=M?l:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let O=0;O<E.length;O++){let D=E[O];D.setSize&&D.setSize(A,m),M&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(l)}},this.begin=function(I,A){if(g||I.toneMapping===ur&&E.length===0)return!1;if(y=A,A!==null){let m=A.width,M=A.height;(o.width!==m||o.height!==M)&&this.setSize(m,M)}return _===!1&&I.setRenderTarget(o),f=I.toneMapping,I.toneMapping=ur,!0},this.hasRenderPass=function(){return _},this.end=function(I,A){I.toneMapping=f,g=!0;let m=o,M=a;for(let O=0;O<E.length;O++){let D=E[O];D.enabled!==!1&&(D.render(I,M,m,A),D.needsSwap!==!1&&(m=M,M=M===a?c:a))}if(x!==I.outputColorSpace||S!==I.toneMapping){x=I.outputColorSpace,S=I.toneMapping,p.defines={},vn.getTransfer(x)===Vn&&(p.defines.SRGB_TRANSFER="");let O=o_[S];O&&(p.defines[O]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=m.texture,I.setRenderTarget(y),I.render(d,u),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),p.dispose()}}var Ap=new ls,Cp=new er(1,1),Rp=new $a(1),Pp=new Ha,Ip=new Cc,Dp=new Ja,op=[],ap=[],lp=new Float32Array(16),cp=new Float32Array(9),hp=new Float32Array(4);function _a(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=op[s];if(r===void 0&&(r=new Float32Array(s),op[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ni(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ui(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function zh(i,t){let e=ap[t];e===void 0&&(e=new Int32Array(t),ap[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function l_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function c_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ni(e,t))return;i.uniform2fv(this.addr,t),Ui(e,t)}}function h_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ni(e,t))return;i.uniform3fv(this.addr,t),Ui(e,t)}}function u_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ni(e,t))return;i.uniform4fv(this.addr,t),Ui(e,t)}}function d_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ni(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ui(e,t)}else{if(Ni(e,n))return;hp.set(n),i.uniformMatrix2fv(this.addr,!1,hp),Ui(e,n)}}function f_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ni(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ui(e,t)}else{if(Ni(e,n))return;cp.set(n),i.uniformMatrix3fv(this.addr,!1,cp),Ui(e,n)}}function p_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ni(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ui(e,t)}else{if(Ni(e,n))return;lp.set(n),i.uniformMatrix4fv(this.addr,!1,lp),Ui(e,n)}}function m_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function g_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ni(e,t))return;i.uniform2iv(this.addr,t),Ui(e,t)}}function x_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ni(e,t))return;i.uniform3iv(this.addr,t),Ui(e,t)}}function __(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ni(e,t))return;i.uniform4iv(this.addr,t),Ui(e,t)}}function v_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function y_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ni(e,t))return;i.uniform2uiv(this.addr,t),Ui(e,t)}}function M_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ni(e,t))return;i.uniform3uiv(this.addr,t),Ui(e,t)}}function S_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ni(e,t))return;i.uniform4uiv(this.addr,t),Ui(e,t)}}function kh(i){return i.version===0&&(i.compareFunction=Ju,i.needsUpdate=!0),i}function b_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=kh(Cp):r=Ap,e.setTexture2D(t||r,s)}function w_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ip,s)}function T_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=kh(Rp):r=Dp,e.setTextureCube(t||r,s)}function E_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Pp,s)}function A_(i){switch(i){case 5126:return l_;case 35664:return c_;case 35665:return h_;case 35666:return u_;case 35674:return d_;case 35675:return f_;case 35676:return p_;case 5124:case 35670:return m_;case 35667:case 35671:return g_;case 35668:case 35672:return x_;case 35669:case 35673:return __;case 5125:return v_;case 36294:return y_;case 36295:return M_;case 36296:return S_;case 35678:case 36198:case 36298:case 36306:case 35682:return b_;case 35679:case 36299:case 36307:return w_;case 35680:case 36300:case 36308:case 36293:return T_;case 36289:case 36303:case 36311:case 36292:return E_}}function C_(i,t){i.uniform1fv(this.addr,t)}function R_(i,t){let e=_a(t,this.size,2);i.uniform2fv(this.addr,e)}function P_(i,t){let e=_a(t,this.size,3);i.uniform3fv(this.addr,e)}function I_(i,t){let e=_a(t,this.size,4);i.uniform4fv(this.addr,e)}function D_(i,t){let e=_a(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function L_(i,t){let e=_a(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function N_(i,t){let e=_a(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function U_(i,t){i.uniform1iv(this.addr,t)}function F_(i,t){i.uniform2iv(this.addr,t)}function O_(i,t){i.uniform3iv(this.addr,t)}function B_(i,t){i.uniform4iv(this.addr,t)}function z_(i,t){i.uniform1uiv(this.addr,t)}function k_(i,t){i.uniform2uiv(this.addr,t)}function G_(i,t){i.uniform3uiv(this.addr,t)}function V_(i,t){i.uniform4uiv(this.addr,t)}function H_(i,t,e){let n=this.cache,s=t.length,r=zh(e,s);Ni(n,r)||(i.uniform1iv(this.addr,r),Ui(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=kh(Cp):o=Ap;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function W_(i,t,e){let n=this.cache,s=t.length,r=zh(e,s);Ni(n,r)||(i.uniform1iv(this.addr,r),Ui(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Ip,r[o])}function X_(i,t,e){let n=this.cache,s=t.length,r=zh(e,s);Ni(n,r)||(i.uniform1iv(this.addr,r),Ui(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=kh(Rp):o=Dp;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function q_(i,t,e){let n=this.cache,s=t.length,r=zh(e,s);Ni(n,r)||(i.uniform1iv(this.addr,r),Ui(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Pp,r[o])}function Y_(i){switch(i){case 5126:return C_;case 35664:return R_;case 35665:return P_;case 35666:return I_;case 35674:return D_;case 35675:return L_;case 35676:return N_;case 5124:case 35670:return U_;case 35667:case 35671:return F_;case 35668:case 35672:return O_;case 35669:case 35673:return B_;case 5125:return z_;case 36294:return k_;case 36295:return G_;case 36296:return V_;case 35678:case 36198:case 36298:case 36306:case 35682:return H_;case 35679:case 36299:case 36307:return W_;case 35680:case 36300:case 36308:case 36293:return X_;case 36289:case 36303:case 36311:case 36292:return q_}}var md=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=A_(e.type)}},gd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Y_(e.type)}},xd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},fd=/(\w+)(\])?(\[|\.)?/g;function up(i,t){i.seq.push(t),i.map[t.id]=t}function Z_(i,t,e){let n=i.name,s=n.length;for(fd.lastIndex=0;;){let r=fd.exec(n),o=fd.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){up(e,l===void 0?new md(a,i,t):new gd(a,i,t));break}else{let p=e.map[a];p===void 0&&(p=new xd(a),up(e,p)),e=p}}}var ga=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);Z_(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function dp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var K_=37297,J_=0;function $_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var fp=new Qe;function j_(i){vn._getMatrix(fp,vn.workingColorSpace,i);let t=`mat3( ${fp.elements.map(e=>e.toFixed(4))} )`;switch(vn.getTransfer(i)){case ka:return[t,"LinearTransferOETF"];case Vn:return[t,"sRGBTransferOETF"];default:return Fe("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function pp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+$_(i.getShaderSource(t),a)}else return r}function Q_(i,t){let e=j_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var tv={[hl]:"Linear",[ul]:"Reinhard",[dl]:"Cineon",[xo]:"ACESFilmic",[pl]:"AgX",[ml]:"Neutral",[fl]:"Custom"};function ev(i,t){let e=tv[t];return e===void 0?(Fe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Oh=new R;function nv(){vn.getLuminanceCoefficients(Oh);let i=Oh.x.toFixed(4),t=Oh.y.toFixed(4),e=Oh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function iv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(El).join(`
`)}function sv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function rv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function El(i){return i!==""}function mp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function gp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ov=/^[ \t]*#include +<([\w\d./]+)>/gm;function _d(i){return i.replace(ov,av)}function av(i,t){let e=fn[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return _d(e)}var lv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xp(i){return i.replace(lv,cv)}function cv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function _p(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var hv={[mo]:"SHADOWMAP_TYPE_PCF",[da]:"SHADOWMAP_TYPE_VSM"};function uv(i){return hv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var dv={[pa]:"ENVMAP_MODE_REFRACTION"};function fv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":dv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var pv={[ku]:"ENVMAP_BLENDING_MULTIPLY",[Of]:"ENVMAP_BLENDING_MIX",[Bf]:"ENVMAP_BLENDING_ADD"};function mv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":pv[i.combine]||"ENVMAP_BLENDING_NONE"}function gv(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=uv(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=fv(e),p=mv(e),d=iv(e),u=sv(r),x=s.createProgram(),S,g,f=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(S=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(El).join(`
`),S.length>0&&(S+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(El).join(`
`),g.length>0&&(g+=`
`)):(S=[_p(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(El).join(`
`),g=[_p(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ur?"#define TONE_MAPPING":"",e.toneMapping!==ur?fn.tonemapping_pars_fragment:"",e.toneMapping!==ur?ev("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",fn.colorspace_pars_fragment,Q_("linearToOutputTexel",e.outputColorSpace),nv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(El).join(`
`)),o=_d(o),o=mp(o,e),o=gp(o,e),a=_d(a),a=mp(a,e),a=gp(a,e),o=xp(o),a=xp(a),e.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,S=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,g=["#define varying in",e.glslVersion===ju?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ju?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=f+S+o,E=f+g+a,_=dp(s,s.VERTEX_SHADER,y),I=dp(s,s.FRAGMENT_SHADER,E);s.attachShader(x,_),s.attachShader(x,I),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(D){if(i.debug.checkShaderErrors){let G=s.getProgramInfoLog(x)||"",H=s.getShaderInfoLog(_)||"",nt=s.getShaderInfoLog(I)||"",B=G.trim(),it=H.trim(),ut=nt.trim(),q=!0,ct=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,_,I);else{let Y=pp(s,_,"vertex"),L=pp(s,I,"fragment");qe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+B+`
`+Y+`
`+L)}else B!==""?Fe("WebGLProgram: Program Info Log:",B):(it===""||ut==="")&&(ct=!1);ct&&(D.diagnostics={runnable:q,programLog:B,vertexShader:{log:it,prefix:S},fragmentShader:{log:ut,prefix:g}})}s.deleteShader(_),s.deleteShader(I),m=new ga(s,x),M=rv(s,x)}let m;this.getUniforms=function(){return m===void 0&&A(this),m};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let O=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=s.getProgramParameter(x,K_)),O},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=J_++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=_,this.fragmentShader=I,this}var xv=0,vd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new yd(t),e.set(t,n)),n}},yd=class{constructor(t){this.id=xv++,this.code=t,this.usedTimes=0}};function _v(i){return i===jr||i===Ml||i===Sl}function vv(i,t,e,n,s,r){let o=new Wa,a=new vd,c=new Set,l=[],h=new Map,p=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(m){return c.add(m),m===0?"uv":`uv${m}`}function x(m,M,O,D,G,H){let nt=D.fog,B=G.geometry,it=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?D.environment:null,ut=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,q=t.get(m.envMap||it,ut),ct=d[m.type],Y=n.precision;m.precision!==null&&(Y=n.getMaxPrecision(m.precision),Y!==m.precision&&Fe("WebGLProgram.getParameters:",m.precision,"not supported, using",Y,"instead."));let L=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,ot=L!==void 0?L.length:0,St=0;B.morphAttributes.position!==void 0&&(St=1),B.morphAttributes.normal!==void 0&&(St=2),B.morphAttributes.color!==void 0&&(St=3);let te,Q,At,Jt;if(ct){let Gt=fr[ct];te=Gt.vertexShader,Q=Gt.fragmentShader}else{te=m.vertexShader,Q=m.fragmentShader;let Gt=a.getVertexShaderStage(m),ln=a.getFragmentShaderStage(m);a.update(m,Gt,ln),At=Gt.id,Jt=ln.id}let me=i.getRenderTarget(),wt=i.state.buffers.depth.getReversed(),ye=G.isInstancedMesh===!0,Ue=G.isBatchedMesh===!0,de=!!m.map,Ge=!!m.matcap,$e=!!q,tn=$e&&q.isPMREMTexture===!0,_e=!!m.aoMap,Pn=!!m.lightMap,Fn=!!m.bumpMap&&m.wireframe===!1,cn=!!m.normalMap,Qn=!!m.displacementMap,Yn=!!m.emissiveMap,ni=!!m.metalnessMap,ii=!!m.roughnessMap,Ft=m.anisotropy>0,X=m.clearcoat>0,ti=m.diffuseRoughness>0,an=m.dispersion>0,mn=m.retroreflectivity>0,Ct=m.iridescence>0,zn=m.sheen>0,Se=m.transmission>0,ce=Ft&&!!m.anisotropyMap,T=X&&!!m.clearcoatMap,b=X&&!!m.clearcoatNormalMap,U=X&&!!m.clearcoatRoughnessMap,$=ti&&!!m.diffuseRoughnessMap,pt=Ct&&!!m.iridescenceMap,at=Ct&&!!m.iridescenceThicknessMap,dt=zn&&!!m.sheenColorMap,tt=zn&&!!m.sheenRoughnessMap,ht=!!m.specularMap,Pt=!!m.specularColorMap,F=!!m.specularIntensityMap,mt=Se&&!!m.transmissionMap,lt=Se&&!!m.thicknessMap,Yt=!!m.gradientMap,Lt=!!m.alphaMap,Bt=m.alphaTest>0,se=!!m.alphaHash,Ie=!!m.extensions,yt=ur;m.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(yt=i.toneMapping);let Ae=tn?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,en={shaderID:ct,shaderType:m.type,shaderName:m.name,vertexShader:te,fragmentShader:Q,defines:m.defines,customVertexShaderID:At,customFragmentShaderID:Jt,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:Y,batching:Ue,batchingColor:Ue&&G._colorsTexture!==null,instancing:ye,instancingColor:ye&&G.instanceColor!==null,instancingMorph:ye&&G.morphTexture!==null,outputColorSpace:me===null?i.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:vn.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:de,matcap:Ge,envMap:$e,envMapMode:$e&&q.mapping,envMapPMREM:tn,envMapMaxLod:tn?Ae.length-1:null,envMapSize:tn?Ae[0].width:null,aoMap:_e,lightMap:Pn,bumpMap:Fn,normalMap:cn,displacementMap:Qn,emissiveMap:Yn,normalMapObjectSpace:cn&&m.normalMapType===Gf,normalMapTangentSpace:cn&&m.normalMapType===bl,packedNormalMap:cn&&m.normalMapType===bl&&_v(m.normalMap.format),metalnessMap:ni,roughnessMap:ii,anisotropy:Ft,anisotropyMap:ce,clearcoat:X,clearcoatMap:T,clearcoatNormalMap:b,clearcoatRoughnessMap:U,diffuseRoughness:ti,diffuseRoughnessMap:$,dispersion:an,retroreflection:mn,iridescence:Ct,iridescenceMap:pt,iridescenceThicknessMap:at,sheen:zn,sheenColorMap:dt,sheenRoughnessMap:tt,specularMap:ht,specularColorMap:Pt,specularIntensityMap:F,transmission:Se,transmissionMap:mt,thicknessMap:lt,gradientMap:Yt,opaque:m.transparent===!1&&m.blending===fa&&m.alphaToCoverage===!1,alphaMap:Lt,alphaTest:Bt,alphaHash:se,combine:m.combine,mapUv:de&&u(m.map.channel),aoMapUv:_e&&u(m.aoMap.channel),lightMapUv:Pn&&u(m.lightMap.channel),bumpMapUv:Fn&&u(m.bumpMap.channel),normalMapUv:cn&&u(m.normalMap.channel),displacementMapUv:Qn&&u(m.displacementMap.channel),emissiveMapUv:Yn&&u(m.emissiveMap.channel),metalnessMapUv:ni&&u(m.metalnessMap.channel),roughnessMapUv:ii&&u(m.roughnessMap.channel),anisotropyMapUv:ce&&u(m.anisotropyMap.channel),clearcoatMapUv:T&&u(m.clearcoatMap.channel),clearcoatNormalMapUv:b&&u(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:U&&u(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:$&&u(m.diffuseRoughnessMap.channel),iridescenceMapUv:pt&&u(m.iridescenceMap.channel),iridescenceThicknessMapUv:at&&u(m.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&u(m.sheenColorMap.channel),sheenRoughnessMapUv:tt&&u(m.sheenRoughnessMap.channel),specularMapUv:ht&&u(m.specularMap.channel),specularColorMapUv:Pt&&u(m.specularColorMap.channel),specularIntensityMapUv:F&&u(m.specularIntensityMap.channel),transmissionMapUv:mt&&u(m.transmissionMap.channel),thicknessMapUv:lt&&u(m.thicknessMap.channel),alphaMapUv:Lt&&u(m.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(cn||Ft),vertexNormals:!!B.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!B.attributes.uv&&(de||Lt),fog:!!nt,useFog:m.fog===!0,fogExp2:!!nt&&nt.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||B.attributes.normal===void 0&&cn===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:wt,skinning:G.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:St,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:H.filter(Gt=>Gt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&O.length>0,shadowMapType:i.shadowMap.type,toneMapping:yt,decodeVideoTexture:de&&m.map.isVideoTexture===!0&&vn.getTransfer(m.map.colorSpace)===Vn,decodeVideoTextureEmissive:Yn&&m.emissiveMap.isVideoTexture===!0&&vn.getTransfer(m.emissiveMap.colorSpace)===Vn,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Vi,flipSided:m.side===Xi,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Ie&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ie&&m.extensions.multiDraw===!0||Ue)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return en.vertexUv1s=c.has(1),en.vertexUv2s=c.has(2),en.vertexUv3s=c.has(3),c.clear(),en}function S(m){let M=[];if(m.shaderID?M.push(m.shaderID):(M.push(m.customVertexShaderID),M.push(m.customFragmentShaderID)),m.defines!==void 0)for(let O in m.defines)M.push(O),M.push(m.defines[O]);return m.isRawShaderMaterial===!1&&(g(M,m),f(M,m),M.push(i.outputColorSpace)),M.push(m.customProgramCacheKey),M.join()}function g(m,M){m.push(M.precision),m.push(M.outputColorSpace),m.push(M.envMapMode),m.push(M.envMapPMREM),m.push(M.envMapMaxLod),m.push(M.envMapSize),m.push(M.mapUv),m.push(M.alphaMapUv),m.push(M.lightMapUv),m.push(M.aoMapUv),m.push(M.bumpMapUv),m.push(M.normalMapUv),m.push(M.displacementMapUv),m.push(M.emissiveMapUv),m.push(M.metalnessMapUv),m.push(M.roughnessMapUv),m.push(M.anisotropyMapUv),m.push(M.clearcoatMapUv),m.push(M.clearcoatNormalMapUv),m.push(M.clearcoatRoughnessMapUv),m.push(M.diffuseRoughnessMapUv),m.push(M.iridescenceMapUv),m.push(M.iridescenceThicknessMapUv),m.push(M.sheenColorMapUv),m.push(M.sheenRoughnessMapUv),m.push(M.specularMapUv),m.push(M.specularColorMapUv),m.push(M.specularIntensityMapUv),m.push(M.transmissionMapUv),m.push(M.thicknessMapUv),m.push(M.combine),m.push(M.fogExp2),m.push(M.sizeAttenuation),m.push(M.morphTargetsCount),m.push(M.numSunLights),m.push(M.numDirLights),m.push(M.numPointLights),m.push(M.numSpotLights),m.push(M.numSpotLightMaps),m.push(M.numHemiLights),m.push(M.numRectAreaLights),m.push(M.numSunLightShadows),m.push(M.numDirLightShadows),m.push(M.numPointLightShadows),m.push(M.numSpotLightShadows),m.push(M.numSpotLightShadowsWithMaps),m.push(M.numLightProbes),m.push(M.numLightProbeGrids),m.push(M.shadowMapType),m.push(M.toneMapping),m.push(M.numClippingPlanes),m.push(M.numClipIntersection),m.push(M.depthPacking)}function f(m,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),m.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),m.push(o.mask)}function y(m){let M=d[m.type],O;if(M){let D=fr[M];O=cs.clone(D.uniforms)}else O=m.uniforms;return O}function E(m,M){let O=h.get(M);return O!==void 0?++O.usedTimes:(O=new gv(i,M,m,s),l.push(O),h.set(M,O)),O}function _(m){if(--m.usedTimes===0){let M=l.indexOf(m);l[M]=l[l.length-1],l.pop(),h.delete(m.cacheKey),m.destroy()}}function I(m){a.remove(m)}function A(){a.dispose()}return{getParameters:x,getProgramCacheKey:S,getUniforms:y,acquireProgram:E,releaseProgram:_,releaseShaderCache:I,programs:l,dispose:A}}function yv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Mv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function vp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function yp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function a(d,u,x,S,g,f){let y=i[t];return y===void 0?(y={id:d.id,object:d,geometry:u,material:x,materialVariant:o(d),groupOrder:S,renderOrder:d.renderOrder,z:g,group:f},i[t]=y):(y.id=d.id,y.object=d,y.geometry=u,y.material=x,y.materialVariant=o(d),y.groupOrder=S,y.renderOrder=d.renderOrder,y.z=g,y.group=f),t++,y}function c(d,u,x,S,g,f,y){y.reversedDepth===!0&&(g=-g);let E=a(d,u,x,S,g,f);x.transmission>0?n.push(E):x.transparent===!0?s.push(E):e.push(E)}function l(d,u,x,S,g,f){let y=a(d,u,x,S,g,f);x.transmission>0?n.unshift(y):x.transparent===!0?s.unshift(y):e.unshift(y)}function h(d,u){e.length>1&&e.sort(d||Mv),n.length>1&&n.sort(u||vp),s.length>1&&s.sort(u||vp)}function p(){for(let d=t,u=i.length;d<u;d++){let x=i[d];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:p,sort:h}}function Sv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new yp,i.set(n,[o])):s>=r.length?(o=new yp,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function bv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new R,color:new Ut};break;case"SpotLight":e={position:new R,direction:new R,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":e={color:new Ut,position:new R,halfWidth:new R,halfHeight:new R};break}return i[t.id]=e,e}}}function wv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Tv=0;function Ev(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Av(i){let t=new bv,e=wv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new R);let s=new R,r=new Ye,o=new Ye;function a(l){let h=0,p=0,d=0;for(let H=0;H<9;H++)n.probe[H].set(0,0,0);let u=0,x=0,S=0,g=0,f=0,y=0,E=0,_=0,I=0,A=0,m=0,M=0,O=0,D=0;l.sort(Ev);for(let H=0,nt=l.length;H<nt;H++){let B=l[H],it=B.color,ut=B.intensity,q=B.distance,ct=null;if(B.shadow&&B.shadow.map&&(B.shadow.map.texture.format===jr?ct=B.shadow.map.texture:ct=B.shadow.map.depthTexture||B.shadow.map.texture),B.isAmbientLight)h+=it.r*ut,p+=it.g*ut,d+=it.b*ut;else if(B.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(B.sh.coefficients[Y],ut);D++}else if(B.isSunLight){let Y=t.get(B);if(Y.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let L=B.shadow,ot=e.get(B);ot.shadowIntensity=L.intensity,ot.shadowBias=L.bias,ot.shadowNormalBias=L.normalBias,ot.shadowRadius=L.radius,ot.shadowMapSize.copy(L.mapSize).multiply(L.getFrameExtents()),n.sunShadow[x]=ot,n.sunShadowMap[x]=ct;let St=L.getViewportCount();for(let te=0;te<St;te++)n.sunShadowMatrix[S+te]=L.getMatrix(te),n.sunShadowCascade[S+te]=L._cascadeData[te];S+=St,x++}n.sun[u]=Y,u++}else if(B.isDirectionalLight){let Y=t.get(B);if(Y.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let L=B.shadow,ot=e.get(B);ot.shadowIntensity=L.intensity,ot.shadowBias=L.bias,ot.shadowNormalBias=L.normalBias,ot.shadowRadius=L.radius,ot.shadowMapSize=L.mapSize,n.directionalShadow[g]=ot,n.directionalShadowMap[g]=ct,n.directionalShadowMatrix[g]=B.shadow.matrix,I++}n.directional[g]=Y,g++}else if(B.isSpotLight){let Y=t.get(B);Y.position.setFromMatrixPosition(B.matrixWorld),Y.color.copy(it).multiplyScalar(ut),Y.distance=q,Y.coneCos=Math.cos(B.angle),Y.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),Y.decay=B.decay,n.spot[y]=Y;let L=B.shadow;if(B.map&&(n.spotLightMap[M]=B.map,M++,L.updateMatrices(B),B.castShadow&&O++),n.spotLightMatrix[y]=L.matrix,B.castShadow){let ot=e.get(B);ot.shadowIntensity=L.intensity,ot.shadowBias=L.bias,ot.shadowNormalBias=L.normalBias,ot.shadowRadius=L.radius,ot.shadowMapSize=L.mapSize,n.spotShadow[y]=ot,n.spotShadowMap[y]=ct,m++}y++}else if(B.isRectAreaLight){let Y=t.get(B);Y.color.copy(it).multiplyScalar(ut),Y.halfWidth.set(B.width*.5,0,0),Y.halfHeight.set(0,B.height*.5,0),n.rectArea[E]=Y,E++}else if(B.isPointLight){let Y=t.get(B);if(Y.color.copy(B.color).multiplyScalar(B.intensity),Y.distance=B.distance,Y.decay=B.decay,B.castShadow){let L=B.shadow,ot=e.get(B);ot.shadowIntensity=L.intensity,ot.shadowBias=L.bias,ot.shadowNormalBias=L.normalBias,ot.shadowRadius=L.radius,ot.shadowMapSize=L.mapSize,ot.shadowCameraNear=L.camera.near,ot.shadowCameraFar=L.camera.far,n.pointShadow[f]=ot,n.pointShadowMap[f]=ct,n.pointShadowMatrix[f]=B.shadow.matrix,A++}n.point[f]=Y,f++}else if(B.isHemisphereLight){let Y=t.get(B);Y.skyColor.copy(B.color).multiplyScalar(ut),Y.groundColor.copy(B.groundColor).multiplyScalar(ut),n.hemi[_]=Y,_++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=le.LTC_FLOAT_1,n.rectAreaLTC2=le.LTC_FLOAT_2):(n.rectAreaLTC1=le.LTC_HALF_1,n.rectAreaLTC2=le.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=p,n.ambient[2]=d;let G=n.hash;(G.sunLength!==u||G.directionalLength!==g||G.pointLength!==f||G.spotLength!==y||G.rectAreaLength!==E||G.hemiLength!==_||G.numSunShadows!==x||G.numDirectionalShadows!==I||G.numPointShadows!==A||G.numSpotShadows!==m||G.numSpotMaps!==M||G.numLightProbes!==D)&&(n.sun.length=u,n.directional.length=g,n.spot.length=y,n.rectArea.length=E,n.point.length=f,n.hemi.length=_,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=I,n.directionalShadowMap.length=I,n.directionalShadowMatrix.length=I,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+M-O,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=O,n.numLightProbes=D,G.sunLength=u,G.directionalLength=g,G.pointLength=f,G.spotLength=y,G.rectAreaLength=E,G.hemiLength=_,G.numSunShadows=x,G.numDirectionalShadows=I,G.numPointShadows=A,G.numSpotShadows=m,G.numSpotMaps=M,G.numLightProbes=D,n.version=Tv++)}function c(l,h){let p=0,d=0,u=0,x=0,S=0,g=0,f=h.matrixWorldInverse;for(let y=0,E=l.length;y<E;y++){let _=l[y];if(_.isSunLight){let I=n.sun[p];I.direction.setFromMatrixPosition(_.matrixWorld),I.direction.transformDirection(f),p++}else if(_.isDirectionalLight){let I=n.directional[d];I.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(f),d++}else if(_.isSpotLight){let I=n.spot[x];I.position.setFromMatrixPosition(_.matrixWorld),I.position.applyMatrix4(f),I.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(f),x++}else if(_.isRectAreaLight){let I=n.rectArea[S];I.position.setFromMatrixPosition(_.matrixWorld),I.position.applyMatrix4(f),o.identity(),r.copy(_.matrixWorld),r.premultiply(f),o.extractRotation(r),I.halfWidth.set(_.width*.5,0,0),I.halfHeight.set(0,_.height*.5,0),I.halfWidth.applyMatrix4(o),I.halfHeight.applyMatrix4(o),S++}else if(_.isPointLight){let I=n.point[u];I.position.setFromMatrixPosition(_.matrixWorld),I.position.applyMatrix4(f),u++}else if(_.isHemisphereLight){let I=n.hemi[g];I.direction.setFromMatrixPosition(_.matrixWorld),I.direction.transformDirection(f),g++}}}return{setup:a,setupView:c,state:n}}function Mp(i){let t=new Av(i),e=[],n=[],s=[];function r(p){h.camera=p,e.length=0,n.length=0,s.length=0}function o(p){p.isLightProbeGrid?s.push(p):e.push(p)}function a(p){n.push(p)}function c(){t.setup(e),s.sort((p,d)=>p.priority-d.priority||p.id-d.id)}function l(p){t.setupView(e,p)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function Cv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Mp(i),t.set(s,[a])):r>=o.length?(a=new Mp(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Rv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Pv=`uniform sampler2D shadow_pass;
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
}`,Iv=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],Dv=[new R(0,-1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1),new R(0,-1,0),new R(0,-1,0)],Sp=new Ye,Tl=new R,pd=new R;function Lv(i,t,e){let n=new Hr,s=new ee,r=new ee,o=new mi,a=new Nc,c=new Uc,l={},h=e.maxTextureSize,p={[Jr]:Xi,[Xi]:Jr,[Vi]:Vi},d=new ai({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ee},radius:{value:4}},vertexShader:Rv,fragmentShader:Pv}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let x=new Wn;x.setAttribute("position",new gs(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new Ne(x,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mo;let f=this.type;this.render=function(A,m,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;this.type===Sf&&(Fe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=mo);let O=i.getRenderTarget(),D=i.getActiveCubeFace(),G=i.getActiveMipmapLevel(),H=i.state;H.setBlending(Hi),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let nt=f!==this.type;nt&&m.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(it=>it.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,it=A.length;B<it;B++){let ut=A[B],q=ut.shadow;if(q===void 0){Fe("WebGLShadowMap:",ut,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let ct=q.getFrameExtents();s.multiply(ct),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ct.x),s.x=r.x*ct.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ct.y),s.y=r.y*ct.y,q.mapSize.y=r.y));let Y=i.state.buffers.depth.getReversed();if(q.camera._reversedDepth=Y,q.map===null||nt===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===da){if(ut.isPointLight){Fe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new ri(s.x,s.y,{format:jr,type:di,minFilter:as,magFilter:as,generateMipmaps:!1}),q.map.texture.name=ut.name+".shadowMap",q.map.depthTexture=new er(s.x,s.y,Bs),q.map.depthTexture.name=ut.name+".shadowMapDepth",q.map.depthTexture.format=Tr,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=wi,q.map.depthTexture.magFilter=wi}else ut.isPointLight?(q.map=new yo(s.x),q.map.depthTexture=new $a(s.x,ir)):(q.map=new ri(s.x,s.y),q.map.depthTexture=new er(s.x,s.y,ir)),q.map.depthTexture.name=ut.name+".shadowMap",q.map.depthTexture.format=Tr,this.type===mo?(q.map.depthTexture.compareFunction=Y?Ku:Zu,q.map.depthTexture.minFilter=as,q.map.depthTexture.magFilter=as):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=wi,q.map.depthTexture.magFilter=wi);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==s.x||q.map.height!==s.y)&&q.map.setSize(s.x,s.y);let L=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();ut.isPointLight!==!0&&q.updateMatrices(ut,M);let ot=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:M.layers;for(let St=0;St<L;St++){let te=q.getCamera(St);if(ut.isPointLight){let Q=q.camera,At=q.matrix,Jt=ut.distance||Q.far;Jt!==Q.far&&(Q.far=Jt,Q.updateProjectionMatrix()),Tl.setFromMatrixPosition(ut.matrixWorld),Q.position.copy(Tl),pd.copy(Q.position),pd.add(Iv[St]),Q.up.copy(Dv[St]),Q.lookAt(pd),Q.updateMatrixWorld(),At.makeTranslation(-Tl.x,-Tl.y,-Tl.z),Sp.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),q._frustum.setFromProjectionMatrix(Sp,Q.coordinateSystem,Q.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)i.setRenderTarget(q.map,St),i.clear();else{St===0&&(i.setRenderTarget(q.map),i.clear());let Q=q.getViewport(St);o.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),H.viewport(o)}n=q.getFrustum(St),_(m,M,te,ut,ot,this.type)}q.isPointLightShadow!==!0&&this.type===da&&y(q,M),q.needsUpdate=!1}f=this.type,g.needsUpdate=!1,i.setRenderTarget(O,D,G)};function y(A,m){let M=t.update(S);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,u.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),A.mapPass===null?A.mapPass=new ri(s.x,s.y,{format:jr,type:di}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),d.uniforms.shadow_pass.value=A.map.depthTexture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(m,null,M,d,S,null),u.uniforms.shadow_pass.value=A.mapPass.texture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(m,null,M,u,S,null)}function E(A,m,M,O){let D=null,G=M.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(G!==void 0)D=G;else if(D=M.isPointLight===!0?c:a,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let H=D.uuid,nt=m.uuid,B=l[H];B===void 0&&(B={},l[H]=B);let it=B[nt];it===void 0&&(it=D.clone(),B[nt]=it,m.addEventListener("dispose",I)),D=it}if(D.visible=m.visible,D.wireframe=m.wireframe,O===da?D.side=m.shadowSide!==null?m.shadowSide:m.side:D.side=m.shadowSide!==null?m.shadowSide:p[m.side],D.alphaMap=m.alphaMap,D.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,D.map=m.map,D.clipShadows=m.clipShadows,D.clippingPlanes=m.clippingPlanes,D.clipIntersection=m.clipIntersection,D.displacementMap=m.displacementMap,D.displacementScale=m.displacementScale,D.displacementBias=m.displacementBias,D.wireframeLinewidth=m.wireframeLinewidth,D.linewidth=m.linewidth,M.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let H=i.properties.get(D);H.light=M}return D}function _(A,m,M,O,D,G){if(A.visible===!1)return;if(A.layers.test(D)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&G===da)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,A.matrixWorld);let B=t.update(A),it=A.material;if(Array.isArray(it)){let ut=B.groups;for(let q=0,ct=ut.length;q<ct;q++){let Y=ut[q],L=it[Y.materialIndex];if(L&&L.visible){let ot=E(A,L,O,G);A.onBeforeShadow(i,A,m,M,B,ot,Y),i.renderBufferDirect(M,null,B,ot,A,Y),A.onAfterShadow(i,A,m,M,B,ot,Y)}}}else if(it.visible){let ut=E(A,it,O,G);A.onBeforeShadow(i,A,m,M,B,ut,null),i.renderBufferDirect(M,null,B,ut,A,null),A.onAfterShadow(i,A,m,M,B,ut,null)}}let nt=A.children;for(let B=0,it=nt.length;B<it;B++)_(nt[B],m,M,O,D,G)}function I(A){A.target.removeEventListener("dispose",I);for(let M in l){let O=l[M],D=A.target.uuid;D in O&&(O[D].dispose(),delete O[D])}}}function Nv(i,t){function e(){let F=!1,mt=new mi,lt=null,Yt=new mi(0,0,0,0);return{setMask:function(Lt){lt!==Lt&&!F&&(i.colorMask(Lt,Lt,Lt,Lt),lt=Lt)},setLocked:function(Lt){F=Lt},setClear:function(Lt,Bt,se,Ie,yt){yt===!0&&(Lt*=Ie,Bt*=Ie,se*=Ie),mt.set(Lt,Bt,se,Ie),Yt.equals(mt)===!1&&(i.clearColor(Lt,Bt,se,Ie),Yt.copy(mt))},reset:function(){F=!1,lt=null,Yt.set(-1,0,0,0)}}}function n(){let F=!1,mt=!1,lt=null,Yt=null,Lt=null;return{setReversed:function(Bt){if(mt!==Bt){let se=t.get("EXT_clip_control");Bt?se.clipControlEXT(se.LOWER_LEFT_EXT,se.ZERO_TO_ONE_EXT):se.clipControlEXT(se.LOWER_LEFT_EXT,se.NEGATIVE_ONE_TO_ONE_EXT),mt=Bt;let Ie=Lt;Lt=null,this.setClear(Ie)}},getReversed:function(){return mt},setTest:function(Bt){Bt?wt(i.DEPTH_TEST):ye(i.DEPTH_TEST)},setMask:function(Bt){lt!==Bt&&!F&&(i.depthMask(Bt),lt=Bt)},setFunc:function(Bt){if(mt&&(Bt=$f[Bt]),Yt!==Bt){switch(Bt){case xc:i.depthFunc(i.NEVER);break;case _c:i.depthFunc(i.ALWAYS);break;case vc:i.depthFunc(i.LESS);break;case Zo:i.depthFunc(i.LEQUAL);break;case yc:i.depthFunc(i.EQUAL);break;case Mc:i.depthFunc(i.GEQUAL);break;case Sc:i.depthFunc(i.GREATER);break;case bc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Yt=Bt}},setLocked:function(Bt){F=Bt},setClear:function(Bt){Lt!==Bt&&(Lt=Bt,mt&&(Bt=1-Bt),i.clearDepth(Bt))},reset:function(){F=!1,lt=null,Yt=null,Lt=null,mt=!1}}}function s(){let F=!1,mt=null,lt=null,Yt=null,Lt=null,Bt=null,se=null,Ie=null,yt=null;return{setTest:function(Ae){F||(Ae?wt(i.STENCIL_TEST):ye(i.STENCIL_TEST))},setMask:function(Ae){mt!==Ae&&!F&&(i.stencilMask(Ae),mt=Ae)},setFunc:function(Ae,en,Gt){(lt!==Ae||Yt!==en||Lt!==Gt)&&(i.stencilFunc(Ae,en,Gt),lt=Ae,Yt=en,Lt=Gt)},setOp:function(Ae,en,Gt){(Bt!==Ae||se!==en||Ie!==Gt)&&(i.stencilOp(Ae,en,Gt),Bt=Ae,se=en,Ie=Gt)},setLocked:function(Ae){F=Ae},setClear:function(Ae){yt!==Ae&&(i.clearStencil(Ae),yt=Ae)},reset:function(){F=!1,mt=null,lt=null,Yt=null,Lt=null,Bt=null,se=null,Ie=null,yt=null}}}let r=new e,o=new n,a=new s,c={},l=new WeakMap,h={},p={},d={},u=new WeakMap,x=[],S=null,g=!1,f=null,y=null,E=null,_=null,I=null,A=null,m=null,M=new Ut(0,0,0),O=0,D=!1,G=null,H=null,nt=null,B=null,it=null,ut=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,ct=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(ct=parseFloat(/^WebGL (\d)/.exec(Y)[1]),q=ct>=1):Y.indexOf("OpenGL ES")!==-1&&(ct=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),q=ct>=2);let L=null,ot={},St=i.getParameter(i.SCISSOR_BOX),te=i.getParameter(i.VIEWPORT),Q=new mi().fromArray(St),At=new mi().fromArray(te);function Jt(F,mt,lt,Yt){let Lt=new Uint8Array(4),Bt=i.createTexture();i.bindTexture(F,Bt),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let se=0;se<lt;se++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(mt,0,i.RGBA,1,1,Yt,0,i.RGBA,i.UNSIGNED_BYTE,Lt):i.texImage2D(mt+se,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Lt);return Bt}let me={};me[i.TEXTURE_2D]=Jt(i.TEXTURE_2D,i.TEXTURE_2D,1),me[i.TEXTURE_CUBE_MAP]=Jt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),me[i.TEXTURE_2D_ARRAY]=Jt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),me[i.TEXTURE_3D]=Jt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),wt(i.DEPTH_TEST),o.setFunc(Zo),Fn(!1),cn(Uu),wt(i.CULL_FACE),_e(Hi);function wt(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function ye(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function Ue(F,mt){return d[F]!==mt?(i.bindFramebuffer(F,mt),d[F]=mt,F===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=mt),F===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=mt),!0):!1}function de(F,mt){let lt=x,Yt=!1;if(F){lt=u.get(mt),lt===void 0&&(lt=[],u.set(mt,lt));let Lt=F.textures;if(lt.length!==Lt.length||lt[0]!==i.COLOR_ATTACHMENT0){for(let Bt=0,se=Lt.length;Bt<se;Bt++)lt[Bt]=i.COLOR_ATTACHMENT0+Bt;lt.length=Lt.length,Yt=!0}}else lt[0]!==i.BACK&&(lt[0]=i.BACK,Yt=!0);Yt&&i.drawBuffers(lt)}function Ge(F){return S!==F?(i.useProgram(F),S=F,!0):!1}let $e={[Os]:i.FUNC_ADD,[bf]:i.FUNC_SUBTRACT,[wf]:i.FUNC_REVERSE_SUBTRACT};$e[Tf]=i.MIN,$e[Ef]=i.MAX;let tn={[go]:i.ZERO,[Af]:i.ONE,[Cf]:i.SRC_COLOR,[Bu]:i.SRC_ALPHA,[Df]:i.SRC_ALPHA_SATURATE,[cl]:i.DST_COLOR,[ll]:i.DST_ALPHA,[Rf]:i.ONE_MINUS_SRC_COLOR,[zu]:i.ONE_MINUS_SRC_ALPHA,[If]:i.ONE_MINUS_DST_COLOR,[Pf]:i.ONE_MINUS_DST_ALPHA,[Lf]:i.CONSTANT_COLOR,[Nf]:i.ONE_MINUS_CONSTANT_COLOR,[Uf]:i.CONSTANT_ALPHA,[Ff]:i.ONE_MINUS_CONSTANT_ALPHA};function _e(F,mt,lt,Yt,Lt,Bt,se,Ie,yt,Ae){if(F===Hi){g===!0&&(ye(i.BLEND),g=!1);return}if(g===!1&&(wt(i.BLEND),g=!0),F!==Zc){if(F!==f||Ae!==D){if((y!==Os||I!==Os)&&(i.blendEquation(i.FUNC_ADD),y=Os,I=Os),Ae)switch(F){case fa:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $r:i.blendFunc(i.ONE,i.ONE);break;case Fu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ou:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:qe("WebGLState: Invalid blending: ",F);break}else switch(F){case fa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $r:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Fu:qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ou:qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qe("WebGLState: Invalid blending: ",F);break}E=null,_=null,A=null,m=null,M.set(0,0,0),O=0,f=F,D=Ae}return}Lt=Lt||mt,Bt=Bt||lt,se=se||Yt,(mt!==y||Lt!==I)&&(i.blendEquationSeparate($e[mt],$e[Lt]),y=mt,I=Lt),(lt!==E||Yt!==_||Bt!==A||se!==m)&&(i.blendFuncSeparate(tn[lt],tn[Yt],tn[Bt],tn[se]),E=lt,_=Yt,A=Bt,m=se),(Ie.equals(M)===!1||yt!==O)&&(i.blendColor(Ie.r,Ie.g,Ie.b,yt),M.copy(Ie),O=yt),f=F,D=!1}function Pn(F,mt){F.side===Vi?ye(i.CULL_FACE):wt(i.CULL_FACE);let lt=F.side===Xi;mt&&(lt=!lt),Fn(lt),F.blending===fa&&F.transparent===!1?_e(Hi):_e(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let Yt=F.stencilWrite;a.setTest(Yt),Yt&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Yn(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?wt(i.SAMPLE_ALPHA_TO_COVERAGE):ye(i.SAMPLE_ALPHA_TO_COVERAGE)}function Fn(F){G!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),G=F)}function cn(F){F!==yf?(wt(i.CULL_FACE),F!==H&&(F===Uu?i.cullFace(i.BACK):F===Mf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ye(i.CULL_FACE),H=F}function Qn(F){F!==nt&&(q&&i.lineWidth(F),nt=F)}function Yn(F,mt,lt){F?(wt(i.POLYGON_OFFSET_FILL),(B!==mt||it!==lt)&&(B=mt,it=lt,o.getReversed()&&(mt=-mt,lt=-lt),i.polygonOffset(mt,lt))):ye(i.POLYGON_OFFSET_FILL)}function ni(F){F?wt(i.SCISSOR_TEST):ye(i.SCISSOR_TEST)}function ii(F){F===void 0&&(F=i.TEXTURE0+ut-1),L!==F&&(i.activeTexture(F),L=F)}function Ft(F,mt,lt){lt===void 0&&(L===null?lt=i.TEXTURE0+ut-1:lt=L);let Yt=ot[lt];Yt===void 0&&(Yt={type:void 0,texture:void 0},ot[lt]=Yt),(Yt.type!==F||Yt.texture!==mt)&&(L!==lt&&(i.activeTexture(lt),L=lt),i.bindTexture(F,mt||me[F]),Yt.type=F,Yt.texture=mt)}function X(){let F=ot[L];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function ti(){try{i.compressedTexImage2D(...arguments)}catch(F){qe("WebGLState:",F)}}function an(){try{i.compressedTexImage3D(...arguments)}catch(F){qe("WebGLState:",F)}}function mn(){try{i.texSubImage2D(...arguments)}catch(F){qe("WebGLState:",F)}}function Ct(){try{i.texSubImage3D(...arguments)}catch(F){qe("WebGLState:",F)}}function zn(){try{i.compressedTexSubImage2D(...arguments)}catch(F){qe("WebGLState:",F)}}function Se(){try{i.compressedTexSubImage3D(...arguments)}catch(F){qe("WebGLState:",F)}}function ce(){try{i.texStorage2D(...arguments)}catch(F){qe("WebGLState:",F)}}function T(){try{i.texStorage3D(...arguments)}catch(F){qe("WebGLState:",F)}}function b(){try{i.texImage2D(...arguments)}catch(F){qe("WebGLState:",F)}}function U(){try{i.texImage3D(...arguments)}catch(F){qe("WebGLState:",F)}}function $(F){return p[F]!==void 0?p[F]:i.getParameter(F)}function pt(F,mt){p[F]!==mt&&(i.pixelStorei(F,mt),p[F]=mt)}function at(F){Q.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),Q.copy(F))}function dt(F){At.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),At.copy(F))}function tt(F,mt){let lt=l.get(mt);lt===void 0&&(lt=new WeakMap,l.set(mt,lt));let Yt=lt.get(F);Yt===void 0&&(Yt=i.getUniformBlockIndex(mt,F.name),i.uniformBlockBinding(mt,Yt,Yt),lt.set(F,Yt))}function ht(F,mt,lt){let Lt=l.get(mt).get(F);c[Lt]!==lt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Lt,lt),c[Lt]=lt)}function Pt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},p={},L=null,ot={},d={},c={},u=new WeakMap,x=[],S=null,g=!1,f=null,y=null,E=null,_=null,I=null,A=null,m=null,M=new Ut(0,0,0),O=0,D=!1,G=null,H=null,nt=null,B=null,it=null,Q.set(0,0,i.canvas.width,i.canvas.height),At.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:wt,disable:ye,bindFramebuffer:Ue,drawBuffers:de,useProgram:Ge,setBlending:_e,setMaterial:Pn,setFlipSided:Fn,setCullFace:cn,setLineWidth:Qn,setPolygonOffset:Yn,setScissorTest:ni,activeTexture:ii,bindTexture:Ft,unbindTexture:X,compressedTexImage2D:ti,compressedTexImage3D:an,texImage2D:b,texImage3D:U,pixelStorei:pt,getParameter:$,updateUBOMapping:tt,uniformBlockBinding:ht,texStorage2D:ce,texStorage3D:T,texSubImage2D:mn,texSubImage3D:Ct,compressedTexSubImage2D:zn,compressedTexSubImage3D:Se,scissor:at,viewport:dt,reset:Pt}}function Uv(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ee,h=new WeakMap,p=new Set,d,u=new WeakMap,x=new Set,S=new FinalizationRegistry(T=>x.delete(T)),g=!1;try{g=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(T,b){return g?new OffscreenCanvas(T,b):Ga("canvas")}function y(T,b,U){let $=1,pt=ce(T);if((pt.width>U||pt.height>U)&&($=U/Math.max(pt.width,pt.height)),$<1)if(typeof HTMLImageElement!="undefined"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&T instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&T instanceof ImageBitmap||typeof VideoFrame!="undefined"&&T instanceof VideoFrame){let at=Math.floor($*pt.width),dt=Math.floor($*pt.height);d===void 0&&(d=f(at,dt));let tt=b?f(at,dt):d;return tt.width=at,tt.height=dt,tt.getContext("2d").drawImage(T,0,0,at,dt),Fe("WebGLRenderer: Texture has been resized from ("+pt.width+"x"+pt.height+") to ("+at+"x"+dt+")."),tt}else return"data"in T&&Fe("WebGLRenderer: Image in DataTexture is too big ("+pt.width+"x"+pt.height+")."),T;return T}function E(T){return T.generateMipmaps}function _(T){i.generateMipmap(T)}function I(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(T,b,U,$,pt,at=!1){if(T!==null){if(i[T]!==void 0)return i[T];Fe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let dt;$&&(dt=t.get("EXT_texture_norm16"),dt||Fe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let tt=b;if(b===i.RED&&(U===i.FLOAT&&(tt=i.R32F),U===i.HALF_FLOAT&&(tt=i.R16F),U===i.UNSIGNED_BYTE&&(tt=i.R8),U===i.UNSIGNED_SHORT&&dt&&(tt=dt.R16_EXT),U===i.SHORT&&dt&&(tt=dt.R16_SNORM_EXT)),b===i.RED_INTEGER&&(U===i.UNSIGNED_BYTE&&(tt=i.R8UI),U===i.UNSIGNED_SHORT&&(tt=i.R16UI),U===i.UNSIGNED_INT&&(tt=i.R32UI),U===i.BYTE&&(tt=i.R8I),U===i.SHORT&&(tt=i.R16I),U===i.INT&&(tt=i.R32I)),b===i.RG&&(U===i.FLOAT&&(tt=i.RG32F),U===i.HALF_FLOAT&&(tt=i.RG16F),U===i.UNSIGNED_BYTE&&(tt=i.RG8),U===i.UNSIGNED_SHORT&&dt&&(tt=dt.RG16_EXT),U===i.SHORT&&dt&&(tt=dt.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(U===i.UNSIGNED_BYTE&&(tt=i.RG8UI),U===i.UNSIGNED_SHORT&&(tt=i.RG16UI),U===i.UNSIGNED_INT&&(tt=i.RG32UI),U===i.BYTE&&(tt=i.RG8I),U===i.SHORT&&(tt=i.RG16I),U===i.INT&&(tt=i.RG32I)),b===i.RGB_INTEGER&&(U===i.UNSIGNED_BYTE&&(tt=i.RGB8UI),U===i.UNSIGNED_SHORT&&(tt=i.RGB16UI),U===i.UNSIGNED_INT&&(tt=i.RGB32UI),U===i.BYTE&&(tt=i.RGB8I),U===i.SHORT&&(tt=i.RGB16I),U===i.INT&&(tt=i.RGB32I)),b===i.RGBA_INTEGER&&(U===i.UNSIGNED_BYTE&&(tt=i.RGBA8UI),U===i.UNSIGNED_SHORT&&(tt=i.RGBA16UI),U===i.UNSIGNED_INT&&(tt=i.RGBA32UI),U===i.BYTE&&(tt=i.RGBA8I),U===i.SHORT&&(tt=i.RGBA16I),U===i.INT&&(tt=i.RGBA32I)),b===i.RGB&&(U===i.UNSIGNED_SHORT&&dt&&(tt=dt.RGB16_EXT),U===i.SHORT&&dt&&(tt=dt.RGB16_SNORM_EXT),U===i.UNSIGNED_INT_5_9_9_9_REV&&(tt=i.RGB9_E5),U===i.UNSIGNED_INT_10F_11F_11F_REV&&(tt=i.R11F_G11F_B10F)),b===i.RGBA){let ht=at?ka:vn.getTransfer(pt);U===i.FLOAT&&(tt=i.RGBA32F),U===i.HALF_FLOAT&&(tt=i.RGBA16F),U===i.UNSIGNED_BYTE&&(tt=ht===Vn?i.SRGB8_ALPHA8:i.RGBA8),U===i.UNSIGNED_SHORT&&dt&&(tt=dt.RGBA16_EXT),U===i.SHORT&&dt&&(tt=dt.RGBA16_SNORM_EXT),U===i.UNSIGNED_SHORT_4_4_4_4&&(tt=i.RGBA4),U===i.UNSIGNED_SHORT_5_5_5_1&&(tt=i.RGB5_A1)}return(tt===i.R16F||tt===i.R32F||tt===i.RG16F||tt===i.RG32F||tt===i.RGBA16F||tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function m(T,b){let U;return T?b===null||b===ir||b===Pr?U=i.DEPTH24_STENCIL8:b===Bs?U=i.DEPTH32F_STENCIL8:b===ma&&(U=i.DEPTH24_STENCIL8,Fe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ir||b===Pr?U=i.DEPTH_COMPONENT24:b===Bs?U=i.DEPTH_COMPONENT32F:b===ma&&(U=i.DEPTH_COMPONENT16),U}function M(T,b){return E(T)===!0||T.isFramebufferTexture&&T.minFilter!==wi&&T.minFilter!==as?Math.log2(Math.max(b.width,b.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?b.mipmaps.length:1}function O(T){let b=new WeakRef(T);n.get(T).__ref=b,x.add(b),S.register(T,b,b)}function D(T){let b=n.get(T).__ref;b!==void 0&&(x.delete(b),S.unregister(b))}function G(T){nt(T.target)}function H(T){B(T.target)}function nt(T){T.removeEventListener("dispose",G),D(T),ut(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&p.delete(T)}function B(T){T.removeEventListener("dispose",H),D(T),ct(T)}function it(){for(let T of x){let b=T.deref();b!==void 0&&(b.isRenderTarget===!0?B(b):nt(b))}x.clear(),p.clear()}function ut(T){let b=n.get(T);if(b.__webglInit===void 0)return;let U=T.source,$=u.get(U);if($){let pt=$[b.__cacheKey];pt.usedTimes--,pt.usedTimes===0&&q(T),Object.keys($).length===0&&u.delete(U)}n.remove(T)}function q(T){let b=n.get(T);i.deleteTexture(b.__webglTexture);let U=T.source,$=u.get(U);delete $[b.__cacheKey],o.memory.textures--}function ct(T){let b=n.get(T);b.__depthDisposeCallback&&b.__depthDisposeCallback();let U=T.depthTexture;if(U&&U.renderTarget===T&&nt(U),T.isWebGLCubeRenderTarget)for(let pt=0;pt<6;pt++){if(Array.isArray(b.__webglFramebuffer[pt]))for(let at=0;at<b.__webglFramebuffer[pt].length;at++)i.deleteFramebuffer(b.__webglFramebuffer[pt][at]);else i.deleteFramebuffer(b.__webglFramebuffer[pt]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[pt])}else{if(Array.isArray(b.__webglFramebuffer))for(let pt=0;pt<b.__webglFramebuffer.length;pt++)i.deleteFramebuffer(b.__webglFramebuffer[pt]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let pt=0;pt<b.__webglColorRenderbuffer.length;pt++)b.__webglColorRenderbuffer[pt]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[pt]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let $=T.textures;for(let pt=0,at=$.length;pt<at;pt++){let dt=n.get($[pt]);dt.__webglTexture&&(i.deleteTexture(dt.__webglTexture),o.memory.textures--),n.remove($[pt])}n.remove(T)}let Y=0;function L(){Y=0}function ot(){return Y}function St(T){Y=T}function te(){let T=Y;return T>=s.maxTextures&&Fe("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,T}function Q(T){let b=[];return b.push(T.wrapS),b.push(T.wrapT),b.push(T.wrapR||0),b.push(T.magFilter),b.push(T.minFilter),b.push(T.anisotropy),b.push(T.internalFormat),b.push(T.format),b.push(T.type),b.push(T.generateMipmaps),b.push(T.mipmapsAutoUpdate),b.push(T.premultiplyAlpha),b.push(T.flipY),b.push(T.unpackAlignment),b.push(T.colorSpace),b.join()}function At(T,b){let U=n.get(T);if(T.isVideoTexture&&zn(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&U.__version!==T.version){let $=T.image;if($===null)Fe("WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)Fe("WebGLRenderer: Texture marked for update but image is incomplete");else{Pn(U,T,b);return}}else T.isExternalTexture&&(U.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,U.__webglTexture,i.TEXTURE0+b)}function Jt(T,b){let U=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&U.__version!==T.version){Pn(U,T,b);return}else T.isExternalTexture&&(U.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,U.__webglTexture,i.TEXTURE0+b)}function me(T,b){let U=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&U.__version!==T.version){Pn(U,T,b);return}e.bindTexture(i.TEXTURE_3D,U.__webglTexture,i.TEXTURE0+b)}function wt(T,b){let U=n.get(T);if(T.version>0&&U.__version!==T.version){Fn(U,T,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+b)}let ye={[Us]:i.REPEAT,[cr]:i.CLAMP_TO_EDGE,[wc]:i.MIRRORED_REPEAT},Ue={[wi]:i.NEAREST,[zf]:i.NEAREST_MIPMAP_NEAREST,[gl]:i.NEAREST_MIPMAP_LINEAR,[as]:i.LINEAR,[$c]:i.LINEAR_MIPMAP_NEAREST,[nr]:i.LINEAR_MIPMAP_LINEAR},de={[Hf]:i.NEVER,[Ju]:i.ALWAYS,[Wf]:i.LESS,[Zu]:i.LEQUAL,[Xf]:i.EQUAL,[Ku]:i.GEQUAL,[qf]:i.GREATER,[Yf]:i.NOTEQUAL};function Ge(T,b){if(b.type===Bs&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===as||b.magFilter===$c||b.magFilter===gl||b.magFilter===nr||b.minFilter===as||b.minFilter===$c||b.minFilter===gl||b.minFilter===nr)&&Fe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,ye[b.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,ye[b.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,ye[b.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,Ue[b.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,Ue[b.minFilter]),b.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,de[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===wi||b.minFilter!==gl&&b.minFilter!==nr||b.type===Bs&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let U=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function $e(T,b){let U=!1;T.__webglInit===void 0&&(T.__webglInit=!0,b.addEventListener("dispose",G),O(b));let $=b.source,pt=u.get($);pt===void 0&&(pt={},u.set($,pt));let at=Q(b);if(at!==T.__cacheKey){pt[at]===void 0&&(pt[at]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,U=!0),pt[at].usedTimes++;let dt=pt[T.__cacheKey];dt!==void 0&&(pt[T.__cacheKey].usedTimes--,dt.usedTimes===0&&q(b)),T.__cacheKey=at,T.__webglTexture=pt[at].texture}return U}function tn(T,b,U){return Math.floor(Math.floor(T/U)/b)}function _e(T,b,U,$){let at=T.updateRanges;if(at.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,U,$,b.data);else{at.sort((F,mt)=>F.start-mt.start);let dt=0;for(let F=1;F<at.length;F++){let mt=at[dt],lt=at[F],Yt=mt.start+mt.count,Lt=tn(lt.start,b.width,4),Bt=tn(mt.start,b.width,4);lt.start<=Yt+1&&Lt===Bt&&tn(lt.start+lt.count-1,b.width,4)===Lt?mt.count=Math.max(mt.count,lt.start+lt.count-mt.start):(++dt,at[dt]=lt)}at.length=dt+1;let tt=e.getParameter(i.UNPACK_ROW_LENGTH),ht=e.getParameter(i.UNPACK_SKIP_PIXELS),Pt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let F=0,mt=at.length;F<mt;F++){let lt=at[F],Yt=Math.floor(lt.start/4),Lt=Math.ceil(lt.count/4),Bt=Yt%b.width,se=Math.floor(Yt/b.width),Ie=Lt,yt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Bt),e.pixelStorei(i.UNPACK_SKIP_ROWS,se),e.texSubImage2D(i.TEXTURE_2D,0,Bt,se,Ie,yt,U,$,b.data)}T.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,tt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ht),e.pixelStorei(i.UNPACK_SKIP_ROWS,Pt)}}function Pn(T,b,U){let $=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&($=i.TEXTURE_3D);let pt=$e(T,b),at=b.source;e.bindTexture($,T.__webglTexture,i.TEXTURE0+U);let dt=n.get(at);if(at.version!==dt.__version||pt===!0){if(e.activeTexture(i.TEXTURE0+U),(typeof ImageBitmap!="undefined"&&b.image instanceof ImageBitmap)===!1){let yt=vn.getPrimaries(vn.workingColorSpace),Ae=b.colorSpace===Ir?null:vn.getPrimaries(b.colorSpace),en=b.colorSpace===Ir||yt===Ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,en)}e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let ht=y(b.image,!1,s.maxTextureSize);ht=Se(b,ht);let Pt=r.convert(b.format,b.colorSpace),F=r.convert(b.type),mt=A(b.internalFormat,Pt,F,b.normalized,b.colorSpace,b.isVideoTexture);Ge($,b);let lt,Yt=b.mipmaps,Lt=b.isVideoTexture!==!0,Bt=dt.__version===void 0||pt===!0,se=at.dataReady,Ie=M(b,ht);if(b.isDepthTexture)mt=m(b.format===sr,b.type),Bt&&(Lt?e.texStorage2D(i.TEXTURE_2D,1,mt,ht.width,ht.height):e.texImage2D(i.TEXTURE_2D,0,mt,ht.width,ht.height,0,Pt,F,null));else if(b.isDataTexture)if(Yt.length>0){Lt&&Bt&&e.texStorage2D(i.TEXTURE_2D,Ie,mt,Yt[0].width,Yt[0].height);for(let yt=0,Ae=Yt.length;yt<Ae;yt++)lt=Yt[yt],Lt?se&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,lt.width,lt.height,Pt,F,lt.data):e.texImage2D(i.TEXTURE_2D,yt,mt,lt.width,lt.height,0,Pt,F,lt.data);b.generateMipmaps=!1}else Lt?(Bt&&e.texStorage2D(i.TEXTURE_2D,Ie,mt,ht.width,ht.height),se&&_e(b,ht,Pt,F)):e.texImage2D(i.TEXTURE_2D,0,mt,ht.width,ht.height,0,Pt,F,ht.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Lt&&Bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ie,mt,Yt[0].width,Yt[0].height,ht.depth);for(let yt=0,Ae=Yt.length;yt<Ae;yt++)if(lt=Yt[yt],b.format!==Es)if(Pt!==null)if(Lt){if(se)if(b.layerUpdates.size>0){let en=ad(lt.width,lt.height,b.format,b.type);for(let Gt of b.layerUpdates){let ln=lt.data.subarray(Gt*en/lt.data.BYTES_PER_ELEMENT,(Gt+1)*en/lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,Gt,lt.width,lt.height,1,Pt,ln)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,0,lt.width,lt.height,ht.depth,Pt,lt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,yt,mt,lt.width,lt.height,ht.depth,0,lt.data,0,0);else Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Lt?se&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,0,lt.width,lt.height,ht.depth,Pt,F,lt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,yt,mt,lt.width,lt.height,ht.depth,0,Pt,F,lt.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{Lt&&Bt&&e.texStorage2D(i.TEXTURE_2D,Ie,mt,Yt[0].width,Yt[0].height);for(let yt=0,Ae=Yt.length;yt<Ae;yt++)lt=Yt[yt],b.format!==Es?Pt!==null?Lt?se&&e.compressedTexSubImage2D(i.TEXTURE_2D,yt,0,0,lt.width,lt.height,Pt,lt.data):e.compressedTexImage2D(i.TEXTURE_2D,yt,mt,lt.width,lt.height,0,lt.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Lt?se&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,lt.width,lt.height,Pt,F,lt.data):e.texImage2D(i.TEXTURE_2D,yt,mt,lt.width,lt.height,0,Pt,F,lt.data)}else if(b.isDataArrayTexture)if(Lt){if(Bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ie,mt,ht.width,ht.height,ht.depth),se)if(b.layerUpdates.size>0){let yt=ad(ht.width,ht.height,b.format,b.type);for(let Ae of b.layerUpdates){let en=ht.data.subarray(Ae*yt/ht.data.BYTES_PER_ELEMENT,(Ae+1)*yt/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ae,ht.width,ht.height,1,Pt,F,en)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,Pt,F,ht.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,mt,ht.width,ht.height,ht.depth,0,Pt,F,ht.data);else if(b.isData3DTexture)Lt?(Bt&&e.texStorage3D(i.TEXTURE_3D,Ie,mt,ht.width,ht.height,ht.depth),se&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,Pt,F,ht.data)):e.texImage3D(i.TEXTURE_3D,0,mt,ht.width,ht.height,ht.depth,0,Pt,F,ht.data);else if(b.isFramebufferTexture){if(Bt)if(Lt)e.texStorage2D(i.TEXTURE_2D,Ie,mt,ht.width,ht.height);else{let yt=ht.width,Ae=ht.height;for(let en=0;en<Ie;en++)e.texImage2D(i.TEXTURE_2D,en,mt,yt,Ae,0,Pt,F,null),yt>>=1,Ae>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){let yt=i.canvas;if(yt.hasAttribute("layoutsubtree")||yt.setAttribute("layoutsubtree","true"),ht.parentNode!==yt){yt.appendChild(ht),p.add(b),yt.onpaint=Ae=>{let en=Ae.changedElements;for(let Gt of p)en.includes(Gt.image)&&(Gt.needsUpdate=!0)},yt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ht);else{let en=i.RGBA,Gt=i.RGBA,ln=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,en,Gt,ln,ht)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Yt.length>0){if(Lt&&Bt){let yt=ce(Yt[0]);e.texStorage2D(i.TEXTURE_2D,Ie,mt,yt.width,yt.height)}for(let yt=0,Ae=Yt.length;yt<Ae;yt++)lt=Yt[yt],Lt?se&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,Pt,F,lt):e.texImage2D(i.TEXTURE_2D,yt,mt,Pt,F,lt);b.generateMipmaps=!1}else if(Lt){if(Bt){let yt=ce(ht);e.texStorage2D(i.TEXTURE_2D,Ie,mt,yt.width,yt.height)}se&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Pt,F,ht)}else e.texImage2D(i.TEXTURE_2D,0,mt,Pt,F,ht);E(b)&&b.mipmapsAutoUpdate===!0&&_($),dt.__version=at.version,b.onUpdate&&b.onUpdate(b)}T.__version=b.version}function Fn(T,b,U){if(b.image.length!==6)return;let $=$e(T,b),pt=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+U);let at=n.get(pt);if(pt.version!==at.__version||$===!0){e.activeTexture(i.TEXTURE0+U);let dt=vn.getPrimaries(vn.workingColorSpace),tt=b.colorSpace===Ir?null:vn.getPrimaries(b.colorSpace),ht=b.colorSpace===Ir||dt===tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);let Pt=b.isCompressedTexture||b.image[0].isCompressedTexture,F=b.image[0]&&b.image[0].isDataTexture,mt=[];for(let Gt=0;Gt<6;Gt++)!Pt&&!F?mt[Gt]=y(b.image[Gt],!0,s.maxCubemapSize):mt[Gt]=F?b.image[Gt].image:b.image[Gt],mt[Gt]=Se(b,mt[Gt]);let lt=mt[0],Yt=r.convert(b.format,b.colorSpace),Lt=r.convert(b.type),Bt=A(b.internalFormat,Yt,Lt,b.normalized,b.colorSpace),se=b.isVideoTexture!==!0,Ie=at.__version===void 0||$===!0,yt=pt.dataReady,Ae=M(b,lt);Ge(i.TEXTURE_CUBE_MAP,b);let en;if(b.isDepthTexture){if(Bt=m(b.format===sr,b.type),Ie)if(se)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Bt,lt.width,lt.height);else for(let Gt=0;Gt<6;Gt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,Bt,lt.width,lt.height,0,Yt,Lt,null)}else if(Pt){se&&Ie&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ae,Bt,lt.width,lt.height);for(let Gt=0;Gt<6;Gt++){en=mt[Gt].mipmaps;for(let ln=0;ln<en.length;ln++){let Tn=en[ln];b.format!==Es?Yt!==null?se?yt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,ln,0,0,Tn.width,Tn.height,Yt,Tn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,ln,Bt,Tn.width,Tn.height,0,Tn.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):se?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,ln,0,0,Tn.width,Tn.height,Yt,Lt,Tn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,ln,Bt,Tn.width,Tn.height,0,Yt,Lt,Tn.data)}}}else{if(en=b.mipmaps,se&&Ie){en.length>0&&Ae++;let Gt=ce(mt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ae,Bt,Gt.width,Gt.height)}for(let Gt=0;Gt<6;Gt++)if(F){se?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,0,0,mt[Gt].width,mt[Gt].height,Yt,Lt,mt[Gt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,Bt,mt[Gt].width,mt[Gt].height,0,Yt,Lt,mt[Gt].data);for(let ln=0;ln<en.length;ln++){let gn=en[ln].image[Gt].image;se?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,ln+1,0,0,gn.width,gn.height,Yt,Lt,gn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,ln+1,Bt,gn.width,gn.height,0,Yt,Lt,gn.data)}}else{se?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,0,0,Yt,Lt,mt[Gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,Bt,Yt,Lt,mt[Gt]);for(let ln=0;ln<en.length;ln++){let Tn=en[ln];se?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,ln+1,0,0,Yt,Lt,Tn.image[Gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,ln+1,Bt,Yt,Lt,Tn.image[Gt])}}}E(b)&&b.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),at.__version=pt.version,b.onUpdate&&b.onUpdate(b)}T.__version=b.version}function cn(T,b,U,$,pt,at){let dt=r.convert(U.format,U.colorSpace),tt=r.convert(U.type),ht=A(U.internalFormat,dt,tt,U.normalized,U.colorSpace),Pt=n.get(b),F=n.get(U);if(F.__renderTarget=b,!Pt.__hasExternalTextures){let mt=Math.max(1,b.width>>at),lt=Math.max(1,b.height>>at);pt===i.TEXTURE_3D||pt===i.TEXTURE_2D_ARRAY?e.texImage3D(pt,at,ht,mt,lt,b.depth,0,dt,tt,null):e.texImage2D(pt,at,ht,mt,lt,0,dt,tt,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),Ct(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,pt,F.__webglTexture,0,mn(b)):(pt===i.TEXTURE_2D||pt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,pt,F.__webglTexture,at),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Qn(T,b,U){if(i.bindRenderbuffer(i.RENDERBUFFER,T),b.depthBuffer){let $=b.depthTexture,pt=$&&$.isDepthTexture?$.type:null,at=m(b.stencilBuffer,pt),dt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ct(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mn(b),at,b.width,b.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,mn(b),at,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,at,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,T)}else{let $=b.textures;for(let pt=0;pt<$.length;pt++){let at=$[pt],dt=r.convert(at.format,at.colorSpace),tt=r.convert(at.type),ht=A(at.internalFormat,dt,tt,at.normalized,at.colorSpace);Ct(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mn(b),ht,b.width,b.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,mn(b),ht,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ht,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Yn(T,b,U){let $=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let pt=n.get(b.depthTexture);pt.__renderTarget=b;let at=$?b.depthTexture.image[0]:b.depthTexture.image;(!pt.__webglTexture||at.width!==b.width||at.height!==b.height)&&(at.width=b.width,at.height=b.height,b.depthTexture.needsUpdate=!0),$?wt(b.depthTexture,0):At(b.depthTexture,0);let dt=pt.__webglTexture,tt=mn(b),ht=$?i.TEXTURE_CUBE_MAP_POSITIVE_X+U:i.TEXTURE_2D,Pt=b.depthTexture.format===sr?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===Tr)Ct(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Pt,ht,dt,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,Pt,ht,dt,0);else if(b.depthTexture.format===sr)Ct(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Pt,ht,dt,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,Pt,ht,dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ni(T){let b=n.get(T),U=T.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==T.depthTexture){let $=T.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),$){let pt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,$.removeEventListener("dispose",pt)};$.addEventListener("dispose",pt),b.__depthDisposeCallback=pt}b.__boundDepthTexture=$}if(T.depthTexture&&!b.__autoAllocateDepthBuffer)if(U)for(let $=0;$<6;$++)Yn(b.__webglFramebuffer[$],T,$);else T.texture.mipmaps.length>0?Yn(b.__webglFramebuffer[0],T,0):Yn(b.__webglFramebuffer,T,0);else if(U){b.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[$]),b.__webglDepthbuffer[$]===void 0)b.__webglDepthbuffer[$]=i.createRenderbuffer(),Qn(b.__webglDepthbuffer[$],T,!1);else{let pt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=b.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,at)}}else if(T.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Qn(b.__webglDepthbuffer,T,!1);else{let pt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,at)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ii(T,b,U){let $=n.get(T);b!==void 0&&cn($.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),U!==void 0&&ni(T)}function Ft(T){let b=T.texture,U=n.get(T),$=n.get(b);T.addEventListener("dispose",H),O(T);let pt=T.textures,at=T.isWebGLCubeRenderTarget===!0,dt=pt.length>1;if(dt||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=b.version,o.memory.textures++),at){U.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(b.mipmaps.length>0){U.__webglFramebuffer[tt]=[];for(let ht=0;ht<b.mipmaps.length;ht++)U.__webglFramebuffer[tt][ht]=i.createFramebuffer()}else U.__webglFramebuffer[tt]=i.createFramebuffer()}else{if(b.mipmaps.length>0){U.__webglFramebuffer=[];for(let tt=0;tt<b.mipmaps.length;tt++)U.__webglFramebuffer[tt]=i.createFramebuffer()}else U.__webglFramebuffer=i.createFramebuffer();if(dt)for(let tt=0,ht=pt.length;tt<ht;tt++){let Pt=n.get(pt[tt]);Pt.__webglTexture===void 0&&(Pt.__webglTexture=i.createTexture(),o.memory.textures++)}if(T.samples>0&&Ct(T)===!1){U.__webglMultisampledFramebuffer=i.createFramebuffer(),U.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let tt=0;tt<pt.length;tt++){let ht=pt[tt];U.__webglColorRenderbuffer[tt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,U.__webglColorRenderbuffer[tt]);let Pt=r.convert(ht.format,ht.colorSpace),F=r.convert(ht.type),mt=A(ht.internalFormat,Pt,F,ht.normalized,ht.colorSpace,T.isXRRenderTarget===!0),lt=mn(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,lt,mt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.RENDERBUFFER,U.__webglColorRenderbuffer[tt])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(U.__webglDepthRenderbuffer=i.createRenderbuffer(),Qn(U.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(at){e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),Ge(i.TEXTURE_CUBE_MAP,b);for(let tt=0;tt<6;tt++)if(b.mipmaps.length>0)for(let ht=0;ht<b.mipmaps.length;ht++)cn(U.__webglFramebuffer[tt][ht],T,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,ht);else cn(U.__webglFramebuffer[tt],T,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);E(b)?_(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(dt){for(let tt=0,ht=pt.length;tt<ht;tt++){let Pt=pt[tt],F=n.get(Pt),mt=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(mt=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(mt,F.__webglTexture),Ge(mt,Pt),cn(U.__webglFramebuffer,T,Pt,i.COLOR_ATTACHMENT0+tt,mt,0),E(Pt)&&_(mt)}e.unbindTexture()}else{let tt=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(tt=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(tt,$.__webglTexture),Ge(tt,b),b.mipmaps.length>0)for(let ht=0;ht<b.mipmaps.length;ht++)cn(U.__webglFramebuffer[ht],T,b,i.COLOR_ATTACHMENT0,tt,ht);else cn(U.__webglFramebuffer,T,b,i.COLOR_ATTACHMENT0,tt,0);E(b)?_(tt):b.mipmaps.length>0&&i.texParameteri(tt,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}T.depthBuffer&&ni(T)}function X(T){let b=T.textures;for(let U=0,$=b.length;U<$;U++){let pt=b[U];if(E(pt)&&pt.mipmapsAutoUpdate===!0){let at=I(T),dt=n.get(pt).__webglTexture;e.bindTexture(at,dt),_(at),e.unbindTexture()}}}let ti=[];function an(T){if(T.samples>0){if(Ct(T)===!1){let b=T.textures,U=T.width,$=T.height,pt=i.COLOR_BUFFER_BIT,at=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=n.get(T),tt=b.length>1;if(tt)for(let Pt=0;Pt<b.length;Pt++)e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let Pt=0;Pt<b.length;Pt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(pt|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(pt|=i.STENCIL_BUFFER_BIT)),tt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,dt.__webglColorRenderbuffer[Pt]);let F=n.get(b[Pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,F,0)}i.blitFramebuffer(0,0,U,$,0,0,U,$,pt,i.NEAREST),c===!0&&(ti.length=0,ti.push(i.COLOR_ATTACHMENT0+Pt),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&ti.push(at),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ti))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),tt)for(let Pt=0;Pt<b.length;Pt++){e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,dt.__webglColorRenderbuffer[Pt]);let F=n.get(b[Pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,F,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&c){let b=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function mn(T){return Math.min(s.maxSamples,T.samples)}function Ct(T){let b=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function zn(T){let b=o.render.frame;h.get(T)!==b&&(h.set(T,b),T.update())}function Se(T,b){let U=T.colorSpace,$=T.format,pt=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||U!==ho&&U!==Ir&&(vn.getTransfer(U)===Vn?($!==Es||pt!==ts)&&Fe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qe("WebGLTextures: Unsupported texture color space:",U)),b}function ce(T){return typeof HTMLImageElement!="undefined"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame!="undefined"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=te,this.resetTextureUnits=L,this.getTextureUnits=ot,this.setTextureUnits=St,this.setTexture2D=At,this.setTexture2DArray=Jt,this.setTexture3D=me,this.setTextureCube=wt,this.rebindTextures=ii,this.setupRenderTarget=Ft,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=an,this.setupDepthRenderbuffer=ni,this.setupFrameBufferTexture=cn,this.useMultisampledRTT=Ct,this.dispose=it}function Fv(i,t){function e(n,s=Ir){let r,o=vn.getTransfer(s);if(n===ts)return i.UNSIGNED_BYTE;if(n===Qc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===th)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Wu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Xu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Vu)return i.BYTE;if(n===Hu)return i.SHORT;if(n===ma)return i.UNSIGNED_SHORT;if(n===jc)return i.INT;if(n===ir)return i.UNSIGNED_INT;if(n===Bs)return i.FLOAT;if(n===di)return i.HALF_FLOAT;if(n===qu)return i.ALPHA;if(n===Yu)return i.RGB;if(n===Es)return i.RGBA;if(n===Tr)return i.DEPTH_COMPONENT;if(n===sr)return i.DEPTH_STENCIL;if(n===eh)return i.RED;if(n===nh)return i.RED_INTEGER;if(n===jr)return i.RG;if(n===ih)return i.RG_INTEGER;if(n===sh)return i.RGBA_INTEGER;if(n===xl||n===_l||n===vl||n===yl)if(o===Vn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===xl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_l)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===vl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===yl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===xl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_l)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===vl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===yl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===rh||n===oh||n===ah||n===lh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===rh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===oh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ah)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===lh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ch||n===hh||n===uh||n===dh||n===fh||n===Ml||n===ph)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ch||n===hh)return o===Vn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===uh)return o===Vn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===dh)return r.COMPRESSED_R11_EAC;if(n===fh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ml)return r.COMPRESSED_RG11_EAC;if(n===ph)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===mh||n===gh||n===xh||n===_h||n===vh||n===yh||n===Mh||n===Sh||n===bh||n===wh||n===Th||n===Eh||n===Ah||n===Ch)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===mh)return o===Vn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===gh)return o===Vn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xh)return o===Vn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===_h)return o===Vn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===vh)return o===Vn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===yh)return o===Vn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Mh)return o===Vn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Sh)return o===Vn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===bh)return o===Vn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wh)return o===Vn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Th)return o===Vn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Eh)return o===Vn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ah)return o===Vn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ch)return o===Vn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Rh||n===Ph||n===Ih)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Rh)return o===Vn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ph)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ih)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Dh||n===Lh||n===Sl||n===Nh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Dh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Lh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Sl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Nh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Pr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Ov=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Bv=`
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

}`,Md=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ja(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ai({vertexShader:Ov,fragmentShader:Bv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ne(new Gi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Sd=class extends tr{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,p=null,d=null,u=null,x=null,S=typeof XRWebGLBinding!="undefined",g=new Md,f={},y=e.getContextAttributes(),E=null,_=null,I=[],A=[],m=new ee,M=null,O=null,D=new Ji;D.viewport=new mi;let G=new Ji;G.viewport=new mi;let H=[D,G],nt=new qc,B=null,it=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let At=I[Q];return At===void 0&&(At=new Qo,I[Q]=At),At.getTargetRaySpace()},this.getControllerGrip=function(Q){let At=I[Q];return At===void 0&&(At=new Qo,I[Q]=At),At.getGripSpace()},this.getHand=function(Q){let At=I[Q];return At===void 0&&(At=new Qo,I[Q]=At),At.getHandSpace()};function ut(Q){let At=A.indexOf(Q.inputSource);if(At===-1)return;let Jt=I[At];Jt!==void 0&&(Jt.update(Q.inputSource,Q.frame,l||o),Jt.dispatchEvent({type:Q.type,data:Q.inputSource}))}function q(){s.removeEventListener("select",ut),s.removeEventListener("selectstart",ut),s.removeEventListener("selectend",ut),s.removeEventListener("squeeze",ut),s.removeEventListener("squeezestart",ut),s.removeEventListener("squeezeend",ut),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",ct);for(let Q=0;Q<I.length;Q++){let At=A[Q];At!==null&&(A[Q]=null,I[Q].disconnect(At))}B=null,it=null,g.reset();for(let Q in f)delete f[Q];if(t.setRenderTarget(E),u=null,d=null,p=null,s=null,_=null,te.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(m.width,m.height,!1),O!==null){let Q=O.camera;Q.fov=O.fov,Q.zoom=O.zoom,Q.updateProjectionMatrix(),O=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&Fe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,n.isPresenting===!0&&Fe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return p===null&&S&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",ut),s.addEventListener("selectstart",ut),s.addEventListener("selectend",ut),s.addEventListener("squeeze",ut),s.addEventListener("squeezestart",ut),s.addEventListener("squeezeend",ut),s.addEventListener("end",q),s.addEventListener("inputsourceschange",ct),y.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(m),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let Jt=null,me=null,wt=null;y.depth&&(wt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Jt=y.stencil?sr:Tr,me=y.stencil?Pr:ir);let ye={colorFormat:e.RGBA8,depthFormat:wt,scaleFactor:r};p=this.getBinding(),d=p.createProjectionLayer(ye),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new ri(d.textureWidth,d.textureHeight,{format:Es,type:ts,depthTexture:new er(d.textureWidth,d.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,Jt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Jt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,Jt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),_=new ri(u.framebufferWidth,u.framebufferHeight,{format:Es,type:ts,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),te.setContext(s),te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ct(Q){for(let At=0;At<Q.removed.length;At++){let Jt=Q.removed[At],me=A.indexOf(Jt);me>=0&&(A[me]=null,I[me].disconnect(Jt))}for(let At=0;At<Q.added.length;At++){let Jt=Q.added[At],me=A.indexOf(Jt);if(me===-1){for(let ye=0;ye<I.length;ye++)if(ye>=A.length){A.push(Jt),me=ye;break}else if(A[ye]===null){A[ye]=Jt,me=ye;break}if(me===-1)break}let wt=I[me];wt&&wt.connect(Jt)}}function Y(Q,At){At===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(At.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let At=Q.near,Jt=Q.far;g.texture!==null&&(g.depthNear>0&&(At=g.depthNear),g.depthFar>0&&(Jt=g.depthFar)),nt.near=G.near=D.near=At,nt.far=G.far=D.far=Jt,(B!==nt.near||it!==nt.far)&&(s.updateRenderState({depthNear:nt.near,depthFar:nt.far}),B=nt.near,it=nt.far),nt.layers.mask=Q.layers.mask|6,D.layers.mask=nt.layers.mask&-5,G.layers.mask=nt.layers.mask&-3;let me=Q.parent,wt=nt.cameras;Y(nt,me);for(let ye=0;ye<wt.length;ye++)Y(wt[ye],me);nt.projectionMatrix.copy(D.projectionMatrix),nt.projectionMatrixInverse.copy(D.projectionMatrixInverse),O===null&&Q.isPerspectiveCamera&&(O={camera:Q,fov:Q.fov,zoom:Q.zoom}),L(Q,nt,me)};function L(Q,At,Jt){Jt===null?Q.matrix.copy(At.matrixWorld):(Q.matrix.copy(Jt.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(At.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(At.projectionMatrix),Q.projectionMatrixInverse.copy(At.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=$o*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return nt},this.getFoveation=function(){if(!(d===null&&u===null))return c},this.setFoveation=function(Q){c=Q,d!==null&&(d.fixedFoveation=Q),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(nt)},this.getCameraTexture=function(Q){return f[Q]};let ot=null;function St(Q,At){if(h=At.getViewerPose(l||o),x=At,h!==null){let Jt=h.views;u!==null&&(t.setRenderTargetFramebuffer(_,u.framebuffer),t.setRenderTarget(_));let me=!1;Jt.length!==nt.cameras.length&&(nt.cameras.length=0,me=!0);for(let de=0;de<Jt.length;de++){let Ge=Jt[de],$e=null;if(u!==null)$e=u.getViewport(Ge);else{let _e=p.getViewSubImage(d,Ge);$e=_e.viewport,de===0&&(t.setRenderTargetTextures(_,_e.colorTexture,_e.depthStencilTexture),t.setRenderTarget(_))}let tn=H[de];tn===void 0&&(tn=new Ji,tn.layers.enable(de),tn.viewport=new mi,H[de]=tn),tn.matrix.fromArray(Ge.transform.matrix),tn.matrix.decompose(tn.position,tn.quaternion,tn.scale),tn.projectionMatrix.fromArray(Ge.projectionMatrix),tn.projectionMatrixInverse.copy(tn.projectionMatrix).invert(),tn.viewport.set($e.x,$e.y,$e.width,$e.height),de===0&&(nt.matrix.copy(tn.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale)),me===!0&&nt.cameras.push(tn)}let wt=s.enabledFeatures;if(wt&&wt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){p=n.getBinding();let de=p.getDepthInformation(Jt[0]);de&&de.isValid&&de.texture&&g.init(de,s.renderState)}if(wt&&wt.includes("camera-access")&&S){t.state.unbindTexture(),p=n.getBinding();for(let de=0;de<Jt.length;de++){let Ge=Jt[de].camera;if(Ge){let $e=f[Ge];$e||($e=new ja,f[Ge]=$e);let tn=p.getCameraImage(Ge);$e.sourceTexture=tn}}}}for(let Jt=0;Jt<I.length;Jt++){let me=A[Jt],wt=I[Jt];me!==null&&wt!==void 0&&wt.update(me,At,l||o)}ot&&ot(Q,At),At.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:At}),x=null}let te=new bp;te.setAnimationLoop(St),this.setAnimationLoop=function(Q){ot=Q},this.dispose=function(){}}},zv=new Ye,Lp=new Qe;Lp.set(-1,0,0,0,1,0,0,0,1);function kv(i,t){function e(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function n(g,f){f.color.getRGB(g.fogColor.value,sd(i)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function s(g,f,y,E,_){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(g,f):f.isMeshLambertMaterial?(r(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(g,f),p(g,f)):f.isMeshPhongMaterial?(r(g,f),h(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(g,f),d(g,f),f.isMeshPhysicalMaterial&&u(g,f,_)):f.isMeshMatcapMaterial?(r(g,f),x(g,f)):f.isMeshDepthMaterial?r(g,f):f.isMeshDistanceMaterial?(r(g,f),S(g,f)):f.isMeshNormalMaterial?r(g,f):f.isLineBasicMaterial?(o(g,f),f.isLineDashedMaterial&&a(g,f)):f.isPointsMaterial?c(g,f,y,E):f.isSpriteMaterial?l(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,e(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===Xi&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,e(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===Xi&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,e(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,e(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let y=t.get(f),E=y.envMap,_=y.envMapRotation;E&&(g.envMap.value=E,g.envMapRotation.value.setFromMatrix4(zv.makeRotationFromEuler(_)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Lp),g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,g.aoMapTransform))}function o(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform))}function a(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function c(g,f,y,E){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*y,g.scale.value=E*.5,f.map&&(g.map.value=f.map,e(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function l(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function h(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function p(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function d(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function u(g,f,y){g.ior.value=f.ior,f.diffuseRoughness>0&&(g.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=f.diffuseRoughnessMap,e(f.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Xi&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.retroreflectivity>0&&(g.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,f){f.matcap&&(g.matcap.value=f.matcap)}function S(g,f){let y=t.get(f).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Gv(i,t,e,n){let s={},r={};function o(y,E){let _=E.program;n.uniformBlockBinding(y,_,s[y.id])}function a(y,E){let _=s[y.id];_===void 0&&(x(y),_=c(y),s[y.id]=_,y.addEventListener("dispose",g));let I=E.program;n.updateUBOMapping(y,I);let A=t.render.frame;r[y.id]!==A&&(l(y),r[y.id]=A)}function c(y){let E=i.createBuffer(),_=y.__size,I=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,_,I),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function l(y){let E=s[y.id],_=y.uniforms,I=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let A=0,m=_.length;A<m;A++){let M=_[A];if(Array.isArray(M))for(let O=0,D=M.length;O<D;O++)h(M[O],A,O,I);else h(M,A,0,I)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,E,_,I){if(d(y,E,_,I)===!0){let A=y.__offset,m=y.value;if(Array.isArray(m)){let M=0;for(let O=0;O<m.length;O++){let D=m[O],G=S(D,!0);p(D,y.__data,M),M+=G.storage/Float32Array.BYTES_PER_ELEMENT}}else p(m,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,y.__data)}}function p(y,E,_){typeof y=="number"||typeof y=="boolean"?E[_]=y:y.isMatrix3?(E[_]=y.elements[0],E[_+1]=y.elements[1],E[_+2]=y.elements[2],E[_+3]=0,E[_+4]=y.elements[3],E[_+5]=y.elements[4],E[_+6]=y.elements[5],E[_+7]=0,E[_+8]=y.elements[6],E[_+9]=y.elements[7],E[_+10]=y.elements[8],E[_+11]=0):ArrayBuffer.isView(y)?E.set(y.subarray(0,E.length-_),_):y.toArray(E,_)}function d(y,E,_,I){let A=y.value,m=E+"_"+_;if(Array.isArray(A)){I[m]===void 0&&(I[m]=[]);let M=I[m],O=!1;for(let D=0;D<A.length;D++)u(A[D],M,D)===!0&&(O=!0);return O}return u(A,I,m)}function u(y,E,_){if(E[_]===void 0)return typeof y=="number"||typeof y=="boolean"?E[_]=y:ArrayBuffer.isView(y)?E[_]=y.slice():E[_]=y.clone(),!0;{let I=E[_];if(typeof y=="number"||typeof y=="boolean"){if(I!==y)return E[_]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(I.equals(y)===!1)return I.copy(y),!0}}return!1}function x(y){let E=y.uniforms,_=0,I=16;for(let m=0,M=E.length;m<M;m++){let O=Array.isArray(E[m])?E[m]:[E[m]];for(let D=0,G=O.length;D<G;D++){let H=O[D],nt=Array.isArray(H.value)?H.value:[H.value],B=Array.isArray(E[m])||Array.isArray(H.value),it=_;for(let q=0,ct=nt.length;q<ct;q++){let Y=nt[q],L=S(Y,B),ot=_%I,St=ot%L.boundary,te=ot+St;_+=St,te!==0&&I-te<L.storage&&(_+=I-te),q===0&&(it=_),_+=L.storage}let ut=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new ut((_-it)/Float32Array.BYTES_PER_ELEMENT),H.__offset=it}}let A=_%I;return A>0&&(_+=I-A),y.__size=_,y.__cache={},this}function S(y,E){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=16,_.storage=48):y.isMatrix4?(_.boundary=16,_.storage=64):y.isTexture?Fe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(_.boundary=16,_.storage=y.byteLength):Fe("WebGLRenderer: Unsupported uniform value type.",y),E===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function g(y){let E=y.target;E.removeEventListener("dispose",g),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function f(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:f}}var Vv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),dr=null;function Hv(){return dr===null&&(dr=new Er(Vv,16,16,jr,di),dr.name="DFG_LUT",dr.minFilter=as,dr.magFilter=as,dr.wrapS=cr,dr.wrapT=cr,dr.generateMipmaps=!1,dr.needsUpdate=!0),dr}var Bh=class{constructor(t={}){let{canvas:e=Zf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:d=!1,outputBufferType:u=ts}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=o;let S=u,g=new Set([sh,ih,nh]),f=new Set([ts,ir,ma,Pr,Qc,th]),y=new Uint32Array(4),E=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},I=null,A=null,m=[],M=[],O=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ur,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,G=!1,H=null,nt=null,B=null,it=null;this._outputColorSpace=rs;let ut=0,q=0,ct=null,Y=-1,L=null,ot=new mi,St=new mi,te=null,Q=new Ut(0),At=0,Jt=e.width,me=e.height,wt=1,ye=null,Ue=null,de=new mi(0,0,Jt,me),Ge=new mi(0,0,Jt,me),$e=!1,tn=new Hr,_e=new Rc,Pn=!1,Fn=!1,cn=new Ye,Qn=new R,Yn=new mi,ni={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ii=!1;function Ft(){return ct===null?wt:1}let X=n;function ti(v,z){return e.getContext(v,z)}let an,mn,Ct,zn,Se,ce,T,b,U,$,pt,at,dt,tt,ht,Pt,F,mt,lt,Yt,Lt,Bt,se;try{let v={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Ae,!1),e.addEventListener("webglcontextrestored",en,!1),e.addEventListener("webglcontextcreationerror",Gt,!1),X===null){let z="webgl2";if(X=ti(z,v),X===null)throw ti(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ie()}catch(v){throw e.removeEventListener("webglcontextlost",Ae,!1),e.removeEventListener("webglcontextrestored",en,!1),e.removeEventListener("webglcontextcreationerror",Gt,!1),qe("WebGLRenderer: "+v.message),v}function Ie(){an=new t_(X),an.init(),Lt=new Fv(X,an),mn=new Hx(X,an,t,Lt),Ct=new Nv(X,an),mn.reversedDepthBuffer&&d&&Ct.buffers.depth.setReversed(!0),nt=X.createFramebuffer(),B=X.createFramebuffer(),it=X.createFramebuffer(),zn=new i_(X),Se=new yv,ce=new Uv(X,an,Ct,Se,mn,Lt,zn),T=new Qx(D),b=new r0(X),Bt=new Gx(X,b),U=new e_(X,b,zn,Bt),$=new r_(X,U,b,Bt,zn),mt=new s_(X,mn,ce),ht=new Wx(Se),pt=new vv(D,T,an,mn,Bt,ht),at=new kv(D,Se),dt=new Sv,tt=new Cv(an),F=new kx(D,T,Ct,$,x,c),Pt=new Lv(D,$,mn),se=new Gv(X,zn,mn,Ct),lt=new Vx(X,an,zn),Yt=new n_(X,an,zn),zn.programs=pt.programs,D.capabilities=mn,D.extensions=an,D.properties=Se,D.renderLists=dt,D.shadowMap=Pt,D.state=Ct,D.info=zn}S!==ts&&(O=new a_(S,e.width,e.height,a,s,r));let yt=new Sd(D,X);this.xr=yt,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let v=an.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=an.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return wt},this.setPixelRatio=function(v){v!==void 0&&(wt=v,this.setSize(Jt,me,!1))},this.getSize=function(v){return v.set(Jt,me)},this.setSize=function(v,z,st=!0){if(yt.isPresenting){Fe("WebGLRenderer: Can't change size while VR device is presenting.");return}Jt=v,me=z,e.width=Math.floor(v*wt),e.height=Math.floor(z*wt),st===!0&&(e.style.width=v+"px",e.style.height=z+"px"),O!==null&&O.setSize(e.width,e.height),this.setViewport(0,0,v,z)},this.getDrawingBufferSize=function(v){return v.set(Jt*wt,me*wt).floor()},this.setDrawingBufferSize=function(v,z,st){Jt=v,me=z,wt=st,e.width=Math.floor(v*st),e.height=Math.floor(z*st),this.setViewport(0,0,v,z)},this.setEffects=function(v){if(S===ts){qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let z=0;z<v.length;z++)if(v[z].isOutputPass===!0){Fe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(ot)},this.getViewport=function(v){return v.copy(de)},this.setViewport=function(v,z,st,K){v.isVector4?de.set(v.x,v.y,v.z,v.w):de.set(v,z,st,K),Ct.viewport(ot.copy(de).multiplyScalar(Ft()).round())},this.getScissor=function(v){return v.copy(Ge)},this.setScissor=function(v,z,st,K){v.isVector4?Ge.set(v.x,v.y,v.z,v.w):Ge.set(v,z,st,K),Ct.scissor(St.copy(Ge).multiplyScalar(Ft()).round())},this.getScissorTest=function(){return $e},this.setScissorTest=function(v){Ct.setScissorTest($e=v)},this.setOpaqueSort=function(v){ye=v},this.setTransparentSort=function(v){Ue=v},this.getClearColor=function(v){return v.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(v=!0,z=!0,st=!0){let K=0;if(v){let et=!1;if(ct!==null){let Ot=ct.texture.format;et=g.has(Ot)}if(et){let Ot=ct.texture.type,ne=f.has(Ot),bt=F.getClearColor(),Qt=F.getClearAlpha(),we=bt.r,He=bt.g,un=bt.b;ne?(y[0]=we,y[1]=He,y[2]=un,y[3]=Qt,X.clearBufferuiv(X.COLOR,0,y)):(E[0]=we,E[1]=He,E[2]=un,E[3]=Qt,X.clearBufferiv(X.COLOR,0,E))}else K|=X.COLOR_BUFFER_BIT}z&&(K|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),st&&(K|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&X.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),H=v},this.dispose=function(){e.removeEventListener("webglcontextlost",Ae,!1),e.removeEventListener("webglcontextrestored",en,!1),e.removeEventListener("webglcontextcreationerror",Gt,!1),F.dispose(),dt.dispose(),tt.dispose(),ce.dispose(),Se.dispose(),T.dispose(),$.dispose(),U.dispose(),Bt.dispose(),se.dispose(),pt.dispose(),yt.dispose(),yt.removeEventListener("sessionstart",ar),yt.removeEventListener("sessionend",Bi),vi.stop()};function Ae(v){v.preventDefault(),Va("WebGLRenderer: Context Lost."),G=!0}function en(){Va("WebGLRenderer: Context Restored."),G=!1;let v=zn.autoReset,z=Pt.enabled,st=Pt.autoUpdate,K=Pt.needsUpdate,et=Pt.type;Ie(),zn.autoReset=v,Pt.enabled=z,Pt.autoUpdate=st,Pt.needsUpdate=K,Pt.type=et}function Gt(v){qe("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function ln(v){let z=v.target;z.removeEventListener("dispose",ln),Tn(z)}function Tn(v){gn(v),Se.remove(v)}function gn(v){let z=Se.get(v).programs;z!==void 0&&(z.forEach(function(st){pt.releaseProgram(st)}),v.isShaderMaterial&&pt.releaseShaderCache(v))}this.renderBufferDirect=function(v,z,st,K,et,Ot){z===null&&(z=ni);let ne=et.isMesh&&et.matrixWorld.determinantAffine()<0,bt=Nr(v,z,st,K,et);Ct.setMaterial(K,ne);let Qt=st.index,we=1;if(K.wireframe===!0){if(Qt=U.getWireframeAttribute(st),Qt===void 0)return;we=2}let He=st.drawRange,un=st.attributes.position,oe=He.start*we,Ze=(He.start+He.count)*we;Ot!==null&&(oe=Math.max(oe,Ot.start*we),Ze=Math.min(Ze,(Ot.start+Ot.count)*we)),Qt!==null?(oe=Math.max(oe,0),Ze=Math.min(Ze,Qt.count)):un!=null&&(oe=Math.max(oe,0),Ze=Math.min(Ze,un.count));let ei=Ze-oe;if(ei<0||ei===1/0)return;Bt.setup(et,K,bt,st,Qt);let En,In=lt;if(Qt!==null&&(En=b.get(Qt),In=Yt,In.setIndex(En)),et.isMesh)K.wireframe===!0?(Ct.setLineWidth(K.wireframeLinewidth*Ft()),In.setMode(X.LINES)):In.setMode(X.TRIANGLES);else if(et.isLine){let si=K.linewidth;si===void 0&&(si=1),Ct.setLineWidth(si*Ft()),et.isLineSegments?In.setMode(X.LINES):et.isLineLoop?In.setMode(X.LINE_LOOP):In.setMode(X.LINE_STRIP)}else et.isPoints?In.setMode(X.POINTS):et.isSprite&&In.setMode(X.TRIANGLES);if(et.isBatchedMesh)if(an.get("WEBGL_multi_draw"))In.renderMultiDraw(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount);else{let si=et._multiDrawStarts,he=et._multiDrawCounts,Ci=et._multiDrawCount,je=Qt?b.get(Qt).bytesPerElement:1,fe=Se.get(K).currentProgram.getUniforms();for(let ge=0;ge<Ci;ge++)fe.setValue(X,"_gl_DrawID",ge),In.render(si[ge]/je,he[ge])}else if(et.isInstancedMesh)In.renderInstances(oe,ei,et.count);else if(st.isInstancedBufferGeometry){let si=st._maxInstanceCount!==void 0?st._maxInstanceCount:1/0,he=Math.min(st.instanceCount,si);In.renderInstances(oe,ei,he)}else In.render(oe,ei)};function zs(v,z,st,K){H!==null&&v.isNodeMaterial&&H.setObject(K,v),Pn===!0&&ht.setState(v,st,!1),v.transparent===!0&&v.side===Vi&&v.forceSinglePass===!1?(v.side=Xi,v.needsUpdate=!0,hn(v,z,K),v.side=Jr,v.needsUpdate=!0,hn(v,z,K),v.side=Vi):hn(v,z,K)}this.compile=function(v,z,st=null){st===null&&(st=v),H!==null&&H.renderStart(v,z,st),A=tt.get(st),A.init(z),M.push(A),st.traverseVisible(function(et){et.isLight&&et.layers.test(z.layers)&&(A.pushLight(et),et.castShadow&&A.pushShadow(et))}),v!==st&&v.traverseVisible(function(et){et.isLight&&et.layers.test(z.layers)&&(A.pushLight(et),et.castShadow&&A.pushShadow(et))}),A.setupLights(),H!==null&&H.updateLights(A.state.lightsArray),Fn=this.localClippingEnabled,Pn=ht.init(this.clippingPlanes,Fn),Pn===!0&&ht.setGlobalState(this.clippingPlanes,z),H!==null&&Pt.render(A.state.shadowsArray,st,z);let K=new Set;return v.traverse(function(et){if(!(et.isMesh||et.isPoints||et.isLine||et.isSprite))return;let Ot=et.material;if(Ot)if(Array.isArray(Ot))for(let ne=0;ne<Ot.length;ne++){let bt=Ot[ne];zs(bt,st,z,et),K.add(bt)}else zs(Ot,st,z,et),K.add(Ot)}),A=M.pop(),H!==null&&H.renderEnd(),K},this.compileAsync=function(v,z,st=null){let K=this.compile(v,z,st);return new Promise(et=>{function Ot(){if(K.forEach(function(ne){let Qt=Se.get(ne).currentProgram;(Qt===void 0||Qt.isReady())&&K.delete(ne)}),K.size===0){et(v);return}setTimeout(Ot,10)}an.get("KHR_parallel_shader_compile")!==null?Ot():setTimeout(Ot,10)})};let _s=null;function or(v){_s&&_s(v)}function ar(){vi.stop()}function Bi(){vi.start()}let vi=new bp;vi.setAnimationLoop(or),typeof self!="undefined"&&vi.setContext(self),this.setAnimationLoop=function(v){_s=v,yt.setAnimationLoop(v),v===null?vi.stop():vi.start()},yt.addEventListener("sessionstart",ar),yt.addEventListener("sessionend",Bi),this.render=function(v,z){if(z!==void 0&&z.isCamera!==!0){qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;H!==null&&H.renderStart(v,z);let st=yt.enabled===!0&&yt.isPresenting===!0,K=O!==null&&(ct===null||st)&&O.begin(D,ct);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),yt.enabled===!0&&yt.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(yt.cameraAutoUpdate===!0&&yt.updateCamera(z),z=yt.getCamera()),v.isScene===!0&&v.onBeforeRender(D,v,z,ct),A=tt.get(v,M.length),A.init(z),A.state.textureUnits=ce.getTextureUnits(),M.push(A),cn.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?_e.setFromArrayCamera(z):tn.setFromProjectionMatrix(cn,Ns,z.reversedDepth),Fn=this.localClippingEnabled,Pn=ht.init(this.clippingPlanes,Fn),I=dt.get(v,m.length),I.init(),m.push(I),this.info.render.frame++,yt.enabled===!0&&yt.isPresenting===!0){let ne=D.xr.getDepthSensingMesh();ne!==null&&Cs(ne,z,-1/0,D.sortObjects)}Cs(v,z,0,D.sortObjects),I.finish(),H!==null&&H.updateLights(A.state.lightsArray),D.sortObjects===!0&&I.sort(ye,Ue),ii=yt.enabled===!1||yt.isPresenting===!1||yt.hasDepthSensing()===!1,ii&&F.addToRenderList(I,v),this.info.autoReset===!0&&this.info.reset(),Pn===!0&&ht.beginShadows();let et=A.state.shadowsArray;if(Pt.render(et,v,z),Pn===!0&&ht.endShadows(),(K&&O.hasRenderPass())===!1){let ne=I.opaque,bt=I.transmissive;if(A.setupLights(),z.isArrayCamera){let Qt=z.cameras;if(bt.length>0)for(let we=0,He=Qt.length;we<He;we++){let un=Qt[we];Rs(ne,bt,v,un)}ii&&F.render(v);for(let we=0,He=Qt.length;we<He;we++){let un=Qt[we];vs(I,v,un,un.viewport)}}else bt.length>0&&Rs(ne,bt,v,z),ii&&F.render(v),vs(I,v,z)}ct!==null&&q===0&&(ce.updateMultisampleRenderTarget(ct),ce.updateRenderTargetMipmap(ct)),K&&O.end(D),v.isScene===!0&&v.onAfterRender(D,v,z),Bt.resetDefaultState(),Y=-1,L=null,M.pop(),M.length>0?(A=M[M.length-1],ce.setTextureUnits(A.state.textureUnits),Pn===!0&&ht.setGlobalState(D.clippingPlanes,A.state.camera)):A=null,m.pop(),m.length>0?I=m[m.length-1]:I=null,H!==null&&H.renderEnd()};function Cs(v,z,st,K){if(v.visible===!1)return;if(v.layers.test(z.layers)){if(v.isGroup)st=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(z);else if(v.isLight)A.pushLight(v),v.castShadow&&A.pushShadow(v);else if(v.isSprite){let ne=z.isArrayCamera?_e:tn;if(!v.frustumCulled||v.intersectsFrustum(ne)){K&&Yn.setFromMatrixPosition(v.matrixWorld).applyMatrix4(cn);let bt=$.update(v),Qt=v.material;Qt.visible&&I.push(v,bt,Qt,st,Yn.z,null,z)}}else if(v.isMesh||v.isLine||v.isPoints){let ne=z.isArrayCamera?_e:tn;if(!v.frustumCulled||v.intersectsFrustum(ne)){let bt=$.update(v),Qt=v.material;if(K&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Yn.copy(v.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),Yn.copy(bt.boundingSphere.center)),Yn.applyMatrix4(v.matrixWorld).applyMatrix4(cn)),Array.isArray(Qt)){let we=bt.groups;for(let He=0,un=we.length;He<un;He++){let oe=we[He],Ze=Qt[oe.materialIndex];Ze&&Ze.visible&&I.push(v,bt,Ze,st,Yn.z,oe,z)}}else Qt.visible&&I.push(v,bt,Qt,st,Yn.z,null,z)}}}let Ot=v.children;for(let ne=0,bt=Ot.length;ne<bt;ne++)Cs(Ot[ne],z,st,K)}function vs(v,z,st,K){let{opaque:et,transmissive:Ot,transparent:ne}=v;A.setupLightsView(st),Pn===!0&&ht.setGlobalState(D.clippingPlanes,st),K&&Ct.viewport(ot.copy(K)),et.length>0&&ys(et,z,st),Ot.length>0&&ys(Ot,z,st),ne.length>0&&ys(ne,z,st),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function Rs(v,z,st,K){if((st.isScene===!0?st.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[K.id]===void 0){let oe=an.has("EXT_color_buffer_half_float")||an.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[K.id]=new ri(1,1,{generateMipmaps:!0,type:oe?di:ts,minFilter:nr,samples:Math.max(4,mn.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:vn.workingColorSpace})}let Ot=A.state.transmissionRenderTarget[K.id],ne=K.viewport||ot;Ot.setSize(ne.z*D.transmissionResolutionScale,ne.w*D.transmissionResolutionScale);let bt=D.getRenderTarget(),Qt=D.getActiveCubeFace(),we=D.getActiveMipmapLevel();D.setRenderTarget(Ot),D.getClearColor(Q),At=D.getClearAlpha(),At<1&&D.setClearColor(16777215,.5),D.clear(),ii&&F.render(st);let He=D.toneMapping;D.toneMapping=ur;let un=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),A.setupLightsView(K),Pn===!0&&ht.setGlobalState(D.clippingPlanes,K),ys(v,st,K),ce.updateMultisampleRenderTarget(Ot),ce.updateRenderTargetMipmap(Ot),an.has("WEBGL_multisampled_render_to_texture")===!1){let oe=!1;for(let Ze=0,ei=z.length;Ze<ei;Ze++){let En=z[Ze],{object:In,geometry:si,material:he,group:Ci}=En;if(he.side===Vi&&In.layers.test(K.layers)){let je=he.side;he.side=Xi,he.needsUpdate=!0,Ps(In,st,K,si,he,Ci),he.side=je,he.needsUpdate=!0,oe=!0}}oe===!0&&(ce.updateMultisampleRenderTarget(Ot),ce.updateRenderTargetMipmap(Ot))}D.setRenderTarget(bt,Qt,we),D.setClearColor(Q,At),un!==void 0&&(K.viewport=un),D.toneMapping=He}function ys(v,z,st){let K=z.isScene===!0?z.overrideMaterial:null;for(let et=0,Ot=v.length;et<Ot;et++){let ne=v[et],{object:bt,geometry:Qt,group:we}=ne,He=ne.material;He.allowOverride===!0&&K!==null&&(He=K),bt.layers.test(st.layers)&&Ps(bt,z,st,Qt,He,we)}}function Ps(v,z,st,K,et,Ot){H!==null&&et.isNodeMaterial&&H.setObject(v,et),v.onBeforeRender(D,z,st,K,et,Ot),v.modelViewMatrix.multiplyMatrices(st.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),et.onBeforeRender(D,z,st,K,v,Ot),et.transparent===!0&&et.side===Vi&&et.forceSinglePass===!1?(et.side=Xi,et.needsUpdate=!0,D.renderBufferDirect(st,z,K,et,v,Ot),et.side=Jr,et.needsUpdate=!0,D.renderBufferDirect(st,z,K,et,v,Ot),et.side=Vi):D.renderBufferDirect(st,z,K,et,v,Ot),v.onAfterRender(D,z,st,K,et,Ot)}function ds(v){let z=0;for(let st of v)st.texture!==null&&z++;return z}function hn(v,z,st){z.isScene!==!0&&(z=ni);let K=Se.get(v),et=A.state.lights,Ot=A.state.shadowsArray,ne=et.state.version,bt=pt.getParameters(v,et.state,Ot,z,st,A.state.lightProbeGridArray),Qt=pt.getProgramCacheKey(bt),we=K.programs;K.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?z.environment:null,K.fog=z.fog;let He=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;K.envMap=T.get(v.envMap||K.environment,He),K.envMapRotation=K.environment!==null&&v.envMap===null?z.environmentRotation:v.envMapRotation,we===void 0&&(v.addEventListener("dispose",ln),we=new Map,K.programs=we,K.programVariants=new Map);let un=we.get(Qt);if(un!==void 0){if(K.currentProgram===un&&K.lightsStateVersion===ne)return Kn(v,bt),un}else bt.uniforms=pt.getUniforms(v),H!==null&&v.isNodeMaterial&&H.build(v,st,bt),v.onBeforeCompile(bt,D),un=pt.acquireProgram(bt,Qt),we.set(Qt,un),K.uniforms=bt.uniforms;let oe=K.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(oe.clippingPlanes=ht.uniform),Kn(v,bt),K.needsLights=ks(v),K.lightsStateVersion=ne,K.needsLights&&(oe.ambientLightColor.value=et.state.ambient,oe.lightProbe.value=et.state.probe,oe.sunLights.value=et.state.sun,oe.sunLightShadows.value=et.state.sunShadow,oe.directionalLights.value=et.state.directional,oe.directionalLightShadows.value=et.state.directionalShadow,oe.spotLights.value=et.state.spot,oe.spotLightShadows.value=et.state.spotShadow,oe.rectAreaLights.value=et.state.rectArea,oe.ltc_1.value=et.state.rectAreaLTC1,oe.ltc_2.value=et.state.rectAreaLTC2,oe.pointLights.value=et.state.point,oe.pointLightShadows.value=et.state.pointShadow,oe.hemisphereLights.value=et.state.hemi,oe.sunShadowMatrix.value=et.state.sunShadowMatrix,oe.sunShadowCascade.value=et.state.sunShadowCascade,oe.directionalShadowMatrix.value=et.state.directionalShadowMatrix,oe.spotLightMatrix.value=et.state.spotLightMatrix,oe.spotLightMap.value=et.state.spotLightMap,oe.pointShadowMatrix.value=et.state.pointShadowMatrix),K.numLightProbeGrids=ds(A.state.lightProbeGridArray),K.currentProgram=un,K.uniformsList=null,un}function kn(v,z,st,K,et){let Ot=Se.get(v),ne=Ot.currentProgram.id+","+K+","+et,bt=Ot.programVariants.get(ne);return bt===void 0?(bt=hn(v,z,st),Ot.programVariants.set(ne,bt)):(Ot.currentProgram=bt,Ot.uniformsList=null,Ot.outputColorSpace=K,Ot.toneMapping=et),bt}function Ms(v){if(v.uniformsList===null){let z=v.currentProgram.getUniforms();v.uniformsList=ga.seqWithValue(z.seq,v.uniforms)}return v.uniformsList}function Kn(v,z){let st=Se.get(v);st.outputColorSpace=z.outputColorSpace,st.batching=z.batching,st.batchingColor=z.batchingColor,st.instancing=z.instancing,st.instancingColor=z.instancingColor,st.instancingMorph=z.instancingMorph,st.skinning=z.skinning,st.morphTargets=z.morphTargets,st.morphNormals=z.morphNormals,st.morphColors=z.morphColors,st.morphTargetsCount=z.morphTargetsCount,st.numClippingPlanes=z.numClippingPlanes,st.numIntersection=z.numClipIntersection,st.vertexAlphas=z.vertexAlphas,st.vertexTangents=z.vertexTangents,st.toneMapping=z.toneMapping}function Nr(v,z,st,K,et){z.isScene!==!0&&(z=ni),ce.resetTextureUnits();let Ot=z.fog,ne=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?z.environment:null,bt=ct===null?D.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:vn.workingColorSpace,Qt=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,we=T.get(K.envMap||ne,Qt),He=K.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,un=!!st.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),oe=!!st.morphAttributes.position,Ze=!!st.morphAttributes.normal,ei=!!st.morphAttributes.color,En=ur;K.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(En=D.toneMapping);let In=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,si=In!==void 0?In.length:0,he=Se.get(K),Ci=A.state.lights;if(Pn===!0&&(Fn===!0||v!==L)){let jn=v===L&&K.id===Y;ht.setState(K,v,jn)}let je=!1,fe=!1;K.version===he.__version?he.needsLights&&he.lightsStateVersion!==Ci.state.version||et.isBatchedMesh&&he.batching===!1||!et.isBatchedMesh&&he.batching===!0||et.isBatchedMesh&&he.batchingColor===!0&&et._colorsTexture===null||et.isBatchedMesh&&he.batchingColor===!1&&et._colorsTexture!==null||et.isInstancedMesh&&he.instancing===!1||!et.isInstancedMesh&&he.instancing===!0||et.isSkinnedMesh&&he.skinning===!1||!et.isSkinnedMesh&&he.skinning===!0||et.isInstancedMesh&&he.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&he.instancingColor===!1&&et.instanceColor!==null||et.isInstancedMesh&&he.instancingMorph===!0&&et.morphTexture===null||et.isInstancedMesh&&he.instancingMorph===!1&&et.morphTexture!==null||he.envMap!==we||K.fog===!0&&he.fog!==Ot||he.numClippingPlanes!==void 0&&(he.numClippingPlanes!==ht.numPlanes||he.numIntersection!==ht.numIntersection)||he.vertexAlphas!==He||he.vertexTangents!==un||he.morphTargets!==oe||he.morphNormals!==Ze||he.morphColors!==ei||he.morphTargetsCount!==si||he.numLightProbeGrids!==ds(A.state.lightProbeGridArray)?je=!0:(he.outputColorSpace!==bt||he.toneMapping!==En)&&(fe=!0):(je=!0,he.__version=K.version);let ge=he.currentProgram;(je===!0||fe===!0)&&(ge=fe===!0?kn(K,z,et,bt,En):hn(K,z,et),H&&K.isNodeMaterial&&H.onUpdateProgram(K,ge,he));let bn=!1,An=!1,$n=!1,Me=ge.getUniforms(),xi=he.uniforms;if(Ct.useProgram(ge.program)&&(bn=!0,An=!0,$n=!0),K.id!==Y&&(Y=K.id,An=!0),bn||L!==v){Ct.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),Me.setValue(X,"projectionMatrix",v.projectionMatrix),Me.setValue(X,"viewMatrix",v.matrixWorldInverse);let Si=Me.map.cameraPosition;Si!==void 0&&Si.setValue(X,Qn.setFromMatrixPosition(v.matrixWorld)),mn.logarithmicDepthBuffer&&Me.setValue(X,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Me.setValue(X,"isOrthographic",v.isOrthographicCamera===!0),L!==v&&(L=v,An=!0,$n=!0)}if(he.needsLights&&(Ci.state.sunShadowMap.length>0&&Me.setValue(X,"sunShadowMap",Ci.state.sunShadowMap,ce),Ci.state.directionalShadowMap.length>0&&Me.setValue(X,"directionalShadowMap",Ci.state.directionalShadowMap,ce),Ci.state.spotShadowMap.length>0&&Me.setValue(X,"spotShadowMap",Ci.state.spotShadowMap,ce),Ci.state.pointShadowMap.length>0&&Me.setValue(X,"pointShadowMap",Ci.state.pointShadowMap,ce)),et.isSkinnedMesh){Me.setOptional(X,et,"bindMatrix"),Me.setOptional(X,et,"bindMatrixInverse");let jn=et.skeleton;jn&&(jn.boneTexture===null&&jn.computeBoneTexture(),Me.setValue(X,"boneTexture",jn.boneTexture,ce))}et.isBatchedMesh&&(Me.setOptional(X,et,"batchingTexture"),Me.setValue(X,"batchingTexture",et._matricesTexture,ce),Me.setOptional(X,et,"batchingIdTexture"),Me.setValue(X,"batchingIdTexture",et._indirectTexture,ce),Me.setOptional(X,et,"batchingColorTexture"),et._colorsTexture!==null&&Me.setValue(X,"batchingColorTexture",et._colorsTexture,ce));let Wi=st.morphAttributes;if((Wi.position!==void 0||Wi.normal!==void 0||Wi.color!==void 0)&&mt.update(et,st,ge),(An||he.receiveShadow!==et.receiveShadow)&&(he.receiveShadow=et.receiveShadow,Me.setValue(X,"receiveShadow",et.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&z.environment!==null&&(xi.envMapIntensity.value=z.environmentIntensity),xi.dfgLUT!==void 0&&(xi.dfgLUT.value=Hv()),An){if(Me.setValue(X,"toneMappingExposure",D.toneMappingExposure),he.needsLights&&nn(xi,$n),Ot&&K.fog===!0&&at.refreshFogUniforms(xi,Ot),at.refreshMaterialUniforms(xi,K,wt,me,A.state.transmissionRenderTarget[v.id]),he.needsLights&&he.numLightProbeGrids>0){let jn=_,Si=0;for(let Is of A.state.lightProbeGridArray)Is.texture!==null&&(jn.textures[Si]=Is.texture,jn.min[Si]=Is.boundingBox.min,jn.max[Si]=Is.boundingBox.max,jn.resolution[Si]=Is.resolution,Si++);for(let Is in jn)jn[Is].length=Si;xi.probesSH.value=jn.textures,xi.probesMin.value=jn.min,xi.probesMax.value=jn.max,xi.probesResolution.value=jn.resolution}ga.upload(X,Ms(he),xi,ce)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(ga.upload(X,Ms(he),xi,ce),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Me.setValue(X,"center",et.center),Me.setValue(X,"modelViewMatrix",et.modelViewMatrix),Me.setValue(X,"normalMatrix",et.normalMatrix),Me.setValue(X,"modelMatrix",et.matrixWorld),K.uniformsGroups!==void 0){let jn=K.uniformsGroups;for(let Si=0,Is=jn.length;Si<Is;Si++){let xr=jn[Si];se.update(xr,ge),se.bind(xr,ge)}}return ge}function nn(v,z){v.ambientLightColor.needsUpdate=z,v.lightProbe.needsUpdate=z,v.sunLights.needsUpdate=z,v.sunLightShadows.needsUpdate=z,v.directionalLights.needsUpdate=z,v.directionalLightShadows.needsUpdate=z,v.pointLights.needsUpdate=z,v.pointLightShadows.needsUpdate=z,v.spotLights.needsUpdate=z,v.spotLightShadows.needsUpdate=z,v.rectAreaLights.needsUpdate=z,v.hemisphereLights.needsUpdate=z}function ks(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return ut},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return ct},this.setRenderTargetTextures=function(v,z,st){let K=Se.get(v);K.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),Se.get(v.texture).__webglTexture=z,Se.get(v.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:st,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,z){let st=Se.get(v);st.__webglFramebuffer=z,st.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(v,z=0,st=0){ct=v,ut=z,q=st;let K=null,et=!1,Ot=!1;if(v){let bt=Se.get(v);if(bt.__useDefaultFramebuffer!==void 0){Ct.bindFramebuffer(X.FRAMEBUFFER,bt.__webglFramebuffer),ot.copy(v.viewport),St.copy(v.scissor),te=v.scissorTest,Ct.viewport(ot),Ct.scissor(St),Ct.setScissorTest(te),Y=-1;return}else if(bt.__webglFramebuffer===void 0)ce.setupRenderTarget(v);else if(bt.__hasExternalTextures)ce.rebindTextures(v,Se.get(v.texture).__webglTexture,Se.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let He=v.depthTexture;if(bt.__boundDepthTexture!==He){if(He!==null&&Se.has(He)&&(v.width!==He.image.width||v.height!==He.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ce.setupDepthRenderbuffer(v)}}let Qt=v.texture;(Qt.isData3DTexture||Qt.isDataArrayTexture||Qt.isCompressedArrayTexture)&&(Ot=!0);let we=Se.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(we[z])?K=we[z][st]:K=we[z],et=!0):v.samples>0&&ce.useMultisampledRTT(v)===!1?K=Se.get(v).__webglMultisampledFramebuffer:Array.isArray(we)?K=we[st]:K=we,ot.copy(v.viewport),St.copy(v.scissor),te=v.scissorTest}else ot.copy(de).multiplyScalar(wt).floor(),St.copy(Ge).multiplyScalar(wt).floor(),te=$e;if(st!==0&&(K=nt),Ct.bindFramebuffer(X.FRAMEBUFFER,K)&&Ct.drawBuffers(v,K),Ct.viewport(ot),Ct.scissor(St),Ct.setScissorTest(te),et){let bt=Se.get(v.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+z,bt.__webglTexture,st)}else if(Ot){let bt=z;for(let Qt=0;Qt<v.textures.length;Qt++){let we=Se.get(v.textures[Qt]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+Qt,we.__webglTexture,st,bt)}}else if(v!==null&&st!==0){let bt=Se.get(v.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,bt.__webglTexture,st)}Y=-1};function Z(v){let z=Se.get(v);return(z.__readFormat!==v.format||z.__readType!==v.type)&&(z.__readFormat=v.format,z.__readType=v.type,z.__formatReadable=mn.textureFormatReadable(v.format),z.__typeReadable=mn.textureTypeReadable(v.type)),z}this.readRenderTargetPixels=function(v,z,st,K,et,Ot,ne,bt=0){if(!(v&&v.isWebGLRenderTarget)){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Qt=Se.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&ne!==void 0&&(Qt=Qt[ne],Array.isArray(Qt)&&(Qt=Qt[0])),Qt){Ct.bindFramebuffer(X.FRAMEBUFFER,Qt);try{let we=v.textures[bt],He=we.format,un=we.type;v.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+bt);let oe=Z(we);if(oe.__formatReadable===!1){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(oe.__typeReadable===!1){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=v.width-K&&st>=0&&st<=v.height-et&&X.readPixels(z,st,K,et,Lt.convert(He),Lt.convert(un),Ot)}finally{let we=ct!==null?Se.get(ct).__webglFramebuffer:null;Ct.bindFramebuffer(X.FRAMEBUFFER,we)}}},this.readRenderTargetPixelsAsync=async function(v,z,st,K,et,Ot,ne,bt=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Qt=Se.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&ne!==void 0&&(Qt=Qt[ne],Array.isArray(Qt)&&(Qt=Qt[0])),Qt)if(z>=0&&z<=v.width-K&&st>=0&&st<=v.height-et){Ct.bindFramebuffer(X.FRAMEBUFFER,Qt);let we=v.textures[bt],He=we.format,un=we.type;v.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+bt);let oe=Z(we);if(oe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(oe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ze=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,Ze),X.bufferData(X.PIXEL_PACK_BUFFER,Ot.byteLength,X.STREAM_READ),X.readPixels(z,st,K,et,Lt.convert(He),Lt.convert(un),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null);let ei=ct!==null?Se.get(ct).__webglFramebuffer:null;Ct.bindFramebuffer(X.FRAMEBUFFER,ei);let En=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await Jf(X,En,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,Ze),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Ot),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(Ze),X.deleteSync(En),Ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,z=null,st=0){let K=Math.pow(2,-st),et=Math.floor(v.image.width*K),Ot=Math.floor(v.image.height*K),ne=z!==null?z.x:0,bt=z!==null?z.y:0;ce.setTexture2D(v,0),X.copyTexSubImage2D(X.TEXTURE_2D,st,0,0,ne,bt,et,Ot),Ct.unbindTexture()},this.copyTextureToTexture=function(v,z,st=null,K=null,et=0,Ot=0){let ne,bt,Qt,we,He,un,oe,Ze,ei,En=v.isCompressedTexture?v.mipmaps[Ot]:v.image;if(st!==null)ne=st.max.x-st.min.x,bt=st.max.y-st.min.y,Qt=st.isBox3?st.max.z-st.min.z:1,we=st.min.x,He=st.min.y,un=st.isBox3?st.min.z:0;else{let Me=Math.pow(2,-et);ne=Math.floor(En.width*Me),bt=Math.floor(En.height*Me),v.isDataArrayTexture?Qt=En.depth:v.isData3DTexture?Qt=Math.floor(En.depth*Me):Qt=1,we=0,He=0,un=0}K!==null?(oe=K.x,Ze=K.y,ei=K.z):(oe=0,Ze=0,ei=0);let In=Lt.convert(z.format),si=Lt.convert(z.type),he;z.isData3DTexture?(ce.setTexture3D(z,0),he=X.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(ce.setTexture2DArray(z,0),he=X.TEXTURE_2D_ARRAY):(ce.setTexture2D(z,0),he=X.TEXTURE_2D),Ct.activeTexture(X.TEXTURE0),Ct.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,z.flipY),Ct.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),Ct.pixelStorei(X.UNPACK_ALIGNMENT,z.unpackAlignment);let Ci=Ct.getParameter(X.UNPACK_ROW_LENGTH),je=Ct.getParameter(X.UNPACK_IMAGE_HEIGHT),fe=Ct.getParameter(X.UNPACK_SKIP_PIXELS),ge=Ct.getParameter(X.UNPACK_SKIP_ROWS),bn=Ct.getParameter(X.UNPACK_SKIP_IMAGES);Ct.pixelStorei(X.UNPACK_ROW_LENGTH,En.width),Ct.pixelStorei(X.UNPACK_IMAGE_HEIGHT,En.height),Ct.pixelStorei(X.UNPACK_SKIP_PIXELS,we),Ct.pixelStorei(X.UNPACK_SKIP_ROWS,He),Ct.pixelStorei(X.UNPACK_SKIP_IMAGES,un);let An=v.isDataArrayTexture||v.isData3DTexture,$n=z.isDataArrayTexture||z.isData3DTexture;if(v.isDepthTexture){let Me=Se.get(v),xi=Se.get(z),Wi=Se.get(Me.__renderTarget),jn=Se.get(xi.__renderTarget);Ct.bindFramebuffer(X.READ_FRAMEBUFFER,Wi.__webglFramebuffer),Ct.bindFramebuffer(X.DRAW_FRAMEBUFFER,jn.__webglFramebuffer);for(let Si=0;Si<Qt;Si++)An&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Se.get(v).__webglTexture,et,un+Si),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Se.get(z).__webglTexture,Ot,ei+Si)),X.blitFramebuffer(we,He,we+ne,He+bt,oe,Ze,oe+ne,Ze+bt,X.DEPTH_BUFFER_BIT,X.NEAREST);Ct.bindFramebuffer(X.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(et!==0||v.isRenderTargetTexture||Se.has(v)){let Me=Se.get(v),xi=Se.get(z);Ct.bindFramebuffer(X.READ_FRAMEBUFFER,B),Ct.bindFramebuffer(X.DRAW_FRAMEBUFFER,it);for(let Wi=0;Wi<Qt;Wi++)An?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Me.__webglTexture,et,un+Wi):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Me.__webglTexture,et),$n?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,xi.__webglTexture,Ot,ei+Wi):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,xi.__webglTexture,Ot),et!==0?X.blitFramebuffer(we,He,we+ne,He+bt,oe,Ze,oe+ne,Ze+bt,X.COLOR_BUFFER_BIT,X.NEAREST):$n?X.copyTexSubImage3D(he,Ot,oe,Ze,ei+Wi,we,He,ne,bt):X.copyTexSubImage2D(he,Ot,oe,Ze,we,He,ne,bt);Ct.bindFramebuffer(X.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else $n?v.isDataTexture||v.isData3DTexture?X.texSubImage3D(he,Ot,oe,Ze,ei,ne,bt,Qt,In,si,En.data):z.isCompressedArrayTexture?X.compressedTexSubImage3D(he,Ot,oe,Ze,ei,ne,bt,Qt,In,En.data):X.texSubImage3D(he,Ot,oe,Ze,ei,ne,bt,Qt,In,si,En):v.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,Ot,oe,Ze,ne,bt,In,si,En.data):v.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,Ot,oe,Ze,En.width,En.height,In,En.data):X.texSubImage2D(X.TEXTURE_2D,Ot,oe,Ze,ne,bt,In,si,En);Ct.pixelStorei(X.UNPACK_ROW_LENGTH,Ci),Ct.pixelStorei(X.UNPACK_IMAGE_HEIGHT,je),Ct.pixelStorei(X.UNPACK_SKIP_PIXELS,fe),Ct.pixelStorei(X.UNPACK_SKIP_ROWS,ge),Ct.pixelStorei(X.UNPACK_SKIP_IMAGES,bn),Ot===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&X.generateMipmap(he),Ct.unbindTexture()},this.initRenderTarget=function(v){Se.get(v).__webglFramebuffer===void 0&&ce.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?ce.setTextureCube(v,0):v.isData3DTexture?ce.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?ce.setTexture2DArray(v,0):ce.setTexture2D(v,0),Ct.unbindTexture()},this.resetState=function(){ut=0,q=0,ct=null,Ct.reset(),Bt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ns}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=vn._getDrawingBufferColorSpace(t),e.unpackColorSpace=vn._getUnpackColorSpace()}};var Np={type:"change"},wd={type:"start"},Fp={type:"end"},Gh=new Vr,Up=new os,Wv=Math.cos(70*fi.DEG2RAD),Fi=new R,xs=2*Math.PI,Xn={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},bd=1e-6,Vh=class extends al{constructor(t,e=null){super(t,e),this.state=Xn.NONE,this.target=new R,this.cursor=new R,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Zr.ROTATE,MIDDLE:Zr.DOLLY,RIGHT:Zr.PAN},this.touches={ONE:Kr.ROTATE,TWO:Kr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new R,this._lastQuaternion=new Ti,this._lastTargetPosition=new R,this._quat=new Ti().setFromUnitVectors(t.up,new R(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Rr,this._sphericalDelta=new Rr,this._scale=1,this._panOffset=new R,this._rotateStart=new ee,this._rotateEnd=new ee,this._rotateDelta=new ee,this._panStart=new ee,this._panEnd=new ee,this._panDelta=new ee,this._dollyStart=new ee,this._dollyEnd=new ee,this._dollyDelta=new ee,this._dollyDirection=new R,this._mouse=new ee,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=qv.bind(this),this._onPointerDown=Xv.bind(this),this._onPointerUp=Yv.bind(this),this._onContextMenu=ty.bind(this),this._onMouseWheel=Jv.bind(this),this._onKeyDown=$v.bind(this),this._onTouchStart=jv.bind(this),this._onTouchMove=Qv.bind(this),this._onMouseDown=Zv.bind(this),this._onMouseMove=Kv.bind(this),this._interceptControlDown=ey.bind(this),this._interceptControlUp=ny.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Xn.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Np),this.update(),this.state=Xn.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Fi.copy(e).sub(this.target),Fi.applyQuaternion(this._quat),this._spherical.setFromVector3(Fi),this.autoRotate&&this.state===Xn.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=xs:n>Math.PI&&(n-=xs),s<-Math.PI?s+=xs:s>Math.PI&&(s-=xs),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Fi.setFromSpherical(this._spherical),Fi.applyQuaternion(this._quatInverse),e.copy(this.target).add(Fi),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Fi.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new R(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new R(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=Fi.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Gh.origin.copy(this.object.position),Gh.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Gh.direction))<Wv?this.object.lookAt(this.target):(Up.setFromNormalAndCoplanarPoint(this.object.up,this.target),Gh.intersectPlane(Up,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>bd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>bd||this._lastTargetPosition.distanceToSquared(this.target)>bd?(this.dispatchEvent(Np),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?xs/60*this.autoRotateSpeed*t:xs/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Fi.setFromMatrixColumn(e,0),Fi.multiplyScalar(-t),this._panOffset.add(Fi)}_panUp(t,e){this.screenSpacePanning===!0?Fi.setFromMatrixColumn(e,1):(Fi.setFromMatrixColumn(e,0),Fi.crossVectors(this.object.up,Fi)),Fi.multiplyScalar(t),this._panOffset.add(Fi)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Fi.copy(s).sub(this.target);let r=Fi.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(xs*this._rotateDelta.x/e.clientHeight),this._rotateUp(xs*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(xs*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-xs*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(xs*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-xs*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(xs*this._rotateDelta.x/e.clientHeight),this._rotateUp(xs*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new ee,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Xv(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function qv(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Yv(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Fp),this.state=Xn.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Zv(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Zr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Xn.DOLLY;break;case Zr.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Xn.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Xn.ROTATE}break;case Zr.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Xn.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Xn.PAN}break;default:this.state=Xn.NONE}this.state!==Xn.NONE&&this.dispatchEvent(wd)}function Kv(i){switch(this.state){case Xn.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Xn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Xn.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Jv(i){this.enabled===!1||this.enableZoom===!1||this.state!==Xn.NONE||(i.preventDefault(),this.dispatchEvent(wd),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Fp))}function $v(i){this.enabled!==!1&&this._handleKeyDown(i)}function jv(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Kr.ROTATE:if(this.enableRotate===!1){this.state=Xn.NONE;break}this._handleTouchStartRotate(i),this.state=Xn.TOUCH_ROTATE;break;case Kr.PAN:if(this.enablePan===!1){this.state=Xn.NONE;break}this._handleTouchStartPan(i),this.state=Xn.TOUCH_PAN;break;default:this.state=Xn.NONE}break;case 2:switch(this.touches.TWO){case Kr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Xn.TOUCH_DOLLY_PAN;break;case Kr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Xn.TOUCH_DOLLY_ROTATE;break;default:this.state=Xn.NONE}break;default:this.state=Xn.NONE}this.state!==Xn.NONE&&this.dispatchEvent(wd)}function Qv(i){switch(this._trackPointer(i),this.state){case Xn.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Xn.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Xn.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Xn.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Xn.NONE}}function ty(i){this.enabled!==!1&&i.preventDefault()}function ey(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ny(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Cl(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Wn;c.morphTargetsRelative=a;let l=0;for(let h=0;h<i.length;++h){let p=i[h],d=0,u=0;if(e!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let x in p.attributes){if(!n.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+x+'" attribute exists among all geometries, or in none of them.'),null;r[x]===void 0&&(r[x]=[]),r[x].push(p.attributes[x]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let x in p.morphAttributes){if(!s.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(p.morphAttributes[x].length!==i[0].morphAttributes[x].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+x+'" morph attribute.'),null;o[x]===void 0&&(o[x]=[]),o[x].push(p.morphAttributes[x]),u++}if(u!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let x;if(e)x=p.index.count;else if(p.attributes.position!==void 0)x=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,x,h),l+=x}}if(e){let h=0,p=[];for(let d=0;d<i.length;++d){let u=i[d].index;for(let x=0;x<u.count;++x)p.push(u.getX(x)+h);h+=i[d].attributes.position.count}c.setIndex(p)}for(let h in r){let p=Op(r[h]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,p)}for(let h in o){let p=o[h][0].length;if(p!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<p;++d){let u=[];for(let S=0;S<o[h].length;++S)u.push(o[h][S][d]);let x=Op(u);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(x)}}}return c}function Op(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new gs(o,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let p=c/e;for(let d=0,u=h.count;d<u;d++)for(let x=0;x<e;x++){let S=h.getComponent(d,x);a.setComponent(d+p,x,S)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function pr(i){let t=Math.sin(i*127.1+311.7)*43758.5453;return t-Math.floor(t)}function to(i){let t=i>>>0||1;return()=>(t=t*16807%2147483647)/2147483647}function Rl(i,t,e,n){let s=i.attributes.position.count,r=new Float32Array(s*3),o=i.attributes.position;for(let a=0;a<s;a++){let c=1+(pr(a*3.1+n+o.getY(a)*7)-.5)*e;r[a*3]=t.r*c,r[a*3+1]=t.g*c,r[a*3+2]=t.b*c}return i.setAttribute("color",new Ke(r,3)),i}function Mo(i){let t=i.index?i.toNonIndexed():i;return t.attributes.uv||t.setAttribute("uv",new Ke(new Float32Array(t.attributes.position.count*2),2)),t}function Td(i){let t=to(i*977+13),e=[],n=new Rn(.018,.03,.22,6,1);n.translate(0,.11,0),e.push(Rl(Mo(n),new Ut("#4A3A2E"),.2,i));let s=8;for(let o=0;o<s;o++){let a=o/(s-1),c=.27*(1-a*.86)*(.9+t()*.2),l=.2*(1-a*.35),h=new fo(c,l,11,2,!0),p=h.attributes.position;for(let u=0;u<p.count;u++){let x=p.getY(u);if(x<l/2-.001){let S=p.getX(u),g=p.getZ(u),f=Math.atan2(g,S),y=1+(pr(f*5.3+o*17+i)-.5)*.45;p.setX(u,S*y),p.setZ(u,g*y),p.setY(u,x-(x<-l/2+.001?.035*y:0))}}h.rotateY(t()*6.28),h.translate((t()-.5)*.01,.16+a*.72+l/2,(t()-.5)*.01),h.computeVertexNormals();let d=new Ut("#2E4536").lerp(new Ut("#3D5A45"),a*.6);e.push(Rl(Mo(h),d,.22,i+o))}let r=Cl(e);return r.computeBoundingSphere(),r}function Bp(i){let t=to(i*31+7),e=[],n=new Rn(.022,.04,.78,7,14);n.translate(0,.39,0);let s=n.attributes.position,r=[];for(let o=0;o<s.count;o++){let a=s.getY(o),c=Math.atan2(s.getZ(o),s.getX(o)),h=pr(Math.floor(a*26)*3.7+Math.floor((c+3.2)*1.4)*11+i)>.8||a<.05?.16:.9+pr(o+i)*.06;r.push(h,h*.985,h*.96)}n.setAttribute("color",new Ke(r,3)),e.push(Mo(n));for(let o=0;o<3;o++){let a=new Rn(.006,.012,.28,5,1);a.translate(0,.14,0),a.rotateZ(.7+t()*.3),a.rotateY(o*2.1+t()),a.translate(0,.42+o*.1,0),e.push(Rl(Mo(a),new Ut("#D9D4CA"),.2,i+o))}return Cl(e)}function Hh(i,t,e,n,s){let r=to(i*53+3),o=[];for(let a=0;a<t;a++){let c=new aa(n*(.7+r()*.45),1),l=c.attributes.position;for(let d=0;d<l.count;d++){let u=1+(pr(l.getX(d)*13+l.getY(d)*7+l.getZ(d)*5+a+i)-.5)*.35;l.setXYZ(d,l.getX(d)*u,l.getY(d)*u*.9,l.getZ(d)*u)}let h=r()*6.28,p=e*Math.sqrt(r());c.translate(Math.cos(h)*p,s+r()*e*1.3,Math.sin(h)*p),c.computeVertexNormals(),o.push(Rl(Mo(c),new Ut(1,1,1),.25,i+a))}return Cl(o)}function zp(){let i=new Gi(.075,.2,1,3),t=i.attributes.position;for(let e=0;e<t.count;e++){let n=(t.getY(e)+.1)/.2;t.setX(e,t.getX(e)*(1-n*.85)),t.setZ(e,n*n*.05),t.setY(e,n*.2)}return i.computeVertexNormals(),i}function Ed(i,t,e,n,s){let r=[],o=[],a=to(n);for(let l=0;l<=s;l++){let h=l/s*Math.PI*2,p=Math.sin(h*3+n)*.5+Math.sin(h*7.3+n*2)*.3,d=(l%2?.35:1)*(.6+a()*.6),u=t+p*e+d*e*.9,x=Math.cos(h)*i,S=Math.sin(h)*i;r.push(x,-4,S,x,u,S)}for(let l=0;l<s;l++){let h=l*2;o.push(h,h+1,h+2,h+1,h+3,h+2)}let c=new Wn;return c.setAttribute("position",new Ke(r,3)),c.setIndex(o),c.computeVertexNormals(),c}function kp(i){let t=to(i*71+5),e=[],n=new R(0,1,0),s=new Ut("#E4E8EC"),r=new Ut("#6E655E"),o=new Ut("#F4F6F8"),a=(l,h,p,d,u)=>{let x=new R().subVectors(h,l),S=x.length(),g=new Rn(d,p,S,5,1,!0);g.translate(0,S/2,0);let f=new R().copy(x).normalize(),y=new R().crossVectors(n,f),E=Math.acos(fi.clamp(n.dot(f),-1,1));y.lengthSq()>1e-8&&g.applyMatrix4(new Ye().makeRotationAxis(y.normalize(),E)),g.translate(l.x,l.y,l.z);let _=g.attributes.position,I=[];for(let A=0;A<_.count;A++){let m=fi.clamp((_.getY(A)-l.y)/Math.max(.001,h.y-l.y+.001),0,1),M=u.clone().lerp(s,.35+m*.6);I.push(M.r,M.g,M.b)}g.setAttribute("color",new Ke(I,3)),e.push(Mo(g))},c=4;for(let l=0;l<c;l++){let h=l/c*Math.PI*2+t()*.6,p=new R(0,.46+l*.05,0),d=new R(Math.cos(h)*.2,.86+t()*.1,Math.sin(h)*.2);a(p,d,.011,.004,r);for(let u=0;u<9;u++){let x=.25+u/9*.7,S=new R().lerpVectors(p,d,x),g=h+(t()-.5)*2.2,f=.09+t()*.1,y=new R(S.x+Math.cos(g)*f,S.y+.03+t()*.09,S.z+Math.sin(g)*f);a(S,y,.0045,.0015,r);let E=new R(y.x+Math.cos(g)*.03,y.y-.08-t()*.06,y.z+Math.sin(g)*.03);if(a(y,E,.0016,8e-4,r),u%3===1){let _=new aa(.018+t()*.012,0);_.scale(1.4,.6,1.4),_.translate(S.x,S.y+.012,S.z),e.push(Rl(Mo(_),o,.04,u))}}}return Cl(e)}var Dr=i=>i<=0?0:i>=1?1:i*i*(3-2*i),So=(i,t,e)=>Dr((i-t)/(e-t)),Wh=(i,t,e)=>i+(t-i)*e,Gp=[.55,-.75,-2.05,-3.35];function Vp(i,t){let e={crane:new Ht({color:new Ut("#FFC014"),roughness:.45,metalness:.25}),cab:new Ht({color:new Ut("#ECEBE6"),roughness:.35,metalness:.2}),dark:new Ht({color:new Ut("#26282C"),roughness:.6,metalness:.3}),tyre:new Ht({color:new Ut("#1C1D20"),roughness:.9}),rim:new Ht({color:new Ut("#B9BDC3"),roughness:.3,metalness:.8}),glass:new Ht({color:new Ut("#3A4A58"),roughness:.05,metalness:.7}),bed:new Ht({color:new Ut("#6F7378"),roughness:.7,metalness:.3}),wood:new Ht({color:new Ut("#9B7350"),roughness:.85}),light:new Ht({color:new Ut("#FFF6DC"),emissive:new Ut("#FFE7B0"),emissiveIntensity:.6}),stripe:new Ht({color:new Ut("#D9442E"),roughness:.6}),cable:new Ht({color:new Ut("#2A2A2A"),roughness:.6})},n=(q,ct,Y,L,ot,St,te,Q)=>{let At=new Ne(new Pe(q,ct,Y),te);return At.position.set(L,ot,St),At.castShadow=At.receiveShadow=!0,(Q||r).add(At),At},s=new Ve,r=new Ve;s.add(r),n(1,.28,8.2,0,.82,-.2,e.dark),n(2.35,1.45,1.75,0,1.75,3.25,e.cab),n(2.35,.35,1.85,0,1,3.3,e.dark),n(2.2,.62,.05,0,2.05,4.14,e.glass),n(.05,.5,1,1.18,2.1,3.35,e.glass),n(.05,.5,1,-1.18,2.1,3.35,e.glass),n(2,.32,.06,0,1.25,4.16,e.dark),n(2.45,.22,.25,0,.82,4.2,e.dark),n(.3,.14,.05,-.85,1.12,4.18,e.light),n(.3,.14,.05,.85,1.12,4.18,e.light),n(2.35,.08,1.75,0,2.5,3.25,e.crane),n(.06,.3,.2,1.3,2.2,3.9,e.dark),n(.06,.3,.2,-1.3,2.2,3.9,e.dark),n(2.4,.16,5.7,0,1.22,-1.55,e.bed);for(let q of[-1,1])n(.06,.42,5.7,q*1.17,1.5,-1.55,e.bed);n(2.4,.42,.06,0,1.5,-4.38,e.bed),n(2.4,.06,.06,0,1.72,-4.38,e.stripe);let o=[];for(let q of[3.2,-2.1,-3.45])for(let ct of[-1,1]){let Y=new Ve;Y.position.set(ct*1.05,.52,q);let L=new Ne(new Rn(.52,.52,.36,18),e.tyre);L.rotation.z=Math.PI/2,L.castShadow=!0;let ot=new Ne(new Rn(.28,.28,.38,10),e.rim);ot.rotation.z=Math.PI/2,Y.add(L,ot),r.add(Y),o.push(Y)}let a=Gp.map(q=>{let ct=Pl(e.wood,i,t);return ct.position.set(0,1.3,q),r.add(ct),ct}),c=[];for(let q of[-1,1]){let ct=new Ve;ct.position.set(0,.9,1.95);let Y=new Ne(new Pe(1.3,.2,.24),e.crane);Y.position.x=q*.65,Y.castShadow=!0;let L=new Ne(new Pe(.14,.9,.14),e.crane);L.position.set(q*1.25,-.45,0);let ot=new Ne(new Pe(.42,.06,.42),e.dark);ot.position.set(q*1.25,-.88,0);let St=new Ne(new Pe(.32,.21,.05),e.stripe);St.position.set(q*1.2,0,.13),ct.add(Y,L,ot,St),ct.userData.sx=q,ct.userData.leg=L,ct.userData.pad=ot,r.add(ct),c.push(ct)}let l=new Ve;l.position.set(0,1.35,2.15),r.add(l),n(.9,.35,.9,0,.17,0,e.crane,l);let h=new Ne(new Rn(.2,.26,1.3,14),e.crane);h.position.y=.95,h.castShadow=!0,l.add(h);let p=1.55,d=new Ve;d.position.set(0,p,0),l.add(d);let u=new Ne(new Pe(.26,.3,3.6),e.crane);u.position.z=-1.8,u.castShadow=!0,d.add(u);let x=new Ve;x.position.z=-3.4,d.add(x);let S=new Ne(new Pe(.18,.2,4.4),e.crane);S.position.z=-.2,S.castShadow=!0,x.add(S);let g=2.4,f=new Ve;f.position.z=-g,x.add(f);let y=new Ve;f.add(y);let E=new Ne(new Pe(.025,1,.025),e.cable);y.add(E);let _=new Ne(new Pe(.16,.22,.12),e.dark);y.add(_);let I=new Ve;y.add(I);let A=new Ne(new Rn(.06,.06,1.2,8),e.rim);A.castShadow=!0,l.add(A);let m=0,M=null,O=0;function D(q,ct){let Y=0,L=[];for(let St=1;St<q.length;St++){let te=Math.hypot(q[St][0]-q[St-1][0],q[St][1]-q[St-1][1]);L.push(te),Y+=te}let ot=ct*Y;for(let St=0;St<L.length;St++){if(ot<=L[St]||St===L.length-1){let te=L[St]?Math.min(1,ot/L[St]):0,Q=q[St],At=q[St+1];return[Q[0]+(At[0]-Q[0])*te,Q[1]+(At[1]-Q[1])*te,St,te,ct*Y]}ot-=L[St]}}let G=(q,ct,Y)=>{let L=ct-q;for(;L>Math.PI;)L-=2*Math.PI;for(;L<-Math.PI;)L+=2*Math.PI;return q+L*Y};function H(q,ct,Y,L){M===null&&(M=s.position.x);let ot=L+1.05,St=M;s.visible=q>.001&&ct<.999;let te=St,Q=Y,At=0,Jt=0;if(ct>.4){let wt=So(ct,.4,1),ye=Math.min(1,wt/.45),Ue=Math.min(1,Math.max(0,(wt-.45)/.15)),de=Math.max(0,(wt-.6)/.4);Q=Y+(ot-2.5-Y)*Dr(ye),Ue>0&&(At=G(0,-Math.PI/2+Math.PI,Dr(Ue)),te=St+2.5*Dr(Ue),Q=ot-2.5+2.5*Math.sin(Dr(Ue)*Math.PI/2)),de>0&&(At=Math.PI/2,te=St+2.5+70*de*de,Q=ot),Jt=Math.abs(Q-Y)+Math.abs(te-St)}else if(q<.65){let wt=So(q,0,.65),ye=Math.min(1,wt/.45),Ue=Math.min(1,Math.max(0,(wt-.45)/.15)),de=Math.max(0,(wt-.6)/.4);At=-Math.PI/2,te=St+2.5+70*(1-ye)*(1-ye),Q=ot,Ue>0&&(At=G(-Math.PI/2,0,Dr(Ue)),te=St+2.5*(1-Math.sin(Dr(Ue)*Math.PI/2)),Q=ot+2.5*(1-Math.cos(Dr(Ue)*Math.PI/2))),de>0&&(At=0,te=St,Q=ot+2.5+(Y-ot-2.5)*Dr(de)),Jt=100-(Math.abs(te-St)+Math.abs(Q-Y))}s.position.x=te,s.position.z=Q,s.rotation.y=At,o.forEach(wt=>wt.rotation.x=Jt/.52);let me=So(q,.65,1)*(1-So(ct,0,.4));return c.forEach(wt=>{let ye=So(me,0,.5);wt.position.x=wt.userData.sx*.95*ye,wt.userData.leg.scale.y=.2+.8*So(me,.3,.6),wt.userData.leg.position.y=-.45*wt.userData.leg.scale.y,wt.userData.pad.position.y=-.9*wt.userData.leg.scale.y+.02}),m=So(me,.4,1),m}let nt=new R,B=new R;function it(q,ct,Y){s.updateMatrixWorld(!0),l.updateMatrixWorld(!0);let L=0,ot=fi.degToRad(3),St=0,te=.35;if(q){nt.copy(q),r.worldToLocal(nt),B.set(l.position.x,l.position.y+p,l.position.z);let me=nt.x-B.x,wt=nt.z-B.z;L=Math.atan2(-me,-wt);let ye=Math.max(.5,Math.hypot(me,wt)),Ue=nt.y+ct-B.y,de=Math.hypot(ye,Math.max(.3,Ue));St=fi.clamp(de-(3.4+g),0,2);let Ge=3.4+g+St;ot=Math.acos(Math.min(1,ye/Ge));let $e=B.y+Math.sin(ot)*Ge;te=Math.max(.3,$e-nt.y-.2)}let Q=Y;l.rotation.y=Wh(0,L,Q),d.rotation.x=Wh(fi.degToRad(3),ot,Q);let At=Wh(0,St,Q);x.position.z=-3.4-At;let Jt=Wh(.35,te,Q);y.rotation.x=-d.rotation.x,E.scale.y=Jt,E.position.y=-Jt/2,_.position.y=-Jt-.08,I.position.y=-Jt-.2,A.position.set(0,1.1+Math.sin(d.rotation.x)*.6,-.55),A.rotation.x=-.6+d.rotation.x*.7}let ut=new R;return{group:s,pose:H,aim:it,sling:I,setBase(q){M=q,s.position.x=q},setCargo(q){a.forEach((ct,Y)=>ct.visible=Y<q)},cargoVis(q){a.forEach((ct,Y)=>ct.visible=q(Y))},bedSlot(q,ct){return(ct||ut).set(0,1.3,Gp[q]).applyMatrix4((s.updateMatrixWorld(!0),r.matrixWorld))},hookPoint(q){return I.updateWorldMatrix(!0,!1),(q||ut).setFromMatrixPosition(I.matrixWorld)},boomPoints(){s.updateMatrixWorld(!0);let q=[];for(let ct=0;ct<=12;ct++){let Y=ct/12,L=3.4+g+(-3.4-x.position.z);q.push(new R(0,0,-L*Y).applyMatrix4(d.matrixWorld))}return q}}}function Pl(i,t,e){let n=new Ve,s=new Ne(new Pe(1.2,.14,1),i);s.position.y=.07,s.castShadow=s.receiveShadow=!0;let r=new Ve;r.position.y=.14,n.add(s,r);let o=new Ne(new Pe(1.15,.95,.95),t);o.position.y=.475,o.castShadow=o.receiveShadow=!0;let a=new Ne(new Pe(1.2,1,1),e);return a.position.y=.5,r.add(o,a),n.userData.stack=r,n.userData.film=a,n}var hs=(i,t,e)=>i+(t-i)*e,Xh=(i,t,e)=>{let n=t-i;for(;n>Math.PI;)n-=2*Math.PI;for(;n<-Math.PI;)n+=2*Math.PI;return i+n*e},qh=i=>i<0?0:i>1?1:i,wn=i=>(i=qh(i),i*i*(3-2*i)),on=(i,t,e)=>qh((i-t)/(e-t)),pn=i=>new Ut(i),iy=new R(0,-1,0);function Hp(){let i=new Ve;i.name="life";let t=new ra(.5,1,4,10),e=new Qi(.5,14,10),n=new Rn(.5,.43,1,10,1),s=160,r=new Ht({color:16777215,roughness:.82}),o=new Ii(t,r,s),a=new Ii(e,r,s),c=new Ii(n,r,s);[o,a,c].forEach(w=>{w.instanceMatrix.setUsage(wl),w.frustumCulled=!1,w.castShadow=!0,w.receiveShadow=!0,w.count=0}),i.add(o,a,c);let l={cap:[],sph:[],cyl:[]},h=new Ye,p=new Ye,d=new Ti,u=new Ye().makeScale(0,0,0),x=null;function S(w,P,N,j,ft,rt){let Wt={node:P,off:new R(...N),scl:new R(...j),rot:rt?new $i(...rt):null,color:pn(ft),idx:l[w].length,kind:w,owner:x};return l[w].push(Wt),Wt}let g=(w,P,N,j)=>{let ft=new oi;return ft.position.set(P||0,N||0,j||0),w.add(ft),ft};function f(w,P,N,j){let ft=new oi;ft.name=w,i.add(ft),x=ft;let rt=!!N.kid,Wt=!!N.female,Xt=P*N.leg,xt=P*N.head,Vt=P*N.neck,Te=P-Xt-Vt-1.02*xt,Re=P*(rt?.2:Wt?.185:.205),sn=P*(rt?.13:.12),Oe=g(ft,0,Xt,0),Gn=g(Oe,0,0,0);S("sph",Oe,[0,.012*P,0],[Re*.94,.13*P,sn*1.04],j.bottom),S("cap",Gn,[0,(Te+.03*P)/2,0],[Re,(Te-.03*P)/2,sn],j.top),S("cap",Gn,[0,Te+Vt*.4,0],[.062*P,(Vt+.05*P)/2,.062*P],j.skin);let Dn=g(Gn,0,Te+Vt+xt/2,0);Dn.rotation.order="YXZ",S("sph",Dn,[0,0,0],[xt*.95,xt*1.04,xt],j.skin),j.hat?S("sph",Dn,[0,xt*.18,-xt*.02],[xt*1.08,xt*.78,xt*1.08],j.hat):(S("sph",Dn,[0,xt*.14,-xt*.07],[xt*1.02,xt*.82,xt*1.07],j.hair),Wt&&S("cap",Dn,[0,-xt*.25,-xt*.34],[xt*.8,xt*.38,xt*.4],j.hair)),S("sph",Dn,[0,-xt*.06,xt*.48],[xt*.13,xt*.16,xt*.14],j.skin);for(let fs of[-1,1])S("sph",Dn,[fs*xt*.17,xt*.06,xt*.43],[xt*.1,xt*.1,xt*.06],"#2A2220");let We=N.arm||1,Ce=.19*P*We,xn=.155*P*We,Sn=.045*P*We,Ln=P*(rt?.064:.058),rn=Ln*.84,ci=[],_i=[];for(let fs of[-1,1]){let ps=g(Gn,fs*(Re*.42+Ln*.3),Te*.87,0);S("sph",ps,[0,0,0],[Ln*1.15,Ln*1.15,Ln*1.15],j.top),S("cyl",ps,[0,-Ce/2,0],[Ln,Ce,Ln],j.top);let ms=g(ps,0,-Ce,0);S("sph",ms,[0,0,0],[rn*1.12,rn*1.12,rn*1.12],j.top),S("cyl",ms,[0,-xn/2,0],[rn,xn,rn],j.sleeve||j.top),S("sph",ms,[0,-(xn+Sn),0],[.032*P*We,.095*P*We,.052*P*We],j.skin),ci.push(ps),_i.push(ms)}let bi=Xt*.5,Zt=.04*P,_n=Xt-bi-Zt,Cn=P*(rt?.1:.09),yi=Cn*.74,ns=[],zi=[],Ds=[];for(let fs of[-1,1]){let ps=g(Oe,fs*P*.053,0,0);S("cyl",ps,[0,-bi/2,0],[Cn,bi,Cn],j.bottom);let ms=g(ps,0,-bi,0);S("sph",ms,[0,0,0],[yi*1.12,yi*1.12,yi*1.12],j.bottom),S("cyl",ms,[0,-_n/2,0],[yi,_n,yi],j.bottom);let wa=g(ms,0,-_n,0),Bl=.055*P;S("sph",wa,[0,-Zt+Bl/2,.035*P],[.062*P,Bl,.16*P],j.shoe),ns.push(ps),zi.push(ms),Ds.push(wa)}return{root:ft,hips:Oe,torso:Gn,head:Dn,sh:ci,el:_i,hip:ns,knee:zi,ank:Ds,H:P,legL:Xt,torsoL:Te,neckL:Vt,headD:xt,tw:Re,td:sn,U:Ce,F:xn,G:xn+Sn,T:bi,Sn:_n,ankleH:Zt,kid:rt,name:w,homeY:Xt}}function y(){let w=new oi;w.name="dog",i.add(w),x=w;let P=g(w,0,.36,0),N="#C9974F",j="#8E6532",ft=[];S("cap",P,[0,0,0],[.25,.3,.23],N,[Math.PI/2,0,0]),S("cap",P,[0,.07,.25],[.15,.12,.13],N,[.9,0,0]);let rt=g(P,0,.16,.36);S("sph",rt,[0,0,0],[.2,.19,.21],N),S("cap",rt,[0,-.01,.11],[.1,.07,.09],N,[Math.PI/2,0,0]),S("sph",rt,[0,.005,.2],[.045,.04,.04],"#1E1A17");for(let Vt of[-1,1])S("sph",rt,[Vt*.09,-.02,-.01],[.05,.13,.08],j,[0,0,Vt*.2]),ft.push(S("sph",rt,[Vt*.05,.04,.08],[.025,.025,.02],"#1E1A17"));let Wt=g(rt,0,-.045,.04);S("cap",Wt,[0,0,.07],[.08,.06,.05],N,[Math.PI/2,0,0]);let Xt=[];for(let[Vt,Te]of[[-.08,.22],[.08,.22],[-.08,-.2],[.08,-.2]]){let Re=g(P,Vt,-.02,Te);S("cap",Re,[0,-.17,0],[.075,.17,.075],N),S("sph",Re,[0,-.325,.02],[.08,.05,.1],N),Xt.push(Re)}let xt=g(P,0,.06,-.33);return S("cap",xt,[0,.12,-.04],[.06,.13,.06],N,[-.6,0,0]),{root:w,body:P,head:rt,jaw:Wt,legs:Xt,tail:xt,eyes:ft}}let E={dad:f("dad",1.75,{leg:.48,head:.145,neck:.035},{top:"#3D5873",bottom:"#2E3137",skin:"#E2B896",hair:"#4A3528",shoe:"#2A2420"}),mom:f("mom",1.65,{leg:.48,head:.145,neck:.035,female:!0},{top:"#C66B4B",bottom:"#3A3F47",skin:"#EAC4A2",hair:"#6B4430",shoe:"#2A2420"}),kid1:f("kid1",1.3,{leg:.46,head:.17,neck:.03,kid:!0},{top:"#FFC014",bottom:"#33506B",skin:"#EBC6A5",hair:"#7A5636",shoe:"#C23C2A"}),kid2:f("kid2",1,{leg:.42,head:.2,neck:.03,kid:!0,female:!0,arm:.97},{top:"#3E8C86",bottom:"#5B4E7A",skin:"#EBC6A5",hair:"#9A6B3F",shoe:"#F2EEE6"})},_=y(),I=[E.dad,E.mom,E.kid1,E.kid2];for(let w of["cap","sph","cyl"]){let P={cap:o,sph:a,cyl:c}[w];P.count=l[w].length,l[w].forEach(N=>P.setColorAt(N.idx,N.color))}let A=[];I.forEach((w,P)=>{let N=l.sph.find(j=>j.node===w.head&&j.off.y>.1*w.headD);N&&A.push({p:N,base:N.color.clone(),hat:pn(["#B7392C","#E9E1D2","#2E6E8E","#D94E7A"][P])})});let m={wood:new Ht({color:pn("#9B7350"),roughness:.8}),cushion:new Ht({color:pn("#D8D2C6"),roughness:.95}),plaid1:new Ht({color:pn("#B6463A"),roughness:.95}),plaid2:new Ht({color:pn("#D9C39A"),roughness:.95}),mug:new Ht({color:pn("#F2EEE6"),roughness:.5}),snow:new Ht({color:pn("#F4F6F8"),roughness:.9}),carrot:new Ht({color:pn("#E2772C"),roughness:.7}),coal:new Ht({color:pn("#222222"),roughness:.8}),stick:new Ht({color:pn("#5A4232"),roughness:.9}),soil:new Ht({color:pn("#4E3B2C"),roughness:1}),pot:new Ht({color:pn("#B8653F"),roughness:.85}),green:new Ht({color:pn("#5E8F3E"),roughness:.9}),can:new Ht({color:pn("#3E8C86"),roughness:.5,metalness:.3}),kite:new Ht({color:pn("#E8473A"),roughness:.6,side:Vi}),kite2:new Ht({color:pn("#FFC014"),roughness:.6,side:Vi}),ribbon:new Ht({color:pn("#3E8CC9"),roughness:.6,side:Vi}),frame:new Ht({color:pn("#2B2D31"),roughness:.5,metalness:.4}),steel:new Ht({color:pn("#B9BDC2"),roughness:.35,metalness:.8}),lounger:new Ht({color:pn("#EDE6D8"),roughness:.9}),book:new Ht({color:pn("#2E6E8E"),roughness:.8}),page:new Ht({color:pn("#F7F3EA"),roughness:.9,side:Vi}),grill:new Ht({color:pn("#1F2124"),roughness:.45,metalness:.5}),coals:new Ht({color:pn("#3A1A10"),emissive:pn("#FF6A2A"),emissiveIntensity:.8}),sausage:new Ht({color:pn("#9E4A2C"),roughness:.55}),frisbee:new Ht({color:pn("#FF5A3C"),roughness:.5}),glass:new Ht({color:pn("#1B1D20"),roughness:.1,metalness:.6}),drink:new Ht({color:pn("#F2C25B"),roughness:.2,transparent:!0,opacity:.85})},M=(w,P,N,j,ft,rt)=>{let Wt=new Ne(w,P);return Wt.position.set(j||0,ft||0,rt||0),Wt.castShadow=Wt.receiveShadow=!0,(N||i).add(Wt),Wt},O=new Pe(1,1,1),D={winter:new Ve,spring:new Ve,summer:new Ve};Object.values(D).forEach(w=>{w.visible=!1,i.add(w)});let G=D.winter,H=new Ve;G.add(H);let nt=.44;M(new Pe(1.9,.2,.8),m.wood,H,0,.2,0),M(new Pe(1.7,.14,.66),m.cushion,H,0,.37,.05),M(new Pe(1.9,.62,.14),m.wood,H,0,.51,-.33),M(new Pe(1.7,.36,.12),m.cushion,H,0,.62,-.21).rotation.x=-.12;for(let w of[-1,1])M(new Pe(.12,.5,.8),m.wood,H,w*.9,.35,0),M(new Pe(.08,.1,.08),m.wood,H,w*.85,.05,.3);let B=12,it=9,ut=[0,1].map(w=>{let P=new Wn;P.setAttribute("position",new Ke(new Float32Array(B*it*3),3));let N=[];for(let ft=0;ft<B-1;ft++)for(let rt=0;rt<it-1;rt++){let Wt=ft*it+rt;N.push(Wt,Wt+it,Wt+1,Wt+1,Wt+it,Wt+it+1)}P.setIndex(N);let j=new Ne(P,new Ht({color:pn(w?"#D9C39A":"#B6463A"),roughness:.95,side:Vi}));return j.castShadow=j.receiveShadow=!0,j.frustumCulled=!1,G.add(j),j}),q=[new R,new R,new R,new R];function ct(w,P,N,j,ft){let rt=w.geometry.attributes.position.array,Wt=P[0].distanceTo(P[1]),Xt=P[1].distanceTo(P[2]),xt=Wt+Xt;for(let Vt=0;Vt<B;Vt++){let Te=Vt/(B-1)*xt,Re=Te<Wt?q[3].lerpVectors(P[0],P[1],Te/Wt):q[3].lerpVectors(P[1],P[2],(Te-Wt)/Xt);for(let sn=0;sn<it;sn++){let Oe=sn/(it-1)*2-1,Gn=Math.max(0,Math.abs(Oe)-.45)/.55,Dn=(Vt*it+sn)*3;rt[Dn]=Re.x+N.x*Oe*j*.5*(1-Gn*.25),rt[Dn+1]=Re.y-Gn*Gn*ft+Math.cos(Oe*3.1)*.012,rt[Dn+2]=Re.z+N.z*Oe*j*.5*(1-Gn*.25)}}w.geometry.attributes.position.needsUpdate=!0,w.geometry.computeVertexNormals()}let Y=[0,1].map(()=>{let w=new Ve;return G.add(w),M(new Rn(.042,.038,.1,12),m.mug,w),M(new Rn(.036,.036,.005,12),m.coal,w,0,.046,0),w}),L=new Ve;G.add(L),[[.42,.42],[.31,1.06],[.22,1.52]].forEach(([w,P])=>M(new Qi(w,18,12),m.snow,L,0,P,0)),M(new fo(.045,.2,8),m.carrot,L,0,1.52,.29).rotation.x=Math.PI/2;for(let w of[-1,1])M(new Qi(.028,6,5),m.coal,L,w*.08,1.6,.19);for(let w of[-1,1]){let P=M(new Rn(.015,.02,.6,5),m.stick,L,w*.48,1.2,0);P.rotation.z=w*1}M(new Rn(.24,.26,.07,14),m.plaid1,L,0,1.33,0);let ot=M(new Qi(.065,10,8),m.snow,G),St=[0,1,2].map(()=>M(new Qi(.09,10,7),m.snow,G)),te=D.spring,Q=new Ve;te.add(Q),M(new Pe(2.2,.16,.6),m.soil,Q,0,.08,0),M(new Pe(2.3,.18,.08),m.wood,Q,0,.09,.34),M(new Pe(2.3,.18,.08),m.wood,Q,0,.09,-.34);for(let w of[-1,1])M(new Pe(.08,.18,.6),m.wood,Q,w*1.11,.09,0);let At=["#F2C14E","#E85D75","#FFFFFF","#B57BD6","#F28C38"],Jt=new Ii(new Qi(.045,8,6),new Ht({color:16777215,roughness:.7}),30),me=new Ii(new Rn(.008,.01,.16,4),m.green,30);{let w=new oi;for(let P=0;P<30;P++){let N=-1+P%6*.17+P*37%7*.01,j=-.2+Math.floor(P/6)*.1;w.position.set(N,.24,j),w.scale.setScalar(.8+P*13%5*.1),w.updateMatrix(),Jt.setMatrixAt(P,w.matrix),Jt.setColorAt(P,pn(At[P%At.length])),w.position.set(N,.16,j),w.scale.setScalar(1),w.updateMatrix(),me.setMatrixAt(P,w.matrix)}Q.add(Jt,me)}let wt=new Rn(.075,.055,.12,10),ye=[];for(let w=0;w<3;w++){let P=M(wt,m.pot,te);M(new Qi(.07,8,6),m.green,P,0,.09,0),ye.push(P)}let Ue=new Ve;te.add(Ue),M(new Qi(.06,8,6),m.green,Ue,0,.07,0),M(new Qi(.035,8,6),new Ht({color:pn("#E85D75"),roughness:.7}),Ue,.02,.13,.01),M(new Rn(.05,.04,.05,8),m.soil,Ue,0,.02,0);let de=new Ve;te.add(de),M(new Rn(.1,.11,.22,12),m.can,de,0,.11,0),M(new Rn(.012,.018,.3,6),m.can,de,.17,.2,0).rotation.z=-.9;{let w=M(new Pe(.02,.03,.16),m.can,de,0,.25,0);w.rotation.z=0}let Ge=new Ve;te.add(Ge),M(new Rn(.016,.018,.11,8),m.wood,Ge,0,0,0),M(new Pe(.065,.12,.012),m.steel,Ge,0,-.115,0);let $e=new Ve;te.add($e);{let w=new Wn;w.setAttribute("position",new Ke([0,.5,0,-.38,0,0,0,-.75,0,0,.5,0,0,-.75,0,.38,0,0],3)),w.computeVertexNormals(),$e.add(new Ne(w,m.kite));let P=new Wn;P.setAttribute("position",new Ke([0,.5,.01,.38,0,.01,0,0,.01,0,0,.01,-.38,0,.01,0,-.75,.01],3)),P.computeVertexNormals(),$e.add(new Ne(P,m.kite2))}let tn=[];for(let w=0;w<2;w++){let P=new Gi(.07,1.8,1,10);P.translate(0,-.9,0);let N=new Ne(P,w?m.kite2:m.ribbon);te.add(N),tn.push(N),P.userData.base=P.attributes.position.array.slice()}let _e=14,Pn=new Ka(new Wn().setAttribute("position",new Ke(new Float32Array(_e*3),3)),new sa({color:16119285,transparent:!0,opacity:.85}));Pn.frustumCulled=!1,te.add(Pn);let Fn=D.summer,cn=new Ve;Fn.add(cn);let Qn=.4,Yn=.86;M(new Pe(.62,.07,1.2),m.lounger,cn,0,Qn-.035,.35);{let P=M(new Pe(.62,.07,.85),m.lounger,cn);P.rotation.x=Yn,P.position.set(0,Qn-.035+Math.sin(Yn)*.85/2,-.25-Math.cos(Yn)*.85/2)}for(let[w,P,N]of[[-.27,.9,Qn-.07],[.27,.9,Qn-.07],[-.27,-.2,Qn-.07],[.27,-.2,Qn-.07]])M(new Pe(.05,N,.05),m.frame,cn,w,N/2,P);for(let w of[-.27,.27]){let P=M(new Pe(.04,.04,.66),m.frame,cn,w,.3,-.52);P.rotation.x=-.55}let ni=new Ve;Fn.add(ni),M(new Rn(.24,.24,.04,16),m.wood,ni,0,.5,0),M(new Rn(.03,.04,.5,8),m.frame,ni,0,.25,0),M(new Rn(.04,.035,.14,10),m.drink,ni,.06,.59,0);let ii=new Ve;Fn.add(ii);for(let w of[-1,1])M(new Rn(.024,.024,.008,12),m.glass,ii,w*.034,0,0).rotation.x=Math.PI/2;M(new Pe(.03,.006,.006),m.glass,ii,0,.004,0);let Ft=new Ve;Fn.add(Ft);let X=.15,ti=.22,an=.22;for(let w of[-1,1]){let P=new Ve;Ft.add(P),P.rotation.y=-w*an,M(new Pe(X,ti,.006),m.book,P,w*X/2,0,-.012),M(new Pe(X-.008,ti-.01,.016),m.page,P,w*(X/2-.004),0,0)}let mn=new Ve;Ft.add(mn),M(new Gi(X-.01,ti-.012),m.page,mn,(X-.01)/2,0,0);let Ct=new Ve;Fn.add(Ct),M(new Pe(.75,.28,.45),m.grill,Ct,0,.82,0),M(new Pe(.7,.03,.4),m.coals,Ct,0,.95,0);{let w=M(new Pe(.75,.42,.04),m.grill,Ct,0,1.12,.3);w.rotation.x=.55}for(let[w,P]of[[-.32,.18],[.32,.18],[-.32,-.18],[.32,-.18]])M(new Pe(.04,.7,.04),m.grill,Ct,w,.35,P);M(new Pe(.75,.02,.4),m.grill,Ct,0,.3,0);let zn=[0,1,2,3].map(w=>{let P=M(new ra(.018,.11,3,6),m.sausage,Fn);return P.userData.i=w,P}),Se=new Ve;Fn.add(Se);for(let w of[-1,1]){let P=M(new Pe(.012,.006,.34),m.steel,Se,w*.012,0,.17);P.rotation.y=-w*.035}let ce=M(new Rn(.12,.11,.028,18),m.frisbee,Fn),T=new Ve;T.name="car",i.add(T);let b=new Ht({color:pn("#6F8C9E"),roughness:.38,metalness:.35}),U=new Ht({color:pn("#1E2730"),roughness:.08,metalness:.6}),$=new Ht({color:pn("#24262A"),roughness:.8}),pt=new Ht({color:pn("#FFF4D8"),emissive:pn("#FFE9B8"),emissiveIntensity:.4}),at=new Ht({color:pn("#B3261E"),roughness:.4});M(new Pe(1.72,.55,3.95),b,T,0,.55,0),M(new Pe(1.74,.16,3.99),$,T,0,.32,0);{let w=M(new Pe(1.6,.06,1.05),b,T,0,.85,1.35);w.rotation.x=.12}M(new Pe(1.56,.5,2.15),U,T,0,1.06,-.45),M(new Pe(1.6,.07,2),b,T,0,1.33,-.52);for(let w of[-1,1])M(new Pe(.06,.5,.08),b,T,w*.79,1.06,.62),M(new Pe(.06,.5,.1),b,T,w*.79,1.06,-.4),M(new Pe(.06,.5,.12),b,T,w*.79,1.06,-1.48),M(new Pe(.3,.12,.04),pt,T,w*.6,.66,1.98),M(new Pe(.28,.12,.04),at,T,w*.62,.72,-1.98);let dt=[];for(let[w,P]of[[-.8,1.25],[.8,1.25],[-.8,-1.25],[.8,-1.25]]){let N=new Ve;N.position.set(w,.32,P),T.add(N),dt.push(N);let j=M(new Rn(.32,.32,.22,16),$,N);j.rotation.z=Math.PI/2;let ft=M(new Rn(.17,.17,.23,10),m.steel,N);ft.rotation.z=Math.PI/2}T.visible=!1;let tt=(()=>{let w=document.createElement("canvas");w.width=w.height=64;let P=w.getContext("2d"),N=P.createRadialGradient(32,32,0,32,32,32);return N.addColorStop(0,"rgba(0,0,0,0.55)"),N.addColorStop(.5,"rgba(0,0,0,0.3)"),N.addColorStop(1,"rgba(0,0,0,0)"),P.fillStyle=N,P.fillRect(0,0,64,64),new Cr(w)})(),ht=new Ii(new Gi(1,1).rotateX(-Math.PI/2),new ji({map:tt,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),6);ht.frustumCulled=!1,ht.renderOrder=1,i.add(ht);let Pt=new Ye,F=new R,mt=new Ti;function lt(){I.map(P=>[P.root,P.hips,P.H*.34,P.H*.3]).concat([[_.root,_.body,.55,.75]]).forEach(([P,N,j,ft],rt)=>{if(P.userData.hidden){ht.setMatrixAt(rt,u);return}N.getWorldPosition(F);let Wt=Math.max(0,F.y-P.position.y-.6),Xt=1/(1+Wt*1.5);mt.setFromEuler(new $i(0,P.rotation.y,0)),Pt.compose(new R(F.x,P.position.y+.012,F.z),mt,new R(j*Xt,1,ft*Xt)),ht.setMatrixAt(rt,Pt)}),T.visible?(Pt.compose(new R(T.position.x,T.position.y+.012,T.position.z),mt.setFromEuler(new $i(0,T.rotation.y,0)),new R(2.3,1,4.6)),ht.setMatrixAt(5,Pt)):ht.setMatrixAt(5,u),ht.instanceMatrix.needsUpdate=!0,ht.material.opacity=Xs}let Yt=(()=>{let w=document.createElement("canvas");w.width=w.height=32;let P=w.getContext("2d"),N=P.createRadialGradient(16,16,0,16,16,16);return N.addColorStop(0,"rgba(255,255,255,0.9)"),N.addColorStop(1,"rgba(255,255,255,0)"),P.fillStyle=N,P.fillRect(0,0,32,32),new Cr(w)})();function Lt(w,P,N,j){let ft=new Wn;ft.setAttribute("position",new Ke(new Float32Array(w*3),3));let rt=new Wr(ft,new Ar({size:P,map:Yt,transparent:!0,opacity:j,depthWrite:!1,color:pn(N)}));return rt.frustumCulled=!1,rt.userData.n=w,rt}let Bt=Lt(24,.1,"#FFFFFF",.5);G.add(Bt);let se=Lt(28,.45,"#D9D6D0",.38);Fn.add(se);let Ie=null,yt={};function Ae(w){Ie=w;let P=w.terr,N=P.z1-P.z0;w.roadZ=-(w.Dm/2+12)-3.4,w.famC=new R(w.Wm/2-2.5,0,w.Dm/2+2.2),w.carP=new R(w.Wm/2+3.3,0,-(w.Dm/2)-3.6),w.carF=new R(-w.Wm/2-2.6,0,-w.Dm/2-6),io.clear(),Vs=null,H.position.set(P.x0+1.25,P.y,P.z0+.5),L.position.set(P.x0+.6,0,P.z1+2.6),St.forEach((j,ft)=>j.position.set(L.position.x+.55+ft*.16,.07,L.position.z-.35+ft%2*.13)),Q.position.set(P.x0+.9,0,P.z1+.6),ye.forEach((j,ft)=>j.position.set(Q.position.x+1.55+ft*.2,.06,Q.position.z+.75+ft%2*.12)),de.position.set(Q.position.x-1.45,0,Q.position.z+.75),de.rotation.y=2.4,cn.position.set(P.x0+.9,P.y,P.z0+Math.min(.95,N/2-.2)),ni.position.set(cn.position.x+.75,P.y,cn.position.z+.1),Ct.position.set(P.x1-.6,P.y,P.z0+Math.min(1.75,N-.45)),zn.forEach((j,ft)=>{j.userData.home=new R(Ct.position.x-.18+ft*.12,Ct.position.y+.985,Ct.position.z+.02),j.rotation.set(Math.PI/2,0,0)}),yt.A=new R(P.x0-.6,0,P.z1+3),yt.B=new R(P.x1+2.2,0,P.z1+3.6),yt.dirAB=new R().subVectors(yt.B,yt.A).normalize(),yt.Wt=new R().lerpVectors(yt.A,yt.B,.5).add(new R(0,0,-.6)),yt.Dc=new R().lerpVectors(yt.B,yt.A,.42).add(new R(0,0,.9)),yt.Ad=new R().copy(yt.A).addScaledVector(yt.dirAB,.86)}let en=new Ti,Gt=new $i;function ln(w){w.root.rotation.set(0,w.root.rotation.y,0),w.hips.position.set(0,w.homeY,0),w.hips.rotation.set(0,0,0),w.torso.rotation.set(0,0,0),w.head.rotation.set(0,0,0),w.sh.forEach((P,N)=>P.rotation.set(.03,0,(N?1:-1)*.09)),w.el.forEach(P=>P.rotation.set(-.16,0,0)),w.hip.forEach(P=>P.rotation.set(0,0,0)),w.knee.forEach(P=>P.rotation.set(0,0,0)),w.ank.forEach(P=>P.rotation.set(0,0,0))}function Tn(w,P,N,j,ft){w.root.position.set(P,ft||0,N),w.root.rotation.set(0,j,0)}let gn=(w,P,N,j)=>Math.atan2(N-w,j-P),zs=new Ye,_s=new Ye,or=new Ti,ar=new R,Bi=new R,vi=new R,Cs=new R,vs=new R,Rs=new R,ys=new R,Ps=new R;function ds(w,P,N,j,ft,rt,Wt){w.parent.updateWorldMatrix(!0,!1),zs.copy(w.parent.matrixWorld).invert(),ar.copy(ft).applyMatrix4(zs);let Xt=w.position;Bi.subVectors(ar,Xt);let xt=Bi.length();xt<1e-6?Bi.set(0,-1,0):Bi.divideScalar(xt),xt=Math.min(Math.max(xt,Math.abs(N-j)+.001),(N+j)*.999);let Vt=(N*N-j*j+xt*xt)/(2*xt),Te=Math.sqrt(Math.max(0,N*N-Vt*Vt));vi.copy(rt).transformDirection(zs),vi.addScaledVector(Bi,-vi.dot(Bi)),vi.lengthSq()<1e-8&&vi.set(0,0,Wt?1:-1),vi.normalize(),Cs.copy(Xt).addScaledVector(Bi,Vt).addScaledVector(vi,Te),ar.copy(Xt).addScaledVector(Bi,xt),vs.subVectors(Xt,Cs).normalize(),Ps.subVectors(ar,Cs),Rs.copy(Ps).addScaledVector(vs,-Ps.dot(vs)),Rs.lengthSq()<1e-8&&Rs.copy(vi).negate(),Rs.normalize(),Wt&&Rs.negate(),ys.crossVectors(vs,Rs),_s.makeBasis(ys,vs,Rs),w.quaternion.setFromRotationMatrix(_s),or.copy(w.quaternion).invert(),Ps.normalize().applyQuaternion(or),P.quaternion.setFromUnitVectors(iy,Ps)}let hn=(w,P,N,j,ft)=>ft.set(P,N,j).applyAxisAngle(ys.set(0,1,0),w.root.rotation.y),kn=(w,P,N,j,ft)=>(w.torso.updateWorldMatrix(!0,!1),ft.set(P,N,j).applyMatrix4(w.torso.matrixWorld)),Ms=(w,P,N,j,ft)=>ft.set(P,N,j).applyAxisAngle(ys.set(0,1,0),w.root.rotation.y).add(w.root.position),Kn=new R,Nr=new R;function nn(w,P,N,j){let ft=P?1:-1;ds(w.sh[P],w.el[P],w.U,w.G,N,j||hn(w,ft*.55,-.45,-.7,Kn),!1)}function ks(w,P,N,j){ds(w.hip[P],w.knee[P],w.T,w.Sn,N,j||hn(w,0,.15,1,Nr),!0)}let Z=new Ti,v=new Ti,z=new $i;function st(w,P,N){w.knee[P].getWorldQuaternion(Z),Z.invert(),v.setFromEuler(z.set(N||0,w.root.rotation.y,0,"YXZ")),w.ank[P].quaternion.copy(Z).multiply(v)}let K=new R;function et(w,P,N,j,ft){w.hips.position.set(0,w.homeY+(P||0),N||0);for(let rt=0;rt<2;rt++)Ms(w,(rt?1:-1)*(w.H*.053+(j||0)),(ft||0)+w.ankleH,0,K),K.y=w.root.position.y+w.ankleH,ks(w,rt,K),st(w,rt,0)}function Ot(w,P,N){return w.el[P].updateWorldMatrix(!0,!1),N.set(0,-w.G,0).applyMatrix4(w.el[P].matrixWorld)}let ne=new R;function bt(w,P,N){w.torso.updateWorldMatrix(!0,!1),ne.copy(P),w.torso.worldToLocal(ne),ne.sub(w.head.position);let j=Math.max(-1.1,Math.min(1.1,Math.atan2(ne.x,ne.z))),ft=Math.max(-.6,Math.min(.75,-Math.atan2(ne.y,Math.hypot(ne.x,ne.z)))),rt=N==null?1:N;w.head.rotation.set(ft*rt,j*rt,0)}function Qt(w,P,N,j){let ft=(j?.62:.42)*N;for(let Wt=0;Wt<2;Wt++){let Xt=P+(Wt?Math.PI:0);w.hip[Wt].rotation.set(-Math.sin(Xt)*ft,0,0),w.knee[Wt].rotation.set((.12+(j?1.25:.75)*Math.max(0,Math.cos(Xt)))*N,0,0),w.ank[Wt].rotation.set(-.15*Math.max(0,-Math.sin(Xt))*N,0,0),w.sh[Wt].rotation.set(Math.sin(Xt)*ft*.9,0,(Wt?1:-1)*.1),w.el[Wt].rotation.set(-(j?.95:.3)*N-.1-(j?.25*Math.max(0,Math.sin(Xt)):0),0,0)}let rt=Math.cos(P*2);w.hips.position.y=w.homeY-w.legL*(j?.015:.008)*N+(rt*.5+.5)*w.H*(j?.03:.012)*N,w.torso.rotation.x=(j?.16:.04)*N,w.torso.rotation.y=Math.sin(P)*.08*N}function we(w,P,N){w.torso.rotation.z=Math.sin(P*.9+N)*.015,w.head.rotation.y=Math.sin(P*.5+N*2)*.25,w.sh[0].rotation.z=-.09-Math.sin(P*1.1+N)*.015,w.sh[1].rotation.z=.09+Math.sin(P*1.1+N)*.015}function He(w,P,N,j){w.hips.position.set(0,P+w.H*.055,0);for(let ft=0;ft<2;ft++)Ms(w,(ft?1:-1)*(w.H*.053+(j||.03)),w.ankleH,N,K),ks(w,ft,K,hn(w,0,.6,1,Nr)),st(w,ft,0)}let un=()=>{_.root.rotation.set(0,_.root.rotation.y,0),_.body.position.set(0,.36,0),_.body.rotation.set(0,0,0),_.head.rotation.set(0,0,0),_.jaw.rotation.set(0,0,0),_.legs.forEach(w=>{w.rotation.set(0,0,0),w.scale.set(1,1,1)}),_.tail.rotation.set(0,0,0),_.body.scale.set(1,1,1),_.head.position.set(0,.16,.36),_.eyes.forEach(w=>w.scl.y=.025)};function oe(w,P){let N=.75*P;_.legs[0].rotation.x=Math.sin(w)*N,_.legs[1].rotation.x=Math.sin(w+.4)*N,_.legs[2].rotation.x=-Math.sin(w)*N,_.legs[3].rotation.x=-Math.sin(w+.4)*N,_.body.rotation.x=Math.sin(w)*.08*P,_.body.position.y=.36+Math.abs(Math.sin(w))*.03*P;let j=[Math.cos(w),Math.cos(w+.4),-Math.cos(w),-Math.cos(w+.4)];_.legs.forEach((ft,rt)=>ft.scale.set(1,1-.32*P*Math.max(0,-j[rt]),1)),_.tail.rotation.x=.5+Math.sin(w*2)*.3}function Ze(){_.body.rotation.x=-.6,_.body.position.y=.3,_.body.position.z=.05,_.legs[0].rotation.x=.6,_.legs[1].rotation.x=.6,_.legs[2].rotation.x=-1,_.legs[3].rotation.x=-1,_.head.rotation.x=.5}function ei(w){let P=(w%9+9)%9,N=wn(on(P,5,5.8)),j=wn(on(P,7,7.8)),ft=Math.PI*(N+j),rt=Math.sin(ft*.5)**2;_.body.rotation.z=ft,_.body.position.y=.15+.08*rt;let Wt=P>5.8&&P<7?Math.sin((P-5.8)*9)*.35*Math.sin(Math.PI*on(P,5.8,7)):0,Xt=[-1.45,-1.35,-1.4,-1.5];_.legs.forEach((Vt,Te)=>{Vt.rotation.x=hs(Xt[Te],Te<2?-.5:.6,rt)+(Te%2?Wt:-Wt),Vt.rotation.z=Te<2?0:(Te===2?.3:-.3)*(1-rt)}),_.head.position.set(.02,0+.06*rt,.42),_.head.rotation.x=hs(.2,-.3,rt),_.head.rotation.z=.25;let xt=Math.max(0,Math.sin(Math.PI*on(P,2.5,2.8)))*.4;_.head.rotation.y=xt*.15,_.eyes.forEach(Vt=>Vt.scl.y=.004),_.body.scale.set(1+Math.sin(w*1.6)*.025,1+Math.sin(w*1.6)*.035,1),_.tail.rotation.x=-1.6+Math.sin(w*.7)*.06+Math.max(0,Math.sin(Math.PI*on(P,3.6,4)))*.5}function En(w){_.body.rotation.x=-.5*w,_.legs[0].rotation.x=-1*w,_.legs[1].rotation.x=-1*w,_.legs[2].rotation.x=.8*w,_.legs[3].rotation.x=.8*w,_.head.rotation.x=-.25*w,_.tail.rotation.x=.2}let In=4*.34*Math.sin(.75);function si(w){if(w<=0)return;let P=[.6,.6,-1,-1];_.body.rotation.x=hs(_.body.rotation.x,-.6,w),_.body.position.y=hs(_.body.position.y,.3,w),_.body.position.z=hs(_.body.position.z,.05,w),_.legs.forEach((N,j)=>N.rotation.x=hs(N.rotation.x,P[j],w)),_.head.rotation.x=hs(_.head.rotation.x,.5,w)}let he=w=>(_.head.updateWorldMatrix(!0,!1),w.set(0,-.055,.2).applyMatrix4(_.head.matrixWorld)),Ci=w=>w.set(Math.sin(_.root.rotation.y),0,Math.cos(_.root.rotation.y)),je=(w,P,N,j)=>{_.root.position.set(w,P,N),_.root.rotation.set(0,j,0)},fe=new R,ge=new R,bn=new R,An=new R,$n=new R,Me=new R,xi=new Ti,Wi=new $i,jn=new R(0,1,0);function Si(w,P,N,j,ft,rt){w.position.lerpVectors(P,N,.5),w.up.copy(rt||jn),w.lookAt(N),w.scale.set(j,ft,P.distanceTo(N))}function Is(w){let P=Ie.terr,N=H.position.x,j=H.position.z;[[E.dad,-.42,0],[E.mom,.43,1]].forEach(([Zt,_n,Cn])=>{Tn(Zt,N+_n,j-.04,Cn?-.1:.06,P.y),He(Zt,nt,.5,.02),Zt.torso.rotation.x=-.14;let yi=wn(Math.sin(w*.55+Cn*2.2)*3-2),ns=Zt.torsoL+Zt.neckL+Zt.headD/2;kn(Zt,0,hs(Zt.torsoL*.7,ns-Zt.headD*.48,yi),hs(Zt.td/2+.13,Zt.td/2+Zt.headD*.42+.04,yi),fe);let zi=Y[Cn];zi.position.copy(fe),Zt.torso.getWorldQuaternion(xi),zi.quaternion.copy(xi).multiply(or.setFromEuler(Wi.set(.14+yi*.55,0,0))),zi.updateMatrixWorld(),nn(Zt,0,ge.set(-.068,-.005,-.008).applyMatrix4(zi.matrixWorld),hn(Zt,-.3,-1,-.2,Kn)),nn(Zt,1,bn.set(.068,-.005,-.008).applyMatrix4(zi.matrixWorld),hn(Zt,.3,-1,-.2,Kn)),Zt.head.rotation.set(-.02-yi*.18,Math.sin(w*.3+Cn)*.25*(1-yi)+(Cn?-.12:.12),0),Zt.root.updateMatrixWorld(!0),fe.setFromMatrixPosition(Zt.hip[0].matrixWorld).add(An.setFromMatrixPosition(Zt.hip[1].matrixWorld)).multiplyScalar(.5),ge.setFromMatrixPosition(Zt.knee[0].matrixWorld).add(An.setFromMatrixPosition(Zt.knee[1].matrixWorld)).multiplyScalar(.5),bn.setFromMatrixPosition(Zt.ank[0].matrixWorld).add(An.setFromMatrixPosition(Zt.ank[1].matrixWorld)).multiplyScalar(.5);let Ds=hn(Zt,0,0,1,$n),fs=Zt.H*.09;fe.y+=fs*.62,fe.addScaledVector(Ds,.02),ge.y+=fs*.62,ge.addScaledVector(Ds,fs*.45),bn.addScaledVector(Ds,fs*.62),bn.y=P.y+.14;let ps=hn(Zt,1,0,0,Me);ct(ut[Cn],[fe,ge,bn],ps,Zt.H*.3,.16)});let ft=L.position,rt=E.kid2,Wt=.75,Xt=ft.x+Math.sin(Wt)*.68,xt=ft.z+Math.cos(Wt)*.68;Tn(rt,Xt,xt,gn(Xt,xt,ft.x,ft.z)),et(rt,-.015,0,.03),rt.torso.rotation.x=.12;for(let Zt=0;Zt<2;Zt++){let _n=Math.max(0,Math.sin(w*5+Zt*Math.PI)),Cn=gn(ft.x,ft.z,Xt,xt)+(Zt?.3:-.3),yi=.6+(Zt?.04:-.02),ns=Math.sqrt(.42*.42-(yi-.42)*(yi-.42))+.035+_n*.07;nn(rt,Zt,fe.set(ft.x+Math.sin(Cn)*ns,yi+_n*.02,ft.z+Math.cos(Cn)*ns),hn(rt,(Zt?1:-1)*.5,-1,-.3,Kn))}bt(rt,fe.set(ft.x,.8,ft.z));let Vt=E.kid1,Te=ft.x+2.1,Re=ft.z+.6,sn=ft.x+4.3,Oe=ft.z+1.7,Gn=4,Dn=.36,We=.66,Ce=Zt=>{Tn(Vt,Te,Re,gn(Te,Re,sn,Oe));let _n=Math.sin(Math.PI*on(Zt,.78,.98));et(Vt,-Vt.legL*.32*_n,-.12*_n,.03),Vt.torso.rotation.x=.85*_n;let Cn=wn(on(Zt,0,.3))*(1-wn(on(Zt,.3,.38))),yi=wn(on(Zt,.3,.38)),ns=wn(on(Zt,.38,.6));Vt.torso.rotation.y=-.35*Cn+.3*yi*(1-ns);let zi=Vt.torsoL;_n>.01?(Ms(Vt,-.14,.09,.32,fe),ge.copy(fe),kn(Vt,-.16,Vt.torsoL*.35,.12,bn),fe.lerpVectors(bn,ge,wn(_n*1.3))):(kn(Vt,-.17,zi*.38,.12,ge),kn(Vt,-.2,zi*1.12,-.16,bn),kn(Vt,-.14,zi*.95,.38,An),kn(Vt,-.1,zi*.45,.3,$n),Zt<.3?fe.lerpVectors(ge,bn,Cn):Zt<.38?fe.lerpVectors(bn,An,yi):Zt<.6?fe.lerpVectors(An,$n,wn(on(Zt,.38,.5))).lerp(ge,wn(on(Zt,.5,.6))):fe.copy(ge)),nn(Vt,0,fe,hn(Vt,-.8,-.5,-.3,Kn)),kn(Vt,.16,zi*.42+.1*Cn,.14+.15*Cn,Me),nn(Vt,1,Me,hn(Vt,.8,-.5,-.3,Kn)),bt(Vt,Me.set(sn,.6,Oe),1-_n*.5)},xn=Zt=>{let _n=Math.sin(Math.PI*on(Zt,We-.14,We+.14));je(sn,_n*.5,Oe,gn(sn,Oe,Te,Re)),_n>0?En(_n):(Ze(),_.tail.rotation.x=.6+Math.sin(w*7)*.35),_.jaw.rotation.x=.35*Math.sin(Math.PI*on(Zt,We-.08,We+.06))},Sn=(w/Gn%1+1)%1,Ln=w-Sn*Gn;Ce(Dn),Ot(Vt,0,fe);let rn=fe.clone();xn(We),he(ge);let ci=ge.clone();if(Ce(Sn),xn(Sn),ot.visible=!0,ot.scale.setScalar(1),Sn>=.9||Sn<Dn)Ot(Vt,0,ot.position),Sn>=.9&&ot.scale.setScalar(wn(on(Sn,.9,.95)));else if(Sn<We){let Zt=on(Sn,Dn,We);ot.position.lerpVectors(rn,ci,Zt),ot.position.y+=Math.sin(Zt*Math.PI)*.55}else Sn<.8?(he(ot.position),ot.scale.setScalar(1-wn(on(Sn,.72,.8)))):ot.visible=!1;let _i=Bt.geometry.attributes.position.array,bi=Bt.userData.n;for(let Zt=0;Zt<bi;Zt++){let _n=Y[Zt%2].position,Cn=(w*.45+Zt/bi)%1;_i[Zt*3]=_n.x+Math.sin(w*2+Zt)*.04*Cn,_i[Zt*3+1]=_n.y+.07+Cn*.38,_i[Zt*3+2]=_n.z+Math.cos(w*1.7+Zt)*.03*Cn}Bt.geometry.attributes.position.needsUpdate=!0}function xr(w){let P=Ie.terr;je(P.x1-1,P.y,P.z0+1.45,1.9),ei(w);let N=Q.position,j=N.z+.38,ft=(rn,ci)=>{let _i=j+.1+rn.T*.35;Tn(rn,ci,_i+rn.T*.34,Math.PI);let bi=rn.H*.035;rn.hips.position.set(0,bi+rn.T*.92,0);for(let Zt=0;Zt<2;Zt++)Ms(rn,(Zt?1:-1)*rn.H*.06,0,-(rn.Sn*.97-rn.T*.36),fe),fe.y=bi+.015,ks(rn,Zt,fe,hn(rn,0,-.35,1,Nr)),st(rn,Zt,Math.PI*.92);rn.torso.rotation.x=.7},rt=E.dad,Wt=E.mom;ft(rt,N.x+.42);let Xt=w*.8%1,xt=Math.sin(Xt*Math.PI*2);fe.set(N.x+.32+xt*.03,.2+Math.max(0,xt)*.07,N.z+.06-xt*.06),ge.set(0,.09+Math.max(0,-xt)*.04,.13).add(fe),Ge.position.copy(ge),Ge.up.set(0,0,-1),Ge.lookAt(fe),Ge.rotateX(-Math.PI/2),Ge.updateMatrixWorld(),nn(rt,0,bn.set(0,.015,0).applyMatrix4(Ge.matrixWorld)),nn(rt,1,An.set(N.x+.75,.2,j-.02),hn(rt,.9,-.3,-.3,Kn)),bt(rt,fe),ft(Wt,N.x+.98-.2);let Vt=(w*.35+.3)%1,Te=wn(on(Vt,.1,.45))*(1-wn(on(Vt,.85,1)));$n.set(N.x+.75,hs(.42,.17,Te),hs(j+.02,N.z+.08,Te)),Ue.position.copy($n),nn(Wt,0,fe.copy($n).add(ge.set(.075,.03,.01)),hn(Wt,-.9,-.4,-.3,Kn)),nn(Wt,1,fe.copy($n).add(ge.set(-.075,.03,.01)),hn(Wt,.9,-.4,-.3,Kn)),bt(Wt,$n);let Re=P.x1+2,sn=P.z1+3.2,Oe=1.6,Gn=.72,Dn=w*Gn,We=w*Gn-.6,Ce=E.kid1,xn=E.kid2;Tn(Ce,Re+Math.cos(Dn)*Oe,sn+Math.sin(Dn)*Oe,Math.atan2(-Math.sin(Dn),Math.cos(Dn))),Qt(Ce,Dn*Oe/(4*Ce.legL*Math.sin(.62*.9))*2*Math.PI,.9,!0),Tn(xn,Re+Math.cos(We)*(Oe+.6),sn+Math.sin(We)*(Oe+.6),Math.atan2(-Math.sin(We),Math.cos(We))),Qt(xn,We*(Oe+.6)/(4*xn.legL*Math.sin(.62))*2*Math.PI+1,1,!0),$e.position.set(Re+2.2+Math.sin(w*.7)*.6,5.2+Math.sin(w*1.1)*.35,sn-2.2+Math.cos(w*.6)*.4),$e.rotation.set(-.35+Math.sin(w*1.3)*.1,-.5,Math.sin(w*.9)*.22),$e.updateMatrixWorld(),ge.set(0,-.12,.02).applyMatrix4($e.matrixWorld),Ce.root.updateMatrixWorld(!0),fe.setFromMatrixPosition(Ce.sh[1].matrixWorld),bn.subVectors(ge,fe).normalize(),An.copy(fe).addScaledVector(bn,Ce.U+Ce.G*.92),nn(Ce,1,An,hn(Ce,.6,-.8,.1,Kn)),bt(Ce,ge,.8),bt(xn,$e.position,.6),Ot(Ce,1,fe);let Sn=Pn.geometry.attributes.position.array,Ln=fe.distanceTo(ge);for(let rn=0;rn<_e;rn++){let ci=rn/(_e-1);Sn[rn*3]=hs(fe.x,ge.x,ci),Sn[rn*3+1]=hs(fe.y,ge.y,ci)-Math.sin(ci*Math.PI)*Ln*.05,Sn[rn*3+2]=hs(fe.z,ge.z,ci)}Pn.geometry.attributes.position.needsUpdate=!0,bn.set(0,-.75,0).applyMatrix4($e.matrixWorld),tn.forEach((rn,ci)=>{let _i=rn.geometry,bi=_i.userData.base,Zt=_i.attributes.position.array;for(let _n=0;_n<Zt.length;_n+=3){let Cn=-bi[_n+1]/1.8;Zt[_n]=bi[_n]+Math.sin(w*6+Cn*6+ci)*.18*Cn,Zt[_n+2]=Math.cos(w*5+Cn*5+ci)*.12*Cn}_i.attributes.position.needsUpdate=!0,rn.position.copy(bn).add($n.set(ci?.03:-.03,0,0)),rn.rotation.set(0,-.6,.35+Math.sin(w*1.5+ci)*.12)})}function Ur(w){let P=Ie.terr,N=E.mom,j=cn.position;Tn(N,j.x,j.z-.1,0,P.y),N.hips.position.set(0,Qn+N.H*.05,0),N.torso.rotation.x=-(Math.PI/2-Yn)-.06;for(let We=0;We<2;We++){let Ce=We?1:-1,xn=We===1;Ms(N,Ce*N.H*.06,0,xn?.5:.72,fe),fe.y=P.y+Qn+(xn?N.ankleH:N.ankleH*1.6),ks(N,We,fe,hn(N,Ce*.15,1,.3,Nr)),st(N,We,xn?0:-.9)}let ft=N.torsoL+N.neckL+N.headD/2,rt=Math.sin(w*1.2)*.004;kn(N,.02,N.torsoL*.82+rt,N.td/2+.26,fe),kn(N,0,ft+N.headD*.06,N.headD*.43,ge),Ft.position.copy(fe),bn.subVectors(ge,fe).normalize(),N.torso.updateWorldMatrix(!0,!1),An.set(0,1,0).transformDirection(N.torso.matrixWorld),An.addScaledVector(bn,-An.dot(bn)).normalize(),$n.crossVectors(An,bn),_s.makeBasis($n,An,bn),Ft.quaternion.setFromRotationMatrix(_s),Ft.updateMatrixWorld();let Wt=w/6%1,Xt=wn(on(Wt,.82,.97));if(mn.visible=Xt>0&&Xt<1,mn.rotation.set(0,-an-Xt*(Math.PI-2*an),0),mn.position.set(0,0,.012+Math.sin(Xt*Math.PI)*.01),nn(N,0,fe.set(X*.88,-ti*.32,-.03).applyMatrix4(Ft.matrixWorld),hn(N,-.35,-1,-.15,Kn)),nn(N,1,fe.set(-X*.88,-ti*.32,-.03).applyMatrix4(Ft.matrixWorld),hn(N,.35,-1,-.15,Kn)),Xt>0&&Xt<1){let We=Math.sin(Math.PI*on(Xt,0,.7));fe.set(X*.88,-ti*.32,-.03).applyMatrix4(Ft.matrixWorld),ge.set(X-.03,ti*.18,.03).applyMatrix4(mn.matrixWorld),nn(N,0,Me.lerpVectors(fe,ge,We),hn(N,-.35,-1,-.15,Kn))}bt(N,Ft.position),N.head.updateWorldMatrix(!0,!1),ii.position.set(0,N.headD*.06,N.headD*.5).applyMatrix4(N.head.matrixWorld),N.head.getWorldQuaternion(ii.quaternion);let xt=E.dad,Vt=Ct.position;Tn(xt,Vt.x-.05,Vt.z-.6,0,P.y),et(xt,-.01,0,.04),xt.torso.rotation.x=.16;let Te=w/2.2%1,Re=(Math.floor(w/2.2)%4+4)%4,sn=Math.sin(Math.PI*on(Te,.25,.75));zn.forEach((We,Ce)=>{We.position.copy(We.userData.home),We.rotation.set(Math.PI/2,0,Ce===Re?Math.PI*wn(on(Te,.3,.7))*0:0)});let Oe=zn[Re];fe.copy(Oe.userData.home),fe.y+=sn*.09,Oe.position.copy(fe),Oe.rotation.set(Math.PI/2+Math.PI*wn(on(Te,.3,.7)),0,0),ge.copy(fe).add(bn.set(.04,.15,-.28)),Se.position.copy(ge),Se.up.set(0,1,0),Se.lookAt(fe),nn(xt,0,ge,hn(xt,-.8,-.6,-.2,Kn)),kn(xt,.2,xt.torsoL*.12,.05,An),nn(xt,1,An,hn(xt,1,-.1,-.4,Kn)),bt(xt,fe);let Gn=se.geometry.attributes.position.array,Dn=se.userData.n;for(let We=0;We<Dn;We++){let Ce=(w*.3+We/Dn)%1;Gn[We*3]=Vt.x+Math.sin(w+We*1.3)*.1+Ce*.6,Gn[We*3+1]=Vt.y+1+Ce*2.4,Gn[We*3+2]=Vt.z+Math.cos(w*.8+We)*.1+Ce*.2}se.geometry.attributes.position.needsUpdate=!0,qi(w)}let zt={CYC:9,R1:.6,C1:2,R2:3.2,C2:4.45,RUN:4.85,GIVE:6.7,TAKE:7.3,BACK:7.6},Eo=(w,P)=>hn(w,0,0,.1,P);function Mn(w,P,N,j){let ft=w.torsoL,rt=wn(on(P,N-.6,N-.12)),Wt=wn(on(P,N-.12,N)),Xt=wn(on(P,N,N+.35)),xt=wn(on(P,N+.35,N+.9));return kn(w,-.08,ft*.55,.26,bn),kn(w,.16,ft*.62,.2,An),kn(w,-.26,ft*.7,.38,$n),kn(w,-.34,ft*.72,.18,Me),j.copy(bn).lerp(An,rt).lerp($n,Wt).lerp(Me,Xt).lerp(bn,xt),w.torso.rotation.y+=.45*rt-.75*Wt*(1-xt),j}let li=new R,Li=new R,Hn=new R;function On(w,P){let N=E.kid1,j=E.kid2,ft=yt.A,rt=yt.B;Tn(N,ft.x,ft.z,gn(ft.x,ft.z,rt.x,rt.z));let Wt=Math.sin(Math.PI*on(w,zt.GIVE-.3,zt.TAKE+.6));et(N,-N.legL*.3*Wt,-.1*Wt,.04),N.torso.rotation.x=.7*Wt,Wt>.01?(he(li),Ci(Li),li.addScaledVector(Li,.1),Eo(N,Li),Hn.copy(li).sub(Li),kn(N,-.1,N.torsoL*.5,.25,Li),Hn.lerpVectors(Li,Hn,wn(Wt*1.4)),nn(N,0,Hn)):nn(N,0,Mn(N,w<zt.CYC/2?w:w-zt.CYC,zt.R1,li)),kn(N,.2,N.torsoL*.08,.07,Li),nn(N,1,Li,hn(N,.5,-.2,-1,Kn)),Tn(j,rt.x,rt.z,gn(rt.x,rt.z,ft.x,ft.z)),et(j,-.006,0,.03);let Xt=wn(on(w,zt.C1-.6,zt.C1-.1))*(1-wn(on(w,zt.C1+.2,zt.C1+.7)));w<zt.C1+.7&&Xt>.001?(kn(j,-.08,j.torsoL*.55,.26,li),kn(j,-.12,j.torsoL*.85,.36,Li),nn(j,0,Hn.lerpVectors(li,Li,Xt)),kn(j,.12,j.torsoL*.8,.34,Li),kn(j,.14,j.torsoL*.4,.1,li),nn(j,1,Hn.lerpVectors(li,Li,Xt))):(nn(j,0,Mn(j,w,zt.R2,li)),kn(j,.19,j.torsoL*.1,.08,Li),nn(j,1,Li,hn(j,.5,-.2,-1,Kn)));let xt=yt.Wt,Vt=yt.Dc,Te=yt.Ad,Re=P;if(Re<zt.R2){let sn=wn(Re/.8);je(xt.x,0,xt.z,Xh(gn(Te.x,Te.z,xt.x,xt.z),gn(xt.x,xt.z,rt.x,rt.z),sn)),Ze(),_.tail.rotation.x=.6+Math.sin(Gs*6)*.35}else if(Re<zt.RUN){let sn=wn(on(Re,zt.R2,zt.C2-.25));li.lerpVectors(xt,Vt,sn);let Oe=Math.sin(Math.PI*on(Re,zt.C2-.35,zt.C2+.35)),Gn=Xh(gn(xt.x,xt.z,rt.x,rt.z),gn(xt.x,xt.z,Vt.x,Vt.z),wn(on(Re,zt.R2,zt.R2+.35)));je(li.x,Oe*.45,li.z,Xh(Gn,gn(Vt.x,Vt.z,rt.x,rt.z),wn(on(Re,zt.C2-.6,zt.C2-.3)))),Oe>0?En(Oe):(oe(sn*xt.distanceTo(Vt)/In*2*Math.PI,1),si(1-wn(on(Re,zt.R2,zt.R2+.35)))),_.jaw.rotation.x=.35*Math.sin(Math.PI*on(Re,zt.C2-.3,zt.C2+.05))}else if(Re<zt.GIVE){let sn=wn(on(Re,zt.RUN,zt.GIVE));li.lerpVectors(Vt,Te,sn),je(li.x,0,li.z,Xh(gn(Vt.x,Vt.z,Te.x,Te.z),gn(Te.x,Te.z,ft.x,ft.z),wn(on(sn,.8,1)))),oe(sn*Vt.distanceTo(Te)/In*2*Math.PI,1-wn(on(sn,.85,1))),_.jaw.rotation.x=.12}else if(je(Te.x,0,Te.z,gn(Te.x,Te.z,ft.x,ft.z)),_.body.position.y=.34,_.head.rotation.x=-.1,_.jaw.rotation.x=Re<zt.TAKE?.12:.3,_.tail.rotation.x=.6+Math.sin(Gs*8)*.4,Re>zt.BACK){let sn=wn(on(Re,zt.BACK,zt.CYC-.35)),Oe=wn(on(Re,zt.CYC-.45,zt.CYC));li.lerpVectors(Te,xt,sn),un(),je(li.x,0,li.z,gn(Te.x,Te.z,xt.x,xt.z)),Oe>0?(Ze(),_.body.rotation.x*=Oe,_.body.position.y=hs(.36,.3,Oe),_.body.position.z=.05*Oe,_.legs.forEach(Gn=>Gn.rotation.x*=Oe),_.head.rotation.x*=Oe):oe(sn*Te.distanceTo(xt)/In*2*Math.PI,1-wn(on(Re,zt.CYC-.7,zt.CYC-.35))*.5),_.jaw.rotation.x=0,_.tail.rotation.x=.6+Math.sin(Gs*6)*.35}}let Gs=0;function qi(w){Gs=w;let P=zt.CYC,N=(w%P+P)%P,j=new R,ft=new R,rt=E.kid1,Wt=E.kid2,Xt=(Re,sn)=>Ot(Re,0,sn).add(Eo(Re,fe)),xt=Re=>(he(Re),Re.add(Ci(fe).multiplyScalar(.1))),Vt=(Re,sn,Oe,Gn,Dn)=>{ce.position.lerpVectors(Re,sn,Oe),ce.position.y+=Math.sin(Oe*Math.PI)*Gn,ge.subVectors(sn,Re),ge.set(-ge.z,0,ge.x).normalize(),ce.position.addScaledVector(ge,Math.sin(Oe*Math.PI)*Dn)};N<zt.R1||N>=zt.TAKE?(On(N,N),Xt(rt,ce.position)):N<zt.C1?(On(zt.R1,zt.R1),Xt(rt,j),On(zt.C1,zt.C1),Xt(Wt,ft),On(N,N),Vt(j,ft,1-Math.pow(1-on(N,zt.R1,zt.C1),1.25),.7,.5)):N<zt.R2?(On(N,N),Xt(Wt,ce.position)):N<zt.C2?(On(zt.R2,zt.R2),Xt(Wt,j),On(zt.C2,zt.C2),xt(ft),On(N,N),Vt(j,ft,1-Math.pow(1-on(N,zt.R2,zt.C2),1.25),.8,-.4)):(On(N,N),xt(ce.position));let Te=N>=zt.R1&&N<zt.C1||N>=zt.R2&&N<zt.C2;ce.rotation.set(Te?.12*Math.sin(w*3):0,Te?w*18:0,Te?.1:0),bt(rt,ce.position,N>=zt.R1+.1&&N<zt.GIVE-.4?.8:1),bt(Wt,ce.position,.9)}let Fl=14,io=new Map,Vs=null;function Hs(w,P,N,j,ft,rt){let Wt=w.x.toFixed(2)+w.z.toFixed(2)+P.x.toFixed(2)+P.z.toFixed(2)+N,Xt=io.get(Wt);if(!Xt){let xt=Ie.Wm/2+2+N*.3,Vt=Ie.Dm/2+2.3+N*.3;Xt=new oa([w.clone(),new R((w.x+xt)/2,0,Vt),new R(xt,0,Ie.Dm/2+.6),new R(xt,0,-Ie.Dm/2-.8),P.clone()],!1,"centripetal"),Xt.arcLengthDivisions=80,Xt.userData={len:Xt.getLength()},io.set(Wt,Xt)}return j>0?(Xt.getPointAt(Math.min(1,j),ft),rt&&Xt.getTangentAt(Math.min(1,j),rt)):(ft.copy(w),rt&&Xt.getTangentAt(0,rt)),ft.y=0,Xt.userData.len}let Yi=new R,Ws={dad:.15,mom:.75,kid1:.45,kid2:1.05},Fr=(w,P,N)=>N.set(w,0,P).applyAxisAngle(ys.set(0,1,0),T.rotation.y).add(T.position),Ol=()=>[[E.dad,-.27,-.2,.95,.35,0,2.4],[E.mom,.27,-.24,.95,-.5,.15,2.35],[E.kid1,-.28,.22,.95,-.62,.3,2.6],[E.kid2,.2,.2,.95,-.45,.4,2.55]];function so(w,P){let N=Ie.famC,j=.28,ft=Math.cos(j),rt=Math.sin(j),Wt=(Ce,xn,Sn)=>Sn.set(N.x+Ce*ft+xn*rt,0,N.z-Ce*rt+xn*ft);T.visible=!0,T.position.copy(Ie.carP),T.rotation.set(0,Math.PI,0),dt.forEach(Ce=>Ce.rotation.set(0,0,0));let Xt=P.famGo,xt=Xt*Fl,Vt=Ol(),Te=0,Re=new R,sn=new R;Vt.forEach(([Ce,xn,Sn,Ln,rn,ci,_i])=>{Wt(xn,Sn,Re),Fr(Ln+.55,rn,sn);let bi=ci+Hs(Re,sn,Ws[Ce.name],0,Me)/_i;Te=Math.max(Te,bi),Ce.root.userData.hidden=Xt>0&&xt>bi+.25});let Oe=Wt(.72,.36,new R),Gn=Fr(1.4,-.55,new R),Dn=.3+Hs(Oe,Gn,1.3,0,Me)/3;Te=Math.max(Te,Dn+.4);let We=Te+.9;if(Xt<=0){Vt.forEach(([Ce,xn,Sn],Ln)=>{Wt(xn,Sn,Me),Tn(Ce,Me.x,Me.z,j+(Ln===0?.12:Ln===1?-.12:0)),we(Ce,w,Ln),Ce.head.rotation.y*=.4}),je(Oe.x,0,Oe.z,j-.35),Ze(),_.tail.rotation.x=.6+Math.sin(w*6)*.35,_.head.rotation.y=Math.sin(w*.7)*.3,_.root.userData.hidden=!1,Sa(w);return}Vt.forEach(([Ce,xn,Sn,Ln,rn,ci,_i],bi)=>{Wt(xn,Sn,Re),Fr(Ln+.55,rn,sn);let Zt=Hs(Re,sn,Ws[Ce.name],0,Me),_n=Math.max(0,Math.min(Zt,(xt-ci)*_i));if(Hs(Re,sn,Ws[Ce.name],Zt>0?_n/Zt:1,Me,Yi),xt<ci){Tn(Ce,Me.x,Me.z,j),we(Ce,w,bi);return}if(_n>=Zt){Tn(Ce,Me.x,Me.z,gn(Me.x,Me.z,T.position.x,T.position.z));let Cn=qh((xt-ci-Zt/_i)/.25);et(Ce,-Ce.legL*.35*Cn,-.08*Cn,.03),Ce.torso.rotation.x=.5*Cn;return}Tn(Ce,Me.x,Me.z,Math.atan2(Yi.x,Yi.z)),Qt(Ce,_n/(4*Ce.legL*Math.sin(_i>2?.62:.42))*2*Math.PI,1,_i>2)});{let Ce=Hs(Oe,Gn,1.3,0,Me),xn=Math.max(0,Math.min(Ce,(xt-.3)*3));if(Hs(Oe,Gn,1.3,xn/Ce,Me,Yi),xn<Ce)je(Me.x,0,Me.z,Math.atan2(Yi.x,Yi.z)),oe(w*12,1);else{let Sn=qh((xt-Dn)/.4);Fr(1.4-.9*Sn,-.55,Me),je(Me.x,Math.sin(Sn*Math.PI)*.45+Sn*.2,Me.z,T.rotation.y-Math.PI/2),En(Math.sin(Sn*Math.PI))}_.root.userData.hidden=xt>Dn+.4}if(xt>We){let Ce=xt-We,xn=1.5*Math.min(Ce,3.7)**2+Math.max(0,Ce-3.7)*11.1;if(!Vs){let Ln=Ie.carP,rn=Ie.roadZ+1.05;Vs=new oa([Ln.clone(),new R(Ln.x,0,rn+4.5),new R(Ln.x-1.2,0,rn+1.6),new R(Ln.x-4.5,0,rn),new R(Ln.x-90,0,rn)],!1,"centripetal"),Vs.arcLengthDivisions=120,Vs.userData={len:Vs.getLength()}}let Sn=Math.min(1,xn/Vs.userData.len);Vs.getPointAt(Sn,T.position),Vs.getTangentAt(Sn,Yi),T.rotation.set(0,Math.atan2(Yi.x,Yi.z),0),dt.forEach(Ln=>Ln.rotation.x=xn/.32),T.visible=xn<75}}function Sa(w){let P=E.dad,N=E.mom,j=E.kid1,ft=E.kid2;i.updateMatrixWorld(!0);let rt=Math.sin(w*1.1)*.004;nn(P,1,kn(N,.07,N.torsoL*.86+rt,-.08,fe),hn(P,.3,-.6,-1,Kn)),nn(P,0,kn(j,-.05,j.torsoL*.93,0,fe),hn(P,-.8,-.5,-.3,Kn)),nn(N,0,kn(P,.06,P.torsoL*.35,-.1,fe),hn(N,-.2,-.6,-1,Kn)),nn(N,1,kn(ft,.06,ft.torsoL*.93,0,fe),hn(N,.8,-.5,-.3,Kn)),j.root.updateMatrixWorld(!0),ft.root.updateMatrixWorld(!0),fe.setFromMatrixPosition(j.sh[1].matrixWorld),ge.setFromMatrixPosition(ft.sh[0].matrixWorld),bn.lerpVectors(fe,ge,.5),bn.y=Math.min(fe.y-j.U-j.F*.6,ge.y-ft.U-ft.F*.5),bn.addScaledVector(hn(j,0,0,1,An),.06),nn(j,1,$n.copy(bn).add(An.set(-.025,0,0)),hn(j,.6,-.6,-.4,Kn)),nn(ft,0,$n.copy(bn).add(An.set(.025,0,0)),hn(ft,-.6,-.6,-.4,Kn))}let Xs=1;function ba(w,P){if(!Ie)return;let N=P.life,j=P.fam>.001&&P.famGo<.999,ft=N>.001?"life":j?"fam":null,rt=!!P.car&&ft!=="fam";if(i.visible=!!ft||rt,T.visible=rt&&!P.carOff,T.visible&&(T.position.copy(Ie.carF),T.rotation.set(0,Math.PI,0),dt.forEach(Xt=>Xt.rotation.set(0,0,0))),I.concat([_]).forEach(Xt=>Xt.root.userData.hidden=!ft||!!(P.peopleOff&&ft==="life")),Object.entries(D).forEach(([Xt,xt])=>xt.visible=ft==="life"&&P.scene===Xt&&!P.peopleOff),!ft&&!rt)return!1;if(!ft)return i.updateMatrixWorld(!0),[[l.cap,o],[l.sph,a],[l.cyl,c]].forEach(([Xt,xt])=>{Xt.forEach(Vt=>xt.setMatrixAt(Vt.idx,u)),xt.instanceMatrix.needsUpdate=!0}),lt(),!0;A.forEach(Xt=>{let xt=P.scene==="winter"&&ft==="life"?Xt.hat:Xt.base;Xt.p.color.equals(xt)||(Xt.p.color.copy(xt),a.setColorAt(Xt.p.idx,xt),a.instanceColor.needsUpdate=!0)}),I.forEach(ln),un(),Xs=ft==="life"?wn(N/.5):1,ft==="fam"?so(w,P):P.scene==="winter"?Is(w):P.scene==="spring"?xr(w):P.scene==="summer"&&Ur(w),i.updateMatrixWorld(!0);let Wt=(Xt,xt)=>{for(let Vt of Xt){if(Vt.owner&&Vt.owner.userData.hidden){xt.setMatrixAt(Vt.idx,u);continue}h.compose(Vt.off,Vt.rot?d.setFromEuler(Vt.rot):d.identity(),Vt.scl),p.multiplyMatrices(Vt.node.matrixWorld,h),xt.setMatrixAt(Vt.idx,p)}xt.instanceMatrix.needsUpdate=!0};return Wt(l.cap,o),Wt(l.sph,a),Wt(l.cyl,c),lt(),r.transparent=Xs<.999,r.opacity=Xs,!0}return{group:i,layout:Ae,update:ba,setShadows(w){o.castShadow=a.castShadow=c.castShadow=w},heights(){i.updateMatrixWorld(!0);let w={};return I.forEach(P=>{P.head.updateWorldMatrix(!0,!1);let N=fe.set(0,P.headD*.52,0).applyMatrix4(P.head.matrixWorld).y;w[P.name]=+(N-P.root.position.y).toFixed(3)}),_.body.updateWorldMatrix(!0,!1),w.dog=+(fe.set(0,.125,0).applyMatrix4(_.body.matrixWorld).y-_.root.position.y).toFixed(3),w},points(){i.updateMatrixWorld(!0);let w={},P=N=>{let j=new R;return N.getWorldPosition(j),[+j.x.toFixed(3),+j.y.toFixed(3),+j.z.toFixed(3)]};return I.forEach(N=>{w[N.name]={root:P(N.root),head:P(N.head),torso:P(N.torso),yaw:N.root.rotation.y}}),I.forEach(N=>{w[N.name].feet=N.ank.map(P),w[N.name].hidden=!!N.root.userData.hidden}),w.dog={root:P(_.root),head:P(_.head),yaw:_.root.rotation.y,feet:_.legs.map(N=>{let j=new R(0,-.34,.02);return N.localToWorld(j),[+j.x.toFixed(3),+j.y.toFixed(3),+j.z.toFixed(3)]})},w.frisbee=P(ce),w.snowball=P(ot),w.kite=P($e),w.book=P(Ft),w.grill=P(Ct),w.lounger=P(cn),w.sofa=P(H),w.snowman=P(L),w.bed=P(Q),w},info(){return{visible:i.visible,car:T.visible&&i.visible,people:i.visible&&!E.dad.root.userData.hidden,opacity:Xs,scenes:Object.fromEntries(Object.entries(D).map(([w,P])=>[w,P.visible]))}}}}var sy=`
float h3d_hash(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float h3d_noise(vec3 x){ vec3 i = floor(x); vec3 f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(h3d_hash(i), h3d_hash(i + vec3(1,0,0)), f.x), mix(h3d_hash(i + vec3(0,1,0)), h3d_hash(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(h3d_hash(i + vec3(0,0,1)), h3d_hash(i + vec3(1,0,1)), f.x), mix(h3d_hash(i + vec3(0,1,1)), h3d_hash(i + vec3(1,1,1)), f.x), f.y), f.z); }
`;function Yh(i){i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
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
`+sy)}function Wp(i){i.onBeforeCompile=t=>{Yh(t),t.fragmentShader=t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec2 e = min(vH3dUv, 1.0 - vH3dUv);
      float seam = smoothstep(0.012, 0.045, min(e.x, e.y));
      float pores = h3d_noise(vH3dW * 55.0);
      float big = h3d_noise(vH3dW * 2.3);
      diffuseColor.rgb *= (0.93 + 0.07 * big) * (0.95 + 0.06 * pores);
      diffuseColor.rgb = mix(diffuseColor.rgb * vec3(0.80, 0.80, 0.81), diffuseColor.rgb, seam);`)},i.customProgramCacheKey=()=>"h3d-block"}function Xp(i){i.onBeforeCompile=t=>{Yh(t),t.fragmentShader=t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float n1 = h3d_noise(vH3dW * 70.0), n2 = h3d_noise(vH3dW * 1.7);
      diffuseColor.rgb *= 0.965 + 0.045 * n1 + 0.03 * (n2 - 0.5);`)},i.customProgramCacheKey=()=>"h3d-plaster"}function qp(i){i.onBeforeCompile=t=>{Yh(t),t.fragmentShader=t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float g1 = h3d_noise(vH3dW * 0.11), g2 = h3d_noise(vH3dW * 0.9), g3 = h3d_noise(vH3dW * 7.0);
      diffuseColor.rgb *= 0.86 + 0.16 * g1 + 0.07 * g2 + 0.06 * g3;
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.06, 1.0, 0.86), smoothstep(0.55, 0.8, g1) * 0.5);`)},i.customProgramCacheKey=()=>"h3d-ground"}function Yp(i){i.onBeforeCompile=t=>{Yh(t),t.fragmentShader=t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      diffuseColor.rgb *= 0.94 + 0.08 * h3d_noise(vec3(vH3dW.x * 9.0, vH3dW.y * 0.5, vH3dW.z * 0.5));`)},i.customProgramCacheKey=()=>"h3d-metal"}function Zp(i,t){i.onBeforeCompile=e=>{Object.assign(e.uniforms,t),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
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
 diffuseColor.rgb *= mix(0.72, 1.04, vTip);`)},i.customProgramCacheKey=()=>"h3d-grass"}var mr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var us=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},ry=new po(-1,1,1,-1,0,1),Ad=class extends Wn{constructor(){super(),this.setAttribute("position",new Ke([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ke([0,2,0,0,2,0],2))}},oy=new Ad,gr=class{constructor(t){this._mesh=new Ne(oy,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,ry)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var va=class extends us{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof ai?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=cs.clone(t.uniforms),this.material=new ai({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new gr(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Il=class extends us{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Zh=class extends us{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Kh=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new ee);this._width=n.width,this._height=n.height,e=new ri(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:di}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new va(mr),this.copyPass.material.blending=Hi,this.timer=new ol}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Il!==void 0&&(o instanceof Il?n=!0:o instanceof Zh&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new ee);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Jh=class extends us{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ut}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var Kp={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ut(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var ya=class i extends us{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new ee(t.x,t.y):new ee(256,256),this.clearColor=new Ut(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new ri(r,o,{type:di,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let p=new ri(r,o,{type:di,depthBuffer:!1});p.texture.name="UnrealBloomPass.h"+h,p.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(p);let d=new ri(r,o,{type:di,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=Kp;this.highPassUniforms=cs.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ai({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ee(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=cs.clone(mr.uniforms),this.blendMaterial=new ai({uniforms:this.copyUniforms,vertexShader:mr.vertexShader,fragmentShader:mr.fragmentShader,premultipliedAlpha:!0,blending:$r,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ut,this._oldClearAlpha=1,this._basic=new ji,this._fsQuad=new gr(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ee(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],c=o+1<t?e[o+1]:0,l=a+c;s.push((o*a+(o+1)*c)/l),r.push(l)}return new ai({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new ee(.5,.5)},direction:{value:new ee(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new ai({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};ya.BlurDirectionX=new ee(1,0);ya.BlurDirectionY=new ee(0,1);var Dl={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var $h=class extends us{constructor(){super(),this.isOutputPass=!0,this.uniforms=cs.clone(Dl.uniforms),this.material=new la({name:Dl.name,uniforms:this.uniforms,vertexShader:Dl.vertexShader,fragmentShader:Dl.fragmentShader}),this._fsQuad=new gr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},vn.getTransfer(this._outputColorSpace)===Vn&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===hl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ul?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===dl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===xo?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===pl?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ml?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===fl&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ll={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new ee},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new Ye},cameraProjectionMatrixInverse:{value:new Ye},cameraWorldMatrix:{value:new Ye},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new R(-1,-1,-1)},sceneBoxMax:{value:new R(1,1,1)}},vertexShader:`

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
		}`},Nl={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},jh={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function Jp(i=5){let t=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),e=ay(t),n=e.length,s=new Uint8Array(n*4);for(let o=0;o<n;++o){let a=e[o],c=2*Math.PI*a/n,l=new R(Math.cos(c),Math.sin(c),0).normalize();s[o*4]=(l.x*.5+.5)*255,s[o*4+1]=(l.y*.5+.5)*255,s[o*4+2]=127,s[o*4+3]=255}let r=new Er(s,t,t);return r.wrapS=Us,r.wrapT=Us,r.needsUpdate=!0,r}function ay(i){let t=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),e=t*t,n=Array(e).fill(0),s=Math.floor(t/2),r=t-1;for(let o=1;o<=e;){if(s===-1&&r===t?(r=t-2,s=0):(r===t&&(r=0),s<0&&(s=t-1)),n[s*t+r]!==0){r-=2,s++;continue}else n[s*t+r]=o++;r++,s--}return n}var Ul={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:Cd(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new ee},cameraProjectionMatrixInverse:{value:new Ye},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function Cd(i,t,e){let n=ly(i,t,e),s="vec3[SAMPLES](";for(let r=0;r<i;r++){let o=n[r];s+=`vec3(${o.x}, ${o.y}, ${o.z})${r<i-1?",":")"}`}return s}function ly(i,t,e){let n=[];for(let s=0;s<i;s++){let r=2*Math.PI*t*s/i,o=Math.pow(s/(i-1),e);n.push(new R(Math.cos(r),Math.sin(r),o))}return n}var Qh=class{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(t,e){let n,s,r,o=.5*(Math.sqrt(3)-1),a=(t+e)*o,c=Math.floor(t+a),l=Math.floor(e+a),h=(3-Math.sqrt(3))/6,p=(c+l)*h,d=c-p,u=l-p,x=t-d,S=e-u,g,f;x>S?(g=1,f=0):(g=0,f=1);let y=x-g+h,E=S-f+h,_=x-1+2*h,I=S-1+2*h,A=c&255,m=l&255,M=this.perm[A+this.perm[m]]%12,O=this.perm[A+g+this.perm[m+f]]%12,D=this.perm[A+1+this.perm[m+1]]%12,G=.5-x*x-S*S;G<0?n=0:(G*=G,n=G*G*this._dot(this.grad3[M],x,S));let H=.5-y*y-E*E;H<0?s=0:(H*=H,s=H*H*this._dot(this.grad3[O],y,E));let nt=.5-_*_-I*I;return nt<0?r=0:(nt*=nt,r=nt*nt*this._dot(this.grad3[D],_,I)),70*(n+s+r)}noise3d(t,e,n){let s,r,o,a,l=(t+e+n)*.3333333333333333,h=Math.floor(t+l),p=Math.floor(e+l),d=Math.floor(n+l),u=1/6,x=(h+p+d)*u,S=h-x,g=p-x,f=d-x,y=t-S,E=e-g,_=n-f,I,A,m,M,O,D;y>=E?E>=_?(I=1,A=0,m=0,M=1,O=1,D=0):y>=_?(I=1,A=0,m=0,M=1,O=0,D=1):(I=0,A=0,m=1,M=1,O=0,D=1):E<_?(I=0,A=0,m=1,M=0,O=1,D=1):y<_?(I=0,A=1,m=0,M=0,O=1,D=1):(I=0,A=1,m=0,M=1,O=1,D=0);let G=y-I+u,H=E-A+u,nt=_-m+u,B=y-M+2*u,it=E-O+2*u,ut=_-D+2*u,q=y-1+3*u,ct=E-1+3*u,Y=_-1+3*u,L=h&255,ot=p&255,St=d&255,te=this.perm[L+this.perm[ot+this.perm[St]]]%12,Q=this.perm[L+I+this.perm[ot+A+this.perm[St+m]]]%12,At=this.perm[L+M+this.perm[ot+O+this.perm[St+D]]]%12,Jt=this.perm[L+1+this.perm[ot+1+this.perm[St+1]]]%12,me=.6-y*y-E*E-_*_;me<0?s=0:(me*=me,s=me*me*this._dot3(this.grad3[te],y,E,_));let wt=.6-G*G-H*H-nt*nt;wt<0?r=0:(wt*=wt,r=wt*wt*this._dot3(this.grad3[Q],G,H,nt));let ye=.6-B*B-it*it-ut*ut;ye<0?o=0:(ye*=ye,o=ye*ye*this._dot3(this.grad3[At],B,it,ut));let Ue=.6-q*q-ct*ct-Y*Y;return Ue<0?a=0:(Ue*=Ue,a=Ue*Ue*this._dot3(this.grad3[Jt],q,ct,Y)),32*(s+r+o+a)}noise4d(t,e,n,s){let r=this.grad4,o=this.simplex,a=this.perm,c=(Math.sqrt(5)-1)/4,l=(5-Math.sqrt(5))/20,h,p,d,u,x,S=(t+e+n+s)*c,g=Math.floor(t+S),f=Math.floor(e+S),y=Math.floor(n+S),E=Math.floor(s+S),_=(g+f+y+E)*l,I=g-_,A=f-_,m=y-_,M=E-_,O=t-I,D=e-A,G=n-m,H=s-M,nt=O>D?32:0,B=O>G?16:0,it=D>G?8:0,ut=O>H?4:0,q=D>H?2:0,ct=G>H?1:0,Y=nt+B+it+ut+q+ct,L=o[Y][0]>=3?1:0,ot=o[Y][1]>=3?1:0,St=o[Y][2]>=3?1:0,te=o[Y][3]>=3?1:0,Q=o[Y][0]>=2?1:0,At=o[Y][1]>=2?1:0,Jt=o[Y][2]>=2?1:0,me=o[Y][3]>=2?1:0,wt=o[Y][0]>=1?1:0,ye=o[Y][1]>=1?1:0,Ue=o[Y][2]>=1?1:0,de=o[Y][3]>=1?1:0,Ge=O-L+l,$e=D-ot+l,tn=G-St+l,_e=H-te+l,Pn=O-Q+2*l,Fn=D-At+2*l,cn=G-Jt+2*l,Qn=H-me+2*l,Yn=O-wt+3*l,ni=D-ye+3*l,ii=G-Ue+3*l,Ft=H-de+3*l,X=O-1+4*l,ti=D-1+4*l,an=G-1+4*l,mn=H-1+4*l,Ct=g&255,zn=f&255,Se=y&255,ce=E&255,T=a[Ct+a[zn+a[Se+a[ce]]]]%32,b=a[Ct+L+a[zn+ot+a[Se+St+a[ce+te]]]]%32,U=a[Ct+Q+a[zn+At+a[Se+Jt+a[ce+me]]]]%32,$=a[Ct+wt+a[zn+ye+a[Se+Ue+a[ce+de]]]]%32,pt=a[Ct+1+a[zn+1+a[Se+1+a[ce+1]]]]%32,at=.6-O*O-D*D-G*G-H*H;at<0?h=0:(at*=at,h=at*at*this._dot4(r[T],O,D,G,H));let dt=.6-Ge*Ge-$e*$e-tn*tn-_e*_e;dt<0?p=0:(dt*=dt,p=dt*dt*this._dot4(r[b],Ge,$e,tn,_e));let tt=.6-Pn*Pn-Fn*Fn-cn*cn-Qn*Qn;tt<0?d=0:(tt*=tt,d=tt*tt*this._dot4(r[U],Pn,Fn,cn,Qn));let ht=.6-Yn*Yn-ni*ni-ii*ii-Ft*Ft;ht<0?u=0:(ht*=ht,u=ht*ht*this._dot4(r[$],Yn,ni,ii,Ft));let Pt=.6-X*X-ti*ti-an*an-mn*mn;return Pt<0?x=0:(Pt*=Pt,x=Pt*Pt*this._dot4(r[pt],X,ti,an,mn)),27*(h+p+d+u+x)}_dot(t,e,n){return t[0]*e+t[1]*n}_dot3(t,e,n,s){return t[0]*e+t[1]*n+t[2]*s}_dot4(t,e,n,s,r){return t[0]*e+t[1]*n+t[2]*s+t[3]*r}};var Ma=class i extends us{constructor(t,e,n=512,s=512,r,o,a){super(),this.width=n,this.height=s,this.clear=!0,this.camera=e,this.scene=t,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=Jp(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new ri(this.width,this.height,{type:di,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new ai({defines:Object.assign({},Ll.defines),uniforms:cs.clone(Ll.uniforms),vertexShader:Ll.vertexShader,fragmentShader:Ll.fragmentShader,blending:Hi,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new tl,this.normalMaterial.blending=Hi,this.pdMaterial=new ai({defines:Object.assign({},Ul.defines),uniforms:cs.clone(Ul.uniforms),vertexShader:Ul.vertexShader,fragmentShader:Ul.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new ai({defines:Object.assign({},Nl.defines),uniforms:cs.clone(Nl.uniforms),vertexShader:Nl.vertexShader,fragmentShader:Nl.fragmentShader,blending:Hi}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new ai({uniforms:cs.clone(mr.uniforms),vertexShader:mr.vertexShader,fragmentShader:mr.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:cl,blendDst:go,blendEquation:Os,blendSrcAlpha:ll,blendDstAlpha:go,blendEquationAlpha:Os}),this.blendMaterial=new ai({uniforms:cs.clone(jh.uniforms),vertexShader:jh.vertexShader,fragmentShader:jh.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Zc,blendSrc:cl,blendDst:go,blendEquation:Os,blendSrcAlpha:ll,blendDstAlpha:go,blendEquationAlpha:Os}),this._fsQuad=new gr(null),this._originalClearColor=new Ut,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}setSize(t,e){this.width=t,this.height=e,this.gtaoRenderTarget.setSize(t,e),this.normalRenderTarget&&this.normalRenderTarget.setSize(t,e),this.pdRenderTarget.setSize(t,e),this.gtaoMaterial.uniforms.resolution.value.set(t,e),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(t,e),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(t,e){if(t!==void 0)this.depthTexture=t,this.normalTexture=e,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){let s=new er;s.format=sr,s.type=Pr,this.normalRenderTarget=new ri(this.width,this.height,{minFilter:wi,magFilter:wi,type:di,depthTexture:s})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}let n=this.normalTexture?1:0;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(t){t?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(t.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(t.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(t){t.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=t.radius),t.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=t.distanceExponent),t.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=t.thickness),t.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=t.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),t.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=t.scale),t.samples!==void 0&&t.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=t.samples,this.gtaoMaterial.needsUpdate=!0),t.screenSpaceRadius!==void 0&&(t.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=t.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(t){let e=!1;t.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=t.lumaPhi),t.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=t.depthPhi),t.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=t.normalPhi),t.radius!==void 0&&t.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=t.radius),t.radiusExponent!==void 0&&t.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=t.radiusExponent,e=!0),t.rings!==void 0&&t.rings!==this.pdRings&&(this.pdRings=t.rings,e=!0),t.samples!==void 0&&t.samples!==this.pdSamples&&(this.pdSamples=t.samples,e=!0),e&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Cd(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,e,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case i.OUTPUT.Off:break;case i.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Hi,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=Hi,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=Hi,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=Hi,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Hi,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(t,this.blendMaterial,this.renderToScreen?null:e);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(t,e,n,s,r){t.getClearColor(this._originalClearColor);let o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this._fsQuad.material=e,this._fsQuad.render(t),t.autoClear=a,t.setClearColor(this._originalClearColor),t.setClearAlpha(o)}_renderOverride(t,e,n,s,r){t.getClearColor(this._originalClearColor);let o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,s=e.clearColor||s,r=e.clearAlpha||r,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this.scene.overrideMaterial=e,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=a,t.setClearColor(this._originalClearColor),t.setClearAlpha(o)}_overrideVisibility(){let t=this.scene,e=this._visibilityCache;t.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,e.push(n))})}_restoreVisibility(){let t=this._visibilityCache;for(let e=0;e<t.length;e++)t[e].visible=!0;t.length=0}_generateNoise(t=64){let e=new Qh,n=t*t*4,s=new Uint8Array(n);for(let o=0;o<t;o++)for(let a=0;a<t;a++){let c=o,l=a;s[(o*t+a)*4]=(e.noise(c,l)*.5+.5)*255,s[(o*t+a)*4+1]=(e.noise(c+t,l)*.5+.5)*255,s[(o*t+a)*4+2]=(e.noise(c,l+t)*.5+.5)*255,s[(o*t+a)*4+3]=(e.noise(c+t,l+t)*.5+.5)*255}let r=new Er(s,t,t,Es,ts);return r.wrapS=Us,r.wrapT=Us,r.needsUpdate=!0,r}};Ma.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var cy={uniforms:{tDiffuse:{value:null},uTime:{value:0},uVig:{value:.32},uGrain:{value:.035},uNight:{value:0},uRes:{value:new ee(1,1)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
    }`};function $p(i,t,e,n,s,r){if(n==="low")return null;let o=new ri(s,r,{type:di,samples:n==="high"?4:0}),a=new Kh(i,o);a.addPass(new Jh(t,e));let c=null;if(n==="high"){c=new Ma(t,e,s,r),c.output=Ma.OUTPUT.Default,c.blendIntensity=.85,c.updateGtaoMaterial({radius:.55,distanceExponent:1.4,thickness:1.2,scale:1,samples:12}),c.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:6,rings:2,samples:12});let p=c.setSize.bind(c);c.setSize=(d,u)=>p(Math.max(1,d>>1),Math.max(1,u>>1)),a.addPass(c)}let l=new ya(new ee(s/2,r/2),0,.55,1.6);l.enabled=!1,a.addPass(l),a.addPass(new $h);let h=new va(cy);return a.addPass(h),{composer:a,bloom:l,grade:h,gtao:c,setSize(p,d,u){a.setPixelRatio(u),a.setSize(p,d),l.resolution.set(p*u/2,d*u/2),h.uniforms.uRes.value.set(p*u,d*u)},dispose(){a.dispose(),c&&c.dispose()}}}var As=window.gsap,qn=i=>i<0?0:i>1?1:i,eo=i=>1-Math.pow(1-i,3),jp=i=>1+2.4*Math.pow(i-1,3)+1.4*Math.pow(i-1,2),yn=(i,t,e)=>i+(t-i)*e,It=i=>new Ut(i),Rd=(i,t,e,n)=>i.copy(t).lerp(e,n),Ei=12400,gi=1e4,Mi=400,hy=[[2400,400,2500,3300],[4e3,400,4100,2e3],[5700,400,5800,2e3],[2500,2e3,8700,2100],[400,3300,7600,3400],[6e3,3400,6100,9600],[7500,3400,7600,5900],[6100,5900,8700,6e3],[8700,400,8800,9600],[8800,3300,12e3,3400],[8800,5e3,12e3,5100]],Pd=[["N",900,1800,"wh"],["N",7300,8100,"wh"],["N",9700,11100,"w"],["N",3e3,4e3,"d"],["E",3700,4700,"w"],["E",6400,7800,"w"],["S",9700,11300,"w"],["S",6700,8100,"w"],["S",800,2400,"w"],["S",3300,5100,"d"],["W",7300,8900,"w"],["W",4300,5700,"w"]],uy=[["h",2700,800,2050],["h",4600,700,2050],["h",6100,700,2050],["v",2350,800,2450],["v",2350,800,8750],["v",3550,800,8750],["v",5150,700,8750],["v",5050,700,7550],["h",7800,800,5950],["h",2700,1600,3350]],no=[8800,3400,12e3,5e3],Lr=[800,1e4,5800,12500],bo=[2500,-1400,4500,0],Be=.4,Di=.25,wo=11,To=.25,rr=Be+wo*Di+To,Ai=fi.degToRad(30),Oi=.5,Je={block:It("#DAD7D0"),concrete:It("#A9A7A1"),sand:It("#C9B28C"),earth:It("#5E5042"),xps:It("#B8C3C4"),pile:It("#3A3C41"),wood:It("#B08D66"),yellow:It("#FFC014"),metal:It("#555B64"),plaster:It("#E9E3D7"),plinth:It("#3B3C40"),frame:It("#26282C"),glass:It("#56677A"),deck:It("#8A684A"),picket:It("#7E6853"),paver:It("#A6A197"),spruce:It("#FFFFFF"),grassDry:It("#95A178"),grass:It("#6F8A4E"),snow:It("#F1F3F5"),autumnGrass:It("#B09A62"),birchLeaf:It("#86A05E"),autumnLeaf:It("#D99A35"),bush:It("#56714A"),warm:It("#FFB46A"),soffit:It("#D9D3C7"),sill:It("#A3A7AD")};function dy(i,t){t=t||{};let e=!!t.reduce;As&&As.ticker.lagSmoothing(250,50);let n=t.onEvent||function(){},s=Math.min(window.innerWidth,window.innerHeight)<600||/Mobi|Android/i.test(navigator.userAgent),r=t.gl&&t.gl.context&&!t.gl.context.isContextLost()?{canvas:t.gl.canvas,context:t.gl.context}:{},o=new Bh(Object.assign({antialias:!0,alpha:!1,powerPreference:"high-performance"},r)),a=o.getContext(),c=a.getExtension("WEBGL_debug_renderer_info"),l=c?String(a.getParameter(c.UNMASKED_RENDERER_WEBGL)):"",h=new URLSearchParams(location.search).get("q"),p=/SwiftShader|llvmpipe|Mali-(4|T[67])|Adreno \(TM\) [345]\d\d|PowerVR SGX|Intel\(R\) HD Graphics [2-5]\d{2,3}\b/i.test(l),d=/Radeon\(TM\) Vega \d|Vega \d Graphics|UHD Graphics|HD Graphics|Iris/i.test(l),u=h||(p?"low":s||d?"medium":"high"),x={high:1.5,medium:s?1.5:1.25,low:1},S=Math.min(window.devicePixelRatio||1,x[u]);o.setPixelRatio(S),i.clientWidth&&i.clientHeight&&o.setSize(i.clientWidth,i.clientHeight,!1),o.outputColorSpace=rs,o.toneMapping=xo,o.toneMappingExposure=1,o.shadowMap.enabled=!0,o.shadowMap.type=mo,o.shadowMap.autoUpdate=!1,o.localClippingEnabled=!0;let g=o.domElement;g.className="h3d__canvas",i.appendChild(g),i.classList.add("q-"+u);let f=new ta,y=new Ji(30,1,.5,600),E={top:{value:It("#9DB4C8")},hor:{value:It("#E8E3D8")},sunDir:{value:new R(.5,.4,.6).normalize()},sunCol:{value:It("#FFE2B8")},sunAmt:{value:.35}},_=new ai({side:Xi,depthWrite:!1,fog:!1,uniforms:E,vertexShader:"varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:"uniform vec3 top; uniform vec3 hor; uniform vec3 sunDir; uniform vec3 sunCol; uniform float sunAmt; varying vec3 vP;void main(){ float h = clamp(vP.y, 0.0, 1.0); vec3 c = mix(hor, top, pow(h, 0.5));float s = max(dot(normalize(vP), sunDir), 0.0); c += sunCol * (pow(s, 6.0) * 0.4 + pow(s, 900.0) * 2.0) * sunAmt;gl_FragColor = vec4(c, 1.0); }"});f.add(new Ne(new Qi(500,32,16),_)),f.fog=new Xa(It("#E6D7C2"),75,300);let I=new nl(It("#C9D7E4"),It("#857A69"),1.25);f.add(I);let A=new rl(It("#FFF1DE"),2.4);A.castShadow=!0;let m=u==="high"&&!s?2048:1024;A.shadow.mapSize.set(m,m),A.shadow.bias=-4e-4,A.shadow.normalBias=.03,A.shadow.radius=4;let M=A.shadow.camera;M.left=-21,M.right=21,M.top=21,M.bottom=-21,M.near=5,M.far=100,f.add(A,A.target);let O=new ha(It("#FFB46A"),0,8,1.6),D=new ha(It("#FFB46A"),0,9,1.6);f.add(O,D);let G=new yo(256,{type:di,colorSpace:ho,minFilter:nr,generateMipmaps:!1,depthBuffer:!1}),H=G.texture;H.isPMREMTexture=!0;for(let C=0;C<=5;C++)H.mipmaps.push({width:256>>C,height:256>>C});{let C=It("#9DA6B0"),k=It("#B3AFA6"),W=It("#5E604E"),V=[k,k,C,W,k,k],Rt=o.getRenderTarget(),Dt=o.getClearColor(new Ut),$t=o.getClearAlpha();try{for(let xe=0;xe<6;xe++)for(let ie=0;ie<=5;ie++)o.setRenderTarget(G,xe,ie),o.setClearColor(V[xe],1),o.clear(!0,!1,!1)}catch{}o.setRenderTarget(Rt),o.setClearColor(Dt,$t)}f.environment=H,f.environmentIntensity=.6;let nt=u!=="low"?new ri(1,1,{type:di}):null,B=[];function it(C){let k=o.getRenderTarget();try{o.setRenderTarget(nt),B.push(o.compileAsync(C,y,f))}catch{}o.setRenderTarget(k)}function ut(C,k){let W=o.render,V=[];o.render=(Rt,Dt)=>{Rt!==k&&V.push(o.compileAsync(Rt,Dt))};try{C()}catch{}return o.render=W,o.setRenderTarget(null),V}let q=new xa(o),ct=new ta;ct.add(new Ne(new Qi(50,24,12),_));let Y=new Ne(new Qa(49,24),new ji({color:9078384}));Y.rotation.x=-Math.PI/2,Y.position.y=-1,ct.add(Y);let L={block:new Ht({color:16777215,roughness:.95}),concrete:new Ht({color:Je.concrete,roughness:.9}),sand:new Ht({color:Je.sand,roughness:1}),earth:new Ht({color:Je.earth,roughness:1,transparent:!0,opacity:0,polygonOffset:!0,polygonOffsetFactor:-2,depthWrite:!1}),xps:new Ht({color:Je.xps,roughness:.8}),pile:new Ht({color:Je.pile,roughness:.45,metalness:.6}),wood:new Ht({color:Je.wood,roughness:.85}),yellow:new Ht({color:Je.yellow,roughness:.6,emissive:Je.yellow,emissiveIntensity:.15}),metal:new Ht({color:Je.metal,roughness:.5,metalness:.2}),rib:new Ht({color:It("#7E858F"),roughness:.3,metalness:.35}),plaster:new Ht({color:Je.plaster.clone(),roughness:.93,clippingPlanes:[new os(new R(0,-1,0),0)]}),plinth:new Ht({color:Je.plinth,roughness:.8}),frame:new Ht({color:Je.frame,roughness:.55,metalness:.25}),glass:new Ht({color:Je.glass,roughness:.04,metalness:.65,emissive:Je.warm,emissiveIntensity:0}),deck:new Ht({color:16777215,roughness:.82}),picket:new Ht({color:Je.picket,roughness:.85}),post:new Ht({color:Je.frame,roughness:.5,metalness:.4}),paver:new Ht({color:16777215,roughness:.95}),spruce:new Ht({color:16777215,roughness:1,vertexColors:!0}),trunk:new Ht({color:16777215,roughness:.9,vertexColors:!0}),leaf:new Ht({color:Je.birchLeaf.clone(),roughness:1,vertexColors:!0}),bush:new Ht({color:Je.bush.clone(),roughness:1,vertexColors:!0}),twig:new Ht({color:16777215,roughness:.85,vertexColors:!0}),haze:new Ht({color:It("#B9B2AA"),roughness:1,transparent:!0,opacity:.34,depthWrite:!1}),office:new ji({color:Je.yellow,transparent:!0,opacity:0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4}),roofSnow:new Ht({color:Je.snow,roughness:.9,transparent:!0,opacity:0}),soffit:new Ht({color:Je.soffit,roughness:.9}),sill:new Ht({color:Je.sill,roughness:.4,metalness:.5}),chrome:new Ht({color:It("#D2D5DA"),roughness:.25,metalness:.9}),lamp:new Ht({color:It("#FFF0D8"),emissive:Je.warm,emissiveIntensity:0,roughness:.5}),film:new Ht({color:It("#DCE5EA"),roughness:.12,metalness:.1,transparent:!0,opacity:.32,depthWrite:!1}),bag:new Ht({color:It("#E6E2DA"),roughness:.9}),truck:new Ht({color:16777215,roughness:.5,metalness:.15,vertexColors:!0})};Wp(L.block),Xp(L.plaster),Yp(L.metal),L.plinth.clippingPlanes=L.plaster.clippingPlanes;{let C=document.createElement("canvas");C.width=64,C.height=8;let k=C.getContext("2d");k.fillStyle="#808080",k.fillRect(0,0,64,8),k.fillStyle="#9a9a9a",k.fillRect(30,0,4,8);let W=new Cr(C);W.wrapS=W.wrapT=Us,L.metal.bumpMap=W,L.metal.bumpScale=.6}let ot=u==="low"?80:140,St=new Gi(640,640,ot,ot),te=(C,k)=>{let W=Math.hypot(C,k),V=fi.smoothstep(W,26,70);return(Math.sin(C*.04)*Math.cos(k*.045)*3+Math.sin(C*.09+k*.06)*1.1)*V};{let C=St.attributes.position.array,k=St.attributes.normal.array,W=ot+1;for(let V=0;V<C.length;V+=3){let Rt=C[V],Dt=-C[V+1];C[V+1]=te(Rt,Dt),C[V+2]=Dt}for(let V=0;V<W;V++)for(let Rt=0;Rt<W;Rt++){let Dt=V*W+Rt,$t=Rt>0?Dt-1:Dt,xe=Rt<ot?Dt+1:Dt,ie=V>0?Dt-W:Dt,J=V<ot?Dt+W:Dt,kt=(C[xe*3+1]-C[$t*3+1])/(C[xe*3]-C[$t*3]),Kt=(C[J*3+1]-C[ie*3+1])/(C[J*3+2]-C[ie*3+2]),gt=1/Math.sqrt(kt*kt+1+Kt*Kt);k[Dt*3]=-kt*gt,k[Dt*3+1]=gt,k[Dt*3+2]=-Kt*gt}}let Q=new Ht({color:Je.grassDry.clone(),roughness:1});qp(Q);let At=new Ne(St,Q);At.receiveShadow=!0,f.add(At);let Jt=(C,k)=>{let W=document.createElement("canvas");W.width=W.height=k;let V=W.getContext("2d"),Rt=V.createRadialGradient(k/2,k/2,0,k/2,k/2,k/2);return C.forEach(([Dt,$t])=>Rt.addColorStop(Dt,$t)),V.fillStyle=Rt,V.fillRect(0,0,k,k),new Cr(W)},me=Jt([[0,"rgba(0,0,0,0.55)"],[.15,"rgba(0,0,0,0.5)"],[1,"rgba(0,0,0,0)"]],128),wt=Jt([[0,"rgba(255,200,130,1)"],[.35,"rgba(255,170,90,0.35)"],[1,"rgba(255,150,70,0)"]],64),ye=Jt([[0,"rgba(255,255,255,1)"],[1,"rgba(255,255,255,0)"]],32),Ue=new Ne(new Gi(1,1),new ji({map:me,transparent:!0,depthWrite:!1,opacity:0,polygonOffset:!0,polygonOffsetFactor:-3}));Ue.rotation.x=-Math.PI/2,Ue.position.y=.02,f.add(Ue);let de=[new ji({color:It("#3E5548"),fog:!0}),new ji({color:It("#6E8584"),fog:!0})],Ge=[It("#3E5548"),It("#738A88")],$e=new Ne(Ed(190,8,7,3,260),de[0]),tn=new Ne(Ed(290,16,12,9,200),de[1]);f.add($e,tn),f.children.forEach(C=>{C.isMesh&&it(C)});let _e=new Pe(1,1,1),Pn=new Rn(.5,.5,1,12),Fn=[Td(1),Td(2)],cn=Bp(5),Qn=Hh(7,7,.17,.13,.6),Yn=Hh(11,4,.35,.42,.3),ni=kp(9),ii=Hh(13,5,.15,.12,.62),Ft=new oi,X=null,ti=[];{let C=u==="low"?80:u==="medium"?120:170,k=new Ii(Fn[0],L.spruce,C),W=new Ii(cn,L.trunk,40),V=new Ii(Qn,L.leaf,40),Rt=new Ii(ni,L.twig,40),Dt=new Ii(ii,L.haze,40),$t=to(17),xe=0,ie=0;for(let J=0;J<C*2&&xe<C;J++){let kt=$t()*Math.PI*2,Kt=38+Math.pow($t(),.7)*95,gt=Math.sin(kt),_t=Math.cos(kt);if(_t>.15&&Kt<110)continue;let re=gt*Kt,vt=_t*Kt,Et=te(re,vt);if($t()<.18&&ie<40&&Kt<80){let Mt=9+$t()*5;Ft.position.set(re,Et,vt),Ft.scale.set(Mt,Mt,Mt),Ft.rotation.set(0,$t()*6,0),Ft.updateMatrix(),W.setMatrixAt(ie,Ft.matrix),V.setMatrixAt(ie,Ft.matrix),Rt.setMatrixAt(ie,Ft.matrix),Dt.setMatrixAt(ie,Ft.matrix),ie++;continue}let ae=11+$t()*10;Ft.position.set(re,Et-.3,vt),Ft.scale.set(ae*(.9+$t()*.3),ae,ae*(.9+$t()*.3)),Ft.rotation.set(0,$t()*6,0),Ft.updateMatrix(),k.setMatrixAt(xe++,Ft.matrix)}k.count=xe,W.count=ie,V.count=ie,Rt.count=ie,Dt.count=ie,Rt.visible=Dt.visible=!1,f.add(k,W,V,Rt,Dt),X=V,ti=[Rt,Dt],[k,W,V].forEach(it)}let an={uTime:{value:0},uWind:{value:u==="low"?0:1},uZone:{value:[0,0,1,1]},uZoneK:{value:0},uHouse:{value:[0,0,1,1]},uHouseK:{value:0},uSnow:{value:0},uGrow:{value:1},uPath:{value:[0,0,.1,.1]},uPathK:{value:0}},mn=new Ht({color:It("#FFFFFF"),roughness:.95,side:Vi});Zp(mn,an);let Ct=s?5e3:26e3,zn={high:Ct,medium:s?Ct:Math.round(Ct*.55),low:s?2200:2500},Se=zp();{let C=Se.attributes.normal;for(let k=0;k<C.count;k++)C.setXYZ(k,0,1,0)}let ce=new Ii(Se,mn,Ct);{let C=to(99),k=new Ut,W=[It("#7C9457"),It("#718C4E"),It("#87995D"),It("#93A062"),It("#6A8449")];for(let V=0;V<Ct;V++){let Rt,Dt,$t=s?30:34,xe=s?-19:-21,ie=s?35:38,J=s?12:14,kt=s?16:22;if(V%3)Rt=(C()-.5)*$t,Dt=xe+C()*ie;else{let gt=C()*6.283,_t=J+C()*kt;Rt=Math.cos(gt)*_t,Dt=Math.sin(gt)*_t}let Kt=.8+C()*.5;Ft.position.set(Rt,te(Rt,Dt),Dt),Ft.rotation.set((C()-.5)*.3,C()*6.28,0),Ft.scale.set(Kt,Kt*(.75+C()*.5),Kt),Ft.updateMatrix(),ce.setMatrixAt(V,Ft.matrix),ce.setColorAt(V,k.copy(W[C()*W.length|0]).multiplyScalar(.94+C()*.14))}ce.count=zn[u],ce.frustumCulled=!1,ce.receiveShadow=!0,f.add(ce),it(ce)}class T{constructor(k,W,V,Rt,Dt){Dt=Dt||{},this.items=V,this.mode=Rt,this.d=Dt.d||.12,this.h=Dt.h||1.6,this.mesh=new Ii(k,W,Math.max(1,V.length)),this.mesh.count=V.length,this.mesh.instanceMatrix.setUsage(wl),this.mesh.castShadow=Dt.cast!==!1,this.mesh.receiveShadow=Dt.receive!==!1,this.mesh.frustumCulled=!1,Dt.colors&&V.forEach(($t,xe)=>this.mesh.setColorAt(xe,$t.c)),this.last=-1,this.update(0,!0)}update(k,W){if(!W&&Math.abs(k-this.last)<1e-5)return!1;this.last=k;let V=this.d,Rt=this.items,Dt=this.mode,$t=!1,xe=!1;for(let ie=0;ie<Rt.length;ie++){let J=Rt[ie],kt=qn((k-J.t*(1-V))/V),Kt=kt<=.001?0:kt>=1?2:1;if(Kt!==0&&($t=!0),!(!W&&Kt!==1&&J._s===Kt)){if(J._s=Kt,xe=!0,kt<=.001)Ft.scale.set(0,0,0),Ft.position.set(J.x,J.y,J.z),Ft.rotation.set(0,0,0);else if(Ft.rotation.set(J.rx||0,J.ry||0,J.rz||0,"YXZ"),Dt==="drop"){let gt=eo(Math.min(1,kt/.8)),_t=kt>.72?Math.sin((kt-.72)/.28*Math.PI)*.06:0;Ft.position.set(J.x,J.y+(1-gt)*this.h-J.sy*_t/2,J.z),Ft.scale.set(J.sx*(1+_t*.4),J.sy*(1-_t),J.sz*(1+_t*.4))}else if(Dt==="grow"){let gt=eo(kt);Ft.position.set(J.x,J.y-J.sy/2+J.sy*gt/2,J.z),Ft.scale.set(J.sx,Math.max(1e-4,J.sy*gt),J.sz)}else if(Dt==="growBase"){let gt=jp(kt);Ft.position.set(J.x,J.y,J.z),Ft.scale.set(J.sx*gt,J.sy*gt,J.sz*gt)}else if(Dt==="screw"){let gt=eo(kt);Ft.position.set(J.x,J.y+(1-gt)*this.h,J.z),Ft.rotation.y=(1-gt)*14,Ft.scale.set(J.sx,J.sy,J.sz)}else if(Dt==="slideX"){let gt=eo(kt);Ft.position.set(J.x-J.sx/2+J.sx*gt/2,J.y,J.z),Ft.scale.set(Math.max(1e-4,J.sx*gt),J.sy,J.sz)}else{let gt=jp(kt);Ft.position.set(J.x,J.y,J.z),Ft.scale.set(J.sx*gt,J.sy*gt,J.sz*gt)}Ft.updateMatrix(),this.mesh.setMatrixAt(ie,Ft.matrix)}}return xe&&(this.mesh.instanceMatrix.needsUpdate=!0),this.mesh.visible=$t,!0}}let b=null,U={},$={},pt={},at=1,dt=C=>(C-Ei/2)/1e3*at,tt=C=>(C-gi/2)/1e3*at,ht=new Set([_e,Pn,Se,cn,Qn,Yn,ni,ii,...Fn]);function Pt(C,k,W,V,Rt){let Dt=[],$t=C,xe=Rt.slice().sort((J,kt)=>J[0]-kt[0]);for(let J of xe)J[1]<=$t||J[0]>=k||(J[0]>$t&&Dt.push([$t,J[0]]),$t=Math.max($t,J[1]));$t<k&&Dt.push([$t,k]);let ie=[];for(let[J,kt]of Dt){let Kt=J,gt=C+V+Math.ceil((Kt-C-V)/W+1e-6)*W;for(gt-Kt<.08*W&&(gt+=W);Kt<kt-1e-4;){let _t=Math.min(gt,kt);_t-Kt>.02&&ie.push([Kt,_t]),Kt=_t,gt+=W}}return ie}let F=C=>C==="d"?[0,8]:C==="wh"?[5,8]:[3,8];function mt(C){b&&(f.remove(b),b.traverse(vt=>{vt.geometry&&!ht.has(vt.geometry)&&vt.geometry.dispose(),vt.isInstancedMesh&&vt.dispose()})),at=C,b=new Ve,U={},$={},pt={};let k=Ei/1e3*at,W=gi/1e3*at,V=Mi/1e3*at,Rt={N:{fixed:"z",c:tt(Mi/2)},S:{fixed:"z",c:tt(gi-Mi/2)},W:{fixed:"x",c:dt(Mi/2)},E:{fixed:"x",c:dt(Ei-Mi/2)}};{let Et=[[-k/2,-W/2],[k/2,-W/2],[k/2,W/2],[-k/2,W/2]],ae=[],Mt=[];Et.forEach(([De,Ee],pe)=>{let qt=Math.sign(De),Tt=Math.sign(Ee);[[De+qt*1.2,Ee],[De,Ee+Tt*1.2]].forEach(([ue,Le],be)=>{let ve=(pe*2+be)/8;ae.push({x:ue,y:.3,z:Le,sx:.06,sy:.6,sz:.06,t:ve}),Mt.push({x:ue,y:.62,z:Le,sx:.07,sy:.06,sz:.07,t:ve})})}),U.stake=new T(_e,L.wood,ae,"grow",{d:.3}),U.stakeTip=new T(_e,L.yellow,Mt,"pop",{d:.3});let Nt=.5,jt=.014;U.string=new T(_e,L.yellow,[{x:0,y:Nt,z:-W/2,sx:k+2*1.2,sy:jt,sz:jt,t:.2},{x:k/2,y:Nt,z:0,sx:jt,sy:jt,sz:W+2*1.2,t:.4},{x:0,y:Nt,z:W/2,sx:k+2*1.2,sy:jt,sz:jt,t:.6},{x:-k/2,y:Nt,z:0,sx:jt,sy:jt,sz:W+2*1.2,t:.8}],"slideX",{d:.35,cast:!1}),U.lime=new T(_e,new ji({color:15987178}),[{x:0,y:.012,z:-W/2,sx:k,sy:.01,sz:.05,t:.3},{x:k/2,y:.012,z:0,sx:.05,sy:.01,sz:W,t:.5},{x:0,y:.012,z:W/2,sx:k,sy:.01,sz:.05,t:.7},{x:-k/2,y:.012,z:0,sx:.05,sy:.01,sz:W,t:.9}],"slideX",{d:.4,cast:!1}),pt.dimW=new R(-k*.3,.5,W/2+1.2+.2),pt.dimD=new R(k/2+1.2+.2,.5,0),pt.found=new R(k/2,Be,W/2)}$.earth=new Ne(new Gi(k+3,W+3),L.earth),$.earth.rotation.x=-Math.PI/2,$.earth.position.y=.015,$.earth.receiveShadow=!0,b.add($.earth),$.sand=new Ne(_e,L.sand),$.sand.receiveShadow=!0,b.add($.sand);{let vt=[],Et=1.2*at,ae=.6*at,Mt=k+.3,Nt=W+.3,jt=Math.ceil(Mt/Et)+1,De=Math.ceil(Nt/ae);for(let Ee=0;Ee<jt;Ee++)for(let pe=0;pe<De;pe++){let qt=pe%2*Et*.5,Tt=Math.max(-Mt/2,-Mt/2+Ee*Et-qt),ue=Math.min(-Mt/2+(Ee+1)*Et-qt,Mt/2);if(ue-Tt<.05)continue;let Le=-Nt/2+pe*ae,be=Math.min(Le+ae,Nt/2),ve=(Tt+ue)/2,ze=(Le+be)/2;vt.push({x:ve,y:.21,z:ze,sx:ue-Tt-.015,sy:.1,sz:be-Le-.015,t:qn((ve+Mt/2)/Mt*.75+(ze+Nt/2)/Nt*.25)})}U.xps=new T(_e,L.xps,vt,"drop",{d:.12,h:1.2})}$.slab=new Ne(_e,L.concrete),$.slab.castShadow=$.slab.receiveShadow=!0,b.add($.slab);{let vt=[],Et=[],ae=(pe,qt,Tt,ue,Le)=>{let be=Math.hypot(Tt-pe,ue-qt),ve=Math.max(1,Math.round(be/Le));for(let ze=0;ze<=ve;ze++)Et.push([yn(pe,Tt,ze/ve),yn(qt,ue,ze/ve)])},Mt=k/2-V/2,Nt=W/2-V/2;ae(-Mt,-Nt,Mt,-Nt,2.1*at),ae(-Mt,Nt,Mt,Nt,2.1*at),ae(-Mt,-Nt,-Mt,Nt,2.1*at),ae(Mt,-Nt,Mt,Nt,2.1*at),ae(dt(8750),-Nt,dt(8750),Nt,2.1*at),ae(-Mt,tt(3350),dt(8750),tt(3350),2.1*at);let jt=new Set;Et.forEach(([pe,qt])=>{let Tt=Math.round(pe*4)+":"+Math.round(qt*4);jt.has(Tt)||(jt.add(Tt),vt.push({x:pe,y:.15-1.4,z:qt,sx:.12,sy:2.8,sz:.12,t:qn((pe+k/2)/k*.7+(qt+W/2)/W*.3)}))}),U.piles=new T(Pn,L.pile,vt,"screw",{d:.1,h:2.6});let De=.25,Ee=.3;U.grill=new T(_e,L.concrete,[{x:0,y:De,z:-Nt,sx:k,sy:Ee,sz:V,t:0},{x:Mt,y:De,z:0,sx:V,sy:Ee,sz:W,t:.2},{x:0,y:De,z:Nt,sx:k,sy:Ee,sz:V,t:.4},{x:-Mt,y:De,z:0,sx:V,sy:Ee,sz:W,t:.6},{x:dt(8750),y:De,z:0,sx:.3*at,sy:Ee,sz:W-V,t:.8},{x:(dt(8750)-Mt)/2,y:De,z:tt(3350),sx:dt(8750)+Mt,sy:Ee,sz:.3*at,t:.9}],"slideX",{d:.35}),$.floor=new Ne(_e,L.concrete),$.floor.castShadow=$.floor.receiveShadow=!0,b.add($.floor)}$.office=new Ne(new Gi(1,1),L.office),$.office.rotation.x=-Math.PI/2,$.office.position.set((dt(no[0])+dt(no[2]))/2,Be+.012,(tt(no[1])+tt(no[3]))/2),$.office.scale.set(dt(no[2])-dt(no[0]),tt(no[3])-tt(no[1]),1),b.add($.office),pt.office=$.office.position.clone().setY(Be+.3);let Dt=[],$t=[],xe=(vt,Et)=>new Ut(Je.block).multiplyScalar(.93+.09*pr(vt*.013+Et*7.7));for(let vt=0;vt<wo;vt++){let Et=Be+vt*Di+Di/2,ae=vt%2===1;for(let Mt of["N","S","W","E"]){let Nt=Rt[Mt],jt,De;Mt==="N"||Mt==="S"?(jt=ae?Mi:0,De=ae?Ei-Mi:Ei):(jt=ae?0:Mi,De=ae?gi:gi-Mi);let Ee=[],pe=[];Pd.filter(qt=>qt[0]===Mt).forEach(qt=>{let[Tt,ue]=F(qt[3]);vt>=Tt&&vt<=ue&&Ee.push([qt[1],qt[2]]),vt===ue+1&&pe.push([qt[1]-250,qt[2]+250])}),Pt(jt,De,600,ae?300:0,Ee.concat(pe)).forEach(([qt,Tt])=>{let ue=(qt+Tt)/2,Le=(Tt-qt)/1e3*at,be=Mt==="N"?ue/Ei*.25:Mt==="E"?.25+ue/gi*.25:Mt==="S"?.5+(1-ue/Ei)*.25:.75+(1-ue/gi)*.25,ve=qn((vt+be*.9)/(wo+.2)),ze=Nt.fixed==="z"?{x:dt(ue),y:Et,z:Nt.c,sx:Le-.01,sy:Di-.01,sz:V,t:ve}:{x:Nt.c,y:Et,z:tt(ue),sx:V,sy:Di-.01,sz:Le-.01,t:ve};ze.c=xe(ue+Mt.charCodeAt(0)*97,vt),Dt.push(ze)}),pe.forEach(([qt,Tt])=>{let ue=(qt+Tt)/2,Le=(Tt-qt)/1e3*at,be=Nt.fixed==="z"?{x:dt(ue),y:Et,z:Nt.c,sx:Le,sy:Di,sz:V*.98}:{x:Nt.c,y:Et,z:tt(ue),sx:V*.98,sy:Di,sz:Le};be.t=$t.length%13/13,$t.push(be)})}hy.forEach((Mt,Nt)=>{let jt=Mt[2]-Mt[0]>Mt[3]-Mt[1],De=jt?Mt[0]:Mt[1],Ee=jt?Mt[2]:Mt[3],pe=jt?(Mt[1]+Mt[3])/2:(Mt[0]+Mt[2])/2,qt=[];uy.forEach(Tt=>{Tt[0]==="h"!==jt||Math.abs(Tt[3]-pe)>60||vt<=8&&qt.push([Tt[1],Tt[1]+Tt[2]])}),Pt(De,Ee,600,ae?300:0,qt).forEach(([Tt,ue])=>{let Le=(Tt+ue)/2,be=(ue-Tt)/1e3*at,ve=qn((vt+.95)/(wo+.2)),ze=jt?{x:dt(Le),y:Et,z:tt(pe),sx:be-.01,sy:Di-.01,sz:.1*at,t:ve}:{x:dt(pe),y:Et,z:tt(Le),sx:.1*at,sy:Di-.01,sz:be-.01,t:ve};ze.c=xe(Le+Nt*31,vt).multiplyScalar(1.02),Dt.push(ze)})})}U.walls=new T(_e,L.block,Dt,"drop",{d:.06,h:1.4,colors:!0}),U.lintel=new T(_e,L.concrete,$t,"drop",{d:.25,h:.8});{let vt=Be+wo*Di+To/2;U.belt=new T(_e,L.concrete,[{x:0,y:vt,z:tt(Mi/2),sx:k,sy:To,sz:V,t:0},{x:dt(Ei-Mi/2),y:vt,z:0,sx:V,sy:To,sz:W-2*V,t:.25},{x:0,y:vt,z:tt(gi-Mi/2),sx:k,sy:To,sz:V,t:.5},{x:dt(Mi/2),y:vt,z:0,sx:V,sy:To,sz:W-2*V,t:.75}],"grow",{d:.3}),pt.belt=new R(dt(Ei-Mi/2),vt+.2,tt(gi-Mi/2)),pt.walls=new R(dt(Ei*.62),Be+1.6,tt(gi))}{let vt=[];for(let Et=0;Et<12;Et++){let ae=gi/2e3*at-(Et+1)*Di/Math.tan(Ai)-.05;if(ae<.15)break;let Mt=rr+Et*Di+Di/2;for(let Nt of[dt(Mi/2),dt(Ei-Mi/2)])Pt(-ae*1e3,ae*1e3,600*at,Et%2?300*at:0,[]).forEach(([jt,De])=>{vt.push({x:Nt,y:Mt,z:(jt+De)/2e3,sx:V,sy:Di-.01,sz:(De-jt)/1e3-.01,t:qn(Et/11+(Nt>0?.04:0)),c:xe(jt+Nt*7,Et+20)})})}U.gable=new T(_e,L.block,vt,"drop",{d:.12,h:1,colors:!0})}let ie=gi/2e3*at,J=(ie+Oi)/Math.cos(Ai),kt=-k/2-Oi,Kt=k/2+Oi,gt=rr+ie*Math.tan(Ai),_t=gt-(ie+Oi)*Math.tan(Ai),re=(vt,Et)=>{let ae=vt*(ie+Oi)/2;return{y:gt-(ie+Oi)/2*Math.tan(Ai)+Math.cos(Ai)*Et,z:ae+vt*Math.sin(Ai)*Et}};{let vt=[],Et=[],ae=[],Mt=[],Nt=[];for(let qt of[1,-1]){let Tt=Math.round((Kt-kt)/.6);for(let ve=0;ve<=Tt;ve++){let ze=yn(kt+.05,Kt-.05,ve/Tt),Xe=re(qt,.1);vt.push({x:ze,y:Xe.y,z:Xe.z,sx:.06,sy:.2,sz:J,rx:qt*Ai,t:qn(ve/Tt*.85+(qt<0?.1:0))})}let ue=.5,Le=Math.ceil((Kt-kt)/ue);for(let ve=0;ve<Le;ve++){let ze=kt+ve*ue,Xe=Math.min(ze+ue,Kt),Jn=qn(ve/Le*.9+(qt<0?.06:0)),ke=re(qt,.215),Nn=re(qt,.245),Un=re(qt,.27);Et.push({x:(ze+Xe)/2,y:ke.y,z:ke.z,sx:Xe-ze-.004,sy:.02,sz:J+.06,rx:qt*Ai,t:Jn}),ae.push({x:Xe,y:Nn.y,z:Nn.z,sx:.05,sy:.055,sz:J+.06,rx:qt*Ai,t:Jn}),Mt.push({x:(ze+Xe)/2,y:Un.y+.02,z:Un.z,sx:Xe-ze,sy:.08,sz:J-.35,rx:qt*Ai,t:0})}let be=.9;for(let ve of[0,.1]){let ze=qt*(ie+Oi-(be+ve)*Math.cos(Ai)),Xe=_t+(be+ve)*Math.sin(Ai)+.3;Nt.push({x:0,y:Xe-.02,z:ze,sx:k*.9,sy:.018,sz:.018,t:0})}}U.rafters=new T(_e,L.wood,vt,"drop",{d:.15,h:1.2}),U.metal=new T(_e,L.metal,Et,"drop",{d:.14,h:1.6}),U.ribs=new T(_e,L.rib,ae,"drop",{d:.14,h:1.6,cast:!1}),U.roofSnow=new T(_e,L.roofSnow,Mt,"pop",{d:.01,cast:!1}),U.guards=new T(_e,L.frame,Nt,"pop",{d:1,cast:!1});let jt=[],De=[],Ee=[],pe=[];for(let qt of[1,-1]){jt.push({x:0,y:_t+.08,z:qt*(ie+Oi+.02),sx:Kt-kt+.06,sy:.24,sz:.04,t:0}),De.push({x:0,y:_t-.03,z:qt*(ie+Oi/2+.03),sx:Kt-kt,sy:.02,sz:Oi-.02,t:0}),Ee.push({x:0,y:_t+.02,z:qt*(ie+Oi+.12),sx:Kt-kt+.1,sy:.12,sz:.14,t:0});for(let Tt of[-1,1])pe.push({x:Tt*(k/2+.15),y:(_t+.02)/2,z:qt*(ie+Oi+.12),sx:.09,sy:_t+.02,sz:.09,t:0})}for(let qt of[kt-.02,Kt+.02])for(let Tt of[1,-1]){let ue=re(Tt,.1);jt.push({x:qt,y:ue.y,z:ue.z,sx:.04,sy:.28,sz:J+.05,rx:Tt*Ai,t:0});let Le=re(Tt,-.02);De.push({x:qt+Math.sign(qt)*-.25,y:Le.y,z:Le.z,sx:.48,sy:.02,sz:J,rx:Tt*Ai,t:0})}U.fascia=new T(_e,L.frame,jt,"pop",{d:1}),U.soffit=new T(_e,L.soffit,De,"pop",{d:1,cast:!1}),U.gutter=new T(_e,L.frame,Ee,"pop",{d:1,cast:!1}),U.pipes=new T(Pn,L.frame,pe,"grow",{d:1}),$.ridge=new Ne(_e,L.metal),$.ridge.position.set(0,gt+.26,0),$.ridge.rotation.x=Math.PI/4,$.ridge.userData.size=[Kt-kt,.24,.24],$.ridge.castShadow=!0,b.add($.ridge),pt.roof=new R(-k*.18,gt-.6,ie*.45)}{let vt=[],Et=[],ae=[],Mt=[],Nt=[],jt=[],De=[];Pd.forEach(([Ee,pe,qt,Tt])=>{let[ue,Le]=F(Tt),be=Be+ue*Di,ve=Be+(Le+1)*Di,ze=(pe+qt)/2,Xe=(qt-pe)/1e3*at,Jn=Rt[Ee],ke=Ee==="N"||Ee==="W"?-1:1,Nn=V*.12*ke,Un=.065,Bn=(is,Ks,Js)=>Jn.fixed==="z"?{x:dt(ze)+is,y:Ks,z:Jn.c+(Js===void 0?Nn:Js)}:{x:Jn.c+(Js===void 0?Nn:Js),y:Ks,z:tt(ze)+is},Zn=(is,Ks,Js)=>Jn.fixed==="z"?{sx:is,sy:Ks,sz:Js||.1}:{sx:Js||.1,sy:Ks,sz:is},pi=qn(vt.length/80),Ys=(is,Ks,Js,kl)=>vt.push(Object.assign(Bn(is,Ks),Zn(Js,kl),{t:pi}));Ys(0,ve-Un/2,Xe,Un),Ys(0,be+Un/2,Xe,Un),Ys(-Xe/2+Un/2,(be+ve)/2,Un,ve-be),Ys(Xe/2-Un/2,(be+ve)/2,Un,ve-be),Tt!=="d"&&Xe>1.1&&Ys(0,(be+ve)/2,Un*.8,ve-be),Tt==="w"&&Ys(0,be+(ve-be)*.72,Xe,Un*.7),Tt==="d"&&Xe>1.2&&Ys(0,(be+ve)/2,Un,ve-be);let Zs=Object.assign(Bn(0,(be+ve)/2),Zn(Xe-.06,ve-be-.06,.03),{t:pi,door:Tt==="d"&&Xe<1.2});if(Zs.door?Mt.push(Zs):(Tt==="d"&&(Zs.terraceDoor=!0),Ee==="S"&&Tt==="w"&&(Zs.southWin=Xe),Et.push(Zs)),Tt!=="d"&&ae.push(Object.assign(Bn(0,be-.02,ke*(V/2+.11)),Zn(Xe+.1,.03,.2),{t:pi})),Zs.door){Nt.push(Object.assign(Bn(Xe*.36,Be+1.05,Nn+ke*.06),Zn(.04,.45,.04),{t:pi}));for(let is of[-1,1])De.push(Object.assign(Bn(is*(Xe/2+.35),Be+2.05,ke*(V/2+.12)),Zn(.14,.26,.14),{t:pi})),jt.push(Object.assign(Bn(is*(Xe/2+.35),Be+1.95,ke*(V/2+.17)),Zn(.09,.12,.05),{t:pi}))}Tt==="d"&&Xe>1.2&&(De.push(Object.assign(Bn(Xe/2+.4,Be+2.05,ke*(V/2+.12)),Zn(.14,.26,.14),{t:pi})),jt.push(Object.assign(Bn(Xe/2+.4,Be+1.95,ke*(V/2+.17)),Zn(.09,.12,.05),{t:pi})))}),U.frames=new T(_e,L.frame,vt,"pop",{d:.2}),U.glass=new T(_e,L.glass,Et,"pop",{d:.2,cast:!1}),U.door=new T(_e,L.frame,Mt,"pop",{d:.5}),U.handle=new T(_e,L.chrome,Nt,"pop",{d:.5,cast:!1}),U.sill=new T(_e,L.sill,ae,"pop",{d:.3}),U.lampBody=new T(_e,L.frame,De,"pop",{d:.5,cast:!1}),U.lamp=new T(_e,L.lamp,jt,"pop",{d:.5,cast:!1}),$.glows=new Ve,Et.concat(jt).forEach((Ee,pe)=>{let qt=pe>=Et.length,Tt=new na(new uo({map:wt,color:16777215,transparent:!0,opacity:0,depthWrite:!1,blending:$r,fog:!1})),ue=qt?1.4:Math.max(Ee.sx,Ee.sz,.8)*2.2;Tt.scale.set(ue,ue*.9,1),Tt.position.set(Ee.x,Ee.y,Ee.z),Tt.userData.lamp=qt,$.glows.add(Tt)}),b.add($.glows)}{let vt=V/2+.035,Et=.07,ae=[],Mt=[];for(let jt of["N","S","W","E"]){let De=Rt[jt],Ee=jt==="N"||jt==="W"?-1:1,pe=jt==="N"||jt==="S",qt=pe?-Et*1e3/at:Mi,Tt=pe?Ei+Et*1e3/at:gi-Mi,ue=Pd.filter(be=>be[0]===jt),Le=[0,3,5,9,wo];for(let be=0;be<Le.length-1;be++){let ve=Le[be],ze=Le[be+1],Xe=[];ue.forEach(Jn=>{let[ke,Nn]=F(Jn[3]);ke<ze&&Nn+1>ve&&Xe.push([Jn[1],Jn[2]])}),Pt(qt,Tt,1e9,0,Xe).forEach(([Jn,ke])=>{let Nn=(Jn+ke)/2,Un=(ke-Jn)/1e3*at,Bn=Be+ve*Di+(ve===0?.04:0),Zn=Be+ze*Di+(ze===wo?To:0);ae.push(pe?{x:dt(Nn),y:(Bn+Zn)/2,z:De.c+Ee*vt,sx:Un,sy:Zn-Bn,sz:Et}:{x:De.c+Ee*vt,y:(Bn+Zn)/2,z:tt(Nn),sx:Et,sy:Zn-Bn,sz:Un})})}ue.forEach(([,be,ve,ze])=>{let[Xe,Jn]=F(ze),ke=Be+Xe*Di,Nn=Be+(Jn+1)*Di,Un=V*.38,Bn=De.c+Ee*(V/2-Un/2+.035);for(let Ys of[be,ve])ae.push(pe?{x:dt(Ys),y:(ke+Nn)/2,z:Bn,sx:.03,sy:Nn-ke,sz:Un}:{x:Bn,y:(ke+Nn)/2,z:tt(Ys),sx:Un,sy:Nn-ke,sz:.03});let Zn=(be+ve)/2,pi=(ve-be)/1e3*at;ae.push(pe?{x:dt(Zn),y:Nn-.015,z:Bn,sx:pi,sy:.03,sz:Un}:{x:Bn,y:Nn-.015,z:tt(Zn),sx:Un,sy:.03,sz:pi})}),Mt.push(pe?{x:0,y:Be/2+.02,z:De.c+Ee*vt,sx:k+2*Et,sy:Be+.04,sz:Et+.01}:{x:De.c+Ee*vt,y:Be/2+.02,z:0,sx:Et+.01,sy:Be+.04,sz:W}),Mt.push(pe?{x:0,y:Be+.05,z:De.c+Ee*(vt+.05),sx:k+2*Et+.1,sy:.025,sz:.12}:{x:De.c+Ee*(vt+.05),y:Be+.05,z:0,sx:.12,sy:.025,sz:W+.1})}for(let jt of[dt(Mi/2),dt(Ei-Mi/2)]){let De=jt<0?-1:1;for(let Ee=0;Ee<24;Ee++){let pe=rr+Ee*.125,qt=gi/2e3*at-(Ee+1)*.125/Math.tan(Ai)+.06;if(qt<.05)break;ae.push({x:jt+De*vt,y:pe+.0625,z:0,sx:Et,sy:.126,sz:qt*2})}}let Nt=(jt,De)=>{let Ee=new Ii(_e,De,jt.length);return jt.forEach((pe,qt)=>{Ft.position.set(pe.x,pe.y,pe.z),Ft.rotation.set(0,0,0),Ft.scale.set(pe.sx,pe.sy,pe.sz),Ft.updateMatrix(),Ee.setMatrixAt(qt,Ft.matrix)}),Ee.castShadow=Ee.receiveShadow=!0,Ee.frustumCulled=!1,Ee};$.plaster=Nt(ae,L.plaster),$.plinth=Nt(Mt,L.plinth),b.add($.plaster,$.plinth),pt.plaster=new R(dt(Ei),Be+1.9,tt(gi*.3))}{let vt=[],Et=dt(Lr[0]),ae=dt(Lr[2]),Mt=tt(Lr[1]),Nt=tt(Lr[3]),jt=Math.round((Nt-Mt)/.15);for(let ke=0;ke<jt;ke++){let Nn=Mt+(ke+.5)*(Nt-Mt)/jt;vt.push({x:(Et+ae)/2,y:Be-.06,z:Nn,sx:ae-Et,sy:.04,sz:(Nt-Mt)/jt-.012,t:ke/jt,c:new Ut(Je.deck).multiplyScalar(.9+pr(ke*3.3)*.2)})}for(let ke=0;ke<2;ke++)vt.push({x:(Et+ae)/2,y:(Be-.08)*(1-ke*.5)/2,z:Nt+.17+ke*.32,sx:1.8*at,sy:(Be-.08)*(1-ke*.5),sz:.32,t:1,c:Je.deck.clone()});U.deck=new T(_e,L.deck,vt,"slideX",{d:.25,colors:!0});let De=[],Ee=[],pe=Be-.04,qt=.9,Tt=(Et+ae)/2,ue=.95*at,Le=(ke,Nn,Un,Bn,Zn)=>{for(let pi=0;pi<=Zn;pi++)De.push({x:yn(ke,Un,pi/Zn),y:pe+qt/2,z:yn(Nn,Bn,pi/Zn),sx:.07,sy:qt,sz:.07,t:pi/Zn})};Le(Et+.05,Nt-.05,Tt-ue,Nt-.05,3),Le(Tt+ue,Nt-.05,ae-.05,Nt-.05,2),Le(Et+.05,Mt+.3,Et+.05,Nt-.05,2);let be=(ke,Nn,Un,Bn)=>{let Zn=Math.hypot(Un-ke,Bn-Nn),pi=Math.atan2(Un-ke,Bn-Nn);De.push({x:(ke+Un)/2,y:pe+qt,z:(Nn+Bn)/2,sx:.06,sy:.07,sz:Zn,ry:pi,t:1}),Ee.push({x:(ke+Un)/2,y:pe+qt+.06,z:(Nn+Bn)/2,sx:.1,sy:.05,sz:Zn,ry:pi,t:0})};be(Et+.05,Nt-.05,Tt-ue,Nt-.05),be(Tt+ue,Nt-.05,ae-.05,Nt-.05),be(Et+.05,Mt+.3,Et+.05,Nt-.05),U.rail=new T(_e,L.deck,De.map(ke=>Object.assign(ke,{c:Je.deck.clone().multiplyScalar(.85)})),"grow",{d:.3,colors:!0}),U.railSnow=new T(_e,L.roofSnow,Ee,"pop",{d:1,cast:!1}),$.deckBase=new Ne(_e,L.concrete),$.deckBase.position.set((Et+ae)/2,(Be-.08)/2,(Mt+Nt)/2),$.deckBase.userData.size=[ae-Et-.1,Be-.08,Nt-Mt-.1],$.deckBase.castShadow=$.deckBase.receiveShadow=!0,b.add($.deckBase),pt.terrace=new R((Et+ae)/2,Be+.1,Nt),D.position.set(dt(5600),Be+2.2,tt(gi)+.6);let ve=dt(bo[0]),ze=dt(bo[2]),Xe=tt(bo[1]),Jn=tt(bo[3]);U.porch=new T(_e,L.concrete,[{x:(ve+ze)/2,y:(Be-.02)/2,z:(Xe+Jn)/2,sx:ze-ve,sy:Be-.02,sz:Jn-Xe,t:0},{x:(ve+ze)/2,y:(Be-.2)/2,z:Xe-.17,sx:ze-ve-.3,sy:Be-.2,sz:.34,t:.15},{x:(ve+ze)/2,y:(Be-.3)/2,z:Xe-.47,sx:ze-ve-.6,sy:Be-.3,sz:.3,t:.25}],"grow",{d:.4}),U.porchPost=new T(_e,L.post,[{x:ve+.1,y:Be+1.25,z:Xe+.1,sx:.1,sy:2.5,sz:.1,t:.35},{x:ze-.1,y:Be+1.25,z:Xe+.1,sx:.1,sy:2.5,sz:.1,t:.45}],"grow",{d:.4}),U.canopy=new T(_e,L.metal,[{x:(ve+ze)/2,y:Be+2.6,z:(Xe+Jn)/2-.15,sx:ze-ve+.5,sy:.08,sz:Jn-Xe+.6,rx:-.12,t:0}],"pop",{d:1}),O.position.set((ve+ze)/2,Be+2.2,Xe+.3),pt.porch=new R(ze+.4,Be+2.6,Xe)}{let vt=k/2,Et=W/2,ae=.03,Mt=rr,Nt=rr+ie*Math.tan(Ai),jt=[],De=(pe,qt)=>{let Tt=new R(qt[0]-pe[0],qt[1]-pe[1],qt[2]-pe[2]),ue=Tt.length();Tt.normalize();let Le=Math.max(1,Math.floor(ue/.62));for(let be=0;be<Le;be++){let ve=(be+.3)*(ue/Le),ze=new R(pe[0],pe[1],pe[2]).addScaledVector(Tt,ve),Xe=Math.atan2(Tt.x,Tt.z),Jn=-Math.asin(fi.clamp(Tt.y,-1,1));jt.push({x:ze.x,y:ze.y,z:ze.z,sx:.04,sy:.04,sz:Math.min(.36,ue/Le*.6),ry:Xe,rx:Jn,t:0})}},Ee=[[-vt,Et],[vt,Et],[vt,-Et],[-vt,-Et]];for(let pe=0;pe<4;pe++){let qt=Ee[pe],Tt=Ee[(pe+1)%4];De([qt[0],ae,qt[1]],[Tt[0],ae,Tt[1]]),De([qt[0],Mt,qt[1]],[Tt[0],Mt,Tt[1]]),De([qt[0],ae,qt[1]],[qt[0],Mt,qt[1]])}De([-vt,Nt,0],[vt,Nt,0]);for(let pe of[-vt,vt])De([pe,Mt,-Et],[pe,Nt,0]),De([pe,Mt,Et],[pe,Nt,0]);L.ghost=L.ghost||new ji({color:2369066,transparent:!0,opacity:.55,depthWrite:!1}),U.ghost=new T(_e,L.ghost,jt,"pop",{d:1,cast:!1,receive:!1}),$.ghost=U.ghost.mesh}Object.values(U).forEach(vt=>b.add(vt.mesh)),Ue.scale.set(k*1.9,W*2.1,1),f.add(b),Yt(),Tn(),typeof li!="undefined"&&(li.life={az:-6,pol:66,r:15.5+3*at,ty:1,tx:dt(4200),tz:tt(Lr[3])+.8,abs:!0}),gn.layout({Wm:k,Dm:W,terr:{x0:dt(Lr[0]),x1:dt(Lr[2]),z0:tt(Lr[1]),z1:tt(Lr[3]),y:Be-.04}}),an.uZone.value=[0,0,k/2+4,W/2+4],an.uHouse.value=[0,(-W/2-1.9+W/2+2.9)/2,k/2+.3,(W+4.8)/2],z=!0,Ur(!0)}let lt=null;function Yt(){lt&&f.remove(lt),lt=new Ve;let C=Ei/1e3*at,k=gi/1e3*at,W=Math.max(14,C/2+8),V=-(k/2+12),Rt=k/2+12.5,Dt=[],$t=[],xe=[],ie=[dt(3500)-1.4,dt(3500)+1.4],J=(Tt,ue,Le,be,ve,ze)=>{let Xe=Math.hypot(Le-Tt,be-ue),Jn=Math.ceil(Xe/2.5),ke=ue===be;for(let Nn=0;Nn<=Jn;Nn++){let Un=Nn/Jn,Bn=yn(Tt,Le,Un),Zn=yn(ue,be,Un),pi=yn(ve,ze,Un);if(ke&&ue===V&&Bn>ie[0]&&Bn<ie[1]||Dt.push({x:Bn,y:.8,z:Zn,sx:.08,sy:1.6,sz:.08,t:pi}),Nn===Jn)continue;let Zs=yn(Tt,Le,(Nn+1)/Jn),is=yn(ue,be,(Nn+1)/Jn),Ks=(Bn+Zs)/2;if(ke&&ue===V&&Ks>ie[0]-1.25&&Ks<ie[1]+1.25)continue;for(let Co of[.35,1.2])$t.push({x:Ks,y:Co,z:(Zn+is)/2,sx:ke?Math.abs(Zs-Bn):.04,sy:.05,sz:ke?.04:Math.abs(is-Zn),t:pi});let Js=Math.hypot(Zs-Bn,is-Zn),kl=Math.floor(Js/.17);for(let Co=0;Co<kl;Co++){let Fd=(Co+.5)/kl,nm=yn(Bn,Zs,Fd),im=yn(Zn,is,Fd),Od=1.42+Co%2*.04;xe.push({x:nm+(ke?0:.03),y:.12+Od/2,z:im+(ke?.03:0),sx:ke?.09:.02,sy:Od,sz:ke?.02:.09,t:qn(pi+.01)})}}};J(-W,Rt,W,Rt,0,.25),J(W,Rt,W,V,.25,.5),J(W,V,-W,V,.5,.75),J(-W,V,-W,Rt,.75,1),U.fencePost=new T(_e,L.post,Dt,"grow",{d:.05}),U.fenceRail=new T(_e,L.post,$t,"grow",{d:.05,cast:!1}),U.picket=new T(_e,L.picket,xe,"grow",{d:.04});let kt=[],Kt=tt(bo[1])-.75,gt=0;for(let Tt=V+.3;Tt<Kt;Tt+=.54){for(let ue of[-.27,.27])kt.push({x:dt(3500)+ue,y:.03,z:Tt,sx:.5,sy:.06,sz:.5,t:0,c:new Ut(Je.paver).multiplyScalar(.9+pr(gt*1.7)*.18)});gt++}kt.forEach((Tt,ue)=>Tt.t=ue/kt.length),U.paver=new T(_e,L.paver,kt,"drop",{d:.15,h:.5,cast:!1,colors:!0});let _t=[],re=[];for(let Tt=0;Tt<4;Tt++){let ue=yn(V+2,Kt-1,Tt/3),Le=dt(3500)+(Tt%2?.85:-.85);_t.push({x:Le,y:.3,z:ue,sx:.1,sy:.6,sz:.1,t:Tt/4}),re.push({x:Le,y:.56,z:ue,sx:.12,sy:.08,sz:.12,t:Tt/4})}U.bollard=new T(Pn,L.post,_t,"grow",{d:.4,cast:!1}),U.bollardTop=new T(Pn,L.lamp,re,"pop",{d:.4,cast:!1}),$.bolGlow=new Ve,re.forEach(Tt=>{let ue=new na(new uo({map:wt,transparent:!0,opacity:0,depthWrite:!1,blending:$r,fog:!1}));ue.scale.set(1.2,1.2,1),ue.position.set(Tt.x,Tt.y,Tt.z),$.bolGlow.add(ue)}),lt.add($.bolGlow);let vt=[],Et=[],ae=[],Mt=[],Nt=[],jt=[[-W+2.2,-3.5,9],[-W+3.5,V+4,11],[W-2.5,V+3,10.5],[-W+1.8,V+8.5,8],[W-1.8,-6.5,7.5],[-W+6.5,V+1.8,7],[1.5,V+2.2,9],[W-5,V+1.5,8]],De=[[W-3.2,-1.2,9],[-W+3.2,2.8,8.5],[C/2+3.4,V+4.5,9.5],[-W+2.6,Rt-2.2,7.5],[W-2.4,4.6,8]];An={SP:jt.slice(),BT:De.slice()},jt.forEach(([Tt,ue,Le],be)=>{let ve={x:Tt,y:0,z:ue,sx:Le*.95,sy:Le,sz:Le*.95,ry:be*1.3,t:be/jt.length};(be%2?Et:vt).push(ve)}),De.forEach(([Tt,ue,Le],be)=>{let ve={x:Tt,y:0,z:ue,sx:Le,sy:Le,sz:Le,ry:be*2.1,t:qn(.25+be/De.length*.6)};ae.push(ve),Mt.push(Object.assign({},ve))});let Ee=[[-C/2-1.2,-k/2+1],[-C/2-1.3,2.5],[C/2+1.2,-2],[C/2+1.3,1.8],[dt(2e3),tt(bo[1])-.3],[dt(5200),tt(bo[1])-.2],[-W+1,Rt-1],[W-1,Rt-1.2],[W-1,0],[-W+1,-8],[dt(6500),k/2+1.1],[dt(9e3),k/2+1.2],[dt(11500),k/2+1.1]];Ee.forEach(([Tt,ue],Le)=>{let be=.9+pr(Le*2.7)*.6;Nt.push({x:Tt,y:0,z:ue,sx:be,sy:be*.85,sz:be,ry:Le,t:qn(.4+Le/Ee.length*.55)})}),U.sprA=new T(Fn[0],L.spruce,vt,"growBase",{d:.3}),U.sprB=new T(Fn[1],L.spruce,Et,"growBase",{d:.3}),U.birchT=new T(cn,L.trunk,ae,"growBase",{d:.3}),U.birchC=new T(Qn,L.leaf,Mt,"growBase",{d:.3}),U.birchW=new T(ni,L.twig,Mt.map(Tt=>Object.assign({},Tt)),"growBase",{d:.3,cast:!1}),U.birchH=new T(ii,L.haze,Mt.map(Tt=>Object.assign({},Tt)),"growBase",{d:.3,cast:!1}),U.bush=new T(Yn,L.bush,Nt,"growBase",{d:.3});let pe=new Gi(W*2,Rt-V);pe.rotateX(-Math.PI/2),$.lawn=new Ne(pe,new Ht({color:Je.grass.clone(),roughness:1,transparent:!0,opacity:0,polygonOffset:!0,polygonOffsetFactor:-1,depthWrite:!1})),$.lawn.position.set(0,.01,(V+Rt)/2),$.lawn.receiveShadow=!0,lt.add($.lawn);let qt=new Ne(new Gi(400,4.2),new Ht({color:It("#BDB3A0"),roughness:1,polygonOffset:!0,polygonOffsetFactor:-1}));qt.rotation.x=-Math.PI/2,qt.position.set(0,.03,V-3.4),qt.receiveShadow=!0,lt.add(qt),["fencePost","fenceRail","picket","paver","bollard","bollardTop","sprA","sprB","birchT","birchC","birchW","birchH","bush"].forEach(Tt=>lt.add(U[Tt].mesh)),an.uPath.value=[dt(3500),(V+Kt)/2,.6,(Kt-V)/2+.4],pt.site=new R(W,1.6,Rt),f.add(lt)}let Lt=null,Bt={parkZ:-1,roadZ:-20},se=Vp(L.block,L.film);f.add(se.group);let Ie=0,yt=[],Ae=[],en=[],Gt=null,ln=null;function Tn(){Lt&&f.remove(Lt),Lt=new Ve;let C=Ei/1e3*at,k=gi/1e3*at,W=C/2+2,V=1.7;Ae=[0,1,2,3].map(Rt=>new R(W+Rt%2*1.5,0,V-Math.floor(Rt/2)*1.4)),yt=Ae.map(Rt=>{let Dt=Pl(L.wood,L.block,L.film);return Dt.position.copy(Rt),Dt.visible=!1,Lt.add(Dt),Dt}),en=[2.4,.8,-.8,-2.4].map(Rt=>new R(C/2-Mi/2e3*1,0,Rt*Math.min(1,k/10))),Gt||(Gt=Pl(L.wood,L.block,L.film),Gt.visible=!1,f.add(Gt)),ln||(ln=Pl(L.wood,L.block,L.film).userData.stack,ln.visible=!1,f.add(ln)),se.setBase(C/2+6.6),Bt={parkZ:-1,roadZ:-(k/2+12)-3.4},f.add(Lt)}let gn=Hp();f.add(gn.group),gn.setShadows(!1);{let C=gn.group.getObjectByName("car");C&&(C.visible=!0),it(gn.group),C&&(C.visible=!1)}let zs=s?380:700,_s=new Wn,or=new Float32Array(zs*3),ar=new Float32Array(zs);for(let C=0;C<zs;C++)or[C*3]=(Math.random()-.5)*50,or[C*3+1]=Math.random()*18,or[C*3+2]=(Math.random()-.5)*50,ar[C]=.6+Math.random()*.8;_s.setAttribute("position",new Ke(or,3));let Bi=new Ar({size:.16,map:ye,transparent:!0,opacity:0,depthWrite:!1,color:16777215}),vi=new Wr(_s,Bi);vi.frustumCulled=!1,f.add(vi);let Cs=90,vs=new Wn,Rs=new Float32Array(Cs*3),ys=new Float32Array(Cs);for(let C=0;C<Cs;C++)ys[C]=Math.random();vs.setAttribute("position",new Ke(Rs,3));let Ps=new Ar({size:.9,map:ye,transparent:!0,opacity:0,depthWrite:!1,color:It("#CFC6B6")}),ds=new Wr(vs,Ps);ds.frustumCulled=!1,f.add(ds);let hn=null,kn=0;function Ms(){if(kn<2)return;Y.material.color.copy(Q.color).multiplyScalar(.7);let C=q.fromScene(ct,.02);hn&&hn.dispose(),hn=C,f.environment=C.texture,f.environmentIntensity=.6,z=!0}let Kn=(C,k)=>window.requestIdleCallback?window.requestIdleCallback(C,{timeout:k||1200}):setTimeout(C,60);function Nr(){if(kn||/[?&]envstub/.test(location.search))return;kn=1;let C=[];try{C=ut(()=>q.fromScene(ct,.02).dispose())}catch{}let k=()=>{kn=2;try{Ms(),G.dispose()}catch{}};Promise.all(C).then(()=>Kn(k),()=>Kn(k))}let nn=[["mark",1.4],["fam",1],["famGo",14],["dig",.6],["truckIn",2.6],["yard",6],["sand",.8],["xps",1.4],["piles",2.2],["grill",1.2],["slab",1.4],["floor",.6],["walls",8],["truckOut",2.6],["lintel",.6],["belt",.8],["gable",1],["rafters",1.1],["metal",1.4],["win",.9],["plaster",1.6],["porch",.8],["deck",.9],["lawn",1],["path",.7],["fence",1.8],["trees",1.4],["season",1.4],["gold",1.6],["dusk",1.8],["light",1.2],["door",.9],["wopen",1.2],["life",2.4]],ks={mark:"area",fam:"area",famGo:"base",truckIn:"base",truckOut:"pack",gold:"final",door:"final",wopen:"final",life:"final",dig:"base",yard:"base",sand:"base",xps:"base",piles:"base",grill:"base",slab:"base",floor:"base",walls:"pack",lintel:"pack",belt:"pack",gable:"pack",rafters:"pack",metal:"pack",win:"pack",plaster:"pack",porch:"pack",deck:"pack",lawn:"site",path:"site",fence:"site",trees:"site",season:"start",dusk:"final",light:"final"},Z={};nn.forEach(([C])=>Z[C]=0),Z.snow=0,Z.autumn=0,Z.spring=0;let v=Object.assign({},Z),z=!0,st=3,K=new Ut,et=new Ut,Ot={day:{top:It("#6F90B2"),hor:It("#F1D9BA"),sun:It("#FFD7A6"),sunI:3,hemiS:It("#B7CBE3"),hemiG:It("#9C8F78"),hemiI:1.15,fog:It("#E9D6BE")},winter:{top:It("#8FA8C2"),hor:It("#E6EBEF"),sun:It("#FFF1E0"),sunI:2.3,hemiS:It("#CFDDEA"),hemiG:It("#A9AEB4"),hemiI:1.3,fog:It("#E4E9ED")},autumn:{top:It("#8EA2B6"),hor:It("#EED6B4"),sun:It("#FFD49C"),sunI:2.8,hemiS:It("#C9D2DA"),hemiG:It("#8E7656"),hemiI:1.1,fog:It("#E8D5BA")},spring:{top:It("#5E95D0"),hor:It("#DDE9F0"),sun:It("#FFF3DC"),sunI:3.4,hemiS:It("#BFD8F0"),hemiG:It("#7E9A55"),hemiI:1.15,fog:It("#DCE6EA")},gold:{top:It("#5D7FAA"),hor:It("#F7C487"),sun:It("#FFB766"),sunI:3.4,hemiS:It("#B4BFD6"),hemiG:It("#9A7A52"),hemiI:.95,fog:It("#EFC9A0")},duskWarm:{top:It("#2C416D"),hor:It("#F0A062"),sun:It("#FF9A50"),sunI:1.3,hemiS:It("#7F95C2"),hemiG:It("#4A4440"),hemiI:.8,fog:It("#B08A7E")},duskCold:{top:It("#121F3B"),hor:It("#4F6E9E"),sun:It("#8EA8DA"),sunI:.55,hemiS:It("#6886BC"),hemiG:It("#2B3448"),hemiI:.95,fog:It("#3E5276")}},ne={top:new Ut,hor:new Ut,sun:new Ut,hemiS:new Ut,hemiG:new Ut,fog:new Ut,sunI:0,hemiI:0},bt={top:new Ut,hor:new Ut,sun:new Ut,hemiS:new Ut,hemiG:new Ut,fog:new Ut,sunI:0,hemiI:0};function Qt(C,k,W){W<=0||(C.top.lerp(k.top,W),C.hor.lerp(k.hor,W),C.sun.lerp(k.sun,W),C.hemiS.lerp(k.hemiS,W),C.hemiG.lerp(k.hemiG,W),C.fog.lerp(k.fog,W),C.sunI=yn(C.sunI,k.sunI,W),C.hemiI=yn(C.hemiI,k.hemiI,W))}function we(C,k){C.top.copy(k.top),C.hor.copy(k.hor),C.sun.copy(k.sun),C.hemiS.copy(k.hemiS),C.hemiG.copy(k.hemiG),C.fog.copy(k.fog),C.sunI=k.sunI,C.hemiI=k.hemiI}function He(C){we(bt,Ot.day),Qt(bt,Ot.spring,Z.spring*Z.season),Qt(bt,Ot.autumn,Z.autumn*Z.season),Qt(bt,Ot.winter,Z.snow*Z.season),we(ne,Ot.duskWarm),Qt(ne,Ot.duskCold,C),Qt(bt,Ot.gold,Z.gold),Qt(bt,ne,Z.dusk)}let un=new ws,oe=new R,Ze=new R,ei=new R,En=new R,In=null,si=C=>C<=0?0:C>=1?1:C*C*(3-2*C),he=1.19;function Ci(){let C=Z.yard,k=Z.walls,W=k>=.999&&C<.98||Z.lawn>.5,V=gt=>C>=(gt+.86)/4,Rt=gt=>C>=(gt+.27)/4,Dt=gt=>k>=(gt+.3)/4,$t=gt=>k>=(gt+.9)/4;yt.forEach((gt,_t)=>{gt.visible=V(_t)&&!W,gt.userData.stack.visible=!Dt(_t),gt.userData.film.visible=!Dt(_t)});let xe=se.pose(Z.truckIn,Z.truckOut,Bt.parkZ,Bt.roadZ);se.cargoVis(gt=>!Rt(gt));let ie=Be+(rr-Be)*k;En.set(Ae[0].x+.75,4.2,Ae[0].z-.7);let J=En,kt=1.8;Gt.visible=!1,ln.visible=!1;let Kt=(gt,_t,re,vt)=>{let Et=(ae,Mt)=>Mt.set(ae.x,Math.max(vt,ae.y+1),ae.z);return gt<.18?oe.lerpVectors(En,Et(_t,Ze),si(gt/.18)):gt<.3?oe.lerpVectors(Et(_t,Ze),_t,si((gt-.18)/.12)):gt<.4?oe.lerpVectors(_t,Et(_t,Ze),si((gt-.3)/.1)):gt<.75?oe.lerpVectors(Et(_t,Ze),Et(re,ei),si((gt-.4)/.35)):gt<.88?oe.lerpVectors(Et(re,ei),re,si((gt-.75)/.13)):oe.lerpVectors(re,Et(re,ei),si((gt-.88)/.12)).lerp(En,si((gt-.94)/.06))};if(C>.001&&C<.999&&k<.001){let gt=Math.min(3,Math.floor(C*4)),_t=C*4-gt,re=se.bedSlot(gt,new R);re.y+=he;let vt=Ae[gt].clone();vt.y+=he,J=Kt(_t,re,vt,re.y+.9),_t>=.27&&_t<.86&&(Gt.visible=!0,Gt.userData.film.visible=!0,Gt.userData.stack.visible=!0)}else if(k>.001&&k<.999){let gt=Math.min(3,Math.floor(k*4)),_t=k*4-gt,re=Ae[gt].clone();re.y+=he;let vt=en[gt].clone();vt.y=ie+1.05,J=Kt(_t,re,vt,ie+1.05+.7),_t>=.3&&_t<.9&&(ln.visible=!0),kt=Math.max(1.8,ie+2.6-J.y)}if(se.aim(J,kt,xe),In={target:J.toArray().map(gt=>+gt.toFixed(3)),hook:se.hookPoint(Ze).toArray().map(gt=>+gt.toFixed(3))},Gt.visible||ln.visible){let gt=se.hookPoint(ei);Gt.visible&&Gt.position.set(gt.x,gt.y-he,gt.z),ln.visible&&ln.position.set(gt.x,gt.y-he+.14,gt.z)}se.group.visible&&fe()&&Ie++}let je=new ws;function fe(){if(!se.group.visible)return!1;let C=Ei/1e3*at,k=gi/1e3*at,W=Z.rafters>.01?rr+k/2*Math.tan(Ai)+.5:Be+(rr-Be)*Z.walls+.15,V=Z.rafters>.01?Oi+.2:.1;return je.min.set(-C/2-V,0,-k/2-V),je.max.set(C/2+V,W,k/2+V),se.boomPoints().some(Rt=>je.containsPoint(Rt))}let ge=null;function bn(){let C=Z.win>.99?eo(Z.wopen):0,k=U.glass?U.glass.items.filter(V=>V.southWin):[];if((!ge||ge.userData.n!==k.length*2||ge.parent!==b)&&(ge&&b.remove(ge),ge=new Ii(_e,L.glass,Math.max(1,k.length*2)),ge.userData.n=k.length*2,ge.frustumCulled=!1,b.add(ge)),ge.visible=C>.001,!ge.visible)return;let W=0;for(U.glass.items.forEach((V,Rt)=>{if(!V.southWin)return;Ft.position.set(0,-10,0),Ft.scale.set(0,0,0),Ft.rotation.set(0,0,0),Ft.updateMatrix(),U.glass.mesh.setMatrixAt(Rt,Ft.matrix),U.glass.mesh.instanceMatrix.needsUpdate=!0,U.glass.last=-1;let Dt=V.southWin>1.1,$t=Dt?V.sx/2:V.sx,xe=1.15*C;for(let ie of Dt?[-1,1]:[-1]){let J=V.x+ie*V.sx/2;Ft.position.set(J-ie*Math.cos(xe)*$t/2,V.y,V.z+Math.sin(xe)*$t/2+.02),Ft.rotation.set(0,ie*xe,0),Ft.scale.set($t-.02,V.sy,V.sz),Ft.updateMatrix(),ge.setMatrixAt(W++,Ft.matrix)}});W<ge.userData.n;W++)Ft.scale.set(0,0,0),Ft.updateMatrix(),ge.setMatrixAt(W,Ft.matrix);ge.instanceMatrix.needsUpdate=!0}let An=null,$n=new Map,Me=new R,xi=new R,Wi=new R,jn=new Ye;function Si(C){if(!An||!U.sprA||!(qi||$n.size>0))return;let W=Ei/1e3*at,V=gi/1e3*at,Rt=[[0,2.2,0],[W*.35,2,0],[-W*.35,2,0],[0,4.5,0],[0,1.2,V*.35],[0,1.2,-V*.35]],Dt=(xe,ie,J)=>{Wi.set(xe,J*.55,ie);let kt=J*.34;for(let Kt of Rt){Me.copy(y.position),xi.set(Kt[0],Kt[1],Kt[2]);let gt=xi.sub(Me),_t=gt.lengthSq(),re=Math.max(0,Math.min(1,Wi.clone().sub(Me).dot(gt)/_t));if(Me.addScaledVector(gt,re).distanceTo(Wi)<kt)return!0}return!1},$t=[];An.SP.forEach(([xe,ie,J],kt)=>$t.push({key:"s"+kt,x:xe,z:ie,h:J,parts:[[kt%2?U.sprB:U.sprA,Math.floor(kt/2)]]})),An.BT.forEach(([xe,ie,J],kt)=>$t.push({key:"b"+kt,x:xe,z:ie,h:J,parts:["birchT","birchC","birchW","birchH"].map(Kt=>[U[Kt],kt])}));for(let xe of $t){let ie=qi&&Dt(xe.x,xe.z,xe.h)?1:0,J=$n.get(xe.key),kt=J?J.f:0,Kt=kt+(ie-kt)*Math.min(1,C*3.5);!J&&Kt<.01||(J||(J={f:0,ghosts:[]},$n.set(xe.key,J)),J.f=Kt,xe.parts.forEach(([gt,_t],re)=>{if(!gt||_t>=gt.items.length)return;let vt=J.ghosts[re];if(!vt){let Et=gt.mesh.material.clone();Et.transparent=!0,Et.depthWrite=!1,vt=new Ne(gt.mesh.geometry,Et),vt.matrixAutoUpdate=!1,vt.castShadow=!1,vt.receiveShadow=!0,f.add(vt),J.ghosts[re]=vt,gt.mesh.getMatrixAt(_t,jn),vt.userData.m=jn.clone(),vt.userData.vis=gt.mesh.visible}vt.matrix.copy(vt.userData.m),vt.visible=gt.mesh.visible&&Kt>.01,vt.material.opacity=1-.8*Kt,Kt>.01?(Ft.position.set(0,-50,0),Ft.scale.set(0,0,0),Ft.rotation.set(0,0,0),Ft.updateMatrix(),gt.mesh.setMatrixAt(_t,Ft.matrix)):gt.mesh.setMatrixAt(_t,vt.userData.m),gt.mesh.instanceMatrix.needsUpdate=!0}),Kt<=.01&&(J.ghosts.forEach(gt=>{gt&&(f.remove(gt),gt.material.dispose())}),$n.delete(xe.key)))}z=!0}function Is(){let C=Ei/1e3*at,k=gi/1e3*at,W=rr+k/2*Math.tan(Ai)+.5;return un.set(new R(-C/2-Oi-.25,0,-k/2-Oi-.3),new R(C/2+Oi+.25,W,k/2+Oi+.3))}function xr(C,k,W,V,Rt){if(W<=.001){C.visible=!1;return}C.visible=!0;let[Dt,$t,xe]=k;Rt==="y"?(C.scale.set(Dt,$t*W,xe),C.position.y=V+$t*W/2):(C.scale.set(Dt*W,$t,xe*W),C.position.y=V+$t/2)}function Ur(C){let k=Ei/1e3*at,W=gi/1e3*at,V=(Mt,Nt)=>U[Mt].update(Nt,C);V("stake",Z.mark),V("stakeTip",Z.mark),V("string",qn(Z.mark*1.1-.1)),V("lime",qn(Z.mark*1.2-.2)),U.string.mesh.visible=U.string.mesh.visible&&Z.walls<.25,U.stake.mesh.visible=U.stake.mesh.visible&&Z.lawn<.3,U.stakeTip.mesh.visible=U.stakeTip.mesh.visible&&Z.lawn<.3,U.lime.mesh.visible=U.lime.mesh.visible&&Z.sand+Z.piles<.6,L.earth.opacity=Z.dig*(1-Z.lawn),$.earth.visible=L.earth.opacity>.001,$.earth.scale.setScalar(.6+.4*eo(Z.dig)),xr($.sand,[k+1,.16,W+1],Z.sand,0,"y"),V("xps",Z.xps),xr($.slab,[k+.1,Be-.26,W+.1],Z.slab,.26,"y"),V("piles",Z.piles),V("grill",Z.grill),xr($.floor,[k-.1,.12,W-.1],Z.floor,Be-.12,"y"),V("walls",Z.walls),V("lintel",Z.lintel),V("belt",Z.belt),V("gable",Z.gable),V("rafters",Z.rafters),V("metal",Z.metal),V("ribs",Z.metal);let Rt=Z.metal>.9?1:0;V("fascia",Rt),V("soffit",Rt),V("gutter",Rt),V("pipes",Rt),V("guards",Rt),$.ridge.visible=Z.metal>.9,$.ridge.scale.set(...$.ridge.userData.size),V("frames",Z.win),V("glass",Z.win),V("door",Z.win),V("handle",Z.win),V("sill",Z.win),Z.win>.99&&U.glass.items.forEach((Mt,Nt)=>{if(!Mt.terraceDoor)return;let jt=eo(Z.door);Ft.position.set(Mt.x-Mt.sx*.48*jt,Mt.y,Mt.z-.06*jt),Ft.rotation.set(0,0,0),Ft.scale.set(Mt.sx,Mt.sy,Mt.sz),Ft.updateMatrix(),U.glass.mesh.setMatrixAt(Nt,Ft.matrix),U.glass.mesh.instanceMatrix.needsUpdate=!0,U.glass.last=-1}),bn();let Dt=Z.porch>.9?1:0;V("lampBody",Dt),V("lamp",Dt);let $t=Z.plaster;$.plaster.visible=$.plinth.visible=$t>.001;let xe=rr+gi/2e3*at*Math.tan(Ai)+.2;L.plaster.clippingPlanes[0].constant=yn(0,xe,eo($t)),Rd(L.plaster.color,K.set("#C9C2B4"),Je.plaster,qn($t*1.4-.3)),V("porch",Z.porch),V("porchPost",qn(Z.porch*1.3-.3)),V("canopy",qn(Z.porch*1.6-.6)),V("deck",Z.deck),V("rail",Z.deck),xr($.deckBase,$.deckBase.userData.size,Z.deck,0,"y"),L.office.opacity=.42*qn(Z.walls*3)*(1-qn(Z.rafters*2)),$.office.visible=L.office.opacity>.01,L.ghost.opacity=.6*(1-qn(Z.walls*2.5))*(1-qn((Z.slab+Z.floor)*.5)),U.ghost.update(1,C),$.ghost.visible=L.ghost.opacity>.01,Ue.material.opacity=.8*qn(Z.walls*2),Ci(),$.lawn.material.opacity=Z.lawn,V("paver",Z.path),V("bollard",Z.path),V("bollardTop",Z.path),V("fencePost",Z.fence),V("fenceRail",qn(Z.fence*1.1-.1)),V("picket",qn(Z.fence*1.15-.15));let ie=Z.season,J=Z.snow*ie,kt=Z.autumn*ie,Kt=Z.spring*ie;V("sprA",Z.trees),V("sprB",Z.trees),V("birchT",Z.trees),V("bush",Z.trees),V("birchC",Z.trees*qn(1-J*1.6)),V("birchW",Z.trees*qn(J*1.6-.2)),V("birchH",Z.trees*qn(J*1.6-.2)),X.visible=J<.5,ti.forEach(Mt=>Mt.visible=J>=.5),L.twig.color.set(16777215).multiplyScalar(yn(1,.75,Z.dusk)),an.uZoneK.value=qn(Z.dig*2)*(1-Z.lawn),an.uHouseK.value=qn((Z.sand+Z.piles+Z.slab)*2),an.uPathK.value=Z.path,an.uSnow.value=J,Rd(Q.color,Je.grassDry,Je.grass,qn(Kt*.6+.35*Z.lawn)),Q.color.lerp(K.set("#86A84A"),Kt*.6).lerp(Je.autumnGrass,kt*.6).lerp(Je.snow,J),mn.color.set(16777215).lerp(K.set("#C8B070"),kt*.55).lerp(et.set("#C4F07A"),Kt*.55),$.lawn.material.color.copy(Je.grass).lerp(K.set("#79A83E"),Kt*.8).lerp(Je.autumnGrass,kt*.5).lerp(Je.snow,J),Rd(L.leaf.color,Je.birchLeaf,Je.autumnLeaf,kt),L.spruce.color.set(16777215).lerp(K.set("#DDE6EA"),J*.55),L.bush.color.copy(Je.bush).lerp(K.set("#A88A4A"),kt*.6).lerp(et.set("#C9D2D8"),J*.7),L.roofSnow.opacity=J,U.railSnow.update(J>.01&&Z.deck>.95?1:0,C),U.roofSnow.update(J>.01&&Z.metal>.95?1:0,C),L.sand.color.copy(Je.sand).lerp(Je.snow,J*.5),Bi.opacity=Math.max(J*.9,kt*.9),Bi.color.copy(J>=kt?Je.snow:Je.autumnLeaf),Bi.size=J>=kt?.13:.2,vi.visible=Bi.opacity>.01;let gt=Math.sin(Math.PI*Z.slab)+Math.sin(Math.PI*Z.floor)*.6+Math.sin(Math.PI*Z.walls)*.35+Math.sin(Math.PI*Z.xps)*.3;Ps.opacity=qn(gt)*.22,ds.visible=Ps.opacity>.01,ds.userData.W=k,ds.userData.D=W,He(Z.snow),E.top.value.copy(bt.top),E.hor.value.copy(bt.hor),E.sunCol.value.copy(bt.sun),f.fog.color.copy(bt.fog),I.color.copy(bt.hemiS),I.groundColor.copy(bt.hemiG),I.intensity=bt.hemiI,A.color.copy(bt.sun),A.intensity=bt.sunI;let _t=fi.degToRad(yn(yn(yn(yn(-42,-38,J),-30,Kt),-72,Z.gold),yn(-75,-110,Z.snow),Z.dusk)),re=fi.degToRad(yn(yn(yn(yn(30,22,J),42,Kt*(1-Z.gold)),11,Z.gold),yn(7,22,Z.snow),Z.dusk));A.position.set(Math.sin(_t)*Math.cos(re)*50,Math.sin(re)*50,Math.cos(_t)*Math.cos(re)*50),E.sunDir.value.copy(A.position).normalize(),E.sunAmt.value=yn(.35,yn(1,.25,Z.snow),Z.dusk),o.toneMappingExposure=yn(1,yn(1.08,1.2,Z.snow),Z.dusk);let vt=yn(1,yn(.42,.5,Z.snow),Z.dusk);de[0].color.copy(Ge[0]).lerp(K.set("#A8B4BC"),J*.5).multiplyScalar(vt),de[1].color.copy(Ge[1]).lerp(K.set("#C2CCD3"),J*.5).multiplyScalar(vt);let Et=Z.light;L.glass.emissiveIntensity=Et*(zt?1.9:2.4),L.glass.color.copy(Je.glass).lerp(K.set("#5A4630"),Et*.6),L.lamp.emissiveIntensity=Et*7;let ae=!zt;$.glows&&$.glows.children.forEach((Mt,Nt)=>{Mt.material.opacity=Et*(Mt.userData.lamp?Dt?.9:0:(.5+.15*Math.sin(Nt*2.3))*(Z.win>.9?1:0)),Mt.visible=ae&&Mt.material.opacity>.01}),$.bolGlow&&$.bolGlow.children.forEach(Mt=>{Mt.material.opacity=Et*.8*(Z.path>.9?1:0),Mt.visible=ae&&Mt.material.opacity>.01}),O.intensity=Et*6*Dt,D.intensity=Et*6*(Z.deck>.9?1:0),zt&&(zt.bloom.enabled=Z.dusk>.02,zt.bloom.strength=yn(.08,.42,Z.dusk),zt.bloom.threshold=yn(2.6,1.25,Z.dusk),zt.grade.uniforms.uNight.value=Z.dusk,zt.grade.uniforms.uVig.value=yn(.28,.42,Z.dusk)),i.classList.toggle("is-dusk",Z.dusk>.5),z=!0,st=3}let zt=null;function Eo(){zt&&(zt.dispose(),zt=null);let C=i.clientWidth||540,k=i.clientHeight||450;zt=$p(o,f,y,u,C,k),i.classList.toggle("no-post",!zt),zt&&zt.setSize(C,k,S),i.classList.remove("q-high","q-medium","q-low"),i.classList.add("q-"+u),ce.count=zn[u],an.uWind.value=u==="low"?0:1}let Mn=new Vh(y,g);Mn.enableDamping=!0,Mn.dampingFactor=.08,Mn.enablePan=!1,Mn.enableZoom=!s,Mn.minDistance=20,Mn.maxDistance=80,Mn.minPolarAngle=fi.degToRad(s?40:28),Mn.maxPolarAngle=fi.degToRad(s?76:80),Mn.rotateSpeed=.55,Mn.autoRotateSpeed=.5,g.style.touchAction="pan-y";let li={plot:{az:28,pol:66,r:42,ty:2.2},mark:{az:16,pol:64,r:29.5,ty:1.2,tz:2.4,abs:!0},found:{az:38,pol:54,r:32,ty:.6,tx:2.6},walls:{az:26,pol:37,r:34,ty:1.4},roof:{az:36,pol:62,r:35,ty:3.4},finish:{az:22,pol:73,r:32,ty:2.5},site:{az:38,pol:64,r:50,ty:2,tz:-2},season:{az:30,pol:74,r:39,ty:2.7},final0:{az:6,pol:73,r:37,ty:2.6},fam:{az:8,pol:69,r:14.5,ty:1,tx:4.6,tz:4,abs:!0}},Li={fam:"fam",famGo:"found",truckIn:"found",truckOut:"roof",mark:"mark",dig:"found",yard:"found",sand:"found",xps:"found",piles:"found",grill:"found",slab:"found",floor:"found",walls:"walls",lintel:"walls",belt:"walls",gable:"roof",rafters:"roof",metal:"roof",win:"roof",plaster:"finish",porch:"finish",deck:"finish",lawn:"site",path:"site",fence:"site",trees:"site",season:"season"},Hn={az:28,pol:66,r:42,ty:2.2,tz:0,tx:0},On=null,Gs=-1e9,qi=!1,Fl=Math.tan(fi.degToRad(15));function io(){let C=y.aspect||1.2;return Math.max(.76,Fl*1.2/(Fl*C))}let Vs={life:1.08,plot:.86,mark:1,found:1.12,walls:1.08,roof:1.12,finish:1.18,site:.9,season:1.06},Hs=C=>i.clientWidth<600&&Vs[C]||1,Yi=!1;function Ws(){Mn.minDistance=Yi?Math.min(20,Hn.r*io()):20;let C=new Rr(Hn.r*io(),fi.degToRad(Hn.pol),fi.degToRad(Hn.az));Mn.target.set(Hn.tx||0,Hn.ty,Hn.tz||0),y.position.setFromSpherical(C).add(Mn.target),y.lookAt(Mn.target)}function Fr(){let C=new Rr().setFromVector3(y.position.clone().sub(Mn.target));Hn.r=C.radius/io(),Hn.pol=fi.radToDeg(C.phi),Hn.az=fi.radToDeg(C.theta),Hn.ty=Mn.target.y,Hn.tz=Mn.target.z,Hn.tx=Mn.target.x}let Ol=C=>C==="fam"&&window.innerWidth>768?"mark":C;function so(C,k){C=Ol(C);let W=li[C];if(!W||qi||performance.now()-Gs<2500)return;Fr();let V=W.az;for(;V-Hn.az>180;)V-=360;for(;V-Hn.az<-180;)V+=360;On&&On.kill();let Rt=W.r*(C==="plot"||W.abs?1:at)*Hs(C);if(Yi=Yi||C==="fam",!As){Yi=C==="fam",Object.assign(Hn,{az:V,pol:W.pol,r:Rt,ty:W.ty,tz:W.tz||0,tx:W.tx||0}),Ws(),z=!0;return}On=As.to(Hn,{az:V,pol:W.pol,r:Rt,ty:W.ty,tz:W.tz||0,tx:W.tx||0,duration:k||2,ease:"power3.inOut",onUpdate:()=>{Ws(),z=!0},onComplete:()=>{Yi=C==="fam",Ws()}})}Mn.addEventListener("start",()=>{Gs=performance.now(),On&&On.kill(),Mn.autoRotate=!1,qi&&Zt(!0)}),Mn.addEventListener("end",()=>{Gs=performance.now()}),Mn.addEventListener("change",()=>{z=!0});let Sa=document.createElement("div");Sa.className="h3d__tags",i.appendChild(Sa);let Xs={},ba={},w=[];function P(C){if(!Xs[C]){let k=document.createElement("span");k.className="h3d__tag"+(C==="office"?" h3d__tag--y":C.indexOf("dim")===0?" h3d__tag--dim":""),k.innerHTML="<i></i><b></b>",Sa.appendChild(k),Xs[C]=k}return Xs[C]}let N={mark:["dimW","dimD"],dig:["found"],yard:["found"],sand:["found"],xps:["found"],piles:["found"],grill:["found"],slab:["found"],floor:["found"],walls:["walls","office"],lintel:["belt","office"],belt:["belt","office"],gable:["roof"],rafters:["roof"],metal:["roof"],win:["roof"],plaster:["plaster"],porch:["porch"],deck:["terrace"]},j=new R;function ft(){let C=null;nn.forEach(([V])=>{Z[V]>.02&&N[V]&&(C=V)}),w=C&&Z.lawn<.05?N[C]:[];let k=i.clientWidth,W=i.clientHeight;Object.keys(Xs).forEach(V=>{w.indexOf(V)<0&&Xs[V].classList.remove("is-on")}),w.forEach(V=>{let Rt=pt[V];if(!Rt||!ba[V])return;let Dt=P(V);Dt.lastChild.textContent=ba[V],j.copy(Rt).project(y);let $t=(j.x*.5+.5)*k,xe=(-j.y*.5+.5)*W;Dt.classList.toggle("is-on",j.z<1&&$t>8&&$t<k-8&&xe>8&&xe<W-8),Dt.style.transform="translate3d("+$t.toFixed(1)+"px,"+xe.toFixed(1)+"px,0)",Dt.classList.toggle("is-left",$t>k*.62)})}let rt=null,Wt=null;function Xt(C){let k=null;return nn.forEach(([W])=>{C[W]>.01&&Li[W]&&(k=W)}),k}function xt(C){let k="none";return nn.forEach(([W])=>{C[W]>.01&&(k=ks[W])}),C.season>.01&&C.dusk<.01&&(k="start"),k}let Vt=2.4,Te=[],Re=0;function sn(){if(!rt)return 1;let C=rt.time();return Te.filter(W=>W>C+.001).length>=2?1.4:1}function Oe(){rt&&rt.timeScale(sn())}function Gn(C,k){let W={};C.forEach(([Rt,Dt])=>{if(Rt==="famGo"||Rt==="yard")return;let $t=Rt==="yard"&&v.yard<k("yard")?"site":ks[Rt];W[$t]=(W[$t]||0)+Math.max(.3,Dt*Math.abs(v[Rt]-k(Rt)))});let V={};return Object.keys(W).forEach(Rt=>V[Rt]=Math.min(1.25,W[Rt]>12?W[Rt]/12:1)),V}function Dn(C,k,W,V){let Rt=Gn(C,W),Dt=null,$t=Math.max(Re,rt.time()),xe=null;k.final&&C.length&&rt.add(()=>so("final0",1.6),$t);let ie=J=>J==="yard"&&v.yard<W("yard")?"site":ks[J];C.forEach(([J,kt],Kt)=>{let gt=ie(J),_t=C[Kt-1];(!_t||ie(_t[0])!==gt)&&(Te.push($t),rt.add(()=>{n({type:"start",group:gt}),Oe()},$t));let re=Li[J];re&&re!==Dt&&!k.final&&(Dt=re,rt.add(()=>so(re,2),$t)),J==="season"&&V&&rt.add(()=>{Z.snow=v.snow,Z.autumn=v.autumn,Z.spring=v.spring},$t),J==="dusk"&&($t+=.25),J==="truckIn"&&xe!=null&&($t=Math.max($t,xe+6.5)),J==="famGo"&&(xe=$t),rt.add(()=>{Wt=J},$t);let vt=J==="walls"||J==="yard"||J==="xps"||J==="metal"||J==="rafters"||J==="piles"||J==="fence",Et=J==="season"&&V?0:W(J),ae=Math.max(.8,kt*Math.abs(v[J]-Et)/(J==="famGo"||J==="walls"||J==="yard"?1:Rt[gt]||1))*(v[J]<Et?.6:1);rt.to(Z,{[J]:v[J],duration:ae,ease:J==="famGo"?"none":vt?"sine.inOut":"power3.inOut"},$t),$t+=J==="famGo"?Math.min(ae,1.2):J==="yard"&&v.yard>Et?Math.min(ae,1.6):ae;let Mt=C[Kt+1];(!Mt||ie(Mt[0])!==gt)&&(rt.add(()=>{n({type:"done",group:gt}),Oe()},$t),gt!=="final"&&($t+=Vt))}),k.final&&rt.add(()=>_n(),C.length?Math.max(0,$t-1.2):rt.duration()),Re=$t}function We(C,k){k=k||{};let W=Object.assign({},v);Object.assign(v,C),qi&&(On&&On.kill(),qi=!1);let V=["snow","autumn","spring"],Rt=k.final&&performance.now()-Gs>=2500;k.final&&(xn=Z.life>.999);let Dt=V.some(_t=>v[_t]!==W[_t]);if(rt&&!k.instant&&As&&nn.every(([_t])=>_t==="yard"||!(v[_t]<W[_t]-1e-4))&&(!Dt||W.season<1e-4)){let _t=nn.filter(([re])=>v[re]>W[re]+1e-4&&!(Rt&&re==="life"));if(v.yard<W.yard-1e-4){let re=_t.findIndex(([vt])=>ks[vt]==="site");_t.splice(re<0?_t.length:re,0,["yard",1.4])}Dn(_t,k,re=>W[re],Dt),Oe(),ns=1/0;return}let xe=V.some(_t=>C[_t]!==void 0&&C[_t]!==Z[_t]);if(rt&&rt.kill(),Te=[],k.instant||!As){if(nn.forEach(([_t])=>Z[_t]=v[_t]),Ln=v.life>.5,Z.snow=v.snow,Z.autumn=v.autumn,Z.spring=v.spring,Ur(),Ms(),k.shot!==!1){let _t=k.final?"life":Ol(Li[Ce()]||"plot"),re=li[_t];re&&(Yi=_t==="fam",Object.assign(Hn,{az:re.az,pol:re.pol,ty:re.ty,r:re.r*(re===li.plot||re.abs?1:at)*Hs(_t),tz:re.tz||0,tx:re.tx||0}),Ws())}n({type:"done",group:xt(v)}),z=!0;return}rt=As.timeline({onUpdate:()=>{let _t=performance.now();Ur();let re=performance.now();n({type:"progress",key:Wt,p:rt?rt.progress():1}),hi.app+=re-_t,hi.ev+=performance.now()-re,hi.tn++},onComplete:()=>{nn.forEach(([_t])=>{(_t!=="life"||xn)&&(Z[_t]=v[_t])}),Z.snow=v.snow,Z.autumn=v.autumn,Z.spring=v.spring,Ur(!0),rt=null,Wt=null,Te=[],ns=performance.now(),Ms(),n({type:"done",group:xt(v)})}});let ie=Z.life>.001&&v.life<Z.life-1e-4;ie?rt.to(Z,{life:v.life,duration:.45,ease:"power2.in",onComplete:()=>{Ln=!1,z=!0}}):v.life<.5&&(Ln=!1);let J=nn.filter(([_t])=>v[_t]<Z[_t]-1e-4&&!(ie&&_t==="life")).reverse(),kt=nn.filter(([_t])=>v[_t]>Z[_t]+1e-4&&!(Rt&&_t==="life"));xe&&v.season>0&&!kt.some(([_t])=>_t==="season")&&kt.push(["season",1.4]),kt.sort((_t,re)=>nn.findIndex(vt=>vt[0]===_t[0])-nn.findIndex(vt=>vt[0]===re[0]));let Kt=0;J.forEach(([_t,re])=>Kt+=re*.5*Math.abs(Z[_t]-v[_t]));let gt=Math.min(2.5,Kt>4?Kt/4:1);xe&&Z.season>0&&rt.to(Z,{season:0,duration:.6,ease:"power2.inOut"}),xe&&!kt.some(([_t])=>_t==="season")&&rt.add(()=>{Z.snow=v.snow,Z.autumn=v.autumn,Z.spring=v.spring}),J.length&&rt.add(()=>so(Li[Xt(v)]||"plot",1.6)),J.forEach(([_t,re])=>{xe&&_t==="season"||(rt.add(()=>{Wt="-"+_t}),rt.to(Z,{[_t]:v[_t],duration:Math.max(.25,re*.5*Math.abs(Z[_t]-v[_t]))/gt,ease:"power2.inOut"}))}),J.length&&rt.add(()=>n({type:"start",group:xt(v)})),Re=rt.duration(),Dn(kt,k,_t=>Z[_t],xe),Oe(),ns=1/0}function Ce(){return Xt(Z)}let xn=!0,Sn=null,Ln=!1,rn=null;function ci(){Ln||v.life<.5||(Ln=!0,z=!0,rn={cam:y.position.toArray().map(C=>+C.toFixed(3)),at:Mn.target.toArray().map(C=>+C.toFixed(3)),t:qs})}function _i(C){xn||v.life<.5||(xn=!0,ci(),C&&As?As.to(Z,{life:1,duration:1.2,ease:"power2.out",onUpdate:()=>{z=!0}}):(Z.life=1,z=!0),Sn={cam:y.position.toArray().map(k=>+k.toFixed(3)),at:Mn.target.toArray().map(k=>+k.toFixed(3)),soft:!!C,t:qs})}let bi=Mn.maxPolarAngle;function Zt(C){qi=!1,Mn.maxPolarAngle=bi,xn||_i(!0),C||(ns=performance.now()-2e3)}function _n(){if(!As||performance.now()-Gs<2500){_i(!0);return}Fr(),On&&On.kill(),qi=!0;let C=li.life,k=180;for(;k<Hn.az+60;)k+=360;for(;k-Hn.az>300;)k-=360;Mn.maxPolarAngle=fi.degToRad(88);let W=V=>V*at*Hs("season");On=As.timeline({onUpdate:()=>{Ws(),z=!0},onComplete:()=>Zt(!1)}),On.add(()=>ci(),.15),On.to(Hn,{az:k-90,pol:76,r:W(36),ty:2.2,tx:0,tz:0,duration:2.6,ease:"sine.in"}),On.to(Hn,{az:k-8,pol:81,r:W(21),ty:2,duration:2,ease:"none"}),On.add(()=>_i(!1)),On.to(Hn,{az:k+90,pol:76,r:W(36),ty:2.2,duration:2.4,ease:"none"}),On.to(Hn,{az:k+180+C.az,pol:C.pol,r:C.r*Hs("life"),ty:C.ty,tx:C.tx,tz:C.tz,duration:3.4,ease:"sine.out"})}let Cn=!0,yi=!1,ns=performance.now(),zi=performance.now(),Ds=0,fs=performance.now(),ps=0,ms=0,wa=0,Bl=s?.025:.036,Qp=s?.5:.6,ro={fps:0,dpr:S,frames:0,tier:u},hi={upd:0,rnd:0,n:0,sh:0,app:0,ev:0,tn:0,tag:0},Id="IntersectionObserver"in window?new IntersectionObserver(C=>{Cn=C[0].isIntersecting,Cn&&Ta()},{threshold:.01}):null;Id&&Id.observe(i),document.addEventListener("visibilitychange",()=>{document.hidden||Ta()});let tu=!1,Dd=!1;function Ta(){tu&&!yi&&(yi=!0,zi=performance.now(),requestAnimationFrame(Ud))}function Ao(){let C=i.clientWidth,k=i.clientHeight;!C||!k||(o.setSize(C,k,!1),y.aspect=C/k,y.updateProjectionMatrix(),zt&&zt.setSize(C,k,S),Fr(),Ws(),z=!0)}let Ld="ResizeObserver"in window?new ResizeObserver(Ao):null;Ld?Ld.observe(i):window.addEventListener("resize",Ao);function tm(){if(u==="high")u="medium";else if(u==="medium")u="low";else if(S>1)S=Math.max(1,S-.25);else return;S=Math.min(S,x[u],window.devicePixelRatio||1),o.setPixelRatio(S),Eo(),Ao(),Ur(!0),ro.tier=u,ro.dpr=S}let qs=0,Nd=0,Ri={cam:null,at:null,fov:y.fov,t:null};function Ud(C){if(!Cn||document.hidden){yi=!1;return}requestAnimationFrame(Ud);let k=performance.now(),W=Math.min(.05,(C-zi)/1e3);zi=C,qs+=W,Ri.t!=null&&(qs=Ri.t);let V=!rt&&!qi&&(!On||!On.isActive())&&C-Gs>6e3&&C-ns>3500;Mn.autoRotate=V&&!e&&Z.life<.5;let Rt=Mn.update(W);Ri.cam&&(y.position.set(...Ri.cam),y.lookAt(...Ri.at),y.fov!==Ri.fov&&(y.fov=Ri.fov,y.updateProjectionMatrix()),Rt=!0);let Dt=!1;if(vi.visible&&Ri.t==null){let J=_s.attributes.position.array,kt=Bi.color.equals(Je.autumnLeaf);for(let Kt=0;Kt<zs;Kt++)J[Kt*3+1]-=ar[Kt]*W*(kt?1.1:1.4),J[Kt*3]+=Math.sin(qs+Kt)*W*(kt?.9:.35),J[Kt*3+1]<0&&(J[Kt*3+1]+=18);_s.attributes.position.needsUpdate=!0,Dt=!0}if(ds.visible){let J=vs.attributes.position.array,kt=ds.userData.W/2+.6,Kt=ds.userData.D/2+.6;for(let gt=0;gt<Cs;gt++){let _t=ys[gt],re=(qs*.25+_t)%1,vt=_t*4|0,Et=_t*7.3%1,ae=vt<2?yn(-kt,kt,Et):vt===2?-kt:kt,Mt=vt<2?vt?-Kt:Kt:yn(-Kt,Kt,Et);J[gt*3]=ae+Math.sin(_t*40+qs)*re*1.2,J[gt*3+1]=.2+re*2.2,J[gt*3+2]=Mt+Math.cos(_t*30+qs)*re*1.2}vs.attributes.position.needsUpdate=!0,Dt=!0}Si(W),!rt&&!qi&&As&&C-Nd>800&&(Nd=C,(nn.some(([kt])=>kt!=="life"&&Math.abs(Z[kt]-v[kt])>.001)||v.life>.5&&Z.life<.5)&&We(Object.assign({},v),{final:v.life>.5})),gn.update(qs,{car:Ln,carOff:Ri.carOff,peopleOff:Ri.peopleOff,fam:Z.fam,famGo:Z.famGo,life:Z.life,scene:Z.snow>.5?"winter":Z.spring>.5?"spring":"summer"})&&(Dt=!0),Ri.lifeOff&&(gn.group.visible=!1);let xe=performance.now(),ie=ce.count>0&&an.uWind.value>0;if(an.uTime.value=qs,z||Rt||Mn.autoRotate||st>0||Dt){let J=st>0&&(!rt||C-wa>(s?160:50));o.shadowMap.needsUpdate=J,J&&(st--,wa=C),zt?(zt.grade.uniforms.uTime.value=qs*7.3%100,zt.composer.render(W)):o.render(f,y),Dd||(Dd=!0,requestAnimationFrame(()=>{n({type:"ready"}),setTimeout(Nr,0)}));let kt=performance.now();ft(),hi.tag+=performance.now()-kt,hi.upd+=xe-k,hi.rnd+=kt-xe,hi.n++,o.shadowMap.needsUpdate&&hi.sh++,z=ie&&(Mn.autoRotate||Dt),Ds++,ro.frames++,W>Bl&&ps++,C-fs>1e3&&(ro.fps=Math.round(Ds*1e3/(C-fs)),ms=Ds>4&&ps/Ds>Qp?ms+1:0,ms>=2&&!h&&(tm(),ms=0),Ds=0,fs=C,ps=0)}}mt(1),Eo(),Ao(),Ws(),Ms();function zl(){tu||(tu=!0,Ta(),setTimeout(()=>(window.requestIdleCallback||setTimeout)(em),300))}Promise.resolve().then(()=>{try{let C=[];f.traverseVisible(V=>{(V.isMesh||V.isPoints||V.isLine||V.isSprite)&&C.push(V)});let k=o.getRenderTarget();zt&&o.setRenderTarget(zt.composer.readBuffer);let W=C.map(V=>o.compileAsync(V,y,f));o.setRenderTarget(k),zt&&W.push(...ut(()=>zt.composer.render(0),f)),W.push(...B),Promise.all(W).then(zl,zl)}catch{zl()}}),setTimeout(zl,6e3);function em(){let C=[];f.traverse(V=>{V.visible||(C.push(V),V.visible=!0)});let k=null,W=o.getRenderTarget();try{zt&&o.setRenderTarget(zt.composer.readBuffer),k=o.compileAsync(f,y)}catch{}o.setRenderTarget(W),C.forEach(V=>V.visible=!1),z=!0,k&&k.then(()=>{z=!0},()=>{})}return{stats:ro,busy(){return!!rt||qi||!!(On&&On.isActive&&On.isActive())},setScale(C,k){Math.abs(C-at)<.001||(mt(C),!k&&As&&so("mark",1.2))},set(C,k){We(C,k)},tags(C){ba=C,z=!0},setQuality(C){u=C,S=Math.min(window.devicePixelRatio||1,x[C]),o.setPixelRatio(S),Eo(),Ao(),ro.tier=u,ro.dpr=S},shot:so,flyby:_n,canvas:g,debug(C){if(!C){Ri.cam=null,Ri.t=null,y.fov=30,y.updateProjectionMatrix(),z=!0;return}C.cam&&(Ri.cam=C.cam,Ri.at=C.at,Ri.fov=C.fov||y.fov,On&&On.kill(),qi=!1,Mn.autoRotate=!1),"t"in C&&(Ri.t=C.t),"lifeOff"in C&&(Ri.lifeOff=C.lifeOff),"carOff"in C&&(Ri.carOff=C.carOff),"peopleOff"in C&&(Ri.peopleOff=C.peopleOff),z=!0,Ta()},lifePoints(){return gn.points()},craneInfo(){return In},targets(){return Object.assign({},v)},sceneObjs(){return{life:gn.info(),yard:yt.some(C=>C.visible),carry:!!(Gt&&Gt.visible)||!!(ln&&ln.visible),truck:se.group.visible,flying:qi,busy:!!rt||qi}},debugP(C){rt&&(rt.kill(),rt=null),Object.assign(Z,C),Object.assign(v,C),Ur(!0),z=!0,st=3,Ta()},lifeSample(C){let k={fam:Z.fam,famGo:Z.famGo,life:Z.life,scene:Z.snow>.5?"winter":Z.spring>.5?"spring":"summer"},W=C.map(V=>(gn.update(V,k),gn.points()));return z=!0,W},revealInfo(){return Sn},revealCarInfo(){return rn},state(){return Object.assign({_ts:rt?+rt.timeScale().toFixed(2):0,_tt:rt?+rt.time().toFixed(2):0,_td:rt?+rt.duration().toFixed(2):0,_pend:Te.map(C=>+C.toFixed(2))},Z)},perfSet(C){"grass"in C&&(ce.count=C.grass),"shadow"in C&&(o.shadowMap.enabled=C.shadow,f.traverse(k=>{k.material&&(k.material.needsUpdate=!0)})),"post"in C&&!C.post&&zt&&(zt.dispose(),zt=null),"dpr"in C&&(S=C.dpr,o.setPixelRatio(S),Ao()),z=!0},perf(){let C=Math.max(1,hi.n),k={updMs:+(hi.upd/C).toFixed(2),rndMs:+(hi.rnd/C).toFixed(2),tagMs:+(hi.tag/C).toFixed(2),applyMs:+(hi.app/Math.max(1,hi.tn)).toFixed(2),eventMs:+(hi.ev/Math.max(1,hi.tn)).toFixed(2),shadowShare:+(hi.sh/C).toFixed(2),tier:u,dpr:S,grass:ce.count,shadowMap:A.shadow.mapSize.x,post:!!zt,calls:o.info.render.calls,tris:o.info.render.triangles,objs:(()=>{let W=0,V=0;return f.traverse(Rt=>{W++,Rt.visible&&V++}),W+"/"+V})(),programs:o.info.programs.length};return hi.upd=hi.rnd=hi.n=hi.sh=hi.app=hi.ev=hi.tn=hi.tag=0,k},inspect(){let C=Ei/1e3*at,k=gi/1e3*at,W=k/2,V=rr+W*Math.tan(Ai)+.3,Rt=Z.walls>.02,Dt=Rt?C/2+Oi:C/2+.6,$t=Rt?W+Oi:W+.6,xe=Rt?V:.5,ie=i.clientWidth,J=i.clientHeight,kt=1e9,Kt=1e9,gt=-1e9,_t=-1e9;for(let jt of[-1,1])for(let De of[0,1])for(let Ee of[-1,1]){j.set(jt*Dt,De*xe,Ee*$t).project(y);let pe=(j.x*.5+.5)*ie,qt=(-j.y*.5+.5)*J;kt=Math.min(kt,pe),gt=Math.max(gt,pe),Kt=Math.min(Kt,qt),_t=Math.max(_t,qt)}let re=0,vt=!1;f.traverseVisible(jt=>{(jt.isMesh||jt.isPoints||jt.isSprite)&&re++});let Et=jt=>Number.isFinite(jt),ae=nn.map(jt=>jt[0]).concat(["snow","autumn","spring"]),Mt={};ae.forEach(jt=>{Mt[jt]=Z[jt],Et(Z[jt])||(vt=!0)}),[y.position.x,y.position.y,y.position.z,Mn.target.x,Mn.target.y].forEach(jt=>{Et(jt)||(vt=!0)});let Nt=jt=>!!(jt&&jt.visible);return{P:Mt,S:at,nan:vt,meshes:re,tier:u,w:ie,h:J,box:{x0:kt,y0:Kt,x1:gt,y1:_t},vis:{slab:Nt($.slab),floor:Nt($.floor),sand:Nt($.sand),xps:Nt(U.xps.mesh),piles:Nt(U.piles.mesh),grill:Nt(U.grill.mesh),walls:Nt(U.walls.mesh),metal:Nt(U.metal.mesh),glass:Nt(U.glass.mesh),plaster:Nt($.plaster),deck:Nt(U.deck.mesh),porch:Nt(U.porch.mesh),yard:yt.some(jt=>jt.visible),truck:se.group.visible,fence:Nt(U.picket.mesh),paver:Nt(U.paver.mesh),lawn:$.lawn.material.opacity>.5,trees:Nt(U.sprA.mesh),leaf:Nt(U.birchC.mesh),twig:Nt(U.birchW.mesh),roofSnow:Nt(U.roofSnow.mesh)&&L.roofSnow.opacity>.5,precip:Nt(vi),lightOn:L.glass.emissiveIntensity>.5},groundColor:Q.color.getHexString(),truckHits:Ie,truckNow:fe(),life:gn.info(),heights:gn.heights()}}}}window.BCR3D={createScene:dy};})();
