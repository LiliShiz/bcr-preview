/*! three.js r187 (c) 2010-2026 three.js authors, MIT License. BC-RISE v3d scene. */
(()=>{var Lr={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Nr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Zd=0,pu=1,Kd=2;var $r=1,Jd=2,Zo=3,Ur=0,Bi=1,Ni=2,Ui=0,Ko=1,Fr=2,mu=3,gu=4,Ec=5;var Ts=100,$d=101,jd=102,Qd=103,tf=104,jr=200,ef=201,nf=202,sf=203,xu=204,_u=205,Ha=206,rf=207,Wa=208,of=209,af=210,lf=211,cf=212,hf=213,uf=214,Zl=0,Kl=1,Jl=2,Io=3,$l=4,jl=5,Ql=6,tc=7,vu=0,df=1,ff=2,Zs=0,Xa=1,qa=2,Ya=3,Qr=4,Za=5,Ka=6,Ja=7;var yu=300,to=301,Jo=302,Tc=303,Ac=304,ws=1e3,qs=1001,ec=1002,_i=1003,pf=1004;var $a=1005;var Qi=1006,Cc=1007;var mr=1008;var Xi=1009,Mu=1010,Su=1011,$o=1012,Rc=1013,Bs=1014,As=1015,mi=1016,Pc=1017,Ic=1018,gr=1020,bu=35902,wu=35899,Eu=1021,Tu=1022,ms=1023,ur=1026,zs=1027,Dc=1028,Lc=1029,Or=1030,Nc=1031;var Uc=1033,ja=33776,Qa=33777,tl=33778,el=33779,Fc=35840,Oc=35841,Bc=35842,zc=35843,kc=36196,Gc=37492,Vc=37496,Hc=37488,Wc=37489,nl=37490,Xc=37491,qc=37808,Yc=37809,Zc=37810,Kc=37811,Jc=37812,$c=37813,jc=37814,Qc=37815,th=37816,eh=37817,nh=37818,ih=37819,sh=37820,rh=37821,oh=36492,ah=36494,lh=36495,ch=36283,hh=36284,il=36285,uh=36286;var _a=2300,nc=2301,ql=2302,ru=2303,ou=2400,au=2401,lu=2402;var mf=3200;var sl=0,gf=1,xr="",$i="srgb",va="srgb-linear",ya="linear",Wn="srgb";var Yl=7680;var xf=519,_f=512,vf=513,yf=514,Au=515,Mf=516,Sf=517,Cu=518,Ru=519,Pu=35044,rl=35048;var Iu="300 es",bs=2e3,Do=2001;function Ip(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Dp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ma(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function bf(){let i=Ma("canvas");return i.style.display="block",i}var fd={},Lo=null;function Sa(...i){let t="THREE."+i.shift();Lo?Lo("log",t,...i):console.log(t,...i)}function wf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function He(...i){i=wf(i);let t="THREE."+i.shift();if(Lo)Lo("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ke(...i){i=wf(i);let t="THREE."+i.shift();if(Lo)Lo("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ma(...i){let t=i.join(" ");t in fd||(fd[t]=!0,He(...i))}function Ef(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Tf={[Zl]:Zl,[Jl]:Ql,[$l]:$l,[Io]:jl,[Kl]:Kl,[Ql]:Jl,[tc]:tc,[jl]:Io},Fs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Gi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],pd=1234567,ga=Math.PI/180,No=180/Math.PI;function Br(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Gi[i&255]+Gi[i>>8&255]+Gi[i>>16&255]+Gi[i>>24&255]+"-"+Gi[t&255]+Gi[t>>8&255]+"-"+Gi[t>>16&15|64]+Gi[t>>24&255]+"-"+Gi[e&63|128]+Gi[e>>8&255]+"-"+Gi[e>>16&255]+Gi[e>>24&255]+Gi[n&255]+Gi[n>>8&255]+Gi[n>>16&255]+Gi[n>>24&255]).toLowerCase()}function vn(i,t,e){return Math.max(t,Math.min(e,i))}function Du(i,t){return(i%t+t)%t}function Lp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Np(i,t,e){return i!==t?(e-i)/(t-i):0}function xa(i,t,e){return(1-e)*i+e*t}function Up(i,t,e,n){return xa(i,t,1-Math.exp(-e*n))}function Fp(i,t=1){return t-Math.abs(Du(i,t*2)-t)}function Op(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Bp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function zp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function kp(i,t){return i+Math.random()*(t-i)}function Gp(i){return i*(.5-Math.random())}function Vp(i){i!==void 0&&(pd=i);let t=pd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Hp(i){return i*ga}function Wp(i){return i*No}function Xp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function qp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Lu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Yp(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),p=r((t-n)/2),u=o((t-n)/2),d=r((n-t)/2),x=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*p,c*u,a*l);break;case"YZY":i.set(c*u,a*h,c*p,a*l);break;case"ZXZ":i.set(c*p,c*u,a*h,a*l);break;case"XZX":i.set(a*h,c*x,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*x,a*l);break;case"ZYZ":i.set(c*x,c*d,a*h,a*l);break;default:He("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function dh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Nu(i,t){if(t.constructor===Float32Array)return i;let e=dh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Uu(i,t){if(t.constructor===Float32Array)return i;let e=dh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var ti={DEG2RAD:ga,RAD2DEG:No,generateUUID:Br,clamp:vn,euclideanModulo:Du,mapLinear:Lp,inverseLerp:Np,lerp:xa,damp:Up,pingpong:Fp,smoothstep:Op,smootherstep:Bp,randInt:zp,randFloat:kp,randFloatSpread:Gp,seededRandom:Vp,degToRad:Hp,radToDeg:Wp,isPowerOfTwo:Xp,ceilPowerOfTwo:qp,floorPowerOfTwo:Lu,setQuaternionFromProperEuler:Yp,normalize:Uu,denormalize:Nu},Gu=class Gu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=vn(this.x,t.x,e.x),this.y=vn(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=vn(this.x,t,e),this.y=vn(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(vn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(vn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Gu.prototype.isVector2=!0;var Qt=Gu,bi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],p=n[s+3],u=r[o+0],d=r[o+1],x=r[o+2],y=r[o+3];if(p!==y||c!==u||l!==d||h!==x){let f=c*u+l*d+h*x+p*y;f<0&&(u=-u,d=-d,x=-x,y=-y,f=-f);let m=1-a;if(f<.9995){let M=Math.acos(f),T=Math.sin(M);m=Math.sin(m*M)/T,a=Math.sin(a*M)/T,c=c*m+u*a,l=l*m+d*a,h=h*m+x*a,p=p*m+y*a}else{c=c*m+u*a,l=l*m+d*a,h=h*m+x*a,p=p*m+y*a;let M=1/Math.sqrt(c*c+l*l+h*h+p*p);c*=M,l*=M,h*=M,p*=M}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],p=r[o],u=r[o+1],d=r[o+2],x=r[o+3];return t[e]=a*x+h*p+c*d-l*u,t[e+1]=c*x+h*u+l*p-a*d,t[e+2]=l*x+h*d+a*u-c*p,t[e+3]=h*x-a*p-c*u-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),p=a(r/2),u=c(n/2),d=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=u*h*p+l*d*x,this._y=l*d*p-u*h*x,this._z=l*h*x+u*d*p,this._w=l*h*p-u*d*x;break;case"YXZ":this._x=u*h*p+l*d*x,this._y=l*d*p-u*h*x,this._z=l*h*x-u*d*p,this._w=l*h*p+u*d*x;break;case"ZXY":this._x=u*h*p-l*d*x,this._y=l*d*p+u*h*x,this._z=l*h*x+u*d*p,this._w=l*h*p-u*d*x;break;case"ZYX":this._x=u*h*p-l*d*x,this._y=l*d*p+u*h*x,this._z=l*h*x-u*d*p,this._w=l*h*p+u*d*x;break;case"YZX":this._x=u*h*p+l*d*x,this._y=l*d*p+u*h*x,this._z=l*h*x-u*d*p,this._w=l*h*p-u*d*x;break;case"XZY":this._x=u*h*p-l*d*x,this._y=l*d*p-u*h*x,this._z=l*h*x+u*d*p,this._w=l*h*p+u*d*x;break;default:He("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],p=e[10],u=n+a+p;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>p){let d=2*Math.sqrt(1+n-a-p);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>p){let d=2*Math.sqrt(1+a-n-p);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+p-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(vn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Vu=class Vu{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(md.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(md.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),p=2*(r*n-o*e);return this.x=e+c*l+o*p-a*h,this.y=n+c*h+a*l-r*p,this.z=s+c*p+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=vn(this.x,t.x,e.x),this.y=vn(this.y,t.y,e.y),this.z=vn(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=vn(this.x,t,e),this.y=vn(this.y,t,e),this.z=vn(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(vn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Nh.copy(this).projectOnVector(t),this.sub(Nh)}reflect(t){return this.sub(Nh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(vn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Vu.prototype.isVector3=!0;var P=Vu,Nh=new P,md=new bi,Hu=class Hu{constructor(t,e,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],p=n[7],u=n[2],d=n[5],x=n[8],y=s[0],f=s[3],m=s[6],M=s[1],T=s[4],_=s[7],C=s[2],R=s[5],g=s[8];return r[0]=o*y+a*M+c*C,r[3]=o*f+a*T+c*R,r[6]=o*m+a*_+c*g,r[1]=l*y+h*M+p*C,r[4]=l*f+h*T+p*R,r[7]=l*m+h*_+p*g,r[2]=u*y+d*M+x*C,r[5]=u*f+d*T+x*R,r[8]=u*m+d*_+x*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],p=h*o-a*l,u=a*c-h*r,d=l*r-o*c,x=e*p+n*u+s*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/x;return t[0]=p*y,t[1]=(s*l-h*n)*y,t[2]=(a*n-s*o)*y,t[3]=u*y,t[4]=(h*e-s*c)*y,t[5]=(s*r-a*e)*y,t[6]=d*y,t[7]=(n*c-l*e)*y,t[8]=(o*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return ma("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Uh.makeScale(t,e)),this}rotate(t){return ma("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Uh.makeRotation(-t)),this}translate(t,e){return ma("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Uh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Hu.prototype.isMatrix3=!0;var rn=Hu,Uh=new rn,gd=new rn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xd=new rn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Zp(){let i={enabled:!0,workingColorSpace:va,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Wn&&(s.r=hr(s.r),s.g=hr(s.g),s.b=hr(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Wn&&(s.r=Po(s.r),s.g=Po(s.g),s.b=Po(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===xr?ya:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[va]:{primaries:t,whitePoint:n,transfer:ya,toXYZ:gd,fromXYZ:xd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:$i},outputColorSpaceConfig:{drawingBufferColorSpace:$i}},[$i]:{primaries:t,whitePoint:n,transfer:Wn,toXYZ:gd,fromXYZ:xd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:$i}}}),i}var Pn=Zp();function hr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Po(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var uo,ic=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{uo===void 0&&(uo=Ma("canvas")),uo.width=t.width,uo.height=t.height;let s=uo.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=uo}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Ma("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=hr(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(hr(e[n]/255)*255):e[n]=hr(e[n]);return{data:e,width:t.width,height:t.height}}else return He("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Kp=0,Uo=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=Br(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Fh(s[o].image)):r.push(Fh(s[o]))}else r=Fh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Fh(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?ic.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(He("Texture: Unable to serialize Texture."),{})}var Jp=0,Oh=new P,ts=class i extends Fs{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=qs,s=qs,r=Qi,o=mr,a=ms,c=Xi,l=i.DEFAULT_ANISOTROPY,h=xr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=Br(),this.name="",this.source=new Uo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Qt(0,0),this.repeat=new Qt(1,1),this.center=new Qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Oh).x}get height(){return this.source.getSize(Oh).y}get depth(){return this.source.getSize(Oh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){He(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){He(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==yu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ws:t.x=t.x-Math.floor(t.x);break;case qs:t.x=t.x<0?0:1;break;case ec:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ws:t.y=t.y-Math.floor(t.y);break;case qs:t.y=t.y<0?0:1;break;case ec:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ts.DEFAULT_IMAGE=null;ts.DEFAULT_MAPPING=yu;ts.DEFAULT_ANISOTROPY=1;var Wu=class Wu{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],p=c[8],u=c[1],d=c[5],x=c[9],y=c[2],f=c[6],m=c[10];if(Math.abs(h-u)<.01&&Math.abs(p-y)<.01&&Math.abs(x-f)<.01){if(Math.abs(h+u)<.1&&Math.abs(p+y)<.1&&Math.abs(x+f)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(l+1)/2,_=(d+1)/2,C=(m+1)/2,R=(h+u)/4,g=(p+y)/4,v=(x+f)/4;return T>_&&T>C?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=R/n,r=g/n):_>C?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=R/s,r=v/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=g/r,s=v/r),this.set(n,s,r,e),this}let M=Math.sqrt((f-x)*(f-x)+(p-y)*(p-y)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(f-x)/M,this.y=(p-y)/M,this.z=(u-h)/M,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=vn(this.x,t.x,e.x),this.y=vn(this.y,t.y,e.y),this.z=vn(this.z,t.z,e.z),this.w=vn(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=vn(this.x,t,e),this.y=vn(this.y,t,e),this.z=vn(this.z,t,e),this.w=vn(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(vn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Wu.prototype.isVector4=!0;var hi=Wu,sc=class extends Fs{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new hi(0,0,t,e),this.scissorTest=!1,this.viewport=new hi(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new ts({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Qi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Uo(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ui=class extends sc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ba=class extends ts{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=_i,this.minFilter=_i,this.wrapR=qs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var rc=class extends ts{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=_i,this.minFilter=_i,this.wrapR=qs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var wc=class wc{constructor(t,e,n,s,r,o,a,c,l,h,p,u,d,x,y,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,p,u,d,x,y,f)}set(t,e,n,s,r,o,a,c,l,h,p,u,d,x,y,f){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=p,m[14]=u,m[3]=d,m[7]=x,m[11]=y,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new wc().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/fo.setFromMatrixColumn(t,0).length(),r=1/fo.setFromMatrixColumn(t,1).length(),o=1/fo.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*p,x=a*h,y=a*p;e[0]=c*h,e[4]=-c*p,e[8]=l,e[1]=d+x*l,e[5]=u-y*l,e[9]=-a*c,e[2]=y-u*l,e[6]=x+d*l,e[10]=o*c}else if(t.order==="YXZ"){let u=c*h,d=c*p,x=l*h,y=l*p;e[0]=u+y*a,e[4]=x*a-d,e[8]=o*l,e[1]=o*p,e[5]=o*h,e[9]=-a,e[2]=d*a-x,e[6]=y+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*h,d=c*p,x=l*h,y=l*p;e[0]=u-y*a,e[4]=-o*p,e[8]=x+d*a,e[1]=d+x*a,e[5]=o*h,e[9]=y-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*h,d=o*p,x=a*h,y=a*p;e[0]=c*h,e[4]=x*l-d,e[8]=u*l+y,e[1]=c*p,e[5]=y*l+u,e[9]=d*l-x,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,d=o*l,x=a*c,y=a*l;e[0]=c*h,e[4]=y-u*p,e[8]=x*p+d,e[1]=p,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*p+x,e[10]=u-y*p}else if(t.order==="XZY"){let u=o*c,d=o*l,x=a*c,y=a*l;e[0]=c*h,e[4]=-p,e[8]=l*h,e[1]=u*p+y,e[5]=o*h,e[9]=d*p-x,e[2]=x*p-d,e[6]=a*h,e[10]=y*p+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose($p,t,jp)}lookAt(t,e,n){let s=this.elements;return us.subVectors(t,e),us.lengthSq()===0&&(us.z=1),us.normalize(),Mr.crossVectors(n,us),Mr.lengthSq()===0&&(Math.abs(n.z)===1?us.x+=1e-4:us.z+=1e-4,us.normalize(),Mr.crossVectors(n,us)),Mr.normalize(),_l.crossVectors(us,Mr),s[0]=Mr.x,s[4]=_l.x,s[8]=us.x,s[1]=Mr.y,s[5]=_l.y,s[9]=us.y,s[2]=Mr.z,s[6]=_l.z,s[10]=us.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],p=n[5],u=n[9],d=n[13],x=n[2],y=n[6],f=n[10],m=n[14],M=n[3],T=n[7],_=n[11],C=n[15],R=s[0],g=s[4],v=s[8],F=s[12],b=s[1],B=s[5],G=s[9],H=s[13],L=s[2],q=s[6],tt=s[10],J=s[14],mt=s[3],j=s[7],nt=s[11],ct=s[15];return r[0]=o*R+a*b+c*L+l*mt,r[4]=o*g+a*B+c*q+l*j,r[8]=o*v+a*G+c*tt+l*nt,r[12]=o*F+a*H+c*J+l*ct,r[1]=h*R+p*b+u*L+d*mt,r[5]=h*g+p*B+u*q+d*j,r[9]=h*v+p*G+u*tt+d*nt,r[13]=h*F+p*H+u*J+d*ct,r[2]=x*R+y*b+f*L+m*mt,r[6]=x*g+y*B+f*q+m*j,r[10]=x*v+y*G+f*tt+m*nt,r[14]=x*F+y*H+f*J+m*ct,r[3]=M*R+T*b+_*L+C*mt,r[7]=M*g+T*B+_*q+C*j,r[11]=M*v+T*G+_*tt+C*nt,r[15]=M*F+T*H+_*J+C*ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],p=t[6],u=t[10],d=t[14],x=t[3],y=t[7],f=t[11],m=t[15],M=c*d-l*u,T=a*d-l*p,_=a*u-c*p,C=o*d-l*h,R=o*u-c*h,g=o*p-a*h;return e*(y*M-f*T+m*_)-n*(x*M-f*C+m*R)+s*(x*T-y*C+m*g)-r*(x*_-y*R+f*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],h=t[10];return e*(o*h-a*l)-n*(r*h-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],p=t[9],u=t[10],d=t[11],x=t[12],y=t[13],f=t[14],m=t[15],M=e*a-n*o,T=e*c-s*o,_=e*l-r*o,C=n*c-s*a,R=n*l-r*a,g=s*l-r*c,v=h*y-p*x,F=h*f-u*x,b=h*m-d*x,B=p*f-u*y,G=p*m-d*y,H=u*m-d*f,L=M*H-T*G+_*B+C*b-R*F+g*v;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/L;return t[0]=(a*H-c*G+l*B)*q,t[1]=(s*G-n*H-r*B)*q,t[2]=(y*g-f*R+m*C)*q,t[3]=(u*R-p*g-d*C)*q,t[4]=(c*b-o*H-l*F)*q,t[5]=(e*H-s*b+r*F)*q,t[6]=(f*_-x*g-m*T)*q,t[7]=(h*g-u*_+d*T)*q,t[8]=(o*G-a*b+l*v)*q,t[9]=(n*b-e*G-r*v)*q,t[10]=(x*R-y*_+m*M)*q,t[11]=(p*_-h*R-d*M)*q,t[12]=(a*F-o*B-c*v)*q,t[13]=(e*B-n*F+s*v)*q,t[14]=(y*T-x*C-f*M)*q,t[15]=(h*C-p*T+u*M)*q,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,p=a+a,u=r*l,d=r*h,x=r*p,y=o*h,f=o*p,m=a*p,M=c*l,T=c*h,_=c*p,C=n.x,R=n.y,g=n.z;return s[0]=(1-(y+m))*C,s[1]=(d+_)*C,s[2]=(x-T)*C,s[3]=0,s[4]=(d-_)*R,s[5]=(1-(u+m))*R,s[6]=(f+M)*R,s[7]=0,s[8]=(x+T)*g,s[9]=(f-M)*g,s[10]=(1-(u+y))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=fo.set(s[0],s[1],s[2]).length(),a=fo.set(s[4],s[5],s[6]).length(),c=fo.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ls.copy(this);let l=1/o,h=1/a,p=1/c;return Ls.elements[0]*=l,Ls.elements[1]*=l,Ls.elements[2]*=l,Ls.elements[4]*=h,Ls.elements[5]*=h,Ls.elements[6]*=h,Ls.elements[8]*=p,Ls.elements[9]*=p,Ls.elements[10]*=p,e.setFromRotationMatrix(Ls),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,s,r,o,a=bs,c=!1){let l=this.elements,h=2*r/(e-t),p=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),x,y;if(c)x=r/(o-r),y=o*r/(o-r);else if(a===bs)x=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===Do)x=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=p,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=bs,c=!1){let l=this.elements,h=2/(e-t),p=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s),x,y;if(c)x=1/(o-r),y=o/(o-r);else if(a===bs)x=-2/(o-r),y=-(o+r)/(o-r);else if(a===Do)x=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=p,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=x,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};wc.prototype.isMatrix4=!0;var ln=wc,fo=new P,Ls=new ln,$p=new P(0,0,0),jp=new P(1,1,1),Mr=new P,_l=new P,us=new P,_d=new ln,vd=new bi,os=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],p=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(vn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-vn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(vn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-vn(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(vn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-vn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:He("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return _d.makeRotationFromQuaternion(t),this.setFromRotationMatrix(_d,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return vd.setFromEuler(this),this.setFromQuaternion(vd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};os.DEFAULT_ORDER="XYZ";var wa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Qp=0,yd=new P,po=new bi,sr=new ln,vl=new P,ra=new P,tm=new P,em=new bi,Md=new P(1,0,0),Sd=new P(0,1,0),bd=new P(0,0,1),wd={type:"added"},nm={type:"removed"},mo={type:"childadded",child:null},Bh={type:"childremoved",child:null},ri=class i extends Fs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=Br(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new P,e=new os,n=new bi,s=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ln},normalMatrix:{value:new rn}}),this.matrix=new ln,this.matrixWorld=new ln,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return po.setFromAxisAngle(t,e),this.quaternion.multiply(po),this}rotateOnWorldAxis(t,e){return po.setFromAxisAngle(t,e),this.quaternion.premultiply(po),this}rotateX(t){return this.rotateOnAxis(Md,t)}rotateY(t){return this.rotateOnAxis(Sd,t)}rotateZ(t){return this.rotateOnAxis(bd,t)}translateOnAxis(t,e){return yd.copy(t).applyQuaternion(this.quaternion),this.position.add(yd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Md,t)}translateY(t){return this.translateOnAxis(Sd,t)}translateZ(t){return this.translateOnAxis(bd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(sr.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?vl.copy(t):vl.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ra.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?sr.lookAt(ra,vl,this.up):sr.lookAt(vl,ra,this.up),this.quaternion.setFromRotationMatrix(sr),s&&(sr.extractRotation(s.matrixWorld),po.setFromRotationMatrix(sr),this.quaternion.premultiply(po.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ke("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(wd),mo.child=t,this.dispatchEvent(mo),mo.child=null):Ke("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(nm),Bh.child=t,this.dispatchEvent(Bh),Bh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),sr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),sr.multiply(t.parent.matrixWorld)),t.applyMatrix4(sr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(wd),mo.child=t,this.dispatchEvent(mo),mo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,t,tm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,em,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let p=c[l];r(t.shapes,p)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),p=o(t.shapes),u=o(t.skeletons),d=o(t.animations),x=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ri.DEFAULT_UP=new P(0,1,0);ri.DEFAULT_MATRIX_AUTO_UPDATE=!0;ri.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ze=class extends ri{constructor(){super(),this.isGroup=!0,this.type="Group"}},im={type:"move"},Fo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let y of t.hand.values()){let f=e.getJointPose(y,n),m=this._getHandJoint(l,y);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}let h=l.joints["index-finger-tip"],p=l.joints["thumb-tip"],u=h.position.distanceTo(p.position),d=.02,x=.005;l.inputState.pinching&&u>d+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=d-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(im)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ze;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Af={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Sr={h:0,s:0,l:0},yl={h:0,s:0,l:0};function zh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Pt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=$i){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Pn.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Pn.workingColorSpace){return this.r=t,this.g=e,this.b=n,Pn.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Pn.workingColorSpace){if(t=Du(t,1),e=vn(e,0,1),n=vn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=zh(o,r,t+1/3),this.g=zh(o,r,t),this.b=zh(o,r,t-1/3)}return Pn.colorSpaceToWorking(this,s),this}setStyle(t,e=$i){function n(r){r!==void 0&&parseFloat(r)<1&&He("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:He("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);He("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=$i){let n=Af[t.toLowerCase()];return n!==void 0?this.setHex(n,e):He("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=hr(t.r),this.g=hr(t.g),this.b=hr(t.b),this}copyLinearToSRGB(t){return this.r=Po(t.r),this.g=Po(t.g),this.b=Po(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=$i){return Pn.workingToColorSpace(Vi.copy(this),t),Math.round(vn(Vi.r*255,0,255))*65536+Math.round(vn(Vi.g*255,0,255))*256+Math.round(vn(Vi.b*255,0,255))}getHexString(t=$i){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Pn.workingColorSpace){Pn.workingToColorSpace(Vi.copy(this),e);let n=Vi.r,s=Vi.g,r=Vi.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let p=o-a;switch(l=h<=.5?p/(o+a):p/(2-o-a),o){case n:c=(s-r)/p+(s<r?6:0);break;case s:c=(r-n)/p+2;break;case r:c=(n-s)/p+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Pn.workingColorSpace){return Pn.workingToColorSpace(Vi.copy(this),e),t.r=Vi.r,t.g=Vi.g,t.b=Vi.b,t}getStyle(t=$i){Pn.workingToColorSpace(Vi.copy(this),t);let e=Vi.r,n=Vi.g,s=Vi.b;return t!==$i?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Sr),this.setHSL(Sr.h+t,Sr.s+e,Sr.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Sr),t.getHSL(yl);let n=xa(Sr.h,yl.h,e),s=xa(Sr.s,yl.s,e),r=xa(Sr.l,yl.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Vi=new Pt;Pt.NAMES=Af;var Ea=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Pt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Oo=class extends ri{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new os,this.environmentIntensity=1,this.environmentRotation=new os,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ns=new P,rr=new P,kh=new P,or=new P,go=new P,xo=new P,Ed=new P,Gh=new P,Vh=new P,Hh=new P,Wh=new hi,Xh=new hi,qh=new hi,cr=class i{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ns.subVectors(t,e),s.cross(Ns);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ns.subVectors(s,e),rr.subVectors(n,e),kh.subVectors(t,e);let o=Ns.dot(Ns),a=Ns.dot(rr),c=Ns.dot(kh),l=rr.dot(rr),h=rr.dot(kh),p=o*l-a*a;if(p===0)return r.set(0,0,0),null;let u=1/p,d=(l*c-a*h)*u,x=(o*h-a*c)*u;return r.set(1-d-x,x,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,or)===null?!1:or.x>=0&&or.y>=0&&or.x+or.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,or)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,or.x),c.addScaledVector(o,or.y),c.addScaledVector(a,or.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Wh.setScalar(0),Xh.setScalar(0),qh.setScalar(0),Wh.fromBufferAttribute(t,e),Xh.fromBufferAttribute(t,n),qh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Wh,r.x),o.addScaledVector(Xh,r.y),o.addScaledVector(qh,r.z),o}static isFrontFacing(t,e,n,s){return Ns.subVectors(n,e),rr.subVectors(t,e),Ns.cross(rr).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ns.subVectors(this.c,this.b),rr.subVectors(this.a,this.b),Ns.cross(rr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;go.subVectors(s,n),xo.subVectors(r,n),Gh.subVectors(t,n);let c=go.dot(Gh),l=xo.dot(Gh);if(c<=0&&l<=0)return e.copy(n);Vh.subVectors(t,s);let h=go.dot(Vh),p=xo.dot(Vh);if(h>=0&&p<=h)return e.copy(s);let u=c*p-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),e.copy(n).addScaledVector(go,o);Hh.subVectors(t,r);let d=go.dot(Hh),x=xo.dot(Hh);if(x>=0&&d<=x)return e.copy(r);let y=d*l-c*x;if(y<=0&&l>=0&&x<=0)return a=l/(l-x),e.copy(n).addScaledVector(xo,a);let f=h*x-d*p;if(f<=0&&p-h>=0&&d-x>=0)return Ed.subVectors(r,s),a=(p-h)/(p-h+(d-x)),e.copy(s).addScaledVector(Ed,a);let m=1/(f+y+u);return o=y*m,a=u*m,e.copy(n).addScaledVector(go,o).addScaledVector(xo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},fs=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Us.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Us.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Us.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Us):Us.fromBufferAttribute(r,o),Us.applyMatrix4(t.matrixWorld),this.expandByPoint(Us);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ml.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ml.copy(n.boundingBox)),Ml.applyMatrix4(t.matrixWorld),this.union(Ml)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Us),Us.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(oa),Sl.subVectors(this.max,oa),_o.subVectors(t.a,oa),vo.subVectors(t.b,oa),yo.subVectors(t.c,oa),br.subVectors(vo,_o),wr.subVectors(yo,vo),Wr.subVectors(_o,yo);let e=[0,-br.z,br.y,0,-wr.z,wr.y,0,-Wr.z,Wr.y,br.z,0,-br.x,wr.z,0,-wr.x,Wr.z,0,-Wr.x,-br.y,br.x,0,-wr.y,wr.x,0,-Wr.y,Wr.x,0];return!Yh(e,_o,vo,yo,Sl)||(e=[1,0,0,0,1,0,0,0,1],!Yh(e,_o,vo,yo,Sl))?!1:(bl.crossVectors(br,wr),e=[bl.x,bl.y,bl.z],Yh(e,_o,vo,yo,Sl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Us).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Us).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ar[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ar[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ar[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ar[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ar[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ar[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ar[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ar[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ar),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ar=[new P,new P,new P,new P,new P,new P,new P,new P],Us=new P,Ml=new fs,_o=new P,vo=new P,yo=new P,br=new P,wr=new P,Wr=new P,oa=new P,Sl=new P,bl=new P,Xr=new P;function Yh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Xr.fromArray(i,r);let a=s.x*Math.abs(Xr.x)+s.y*Math.abs(Xr.y)+s.z*Math.abs(Xr.z),c=t.dot(Xr),l=e.dot(Xr),h=n.dot(Xr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Si=new P,wl=new Qt,sm=0,rs=class extends Fs{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Pu,this.updateRanges=[],this.gpuType=As,this.version=0,this._normalizationScale=t!==void 0?dh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)wl.fromBufferAttribute(this,e),wl.applyMatrix3(t),this.setXY(e,wl.x,wl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Si.fromBufferAttribute(this,e),Si.applyMatrix3(t),this.setXYZ(e,Si.x,Si.y,Si.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Si.fromBufferAttribute(this,e),Si.applyMatrix4(t),this.setXYZ(e,Si.x,Si.y,Si.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Si.fromBufferAttribute(this,e),Si.applyNormalMatrix(t),this.setXYZ(e,Si.x,Si.y,Si.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Si.fromBufferAttribute(this,e),Si.transformDirection(t),this.setXYZ(e,Si.x,Si.y,Si.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Nu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Uu(t,this.array)}};var Ta=class extends rs{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Aa=class extends rs{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var je=class extends rs{constructor(t,e,n){super(new Float32Array(t),e,n)}},rm=new fs,aa=new P,Zh=new P,Ys=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):rm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;aa.subVectors(t,this.center);let e=aa.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(aa,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Zh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(aa.copy(t.center).add(Zh)),this.expandByPoint(aa.copy(t.center).sub(Zh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},om=0,Ss=new ln,Kh=new ri,Mo=new P,ds=new fs,la=new fs,Di=new P,Yn=class i extends Fs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=Br(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ip(t)?Aa:Ta)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new rn().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ss.makeRotationFromQuaternion(t),this.applyMatrix4(Ss),this}rotateX(t){return Ss.makeRotationX(t),this.applyMatrix4(Ss),this}rotateY(t){return Ss.makeRotationY(t),this.applyMatrix4(Ss),this}rotateZ(t){return Ss.makeRotationZ(t),this.applyMatrix4(Ss),this}translate(t,e,n){return Ss.makeTranslation(t,e,n),this.applyMatrix4(Ss),this}scale(t,e,n){return Ss.makeScale(t,e,n),this.applyMatrix4(Ss),this}lookAt(t){return Kh.lookAt(t),Kh.updateMatrix(),this.applyMatrix4(Kh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mo).negate(),this.translate(Mo.x,Mo.y,Mo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new je(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&He("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ds.setFromBufferAttribute(r),this.morphTargetsRelative?(Di.addVectors(this.boundingBox.min,ds.min),this.boundingBox.expandByPoint(Di),Di.addVectors(this.boundingBox.max,ds.max),this.boundingBox.expandByPoint(Di)):(this.boundingBox.expandByPoint(ds.min),this.boundingBox.expandByPoint(ds.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ys);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let n=this.boundingSphere.center;if(ds.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];la.setFromBufferAttribute(a),this.morphTargetsRelative?(Di.addVectors(ds.min,la.min),ds.expandByPoint(Di),Di.addVectors(ds.max,la.max),ds.expandByPoint(Di)):(ds.expandByPoint(la.min),ds.expandByPoint(la.max))}ds.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Di.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Di));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Di.fromBufferAttribute(a,l),c&&(Mo.fromBufferAttribute(t,l),Di.add(Mo)),s=Math.max(s,n.distanceToSquared(Di))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new rs(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let F=0;F<n.count;F++)a[F]=new P,c[F]=new P;let h=new P,p=new P,u=new P,d=new Qt,x=new Qt,y=new Qt,f=new P,m=new P;function M(F,b,B){l[F]=l[b]=l[B]=1,h.fromBufferAttribute(n,F),p.fromBufferAttribute(n,b),u.fromBufferAttribute(n,B),d.fromBufferAttribute(r,F),x.fromBufferAttribute(r,b),y.fromBufferAttribute(r,B),p.sub(h),u.sub(h),x.sub(d),y.sub(d);let G=1/(x.x*y.y-y.x*x.y);isFinite(G)&&(f.copy(p).multiplyScalar(y.y).addScaledVector(u,-x.y).multiplyScalar(G),m.copy(u).multiplyScalar(x.x).addScaledVector(p,-y.x).multiplyScalar(G),a[F].add(f),a[b].add(f),a[B].add(f),c[F].add(m),c[b].add(m),c[B].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let F=0,b=T.length;F<b;++F){let B=T[F],G=B.start,H=B.count;for(let L=G,q=G+H;L<q;L+=3)M(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let _=new P,C=new P,R=new P,g=new P;function v(F){R.fromBufferAttribute(s,F),g.copy(R);let b=a[F];_.copy(b),_.sub(R.multiplyScalar(R.dot(b))).normalize(),C.crossVectors(g,b);let G=C.dot(c[F])<0?-1:1;o.setXYZW(F,_.x,_.y,_.z,G)}for(let F=0,b=n.count;F<b;++F)l[F]&&v(F);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new rs(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new P,r=new P,o=new P,a=new P,c=new P,l=new P,h=new P,p=new P;if(t)for(let u=0,d=t.count;u<d;u+=3){let x=t.getX(u+0),y=t.getX(u+1),f=t.getX(u+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,f),h.subVectors(o,r),p.subVectors(s,r),h.cross(p),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,f),a.add(h),c.add(h),l.add(h),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(f,l.x,l.y,l.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),p.subVectors(s,r),h.cross(p),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Di.fromBufferAttribute(t,e),Di.normalize(),t.setXYZ(e,Di.x,Di.y,Di.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,p=a.normalized,u=new l.constructor(c.length*h),d=0,x=0;for(let y=0,f=c.length;y<f;y++){a.isInterleavedBufferAttribute?d=c[y]*a.data.stride+a.offset:d=c[y]*h;for(let m=0;m<h;m++)u[x++]=l[d++]}return new rs(u,h,p)}if(this.index===null)return He("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,p=l.length;h<p;h++){let u=l[h],d=t(u,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let p=0,u=l.length;p<u;p++){let d=l[p];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],p=r[l];for(let u=0,d=p.length;u<d;u++)h.push(p[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let p=o[l];this.addGroup(p.start,p.count,p.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ca=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Pu,this.updateRanges=[],this.version=0,this.uuid=Br()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Td(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Td(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Td(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Br()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Ji=new P,Bo=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?dh(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ji.fromBufferAttribute(this,e),Ji.applyMatrix4(t),this.setXYZ(e,Ji.x,Ji.y,Ji.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ji.fromBufferAttribute(this,e),Ji.applyNormalMatrix(t),this.setXYZ(e,Ji.x,Ji.y,Ji.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ji.fromBufferAttribute(this,e),Ji.transformDirection(t),this.setXYZ(e,Ji.x,Ji.y,Ji.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Sa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new rs(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Sa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Nu(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Uu(t,this.data.array)}},Jh=new P,am=new P,lm=new rn,ji=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Jh.subVectors(n,e).cross(am.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Jh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||lm.getNormalMatrix(t),s=this.coplanarPoint(Jh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},cm=0,Es=class extends Fs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=Br(),this.name="",this.type="Material",this.blending=Ko,this.side=Ur,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xu,this.blendDst=_u,this.blendEquation=Ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pt(0,0,0),this.blendAlpha=0,this.depthFunc=Io,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yl,this.stencilZFail=Yl,this.stencilZPass=Yl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){He(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){He(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Pt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ji().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Qt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Qt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Zr=class extends Es{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Pt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},So,ca=new P,bo=new P,wo=new P,Eo=new Qt,ha=new Qt,Cf=new ln,El=new P,ua=new P,Tl=new P,Ad=new Qt,$h=new Qt,Cd=new Qt,zo=class extends ri{constructor(t=new Zr){if(super(),this.isSprite=!0,this.type="Sprite",So===void 0){So=new Yn;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ca(e,5);So.setIndex([0,1,2,0,2,3]),So.setAttribute("position",new Bo(n,3,0,!1)),So.setAttribute("uv",new Bo(n,2,3,!1))}this.geometry=So,this.material=t,this.center=new Qt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Ke('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),bo.setFromMatrixScale(this.matrixWorld),Cf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),wo.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&bo.multiplyScalar(-wo.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Al(El.set(-.5,-.5,0),wo,o,bo,s,r),Al(ua.set(.5,-.5,0),wo,o,bo,s,r),Al(Tl.set(.5,.5,0),wo,o,bo,s,r),Ad.set(0,0),$h.set(1,0),Cd.set(1,1);let a=t.ray.intersectTriangle(El,ua,Tl,!1,ca);if(a===null&&(Al(ua.set(-.5,.5,0),wo,o,bo,s,r),$h.set(0,1),a=t.ray.intersectTriangle(El,Tl,ua,!1,ca),a===null))return;let c=t.ray.origin.distanceTo(ca);c<t.near||c>t.far||e.push({distance:c,point:ca.clone(),uv:cr.getInterpolation(ca,El,ua,Tl,Ad,$h,Cd,new Qt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function Al(i,t,e,n,s,r){Eo.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(ha.x=r*Eo.x-s*Eo.y,ha.y=s*Eo.x+r*Eo.y):ha.copy(Eo),i.copy(t),i.x+=ha.x,i.y+=ha.y,i.applyMatrix4(Cf)}var lr=new P,jh=new P,Cl=new P,Rl=new P,Tr=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,lr)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=lr.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(lr.copy(this.origin).addScaledVector(this.direction,e),lr.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){jh.copy(t).add(e).multiplyScalar(.5),Cl.copy(e).sub(t).normalize(),Rl.copy(this.origin).sub(jh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Cl),a=Rl.dot(this.direction),c=-Rl.dot(Cl),l=Rl.lengthSq(),h=Math.abs(1-o*o),p,u,d,x;if(h>0)if(p=o*c-a,u=o*a-c,x=r*h,p>=0)if(u>=-x)if(u<=x){let y=1/h;p*=y,u*=y,d=p*(p+o*u+2*a)+u*(o*p+u+2*c)+l}else u=r,p=Math.max(0,-(o*u+a)),d=-p*p+u*(u+2*c)+l;else u=-r,p=Math.max(0,-(o*u+a)),d=-p*p+u*(u+2*c)+l;else u<=-x?(p=Math.max(0,-(-o*r+a)),u=p>0?-r:Math.min(Math.max(-r,-c),r),d=-p*p+u*(u+2*c)+l):u<=x?(p=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+l):(p=Math.max(0,-(o*r+a)),u=p>0?r:Math.min(Math.max(-r,-c),r),d=-p*p+u*(u+2*c)+l);else u=o>0?-r:r,p=Math.max(0,-(o*u+a)),d=-p*p+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(jh).addScaledVector(Cl,u),d}intersectSphere(t,e){if(t.radius<0)return null;lr.subVectors(t.center,this.origin);let n=lr.dot(this.direction),s=lr.dot(lr)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),p>=0?(a=(t.min.z-u.z)*p,c=(t.max.z-u.z)*p):(a=(t.max.z-u.z)*p,c=(t.min.z-u.z)*p),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,lr)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,p=t.x-o.x,u=t.y-o.y,d=t.z-o.z,x=e.x-o.x,y=e.y-o.y,f=e.z-o.z,m=n.x-o.x,M=n.y-o.y,T=n.z-o.z,_=Math.abs(c),C=Math.abs(l),R=Math.abs(h),g,v,F,b,B,G,H,L,q,tt,J,mt;if(_>=C&&_>=R?(F=c,G=p,q=x,mt=m,c>=0?(g=l,v=h,b=u,B=d,H=y,L=f,tt=M,J=T):(g=h,v=l,b=d,B=u,H=f,L=y,tt=T,J=M)):C>=R?(F=l,G=u,q=y,mt=M,l>=0?(g=h,v=c,b=d,B=p,H=f,L=x,tt=T,J=m):(g=c,v=h,b=p,B=d,H=x,L=f,tt=m,J=T)):(F=h,G=d,q=f,mt=T,h>=0?(g=c,v=l,b=p,B=u,H=x,L=y,tt=m,J=M):(g=l,v=c,b=u,B=p,H=y,L=x,tt=M,J=m)),F===0)return null;let j=g/F,nt=v/F,ct=1/F,te=b-j*G,be=B-nt*G,it=H-j*q,ut=L-nt*q,jt=tt-j*mt,fe=J-nt*mt,Lt=jt*ut-fe*it,Pe=te*fe-be*jt,An=it*be-ut*te;if(s){if(Lt<0||Pe<0||An<0)return null}else if((Lt<0||Pe<0||An<0)&&(Lt>0||Pe>0||An>0))return null;let we=Lt+Pe+An;if(we===0)return null;let Je=ct*(Lt*G+Pe*q+An*mt);return(we>0?Je<0:Je>0)?null:this.at(Je/we,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},as=class extends Es{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new os,this.combine=vu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Rd=new ln,qr=new Tr,Pl=new Ys,Pd=new P,Il=new P,Dl=new P,Ll=new P,Qh=new P,Nl=new P,Id=new P,Ul=new P,Be=class extends ri{constructor(t=new Yn,e=new as){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Nl.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],p=r[c];h!==0&&(Qh.fromBufferAttribute(p,t),o?Nl.addScaledVector(Qh,h):Nl.addScaledVector(Qh.sub(e),h))}e.add(Nl)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Pl.copy(n.boundingSphere),Pl.applyMatrix4(r),qr.copy(t.ray).recast(t.near),!(Pl.containsPoint(qr.origin)===!1&&(qr.intersectSphere(Pl,Pd)===null||qr.origin.distanceToSquared(Pd)>(t.far-t.near)**2))&&(Rd.copy(r).invert(),qr.copy(t.ray).applyMatrix4(Rd),!(n.boundingBox!==null&&qr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,qr)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,y=u.length;x<y;x++){let f=u[x],m=o[f.materialIndex],M=Math.max(f.start,d.start),T=Math.min(a.count,Math.min(f.start+f.count,d.start+d.count));for(let _=M,C=T;_<C;_+=3){let R=a.getX(_),g=a.getX(_+1),v=a.getX(_+2);s=Fl(this,m,t,n,l,h,p,R,g,v),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let x=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let f=x,m=y;f<m;f+=3){let M=a.getX(f),T=a.getX(f+1),_=a.getX(f+2);s=Fl(this,o,t,n,l,h,p,M,T,_),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,y=u.length;x<y;x++){let f=u[x],m=o[f.materialIndex],M=Math.max(f.start,d.start),T=Math.min(c.count,Math.min(f.start+f.count,d.start+d.count));for(let _=M,C=T;_<C;_+=3){let R=_,g=_+1,v=_+2;s=Fl(this,m,t,n,l,h,p,R,g,v),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let x=Math.max(0,d.start),y=Math.min(c.count,d.start+d.count);for(let f=x,m=y;f<m;f+=3){let M=f,T=f+1,_=f+2;s=Fl(this,o,t,n,l,h,p,M,T,_),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}};function hm(i,t,e,n,s,r,o,a){let c;if(t.side===Bi?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Ur,a),c===null)return null;Ul.copy(a),Ul.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Ul);return l<e.near||l>e.far?null:{distance:l,point:Ul.clone(),object:i}}function Fl(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Il),i.getVertexPosition(c,Dl),i.getVertexPosition(l,Ll);let h=hm(i,t,e,n,Il,Dl,Ll,Id);if(h){let p=new P;cr.getBarycoord(Id,Il,Dl,Ll,p),s&&(h.uv=cr.getInterpolatedAttribute(s,a,c,l,p,new Qt)),r&&(h.uv1=cr.getInterpolatedAttribute(r,a,c,l,p,new Qt)),o&&(h.normal=cr.getInterpolatedAttribute(o,a,c,l,p,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new P,materialIndex:0};cr.getNormal(Il,Dl,Ll,u.normal),h.face=u,h.barycoord=p}return h}var dr=class extends ts{constructor(t=null,e=1,n=1,s,r,o,a,c,l=_i,h=_i,p,u){super(null,o,a,c,l,h,s,r,p,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ko=class extends rs{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},To=new ln,Dd=new ln,Ol=[],Ld=new fs,um=new ln,da=new Be,fa=new Ys,Li=class extends Be{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ko(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,um)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new fs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,To),Ld.copy(t.boundingBox).applyMatrix4(To),this.boundingBox.union(Ld)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ys),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,To),fa.copy(t.boundingSphere).applyMatrix4(To),this.boundingSphere.union(fa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(da.geometry=this.geometry,da.material=this.material,da.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fa.copy(this.boundingSphere),fa.applyMatrix4(n),t.ray.intersectsSphere(fa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,To),Dd.multiplyMatrices(n,To),da.matrixWorld=Dd,da.raycast(t,Ol);for(let o=0,a=Ol.length;o<a;o++){let c=Ol[o];c.instanceId=r,c.object=this,e.push(c)}Ol.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ko(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new dr(new Float32Array(s*this.count),s,this.count,Dc,As));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Yr=new Ys,dm=new Qt(.5,.5),Bl=new P,Ar=class{constructor(t=new ji,e=new ji,n=new ji,s=new ji,r=new ji,o=new ji){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=bs,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],p=r[5],u=r[6],d=r[7],x=r[8],y=r[9],f=r[10],m=r[11],M=r[12],T=r[13],_=r[14],C=r[15];if(s[0].setComponents(l-o,d-h,m-x,C-M).normalize(),s[1].setComponents(l+o,d+h,m+x,C+M).normalize(),s[2].setComponents(l+a,d+p,m+y,C+T).normalize(),s[3].setComponents(l-a,d-p,m-y,C-T).normalize(),n)s[4].setComponents(c,u,f,_).normalize(),s[5].setComponents(l-c,d-u,m-f,C-_).normalize();else if(s[4].setComponents(l-c,d-u,m-f,C-_).normalize(),e===bs)s[5].setComponents(l+c,d+u,m+f,C+_).normalize();else if(e===Do)s[5].setComponents(c,u,f,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Yr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Yr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Yr)}intersectsSprite(t){Yr.center.set(0,0,0);let e=dm.distanceTo(t.center);return Yr.radius=.7071067811865476+e,Yr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Yr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Bl.x=s.normal.x>0?t.max.x:t.min.x,Bl.y=s.normal.y>0?t.max.y:t.min.y,Bl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Bl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Nd=new ln,oc=class i{constructor(){this.coordinateSystem=bs,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Nd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ar),n[s].setFromProjectionMatrix(Nd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ar),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Go=class extends Es{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Pt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ac=new P,lc=new P,Ud=new ln,pa=new Tr,zl=new Ys,tu=new P,Fd=new P,Ra=class extends ri{constructor(t=new Yn,e=new Go){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)ac.fromBufferAttribute(e,s-1),lc.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=ac.distanceTo(lc);t.setAttribute("lineDistance",new je(n,1))}else He("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),zl.copy(n.boundingSphere),zl.applyMatrix4(s),zl.radius+=r,t.ray.intersectsSphere(zl)===!1)return;Ud.copy(s).invert(),pa.copy(t.ray).applyMatrix4(Ud);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),x=Math.min(h.count,o.start+o.count);for(let y=d,f=x-1;y<f;y+=l){let m=h.getX(y),M=h.getX(y+1),T=kl(this,t,pa,c,m,M,y);T&&e.push(T)}if(this.isLineLoop){let y=h.getX(x-1),f=h.getX(d),m=kl(this,t,pa,c,y,f,x-1);m&&e.push(m)}}else{let d=Math.max(0,o.start),x=Math.min(u.count,o.start+o.count);for(let y=d,f=x-1;y<f;y+=l){let m=kl(this,t,pa,c,y,y+1,y);m&&e.push(m)}if(this.isLineLoop){let y=kl(this,t,pa,c,x-1,d,x-1);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function kl(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(ac.fromBufferAttribute(a,s),lc.fromBufferAttribute(a,r),e.distanceSqToSegment(ac,lc,tu,Fd)>n)return;tu.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(tu);if(!(l<t.near||l>t.far))return{distance:l,point:Fd.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var fr=class extends Es{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Pt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Od=new ln,cu=new Tr,Gl=new Ys,Vl=new P,Cr=class extends ri{constructor(t=new Yn,e=new fr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Gl.copy(n.boundingSphere),Gl.applyMatrix4(s),Gl.radius+=r,t.ray.intersectsSphere(Gl)===!1)return;Od.copy(s).invert(),cu.copy(t.ray).applyMatrix4(Od);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,p=n.attributes.position;if(l!==null){let u=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let x=u,y=d;x<y;x++){let f=l.getX(x);Vl.fromBufferAttribute(p,f),Bd(Vl,f,c,s,t,e,this)}}else{let u=Math.max(0,o.start),d=Math.min(p.count,o.start+o.count);for(let x=u,y=d;x<y;x++)Vl.fromBufferAttribute(p,x),Bd(Vl,x,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Bd(i,t,e,n,s,r,o){let a=cu.distanceSqToPoint(i);if(a<e){let c=new P;cu.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Pa=class extends ts{constructor(t=[],e=to,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Rr=class extends ts{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Os=class extends ts{constructor(t,e,n=Bs,s,r,o,a=_i,c=_i,l,h=ur,p=1){if(h!==ur&&h!==zs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:p};super(u,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Uo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ia=class extends Os{constructor(t,e=Bs,n=to,s,r,o=_i,a=_i,c,l=ur){let h={width:t,height:t,depth:1},p=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,c,l),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Da=class extends ts{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ne=class i extends Yn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],p=[],u=0,d=0;x("z","y","x",-1,-1,n,e,t,o,r,0),x("z","y","x",1,-1,n,e,-t,o,r,1),x("x","z","y",1,1,t,n,e,s,o,2),x("x","z","y",1,-1,t,n,-e,s,o,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new je(l,3)),this.setAttribute("normal",new je(h,3)),this.setAttribute("uv",new je(p,2));function x(y,f,m,M,T,_,C,R,g,v,F){let b=_/g,B=C/v,G=_/2,H=C/2,L=R/2,q=g+1,tt=v+1,J=0,mt=0,j=new P;for(let nt=0;nt<tt;nt++){let ct=nt*B-H;for(let te=0;te<q;te++){let be=te*b-G;j[y]=be*M,j[f]=ct*T,j[m]=L,l.push(j.x,j.y,j.z),j[y]=0,j[f]=0,j[m]=R>0?1:-1,h.push(j.x,j.y,j.z),p.push(te/g),p.push(1-nt/v),J+=1}}for(let nt=0;nt<v;nt++)for(let ct=0;ct<g;ct++){let te=u+ct+q*nt,be=u+ct+q*(nt+1),it=u+(ct+1)+q*(nt+1),ut=u+(ct+1)+q*nt;c.push(te,be,ut),c.push(be,it,ut),mt+=6}a.addGroup(d,mt,F),d+=mt,u+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Vo=class i extends Yn{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],h=e/2,p=Math.PI/2*t,u=e,d=2*p+u,x=n*2+r,y=s+1,f=new P,m=new P;for(let M=0;M<=x;M++){let T=0,_=0,C=0,R=0;if(M<=n){let F=M/n,b=F*Math.PI/2;_=-h-t*Math.cos(b),C=t*Math.sin(b),R=-t*Math.cos(b),T=F*p}else if(M<=n+r){let F=(M-n)/r;_=-h+F*e,C=t,R=0,T=p+F*u}else{let F=(M-n-r)/n,b=F*Math.PI/2;_=h+t*Math.sin(b),C=t*Math.cos(b),R=t*Math.sin(b),T=p+u+F*p}let g=Math.max(0,Math.min(1,T/d)),v=0;M===0?v=.5/s:M===x&&(v=-.5/s);for(let F=0;F<=s;F++){let b=F/s,B=b*Math.PI*2,G=Math.sin(B),H=Math.cos(B);m.x=-C*H,m.y=_,m.z=C*G,a.push(m.x,m.y,m.z),f.set(-C*H,R,C*G),f.normalize(),c.push(f.x,f.y,f.z),l.push(b+v,g)}if(M>0){let F=(M-1)*y;for(let b=0;b<s;b++){let B=F+b,G=F+b+1,H=M*y+b,L=M*y+b+1;o.push(B,G,H),o.push(G,L,H)}}}this.setIndex(o),this.setAttribute("position",new je(a,3)),this.setAttribute("normal",new je(c,3)),this.setAttribute("uv",new je(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},La=class i extends Yn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new P,h=new Qt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let p=0,u=3;p<=e;p++,u+=3){let d=n+p/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,c.push(h.x,h.y)}for(let p=1;p<=e;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new je(o,3)),this.setAttribute("normal",new je(a,3)),this.setAttribute("uv",new je(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Fn=class i extends Yn{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],p=[],u=[],d=[],x=0,y=[],f=n/2,m=0;M(),o===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new je(p,3)),this.setAttribute("normal",new je(u,3)),this.setAttribute("uv",new je(d,2));function M(){let _=new P,C=new P,R=0,g=(e-t)/n;for(let v=0;v<=r;v++){let F=[],b=v/r,B=b*(e-t)+t;for(let G=0;G<=s;G++){let H=G/s,L=H*c+a,q=Math.sin(L),tt=Math.cos(L);C.x=B*q,C.y=-b*n+f,C.z=B*tt,p.push(C.x,C.y,C.z),_.set(q,g,tt).normalize(),u.push(_.x,_.y,_.z),d.push(H,1-b),F.push(x++)}y.push(F)}for(let v=0;v<s;v++)for(let F=0;F<r;F++){let b=y[F][v],B=y[F+1][v],G=y[F+1][v+1],H=y[F][v+1];(t>0||F!==0)&&(h.push(b,B,H),R+=3),(e>0||F!==r-1)&&(h.push(B,G,H),R+=3)}l.addGroup(m,R,0),m+=R}function T(_){let C=x,R=new Qt,g=new P,v=0,F=_===!0?t:e,b=_===!0?1:-1;for(let G=1;G<=s;G++)p.push(0,f*b,0),u.push(0,b,0),d.push(.5,.5),x++;let B=x;for(let G=0;G<=s;G++){let L=G/s*c+a,q=Math.cos(L),tt=Math.sin(L);g.x=F*tt,g.y=f*b,g.z=F*q,p.push(g.x,g.y,g.z),u.push(0,b,0),R.x=q*.5+.5,R.y=tt*.5*b+.5,d.push(R.x,R.y),x++}for(let G=0;G<s;G++){let H=C+G,L=B+G;_===!0?h.push(L,L+1,H):h.push(L+1,L,H),v+=3}l.addGroup(m,v,_===!0?1:2),m+=v}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Kr=class i extends Fn{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},cc=class i extends Yn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new je(r,3)),this.setAttribute("normal",new je(r.slice(),3)),this.setAttribute("uv",new je(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let T=new P,_=new P,C=new P;for(let R=0;R<e.length;R+=3)d(e[R+0],T),d(e[R+1],_),d(e[R+2],C),c(T,_,C,M)}function c(M,T,_,C){let R=C+1,g=[];for(let v=0;v<=R;v++){g[v]=[];let F=M.clone().lerp(_,v/R),b=T.clone().lerp(_,v/R),B=R-v;for(let G=0;G<=B;G++)G===0&&v===R?g[v][G]=F:g[v][G]=F.clone().lerp(b,G/B)}for(let v=0;v<R;v++)for(let F=0;F<2*(R-v)-1;F++){let b=Math.floor(F/2);F%2===0?(u(g[v][b+1]),u(g[v+1][b]),u(g[v][b])):(u(g[v][b+1]),u(g[v+1][b+1]),u(g[v+1][b]))}}function l(M){let T=new P;for(let _=0;_<r.length;_+=3)T.x=r[_+0],T.y=r[_+1],T.z=r[_+2],T.normalize().multiplyScalar(M),r[_+0]=T.x,r[_+1]=T.y,r[_+2]=T.z}function h(){let M=new P;for(let T=0;T<r.length;T+=3){M.x=r[T+0],M.y=r[T+1],M.z=r[T+2];let _=f(M)/2/Math.PI+.5,C=m(M)/Math.PI+.5;o.push(_,1-C)}x(),p()}function p(){for(let M=0;M<o.length;M+=6){let T=o[M+0],_=o[M+2],C=o[M+4],R=Math.max(T,_,C),g=Math.min(T,_,C);R>.9&&g<.1&&(T<.2&&(o[M+0]+=1),_<.2&&(o[M+2]+=1),C<.2&&(o[M+4]+=1))}}function u(M){r.push(M.x,M.y,M.z)}function d(M,T){let _=M*3;T.x=t[_+0],T.y=t[_+1],T.z=t[_+2]}function x(){let M=new P,T=new P,_=new P,C=new P,R=new Qt,g=new Qt,v=new Qt;for(let F=0,b=0;F<r.length;F+=9,b+=6){M.set(r[F+0],r[F+1],r[F+2]),T.set(r[F+3],r[F+4],r[F+5]),_.set(r[F+6],r[F+7],r[F+8]),R.set(o[b+0],o[b+1]),g.set(o[b+2],o[b+3]),v.set(o[b+4],o[b+5]),C.copy(M).add(T).add(_).divideScalar(3);let B=f(C);y(R,b+0,M,B),y(g,b+2,T,B),y(v,b+4,_,B)}}function y(M,T,_,C){C<0&&M.x===1&&(o[T]=M.x-1),_.x===0&&_.z===0&&(o[T]=C/2/Math.PI+.5)}function f(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var hc=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){He("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Qt:new P);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new P,s=[],r=[],o=[],a=new P,c=new ln;for(let d=0;d<=t;d++){let x=d/t;s[d]=this.getTangentAt(x,new P)}r[0]=new P,o[0]=new P;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),p=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),p<=l&&(l=p,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(vn(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,x))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(vn(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let x=1;x<=t;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],d*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}};function Fu(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,p){let u=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+p)+(c-a)/p;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var zd=new P,kd=new P,eu=new Fu,nu=new Fu,iu=new Fu,Na=class extends hc{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new P){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(kd.subVectors(s[0],s[1]).add(s[0]),l=kd);let p=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(zd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=zd),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(p),d),y=Math.pow(p.distanceToSquared(u),d),f=Math.pow(u.distanceToSquared(h),d);y<1e-4&&(y=1),x<1e-4&&(x=y),f<1e-4&&(f=y),eu.initNonuniformCatmullRom(l.x,p.x,u.x,h.x,x,y,f),nu.initNonuniformCatmullRom(l.y,p.y,u.y,h.y,x,y,f),iu.initNonuniformCatmullRom(l.z,p.z,u.z,h.z,x,y,f)}else this.curveType==="catmullrom"&&(eu.initCatmullRom(l.x,p.x,u.x,h.x,this.tension),nu.initCatmullRom(l.y,p.y,u.y,h.y,this.tension),iu.initCatmullRom(l.z,p.z,u.z,h.z,this.tension));return n.set(eu.calc(c),nu.calc(c),iu.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var Ho=class i extends cc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Oi=class i extends Yn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,p=t/a,u=e/c,d=[],x=[],y=[],f=[];for(let m=0;m<h;m++){let M=m*u-o;for(let T=0;T<l;T++){let _=T*p-r;x.push(_,-M,0),y.push(0,0,1),f.push(T/a),f.push(1-m/c)}}for(let m=0;m<c;m++)for(let M=0;M<a;M++){let T=M+l*m,_=M+l*(m+1),C=M+1+l*(m+1),R=M+1+l*m;d.push(T,_,R),d.push(_,C,R)}this.setIndex(d),this.setAttribute("position",new je(x,3)),this.setAttribute("normal",new je(y,3)),this.setAttribute("uv",new je(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Wi=class i extends Yn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],p=new P,u=new P,d=[],x=[],y=[],f=[];for(let m=0;m<=n;m++){let M=[],T=m/n,_=o+T*a,C=t*Math.cos(_),R=Math.sqrt(t*t-C*C),g=0;m===0&&o===0?g=.5/e:m===n&&c===Math.PI&&(g=-.5/e);for(let v=0;v<=e;v++){let F=v/e,b=s+F*r;p.x=-R*Math.cos(b),p.y=C,p.z=R*Math.sin(b),x.push(p.x,p.y,p.z),u.copy(p).normalize(),y.push(u.x,u.y,u.z),f.push(F+g,1-T),M.push(l++)}h.push(M)}for(let m=0;m<n;m++)for(let M=0;M<e;M++){let T=h[m][M+1],_=h[m][M],C=h[m+1][M],R=h[m+1][M+1];(m!==0||o>0)&&d.push(T,_,R),(m!==n-1||c<Math.PI)&&d.push(_,C,R)}this.setIndex(d),this.setAttribute("position",new je(x,3)),this.setAttribute("normal",new je(y,3)),this.setAttribute("uv",new je(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function eo(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Gd(s))s.isRenderTargetTexture?(He("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Gd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function qi(i){let t={};for(let e=0;e<i.length;e++){let n=eo(i[e]);for(let s in n)t[s]=n[s]}return t}function Gd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function fm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ou(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Pn.workingColorSpace}var es={clone:eo,merge:qi},pm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,oi=class extends Es{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pm,this.fragmentShader=mm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=eo(t.uniforms),this.uniformsGroups=fm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Pt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Qt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new P().fromArray(s.value);break;case"v4":this.uniforms[n].value=new hi().fromArray(s.value);break;case"m3":this.uniforms[n].value=new rn().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ln().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Wo=class extends oi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Gt=class extends Es{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sl,this.normalScale=new Qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new os,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ua=class extends Es{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sl,this.normalScale=new Qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}};var uc=class extends Es{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=mf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},dc=class extends Es{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ao(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Hl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Pr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},fc=class extends Pr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ou,endingEnd:ou}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case au:r=t,a=2*e-n;break;case lu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case au:o=t,c=2*n-e;break;case lu:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,p=this._offsetNext,u=this._weightPrev,d=this._weightNext,x=(n-e)/(s-e),y=x*x,f=y*x,m=-u*f+2*u*y-u*x,M=(1+u)*f+(-1.5-2*u)*y+(-.5+u)*x+1,T=(-1-d)*f+(1.5+d)*y+.5*x,_=d*f-d*y;for(let C=0;C!==a;++C)r[C]=m*o[h+C]+M*o[l+C]+T*o[c+C]+_*o[p+C];return r}},pc=class extends Pr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),p=1-h;for(let u=0;u!==a;++u)r[u]=o[l+u]*p+o[c+u]*h;return r}},mc=class extends Pr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},gc=class extends Pr{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this.inTangents,p=this.outTangents;if(!h||!p){let x=(n-e)/(s-e),y=1-x;for(let f=0;f!==a;++f)r[f]=o[l+f]*y+o[c+f]*x;return r}let u=a*2,d=t-1;for(let x=0;x!==a;++x){let y=o[l+x],f=o[c+x],m=d*u+x*2,M=p[m],T=p[m+1],_=t*u+x*2,C=h[_],R=h[_+1],g=xm(n,e,M,C,s);r[x]=Rf(g,y,T,R,f)}return r}};function Rf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function gm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function xm(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Rf(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let c=gm(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var ps=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ao(e,this.TimeBufferType),this.values=Ao(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ao(t.times,Array),values:Ao(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Hl(t.settings)&&(n.settings={inTangents:Ao(t.settings.inTangents,Array),outTangents:Ao(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new mc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new pc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new fc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new gc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case _a:e=this.InterpolantFactoryMethodDiscrete;break;case nc:e=this.InterpolantFactoryMethodLinear;break;case ql:e=this.InterpolantFactoryMethodSmooth;break;case ru:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return He("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _a;case this.InterpolantFactoryMethodLinear:return nc;case this.InterpolantFactoryMethodSmooth:return ql;case this.InterpolantFactoryMethodBezier:return ru}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Hl(this.settings)&&(Vd(this.settings.inTangents,t),Vd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Hl(this.settings)&&(Hd(this.settings.inTangents,t),Hd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ke("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ke("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){Ke("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){Ke("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Dp(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Ke("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ql,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let p=a*n,u=p-n,d=p+n;for(let x=0;x!==n;++x){let y=e[p+x];if(y!==e[u+x]||y!==e[d+x]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let p=a*n,u=o*n;for(let d=0;d!==n;++d)e[u+d]=e[p+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Hl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Vd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Hd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}ps.prototype.ValueTypeName="";ps.prototype.TimeBufferType=Float32Array;ps.prototype.ValueBufferType=Float32Array;ps.prototype.DefaultInterpolation=nc;var Ir=class extends ps{constructor(t,e,n){super(t,e,n)}};Ir.prototype.ValueTypeName="bool";Ir.prototype.ValueBufferType=Array;Ir.prototype.DefaultInterpolation=_a;Ir.prototype.InterpolantFactoryMethodLinear=void 0;Ir.prototype.InterpolantFactoryMethodSmooth=void 0;var xc=class extends ps{constructor(t,e,n,s){super(t,e,n,s)}};xc.prototype.ValueTypeName="color";var _c=class extends ps{constructor(t,e,n,s){super(t,e,n,s)}};_c.prototype.ValueTypeName="number";var vc=class extends Pr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)bi.slerpFlat(r,0,o,l-a,o,l,c);return r}},Fa=class extends ps{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new vc(this.times,this.values,this.getValueSize(),t)}};Fa.prototype.ValueTypeName="quaternion";Fa.prototype.InterpolantFactoryMethodSmooth=void 0;var Dr=class extends ps{constructor(t,e,n){super(t,e,n)}};Dr.prototype.ValueTypeName="string";Dr.prototype.ValueBufferType=Array;Dr.prototype.DefaultInterpolation=_a;Dr.prototype.InterpolantFactoryMethodLinear=void 0;Dr.prototype.InterpolantFactoryMethodSmooth=void 0;var yc=class extends ps{constructor(t,e,n,s){super(t,e,n,s)}};yc.prototype.ValueTypeName="vector";var Mc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,p){return l.push(h,p),this},this.removeHandler=function(h){let p=l.indexOf(h);return p!==-1&&l.splice(p,2),this},this.getHandler=function(h){for(let p=0,u=l.length;p<u;p+=2){let d=l[p],x=l[p+1];if(d.global&&(d.lastIndex=0),d.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Pf=new Mc,Sc=class{constructor(t){this.manager=t!==void 0?t:Pf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Sc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xo=class extends ri{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Pt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Oa=class extends Xo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ri.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},su=new ln,Wd=new P,Xd=new P,Ba=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Qt(512,512),this.mapType=Xi,this.map=null,this.mapPass=null,this.matrix=new ln,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ar,this._frameExtents=new Qt(1,1),this._viewportCount=1,this._viewports=[new hi(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Wd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Wd),Xd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Xd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){su.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(su,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===Do||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(su)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Wl=new P,Xl=new bi,Xs=new P,za=class extends ri{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ln,this.projectionMatrix=new ln,this.projectionMatrixInverse=new ln,this.coordinateSystem=bs,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Wl,Xl,Xs),Xs.x===1&&Xs.y===1&&Xs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wl,Xl,Xs.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Wl,Xl,Xs),Xs.x===1&&Xs.y===1&&Xs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wl,Xl,Xs.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Er=new P,qd=new Qt,Yd=new Qt,Hi=class extends za{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=No*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ga*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return No*2*Math.atan(Math.tan(ga*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Er.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Er.x,Er.y).multiplyScalar(-t/Er.z),Er.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Er.x,Er.y).multiplyScalar(-t/Er.z)}getViewSize(t,e){return this.getViewBounds(t,qd,Yd),e.subVectors(Yd,qd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ga*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var hu=class extends Ba{constructor(){super(new Hi(90,1,.5,500)),this.isPointLightShadow=!0}},qo=class extends Xo{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new hu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Jr=class extends za{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},uu=class extends Ba{constructor(){super(new Jr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ka=class extends Xo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ri.DEFAULT_UP),this.updateMatrix(),this.target=new ri,this.shadow=new uu}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Co=-90,Ro=1,Yo=class extends ri{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Hi(Co,Ro,t,e);s.layers=this.layers,this.add(s);let r=new Hi(Co,Ro,t,e);r.layers=this.layers,this.add(r);let o=new Hi(Co,Ro,t,e);o.layers=this.layers,this.add(o);let a=new Hi(Co,Ro,t,e);a.layers=this.layers,this.add(a);let c=new Hi(Co,Ro,t,e);c.layers=this.layers,this.add(c);let l=new Hi(Co,Ro,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===bs)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Do)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,p=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let f=!1;t.isWebGLRenderer===!0?f=t.state.buffers.depth.getReversed():f=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(p,u,d),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},bc=class extends Hi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Ga=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=_m.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function _m(){this._document.hidden===!1&&this.reset()}var Bu="\\[\\]\\.:\\/",vm=new RegExp("["+Bu+"]","g"),zu="[^"+Bu+"]",ym="[^"+Bu.replace("\\.","")+"]",Mm=/((?:WC+[\/:])*)/.source.replace("WC",zu),Sm=/(WCOD+)?/.source.replace("WCOD",ym),bm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zu),wm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zu),Em=new RegExp("^"+Mm+Sm+bm+wm+"$"),Tm=["material","materials","bones","map"],du=class{constructor(t,e,n){let s=n||ci.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ci=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(vm,"")}static parseTrackName(t){let e=Em.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Tm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){He("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;Ke("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ci.Composite=du;ci.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ci.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ci.prototype.GetterByBindingType=[ci.prototype._getValue_direct,ci.prototype._getValue_array,ci.prototype._getValue_arrayElement,ci.prototype._getValue_toArray];ci.prototype.SetterByBindingTypeAndVersioning=[[ci.prototype._setValue_direct,ci.prototype._setValue_direct_setNeedsUpdate,ci.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ci.prototype._setValue_array,ci.prototype._setValue_array_setNeedsUpdate,ci.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ci.prototype._setValue_arrayElement,ci.prototype._setValue_arrayElement_setNeedsUpdate,ci.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ci.prototype._setValue_fromArray,ci.prototype._setValue_fromArray_setNeedsUpdate,ci.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Gv=new Float32Array(1);var pr=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=vn(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(vn(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Xu=class Xu{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Xu.prototype.isMatrix2=!0;var fu=Xu;var Va=class extends Fs{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function ku(i,t,e,n){let s=Am(n);switch(e){case Eu:return i*t;case Dc:return i*t/s.components*s.byteLength;case Lc:return i*t/s.components*s.byteLength;case Or:return i*t*2/s.components*s.byteLength;case Nc:return i*t*2/s.components*s.byteLength;case Tu:return i*t*3/s.components*s.byteLength;case ms:return i*t*4/s.components*s.byteLength;case Uc:return i*t*4/s.components*s.byteLength;case ja:case Qa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case tl:case el:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Oc:case zc:return Math.max(i,16)*Math.max(t,8)/4;case Fc:case Bc:return Math.max(i,8)*Math.max(t,8)/2;case kc:case Gc:case Hc:case Wc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Vc:case nl:case Xc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case qc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Zc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Kc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Jc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case $c:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case jc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Qc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case th:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case eh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case nh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ih:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case sh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case rh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case oh:case ah:case lh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ch:case hh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case il:case uh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Am(i){switch(i){case Xi:case Mu:return{byteLength:1,components:1};case $o:case Su:case mi:return{byteLength:2,components:1};case Pc:case Ic:return{byteLength:2,components:4};case Bs:case Rc:case As:return{byteLength:4,components:1};case bu:case wu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?He("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function jf(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Dm(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,p=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array!="undefined"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:p}}function n(a,c,l){let h=c.array,p=c.updateRanges;if(i.bindBuffer(l,a),p.length===0)i.bufferSubData(l,0,h);else{p.sort((d,x)=>d.start-x.start);let u=0;for(let d=1;d<p.length;d++){let x=p[u],y=p[d];y.start<=x.start+x.count+1?x.count=Math.max(x.count,y.start+y.count-x.start):(++u,p[u]=y)}p.length=u+1;for(let d=0,x=p.length;d<x;d++){let y=p[d];i.bufferSubData(l,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Lm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Nm=`#ifdef USE_ALPHAHASH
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
#endif`,Um=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Om=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zm=`#ifdef USE_AOMAP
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
#endif`,km=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gm=`#ifdef USE_BATCHING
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
#endif`,Vm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qm=`#ifdef USE_IRIDESCENCE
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
#endif`,Ym=`#ifdef USE_BUMPMAP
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
#endif`,Zm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Km=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$m=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,t0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,e0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,n0=`#define PI 3.141592653589793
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
} // validated`,i0=`vec3 transformedNormal = objectNormal;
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
#endif`,s0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,r0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,o0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,a0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,l0="gl_FragColor = linearToOutputTexel( gl_FragColor );",c0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,h0=`#ifdef USE_ENVMAP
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
#endif`,u0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,d0=`#ifdef USE_ENVMAP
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
#endif`,f0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,p0=`#ifdef USE_ENVMAP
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
#endif`,m0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,g0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,x0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,v0=`#ifdef USE_GRADIENTMAP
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
}`,y0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,M0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,S0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,b0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,w0=`#ifdef USE_ENVMAP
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
#endif`,E0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,T0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,A0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,C0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,R0=`PhysicalMaterial material;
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
#endif`,P0=`uniform sampler2D dfgLUT;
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
}`,I0=`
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
#endif`,D0=`#if defined( RE_IndirectDiffuse )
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
#endif`,L0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,N0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,U0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,F0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,O0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,B0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,z0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,k0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,G0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,V0=`#if defined( USE_POINTS_UV )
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
#endif`,H0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,W0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,X0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,q0=`#if defined( USE_MORPHCOLORS )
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
#endif`,Y0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Z0=`#ifdef USE_MORPHTARGETS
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
#endif`,K0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,J0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,j0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Q0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,eg=`#ifdef USE_NORMALMAP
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
#endif`,ng=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ig=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,og=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ag=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,lg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ug=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,pg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,xg=`float getShadowMask() {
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
}`,_g=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vg=`#ifdef USE_SKINNING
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
#endif`,yg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Mg=`#ifdef USE_SKINNING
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
#endif`,Sg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Eg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Tg=`#ifdef USE_TRANSMISSION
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
#endif`,Ag=`#ifdef USE_TRANSMISSION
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
#endif`,Cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ig=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Dg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lg=`uniform sampler2D t2D;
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
}`,Ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ug=`uniform float backgroundBlurriness;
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
}`,Fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Og=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bg=`#include <common>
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
}`,zg=`#if DEPTH_PACKING == 3200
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
}`,kg=`#define DISTANCE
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
}`,Gg=`#define DISTANCE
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
}`,Vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wg=`uniform float scale;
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
}`,Xg=`uniform vec3 diffuse;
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
}`,qg=`#include <common>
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
}`,Yg=`uniform vec3 diffuse;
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
}`,Zg=`#define LAMBERT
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
}`,Kg=`#define LAMBERT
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
}`,Jg=`#define MATCAP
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
}`,$g=`#define MATCAP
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
}`,jg=`#define NORMAL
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
}`,Qg=`#define NORMAL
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
}`,tx=`#define PHONG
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
}`,ex=`#define PHONG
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
}`,nx=`#define STANDARD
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
}`,ix=`#define STANDARD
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
}`,sx=`#define TOON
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
}`,rx=`#define TOON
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
}`,ox=`uniform float size;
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
}`,ax=`uniform vec3 diffuse;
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
}`,lx=`#include <common>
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
}`,cx=`uniform vec3 color;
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
}`,hx=`uniform float rotation;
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
}`,ux=`uniform vec3 diffuse;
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
}`,yn={alphahash_fragment:Lm,alphahash_pars_fragment:Nm,alphamap_fragment:Um,alphamap_pars_fragment:Fm,alphatest_fragment:Om,alphatest_pars_fragment:Bm,aomap_fragment:zm,aomap_pars_fragment:km,batching_pars_vertex:Gm,batching_vertex:Vm,begin_vertex:Hm,beginnormal_vertex:Wm,bsdfs:Xm,iridescence_fragment:qm,bumpmap_pars_fragment:Ym,clipping_planes_fragment:Zm,clipping_planes_pars_fragment:Km,clipping_planes_pars_vertex:Jm,clipping_planes_vertex:$m,color_fragment:jm,color_pars_fragment:Qm,color_pars_vertex:t0,color_vertex:e0,common:n0,defaultnormal_vertex:i0,displacementmap_pars_vertex:s0,displacementmap_vertex:r0,emissivemap_fragment:o0,emissivemap_pars_fragment:a0,colorspace_fragment:l0,colorspace_pars_fragment:c0,envmap_fragment:h0,envmap_common_pars_fragment:u0,envmap_pars_fragment:d0,envmap_pars_vertex:f0,envmap_physical_pars_fragment:w0,envmap_vertex:p0,fog_vertex:m0,fog_pars_vertex:g0,fog_fragment:x0,fog_pars_fragment:_0,gradientmap_pars_fragment:v0,lightmap_pars_fragment:y0,lights_lambert_fragment:M0,lights_lambert_pars_fragment:S0,lights_pars_begin:b0,lights_toon_fragment:E0,lights_toon_pars_fragment:T0,lights_phong_fragment:A0,lights_phong_pars_fragment:C0,lights_physical_fragment:R0,lights_physical_pars_fragment:P0,lights_fragment_begin:I0,lights_fragment_maps:D0,lights_fragment_end:L0,lightprobes_pars_fragment:N0,logdepthbuf_fragment:U0,logdepthbuf_pars_fragment:F0,logdepthbuf_pars_vertex:O0,logdepthbuf_vertex:B0,map_fragment:z0,map_pars_fragment:k0,map_particle_fragment:G0,map_particle_pars_fragment:V0,metalnessmap_fragment:H0,metalnessmap_pars_fragment:W0,morphinstance_vertex:X0,morphcolor_vertex:q0,morphnormal_vertex:Y0,morphtarget_pars_vertex:Z0,morphtarget_vertex:K0,normal_fragment_begin:J0,normal_fragment_maps:$0,normal_pars_fragment:j0,normal_pars_vertex:Q0,normal_vertex:tg,normalmap_pars_fragment:eg,clearcoat_normal_fragment_begin:ng,clearcoat_normal_fragment_maps:ig,clearcoat_pars_fragment:sg,iridescence_pars_fragment:rg,opaque_fragment:og,packing:ag,premultiplied_alpha_fragment:lg,project_vertex:cg,dithering_fragment:hg,dithering_pars_fragment:ug,roughnessmap_fragment:dg,roughnessmap_pars_fragment:fg,shadowmap_pars_fragment:pg,shadowmap_pars_vertex:mg,shadowmap_vertex:gg,shadowmask_pars_fragment:xg,skinbase_vertex:_g,skinning_pars_vertex:vg,skinning_vertex:yg,skinnormal_vertex:Mg,specularmap_fragment:Sg,specularmap_pars_fragment:bg,tonemapping_fragment:wg,tonemapping_pars_fragment:Eg,transmission_fragment:Tg,transmission_pars_fragment:Ag,uv_pars_fragment:Cg,uv_pars_vertex:Rg,uv_vertex:Pg,worldpos_vertex:Ig,background_vert:Dg,background_frag:Lg,backgroundCube_vert:Ng,backgroundCube_frag:Ug,cube_vert:Fg,cube_frag:Og,depth_vert:Bg,depth_frag:zg,distance_vert:kg,distance_frag:Gg,equirect_vert:Vg,equirect_frag:Hg,linedashed_vert:Wg,linedashed_frag:Xg,meshbasic_vert:qg,meshbasic_frag:Yg,meshlambert_vert:Zg,meshlambert_frag:Kg,meshmatcap_vert:Jg,meshmatcap_frag:$g,meshnormal_vert:jg,meshnormal_frag:Qg,meshphong_vert:tx,meshphong_frag:ex,meshphysical_vert:nx,meshphysical_frag:ix,meshtoon_vert:sx,meshtoon_frag:rx,points_vert:ox,points_frag:ax,shadow_vert:lx,shadow_frag:cx,sprite_vert:hx,sprite_frag:ux},le={common:{diffuse:{value:new Pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rn},alphaMap:{value:null},alphaMapTransform:{value:new rn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rn}},envmap:{envMap:{value:null},envMapRotation:{value:new rn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rn},normalScale:{value:new Qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rn},alphaTest:{value:0},uvTransform:{value:new rn}},sprite:{diffuse:{value:new Pt(16777215)},opacity:{value:1},center:{value:new Qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rn},alphaMap:{value:null},alphaMapTransform:{value:new rn},alphaTest:{value:0}}},Js={basic:{uniforms:qi([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.fog]),vertexShader:yn.meshbasic_vert,fragmentShader:yn.meshbasic_frag},lambert:{uniforms:qi([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new Pt(0)},envMapIntensity:{value:1}}]),vertexShader:yn.meshlambert_vert,fragmentShader:yn.meshlambert_frag},phong:{uniforms:qi([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new Pt(0)},specular:{value:new Pt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:yn.meshphong_vert,fragmentShader:yn.meshphong_frag},standard:{uniforms:qi([le.common,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.roughnessmap,le.metalnessmap,le.fog,le.lights,{emissive:{value:new Pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:yn.meshphysical_vert,fragmentShader:yn.meshphysical_frag},toon:{uniforms:qi([le.common,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.gradientmap,le.fog,le.lights,{emissive:{value:new Pt(0)}}]),vertexShader:yn.meshtoon_vert,fragmentShader:yn.meshtoon_frag},matcap:{uniforms:qi([le.common,le.bumpmap,le.normalmap,le.displacementmap,le.fog,{matcap:{value:null}}]),vertexShader:yn.meshmatcap_vert,fragmentShader:yn.meshmatcap_frag},points:{uniforms:qi([le.points,le.fog]),vertexShader:yn.points_vert,fragmentShader:yn.points_frag},dashed:{uniforms:qi([le.common,le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:yn.linedashed_vert,fragmentShader:yn.linedashed_frag},depth:{uniforms:qi([le.common,le.displacementmap]),vertexShader:yn.depth_vert,fragmentShader:yn.depth_frag},normal:{uniforms:qi([le.common,le.bumpmap,le.normalmap,le.displacementmap,{opacity:{value:1}}]),vertexShader:yn.meshnormal_vert,fragmentShader:yn.meshnormal_frag},sprite:{uniforms:qi([le.sprite,le.fog]),vertexShader:yn.sprite_vert,fragmentShader:yn.sprite_frag},background:{uniforms:{uvTransform:{value:new rn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:yn.background_vert,fragmentShader:yn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rn}},vertexShader:yn.backgroundCube_vert,fragmentShader:yn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:yn.cube_vert,fragmentShader:yn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:yn.equirect_vert,fragmentShader:yn.equirect_frag},distance:{uniforms:qi([le.common,le.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:yn.distance_vert,fragmentShader:yn.distance_frag},shadow:{uniforms:qi([le.lights,le.fog,{color:{value:new Pt(0)},opacity:{value:1}}]),vertexShader:yn.shadow_vert,fragmentShader:yn.shadow_frag}};Js.physical={uniforms:qi([Js.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rn},clearcoatNormalScale:{value:new Qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new rn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rn},sheen:{value:0},sheenColor:{value:new Pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rn},transmissionSamplerSize:{value:new Qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rn},attenuationDistance:{value:0},attenuationColor:{value:new Pt(0)},specularColor:{value:new Pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rn},anisotropyVector:{value:new Qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rn}}]),vertexShader:yn.meshphysical_vert,fragmentShader:yn.meshphysical_frag};var fh={r:0,b:0,g:0},dx=new ln,Qf=new rn;Qf.set(-1,0,0,0,1,0,0,0,1);function fx(i,t,e,n,s,r){let o=new Pt(0),a=s===!0?0:1,c,l,h=null,p=0,u=null;function d(M){let T=M.isScene===!0?M.background:null;if(T&&T.isTexture){let _=M.backgroundBlurriness>0;T=t.get(T,_)}return T}function x(M){let T=!1,_=d(M);_===null?f(o,a):_&&_.isColor&&(f(_,1),T=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?e.buffers.color.setClear(0,0,0,1,r):C==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(M,T){let _=d(T);_&&_.isCubeTexture?(l===void 0&&(l=new Be(new Ne(1,1,1),new oi({name:"BackgroundCubeMaterial",uniforms:eo(Js.backgroundCube.uniforms),vertexShader:Js.backgroundCube.vertexShader,fragmentShader:Js.backgroundCube.fragmentShader,side:Bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(C,R,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=_,l.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(dx.makeRotationFromEuler(T.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Qf),l.material.toneMapped=Pn.getTransfer(_.colorSpace)!==Wn,(h!==_||p!==_.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,p=_.version,u=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Be(new Oi(2,2),new oi({name:"BackgroundMaterial",uniforms:eo(Js.background.uniforms),vertexShader:Js.background.vertexShader,fragmentShader:Js.background.fragmentShader,side:Ur,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=Pn.getTransfer(_.colorSpace)!==Wn,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||p!==_.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,p=_.version,u=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function f(M,T){M.getRGB(fh,Ou(i)),e.buffers.color.setClear(fh.r,fh.g,fh.b,T,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,T=1){o.set(M),a=T,f(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(M){a=M,f(o,a)},render:x,addToRenderList:y,dispose:m}}function px(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(B,G,H,L,q){let tt=!1,J=p(B,L,H,G);r!==J&&(r=J,l(r.object)),tt=d(B,L,H,q),tt&&x(B,L,H,q),q!==null&&t.update(q,i.ELEMENT_ARRAY_BUFFER),(tt||o)&&(o=!1,_(B,G,H,L),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function c(){return i.createVertexArray()}function l(B){return i.bindVertexArray(B)}function h(B){return i.deleteVertexArray(B)}function p(B,G,H,L){let q=L.wireframe===!0,tt=n[G.id];tt===void 0&&(tt={},n[G.id]=tt);let J=B.isInstancedMesh===!0?B.id:0,mt=tt[J];mt===void 0&&(mt={},tt[J]=mt);let j=mt[H.id];j===void 0&&(j={},mt[H.id]=j);let nt=j[q];return nt===void 0&&(nt=u(c()),j[q]=nt),nt}function u(B){let G=[],H=[],L=[];for(let q=0;q<e;q++)G[q]=0,H[q]=0,L[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:H,attributeDivisors:L,object:B,attributes:{},index:null}}function d(B,G,H,L){let q=r.attributes,tt=G.attributes,J=0,mt=H.getAttributes();for(let j in mt)if(mt[j].location>=0){let ct=q[j],te=tt[j];if(te===void 0&&(j==="instanceMatrix"&&B.instanceMatrix&&(te=B.instanceMatrix),j==="instanceColor"&&B.instanceColor&&(te=B.instanceColor)),ct===void 0||ct.attribute!==te||te&&ct.data!==te.data)return!0;J++}return r.attributesNum!==J||r.index!==L}function x(B,G,H,L){let q={},tt=G.attributes,J=0,mt=H.getAttributes();for(let j in mt)if(mt[j].location>=0){let ct=tt[j];ct===void 0&&(j==="instanceMatrix"&&B.instanceMatrix&&(ct=B.instanceMatrix),j==="instanceColor"&&B.instanceColor&&(ct=B.instanceColor));let te={};te.attribute=ct,ct&&ct.data&&(te.data=ct.data),q[j]=te,J++}r.attributes=q,r.attributesNum=J,r.index=L}function y(){let B=r.newAttributes;for(let G=0,H=B.length;G<H;G++)B[G]=0}function f(B){m(B,0)}function m(B,G){let H=r.newAttributes,L=r.enabledAttributes,q=r.attributeDivisors;H[B]=1,L[B]===0&&(i.enableVertexAttribArray(B),L[B]=1),q[B]!==G&&(i.vertexAttribDivisor(B,G),q[B]=G)}function M(){let B=r.newAttributes,G=r.enabledAttributes;for(let H=0,L=G.length;H<L;H++)G[H]!==B[H]&&(i.disableVertexAttribArray(H),G[H]=0)}function T(B,G,H,L,q,tt,J){J===!0?i.vertexAttribIPointer(B,G,H,q,tt):i.vertexAttribPointer(B,G,H,L,q,tt)}function _(B,G,H,L){y();let q=L.attributes,tt=H.getAttributes(),J=G.defaultAttributeValues;for(let mt in tt){let j=tt[mt];if(j.location>=0){let nt=q[mt];if(nt===void 0&&(mt==="instanceMatrix"&&B.instanceMatrix&&(nt=B.instanceMatrix),mt==="instanceColor"&&B.instanceColor&&(nt=B.instanceColor)),nt!==void 0){let ct=nt.normalized,te=nt.itemSize,be=t.get(nt);if(be===void 0)continue;let it=be.buffer,ut=be.type,jt=be.bytesPerElement,fe=ut===i.INT||ut===i.UNSIGNED_INT||nt.gpuType===Rc;if(nt.isInterleavedBufferAttribute){let Lt=nt.data,Pe=Lt.isInterleavedBuffer===!0?Lt.stride:Lt.itemSize,An=nt.offset;if(Lt.isInstancedInterleavedBuffer||Lt.isInstancedBufferAttribute){for(let we=0;we<j.locationSize;we++)m(j.location+we,Lt.meshPerAttribute);B.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Lt.meshPerAttribute*Lt.count)}else for(let we=0;we<j.locationSize;we++)f(j.location+we);i.bindBuffer(i.ARRAY_BUFFER,it);for(let we=0;we<j.locationSize;we++)T(j.location+we,te/j.locationSize,ut,ct,Pe*jt,(An+te/j.locationSize*we)*jt,fe)}else{if(nt.isInstancedBufferAttribute){for(let Lt=0;Lt<j.locationSize;Lt++)m(j.location+Lt,nt.meshPerAttribute);B.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let Lt=0;Lt<j.locationSize;Lt++)f(j.location+Lt);i.bindBuffer(i.ARRAY_BUFFER,it);for(let Lt=0;Lt<j.locationSize;Lt++)T(j.location+Lt,te/j.locationSize,ut,ct,te*jt,te/j.locationSize*Lt*jt,fe)}}else if(J!==void 0){let ct=J[mt];if(ct!==void 0)switch(ct.length){case 2:i.vertexAttrib2fv(j.location,ct);break;case 3:i.vertexAttrib3fv(j.location,ct);break;case 4:i.vertexAttrib4fv(j.location,ct);break;default:i.vertexAttrib1fv(j.location,ct)}}}}M()}function C(){F();for(let B in n){let G=n[B];for(let H in G){let L=G[H];for(let q in L){let tt=L[q];for(let J in tt)h(tt[J].object),delete tt[J];delete L[q]}}delete n[B]}}function R(B){if(n[B.id]===void 0)return;let G=n[B.id];for(let H in G){let L=G[H];for(let q in L){let tt=L[q];for(let J in tt)h(tt[J].object),delete tt[J];delete L[q]}}delete n[B.id]}function g(B){for(let G in n){let H=n[G];for(let L in H){let q=H[L];if(q[B.id]===void 0)continue;let tt=q[B.id];for(let J in tt)h(tt[J].object),delete tt[J];delete q[B.id]}}}function v(B){for(let G in n){let H=n[G],L=B.isInstancedMesh===!0?B.id:0,q=H[L];if(q!==void 0){for(let tt in q){let J=q[tt];for(let mt in J)h(J[mt].object),delete J[mt];delete q[tt]}delete H[L],Object.keys(H).length===0&&delete n[G]}}}function F(){b(),o=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:F,resetDefaultState:b,dispose:C,releaseStatesOfGeometry:R,releaseStatesOfObject:v,releaseStatesOfProgram:g,initAttributes:y,enableAttribute:f,disableUnusedAttributes:M}}function mx(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function o(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function a(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let d=0;d<h;d++)u+=l[d];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function gx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==ms&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let v=g===mi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==Xi&&g!==As&&!v&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(He("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&He("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&He("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),R=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:x,maxTextureSize:y,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:M,maxVaryings:T,maxFragmentUniforms:_,maxSamples:C,samples:R}}function xx(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ji,a=new rn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(p,u){let d=p.length!==0||u||n!==0||s;return s=u,n=p.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,u){e=h(p,u,0)},this.setState=function(p,u,d){let x=p.clippingPlanes,y=p.clipIntersection,f=p.clipShadows,m=i.get(p);if(!s||x===null||x.length===0||r&&!f)r?h(null):l();else{let M=r?0:n,T=M*4,_=m.clippingState||null;c.value=_,_=h(x,u,T,d);for(let C=0;C!==T;++C)_[C]=e[C];m.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(p,u,d,x){let y=p!==null?p.length:0,f=null;if(y!==0){if(f=c.value,x!==!0||f===null){let m=d+y*4,M=u.matrixWorldInverse;a.getNormalMatrix(M),(f===null||f.length<m)&&(f=new Float32Array(m));for(let T=0,_=d;T!==y;++T,_+=4)o.copy(p[T]).applyMatrix4(M,a),o.normal.toArray(f,_),f[_+3]=o.constant}c.value=f,c.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,f}}var ll=class extends ui{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Pa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ne(5,5,5),r=new oi({name:"CubemapFromEquirect",uniforms:eo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Bi,blending:Ui});r.uniforms.tEquirect.value=e;let o=new Be(s,r),a=e.minFilter;return e.minFilter===mr&&(e.minFilter=Qi),new Yo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},If=256,_x=3,vx=20,tp=256,ep=16,yx=3,Mx=new P,Sx=new Pt,Qo=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Yo(1,10,null),this._boxMesh=new Be(new Ne(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Mx}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let p=c.autoClear,u=c.autoClearColor,d=c.autoClearDepth,x=c.autoClearStencil,y=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,y===null&&(t.background=c.getClearColor(Sx));let f=new Yo(n,s,h);return f.position.copy(a),f.update(c,t),c.autoClear=p,c.autoClearColor=u,c.autoClearDepth=d,c.autoClearStencil=x,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(If,Lu(t))}_fromTexture(t,e){t.mapping===to||t.mapping===Jo?this._setSize(t.image.length===0?If:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Df(t,!1,!1),n=Math.log2(t)-_x;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Df(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===to||t.mapping===Jo?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Lf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=bx(),this._integrationMaterial=wx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/ep);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-yx)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(tp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Ex());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Df(i,t,e){return new ll(i,{minFilter:mr,generateMipmaps:t,type:mi,colorSpace:va,depthBuffer:e})}function cl(i,t,e){return new oi({name:i,uniforms:t,vertexShader:yn.cube_vert,fragmentShader:e,side:Bi,blending:Ui,depthTest:!1,depthWrite:!1})}function bx(){return cl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${tp}u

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
	`)}function wx(){return cl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ep}},`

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
	`)}function Ex(){return cl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${vx}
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
	`)}function Lf(){return cl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Nf(){return cl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Tx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?o(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Tc||d===Ac)if(t.has(u)){let x=t.get(u).texture;return a(x,u.mapping)}else{let x=u.image;if(x&&x.height>0){let y=new ll(x.height);return y.fromEquirectangularTexture(i,u),t.set(u,y),u.addEventListener("dispose",l),a(y.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,x=d===Tc||d===Ac,y=d===to||d===Jo;if(x||y){let f=e.get(u),m=f!==void 0?f.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new Qo(i)),f=x?n.fromEquirectangular(u,f):n.fromCubemap(u,f),f.texture.pmremVersion=u.pmremVersion,e.set(u,f),f.texture;if(f!==void 0)return f.texture;{let M=u.image;return x&&M&&M.height>0||y&&M&&c(M)?(n===null&&(n=new Qo(i)),f=x?n.fromEquirectangular(u):n.fromCubemap(u),f.texture.pmremVersion=u.pmremVersion,e.set(u,f),u.addEventListener("dispose",h),f.texture):null}}}return u}function a(u,d){return d===Tc?u.mapping=to:d===Ac&&(u.mapping=Jo),u}function c(u){let d=0,x=6;for(let y=0;y<x;y++)u[y]!==void 0&&d++;return d===x}function l(u){let d=u.target;d.removeEventListener("dispose",l);let x=t.get(d);x!==void 0&&(t.delete(d),x.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let x=e.get(d);x!==void 0&&(e.delete(d),x.dispose())}function p(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function Ax(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ma("WebGLRenderer: "+n+" extension not supported."),s}}}function Cx(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(x=>delete s[x]);function a(x){c(x.target)}function c(x){x.index!==null&&t.remove(x.index);for(let f in x.attributes)t.remove(x.attributes[f]);x.removeEventListener("dispose",a),delete s[x.id],o.unregister(x);let y=r.get(x);y&&(t.remove(y),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function l(x,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),e.memory.geometries++),y}function h(x){let y=x.attributes;for(let f in y)t.update(y[f],i.ARRAY_BUFFER)}function p(x){let y=x.index,f=x.attributes.position,m=0;if(f===void 0)return;let M=y!==null?y.array.length:f.array.length/3-1,T=f.count>=65535?Aa:Ta,_=new T(Math.ceil(M/3)*6,1),C=_.array;if(y!==null){let g=y.array;m=y.version;for(let v=0,F=0;v<M;v+=3){let b=g[v+0],B=g[v+1],G=g[v+2];C[F++]=b,C[F++]=B,C[F++]=B,C[F++]=G,C[F++]=G,C[F++]=b}}else{m=f.version;for(let g=0,v=0;g<M;g+=3){let F=g+0,b=g+1,B=g+2;C[v++]=F,C[v++]=b,C[v++]=b,C[v++]=B,C[v++]=B,C[v++]=F}}_.version=m;let R=r.get(x);R&&t.remove(R),r.set(x,_)}function u(x){let y=r.get(x);if(y){let f=x.index;f!==null&&y.version<f.version&&p(x)}else p(x);return r.get(x)}function d(){for(let x in s){let y=s[x].deref();y!==void 0&&c(y)}}return{get:l,update:h,getWireframeAttribute:u,dispose:d}}function Rx(i,t,e){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function c(p,u){i.drawElements(n,u,r,p*o),e.update(u,n,1)}function l(p,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,p*o,d),e.update(u,n,d))}function h(p,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,p,0,d);let y=0;for(let f=0;f<d;f++)y+=u[f];e.update(y,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function Px(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Ke("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Ix(i,t,e){let n=new WeakMap,s=new hi;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==p){let F=function(){g.dispose(),n.delete(a),a.removeEventListener("dispose",F)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],T=0;d===!0&&(T=1),x===!0&&(T=2),y===!0&&(T=3);let _=a.attributes.position.count*T,C=1;_>t.maxTextureSize&&(C=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let R=new Float32Array(_*C*4*p),g=new ba(R,_,C,p);g.type=As,g.needsUpdate=!0;let v=T*4;for(let b=0;b<p;b++){let B=f[b],G=m[b],H=M[b],L=_*C*4*b;for(let q=0;q<B.count;q++){let tt=q*v;d===!0&&(s.fromBufferAttribute(B,q),R[L+tt+0]=s.x,R[L+tt+1]=s.y,R[L+tt+2]=s.z,R[L+tt+3]=0),x===!0&&(s.fromBufferAttribute(G,q),R[L+tt+4]=s.x,R[L+tt+5]=s.y,R[L+tt+6]=s.z,R[L+tt+7]=0),y===!0&&(s.fromBufferAttribute(H,q),R[L+tt+8]=s.x,R[L+tt+9]=s.y,R[L+tt+10]=s.z,R[L+tt+11]=H.itemSize===4?s.w:1)}}u={count:p,texture:g,size:new Qt(_,C)},n.set(a,u),a.addEventListener("dispose",F)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let y=0;y<l.length;y++)d+=l[y];let x=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Dx(i,t,e,n,s){let r=new WeakMap;function o(l){let h=s.render.frame,p=l.geometry,u=t.get(l,p);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Lx={[Xa]:"LINEAR_TONE_MAPPING",[qa]:"REINHARD_TONE_MAPPING",[Ya]:"CINEON_TONE_MAPPING",[Qr]:"ACES_FILMIC_TONE_MAPPING",[Ka]:"AGX_TONE_MAPPING",[Ja]:"NEUTRAL_TONE_MAPPING",[Za]:"CUSTOM_TONE_MAPPING"};function Nx(i,t,e,n,s,r){let o=new ui(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new Yn;h.setAttribute("position",new je([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new je([0,2,0,0,2,0],2));let p=new Wo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Be(h,p),d=new Jr(-1,1,1,-1,0,1),x=null,y=null,f=!1,m,M=null,T=[],_=!1;this.setSize=function(C,R){o.setSize(C,R),a!==null&&a.setSize(C,R),c!==null&&c.setSize(C,R);for(let g=0;g<T.length;g++){let v=T[g];v.setSize&&v.setSize(C,R)}},this.setEffects=function(C){T=C,_=T.length>0&&T[0].isRenderPass===!0;let R=o.width,g=o.height;T.length>0&&a===null&&(a=new ui(R,g,{type:mi,depthBuffer:!1,stencilBuffer:!1}),c=new ui(R,g,{type:mi,depthBuffer:!1,stencilBuffer:!1}));let v=s===!0&&T.some(F=>F.needsDepthTexture===!0);v!==(o.depthTexture!==null)&&(v===!0&&l===null&&(l=new Os(R,g),r===!0&&(l.format=zs,l.type=gr)),o.dispose(),o.depthTexture=v?l:null,o.resolveDepthBuffer=v,o.storeMultisampledDepthBuffer=v);for(let F=0;F<T.length;F++){let b=T[F];b.setSize&&b.setSize(R,g),v&&b.needsDepthTexture===!0&&b.setDepthTexture&&b.setDepthTexture(l)}},this.begin=function(C,R){if(f||C.toneMapping===Zs&&T.length===0)return!1;if(M=R,R!==null){let g=R.width,v=R.height;(o.width!==g||o.height!==v)&&this.setSize(g,v)}return _===!1&&C.setRenderTarget(o),m=C.toneMapping,C.toneMapping=Zs,!0},this.hasRenderPass=function(){return _},this.end=function(C,R){C.toneMapping=m,f=!0;let g=o,v=a;for(let F=0;F<T.length;F++){let b=T[F];b.enabled!==!1&&(b.render(C,v,g,R),b.needsSwap!==!1&&(g=v,v=v===a?c:a))}if(x!==C.outputColorSpace||y!==C.toneMapping){x=C.outputColorSpace,y=C.toneMapping,p.defines={},Pn.getTransfer(x)===Wn&&(p.defines.SRGB_TRANSFER="");let F=Lx[y];F&&(p.defines[F]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=g.texture,C.setRenderTarget(M),C.render(u,d),M=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),p.dispose()}}var np=new ts,ip=new Os(1,1),sp=new Ia(1),rp=new ba,op=new rc,ap=new Pa,Uf=[],Ff=[],Of=new Float32Array(16),Bf=new Float32Array(9),zf=new Float32Array(4);function ta(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Uf[s];if(r===void 0&&(r=new Float32Array(s),Uf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ti(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ai(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function gh(i,t){let e=Ff[t];e===void 0&&(e=new Int32Array(t),Ff[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Ux(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Fx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ti(e,t))return;i.uniform2fv(this.addr,t),Ai(e,t)}}function Ox(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ti(e,t))return;i.uniform3fv(this.addr,t),Ai(e,t)}}function Bx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ti(e,t))return;i.uniform4fv(this.addr,t),Ai(e,t)}}function zx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ti(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ai(e,t)}else{if(Ti(e,n))return;zf.set(n),i.uniformMatrix2fv(this.addr,!1,zf),Ai(e,n)}}function kx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ti(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ai(e,t)}else{if(Ti(e,n))return;Bf.set(n),i.uniformMatrix3fv(this.addr,!1,Bf),Ai(e,n)}}function Gx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ti(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ai(e,t)}else{if(Ti(e,n))return;Of.set(n),i.uniformMatrix4fv(this.addr,!1,Of),Ai(e,n)}}function Vx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Hx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ti(e,t))return;i.uniform2iv(this.addr,t),Ai(e,t)}}function Wx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ti(e,t))return;i.uniform3iv(this.addr,t),Ai(e,t)}}function Xx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ti(e,t))return;i.uniform4iv(this.addr,t),Ai(e,t)}}function qx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Yx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ti(e,t))return;i.uniform2uiv(this.addr,t),Ai(e,t)}}function Zx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ti(e,t))return;i.uniform3uiv(this.addr,t),Ai(e,t)}}function Kx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ti(e,t))return;i.uniform4uiv(this.addr,t),Ai(e,t)}}function xh(i){return i.version===0&&(i.compareFunction=Ru,i.needsUpdate=!0),i}function Jx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=xh(ip):r=np,e.setTexture2D(t||r,s)}function $x(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||op,s)}function jx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=xh(sp):r=ap,e.setTextureCube(t||r,s)}function Qx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||rp,s)}function t_(i){switch(i){case 5126:return Ux;case 35664:return Fx;case 35665:return Ox;case 35666:return Bx;case 35674:return zx;case 35675:return kx;case 35676:return Gx;case 5124:case 35670:return Vx;case 35667:case 35671:return Hx;case 35668:case 35672:return Wx;case 35669:case 35673:return Xx;case 5125:return qx;case 36294:return Yx;case 36295:return Zx;case 36296:return Kx;case 35678:case 36198:case 36298:case 36306:case 35682:return Jx;case 35679:case 36299:case 36307:return $x;case 35680:case 36300:case 36308:case 36293:return jx;case 36289:case 36303:case 36311:case 36292:return Qx}}function e_(i,t){i.uniform1fv(this.addr,t)}function n_(i,t){let e=ta(t,this.size,2);i.uniform2fv(this.addr,e)}function i_(i,t){let e=ta(t,this.size,3);i.uniform3fv(this.addr,e)}function s_(i,t){let e=ta(t,this.size,4);i.uniform4fv(this.addr,e)}function r_(i,t){let e=ta(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function o_(i,t){let e=ta(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function a_(i,t){let e=ta(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function l_(i,t){i.uniform1iv(this.addr,t)}function c_(i,t){i.uniform2iv(this.addr,t)}function h_(i,t){i.uniform3iv(this.addr,t)}function u_(i,t){i.uniform4iv(this.addr,t)}function d_(i,t){i.uniform1uiv(this.addr,t)}function f_(i,t){i.uniform2uiv(this.addr,t)}function p_(i,t){i.uniform3uiv(this.addr,t)}function m_(i,t){i.uniform4uiv(this.addr,t)}function g_(i,t,e){let n=this.cache,s=t.length,r=gh(e,s);Ti(n,r)||(i.uniform1iv(this.addr,r),Ai(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=xh(ip):o=np;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function x_(i,t,e){let n=this.cache,s=t.length,r=gh(e,s);Ti(n,r)||(i.uniform1iv(this.addr,r),Ai(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||op,r[o])}function __(i,t,e){let n=this.cache,s=t.length,r=gh(e,s);Ti(n,r)||(i.uniform1iv(this.addr,r),Ai(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=xh(sp):o=ap;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function v_(i,t,e){let n=this.cache,s=t.length,r=gh(e,s);Ti(n,r)||(i.uniform1iv(this.addr,r),Ai(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||rp,r[o])}function y_(i){switch(i){case 5126:return e_;case 35664:return n_;case 35665:return i_;case 35666:return s_;case 35674:return r_;case 35675:return o_;case 35676:return a_;case 5124:case 35670:return l_;case 35667:case 35671:return c_;case 35668:case 35672:return h_;case 35669:case 35673:return u_;case 5125:return d_;case 36294:return f_;case 36295:return p_;case 36296:return m_;case 35678:case 36198:case 36298:case 36306:case 35682:return g_;case 35679:case 36299:case 36307:return x_;case 35680:case 36300:case 36308:case 36293:return __;case 36289:case 36303:case 36311:case 36292:return v_}}var Zu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=t_(e.type)}},Ku=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=y_(e.type)}},Ju=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},qu=/(\w+)(\])?(\[|\.)?/g;function kf(i,t){i.seq.push(t),i.map[t.id]=t}function M_(i,t,e){let n=i.name,s=n.length;for(qu.lastIndex=0;;){let r=qu.exec(n),o=qu.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){kf(e,l===void 0?new Zu(a,i,t):new Ku(a,i,t));break}else{let p=e.map[a];p===void 0&&(p=new Ju(a),kf(e,p)),e=p}}}var jo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);M_(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Gf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var S_=37297,b_=0;function w_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Vf=new rn;function E_(i){Pn._getMatrix(Vf,Pn.workingColorSpace,i);let t=`mat3( ${Vf.elements.map(e=>e.toFixed(4))} )`;switch(Pn.getTransfer(i)){case ya:return[t,"LinearTransferOETF"];case Wn:return[t,"sRGBTransferOETF"];default:return He("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Hf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+w_(i.getShaderSource(t),a)}else return r}function T_(i,t){let e=E_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var A_={[Xa]:"Linear",[qa]:"Reinhard",[Ya]:"Cineon",[Qr]:"ACESFilmic",[Ka]:"AgX",[Ja]:"Neutral",[Za]:"Custom"};function C_(i,t){let e=A_[t];return e===void 0?(He("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ph=new P;function R_(){Pn.getLuminanceCoefficients(ph);let i=ph.x.toFixed(4),t=ph.y.toFixed(4),e=ph.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function P_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(al).join(`
`)}function I_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function D_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function al(i){return i!==""}function Wf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Xf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var L_=/^[ \t]*#include +<([\w\d./]+)>/gm;function $u(i){return i.replace(L_,N_)}function N_(i,t){let e=yn[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return $u(e)}var U_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qf(i){return i.replace(U_,F_)}function F_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Yf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var O_={[$r]:"SHADOWMAP_TYPE_PCF",[Zo]:"SHADOWMAP_TYPE_VSM"};function B_(i){return O_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var z_={[Jo]:"ENVMAP_MODE_REFRACTION"};function k_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":z_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var G_={[vu]:"ENVMAP_BLENDING_MULTIPLY",[df]:"ENVMAP_BLENDING_MIX",[ff]:"ENVMAP_BLENDING_ADD"};function V_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":G_[i.combine]||"ENVMAP_BLENDING_NONE"}function H_(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=B_(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=k_(e),p=V_(e),u=P_(e),d=I_(r),x=s.createProgram(),y,f,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(al).join(`
`),y.length>0&&(y+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(al).join(`
`),f.length>0&&(f+=`
`)):(y=[Yf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(al).join(`
`),f=[Yf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Zs?"#define TONE_MAPPING":"",e.toneMapping!==Zs?yn.tonemapping_pars_fragment:"",e.toneMapping!==Zs?C_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",yn.colorspace_pars_fragment,T_("linearToOutputTexel",e.outputColorSpace),R_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(al).join(`
`)),o=$u(o),o=Wf(o,e),o=Xf(o,e),a=$u(a),a=Wf(a,e),a=Xf(a,e),o=qf(o),a=qf(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,f=["#define varying in",e.glslVersion===Iu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Iu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let M=m+y+o,T=m+f+a,_=Gf(s,s.VERTEX_SHADER,M),C=Gf(s,s.FRAGMENT_SHADER,T);s.attachShader(x,_),s.attachShader(x,C),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function R(b){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(x)||"",G=s.getShaderInfoLog(_)||"",H=s.getShaderInfoLog(C)||"",L=B.trim(),q=G.trim(),tt=H.trim(),J=!0,mt=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,_,C);else{let j=Hf(s,_,"vertex"),nt=Hf(s,C,"fragment");Ke("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+L+`
`+j+`
`+nt)}else L!==""?He("WebGLProgram: Program Info Log:",L):(q===""||tt==="")&&(mt=!1);mt&&(b.diagnostics={runnable:J,programLog:L,vertexShader:{log:q,prefix:y},fragmentShader:{log:tt,prefix:f}})}s.deleteShader(_),s.deleteShader(C),g=new jo(s,x),v=D_(s,x)}let g;this.getUniforms=function(){return g===void 0&&R(this),g};let v;this.getAttributes=function(){return v===void 0&&R(this),v};let F=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(x,S_)),F},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=b_++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=_,this.fragmentShader=C,this}var W_=0,ju=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Qu(t),e.set(t,n)),n}},Qu=class{constructor(t){this.id=W_++,this.code=t,this.usedTimes=0}};function X_(i){return i===Or||i===nl||i===il}function q_(i,t,e,n,s,r){let o=new wa,a=new ju,c=new Set,l=[],h=new Map,p=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(g){return c.add(g),g===0?"uv":`uv${g}`}function x(g,v,F,b,B,G){let H=b.fog,L=B.geometry,q=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?b.environment:null,tt=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,J=t.get(g.envMap||q,tt),mt=u[g.type],j=n.precision;g.precision!==null&&(j=n.getMaxPrecision(g.precision),j!==g.precision&&He("WebGLProgram.getParameters:",g.precision,"not supported, using",j,"instead."));let nt=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,ct=nt!==void 0?nt.length:0,te=0;L.morphAttributes.position!==void 0&&(te=1),L.morphAttributes.normal!==void 0&&(te=2),L.morphAttributes.color!==void 0&&(te=3);let be,it,ut,jt;if(mt){let Kt=Js[mt];be=Kt.vertexShader,it=Kt.fragmentShader}else{be=g.vertexShader,it=g.fragmentShader;let Kt=a.getVertexShaderStage(g),wn=a.getFragmentShaderStage(g);a.update(g,Kt,wn),ut=Kt.id,jt=wn.id}let fe=i.getRenderTarget(),Lt=i.state.buffers.depth.getReversed(),Pe=B.isInstancedMesh===!0,An=B.isBatchedMesh===!0,we=!!g.map,Je=!!g.matcap,Nt=!!J,tn=Nt&&J.isPMREMTexture===!0,$n=!!g.aoMap,gn=!!g.lightMap,Vn=!!g.bumpMap&&g.wireframe===!1,cn=!!g.normalMap,ei=!!g.displacementMap,Xn=!!g.emissiveMap,Gn=!!g.metalnessMap,pe=!!g.roughnessMap,hn=g.anisotropy>0,I=g.clearcoat>0,bt=g.diffuseRoughness>0,en=g.dispersion>0,Bt=g.retroreflectivity>0,rt=g.iridescence>0,Ee=g.sheen>0,ye=g.transmission>0,ve=hn&&!!g.anisotropyMap,A=I&&!!g.clearcoatMap,S=I&&!!g.clearcoatNormalMap,Y=I&&!!g.clearcoatRoughnessMap,_t=bt&&!!g.diffuseRoughnessMap,ft=rt&&!!g.iridescenceMap,Ct=rt&&!!g.iridescenceThicknessMap,vt=Ee&&!!g.sheenColorMap,at=Ee&&!!g.sheenRoughnessMap,lt=!!g.specularMap,yt=!!g.specularColorMap,O=!!g.specularIntensityMap,st=ye&&!!g.transmissionMap,Q=ye&&!!g.thicknessMap,Xt=!!g.gradientMap,wt=!!g.alphaMap,Ut=g.alphaTest>0,Se=!!g.alphaHash,De=!!g.extensions,gt=Zs;g.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(gt=i.toneMapping);let Me=tn?J.isCompressedCubeTexture?J.image[0].mipmaps:J.mipmaps:null,Ge={shaderID:mt,shaderType:g.type,shaderName:g.name,vertexShader:be,fragmentShader:it,defines:g.defines,customVertexShaderID:ut,customFragmentShaderID:jt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:j,batching:An,batchingColor:An&&B._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&B.instanceColor!==null,instancingMorph:Pe&&B.morphTexture!==null,outputColorSpace:fe===null?i.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:Pn.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:we,matcap:Je,envMap:Nt,envMapMode:Nt&&J.mapping,envMapPMREM:tn,envMapMaxLod:tn?Me.length-1:null,envMapSize:tn?Me[0].width:null,aoMap:$n,lightMap:gn,bumpMap:Vn,normalMap:cn,displacementMap:ei,emissiveMap:Xn,normalMapObjectSpace:cn&&g.normalMapType===gf,normalMapTangentSpace:cn&&g.normalMapType===sl,packedNormalMap:cn&&g.normalMapType===sl&&X_(g.normalMap.format),metalnessMap:Gn,roughnessMap:pe,anisotropy:hn,anisotropyMap:ve,clearcoat:I,clearcoatMap:A,clearcoatNormalMap:S,clearcoatRoughnessMap:Y,diffuseRoughness:bt,diffuseRoughnessMap:_t,dispersion:en,retroreflection:Bt,iridescence:rt,iridescenceMap:ft,iridescenceThicknessMap:Ct,sheen:Ee,sheenColorMap:vt,sheenRoughnessMap:at,specularMap:lt,specularColorMap:yt,specularIntensityMap:O,transmission:ye,transmissionMap:st,thicknessMap:Q,gradientMap:Xt,opaque:g.transparent===!1&&g.blending===Ko&&g.alphaToCoverage===!1,alphaMap:wt,alphaTest:Ut,alphaHash:Se,combine:g.combine,mapUv:we&&d(g.map.channel),aoMapUv:$n&&d(g.aoMap.channel),lightMapUv:gn&&d(g.lightMap.channel),bumpMapUv:Vn&&d(g.bumpMap.channel),normalMapUv:cn&&d(g.normalMap.channel),displacementMapUv:ei&&d(g.displacementMap.channel),emissiveMapUv:Xn&&d(g.emissiveMap.channel),metalnessMapUv:Gn&&d(g.metalnessMap.channel),roughnessMapUv:pe&&d(g.roughnessMap.channel),anisotropyMapUv:ve&&d(g.anisotropyMap.channel),clearcoatMapUv:A&&d(g.clearcoatMap.channel),clearcoatNormalMapUv:S&&d(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&d(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:_t&&d(g.diffuseRoughnessMap.channel),iridescenceMapUv:ft&&d(g.iridescenceMap.channel),iridescenceThicknessMapUv:Ct&&d(g.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&d(g.sheenColorMap.channel),sheenRoughnessMapUv:at&&d(g.sheenRoughnessMap.channel),specularMapUv:lt&&d(g.specularMap.channel),specularColorMapUv:yt&&d(g.specularColorMap.channel),specularIntensityMapUv:O&&d(g.specularIntensityMap.channel),transmissionMapUv:st&&d(g.transmissionMap.channel),thicknessMapUv:Q&&d(g.thicknessMap.channel),alphaMapUv:wt&&d(g.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(cn||hn),vertexNormals:!!L.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!L.attributes.uv&&(we||wt),fog:!!H,useFog:g.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||L.attributes.normal===void 0&&cn===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:Lt,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:te,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numLightProbeGrids:G.filter(Kt=>Kt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:gt,decodeVideoTexture:we&&g.map.isVideoTexture===!0&&Pn.getTransfer(g.map.colorSpace)===Wn,decodeVideoTextureEmissive:Xn&&g.emissiveMap.isVideoTexture===!0&&Pn.getTransfer(g.emissiveMap.colorSpace)===Wn,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Ni,flipSided:g.side===Bi,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:De&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(De&&g.extensions.multiDraw===!0||An)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Ge.vertexUv1s=c.has(1),Ge.vertexUv2s=c.has(2),Ge.vertexUv3s=c.has(3),c.clear(),Ge}function y(g){let v=[];if(g.shaderID?v.push(g.shaderID):(v.push(g.customVertexShaderID),v.push(g.customFragmentShaderID)),g.defines!==void 0)for(let F in g.defines)v.push(F),v.push(g.defines[F]);return g.isRawShaderMaterial===!1&&(f(v,g),m(v,g),v.push(i.outputColorSpace)),v.push(g.customProgramCacheKey),v.join()}function f(g,v){g.push(v.precision),g.push(v.outputColorSpace),g.push(v.envMapMode),g.push(v.envMapPMREM),g.push(v.envMapMaxLod),g.push(v.envMapSize),g.push(v.mapUv),g.push(v.alphaMapUv),g.push(v.lightMapUv),g.push(v.aoMapUv),g.push(v.bumpMapUv),g.push(v.normalMapUv),g.push(v.displacementMapUv),g.push(v.emissiveMapUv),g.push(v.metalnessMapUv),g.push(v.roughnessMapUv),g.push(v.anisotropyMapUv),g.push(v.clearcoatMapUv),g.push(v.clearcoatNormalMapUv),g.push(v.clearcoatRoughnessMapUv),g.push(v.diffuseRoughnessMapUv),g.push(v.iridescenceMapUv),g.push(v.iridescenceThicknessMapUv),g.push(v.sheenColorMapUv),g.push(v.sheenRoughnessMapUv),g.push(v.specularMapUv),g.push(v.specularColorMapUv),g.push(v.specularIntensityMapUv),g.push(v.transmissionMapUv),g.push(v.thicknessMapUv),g.push(v.combine),g.push(v.fogExp2),g.push(v.sizeAttenuation),g.push(v.morphTargetsCount),g.push(v.numSunLights),g.push(v.numDirLights),g.push(v.numPointLights),g.push(v.numSpotLights),g.push(v.numSpotLightMaps),g.push(v.numHemiLights),g.push(v.numRectAreaLights),g.push(v.numSunLightShadows),g.push(v.numDirLightShadows),g.push(v.numPointLightShadows),g.push(v.numSpotLightShadows),g.push(v.numSpotLightShadowsWithMaps),g.push(v.numLightProbes),g.push(v.numLightProbeGrids),g.push(v.shadowMapType),g.push(v.toneMapping),g.push(v.numClippingPlanes),g.push(v.numClipIntersection),g.push(v.depthPacking)}function m(g,v){o.disableAll(),v.instancing&&o.enable(0),v.instancingColor&&o.enable(1),v.instancingMorph&&o.enable(2),v.matcap&&o.enable(3),v.envMap&&o.enable(4),v.normalMapObjectSpace&&o.enable(5),v.normalMapTangentSpace&&o.enable(6),v.clearcoat&&o.enable(7),v.iridescence&&o.enable(8),v.alphaTest&&o.enable(9),v.vertexColors&&o.enable(10),v.vertexAlphas&&o.enable(11),v.vertexUv1s&&o.enable(12),v.vertexUv2s&&o.enable(13),v.vertexUv3s&&o.enable(14),v.vertexTangents&&o.enable(15),v.anisotropy&&o.enable(16),v.alphaHash&&o.enable(17),v.batching&&o.enable(18),v.dispersion&&o.enable(19),v.retroreflection&&o.enable(24),v.diffuseRoughness&&o.enable(25),v.batchingColor&&o.enable(20),v.gradientMap&&o.enable(21),v.packedNormalMap&&o.enable(22),v.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),v.numLightProbeGrids>0&&o.enable(22),v.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function M(g){let v=u[g.type],F;if(v){let b=Js[v];F=es.clone(b.uniforms)}else F=g.uniforms;return F}function T(g,v){let F=h.get(v);return F!==void 0?++F.usedTimes:(F=new H_(i,v,g,s),l.push(F),h.set(v,F)),F}function _(g){if(--g.usedTimes===0){let v=l.indexOf(g);l[v]=l[l.length-1],l.pop(),h.delete(g.cacheKey),g.destroy()}}function C(g){a.remove(g)}function R(){a.dispose()}return{getParameters:x,getProgramCacheKey:y,getUniforms:M,acquireProgram:T,releaseProgram:_,releaseShaderCache:C,programs:l,dispose:R}}function Y_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Z_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Zf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Kf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,x,y,f,m){let M=i[t];return M===void 0?(M={id:u.id,object:u,geometry:d,material:x,materialVariant:o(u),groupOrder:y,renderOrder:u.renderOrder,z:f,group:m},i[t]=M):(M.id=u.id,M.object=u,M.geometry=d,M.material=x,M.materialVariant=o(u),M.groupOrder=y,M.renderOrder=u.renderOrder,M.z=f,M.group=m),t++,M}function c(u,d,x,y,f,m,M){M.reversedDepth===!0&&(f=-f);let T=a(u,d,x,y,f,m);x.transmission>0?n.push(T):x.transparent===!0?s.push(T):e.push(T)}function l(u,d,x,y,f,m){let M=a(u,d,x,y,f,m);x.transmission>0?n.unshift(M):x.transparent===!0?s.unshift(M):e.unshift(M)}function h(u,d){e.length>1&&e.sort(u||Z_),n.length>1&&n.sort(d||Zf),s.length>1&&s.sort(d||Zf)}function p(){for(let u=t,d=i.length;u<d;u++){let x=i[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:p,sort:h}}function K_(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Kf,i.set(n,[o])):s>=r.length?(o=new Kf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function J_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new P,color:new Pt};break;case"SpotLight":e={position:new P,direction:new P,color:new Pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Pt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Pt,groundColor:new Pt};break;case"RectAreaLight":e={color:new Pt,position:new P,halfWidth:new P,halfHeight:new P};break}return i[t.id]=e,e}}}function $_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var j_=0;function Q_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function tv(i){let t=new J_,e=$_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new P);let s=new P,r=new ln,o=new ln;function a(l){let h=0,p=0,u=0;for(let G=0;G<9;G++)n.probe[G].set(0,0,0);let d=0,x=0,y=0,f=0,m=0,M=0,T=0,_=0,C=0,R=0,g=0,v=0,F=0,b=0;l.sort(Q_);for(let G=0,H=l.length;G<H;G++){let L=l[G],q=L.color,tt=L.intensity,J=L.distance,mt=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Or?mt=L.shadow.map.texture:mt=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=q.r*tt,p+=q.g*tt,u+=q.b*tt;else if(L.isLightProbe){for(let j=0;j<9;j++)n.probe[j].addScaledVector(L.sh.coefficients[j],tt);b++}else if(L.isSunLight){let j=t.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let nt=L.shadow,ct=e.get(L);ct.shadowIntensity=nt.intensity,ct.shadowBias=nt.bias,ct.shadowNormalBias=nt.normalBias,ct.shadowRadius=nt.radius,ct.shadowMapSize.copy(nt.mapSize).multiply(nt.getFrameExtents()),n.sunShadow[x]=ct,n.sunShadowMap[x]=mt;let te=nt.getViewportCount();for(let be=0;be<te;be++)n.sunShadowMatrix[y+be]=nt.getMatrix(be),n.sunShadowCascade[y+be]=nt._cascadeData[be];y+=te,x++}n.sun[d]=j,d++}else if(L.isDirectionalLight){let j=t.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let nt=L.shadow,ct=e.get(L);ct.shadowIntensity=nt.intensity,ct.shadowBias=nt.bias,ct.shadowNormalBias=nt.normalBias,ct.shadowRadius=nt.radius,ct.shadowMapSize=nt.mapSize,n.directionalShadow[f]=ct,n.directionalShadowMap[f]=mt,n.directionalShadowMatrix[f]=L.shadow.matrix,C++}n.directional[f]=j,f++}else if(L.isSpotLight){let j=t.get(L);j.position.setFromMatrixPosition(L.matrixWorld),j.color.copy(q).multiplyScalar(tt),j.distance=J,j.coneCos=Math.cos(L.angle),j.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),j.decay=L.decay,n.spot[M]=j;let nt=L.shadow;if(L.map&&(n.spotLightMap[v]=L.map,v++,nt.updateMatrices(L),L.castShadow&&F++),n.spotLightMatrix[M]=nt.matrix,L.castShadow){let ct=e.get(L);ct.shadowIntensity=nt.intensity,ct.shadowBias=nt.bias,ct.shadowNormalBias=nt.normalBias,ct.shadowRadius=nt.radius,ct.shadowMapSize=nt.mapSize,n.spotShadow[M]=ct,n.spotShadowMap[M]=mt,g++}M++}else if(L.isRectAreaLight){let j=t.get(L);j.color.copy(q).multiplyScalar(tt),j.halfWidth.set(L.width*.5,0,0),j.halfHeight.set(0,L.height*.5,0),n.rectArea[T]=j,T++}else if(L.isPointLight){let j=t.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),j.distance=L.distance,j.decay=L.decay,L.castShadow){let nt=L.shadow,ct=e.get(L);ct.shadowIntensity=nt.intensity,ct.shadowBias=nt.bias,ct.shadowNormalBias=nt.normalBias,ct.shadowRadius=nt.radius,ct.shadowMapSize=nt.mapSize,ct.shadowCameraNear=nt.camera.near,ct.shadowCameraFar=nt.camera.far,n.pointShadow[m]=ct,n.pointShadowMap[m]=mt,n.pointShadowMatrix[m]=L.shadow.matrix,R++}n.point[m]=j,m++}else if(L.isHemisphereLight){let j=t.get(L);j.skyColor.copy(L.color).multiplyScalar(tt),j.groundColor.copy(L.groundColor).multiplyScalar(tt),n.hemi[_]=j,_++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=le.LTC_FLOAT_1,n.rectAreaLTC2=le.LTC_FLOAT_2):(n.rectAreaLTC1=le.LTC_HALF_1,n.rectAreaLTC2=le.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=p,n.ambient[2]=u;let B=n.hash;(B.sunLength!==d||B.directionalLength!==f||B.pointLength!==m||B.spotLength!==M||B.rectAreaLength!==T||B.hemiLength!==_||B.numSunShadows!==x||B.numDirectionalShadows!==C||B.numPointShadows!==R||B.numSpotShadows!==g||B.numSpotMaps!==v||B.numLightProbes!==b)&&(n.sun.length=d,n.directional.length=f,n.spot.length=M,n.rectArea.length=T,n.point.length=m,n.hemi.length=_,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=R,n.pointShadowMap.length=R,n.pointShadowMatrix.length=R,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+v-F,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=F,n.numLightProbes=b,B.sunLength=d,B.directionalLength=f,B.pointLength=m,B.spotLength=M,B.rectAreaLength=T,B.hemiLength=_,B.numSunShadows=x,B.numDirectionalShadows=C,B.numPointShadows=R,B.numSpotShadows=g,B.numSpotMaps=v,B.numLightProbes=b,n.version=j_++)}function c(l,h){let p=0,u=0,d=0,x=0,y=0,f=0,m=h.matrixWorldInverse;for(let M=0,T=l.length;M<T;M++){let _=l[M];if(_.isSunLight){let C=n.sun[p];C.direction.setFromMatrixPosition(_.matrixWorld),C.direction.transformDirection(m),p++}else if(_.isDirectionalLight){let C=n.directional[u];C.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(m),u++}else if(_.isSpotLight){let C=n.spot[x];C.position.setFromMatrixPosition(_.matrixWorld),C.position.applyMatrix4(m),C.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(m),x++}else if(_.isRectAreaLight){let C=n.rectArea[y];C.position.setFromMatrixPosition(_.matrixWorld),C.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),C.halfWidth.set(_.width*.5,0,0),C.halfHeight.set(0,_.height*.5,0),C.halfWidth.applyMatrix4(o),C.halfHeight.applyMatrix4(o),y++}else if(_.isPointLight){let C=n.point[d];C.position.setFromMatrixPosition(_.matrixWorld),C.position.applyMatrix4(m),d++}else if(_.isHemisphereLight){let C=n.hemi[f];C.direction.setFromMatrixPosition(_.matrixWorld),C.direction.transformDirection(m),f++}}}return{setup:a,setupView:c,state:n}}function Jf(i){let t=new tv(i),e=[],n=[],s=[];function r(p){h.camera=p,e.length=0,n.length=0,s.length=0}function o(p){p.isLightProbeGrid?s.push(p):e.push(p)}function a(p){n.push(p)}function c(){t.setup(e),s.sort((p,u)=>p.priority-u.priority||p.id-u.id)}function l(p){t.setupView(e,p)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function ev(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Jf(i),t.set(s,[a])):r>=o.length?(a=new Jf(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var nv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,iv=`uniform sampler2D shadow_pass;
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
}`,sv=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],rv=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],$f=new ln,ol=new P,Yu=new P;function ov(i,t,e){let n=new Ar,s=new Qt,r=new Qt,o=new hi,a=new uc,c=new dc,l={},h=e.maxTextureSize,p={[Ur]:Bi,[Bi]:Ur,[Ni]:Ni},u=new oi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qt},radius:{value:4}},vertexShader:nv,fragmentShader:iv}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let x=new Yn;x.setAttribute("position",new rs(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Be(x,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$r;let m=this.type;this.render=function(R,g,v){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||R.length===0)return;this.type===Jd&&(He("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=$r);let F=i.getRenderTarget(),b=i.getActiveCubeFace(),B=i.getActiveMipmapLevel(),G=i.state;G.setBlending(Ui),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let H=m!==this.type;H&&g.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(q=>q.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,q=R.length;L<q;L++){let tt=R[L],J=tt.shadow;if(J===void 0){He("WebGLShadowMap:",tt,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);let mt=J.getFrameExtents();s.multiply(mt),r.copy(J.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/mt.x),s.x=r.x*mt.x,J.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/mt.y),s.y=r.y*mt.y,J.mapSize.y=r.y));let j=i.state.buffers.depth.getReversed();if(J.camera._reversedDepth=j,J.map===null||H===!0){if(J.map!==null&&(J.map.depthTexture!==null&&(J.map.depthTexture.dispose(),J.map.depthTexture=null),J.map.dispose()),this.type===Zo){if(tt.isPointLight){He("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}J.map=new ui(s.x,s.y,{format:Or,type:mi,minFilter:Qi,magFilter:Qi,generateMipmaps:!1}),J.map.texture.name=tt.name+".shadowMap",J.map.depthTexture=new Os(s.x,s.y,As),J.map.depthTexture.name=tt.name+".shadowMapDepth",J.map.depthTexture.format=ur,J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=_i,J.map.depthTexture.magFilter=_i}else tt.isPointLight?(J.map=new ll(s.x),J.map.depthTexture=new Ia(s.x,Bs)):(J.map=new ui(s.x,s.y),J.map.depthTexture=new Os(s.x,s.y,Bs)),J.map.depthTexture.name=tt.name+".shadowMap",J.map.depthTexture.format=ur,this.type===$r?(J.map.depthTexture.compareFunction=j?Cu:Au,J.map.depthTexture.minFilter=Qi,J.map.depthTexture.magFilter=Qi):(J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=_i,J.map.depthTexture.magFilter=_i);J.camera.updateProjectionMatrix()}J.map.isWebGLCubeRenderTarget!==!0&&(J.map.width!==s.x||J.map.height!==s.y)&&J.map.setSize(s.x,s.y);let nt=J.map.isWebGLCubeRenderTarget?6:J.getViewportCount();tt.isPointLight!==!0&&J.updateMatrices(tt,v);let ct=(J.camera.layers.mask&4294967294)!==0?J.camera.layers:v.layers;for(let te=0;te<nt;te++){let be=J.getCamera(te);if(tt.isPointLight){let it=J.camera,ut=J.matrix,jt=tt.distance||it.far;jt!==it.far&&(it.far=jt,it.updateProjectionMatrix()),ol.setFromMatrixPosition(tt.matrixWorld),it.position.copy(ol),Yu.copy(it.position),Yu.add(sv[te]),it.up.copy(rv[te]),it.lookAt(Yu),it.updateMatrixWorld(),ut.makeTranslation(-ol.x,-ol.y,-ol.z),$f.multiplyMatrices(it.projectionMatrix,it.matrixWorldInverse),J._frustum.setFromProjectionMatrix($f,it.coordinateSystem,it.reversedDepth)}if(J.map.isWebGLCubeRenderTarget)i.setRenderTarget(J.map,te),i.clear();else{te===0&&(i.setRenderTarget(J.map),i.clear());let it=J.getViewport(te);o.set(r.x*it.x,r.y*it.y,r.x*it.z,r.y*it.w),G.viewport(o)}n=J.getFrustum(te),_(g,v,be,tt,ct,this.type)}J.isPointLightShadow!==!0&&this.type===Zo&&M(J,v),J.needsUpdate=!1}m=this.type,f.needsUpdate=!1,i.setRenderTarget(F,b,B)};function M(R,g){let v=t.update(y);u.defines.VSM_SAMPLES!==R.blurSamples&&(u.defines.VSM_SAMPLES=R.blurSamples,d.defines.VSM_SAMPLES=R.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),R.mapPass===null?R.mapPass=new ui(s.x,s.y,{format:Or,type:mi}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),u.uniforms.shadow_pass.value=R.map.depthTexture,u.uniforms.resolution.value.set(R.map.width,R.map.height),u.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(g,null,v,u,y,null),d.uniforms.shadow_pass.value=R.mapPass.texture,d.uniforms.resolution.value.set(R.map.width,R.map.height),d.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(g,null,v,d,y,null)}function T(R,g,v,F){let b=null,B=v.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(B!==void 0)b=B;else if(b=v.isPointLight===!0?c:a,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let G=b.uuid,H=g.uuid,L=l[G];L===void 0&&(L={},l[G]=L);let q=L[H];q===void 0&&(q=b.clone(),L[H]=q,g.addEventListener("dispose",C)),b=q}if(b.visible=g.visible,b.wireframe=g.wireframe,F===Zo?b.side=g.shadowSide!==null?g.shadowSide:g.side:b.side=g.shadowSide!==null?g.shadowSide:p[g.side],b.alphaMap=g.alphaMap,b.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,b.map=g.map,b.clipShadows=g.clipShadows,b.clippingPlanes=g.clippingPlanes,b.clipIntersection=g.clipIntersection,b.displacementMap=g.displacementMap,b.displacementScale=g.displacementScale,b.displacementBias=g.displacementBias,b.wireframeLinewidth=g.wireframeLinewidth,b.linewidth=g.linewidth,v.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let G=i.properties.get(b);G.light=v}return b}function _(R,g,v,F,b,B){if(R.visible===!1)return;if(R.layers.test(b)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&B===Zo)&&(!R.frustumCulled||R.intersectsFrustum(n))){R.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,R.matrixWorld);let L=t.update(R),q=R.material;if(Array.isArray(q)){let tt=L.groups;for(let J=0,mt=tt.length;J<mt;J++){let j=tt[J],nt=q[j.materialIndex];if(nt&&nt.visible){let ct=T(R,nt,F,B);R.onBeforeShadow(i,R,g,v,L,ct,j),i.renderBufferDirect(v,null,L,ct,R,j),R.onAfterShadow(i,R,g,v,L,ct,j)}}}else if(q.visible){let tt=T(R,q,F,B);R.onBeforeShadow(i,R,g,v,L,tt,null),i.renderBufferDirect(v,null,L,tt,R,null),R.onAfterShadow(i,R,g,v,L,tt,null)}}let H=R.children;for(let L=0,q=H.length;L<q;L++)_(H[L],g,v,F,b,B)}function C(R){R.target.removeEventListener("dispose",C);for(let v in l){let F=l[v],b=R.target.uuid;b in F&&(F[b].dispose(),delete F[b])}}}function av(i,t){function e(){let O=!1,st=new hi,Q=null,Xt=new hi(0,0,0,0);return{setMask:function(wt){Q!==wt&&!O&&(i.colorMask(wt,wt,wt,wt),Q=wt)},setLocked:function(wt){O=wt},setClear:function(wt,Ut,Se,De,gt){gt===!0&&(wt*=De,Ut*=De,Se*=De),st.set(wt,Ut,Se,De),Xt.equals(st)===!1&&(i.clearColor(wt,Ut,Se,De),Xt.copy(st))},reset:function(){O=!1,Q=null,Xt.set(-1,0,0,0)}}}function n(){let O=!1,st=!1,Q=null,Xt=null,wt=null;return{setReversed:function(Ut){if(st!==Ut){let Se=t.get("EXT_clip_control");Ut?Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.ZERO_TO_ONE_EXT):Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.NEGATIVE_ONE_TO_ONE_EXT),st=Ut;let De=wt;wt=null,this.setClear(De)}},getReversed:function(){return st},setTest:function(Ut){Ut?Lt(i.DEPTH_TEST):Pe(i.DEPTH_TEST)},setMask:function(Ut){Q!==Ut&&!O&&(i.depthMask(Ut),Q=Ut)},setFunc:function(Ut){if(st&&(Ut=Tf[Ut]),Xt!==Ut){switch(Ut){case Zl:i.depthFunc(i.NEVER);break;case Kl:i.depthFunc(i.ALWAYS);break;case Jl:i.depthFunc(i.LESS);break;case Io:i.depthFunc(i.LEQUAL);break;case $l:i.depthFunc(i.EQUAL);break;case jl:i.depthFunc(i.GEQUAL);break;case Ql:i.depthFunc(i.GREATER);break;case tc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Xt=Ut}},setLocked:function(Ut){O=Ut},setClear:function(Ut){wt!==Ut&&(wt=Ut,st&&(Ut=1-Ut),i.clearDepth(Ut))},reset:function(){O=!1,Q=null,Xt=null,wt=null,st=!1}}}function s(){let O=!1,st=null,Q=null,Xt=null,wt=null,Ut=null,Se=null,De=null,gt=null;return{setTest:function(Me){O||(Me?Lt(i.STENCIL_TEST):Pe(i.STENCIL_TEST))},setMask:function(Me){st!==Me&&!O&&(i.stencilMask(Me),st=Me)},setFunc:function(Me,Ge,Kt){(Q!==Me||Xt!==Ge||wt!==Kt)&&(i.stencilFunc(Me,Ge,Kt),Q=Me,Xt=Ge,wt=Kt)},setOp:function(Me,Ge,Kt){(Ut!==Me||Se!==Ge||De!==Kt)&&(i.stencilOp(Me,Ge,Kt),Ut=Me,Se=Ge,De=Kt)},setLocked:function(Me){O=Me},setClear:function(Me){gt!==Me&&(i.clearStencil(Me),gt=Me)},reset:function(){O=!1,st=null,Q=null,Xt=null,wt=null,Ut=null,Se=null,De=null,gt=null}}}let r=new e,o=new n,a=new s,c={},l=new WeakMap,h={},p={},u={},d=new WeakMap,x=[],y=null,f=!1,m=null,M=null,T=null,_=null,C=null,R=null,g=null,v=new Pt(0,0,0),F=0,b=!1,B=null,G=null,H=null,L=null,q=null,tt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,mt=0,j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(mt=parseFloat(/^WebGL (\d)/.exec(j)[1]),J=mt>=1):j.indexOf("OpenGL ES")!==-1&&(mt=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),J=mt>=2);let nt=null,ct={},te=i.getParameter(i.SCISSOR_BOX),be=i.getParameter(i.VIEWPORT),it=new hi().fromArray(te),ut=new hi().fromArray(be);function jt(O,st,Q,Xt){let wt=new Uint8Array(4),Ut=i.createTexture();i.bindTexture(O,Ut),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Se=0;Se<Q;Se++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(st,0,i.RGBA,1,1,Xt,0,i.RGBA,i.UNSIGNED_BYTE,wt):i.texImage2D(st+Se,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,wt);return Ut}let fe={};fe[i.TEXTURE_2D]=jt(i.TEXTURE_2D,i.TEXTURE_2D,1),fe[i.TEXTURE_CUBE_MAP]=jt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),fe[i.TEXTURE_2D_ARRAY]=jt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),fe[i.TEXTURE_3D]=jt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Lt(i.DEPTH_TEST),o.setFunc(Io),Vn(!1),cn(pu),Lt(i.CULL_FACE),$n(Ui);function Lt(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function Pe(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function An(O,st){return u[O]!==st?(i.bindFramebuffer(O,st),u[O]=st,O===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=st),O===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=st),!0):!1}function we(O,st){let Q=x,Xt=!1;if(O){Q=d.get(st),Q===void 0&&(Q=[],d.set(st,Q));let wt=O.textures;if(Q.length!==wt.length||Q[0]!==i.COLOR_ATTACHMENT0){for(let Ut=0,Se=wt.length;Ut<Se;Ut++)Q[Ut]=i.COLOR_ATTACHMENT0+Ut;Q.length=wt.length,Xt=!0}}else Q[0]!==i.BACK&&(Q[0]=i.BACK,Xt=!0);Xt&&i.drawBuffers(Q)}function Je(O){return y!==O?(i.useProgram(O),y=O,!0):!1}let Nt={[Ts]:i.FUNC_ADD,[$d]:i.FUNC_SUBTRACT,[jd]:i.FUNC_REVERSE_SUBTRACT};Nt[Qd]=i.MIN,Nt[tf]=i.MAX;let tn={[jr]:i.ZERO,[ef]:i.ONE,[nf]:i.SRC_COLOR,[xu]:i.SRC_ALPHA,[af]:i.SRC_ALPHA_SATURATE,[Wa]:i.DST_COLOR,[Ha]:i.DST_ALPHA,[sf]:i.ONE_MINUS_SRC_COLOR,[_u]:i.ONE_MINUS_SRC_ALPHA,[of]:i.ONE_MINUS_DST_COLOR,[rf]:i.ONE_MINUS_DST_ALPHA,[lf]:i.CONSTANT_COLOR,[cf]:i.ONE_MINUS_CONSTANT_COLOR,[hf]:i.CONSTANT_ALPHA,[uf]:i.ONE_MINUS_CONSTANT_ALPHA};function $n(O,st,Q,Xt,wt,Ut,Se,De,gt,Me){if(O===Ui){f===!0&&(Pe(i.BLEND),f=!1);return}if(f===!1&&(Lt(i.BLEND),f=!0),O!==Ec){if(O!==m||Me!==b){if((M!==Ts||C!==Ts)&&(i.blendEquation(i.FUNC_ADD),M=Ts,C=Ts),Me)switch(O){case Ko:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fr:i.blendFunc(i.ONE,i.ONE);break;case mu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ke("WebGLState: Invalid blending: ",O);break}else switch(O){case Ko:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case mu:Ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gu:Ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ke("WebGLState: Invalid blending: ",O);break}T=null,_=null,R=null,g=null,v.set(0,0,0),F=0,m=O,b=Me}return}wt=wt||st,Ut=Ut||Q,Se=Se||Xt,(st!==M||wt!==C)&&(i.blendEquationSeparate(Nt[st],Nt[wt]),M=st,C=wt),(Q!==T||Xt!==_||Ut!==R||Se!==g)&&(i.blendFuncSeparate(tn[Q],tn[Xt],tn[Ut],tn[Se]),T=Q,_=Xt,R=Ut,g=Se),(De.equals(v)===!1||gt!==F)&&(i.blendColor(De.r,De.g,De.b,gt),v.copy(De),F=gt),m=O,b=!1}function gn(O,st){O.side===Ni?Pe(i.CULL_FACE):Lt(i.CULL_FACE);let Q=O.side===Bi;st&&(Q=!Q),Vn(Q),O.blending===Ko&&O.transparent===!1?$n(Ui):$n(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let Xt=O.stencilWrite;a.setTest(Xt),Xt&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Xn(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?Lt(i.SAMPLE_ALPHA_TO_COVERAGE):Pe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Vn(O){B!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),B=O)}function cn(O){O!==Zd?(Lt(i.CULL_FACE),O!==G&&(O===pu?i.cullFace(i.BACK):O===Kd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Pe(i.CULL_FACE),G=O}function ei(O){O!==H&&(J&&i.lineWidth(O),H=O)}function Xn(O,st,Q){O?(Lt(i.POLYGON_OFFSET_FILL),(L!==st||q!==Q)&&(L=st,q=Q,o.getReversed()&&(st=-st,Q=-Q),i.polygonOffset(st,Q))):Pe(i.POLYGON_OFFSET_FILL)}function Gn(O){O?Lt(i.SCISSOR_TEST):Pe(i.SCISSOR_TEST)}function pe(O){O===void 0&&(O=i.TEXTURE0+tt-1),nt!==O&&(i.activeTexture(O),nt=O)}function hn(O,st,Q){Q===void 0&&(nt===null?Q=i.TEXTURE0+tt-1:Q=nt);let Xt=ct[Q];Xt===void 0&&(Xt={type:void 0,texture:void 0},ct[Q]=Xt),(Xt.type!==O||Xt.texture!==st)&&(nt!==Q&&(i.activeTexture(Q),nt=Q),i.bindTexture(O,st||fe[O]),Xt.type=O,Xt.texture=st)}function I(){let O=ct[nt];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function bt(){try{i.compressedTexImage2D(...arguments)}catch(O){Ke("WebGLState:",O)}}function en(){try{i.compressedTexImage3D(...arguments)}catch(O){Ke("WebGLState:",O)}}function Bt(){try{i.texSubImage2D(...arguments)}catch(O){Ke("WebGLState:",O)}}function rt(){try{i.texSubImage3D(...arguments)}catch(O){Ke("WebGLState:",O)}}function Ee(){try{i.compressedTexSubImage2D(...arguments)}catch(O){Ke("WebGLState:",O)}}function ye(){try{i.compressedTexSubImage3D(...arguments)}catch(O){Ke("WebGLState:",O)}}function ve(){try{i.texStorage2D(...arguments)}catch(O){Ke("WebGLState:",O)}}function A(){try{i.texStorage3D(...arguments)}catch(O){Ke("WebGLState:",O)}}function S(){try{i.texImage2D(...arguments)}catch(O){Ke("WebGLState:",O)}}function Y(){try{i.texImage3D(...arguments)}catch(O){Ke("WebGLState:",O)}}function _t(O){return p[O]!==void 0?p[O]:i.getParameter(O)}function ft(O,st){p[O]!==st&&(i.pixelStorei(O,st),p[O]=st)}function Ct(O){it.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),it.copy(O))}function vt(O){ut.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),ut.copy(O))}function at(O,st){let Q=l.get(st);Q===void 0&&(Q=new WeakMap,l.set(st,Q));let Xt=Q.get(O);Xt===void 0&&(Xt=i.getUniformBlockIndex(st,O.name),i.uniformBlockBinding(st,Xt,Xt),Q.set(O,Xt))}function lt(O,st,Q){let wt=l.get(st).get(O);c[wt]!==Q&&(i.bindBufferBase(i.UNIFORM_BUFFER,wt,Q),c[wt]=Q)}function yt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},p={},nt=null,ct={},u={},c={},d=new WeakMap,x=[],y=null,f=!1,m=null,M=null,T=null,_=null,C=null,R=null,g=null,v=new Pt(0,0,0),F=0,b=!1,B=null,G=null,H=null,L=null,q=null,it.set(0,0,i.canvas.width,i.canvas.height),ut.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Lt,disable:Pe,bindFramebuffer:An,drawBuffers:we,useProgram:Je,setBlending:$n,setMaterial:gn,setFlipSided:Vn,setCullFace:cn,setLineWidth:ei,setPolygonOffset:Xn,setScissorTest:Gn,activeTexture:pe,bindTexture:hn,unbindTexture:I,compressedTexImage2D:bt,compressedTexImage3D:en,texImage2D:S,texImage3D:Y,pixelStorei:ft,getParameter:_t,updateUBOMapping:at,uniformBlockBinding:lt,texStorage2D:ve,texStorage3D:A,texSubImage2D:Bt,texSubImage3D:rt,compressedTexSubImage2D:Ee,compressedTexSubImage3D:ye,scissor:Ct,viewport:vt,reset:yt}}function lv(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Qt,h=new WeakMap,p=new Set,u,d=new WeakMap,x=new Set,y=new FinalizationRegistry(A=>x.delete(A)),f=!1;try{f=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,S){return f?new OffscreenCanvas(A,S):Ma("canvas")}function M(A,S,Y){let _t=1,ft=ve(A);if((ft.width>Y||ft.height>Y)&&(_t=Y/Math.max(ft.width,ft.height)),_t<1)if(typeof HTMLImageElement!="undefined"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&A instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&A instanceof ImageBitmap||typeof VideoFrame!="undefined"&&A instanceof VideoFrame){let Ct=Math.floor(_t*ft.width),vt=Math.floor(_t*ft.height);u===void 0&&(u=m(Ct,vt));let at=S?m(Ct,vt):u;return at.width=Ct,at.height=vt,at.getContext("2d").drawImage(A,0,0,Ct,vt),He("WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+Ct+"x"+vt+")."),at}else return"data"in A&&He("WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),A;return A}function T(A){return A.generateMipmaps}function _(A){i.generateMipmap(A)}function C(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function R(A,S,Y,_t,ft,Ct=!1){if(A!==null){if(i[A]!==void 0)return i[A];He("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let vt;_t&&(vt=t.get("EXT_texture_norm16"),vt||He("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let at=S;if(S===i.RED&&(Y===i.FLOAT&&(at=i.R32F),Y===i.HALF_FLOAT&&(at=i.R16F),Y===i.UNSIGNED_BYTE&&(at=i.R8),Y===i.UNSIGNED_SHORT&&vt&&(at=vt.R16_EXT),Y===i.SHORT&&vt&&(at=vt.R16_SNORM_EXT)),S===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(at=i.R8UI),Y===i.UNSIGNED_SHORT&&(at=i.R16UI),Y===i.UNSIGNED_INT&&(at=i.R32UI),Y===i.BYTE&&(at=i.R8I),Y===i.SHORT&&(at=i.R16I),Y===i.INT&&(at=i.R32I)),S===i.RG&&(Y===i.FLOAT&&(at=i.RG32F),Y===i.HALF_FLOAT&&(at=i.RG16F),Y===i.UNSIGNED_BYTE&&(at=i.RG8),Y===i.UNSIGNED_SHORT&&vt&&(at=vt.RG16_EXT),Y===i.SHORT&&vt&&(at=vt.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(at=i.RG8UI),Y===i.UNSIGNED_SHORT&&(at=i.RG16UI),Y===i.UNSIGNED_INT&&(at=i.RG32UI),Y===i.BYTE&&(at=i.RG8I),Y===i.SHORT&&(at=i.RG16I),Y===i.INT&&(at=i.RG32I)),S===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(at=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(at=i.RGB16UI),Y===i.UNSIGNED_INT&&(at=i.RGB32UI),Y===i.BYTE&&(at=i.RGB8I),Y===i.SHORT&&(at=i.RGB16I),Y===i.INT&&(at=i.RGB32I)),S===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(at=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(at=i.RGBA16UI),Y===i.UNSIGNED_INT&&(at=i.RGBA32UI),Y===i.BYTE&&(at=i.RGBA8I),Y===i.SHORT&&(at=i.RGBA16I),Y===i.INT&&(at=i.RGBA32I)),S===i.RGB&&(Y===i.UNSIGNED_SHORT&&vt&&(at=vt.RGB16_EXT),Y===i.SHORT&&vt&&(at=vt.RGB16_SNORM_EXT),Y===i.UNSIGNED_INT_5_9_9_9_REV&&(at=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(at=i.R11F_G11F_B10F)),S===i.RGBA){let lt=Ct?ya:Pn.getTransfer(ft);Y===i.FLOAT&&(at=i.RGBA32F),Y===i.HALF_FLOAT&&(at=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(at=lt===Wn?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT&&vt&&(at=vt.RGBA16_EXT),Y===i.SHORT&&vt&&(at=vt.RGBA16_SNORM_EXT),Y===i.UNSIGNED_SHORT_4_4_4_4&&(at=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(at=i.RGB5_A1)}return(at===i.R16F||at===i.R32F||at===i.RG16F||at===i.RG32F||at===i.RGBA16F||at===i.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function g(A,S){let Y;return A?S===null||S===Bs||S===gr?Y=i.DEPTH24_STENCIL8:S===As?Y=i.DEPTH32F_STENCIL8:S===$o&&(Y=i.DEPTH24_STENCIL8,He("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Bs||S===gr?Y=i.DEPTH_COMPONENT24:S===As?Y=i.DEPTH_COMPONENT32F:S===$o&&(Y=i.DEPTH_COMPONENT16),Y}function v(A,S){return T(A)===!0||A.isFramebufferTexture&&A.minFilter!==_i&&A.minFilter!==Qi?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function F(A){let S=new WeakRef(A);n.get(A).__ref=S,x.add(S),y.register(A,S,S)}function b(A){let S=n.get(A).__ref;S!==void 0&&(x.delete(S),y.unregister(S))}function B(A){H(A.target)}function G(A){L(A.target)}function H(A){A.removeEventListener("dispose",B),b(A),tt(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&p.delete(A)}function L(A){A.removeEventListener("dispose",G),b(A),mt(A)}function q(){for(let A of x){let S=A.deref();S!==void 0&&(S.isRenderTarget===!0?L(S):H(S))}x.clear(),p.clear()}function tt(A){let S=n.get(A);if(S.__webglInit===void 0)return;let Y=A.source,_t=d.get(Y);if(_t){let ft=_t[S.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&J(A),Object.keys(_t).length===0&&d.delete(Y)}n.remove(A)}function J(A){let S=n.get(A);i.deleteTexture(S.__webglTexture);let Y=A.source,_t=d.get(Y);delete _t[S.__cacheKey],o.memory.textures--}function mt(A){let S=n.get(A);S.__depthDisposeCallback&&S.__depthDisposeCallback();let Y=A.depthTexture;if(Y&&Y.renderTarget===A&&H(Y),A.isWebGLCubeRenderTarget)for(let ft=0;ft<6;ft++){if(Array.isArray(S.__webglFramebuffer[ft]))for(let Ct=0;Ct<S.__webglFramebuffer[ft].length;Ct++)i.deleteFramebuffer(S.__webglFramebuffer[ft][Ct]);else i.deleteFramebuffer(S.__webglFramebuffer[ft]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[ft])}else{if(Array.isArray(S.__webglFramebuffer))for(let ft=0;ft<S.__webglFramebuffer.length;ft++)i.deleteFramebuffer(S.__webglFramebuffer[ft]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ft=0;ft<S.__webglColorRenderbuffer.length;ft++)S.__webglColorRenderbuffer[ft]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[ft]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let _t=A.textures;for(let ft=0,Ct=_t.length;ft<Ct;ft++){let vt=n.get(_t[ft]);vt.__webglTexture&&(i.deleteTexture(vt.__webglTexture),o.memory.textures--),n.remove(_t[ft])}n.remove(A)}let j=0;function nt(){j=0}function ct(){return j}function te(A){j=A}function be(){let A=j;return A>=s.maxTextures&&He("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),j+=1,A}function it(A){let S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.mipmapsAutoUpdate),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function ut(A,S){let Y=n.get(A);if(A.isVideoTexture&&Ee(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&Y.__version!==A.version){let _t=A.image;if(_t===null)He("WebGLRenderer: Texture marked for update but no image data found.");else if(_t.complete===!1)He("WebGLRenderer: Texture marked for update but image is incomplete");else{gn(Y,A,S);return}}else A.isExternalTexture&&(Y.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+S)}function jt(A,S){let Y=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&Y.__version!==A.version){gn(Y,A,S);return}else A.isExternalTexture&&(Y.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+S)}function fe(A,S){let Y=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&Y.__version!==A.version){gn(Y,A,S);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+S)}function Lt(A,S){let Y=n.get(A);if(A.version>0&&Y.__version!==A.version){Vn(Y,A,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+S)}let Pe={[ws]:i.REPEAT,[qs]:i.CLAMP_TO_EDGE,[ec]:i.MIRRORED_REPEAT},An={[_i]:i.NEAREST,[pf]:i.NEAREST_MIPMAP_NEAREST,[$a]:i.NEAREST_MIPMAP_LINEAR,[Qi]:i.LINEAR,[Cc]:i.LINEAR_MIPMAP_NEAREST,[mr]:i.LINEAR_MIPMAP_LINEAR},we={[_f]:i.NEVER,[Ru]:i.ALWAYS,[vf]:i.LESS,[Au]:i.LEQUAL,[yf]:i.EQUAL,[Cu]:i.GEQUAL,[Mf]:i.GREATER,[Sf]:i.NOTEQUAL};function Je(A,S){if(S.type===As&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Qi||S.magFilter===Cc||S.magFilter===$a||S.magFilter===mr||S.minFilter===Qi||S.minFilter===Cc||S.minFilter===$a||S.minFilter===mr)&&He("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,Pe[S.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,Pe[S.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,Pe[S.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,An[S.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,An[S.minFilter]),S.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,we[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===_i||S.minFilter!==$a&&S.minFilter!==mr||S.type===As&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Nt(A,S){let Y=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",B),F(S));let _t=S.source,ft=d.get(_t);ft===void 0&&(ft={},d.set(_t,ft));let Ct=it(S);if(Ct!==A.__cacheKey){ft[Ct]===void 0&&(ft[Ct]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),ft[Ct].usedTimes++;let vt=ft[A.__cacheKey];vt!==void 0&&(ft[A.__cacheKey].usedTimes--,vt.usedTimes===0&&J(S)),A.__cacheKey=Ct,A.__webglTexture=ft[Ct].texture}return Y}function tn(A,S,Y){return Math.floor(Math.floor(A/Y)/S)}function $n(A,S,Y,_t){let Ct=A.updateRanges;if(Ct.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,Y,_t,S.data);else{Ct.sort((O,st)=>O.start-st.start);let vt=0;for(let O=1;O<Ct.length;O++){let st=Ct[vt],Q=Ct[O],Xt=st.start+st.count,wt=tn(Q.start,S.width,4),Ut=tn(st.start,S.width,4);Q.start<=Xt+1&&wt===Ut&&tn(Q.start+Q.count-1,S.width,4)===wt?st.count=Math.max(st.count,Q.start+Q.count-st.start):(++vt,Ct[vt]=Q)}Ct.length=vt+1;let at=e.getParameter(i.UNPACK_ROW_LENGTH),lt=e.getParameter(i.UNPACK_SKIP_PIXELS),yt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let O=0,st=Ct.length;O<st;O++){let Q=Ct[O],Xt=Math.floor(Q.start/4),wt=Math.ceil(Q.count/4),Ut=Xt%S.width,Se=Math.floor(Xt/S.width),De=wt,gt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Ut),e.pixelStorei(i.UNPACK_SKIP_ROWS,Se),e.texSubImage2D(i.TEXTURE_2D,0,Ut,Se,De,gt,Y,_t,S.data)}A.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,at),e.pixelStorei(i.UNPACK_SKIP_PIXELS,lt),e.pixelStorei(i.UNPACK_SKIP_ROWS,yt)}}function gn(A,S,Y){let _t=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(_t=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(_t=i.TEXTURE_3D);let ft=Nt(A,S),Ct=S.source;e.bindTexture(_t,A.__webglTexture,i.TEXTURE0+Y);let vt=n.get(Ct);if(Ct.version!==vt.__version||ft===!0){if(e.activeTexture(i.TEXTURE0+Y),(typeof ImageBitmap!="undefined"&&S.image instanceof ImageBitmap)===!1){let gt=Pn.getPrimaries(Pn.workingColorSpace),Me=S.colorSpace===xr?null:Pn.getPrimaries(S.colorSpace),Ge=S.colorSpace===xr||gt===Me?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let lt=M(S.image,!1,s.maxTextureSize);lt=ye(S,lt);let yt=r.convert(S.format,S.colorSpace),O=r.convert(S.type),st=R(S.internalFormat,yt,O,S.normalized,S.colorSpace,S.isVideoTexture);Je(_t,S);let Q,Xt=S.mipmaps,wt=S.isVideoTexture!==!0,Ut=vt.__version===void 0||ft===!0,Se=Ct.dataReady,De=v(S,lt);if(S.isDepthTexture)st=g(S.format===zs,S.type),Ut&&(wt?e.texStorage2D(i.TEXTURE_2D,1,st,lt.width,lt.height):e.texImage2D(i.TEXTURE_2D,0,st,lt.width,lt.height,0,yt,O,null));else if(S.isDataTexture)if(Xt.length>0){wt&&Ut&&e.texStorage2D(i.TEXTURE_2D,De,st,Xt[0].width,Xt[0].height);for(let gt=0,Me=Xt.length;gt<Me;gt++)Q=Xt[gt],wt?Se&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,Q.width,Q.height,yt,O,Q.data):e.texImage2D(i.TEXTURE_2D,gt,st,Q.width,Q.height,0,yt,O,Q.data);S.generateMipmaps=!1}else wt?(Ut&&e.texStorage2D(i.TEXTURE_2D,De,st,lt.width,lt.height),Se&&$n(S,lt,yt,O)):e.texImage2D(i.TEXTURE_2D,0,st,lt.width,lt.height,0,yt,O,lt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){wt&&Ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,De,st,Xt[0].width,Xt[0].height,lt.depth);for(let gt=0,Me=Xt.length;gt<Me;gt++)if(Q=Xt[gt],S.format!==ms)if(yt!==null)if(wt){if(Se)if(S.layerUpdates.size>0){let Ge=ku(Q.width,Q.height,S.format,S.type);for(let Kt of S.layerUpdates){let wn=Q.data.subarray(Kt*Ge/Q.data.BYTES_PER_ELEMENT,(Kt+1)*Ge/Q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,Kt,Q.width,Q.height,1,yt,wn)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,0,Q.width,Q.height,lt.depth,yt,Q.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,gt,st,Q.width,Q.height,lt.depth,0,Q.data,0,0);else He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else wt?Se&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,0,Q.width,Q.height,lt.depth,yt,O,Q.data):e.texImage3D(i.TEXTURE_2D_ARRAY,gt,st,Q.width,Q.height,lt.depth,0,yt,O,Q.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{wt&&Ut&&e.texStorage2D(i.TEXTURE_2D,De,st,Xt[0].width,Xt[0].height);for(let gt=0,Me=Xt.length;gt<Me;gt++)Q=Xt[gt],S.format!==ms?yt!==null?wt?Se&&e.compressedTexSubImage2D(i.TEXTURE_2D,gt,0,0,Q.width,Q.height,yt,Q.data):e.compressedTexImage2D(i.TEXTURE_2D,gt,st,Q.width,Q.height,0,Q.data):He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):wt?Se&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,Q.width,Q.height,yt,O,Q.data):e.texImage2D(i.TEXTURE_2D,gt,st,Q.width,Q.height,0,yt,O,Q.data)}else if(S.isDataArrayTexture)if(wt){if(Ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,De,st,lt.width,lt.height,lt.depth),Se)if(S.layerUpdates.size>0){let gt=ku(lt.width,lt.height,S.format,S.type);for(let Me of S.layerUpdates){let Ge=lt.data.subarray(Me*gt/lt.data.BYTES_PER_ELEMENT,(Me+1)*gt/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Me,lt.width,lt.height,1,yt,O,Ge)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,yt,O,lt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,st,lt.width,lt.height,lt.depth,0,yt,O,lt.data);else if(S.isData3DTexture)wt?(Ut&&e.texStorage3D(i.TEXTURE_3D,De,st,lt.width,lt.height,lt.depth),Se&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,yt,O,lt.data)):e.texImage3D(i.TEXTURE_3D,0,st,lt.width,lt.height,lt.depth,0,yt,O,lt.data);else if(S.isFramebufferTexture){if(Ut)if(wt)e.texStorage2D(i.TEXTURE_2D,De,st,lt.width,lt.height);else{let gt=lt.width,Me=lt.height;for(let Ge=0;Ge<De;Ge++)e.texImage2D(i.TEXTURE_2D,Ge,st,gt,Me,0,yt,O,null),gt>>=1,Me>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){let gt=i.canvas;if(gt.hasAttribute("layoutsubtree")||gt.setAttribute("layoutsubtree","true"),lt.parentNode!==gt){gt.appendChild(lt),p.add(S),gt.onpaint=Me=>{let Ge=Me.changedElements;for(let Kt of p)Ge.includes(Kt.image)&&(Kt.needsUpdate=!0)},gt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,lt);else{let Ge=i.RGBA,Kt=i.RGBA,wn=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ge,Kt,wn,lt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Xt.length>0){if(wt&&Ut){let gt=ve(Xt[0]);e.texStorage2D(i.TEXTURE_2D,De,st,gt.width,gt.height)}for(let gt=0,Me=Xt.length;gt<Me;gt++)Q=Xt[gt],wt?Se&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,yt,O,Q):e.texImage2D(i.TEXTURE_2D,gt,st,yt,O,Q);S.generateMipmaps=!1}else if(wt){if(Ut){let gt=ve(lt);e.texStorage2D(i.TEXTURE_2D,De,st,gt.width,gt.height)}Se&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,yt,O,lt)}else e.texImage2D(i.TEXTURE_2D,0,st,yt,O,lt);T(S)&&S.mipmapsAutoUpdate===!0&&_(_t),vt.__version=Ct.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function Vn(A,S,Y){if(S.image.length!==6)return;let _t=Nt(A,S),ft=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+Y);let Ct=n.get(ft);if(ft.version!==Ct.__version||_t===!0){e.activeTexture(i.TEXTURE0+Y);let vt=Pn.getPrimaries(Pn.workingColorSpace),at=S.colorSpace===xr?null:Pn.getPrimaries(S.colorSpace),lt=S.colorSpace===xr||vt===at?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let yt=S.isCompressedTexture||S.image[0].isCompressedTexture,O=S.image[0]&&S.image[0].isDataTexture,st=[];for(let Kt=0;Kt<6;Kt++)!yt&&!O?st[Kt]=M(S.image[Kt],!0,s.maxCubemapSize):st[Kt]=O?S.image[Kt].image:S.image[Kt],st[Kt]=ye(S,st[Kt]);let Q=st[0],Xt=r.convert(S.format,S.colorSpace),wt=r.convert(S.type),Ut=R(S.internalFormat,Xt,wt,S.normalized,S.colorSpace),Se=S.isVideoTexture!==!0,De=Ct.__version===void 0||_t===!0,gt=ft.dataReady,Me=v(S,Q);Je(i.TEXTURE_CUBE_MAP,S);let Ge;if(S.isDepthTexture){if(Ut=g(S.format===zs,S.type),De)if(Se)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ut,Q.width,Q.height);else for(let Kt=0;Kt<6;Kt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Kt,0,Ut,Q.width,Q.height,0,Xt,wt,null)}else if(yt){Se&&De&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Me,Ut,Q.width,Q.height);for(let Kt=0;Kt<6;Kt++){Ge=st[Kt].mipmaps;for(let wn=0;wn<Ge.length;wn++){let Jn=Ge[wn];S.format!==ms?Xt!==null?Se?gt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Kt,wn,0,0,Jn.width,Jn.height,Xt,Jn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Kt,wn,Ut,Jn.width,Jn.height,0,Jn.data):He("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Se?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Kt,wn,0,0,Jn.width,Jn.height,Xt,wt,Jn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Kt,wn,Ut,Jn.width,Jn.height,0,Xt,wt,Jn.data)}}}else{if(Ge=S.mipmaps,Se&&De){Ge.length>0&&Me++;let Kt=ve(st[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Me,Ut,Kt.width,Kt.height)}for(let Kt=0;Kt<6;Kt++)if(O){Se?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Kt,0,0,0,st[Kt].width,st[Kt].height,Xt,wt,st[Kt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Kt,0,Ut,st[Kt].width,st[Kt].height,0,Xt,wt,st[Kt].data);for(let wn=0;wn<Ge.length;wn++){let yi=Ge[wn].image[Kt].image;Se?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Kt,wn+1,0,0,yi.width,yi.height,Xt,wt,yi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Kt,wn+1,Ut,yi.width,yi.height,0,Xt,wt,yi.data)}}else{Se?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Kt,0,0,0,Xt,wt,st[Kt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Kt,0,Ut,Xt,wt,st[Kt]);for(let wn=0;wn<Ge.length;wn++){let Jn=Ge[wn];Se?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Kt,wn+1,0,0,Xt,wt,Jn.image[Kt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Kt,wn+1,Ut,Xt,wt,Jn.image[Kt])}}}T(S)&&S.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),Ct.__version=ft.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function cn(A,S,Y,_t,ft,Ct){let vt=r.convert(Y.format,Y.colorSpace),at=r.convert(Y.type),lt=R(Y.internalFormat,vt,at,Y.normalized,Y.colorSpace),yt=n.get(S),O=n.get(Y);if(O.__renderTarget=S,!yt.__hasExternalTextures){let st=Math.max(1,S.width>>Ct),Q=Math.max(1,S.height>>Ct);ft===i.TEXTURE_3D||ft===i.TEXTURE_2D_ARRAY?e.texImage3D(ft,Ct,lt,st,Q,S.depth,0,vt,at,null):e.texImage2D(ft,Ct,lt,st,Q,0,vt,at,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),rt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_t,ft,O.__webglTexture,0,Bt(S)):(ft===i.TEXTURE_2D||ft>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,_t,ft,O.__webglTexture,Ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ei(A,S,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,A),S.depthBuffer){let _t=S.depthTexture,ft=_t&&_t.isDepthTexture?_t.type:null,Ct=g(S.stencilBuffer,ft),vt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;rt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Bt(S),Ct,S.width,S.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Bt(S),Ct,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Ct,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,A)}else{let _t=S.textures;for(let ft=0;ft<_t.length;ft++){let Ct=_t[ft],vt=r.convert(Ct.format,Ct.colorSpace),at=r.convert(Ct.type),lt=R(Ct.internalFormat,vt,at,Ct.normalized,Ct.colorSpace);rt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Bt(S),lt,S.width,S.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Bt(S),lt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,lt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Xn(A,S,Y){let _t=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ft=n.get(S.depthTexture);ft.__renderTarget=S;let Ct=_t?S.depthTexture.image[0]:S.depthTexture.image;(!ft.__webglTexture||Ct.width!==S.width||Ct.height!==S.height)&&(Ct.width=S.width,Ct.height=S.height,S.depthTexture.needsUpdate=!0),_t?Lt(S.depthTexture,0):ut(S.depthTexture,0);let vt=ft.__webglTexture,at=Bt(S),lt=_t?i.TEXTURE_CUBE_MAP_POSITIVE_X+Y:i.TEXTURE_2D,yt=S.depthTexture.format===zs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===ur)rt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,yt,lt,vt,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,yt,lt,vt,0);else if(S.depthTexture.format===zs)rt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,yt,lt,vt,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,yt,lt,vt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Gn(A){let S=n.get(A),Y=A.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==A.depthTexture){let _t=A.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),_t){let ft=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,_t.removeEventListener("dispose",ft)};_t.addEventListener("dispose",ft),S.__depthDisposeCallback=ft}S.__boundDepthTexture=_t}if(A.depthTexture&&!S.__autoAllocateDepthBuffer)if(Y)for(let _t=0;_t<6;_t++)Xn(S.__webglFramebuffer[_t],A,_t);else A.texture.mipmaps.length>0?Xn(S.__webglFramebuffer[0],A,0):Xn(S.__webglFramebuffer,A,0);else if(Y){S.__webglDepthbuffer=[];for(let _t=0;_t<6;_t++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[_t]),S.__webglDepthbuffer[_t]===void 0)S.__webglDepthbuffer[_t]=i.createRenderbuffer(),ei(S.__webglDepthbuffer[_t],A,!1);else{let ft=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=S.__webglDepthbuffer[_t];i.bindRenderbuffer(i.RENDERBUFFER,Ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,Ct)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),ei(S.__webglDepthbuffer,A,!1);else{let ft=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,Ct)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function pe(A,S,Y){let _t=n.get(A);S!==void 0&&cn(_t.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&Gn(A)}function hn(A){let S=A.texture,Y=n.get(A),_t=n.get(S);A.addEventListener("dispose",G),F(A);let ft=A.textures,Ct=A.isWebGLCubeRenderTarget===!0,vt=ft.length>1;if(vt||(_t.__webglTexture===void 0&&(_t.__webglTexture=i.createTexture()),_t.__version=S.version,o.memory.textures++),Ct){Y.__webglFramebuffer=[];for(let at=0;at<6;at++)if(S.mipmaps.length>0){Y.__webglFramebuffer[at]=[];for(let lt=0;lt<S.mipmaps.length;lt++)Y.__webglFramebuffer[at][lt]=i.createFramebuffer()}else Y.__webglFramebuffer[at]=i.createFramebuffer()}else{if(S.mipmaps.length>0){Y.__webglFramebuffer=[];for(let at=0;at<S.mipmaps.length;at++)Y.__webglFramebuffer[at]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(vt)for(let at=0,lt=ft.length;at<lt;at++){let yt=n.get(ft[at]);yt.__webglTexture===void 0&&(yt.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&rt(A)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let at=0;at<ft.length;at++){let lt=ft[at];Y.__webglColorRenderbuffer[at]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[at]);let yt=r.convert(lt.format,lt.colorSpace),O=r.convert(lt.type),st=R(lt.internalFormat,yt,O,lt.normalized,lt.colorSpace,A.isXRRenderTarget===!0),Q=Bt(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,st,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,Y.__webglColorRenderbuffer[at])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),ei(Y.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ct){e.bindTexture(i.TEXTURE_CUBE_MAP,_t.__webglTexture),Je(i.TEXTURE_CUBE_MAP,S);for(let at=0;at<6;at++)if(S.mipmaps.length>0)for(let lt=0;lt<S.mipmaps.length;lt++)cn(Y.__webglFramebuffer[at][lt],A,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,lt);else cn(Y.__webglFramebuffer[at],A,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);T(S)?_(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(vt){for(let at=0,lt=ft.length;at<lt;at++){let yt=ft[at],O=n.get(yt),st=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(st=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(st,O.__webglTexture),Je(st,yt),cn(Y.__webglFramebuffer,A,yt,i.COLOR_ATTACHMENT0+at,st,0),T(yt)&&_(st)}e.unbindTexture()}else{let at=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(at=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(at,_t.__webglTexture),Je(at,S),S.mipmaps.length>0)for(let lt=0;lt<S.mipmaps.length;lt++)cn(Y.__webglFramebuffer[lt],A,S,i.COLOR_ATTACHMENT0,at,lt);else cn(Y.__webglFramebuffer,A,S,i.COLOR_ATTACHMENT0,at,0);T(S)?_(at):S.mipmaps.length>0&&i.texParameteri(at,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&Gn(A)}function I(A){let S=A.textures;for(let Y=0,_t=S.length;Y<_t;Y++){let ft=S[Y];if(T(ft)&&ft.mipmapsAutoUpdate===!0){let Ct=C(A),vt=n.get(ft).__webglTexture;e.bindTexture(Ct,vt),_(Ct),e.unbindTexture()}}}let bt=[];function en(A){if(A.samples>0){if(rt(A)===!1){let S=A.textures,Y=A.width,_t=A.height,ft=i.COLOR_BUFFER_BIT,Ct=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=n.get(A),at=S.length>1;if(at)for(let yt=0;yt<S.length;yt++)e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let yt=0;yt<S.length;yt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ft|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ft|=i.STENCIL_BUFFER_BIT)),at){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,vt.__webglColorRenderbuffer[yt]);let O=n.get(S[yt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,O,0)}i.blitFramebuffer(0,0,Y,_t,0,0,Y,_t,ft,i.NEAREST),c===!0&&(bt.length=0,bt.push(i.COLOR_ATTACHMENT0+yt),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&bt.push(Ct),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,bt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),at)for(let yt=0;yt<S.length;yt++){e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,vt.__webglColorRenderbuffer[yt]);let O=n.get(S[yt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,O,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&c){let S=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Bt(A){return Math.min(s.maxSamples,A.samples)}function rt(A){let S=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ee(A){let S=o.render.frame;h.get(A)!==S&&(h.set(A,S),A.update())}function ye(A,S){let Y=A.colorSpace,_t=A.format,ft=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||Y!==va&&Y!==xr&&(Pn.getTransfer(Y)===Wn?(_t!==ms||ft!==Xi)&&He("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ke("WebGLTextures: Unsupported texture color space:",Y)),S}function ve(A){return typeof HTMLImageElement!="undefined"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame!="undefined"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=be,this.resetTextureUnits=nt,this.getTextureUnits=ct,this.setTextureUnits=te,this.setTexture2D=ut,this.setTexture2DArray=jt,this.setTexture3D=fe,this.setTextureCube=Lt,this.rebindTextures=pe,this.setupRenderTarget=hn,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=en,this.setupDepthRenderbuffer=Gn,this.setupFrameBufferTexture=cn,this.useMultisampledRTT=rt,this.dispose=q}function cv(i,t){function e(n,s=xr){let r,o=Pn.getTransfer(s);if(n===Xi)return i.UNSIGNED_BYTE;if(n===Pc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ic)return i.UNSIGNED_SHORT_5_5_5_1;if(n===bu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===wu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Mu)return i.BYTE;if(n===Su)return i.SHORT;if(n===$o)return i.UNSIGNED_SHORT;if(n===Rc)return i.INT;if(n===Bs)return i.UNSIGNED_INT;if(n===As)return i.FLOAT;if(n===mi)return i.HALF_FLOAT;if(n===Eu)return i.ALPHA;if(n===Tu)return i.RGB;if(n===ms)return i.RGBA;if(n===ur)return i.DEPTH_COMPONENT;if(n===zs)return i.DEPTH_STENCIL;if(n===Dc)return i.RED;if(n===Lc)return i.RED_INTEGER;if(n===Or)return i.RG;if(n===Nc)return i.RG_INTEGER;if(n===Uc)return i.RGBA_INTEGER;if(n===ja||n===Qa||n===tl||n===el)if(o===Wn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ja)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===tl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===el)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ja)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===tl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===el)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Fc||n===Oc||n===Bc||n===zc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Fc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Oc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Bc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===zc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===kc||n===Gc||n===Vc||n===Hc||n===Wc||n===nl||n===Xc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===kc||n===Gc)return o===Wn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Vc)return o===Wn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Hc)return r.COMPRESSED_R11_EAC;if(n===Wc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===nl)return r.COMPRESSED_RG11_EAC;if(n===Xc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===qc||n===Yc||n===Zc||n===Kc||n===Jc||n===$c||n===jc||n===Qc||n===th||n===eh||n===nh||n===ih||n===sh||n===rh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===qc)return o===Wn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Yc)return o===Wn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Zc)return o===Wn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Kc)return o===Wn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Jc)return o===Wn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===$c)return o===Wn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===jc)return o===Wn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Qc)return o===Wn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===th)return o===Wn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===eh)return o===Wn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===nh)return o===Wn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ih)return o===Wn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===sh)return o===Wn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===rh)return o===Wn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===oh||n===ah||n===lh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===oh)return o===Wn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ah)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===lh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ch||n===hh||n===il||n===uh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ch)return r.COMPRESSED_RED_RGTC1_EXT;if(n===hh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===il)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===uh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===gr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var hv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,uv=`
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

}`,td=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Da(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new oi({vertexShader:hv,fragmentShader:uv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Be(new Oi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ed=class extends Fs{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,p=null,u=null,d=null,x=null,y=typeof XRWebGLBinding!="undefined",f=new td,m={},M=e.getContextAttributes(),T=null,_=null,C=[],R=[],g=new Qt,v=null,F=null,b=new Hi;b.viewport=new hi;let B=new Hi;B.viewport=new hi;let G=[b,B],H=new bc,L=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(it){let ut=C[it];return ut===void 0&&(ut=new Fo,C[it]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(it){let ut=C[it];return ut===void 0&&(ut=new Fo,C[it]=ut),ut.getGripSpace()},this.getHand=function(it){let ut=C[it];return ut===void 0&&(ut=new Fo,C[it]=ut),ut.getHandSpace()};function tt(it){let ut=R.indexOf(it.inputSource);if(ut===-1)return;let jt=C[ut];jt!==void 0&&(jt.update(it.inputSource,it.frame,l||o),jt.dispatchEvent({type:it.type,data:it.inputSource}))}function J(){s.removeEventListener("select",tt),s.removeEventListener("selectstart",tt),s.removeEventListener("selectend",tt),s.removeEventListener("squeeze",tt),s.removeEventListener("squeezestart",tt),s.removeEventListener("squeezeend",tt),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",mt);for(let it=0;it<C.length;it++){let ut=R[it];ut!==null&&(R[it]=null,C[it].disconnect(ut))}L=null,q=null,f.reset();for(let it in m)delete m[it];if(t.setRenderTarget(T),d=null,u=null,p=null,s=null,_=null,be.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(g.width,g.height,!1),F!==null){let it=F.camera;it.fov=F.fov,it.zoom=F.zoom,it.updateProjectionMatrix(),F=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(it){r=it,n.isPresenting===!0&&He("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(it){a=it,n.isPresenting===!0&&He("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(it){l=it},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return p===null&&y&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(it){if(s=it,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",tt),s.addEventListener("selectstart",tt),s.addEventListener("selectend",tt),s.addEventListener("squeeze",tt),s.addEventListener("squeezestart",tt),s.addEventListener("squeezeend",tt),s.addEventListener("end",J),s.addEventListener("inputsourceschange",mt),M.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(g),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let jt=null,fe=null,Lt=null;M.depth&&(Lt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,jt=M.stencil?zs:ur,fe=M.stencil?gr:Bs);let Pe={colorFormat:e.RGBA8,depthFormat:Lt,scaleFactor:r};p=this.getBinding(),u=p.createProjectionLayer(Pe),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),_=new ui(u.textureWidth,u.textureHeight,{format:ms,type:Xi,depthTexture:new Os(u.textureWidth,u.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,jt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let jt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,jt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new ui(d.framebufferWidth,d.framebufferHeight,{format:ms,type:Xi,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),be.setContext(s),be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function mt(it){for(let ut=0;ut<it.removed.length;ut++){let jt=it.removed[ut],fe=R.indexOf(jt);fe>=0&&(R[fe]=null,C[fe].disconnect(jt))}for(let ut=0;ut<it.added.length;ut++){let jt=it.added[ut],fe=R.indexOf(jt);if(fe===-1){for(let Pe=0;Pe<C.length;Pe++)if(Pe>=R.length){R.push(jt),fe=Pe;break}else if(R[Pe]===null){R[Pe]=jt,fe=Pe;break}if(fe===-1)break}let Lt=C[fe];Lt&&Lt.connect(jt)}}function j(it,ut){ut===null?it.matrixWorld.copy(it.matrix):it.matrixWorld.multiplyMatrices(ut.matrixWorld,it.matrix),it.matrixWorldInverse.copy(it.matrixWorld).invert()}this.updateCamera=function(it){if(s===null)return;let ut=it.near,jt=it.far;f.texture!==null&&(f.depthNear>0&&(ut=f.depthNear),f.depthFar>0&&(jt=f.depthFar)),H.near=B.near=b.near=ut,H.far=B.far=b.far=jt,(L!==H.near||q!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),L=H.near,q=H.far),H.layers.mask=it.layers.mask|6,b.layers.mask=H.layers.mask&-5,B.layers.mask=H.layers.mask&-3;let fe=it.parent,Lt=H.cameras;j(H,fe);for(let Pe=0;Pe<Lt.length;Pe++)j(Lt[Pe],fe);H.projectionMatrix.copy(b.projectionMatrix),H.projectionMatrixInverse.copy(b.projectionMatrixInverse),F===null&&it.isPerspectiveCamera&&(F={camera:it,fov:it.fov,zoom:it.zoom}),nt(it,H,fe)};function nt(it,ut,jt){jt===null?it.matrix.copy(ut.matrixWorld):(it.matrix.copy(jt.matrixWorld),it.matrix.invert(),it.matrix.multiply(ut.matrixWorld)),it.matrix.decompose(it.position,it.quaternion,it.scale),it.updateMatrixWorld(!0),it.projectionMatrix.copy(ut.projectionMatrix),it.projectionMatrixInverse.copy(ut.projectionMatrixInverse),it.isPerspectiveCamera&&(it.fov=No*2*Math.atan(1/it.projectionMatrix.elements[5]),it.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(it){c=it,u!==null&&(u.fixedFoveation=it),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=it)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(H)},this.getCameraTexture=function(it){return m[it]};let ct=null;function te(it,ut){if(h=ut.getViewerPose(l||o),x=ut,h!==null){let jt=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let fe=!1;jt.length!==H.cameras.length&&(H.cameras.length=0,fe=!0);for(let we=0;we<jt.length;we++){let Je=jt[we],Nt=null;if(d!==null)Nt=d.getViewport(Je);else{let $n=p.getViewSubImage(u,Je);Nt=$n.viewport,we===0&&(t.setRenderTargetTextures(_,$n.colorTexture,$n.depthStencilTexture),t.setRenderTarget(_))}let tn=G[we];tn===void 0&&(tn=new Hi,tn.layers.enable(we),tn.viewport=new hi,G[we]=tn),tn.matrix.fromArray(Je.transform.matrix),tn.matrix.decompose(tn.position,tn.quaternion,tn.scale),tn.projectionMatrix.fromArray(Je.projectionMatrix),tn.projectionMatrixInverse.copy(tn.projectionMatrix).invert(),tn.viewport.set(Nt.x,Nt.y,Nt.width,Nt.height),we===0&&(H.matrix.copy(tn.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),fe===!0&&H.cameras.push(tn)}let Lt=s.enabledFeatures;if(Lt&&Lt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){p=n.getBinding();let we=p.getDepthInformation(jt[0]);we&&we.isValid&&we.texture&&f.init(we,s.renderState)}if(Lt&&Lt.includes("camera-access")&&y){t.state.unbindTexture(),p=n.getBinding();for(let we=0;we<jt.length;we++){let Je=jt[we].camera;if(Je){let Nt=m[Je];Nt||(Nt=new Da,m[Je]=Nt);let tn=p.getCameraImage(Je);Nt.sourceTexture=tn}}}}for(let jt=0;jt<C.length;jt++){let fe=R[jt],Lt=C[jt];fe!==null&&Lt!==void 0&&Lt.update(fe,ut,l||o)}ct&&ct(it,ut),ut.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ut}),x=null}let be=new jf;be.setAnimationLoop(te),this.setAnimationLoop=function(it){ct=it},this.dispose=function(){}}},dv=new ln,lp=new rn;lp.set(-1,0,0,0,1,0,0,0,1);function fv(i,t){function e(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function n(f,m){m.color.getRGB(f.fogColor.value,Ou(i)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function s(f,m,M,T,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(f,m):m.isMeshLambertMaterial?(r(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(f,m),p(f,m)):m.isMeshPhongMaterial?(r(f,m),h(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(f,m),u(f,m),m.isMeshPhysicalMaterial&&d(f,m,_)):m.isMeshMatcapMaterial?(r(f,m),x(f,m)):m.isMeshDepthMaterial?r(f,m):m.isMeshDistanceMaterial?(r(f,m),y(f,m)):m.isMeshNormalMaterial?r(f,m):m.isLineBasicMaterial?(o(f,m),m.isLineDashedMaterial&&a(f,m)):m.isPointsMaterial?c(f,m,M,T):m.isSpriteMaterial?l(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,e(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,e(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===Bi&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,e(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===Bi&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,e(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,e(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);let M=t.get(m),T=M.envMap,_=M.envMapRotation;T&&(f.envMap.value=T,f.envMapRotation.value.setFromMatrix4(dv.makeRotationFromEuler(_)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(lp),f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,f.aoMapTransform))}function o(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,e(m.map,f.mapTransform))}function a(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function c(f,m,M,T){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*M,f.scale.value=T*.5,m.map&&(f.map.value=m.map,e(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function l(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,e(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function h(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function p(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function u(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function d(f,m,M){f.ior.value=m.ior,m.diffuseRoughness>0&&(f.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Bi&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.retroreflectivity>0&&(f.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=M.texture,f.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,f.specularIntensityMapTransform))}function x(f,m){m.matcap&&(f.matcap.value=m.matcap)}function y(f,m){let M=t.get(m).light;f.referencePosition.value.setFromMatrixPosition(M.matrixWorld),f.nearDistance.value=M.shadow.camera.near,f.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function pv(i,t,e,n){let s={},r={};function o(M,T){let _=T.program;n.uniformBlockBinding(M,_,s[M.id])}function a(M,T){let _=s[M.id];_===void 0&&(x(M),_=c(M),s[M.id]=_,M.addEventListener("dispose",f));let C=T.program;n.updateUBOMapping(M,C);let R=t.render.frame;r[M.id]!==R&&(l(M),r[M.id]=R)}function c(M){let T=i.createBuffer(),_=M.__size,C=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,_,C),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function l(M){let T=s[M.id],_=M.uniforms,C=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let R=0,g=_.length;R<g;R++){let v=_[R];if(Array.isArray(v))for(let F=0,b=v.length;F<b;F++)h(v[F],R,F,C);else h(v,R,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,T,_,C){if(u(M,T,_,C)===!0){let R=M.__offset,g=M.value;if(Array.isArray(g)){let v=0;for(let F=0;F<g.length;F++){let b=g[F],B=y(b,!0);p(b,M.__data,v),v+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else p(g,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,R,M.__data)}}function p(M,T,_){typeof M=="number"||typeof M=="boolean"?T[_]=M:M.isMatrix3?(T[_]=M.elements[0],T[_+1]=M.elements[1],T[_+2]=M.elements[2],T[_+3]=0,T[_+4]=M.elements[3],T[_+5]=M.elements[4],T[_+6]=M.elements[5],T[_+7]=0,T[_+8]=M.elements[6],T[_+9]=M.elements[7],T[_+10]=M.elements[8],T[_+11]=0):ArrayBuffer.isView(M)?T.set(M.subarray(0,T.length-_),_):M.toArray(T,_)}function u(M,T,_,C){let R=M.value,g=T+"_"+_;if(Array.isArray(R)){C[g]===void 0&&(C[g]=[]);let v=C[g],F=!1;for(let b=0;b<R.length;b++)d(R[b],v,b)===!0&&(F=!0);return F}return d(R,C,g)}function d(M,T,_){if(T[_]===void 0)return typeof M=="number"||typeof M=="boolean"?T[_]=M:ArrayBuffer.isView(M)?T[_]=M.slice():T[_]=M.clone(),!0;{let C=T[_];if(typeof M=="number"||typeof M=="boolean"){if(C!==M)return T[_]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(C.equals(M)===!1)return C.copy(M),!0}}return!1}function x(M){let T=M.uniforms,_=0,C=16;for(let g=0,v=T.length;g<v;g++){let F=Array.isArray(T[g])?T[g]:[T[g]];for(let b=0,B=F.length;b<B;b++){let G=F[b],H=Array.isArray(G.value)?G.value:[G.value],L=Array.isArray(T[g])||Array.isArray(G.value),q=_;for(let J=0,mt=H.length;J<mt;J++){let j=H[J],nt=y(j,L),ct=_%C,te=ct%nt.boundary,be=ct+te;_+=te,be!==0&&C-be<nt.storage&&(_+=C-be),J===0&&(q=_),_+=nt.storage}let tt=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new tt((_-q)/Float32Array.BYTES_PER_ELEMENT),G.__offset=q}}let R=_%C;return R>0&&(_+=C-R),M.__size=_,M.__cache={},this}function y(M,T){let _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=16,_.storage=48):M.isMatrix4?(_.boundary=16,_.storage=64):M.isTexture?He("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(_.boundary=16,_.storage=M.byteLength):He("WebGLRenderer: Unsupported uniform value type.",M),T===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function f(M){let T=M.target;T.removeEventListener("dispose",f),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function m(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:m}}var mv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ks=null;function gv(){return Ks===null&&(Ks=new dr(mv,16,16,Or,mi),Ks.name="DFG_LUT",Ks.minFilter=Qi,Ks.magFilter=Qi,Ks.wrapS=qs,Ks.wrapT=qs,Ks.generateMipmaps=!1,Ks.needsUpdate=!0),Ks}var mh=class{constructor(t={}){let{canvas:e=bf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Xi}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=o;let y=d,f=new Set([Uc,Nc,Lc]),m=new Set([Xi,Bs,$o,gr,Pc,Ic]),M=new Uint32Array(4),T=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},C=null,R=null,g=[],v=[],F=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,B=!1,G=null,H=null,L=null,q=null;this._outputColorSpace=$i;let tt=0,J=0,mt=null,j=-1,nt=null,ct=new hi,te=new hi,be=null,it=new Pt(0),ut=0,jt=e.width,fe=e.height,Lt=1,Pe=null,An=null,we=new hi(0,0,jt,fe),Je=new hi(0,0,jt,fe),Nt=!1,tn=new Ar,$n=new oc,gn=!1,Vn=!1,cn=new ln,ei=new P,Xn=new hi,Gn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pe=!1;function hn(){return mt===null?Lt:1}let I=n;function bt(w,k){return e.getContext(w,k)}let en,Bt,rt,Ee,ye,ve,A,S,Y,_t,ft,Ct,vt,at,lt,yt,O,st,Q,Xt,wt,Ut,Se;try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Me,!1),e.addEventListener("webglcontextrestored",Ge,!1),e.addEventListener("webglcontextcreationerror",Kt,!1),I===null){let k="webgl2";if(I=bt(k,w),I===null)throw bt(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}De()}catch(w){throw e.removeEventListener("webglcontextlost",Me,!1),e.removeEventListener("webglcontextrestored",Ge,!1),e.removeEventListener("webglcontextcreationerror",Kt,!1),Ke("WebGLRenderer: "+w.message),w}function De(){en=new Ax(I),en.init(),wt=new cv(I,en),Bt=new gx(I,en,t,wt),rt=new av(I,en),Bt.reversedDepthBuffer&&u&&rt.buffers.depth.setReversed(!0),H=I.createFramebuffer(),L=I.createFramebuffer(),q=I.createFramebuffer(),Ee=new Px(I),ye=new Y_,ve=new lv(I,en,rt,ye,Bt,wt,Ee),A=new Tx(b),S=new Dm(I),Ut=new px(I,S),Y=new Cx(I,S,Ee,Ut),_t=new Dx(I,Y,S,Ut,Ee),st=new Ix(I,Bt,ve),lt=new xx(ye),ft=new q_(b,A,en,Bt,Ut,lt),Ct=new fv(b,ye),vt=new K_,at=new ev(en),O=new fx(b,A,rt,_t,x,c),yt=new ov(b,_t,Bt),Se=new pv(I,Ee,Bt,rt),Q=new mx(I,en,Ee),Xt=new Rx(I,en,Ee),Ee.programs=ft.programs,b.capabilities=Bt,b.extensions=en,b.properties=ye,b.renderLists=vt,b.shadowMap=yt,b.state=rt,b.info=Ee}y!==Xi&&(F=new Nx(y,e.width,e.height,a,s,r));let gt=new ed(b,I);this.xr=gt,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let w=en.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=en.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Lt},this.setPixelRatio=function(w){w!==void 0&&(Lt=w,this.setSize(jt,fe,!1))},this.getSize=function(w){return w.set(jt,fe)},this.setSize=function(w,k,et=!0){if(gt.isPresenting){He("WebGLRenderer: Can't change size while VR device is presenting.");return}jt=w,fe=k,e.width=Math.floor(w*Lt),e.height=Math.floor(k*Lt),et===!0&&(e.style.width=w+"px",e.style.height=k+"px"),F!==null&&F.setSize(e.width,e.height),this.setViewport(0,0,w,k)},this.getDrawingBufferSize=function(w){return w.set(jt*Lt,fe*Lt).floor()},this.setDrawingBufferSize=function(w,k,et){jt=w,fe=k,Lt=et,e.width=Math.floor(w*et),e.height=Math.floor(k*et),this.setViewport(0,0,w,k)},this.setEffects=function(w){if(y===Xi){Ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let k=0;k<w.length;k++)if(w[k].isOutputPass===!0){He("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(ct)},this.getViewport=function(w){return w.copy(we)},this.setViewport=function(w,k,et,Z){w.isVector4?we.set(w.x,w.y,w.z,w.w):we.set(w,k,et,Z),rt.viewport(ct.copy(we).multiplyScalar(hn()).round())},this.getScissor=function(w){return w.copy(Je)},this.setScissor=function(w,k,et,Z){w.isVector4?Je.set(w.x,w.y,w.z,w.w):Je.set(w,k,et,Z),rt.scissor(te.copy(Je).multiplyScalar(hn()).round())},this.getScissorTest=function(){return Nt},this.setScissorTest=function(w){rt.setScissorTest(Nt=w)},this.setOpaqueSort=function(w){Pe=w},this.setTransparentSort=function(w){An=w},this.getClearColor=function(w){return w.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(w=!0,k=!0,et=!0){let Z=0;if(w){let $=!1;if(mt!==null){let zt=mt.texture.format;$=f.has(zt)}if($){let zt=mt.texture.type,ee=m.has(zt),It=O.getClearColor(),ne=O.getClearAlpha(),_e=It.r,Xe=It.g,Tn=It.b;ee?(M[0]=_e,M[1]=Xe,M[2]=Tn,M[3]=ne,I.clearBufferuiv(I.COLOR,0,M)):(T[0]=_e,T[1]=Xe,T[2]=Tn,T[3]=ne,I.clearBufferiv(I.COLOR,0,T))}else Z|=I.COLOR_BUFFER_BIT}k&&(Z|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),et&&(Z|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&I.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),G=w},this.dispose=function(){e.removeEventListener("webglcontextlost",Me,!1),e.removeEventListener("webglcontextrestored",Ge,!1),e.removeEventListener("webglcontextcreationerror",Kt,!1),O.dispose(),vt.dispose(),at.dispose(),ve.dispose(),ye.dispose(),A.dispose(),_t.dispose(),Y.dispose(),Ut.dispose(),Se.dispose(),ft.dispose(),gt.dispose(),gt.removeEventListener("sessionstart",xs),gt.removeEventListener("sessionend",cs),is.stop()};function Me(w){w.preventDefault(),Sa("WebGLRenderer: Context Lost."),B=!0}function Ge(){Sa("WebGLRenderer: Context Restored."),B=!1;let w=Ee.autoReset,k=yt.enabled,et=yt.autoUpdate,Z=yt.needsUpdate,$=yt.type;De(),Ee.autoReset=w,yt.enabled=k,yt.autoUpdate=et,yt.needsUpdate=Z,yt.type=$}function Kt(w){Ke("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function wn(w){let k=w.target;k.removeEventListener("dispose",wn),Jn(k)}function Jn(w){yi(w),ye.remove(w)}function yi(w){let k=ye.get(w).programs;k!==void 0&&(k.forEach(function(et){ft.releaseProgram(et)}),w.isShaderMaterial&&ft.releaseShaderCache(w))}this.renderBufferDirect=function(w,k,et,Z,$,zt){k===null&&(k=Gn);let ee=$.isMesh&&$.matrixWorld.determinantAffine()<0,It=Vs(w,k,et,Z,$);rt.setMaterial(Z,ee);let ne=et.index,_e=1;if(Z.wireframe===!0){if(ne=Y.getWireframeAttribute(et),ne===void 0)return;_e=2}let Xe=et.drawRange,Tn=et.attributes.position,ce=Xe.start*_e,on=(Xe.start+Xe.count)*_e;zt!==null&&(ce=Math.max(ce,zt.start*_e),on=Math.min(on,(zt.start+zt.count)*_e)),ne!==null?(ce=Math.max(ce,0),on=Math.min(on,ne.count)):Tn!=null&&(ce=Math.max(ce,0),on=Math.min(on,Tn.count));let Ue=on-ce;if(Ue<0||Ue===1/0)return;Ut.setup($,Z,It,et,ne);let Dt,Et=Q;if(ne!==null&&(Dt=S.get(ne),Et=Xt,Et.setIndex(Dt)),$.isMesh)Z.wireframe===!0?(rt.setLineWidth(Z.wireframeLinewidth*hn()),Et.setMode(I.LINES)):Et.setMode(I.TRIANGLES);else if($.isLine){let ze=Z.linewidth;ze===void 0&&(ze=1),rt.setLineWidth(ze*hn()),$.isLineSegments?Et.setMode(I.LINES):$.isLineLoop?Et.setMode(I.LINE_LOOP):Et.setMode(I.LINE_STRIP)}else $.isPoints?Et.setMode(I.POINTS):$.isSprite&&Et.setMode(I.TRIANGLES);if($.isBatchedMesh)if(en.get("WEBGL_multi_draw"))Et.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let ze=$._multiDrawStarts,Ft=$._multiDrawCounts,Oe=$._multiDrawCount,Jt=ne?S.get(ne).bytesPerElement:1,Fi=ye.get(Z).currentProgram.getUniforms();for(let jn=0;jn<Oe;jn++)Fi.setValue(I,"_gl_DrawID",jn),Et.render(ze[jn]/Jt,Ft[jn])}else if($.isInstancedMesh)Et.renderInstances(ce,Ue,$.count);else if(et.isInstancedBufferGeometry){let ze=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,Ft=Math.min(et.instanceCount,ze);Et.renderInstances(ce,Ue,Ft)}else Et.render(ce,Ue)};function Gs(w,k,et,Z){G!==null&&w.isNodeMaterial&&G.setObject(Z,w),gn===!0&&lt.setState(w,et,!1),w.transparent===!0&&w.side===Ni&&w.forceSinglePass===!1?(w.side=Bi,w.needsUpdate=!0,Yi(w,k,Z),w.side=Ur,w.needsUpdate=!0,Yi(w,k,Z),w.side=Ni):Yi(w,k,Z)}this.compile=function(w,k,et=null){et===null&&(et=w),G!==null&&G.renderStart(w,k,et),R=at.get(et),R.init(k),v.push(R),et.traverseVisible(function($){$.isLight&&$.layers.test(k.layers)&&(R.pushLight($),$.castShadow&&R.pushShadow($))}),w!==et&&w.traverseVisible(function($){$.isLight&&$.layers.test(k.layers)&&(R.pushLight($),$.castShadow&&R.pushShadow($))}),R.setupLights(),G!==null&&G.updateLights(R.state.lightsArray),Vn=this.localClippingEnabled,gn=lt.init(this.clippingPlanes,Vn),gn===!0&&lt.setGlobalState(this.clippingPlanes,k),G!==null&&yt.render(R.state.shadowsArray,et,k);let Z=new Set;return w.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let zt=$.material;if(zt)if(Array.isArray(zt))for(let ee=0;ee<zt.length;ee++){let It=zt[ee];Gs(It,et,k,$),Z.add(It)}else Gs(zt,et,k,$),Z.add(zt)}),R=v.pop(),G!==null&&G.renderEnd(),Z},this.compileAsync=function(w,k,et=null){let Z=this.compile(w,k,et);return new Promise($=>{function zt(){if(Z.forEach(function(ee){let ne=ye.get(ee).currentProgram;(ne===void 0||ne.isReady())&&Z.delete(ee)}),Z.size===0){$(w);return}setTimeout(zt,10)}en.get("KHR_parallel_shader_compile")!==null?zt():setTimeout(zt,10)})};let Pi=null;function Rs(w){Pi&&Pi(w)}function xs(){is.stop()}function cs(){is.start()}let is=new jf;is.setAnimationLoop(Rs),typeof self!="undefined"&&is.setContext(self),this.setAnimationLoop=function(w){Pi=w,gt.setAnimationLoop(w),w===null?is.stop():is.start()},gt.addEventListener("sessionstart",xs),gt.addEventListener("sessionend",cs),this.render=function(w,k){if(k!==void 0&&k.isCamera!==!0){Ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;G!==null&&G.renderStart(w,k);let et=gt.enabled===!0&&gt.isPresenting===!0,Z=F!==null&&(mt===null||et)&&F.begin(b,mt);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(k),k=gt.getCamera()),w.isScene===!0&&w.onBeforeRender(b,w,k,mt),R=at.get(w,v.length),R.init(k),R.state.textureUnits=ve.getTextureUnits(),v.push(R),cn.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?$n.setFromArrayCamera(k):tn.setFromProjectionMatrix(cn,bs,k.reversedDepth),Vn=this.localClippingEnabled,gn=lt.init(this.clippingPlanes,Vn),C=vt.get(w,g.length),C.init(),g.push(C),this.info.render.frame++,gt.enabled===!0&&gt.isPresenting===!0){let ee=b.xr.getDepthSensingMesh();ee!==null&&En(ee,k,-1/0,b.sortObjects)}En(w,k,0,b.sortObjects),C.finish(),G!==null&&G.updateLights(R.state.lightsArray),b.sortObjects===!0&&C.sort(Pe,An),pe=gt.enabled===!1||gt.isPresenting===!1||gt.hasDepthSensing()===!1,pe&&O.addToRenderList(C,w),this.info.autoReset===!0&&this.info.reset(),gn===!0&&lt.beginShadows();let $=R.state.shadowsArray;if(yt.render($,w,k),gn===!0&&lt.endShadows(),(Z&&F.hasRenderPass())===!1){let ee=C.opaque,It=C.transmissive;if(R.setupLights(),k.isArrayCamera){let ne=k.cameras;if(It.length>0)for(let _e=0,Xe=ne.length;_e<Xe;_e++){let Tn=ne[_e];hs(ee,It,w,Tn)}pe&&O.render(w);for(let _e=0,Xe=ne.length;_e<Xe;_e++){let Tn=ne[_e];fn(C,w,Tn,Tn.viewport)}}else It.length>0&&hs(ee,It,w,k),pe&&O.render(w),fn(C,w,k)}mt!==null&&J===0&&(ve.updateMultisampleRenderTarget(mt),ve.updateRenderTargetMipmap(mt)),Z&&F.end(b),w.isScene===!0&&w.onAfterRender(b,w,k),Ut.resetDefaultState(),j=-1,nt=null,v.pop(),v.length>0?(R=v[v.length-1],ve.setTextureUnits(R.state.textureUnits),gn===!0&&lt.setGlobalState(b.clippingPlanes,R.state.camera)):R=null,g.pop(),g.length>0?C=g[g.length-1]:C=null,G!==null&&G.renderEnd()};function En(w,k,et,Z){if(w.visible===!1)return;if(w.layers.test(k.layers)){if(w.isGroup)et=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(k);else if(w.isLight)R.pushLight(w),w.castShadow&&R.pushShadow(w);else if(w.isSprite){let ee=k.isArrayCamera?$n:tn;if(!w.frustumCulled||w.intersectsFrustum(ee)){Z&&Xn.setFromMatrixPosition(w.matrixWorld).applyMatrix4(cn);let It=_t.update(w),ne=w.material;ne.visible&&C.push(w,It,ne,et,Xn.z,null,k)}}else if(w.isMesh||w.isLine||w.isPoints){let ee=k.isArrayCamera?$n:tn;if(!w.frustumCulled||w.intersectsFrustum(ee)){let It=_t.update(w),ne=w.material;if(Z&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Xn.copy(w.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),Xn.copy(It.boundingSphere.center)),Xn.applyMatrix4(w.matrixWorld).applyMatrix4(cn)),Array.isArray(ne)){let _e=It.groups;for(let Xe=0,Tn=_e.length;Xe<Tn;Xe++){let ce=_e[Xe],on=ne[ce.materialIndex];on&&on.visible&&C.push(w,It,on,et,Xn.z,ce,k)}}else ne.visible&&C.push(w,It,ne,et,Xn.z,null,k)}}}let zt=w.children;for(let ee=0,It=zt.length;ee<It;ee++)En(zt[ee],k,et,Z)}function fn(w,k,et,Z){let{opaque:$,transmissive:zt,transparent:ee}=w;R.setupLightsView(et),gn===!0&&lt.setGlobalState(b.clippingPlanes,et),Z&&rt.viewport(ct.copy(Z)),$.length>0&&V($,k,et),zt.length>0&&V(zt,k,et),ee.length>0&&V(ee,k,et),rt.buffers.depth.setTest(!0),rt.buffers.depth.setMask(!0),rt.buffers.color.setMask(!0),rt.setPolygonOffset(!1)}function hs(w,k,et,Z){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[Z.id]===void 0){let ce=en.has("EXT_color_buffer_half_float")||en.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[Z.id]=new ui(1,1,{generateMipmaps:!0,type:ce?mi:Xi,minFilter:mr,samples:Math.max(4,Bt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Pn.workingColorSpace})}let zt=R.state.transmissionRenderTarget[Z.id],ee=Z.viewport||ct;zt.setSize(ee.z*b.transmissionResolutionScale,ee.w*b.transmissionResolutionScale);let It=b.getRenderTarget(),ne=b.getActiveCubeFace(),_e=b.getActiveMipmapLevel();b.setRenderTarget(zt),b.getClearColor(it),ut=b.getClearAlpha(),ut<1&&b.setClearColor(16777215,.5),b.clear(),pe&&O.render(et);let Xe=b.toneMapping;b.toneMapping=Zs;let Tn=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),R.setupLightsView(Z),gn===!0&&lt.setGlobalState(b.clippingPlanes,Z),V(w,et,Z),ve.updateMultisampleRenderTarget(zt),ve.updateRenderTargetMipmap(zt),en.has("WEBGL_multisampled_render_to_texture")===!1){let ce=!1;for(let on=0,Ue=k.length;on<Ue;on++){let Dt=k[on],{object:Et,geometry:ze,material:Ft,group:Oe}=Dt;if(Ft.side===Ni&&Et.layers.test(Z.layers)){let Jt=Ft.side;Ft.side=Bi,Ft.needsUpdate=!0,un(Et,et,Z,ze,Ft,Oe),Ft.side=Jt,Ft.needsUpdate=!0,ce=!0}}ce===!0&&(ve.updateMultisampleRenderTarget(zt),ve.updateRenderTargetMipmap(zt))}b.setRenderTarget(It,ne,_e),b.setClearColor(it,ut),Tn!==void 0&&(Z.viewport=Tn),b.toneMapping=Xe}function V(w,k,et){let Z=k.isScene===!0?k.overrideMaterial:null;for(let $=0,zt=w.length;$<zt;$++){let ee=w[$],{object:It,geometry:ne,group:_e}=ee,Xe=ee.material;Xe.allowOverride===!0&&Z!==null&&(Xe=Z),It.layers.test(et.layers)&&un(It,k,et,ne,Xe,_e)}}function un(w,k,et,Z,$,zt){G!==null&&$.isNodeMaterial&&G.setObject(w,$),w.onBeforeRender(b,k,et,Z,$,zt),w.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),$.onBeforeRender(b,k,et,Z,w,zt),$.transparent===!0&&$.side===Ni&&$.forceSinglePass===!1?($.side=Bi,$.needsUpdate=!0,b.renderBufferDirect(et,k,Z,$,w,zt),$.side=Ur,$.needsUpdate=!0,b.renderBufferDirect(et,k,Z,$,w,zt),$.side=Ni):b.renderBufferDirect(et,k,Z,$,w,zt),w.onAfterRender(b,k,et,Z,$,zt)}function We(w){let k=0;for(let et of w)et.texture!==null&&k++;return k}function Yi(w,k,et){k.isScene!==!0&&(k=Gn);let Z=ye.get(w),$=R.state.lights,zt=R.state.shadowsArray,ee=$.state.version,It=ft.getParameters(w,$.state,zt,k,et,R.state.lightProbeGridArray),ne=ft.getProgramCacheKey(It),_e=Z.programs;Z.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?k.environment:null,Z.fog=k.fog;let Xe=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;Z.envMap=A.get(w.envMap||Z.environment,Xe),Z.envMapRotation=Z.environment!==null&&w.envMap===null?k.environmentRotation:w.envMapRotation,_e===void 0&&(w.addEventListener("dispose",wn),_e=new Map,Z.programs=_e,Z.programVariants=new Map);let Tn=_e.get(ne);if(Tn!==void 0){if(Z.currentProgram===Tn&&Z.lightsStateVersion===ee)return _s(w,It),Tn}else It.uniforms=ft.getUniforms(w),G!==null&&w.isNodeMaterial&&G.build(w,et,It),w.onBeforeCompile(It,b),Tn=ft.acquireProgram(It,ne),_e.set(ne,Tn),Z.uniforms=It.uniforms;let ce=Z.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(ce.clippingPlanes=lt.uniform),_s(w,It),Z.needsLights=Ki(w),Z.lightsStateVersion=ee,Z.needsLights&&(ce.ambientLightColor.value=$.state.ambient,ce.lightProbe.value=$.state.probe,ce.sunLights.value=$.state.sun,ce.sunLightShadows.value=$.state.sunShadow,ce.directionalLights.value=$.state.directional,ce.directionalLightShadows.value=$.state.directionalShadow,ce.spotLights.value=$.state.spot,ce.spotLightShadows.value=$.state.spotShadow,ce.rectAreaLights.value=$.state.rectArea,ce.ltc_1.value=$.state.rectAreaLTC1,ce.ltc_2.value=$.state.rectAreaLTC2,ce.pointLights.value=$.state.point,ce.pointLightShadows.value=$.state.pointShadow,ce.hemisphereLights.value=$.state.hemi,ce.sunShadowMatrix.value=$.state.sunShadowMatrix,ce.sunShadowCascade.value=$.state.sunShadowCascade,ce.directionalShadowMatrix.value=$.state.directionalShadowMatrix,ce.spotLightMatrix.value=$.state.spotLightMatrix,ce.spotLightMap.value=$.state.spotLightMap,ce.pointShadowMatrix.value=$.state.pointShadowMatrix),Z.numLightProbeGrids=We(R.state.lightProbeGridArray),Z.currentProgram=Tn,Z.uniformsList=null,Tn}function Zi(w,k,et,Z,$){let zt=ye.get(w),ee=zt.currentProgram.id+","+Z+","+$,It=zt.programVariants.get(ee);return It===void 0?(It=Yi(w,k,et),zt.programVariants.set(ee,It)):(zt.currentProgram=It,zt.uniformsList=null,zt.outputColorSpace=Z,zt.toneMapping=$),It}function vr(w){if(w.uniformsList===null){let k=w.currentProgram.getUniforms();w.uniformsList=jo.seqWithValue(k.seq,w.uniforms)}return w.uniformsList}function _s(w,k){let et=ye.get(w);et.outputColorSpace=k.outputColorSpace,et.batching=k.batching,et.batchingColor=k.batchingColor,et.instancing=k.instancing,et.instancingColor=k.instancingColor,et.instancingMorph=k.instancingMorph,et.skinning=k.skinning,et.morphTargets=k.morphTargets,et.morphNormals=k.morphNormals,et.morphColors=k.morphColors,et.morphTargetsCount=k.morphTargetsCount,et.numClippingPlanes=k.numClippingPlanes,et.numIntersection=k.numClipIntersection,et.vertexAlphas=k.vertexAlphas,et.vertexTangents=k.vertexTangents,et.toneMapping=k.toneMapping}function Vs(w,k,et,Z,$){k.isScene!==!0&&(k=Gn),ve.resetTextureUnits();let zt=k.fog,ee=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?k.environment:null,It=mt===null?b.outputColorSpace:mt.isXRRenderTarget===!0?mt.texture.colorSpace:Pn.workingColorSpace,ne=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,_e=A.get(Z.envMap||ee,ne),Xe=Z.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,Tn=!!et.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),ce=!!et.morphAttributes.position,on=!!et.morphAttributes.normal,Ue=!!et.morphAttributes.color,Dt=Zs;Z.toneMapped&&(mt===null||mt.isXRRenderTarget===!0)&&(Dt=b.toneMapping);let Et=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,ze=Et!==void 0?Et.length:0,Ft=ye.get(Z),Oe=R.state.lights;if(gn===!0&&(Vn===!0||w!==nt)){let Hn=w===nt&&Z.id===j;lt.setState(Z,w,Hn)}let Jt=!1,Fi=!1;Z.version===Ft.__version?Ft.needsLights&&Ft.lightsStateVersion!==Oe.state.version||$.isBatchedMesh&&Ft.batching===!1||!$.isBatchedMesh&&Ft.batching===!0||$.isBatchedMesh&&Ft.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Ft.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Ft.instancing===!1||!$.isInstancedMesh&&Ft.instancing===!0||$.isSkinnedMesh&&Ft.skinning===!1||!$.isSkinnedMesh&&Ft.skinning===!0||$.isInstancedMesh&&Ft.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Ft.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Ft.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Ft.instancingMorph===!1&&$.morphTexture!==null||Ft.envMap!==_e||Z.fog===!0&&Ft.fog!==zt||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==lt.numPlanes||Ft.numIntersection!==lt.numIntersection)||Ft.vertexAlphas!==Xe||Ft.vertexTangents!==Tn||Ft.morphTargets!==ce||Ft.morphNormals!==on||Ft.morphColors!==Ue||Ft.morphTargetsCount!==ze||Ft.numLightProbeGrids!==We(R.state.lightProbeGridArray)?Jt=!0:(Ft.outputColorSpace!==It||Ft.toneMapping!==Dt)&&(Fi=!0):(Jt=!0,Ft.__version=Z.version);let jn=Ft.currentProgram;(Jt===!0||Fi===!0)&&(jn=Fi===!0?Zi(Z,k,$,It,Dt):Yi(Z,k,$),G&&Z.isNodeMaterial&&G.onUpdateProgram(Z,jn,Ft));let tr=!1,vs=!1,Ps=!1,xn=jn.getUniforms(),ni=Ft.uniforms;if(rt.useProgram(jn.program)&&(tr=!0,vs=!0,Ps=!0),Z.id!==j&&(j=Z.id,vs=!0),tr||nt!==w){rt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),xn.setValue(I,"projectionMatrix",w.projectionMatrix),xn.setValue(I,"viewMatrix",w.matrixWorldInverse);let ai=xn.map.cameraPosition;ai!==void 0&&ai.setValue(I,ei.setFromMatrixPosition(w.matrixWorld)),Bt.logarithmicDepthBuffer&&xn.setValue(I,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&xn.setValue(I,"isOrthographic",w.isOrthographicCamera===!0),nt!==w&&(nt=w,vs=!0,Ps=!0)}if(Ft.needsLights&&(Oe.state.sunShadowMap.length>0&&xn.setValue(I,"sunShadowMap",Oe.state.sunShadowMap,ve),Oe.state.directionalShadowMap.length>0&&xn.setValue(I,"directionalShadowMap",Oe.state.directionalShadowMap,ve),Oe.state.spotShadowMap.length>0&&xn.setValue(I,"spotShadowMap",Oe.state.spotShadowMap,ve),Oe.state.pointShadowMap.length>0&&xn.setValue(I,"pointShadowMap",Oe.state.pointShadowMap,ve)),$.isSkinnedMesh){xn.setOptional(I,$,"bindMatrix"),xn.setOptional(I,$,"bindMatrixInverse");let Hn=$.skeleton;Hn&&(Hn.boneTexture===null&&Hn.computeBoneTexture(),xn.setValue(I,"boneTexture",Hn.boneTexture,ve))}$.isBatchedMesh&&(xn.setOptional(I,$,"batchingTexture"),xn.setValue(I,"batchingTexture",$._matricesTexture,ve),xn.setOptional(I,$,"batchingIdTexture"),xn.setValue(I,"batchingIdTexture",$._indirectTexture,ve),xn.setOptional(I,$,"batchingColorTexture"),$._colorsTexture!==null&&xn.setValue(I,"batchingColorTexture",$._colorsTexture,ve));let re=et.morphAttributes;if((re.position!==void 0||re.normal!==void 0||re.color!==void 0)&&st.update($,et,jn),(vs||Ft.receiveShadow!==$.receiveShadow)&&(Ft.receiveShadow=$.receiveShadow,xn.setValue(I,"receiveShadow",$.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&k.environment!==null&&(ni.envMapIntensity.value=k.environmentIntensity),ni.dfgLUT!==void 0&&(ni.dfgLUT.value=gv()),vs){if(xn.setValue(I,"toneMappingExposure",b.toneMappingExposure),Ft.needsLights&&di(ni,Ps),zt&&Z.fog===!0&&Ct.refreshFogUniforms(ni,zt),Ct.refreshMaterialUniforms(ni,Z,Lt,fe,R.state.transmissionRenderTarget[w.id]),Ft.needsLights&&Ft.numLightProbeGrids>0){let Hn=_,ai=0;for(let On of R.state.lightProbeGridArray)On.texture!==null&&(Hn.textures[ai]=On.texture,Hn.min[ai]=On.boundingBox.min,Hn.max[ai]=On.boundingBox.max,Hn.resolution[ai]=On.resolution,ai++);for(let On in Hn)Hn[On].length=ai;ni.probesSH.value=Hn.textures,ni.probesMin.value=Hn.min,ni.probesMax.value=Hn.max,ni.probesResolution.value=Hn.resolution}jo.upload(I,vr(Ft),ni,ve)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(jo.upload(I,vr(Ft),ni,ve),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&xn.setValue(I,"center",$.center),xn.setValue(I,"modelViewMatrix",$.modelViewMatrix),xn.setValue(I,"normalMatrix",$.normalMatrix),xn.setValue(I,"modelMatrix",$.matrixWorld),Z.uniformsGroups!==void 0){let Hn=Z.uniformsGroups;for(let ai=0,On=Hn.length;ai<On;ai++){let xi=Hn[ai];Se.update(xi,jn),Se.bind(xi,jn)}}return jn}function di(w,k){w.ambientLightColor.needsUpdate=k,w.lightProbe.needsUpdate=k,w.sunLights.needsUpdate=k,w.sunLightShadows.needsUpdate=k,w.directionalLights.needsUpdate=k,w.directionalLightShadows.needsUpdate=k,w.pointLights.needsUpdate=k,w.pointLightShadows.needsUpdate=k,w.spotLights.needsUpdate=k,w.spotLightShadows.needsUpdate=k,w.rectAreaLights.needsUpdate=k,w.hemisphereLights.needsUpdate=k}function Ki(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return tt},this.getActiveMipmapLevel=function(){return J},this.getRenderTarget=function(){return mt},this.setRenderTargetTextures=function(w,k,et){let Z=ye.get(w);Z.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),ye.get(w.texture).__webglTexture=k,ye.get(w.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:et,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,k){let et=ye.get(w);et.__webglFramebuffer=k,et.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(w,k=0,et=0){mt=w,tt=k,J=et;let Z=null,$=!1,zt=!1;if(w){let It=ye.get(w);if(It.__useDefaultFramebuffer!==void 0){rt.bindFramebuffer(I.FRAMEBUFFER,It.__webglFramebuffer),ct.copy(w.viewport),te.copy(w.scissor),be=w.scissorTest,rt.viewport(ct),rt.scissor(te),rt.setScissorTest(be),j=-1;return}else if(It.__webglFramebuffer===void 0)ve.setupRenderTarget(w);else if(It.__hasExternalTextures)ve.rebindTextures(w,ye.get(w.texture).__webglTexture,ye.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Xe=w.depthTexture;if(It.__boundDepthTexture!==Xe){if(Xe!==null&&ye.has(Xe)&&(w.width!==Xe.image.width||w.height!==Xe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ve.setupDepthRenderbuffer(w)}}let ne=w.texture;(ne.isData3DTexture||ne.isDataArrayTexture||ne.isCompressedArrayTexture)&&(zt=!0);let _e=ye.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(_e[k])?Z=_e[k][et]:Z=_e[k],$=!0):w.samples>0&&ve.useMultisampledRTT(w)===!1?Z=ye.get(w).__webglMultisampledFramebuffer:Array.isArray(_e)?Z=_e[et]:Z=_e,ct.copy(w.viewport),te.copy(w.scissor),be=w.scissorTest}else ct.copy(we).multiplyScalar(Lt).floor(),te.copy(Je).multiplyScalar(Lt).floor(),be=Nt;if(et!==0&&(Z=H),rt.bindFramebuffer(I.FRAMEBUFFER,Z)&&rt.drawBuffers(w,Z),rt.viewport(ct),rt.scissor(te),rt.setScissorTest(be),$){let It=ye.get(w.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+k,It.__webglTexture,et)}else if(zt){let It=k;for(let ne=0;ne<w.textures.length;ne++){let _e=ye.get(w.textures[ne]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+ne,_e.__webglTexture,et,It)}}else if(w!==null&&et!==0){let It=ye.get(w.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,It.__webglTexture,et)}j=-1};function Hs(w){let k=ye.get(w);return(k.__readFormat!==w.format||k.__readType!==w.type)&&(k.__readFormat=w.format,k.__readType=w.type,k.__formatReadable=Bt.textureFormatReadable(w.format),k.__typeReadable=Bt.textureTypeReadable(w.type)),k}this.readRenderTargetPixels=function(w,k,et,Z,$,zt,ee,It=0){if(!(w&&w.isWebGLRenderTarget)){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ne=ye.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ee!==void 0&&(ne=ne[ee],Array.isArray(ne)&&(ne=ne[0])),ne){rt.bindFramebuffer(I.FRAMEBUFFER,ne);try{let _e=w.textures[It],Xe=_e.format,Tn=_e.type;w.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+It);let ce=Hs(_e);if(ce.__formatReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ce.__typeReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=w.width-Z&&et>=0&&et<=w.height-$&&I.readPixels(k,et,Z,$,wt.convert(Xe),wt.convert(Tn),zt)}finally{let _e=mt!==null?ye.get(mt).__webglFramebuffer:null;rt.bindFramebuffer(I.FRAMEBUFFER,_e)}}},this.readRenderTargetPixelsAsync=async function(w,k,et,Z,$,zt,ee,It=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ne=ye.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ee!==void 0&&(ne=ne[ee],Array.isArray(ne)&&(ne=ne[0])),ne)if(k>=0&&k<=w.width-Z&&et>=0&&et<=w.height-$){rt.bindFramebuffer(I.FRAMEBUFFER,ne);let _e=w.textures[It],Xe=_e.format,Tn=_e.type;w.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+It);let ce=Hs(_e);if(ce.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ce.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let on=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,on),I.bufferData(I.PIXEL_PACK_BUFFER,zt.byteLength,I.STREAM_READ),I.readPixels(k,et,Z,$,wt.convert(Xe),wt.convert(Tn),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null);let Ue=mt!==null?ye.get(mt).__webglFramebuffer:null;rt.bindFramebuffer(I.FRAMEBUFFER,Ue);let Dt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Ef(I,Dt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,on),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,zt),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(on),I.deleteSync(Dt),zt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,k=null,et=0){let Z=Math.pow(2,-et),$=Math.floor(w.image.width*Z),zt=Math.floor(w.image.height*Z),ee=k!==null?k.x:0,It=k!==null?k.y:0;ve.setTexture2D(w,0),I.copyTexSubImage2D(I.TEXTURE_2D,et,0,0,ee,It,$,zt),rt.unbindTexture()},this.copyTextureToTexture=function(w,k,et=null,Z=null,$=0,zt=0){let ee,It,ne,_e,Xe,Tn,ce,on,Ue,Dt=w.isCompressedTexture?w.mipmaps[zt]:w.image;if(et!==null)ee=et.max.x-et.min.x,It=et.max.y-et.min.y,ne=et.isBox3?et.max.z-et.min.z:1,_e=et.min.x,Xe=et.min.y,Tn=et.isBox3?et.min.z:0;else{let xn=Math.pow(2,-$);ee=Math.floor(Dt.width*xn),It=Math.floor(Dt.height*xn),w.isDataArrayTexture?ne=Dt.depth:w.isData3DTexture?ne=Math.floor(Dt.depth*xn):ne=1,_e=0,Xe=0,Tn=0}Z!==null?(ce=Z.x,on=Z.y,Ue=Z.z):(ce=0,on=0,Ue=0);let Et=wt.convert(k.format),ze=wt.convert(k.type),Ft;k.isData3DTexture?(ve.setTexture3D(k,0),Ft=I.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(ve.setTexture2DArray(k,0),Ft=I.TEXTURE_2D_ARRAY):(ve.setTexture2D(k,0),Ft=I.TEXTURE_2D),rt.activeTexture(I.TEXTURE0),rt.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,k.flipY),rt.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),rt.pixelStorei(I.UNPACK_ALIGNMENT,k.unpackAlignment);let Oe=rt.getParameter(I.UNPACK_ROW_LENGTH),Jt=rt.getParameter(I.UNPACK_IMAGE_HEIGHT),Fi=rt.getParameter(I.UNPACK_SKIP_PIXELS),jn=rt.getParameter(I.UNPACK_SKIP_ROWS),tr=rt.getParameter(I.UNPACK_SKIP_IMAGES);rt.pixelStorei(I.UNPACK_ROW_LENGTH,Dt.width),rt.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Dt.height),rt.pixelStorei(I.UNPACK_SKIP_PIXELS,_e),rt.pixelStorei(I.UNPACK_SKIP_ROWS,Xe),rt.pixelStorei(I.UNPACK_SKIP_IMAGES,Tn);let vs=w.isDataArrayTexture||w.isData3DTexture,Ps=k.isDataArrayTexture||k.isData3DTexture;if(w.isDepthTexture){let xn=ye.get(w),ni=ye.get(k),re=ye.get(xn.__renderTarget),Hn=ye.get(ni.__renderTarget);rt.bindFramebuffer(I.READ_FRAMEBUFFER,re.__webglFramebuffer),rt.bindFramebuffer(I.DRAW_FRAMEBUFFER,Hn.__webglFramebuffer);for(let ai=0;ai<ne;ai++)vs&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ye.get(w).__webglTexture,$,Tn+ai),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ye.get(k).__webglTexture,zt,Ue+ai)),I.blitFramebuffer(_e,Xe,_e+ee,Xe+It,ce,on,ce+ee,on+It,I.DEPTH_BUFFER_BIT,I.NEAREST);rt.bindFramebuffer(I.READ_FRAMEBUFFER,null),rt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if($!==0||w.isRenderTargetTexture||ye.has(w)){let xn=ye.get(w),ni=ye.get(k);rt.bindFramebuffer(I.READ_FRAMEBUFFER,L),rt.bindFramebuffer(I.DRAW_FRAMEBUFFER,q);for(let re=0;re<ne;re++)vs?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,xn.__webglTexture,$,Tn+re):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,xn.__webglTexture,$),Ps?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ni.__webglTexture,zt,Ue+re):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ni.__webglTexture,zt),$!==0?I.blitFramebuffer(_e,Xe,_e+ee,Xe+It,ce,on,ce+ee,on+It,I.COLOR_BUFFER_BIT,I.NEAREST):Ps?I.copyTexSubImage3D(Ft,zt,ce,on,Ue+re,_e,Xe,ee,It):I.copyTexSubImage2D(Ft,zt,ce,on,_e,Xe,ee,It);rt.bindFramebuffer(I.READ_FRAMEBUFFER,null),rt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Ps?w.isDataTexture||w.isData3DTexture?I.texSubImage3D(Ft,zt,ce,on,Ue,ee,It,ne,Et,ze,Dt.data):k.isCompressedArrayTexture?I.compressedTexSubImage3D(Ft,zt,ce,on,Ue,ee,It,ne,Et,Dt.data):I.texSubImage3D(Ft,zt,ce,on,Ue,ee,It,ne,Et,ze,Dt):w.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,zt,ce,on,ee,It,Et,ze,Dt.data):w.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,zt,ce,on,Dt.width,Dt.height,Et,Dt.data):I.texSubImage2D(I.TEXTURE_2D,zt,ce,on,ee,It,Et,ze,Dt);rt.pixelStorei(I.UNPACK_ROW_LENGTH,Oe),rt.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Jt),rt.pixelStorei(I.UNPACK_SKIP_PIXELS,Fi),rt.pixelStorei(I.UNPACK_SKIP_ROWS,jn),rt.pixelStorei(I.UNPACK_SKIP_IMAGES,tr),zt===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&I.generateMipmap(Ft),rt.unbindTexture()},this.initRenderTarget=function(w){ye.get(w).__webglFramebuffer===void 0&&ve.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?ve.setTextureCube(w,0):w.isData3DTexture?ve.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?ve.setTexture2DArray(w,0):ve.setTexture2D(w,0),rt.unbindTexture()},this.resetState=function(){tt=0,J=0,mt=null,rt.reset(),Ut.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Pn._getDrawingBufferColorSpace(t),e.unpackColorSpace=Pn._getUnpackColorSpace()}};var cp={type:"change"},id={type:"start"},up={type:"end"},_h=new Tr,hp=new ji,xv=Math.cos(70*ti.DEG2RAD),Ci=new P,ls=2*Math.PI,Zn={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},nd=1e-6,vh=class extends Va{constructor(t,e=null){super(t,e),this.state=Zn.NONE,this.target=new P,this.cursor=new P,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Lr.ROTATE,MIDDLE:Lr.DOLLY,RIGHT:Lr.PAN},this.touches={ONE:Nr.ROTATE,TWO:Nr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new P,this._lastQuaternion=new bi,this._lastTargetPosition=new P,this._quat=new bi().setFromUnitVectors(t.up,new P(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new pr,this._sphericalDelta=new pr,this._scale=1,this._panOffset=new P,this._rotateStart=new Qt,this._rotateEnd=new Qt,this._rotateDelta=new Qt,this._panStart=new Qt,this._panEnd=new Qt,this._panDelta=new Qt,this._dollyStart=new Qt,this._dollyEnd=new Qt,this._dollyDelta=new Qt,this._dollyDirection=new P,this._mouse=new Qt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=vv.bind(this),this._onPointerDown=_v.bind(this),this._onPointerUp=yv.bind(this),this._onContextMenu=Av.bind(this),this._onMouseWheel=bv.bind(this),this._onKeyDown=wv.bind(this),this._onTouchStart=Ev.bind(this),this._onTouchMove=Tv.bind(this),this._onMouseDown=Mv.bind(this),this._onMouseMove=Sv.bind(this),this._interceptControlDown=Cv.bind(this),this._interceptControlUp=Rv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Zn.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(cp),this.update(),this.state=Zn.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Ci.copy(e).sub(this.target),Ci.applyQuaternion(this._quat),this._spherical.setFromVector3(Ci),this.autoRotate&&this.state===Zn.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=ls:n>Math.PI&&(n-=ls),s<-Math.PI?s+=ls:s>Math.PI&&(s-=ls),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Ci.setFromSpherical(this._spherical),Ci.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ci),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Ci.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new P(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new P(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=Ci.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(_h.origin.copy(this.object.position),_h.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(_h.direction))<xv?this.object.lookAt(this.target):(hp.setFromNormalAndCoplanarPoint(this.object.up,this.target),_h.intersectPlane(hp,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>nd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>nd||this._lastTargetPosition.distanceToSquared(this.target)>nd?(this.dispatchEvent(cp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?ls/60*this.autoRotateSpeed*t:ls/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ci.setFromMatrixColumn(e,0),Ci.multiplyScalar(-t),this._panOffset.add(Ci)}_panUp(t,e){this.screenSpacePanning===!0?Ci.setFromMatrixColumn(e,1):(Ci.setFromMatrixColumn(e,0),Ci.crossVectors(this.object.up,Ci)),Ci.multiplyScalar(t),this._panOffset.add(Ci)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Ci.copy(s).sub(this.target);let r=Ci.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(ls*this._rotateDelta.x/e.clientHeight),this._rotateUp(ls*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(ls*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-ls*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(ls*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-ls*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(ls*this._rotateDelta.x/e.clientHeight),this._rotateUp(ls*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Qt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function _v(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function vv(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function yv(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(up),this.state=Zn.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Mv(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Lr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Zn.DOLLY;break;case Lr.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Zn.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Zn.ROTATE}break;case Lr.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Zn.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Zn.PAN}break;default:this.state=Zn.NONE}this.state!==Zn.NONE&&this.dispatchEvent(id)}function Sv(i){switch(this.state){case Zn.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Zn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Zn.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function bv(i){this.enabled===!1||this.enableZoom===!1||this.state!==Zn.NONE||(i.preventDefault(),this.dispatchEvent(id),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(up))}function wv(i){this.enabled!==!1&&this._handleKeyDown(i)}function Ev(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Nr.ROTATE:if(this.enableRotate===!1){this.state=Zn.NONE;break}this._handleTouchStartRotate(i),this.state=Zn.TOUCH_ROTATE;break;case Nr.PAN:if(this.enablePan===!1){this.state=Zn.NONE;break}this._handleTouchStartPan(i),this.state=Zn.TOUCH_PAN;break;default:this.state=Zn.NONE}break;case 2:switch(this.touches.TWO){case Nr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Zn.TOUCH_DOLLY_PAN;break;case Nr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Zn.TOUCH_DOLLY_ROTATE;break;default:this.state=Zn.NONE}break;default:this.state=Zn.NONE}this.state!==Zn.NONE&&this.dispatchEvent(id)}function Tv(i){switch(this._trackPointer(i),this.state){case Zn.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Zn.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Zn.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Zn.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Zn.NONE}}function Av(i){this.enabled!==!1&&i.preventDefault()}function Cv(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Rv(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function hl(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Yn;c.morphTargetsRelative=a;let l=0;for(let h=0;h<i.length;++h){let p=i[h],u=0,d=0;if(e!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let x in p.attributes){if(!n.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+x+'" attribute exists among all geometries, or in none of them.'),null;r[x]===void 0&&(r[x]=[]),r[x].push(p.attributes[x]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let x in p.morphAttributes){if(!s.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(p.morphAttributes[x].length!==i[0].morphAttributes[x].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+x+'" morph attribute.'),null;o[x]===void 0&&(o[x]=[]),o[x].push(p.morphAttributes[x]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let x;if(e)x=p.index.count;else if(p.attributes.position!==void 0)x=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,x,h),l+=x}}if(e){let h=0,p=[];for(let u=0;u<i.length;++u){let d=i[u].index;for(let x=0;x<d.count;++x)p.push(d.getX(x)+h);h+=i[u].attributes.position.count}c.setIndex(p)}for(let h in r){let p=dp(r[h]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,p)}for(let h in o){let p=o[h][0].length;if(p!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<p;++u){let d=[];for(let y=0;y<o[h].length;++y)d.push(o[h][y][u]);let x=dp(d);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(x)}}}return c}function dp(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new rs(o,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let p=c/e;for(let u=0,d=h.count;u<d;u++)for(let x=0;x<e;x++){let y=h.getComponent(u,x);a.setComponent(u+p,x,y)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function $s(i){let t=Math.sin(i*127.1+311.7)*43758.5453;return t-Math.floor(t)}function zr(i){let t=i>>>0||1;return()=>(t=t*16807%2147483647)/2147483647}function ul(i,t,e,n){let s=i.attributes.position.count,r=new Float32Array(s*3),o=i.attributes.position;for(let a=0;a<s;a++){let c=1+($s(a*3.1+n+o.getY(a)*7)-.5)*e;r[a*3]=t.r*c,r[a*3+1]=t.g*c,r[a*3+2]=t.b*c}return i.setAttribute("color",new je(r,3)),i}function no(i){let t=i.index?i.toNonIndexed():i;return t.attributes.uv||t.setAttribute("uv",new je(new Float32Array(t.attributes.position.count*2),2)),t}function sd(i){let t=zr(i*977+13),e=[],n=new Fn(.018,.03,.22,6,1);n.translate(0,.11,0),e.push(ul(no(n),new Pt("#4A3A2E"),.2,i));let s=8;for(let o=0;o<s;o++){let a=o/(s-1),c=.27*(1-a*.86)*(.9+t()*.2),l=.2*(1-a*.35),h=new Kr(c,l,11,2,!0),p=h.attributes.position;for(let d=0;d<p.count;d++){let x=p.getY(d);if(x<l/2-.001){let y=p.getX(d),f=p.getZ(d),m=Math.atan2(f,y),M=1+($s(m*5.3+o*17+i)-.5)*.45;p.setX(d,y*M),p.setZ(d,f*M),p.setY(d,x-(x<-l/2+.001?.035*M:0))}}h.rotateY(t()*6.28),h.translate((t()-.5)*.01,.16+a*.72+l/2,(t()-.5)*.01),h.computeVertexNormals();let u=new Pt("#2E4536").lerp(new Pt("#3D5A45"),a*.6);e.push(ul(no(h),u,.22,i+o))}let r=hl(e);return r.computeBoundingSphere(),r}function fp(i){let t=zr(i*31+7),e=[],n=new Fn(.022,.04,.78,7,14);n.translate(0,.39,0);let s=n.attributes.position,r=[];for(let o=0;o<s.count;o++){let a=s.getY(o),c=Math.atan2(s.getZ(o),s.getX(o)),h=$s(Math.floor(a*26)*3.7+Math.floor((c+3.2)*1.4)*11+i)>.8||a<.05?.16:.9+$s(o+i)*.06;r.push(h,h*.985,h*.96)}n.setAttribute("color",new je(r,3)),e.push(no(n));for(let o=0;o<3;o++){let a=new Fn(.006,.012,.28,5,1);a.translate(0,.14,0),a.rotateZ(.7+t()*.3),a.rotateY(o*2.1+t()),a.translate(0,.42+o*.1,0),e.push(ul(no(a),new Pt("#D9D4CA"),.2,i+o))}return hl(e)}function yh(i,t,e,n,s){let r=zr(i*53+3),o=[];for(let a=0;a<t;a++){let c=new Ho(n*(.7+r()*.45),1),l=c.attributes.position;for(let u=0;u<l.count;u++){let d=1+($s(l.getX(u)*13+l.getY(u)*7+l.getZ(u)*5+a+i)-.5)*.35;l.setXYZ(u,l.getX(u)*d,l.getY(u)*d*.9,l.getZ(u)*d)}let h=r()*6.28,p=e*Math.sqrt(r());c.translate(Math.cos(h)*p,s+r()*e*1.3,Math.sin(h)*p),c.computeVertexNormals(),o.push(ul(no(c),new Pt(1,1,1),.25,i+a))}return hl(o)}function pp(){let i=new Oi(.075,.2,1,3),t=i.attributes.position;for(let e=0;e<t.count;e++){let n=(t.getY(e)+.1)/.2;t.setX(e,t.getX(e)*(1-n*.85)),t.setZ(e,n*n*.05),t.setY(e,n*.2)}return i.computeVertexNormals(),i}function rd(i,t,e,n,s){let r=[],o=[],a=zr(n);for(let l=0;l<=s;l++){let h=l/s*Math.PI*2,p=Math.sin(h*3+n)*.5+Math.sin(h*7.3+n*2)*.3,u=(l%2?.35:1)*(.6+a()*.6),d=t+p*e+u*e*.9,x=Math.cos(h)*i,y=Math.sin(h)*i;r.push(x,-4,y,x,d,y)}for(let l=0;l<s;l++){let h=l*2;o.push(h,h+1,h+2,h+1,h+3,h+2)}let c=new Yn;return c.setAttribute("position",new je(r,3)),c.setIndex(o),c.computeVertexNormals(),c}function mp(i){let t=zr(i*71+5),e=[],n=new P(0,1,0),s=new Pt("#E4E8EC"),r=new Pt("#6E655E"),o=new Pt("#F4F6F8"),a=(l,h,p,u,d)=>{let x=new P().subVectors(h,l),y=x.length(),f=new Fn(u,p,y,5,1,!0);f.translate(0,y/2,0);let m=new P().copy(x).normalize(),M=new P().crossVectors(n,m),T=Math.acos(ti.clamp(n.dot(m),-1,1));M.lengthSq()>1e-8&&f.applyMatrix4(new ln().makeRotationAxis(M.normalize(),T)),f.translate(l.x,l.y,l.z);let _=f.attributes.position,C=[];for(let R=0;R<_.count;R++){let g=ti.clamp((_.getY(R)-l.y)/Math.max(.001,h.y-l.y+.001),0,1),v=d.clone().lerp(s,.35+g*.6);C.push(v.r,v.g,v.b)}f.setAttribute("color",new je(C,3)),e.push(no(f))},c=4;for(let l=0;l<c;l++){let h=l/c*Math.PI*2+t()*.6,p=new P(0,.46+l*.05,0),u=new P(Math.cos(h)*.2,.86+t()*.1,Math.sin(h)*.2);a(p,u,.011,.004,r);for(let d=0;d<9;d++){let x=.25+d/9*.7,y=new P().lerpVectors(p,u,x),f=h+(t()-.5)*2.2,m=.09+t()*.1,M=new P(y.x+Math.cos(f)*m,y.y+.03+t()*.09,y.z+Math.sin(f)*m);a(y,M,.0045,.0015,r);let T=new P(M.x+Math.cos(f)*.03,M.y-.08-t()*.06,M.z+Math.sin(f)*.03);if(a(M,T,.0016,8e-4,r),d%3===1){let _=new Ho(.018+t()*.012,0);_.scale(1.4,.6,1.4),_.translate(y.x,y.y+.012,y.z),e.push(ul(no(_),o,.04,d))}}}return hl(e)}var Pv=i=>i<=0?0:i>=1?1:i*i*(3-2*i),io=(i,t,e)=>Pv((i-t)/(e-t)),Mh=(i,t,e)=>i+(t-i)*e,gp=[.55,-.75,-2.05,-3.35];function xp(i,t){let e={crane:new Gt({color:new Pt("#FFC014"),roughness:.45,metalness:.25}),cab:new Gt({color:new Pt("#ECEBE6"),roughness:.35,metalness:.2}),dark:new Gt({color:new Pt("#26282C"),roughness:.6,metalness:.3}),tyre:new Gt({color:new Pt("#1C1D20"),roughness:.9}),rim:new Gt({color:new Pt("#B9BDC3"),roughness:.3,metalness:.8}),glass:new Gt({color:new Pt("#3A4A58"),roughness:.05,metalness:.7}),bed:new Gt({color:new Pt("#6F7378"),roughness:.7,metalness:.3}),wood:new Gt({color:new Pt("#9B7350"),roughness:.85}),light:new Gt({color:new Pt("#FFF6DC"),emissive:new Pt("#FFE7B0"),emissiveIntensity:.6}),stripe:new Gt({color:new Pt("#D9442E"),roughness:.6}),cable:new Gt({color:new Pt("#2A2A2A"),roughness:.6})},n=(H,L,q,tt,J,mt,j,nt)=>{let ct=new Be(new Ne(H,L,q),j);return ct.position.set(tt,J,mt),ct.castShadow=ct.receiveShadow=!0,(nt||r).add(ct),ct},s=new Ze,r=new Ze;s.add(r),n(1,.28,8.2,0,.82,-.2,e.dark),n(2.35,1.45,1.75,0,1.75,3.25,e.cab),n(2.35,.35,1.85,0,1,3.3,e.dark),n(2.2,.62,.05,0,2.05,4.14,e.glass),n(.05,.5,1,1.18,2.1,3.35,e.glass),n(.05,.5,1,-1.18,2.1,3.35,e.glass),n(2,.32,.06,0,1.25,4.16,e.dark),n(2.45,.22,.25,0,.82,4.2,e.dark),n(.3,.14,.05,-.85,1.12,4.18,e.light),n(.3,.14,.05,.85,1.12,4.18,e.light),n(2.35,.08,1.75,0,2.5,3.25,e.crane),n(.06,.3,.2,1.3,2.2,3.9,e.dark),n(.06,.3,.2,-1.3,2.2,3.9,e.dark),n(2.4,.16,5.7,0,1.22,-1.55,e.bed);for(let H of[-1,1])n(.06,.42,5.7,H*1.17,1.5,-1.55,e.bed);n(2.4,.42,.06,0,1.5,-4.38,e.bed),n(2.4,.06,.06,0,1.72,-4.38,e.stripe);let o=[];for(let H of[3.2,-2.1,-3.45])for(let L of[-1,1]){let q=new Ze;q.position.set(L*1.05,.52,H);let tt=new Be(new Fn(.52,.52,.36,18),e.tyre);tt.rotation.z=Math.PI/2,tt.castShadow=!0;let J=new Be(new Fn(.28,.28,.38,10),e.rim);J.rotation.z=Math.PI/2,q.add(tt,J),r.add(q),o.push(q)}let a=gp.map(H=>{let L=dl(e.wood,i,t);return L.position.set(0,1.3,H),r.add(L),L}),c=[];for(let H of[-1,1]){let L=new Ze;L.position.set(0,.9,1.95);let q=new Be(new Ne(1.3,.2,.24),e.crane);q.position.x=H*.65,q.castShadow=!0;let tt=new Be(new Ne(.14,.9,.14),e.crane);tt.position.set(H*1.25,-.45,0);let J=new Be(new Ne(.42,.06,.42),e.dark);J.position.set(H*1.25,-.88,0);let mt=new Be(new Ne(.32,.21,.05),e.stripe);mt.position.set(H*1.2,0,.13),L.add(q,tt,J,mt),L.userData.sx=H,L.userData.leg=tt,L.userData.pad=J,r.add(L),c.push(L)}let l=new Ze;l.position.set(0,1.35,2.15),r.add(l),n(.9,.35,.9,0,.17,0,e.crane,l);let h=new Be(new Fn(.2,.26,1.3,14),e.crane);h.position.y=.95,h.castShadow=!0,l.add(h);let p=1.55,u=new Ze;u.position.set(0,p,0),l.add(u);let d=new Be(new Ne(.26,.3,3.6),e.crane);d.position.z=-1.8,d.castShadow=!0,u.add(d);let x=new Ze;x.position.z=-3.4,u.add(x);let y=new Be(new Ne(.18,.2,4.4),e.crane);y.position.z=-.2,y.castShadow=!0,x.add(y);let f=2.4,m=new Ze;m.position.z=-f,x.add(m);let M=new Ze;m.add(M);let T=new Be(new Ne(.025,1,.025),e.cable);M.add(T);let _=new Be(new Ne(.16,.22,.12),e.dark);M.add(_);let C=new Ze;M.add(C);let R=new Be(new Fn(.06,.06,1.2,8),e.rim);R.castShadow=!0,l.add(R);let g=0;function v(H,L,q,tt){s.visible=H>.001&&L<.999;let J=1-io(H,0,.65)+io(L,.4,1),mt=q-J*(q-tt);s.position.z=mt,o.forEach(nt=>nt.rotation.x=-mt/.52);let j=io(H,.65,1)*(1-io(L,0,.4));return c.forEach(nt=>{let ct=io(j,0,.5);nt.position.x=nt.userData.sx*.95*ct,nt.userData.leg.scale.y=.2+.8*io(j,.3,.6),nt.userData.leg.position.y=-.45*nt.userData.leg.scale.y,nt.userData.pad.position.y=-.9*nt.userData.leg.scale.y+.02}),g=io(j,.4,1),g}let F=new P,b=new P;function B(H,L,q){s.updateMatrixWorld(!0),l.updateMatrixWorld(!0);let tt=0,J=ti.degToRad(3),mt=0,j=.35;if(H){F.copy(H),r.worldToLocal(F),b.set(l.position.x,l.position.y+p,l.position.z);let be=F.x-b.x,it=F.z-b.z;tt=Math.atan2(-be,-it);let ut=Math.max(.5,Math.hypot(be,it)),jt=F.y+L-b.y,fe=Math.hypot(ut,Math.max(.3,jt));mt=ti.clamp(fe-(3.4+f),0,2);let Lt=3.4+f+mt;J=Math.atan2(Math.max(.3,jt),ut),fe>Lt&&(J=Math.acos(Math.min(1,ut/Lt)));let Pe=b.y+Math.sin(J)*Lt;j=Math.max(.3,Pe-F.y)}let nt=q;l.rotation.y=Mh(0,tt,nt),u.rotation.x=Mh(ti.degToRad(3),J,nt);let ct=Mh(0,mt,nt);x.position.z=-3.4-ct;let te=Mh(.35,j,nt);M.rotation.x=-u.rotation.x,T.scale.y=te,T.position.y=-te/2,_.position.y=-te-.08,C.position.y=-te-.2,R.position.set(0,1.1+Math.sin(u.rotation.x)*.6,-.55),R.rotation.x=-.6+u.rotation.x*.7}let G=new P;return{group:s,pose:v,aim:B,sling:C,setCargo(H){a.forEach((L,q)=>L.visible=q<H)},cargoVis(H){a.forEach((L,q)=>L.visible=H(q))},bedSlot(H,L){return(L||G).set(0,1.3,gp[H]).applyMatrix4((s.updateMatrixWorld(!0),r.matrixWorld))},hookPoint(H){return C.updateWorldMatrix(!0,!1),(H||G).setFromMatrixPosition(C.matrixWorld)},boomPoints(){s.updateMatrixWorld(!0);let H=[];for(let L=0;L<=12;L++){let q=L/12,tt=3.4+f+(-3.4-x.position.z);H.push(new P(0,0,-tt*q).applyMatrix4(u.matrixWorld))}return H}}}function dl(i,t,e){let n=new Ze,s=new Be(new Ne(1.2,.14,1),i);s.position.y=.07,s.castShadow=s.receiveShadow=!0;let r=new Ze;r.position.y=.14,n.add(s,r);let o=new Be(new Ne(1.15,.95,.95),t);o.position.y=.475,o.castShadow=o.receiveShadow=!0;let a=new Be(new Ne(1.2,1,1),e);return a.position.y=.5,r.add(o,a),n.userData.stack=r,n.userData.film=a,n}var gs=(i,t,e)=>i+(t-i)*e,Sh=(i,t,e)=>{let n=t-i;for(;n>Math.PI;)n-=2*Math.PI;for(;n<-Math.PI;)n+=2*Math.PI;return i+n*e},bh=i=>i<0?0:i>1?1:i,kn=i=>(i=bh(i),i*i*(3-2*i)),Mn=(i,t,e)=>bh((i-t)/(e-t)),Sn=i=>new Pt(i),Iv=new P(0,-1,0);function _p(){let i=new Ze;i.name="life";let t=new Vo(.5,1,4,10),e=new Wi(.5,14,10),n=new Fn(.5,.43,1,10,1),s=160,r=new Gt({color:16777215,roughness:.82}),o=new Li(t,r,s),a=new Li(e,r,s),c=new Li(n,r,s);[o,a,c].forEach(E=>{E.instanceMatrix.setUsage(rl),E.frustumCulled=!1,E.castShadow=!0,E.receiveShadow=!0,E.count=0}),i.add(o,a,c);let l={cap:[],sph:[],cyl:[]},h=new ln,p=new ln,u=new bi,d=new ln().makeScale(0,0,0),x=null;function y(E,D,U,K,ht,Mt){let Vt={node:D,off:new P(...U),scl:new P(...K),rot:Mt?new os(...Mt):null,color:Sn(ht),idx:l[E].length,kind:E,owner:x};return l[E].push(Vt),Vt}let f=(E,D,U,K)=>{let ht=new ri;return ht.position.set(D||0,U||0,K||0),E.add(ht),ht};function m(E,D,U,K){let ht=new ri;ht.name=E,i.add(ht),x=ht;let Mt=!!U.kid,Vt=!!U.female,ie=D*U.leg,pt=D*U.head,oe=D*U.neck,Fe=D-ie-oe-1.02*pt,Ie=D*(Mt?.2:Vt?.185:.205),$e=D*(Mt?.13:.12),Ve=f(ht,0,ie,0),Bn=f(Ve,0,0,0);y("sph",Ve,[0,.012*D,0],[Ie*.94,.13*D,$e*1.04],K.bottom),y("cap",Bn,[0,(Fe+.03*D)/2,0],[Ie,(Fe-.03*D)/2,$e],K.top),y("cap",Bn,[0,Fe+oe*.4,0],[.062*D,(oe+.05*D)/2,.062*D],K.skin);let In=f(Bn,0,Fe+oe+pt/2,0);In.rotation.order="YXZ",y("sph",In,[0,0,0],[pt*.95,pt*1.04,pt],K.skin),K.hat?y("sph",In,[0,pt*.18,-pt*.02],[pt*1.08,pt*.78,pt*1.08],K.hat):(y("sph",In,[0,pt*.14,-pt*.07],[pt*1.02,pt*.82,pt*1.07],K.hair),Vt&&y("cap",In,[0,-pt*.25,-pt*.34],[pt*.8,pt*.38,pt*.4],K.hair)),y("sph",In,[0,-pt*.06,pt*.48],[pt*.13,pt*.16,pt*.14],K.skin);for(let z of[-1,1])y("sph",In,[z*pt*.17,pt*.06,pt*.43],[pt*.1,pt*.1,pt*.06],"#2A2220");let Ye=U.arm||1,Re=.19*D*Ye,Dn=.155*D*Ye,Ln=.045*D*Ye,Qn=D*(Mt?.064:.058),Te=Qn*.84,li=[],fi=[];for(let z of[-1,1]){let W=f(Bn,z*(Ie*.42+Qn*.3),Fe*.87,0);y("sph",W,[0,0,0],[Qn*1.15,Qn*1.15,Qn*1.15],K.top),y("cyl",W,[0,-Re/2,0],[Qn,Re,Qn],K.top);let X=f(W,0,-Re,0);y("sph",X,[0,0,0],[Te*1.12,Te*1.12,Te*1.12],K.top),y("cyl",X,[0,-Dn/2,0],[Te,Dn,Te],K.sleeve||K.top),y("sph",X,[0,-(Dn+Ln),0],[.032*D*Ye,.095*D*Ye,.052*D*Ye],K.skin),li.push(W),fi.push(X)}let ii=ie*.5,qt=.04*D,Cn=ie-ii-qt,pn=D*(Mt?.1:.09),Nn=pn*.74,ys=[],zi=[],N=[];for(let z of[-1,1]){let W=f(Ve,z*D*.053,0,0);y("cyl",W,[0,-ii/2,0],[pn,ii,pn],K.bottom);let X=f(W,0,-ii,0);y("sph",X,[0,0,0],[Nn*1.12,Nn*1.12,Nn*1.12],K.bottom),y("cyl",X,[0,-Cn/2,0],[Nn,Cn,Nn],K.bottom);let Ht=f(X,0,-Cn,0),se=.055*D;y("sph",Ht,[0,-qt+se/2,.035*D],[.062*D,se,.16*D],K.shoe),ys.push(W),zi.push(X),N.push(Ht)}return{root:ht,hips:Ve,torso:Bn,head:In,sh:li,el:fi,hip:ys,knee:zi,ank:N,H:D,legL:ie,torsoL:Fe,neckL:oe,headD:pt,tw:Ie,td:$e,U:Re,F:Dn,G:Dn+Ln,T:ii,Sn:Cn,ankleH:qt,kid:Mt,name:E,homeY:ie}}function M(){let E=new ri;E.name="dog",i.add(E),x=E;let D=f(E,0,.36,0),U="#C9974F",K="#8E6532",ht=[];y("cap",D,[0,0,0],[.25,.3,.23],U,[Math.PI/2,0,0]),y("cap",D,[0,.07,.25],[.15,.12,.13],U,[.9,0,0]);let Mt=f(D,0,.16,.36);y("sph",Mt,[0,0,0],[.2,.19,.21],U),y("cap",Mt,[0,-.01,.11],[.1,.07,.09],U,[Math.PI/2,0,0]),y("sph",Mt,[0,.005,.2],[.045,.04,.04],"#1E1A17");for(let oe of[-1,1])y("sph",Mt,[oe*.09,-.02,-.01],[.05,.13,.08],K,[0,0,oe*.2]),ht.push(y("sph",Mt,[oe*.05,.04,.08],[.025,.025,.02],"#1E1A17"));let Vt=f(Mt,0,-.045,.04);y("cap",Vt,[0,0,.07],[.08,.06,.05],U,[Math.PI/2,0,0]);let ie=[];for(let[oe,Fe]of[[-.08,.22],[.08,.22],[-.08,-.2],[.08,-.2]]){let Ie=f(D,oe,-.02,Fe);y("cap",Ie,[0,-.17,0],[.075,.17,.075],U),y("sph",Ie,[0,-.325,.02],[.08,.05,.1],U),ie.push(Ie)}let pt=f(D,0,.06,-.33);return y("cap",pt,[0,.12,-.04],[.06,.13,.06],U,[-.6,0,0]),{root:E,body:D,head:Mt,jaw:Vt,legs:ie,tail:pt,eyes:ht}}let T={dad:m("dad",1.75,{leg:.48,head:.145,neck:.035},{top:"#3D5873",bottom:"#2E3137",skin:"#E2B896",hair:"#4A3528",shoe:"#2A2420"}),mom:m("mom",1.65,{leg:.48,head:.145,neck:.035,female:!0},{top:"#C66B4B",bottom:"#3A3F47",skin:"#EAC4A2",hair:"#6B4430",shoe:"#2A2420"}),kid1:m("kid1",1.3,{leg:.46,head:.17,neck:.03,kid:!0},{top:"#FFC014",bottom:"#33506B",skin:"#EBC6A5",hair:"#7A5636",shoe:"#C23C2A"}),kid2:m("kid2",1,{leg:.42,head:.2,neck:.03,kid:!0,female:!0,arm:.97},{top:"#3E8C86",bottom:"#5B4E7A",skin:"#EBC6A5",hair:"#9A6B3F",shoe:"#F2EEE6"})},_=M(),C=[T.dad,T.mom,T.kid1,T.kid2];for(let E of["cap","sph","cyl"]){let D={cap:o,sph:a,cyl:c}[E];D.count=l[E].length,l[E].forEach(U=>D.setColorAt(U.idx,U.color))}let R=[];C.forEach((E,D)=>{let U=l.sph.find(K=>K.node===E.head&&K.off.y>.1*E.headD);U&&R.push({p:U,base:U.color.clone(),hat:Sn(["#B7392C","#E9E1D2","#2E6E8E","#D94E7A"][D])})});let g={wood:new Gt({color:Sn("#9B7350"),roughness:.8}),cushion:new Gt({color:Sn("#D8D2C6"),roughness:.95}),plaid1:new Gt({color:Sn("#B6463A"),roughness:.95}),plaid2:new Gt({color:Sn("#D9C39A"),roughness:.95}),mug:new Gt({color:Sn("#F2EEE6"),roughness:.5}),snow:new Gt({color:Sn("#F4F6F8"),roughness:.9}),carrot:new Gt({color:Sn("#E2772C"),roughness:.7}),coal:new Gt({color:Sn("#222222"),roughness:.8}),stick:new Gt({color:Sn("#5A4232"),roughness:.9}),soil:new Gt({color:Sn("#4E3B2C"),roughness:1}),pot:new Gt({color:Sn("#B8653F"),roughness:.85}),green:new Gt({color:Sn("#5E8F3E"),roughness:.9}),can:new Gt({color:Sn("#3E8C86"),roughness:.5,metalness:.3}),kite:new Gt({color:Sn("#E8473A"),roughness:.6,side:Ni}),kite2:new Gt({color:Sn("#FFC014"),roughness:.6,side:Ni}),ribbon:new Gt({color:Sn("#3E8CC9"),roughness:.6,side:Ni}),frame:new Gt({color:Sn("#2B2D31"),roughness:.5,metalness:.4}),steel:new Gt({color:Sn("#B9BDC2"),roughness:.35,metalness:.8}),lounger:new Gt({color:Sn("#EDE6D8"),roughness:.9}),book:new Gt({color:Sn("#2E6E8E"),roughness:.8}),page:new Gt({color:Sn("#F7F3EA"),roughness:.9,side:Ni}),grill:new Gt({color:Sn("#1F2124"),roughness:.45,metalness:.5}),coals:new Gt({color:Sn("#3A1A10"),emissive:Sn("#FF6A2A"),emissiveIntensity:.8}),sausage:new Gt({color:Sn("#9E4A2C"),roughness:.55}),frisbee:new Gt({color:Sn("#FF5A3C"),roughness:.5}),glass:new Gt({color:Sn("#1B1D20"),roughness:.1,metalness:.6}),drink:new Gt({color:Sn("#F2C25B"),roughness:.2,transparent:!0,opacity:.85})},v=(E,D,U,K,ht,Mt)=>{let Vt=new Be(E,D);return Vt.position.set(K||0,ht||0,Mt||0),Vt.castShadow=Vt.receiveShadow=!0,(U||i).add(Vt),Vt},F=new Ne(1,1,1),b={winter:new Ze,spring:new Ze,summer:new Ze};Object.values(b).forEach(E=>{E.visible=!1,i.add(E)});let B=b.winter,G=new Ze;B.add(G);let H=.44;v(new Ne(1.9,.2,.8),g.wood,G,0,.2,0),v(new Ne(1.7,.14,.66),g.cushion,G,0,.37,.05),v(new Ne(1.9,.62,.14),g.wood,G,0,.51,-.33),v(new Ne(1.7,.36,.12),g.cushion,G,0,.62,-.21).rotation.x=-.12;for(let E of[-1,1])v(new Ne(.12,.5,.8),g.wood,G,E*.9,.35,0),v(new Ne(.08,.1,.08),g.wood,G,E*.85,.05,.3);let L=12,q=9,tt=[0,1].map(E=>{let D=new Yn;D.setAttribute("position",new je(new Float32Array(L*q*3),3));let U=[];for(let ht=0;ht<L-1;ht++)for(let Mt=0;Mt<q-1;Mt++){let Vt=ht*q+Mt;U.push(Vt,Vt+q,Vt+1,Vt+1,Vt+q,Vt+q+1)}D.setIndex(U);let K=new Be(D,new Gt({color:Sn(E?"#D9C39A":"#B6463A"),roughness:.95,side:Ni}));return K.castShadow=K.receiveShadow=!0,K.frustumCulled=!1,B.add(K),K}),J=[new P,new P,new P,new P];function mt(E,D,U,K,ht){let Mt=E.geometry.attributes.position.array,Vt=D[0].distanceTo(D[1]),ie=D[1].distanceTo(D[2]),pt=Vt+ie;for(let oe=0;oe<L;oe++){let Fe=oe/(L-1)*pt,Ie=Fe<Vt?J[3].lerpVectors(D[0],D[1],Fe/Vt):J[3].lerpVectors(D[1],D[2],(Fe-Vt)/ie);for(let $e=0;$e<q;$e++){let Ve=$e/(q-1)*2-1,Bn=Math.max(0,Math.abs(Ve)-.45)/.55,In=(oe*q+$e)*3;Mt[In]=Ie.x+U.x*Ve*K*.5*(1-Bn*.25),Mt[In+1]=Ie.y-Bn*Bn*ht+Math.cos(Ve*3.1)*.012,Mt[In+2]=Ie.z+U.z*Ve*K*.5*(1-Bn*.25)}}E.geometry.attributes.position.needsUpdate=!0,E.geometry.computeVertexNormals()}let j=[0,1].map(()=>{let E=new Ze;return B.add(E),v(new Fn(.042,.038,.1,12),g.mug,E),v(new Fn(.036,.036,.005,12),g.coal,E,0,.046,0),E}),nt=new Ze;B.add(nt),[[.42,.42],[.31,1.06],[.22,1.52]].forEach(([E,D])=>v(new Wi(E,18,12),g.snow,nt,0,D,0)),v(new Kr(.045,.2,8),g.carrot,nt,0,1.52,.29).rotation.x=Math.PI/2;for(let E of[-1,1])v(new Wi(.028,6,5),g.coal,nt,E*.08,1.6,.19);for(let E of[-1,1]){let D=v(new Fn(.015,.02,.6,5),g.stick,nt,E*.48,1.2,0);D.rotation.z=E*1}v(new Fn(.24,.26,.07,14),g.plaid1,nt,0,1.33,0);let ct=v(new Wi(.065,10,8),g.snow,B),te=[0,1,2].map(()=>v(new Wi(.09,10,7),g.snow,B)),be=b.spring,it=new Ze;be.add(it),v(new Ne(2.2,.16,.6),g.soil,it,0,.08,0),v(new Ne(2.3,.18,.08),g.wood,it,0,.09,.34),v(new Ne(2.3,.18,.08),g.wood,it,0,.09,-.34);for(let E of[-1,1])v(new Ne(.08,.18,.6),g.wood,it,E*1.11,.09,0);let ut=["#F2C14E","#E85D75","#FFFFFF","#B57BD6","#F28C38"],jt=new Li(new Wi(.045,8,6),new Gt({color:16777215,roughness:.7}),30),fe=new Li(new Fn(.008,.01,.16,4),g.green,30);{let E=new ri;for(let D=0;D<30;D++){let U=-1+D%6*.17+D*37%7*.01,K=-.2+Math.floor(D/6)*.1;E.position.set(U,.24,K),E.scale.setScalar(.8+D*13%5*.1),E.updateMatrix(),jt.setMatrixAt(D,E.matrix),jt.setColorAt(D,Sn(ut[D%ut.length])),E.position.set(U,.16,K),E.scale.setScalar(1),E.updateMatrix(),fe.setMatrixAt(D,E.matrix)}it.add(jt,fe)}let Lt=new Fn(.075,.055,.12,10),Pe=[];for(let E=0;E<3;E++){let D=v(Lt,g.pot,be);v(new Wi(.07,8,6),g.green,D,0,.09,0),Pe.push(D)}let An=new Ze;be.add(An),v(new Wi(.06,8,6),g.green,An,0,.07,0),v(new Wi(.035,8,6),new Gt({color:Sn("#E85D75"),roughness:.7}),An,.02,.13,.01),v(new Fn(.05,.04,.05,8),g.soil,An,0,.02,0);let we=new Ze;be.add(we),v(new Fn(.1,.11,.22,12),g.can,we,0,.11,0),v(new Fn(.012,.018,.3,6),g.can,we,.17,.2,0).rotation.z=-.9;{let E=v(new Ne(.02,.03,.16),g.can,we,0,.25,0);E.rotation.z=0}let Je=new Ze;be.add(Je),v(new Fn(.016,.018,.11,8),g.wood,Je,0,0,0),v(new Ne(.065,.12,.012),g.steel,Je,0,-.115,0);let Nt=new Ze;be.add(Nt);{let E=new Yn;E.setAttribute("position",new je([0,.5,0,-.38,0,0,0,-.75,0,0,.5,0,0,-.75,0,.38,0,0],3)),E.computeVertexNormals(),Nt.add(new Be(E,g.kite));let D=new Yn;D.setAttribute("position",new je([0,.5,.01,.38,0,.01,0,0,.01,0,0,.01,-.38,0,.01,0,-.75,.01],3)),D.computeVertexNormals(),Nt.add(new Be(D,g.kite2))}let tn=[];for(let E=0;E<2;E++){let D=new Oi(.07,1.8,1,10);D.translate(0,-.9,0);let U=new Be(D,E?g.kite2:g.ribbon);be.add(U),tn.push(U),D.userData.base=D.attributes.position.array.slice()}let $n=14,gn=new Ra(new Yn().setAttribute("position",new je(new Float32Array($n*3),3)),new Go({color:16119285,transparent:!0,opacity:.85}));gn.frustumCulled=!1,be.add(gn);let Vn=b.summer,cn=new Ze;Vn.add(cn);let ei=.4,Xn=.86;v(new Ne(.62,.07,1.2),g.lounger,cn,0,ei-.035,.35);{let D=v(new Ne(.62,.07,.85),g.lounger,cn);D.rotation.x=Xn,D.position.set(0,ei-.035+Math.sin(Xn)*.85/2,-.25-Math.cos(Xn)*.85/2)}for(let[E,D,U]of[[-.27,.9,ei-.07],[.27,.9,ei-.07],[-.27,-.2,ei-.07],[.27,-.2,ei-.07]])v(new Ne(.05,U,.05),g.frame,cn,E,U/2,D);for(let E of[-.27,.27]){let D=v(new Ne(.04,.04,.66),g.frame,cn,E,.3,-.52);D.rotation.x=-.55}let Gn=new Ze;Vn.add(Gn),v(new Fn(.24,.24,.04,16),g.wood,Gn,0,.5,0),v(new Fn(.03,.04,.5,8),g.frame,Gn,0,.25,0),v(new Fn(.04,.035,.14,10),g.drink,Gn,.06,.59,0);let pe=new Ze;Vn.add(pe);for(let E of[-1,1])v(new Fn(.024,.024,.008,12),g.glass,pe,E*.034,0,0).rotation.x=Math.PI/2;v(new Ne(.03,.006,.006),g.glass,pe,0,.004,0);let hn=new Ze;Vn.add(hn);let I=.15,bt=.22,en=.22;for(let E of[-1,1]){let D=new Ze;hn.add(D),D.rotation.y=-E*en,v(new Ne(I,bt,.006),g.book,D,E*I/2,0,-.012),v(new Ne(I-.008,bt-.01,.016),g.page,D,E*(I/2-.004),0,0)}let Bt=new Ze;hn.add(Bt),v(new Oi(I-.01,bt-.012),g.page,Bt,(I-.01)/2,0,0);let rt=new Ze;Vn.add(rt),v(new Ne(.75,.28,.45),g.grill,rt,0,.82,0),v(new Ne(.7,.03,.4),g.coals,rt,0,.95,0);{let E=v(new Ne(.75,.42,.04),g.grill,rt,0,1.12,.3);E.rotation.x=.55}for(let[E,D]of[[-.32,.18],[.32,.18],[-.32,-.18],[.32,-.18]])v(new Ne(.04,.7,.04),g.grill,rt,E,.35,D);v(new Ne(.75,.02,.4),g.grill,rt,0,.3,0);let Ee=[0,1,2,3].map(E=>{let D=v(new Vo(.018,.11,3,6),g.sausage,Vn);return D.userData.i=E,D}),ye=new Ze;Vn.add(ye);for(let E of[-1,1]){let D=v(new Ne(.012,.006,.34),g.steel,ye,E*.012,0,.17);D.rotation.y=-E*.035}let ve=v(new Fn(.12,.11,.028,18),g.frisbee,Vn),A=new Ze;A.name="car",i.add(A);let S=new Gt({color:Sn("#6F8C9E"),roughness:.38,metalness:.35}),Y=new Gt({color:Sn("#1E2730"),roughness:.08,metalness:.6}),_t=new Gt({color:Sn("#24262A"),roughness:.8}),ft=new Gt({color:Sn("#FFF4D8"),emissive:Sn("#FFE9B8"),emissiveIntensity:.4}),Ct=new Gt({color:Sn("#B3261E"),roughness:.4});v(new Ne(1.72,.55,3.95),S,A,0,.55,0),v(new Ne(1.74,.16,3.99),_t,A,0,.32,0);{let E=v(new Ne(1.6,.06,1.05),S,A,0,.85,1.35);E.rotation.x=.12}v(new Ne(1.56,.5,2.15),Y,A,0,1.06,-.45),v(new Ne(1.6,.07,2),S,A,0,1.33,-.52);for(let E of[-1,1])v(new Ne(.06,.5,.08),S,A,E*.79,1.06,.62),v(new Ne(.06,.5,.1),S,A,E*.79,1.06,-.4),v(new Ne(.06,.5,.12),S,A,E*.79,1.06,-1.48),v(new Ne(.3,.12,.04),ft,A,E*.6,.66,1.98),v(new Ne(.28,.12,.04),Ct,A,E*.62,.72,-1.98);let vt=[];for(let[E,D]of[[-.8,1.25],[.8,1.25],[-.8,-1.25],[.8,-1.25]]){let U=new Ze;U.position.set(E,.32,D),A.add(U),vt.push(U);let K=v(new Fn(.32,.32,.22,16),_t,U);K.rotation.z=Math.PI/2;let ht=v(new Fn(.17,.17,.23,10),g.steel,U);ht.rotation.z=Math.PI/2}A.visible=!1;let at=(()=>{let E=document.createElement("canvas");E.width=E.height=32;let D=E.getContext("2d"),U=D.createRadialGradient(16,16,0,16,16,16);return U.addColorStop(0,"rgba(255,255,255,0.9)"),U.addColorStop(1,"rgba(255,255,255,0)"),D.fillStyle=U,D.fillRect(0,0,32,32),new Rr(E)})();function lt(E,D,U,K){let ht=new Yn;ht.setAttribute("position",new je(new Float32Array(E*3),3));let Mt=new Cr(ht,new fr({size:D,map:at,transparent:!0,opacity:K,depthWrite:!1,color:Sn(U)}));return Mt.frustumCulled=!1,Mt.userData.n=E,Mt}let yt=lt(24,.1,"#FFFFFF",.5);B.add(yt);let O=lt(28,.45,"#D9D6D0",.38);Vn.add(O);let st=null,Q={};function Xt(E){st=E;let D=E.terr,U=D.z1-D.z0;E.roadZ=-(E.Dm/2+12)-3.4,E.famC=new P(E.Wm/2-2.5,0,E.Dm/2+2.2),E.carP=new P(-E.Wm/2+1.5,0,E.roadZ+1.05),mn.clear(),G.position.set(D.x0+1.25,D.y,D.z0+.5),nt.position.set(D.x0+.6,0,D.z1+2.6),te.forEach((K,ht)=>K.position.set(nt.position.x+.55+ht*.16,.07,nt.position.z-.35+ht%2*.13)),it.position.set(D.x0+.9,0,D.z1+.6),Pe.forEach((K,ht)=>K.position.set(it.position.x+1.55+ht*.2,.06,it.position.z+.75+ht%2*.12)),we.position.set(it.position.x-1.45,0,it.position.z+.75),we.rotation.y=2.4,cn.position.set(D.x0+.9,D.y,D.z0+Math.min(.95,U/2-.2)),Gn.position.set(cn.position.x+.75,D.y,cn.position.z+.1),rt.position.set(D.x1-.6,D.y,D.z0+Math.min(1.75,U-.45)),Ee.forEach((K,ht)=>{K.userData.home=new P(rt.position.x-.18+ht*.12,rt.position.y+.985,rt.position.z+.02),K.rotation.set(Math.PI/2,0,0)}),Q.A=new P(D.x0-.6,0,D.z1+3),Q.B=new P(D.x1+2.2,0,D.z1+3.6),Q.dirAB=new P().subVectors(Q.B,Q.A).normalize(),Q.Wt=new P().lerpVectors(Q.A,Q.B,.5).add(new P(0,0,-.6)),Q.Dc=new P().lerpVectors(Q.B,Q.A,.42).add(new P(0,0,.9)),Q.Ad=new P().copy(Q.A).addScaledVector(Q.dirAB,.86)}let wt=new bi,Ut=new os;function Se(E){E.root.rotation.set(0,E.root.rotation.y,0),E.hips.position.set(0,E.homeY,0),E.hips.rotation.set(0,0,0),E.torso.rotation.set(0,0,0),E.head.rotation.set(0,0,0),E.sh.forEach((D,U)=>D.rotation.set(.03,0,(U?1:-1)*.09)),E.el.forEach(D=>D.rotation.set(-.16,0,0)),E.hip.forEach(D=>D.rotation.set(0,0,0)),E.knee.forEach(D=>D.rotation.set(0,0,0)),E.ank.forEach(D=>D.rotation.set(0,0,0))}function De(E,D,U,K,ht){E.root.position.set(D,ht||0,U),E.root.rotation.set(0,K,0)}let gt=(E,D,U,K)=>Math.atan2(U-E,K-D),Me=new ln,Ge=new ln,Kt=new bi,wn=new P,Jn=new P,yi=new P,Gs=new P,Pi=new P,Rs=new P,xs=new P,cs=new P;function is(E,D,U,K,ht,Mt,Vt){E.parent.updateWorldMatrix(!0,!1),Me.copy(E.parent.matrixWorld).invert(),wn.copy(ht).applyMatrix4(Me);let ie=E.position;Jn.subVectors(wn,ie);let pt=Jn.length();pt<1e-6?Jn.set(0,-1,0):Jn.divideScalar(pt),pt=Math.min(Math.max(pt,Math.abs(U-K)+.001),(U+K)*.999);let oe=(U*U-K*K+pt*pt)/(2*pt),Fe=Math.sqrt(Math.max(0,U*U-oe*oe));yi.copy(Mt).transformDirection(Me),yi.addScaledVector(Jn,-yi.dot(Jn)),yi.lengthSq()<1e-8&&yi.set(0,0,Vt?1:-1),yi.normalize(),Gs.copy(ie).addScaledVector(Jn,oe).addScaledVector(yi,Fe),wn.copy(ie).addScaledVector(Jn,pt),Pi.subVectors(ie,Gs).normalize(),cs.subVectors(wn,Gs),Rs.copy(cs).addScaledVector(Pi,-cs.dot(Pi)),Rs.lengthSq()<1e-8&&Rs.copy(yi).negate(),Rs.normalize(),Vt&&Rs.negate(),xs.crossVectors(Pi,Rs),Ge.makeBasis(xs,Pi,Rs),E.quaternion.setFromRotationMatrix(Ge),Kt.copy(E.quaternion).invert(),cs.normalize().applyQuaternion(Kt),D.quaternion.setFromUnitVectors(Iv,cs)}let En=(E,D,U,K,ht)=>ht.set(D,U,K).applyAxisAngle(xs.set(0,1,0),E.root.rotation.y),fn=(E,D,U,K,ht)=>(E.torso.updateWorldMatrix(!0,!1),ht.set(D,U,K).applyMatrix4(E.torso.matrixWorld)),hs=(E,D,U,K,ht)=>ht.set(D,U,K).applyAxisAngle(xs.set(0,1,0),E.root.rotation.y).add(E.root.position),V=new P,un=new P;function We(E,D,U,K){let ht=D?1:-1;is(E.sh[D],E.el[D],E.U,E.G,U,K||En(E,ht*.55,-.45,-.7,V),!1)}function Yi(E,D,U,K){is(E.hip[D],E.knee[D],E.T,E.Sn,U,K||En(E,0,.15,1,un),!0)}let Zi=new bi,vr=new bi,_s=new os;function Vs(E,D,U){E.knee[D].getWorldQuaternion(Zi),Zi.invert(),vr.setFromEuler(_s.set(U||0,E.root.rotation.y,0,"YXZ")),E.ank[D].quaternion.copy(Zi).multiply(vr)}let di=new P;function Ki(E,D,U,K,ht){E.hips.position.set(0,E.homeY+(D||0),U||0);for(let Mt=0;Mt<2;Mt++)hs(E,(Mt?1:-1)*(E.H*.053+(K||0)),(ht||0)+E.ankleH,0,di),di.y=E.root.position.y+E.ankleH,Yi(E,Mt,di),Vs(E,Mt,0)}function Hs(E,D,U){return E.el[D].updateWorldMatrix(!0,!1),U.set(0,-E.G,0).applyMatrix4(E.el[D].matrixWorld)}let w=new P;function k(E,D,U){E.torso.updateWorldMatrix(!0,!1),w.copy(D),E.torso.worldToLocal(w),w.sub(E.head.position);let K=Math.max(-1.1,Math.min(1.1,Math.atan2(w.x,w.z))),ht=Math.max(-.6,Math.min(.75,-Math.atan2(w.y,Math.hypot(w.x,w.z)))),Mt=U==null?1:U;E.head.rotation.set(ht*Mt,K*Mt,0)}function et(E,D,U,K){let ht=(K?.62:.42)*U;for(let Vt=0;Vt<2;Vt++){let ie=D+(Vt?Math.PI:0);E.hip[Vt].rotation.set(-Math.sin(ie)*ht,0,0),E.knee[Vt].rotation.set((.12+(K?1.25:.75)*Math.max(0,Math.cos(ie)))*U,0,0),E.ank[Vt].rotation.set(-.15*Math.max(0,-Math.sin(ie))*U,0,0),E.sh[Vt].rotation.set(Math.sin(ie)*ht*.9,0,(Vt?1:-1)*.1),E.el[Vt].rotation.set(-(K?.95:.3)*U-.1-(K?.25*Math.max(0,Math.sin(ie)):0),0,0)}let Mt=Math.cos(D*2);E.hips.position.y=E.homeY-E.legL*(K?.015:.008)*U+(Mt*.5+.5)*E.H*(K?.03:.012)*U,E.torso.rotation.x=(K?.16:.04)*U,E.torso.rotation.y=Math.sin(D)*.08*U}function Z(E,D,U){E.torso.rotation.z=Math.sin(D*.9+U)*.015,E.head.rotation.y=Math.sin(D*.5+U*2)*.25,E.sh[0].rotation.z=-.09-Math.sin(D*1.1+U)*.015,E.sh[1].rotation.z=.09+Math.sin(D*1.1+U)*.015}function $(E,D,U,K){E.hips.position.set(0,D+E.H*.055,0);for(let ht=0;ht<2;ht++)hs(E,(ht?1:-1)*(E.H*.053+(K||.03)),E.ankleH,U,di),Yi(E,ht,di,En(E,0,.6,1,un)),Vs(E,ht,0)}let zt=()=>{_.root.rotation.set(0,_.root.rotation.y,0),_.body.position.set(0,.36,0),_.body.rotation.set(0,0,0),_.head.rotation.set(0,0,0),_.jaw.rotation.set(0,0,0),_.legs.forEach(E=>{E.rotation.set(0,0,0),E.scale.set(1,1,1)}),_.tail.rotation.set(0,0,0),_.body.scale.set(1,1,1),_.head.position.set(0,.16,.36),_.eyes.forEach(E=>E.scl.y=.025)};function ee(E,D){let U=.75*D;_.legs[0].rotation.x=Math.sin(E)*U,_.legs[1].rotation.x=Math.sin(E+.4)*U,_.legs[2].rotation.x=-Math.sin(E)*U,_.legs[3].rotation.x=-Math.sin(E+.4)*U,_.body.rotation.x=Math.sin(E)*.08*D,_.body.position.y=.36+Math.abs(Math.sin(E))*.03*D;let K=[Math.cos(E),Math.cos(E+.4),-Math.cos(E),-Math.cos(E+.4)];_.legs.forEach((ht,Mt)=>ht.scale.set(1,1-.32*D*Math.max(0,-K[Mt]),1)),_.tail.rotation.x=.5+Math.sin(E*2)*.3}function It(){_.body.rotation.x=-.6,_.body.position.y=.3,_.body.position.z=.05,_.legs[0].rotation.x=.6,_.legs[1].rotation.x=.6,_.legs[2].rotation.x=-1,_.legs[3].rotation.x=-1,_.head.rotation.x=.5}function ne(E){_.body.position.y=.15,_.legs[0].rotation.x=-1.45,_.legs[1].rotation.x=-1.35,_.legs[2].rotation.x=-1.4,_.legs[3].rotation.x=-1.5,_.legs[2].rotation.z=.3,_.legs[3].rotation.z=-.3,_.head.position.set(.02,0,.42),_.head.rotation.x=.2,_.head.rotation.z=.25,_.eyes.forEach(D=>D.scl.y=.004),_.body.scale.set(1+Math.sin(E*1.6)*.025,1+Math.sin(E*1.6)*.035,1),_.tail.rotation.x=-1.6+Math.sin(E*.7)*.06}function _e(E){_.body.rotation.x=-.5*E,_.legs[0].rotation.x=-1*E,_.legs[1].rotation.x=-1*E,_.legs[2].rotation.x=.8*E,_.legs[3].rotation.x=.8*E,_.head.rotation.x=-.25*E,_.tail.rotation.x=.2}let Xe=4*.34*Math.sin(.75);function Tn(E){if(E<=0)return;let D=[.6,.6,-1,-1];_.body.rotation.x=gs(_.body.rotation.x,-.6,E),_.body.position.y=gs(_.body.position.y,.3,E),_.body.position.z=gs(_.body.position.z,.05,E),_.legs.forEach((U,K)=>U.rotation.x=gs(U.rotation.x,D[K],E)),_.head.rotation.x=gs(_.head.rotation.x,.5,E)}let ce=E=>(_.head.updateWorldMatrix(!0,!1),E.set(0,-.055,.2).applyMatrix4(_.head.matrixWorld)),on=E=>E.set(Math.sin(_.root.rotation.y),0,Math.cos(_.root.rotation.y)),Ue=(E,D,U,K)=>{_.root.position.set(E,D,U),_.root.rotation.set(0,K,0)},Dt=new P,Et=new P,ze=new P,Ft=new P,Oe=new P,Jt=new P,Fi=new bi,jn=new os,tr=new P(0,1,0);function vs(E,D,U,K,ht,Mt){E.position.lerpVectors(D,U,.5),E.up.copy(Mt||tr),E.lookAt(U),E.scale.set(K,ht,D.distanceTo(U))}function Ps(E){let D=st.terr,U=G.position.x,K=G.position.z;[[T.dad,-.42,0],[T.mom,.43,1]].forEach(([qt,Cn,pn])=>{De(qt,U+Cn,K-.04,pn?-.1:.06,D.y),$(qt,H,.5,.02),qt.torso.rotation.x=-.14;let Nn=kn(Math.sin(E*.55+pn*2.2)*3-2),ys=qt.torsoL+qt.neckL+qt.headD/2;fn(qt,0,gs(qt.torsoL*.7,ys-qt.headD*.48,Nn),gs(qt.td/2+.13,qt.td/2+qt.headD*.42+.04,Nn),Dt);let zi=j[pn];zi.position.copy(Dt),qt.torso.getWorldQuaternion(Fi),zi.quaternion.copy(Fi).multiply(Kt.setFromEuler(jn.set(.14+Nn*.55,0,0))),zi.updateMatrixWorld(),We(qt,0,Et.set(-.068,-.005,-.008).applyMatrix4(zi.matrixWorld),En(qt,-.3,-1,-.2,V)),We(qt,1,ze.set(.068,-.005,-.008).applyMatrix4(zi.matrixWorld),En(qt,.3,-1,-.2,V)),qt.head.rotation.set(-.02-Nn*.18,Math.sin(E*.3+pn)*.25*(1-Nn)+(pn?-.12:.12),0),qt.root.updateMatrixWorld(!0),Dt.setFromMatrixPosition(qt.hip[0].matrixWorld).add(Ft.setFromMatrixPosition(qt.hip[1].matrixWorld)).multiplyScalar(.5),Et.setFromMatrixPosition(qt.knee[0].matrixWorld).add(Ft.setFromMatrixPosition(qt.knee[1].matrixWorld)).multiplyScalar(.5),ze.setFromMatrixPosition(qt.ank[0].matrixWorld).add(Ft.setFromMatrixPosition(qt.ank[1].matrixWorld)).multiplyScalar(.5);let N=En(qt,0,0,1,Oe),z=qt.H*.09;Dt.y+=z*.62,Dt.addScaledVector(N,.02),Et.y+=z*.62,Et.addScaledVector(N,z*.45),ze.addScaledVector(N,z*.62),ze.y=D.y+.14;let W=En(qt,1,0,0,Jt);mt(tt[pn],[Dt,Et,ze],W,qt.H*.3,.16)});let ht=nt.position,Mt=T.kid2,Vt=.75,ie=ht.x+Math.sin(Vt)*.68,pt=ht.z+Math.cos(Vt)*.68;De(Mt,ie,pt,gt(ie,pt,ht.x,ht.z)),Ki(Mt,-.015,0,.03),Mt.torso.rotation.x=.12;for(let qt=0;qt<2;qt++){let Cn=Math.max(0,Math.sin(E*5+qt*Math.PI)),pn=gt(ht.x,ht.z,ie,pt)+(qt?.3:-.3),Nn=.6+(qt?.04:-.02),ys=Math.sqrt(.42*.42-(Nn-.42)*(Nn-.42))+.035+Cn*.07;We(Mt,qt,Dt.set(ht.x+Math.sin(pn)*ys,Nn+Cn*.02,ht.z+Math.cos(pn)*ys),En(Mt,(qt?1:-1)*.5,-1,-.3,V))}k(Mt,Dt.set(ht.x,.8,ht.z));let oe=T.kid1,Fe=ht.x+2.1,Ie=ht.z+.6,$e=ht.x+4.3,Ve=ht.z+1.7,Bn=4,In=.36,Ye=.66,Re=qt=>{De(oe,Fe,Ie,gt(Fe,Ie,$e,Ve));let Cn=Math.sin(Math.PI*Mn(qt,.78,.98));Ki(oe,-oe.legL*.32*Cn,-.12*Cn,.03),oe.torso.rotation.x=.85*Cn;let pn=kn(Mn(qt,0,.3))*(1-kn(Mn(qt,.3,.38))),Nn=kn(Mn(qt,.3,.38)),ys=kn(Mn(qt,.38,.6));oe.torso.rotation.y=-.35*pn+.3*Nn*(1-ys);let zi=oe.torsoL;Cn>.01?(hs(oe,-.14,.09,.32,Dt),Et.copy(Dt),fn(oe,-.16,oe.torsoL*.35,.12,ze),Dt.lerpVectors(ze,Et,kn(Cn*1.3))):(fn(oe,-.17,zi*.38,.12,Et),fn(oe,-.2,zi*1.12,-.16,ze),fn(oe,-.14,zi*.95,.38,Ft),fn(oe,-.1,zi*.45,.3,Oe),qt<.3?Dt.lerpVectors(Et,ze,pn):qt<.38?Dt.lerpVectors(ze,Ft,Nn):qt<.6?Dt.lerpVectors(Ft,Oe,kn(Mn(qt,.38,.5))).lerp(Et,kn(Mn(qt,.5,.6))):Dt.copy(Et)),We(oe,0,Dt,En(oe,-.8,-.5,-.3,V)),fn(oe,.16,zi*.42+.1*pn,.14+.15*pn,Jt),We(oe,1,Jt,En(oe,.8,-.5,-.3,V)),k(oe,Jt.set($e,.6,Ve),1-Cn*.5)},Dn=qt=>{let Cn=Math.sin(Math.PI*Mn(qt,Ye-.14,Ye+.14));Ue($e,Cn*.5,Ve,gt($e,Ve,Fe,Ie)),Cn>0?_e(Cn):(It(),_.tail.rotation.x=.6+Math.sin(E*7)*.35),_.jaw.rotation.x=.35*Math.sin(Math.PI*Mn(qt,Ye-.08,Ye+.06))},Ln=(E/Bn%1+1)%1,Qn=E-Ln*Bn;Re(In),Hs(oe,0,Dt);let Te=Dt.clone();Dn(Ye),ce(Et);let li=Et.clone();if(Re(Ln),Dn(Ln),ct.visible=!0,ct.scale.setScalar(1),Ln>=.9||Ln<In)Hs(oe,0,ct.position),Ln>=.9&&ct.scale.setScalar(kn(Mn(Ln,.9,.95)));else if(Ln<Ye){let qt=Mn(Ln,In,Ye);ct.position.lerpVectors(Te,li,qt),ct.position.y+=Math.sin(qt*Math.PI)*.55}else Ln<.8?(ce(ct.position),ct.scale.setScalar(1-kn(Mn(Ln,.72,.8)))):ct.visible=!1;let fi=yt.geometry.attributes.position.array,ii=yt.userData.n;for(let qt=0;qt<ii;qt++){let Cn=j[qt%2].position,pn=(E*.45+qt/ii)%1;fi[qt*3]=Cn.x+Math.sin(E*2+qt)*.04*pn,fi[qt*3+1]=Cn.y+.07+pn*.38,fi[qt*3+2]=Cn.z+Math.cos(E*1.7+qt)*.03*pn}yt.geometry.attributes.position.needsUpdate=!0}function xn(E){let D=st.terr;Ue(D.x1-1,D.y,D.z0+1.45,1.9),ne(E);let U=it.position,K=U.z+.38,ht=(Te,li)=>{let fi=K+.1+Te.T*.35;De(Te,li,fi+Te.T*.34,Math.PI);let ii=Te.H*.035;Te.hips.position.set(0,ii+Te.T*.92,0);for(let qt=0;qt<2;qt++)hs(Te,(qt?1:-1)*Te.H*.06,0,-(Te.Sn*.97-Te.T*.36),Dt),Dt.y=ii+.015,Yi(Te,qt,Dt,En(Te,0,-.35,1,un)),Vs(Te,qt,Math.PI*.92);Te.torso.rotation.x=.7},Mt=T.dad,Vt=T.mom;ht(Mt,U.x+.42);let ie=E*.8%1,pt=Math.sin(ie*Math.PI*2);Dt.set(U.x+.32+pt*.03,.2+Math.max(0,pt)*.07,U.z+.06-pt*.06),Et.set(0,.09+Math.max(0,-pt)*.04,.13).add(Dt),Je.position.copy(Et),Je.up.set(0,0,-1),Je.lookAt(Dt),Je.rotateX(-Math.PI/2),Je.updateMatrixWorld(),We(Mt,0,ze.set(0,.015,0).applyMatrix4(Je.matrixWorld)),We(Mt,1,Ft.set(U.x+.75,.2,K-.02),En(Mt,.9,-.3,-.3,V)),k(Mt,Dt),ht(Vt,U.x+.98-.2);let oe=(E*.35+.3)%1,Fe=kn(Mn(oe,.1,.45))*(1-kn(Mn(oe,.85,1)));Oe.set(U.x+.75,gs(.42,.17,Fe),gs(K+.02,U.z+.08,Fe)),An.position.copy(Oe),We(Vt,0,Dt.copy(Oe).add(Et.set(.075,.03,.01)),En(Vt,-.9,-.4,-.3,V)),We(Vt,1,Dt.copy(Oe).add(Et.set(-.075,.03,.01)),En(Vt,.9,-.4,-.3,V)),k(Vt,Oe);let Ie=D.x1+2,$e=D.z1+3.2,Ve=1.6,Bn=.72,In=E*Bn,Ye=E*Bn-.6,Re=T.kid1,Dn=T.kid2;De(Re,Ie+Math.cos(In)*Ve,$e+Math.sin(In)*Ve,Math.atan2(-Math.sin(In),Math.cos(In))),et(Re,In*Ve/(4*Re.legL*Math.sin(.62*.9))*2*Math.PI,.9,!0),De(Dn,Ie+Math.cos(Ye)*(Ve+.6),$e+Math.sin(Ye)*(Ve+.6),Math.atan2(-Math.sin(Ye),Math.cos(Ye))),et(Dn,Ye*(Ve+.6)/(4*Dn.legL*Math.sin(.62))*2*Math.PI+1,1,!0),Nt.position.set(Ie+2.2+Math.sin(E*.7)*.6,5.2+Math.sin(E*1.1)*.35,$e-2.2+Math.cos(E*.6)*.4),Nt.rotation.set(-.35+Math.sin(E*1.3)*.1,-.5,Math.sin(E*.9)*.22),Nt.updateMatrixWorld(),Et.set(0,-.12,.02).applyMatrix4(Nt.matrixWorld),Re.root.updateMatrixWorld(!0),Dt.setFromMatrixPosition(Re.sh[1].matrixWorld),ze.subVectors(Et,Dt).normalize(),Ft.copy(Dt).addScaledVector(ze,Re.U+Re.G*.92),We(Re,1,Ft,En(Re,.6,-.8,.1,V)),k(Re,Et,.8),k(Dn,Nt.position,.6),Hs(Re,1,Dt);let Ln=gn.geometry.attributes.position.array,Qn=Dt.distanceTo(Et);for(let Te=0;Te<$n;Te++){let li=Te/($n-1);Ln[Te*3]=gs(Dt.x,Et.x,li),Ln[Te*3+1]=gs(Dt.y,Et.y,li)-Math.sin(li*Math.PI)*Qn*.05,Ln[Te*3+2]=gs(Dt.z,Et.z,li)}gn.geometry.attributes.position.needsUpdate=!0,ze.set(0,-.75,0).applyMatrix4(Nt.matrixWorld),tn.forEach((Te,li)=>{let fi=Te.geometry,ii=fi.userData.base,qt=fi.attributes.position.array;for(let Cn=0;Cn<qt.length;Cn+=3){let pn=-ii[Cn+1]/1.8;qt[Cn]=ii[Cn]+Math.sin(E*6+pn*6+li)*.18*pn,qt[Cn+2]=Math.cos(E*5+pn*5+li)*.12*pn}fi.attributes.position.needsUpdate=!0,Te.position.copy(ze).add(Oe.set(li?.03:-.03,0,0)),Te.rotation.set(0,-.6,.35+Math.sin(E*1.5+li)*.12)})}function ni(E){let D=st.terr,U=T.mom,K=cn.position;De(U,K.x,K.z-.1,0,D.y),U.hips.position.set(0,ei+U.H*.05,0),U.torso.rotation.x=-(Math.PI/2-Xn)-.06;for(let Ye=0;Ye<2;Ye++){let Re=Ye?1:-1,Dn=Ye===1;hs(U,Re*U.H*.06,0,Dn?.5:.72,Dt),Dt.y=D.y+ei+(Dn?U.ankleH:U.ankleH*1.6),Yi(U,Ye,Dt,En(U,Re*.15,1,.3,un)),Vs(U,Ye,Dn?0:-.9)}let ht=U.torsoL+U.neckL+U.headD/2,Mt=Math.sin(E*1.2)*.004;fn(U,.02,U.torsoL*.82+Mt,U.td/2+.26,Dt),fn(U,0,ht+U.headD*.06,U.headD*.43,Et),hn.position.copy(Dt),ze.subVectors(Et,Dt).normalize(),U.torso.updateWorldMatrix(!0,!1),Ft.set(0,1,0).transformDirection(U.torso.matrixWorld),Ft.addScaledVector(ze,-Ft.dot(ze)).normalize(),Oe.crossVectors(Ft,ze),Ge.makeBasis(Oe,Ft,ze),hn.quaternion.setFromRotationMatrix(Ge),hn.updateMatrixWorld();let Vt=E/6%1,ie=kn(Mn(Vt,.82,.97));if(Bt.visible=ie>0&&ie<1,Bt.rotation.set(0,-en-ie*(Math.PI-2*en),0),Bt.position.set(0,0,.012+Math.sin(ie*Math.PI)*.01),We(U,0,Dt.set(I*.88,-bt*.32,-.03).applyMatrix4(hn.matrixWorld),En(U,-.35,-1,-.15,V)),We(U,1,Dt.set(-I*.88,-bt*.32,-.03).applyMatrix4(hn.matrixWorld),En(U,.35,-1,-.15,V)),ie>0&&ie<1){let Ye=Math.sin(Math.PI*Mn(ie,0,.7));Dt.set(I*.88,-bt*.32,-.03).applyMatrix4(hn.matrixWorld),Et.set(I-.03,bt*.18,.03).applyMatrix4(Bt.matrixWorld),We(U,0,Jt.lerpVectors(Dt,Et,Ye),En(U,-.35,-1,-.15,V))}k(U,hn.position),U.head.updateWorldMatrix(!0,!1),pe.position.set(0,U.headD*.06,U.headD*.5).applyMatrix4(U.head.matrixWorld),U.head.getWorldQuaternion(pe.quaternion);let pt=T.dad,oe=rt.position;De(pt,oe.x-.05,oe.z-.6,0,D.y),Ki(pt,-.01,0,.04),pt.torso.rotation.x=.16;let Fe=E/2.2%1,Ie=(Math.floor(E/2.2)%4+4)%4,$e=Math.sin(Math.PI*Mn(Fe,.25,.75));Ee.forEach((Ye,Re)=>{Ye.position.copy(Ye.userData.home),Ye.rotation.set(Math.PI/2,0,Re===Ie?Math.PI*kn(Mn(Fe,.3,.7))*0:0)});let Ve=Ee[Ie];Dt.copy(Ve.userData.home),Dt.y+=$e*.09,Ve.position.copy(Dt),Ve.rotation.set(Math.PI/2+Math.PI*kn(Mn(Fe,.3,.7)),0,0),Et.copy(Dt).add(ze.set(.04,.15,-.28)),ye.position.copy(Et),ye.up.set(0,1,0),ye.lookAt(Dt),We(pt,0,Et,En(pt,-.8,-.6,-.2,V)),fn(pt,.2,pt.torsoL*.12,.05,Ft),We(pt,1,Ft,En(pt,1,-.1,-.4,V)),k(pt,Dt);let Bn=O.geometry.attributes.position.array,In=O.userData.n;for(let Ye=0;Ye<In;Ye++){let Re=(E*.3+Ye/In)%1;Bn[Ye*3]=oe.x+Math.sin(E+Ye*1.3)*.1+Re*.6,Bn[Ye*3+1]=oe.y+1+Re*2.4,Bn[Ye*3+2]=oe.z+Math.cos(E*.8+Ye)*.1+Re*.2}O.geometry.attributes.position.needsUpdate=!0,er(E)}let re={CYC:9,R1:.6,C1:2,R2:3.2,C2:4.45,RUN:4.85,GIVE:6.7,TAKE:7.3,BACK:7.6},Hn=(E,D)=>En(E,0,0,.1,D);function ai(E,D,U,K){let ht=E.torsoL,Mt=kn(Mn(D,U-.6,U-.12)),Vt=kn(Mn(D,U-.12,U)),ie=kn(Mn(D,U,U+.35)),pt=kn(Mn(D,U+.35,U+.9));return fn(E,-.08,ht*.55,.26,ze),fn(E,.16,ht*.62,.2,Ft),fn(E,-.26,ht*.7,.38,Oe),fn(E,-.34,ht*.72,.18,Jt),K.copy(ze).lerp(Ft,Mt).lerp(Oe,Vt).lerp(Jt,ie).lerp(ze,pt),E.torso.rotation.y+=.45*Mt-.75*Vt*(1-pt),K}let On=new P,xi=new P,Ws=new P;function Is(E,D){let U=T.kid1,K=T.kid2,ht=Q.A,Mt=Q.B;De(U,ht.x,ht.z,gt(ht.x,ht.z,Mt.x,Mt.z));let Vt=Math.sin(Math.PI*Mn(E,re.GIVE-.3,re.TAKE+.6));Ki(U,-U.legL*.3*Vt,-.1*Vt,.04),U.torso.rotation.x=.7*Vt,Vt>.01?(ce(On),on(xi),On.addScaledVector(xi,.1),Hn(U,xi),Ws.copy(On).sub(xi),fn(U,-.1,U.torsoL*.5,.25,xi),Ws.lerpVectors(xi,Ws,kn(Vt*1.4)),We(U,0,Ws)):We(U,0,ai(U,E<re.CYC/2?E:E-re.CYC,re.R1,On)),fn(U,.2,U.torsoL*.08,.07,xi),We(U,1,xi,En(U,.5,-.2,-1,V)),De(K,Mt.x,Mt.z,gt(Mt.x,Mt.z,ht.x,ht.z)),Ki(K,-.006,0,.03);let ie=kn(Mn(E,re.C1-.6,re.C1-.1))*(1-kn(Mn(E,re.C1+.2,re.C1+.7)));E<re.C1+.7&&ie>.001?(fn(K,-.08,K.torsoL*.55,.26,On),fn(K,-.12,K.torsoL*.85,.36,xi),We(K,0,Ws.lerpVectors(On,xi,ie)),fn(K,.12,K.torsoL*.8,.34,xi),fn(K,.14,K.torsoL*.4,.1,On),We(K,1,Ws.lerpVectors(On,xi,ie))):(We(K,0,ai(K,E,re.R2,On)),fn(K,.19,K.torsoL*.1,.08,xi),We(K,1,xi,En(K,.5,-.2,-1,V)));let pt=Q.Wt,oe=Q.Dc,Fe=Q.Ad,Ie=D;if(Ie<re.R2){let $e=kn(Ie/.8);Ue(pt.x,0,pt.z,Sh(gt(Fe.x,Fe.z,pt.x,pt.z),gt(pt.x,pt.z,Mt.x,Mt.z),$e)),It(),_.tail.rotation.x=.6+Math.sin(Gr*6)*.35}else if(Ie<re.RUN){let $e=kn(Mn(Ie,re.R2,re.C2-.25));On.lerpVectors(pt,oe,$e);let Ve=Math.sin(Math.PI*Mn(Ie,re.C2-.35,re.C2+.35)),Bn=Sh(gt(pt.x,pt.z,Mt.x,Mt.z),gt(pt.x,pt.z,oe.x,oe.z),kn(Mn(Ie,re.R2,re.R2+.35)));Ue(On.x,Ve*.45,On.z,Sh(Bn,gt(oe.x,oe.z,Mt.x,Mt.z),kn(Mn(Ie,re.C2-.6,re.C2-.3)))),Ve>0?_e(Ve):(ee($e*pt.distanceTo(oe)/Xe*2*Math.PI,1),Tn(1-kn(Mn(Ie,re.R2,re.R2+.35)))),_.jaw.rotation.x=.35*Math.sin(Math.PI*Mn(Ie,re.C2-.3,re.C2+.05))}else if(Ie<re.GIVE){let $e=kn(Mn(Ie,re.RUN,re.GIVE));On.lerpVectors(oe,Fe,$e),Ue(On.x,0,On.z,Sh(gt(oe.x,oe.z,Fe.x,Fe.z),gt(Fe.x,Fe.z,ht.x,ht.z),kn(Mn($e,.8,1)))),ee($e*oe.distanceTo(Fe)/Xe*2*Math.PI,1-kn(Mn($e,.85,1))),_.jaw.rotation.x=.12}else if(Ue(Fe.x,0,Fe.z,gt(Fe.x,Fe.z,ht.x,ht.z)),_.body.position.y=.34,_.head.rotation.x=-.1,_.jaw.rotation.x=Ie<re.TAKE?.12:.3,_.tail.rotation.x=.6+Math.sin(Gr*8)*.4,Ie>re.BACK){let $e=kn(Mn(Ie,re.BACK,re.CYC-.35)),Ve=kn(Mn(Ie,re.CYC-.45,re.CYC));On.lerpVectors(Fe,pt,$e),zt(),Ue(On.x,0,On.z,gt(Fe.x,Fe.z,pt.x,pt.z)),Ve>0?(It(),_.body.rotation.x*=Ve,_.body.position.y=gs(.36,.3,Ve),_.body.position.z=.05*Ve,_.legs.forEach(Bn=>Bn.rotation.x*=Ve),_.head.rotation.x*=Ve):ee($e*Fe.distanceTo(pt)/Xe*2*Math.PI,1-kn(Mn(Ie,re.CYC-.7,re.CYC-.35))*.5),_.jaw.rotation.x=0,_.tail.rotation.x=.6+Math.sin(Gr*6)*.35}}let Gr=0;function er(E){Gr=E;let D=re.CYC,U=(E%D+D)%D,K=new P,ht=new P,Mt=T.kid1,Vt=T.kid2,ie=(Ie,$e)=>Hs(Ie,0,$e).add(Hn(Ie,Dt)),pt=Ie=>(ce(Ie),Ie.add(on(Dt).multiplyScalar(.1))),oe=(Ie,$e,Ve,Bn,In)=>{ve.position.lerpVectors(Ie,$e,Ve),ve.position.y+=Math.sin(Ve*Math.PI)*Bn,Et.subVectors($e,Ie),Et.set(-Et.z,0,Et.x).normalize(),ve.position.addScaledVector(Et,Math.sin(Ve*Math.PI)*In)};U<re.R1||U>=re.TAKE?(Is(U,U),ie(Mt,ve.position)):U<re.C1?(Is(re.R1,re.R1),ie(Mt,K),Is(re.C1,re.C1),ie(Vt,ht),Is(U,U),oe(K,ht,1-Math.pow(1-Mn(U,re.R1,re.C1),1.25),.7,.5)):U<re.R2?(Is(U,U),ie(Vt,ve.position)):U<re.C2?(Is(re.R2,re.R2),ie(Vt,K),Is(re.C2,re.C2),pt(ht),Is(U,U),oe(K,ht,1-Math.pow(1-Mn(U,re.R2,re.C2),1.25),.8,-.4)):(Is(U,U),pt(ve.position));let Fe=U>=re.R1&&U<re.C1||U>=re.R2&&U<re.C2;ve.rotation.set(Fe?.12*Math.sin(E*3):0,Fe?E*18:0,Fe?.1:0),k(Mt,ve.position,U>=re.R1+.1&&U<re.GIVE-.4?.8:1),k(Vt,ve.position,.9)}let Ih=30,mn=new Map;function Ds(E,D,U,K,ht,Mt){let Vt=E.x.toFixed(2)+E.z.toFixed(2)+D.x.toFixed(2)+D.z.toFixed(2)+U,ie=mn.get(Vt);if(!ie){let pt=-st.Wm/2-2.4-U,oe=st.Dm/2+2.4+U*.4;ie=new Na([E.clone(),new P(E.x-1.2,0,oe),new P(pt+1,0,oe),new P(pt,0,st.Dm/2-1.5),new P(pt,0,-st.Dm/2-.5),new P((pt+D.x)/2-.3,0,(D.z-st.Dm/2)/2-.6),D.clone()],!1,"centripetal"),ie.arcLengthDivisions=80,ie.userData={len:ie.getLength()},mn.set(Vt,ie)}return K>0?(ie.getPointAt(Math.min(1,K),ht),Mt&&ie.getTangentAt(Math.min(1,K),Mt)):(ht.copy(E),Mt&&ie.getTangentAt(0,Mt)),ht.y=0,ie.userData.len}let nr=new P,Vr={dad:.15,mom:.75,kid1:.45,kid2:1.05},lo=(E,D,U)=>U.set(E,0,D).applyAxisAngle(xs.set(0,1,0),A.rotation.y).add(A.position),Hr=()=>[[T.dad,-.27,-.2,.95,.35,0,1.7],[T.mom,.27,-.24,.95,-.5,.25,1.68],[T.kid1,-.28,.22,.95,-.62,.5,1.68],[T.kid2,.2,.2,.95,-.45,.7,1.66]];function sa(E,D){let U=st.famC,K=.28,ht=Math.cos(K),Mt=Math.sin(K),Vt=(Re,Dn,Ln)=>Ln.set(U.x+Re*ht+Dn*Mt,0,U.z-Re*Mt+Dn*ht);A.visible=!0,A.position.copy(st.carP),A.rotation.set(0,-Math.PI/2,0),vt.forEach(Re=>Re.rotation.set(0,0,0));let ie=D.famGo,pt=ie*Ih,oe=Hr(),Fe=0,Ie=new P,$e=new P;oe.forEach(([Re,Dn,Ln,Qn,Te,li,fi])=>{Vt(Dn,Ln,Ie),lo(Qn+.55,Te,$e);let ii=li+Ds(Ie,$e,Vr[Re.name],0,Jt)/fi;Fe=Math.max(Fe,ii),Re.root.userData.hidden=ie>0&&pt>ii+.25});let Ve=Vt(.72,.36,new P),Bn=lo(1.4,-.55,new P),In=.6+Ds(Ve,Bn,1.3,0,Jt)/2;Fe=Math.max(Fe,In+.4);let Ye=Fe+.9;if(ie<=0){oe.forEach(([Re,Dn,Ln],Qn)=>{Vt(Dn,Ln,Jt),De(Re,Jt.x,Jt.z,K+(Qn===0?.12:Qn===1?-.12:0)),Z(Re,E,Qn),Re.head.rotation.y*=.4}),Ue(Ve.x,0,Ve.z,K-.35),It(),_.tail.rotation.x=.6+Math.sin(E*6)*.35,_.head.rotation.y=Math.sin(E*.7)*.3,_.root.userData.hidden=!1,Dh(E);return}oe.forEach(([Re,Dn,Ln,Qn,Te,li,fi],ii)=>{Vt(Dn,Ln,Ie),lo(Qn+.55,Te,$e);let qt=Ds(Ie,$e,Vr[Re.name],0,Jt),Cn=Math.max(0,Math.min(qt,(pt-li)*fi));if(Ds(Ie,$e,Vr[Re.name],qt>0?Cn/qt:1,Jt,nr),pt<li){De(Re,Jt.x,Jt.z,K),Z(Re,E,ii);return}if(Cn>=qt){De(Re,Jt.x,Jt.z,gt(Jt.x,Jt.z,A.position.x,A.position.z));let pn=bh((pt-li-qt/fi)/.25);Ki(Re,-Re.legL*.35*pn,-.08*pn,.03),Re.torso.rotation.x=.5*pn;return}De(Re,Jt.x,Jt.z,Math.atan2(nr.x,nr.z)),et(Re,Cn/(Re.kid?.55:.75)*Math.PI,1,fi>1.7)});{let Re=Ds(Ve,Bn,1.3,0,Jt),Dn=Math.max(0,Math.min(Re,(pt-.6)*2));if(Ds(Ve,Bn,1.3,Dn/Re,Jt,nr),Dn<Re)Ue(Jt.x,0,Jt.z,Math.atan2(nr.x,nr.z)),ee(E*12,1);else{let Ln=bh((pt-In)/.4);lo(1.4-.9*Ln,-.55,Jt),Ue(Jt.x,Math.sin(Ln*Math.PI)*.45+Ln*.2,Jt.z,A.rotation.y-Math.PI/2),_e(Math.sin(Ln*Math.PI))}_.root.userData.hidden=pt>In+.4}if(pt>Ye){let Re=pt-Ye,Dn=1.75*Math.min(Re,3.4)**2+Math.max(0,Re-3.4)*11.9;A.position.x=st.carP.x-Dn,vt.forEach(Ln=>Ln.rotation.x=Dn/.32),A.visible=Dn<70}}function Dh(E){let D=T.dad,U=T.mom,K=T.kid1,ht=T.kid2;i.updateMatrixWorld(!0);let Mt=Math.sin(E*1.1)*.004;We(D,1,fn(U,.07,U.torsoL*.86+Mt,-.08,Dt),En(D,.3,-.6,-1,V)),We(D,0,fn(K,-.05,K.torsoL*.93,0,Dt),En(D,-.8,-.5,-.3,V)),We(U,0,fn(D,.06,D.torsoL*.35,-.1,Dt),En(U,-.2,-.6,-1,V)),We(U,1,fn(ht,.06,ht.torsoL*.93,0,Dt),En(U,.8,-.5,-.3,V)),K.root.updateMatrixWorld(!0),ht.root.updateMatrixWorld(!0),Dt.setFromMatrixPosition(K.sh[1].matrixWorld),Et.setFromMatrixPosition(ht.sh[0].matrixWorld),ze.lerpVectors(Dt,Et,.5),ze.y=Math.min(Dt.y-K.U-K.F*.6,Et.y-ht.U-ht.F*.5),ze.addScaledVector(En(K,0,0,1,Ft),.06),We(K,1,Oe.copy(ze).add(Ft.set(-.025,0,0)),En(K,.6,-.6,-.4,V)),We(ht,0,Oe.copy(ze).add(Ft.set(.025,0,0)),En(ht,-.6,-.6,-.4,V))}let ir=1;function Lh(E,D){if(!st)return;let U=D.life,K=D.fam>.001&&D.famGo<.999,ht=U>.001?"life":K?"fam":null;if(i.visible=!!ht,A.visible=!1,C.concat([_]).forEach(Vt=>Vt.root.userData.hidden=!1),Object.entries(b).forEach(([Vt,ie])=>ie.visible=ht==="life"&&D.scene===Vt),!ht)return!1;R.forEach(Vt=>{let ie=D.scene==="winter"&&ht==="life"?Vt.hat:Vt.base;Vt.p.color.equals(ie)||(Vt.p.color.copy(ie),a.setColorAt(Vt.p.idx,ie),a.instanceColor.needsUpdate=!0)}),C.forEach(Se),zt(),ir=ht==="life"?kn(U/.5):1,ht==="fam"?sa(E,D):D.scene==="winter"?Ps(E):D.scene==="spring"?xn(E):D.scene==="summer"&&ni(E),i.updateMatrixWorld(!0);let Mt=(Vt,ie)=>{for(let pt of Vt){if(pt.owner&&pt.owner.userData.hidden){ie.setMatrixAt(pt.idx,d);continue}h.compose(pt.off,pt.rot?u.setFromEuler(pt.rot):u.identity(),pt.scl),p.multiplyMatrices(pt.node.matrixWorld,h),ie.setMatrixAt(pt.idx,p)}ie.instanceMatrix.needsUpdate=!0};return Mt(l.cap,o),Mt(l.sph,a),Mt(l.cyl,c),r.transparent=ir<.999,r.opacity=ir,!0}return{group:i,layout:Xt,update:Lh,setShadows(E){o.castShadow=a.castShadow=c.castShadow=E},heights(){i.updateMatrixWorld(!0);let E={};return C.forEach(D=>{D.head.updateWorldMatrix(!0,!1);let U=Dt.set(0,D.headD*.52,0).applyMatrix4(D.head.matrixWorld).y;E[D.name]=+(U-D.root.position.y).toFixed(3)}),_.body.updateWorldMatrix(!0,!1),E.dog=+(Dt.set(0,.125,0).applyMatrix4(_.body.matrixWorld).y-_.root.position.y).toFixed(3),E},points(){i.updateMatrixWorld(!0);let E={},D=U=>{let K=new P;return U.getWorldPosition(K),[+K.x.toFixed(3),+K.y.toFixed(3),+K.z.toFixed(3)]};return C.forEach(U=>{E[U.name]={root:D(U.root),head:D(U.head),torso:D(U.torso),yaw:U.root.rotation.y}}),C.forEach(U=>{E[U.name].feet=U.ank.map(D),E[U.name].hidden=!!U.root.userData.hidden}),E.dog={root:D(_.root),head:D(_.head),yaw:_.root.rotation.y,feet:_.legs.map(U=>{let K=new P(0,-.34,.02);return U.localToWorld(K),[+K.x.toFixed(3),+K.y.toFixed(3),+K.z.toFixed(3)]})},E.frisbee=D(ve),E.snowball=D(ct),E.kite=D(Nt),E.book=D(hn),E.grill=D(rt),E.lounger=D(cn),E.sofa=D(G),E.snowman=D(nt),E.bed=D(it),E},info(){return{visible:i.visible,opacity:ir,scenes:Object.fromEntries(Object.entries(b).map(([E,D])=>[E,D.visible]))}}}}var Dv=`
float h3d_hash(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float h3d_noise(vec3 x){ vec3 i = floor(x); vec3 f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(h3d_hash(i), h3d_hash(i + vec3(1,0,0)), f.x), mix(h3d_hash(i + vec3(0,1,0)), h3d_hash(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(h3d_hash(i + vec3(0,0,1)), h3d_hash(i + vec3(1,0,1)), f.x), mix(h3d_hash(i + vec3(0,1,1)), h3d_hash(i + vec3(1,1,1)), f.x), f.y), f.z); }
`;function wh(i){i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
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
`+Dv)}function vp(i){i.onBeforeCompile=t=>{wh(t),t.fragmentShader=t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec2 e = min(vH3dUv, 1.0 - vH3dUv);
      float seam = smoothstep(0.012, 0.045, min(e.x, e.y));
      float pores = h3d_noise(vH3dW * 55.0);
      float big = h3d_noise(vH3dW * 2.3);
      diffuseColor.rgb *= (0.93 + 0.07 * big) * (0.95 + 0.06 * pores);
      diffuseColor.rgb = mix(diffuseColor.rgb * vec3(0.80, 0.80, 0.81), diffuseColor.rgb, seam);`)},i.customProgramCacheKey=()=>"h3d-block"}function yp(i){i.onBeforeCompile=t=>{wh(t),t.fragmentShader=t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float n1 = h3d_noise(vH3dW * 70.0), n2 = h3d_noise(vH3dW * 1.7);
      diffuseColor.rgb *= 0.965 + 0.045 * n1 + 0.03 * (n2 - 0.5);`)},i.customProgramCacheKey=()=>"h3d-plaster"}function Mp(i){i.onBeforeCompile=t=>{wh(t),t.fragmentShader=t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float g1 = h3d_noise(vH3dW * 0.11), g2 = h3d_noise(vH3dW * 0.9), g3 = h3d_noise(vH3dW * 7.0);
      diffuseColor.rgb *= 0.86 + 0.16 * g1 + 0.07 * g2 + 0.06 * g3;
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.06, 1.0, 0.86), smoothstep(0.55, 0.8, g1) * 0.5);`)},i.customProgramCacheKey=()=>"h3d-ground"}function Sp(i){i.onBeforeCompile=t=>{wh(t),t.fragmentShader=t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      diffuseColor.rgb *= 0.94 + 0.08 * h3d_noise(vec3(vH3dW.x * 9.0, vH3dW.y * 0.5, vH3dW.z * 0.5));`)},i.customProgramCacheKey=()=>"h3d-metal"}function bp(i,t){i.onBeforeCompile=e=>{Object.assign(e.uniforms,t),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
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
 diffuseColor.rgb *= mix(0.72, 1.04, vTip);`)},i.customProgramCacheKey=()=>"h3d-grass"}var js={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ns=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Lv=new Jr(-1,1,1,-1,0,1),od=class extends Yn{constructor(){super(),this.setAttribute("position",new je([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new je([0,2,0,0,2,0],2))}},Nv=new od,Qs=class{constructor(t){this._mesh=new Be(Nv,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Lv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var ea=class extends ns{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof oi?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=es.clone(t.uniforms),this.material=new oi({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Qs(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var fl=class extends ns{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Eh=class extends ns{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Th=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new Qt);this._width=n.width,this._height=n.height,e=new ui(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:mi}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ea(js),this.copyPass.material.blending=Ui,this.timer=new Ga}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}fl!==void 0&&(o instanceof fl?n=!0:o instanceof Eh&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Qt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Ah=class extends ns{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Pt}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var wp={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Pt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var na=class i extends ns{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new Qt(t.x,t.y):new Qt(256,256),this.clearColor=new Pt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new ui(r,o,{type:mi,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let p=new ui(r,o,{type:mi,depthBuffer:!1});p.texture.name="UnrealBloomPass.h"+h,p.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(p);let u=new ui(r,o,{type:mi,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),o=Math.round(o/2)}let a=wp;this.highPassUniforms=es.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new oi({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Qt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=es.clone(js.uniforms),this.blendMaterial=new oi({uniforms:this.copyUniforms,vertexShader:js.vertexShader,fragmentShader:js.fragmentShader,premultipliedAlpha:!0,blending:Fr,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Pt,this._oldClearAlpha=1,this._basic=new as,this._fsQuad=new Qs(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Qt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],c=o+1<t?e[o+1]:0,l=a+c;s.push((o*a+(o+1)*c)/l),r.push(l)}return new oi({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Qt(.5,.5)},direction:{value:new Qt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new oi({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};na.BlurDirectionX=new Qt(1,0);na.BlurDirectionY=new Qt(0,1);var pl={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Ch=class extends ns{constructor(){super(),this.isOutputPass=!0,this.uniforms=es.clone(pl.uniforms),this.material=new Wo({name:pl.name,uniforms:this.uniforms,vertexShader:pl.vertexShader,fragmentShader:pl.fragmentShader}),this._fsQuad=new Qs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Pn.getTransfer(this._outputColorSpace)===Wn&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Xa?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===qa?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ya?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Qr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ka?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ja?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Za&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var ml={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Qt},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new ln},cameraProjectionMatrixInverse:{value:new ln},cameraWorldMatrix:{value:new ln},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new P(-1,-1,-1)},sceneBoxMax:{value:new P(1,1,1)}},vertexShader:`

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
		}`},gl={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},Rh={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function Ep(i=5){let t=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),e=Uv(t),n=e.length,s=new Uint8Array(n*4);for(let o=0;o<n;++o){let a=e[o],c=2*Math.PI*a/n,l=new P(Math.cos(c),Math.sin(c),0).normalize();s[o*4]=(l.x*.5+.5)*255,s[o*4+1]=(l.y*.5+.5)*255,s[o*4+2]=127,s[o*4+3]=255}let r=new dr(s,t,t);return r.wrapS=ws,r.wrapT=ws,r.needsUpdate=!0,r}function Uv(i){let t=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),e=t*t,n=Array(e).fill(0),s=Math.floor(t/2),r=t-1;for(let o=1;o<=e;){if(s===-1&&r===t?(r=t-2,s=0):(r===t&&(r=0),s<0&&(s=t-1)),n[s*t+r]!==0){r-=2,s++;continue}else n[s*t+r]=o++;r++,s--}return n}var xl={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:ad(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Qt},cameraProjectionMatrixInverse:{value:new ln},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function ad(i,t,e){let n=Fv(i,t,e),s="vec3[SAMPLES](";for(let r=0;r<i;r++){let o=n[r];s+=`vec3(${o.x}, ${o.y}, ${o.z})${r<i-1?",":")"}`}return s}function Fv(i,t,e){let n=[];for(let s=0;s<i;s++){let r=2*Math.PI*t*s/i,o=Math.pow(s/(i-1),e);n.push(new P(Math.cos(r),Math.sin(r),o))}return n}var Ph=class{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(t,e){let n,s,r,o=.5*(Math.sqrt(3)-1),a=(t+e)*o,c=Math.floor(t+a),l=Math.floor(e+a),h=(3-Math.sqrt(3))/6,p=(c+l)*h,u=c-p,d=l-p,x=t-u,y=e-d,f,m;x>y?(f=1,m=0):(f=0,m=1);let M=x-f+h,T=y-m+h,_=x-1+2*h,C=y-1+2*h,R=c&255,g=l&255,v=this.perm[R+this.perm[g]]%12,F=this.perm[R+f+this.perm[g+m]]%12,b=this.perm[R+1+this.perm[g+1]]%12,B=.5-x*x-y*y;B<0?n=0:(B*=B,n=B*B*this._dot(this.grad3[v],x,y));let G=.5-M*M-T*T;G<0?s=0:(G*=G,s=G*G*this._dot(this.grad3[F],M,T));let H=.5-_*_-C*C;return H<0?r=0:(H*=H,r=H*H*this._dot(this.grad3[b],_,C)),70*(n+s+r)}noise3d(t,e,n){let s,r,o,a,l=(t+e+n)*.3333333333333333,h=Math.floor(t+l),p=Math.floor(e+l),u=Math.floor(n+l),d=1/6,x=(h+p+u)*d,y=h-x,f=p-x,m=u-x,M=t-y,T=e-f,_=n-m,C,R,g,v,F,b;M>=T?T>=_?(C=1,R=0,g=0,v=1,F=1,b=0):M>=_?(C=1,R=0,g=0,v=1,F=0,b=1):(C=0,R=0,g=1,v=1,F=0,b=1):T<_?(C=0,R=0,g=1,v=0,F=1,b=1):M<_?(C=0,R=1,g=0,v=0,F=1,b=1):(C=0,R=1,g=0,v=1,F=1,b=0);let B=M-C+d,G=T-R+d,H=_-g+d,L=M-v+2*d,q=T-F+2*d,tt=_-b+2*d,J=M-1+3*d,mt=T-1+3*d,j=_-1+3*d,nt=h&255,ct=p&255,te=u&255,be=this.perm[nt+this.perm[ct+this.perm[te]]]%12,it=this.perm[nt+C+this.perm[ct+R+this.perm[te+g]]]%12,ut=this.perm[nt+v+this.perm[ct+F+this.perm[te+b]]]%12,jt=this.perm[nt+1+this.perm[ct+1+this.perm[te+1]]]%12,fe=.6-M*M-T*T-_*_;fe<0?s=0:(fe*=fe,s=fe*fe*this._dot3(this.grad3[be],M,T,_));let Lt=.6-B*B-G*G-H*H;Lt<0?r=0:(Lt*=Lt,r=Lt*Lt*this._dot3(this.grad3[it],B,G,H));let Pe=.6-L*L-q*q-tt*tt;Pe<0?o=0:(Pe*=Pe,o=Pe*Pe*this._dot3(this.grad3[ut],L,q,tt));let An=.6-J*J-mt*mt-j*j;return An<0?a=0:(An*=An,a=An*An*this._dot3(this.grad3[jt],J,mt,j)),32*(s+r+o+a)}noise4d(t,e,n,s){let r=this.grad4,o=this.simplex,a=this.perm,c=(Math.sqrt(5)-1)/4,l=(5-Math.sqrt(5))/20,h,p,u,d,x,y=(t+e+n+s)*c,f=Math.floor(t+y),m=Math.floor(e+y),M=Math.floor(n+y),T=Math.floor(s+y),_=(f+m+M+T)*l,C=f-_,R=m-_,g=M-_,v=T-_,F=t-C,b=e-R,B=n-g,G=s-v,H=F>b?32:0,L=F>B?16:0,q=b>B?8:0,tt=F>G?4:0,J=b>G?2:0,mt=B>G?1:0,j=H+L+q+tt+J+mt,nt=o[j][0]>=3?1:0,ct=o[j][1]>=3?1:0,te=o[j][2]>=3?1:0,be=o[j][3]>=3?1:0,it=o[j][0]>=2?1:0,ut=o[j][1]>=2?1:0,jt=o[j][2]>=2?1:0,fe=o[j][3]>=2?1:0,Lt=o[j][0]>=1?1:0,Pe=o[j][1]>=1?1:0,An=o[j][2]>=1?1:0,we=o[j][3]>=1?1:0,Je=F-nt+l,Nt=b-ct+l,tn=B-te+l,$n=G-be+l,gn=F-it+2*l,Vn=b-ut+2*l,cn=B-jt+2*l,ei=G-fe+2*l,Xn=F-Lt+3*l,Gn=b-Pe+3*l,pe=B-An+3*l,hn=G-we+3*l,I=F-1+4*l,bt=b-1+4*l,en=B-1+4*l,Bt=G-1+4*l,rt=f&255,Ee=m&255,ye=M&255,ve=T&255,A=a[rt+a[Ee+a[ye+a[ve]]]]%32,S=a[rt+nt+a[Ee+ct+a[ye+te+a[ve+be]]]]%32,Y=a[rt+it+a[Ee+ut+a[ye+jt+a[ve+fe]]]]%32,_t=a[rt+Lt+a[Ee+Pe+a[ye+An+a[ve+we]]]]%32,ft=a[rt+1+a[Ee+1+a[ye+1+a[ve+1]]]]%32,Ct=.6-F*F-b*b-B*B-G*G;Ct<0?h=0:(Ct*=Ct,h=Ct*Ct*this._dot4(r[A],F,b,B,G));let vt=.6-Je*Je-Nt*Nt-tn*tn-$n*$n;vt<0?p=0:(vt*=vt,p=vt*vt*this._dot4(r[S],Je,Nt,tn,$n));let at=.6-gn*gn-Vn*Vn-cn*cn-ei*ei;at<0?u=0:(at*=at,u=at*at*this._dot4(r[Y],gn,Vn,cn,ei));let lt=.6-Xn*Xn-Gn*Gn-pe*pe-hn*hn;lt<0?d=0:(lt*=lt,d=lt*lt*this._dot4(r[_t],Xn,Gn,pe,hn));let yt=.6-I*I-bt*bt-en*en-Bt*Bt;return yt<0?x=0:(yt*=yt,x=yt*yt*this._dot4(r[ft],I,bt,en,Bt)),27*(h+p+u+d+x)}_dot(t,e,n){return t[0]*e+t[1]*n}_dot3(t,e,n,s){return t[0]*e+t[1]*n+t[2]*s}_dot4(t,e,n,s,r){return t[0]*e+t[1]*n+t[2]*s+t[3]*r}};var ia=class i extends ns{constructor(t,e,n=512,s=512,r,o,a){super(),this.width=n,this.height=s,this.clear=!0,this.camera=e,this.scene=t,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=Ep(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new ui(this.width,this.height,{type:mi,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new oi({defines:Object.assign({},ml.defines),uniforms:es.clone(ml.uniforms),vertexShader:ml.vertexShader,fragmentShader:ml.fragmentShader,blending:Ui,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Ua,this.normalMaterial.blending=Ui,this.pdMaterial=new oi({defines:Object.assign({},xl.defines),uniforms:es.clone(xl.uniforms),vertexShader:xl.vertexShader,fragmentShader:xl.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new oi({defines:Object.assign({},gl.defines),uniforms:es.clone(gl.uniforms),vertexShader:gl.vertexShader,fragmentShader:gl.fragmentShader,blending:Ui}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new oi({uniforms:es.clone(js.uniforms),vertexShader:js.vertexShader,fragmentShader:js.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Wa,blendDst:jr,blendEquation:Ts,blendSrcAlpha:Ha,blendDstAlpha:jr,blendEquationAlpha:Ts}),this.blendMaterial=new oi({uniforms:es.clone(Rh.uniforms),vertexShader:Rh.vertexShader,fragmentShader:Rh.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Ec,blendSrc:Wa,blendDst:jr,blendEquation:Ts,blendSrcAlpha:Ha,blendDstAlpha:jr,blendEquationAlpha:Ts}),this._fsQuad=new Qs(null),this._originalClearColor=new Pt,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}setSize(t,e){this.width=t,this.height=e,this.gtaoRenderTarget.setSize(t,e),this.normalRenderTarget&&this.normalRenderTarget.setSize(t,e),this.pdRenderTarget.setSize(t,e),this.gtaoMaterial.uniforms.resolution.value.set(t,e),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(t,e),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(t,e){if(t!==void 0)this.depthTexture=t,this.normalTexture=e,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){let s=new Os;s.format=zs,s.type=gr,this.normalRenderTarget=new ui(this.width,this.height,{minFilter:_i,magFilter:_i,type:mi,depthTexture:s})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}let n=this.normalTexture?1:0;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(t){t?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(t.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(t.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(t){t.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=t.radius),t.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=t.distanceExponent),t.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=t.thickness),t.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=t.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),t.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=t.scale),t.samples!==void 0&&t.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=t.samples,this.gtaoMaterial.needsUpdate=!0),t.screenSpaceRadius!==void 0&&(t.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=t.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(t){let e=!1;t.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=t.lumaPhi),t.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=t.depthPhi),t.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=t.normalPhi),t.radius!==void 0&&t.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=t.radius),t.radiusExponent!==void 0&&t.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=t.radiusExponent,e=!0),t.rings!==void 0&&t.rings!==this.pdRings&&(this.pdRings=t.rings,e=!0),t.samples!==void 0&&t.samples!==this.pdSamples&&(this.pdSamples=t.samples,e=!0),e&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=ad(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,e,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case i.OUTPUT.Off:break;case i.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Ui,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=Ui,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=Ui,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=Ui,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Ui,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(t,this.blendMaterial,this.renderToScreen?null:e);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(t,e,n,s,r){t.getClearColor(this._originalClearColor);let o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this._fsQuad.material=e,this._fsQuad.render(t),t.autoClear=a,t.setClearColor(this._originalClearColor),t.setClearAlpha(o)}_renderOverride(t,e,n,s,r){t.getClearColor(this._originalClearColor);let o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,s=e.clearColor||s,r=e.clearAlpha||r,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this.scene.overrideMaterial=e,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=a,t.setClearColor(this._originalClearColor),t.setClearAlpha(o)}_overrideVisibility(){let t=this.scene,e=this._visibilityCache;t.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,e.push(n))})}_restoreVisibility(){let t=this._visibilityCache;for(let e=0;e<t.length;e++)t[e].visible=!0;t.length=0}_generateNoise(t=64){let e=new Ph,n=t*t*4,s=new Uint8Array(n);for(let o=0;o<t;o++)for(let a=0;a<t;a++){let c=o,l=a;s[(o*t+a)*4]=(e.noise(c,l)*.5+.5)*255,s[(o*t+a)*4+1]=(e.noise(c+t,l)*.5+.5)*255,s[(o*t+a)*4+2]=(e.noise(c,l+t)*.5+.5)*255,s[(o*t+a)*4+3]=(e.noise(c+t,l+t)*.5+.5)*255}let r=new dr(s,t,t,ms,Xi);return r.wrapS=ws,r.wrapT=ws,r.needsUpdate=!0,r}};ia.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var Ov={uniforms:{tDiffuse:{value:null},uTime:{value:0},uVig:{value:.32},uGrain:{value:.035},uNight:{value:0},uRes:{value:new Qt(1,1)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
    }`};function Tp(i,t,e,n,s,r){if(n==="low")return null;let o=new ui(s,r,{type:mi,samples:n==="high"?4:0}),a=new Th(i,o);a.addPass(new Ah(t,e));let c=null;if(n==="high"){c=new ia(t,e,s,r),c.output=ia.OUTPUT.Default,c.blendIntensity=.85,c.updateGtaoMaterial({radius:.55,distanceExponent:1.4,thickness:1.2,scale:1,samples:12}),c.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:6,rings:2,samples:12});let p=c.setSize.bind(c);c.setSize=(u,d)=>p(Math.max(1,u>>1),Math.max(1,d>>1)),a.addPass(c)}let l=new na(new Qt(s/2,r/2),0,.55,1.6);l.enabled=!1,a.addPass(l),a.addPass(new Ch);let h=new ea(Ov);return a.addPass(h),{composer:a,bloom:l,grade:h,gtao:c,setSize(p,u,d){a.setPixelRatio(d),a.setSize(p,u),l.resolution.set(p*d/2,u*d/2),h.uniforms.uRes.value.set(p*d,u*d)},dispose(){a.dispose(),c&&c.dispose()}}}var Cs=window.gsap,Kn=i=>i<0?0:i>1?1:i,so=i=>1-Math.pow(1-i,3),Ap=i=>1+2.4*Math.pow(i-1,3)+1.4*Math.pow(i-1,2),bn=(i,t,e)=>i+(t-i)*e,Rt=i=>new Pt(i),ld=(i,t,e,n)=>i.copy(t).lerp(e,n),wi=12400,pi=1e4,gi=400,Bv=[[2400,400,2500,3300],[4e3,400,4100,2e3],[5700,400,5800,2e3],[2500,2e3,8700,2100],[400,3300,7600,3400],[6e3,3400,6100,9600],[7500,3400,7600,5900],[6100,5900,8700,6e3],[8700,400,8800,9600],[8800,3300,12e3,3400],[8800,5e3,12e3,5100]],cd=[["N",900,1800,"wh"],["N",7300,8100,"wh"],["N",9700,11100,"w"],["N",3e3,4e3,"d"],["E",3700,4700,"w"],["E",6400,7800,"w"],["S",9700,11300,"w"],["S",6700,8100,"w"],["S",800,2400,"w"],["S",3300,5100,"d"],["W",7300,8900,"w"],["W",4300,5700,"w"]],zv=[["h",2700,800,2050],["h",4600,700,2050],["h",6100,700,2050],["v",2350,800,2450],["v",2350,800,8750],["v",3550,800,8750],["v",5150,700,8750],["v",5050,700,7550],["h",7800,800,5950],["h",2700,1600,3350]],kr=[8800,3400,12e3,5e3],_r=[800,1e4,5800,12500],ro=[2500,-1400,4500,0],qe=.4,Ei=.25,oo=11,ao=.25,ks=qe+oo*Ei+ao,vi=ti.degToRad(30),Ri=.5,Qe={block:Rt("#DAD7D0"),concrete:Rt("#A9A7A1"),sand:Rt("#C9B28C"),earth:Rt("#5E5042"),xps:Rt("#B8C3C4"),pile:Rt("#3A3C41"),wood:Rt("#B08D66"),yellow:Rt("#FFC014"),metal:Rt("#555B64"),plaster:Rt("#E9E3D7"),plinth:Rt("#3B3C40"),frame:Rt("#26282C"),glass:Rt("#56677A"),deck:Rt("#8A684A"),picket:Rt("#7E6853"),paver:Rt("#A6A197"),spruce:Rt("#FFFFFF"),grassDry:Rt("#95A178"),grass:Rt("#6F8A4E"),snow:Rt("#F1F3F5"),autumnGrass:Rt("#B09A62"),birchLeaf:Rt("#86A05E"),autumnLeaf:Rt("#D99A35"),bush:Rt("#56714A"),warm:Rt("#FFB46A"),soffit:Rt("#D9D3C7"),sill:Rt("#A3A7AD")};function kv(i,t){t=t||{};let e=!!t.reduce;Cs&&Cs.ticker.lagSmoothing(250,50);let n=t.onEvent||function(){},s=Math.min(window.innerWidth,window.innerHeight)<600||/Mobi|Android/i.test(navigator.userAgent),r=new mh({antialias:!0,alpha:!1,powerPreference:"high-performance"}),o=r.getContext(),a=o.getExtension("WEBGL_debug_renderer_info"),c=a?String(o.getParameter(a.UNMASKED_RENDERER_WEBGL)):"",l=new URLSearchParams(location.search).get("q"),h=/SwiftShader|llvmpipe|Mali-(4|T[67])|Adreno \(TM\) [345]\d\d|PowerVR SGX|Intel\(R\) HD Graphics [2-5]\d{2,3}\b/i.test(c),p=/Radeon\(TM\) Vega \d|Vega \d Graphics|UHD Graphics|HD Graphics|Iris/i.test(c),u=l||(h?"low":s||p?"medium":"high"),d={high:1.5,medium:s?1.5:1.25,low:1},x=Math.min(window.devicePixelRatio||1,d[u]);r.setPixelRatio(x),r.outputColorSpace=$i,r.toneMapping=Qr,r.toneMappingExposure=1,r.shadowMap.enabled=!0,r.shadowMap.type=$r,r.shadowMap.autoUpdate=!1,r.localClippingEnabled=!0;let y=r.domElement;y.className="h3d__canvas",i.appendChild(y),i.classList.add("q-"+u);let f=new Oo,m=new Hi(30,1,.5,600),M={top:{value:Rt("#9DB4C8")},hor:{value:Rt("#E8E3D8")},sunDir:{value:new P(.5,.4,.6).normalize()},sunCol:{value:Rt("#FFE2B8")},sunAmt:{value:.35}},T=new oi({side:Bi,depthWrite:!1,fog:!1,uniforms:M,vertexShader:"varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:"uniform vec3 top; uniform vec3 hor; uniform vec3 sunDir; uniform vec3 sunCol; uniform float sunAmt; varying vec3 vP;void main(){ float h = clamp(vP.y, 0.0, 1.0); vec3 c = mix(hor, top, pow(h, 0.5));float s = max(dot(normalize(vP), sunDir), 0.0); c += sunCol * (pow(s, 6.0) * 0.4 + pow(s, 900.0) * 2.0) * sunAmt;gl_FragColor = vec4(c, 1.0); }"});f.add(new Be(new Wi(500,32,16),T)),f.fog=new Ea(Rt("#E6D7C2"),75,300);let _=new Oa(Rt("#C9D7E4"),Rt("#857A69"),1.25);f.add(_);let C=new ka(Rt("#FFF1DE"),2.4);C.castShadow=!0;let R=u==="high"&&!s?2048:1024;C.shadow.mapSize.set(R,R),C.shadow.bias=-4e-4,C.shadow.normalBias=.03,C.shadow.radius=4;let g=C.shadow.camera;g.left=-21,g.right=21,g.top=21,g.bottom=-21,g.near=5,g.far=100,f.add(C,C.target);let v=new qo(Rt("#FFB46A"),0,8,1.6),F=new qo(Rt("#FFB46A"),0,9,1.6);f.add(v,F);let b={block:new Gt({color:16777215,roughness:.95}),concrete:new Gt({color:Qe.concrete,roughness:.9}),sand:new Gt({color:Qe.sand,roughness:1}),earth:new Gt({color:Qe.earth,roughness:1,transparent:!0,opacity:0,polygonOffset:!0,polygonOffsetFactor:-2,depthWrite:!1}),xps:new Gt({color:Qe.xps,roughness:.8}),pile:new Gt({color:Qe.pile,roughness:.45,metalness:.6}),wood:new Gt({color:Qe.wood,roughness:.85}),yellow:new Gt({color:Qe.yellow,roughness:.6,emissive:Qe.yellow,emissiveIntensity:.15}),metal:new Gt({color:Qe.metal,roughness:.5,metalness:.2}),rib:new Gt({color:Rt("#7E858F"),roughness:.3,metalness:.35}),plaster:new Gt({color:Qe.plaster.clone(),roughness:.93,clippingPlanes:[new ji(new P(0,-1,0),0)]}),plinth:new Gt({color:Qe.plinth,roughness:.8}),frame:new Gt({color:Qe.frame,roughness:.55,metalness:.25}),glass:new Gt({color:Qe.glass,roughness:.04,metalness:.65,emissive:Qe.warm,emissiveIntensity:0}),deck:new Gt({color:16777215,roughness:.82}),picket:new Gt({color:Qe.picket,roughness:.85}),post:new Gt({color:Qe.frame,roughness:.5,metalness:.4}),paver:new Gt({color:16777215,roughness:.95}),spruce:new Gt({color:16777215,roughness:1,vertexColors:!0}),trunk:new Gt({color:16777215,roughness:.9,vertexColors:!0}),leaf:new Gt({color:Qe.birchLeaf.clone(),roughness:1,vertexColors:!0}),bush:new Gt({color:Qe.bush.clone(),roughness:1,vertexColors:!0}),twig:new Gt({color:16777215,roughness:.85,vertexColors:!0}),haze:new Gt({color:Rt("#B9B2AA"),roughness:1,transparent:!0,opacity:.34,depthWrite:!1}),office:new as({color:Qe.yellow,transparent:!0,opacity:0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4}),roofSnow:new Gt({color:Qe.snow,roughness:.9,transparent:!0,opacity:0}),soffit:new Gt({color:Qe.soffit,roughness:.9}),sill:new Gt({color:Qe.sill,roughness:.4,metalness:.5}),chrome:new Gt({color:Rt("#D2D5DA"),roughness:.25,metalness:.9}),lamp:new Gt({color:Rt("#FFF0D8"),emissive:Qe.warm,emissiveIntensity:0,roughness:.5}),film:new Gt({color:Rt("#DCE5EA"),roughness:.12,metalness:.1,transparent:!0,opacity:.32,depthWrite:!1}),bag:new Gt({color:Rt("#E6E2DA"),roughness:.9}),truck:new Gt({color:16777215,roughness:.5,metalness:.15,vertexColors:!0})};vp(b.block),yp(b.plaster),Sp(b.metal),b.plinth.clippingPlanes=b.plaster.clippingPlanes;{let N=document.createElement("canvas");N.width=64,N.height=8;let z=N.getContext("2d");z.fillStyle="#808080",z.fillRect(0,0,64,8),z.fillStyle="#9a9a9a",z.fillRect(30,0,4,8);let W=new Rr(N);W.wrapS=W.wrapT=ws,b.metal.bumpMap=W,b.metal.bumpScale=.6}let B=u==="low"?80:140,G=new Oi(640,640,B,B);G.rotateX(-Math.PI/2);let H=(N,z)=>{let W=Math.hypot(N,z),X=ti.smoothstep(W,26,70);return(Math.sin(N*.04)*Math.cos(z*.045)*3+Math.sin(N*.09+z*.06)*1.1)*X};{let N=G.attributes.position;for(let z=0;z<N.count;z++)N.setY(z,H(N.getX(z),N.getZ(z)));G.computeVertexNormals()}let L=new Gt({color:Qe.grassDry.clone(),roughness:1});Mp(L);let q=new Be(G,L);q.receiveShadow=!0,f.add(q);let tt=(N,z)=>{let W=document.createElement("canvas");W.width=W.height=z;let X=W.getContext("2d"),Ht=X.createRadialGradient(z/2,z/2,0,z/2,z/2,z/2);return N.forEach(([se,xe])=>Ht.addColorStop(se,xe)),X.fillStyle=Ht,X.fillRect(0,0,z,z),new Rr(W)},J=tt([[0,"rgba(0,0,0,0.55)"],[.15,"rgba(0,0,0,0.5)"],[1,"rgba(0,0,0,0)"]],128),mt=tt([[0,"rgba(255,200,130,1)"],[.35,"rgba(255,170,90,0.35)"],[1,"rgba(255,150,70,0)"]],64),j=tt([[0,"rgba(255,255,255,1)"],[1,"rgba(255,255,255,0)"]],32),nt=new Be(new Oi(1,1),new as({map:J,transparent:!0,depthWrite:!1,opacity:0,polygonOffset:!0,polygonOffsetFactor:-3}));nt.rotation.x=-Math.PI/2,nt.position.y=.02,f.add(nt);let ct=[new as({color:Rt("#3E5548"),fog:!0}),new as({color:Rt("#6E8584"),fog:!0})],te=[Rt("#3E5548"),Rt("#738A88")],be=new Be(rd(190,8,7,3,260),ct[0]),it=new Be(rd(290,16,12,9,200),ct[1]);f.add(be,it);let ut=new Ne(1,1,1),jt=new Fn(.5,.5,1,12),fe=[sd(1),sd(2)],Lt=fp(5),Pe=yh(7,7,.17,.13,.6),An=yh(11,4,.35,.42,.3),we=mp(9),Je=yh(13,5,.15,.12,.62),Nt=new ri,tn=null,$n=[];{let N=u==="low"?80:u==="medium"?120:170,z=new Li(fe[0],b.spruce,N),W=new Li(Lt,b.trunk,40),X=new Li(Pe,b.leaf,40),Ht=new Li(we,b.twig,40),se=new Li(Je,b.haze,40),xe=zr(17),an=0,$t=0;for(let dt=0;dt<N*2&&an<N;dt++){let me=xe()*Math.PI*2,ue=38+Math.pow(xe(),.7)*95,ot=Math.sin(me),kt=Math.cos(me);if(kt>.15&&ue<110)continue;let nn=ot*ue,Tt=kt*ue,St=H(nn,Tt);if(xe()<.18&&$t<40&&ue<80){let xt=9+xe()*5;Nt.position.set(nn,St,Tt),Nt.scale.set(xt,xt,xt),Nt.rotation.set(0,xe()*6,0),Nt.updateMatrix(),W.setMatrixAt($t,Nt.matrix),X.setMatrixAt($t,Nt.matrix),Ht.setMatrixAt($t,Nt.matrix),se.setMatrixAt($t,Nt.matrix),$t++;continue}let he=11+xe()*10;Nt.position.set(nn,St-.3,Tt),Nt.scale.set(he*(.9+xe()*.3),he,he*(.9+xe()*.3)),Nt.rotation.set(0,xe()*6,0),Nt.updateMatrix(),z.setMatrixAt(an++,Nt.matrix)}z.count=an,W.count=$t,X.count=$t,Ht.count=$t,se.count=$t,Ht.visible=se.visible=!1,f.add(z,W,X,Ht,se),tn=X,$n=[Ht,se]}let gn={uTime:{value:0},uWind:{value:u==="low"?0:1},uZone:{value:[0,0,1,1]},uZoneK:{value:0},uHouse:{value:[0,0,1,1]},uHouseK:{value:0},uSnow:{value:0},uGrow:{value:1},uPath:{value:[0,0,.1,.1]},uPathK:{value:0}},Vn=new Gt({color:Rt("#FFFFFF"),roughness:.95,side:Ni});bp(Vn,gn);let cn=s?5e3:26e3,ei={high:cn,medium:s?cn:Math.round(cn*.55),low:s?2200:2500},Xn=pp();{let N=Xn.attributes.normal;for(let z=0;z<N.count;z++)N.setXYZ(z,0,1,0)}let Gn=new Li(Xn,Vn,cn);{let N=zr(99),z=new Pt,W=[Rt("#7C9457"),Rt("#718C4E"),Rt("#87995D"),Rt("#93A062"),Rt("#6A8449")];for(let X=0;X<cn;X++){let Ht,se,xe=s?30:34,an=s?-19:-21,$t=s?35:38,dt=s?12:14,me=s?16:22;if(X%3)Ht=(N()-.5)*xe,se=an+N()*$t;else{let ot=N()*6.283,kt=dt+N()*me;Ht=Math.cos(ot)*kt,se=Math.sin(ot)*kt}let ue=.8+N()*.5;Nt.position.set(Ht,H(Ht,se),se),Nt.rotation.set((N()-.5)*.3,N()*6.28,0),Nt.scale.set(ue,ue*(.75+N()*.5),ue),Nt.updateMatrix(),Gn.setMatrixAt(X,Nt.matrix),Gn.setColorAt(X,z.copy(W[N()*W.length|0]).multiplyScalar(.94+N()*.14))}Gn.count=ei[u],Gn.frustumCulled=!1,Gn.receiveShadow=!0,f.add(Gn)}class pe{constructor(z,W,X,Ht,se){se=se||{},this.items=X,this.mode=Ht,this.d=se.d||.12,this.h=se.h||1.6,this.mesh=new Li(z,W,Math.max(1,X.length)),this.mesh.count=X.length,this.mesh.instanceMatrix.setUsage(rl),this.mesh.castShadow=se.cast!==!1,this.mesh.receiveShadow=se.receive!==!1,this.mesh.frustumCulled=!1,se.colors&&X.forEach((xe,an)=>this.mesh.setColorAt(an,xe.c)),this.last=-1,this.update(0,!0)}update(z,W){if(!W&&Math.abs(z-this.last)<1e-5)return!1;this.last=z;let X=this.d,Ht=this.items,se=this.mode,xe=!1,an=!1;for(let $t=0;$t<Ht.length;$t++){let dt=Ht[$t],me=Kn((z-dt.t*(1-X))/X),ue=me<=.001?0:me>=1?2:1;if(ue!==0&&(xe=!0),!(!W&&ue!==1&&dt._s===ue)){if(dt._s=ue,an=!0,me<=.001)Nt.scale.set(0,0,0),Nt.position.set(dt.x,dt.y,dt.z),Nt.rotation.set(0,0,0);else if(Nt.rotation.set(dt.rx||0,dt.ry||0,dt.rz||0,"YXZ"),se==="drop"){let ot=so(Math.min(1,me/.8)),kt=me>.72?Math.sin((me-.72)/.28*Math.PI)*.06:0;Nt.position.set(dt.x,dt.y+(1-ot)*this.h-dt.sy*kt/2,dt.z),Nt.scale.set(dt.sx*(1+kt*.4),dt.sy*(1-kt),dt.sz*(1+kt*.4))}else if(se==="grow"){let ot=so(me);Nt.position.set(dt.x,dt.y-dt.sy/2+dt.sy*ot/2,dt.z),Nt.scale.set(dt.sx,Math.max(1e-4,dt.sy*ot),dt.sz)}else if(se==="growBase"){let ot=Ap(me);Nt.position.set(dt.x,dt.y,dt.z),Nt.scale.set(dt.sx*ot,dt.sy*ot,dt.sz*ot)}else if(se==="screw"){let ot=so(me);Nt.position.set(dt.x,dt.y+(1-ot)*this.h,dt.z),Nt.rotation.y=(1-ot)*14,Nt.scale.set(dt.sx,dt.sy,dt.sz)}else if(se==="slideX"){let ot=so(me);Nt.position.set(dt.x-dt.sx/2+dt.sx*ot/2,dt.y,dt.z),Nt.scale.set(Math.max(1e-4,dt.sx*ot),dt.sy,dt.sz)}else{let ot=Ap(me);Nt.position.set(dt.x,dt.y,dt.z),Nt.scale.set(dt.sx*ot,dt.sy*ot,dt.sz*ot)}Nt.updateMatrix(),this.mesh.setMatrixAt($t,Nt.matrix)}}return an&&(this.mesh.instanceMatrix.needsUpdate=!0),this.mesh.visible=xe,!0}}let hn=null,I={},bt={},en={},Bt=1,rt=N=>(N-wi/2)/1e3*Bt,Ee=N=>(N-pi/2)/1e3*Bt,ye=new Set([ut,jt,Xn,Lt,Pe,An,we,Je,...fe]);function ve(N,z,W,X,Ht){let se=[],xe=N,an=Ht.slice().sort((dt,me)=>dt[0]-me[0]);for(let dt of an)dt[1]<=xe||dt[0]>=z||(dt[0]>xe&&se.push([xe,dt[0]]),xe=Math.max(xe,dt[1]));xe<z&&se.push([xe,z]);let $t=[];for(let[dt,me]of se){let ue=dt,ot=N+X+Math.ceil((ue-N-X)/W+1e-6)*W;for(ot-ue<.08*W&&(ot+=W);ue<me-1e-4;){let kt=Math.min(ot,me);kt-ue>.02&&$t.push([ue,kt]),ue=kt,ot+=W}}return $t}let A=N=>N==="d"?[0,8]:N==="wh"?[5,8]:[3,8];function S(N){hn&&(f.remove(hn),hn.traverse(Tt=>{Tt.geometry&&!ye.has(Tt.geometry)&&Tt.geometry.dispose(),Tt.isInstancedMesh&&Tt.dispose()})),Bt=N,hn=new Ze,I={},bt={},en={};let z=wi/1e3*Bt,W=pi/1e3*Bt,X=gi/1e3*Bt,Ht={N:{fixed:"z",c:Ee(gi/2)},S:{fixed:"z",c:Ee(pi-gi/2)},W:{fixed:"x",c:rt(gi/2)},E:{fixed:"x",c:rt(wi-gi/2)}};{let St=[[-z/2,-W/2],[z/2,-W/2],[z/2,W/2],[-z/2,W/2]],he=[],xt=[];St.forEach(([Le,Ae],de)=>{let Zt=Math.sign(Le),ae=Math.sign(Ae);[[Le+Zt*1.2,Ae],[Le,Ae+ae*1.2]].forEach(([ke,dn],Ot)=>{let Wt=(de*2+Ot)/8;he.push({x:ke,y:.3,z:dn,sx:.06,sy:.6,sz:.06,t:Wt}),xt.push({x:ke,y:.62,z:dn,sx:.07,sy:.06,sz:.07,t:Wt})})}),I.stake=new pe(ut,b.wood,he,"grow",{d:.3}),I.stakeTip=new pe(ut,b.yellow,xt,"pop",{d:.3});let At=.5,Yt=.014;I.string=new pe(ut,b.yellow,[{x:0,y:At,z:-W/2,sx:z+2*1.2,sy:Yt,sz:Yt,t:.2},{x:z/2,y:At,z:0,sx:Yt,sy:Yt,sz:W+2*1.2,t:.4},{x:0,y:At,z:W/2,sx:z+2*1.2,sy:Yt,sz:Yt,t:.6},{x:-z/2,y:At,z:0,sx:Yt,sy:Yt,sz:W+2*1.2,t:.8}],"slideX",{d:.35,cast:!1}),I.lime=new pe(ut,new as({color:15987178}),[{x:0,y:.012,z:-W/2,sx:z,sy:.01,sz:.05,t:.3},{x:z/2,y:.012,z:0,sx:.05,sy:.01,sz:W,t:.5},{x:0,y:.012,z:W/2,sx:z,sy:.01,sz:.05,t:.7},{x:-z/2,y:.012,z:0,sx:.05,sy:.01,sz:W,t:.9}],"slideX",{d:.4,cast:!1}),en.dimW=new P(-z*.3,.5,W/2+1.2+.2),en.dimD=new P(z/2+1.2+.2,.5,0),en.found=new P(z/2,qe,W/2)}bt.earth=new Be(new Oi(z+3,W+3),b.earth),bt.earth.rotation.x=-Math.PI/2,bt.earth.position.y=.015,bt.earth.receiveShadow=!0,hn.add(bt.earth),bt.sand=new Be(ut,b.sand),bt.sand.receiveShadow=!0,hn.add(bt.sand);{let Tt=[],St=1.2*Bt,he=.6*Bt,xt=z+.3,At=W+.3,Yt=Math.ceil(xt/St)+1,Le=Math.ceil(At/he);for(let Ae=0;Ae<Yt;Ae++)for(let de=0;de<Le;de++){let Zt=de%2*St*.5,ae=Math.max(-xt/2,-xt/2+Ae*St-Zt),ke=Math.min(-xt/2+(Ae+1)*St-Zt,xt/2);if(ke-ae<.05)continue;let dn=-At/2+de*he,Ot=Math.min(dn+he,At/2),Wt=(ae+ke)/2,ge=(dn+Ot)/2;Tt.push({x:Wt,y:.21,z:ge,sx:ke-ae-.015,sy:.1,sz:Ot-dn-.015,t:Kn((Wt+xt/2)/xt*.75+(ge+At/2)/At*.25)})}I.xps=new pe(ut,b.xps,Tt,"drop",{d:.12,h:1.2})}bt.slab=new Be(ut,b.concrete),bt.slab.castShadow=bt.slab.receiveShadow=!0,hn.add(bt.slab);{let Tt=[],St=[],he=(de,Zt,ae,ke,dn)=>{let Ot=Math.hypot(ae-de,ke-Zt),Wt=Math.max(1,Math.round(Ot/dn));for(let ge=0;ge<=Wt;ge++)St.push([bn(de,ae,ge/Wt),bn(Zt,ke,ge/Wt)])},xt=z/2-X/2,At=W/2-X/2;he(-xt,-At,xt,-At,2.1*Bt),he(-xt,At,xt,At,2.1*Bt),he(-xt,-At,-xt,At,2.1*Bt),he(xt,-At,xt,At,2.1*Bt),he(rt(8750),-At,rt(8750),At,2.1*Bt),he(-xt,Ee(3350),rt(8750),Ee(3350),2.1*Bt);let Yt=new Set;St.forEach(([de,Zt])=>{let ae=Math.round(de*4)+":"+Math.round(Zt*4);Yt.has(ae)||(Yt.add(ae),Tt.push({x:de,y:.15-1.4,z:Zt,sx:.12,sy:2.8,sz:.12,t:Kn((de+z/2)/z*.7+(Zt+W/2)/W*.3)}))}),I.piles=new pe(jt,b.pile,Tt,"screw",{d:.1,h:2.6});let Le=.25,Ae=.3;I.grill=new pe(ut,b.concrete,[{x:0,y:Le,z:-At,sx:z,sy:Ae,sz:X,t:0},{x:xt,y:Le,z:0,sx:X,sy:Ae,sz:W,t:.2},{x:0,y:Le,z:At,sx:z,sy:Ae,sz:X,t:.4},{x:-xt,y:Le,z:0,sx:X,sy:Ae,sz:W,t:.6},{x:rt(8750),y:Le,z:0,sx:.3*Bt,sy:Ae,sz:W-X,t:.8},{x:(rt(8750)-xt)/2,y:Le,z:Ee(3350),sx:rt(8750)+xt,sy:Ae,sz:.3*Bt,t:.9}],"slideX",{d:.35}),bt.floor=new Be(ut,b.concrete),bt.floor.castShadow=bt.floor.receiveShadow=!0,hn.add(bt.floor)}bt.office=new Be(new Oi(1,1),b.office),bt.office.rotation.x=-Math.PI/2,bt.office.position.set((rt(kr[0])+rt(kr[2]))/2,qe+.012,(Ee(kr[1])+Ee(kr[3]))/2),bt.office.scale.set(rt(kr[2])-rt(kr[0]),Ee(kr[3])-Ee(kr[1]),1),hn.add(bt.office),en.office=bt.office.position.clone().setY(qe+.3);let se=[],xe=[],an=(Tt,St)=>new Pt(Qe.block).multiplyScalar(.93+.09*$s(Tt*.013+St*7.7));for(let Tt=0;Tt<oo;Tt++){let St=qe+Tt*Ei+Ei/2,he=Tt%2===1;for(let xt of["N","S","W","E"]){let At=Ht[xt],Yt,Le;xt==="N"||xt==="S"?(Yt=he?gi:0,Le=he?wi-gi:wi):(Yt=he?0:gi,Le=he?pi:pi-gi);let Ae=[],de=[];cd.filter(Zt=>Zt[0]===xt).forEach(Zt=>{let[ae,ke]=A(Zt[3]);Tt>=ae&&Tt<=ke&&Ae.push([Zt[1],Zt[2]]),Tt===ke+1&&de.push([Zt[1]-250,Zt[2]+250])}),ve(Yt,Le,600,he?300:0,Ae.concat(de)).forEach(([Zt,ae])=>{let ke=(Zt+ae)/2,dn=(ae-Zt)/1e3*Bt,Ot=xt==="N"?ke/wi*.25:xt==="E"?.25+ke/pi*.25:xt==="S"?.5+(1-ke/wi)*.25:.75+(1-ke/pi)*.25,Wt=Kn((Tt+Ot*.9)/(oo+.2)),ge=At.fixed==="z"?{x:rt(ke),y:St,z:At.c,sx:dn-.01,sy:Ei-.01,sz:X,t:Wt}:{x:At.c,y:St,z:Ee(ke),sx:X,sy:Ei-.01,sz:dn-.01,t:Wt};ge.c=an(ke+xt.charCodeAt(0)*97,Tt),se.push(ge)}),de.forEach(([Zt,ae])=>{let ke=(Zt+ae)/2,dn=(ae-Zt)/1e3*Bt,Ot=At.fixed==="z"?{x:rt(ke),y:St,z:At.c,sx:dn,sy:Ei,sz:X*.98}:{x:At.c,y:St,z:Ee(ke),sx:X*.98,sy:Ei,sz:dn};Ot.t=xe.length%13/13,xe.push(Ot)})}Bv.forEach((xt,At)=>{let Yt=xt[2]-xt[0]>xt[3]-xt[1],Le=Yt?xt[0]:xt[1],Ae=Yt?xt[2]:xt[3],de=Yt?(xt[1]+xt[3])/2:(xt[0]+xt[2])/2,Zt=[];zv.forEach(ae=>{ae[0]==="h"!==Yt||Math.abs(ae[3]-de)>60||Tt<=8&&Zt.push([ae[1],ae[1]+ae[2]])}),ve(Le,Ae,600,he?300:0,Zt).forEach(([ae,ke])=>{let dn=(ae+ke)/2,Ot=(ke-ae)/1e3*Bt,Wt=Kn((Tt+.95)/(oo+.2)),ge=Yt?{x:rt(dn),y:St,z:Ee(de),sx:Ot-.01,sy:Ei-.01,sz:.1*Bt,t:Wt}:{x:rt(de),y:St,z:Ee(dn),sx:.1*Bt,sy:Ei-.01,sz:Ot-.01,t:Wt};ge.c=an(dn+At*31,Tt).multiplyScalar(1.02),se.push(ge)})})}I.walls=new pe(ut,b.block,se,"drop",{d:.06,h:1.4,colors:!0}),I.lintel=new pe(ut,b.concrete,xe,"drop",{d:.25,h:.8});{let Tt=qe+oo*Ei+ao/2;I.belt=new pe(ut,b.concrete,[{x:0,y:Tt,z:Ee(gi/2),sx:z,sy:ao,sz:X,t:0},{x:rt(wi-gi/2),y:Tt,z:0,sx:X,sy:ao,sz:W-2*X,t:.25},{x:0,y:Tt,z:Ee(pi-gi/2),sx:z,sy:ao,sz:X,t:.5},{x:rt(gi/2),y:Tt,z:0,sx:X,sy:ao,sz:W-2*X,t:.75}],"grow",{d:.3}),en.belt=new P(rt(wi-gi/2),Tt+.2,Ee(pi-gi/2)),en.walls=new P(rt(wi*.62),qe+1.6,Ee(pi))}{let Tt=[];for(let St=0;St<12;St++){let he=pi/2e3*Bt-(St+1)*Ei/Math.tan(vi)-.05;if(he<.15)break;let xt=ks+St*Ei+Ei/2;for(let At of[rt(gi/2),rt(wi-gi/2)])ve(-he*1e3,he*1e3,600*Bt,St%2?300*Bt:0,[]).forEach(([Yt,Le])=>{Tt.push({x:At,y:xt,z:(Yt+Le)/2e3,sx:X,sy:Ei-.01,sz:(Le-Yt)/1e3-.01,t:Kn(St/11+(At>0?.04:0)),c:an(Yt+At*7,St+20)})})}I.gable=new pe(ut,b.block,Tt,"drop",{d:.12,h:1,colors:!0})}let $t=pi/2e3*Bt,dt=($t+Ri)/Math.cos(vi),me=-z/2-Ri,ue=z/2+Ri,ot=ks+$t*Math.tan(vi),kt=ot-($t+Ri)*Math.tan(vi),nn=(Tt,St)=>{let he=Tt*($t+Ri)/2;return{y:ot-($t+Ri)/2*Math.tan(vi)+Math.cos(vi)*St,z:he+Tt*Math.sin(vi)*St}};{let Tt=[],St=[],he=[],xt=[],At=[];for(let Zt of[1,-1]){let ae=Math.round((ue-me)/.6);for(let Wt=0;Wt<=ae;Wt++){let ge=bn(me+.05,ue-.05,Wt/ae),Ce=nn(Zt,.1);Tt.push({x:ge,y:Ce.y,z:Ce.z,sx:.06,sy:.2,sz:dt,rx:Zt*vi,t:Kn(Wt/ae*.85+(Zt<0?.1:0))})}let ke=.5,dn=Math.ceil((ue-me)/ke);for(let Wt=0;Wt<dn;Wt++){let ge=me+Wt*ke,Ce=Math.min(ge+ke,ue),Un=Kn(Wt/dn*.9+(Zt<0?.06:0)),sn=nn(Zt,.215),qn=nn(Zt,.245),_n=nn(Zt,.27);St.push({x:(ge+Ce)/2,y:sn.y,z:sn.z,sx:Ce-ge-.004,sy:.02,sz:dt+.06,rx:Zt*vi,t:Un}),he.push({x:Ce,y:qn.y,z:qn.z,sx:.05,sy:.055,sz:dt+.06,rx:Zt*vi,t:Un}),xt.push({x:(ge+Ce)/2,y:_n.y+.02,z:_n.z,sx:Ce-ge,sy:.08,sz:dt-.35,rx:Zt*vi,t:0})}let Ot=.9;for(let Wt of[0,.1]){let ge=Zt*($t+Ri-(Ot+Wt)*Math.cos(vi)),Ce=kt+(Ot+Wt)*Math.sin(vi)+.3;At.push({x:0,y:Ce-.02,z:ge,sx:z*.9,sy:.018,sz:.018,t:0})}}I.rafters=new pe(ut,b.wood,Tt,"drop",{d:.15,h:1.2}),I.metal=new pe(ut,b.metal,St,"drop",{d:.14,h:1.6}),I.ribs=new pe(ut,b.rib,he,"drop",{d:.14,h:1.6,cast:!1}),I.roofSnow=new pe(ut,b.roofSnow,xt,"pop",{d:.01,cast:!1}),I.guards=new pe(ut,b.frame,At,"pop",{d:1,cast:!1});let Yt=[],Le=[],Ae=[],de=[];for(let Zt of[1,-1]){Yt.push({x:0,y:kt+.08,z:Zt*($t+Ri+.02),sx:ue-me+.06,sy:.24,sz:.04,t:0}),Le.push({x:0,y:kt-.03,z:Zt*($t+Ri/2+.03),sx:ue-me,sy:.02,sz:Ri-.02,t:0}),Ae.push({x:0,y:kt+.02,z:Zt*($t+Ri+.12),sx:ue-me+.1,sy:.12,sz:.14,t:0});for(let ae of[-1,1])de.push({x:ae*(z/2+.15),y:(kt+.02)/2,z:Zt*($t+Ri+.12),sx:.09,sy:kt+.02,sz:.09,t:0})}for(let Zt of[me-.02,ue+.02])for(let ae of[1,-1]){let ke=nn(ae,.1);Yt.push({x:Zt,y:ke.y,z:ke.z,sx:.04,sy:.28,sz:dt+.05,rx:ae*vi,t:0});let dn=nn(ae,-.02);Le.push({x:Zt+Math.sign(Zt)*-.25,y:dn.y,z:dn.z,sx:.48,sy:.02,sz:dt,rx:ae*vi,t:0})}I.fascia=new pe(ut,b.frame,Yt,"pop",{d:1}),I.soffit=new pe(ut,b.soffit,Le,"pop",{d:1,cast:!1}),I.gutter=new pe(ut,b.frame,Ae,"pop",{d:1,cast:!1}),I.pipes=new pe(jt,b.frame,de,"grow",{d:1}),bt.ridge=new Be(ut,b.metal),bt.ridge.position.set(0,ot+.26,0),bt.ridge.rotation.x=Math.PI/4,bt.ridge.userData.size=[ue-me,.24,.24],bt.ridge.castShadow=!0,hn.add(bt.ridge),en.roof=new P(-z*.18,ot-.6,$t*.45)}{let Tt=[],St=[],he=[],xt=[],At=[],Yt=[],Le=[];cd.forEach(([Ae,de,Zt,ae])=>{let[ke,dn]=A(ae),Ot=qe+ke*Ei,Wt=qe+(dn+1)*Ei,ge=(de+Zt)/2,Ce=(Zt-de)/1e3*Bt,Un=Ht[Ae],sn=Ae==="N"||Ae==="W"?-1:1,qn=X*.12*sn,_n=.065,Rn=(Ii,Ms,ki)=>Un.fixed==="z"?{x:rt(ge)+Ii,y:Ms,z:Un.c+(ki===void 0?qn:ki)}:{x:Un.c+(ki===void 0?qn:ki),y:Ms,z:Ee(ge)+Ii},zn=(Ii,Ms,ki)=>Un.fixed==="z"?{sx:Ii,sy:Ms,sz:ki||.1}:{sx:ki||.1,sy:Ms,sz:Ii},si=Kn(Tt.length/80),Mi=(Ii,Ms,ki,yr)=>Tt.push(Object.assign(Rn(Ii,Ms),zn(ki,yr),{t:si}));Mi(0,Wt-_n/2,Ce,_n),Mi(0,Ot+_n/2,Ce,_n),Mi(-Ce/2+_n/2,(Ot+Wt)/2,_n,Wt-Ot),Mi(Ce/2-_n/2,(Ot+Wt)/2,_n,Wt-Ot),ae!=="d"&&Ce>1.1&&Mi(0,(Ot+Wt)/2,_n*.8,Wt-Ot),ae==="w"&&Mi(0,Ot+(Wt-Ot)*.72,Ce,_n*.7),ae==="d"&&Ce>1.2&&Mi(0,(Ot+Wt)/2,_n,Wt-Ot);let ss=Object.assign(Rn(0,(Ot+Wt)/2),zn(Ce-.06,Wt-Ot-.06,.03),{t:si,door:ae==="d"&&Ce<1.2});if(ss.door?xt.push(ss):(ae==="d"&&(ss.terraceDoor=!0),St.push(ss)),ae!=="d"&&he.push(Object.assign(Rn(0,Ot-.02,sn*(X/2+.11)),zn(Ce+.1,.03,.2),{t:si})),ss.door){At.push(Object.assign(Rn(Ce*.36,qe+1.05,qn+sn*.06),zn(.04,.45,.04),{t:si}));for(let Ii of[-1,1])Le.push(Object.assign(Rn(Ii*(Ce/2+.35),qe+2.05,sn*(X/2+.12)),zn(.14,.26,.14),{t:si})),Yt.push(Object.assign(Rn(Ii*(Ce/2+.35),qe+1.95,sn*(X/2+.17)),zn(.09,.12,.05),{t:si}))}ae==="d"&&Ce>1.2&&(Le.push(Object.assign(Rn(Ce/2+.4,qe+2.05,sn*(X/2+.12)),zn(.14,.26,.14),{t:si})),Yt.push(Object.assign(Rn(Ce/2+.4,qe+1.95,sn*(X/2+.17)),zn(.09,.12,.05),{t:si})))}),I.frames=new pe(ut,b.frame,Tt,"pop",{d:.2}),I.glass=new pe(ut,b.glass,St,"pop",{d:.2,cast:!1}),I.door=new pe(ut,b.frame,xt,"pop",{d:.5}),I.handle=new pe(ut,b.chrome,At,"pop",{d:.5,cast:!1}),I.sill=new pe(ut,b.sill,he,"pop",{d:.3}),I.lampBody=new pe(ut,b.frame,Le,"pop",{d:.5,cast:!1}),I.lamp=new pe(ut,b.lamp,Yt,"pop",{d:.5,cast:!1}),bt.glows=new Ze,St.concat(Yt).forEach((Ae,de)=>{let Zt=de>=St.length,ae=new zo(new Zr({map:mt,color:16777215,transparent:!0,opacity:0,depthWrite:!1,blending:Fr,fog:!1})),ke=Zt?1.4:Math.max(Ae.sx,Ae.sz,.8)*2.2;ae.scale.set(ke,ke*.9,1),ae.position.set(Ae.x,Ae.y,Ae.z),ae.userData.lamp=Zt,bt.glows.add(ae)}),hn.add(bt.glows)}{let Tt=X/2+.035,St=.07,he=[],xt=[];for(let Yt of["N","S","W","E"]){let Le=Ht[Yt],Ae=Yt==="N"||Yt==="W"?-1:1,de=Yt==="N"||Yt==="S",Zt=de?-St*1e3/Bt:gi,ae=de?wi+St*1e3/Bt:pi-gi,ke=cd.filter(Ot=>Ot[0]===Yt),dn=[0,3,5,9,oo];for(let Ot=0;Ot<dn.length-1;Ot++){let Wt=dn[Ot],ge=dn[Ot+1],Ce=[];ke.forEach(Un=>{let[sn,qn]=A(Un[3]);sn<ge&&qn+1>Wt&&Ce.push([Un[1],Un[2]])}),ve(Zt,ae,1e9,0,Ce).forEach(([Un,sn])=>{let qn=(Un+sn)/2,_n=(sn-Un)/1e3*Bt,Rn=qe+Wt*Ei+(Wt===0?.04:0),zn=qe+ge*Ei+(ge===oo?ao:0);he.push(de?{x:rt(qn),y:(Rn+zn)/2,z:Le.c+Ae*Tt,sx:_n,sy:zn-Rn,sz:St}:{x:Le.c+Ae*Tt,y:(Rn+zn)/2,z:Ee(qn),sx:St,sy:zn-Rn,sz:_n})})}ke.forEach(([,Ot,Wt,ge])=>{let[Ce,Un]=A(ge),sn=qe+Ce*Ei,qn=qe+(Un+1)*Ei,_n=X*.38,Rn=Le.c+Ae*(X/2-_n/2+.035);for(let Mi of[Ot,Wt])he.push(de?{x:rt(Mi),y:(sn+qn)/2,z:Rn,sx:.03,sy:qn-sn,sz:_n}:{x:Rn,y:(sn+qn)/2,z:Ee(Mi),sx:_n,sy:qn-sn,sz:.03});let zn=(Ot+Wt)/2,si=(Wt-Ot)/1e3*Bt;he.push(de?{x:rt(zn),y:qn-.015,z:Rn,sx:si,sy:.03,sz:_n}:{x:Rn,y:qn-.015,z:Ee(zn),sx:_n,sy:.03,sz:si})}),xt.push(de?{x:0,y:qe/2+.02,z:Le.c+Ae*Tt,sx:z+2*St,sy:qe+.04,sz:St+.01}:{x:Le.c+Ae*Tt,y:qe/2+.02,z:0,sx:St+.01,sy:qe+.04,sz:W}),xt.push(de?{x:0,y:qe+.05,z:Le.c+Ae*(Tt+.05),sx:z+2*St+.1,sy:.025,sz:.12}:{x:Le.c+Ae*(Tt+.05),y:qe+.05,z:0,sx:.12,sy:.025,sz:W+.1})}for(let Yt of[rt(gi/2),rt(wi-gi/2)]){let Le=Yt<0?-1:1;for(let Ae=0;Ae<24;Ae++){let de=ks+Ae*.125,Zt=pi/2e3*Bt-(Ae+1)*.125/Math.tan(vi)+.06;if(Zt<.05)break;he.push({x:Yt+Le*Tt,y:de+.0625,z:0,sx:St,sy:.126,sz:Zt*2})}}let At=(Yt,Le)=>{let Ae=new Li(ut,Le,Yt.length);return Yt.forEach((de,Zt)=>{Nt.position.set(de.x,de.y,de.z),Nt.rotation.set(0,0,0),Nt.scale.set(de.sx,de.sy,de.sz),Nt.updateMatrix(),Ae.setMatrixAt(Zt,Nt.matrix)}),Ae.castShadow=Ae.receiveShadow=!0,Ae.frustumCulled=!1,Ae};bt.plaster=At(he,b.plaster),bt.plinth=At(xt,b.plinth),hn.add(bt.plaster,bt.plinth),en.plaster=new P(rt(wi),qe+1.9,Ee(pi*.3))}{let Tt=[],St=rt(_r[0]),he=rt(_r[2]),xt=Ee(_r[1]),At=Ee(_r[3]),Yt=Math.round((At-xt)/.15);for(let sn=0;sn<Yt;sn++){let qn=xt+(sn+.5)*(At-xt)/Yt;Tt.push({x:(St+he)/2,y:qe-.06,z:qn,sx:he-St,sy:.04,sz:(At-xt)/Yt-.012,t:sn/Yt,c:new Pt(Qe.deck).multiplyScalar(.9+$s(sn*3.3)*.2)})}for(let sn=0;sn<2;sn++)Tt.push({x:(St+he)/2,y:(qe-.08)*(1-sn*.5)/2,z:At+.17+sn*.32,sx:1.8*Bt,sy:(qe-.08)*(1-sn*.5),sz:.32,t:1,c:Qe.deck.clone()});I.deck=new pe(ut,b.deck,Tt,"slideX",{d:.25,colors:!0});let Le=[],Ae=[],de=qe-.04,Zt=.9,ae=(St+he)/2,ke=.95*Bt,dn=(sn,qn,_n,Rn,zn)=>{for(let si=0;si<=zn;si++)Le.push({x:bn(sn,_n,si/zn),y:de+Zt/2,z:bn(qn,Rn,si/zn),sx:.07,sy:Zt,sz:.07,t:si/zn})};dn(St+.05,At-.05,ae-ke,At-.05,3),dn(ae+ke,At-.05,he-.05,At-.05,2),dn(St+.05,xt+.3,St+.05,At-.05,2);let Ot=(sn,qn,_n,Rn)=>{let zn=Math.hypot(_n-sn,Rn-qn),si=Math.atan2(_n-sn,Rn-qn);Le.push({x:(sn+_n)/2,y:de+Zt,z:(qn+Rn)/2,sx:.06,sy:.07,sz:zn,ry:si,t:1}),Ae.push({x:(sn+_n)/2,y:de+Zt+.06,z:(qn+Rn)/2,sx:.1,sy:.05,sz:zn,ry:si,t:0})};Ot(St+.05,At-.05,ae-ke,At-.05),Ot(ae+ke,At-.05,he-.05,At-.05),Ot(St+.05,xt+.3,St+.05,At-.05),I.rail=new pe(ut,b.deck,Le.map(sn=>Object.assign(sn,{c:Qe.deck.clone().multiplyScalar(.85)})),"grow",{d:.3,colors:!0}),I.railSnow=new pe(ut,b.roofSnow,Ae,"pop",{d:1,cast:!1}),bt.deckBase=new Be(ut,b.concrete),bt.deckBase.position.set((St+he)/2,(qe-.08)/2,(xt+At)/2),bt.deckBase.userData.size=[he-St-.1,qe-.08,At-xt-.1],bt.deckBase.castShadow=bt.deckBase.receiveShadow=!0,hn.add(bt.deckBase),en.terrace=new P((St+he)/2,qe+.1,At),F.position.set(rt(5600),qe+2.2,Ee(pi)+.6);let Wt=rt(ro[0]),ge=rt(ro[2]),Ce=Ee(ro[1]),Un=Ee(ro[3]);I.porch=new pe(ut,b.concrete,[{x:(Wt+ge)/2,y:(qe-.02)/2,z:(Ce+Un)/2,sx:ge-Wt,sy:qe-.02,sz:Un-Ce,t:0},{x:(Wt+ge)/2,y:(qe-.2)/2,z:Ce-.17,sx:ge-Wt-.3,sy:qe-.2,sz:.34,t:.15},{x:(Wt+ge)/2,y:(qe-.3)/2,z:Ce-.47,sx:ge-Wt-.6,sy:qe-.3,sz:.3,t:.25}],"grow",{d:.4}),I.porchPost=new pe(ut,b.post,[{x:Wt+.1,y:qe+1.25,z:Ce+.1,sx:.1,sy:2.5,sz:.1,t:.35},{x:ge-.1,y:qe+1.25,z:Ce+.1,sx:.1,sy:2.5,sz:.1,t:.45}],"grow",{d:.4}),I.canopy=new pe(ut,b.metal,[{x:(Wt+ge)/2,y:qe+2.6,z:(Ce+Un)/2-.15,sx:ge-Wt+.5,sy:.08,sz:Un-Ce+.6,rx:-.12,t:0}],"pop",{d:1}),v.position.set((Wt+ge)/2,qe+2.2,Ce+.3),en.porch=new P(ge+.4,qe+2.6,Ce)}{let Tt=z/2,St=W/2,he=.03,xt=ks,At=ks+$t*Math.tan(vi),Yt=[],Le=(de,Zt)=>{let ae=new P(Zt[0]-de[0],Zt[1]-de[1],Zt[2]-de[2]),ke=ae.length();ae.normalize();let dn=Math.max(1,Math.floor(ke/.62));for(let Ot=0;Ot<dn;Ot++){let Wt=(Ot+.3)*(ke/dn),ge=new P(de[0],de[1],de[2]).addScaledVector(ae,Wt),Ce=Math.atan2(ae.x,ae.z),Un=-Math.asin(ti.clamp(ae.y,-1,1));Yt.push({x:ge.x,y:ge.y,z:ge.z,sx:.04,sy:.04,sz:Math.min(.36,ke/dn*.6),ry:Ce,rx:Un,t:0})}},Ae=[[-Tt,St],[Tt,St],[Tt,-St],[-Tt,-St]];for(let de=0;de<4;de++){let Zt=Ae[de],ae=Ae[(de+1)%4];Le([Zt[0],he,Zt[1]],[ae[0],he,ae[1]]),Le([Zt[0],xt,Zt[1]],[ae[0],xt,ae[1]]),Le([Zt[0],he,Zt[1]],[Zt[0],xt,Zt[1]])}Le([-Tt,At,0],[Tt,At,0]);for(let de of[-Tt,Tt])Le([de,xt,-St],[de,At,0]),Le([de,xt,St],[de,At,0]);b.ghost=b.ghost||new as({color:2369066,transparent:!0,opacity:.55,depthWrite:!1}),I.ghost=new pe(ut,b.ghost,Yt,"pop",{d:1,cast:!1,receive:!1}),bt.ghost=I.ghost.mesh}Object.values(I).forEach(Tt=>hn.add(Tt.mesh)),nt.scale.set(z*1.9,W*2.1,1),f.add(hn),_t(),Xt(),typeof ze!="undefined"&&(ze.life={az:-6,pol:66,r:15.5+3*Bt,ty:1,tx:rt(4200),tz:Ee(_r[3])+.8,abs:!0}),wt.layout({Wm:z,Dm:W,terr:{x0:rt(_r[0]),x1:rt(_r[2]),z0:Ee(_r[1]),z1:Ee(_r[3]),y:qe-.04}}),gn.uZone.value=[0,0,z/2+4,W/2+4],gn.uHouse.value=[0,(-W/2-1.9+W/2+2.9)/2,z/2+.3,(W+4.8)/2],We=!0,on(!0)}let Y=null;function _t(){Y&&f.remove(Y),Y=new Ze;let N=wi/1e3*Bt,z=pi/1e3*Bt,W=Math.max(14,N/2+8),X=-(z/2+12),Ht=z/2+12.5,se=[],xe=[],an=[],$t=[rt(3500)-1.4,rt(3500)+1.4],dt=(Ot,Wt,ge,Ce,Un,sn)=>{let qn=Math.hypot(ge-Ot,Ce-Wt),_n=Math.ceil(qn/2.5),Rn=Wt===Ce;for(let zn=0;zn<=_n;zn++){let si=zn/_n,Mi=bn(Ot,ge,si),ss=bn(Wt,Ce,si),Ii=bn(Un,sn,si);if(Rn&&Wt===X&&Mi>$t[0]&&Mi<$t[1]||se.push({x:Mi,y:.8,z:ss,sx:.08,sy:1.6,sz:.08,t:Ii}),zn===_n)continue;let ki=bn(Ot,ge,(zn+1)/_n),yr=bn(Wt,Ce,(zn+1)/_n),co=(Mi+ki)/2;if(Rn&&Wt===X&&co>$t[0]-1.25&&co<$t[1]+1.25)continue;for(let ho of[.35,1.2])xe.push({x:co,y:ho,z:(ss+yr)/2,sx:Rn?Math.abs(ki-Mi):.04,sy:.05,sz:Rn?.04:Math.abs(yr-ss),t:Ii});let Cp=Math.hypot(ki-Mi,yr-ss),hd=Math.floor(Cp/.17);for(let ho=0;ho<hd;ho++){let ud=(ho+.5)/hd,Rp=bn(Mi,ki,ud),Pp=bn(ss,yr,ud),dd=1.42+ho%2*.04;an.push({x:Rp+(Rn?0:.03),y:.12+dd/2,z:Pp+(Rn?.03:0),sx:Rn?.09:.02,sy:dd,sz:Rn?.02:.09,t:Kn(Ii+.01)})}}};dt(-W,Ht,W,Ht,0,.25),dt(W,Ht,W,X,.25,.5),dt(W,X,-W,X,.5,.75),dt(-W,X,-W,Ht,.75,1),I.fencePost=new pe(ut,b.post,se,"grow",{d:.05}),I.fenceRail=new pe(ut,b.post,xe,"grow",{d:.05,cast:!1}),I.picket=new pe(ut,b.picket,an,"grow",{d:.04});let me=[],ue=Ee(ro[1])-.75,ot=0;for(let Ot=X+.3;Ot<ue;Ot+=.54){for(let Wt of[-.27,.27])me.push({x:rt(3500)+Wt,y:.03,z:Ot,sx:.5,sy:.06,sz:.5,t:0,c:new Pt(Qe.paver).multiplyScalar(.9+$s(ot*1.7)*.18)});ot++}me.forEach((Ot,Wt)=>Ot.t=Wt/me.length),I.paver=new pe(ut,b.paver,me,"drop",{d:.15,h:.5,cast:!1,colors:!0});let kt=[],nn=[];for(let Ot=0;Ot<4;Ot++){let Wt=bn(X+2,ue-1,Ot/3),ge=rt(3500)+(Ot%2?.85:-.85);kt.push({x:ge,y:.3,z:Wt,sx:.1,sy:.6,sz:.1,t:Ot/4}),nn.push({x:ge,y:.56,z:Wt,sx:.12,sy:.08,sz:.12,t:Ot/4})}I.bollard=new pe(jt,b.post,kt,"grow",{d:.4,cast:!1}),I.bollardTop=new pe(jt,b.lamp,nn,"pop",{d:.4,cast:!1}),bt.bolGlow=new Ze,nn.forEach(Ot=>{let Wt=new zo(new Zr({map:mt,transparent:!0,opacity:0,depthWrite:!1,blending:Fr,fog:!1}));Wt.scale.set(1.2,1.2,1),Wt.position.set(Ot.x,Ot.y,Ot.z),bt.bolGlow.add(Wt)}),Y.add(bt.bolGlow);let Tt=[],St=[],he=[],xt=[],At=[],Yt=[[-W+2.2,-3.5,9],[-W+3.5,X+4,11],[W-2.5,X+3,10.5],[-W+1.8,X+8.5,8],[W-1.8,-6.5,7.5],[-W+6.5,X+1.8,7],[1.5,X+2.2,9],[W-5,X+1.5,8]],Le=[[W-3.2,-1.2,9],[-W+3.2,2.8,8.5],[N/2+3.4,X+4.5,9.5],[-W+2.6,Ht-2.2,7.5],[W-2.4,4.6,8]],Ae=([Ot,Wt,ge])=>{let Ce=ge*.32;for(let Un=40;Un<=320;Un+=4){let sn=Math.max(0,1-Math.abs(Un-180)/90);for(let qn of[.92,1,1.12]){let _n=bn(36,21,sn)*Bt*qn,Rn=ti.degToRad(bn(76,81,sn)),zn=ti.degToRad(Un),si=Math.sin(Rn)*Math.sin(zn)*_n,Mi=Math.sin(Rn)*Math.cos(zn)*_n,ss=2+Math.cos(Rn)*_n;for(let Ii=1;Ii<24;Ii++){let Ms=Ii/24,ki=si*(1-Ms),yr=Mi*(1-Ms),co=ss+(2-ss)*Ms;if(co<ge&&co>.8&&Math.hypot(ki-Ot,yr-Wt)<Ce)return!0}}}return!1},de=Yt.filter(Ot=>!Ae(Ot)),Zt=Le.filter(Ot=>!Ae(Ot));Yt.length=0,Yt.push(...de),Le.length=0,Le.push(...Zt),Yt.forEach(([Ot,Wt,ge],Ce)=>{let Un={x:Ot,y:0,z:Wt,sx:ge*.95,sy:ge,sz:ge*.95,ry:Ce*1.3,t:Ce/Yt.length};(Ce%2?St:Tt).push(Un)}),Le.forEach(([Ot,Wt,ge],Ce)=>{let Un={x:Ot,y:0,z:Wt,sx:ge,sy:ge,sz:ge,ry:Ce*2.1,t:Kn(.25+Ce/Le.length*.6)};he.push(Un),xt.push(Object.assign({},Un))});let ae=[[-N/2-1.2,-z/2+1],[-N/2-1.3,2.5],[N/2+1.2,-2],[N/2+1.3,1.8],[rt(2e3),Ee(ro[1])-.3],[rt(5200),Ee(ro[1])-.2],[-W+1,Ht-1],[W-1,Ht-1.2],[W-1,0],[-W+1,-8],[rt(6500),z/2+1.1],[rt(9e3),z/2+1.2],[rt(11500),z/2+1.1]];ae.forEach(([Ot,Wt],ge)=>{let Ce=.9+$s(ge*2.7)*.6;At.push({x:Ot,y:0,z:Wt,sx:Ce,sy:Ce*.85,sz:Ce,ry:ge,t:Kn(.4+ge/ae.length*.55)})}),I.sprA=new pe(fe[0],b.spruce,Tt,"growBase",{d:.3}),I.sprB=new pe(fe[1],b.spruce,St,"growBase",{d:.3}),I.birchT=new pe(Lt,b.trunk,he,"growBase",{d:.3}),I.birchC=new pe(Pe,b.leaf,xt,"growBase",{d:.3}),I.birchW=new pe(we,b.twig,xt.map(Ot=>Object.assign({},Ot)),"growBase",{d:.3,cast:!1}),I.birchH=new pe(Je,b.haze,xt.map(Ot=>Object.assign({},Ot)),"growBase",{d:.3,cast:!1}),I.bush=new pe(An,b.bush,At,"growBase",{d:.3});let ke=new Oi(W*2,Ht-X);ke.rotateX(-Math.PI/2),bt.lawn=new Be(ke,new Gt({color:Qe.grass.clone(),roughness:1,transparent:!0,opacity:0,polygonOffset:!0,polygonOffsetFactor:-1,depthWrite:!1})),bt.lawn.position.set(0,.01,(X+Ht)/2),bt.lawn.receiveShadow=!0,Y.add(bt.lawn);let dn=new Be(new Oi(400,4.2),new Gt({color:Rt("#BDB3A0"),roughness:1,polygonOffset:!0,polygonOffsetFactor:-1}));dn.rotation.x=-Math.PI/2,dn.position.set(0,.03,X-3.4),dn.receiveShadow=!0,Y.add(dn),["fencePost","fenceRail","picket","paver","bollard","bollardTop","sprA","sprB","birchT","birchC","birchW","birchH","bush"].forEach(Ot=>Y.add(I[Ot].mesh)),gn.uPath.value=[rt(3500),(X+ue)/2,.6,(ue-X)/2+.4],en.site=new P(W,1.6,Ht),f.add(Y)}let ft=null,Ct={parkZ:-1,roadZ:-20},vt=xp(b.block,b.film);f.add(vt.group);let at=0,lt=[],yt=[],O=[],st=null,Q=null;function Xt(){ft&&f.remove(ft),ft=new Ze;let N=wi/1e3*Bt,z=pi/1e3*Bt,W=N/2+2,X=1.7;yt=[0,1,2,3].map(Ht=>new P(W+Ht%2*1.5,0,X-Math.floor(Ht/2)*1.4)),lt=yt.map(Ht=>{let se=dl(b.wood,b.block,b.film);return se.position.copy(Ht),se.visible=!1,ft.add(se),se}),O=[2.4,.8,-.8,-2.4].map(Ht=>new P(N/2-gi/2e3*1,0,Ht*Math.min(1,z/10))),st||(st=dl(b.wood,b.block,b.film),st.visible=!1,f.add(st)),Q||(Q=dl(b.wood,b.block,b.film).userData.stack,Q.visible=!1,f.add(Q)),vt.group.position.x=N/2+6.6,Ct={parkZ:-1,roadZ:-(z/2+12)-3.4},f.add(ft)}let wt=_p();f.add(wt.group),wt.setShadows(!1);let Ut=s?380:700,Se=new Yn,De=new Float32Array(Ut*3),gt=new Float32Array(Ut);for(let N=0;N<Ut;N++)De[N*3]=(Math.random()-.5)*50,De[N*3+1]=Math.random()*18,De[N*3+2]=(Math.random()-.5)*50,gt[N]=.6+Math.random()*.8;Se.setAttribute("position",new je(De,3));let Me=new fr({size:.16,map:j,transparent:!0,opacity:0,depthWrite:!1,color:16777215}),Ge=new Cr(Se,Me);Ge.frustumCulled=!1,f.add(Ge);let Kt=90,wn=new Yn,Jn=new Float32Array(Kt*3),yi=new Float32Array(Kt);for(let N=0;N<Kt;N++)yi[N]=Math.random();wn.setAttribute("position",new je(Jn,3));let Gs=new fr({size:.9,map:j,transparent:!0,opacity:0,depthWrite:!1,color:Rt("#CFC6B6")}),Pi=new Cr(wn,Gs);Pi.frustumCulled=!1,f.add(Pi);let Rs=new Qo(r),xs=new Oo;xs.add(new Be(new Wi(50,24,12),T));let cs=new Be(new La(49,24),new as({color:9078384}));cs.rotation.x=-Math.PI/2,cs.position.y=-1,xs.add(cs);let is=null;function En(){cs.material.color.copy(L.color).multiplyScalar(.7);let N=Rs.fromScene(xs,.02);is&&is.dispose(),is=N,f.environment=N.texture,f.environmentIntensity=.6,We=!0}let fn=[["mark",1.4],["fam",1],["famGo",30],["dig",.6],["truckIn",2.6],["yard",6],["sand",.8],["xps",1.4],["piles",2.2],["grill",1.2],["slab",1.4],["floor",.6],["walls",8],["truckOut",2.6],["lintel",.6],["belt",.8],["gable",1],["rafters",1.1],["metal",1.4],["win",.9],["plaster",1.6],["porch",.8],["deck",.9],["lawn",1],["path",.7],["fence",1.8],["trees",1.4],["season",1.4],["gold",1.6],["dusk",1.8],["light",1.2],["door",.9],["life",2.4]],hs={mark:"area",fam:"area",famGo:"base",truckIn:"base",truckOut:"pack",gold:"final",door:"final",life:"final",dig:"base",yard:"base",sand:"base",xps:"base",piles:"base",grill:"base",slab:"base",floor:"base",walls:"pack",lintel:"pack",belt:"pack",gable:"pack",rafters:"pack",metal:"pack",win:"pack",plaster:"pack",porch:"pack",deck:"pack",lawn:"site",path:"site",fence:"site",trees:"site",season:"start",dusk:"final",light:"final"},V={};fn.forEach(([N])=>V[N]=0),V.snow=0,V.autumn=0,V.spring=0;let un=Object.assign({},V),We=!0,Yi=3,Zi=new Pt,vr=new Pt,_s={day:{top:Rt("#6F90B2"),hor:Rt("#F1D9BA"),sun:Rt("#FFD7A6"),sunI:3,hemiS:Rt("#B7CBE3"),hemiG:Rt("#9C8F78"),hemiI:1.15,fog:Rt("#E9D6BE")},winter:{top:Rt("#8FA8C2"),hor:Rt("#E6EBEF"),sun:Rt("#FFF1E0"),sunI:2.3,hemiS:Rt("#CFDDEA"),hemiG:Rt("#A9AEB4"),hemiI:1.3,fog:Rt("#E4E9ED")},autumn:{top:Rt("#8EA2B6"),hor:Rt("#EED6B4"),sun:Rt("#FFD49C"),sunI:2.8,hemiS:Rt("#C9D2DA"),hemiG:Rt("#8E7656"),hemiI:1.1,fog:Rt("#E8D5BA")},spring:{top:Rt("#5E95D0"),hor:Rt("#DDE9F0"),sun:Rt("#FFF3DC"),sunI:3.4,hemiS:Rt("#BFD8F0"),hemiG:Rt("#7E9A55"),hemiI:1.15,fog:Rt("#DCE6EA")},gold:{top:Rt("#5D7FAA"),hor:Rt("#F7C487"),sun:Rt("#FFB766"),sunI:3.4,hemiS:Rt("#B4BFD6"),hemiG:Rt("#9A7A52"),hemiI:.95,fog:Rt("#EFC9A0")},duskWarm:{top:Rt("#2C416D"),hor:Rt("#F0A062"),sun:Rt("#FF9A50"),sunI:1.3,hemiS:Rt("#7F95C2"),hemiG:Rt("#4A4440"),hemiI:.8,fog:Rt("#B08A7E")},duskCold:{top:Rt("#121F3B"),hor:Rt("#4F6E9E"),sun:Rt("#8EA8DA"),sunI:.55,hemiS:Rt("#6886BC"),hemiG:Rt("#2B3448"),hemiI:.95,fog:Rt("#3E5276")}},Vs={top:new Pt,hor:new Pt,sun:new Pt,hemiS:new Pt,hemiG:new Pt,fog:new Pt,sunI:0,hemiI:0},di={top:new Pt,hor:new Pt,sun:new Pt,hemiS:new Pt,hemiG:new Pt,fog:new Pt,sunI:0,hemiI:0};function Ki(N,z,W){W<=0||(N.top.lerp(z.top,W),N.hor.lerp(z.hor,W),N.sun.lerp(z.sun,W),N.hemiS.lerp(z.hemiS,W),N.hemiG.lerp(z.hemiG,W),N.fog.lerp(z.fog,W),N.sunI=bn(N.sunI,z.sunI,W),N.hemiI=bn(N.hemiI,z.hemiI,W))}function Hs(N,z){N.top.copy(z.top),N.hor.copy(z.hor),N.sun.copy(z.sun),N.hemiS.copy(z.hemiS),N.hemiG.copy(z.hemiG),N.fog.copy(z.fog),N.sunI=z.sunI,N.hemiI=z.hemiI}function w(N){Hs(di,_s.day),Ki(di,_s.spring,V.spring*V.season),Ki(di,_s.autumn,V.autumn*V.season),Ki(di,_s.winter,V.snow*V.season),Hs(Vs,_s.duskWarm),Ki(Vs,_s.duskCold,N),Ki(di,_s.gold,V.gold),Ki(di,Vs,V.dusk)}let k=new fs,et=new P,Z=new P,$=new P,zt=new P,ee=N=>N<=0?0:N>=1?1:N*N*(3-2*N),It=1.19;function ne(){let N=V.yard,z=V.walls,W=z>=.999&&N<.98,X=ot=>N>=(ot+.86)/4,Ht=ot=>N>=(ot+.27)/4,se=ot=>z>=(ot+.3)/4,xe=ot=>z>=(ot+.9)/4;lt.forEach((ot,kt)=>{ot.visible=X(kt)&&!W,ot.userData.stack.visible=!se(kt),ot.userData.film.visible=!se(kt)});let an=vt.pose(V.truckIn,V.truckOut,Ct.parkZ,Ct.roadZ);vt.cargoVis(ot=>!Ht(ot));let $t=qe+(ks-qe)*z;zt.set(yt[0].x+.75,4.2,yt[0].z-.7);let dt=zt,me=1.8;st.visible=!1,Q.visible=!1;let ue=(ot,kt,nn,Tt)=>{let St=(he,xt)=>xt.set(he.x,Math.max(Tt,he.y+1),he.z);return ot<.18?et.lerpVectors(zt,St(kt,Z),ee(ot/.18)):ot<.3?et.lerpVectors(St(kt,Z),kt,ee((ot-.18)/.12)):ot<.4?et.lerpVectors(kt,St(kt,Z),ee((ot-.3)/.1)):ot<.75?et.lerpVectors(St(kt,Z),St(nn,$),ee((ot-.4)/.35)):ot<.88?et.lerpVectors(St(nn,$),nn,ee((ot-.75)/.13)):et.lerpVectors(nn,St(nn,$),ee((ot-.88)/.12)).lerp(zt,ee((ot-.94)/.06))};if(N>.001&&N<.999&&z<.001){let ot=Math.min(3,Math.floor(N*4)),kt=N*4-ot,nn=vt.bedSlot(ot,new P);nn.y+=It;let Tt=yt[ot].clone();Tt.y+=It,dt=ue(kt,nn,Tt,nn.y+.9),kt>=.27&&kt<.86&&(st.visible=!0,st.position.copy(dt).y-=It,st.userData.film.visible=!0,st.userData.stack.visible=!0)}else if(z>.001&&z<.999){let ot=Math.min(3,Math.floor(z*4)),kt=z*4-ot,nn=yt[ot].clone();nn.y+=It;let Tt=O[ot].clone();Tt.y=$t+1.05,dt=ue(kt,nn,Tt,$t+1.05+.7),kt>=.3&&kt<.9&&(Q.visible=!0,Q.position.copy(dt).y-=It-.14),me=Math.max(1.8,$t+2.6-dt.y)}vt.aim(dt,me,an),vt.group.visible&&Xe()&&at++}let _e=new fs;function Xe(){if(!vt.group.visible)return!1;let N=wi/1e3*Bt,z=pi/1e3*Bt,W=V.rafters>.01?ks+z/2*Math.tan(vi)+.5:qe+(ks-qe)*V.walls+.15,X=V.rafters>.01?Ri+.2:.1;return _e.min.set(-N/2-X,0,-z/2-X),_e.max.set(N/2+X,W,z/2+X),vt.boomPoints().some(Ht=>_e.containsPoint(Ht))}function Tn(){let N=wi/1e3*Bt,z=pi/1e3*Bt,W=ks+z/2*Math.tan(vi)+.5;return k.set(new P(-N/2-Ri-.25,0,-z/2-Ri-.3),new P(N/2+Ri+.25,W,z/2+Ri+.3))}function ce(N,z,W,X,Ht){if(W<=.001){N.visible=!1;return}N.visible=!0;let[se,xe,an]=z;Ht==="y"?(N.scale.set(se,xe*W,an),N.position.y=X+xe*W/2):(N.scale.set(se*W,xe,an*W),N.position.y=X+xe/2)}function on(N){let z=wi/1e3*Bt,W=pi/1e3*Bt,X=(xt,At)=>I[xt].update(At,N);X("stake",V.mark),X("stakeTip",V.mark),X("string",Kn(V.mark*1.1-.1)),X("lime",Kn(V.mark*1.2-.2)),I.string.mesh.visible=I.string.mesh.visible&&V.walls<.25,I.stake.mesh.visible=I.stake.mesh.visible&&V.lawn<.3,I.stakeTip.mesh.visible=I.stakeTip.mesh.visible&&V.lawn<.3,I.lime.mesh.visible=I.lime.mesh.visible&&V.sand+V.piles<.6,b.earth.opacity=V.dig*(1-V.lawn),bt.earth.visible=b.earth.opacity>.001,bt.earth.scale.setScalar(.6+.4*so(V.dig)),ce(bt.sand,[z+1,.16,W+1],V.sand,0,"y"),X("xps",V.xps),ce(bt.slab,[z+.1,qe-.26,W+.1],V.slab,.26,"y"),X("piles",V.piles),X("grill",V.grill),ce(bt.floor,[z-.1,.12,W-.1],V.floor,qe-.12,"y"),X("walls",V.walls),X("lintel",V.lintel),X("belt",V.belt),X("gable",V.gable),X("rafters",V.rafters),X("metal",V.metal),X("ribs",V.metal);let Ht=V.metal>.9?1:0;X("fascia",Ht),X("soffit",Ht),X("gutter",Ht),X("pipes",Ht),X("guards",Ht),bt.ridge.visible=V.metal>.9,bt.ridge.scale.set(...bt.ridge.userData.size),X("frames",V.win),X("glass",V.win),X("door",V.win),X("handle",V.win),X("sill",V.win),V.win>.99&&I.glass.items.forEach((xt,At)=>{if(!xt.terraceDoor)return;let Yt=so(V.door);Nt.position.set(xt.x-xt.sx*.48*Yt,xt.y,xt.z-.06*Yt),Nt.rotation.set(0,0,0),Nt.scale.set(xt.sx,xt.sy,xt.sz),Nt.updateMatrix(),I.glass.mesh.setMatrixAt(At,Nt.matrix),I.glass.mesh.instanceMatrix.needsUpdate=!0,I.glass.last=-1});let se=V.porch>.9?1:0;X("lampBody",se),X("lamp",se);let xe=V.plaster;bt.plaster.visible=bt.plinth.visible=xe>.001;let an=ks+pi/2e3*Bt*Math.tan(vi)+.2;b.plaster.clippingPlanes[0].constant=bn(0,an,so(xe)),ld(b.plaster.color,Zi.set("#C9C2B4"),Qe.plaster,Kn(xe*1.4-.3)),X("porch",V.porch),X("porchPost",Kn(V.porch*1.3-.3)),X("canopy",Kn(V.porch*1.6-.6)),X("deck",V.deck),X("rail",V.deck),ce(bt.deckBase,bt.deckBase.userData.size,V.deck,0,"y"),b.office.opacity=.42*Kn(V.walls*3)*(1-Kn(V.rafters*2)),bt.office.visible=b.office.opacity>.01,b.ghost.opacity=.6*(1-Kn(V.walls*2.5))*(1-Kn((V.slab+V.floor)*.5)),I.ghost.update(1,N),bt.ghost.visible=b.ghost.opacity>.01,nt.material.opacity=.8*Kn(V.walls*2),ne(),bt.lawn.material.opacity=V.lawn,X("paver",V.path),X("bollard",V.path),X("bollardTop",V.path),X("fencePost",V.fence),X("fenceRail",Kn(V.fence*1.1-.1)),X("picket",Kn(V.fence*1.15-.15));let $t=V.season,dt=V.snow*$t,me=V.autumn*$t,ue=V.spring*$t;X("sprA",V.trees),X("sprB",V.trees),X("birchT",V.trees),X("bush",V.trees),X("birchC",V.trees*Kn(1-dt*1.6)),X("birchW",V.trees*Kn(dt*1.6-.2)),X("birchH",V.trees*Kn(dt*1.6-.2)),tn.visible=dt<.5,$n.forEach(xt=>xt.visible=dt>=.5),b.twig.color.set(16777215).multiplyScalar(bn(1,.75,V.dusk)),gn.uZoneK.value=Kn(V.dig*2)*(1-V.lawn),gn.uHouseK.value=Kn((V.sand+V.piles+V.slab)*2),gn.uPathK.value=V.path,gn.uSnow.value=dt,ld(L.color,Qe.grassDry,Qe.grass,Kn(ue*.6+.35*V.lawn)),L.color.lerp(Zi.set("#86A84A"),ue*.6).lerp(Qe.autumnGrass,me*.6).lerp(Qe.snow,dt),Vn.color.set(16777215).lerp(Zi.set("#C8B070"),me*.55).lerp(vr.set("#C4F07A"),ue*.55),bt.lawn.material.color.copy(Qe.grass).lerp(Zi.set("#79A83E"),ue*.8).lerp(Qe.autumnGrass,me*.5).lerp(Qe.snow,dt),ld(b.leaf.color,Qe.birchLeaf,Qe.autumnLeaf,me),b.spruce.color.set(16777215).lerp(Zi.set("#DDE6EA"),dt*.55),b.bush.color.copy(Qe.bush).lerp(Zi.set("#A88A4A"),me*.6).lerp(vr.set("#C9D2D8"),dt*.7),b.roofSnow.opacity=dt,I.railSnow.update(dt>.01&&V.deck>.95?1:0,N),I.roofSnow.update(dt>.01&&V.metal>.95?1:0,N),b.sand.color.copy(Qe.sand).lerp(Qe.snow,dt*.5),Me.opacity=Math.max(dt*.9,me*.9),Me.color.copy(dt>=me?Qe.snow:Qe.autumnLeaf),Me.size=dt>=me?.13:.2,Ge.visible=Me.opacity>.01;let ot=Math.sin(Math.PI*V.slab)+Math.sin(Math.PI*V.floor)*.6+Math.sin(Math.PI*V.walls)*.35+Math.sin(Math.PI*V.xps)*.3;Gs.opacity=Kn(ot)*.22,Pi.visible=Gs.opacity>.01,Pi.userData.W=z,Pi.userData.D=W,w(V.snow),M.top.value.copy(di.top),M.hor.value.copy(di.hor),M.sunCol.value.copy(di.sun),f.fog.color.copy(di.fog),_.color.copy(di.hemiS),_.groundColor.copy(di.hemiG),_.intensity=di.hemiI,C.color.copy(di.sun),C.intensity=di.sunI;let kt=ti.degToRad(bn(bn(bn(bn(-42,-38,dt),-30,ue),-72,V.gold),bn(-75,-110,V.snow),V.dusk)),nn=ti.degToRad(bn(bn(bn(bn(30,22,dt),42,ue*(1-V.gold)),11,V.gold),bn(7,22,V.snow),V.dusk));C.position.set(Math.sin(kt)*Math.cos(nn)*50,Math.sin(nn)*50,Math.cos(kt)*Math.cos(nn)*50),M.sunDir.value.copy(C.position).normalize(),M.sunAmt.value=bn(.35,bn(1,.25,V.snow),V.dusk),r.toneMappingExposure=bn(1,bn(1.08,1.2,V.snow),V.dusk);let Tt=bn(1,bn(.42,.5,V.snow),V.dusk);ct[0].color.copy(te[0]).lerp(Zi.set("#A8B4BC"),dt*.5).multiplyScalar(Tt),ct[1].color.copy(te[1]).lerp(Zi.set("#C2CCD3"),dt*.5).multiplyScalar(Tt);let St=V.light;b.glass.emissiveIntensity=St*(Ue?1.9:2.4),b.glass.color.copy(Qe.glass).lerp(Zi.set("#5A4630"),St*.6),b.lamp.emissiveIntensity=St*7;let he=!Ue;bt.glows&&bt.glows.children.forEach((xt,At)=>{xt.material.opacity=St*(xt.userData.lamp?se?.9:0:(.5+.15*Math.sin(At*2.3))*(V.win>.9?1:0)),xt.visible=he&&xt.material.opacity>.01}),bt.bolGlow&&bt.bolGlow.children.forEach(xt=>{xt.material.opacity=St*.8*(V.path>.9?1:0),xt.visible=he&&xt.material.opacity>.01}),v.intensity=St*6*se,F.intensity=St*6*(V.deck>.9?1:0),Ue&&(Ue.bloom.enabled=V.dusk>.02,Ue.bloom.strength=bn(.08,.42,V.dusk),Ue.bloom.threshold=bn(2.6,1.25,V.dusk),Ue.grade.uniforms.uNight.value=V.dusk,Ue.grade.uniforms.uVig.value=bn(.28,.42,V.dusk)),i.classList.toggle("is-dusk",V.dusk>.5),We=!0,Yi=3}let Ue=null;function Dt(){Ue&&(Ue.dispose(),Ue=null);let N=i.clientWidth||540,z=i.clientHeight||450;Ue=Tp(r,f,m,u,N,z),i.classList.toggle("no-post",!Ue),Ue&&Ue.setSize(N,z,x),i.classList.remove("q-high","q-medium","q-low"),i.classList.add("q-"+u),Gn.count=ei[u],gn.uWind.value=u==="low"?0:1}let Et=new vh(m,y);Et.enableDamping=!0,Et.dampingFactor=.08,Et.enablePan=!1,Et.enableZoom=!s,Et.minDistance=20,Et.maxDistance=80,Et.minPolarAngle=ti.degToRad(s?40:28),Et.maxPolarAngle=ti.degToRad(s?76:80),Et.rotateSpeed=.55,Et.autoRotateSpeed=.5,y.style.touchAction="pan-y";let ze={plot:{az:28,pol:66,r:42,ty:2.2},mark:{az:16,pol:64,r:29.5,ty:1.2,tz:2.4,abs:!0},found:{az:38,pol:54,r:32,ty:.6,tx:2.6},walls:{az:26,pol:37,r:34,ty:1.4},roof:{az:36,pol:62,r:35,ty:3.4},finish:{az:22,pol:73,r:32,ty:2.5},site:{az:38,pol:64,r:50,ty:2,tz:-2},season:{az:30,pol:74,r:39,ty:2.7},final0:{az:6,pol:73,r:37,ty:2.6}},Ft={fam:"mark",famGo:"found",truckIn:"found",truckOut:"roof",mark:"mark",dig:"found",yard:"found",sand:"found",xps:"found",piles:"found",grill:"found",slab:"found",floor:"found",walls:"walls",lintel:"walls",belt:"walls",gable:"roof",rafters:"roof",metal:"roof",win:"roof",plaster:"finish",porch:"finish",deck:"finish",lawn:"site",path:"site",fence:"site",trees:"site",season:"season"},Oe={az:28,pol:66,r:42,ty:2.2,tz:0,tx:0},Jt=null,Fi=-1e9,jn=!1,tr=Math.tan(ti.degToRad(15));function vs(){let N=m.aspect||1.2;return Math.max(.76,tr*1.2/(tr*N))}let Ps={life:1.08,plot:.86,mark:1,found:1.12,walls:1.08,roof:1.12,finish:1.18,site:.9,season:1.06},xn=N=>i.clientWidth<600&&Ps[N]||1;function ni(){let N=new pr(Oe.r*vs(),ti.degToRad(Oe.pol),ti.degToRad(Oe.az));Et.target.set(Oe.tx||0,Oe.ty,Oe.tz||0),m.position.setFromSpherical(N).add(Et.target),m.lookAt(Et.target)}function re(){let N=new pr().setFromVector3(m.position.clone().sub(Et.target));Oe.r=N.radius/vs(),Oe.pol=ti.radToDeg(N.phi),Oe.az=ti.radToDeg(N.theta),Oe.ty=Et.target.y,Oe.tz=Et.target.z,Oe.tx=Et.target.x}function Hn(N,z){let W=ze[N];if(!W||jn||performance.now()-Fi<2500)return;re();let X=W.az;for(;X-Oe.az>180;)X-=360;for(;X-Oe.az<-180;)X+=360;Jt&&Jt.kill();let Ht=W.r*(N==="plot"||W.abs?1:Bt)*xn(N);if(!Cs){Object.assign(Oe,{az:X,pol:W.pol,r:Ht,ty:W.ty,tz:W.tz||0,tx:W.tx||0}),ni(),We=!0;return}Jt=Cs.to(Oe,{az:X,pol:W.pol,r:Ht,ty:W.ty,tz:W.tz||0,tx:W.tx||0,duration:z||2,ease:"power3.inOut",onUpdate:()=>{ni(),We=!0}})}Et.addEventListener("start",()=>{Fi=performance.now(),Jt&&Jt.kill(),Et.autoRotate=!1,jn&&ie(!0)}),Et.addEventListener("end",()=>{Fi=performance.now()}),Et.addEventListener("change",()=>{We=!0});let ai=document.createElement("div");ai.className="h3d__tags",i.appendChild(ai);let On={},xi={},Ws=[];function Is(N){if(!On[N]){let z=document.createElement("span");z.className="h3d__tag"+(N==="office"?" h3d__tag--y":N.indexOf("dim")===0?" h3d__tag--dim":""),z.innerHTML="<i></i><b></b>",ai.appendChild(z),On[N]=z}return On[N]}let Gr={mark:["dimW","dimD"],dig:["found"],yard:["found"],sand:["found"],xps:["found"],piles:["found"],grill:["found"],slab:["found"],floor:["found"],walls:["walls","office"],lintel:["belt","office"],belt:["belt","office"],gable:["roof"],rafters:["roof"],metal:["roof"],win:["roof"],plaster:["plaster"],porch:["porch"],deck:["terrace"]},er=new P;function Ih(){let N=null;fn.forEach(([X])=>{V[X]>.02&&Gr[X]&&(N=X)}),Ws=N&&V.lawn<.05?Gr[N]:[];let z=i.clientWidth,W=i.clientHeight;Object.keys(On).forEach(X=>{Ws.indexOf(X)<0&&On[X].classList.remove("is-on")}),Ws.forEach(X=>{let Ht=en[X];if(!Ht||!xi[X])return;let se=Is(X);se.lastChild.textContent=xi[X],er.copy(Ht).project(m);let xe=(er.x*.5+.5)*z,an=(-er.y*.5+.5)*W;se.classList.toggle("is-on",er.z<1&&xe>8&&xe<z-8&&an>8&&an<W-8),se.style.transform="translate3d("+xe.toFixed(1)+"px,"+an.toFixed(1)+"px,0)",se.classList.toggle("is-left",xe>z*.62)})}let mn=null,Ds=null;function nr(N){let z=null;return fn.forEach(([W])=>{N[W]>.01&&Ft[W]&&(z=W)}),z}function Vr(N){let z="none";return fn.forEach(([W])=>{N[W]>.01&&(z=hs[W])}),N.season>.01&&N.dusk<.01&&(z="start"),z}let lo=2.4,Hr=[],sa=0;function Dh(){if(!mn)return 1;let N=mn.time();return Hr.filter(W=>W>N+.001).length>=2?1.4:1}function ir(){mn&&mn.timeScale(Dh())}function Lh(N,z){let W={};N.forEach(([Ht,se])=>{if(Ht==="famGo"||Ht==="yard")return;let xe=Ht==="yard"&&un.yard<z("yard")?"site":hs[Ht];W[xe]=(W[xe]||0)+Math.max(.3,se*Math.abs(un[Ht]-z(Ht)))});let X={};return Object.keys(W).forEach(Ht=>X[Ht]=Math.min(1.25,W[Ht]>12?W[Ht]/12:1)),X}function E(N,z,W,X){let Ht=Lh(N,W),se=null,xe=Math.max(sa,mn.time());z.final&&N.length&&mn.add(()=>Hn("final0",1.6),xe);let an=$t=>$t==="yard"&&un.yard<W("yard")?"site":hs[$t];N.forEach(([$t,dt],me)=>{let ue=an($t),ot=N[me-1];(!ot||an(ot[0])!==ue)&&(Hr.push(xe),mn.add(()=>{n({type:"start",group:ue}),ir()},xe));let kt=Ft[$t];kt&&kt!==se&&!z.final&&(se=kt,mn.add(()=>Hn(kt,2),xe)),$t==="season"&&X&&mn.add(()=>{V.snow=un.snow,V.autumn=un.autumn,V.spring=un.spring},xe),$t==="dusk"&&(xe+=.25),mn.add(()=>{Ds=$t},xe);let nn=$t==="walls"||$t==="yard"||$t==="xps"||$t==="metal"||$t==="rafters"||$t==="piles"||$t==="fence",Tt=$t==="season"&&X?0:W($t),St=Math.max(.8,dt*Math.abs(un[$t]-Tt)/($t==="famGo"||$t==="walls"||$t==="yard"?1:Ht[ue]||1))*(un[$t]<Tt?.6:1);mn.to(V,{[$t]:un[$t],duration:St,ease:$t==="famGo"?"none":nn?"sine.inOut":"power3.inOut"},xe),xe+=$t==="famGo"?Math.min(St,1.2):$t==="yard"&&un.yard>Tt?Math.min(St,1.6):St;let he=N[me+1];(!he||an(he[0])!==ue)&&(mn.add(()=>{n({type:"done",group:ue}),ir()},xe),ue!=="final"&&(xe+=lo))}),z.final&&mn.add(()=>pt(),N.length?Math.max(0,xe-1.2):mn.duration()),sa=xe}function D(N,z){z=z||{};let W=Object.assign({},un);Object.assign(un,N),jn&&(Jt&&Jt.kill(),jn=!1);let X=["snow","autumn","spring"],Ht=z.final&&performance.now()-Fi>=2500;z.final&&(K=V.life>.999);let se=X.some(ot=>un[ot]!==W[ot]);if(mn&&!z.instant&&Cs&&fn.every(([ot])=>ot==="yard"||!(un[ot]<W[ot]-1e-4))&&(!se||W.season<1e-4)){let ot=fn.filter(([kt])=>un[kt]>W[kt]+1e-4&&!(Ht&&kt==="life"));if(un.yard<W.yard-1e-4){let kt=ot.findIndex(([nn])=>hs[nn]==="site");ot.splice(kt<0?ot.length:kt,0,["yard",1.4])}E(ot,z,kt=>W[kt],se),ir(),Ie=1/0;return}let an=X.some(ot=>N[ot]!==void 0&&N[ot]!==V[ot]);if(mn&&mn.kill(),Hr=[],z.instant||!Cs){if(fn.forEach(([ot])=>V[ot]=un[ot]),V.snow=un.snow,V.autumn=un.autumn,V.spring=un.spring,on(),En(),z.shot!==!1){let ot=z.final?"life":Ft[U()]||"plot",kt=ze[ot];kt&&(Object.assign(Oe,{az:kt.az,pol:kt.pol,ty:kt.ty,r:kt.r*(kt===ze.plot||kt.abs?1:Bt)*xn(ot),tz:kt.tz||0,tx:kt.tx||0}),ni())}n({type:"done",group:Vr(un)}),We=!0;return}mn=Cs.timeline({onUpdate:()=>{let ot=performance.now();on();let kt=performance.now();n({type:"progress",key:Ds,p:mn?mn.progress():1}),Te.app+=kt-ot,Te.ev+=performance.now()-kt,Te.tn++},onComplete:()=>{fn.forEach(([ot])=>{Math.abs(V[ot]-un[ot])<.001&&(V[ot]=un[ot])}),on(),mn=null,Ds=null,Hr=[],Ie=performance.now(),En(),n({type:"done",group:Vr(un)})}});let $t=fn.filter(([ot])=>un[ot]<V[ot]-1e-4).reverse(),dt=fn.filter(([ot])=>un[ot]>V[ot]+1e-4&&!(Ht&&ot==="life"));an&&un.season>0&&!dt.some(([ot])=>ot==="season")&&dt.push(["season",1.4]),dt.sort((ot,kt)=>fn.findIndex(nn=>nn[0]===ot[0])-fn.findIndex(nn=>nn[0]===kt[0]));let me=0;$t.forEach(([ot,kt])=>me+=kt*.5*Math.abs(V[ot]-un[ot]));let ue=Math.min(2.5,me>4?me/4:1);an&&V.season>0&&mn.to(V,{season:0,duration:.6,ease:"power2.inOut"}),an&&!dt.some(([ot])=>ot==="season")&&mn.add(()=>{V.snow=un.snow,V.autumn=un.autumn,V.spring=un.spring}),$t.length&&mn.add(()=>Hn(Ft[nr(un)]||"plot",1.6)),$t.forEach(([ot,kt])=>{an&&ot==="season"||(mn.add(()=>{Ds="-"+ot}),mn.to(V,{[ot]:un[ot],duration:Math.max(.25,kt*.5*Math.abs(V[ot]-un[ot]))/ue,ease:"power2.inOut"}))}),$t.length&&mn.add(()=>n({type:"start",group:Vr(un)})),sa=mn.duration(),E(dt,z,ot=>V[ot],an),ir(),Ie=1/0}function U(){return nr(V)}let K=!0,ht=null;function Mt(N){K||un.life<.5||(K=!0,N&&Cs?Cs.to(V,{life:1,duration:1.2,ease:"power2.out",onUpdate:()=>{We=!0}}):(V.life=1,We=!0),ht={cam:m.position.toArray().map(z=>+z.toFixed(3)),at:Et.target.toArray().map(z=>+z.toFixed(3)),soft:!!N,t:pn})}let Vt=Et.maxPolarAngle;function ie(N){jn=!1,Et.maxPolarAngle=Vt,K||Mt(!0),N||(Ie=performance.now()-2e3)}function pt(){if(!Cs||performance.now()-Fi<2500){Mt(!0);return}re(),Jt&&Jt.kill(),jn=!0;let N=ze.life,z=180;for(;z<Oe.az+60;)z+=360;for(;z-Oe.az>300;)z-=360;Et.maxPolarAngle=ti.degToRad(88);let W=X=>X*Bt*xn("season");Jt=Cs.timeline({onUpdate:()=>{ni(),We=!0},onComplete:()=>ie(!1)}),Jt.to(Oe,{az:z-90,pol:76,r:W(36),ty:2.2,tx:0,tz:0,duration:2.6,ease:"sine.in"}),Jt.to(Oe,{az:z-8,pol:81,r:W(21),ty:2,duration:2,ease:"none"}),Jt.add(()=>Mt(!1)),Jt.to(Oe,{az:z+90,pol:76,r:W(36),ty:2.2,duration:2.4,ease:"none"}),Jt.to(Oe,{az:z+180+N.az,pol:N.pol,r:N.r*xn("life"),ty:N.ty,tx:N.tx,tz:N.tz,duration:3.4,ease:"sine.out"})}let oe=!0,Fe=!1,Ie=performance.now(),$e=performance.now(),Ve=0,Bn=performance.now(),In=0,Ye=0,Re=0,Dn=s?.025:.036,Ln=s?.5:.6,Qn={fps:0,dpr:x,frames:0,tier:u},Te={upd:0,rnd:0,n:0,sh:0,app:0,ev:0,tn:0,tag:0},li="IntersectionObserver"in window?new IntersectionObserver(N=>{oe=N[0].isIntersecting,oe&&fi()},{threshold:.01}):null;li&&li.observe(i),document.addEventListener("visibilitychange",()=>{document.hidden||fi()});function fi(){Fe||(Fe=!0,$e=performance.now(),requestAnimationFrame(ys))}function ii(){let N=i.clientWidth,z=i.clientHeight;!N||!z||(r.setSize(N,z,!1),m.aspect=N/z,m.updateProjectionMatrix(),Ue&&Ue.setSize(N,z,x),re(),ni(),We=!0)}let qt="ResizeObserver"in window?new ResizeObserver(ii):null;qt?qt.observe(i):window.addEventListener("resize",ii);function Cn(){if(u==="high")u="medium";else if(u==="medium")u="low";else if(x>1)x=Math.max(1,x-.25);else return;x=Math.min(x,d[u],window.devicePixelRatio||1),r.setPixelRatio(x),Dt(),ii(),on(!0),Qn.tier=u,Qn.dpr=x}let pn=0,Nn={cam:null,at:null,fov:m.fov,t:null};function ys(N){if(!oe||document.hidden){Fe=!1;return}requestAnimationFrame(ys);let z=performance.now(),W=Math.min(.05,(N-$e)/1e3);$e=N,pn+=W,Nn.t!=null&&(pn=Nn.t);let X=!mn&&!jn&&(!Jt||!Jt.isActive())&&N-Fi>6e3&&N-Ie>3500;Et.autoRotate=X&&!e&&V.life<.5;let Ht=Et.update(W);Nn.cam&&(m.position.set(...Nn.cam),m.lookAt(...Nn.at),m.fov!==Nn.fov&&(m.fov=Nn.fov,m.updateProjectionMatrix()),Ht=!0);let se=!1;if(Ge.visible&&Nn.t==null){let dt=Se.attributes.position.array,me=Me.color.equals(Qe.autumnLeaf);for(let ue=0;ue<Ut;ue++)dt[ue*3+1]-=gt[ue]*W*(me?1.1:1.4),dt[ue*3]+=Math.sin(pn+ue)*W*(me?.9:.35),dt[ue*3+1]<0&&(dt[ue*3+1]+=18);Se.attributes.position.needsUpdate=!0,se=!0}if(Pi.visible){let dt=wn.attributes.position.array,me=Pi.userData.W/2+.6,ue=Pi.userData.D/2+.6;for(let ot=0;ot<Kt;ot++){let kt=yi[ot],nn=(pn*.25+kt)%1,Tt=kt*4|0,St=kt*7.3%1,he=Tt<2?bn(-me,me,St):Tt===2?-me:me,xt=Tt<2?Tt?-ue:ue:bn(-ue,ue,St);dt[ot*3]=he+Math.sin(kt*40+pn)*nn*1.2,dt[ot*3+1]=.2+nn*2.2,dt[ot*3+2]=xt+Math.cos(kt*30+pn)*nn*1.2}wn.attributes.position.needsUpdate=!0,se=!0}wt.update(pn,{fam:V.fam,famGo:V.famGo,life:V.life,scene:V.snow>.5?"winter":V.spring>.5?"spring":"summer"})&&(se=!0),Nn.lifeOff&&(wt.group.visible=!1);let an=performance.now(),$t=Gn.count>0&&gn.uWind.value>0;if(gn.uTime.value=pn,We||Ht||Et.autoRotate||Yi>0||se){let dt=Yi>0&&(!mn||N-Re>(s?160:50));r.shadowMap.needsUpdate=dt,dt&&(Yi--,Re=N),Ue?(Ue.grade.uniforms.uTime.value=pn*7.3%100,Ue.composer.render(W)):r.render(f,m);let me=performance.now();Ih(),Te.tag+=performance.now()-me,Te.upd+=an-z,Te.rnd+=me-an,Te.n++,r.shadowMap.needsUpdate&&Te.sh++,We=$t&&(Et.autoRotate||se),Ve++,Qn.frames++,W>Dn&&In++,N-Bn>1e3&&(Qn.fps=Math.round(Ve*1e3/(N-Bn)),Ye=Ve>4&&In/Ve>Ln?Ye+1:0,Ye>=2&&!l&&(Cn(),Ye=0),Ve=0,Bn=N,In=0)}}S(1),Dt(),ii(),ni(),En(),fi();function zi(){let N=[];f.traverse(z=>{z.visible||(N.push(z),z.visible=!0)});try{r.compile(f,m)}catch{}N.forEach(z=>z.visible=!1),We=!0}return setTimeout(()=>(window.requestIdleCallback||setTimeout)(zi),600),{stats:Qn,busy(){return!!mn||jn||!!(Jt&&Jt.isActive&&Jt.isActive())},setScale(N,z){Math.abs(N-Bt)<.001||(S(N),!z&&Cs&&Hn("mark",1.2))},set(N,z){D(N,z)},tags(N){xi=N,We=!0},setQuality(N){u=N,x=Math.min(window.devicePixelRatio||1,d[N]),r.setPixelRatio(x),Dt(),ii(),Qn.tier=u,Qn.dpr=x},shot:Hn,flyby:pt,canvas:y,debug(N){if(!N){Nn.cam=null,Nn.t=null,m.fov=30,m.updateProjectionMatrix(),We=!0;return}N.cam&&(Nn.cam=N.cam,Nn.at=N.at,Nn.fov=N.fov||m.fov,Jt&&Jt.kill(),jn=!1,Et.autoRotate=!1),"t"in N&&(Nn.t=N.t),"lifeOff"in N&&(Nn.lifeOff=N.lifeOff),We=!0,fi()},lifePoints(){return wt.points()},lifeSample(N){let z={fam:V.fam,famGo:V.famGo,life:V.life,scene:V.snow>.5?"winter":V.spring>.5?"spring":"summer"},W=N.map(X=>(wt.update(X,z),wt.points()));return We=!0,W},revealInfo(){return ht},state(){return Object.assign({_ts:mn?+mn.timeScale().toFixed(2):0,_tt:mn?+mn.time().toFixed(2):0,_td:mn?+mn.duration().toFixed(2):0,_pend:Hr.map(N=>+N.toFixed(2))},V)},perfSet(N){"grass"in N&&(Gn.count=N.grass),"shadow"in N&&(r.shadowMap.enabled=N.shadow,f.traverse(z=>{z.material&&(z.material.needsUpdate=!0)})),"post"in N&&!N.post&&Ue&&(Ue.dispose(),Ue=null),"dpr"in N&&(x=N.dpr,r.setPixelRatio(x),ii()),We=!0},perf(){let N=Math.max(1,Te.n),z={updMs:+(Te.upd/N).toFixed(2),rndMs:+(Te.rnd/N).toFixed(2),tagMs:+(Te.tag/N).toFixed(2),applyMs:+(Te.app/Math.max(1,Te.tn)).toFixed(2),eventMs:+(Te.ev/Math.max(1,Te.tn)).toFixed(2),shadowShare:+(Te.sh/N).toFixed(2),tier:u,dpr:x,grass:Gn.count,shadowMap:C.shadow.mapSize.x,post:!!Ue,calls:r.info.render.calls,tris:r.info.render.triangles,objs:(()=>{let W=0,X=0;return f.traverse(Ht=>{W++,Ht.visible&&X++}),W+"/"+X})(),programs:r.info.programs.length};return Te.upd=Te.rnd=Te.n=Te.sh=Te.app=Te.ev=Te.tn=Te.tag=0,z},inspect(){let N=wi/1e3*Bt,z=pi/1e3*Bt,W=z/2,X=ks+W*Math.tan(vi)+.3,Ht=V.walls>.02,se=Ht?N/2+Ri:N/2+.6,xe=Ht?W+Ri:W+.6,an=Ht?X:.5,$t=i.clientWidth,dt=i.clientHeight,me=1e9,ue=1e9,ot=-1e9,kt=-1e9;for(let Yt of[-1,1])for(let Le of[0,1])for(let Ae of[-1,1]){er.set(Yt*se,Le*an,Ae*xe).project(m);let de=(er.x*.5+.5)*$t,Zt=(-er.y*.5+.5)*dt;me=Math.min(me,de),ot=Math.max(ot,de),ue=Math.min(ue,Zt),kt=Math.max(kt,Zt)}let nn=0,Tt=!1;f.traverseVisible(Yt=>{(Yt.isMesh||Yt.isPoints||Yt.isSprite)&&nn++});let St=Yt=>Number.isFinite(Yt),he=fn.map(Yt=>Yt[0]).concat(["snow","autumn","spring"]),xt={};he.forEach(Yt=>{xt[Yt]=V[Yt],St(V[Yt])||(Tt=!0)}),[m.position.x,m.position.y,m.position.z,Et.target.x,Et.target.y].forEach(Yt=>{St(Yt)||(Tt=!0)});let At=Yt=>!!(Yt&&Yt.visible);return{P:xt,S:Bt,nan:Tt,meshes:nn,tier:u,w:$t,h:dt,box:{x0:me,y0:ue,x1:ot,y1:kt},vis:{slab:At(bt.slab),floor:At(bt.floor),sand:At(bt.sand),xps:At(I.xps.mesh),piles:At(I.piles.mesh),grill:At(I.grill.mesh),walls:At(I.walls.mesh),metal:At(I.metal.mesh),glass:At(I.glass.mesh),plaster:At(bt.plaster),deck:At(I.deck.mesh),porch:At(I.porch.mesh),yard:lt.some(Yt=>Yt.visible),truck:vt.group.visible,fence:At(I.picket.mesh),paver:At(I.paver.mesh),lawn:bt.lawn.material.opacity>.5,trees:At(I.sprA.mesh),leaf:At(I.birchC.mesh),twig:At(I.birchW.mesh),roofSnow:At(I.roofSnow.mesh)&&b.roofSnow.opacity>.5,precip:At(Ge),lightOn:b.glass.emissiveIntensity>.5},groundColor:L.color.getHexString(),truckHits:at,truckNow:Xe(),life:wt.info(),heights:wt.heights()}}}}window.BCR3D={createScene:kv};})();
