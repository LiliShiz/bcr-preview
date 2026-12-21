/*! three.js r187 (c) 2010-2026 three.js authors, MIT License. BC-RISE v3d scene. */
(()=>{var pr={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},mr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},yd=0,Wh=1,Md=2;var Ir=1,Sd=2,Ro=3,gr=0,Ei=1,Mi=2,Si=0,Po=1,xr=2,Xh=3,qh=4,ac=5;var cs=100,bd=101,wd=102,Ed=103,Td=104,Dr=200,Ad=201,Cd=202,Rd=203,Yh=204,Zh=205,Ea=206,Pd=207,Ta=208,Id=209,Dd=210,Ld=211,Nd=212,Ud=213,Fd=214,Il=0,Dl=1,Ll=2,uo=3,Nl=4,Ul=5,Fl=6,Ol=7,Kh=0,Od=1,Bd=2,Ds=0,Aa=1,Ca=2,Ra=3,Lr=4,Pa=5,Ia=6,Da=7;var Jh=300,Nr=301,Io=302,lc=303,cc=304,as=1e3,Ps=1001,Bl=1002,ai=1003,zd=1004;var La=1005;var Bi=1006,hc=1007;var Zs=1008;var Ii=1009,$h=1010,jh=1011,Do=1012,uc=1013,Ms=1014,hs=1015,si=1016,dc=1017,fc=1018,Ks=1020,Qh=35902,tu=35899,eu=1021,nu=1022,ns=1023,Ws=1026,Ss=1027,pc=1028,mc=1029,_r=1030,gc=1031;var xc=1033,Na=33776,Ua=33777,Fa=33778,Oa=33779,_c=35840,vc=35841,yc=35842,Mc=35843,Sc=36196,bc=37492,wc=37496,Ec=37488,Tc=37489,Ba=37490,Ac=37491,Cc=37808,Rc=37809,Pc=37810,Ic=37811,Dc=37812,Lc=37813,Nc=37814,Uc=37815,Fc=37816,Oc=37817,Bc=37818,zc=37819,kc=37820,Gc=37821,Vc=36492,Hc=36494,Wc=36495,Xc=36283,qc=36284,za=36285,Yc=36286;var ea=2300,zl=2301,Rl=2302,Uh=2303,Fh=2400,Oh=2401,Bh=2402;var kd=3200;var ka=0,Gd=1,Js="",Fi="srgb",na="srgb-linear",ia="linear",Ln="srgb";var Pl=7680;var Vd=519,Hd=512,Wd=513,Xd=514,iu=515,qd=516,Yd=517,su=518,ru=519,ou=35044,Ga=35048;var au="300 es",os=2e3,fo=2001;function ep(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function np(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function sa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Zd(){let i=sa("canvas");return i.style.display="block",i}var Gu={},po=null;function ra(...i){let t="THREE."+i.shift();po?po("log",t,...i):console.log(t,...i)}function Kd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ze(...i){i=Kd(i);let t="THREE."+i.shift();if(po)po("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Xe(...i){i=Kd(i);let t="THREE."+i.shift();if(po)po("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function jo(...i){let t=i.join(" ");t in Gu||(Gu[t]=!0,ze(...i))}function Jd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var $d={[Il]:Il,[Ll]:Fl,[Nl]:Nl,[uo]:Ul,[Dl]:Dl,[Fl]:Ll,[Ol]:Ol,[Ul]:uo},vs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ai=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Vu=1234567,Qo=Math.PI/180,mo=180/Math.PI;function vr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ai[i&255]+Ai[i>>8&255]+Ai[i>>16&255]+Ai[i>>24&255]+"-"+Ai[t&255]+Ai[t>>8&255]+"-"+Ai[t>>16&15|64]+Ai[t>>24&255]+"-"+Ai[e&63|128]+Ai[e>>8&255]+"-"+Ai[e>>16&255]+Ai[e>>24&255]+Ai[n&255]+Ai[n>>8&255]+Ai[n>>16&255]+Ai[n>>24&255]).toLowerCase()}function _n(i,t,e){return Math.max(t,Math.min(e,i))}function lu(i,t){return(i%t+t)%t}function ip(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function sp(i,t,e){return i!==t?(e-i)/(t-i):0}function ta(i,t,e){return(1-e)*i+e*t}function rp(i,t,e,n){return ta(i,t,1-Math.exp(-e*n))}function op(i,t=1){return t-Math.abs(lu(i,t*2)-t)}function ap(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function lp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function cp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function hp(i,t){return i+Math.random()*(t-i)}function up(i){return i*(.5-Math.random())}function dp(i){i!==void 0&&(Vu=i);let t=Vu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function fp(i){return i*Qo}function pp(i){return i*mo}function mp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function gp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function cu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function xp(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),m=r((t-n)/2),u=o((t-n)/2),g=r((n-t)/2),x=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*m,c*u,a*l);break;case"YZY":i.set(c*u,a*h,c*m,a*l);break;case"ZXZ":i.set(c*m,c*u,a*h,a*l);break;case"XZX":i.set(a*h,c*x,c*g,a*l);break;case"YXY":i.set(c*g,a*h,c*x,a*l);break;case"ZYZ":i.set(c*x,c*g,a*h,a*l);break;default:ze("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Zc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function hu(i,t){if(t.constructor===Float32Array)return i;let e=Zc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function uu(i,t){if(t.constructor===Float32Array)return i;let e=Zc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var ti={DEG2RAD:Qo,RAD2DEG:mo,generateUUID:vr,clamp:_n,euclideanModulo:lu,mapLinear:ip,inverseLerp:sp,lerp:ta,damp:rp,pingpong:op,smoothstep:ap,smootherstep:lp,randInt:cp,randFloat:hp,randFloatSpread:up,seededRandom:dp,degToRad:fp,radToDeg:pp,isPowerOfTwo:mp,ceilPowerOfTwo:gp,floorPowerOfTwo:cu,setQuaternionFromProperEuler:xp,normalize:uu,denormalize:hu},gu=class gu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=_n(this.x,t.x,e.x),this.y=_n(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=_n(this.x,t,e),this.y=_n(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_n(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(_n(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};gu.prototype.isVector2=!0;var se=gu,ui=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],m=n[s+3],u=r[o+0],g=r[o+1],x=r[o+2],M=r[o+3];if(m!==M||c!==u||l!==g||h!==x){let f=c*u+l*g+h*x+m*M;f<0&&(u=-u,g=-g,x=-x,M=-M,f=-f);let p=1-a;if(f<.9995){let b=Math.acos(f),T=Math.sin(b);p=Math.sin(p*b)/T,a=Math.sin(a*b)/T,c=c*p+u*a,l=l*p+g*a,h=h*p+x*a,m=m*p+M*a}else{c=c*p+u*a,l=l*p+g*a,h=h*p+x*a,m=m*p+M*a;let b=1/Math.sqrt(c*c+l*l+h*h+m*m);c*=b,l*=b,h*=b,m*=b}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=m}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],m=r[o],u=r[o+1],g=r[o+2],x=r[o+3];return t[e]=a*x+h*m+c*g-l*u,t[e+1]=c*x+h*u+l*m-a*g,t[e+2]=l*x+h*g+a*u-c*m,t[e+3]=h*x-a*m-c*u-l*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),m=a(r/2),u=c(n/2),g=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=u*h*m+l*g*x,this._y=l*g*m-u*h*x,this._z=l*h*x+u*g*m,this._w=l*h*m-u*g*x;break;case"YXZ":this._x=u*h*m+l*g*x,this._y=l*g*m-u*h*x,this._z=l*h*x-u*g*m,this._w=l*h*m+u*g*x;break;case"ZXY":this._x=u*h*m-l*g*x,this._y=l*g*m+u*h*x,this._z=l*h*x+u*g*m,this._w=l*h*m-u*g*x;break;case"ZYX":this._x=u*h*m-l*g*x,this._y=l*g*m+u*h*x,this._z=l*h*x-u*g*m,this._w=l*h*m+u*g*x;break;case"YZX":this._x=u*h*m+l*g*x,this._y=l*g*m+u*h*x,this._z=l*h*x-u*g*m,this._w=l*h*m-u*g*x;break;case"XZY":this._x=u*h*m-l*g*x,this._y=l*g*m-u*h*x,this._z=l*h*x+u*g*m,this._w=l*h*m+u*g*x;break;default:ze("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],m=e[10],u=n+a+m;if(u>0){let g=.5/Math.sqrt(u+1);this._w=.25/g,this._x=(h-c)*g,this._y=(r-l)*g,this._z=(o-s)*g}else if(n>a&&n>m){let g=2*Math.sqrt(1+n-a-m);this._w=(h-c)/g,this._x=.25*g,this._y=(s+o)/g,this._z=(r+l)/g}else if(a>m){let g=2*Math.sqrt(1+a-n-m);this._w=(r-l)/g,this._x=(s+o)/g,this._y=.25*g,this._z=(c+h)/g}else{let g=2*Math.sqrt(1+m-n-a);this._w=(o-s)/g,this._x=(r+l)/g,this._y=(c+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(_n(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},xu=class xu{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Hu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Hu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),m=2*(r*n-o*e);return this.x=e+c*l+o*m-a*h,this.y=n+c*h+a*l-r*m,this.z=s+c*m+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=_n(this.x,t.x,e.x),this.y=_n(this.y,t.y,e.y),this.z=_n(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=_n(this.x,t,e),this.y=_n(this.y,t,e),this.z=_n(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_n(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return fh.copy(this).projectOnVector(t),this.sub(fh)}reflect(t){return this.sub(fh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(_n(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};xu.prototype.isVector3=!0;var D=xu,fh=new D,Hu=new ui,_u=class _u{constructor(t,e,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],m=n[7],u=n[2],g=n[5],x=n[8],M=s[0],f=s[3],p=s[6],b=s[1],T=s[4],v=s[7],C=s[2],R=s[5],d=s[8];return r[0]=o*M+a*b+c*C,r[3]=o*f+a*T+c*R,r[6]=o*p+a*v+c*d,r[1]=l*M+h*b+m*C,r[4]=l*f+h*T+m*R,r[7]=l*p+h*v+m*d,r[2]=u*M+g*b+x*C,r[5]=u*f+g*T+x*R,r[8]=u*p+g*v+x*d,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],m=h*o-a*l,u=a*c-h*r,g=l*r-o*c,x=e*m+n*u+s*g;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/x;return t[0]=m*M,t[1]=(s*l-h*n)*M,t[2]=(a*n-s*o)*M,t[3]=u*M,t[4]=(h*e-s*c)*M,t[5]=(s*r-a*e)*M,t[6]=g*M,t[7]=(n*c-l*e)*M,t[8]=(o*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return jo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ph.makeScale(t,e)),this}rotate(t){return jo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ph.makeRotation(-t)),this}translate(t,e){return jo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ph.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};_u.prototype.isMatrix3=!0;var rn=_u,ph=new rn,Wu=new rn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xu=new rn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _p(){let i={enabled:!0,workingColorSpace:na,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ln&&(s.r=Hs(s.r),s.g=Hs(s.g),s.b=Hs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ln&&(s.r=ho(s.r),s.g=ho(s.g),s.b=ho(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Js?ia:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[na]:{primaries:t,whitePoint:n,transfer:ia,toXYZ:Wu,fromXYZ:Xu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Fi},outputColorSpaceConfig:{drawingBufferColorSpace:Fi}},[Fi]:{primaries:t,whitePoint:n,transfer:Ln,toXYZ:Wu,fromXYZ:Xu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Fi}}}),i}var xn=_p();function Hs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ho(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var qr,kl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{qr===void 0&&(qr=sa("canvas")),qr.width=t.width,qr.height=t.height;let s=qr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=qr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=sa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Hs(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Hs(e[n]/255)*255):e[n]=Hs(e[n]);return{data:e,width:t.width,height:t.height}}else return ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},vp=0,go=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=vr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(mh(s[o].image)):r.push(mh(s[o]))}else r=mh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function mh(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?kl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ze("Texture: Unable to serialize Texture."),{})}var yp=0,gh=new D,zi=class i extends vs{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ps,s=Ps,r=Bi,o=Zs,a=ns,c=Ii,l=i.DEFAULT_ANISOTROPY,h=Js){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=vr(),this.name="",this.source=new go(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(gh).x}get height(){return this.source.getSize(gh).y}get depth(){return this.source.getSize(gh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ze(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ze(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Jh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case as:t.x=t.x-Math.floor(t.x);break;case Ps:t.x=t.x<0?0:1;break;case Bl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case as:t.y=t.y-Math.floor(t.y);break;case Ps:t.y=t.y<0?0:1;break;case Bl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};zi.DEFAULT_IMAGE=null;zi.DEFAULT_MAPPING=Jh;zi.DEFAULT_ANISOTROPY=1;var vu=class vu{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],m=c[8],u=c[1],g=c[5],x=c[9],M=c[2],f=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(m-M)<.01&&Math.abs(x-f)<.01){if(Math.abs(h+u)<.1&&Math.abs(m+M)<.1&&Math.abs(x+f)<.1&&Math.abs(l+g+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(l+1)/2,v=(g+1)/2,C=(p+1)/2,R=(h+u)/4,d=(m+M)/4,_=(x+f)/4;return T>v&&T>C?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=R/n,r=d/n):v>C?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=R/s,r=_/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=d/r,s=_/r),this.set(n,s,r,e),this}let b=Math.sqrt((f-x)*(f-x)+(m-M)*(m-M)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(f-x)/b,this.y=(m-M)/b,this.z=(u-h)/b,this.w=Math.acos((l+g+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=_n(this.x,t.x,e.x),this.y=_n(this.y,t.y,e.y),this.z=_n(this.z,t.z,e.z),this.w=_n(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=_n(this.x,t,e),this.y=_n(this.y,t,e),this.z=_n(this.z,t,e),this.w=_n(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_n(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};vu.prototype.isVector4=!0;var jn=vu,Gl=class extends vs{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new jn(0,0,t,e),this.scissorTest=!1,this.viewport=new jn(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new zi({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Bi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new go(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qn=class extends Gl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},oa=class extends zi{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ai,this.minFilter=ai,this.wrapR=Ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Vl=class extends zi{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ai,this.minFilter=ai,this.wrapR=Ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var oc=class oc{constructor(t,e,n,s,r,o,a,c,l,h,m,u,g,x,M,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,m,u,g,x,M,f)}set(t,e,n,s,r,o,a,c,l,h,m,u,g,x,M,f){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=m,p[14]=u,p[3]=g,p[7]=x,p[11]=M,p[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new oc().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Yr.setFromMatrixColumn(t,0).length(),r=1/Yr.setFromMatrixColumn(t,1).length(),o=1/Yr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),m=Math.sin(r);if(t.order==="XYZ"){let u=o*h,g=o*m,x=a*h,M=a*m;e[0]=c*h,e[4]=-c*m,e[8]=l,e[1]=g+x*l,e[5]=u-M*l,e[9]=-a*c,e[2]=M-u*l,e[6]=x+g*l,e[10]=o*c}else if(t.order==="YXZ"){let u=c*h,g=c*m,x=l*h,M=l*m;e[0]=u+M*a,e[4]=x*a-g,e[8]=o*l,e[1]=o*m,e[5]=o*h,e[9]=-a,e[2]=g*a-x,e[6]=M+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*h,g=c*m,x=l*h,M=l*m;e[0]=u-M*a,e[4]=-o*m,e[8]=x+g*a,e[1]=g+x*a,e[5]=o*h,e[9]=M-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*h,g=o*m,x=a*h,M=a*m;e[0]=c*h,e[4]=x*l-g,e[8]=u*l+M,e[1]=c*m,e[5]=M*l+u,e[9]=g*l-x,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,g=o*l,x=a*c,M=a*l;e[0]=c*h,e[4]=M-u*m,e[8]=x*m+g,e[1]=m,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=g*m+x,e[10]=u-M*m}else if(t.order==="XZY"){let u=o*c,g=o*l,x=a*c,M=a*l;e[0]=c*h,e[4]=-m,e[8]=l*h,e[1]=u*m+M,e[5]=o*h,e[9]=g*m-x,e[2]=x*m-g,e[6]=a*h,e[10]=M*m+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Mp,t,Sp)}lookAt(t,e,n){let s=this.elements;return Qi.subVectors(t,e),Qi.lengthSq()===0&&(Qi.z=1),Qi.normalize(),nr.crossVectors(n,Qi),nr.lengthSq()===0&&(Math.abs(n.z)===1?Qi.x+=1e-4:Qi.z+=1e-4,Qi.normalize(),nr.crossVectors(n,Qi)),nr.normalize(),el.crossVectors(Qi,nr),s[0]=nr.x,s[4]=el.x,s[8]=Qi.x,s[1]=nr.y,s[5]=el.y,s[9]=Qi.y,s[2]=nr.z,s[6]=el.z,s[10]=Qi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],m=n[5],u=n[9],g=n[13],x=n[2],M=n[6],f=n[10],p=n[14],b=n[3],T=n[7],v=n[11],C=n[15],R=s[0],d=s[4],_=s[8],N=s[12],w=s[1],F=s[5],G=s[9],$=s[13],O=s[2],Z=s[6],st=s[10],et=s[14],xt=s[3],Q=s[7],rt=s[11],gt=s[15];return r[0]=o*R+a*w+c*O+l*xt,r[4]=o*d+a*F+c*Z+l*Q,r[8]=o*_+a*G+c*st+l*rt,r[12]=o*N+a*$+c*et+l*gt,r[1]=h*R+m*w+u*O+g*xt,r[5]=h*d+m*F+u*Z+g*Q,r[9]=h*_+m*G+u*st+g*rt,r[13]=h*N+m*$+u*et+g*gt,r[2]=x*R+M*w+f*O+p*xt,r[6]=x*d+M*F+f*Z+p*Q,r[10]=x*_+M*G+f*st+p*rt,r[14]=x*N+M*$+f*et+p*gt,r[3]=b*R+T*w+v*O+C*xt,r[7]=b*d+T*F+v*Z+C*Q,r[11]=b*_+T*G+v*st+C*rt,r[15]=b*N+T*$+v*et+C*gt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],m=t[6],u=t[10],g=t[14],x=t[3],M=t[7],f=t[11],p=t[15],b=c*g-l*u,T=a*g-l*m,v=a*u-c*m,C=o*g-l*h,R=o*u-c*h,d=o*m-a*h;return e*(M*b-f*T+p*v)-n*(x*b-f*C+p*R)+s*(x*T-M*C+p*d)-r*(x*v-M*R+f*d)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],h=t[10];return e*(o*h-a*l)-n*(r*h-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],m=t[9],u=t[10],g=t[11],x=t[12],M=t[13],f=t[14],p=t[15],b=e*a-n*o,T=e*c-s*o,v=e*l-r*o,C=n*c-s*a,R=n*l-r*a,d=s*l-r*c,_=h*M-m*x,N=h*f-u*x,w=h*p-g*x,F=m*f-u*M,G=m*p-g*M,$=u*p-g*f,O=b*$-T*G+v*F+C*w-R*N+d*_;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Z=1/O;return t[0]=(a*$-c*G+l*F)*Z,t[1]=(s*G-n*$-r*F)*Z,t[2]=(M*d-f*R+p*C)*Z,t[3]=(u*R-m*d-g*C)*Z,t[4]=(c*w-o*$-l*N)*Z,t[5]=(e*$-s*w+r*N)*Z,t[6]=(f*v-x*d-p*T)*Z,t[7]=(h*d-u*v+g*T)*Z,t[8]=(o*G-a*w+l*_)*Z,t[9]=(n*w-e*G-r*_)*Z,t[10]=(x*R-M*v+p*b)*Z,t[11]=(m*v-h*R-g*b)*Z,t[12]=(a*N-o*F-c*_)*Z,t[13]=(e*F-n*N+s*_)*Z,t[14]=(M*T-x*C-f*b)*Z,t[15]=(h*C-m*T+u*b)*Z,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,m=a+a,u=r*l,g=r*h,x=r*m,M=o*h,f=o*m,p=a*m,b=c*l,T=c*h,v=c*m,C=n.x,R=n.y,d=n.z;return s[0]=(1-(M+p))*C,s[1]=(g+v)*C,s[2]=(x-T)*C,s[3]=0,s[4]=(g-v)*R,s[5]=(1-(u+p))*R,s[6]=(f+b)*R,s[7]=0,s[8]=(x+T)*d,s[9]=(f-b)*d,s[10]=(1-(u+M))*d,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Yr.set(s[0],s[1],s[2]).length(),a=Yr.set(s[4],s[5],s[6]).length(),c=Yr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),gs.copy(this);let l=1/o,h=1/a,m=1/c;return gs.elements[0]*=l,gs.elements[1]*=l,gs.elements[2]*=l,gs.elements[4]*=h,gs.elements[5]*=h,gs.elements[6]*=h,gs.elements[8]*=m,gs.elements[9]*=m,gs.elements[10]*=m,e.setFromRotationMatrix(gs),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,s,r,o,a=os,c=!1){let l=this.elements,h=2*r/(e-t),m=2*r/(n-s),u=(e+t)/(e-t),g=(n+s)/(n-s),x,M;if(c)x=r/(o-r),M=o*r/(o-r);else if(a===os)x=-(o+r)/(o-r),M=-2*o*r/(o-r);else if(a===fo)x=-o/(o-r),M=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=m,l[9]=g,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=M,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=os,c=!1){let l=this.elements,h=2/(e-t),m=2/(n-s),u=-(e+t)/(e-t),g=-(n+s)/(n-s),x,M;if(c)x=1/(o-r),M=o/(o-r);else if(a===os)x=-2/(o-r),M=-(o+r)/(o-r);else if(a===fo)x=-1/(o-r),M=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=m,l[9]=0,l[13]=g,l[2]=0,l[6]=0,l[10]=x,l[14]=M,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};oc.prototype.isMatrix4=!0;var cn=oc,Yr=new D,gs=new cn,Mp=new D(0,0,0),Sp=new D(1,1,1),nr=new D,el=new D,Qi=new D,qu=new cn,Yu=new ui,qi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],m=s[2],u=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(_n(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-_n(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(_n(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-m,g),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-_n(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(u,g),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(_n(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-_n(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,g),this._y=0);break;default:ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return qu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(qu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Yu.setFromEuler(this),this.setFromQuaternion(Yu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qi.DEFAULT_ORDER="XYZ";var aa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},bp=0,Zu=new D,Zr=new ui,Os=new cn,nl=new D,Vo=new D,wp=new D,Ep=new ui,Ku=new D(1,0,0),Ju=new D(0,1,0),$u=new D(0,0,1),ju={type:"added"},Tp={type:"removed"},Kr={type:"childadded",child:null},xh={type:"childremoved",child:null},qn=class i extends vs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=vr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new D,e=new qi,n=new ui,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new cn},normalMatrix:{value:new rn}}),this.matrix=new cn,this.matrixWorld=new cn,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new aa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Zr.setFromAxisAngle(t,e),this.quaternion.multiply(Zr),this}rotateOnWorldAxis(t,e){return Zr.setFromAxisAngle(t,e),this.quaternion.premultiply(Zr),this}rotateX(t){return this.rotateOnAxis(Ku,t)}rotateY(t){return this.rotateOnAxis(Ju,t)}rotateZ(t){return this.rotateOnAxis($u,t)}translateOnAxis(t,e){return Zu.copy(t).applyQuaternion(this.quaternion),this.position.add(Zu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ku,t)}translateY(t){return this.translateOnAxis(Ju,t)}translateZ(t){return this.translateOnAxis($u,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Os.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?nl.copy(t):nl.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Vo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Os.lookAt(Vo,nl,this.up):Os.lookAt(nl,Vo,this.up),this.quaternion.setFromRotationMatrix(Os),s&&(Os.extractRotation(s.matrixWorld),Zr.setFromRotationMatrix(Os),this.quaternion.premultiply(Zr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Xe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ju),Kr.child=t,this.dispatchEvent(Kr),Kr.child=null):Xe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Tp),xh.child=t,this.dispatchEvent(xh),xh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Os.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Os.multiply(t.parent.matrixWorld)),t.applyMatrix4(Os),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ju),Kr.child=t,this.dispatchEvent(Kr),Kr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vo,t,wp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vo,Ep,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let m=c[l];r(t.shapes,m)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),m=o(t.shapes),u=o(t.skeletons),g=o(t.animations),x=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),m.length>0&&(n.shapes=m),u.length>0&&(n.skeletons=u),g.length>0&&(n.animations=g),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};qn.DEFAULT_UP=new D(0,1,0);qn.DEFAULT_MATRIX_AUTO_UPDATE=!0;qn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var je=class extends qn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ap={type:"move"},xo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new je,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new je,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new je,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let M of t.hand.values()){let f=e.getJointPose(M,n),p=this._getHandJoint(l,M);f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=f.radius),p.visible=f!==null}let h=l.joints["index-finger-tip"],m=l.joints["thumb-tip"],u=h.position.distanceTo(m.position),g=.02,x=.005;l.inputState.pinching&&u>g+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=g-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ap)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new je;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},jd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ir={h:0,s:0,l:0},il={h:0,s:0,l:0};function _h(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Bt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Fi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xn.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=xn.workingColorSpace){return this.r=t,this.g=e,this.b=n,xn.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=xn.workingColorSpace){if(t=lu(t,1),e=_n(e,0,1),n=_n(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=_h(o,r,t+1/3),this.g=_h(o,r,t),this.b=_h(o,r,t-1/3)}return xn.colorSpaceToWorking(this,s),this}setStyle(t,e=Fi){function n(r){r!==void 0&&parseFloat(r)<1&&ze("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ze("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ze("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Fi){let n=jd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ze("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Hs(t.r),this.g=Hs(t.g),this.b=Hs(t.b),this}copyLinearToSRGB(t){return this.r=ho(t.r),this.g=ho(t.g),this.b=ho(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Fi){return xn.workingToColorSpace(Ci.copy(this),t),Math.round(_n(Ci.r*255,0,255))*65536+Math.round(_n(Ci.g*255,0,255))*256+Math.round(_n(Ci.b*255,0,255))}getHexString(t=Fi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xn.workingColorSpace){xn.workingToColorSpace(Ci.copy(this),e);let n=Ci.r,s=Ci.g,r=Ci.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let m=o-a;switch(l=h<=.5?m/(o+a):m/(2-o-a),o){case n:c=(s-r)/m+(s<r?6:0);break;case s:c=(r-n)/m+2;break;case r:c=(n-s)/m+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=xn.workingColorSpace){return xn.workingToColorSpace(Ci.copy(this),e),t.r=Ci.r,t.g=Ci.g,t.b=Ci.b,t}getStyle(t=Fi){xn.workingToColorSpace(Ci.copy(this),t);let e=Ci.r,n=Ci.g,s=Ci.b;return t!==Fi?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ir),this.setHSL(ir.h+t,ir.s+e,ir.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ir),t.getHSL(il);let n=ta(ir.h,il.h,e),s=ta(ir.s,il.s,e),r=ta(ir.l,il.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ci=new Bt;Bt.NAMES=jd;var la=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Bt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},_o=class extends qn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qi,this.environmentIntensity=1,this.environmentRotation=new qi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},xs=new D,Bs=new D,vh=new D,zs=new D,Jr=new D,$r=new D,Qu=new D,yh=new D,Mh=new D,Sh=new D,bh=new jn,wh=new jn,Eh=new jn,Vs=class i{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),xs.subVectors(t,e),s.cross(xs);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){xs.subVectors(s,e),Bs.subVectors(n,e),vh.subVectors(t,e);let o=xs.dot(xs),a=xs.dot(Bs),c=xs.dot(vh),l=Bs.dot(Bs),h=Bs.dot(vh),m=o*l-a*a;if(m===0)return r.set(0,0,0),null;let u=1/m,g=(l*c-a*h)*u,x=(o*h-a*c)*u;return r.set(1-g-x,x,g)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,zs)===null?!1:zs.x>=0&&zs.y>=0&&zs.x+zs.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,zs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,zs.x),c.addScaledVector(o,zs.y),c.addScaledVector(a,zs.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return bh.setScalar(0),wh.setScalar(0),Eh.setScalar(0),bh.fromBufferAttribute(t,e),wh.fromBufferAttribute(t,n),Eh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(bh,r.x),o.addScaledVector(wh,r.y),o.addScaledVector(Eh,r.z),o}static isFrontFacing(t,e,n,s){return xs.subVectors(n,e),Bs.subVectors(t,e),xs.cross(Bs).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return xs.subVectors(this.c,this.b),Bs.subVectors(this.a,this.b),xs.cross(Bs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Jr.subVectors(s,n),$r.subVectors(r,n),yh.subVectors(t,n);let c=Jr.dot(yh),l=$r.dot(yh);if(c<=0&&l<=0)return e.copy(n);Mh.subVectors(t,s);let h=Jr.dot(Mh),m=$r.dot(Mh);if(h>=0&&m<=h)return e.copy(s);let u=c*m-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),e.copy(n).addScaledVector(Jr,o);Sh.subVectors(t,r);let g=Jr.dot(Sh),x=$r.dot(Sh);if(x>=0&&g<=x)return e.copy(r);let M=g*l-c*x;if(M<=0&&l>=0&&x<=0)return a=l/(l-x),e.copy(n).addScaledVector($r,a);let f=h*x-g*m;if(f<=0&&m-h>=0&&g-x>=0)return Qu.subVectors(r,s),a=(m-h)/(m-h+(g-x)),e.copy(s).addScaledVector(Qu,a);let p=1/(f+M+u);return o=M*p,a=u*p,e.copy(n).addScaledVector(Jr,o).addScaledVector($r,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ki=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(_s.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(_s.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=_s.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,_s):_s.fromBufferAttribute(r,o),_s.applyMatrix4(t.matrixWorld),this.expandByPoint(_s);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),sl.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),sl.copy(n.boundingBox)),sl.applyMatrix4(t.matrixWorld),this.union(sl)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,_s),_s.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ho),rl.subVectors(this.max,Ho),jr.subVectors(t.a,Ho),Qr.subVectors(t.b,Ho),to.subVectors(t.c,Ho),sr.subVectors(Qr,jr),rr.subVectors(to,Qr),wr.subVectors(jr,to);let e=[0,-sr.z,sr.y,0,-rr.z,rr.y,0,-wr.z,wr.y,sr.z,0,-sr.x,rr.z,0,-rr.x,wr.z,0,-wr.x,-sr.y,sr.x,0,-rr.y,rr.x,0,-wr.y,wr.x,0];return!Th(e,jr,Qr,to,rl)||(e=[1,0,0,0,1,0,0,0,1],!Th(e,jr,Qr,to,rl))?!1:(ol.crossVectors(sr,rr),e=[ol.x,ol.y,ol.z],Th(e,jr,Qr,to,rl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,_s).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(_s).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ks[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ks[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ks[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ks[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ks[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ks[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ks[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ks[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ks),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ks=[new D,new D,new D,new D,new D,new D,new D,new D],_s=new D,sl=new ki,jr=new D,Qr=new D,to=new D,sr=new D,rr=new D,wr=new D,Ho=new D,rl=new D,ol=new D,Er=new D;function Th(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Er.fromArray(i,r);let a=s.x*Math.abs(Er.x)+s.y*Math.abs(Er.y)+s.z*Math.abs(Er.z),c=t.dot(Er),l=e.dot(Er),h=n.dot(Er);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var hi=new D,al=new se,Cp=0,Xi=class extends vs{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ou,this.updateRanges=[],this.gpuType=hs,this.version=0,this._normalizationScale=t!==void 0?Zc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)al.fromBufferAttribute(this,e),al.applyMatrix3(t),this.setXY(e,al.x,al.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)hi.fromBufferAttribute(this,e),hi.applyMatrix3(t),this.setXYZ(e,hi.x,hi.y,hi.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)hi.fromBufferAttribute(this,e),hi.applyMatrix4(t),this.setXYZ(e,hi.x,hi.y,hi.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)hi.fromBufferAttribute(this,e),hi.applyNormalMatrix(t),this.setXYZ(e,hi.x,hi.y,hi.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)hi.fromBufferAttribute(this,e),hi.transformDirection(t),this.setXYZ(e,hi.x,hi.y,hi.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):hu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):uu(t,this.array)}};var ca=class extends Xi{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ha=class extends Xi{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Qe=class extends Xi{constructor(t,e,n){super(new Float32Array(t),e,n)}},Rp=new ki,Wo=new D,Ah=new D,Is=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Rp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Wo.subVectors(t,this.center);let e=Wo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Wo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ah.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Wo.copy(t.center).add(Ah)),this.expandByPoint(Wo.copy(t.center).sub(Ah))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Pp=0,rs=new cn,Ch=new qn,eo=new D,ts=new ki,Xo=new ki,vi=new D,On=class i extends vs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=vr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ep(t)?ha:ca)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new rn().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return rs.makeRotationFromQuaternion(t),this.applyMatrix4(rs),this}rotateX(t){return rs.makeRotationX(t),this.applyMatrix4(rs),this}rotateY(t){return rs.makeRotationY(t),this.applyMatrix4(rs),this}rotateZ(t){return rs.makeRotationZ(t),this.applyMatrix4(rs),this}translate(t,e,n){return rs.makeTranslation(t,e,n),this.applyMatrix4(rs),this}scale(t,e,n){return rs.makeScale(t,e,n),this.applyMatrix4(rs),this}lookAt(t){return Ch.lookAt(t),Ch.updateMatrix(),this.applyMatrix4(Ch.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(eo).negate(),this.translate(eo.x,eo.y,eo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Qe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ki);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ts.setFromBufferAttribute(r),this.morphTargetsRelative?(vi.addVectors(this.boundingBox.min,ts.min),this.boundingBox.expandByPoint(vi),vi.addVectors(this.boundingBox.max,ts.max),this.boundingBox.expandByPoint(vi)):(this.boundingBox.expandByPoint(ts.min),this.boundingBox.expandByPoint(ts.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Is);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(ts.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Xo.setFromBufferAttribute(a),this.morphTargetsRelative?(vi.addVectors(ts.min,Xo.min),ts.expandByPoint(vi),vi.addVectors(ts.max,Xo.max),ts.expandByPoint(vi)):(ts.expandByPoint(Xo.min),ts.expandByPoint(Xo.max))}ts.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)vi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(vi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)vi.fromBufferAttribute(a,l),c&&(eo.fromBufferAttribute(t,l),vi.add(eo)),s=Math.max(s,n.distanceToSquared(vi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Xi(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let N=0;N<n.count;N++)a[N]=new D,c[N]=new D;let h=new D,m=new D,u=new D,g=new se,x=new se,M=new se,f=new D,p=new D;function b(N,w,F){l[N]=l[w]=l[F]=1,h.fromBufferAttribute(n,N),m.fromBufferAttribute(n,w),u.fromBufferAttribute(n,F),g.fromBufferAttribute(r,N),x.fromBufferAttribute(r,w),M.fromBufferAttribute(r,F),m.sub(h),u.sub(h),x.sub(g),M.sub(g);let G=1/(x.x*M.y-M.x*x.y);isFinite(G)&&(f.copy(m).multiplyScalar(M.y).addScaledVector(u,-x.y).multiplyScalar(G),p.copy(u).multiplyScalar(x.x).addScaledVector(m,-M.x).multiplyScalar(G),a[N].add(f),a[w].add(f),a[F].add(f),c[N].add(p),c[w].add(p),c[F].add(p))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let N=0,w=T.length;N<w;++N){let F=T[N],G=F.start,$=F.count;for(let O=G,Z=G+$;O<Z;O+=3)b(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let v=new D,C=new D,R=new D,d=new D;function _(N){R.fromBufferAttribute(s,N),d.copy(R);let w=a[N];v.copy(w),v.sub(R.multiplyScalar(R.dot(w))).normalize(),C.crossVectors(d,w);let G=C.dot(c[N])<0?-1:1;o.setXYZW(N,v.x,v.y,v.z,G)}for(let N=0,w=n.count;N<w;++N)l[N]&&_(N);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Xi(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,g=n.count;u<g;u++)n.setXYZ(u,0,0,0);let s=new D,r=new D,o=new D,a=new D,c=new D,l=new D,h=new D,m=new D;if(t)for(let u=0,g=t.count;u<g;u+=3){let x=t.getX(u+0),M=t.getX(u+1),f=t.getX(u+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,M),o.fromBufferAttribute(e,f),h.subVectors(o,r),m.subVectors(s,r),h.cross(m),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,M),l.fromBufferAttribute(n,f),a.add(h),c.add(h),l.add(h),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(M,c.x,c.y,c.z),n.setXYZ(f,l.x,l.y,l.z)}else for(let u=0,g=e.count;u<g;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),m.subVectors(s,r),h.cross(m),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)vi.fromBufferAttribute(t,e),vi.normalize(),t.setXYZ(e,vi.x,vi.y,vi.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,m=a.normalized,u=new l.constructor(c.length*h),g=0,x=0;for(let M=0,f=c.length;M<f;M++){a.isInterleavedBufferAttribute?g=c[M]*a.data.stride+a.offset:g=c[M]*h;for(let p=0;p<h;p++)u[x++]=l[g++]}return new Xi(u,h,m)}if(this.index===null)return ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,m=l.length;h<m;h++){let u=l[h],g=t(u,n);c.push(g)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let m=0,u=l.length;m<u;m++){let g=l[m];h.push(g.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],m=r[l];for(let u=0,g=m.length;u<g;u++)h.push(m[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let m=o[l];this.addGroup(m.start,m.count,m.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ua=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ou,this.updateRanges=[],this.version=0,this.uuid=vr()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=td(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=td(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function td(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=vr()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Ui=new D,vo=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Zc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ui.fromBufferAttribute(this,e),Ui.applyMatrix4(t),this.setXYZ(e,Ui.x,Ui.y,Ui.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ui.fromBufferAttribute(this,e),Ui.applyNormalMatrix(t),this.setXYZ(e,Ui.x,Ui.y,Ui.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ui.fromBufferAttribute(this,e),Ui.transformDirection(t),this.setXYZ(e,Ui.x,Ui.y,Ui.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){ra("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Xi(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ra("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):hu(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):uu(t,this.data.array)}},Rh=new D,Ip=new D,Dp=new rn,Oi=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Rh.subVectors(n,e).cross(Ip.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Rh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Dp.getNormalMatrix(t),s=this.coplanarPoint(Rh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Lp=0,ls=class extends vs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=vr(),this.name="",this.type="Material",this.blending=Po,this.side=gr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yh,this.blendDst=Zh,this.blendEquation=cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=uo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pl,this.stencilZFail=Pl,this.stencilZPass=Pl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ze(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ze(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Bt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Oi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new se().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new se().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Cr=class extends ls{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},no,qo=new D,io=new D,so=new D,ro=new se,Yo=new se,Qd=new cn,ll=new D,Zo=new D,cl=new D,ed=new se,Ph=new se,nd=new se,yo=class extends qn{constructor(t=new Cr){if(super(),this.isSprite=!0,this.type="Sprite",no===void 0){no=new On;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ua(e,5);no.setIndex([0,1,2,0,2,3]),no.setAttribute("position",new vo(n,3,0,!1)),no.setAttribute("uv",new vo(n,2,3,!1))}this.geometry=no,this.material=t,this.center=new se(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Xe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),io.setFromMatrixScale(this.matrixWorld),Qd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),so.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&io.multiplyScalar(-so.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;hl(ll.set(-.5,-.5,0),so,o,io,s,r),hl(Zo.set(.5,-.5,0),so,o,io,s,r),hl(cl.set(.5,.5,0),so,o,io,s,r),ed.set(0,0),Ph.set(1,0),nd.set(1,1);let a=t.ray.intersectTriangle(ll,Zo,cl,!1,qo);if(a===null&&(hl(Zo.set(-.5,.5,0),so,o,io,s,r),Ph.set(0,1),a=t.ray.intersectTriangle(ll,cl,Zo,!1,qo),a===null))return;let c=t.ray.origin.distanceTo(qo);c<t.near||c>t.far||e.push({distance:c,point:qo.clone(),uv:Vs.getInterpolation(qo,ll,Zo,cl,ed,Ph,nd,new se),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function hl(i,t,e,n,s,r){ro.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Yo.x=r*ro.x-s*ro.y,Yo.y=s*ro.x+r*ro.y):Yo.copy(ro),i.copy(t),i.x+=Yo.x,i.y+=Yo.y,i.applyMatrix4(Qd)}var Gs=new D,Ih=new D,ul=new D,dl=new D,ar=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Gs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Gs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Gs.copy(this.origin).addScaledVector(this.direction,e),Gs.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ih.copy(t).add(e).multiplyScalar(.5),ul.copy(e).sub(t).normalize(),dl.copy(this.origin).sub(Ih);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ul),a=dl.dot(this.direction),c=-dl.dot(ul),l=dl.lengthSq(),h=Math.abs(1-o*o),m,u,g,x;if(h>0)if(m=o*c-a,u=o*a-c,x=r*h,m>=0)if(u>=-x)if(u<=x){let M=1/h;m*=M,u*=M,g=m*(m+o*u+2*a)+u*(o*m+u+2*c)+l}else u=r,m=Math.max(0,-(o*u+a)),g=-m*m+u*(u+2*c)+l;else u=-r,m=Math.max(0,-(o*u+a)),g=-m*m+u*(u+2*c)+l;else u<=-x?(m=Math.max(0,-(-o*r+a)),u=m>0?-r:Math.min(Math.max(-r,-c),r),g=-m*m+u*(u+2*c)+l):u<=x?(m=0,u=Math.min(Math.max(-r,-c),r),g=u*(u+2*c)+l):(m=Math.max(0,-(o*r+a)),u=m>0?r:Math.min(Math.max(-r,-c),r),g=-m*m+u*(u+2*c)+l);else u=o>0?-r:r,m=Math.max(0,-(o*u+a)),g=-m*m+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(Ih).addScaledVector(ul,u),g}intersectSphere(t,e){if(t.radius<0)return null;Gs.subVectors(t.center,this.origin);let n=Gs.dot(this.direction),s=Gs.dot(Gs)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,m=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),m>=0?(a=(t.min.z-u.z)*m,c=(t.max.z-u.z)*m):(a=(t.max.z-u.z)*m,c=(t.min.z-u.z)*m),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Gs)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,m=t.x-o.x,u=t.y-o.y,g=t.z-o.z,x=e.x-o.x,M=e.y-o.y,f=e.z-o.z,p=n.x-o.x,b=n.y-o.y,T=n.z-o.z,v=Math.abs(c),C=Math.abs(l),R=Math.abs(h),d,_,N,w,F,G,$,O,Z,st,et,xt;if(v>=C&&v>=R?(N=c,G=m,Z=x,xt=p,c>=0?(d=l,_=h,w=u,F=g,$=M,O=f,st=b,et=T):(d=h,_=l,w=g,F=u,$=f,O=M,st=T,et=b)):C>=R?(N=l,G=u,Z=M,xt=b,l>=0?(d=h,_=c,w=g,F=m,$=f,O=x,st=T,et=p):(d=c,_=h,w=m,F=g,$=x,O=f,st=p,et=T)):(N=h,G=g,Z=f,xt=T,h>=0?(d=c,_=l,w=m,F=u,$=x,O=M,st=p,et=b):(d=l,_=c,w=u,F=m,$=M,O=x,st=b,et=p)),N===0)return null;let Q=d/N,rt=_/N,gt=1/N,le=w-Q*G,Me=F-rt*G,tt=$-Q*Z,ut=O-rt*Z,re=st-Q*xt,me=et-rt*xt,Ht=re*ut-me*tt,Re=le*me-Me*re,mn=tt*Me-ut*le;if(s){if(Ht<0||Re<0||mn<0)return null}else if((Ht<0||Re<0||mn<0)&&(Ht>0||Re>0||mn>0))return null;let we=Ht+Re+mn;if(we===0)return null;let Ye=gt*(Ht*G+Re*Z+mn*xt);return(we>0?Ye<0:Ye>0)?null:this.at(Ye/we,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Yi=class extends ls{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qi,this.combine=Kh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},id=new cn,Tr=new ar,fl=new Is,sd=new D,pl=new D,ml=new D,gl=new D,Dh=new D,xl=new D,rd=new D,_l=new D,Fe=class extends qn{constructor(t=new On,e=new Yi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){xl.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],m=r[c];h!==0&&(Dh.fromBufferAttribute(m,t),o?xl.addScaledVector(Dh,h):xl.addScaledVector(Dh.sub(e),h))}e.add(xl)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fl.copy(n.boundingSphere),fl.applyMatrix4(r),Tr.copy(t.ray).recast(t.near),!(fl.containsPoint(Tr.origin)===!1&&(Tr.intersectSphere(fl,sd)===null||Tr.origin.distanceToSquared(sd)>(t.far-t.near)**2))&&(id.copy(r).invert(),Tr.copy(t.ray).applyMatrix4(id),!(n.boundingBox!==null&&Tr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Tr)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,m=r.attributes.normal,u=r.groups,g=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,M=u.length;x<M;x++){let f=u[x],p=o[f.materialIndex],b=Math.max(f.start,g.start),T=Math.min(a.count,Math.min(f.start+f.count,g.start+g.count));for(let v=b,C=T;v<C;v+=3){let R=a.getX(v),d=a.getX(v+1),_=a.getX(v+2);s=vl(this,p,t,n,l,h,m,R,d,_),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let x=Math.max(0,g.start),M=Math.min(a.count,g.start+g.count);for(let f=x,p=M;f<p;f+=3){let b=a.getX(f),T=a.getX(f+1),v=a.getX(f+2);s=vl(this,o,t,n,l,h,m,b,T,v),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,M=u.length;x<M;x++){let f=u[x],p=o[f.materialIndex],b=Math.max(f.start,g.start),T=Math.min(c.count,Math.min(f.start+f.count,g.start+g.count));for(let v=b,C=T;v<C;v+=3){let R=v,d=v+1,_=v+2;s=vl(this,p,t,n,l,h,m,R,d,_),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let x=Math.max(0,g.start),M=Math.min(c.count,g.start+g.count);for(let f=x,p=M;f<p;f+=3){let b=f,T=f+1,v=f+2;s=vl(this,o,t,n,l,h,m,b,T,v),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}};function Np(i,t,e,n,s,r,o,a){let c;if(t.side===Ei?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===gr,a),c===null)return null;_l.copy(a),_l.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(_l);return l<e.near||l>e.far?null:{distance:l,point:_l.clone(),object:i}}function vl(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,pl),i.getVertexPosition(c,ml),i.getVertexPosition(l,gl);let h=Np(i,t,e,n,pl,ml,gl,rd);if(h){let m=new D;Vs.getBarycoord(rd,pl,ml,gl,m),s&&(h.uv=Vs.getInterpolatedAttribute(s,a,c,l,m,new se)),r&&(h.uv1=Vs.getInterpolatedAttribute(r,a,c,l,m,new se)),o&&(h.normal=Vs.getInterpolatedAttribute(o,a,c,l,m,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new D,materialIndex:0};Vs.getNormal(pl,ml,gl,u.normal),h.face=u,h.barycoord=m}return h}var Xs=class extends zi{constructor(t=null,e=1,n=1,s,r,o,a,c,l=ai,h=ai,m,u){super(null,o,a,c,l,h,s,r,m,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Mo=class extends Xi{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},oo=new cn,od=new cn,yl=[],ad=new ki,Up=new cn,Ko=new Fe,Jo=new Is,yi=class extends Fe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Mo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Up)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ki),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,oo),ad.copy(t.boundingBox).applyMatrix4(oo),this.boundingBox.union(ad)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Is),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,oo),Jo.copy(t.boundingSphere).applyMatrix4(oo),this.boundingSphere.union(Jo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ko.geometry=this.geometry,Ko.material=this.material,Ko.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jo.copy(this.boundingSphere),Jo.applyMatrix4(n),t.ray.intersectsSphere(Jo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,oo),od.multiplyMatrices(n,oo),Ko.matrixWorld=od,Ko.raycast(t,yl);for(let o=0,a=yl.length;o<a;o++){let c=yl[o];c.instanceId=r,c.object=this,e.push(c)}yl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Mo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Xs(new Float32Array(s*this.count),s,this.count,pc,hs));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ar=new Is,Fp=new se(.5,.5),Ml=new D,lr=class{constructor(t=new Oi,e=new Oi,n=new Oi,s=new Oi,r=new Oi,o=new Oi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=os,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],m=r[5],u=r[6],g=r[7],x=r[8],M=r[9],f=r[10],p=r[11],b=r[12],T=r[13],v=r[14],C=r[15];if(s[0].setComponents(l-o,g-h,p-x,C-b).normalize(),s[1].setComponents(l+o,g+h,p+x,C+b).normalize(),s[2].setComponents(l+a,g+m,p+M,C+T).normalize(),s[3].setComponents(l-a,g-m,p-M,C-T).normalize(),n)s[4].setComponents(c,u,f,v).normalize(),s[5].setComponents(l-c,g-u,p-f,C-v).normalize();else if(s[4].setComponents(l-c,g-u,p-f,C-v).normalize(),e===os)s[5].setComponents(l+c,g+u,p+f,C+v).normalize();else if(e===fo)s[5].setComponents(c,u,f,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ar.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ar.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ar)}intersectsSprite(t){Ar.center.set(0,0,0);let e=Fp.distanceTo(t.center);return Ar.radius=.7071067811865476+e,Ar.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ar)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ml.x=s.normal.x>0?t.max.x:t.min.x,Ml.y=s.normal.y>0?t.max.y:t.min.y,Ml.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ml)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ld=new cn,Hl=class i{constructor(){this.coordinateSystem=os,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];ld.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new lr),n[s].setFromProjectionMatrix(ld,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new lr),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var So=class extends ls{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Bt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Wl=new D,Xl=new D,cd=new cn,$o=new ar,Sl=new Is,Lh=new D,hd=new D,da=class extends qn{constructor(t=new On,e=new So){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Wl.fromBufferAttribute(e,s-1),Xl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Wl.distanceTo(Xl);t.setAttribute("lineDistance",new Qe(n,1))}else ze("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sl.copy(n.boundingSphere),Sl.applyMatrix4(s),Sl.radius+=r,t.ray.intersectsSphere(Sl)===!1)return;cd.copy(s).invert(),$o.copy(t.ray).applyMatrix4(cd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let g=Math.max(0,o.start),x=Math.min(h.count,o.start+o.count);for(let M=g,f=x-1;M<f;M+=l){let p=h.getX(M),b=h.getX(M+1),T=bl(this,t,$o,c,p,b,M);T&&e.push(T)}if(this.isLineLoop){let M=h.getX(x-1),f=h.getX(g),p=bl(this,t,$o,c,M,f,x-1);p&&e.push(p)}}else{let g=Math.max(0,o.start),x=Math.min(u.count,o.start+o.count);for(let M=g,f=x-1;M<f;M+=l){let p=bl(this,t,$o,c,M,M+1,M);p&&e.push(p)}if(this.isLineLoop){let M=bl(this,t,$o,c,x-1,g,x-1);M&&e.push(M)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function bl(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(Wl.fromBufferAttribute(a,s),Xl.fromBufferAttribute(a,r),e.distanceSqToSegment(Wl,Xl,Lh,hd)>n)return;Lh.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Lh);if(!(l<t.near||l>t.far))return{distance:l,point:hd.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var qs=class extends ls{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ud=new cn,zh=new ar,wl=new Is,El=new D,cr=class extends qn{constructor(t=new On,e=new qs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wl.copy(n.boundingSphere),wl.applyMatrix4(s),wl.radius+=r,t.ray.intersectsSphere(wl)===!1)return;ud.copy(s).invert(),zh.copy(t.ray).applyMatrix4(ud);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,m=n.attributes.position;if(l!==null){let u=Math.max(0,o.start),g=Math.min(l.count,o.start+o.count);for(let x=u,M=g;x<M;x++){let f=l.getX(x);El.fromBufferAttribute(m,f),dd(El,f,c,s,t,e,this)}}else{let u=Math.max(0,o.start),g=Math.min(m.count,o.start+o.count);for(let x=u,M=g;x<M;x++)El.fromBufferAttribute(m,x),dd(El,x,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function dd(i,t,e,n,s,r,o){let a=zh.distanceSqToPoint(i);if(a<e){let c=new D;zh.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var fa=class extends zi{constructor(t=[],e=Nr,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},hr=class extends zi{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ys=class extends zi{constructor(t,e,n=Ms,s,r,o,a=ai,c=ai,l,h=Ws,m=1){if(h!==Ws&&h!==Ss)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:m};super(u,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new go(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},pa=class extends ys{constructor(t,e=Ms,n=Nr,s,r,o=ai,a=ai,c,l=Ws){let h={width:t,height:t,depth:1},m=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,c,l),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ma=class extends zi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Pe=class i extends On{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],m=[],u=0,g=0;x("z","y","x",-1,-1,n,e,t,o,r,0),x("z","y","x",1,-1,n,e,-t,o,r,1),x("x","z","y",1,1,t,n,e,s,o,2),x("x","z","y",1,-1,t,n,-e,s,o,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Qe(l,3)),this.setAttribute("normal",new Qe(h,3)),this.setAttribute("uv",new Qe(m,2));function x(M,f,p,b,T,v,C,R,d,_,N){let w=v/d,F=C/_,G=v/2,$=C/2,O=R/2,Z=d+1,st=_+1,et=0,xt=0,Q=new D;for(let rt=0;rt<st;rt++){let gt=rt*F-$;for(let le=0;le<Z;le++){let Me=le*w-G;Q[M]=Me*b,Q[f]=gt*T,Q[p]=O,l.push(Q.x,Q.y,Q.z),Q[M]=0,Q[f]=0,Q[p]=R>0?1:-1,h.push(Q.x,Q.y,Q.z),m.push(le/d),m.push(1-rt/_),et+=1}}for(let rt=0;rt<_;rt++)for(let gt=0;gt<d;gt++){let le=u+gt+Z*rt,Me=u+gt+Z*(rt+1),tt=u+(gt+1)+Z*(rt+1),ut=u+(gt+1)+Z*rt;c.push(le,Me,ut),c.push(Me,tt,ut),xt+=6}a.addGroup(g,xt,N),g+=xt,u+=et}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},bo=class i extends On{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],h=e/2,m=Math.PI/2*t,u=e,g=2*m+u,x=n*2+r,M=s+1,f=new D,p=new D;for(let b=0;b<=x;b++){let T=0,v=0,C=0,R=0;if(b<=n){let N=b/n,w=N*Math.PI/2;v=-h-t*Math.cos(w),C=t*Math.sin(w),R=-t*Math.cos(w),T=N*m}else if(b<=n+r){let N=(b-n)/r;v=-h+N*e,C=t,R=0,T=m+N*u}else{let N=(b-n-r)/n,w=N*Math.PI/2;v=h+t*Math.sin(w),C=t*Math.cos(w),R=t*Math.sin(w),T=m+u+N*m}let d=Math.max(0,Math.min(1,T/g)),_=0;b===0?_=.5/s:b===x&&(_=-.5/s);for(let N=0;N<=s;N++){let w=N/s,F=w*Math.PI*2,G=Math.sin(F),$=Math.cos(F);p.x=-C*$,p.y=v,p.z=C*G,a.push(p.x,p.y,p.z),f.set(-C*$,R,C*G),f.normalize(),c.push(f.x,f.y,f.z),l.push(w+_,d)}if(b>0){let N=(b-1)*M;for(let w=0;w<s;w++){let F=N+w,G=N+w+1,$=b*M+w,O=b*M+w+1;o.push(F,G,$),o.push(G,O,$)}}}this.setIndex(o),this.setAttribute("position",new Qe(a,3)),this.setAttribute("normal",new Qe(c,3)),this.setAttribute("uv",new Qe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},ga=class i extends On{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new D,h=new se;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let m=0,u=3;m<=e;m++,u+=3){let g=n+m/e*s;l.x=t*Math.cos(g),l.y=t*Math.sin(g),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,c.push(h.x,h.y)}for(let m=1;m<=e;m++)r.push(m,m+1,0);this.setIndex(r),this.setAttribute("position",new Qe(o,3)),this.setAttribute("normal",new Qe(a,3)),this.setAttribute("uv",new Qe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Tn=class i extends On{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],m=[],u=[],g=[],x=0,M=[],f=n/2,p=0;b(),o===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new Qe(m,3)),this.setAttribute("normal",new Qe(u,3)),this.setAttribute("uv",new Qe(g,2));function b(){let v=new D,C=new D,R=0,d=(e-t)/n;for(let _=0;_<=r;_++){let N=[],w=_/r,F=w*(e-t)+t;for(let G=0;G<=s;G++){let $=G/s,O=$*c+a,Z=Math.sin(O),st=Math.cos(O);C.x=F*Z,C.y=-w*n+f,C.z=F*st,m.push(C.x,C.y,C.z),v.set(Z,d,st).normalize(),u.push(v.x,v.y,v.z),g.push($,1-w),N.push(x++)}M.push(N)}for(let _=0;_<s;_++)for(let N=0;N<r;N++){let w=M[N][_],F=M[N+1][_],G=M[N+1][_+1],$=M[N][_+1];(t>0||N!==0)&&(h.push(w,F,$),R+=3),(e>0||N!==r-1)&&(h.push(F,G,$),R+=3)}l.addGroup(p,R,0),p+=R}function T(v){let C=x,R=new se,d=new D,_=0,N=v===!0?t:e,w=v===!0?1:-1;for(let G=1;G<=s;G++)m.push(0,f*w,0),u.push(0,w,0),g.push(.5,.5),x++;let F=x;for(let G=0;G<=s;G++){let O=G/s*c+a,Z=Math.cos(O),st=Math.sin(O);d.x=N*st,d.y=f*w,d.z=N*Z,m.push(d.x,d.y,d.z),u.push(0,w,0),R.x=Z*.5+.5,R.y=st*.5*w+.5,g.push(R.x,R.y),x++}for(let G=0;G<s;G++){let $=C+G,O=F+G;v===!0?h.push(O,O+1,$):h.push(O+1,O,$),_+=3}l.addGroup(p,_,v===!0?1:2),p+=_}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Rr=class i extends Tn{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ql=class i extends On{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new Qe(r,3)),this.setAttribute("normal",new Qe(r.slice(),3)),this.setAttribute("uv",new Qe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let T=new D,v=new D,C=new D;for(let R=0;R<e.length;R+=3)g(e[R+0],T),g(e[R+1],v),g(e[R+2],C),c(T,v,C,b)}function c(b,T,v,C){let R=C+1,d=[];for(let _=0;_<=R;_++){d[_]=[];let N=b.clone().lerp(v,_/R),w=T.clone().lerp(v,_/R),F=R-_;for(let G=0;G<=F;G++)G===0&&_===R?d[_][G]=N:d[_][G]=N.clone().lerp(w,G/F)}for(let _=0;_<R;_++)for(let N=0;N<2*(R-_)-1;N++){let w=Math.floor(N/2);N%2===0?(u(d[_][w+1]),u(d[_+1][w]),u(d[_][w])):(u(d[_][w+1]),u(d[_+1][w+1]),u(d[_+1][w]))}}function l(b){let T=new D;for(let v=0;v<r.length;v+=3)T.x=r[v+0],T.y=r[v+1],T.z=r[v+2],T.normalize().multiplyScalar(b),r[v+0]=T.x,r[v+1]=T.y,r[v+2]=T.z}function h(){let b=new D;for(let T=0;T<r.length;T+=3){b.x=r[T+0],b.y=r[T+1],b.z=r[T+2];let v=f(b)/2/Math.PI+.5,C=p(b)/Math.PI+.5;o.push(v,1-C)}x(),m()}function m(){for(let b=0;b<o.length;b+=6){let T=o[b+0],v=o[b+2],C=o[b+4],R=Math.max(T,v,C),d=Math.min(T,v,C);R>.9&&d<.1&&(T<.2&&(o[b+0]+=1),v<.2&&(o[b+2]+=1),C<.2&&(o[b+4]+=1))}}function u(b){r.push(b.x,b.y,b.z)}function g(b,T){let v=b*3;T.x=t[v+0],T.y=t[v+1],T.z=t[v+2]}function x(){let b=new D,T=new D,v=new D,C=new D,R=new se,d=new se,_=new se;for(let N=0,w=0;N<r.length;N+=9,w+=6){b.set(r[N+0],r[N+1],r[N+2]),T.set(r[N+3],r[N+4],r[N+5]),v.set(r[N+6],r[N+7],r[N+8]),R.set(o[w+0],o[w+1]),d.set(o[w+2],o[w+3]),_.set(o[w+4],o[w+5]),C.copy(b).add(T).add(v).divideScalar(3);let F=f(C);M(R,w+0,b,F),M(d,w+2,T,F),M(_,w+4,v,F)}}function M(b,T,v,C){C<0&&b.x===1&&(o[T]=b.x-1),v.x===0&&v.z===0&&(o[T]=C/2/Math.PI+.5)}function f(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var wo=class i extends ql{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var wi=class i extends On{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,m=t/a,u=e/c,g=[],x=[],M=[],f=[];for(let p=0;p<h;p++){let b=p*u-o;for(let T=0;T<l;T++){let v=T*m-r;x.push(v,-b,0),M.push(0,0,1),f.push(T/a),f.push(1-p/c)}}for(let p=0;p<c;p++)for(let b=0;b<a;b++){let T=b+l*p,v=b+l*(p+1),C=b+1+l*(p+1),R=b+1+l*p;g.push(T,v,R),g.push(v,C,R)}this.setIndex(g),this.setAttribute("position",new Qe(x,3)),this.setAttribute("normal",new Qe(M,3)),this.setAttribute("uv",new Qe(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Pi=class i extends On{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],m=new D,u=new D,g=[],x=[],M=[],f=[];for(let p=0;p<=n;p++){let b=[],T=p/n,v=o+T*a,C=t*Math.cos(v),R=Math.sqrt(t*t-C*C),d=0;p===0&&o===0?d=.5/e:p===n&&c===Math.PI&&(d=-.5/e);for(let _=0;_<=e;_++){let N=_/e,w=s+N*r;m.x=-R*Math.cos(w),m.y=C,m.z=R*Math.sin(w),x.push(m.x,m.y,m.z),u.copy(m).normalize(),M.push(u.x,u.y,u.z),f.push(N+d,1-T),b.push(l++)}h.push(b)}for(let p=0;p<n;p++)for(let b=0;b<e;b++){let T=h[p][b+1],v=h[p][b],C=h[p+1][b],R=h[p+1][b+1];(p!==0||o>0)&&g.push(T,v,R),(p!==n-1||c<Math.PI)&&g.push(v,C,R)}this.setIndex(g),this.setAttribute("position",new Qe(x,3)),this.setAttribute("normal",new Qe(M,3)),this.setAttribute("uv",new Qe(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Ur(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(fd(s))s.isRenderTargetTexture?(ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(fd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Di(i){let t={};for(let e=0;e<i.length;e++){let n=Ur(i[e]);for(let s in n)t[s]=n[s]}return t}function fd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Op(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function du(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xn.workingColorSpace}var Gi={clone:Ur,merge:Di},Bp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Yn=class extends ls{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bp,this.fragmentShader=zp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ur(t.uniforms),this.uniformsGroups=Op(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Bt().setHex(s.value);break;case"v2":this.uniforms[n].value=new se().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new jn().fromArray(s.value);break;case"m3":this.uniforms[n].value=new rn().fromArray(s.value);break;case"m4":this.uniforms[n].value=new cn().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Eo=class extends Yn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Kt=class extends ls{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ka,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var xa=class extends ls{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ka,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}};var Yl=class extends ls{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=kd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Zl=class extends ls{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ao(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Tl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ur=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Kl=class extends ur{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fh,endingEnd:Fh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Oh:r=t,a=2*e-n;break;case Bh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Oh:o=t,c=2*n-e;break;case Bh:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,m=this._offsetNext,u=this._weightPrev,g=this._weightNext,x=(n-e)/(s-e),M=x*x,f=M*x,p=-u*f+2*u*M-u*x,b=(1+u)*f+(-1.5-2*u)*M+(-.5+u)*x+1,T=(-1-g)*f+(1.5+g)*M+.5*x,v=g*f-g*M;for(let C=0;C!==a;++C)r[C]=p*o[h+C]+b*o[l+C]+T*o[c+C]+v*o[m+C];return r}},Jl=class extends ur{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),m=1-h;for(let u=0;u!==a;++u)r[u]=o[l+u]*m+o[c+u]*h;return r}},$l=class extends ur{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},jl=class extends ur{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this.inTangents,m=this.outTangents;if(!h||!m){let x=(n-e)/(s-e),M=1-x;for(let f=0;f!==a;++f)r[f]=o[l+f]*M+o[c+f]*x;return r}let u=a*2,g=t-1;for(let x=0;x!==a;++x){let M=o[l+x],f=o[c+x],p=g*u+x*2,b=m[p],T=m[p+1],v=t*u+x*2,C=h[v],R=h[v+1],d=Gp(n,e,b,C,s);r[x]=tf(d,M,T,R,f)}return r}};function tf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function kp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Gp(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=tf(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let c=kp(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var es=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ao(e,this.TimeBufferType),this.values=ao(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ao(t.times,Array),values:ao(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Tl(t.settings)&&(n.settings={inTangents:ao(t.settings.inTangents,Array),outTangents:ao(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new $l(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Jl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Kl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new jl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ea:e=this.InterpolantFactoryMethodDiscrete;break;case zl:e=this.InterpolantFactoryMethodLinear;break;case Rl:e=this.InterpolantFactoryMethodSmooth;break;case Uh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ze("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ea;case this.InterpolantFactoryMethodLinear:return zl;case this.InterpolantFactoryMethodSmooth:return Rl;case this.InterpolantFactoryMethodBezier:return Uh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Tl(this.settings)&&(pd(this.settings.inTangents,t),pd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Tl(this.settings)&&(md(this.settings.inTangents,t),md(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Xe("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Xe("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){Xe("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){Xe("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&np(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Xe("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Rl,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let m=a*n,u=m-n,g=m+n;for(let x=0;x!==n;++x){let M=e[m+x];if(M!==e[u+x]||M!==e[g+x]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let m=a*n,u=o*n;for(let g=0;g!==n;++g)e[u+g]=e[m+g]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Tl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function pd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function md(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}es.prototype.ValueTypeName="";es.prototype.TimeBufferType=Float32Array;es.prototype.ValueBufferType=Float32Array;es.prototype.DefaultInterpolation=zl;var dr=class extends es{constructor(t,e,n){super(t,e,n)}};dr.prototype.ValueTypeName="bool";dr.prototype.ValueBufferType=Array;dr.prototype.DefaultInterpolation=ea;dr.prototype.InterpolantFactoryMethodLinear=void 0;dr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ql=class extends es{constructor(t,e,n,s){super(t,e,n,s)}};Ql.prototype.ValueTypeName="color";var tc=class extends es{constructor(t,e,n,s){super(t,e,n,s)}};tc.prototype.ValueTypeName="number";var ec=class extends ur{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)ui.slerpFlat(r,0,o,l-a,o,l,c);return r}},_a=class extends es{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ec(this.times,this.values,this.getValueSize(),t)}};_a.prototype.ValueTypeName="quaternion";_a.prototype.InterpolantFactoryMethodSmooth=void 0;var fr=class extends es{constructor(t,e,n){super(t,e,n)}};fr.prototype.ValueTypeName="string";fr.prototype.ValueBufferType=Array;fr.prototype.DefaultInterpolation=ea;fr.prototype.InterpolantFactoryMethodLinear=void 0;fr.prototype.InterpolantFactoryMethodSmooth=void 0;var nc=class extends es{constructor(t,e,n,s){super(t,e,n,s)}};nc.prototype.ValueTypeName="vector";var ic=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,m){return l.push(h,m),this},this.removeHandler=function(h){let m=l.indexOf(h);return m!==-1&&l.splice(m,2),this},this.getHandler=function(h){for(let m=0,u=l.length;m<u;m+=2){let g=l[m],x=l[m+1];if(g.global&&(g.lastIndex=0),g.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ef=new ic,sc=class{constructor(t){this.manager=t!==void 0?t:ef,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};sc.DEFAULT_MATERIAL_NAME="__DEFAULT";var To=class extends qn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},va=class extends To{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Nh=new cn,gd=new D,xd=new D,ya=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new se(512,512),this.mapType=Ii,this.map=null,this.mapPass=null,this.matrix=new cn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new lr,this._frameExtents=new se(1,1),this._viewportCount=1,this._viewports=[new jn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;gd.setFromMatrixPosition(t.matrixWorld),e.position.copy(gd),xd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(xd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Nh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Nh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===fo||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(Nh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Al=new D,Cl=new ui,Rs=new D,Ma=class extends qn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new cn,this.projectionMatrix=new cn,this.projectionMatrixInverse=new cn,this.coordinateSystem=os,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Al,Cl,Rs),Rs.x===1&&Rs.y===1&&Rs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Al,Cl,Rs.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Al,Cl,Rs),Rs.x===1&&Rs.y===1&&Rs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Al,Cl,Rs.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},or=new D,_d=new se,vd=new se,Ri=class extends Ma{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=mo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Qo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return mo*2*Math.atan(Math.tan(Qo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){or.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(or.x,or.y).multiplyScalar(-t/or.z),or.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(or.x,or.y).multiplyScalar(-t/or.z)}getViewSize(t,e){return this.getViewBounds(t,_d,vd),e.subVectors(vd,_d)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Qo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var kh=class extends ya{constructor(){super(new Ri(90,1,.5,500)),this.isPointLightShadow=!0}},Ao=class extends To{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new kh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Pr=class extends Ma{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Gh=class extends ya{constructor(){super(new Pr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Sa=class extends To{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qn.DEFAULT_UP),this.updateMatrix(),this.target=new qn,this.shadow=new Gh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var lo=-90,co=1,Co=class extends qn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ri(lo,co,t,e);s.layers=this.layers,this.add(s);let r=new Ri(lo,co,t,e);r.layers=this.layers,this.add(r);let o=new Ri(lo,co,t,e);o.layers=this.layers,this.add(o);let a=new Ri(lo,co,t,e);a.layers=this.layers,this.add(a);let c=new Ri(lo,co,t,e);c.layers=this.layers,this.add(c);let l=new Ri(lo,co,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===os)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===fo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,m=t.getRenderTarget(),u=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let f=!1;t.isWebGLRenderer===!0?f=t.state.buffers.depth.getReversed():f=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=M,t.setRenderTarget(n,5,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(m,u,g),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},rc=class extends Ri{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},ba=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Vp.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Vp(){this._document.hidden===!1&&this.reset()}var fu="\\[\\]\\.:\\/",Hp=new RegExp("["+fu+"]","g"),pu="[^"+fu+"]",Wp="[^"+fu.replace("\\.","")+"]",Xp=/((?:WC+[\/:])*)/.source.replace("WC",pu),qp=/(WCOD+)?/.source.replace("WCOD",Wp),Yp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",pu),Zp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",pu),Kp=new RegExp("^"+Xp+qp+Yp+Zp+"$"),Jp=["material","materials","bones","map"],Vh=class{constructor(t,e,n){let s=n||Kn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Kn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Hp,"")}static parseTrackName(t){let e=Kp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Jp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Xe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Xe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Xe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Xe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Xe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;Xe("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Kn.Composite=Vh;Kn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Kn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Kn.prototype.GetterByBindingType=[Kn.prototype._getValue_direct,Kn.prototype._getValue_array,Kn.prototype._getValue_arrayElement,Kn.prototype._getValue_toArray];Kn.prototype.SetterByBindingTypeAndVersioning=[[Kn.prototype._setValue_direct,Kn.prototype._setValue_direct_setNeedsUpdate,Kn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Kn.prototype._setValue_array,Kn.prototype._setValue_array_setNeedsUpdate,Kn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Kn.prototype._setValue_arrayElement,Kn.prototype._setValue_arrayElement_setNeedsUpdate,Kn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Kn.prototype._setValue_fromArray,Kn.prototype._setValue_fromArray_setNeedsUpdate,Kn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var uv=new Float32Array(1);var Ys=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=_n(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(_n(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var yu=class yu{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};yu.prototype.isMatrix2=!0;var Hh=yu;var wa=class extends vs{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function mu(i,t,e,n){let s=$p(n);switch(e){case eu:return i*t;case pc:return i*t/s.components*s.byteLength;case mc:return i*t/s.components*s.byteLength;case _r:return i*t*2/s.components*s.byteLength;case gc:return i*t*2/s.components*s.byteLength;case nu:return i*t*3/s.components*s.byteLength;case ns:return i*t*4/s.components*s.byteLength;case xc:return i*t*4/s.components*s.byteLength;case Na:case Ua:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Fa:case Oa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vc:case Mc:return Math.max(i,16)*Math.max(t,8)/4;case _c:case yc:return Math.max(i,8)*Math.max(t,8)/2;case Sc:case bc:case Ec:case Tc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wc:case Ba:case Ac:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Cc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Rc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Pc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ic:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Dc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Lc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Nc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Uc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Fc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Oc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Bc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case zc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case kc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Gc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Vc:case Hc:case Wc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Xc:case qc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case za:case Yc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function $p(i){switch(i){case Ii:case $h:return{byteLength:1,components:1};case Do:case jh:case si:return{byteLength:2,components:1};case dc:case fc:return{byteLength:2,components:4};case Ms:case uc:case hs:return{byteLength:4,components:1};case Qh:case tu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function wf(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function nm(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,m=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),a.onUploadCallback();let g;if(l instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array!="undefined"&&l instanceof Float16Array)g=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?g=i.HALF_FLOAT:g=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)g=i.SHORT;else if(l instanceof Uint32Array)g=i.UNSIGNED_INT;else if(l instanceof Int32Array)g=i.INT;else if(l instanceof Int8Array)g=i.BYTE;else if(l instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:g,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:m}}function n(a,c,l){let h=c.array,m=c.updateRanges;if(i.bindBuffer(l,a),m.length===0)i.bufferSubData(l,0,h);else{m.sort((g,x)=>g.start-x.start);let u=0;for(let g=1;g<m.length;g++){let x=m[u],M=m[g];M.start<=x.start+x.count+1?x.count=Math.max(x.count,M.start+M.count-x.start):(++u,m[u]=M)}m.length=u+1;for(let g=0,x=m.length;g<x;g++){let M=m[g];i.bufferSubData(l,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var im=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sm=`#ifdef USE_ALPHAHASH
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
#endif`,rm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,om=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,am=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cm=`#ifdef USE_AOMAP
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
#endif`,hm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,um=`#ifdef USE_BATCHING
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
#endif`,dm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gm=`#ifdef USE_IRIDESCENCE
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
#endif`,xm=`#ifdef USE_BUMPMAP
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
#endif`,_m=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ym=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,bm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,wm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Em=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Tm=`#define PI 3.141592653589793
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
} // validated`,Am=`vec3 transformedNormal = objectNormal;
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
#endif`,Cm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Im=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Nm=`#ifdef USE_ENVMAP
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
#endif`,Um=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Fm=`#ifdef USE_ENVMAP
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
#endif`,Om=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bm=`#ifdef USE_ENVMAP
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
#endif`,zm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,km=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hm=`#ifdef USE_GRADIENTMAP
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
}`,Wm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ym=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Zm=`#ifdef USE_ENVMAP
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
#endif`,Km=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$m=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qm=`PhysicalMaterial material;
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
#endif`,t0=`uniform sampler2D dfgLUT;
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
}`,e0=`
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
#endif`,n0=`#if defined( RE_IndirectDiffuse )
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
#endif`,i0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,s0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,r0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,o0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,a0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,l0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,c0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,h0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,u0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,d0=`#if defined( USE_POINTS_UV )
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
#endif`,f0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,p0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,m0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,g0=`#if defined( USE_MORPHCOLORS )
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
#endif`,x0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_0=`#ifdef USE_MORPHTARGETS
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
#endif`,v0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,y0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,M0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,S0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,b0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,w0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,E0=`#ifdef USE_NORMALMAP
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
#endif`,T0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,A0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,C0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,R0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,P0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,I0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,D0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,L0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,N0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,U0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,F0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,O0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,B0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,z0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,k0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,G0=`float getShadowMask() {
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
}`,V0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,H0=`#ifdef USE_SKINNING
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
#endif`,W0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,X0=`#ifdef USE_SKINNING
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
#endif`,q0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Y0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Z0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,K0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,J0=`#ifdef USE_TRANSMISSION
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
#endif`,$0=`#ifdef USE_TRANSMISSION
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
#endif`,j0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ng=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ig=`uniform sampler2D t2D;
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
}`,sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rg=`uniform float backgroundBlurriness;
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
}`,og=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ag=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lg=`#include <common>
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
}`,cg=`#if DEPTH_PACKING == 3200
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
}`,hg=`#define DISTANCE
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
}`,ug=`#define DISTANCE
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
}`,dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pg=`uniform float scale;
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
}`,mg=`uniform vec3 diffuse;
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
}`,gg=`#include <common>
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
}`,xg=`uniform vec3 diffuse;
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
}`,_g=`#define LAMBERT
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
}`,vg=`#define LAMBERT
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
}`,yg=`#define MATCAP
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
}`,Mg=`#define MATCAP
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
}`,Sg=`#define NORMAL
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
}`,bg=`#define NORMAL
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
}`,wg=`#define PHONG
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
}`,Eg=`#define PHONG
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
}`,Tg=`#define STANDARD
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
}`,Ag=`#define STANDARD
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
}`,Cg=`#define TOON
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
}`,Rg=`#define TOON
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
}`,Pg=`uniform float size;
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
}`,Ig=`uniform vec3 diffuse;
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
}`,Dg=`#include <common>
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
}`,Lg=`uniform vec3 color;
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
}`,Ng=`uniform float rotation;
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
}`,Ug=`uniform vec3 diffuse;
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
}`,dn={alphahash_fragment:im,alphahash_pars_fragment:sm,alphamap_fragment:rm,alphamap_pars_fragment:om,alphatest_fragment:am,alphatest_pars_fragment:lm,aomap_fragment:cm,aomap_pars_fragment:hm,batching_pars_vertex:um,batching_vertex:dm,begin_vertex:fm,beginnormal_vertex:pm,bsdfs:mm,iridescence_fragment:gm,bumpmap_pars_fragment:xm,clipping_planes_fragment:_m,clipping_planes_pars_fragment:vm,clipping_planes_pars_vertex:ym,clipping_planes_vertex:Mm,color_fragment:Sm,color_pars_fragment:bm,color_pars_vertex:wm,color_vertex:Em,common:Tm,defaultnormal_vertex:Am,displacementmap_pars_vertex:Cm,displacementmap_vertex:Rm,emissivemap_fragment:Pm,emissivemap_pars_fragment:Im,colorspace_fragment:Dm,colorspace_pars_fragment:Lm,envmap_fragment:Nm,envmap_common_pars_fragment:Um,envmap_pars_fragment:Fm,envmap_pars_vertex:Om,envmap_physical_pars_fragment:Zm,envmap_vertex:Bm,fog_vertex:zm,fog_pars_vertex:km,fog_fragment:Gm,fog_pars_fragment:Vm,gradientmap_pars_fragment:Hm,lightmap_pars_fragment:Wm,lights_lambert_fragment:Xm,lights_lambert_pars_fragment:qm,lights_pars_begin:Ym,lights_toon_fragment:Km,lights_toon_pars_fragment:Jm,lights_phong_fragment:$m,lights_phong_pars_fragment:jm,lights_physical_fragment:Qm,lights_physical_pars_fragment:t0,lights_fragment_begin:e0,lights_fragment_maps:n0,lights_fragment_end:i0,lightprobes_pars_fragment:s0,logdepthbuf_fragment:r0,logdepthbuf_pars_fragment:o0,logdepthbuf_pars_vertex:a0,logdepthbuf_vertex:l0,map_fragment:c0,map_pars_fragment:h0,map_particle_fragment:u0,map_particle_pars_fragment:d0,metalnessmap_fragment:f0,metalnessmap_pars_fragment:p0,morphinstance_vertex:m0,morphcolor_vertex:g0,morphnormal_vertex:x0,morphtarget_pars_vertex:_0,morphtarget_vertex:v0,normal_fragment_begin:y0,normal_fragment_maps:M0,normal_pars_fragment:S0,normal_pars_vertex:b0,normal_vertex:w0,normalmap_pars_fragment:E0,clearcoat_normal_fragment_begin:T0,clearcoat_normal_fragment_maps:A0,clearcoat_pars_fragment:C0,iridescence_pars_fragment:R0,opaque_fragment:P0,packing:I0,premultiplied_alpha_fragment:D0,project_vertex:L0,dithering_fragment:N0,dithering_pars_fragment:U0,roughnessmap_fragment:F0,roughnessmap_pars_fragment:O0,shadowmap_pars_fragment:B0,shadowmap_pars_vertex:z0,shadowmap_vertex:k0,shadowmask_pars_fragment:G0,skinbase_vertex:V0,skinning_pars_vertex:H0,skinning_vertex:W0,skinnormal_vertex:X0,specularmap_fragment:q0,specularmap_pars_fragment:Y0,tonemapping_fragment:Z0,tonemapping_pars_fragment:K0,transmission_fragment:J0,transmission_pars_fragment:$0,uv_pars_fragment:j0,uv_pars_vertex:Q0,uv_vertex:tg,worldpos_vertex:eg,background_vert:ng,background_frag:ig,backgroundCube_vert:sg,backgroundCube_frag:rg,cube_vert:og,cube_frag:ag,depth_vert:lg,depth_frag:cg,distance_vert:hg,distance_frag:ug,equirect_vert:dg,equirect_frag:fg,linedashed_vert:pg,linedashed_frag:mg,meshbasic_vert:gg,meshbasic_frag:xg,meshlambert_vert:_g,meshlambert_frag:vg,meshmatcap_vert:yg,meshmatcap_frag:Mg,meshnormal_vert:Sg,meshnormal_frag:bg,meshphong_vert:wg,meshphong_frag:Eg,meshphysical_vert:Tg,meshphysical_frag:Ag,meshtoon_vert:Cg,meshtoon_frag:Rg,points_vert:Pg,points_frag:Ig,shadow_vert:Dg,shadow_frag:Lg,sprite_vert:Ng,sprite_frag:Ug},ce={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rn},alphaMap:{value:null},alphaMapTransform:{value:new rn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rn}},envmap:{envMap:{value:null},envMapRotation:{value:new rn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rn},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rn},alphaTest:{value:0},uvTransform:{value:new rn}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rn},alphaMap:{value:null},alphaMapTransform:{value:new rn},alphaTest:{value:0}}},Ns={basic:{uniforms:Di([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:dn.meshbasic_vert,fragmentShader:dn.meshbasic_frag},lambert:{uniforms:Di([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new Bt(0)},envMapIntensity:{value:1}}]),vertexShader:dn.meshlambert_vert,fragmentShader:dn.meshlambert_frag},phong:{uniforms:Di([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:dn.meshphong_vert,fragmentShader:dn.meshphong_frag},standard:{uniforms:Di([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dn.meshphysical_vert,fragmentShader:dn.meshphysical_frag},toon:{uniforms:Di([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new Bt(0)}}]),vertexShader:dn.meshtoon_vert,fragmentShader:dn.meshtoon_frag},matcap:{uniforms:Di([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:dn.meshmatcap_vert,fragmentShader:dn.meshmatcap_frag},points:{uniforms:Di([ce.points,ce.fog]),vertexShader:dn.points_vert,fragmentShader:dn.points_frag},dashed:{uniforms:Di([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dn.linedashed_vert,fragmentShader:dn.linedashed_frag},depth:{uniforms:Di([ce.common,ce.displacementmap]),vertexShader:dn.depth_vert,fragmentShader:dn.depth_frag},normal:{uniforms:Di([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:dn.meshnormal_vert,fragmentShader:dn.meshnormal_frag},sprite:{uniforms:Di([ce.sprite,ce.fog]),vertexShader:dn.sprite_vert,fragmentShader:dn.sprite_frag},background:{uniforms:{uvTransform:{value:new rn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dn.background_vert,fragmentShader:dn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rn}},vertexShader:dn.backgroundCube_vert,fragmentShader:dn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dn.cube_vert,fragmentShader:dn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dn.equirect_vert,fragmentShader:dn.equirect_frag},distance:{uniforms:Di([ce.common,ce.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dn.distance_vert,fragmentShader:dn.distance_frag},shadow:{uniforms:Di([ce.lights,ce.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:dn.shadow_vert,fragmentShader:dn.shadow_frag}};Ns.physical={uniforms:Di([Ns.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rn},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new rn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rn},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rn},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rn},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rn},anisotropyVector:{value:new se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rn}}]),vertexShader:dn.meshphysical_vert,fragmentShader:dn.meshphysical_frag};var Kc={r:0,b:0,g:0},Fg=new cn,Ef=new rn;Ef.set(-1,0,0,0,1,0,0,0,1);function Og(i,t,e,n,s,r){let o=new Bt(0),a=s===!0?0:1,c,l,h=null,m=0,u=null;function g(b){let T=b.isScene===!0?b.background:null;if(T&&T.isTexture){let v=b.backgroundBlurriness>0;T=t.get(T,v)}return T}function x(b){let T=!1,v=g(b);v===null?f(o,a):v&&v.isColor&&(f(v,1),T=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?e.buffers.color.setClear(0,0,0,1,r):C==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(b,T){let v=g(T);v&&v.isCubeTexture?(l===void 0&&(l=new Fe(new Pe(1,1,1),new Yn({name:"BackgroundCubeMaterial",uniforms:Ur(Ns.backgroundCube.uniforms),vertexShader:Ns.backgroundCube.vertexShader,fragmentShader:Ns.backgroundCube.fragmentShader,side:Ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(C,R,d){this.matrixWorld.copyPosition(d.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Fg.makeRotationFromEuler(T.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Ef),l.material.toneMapped=xn.getTransfer(v.colorSpace)!==Ln,(h!==v||m!==v.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,m=v.version,u=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Fe(new wi(2,2),new Yn({name:"BackgroundMaterial",uniforms:Ur(Ns.background.uniforms),vertexShader:Ns.background.vertexShader,fragmentShader:Ns.background.fragmentShader,side:gr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=xn.getTransfer(v.colorSpace)!==Ln,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||m!==v.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,m=v.version,u=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function f(b,T){b.getRGB(Kc,du(i)),e.buffers.color.setClear(Kc.r,Kc.g,Kc.b,T,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,T=1){o.set(b),a=T,f(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(b){a=b,f(o,a)},render:x,addToRenderList:M,dispose:p}}function Bg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(F,G,$,O,Z){let st=!1,et=m(F,O,$,G);r!==et&&(r=et,l(r.object)),st=g(F,O,$,Z),st&&x(F,O,$,Z),Z!==null&&t.update(Z,i.ELEMENT_ARRAY_BUFFER),(st||o)&&(o=!1,v(F,G,$,O),Z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer))}function c(){return i.createVertexArray()}function l(F){return i.bindVertexArray(F)}function h(F){return i.deleteVertexArray(F)}function m(F,G,$,O){let Z=O.wireframe===!0,st=n[G.id];st===void 0&&(st={},n[G.id]=st);let et=F.isInstancedMesh===!0?F.id:0,xt=st[et];xt===void 0&&(xt={},st[et]=xt);let Q=xt[$.id];Q===void 0&&(Q={},xt[$.id]=Q);let rt=Q[Z];return rt===void 0&&(rt=u(c()),Q[Z]=rt),rt}function u(F){let G=[],$=[],O=[];for(let Z=0;Z<e;Z++)G[Z]=0,$[Z]=0,O[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:$,attributeDivisors:O,object:F,attributes:{},index:null}}function g(F,G,$,O){let Z=r.attributes,st=G.attributes,et=0,xt=$.getAttributes();for(let Q in xt)if(xt[Q].location>=0){let gt=Z[Q],le=st[Q];if(le===void 0&&(Q==="instanceMatrix"&&F.instanceMatrix&&(le=F.instanceMatrix),Q==="instanceColor"&&F.instanceColor&&(le=F.instanceColor)),gt===void 0||gt.attribute!==le||le&&gt.data!==le.data)return!0;et++}return r.attributesNum!==et||r.index!==O}function x(F,G,$,O){let Z={},st=G.attributes,et=0,xt=$.getAttributes();for(let Q in xt)if(xt[Q].location>=0){let gt=st[Q];gt===void 0&&(Q==="instanceMatrix"&&F.instanceMatrix&&(gt=F.instanceMatrix),Q==="instanceColor"&&F.instanceColor&&(gt=F.instanceColor));let le={};le.attribute=gt,gt&&gt.data&&(le.data=gt.data),Z[Q]=le,et++}r.attributes=Z,r.attributesNum=et,r.index=O}function M(){let F=r.newAttributes;for(let G=0,$=F.length;G<$;G++)F[G]=0}function f(F){p(F,0)}function p(F,G){let $=r.newAttributes,O=r.enabledAttributes,Z=r.attributeDivisors;$[F]=1,O[F]===0&&(i.enableVertexAttribArray(F),O[F]=1),Z[F]!==G&&(i.vertexAttribDivisor(F,G),Z[F]=G)}function b(){let F=r.newAttributes,G=r.enabledAttributes;for(let $=0,O=G.length;$<O;$++)G[$]!==F[$]&&(i.disableVertexAttribArray($),G[$]=0)}function T(F,G,$,O,Z,st,et){et===!0?i.vertexAttribIPointer(F,G,$,Z,st):i.vertexAttribPointer(F,G,$,O,Z,st)}function v(F,G,$,O){M();let Z=O.attributes,st=$.getAttributes(),et=G.defaultAttributeValues;for(let xt in st){let Q=st[xt];if(Q.location>=0){let rt=Z[xt];if(rt===void 0&&(xt==="instanceMatrix"&&F.instanceMatrix&&(rt=F.instanceMatrix),xt==="instanceColor"&&F.instanceColor&&(rt=F.instanceColor)),rt!==void 0){let gt=rt.normalized,le=rt.itemSize,Me=t.get(rt);if(Me===void 0)continue;let tt=Me.buffer,ut=Me.type,re=Me.bytesPerElement,me=ut===i.INT||ut===i.UNSIGNED_INT||rt.gpuType===uc;if(rt.isInterleavedBufferAttribute){let Ht=rt.data,Re=Ht.isInterleavedBuffer===!0?Ht.stride:Ht.itemSize,mn=rt.offset;if(Ht.isInstancedInterleavedBuffer||Ht.isInstancedBufferAttribute){for(let we=0;we<Q.locationSize;we++)p(Q.location+we,Ht.meshPerAttribute);F.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Ht.meshPerAttribute*Ht.count)}else for(let we=0;we<Q.locationSize;we++)f(Q.location+we);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let we=0;we<Q.locationSize;we++)T(Q.location+we,le/Q.locationSize,ut,gt,Re*re,(mn+le/Q.locationSize*we)*re,me)}else{if(rt.isInstancedBufferAttribute){for(let Ht=0;Ht<Q.locationSize;Ht++)p(Q.location+Ht,rt.meshPerAttribute);F.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Ht=0;Ht<Q.locationSize;Ht++)f(Q.location+Ht);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let Ht=0;Ht<Q.locationSize;Ht++)T(Q.location+Ht,le/Q.locationSize,ut,gt,le*re,le/Q.locationSize*Ht*re,me)}}else if(et!==void 0){let gt=et[xt];if(gt!==void 0)switch(gt.length){case 2:i.vertexAttrib2fv(Q.location,gt);break;case 3:i.vertexAttrib3fv(Q.location,gt);break;case 4:i.vertexAttrib4fv(Q.location,gt);break;default:i.vertexAttrib1fv(Q.location,gt)}}}}b()}function C(){N();for(let F in n){let G=n[F];for(let $ in G){let O=G[$];for(let Z in O){let st=O[Z];for(let et in st)h(st[et].object),delete st[et];delete O[Z]}}delete n[F]}}function R(F){if(n[F.id]===void 0)return;let G=n[F.id];for(let $ in G){let O=G[$];for(let Z in O){let st=O[Z];for(let et in st)h(st[et].object),delete st[et];delete O[Z]}}delete n[F.id]}function d(F){for(let G in n){let $=n[G];for(let O in $){let Z=$[O];if(Z[F.id]===void 0)continue;let st=Z[F.id];for(let et in st)h(st[et].object),delete st[et];delete Z[F.id]}}}function _(F){for(let G in n){let $=n[G],O=F.isInstancedMesh===!0?F.id:0,Z=$[O];if(Z!==void 0){for(let st in Z){let et=Z[st];for(let xt in et)h(et[xt].object),delete et[xt];delete Z[st]}delete $[O],Object.keys($).length===0&&delete n[G]}}}function N(){w(),o=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:N,resetDefaultState:w,dispose:C,releaseStatesOfGeometry:R,releaseStatesOfObject:_,releaseStatesOfProgram:d,initAttributes:M,enableAttribute:f,disableUnusedAttributes:b}}function zg(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function o(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function a(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let g=0;g<h;g++)u+=l[g];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function kg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let d=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(d){return!(d!==ns&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(d){let _=d===si&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(d!==Ii&&d!==hs&&!_&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(ze("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&m===!1;e.reversedDepthBuffer===!0&&m===!1&&ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&m===!0&&ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),R=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:m,maxTextures:g,maxVertexTextures:x,maxTextureSize:M,maxCubemapSize:f,maxAttributes:p,maxVertexUniforms:b,maxVaryings:T,maxFragmentUniforms:v,maxSamples:C,samples:R}}function Gg(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Oi,a=new rn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(m,u){let g=m.length!==0||u||n!==0||s;return s=u,n=m.length,g},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,u){e=h(m,u,0)},this.setState=function(m,u,g){let x=m.clippingPlanes,M=m.clipIntersection,f=m.clipShadows,p=i.get(m);if(!s||x===null||x.length===0||r&&!f)r?h(null):l();else{let b=r?0:n,T=b*4,v=p.clippingState||null;c.value=v,v=h(x,u,T,g);for(let C=0;C!==T;++C)v[C]=e[C];p.clippingState=v,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(m,u,g,x){let M=m!==null?m.length:0,f=null;if(M!==0){if(f=c.value,x!==!0||f===null){let p=g+M*4,b=u.matrixWorldInverse;a.getNormalMatrix(b),(f===null||f.length<p)&&(f=new Float32Array(p));for(let T=0,v=g;T!==M;++T,v+=4)o.copy(m[T]).applyMatrix4(b,a),o.normal.toArray(f,v),f[v+3]=o.constant}c.value=f,c.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,f}}var Wa=class extends Qn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new fa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Pe(5,5,5),r=new Yn({name:"CubemapFromEquirect",uniforms:Ur(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ei,blending:Si});r.uniforms.tEquirect.value=e;let o=new Fe(s,r),a=e.minFilter;return e.minFilter===Zs&&(e.minFilter=Bi),new Co(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},nf=256,Vg=3,Hg=20,Tf=256,Af=16,Wg=3,Xg=new D,qg=new Bt,No=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Co(1,10,null),this._boxMesh=new Fe(new Pe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Xg}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let m=c.autoClear,u=c.autoClearColor,g=c.autoClearDepth,x=c.autoClearStencil,M=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,M===null&&(t.background=c.getClearColor(qg));let f=new Co(n,s,h);return f.position.copy(a),f.update(c,t),c.autoClear=m,c.autoClearColor=u,c.autoClearDepth=g,c.autoClearStencil=x,t.background=M,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=of(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(nf,cu(t))}_fromTexture(t,e){t.mapping===Nr||t.mapping===Io?this._setSize(t.image.length===0?nf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=sf(t,!1,!1),n=Math.log2(t)-Vg;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=sf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Nr||t.mapping===Io?(this._cubemapMaterial===null&&(this._cubemapMaterial=of()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=rf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Yg(),this._integrationMaterial=Zg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Af);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Wg)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(Tf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Kg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function sf(i,t,e){return new Wa(i,{minFilter:Zs,generateMipmaps:t,type:si,colorSpace:na,depthBuffer:e})}function Xa(i,t,e){return new Yn({name:i,uniforms:t,vertexShader:dn.cube_vert,fragmentShader:e,side:Ei,blending:Si,depthTest:!1,depthWrite:!1})}function Yg(){return Xa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Tf}u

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
	`)}function Zg(){return Xa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Af}},`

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
	`)}function Kg(){return Xa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Hg}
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
	`)}function rf(){return Xa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function of(){return Xa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Jg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,g=!1){return u==null?null:g?o(u):r(u)}function r(u){if(u&&u.isTexture){let g=u.mapping;if(g===lc||g===cc)if(t.has(u)){let x=t.get(u).texture;return a(x,u.mapping)}else{let x=u.image;if(x&&x.height>0){let M=new Wa(x.height);return M.fromEquirectangularTexture(i,u),t.set(u,M),u.addEventListener("dispose",l),a(M.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let g=u.mapping,x=g===lc||g===cc,M=g===Nr||g===Io;if(x||M){let f=e.get(u),p=f!==void 0?f.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new No(i)),f=x?n.fromEquirectangular(u,f):n.fromCubemap(u,f),f.texture.pmremVersion=u.pmremVersion,e.set(u,f),f.texture;if(f!==void 0)return f.texture;{let b=u.image;return x&&b&&b.height>0||M&&b&&c(b)?(n===null&&(n=new No(i)),f=x?n.fromEquirectangular(u):n.fromCubemap(u),f.texture.pmremVersion=u.pmremVersion,e.set(u,f),u.addEventListener("dispose",h),f.texture):null}}}return u}function a(u,g){return g===lc?u.mapping=Nr:g===cc&&(u.mapping=Io),u}function c(u){let g=0,x=6;for(let M=0;M<x;M++)u[M]!==void 0&&g++;return g===x}function l(u){let g=u.target;g.removeEventListener("dispose",l);let x=t.get(g);x!==void 0&&(t.delete(g),x.dispose())}function h(u){let g=u.target;g.removeEventListener("dispose",h);let x=e.get(g);x!==void 0&&(e.delete(g),x.dispose())}function m(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:m}}function $g(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&jo("WebGLRenderer: "+n+" extension not supported."),s}}}function jg(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(x=>delete s[x]);function a(x){c(x.target)}function c(x){x.index!==null&&t.remove(x.index);for(let f in x.attributes)t.remove(x.attributes[f]);x.removeEventListener("dispose",a),delete s[x.id],o.unregister(x);let M=r.get(x);M&&(t.remove(M),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function l(x,M){return s[M.id]!==void 0||(M.addEventListener("dispose",a),s[M.id]=new WeakRef(M),o.register(M,M.id,M),e.memory.geometries++),M}function h(x){let M=x.attributes;for(let f in M)t.update(M[f],i.ARRAY_BUFFER)}function m(x){let M=x.index,f=x.attributes.position,p=0;if(f===void 0)return;let b=M!==null?M.array.length:f.array.length/3-1,T=f.count>=65535?ha:ca,v=new T(Math.ceil(b/3)*6,1),C=v.array;if(M!==null){let d=M.array;p=M.version;for(let _=0,N=0;_<b;_+=3){let w=d[_+0],F=d[_+1],G=d[_+2];C[N++]=w,C[N++]=F,C[N++]=F,C[N++]=G,C[N++]=G,C[N++]=w}}else{p=f.version;for(let d=0,_=0;d<b;d+=3){let N=d+0,w=d+1,F=d+2;C[_++]=N,C[_++]=w,C[_++]=w,C[_++]=F,C[_++]=F,C[_++]=N}}v.version=p;let R=r.get(x);R&&t.remove(R),r.set(x,v)}function u(x){let M=r.get(x);if(M){let f=x.index;f!==null&&M.version<f.version&&m(x)}else m(x);return r.get(x)}function g(){for(let x in s){let M=s[x].deref();M!==void 0&&c(M)}}return{get:l,update:h,getWireframeAttribute:u,dispose:g}}function Qg(i,t,e){let n;function s(m){n=m}let r,o;function a(m){r=m.type,o=m.bytesPerElement}function c(m,u){i.drawElements(n,u,r,m*o),e.update(u,n,1)}function l(m,u,g){g!==0&&(i.drawElementsInstanced(n,u,r,m*o,g),e.update(u,n,g))}function h(m,u,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,m,0,g);let M=0;for(let f=0;f<g;f++)M+=u[f];e.update(M,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function tx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Xe("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function ex(i,t,e){let n=new WeakMap,s=new jn;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,m=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==m){let N=function(){d.dispose(),n.delete(a),a.removeEventListener("dispose",N)};u!==void 0&&u.texture.dispose();let g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,M=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],T=0;g===!0&&(T=1),x===!0&&(T=2),M===!0&&(T=3);let v=a.attributes.position.count*T,C=1;v>t.maxTextureSize&&(C=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let R=new Float32Array(v*C*4*m),d=new oa(R,v,C,m);d.type=hs,d.needsUpdate=!0;let _=T*4;for(let w=0;w<m;w++){let F=f[w],G=p[w],$=b[w],O=v*C*4*w;for(let Z=0;Z<F.count;Z++){let st=Z*_;g===!0&&(s.fromBufferAttribute(F,Z),R[O+st+0]=s.x,R[O+st+1]=s.y,R[O+st+2]=s.z,R[O+st+3]=0),x===!0&&(s.fromBufferAttribute(G,Z),R[O+st+4]=s.x,R[O+st+5]=s.y,R[O+st+6]=s.z,R[O+st+7]=0),M===!0&&(s.fromBufferAttribute($,Z),R[O+st+8]=s.x,R[O+st+9]=s.y,R[O+st+10]=s.z,R[O+st+11]=$.itemSize===4?s.w:1)}}u={count:m,texture:d,size:new se(v,C)},n.set(a,u),a.addEventListener("dispose",N)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let M=0;M<l.length;M++)g+=l[M];let x=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function nx(i,t,e,n,s){let r=new WeakMap;function o(l){let h=s.render.frame,m=l.geometry,u=t.get(l,m);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let g=l.skeleton;r.get(g)!==h&&(g.update(),r.set(g,h))}return u}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var ix={[Aa]:"LINEAR_TONE_MAPPING",[Ca]:"REINHARD_TONE_MAPPING",[Ra]:"CINEON_TONE_MAPPING",[Lr]:"ACES_FILMIC_TONE_MAPPING",[Ia]:"AGX_TONE_MAPPING",[Da]:"NEUTRAL_TONE_MAPPING",[Pa]:"CUSTOM_TONE_MAPPING"};function sx(i,t,e,n,s,r){let o=new Qn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new On;h.setAttribute("position",new Qe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Qe([0,2,0,0,2,0],2));let m=new Eo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Fe(h,m),g=new Pr(-1,1,1,-1,0,1),x=null,M=null,f=!1,p,b=null,T=[],v=!1;this.setSize=function(C,R){o.setSize(C,R),a!==null&&a.setSize(C,R),c!==null&&c.setSize(C,R);for(let d=0;d<T.length;d++){let _=T[d];_.setSize&&_.setSize(C,R)}},this.setEffects=function(C){T=C,v=T.length>0&&T[0].isRenderPass===!0;let R=o.width,d=o.height;T.length>0&&a===null&&(a=new Qn(R,d,{type:si,depthBuffer:!1,stencilBuffer:!1}),c=new Qn(R,d,{type:si,depthBuffer:!1,stencilBuffer:!1}));let _=s===!0&&T.some(N=>N.needsDepthTexture===!0);_!==(o.depthTexture!==null)&&(_===!0&&l===null&&(l=new ys(R,d),r===!0&&(l.format=Ss,l.type=Ks)),o.dispose(),o.depthTexture=_?l:null,o.resolveDepthBuffer=_,o.storeMultisampledDepthBuffer=_);for(let N=0;N<T.length;N++){let w=T[N];w.setSize&&w.setSize(R,d),_&&w.needsDepthTexture===!0&&w.setDepthTexture&&w.setDepthTexture(l)}},this.begin=function(C,R){if(f||C.toneMapping===Ds&&T.length===0)return!1;if(b=R,R!==null){let d=R.width,_=R.height;(o.width!==d||o.height!==_)&&this.setSize(d,_)}return v===!1&&C.setRenderTarget(o),p=C.toneMapping,C.toneMapping=Ds,!0},this.hasRenderPass=function(){return v},this.end=function(C,R){C.toneMapping=p,f=!0;let d=o,_=a;for(let N=0;N<T.length;N++){let w=T[N];w.enabled!==!1&&(w.render(C,_,d,R),w.needsSwap!==!1&&(d=_,_=_===a?c:a))}if(x!==C.outputColorSpace||M!==C.toneMapping){x=C.outputColorSpace,M=C.toneMapping,m.defines={},xn.getTransfer(x)===Ln&&(m.defines.SRGB_TRANSFER="");let N=ix[M];N&&(m.defines[N]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=d.texture,C.setRenderTarget(b),C.render(u,g),b=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),m.dispose()}}var Cf=new zi,Rf=new ys(1,1),Pf=new pa(1),If=new oa,Df=new Vl,Lf=new fa,af=[],lf=[],cf=new Float32Array(16),hf=new Float32Array(9),uf=new Float32Array(4);function Uo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=af[s];if(r===void 0&&(r=new Float32Array(s),af[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function pi(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function mi(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function jc(i,t){let e=lf[t];e===void 0&&(e=new Int32Array(t),lf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function rx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function ox(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pi(e,t))return;i.uniform2fv(this.addr,t),mi(e,t)}}function ax(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(pi(e,t))return;i.uniform3fv(this.addr,t),mi(e,t)}}function lx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pi(e,t))return;i.uniform4fv(this.addr,t),mi(e,t)}}function cx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pi(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),mi(e,t)}else{if(pi(e,n))return;uf.set(n),i.uniformMatrix2fv(this.addr,!1,uf),mi(e,n)}}function hx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pi(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),mi(e,t)}else{if(pi(e,n))return;hf.set(n),i.uniformMatrix3fv(this.addr,!1,hf),mi(e,n)}}function ux(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pi(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),mi(e,t)}else{if(pi(e,n))return;cf.set(n),i.uniformMatrix4fv(this.addr,!1,cf),mi(e,n)}}function dx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function fx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pi(e,t))return;i.uniform2iv(this.addr,t),mi(e,t)}}function px(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pi(e,t))return;i.uniform3iv(this.addr,t),mi(e,t)}}function mx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pi(e,t))return;i.uniform4iv(this.addr,t),mi(e,t)}}function gx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function xx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pi(e,t))return;i.uniform2uiv(this.addr,t),mi(e,t)}}function _x(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pi(e,t))return;i.uniform3uiv(this.addr,t),mi(e,t)}}function vx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pi(e,t))return;i.uniform4uiv(this.addr,t),mi(e,t)}}function Qc(i){return i.version===0&&(i.compareFunction=ru,i.needsUpdate=!0),i}function yx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Qc(Rf):r=Cf,e.setTexture2D(t||r,s)}function Mx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Df,s)}function Sx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Qc(Pf):r=Lf,e.setTextureCube(t||r,s)}function bx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||If,s)}function wx(i){switch(i){case 5126:return rx;case 35664:return ox;case 35665:return ax;case 35666:return lx;case 35674:return cx;case 35675:return hx;case 35676:return ux;case 5124:case 35670:return dx;case 35667:case 35671:return fx;case 35668:case 35672:return px;case 35669:case 35673:return mx;case 5125:return gx;case 36294:return xx;case 36295:return _x;case 36296:return vx;case 35678:case 36198:case 36298:case 36306:case 35682:return yx;case 35679:case 36299:case 36307:return Mx;case 35680:case 36300:case 36308:case 36293:return Sx;case 36289:case 36303:case 36311:case 36292:return bx}}function Ex(i,t){i.uniform1fv(this.addr,t)}function Tx(i,t){let e=Uo(t,this.size,2);i.uniform2fv(this.addr,e)}function Ax(i,t){let e=Uo(t,this.size,3);i.uniform3fv(this.addr,e)}function Cx(i,t){let e=Uo(t,this.size,4);i.uniform4fv(this.addr,e)}function Rx(i,t){let e=Uo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Px(i,t){let e=Uo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Ix(i,t){let e=Uo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Dx(i,t){i.uniform1iv(this.addr,t)}function Lx(i,t){i.uniform2iv(this.addr,t)}function Nx(i,t){i.uniform3iv(this.addr,t)}function Ux(i,t){i.uniform4iv(this.addr,t)}function Fx(i,t){i.uniform1uiv(this.addr,t)}function Ox(i,t){i.uniform2uiv(this.addr,t)}function Bx(i,t){i.uniform3uiv(this.addr,t)}function zx(i,t){i.uniform4uiv(this.addr,t)}function kx(i,t,e){let n=this.cache,s=t.length,r=jc(e,s);pi(n,r)||(i.uniform1iv(this.addr,r),mi(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Qc(Rf):o=Cf;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Gx(i,t,e){let n=this.cache,s=t.length,r=jc(e,s);pi(n,r)||(i.uniform1iv(this.addr,r),mi(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Df,r[o])}function Vx(i,t,e){let n=this.cache,s=t.length,r=jc(e,s);pi(n,r)||(i.uniform1iv(this.addr,r),mi(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Qc(Pf):o=Lf;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Hx(i,t,e){let n=this.cache,s=t.length,r=jc(e,s);pi(n,r)||(i.uniform1iv(this.addr,r),mi(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||If,r[o])}function Wx(i){switch(i){case 5126:return Ex;case 35664:return Tx;case 35665:return Ax;case 35666:return Cx;case 35674:return Rx;case 35675:return Px;case 35676:return Ix;case 5124:case 35670:return Dx;case 35667:case 35671:return Lx;case 35668:case 35672:return Nx;case 35669:case 35673:return Ux;case 5125:return Fx;case 36294:return Ox;case 36295:return Bx;case 36296:return zx;case 35678:case 36198:case 36298:case 36306:case 35682:return kx;case 35679:case 36299:case 36307:return Gx;case 35680:case 36300:case 36308:case 36293:return Vx;case 36289:case 36303:case 36311:case 36292:return Hx}}var bu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=wx(e.type)}},wu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Wx(e.type)}},Eu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Mu=/(\w+)(\])?(\[|\.)?/g;function df(i,t){i.seq.push(t),i.map[t.id]=t}function Xx(i,t,e){let n=i.name,s=n.length;for(Mu.lastIndex=0;;){let r=Mu.exec(n),o=Mu.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){df(e,l===void 0?new bu(a,i,t):new wu(a,i,t));break}else{let m=e.map[a];m===void 0&&(m=new Eu(a),df(e,m)),e=m}}}var Lo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);Xx(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function ff(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var qx=37297,Yx=0;function Zx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var pf=new rn;function Kx(i){xn._getMatrix(pf,xn.workingColorSpace,i);let t=`mat3( ${pf.elements.map(e=>e.toFixed(4))} )`;switch(xn.getTransfer(i)){case ia:return[t,"LinearTransferOETF"];case Ln:return[t,"sRGBTransferOETF"];default:return ze("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function mf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Zx(i.getShaderSource(t),a)}else return r}function Jx(i,t){let e=Kx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var $x={[Aa]:"Linear",[Ca]:"Reinhard",[Ra]:"Cineon",[Lr]:"ACESFilmic",[Ia]:"AgX",[Da]:"Neutral",[Pa]:"Custom"};function jx(i,t){let e=$x[t];return e===void 0?(ze("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Jc=new D;function Qx(){xn.getLuminanceCoefficients(Jc);let i=Jc.x.toFixed(4),t=Jc.y.toFixed(4),e=Jc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function t_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ha).join(`
`)}function e_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function n_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ha(i){return i!==""}function gf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function xf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var i_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Tu(i){return i.replace(i_,s_)}function s_(i,t){let e=dn[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Tu(e)}var r_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _f(i){return i.replace(r_,o_)}function o_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function vf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var a_={[Ir]:"SHADOWMAP_TYPE_PCF",[Ro]:"SHADOWMAP_TYPE_VSM"};function l_(i){return a_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var c_={[Io]:"ENVMAP_MODE_REFRACTION"};function h_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":c_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var u_={[Kh]:"ENVMAP_BLENDING_MULTIPLY",[Od]:"ENVMAP_BLENDING_MIX",[Bd]:"ENVMAP_BLENDING_ADD"};function d_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":u_[i.combine]||"ENVMAP_BLENDING_NONE"}function f_(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=l_(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=h_(e),m=d_(e),u=t_(e),g=e_(r),x=s.createProgram(),M,f,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ha).join(`
`),M.length>0&&(M+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ha).join(`
`),f.length>0&&(f+=`
`)):(M=[vf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ha).join(`
`),f=[vf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+m:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ds?"#define TONE_MAPPING":"",e.toneMapping!==Ds?dn.tonemapping_pars_fragment:"",e.toneMapping!==Ds?jx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",dn.colorspace_pars_fragment,Jx("linearToOutputTexel",e.outputColorSpace),Qx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ha).join(`
`)),o=Tu(o),o=gf(o,e),o=xf(o,e),a=Tu(a),a=gf(a,e),a=xf(a,e),o=_f(o),a=_f(a),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,M=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,f=["#define varying in",e.glslVersion===au?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===au?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let b=p+M+o,T=p+f+a,v=ff(s,s.VERTEX_SHADER,b),C=ff(s,s.FRAGMENT_SHADER,T);s.attachShader(x,v),s.attachShader(x,C),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function R(w){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(x)||"",G=s.getShaderInfoLog(v)||"",$=s.getShaderInfoLog(C)||"",O=F.trim(),Z=G.trim(),st=$.trim(),et=!0,xt=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(et=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,v,C);else{let Q=mf(s,v,"vertex"),rt=mf(s,C,"fragment");Xe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+O+`
`+Q+`
`+rt)}else O!==""?ze("WebGLProgram: Program Info Log:",O):(Z===""||st==="")&&(xt=!1);xt&&(w.diagnostics={runnable:et,programLog:O,vertexShader:{log:Z,prefix:M},fragmentShader:{log:st,prefix:f}})}s.deleteShader(v),s.deleteShader(C),d=new Lo(s,x),_=n_(s,x)}let d;this.getUniforms=function(){return d===void 0&&R(this),d};let _;this.getAttributes=function(){return _===void 0&&R(this),_};let N=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(x,qx)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Yx++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=v,this.fragmentShader=C,this}var p_=0,Au=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Cu(t),e.set(t,n)),n}},Cu=class{constructor(t){this.id=p_++,this.code=t,this.usedTimes=0}};function m_(i){return i===_r||i===Ba||i===za}function g_(i,t,e,n,s,r){let o=new aa,a=new Au,c=new Set,l=[],h=new Map,m=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(d){return c.add(d),d===0?"uv":`uv${d}`}function x(d,_,N,w,F,G){let $=w.fog,O=F.geometry,Z=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?w.environment:null,st=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,et=t.get(d.envMap||Z,st),xt=u[d.type],Q=n.precision;d.precision!==null&&(Q=n.getMaxPrecision(d.precision),Q!==d.precision&&ze("WebGLProgram.getParameters:",d.precision,"not supported, using",Q,"instead."));let rt=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,gt=rt!==void 0?rt.length:0,le=0;O.morphAttributes.position!==void 0&&(le=1),O.morphAttributes.normal!==void 0&&(le=2),O.morphAttributes.color!==void 0&&(le=3);let Me,tt,ut,re;if(xt){let Xt=Ns[xt];Me=Xt.vertexShader,tt=Xt.fragmentShader}else{Me=d.vertexShader,tt=d.fragmentShader;let Xt=a.getVertexShaderStage(d),Mn=a.getFragmentShaderStage(d);a.update(d,Xt,Mn),ut=Xt.id,re=Mn.id}let me=i.getRenderTarget(),Ht=i.state.buffers.depth.getReversed(),Re=F.isInstancedMesh===!0,mn=F.isBatchedMesh===!0,we=!!d.map,Ye=!!d.matcap,Rt=!!et,en=Rt&&et.isPMREMTexture===!0,Hn=!!d.aoMap,un=!!d.lightMap,Dn=!!d.bumpMap&&d.wireframe===!1,an=!!d.normalMap,Wn=!!d.displacementMap,Nn=!!d.emissiveMap,Rn=!!d.metalnessMap,he=!!d.roughnessMap,ln=d.anisotropy>0,P=d.clearcoat>0,Tt=d.diffuseRoughness>0,nn=d.dispersion>0,$t=d.retroreflectivity>0,it=d.iridescence>0,Ee=d.sheen>0,ye=d.transmission>0,xe=ln&&!!d.anisotropyMap,A=P&&!!d.clearcoatMap,S=P&&!!d.clearcoatNormalMap,q=P&&!!d.clearcoatRoughnessMap,bt=Tt&&!!d.diffuseRoughnessMap,pt=it&&!!d.iridescenceMap,Dt=it&&!!d.iridescenceThicknessMap,wt=Ee&&!!d.sheenColorMap,ot=Ee&&!!d.sheenRoughnessMap,ht=!!d.specularMap,St=!!d.specularColorMap,B=!!d.specularIntensityMap,lt=ye&&!!d.transmissionMap,j=ye&&!!d.thicknessMap,Wt=!!d.gradientMap,Lt=!!d.alphaMap,Gt=d.alphaTest>0,Se=!!d.alphaHash,Ce=!!d.extensions,_t=Ds;d.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(_t=i.toneMapping);let Ae=en?et.isCompressedCubeTexture?et.image[0].mipmaps:et.mipmaps:null,ke={shaderID:xt,shaderType:d.type,shaderName:d.name,vertexShader:Me,fragmentShader:tt,defines:d.defines,customVertexShaderID:ut,customFragmentShaderID:re,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:Q,batching:mn,batchingColor:mn&&F._colorsTexture!==null,instancing:Re,instancingColor:Re&&F.instanceColor!==null,instancingMorph:Re&&F.morphTexture!==null,outputColorSpace:me===null?i.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:xn.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:we,matcap:Ye,envMap:Rt,envMapMode:Rt&&et.mapping,envMapPMREM:en,envMapMaxLod:en?Ae.length-1:null,envMapSize:en?Ae[0].width:null,aoMap:Hn,lightMap:un,bumpMap:Dn,normalMap:an,displacementMap:Wn,emissiveMap:Nn,normalMapObjectSpace:an&&d.normalMapType===Gd,normalMapTangentSpace:an&&d.normalMapType===ka,packedNormalMap:an&&d.normalMapType===ka&&m_(d.normalMap.format),metalnessMap:Rn,roughnessMap:he,anisotropy:ln,anisotropyMap:xe,clearcoat:P,clearcoatMap:A,clearcoatNormalMap:S,clearcoatRoughnessMap:q,diffuseRoughness:Tt,diffuseRoughnessMap:bt,dispersion:nn,retroreflection:$t,iridescence:it,iridescenceMap:pt,iridescenceThicknessMap:Dt,sheen:Ee,sheenColorMap:wt,sheenRoughnessMap:ot,specularMap:ht,specularColorMap:St,specularIntensityMap:B,transmission:ye,transmissionMap:lt,thicknessMap:j,gradientMap:Wt,opaque:d.transparent===!1&&d.blending===Po&&d.alphaToCoverage===!1,alphaMap:Lt,alphaTest:Gt,alphaHash:Se,combine:d.combine,mapUv:we&&g(d.map.channel),aoMapUv:Hn&&g(d.aoMap.channel),lightMapUv:un&&g(d.lightMap.channel),bumpMapUv:Dn&&g(d.bumpMap.channel),normalMapUv:an&&g(d.normalMap.channel),displacementMapUv:Wn&&g(d.displacementMap.channel),emissiveMapUv:Nn&&g(d.emissiveMap.channel),metalnessMapUv:Rn&&g(d.metalnessMap.channel),roughnessMapUv:he&&g(d.roughnessMap.channel),anisotropyMapUv:xe&&g(d.anisotropyMap.channel),clearcoatMapUv:A&&g(d.clearcoatMap.channel),clearcoatNormalMapUv:S&&g(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&g(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:bt&&g(d.diffuseRoughnessMap.channel),iridescenceMapUv:pt&&g(d.iridescenceMap.channel),iridescenceThicknessMapUv:Dt&&g(d.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&g(d.sheenColorMap.channel),sheenRoughnessMapUv:ot&&g(d.sheenRoughnessMap.channel),specularMapUv:ht&&g(d.specularMap.channel),specularColorMapUv:St&&g(d.specularColorMap.channel),specularIntensityMapUv:B&&g(d.specularIntensityMap.channel),transmissionMapUv:lt&&g(d.transmissionMap.channel),thicknessMapUv:j&&g(d.thicknessMap.channel),alphaMapUv:Lt&&g(d.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(an||ln),vertexNormals:!!O.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!O.attributes.uv&&(we||Lt),fog:!!$,useFog:d.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||O.attributes.normal===void 0&&an===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:Ht,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:le,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numLightProbeGrids:G.filter(Xt=>Xt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:_t,decodeVideoTexture:we&&d.map.isVideoTexture===!0&&xn.getTransfer(d.map.colorSpace)===Ln,decodeVideoTextureEmissive:Nn&&d.emissiveMap.isVideoTexture===!0&&xn.getTransfer(d.emissiveMap.colorSpace)===Ln,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===Mi,flipSided:d.side===Ei,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:Ce&&d.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ce&&d.extensions.multiDraw===!0||mn)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return ke.vertexUv1s=c.has(1),ke.vertexUv2s=c.has(2),ke.vertexUv3s=c.has(3),c.clear(),ke}function M(d){let _=[];if(d.shaderID?_.push(d.shaderID):(_.push(d.customVertexShaderID),_.push(d.customFragmentShaderID)),d.defines!==void 0)for(let N in d.defines)_.push(N),_.push(d.defines[N]);return d.isRawShaderMaterial===!1&&(f(_,d),p(_,d),_.push(i.outputColorSpace)),_.push(d.customProgramCacheKey),_.join()}function f(d,_){d.push(_.precision),d.push(_.outputColorSpace),d.push(_.envMapMode),d.push(_.envMapPMREM),d.push(_.envMapMaxLod),d.push(_.envMapSize),d.push(_.mapUv),d.push(_.alphaMapUv),d.push(_.lightMapUv),d.push(_.aoMapUv),d.push(_.bumpMapUv),d.push(_.normalMapUv),d.push(_.displacementMapUv),d.push(_.emissiveMapUv),d.push(_.metalnessMapUv),d.push(_.roughnessMapUv),d.push(_.anisotropyMapUv),d.push(_.clearcoatMapUv),d.push(_.clearcoatNormalMapUv),d.push(_.clearcoatRoughnessMapUv),d.push(_.diffuseRoughnessMapUv),d.push(_.iridescenceMapUv),d.push(_.iridescenceThicknessMapUv),d.push(_.sheenColorMapUv),d.push(_.sheenRoughnessMapUv),d.push(_.specularMapUv),d.push(_.specularColorMapUv),d.push(_.specularIntensityMapUv),d.push(_.transmissionMapUv),d.push(_.thicknessMapUv),d.push(_.combine),d.push(_.fogExp2),d.push(_.sizeAttenuation),d.push(_.morphTargetsCount),d.push(_.numSunLights),d.push(_.numDirLights),d.push(_.numPointLights),d.push(_.numSpotLights),d.push(_.numSpotLightMaps),d.push(_.numHemiLights),d.push(_.numRectAreaLights),d.push(_.numSunLightShadows),d.push(_.numDirLightShadows),d.push(_.numPointLightShadows),d.push(_.numSpotLightShadows),d.push(_.numSpotLightShadowsWithMaps),d.push(_.numLightProbes),d.push(_.numLightProbeGrids),d.push(_.shadowMapType),d.push(_.toneMapping),d.push(_.numClippingPlanes),d.push(_.numClipIntersection),d.push(_.depthPacking)}function p(d,_){o.disableAll(),_.instancing&&o.enable(0),_.instancingColor&&o.enable(1),_.instancingMorph&&o.enable(2),_.matcap&&o.enable(3),_.envMap&&o.enable(4),_.normalMapObjectSpace&&o.enable(5),_.normalMapTangentSpace&&o.enable(6),_.clearcoat&&o.enable(7),_.iridescence&&o.enable(8),_.alphaTest&&o.enable(9),_.vertexColors&&o.enable(10),_.vertexAlphas&&o.enable(11),_.vertexUv1s&&o.enable(12),_.vertexUv2s&&o.enable(13),_.vertexUv3s&&o.enable(14),_.vertexTangents&&o.enable(15),_.anisotropy&&o.enable(16),_.alphaHash&&o.enable(17),_.batching&&o.enable(18),_.dispersion&&o.enable(19),_.retroreflection&&o.enable(24),_.diffuseRoughness&&o.enable(25),_.batchingColor&&o.enable(20),_.gradientMap&&o.enable(21),_.packedNormalMap&&o.enable(22),_.vertexNormals&&o.enable(23),d.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),_.numLightProbeGrids>0&&o.enable(22),_.hasPositionAttribute&&o.enable(23),d.push(o.mask)}function b(d){let _=u[d.type],N;if(_){let w=Ns[_];N=Gi.clone(w.uniforms)}else N=d.uniforms;return N}function T(d,_){let N=h.get(_);return N!==void 0?++N.usedTimes:(N=new f_(i,_,d,s),l.push(N),h.set(_,N)),N}function v(d){if(--d.usedTimes===0){let _=l.indexOf(d);l[_]=l[l.length-1],l.pop(),h.delete(d.cacheKey),d.destroy()}}function C(d){a.remove(d)}function R(){a.dispose()}return{getParameters:x,getProgramCacheKey:M,getUniforms:b,acquireProgram:T,releaseProgram:v,releaseShaderCache:C,programs:l,dispose:R}}function x_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function __(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function yf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Mf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let g=0;return u.isInstancedMesh&&(g+=2),u.isSkinnedMesh&&(g+=1),g}function a(u,g,x,M,f,p){let b=i[t];return b===void 0?(b={id:u.id,object:u,geometry:g,material:x,materialVariant:o(u),groupOrder:M,renderOrder:u.renderOrder,z:f,group:p},i[t]=b):(b.id=u.id,b.object=u,b.geometry=g,b.material=x,b.materialVariant=o(u),b.groupOrder=M,b.renderOrder=u.renderOrder,b.z=f,b.group=p),t++,b}function c(u,g,x,M,f,p,b){b.reversedDepth===!0&&(f=-f);let T=a(u,g,x,M,f,p);x.transmission>0?n.push(T):x.transparent===!0?s.push(T):e.push(T)}function l(u,g,x,M,f,p){let b=a(u,g,x,M,f,p);x.transmission>0?n.unshift(b):x.transparent===!0?s.unshift(b):e.unshift(b)}function h(u,g){e.length>1&&e.sort(u||__),n.length>1&&n.sort(g||yf),s.length>1&&s.sort(g||yf)}function m(){for(let u=t,g=i.length;u<g;u++){let x=i[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:m,sort:h}}function v_(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Mf,i.set(n,[o])):s>=r.length?(o=new Mf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function y_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new D,color:new Bt};break;case"SpotLight":e={position:new D,direction:new D,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function M_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var S_=0;function b_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function w_(i){let t=new y_,e=M_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);let s=new D,r=new cn,o=new cn;function a(l){let h=0,m=0,u=0;for(let G=0;G<9;G++)n.probe[G].set(0,0,0);let g=0,x=0,M=0,f=0,p=0,b=0,T=0,v=0,C=0,R=0,d=0,_=0,N=0,w=0;l.sort(b_);for(let G=0,$=l.length;G<$;G++){let O=l[G],Z=O.color,st=O.intensity,et=O.distance,xt=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===_r?xt=O.shadow.map.texture:xt=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)h+=Z.r*st,m+=Z.g*st,u+=Z.b*st;else if(O.isLightProbe){for(let Q=0;Q<9;Q++)n.probe[Q].addScaledVector(O.sh.coefficients[Q],st);w++}else if(O.isSunLight){let Q=t.get(O);if(Q.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let rt=O.shadow,gt=e.get(O);gt.shadowIntensity=rt.intensity,gt.shadowBias=rt.bias,gt.shadowNormalBias=rt.normalBias,gt.shadowRadius=rt.radius,gt.shadowMapSize.copy(rt.mapSize).multiply(rt.getFrameExtents()),n.sunShadow[x]=gt,n.sunShadowMap[x]=xt;let le=rt.getViewportCount();for(let Me=0;Me<le;Me++)n.sunShadowMatrix[M+Me]=rt.getMatrix(Me),n.sunShadowCascade[M+Me]=rt._cascadeData[Me];M+=le,x++}n.sun[g]=Q,g++}else if(O.isDirectionalLight){let Q=t.get(O);if(Q.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let rt=O.shadow,gt=e.get(O);gt.shadowIntensity=rt.intensity,gt.shadowBias=rt.bias,gt.shadowNormalBias=rt.normalBias,gt.shadowRadius=rt.radius,gt.shadowMapSize=rt.mapSize,n.directionalShadow[f]=gt,n.directionalShadowMap[f]=xt,n.directionalShadowMatrix[f]=O.shadow.matrix,C++}n.directional[f]=Q,f++}else if(O.isSpotLight){let Q=t.get(O);Q.position.setFromMatrixPosition(O.matrixWorld),Q.color.copy(Z).multiplyScalar(st),Q.distance=et,Q.coneCos=Math.cos(O.angle),Q.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),Q.decay=O.decay,n.spot[b]=Q;let rt=O.shadow;if(O.map&&(n.spotLightMap[_]=O.map,_++,rt.updateMatrices(O),O.castShadow&&N++),n.spotLightMatrix[b]=rt.matrix,O.castShadow){let gt=e.get(O);gt.shadowIntensity=rt.intensity,gt.shadowBias=rt.bias,gt.shadowNormalBias=rt.normalBias,gt.shadowRadius=rt.radius,gt.shadowMapSize=rt.mapSize,n.spotShadow[b]=gt,n.spotShadowMap[b]=xt,d++}b++}else if(O.isRectAreaLight){let Q=t.get(O);Q.color.copy(Z).multiplyScalar(st),Q.halfWidth.set(O.width*.5,0,0),Q.halfHeight.set(0,O.height*.5,0),n.rectArea[T]=Q,T++}else if(O.isPointLight){let Q=t.get(O);if(Q.color.copy(O.color).multiplyScalar(O.intensity),Q.distance=O.distance,Q.decay=O.decay,O.castShadow){let rt=O.shadow,gt=e.get(O);gt.shadowIntensity=rt.intensity,gt.shadowBias=rt.bias,gt.shadowNormalBias=rt.normalBias,gt.shadowRadius=rt.radius,gt.shadowMapSize=rt.mapSize,gt.shadowCameraNear=rt.camera.near,gt.shadowCameraFar=rt.camera.far,n.pointShadow[p]=gt,n.pointShadowMap[p]=xt,n.pointShadowMatrix[p]=O.shadow.matrix,R++}n.point[p]=Q,p++}else if(O.isHemisphereLight){let Q=t.get(O);Q.skyColor.copy(O.color).multiplyScalar(st),Q.groundColor.copy(O.groundColor).multiplyScalar(st),n.hemi[v]=Q,v++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ce.LTC_FLOAT_1,n.rectAreaLTC2=ce.LTC_FLOAT_2):(n.rectAreaLTC1=ce.LTC_HALF_1,n.rectAreaLTC2=ce.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=m,n.ambient[2]=u;let F=n.hash;(F.sunLength!==g||F.directionalLength!==f||F.pointLength!==p||F.spotLength!==b||F.rectAreaLength!==T||F.hemiLength!==v||F.numSunShadows!==x||F.numDirectionalShadows!==C||F.numPointShadows!==R||F.numSpotShadows!==d||F.numSpotMaps!==_||F.numLightProbes!==w)&&(n.sun.length=g,n.directional.length=f,n.spot.length=b,n.rectArea.length=T,n.point.length=p,n.hemi.length=v,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=R,n.pointShadowMap.length=R,n.pointShadowMatrix.length=R,n.spotShadow.length=d,n.spotShadowMap.length=d,n.spotLightMatrix.length=d+_-N,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=N,n.numLightProbes=w,F.sunLength=g,F.directionalLength=f,F.pointLength=p,F.spotLength=b,F.rectAreaLength=T,F.hemiLength=v,F.numSunShadows=x,F.numDirectionalShadows=C,F.numPointShadows=R,F.numSpotShadows=d,F.numSpotMaps=_,F.numLightProbes=w,n.version=S_++)}function c(l,h){let m=0,u=0,g=0,x=0,M=0,f=0,p=h.matrixWorldInverse;for(let b=0,T=l.length;b<T;b++){let v=l[b];if(v.isSunLight){let C=n.sun[m];C.direction.setFromMatrixPosition(v.matrixWorld),C.direction.transformDirection(p),m++}else if(v.isDirectionalLight){let C=n.directional[u];C.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(p),u++}else if(v.isSpotLight){let C=n.spot[x];C.position.setFromMatrixPosition(v.matrixWorld),C.position.applyMatrix4(p),C.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(p),x++}else if(v.isRectAreaLight){let C=n.rectArea[M];C.position.setFromMatrixPosition(v.matrixWorld),C.position.applyMatrix4(p),o.identity(),r.copy(v.matrixWorld),r.premultiply(p),o.extractRotation(r),C.halfWidth.set(v.width*.5,0,0),C.halfHeight.set(0,v.height*.5,0),C.halfWidth.applyMatrix4(o),C.halfHeight.applyMatrix4(o),M++}else if(v.isPointLight){let C=n.point[g];C.position.setFromMatrixPosition(v.matrixWorld),C.position.applyMatrix4(p),g++}else if(v.isHemisphereLight){let C=n.hemi[f];C.direction.setFromMatrixPosition(v.matrixWorld),C.direction.transformDirection(p),f++}}}return{setup:a,setupView:c,state:n}}function Sf(i){let t=new w_(i),e=[],n=[],s=[];function r(m){h.camera=m,e.length=0,n.length=0,s.length=0}function o(m){m.isLightProbeGrid?s.push(m):e.push(m)}function a(m){n.push(m)}function c(){t.setup(e),s.sort((m,u)=>m.priority-u.priority||m.id-u.id)}function l(m){t.setupView(e,m)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function E_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Sf(i),t.set(s,[a])):r>=o.length?(a=new Sf(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var T_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,A_=`uniform sampler2D shadow_pass;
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
}`,C_=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],R_=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],bf=new cn,Va=new D,Su=new D;function P_(i,t,e){let n=new lr,s=new se,r=new se,o=new jn,a=new Yl,c=new Zl,l={},h=e.maxTextureSize,m={[gr]:Ei,[Ei]:gr,[Mi]:Mi},u=new Yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:T_,fragmentShader:A_}),g=u.clone();g.defines.HORIZONTAL_PASS=1;let x=new On;x.setAttribute("position",new Xi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Fe(x,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ir;let p=this.type;this.render=function(R,d,_){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||R.length===0)return;this.type===Sd&&(ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ir);let N=i.getRenderTarget(),w=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),G=i.state;G.setBlending(Si),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let $=p!==this.type;$&&d.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(Z=>Z.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,Z=R.length;O<Z;O++){let st=R[O],et=st.shadow;if(et===void 0){ze("WebGLShadowMap:",st,"has no shadow.");continue}if(et.autoUpdate===!1&&et.needsUpdate===!1)continue;s.copy(et.mapSize);let xt=et.getFrameExtents();s.multiply(xt),r.copy(et.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/xt.x),s.x=r.x*xt.x,et.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/xt.y),s.y=r.y*xt.y,et.mapSize.y=r.y));let Q=i.state.buffers.depth.getReversed();if(et.camera._reversedDepth=Q,et.map===null||$===!0){if(et.map!==null&&(et.map.depthTexture!==null&&(et.map.depthTexture.dispose(),et.map.depthTexture=null),et.map.dispose()),this.type===Ro){if(st.isPointLight){ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}et.map=new Qn(s.x,s.y,{format:_r,type:si,minFilter:Bi,magFilter:Bi,generateMipmaps:!1}),et.map.texture.name=st.name+".shadowMap",et.map.depthTexture=new ys(s.x,s.y,hs),et.map.depthTexture.name=st.name+".shadowMapDepth",et.map.depthTexture.format=Ws,et.map.depthTexture.compareFunction=null,et.map.depthTexture.minFilter=ai,et.map.depthTexture.magFilter=ai}else st.isPointLight?(et.map=new Wa(s.x),et.map.depthTexture=new pa(s.x,Ms)):(et.map=new Qn(s.x,s.y),et.map.depthTexture=new ys(s.x,s.y,Ms)),et.map.depthTexture.name=st.name+".shadowMap",et.map.depthTexture.format=Ws,this.type===Ir?(et.map.depthTexture.compareFunction=Q?su:iu,et.map.depthTexture.minFilter=Bi,et.map.depthTexture.magFilter=Bi):(et.map.depthTexture.compareFunction=null,et.map.depthTexture.minFilter=ai,et.map.depthTexture.magFilter=ai);et.camera.updateProjectionMatrix()}et.map.isWebGLCubeRenderTarget!==!0&&(et.map.width!==s.x||et.map.height!==s.y)&&et.map.setSize(s.x,s.y);let rt=et.map.isWebGLCubeRenderTarget?6:et.getViewportCount();st.isPointLight!==!0&&et.updateMatrices(st,_);let gt=(et.camera.layers.mask&4294967294)!==0?et.camera.layers:_.layers;for(let le=0;le<rt;le++){let Me=et.getCamera(le);if(st.isPointLight){let tt=et.camera,ut=et.matrix,re=st.distance||tt.far;re!==tt.far&&(tt.far=re,tt.updateProjectionMatrix()),Va.setFromMatrixPosition(st.matrixWorld),tt.position.copy(Va),Su.copy(tt.position),Su.add(C_[le]),tt.up.copy(R_[le]),tt.lookAt(Su),tt.updateMatrixWorld(),ut.makeTranslation(-Va.x,-Va.y,-Va.z),bf.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),et._frustum.setFromProjectionMatrix(bf,tt.coordinateSystem,tt.reversedDepth)}if(et.map.isWebGLCubeRenderTarget)i.setRenderTarget(et.map,le),i.clear();else{le===0&&(i.setRenderTarget(et.map),i.clear());let tt=et.getViewport(le);o.set(r.x*tt.x,r.y*tt.y,r.x*tt.z,r.y*tt.w),G.viewport(o)}n=et.getFrustum(le),v(d,_,Me,st,gt,this.type)}et.isPointLightShadow!==!0&&this.type===Ro&&b(et,_),et.needsUpdate=!1}p=this.type,f.needsUpdate=!1,i.setRenderTarget(N,w,F)};function b(R,d){let _=t.update(M);u.defines.VSM_SAMPLES!==R.blurSamples&&(u.defines.VSM_SAMPLES=R.blurSamples,g.defines.VSM_SAMPLES=R.blurSamples,u.needsUpdate=!0,g.needsUpdate=!0),R.mapPass===null?R.mapPass=new Qn(s.x,s.y,{format:_r,type:si}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),u.uniforms.shadow_pass.value=R.map.depthTexture,u.uniforms.resolution.value.set(R.map.width,R.map.height),u.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(d,null,_,u,M,null),g.uniforms.shadow_pass.value=R.mapPass.texture,g.uniforms.resolution.value.set(R.map.width,R.map.height),g.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(d,null,_,g,M,null)}function T(R,d,_,N){let w=null,F=_.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(F!==void 0)w=F;else if(w=_.isPointLight===!0?c:a,i.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let G=w.uuid,$=d.uuid,O=l[G];O===void 0&&(O={},l[G]=O);let Z=O[$];Z===void 0&&(Z=w.clone(),O[$]=Z,d.addEventListener("dispose",C)),w=Z}if(w.visible=d.visible,w.wireframe=d.wireframe,N===Ro?w.side=d.shadowSide!==null?d.shadowSide:d.side:w.side=d.shadowSide!==null?d.shadowSide:m[d.side],w.alphaMap=d.alphaMap,w.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,w.map=d.map,w.clipShadows=d.clipShadows,w.clippingPlanes=d.clippingPlanes,w.clipIntersection=d.clipIntersection,w.displacementMap=d.displacementMap,w.displacementScale=d.displacementScale,w.displacementBias=d.displacementBias,w.wireframeLinewidth=d.wireframeLinewidth,w.linewidth=d.linewidth,_.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let G=i.properties.get(w);G.light=_}return w}function v(R,d,_,N,w,F){if(R.visible===!1)return;if(R.layers.test(w)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&F===Ro)&&(!R.frustumCulled||R.intersectsFrustum(n))){R.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,R.matrixWorld);let O=t.update(R),Z=R.material;if(Array.isArray(Z)){let st=O.groups;for(let et=0,xt=st.length;et<xt;et++){let Q=st[et],rt=Z[Q.materialIndex];if(rt&&rt.visible){let gt=T(R,rt,N,F);R.onBeforeShadow(i,R,d,_,O,gt,Q),i.renderBufferDirect(_,null,O,gt,R,Q),R.onAfterShadow(i,R,d,_,O,gt,Q)}}}else if(Z.visible){let st=T(R,Z,N,F);R.onBeforeShadow(i,R,d,_,O,st,null),i.renderBufferDirect(_,null,O,st,R,null),R.onAfterShadow(i,R,d,_,O,st,null)}}let $=R.children;for(let O=0,Z=$.length;O<Z;O++)v($[O],d,_,N,w,F)}function C(R){R.target.removeEventListener("dispose",C);for(let _ in l){let N=l[_],w=R.target.uuid;w in N&&(N[w].dispose(),delete N[w])}}}function I_(i,t){function e(){let B=!1,lt=new jn,j=null,Wt=new jn(0,0,0,0);return{setMask:function(Lt){j!==Lt&&!B&&(i.colorMask(Lt,Lt,Lt,Lt),j=Lt)},setLocked:function(Lt){B=Lt},setClear:function(Lt,Gt,Se,Ce,_t){_t===!0&&(Lt*=Ce,Gt*=Ce,Se*=Ce),lt.set(Lt,Gt,Se,Ce),Wt.equals(lt)===!1&&(i.clearColor(Lt,Gt,Se,Ce),Wt.copy(lt))},reset:function(){B=!1,j=null,Wt.set(-1,0,0,0)}}}function n(){let B=!1,lt=!1,j=null,Wt=null,Lt=null;return{setReversed:function(Gt){if(lt!==Gt){let Se=t.get("EXT_clip_control");Gt?Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.ZERO_TO_ONE_EXT):Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.NEGATIVE_ONE_TO_ONE_EXT),lt=Gt;let Ce=Lt;Lt=null,this.setClear(Ce)}},getReversed:function(){return lt},setTest:function(Gt){Gt?Ht(i.DEPTH_TEST):Re(i.DEPTH_TEST)},setMask:function(Gt){j!==Gt&&!B&&(i.depthMask(Gt),j=Gt)},setFunc:function(Gt){if(lt&&(Gt=$d[Gt]),Wt!==Gt){switch(Gt){case Il:i.depthFunc(i.NEVER);break;case Dl:i.depthFunc(i.ALWAYS);break;case Ll:i.depthFunc(i.LESS);break;case uo:i.depthFunc(i.LEQUAL);break;case Nl:i.depthFunc(i.EQUAL);break;case Ul:i.depthFunc(i.GEQUAL);break;case Fl:i.depthFunc(i.GREATER);break;case Ol:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Wt=Gt}},setLocked:function(Gt){B=Gt},setClear:function(Gt){Lt!==Gt&&(Lt=Gt,lt&&(Gt=1-Gt),i.clearDepth(Gt))},reset:function(){B=!1,j=null,Wt=null,Lt=null,lt=!1}}}function s(){let B=!1,lt=null,j=null,Wt=null,Lt=null,Gt=null,Se=null,Ce=null,_t=null;return{setTest:function(Ae){B||(Ae?Ht(i.STENCIL_TEST):Re(i.STENCIL_TEST))},setMask:function(Ae){lt!==Ae&&!B&&(i.stencilMask(Ae),lt=Ae)},setFunc:function(Ae,ke,Xt){(j!==Ae||Wt!==ke||Lt!==Xt)&&(i.stencilFunc(Ae,ke,Xt),j=Ae,Wt=ke,Lt=Xt)},setOp:function(Ae,ke,Xt){(Gt!==Ae||Se!==ke||Ce!==Xt)&&(i.stencilOp(Ae,ke,Xt),Gt=Ae,Se=ke,Ce=Xt)},setLocked:function(Ae){B=Ae},setClear:function(Ae){_t!==Ae&&(i.clearStencil(Ae),_t=Ae)},reset:function(){B=!1,lt=null,j=null,Wt=null,Lt=null,Gt=null,Se=null,Ce=null,_t=null}}}let r=new e,o=new n,a=new s,c={},l=new WeakMap,h={},m={},u={},g=new WeakMap,x=[],M=null,f=!1,p=null,b=null,T=null,v=null,C=null,R=null,d=null,_=new Bt(0,0,0),N=0,w=!1,F=null,G=null,$=null,O=null,Z=null,st=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),et=!1,xt=0,Q=i.getParameter(i.VERSION);Q.indexOf("WebGL")!==-1?(xt=parseFloat(/^WebGL (\d)/.exec(Q)[1]),et=xt>=1):Q.indexOf("OpenGL ES")!==-1&&(xt=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),et=xt>=2);let rt=null,gt={},le=i.getParameter(i.SCISSOR_BOX),Me=i.getParameter(i.VIEWPORT),tt=new jn().fromArray(le),ut=new jn().fromArray(Me);function re(B,lt,j,Wt){let Lt=new Uint8Array(4),Gt=i.createTexture();i.bindTexture(B,Gt),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Se=0;Se<j;Se++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(lt,0,i.RGBA,1,1,Wt,0,i.RGBA,i.UNSIGNED_BYTE,Lt):i.texImage2D(lt+Se,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Lt);return Gt}let me={};me[i.TEXTURE_2D]=re(i.TEXTURE_2D,i.TEXTURE_2D,1),me[i.TEXTURE_CUBE_MAP]=re(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),me[i.TEXTURE_2D_ARRAY]=re(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),me[i.TEXTURE_3D]=re(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Ht(i.DEPTH_TEST),o.setFunc(uo),Dn(!1),an(Wh),Ht(i.CULL_FACE),Hn(Si);function Ht(B){h[B]!==!0&&(i.enable(B),h[B]=!0)}function Re(B){h[B]!==!1&&(i.disable(B),h[B]=!1)}function mn(B,lt){return u[B]!==lt?(i.bindFramebuffer(B,lt),u[B]=lt,B===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=lt),B===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=lt),!0):!1}function we(B,lt){let j=x,Wt=!1;if(B){j=g.get(lt),j===void 0&&(j=[],g.set(lt,j));let Lt=B.textures;if(j.length!==Lt.length||j[0]!==i.COLOR_ATTACHMENT0){for(let Gt=0,Se=Lt.length;Gt<Se;Gt++)j[Gt]=i.COLOR_ATTACHMENT0+Gt;j.length=Lt.length,Wt=!0}}else j[0]!==i.BACK&&(j[0]=i.BACK,Wt=!0);Wt&&i.drawBuffers(j)}function Ye(B){return M!==B?(i.useProgram(B),M=B,!0):!1}let Rt={[cs]:i.FUNC_ADD,[bd]:i.FUNC_SUBTRACT,[wd]:i.FUNC_REVERSE_SUBTRACT};Rt[Ed]=i.MIN,Rt[Td]=i.MAX;let en={[Dr]:i.ZERO,[Ad]:i.ONE,[Cd]:i.SRC_COLOR,[Yh]:i.SRC_ALPHA,[Dd]:i.SRC_ALPHA_SATURATE,[Ta]:i.DST_COLOR,[Ea]:i.DST_ALPHA,[Rd]:i.ONE_MINUS_SRC_COLOR,[Zh]:i.ONE_MINUS_SRC_ALPHA,[Id]:i.ONE_MINUS_DST_COLOR,[Pd]:i.ONE_MINUS_DST_ALPHA,[Ld]:i.CONSTANT_COLOR,[Nd]:i.ONE_MINUS_CONSTANT_COLOR,[Ud]:i.CONSTANT_ALPHA,[Fd]:i.ONE_MINUS_CONSTANT_ALPHA};function Hn(B,lt,j,Wt,Lt,Gt,Se,Ce,_t,Ae){if(B===Si){f===!0&&(Re(i.BLEND),f=!1);return}if(f===!1&&(Ht(i.BLEND),f=!0),B!==ac){if(B!==p||Ae!==w){if((b!==cs||C!==cs)&&(i.blendEquation(i.FUNC_ADD),b=cs,C=cs),Ae)switch(B){case Po:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xr:i.blendFunc(i.ONE,i.ONE);break;case Xh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case qh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Xe("WebGLState: Invalid blending: ",B);break}else switch(B){case Po:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Xh:Xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qh:Xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xe("WebGLState: Invalid blending: ",B);break}T=null,v=null,R=null,d=null,_.set(0,0,0),N=0,p=B,w=Ae}return}Lt=Lt||lt,Gt=Gt||j,Se=Se||Wt,(lt!==b||Lt!==C)&&(i.blendEquationSeparate(Rt[lt],Rt[Lt]),b=lt,C=Lt),(j!==T||Wt!==v||Gt!==R||Se!==d)&&(i.blendFuncSeparate(en[j],en[Wt],en[Gt],en[Se]),T=j,v=Wt,R=Gt,d=Se),(Ce.equals(_)===!1||_t!==N)&&(i.blendColor(Ce.r,Ce.g,Ce.b,_t),_.copy(Ce),N=_t),p=B,w=!1}function un(B,lt){B.side===Mi?Re(i.CULL_FACE):Ht(i.CULL_FACE);let j=B.side===Ei;lt&&(j=!j),Dn(j),B.blending===Po&&B.transparent===!1?Hn(Si):Hn(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let Wt=B.stencilWrite;a.setTest(Wt),Wt&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Nn(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?Ht(i.SAMPLE_ALPHA_TO_COVERAGE):Re(i.SAMPLE_ALPHA_TO_COVERAGE)}function Dn(B){F!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),F=B)}function an(B){B!==yd?(Ht(i.CULL_FACE),B!==G&&(B===Wh?i.cullFace(i.BACK):B===Md?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Re(i.CULL_FACE),G=B}function Wn(B){B!==$&&(et&&i.lineWidth(B),$=B)}function Nn(B,lt,j){B?(Ht(i.POLYGON_OFFSET_FILL),(O!==lt||Z!==j)&&(O=lt,Z=j,o.getReversed()&&(lt=-lt,j=-j),i.polygonOffset(lt,j))):Re(i.POLYGON_OFFSET_FILL)}function Rn(B){B?Ht(i.SCISSOR_TEST):Re(i.SCISSOR_TEST)}function he(B){B===void 0&&(B=i.TEXTURE0+st-1),rt!==B&&(i.activeTexture(B),rt=B)}function ln(B,lt,j){j===void 0&&(rt===null?j=i.TEXTURE0+st-1:j=rt);let Wt=gt[j];Wt===void 0&&(Wt={type:void 0,texture:void 0},gt[j]=Wt),(Wt.type!==B||Wt.texture!==lt)&&(rt!==j&&(i.activeTexture(j),rt=j),i.bindTexture(B,lt||me[B]),Wt.type=B,Wt.texture=lt)}function P(){let B=gt[rt];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function Tt(){try{i.compressedTexImage2D(...arguments)}catch(B){Xe("WebGLState:",B)}}function nn(){try{i.compressedTexImage3D(...arguments)}catch(B){Xe("WebGLState:",B)}}function $t(){try{i.texSubImage2D(...arguments)}catch(B){Xe("WebGLState:",B)}}function it(){try{i.texSubImage3D(...arguments)}catch(B){Xe("WebGLState:",B)}}function Ee(){try{i.compressedTexSubImage2D(...arguments)}catch(B){Xe("WebGLState:",B)}}function ye(){try{i.compressedTexSubImage3D(...arguments)}catch(B){Xe("WebGLState:",B)}}function xe(){try{i.texStorage2D(...arguments)}catch(B){Xe("WebGLState:",B)}}function A(){try{i.texStorage3D(...arguments)}catch(B){Xe("WebGLState:",B)}}function S(){try{i.texImage2D(...arguments)}catch(B){Xe("WebGLState:",B)}}function q(){try{i.texImage3D(...arguments)}catch(B){Xe("WebGLState:",B)}}function bt(B){return m[B]!==void 0?m[B]:i.getParameter(B)}function pt(B,lt){m[B]!==lt&&(i.pixelStorei(B,lt),m[B]=lt)}function Dt(B){tt.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),tt.copy(B))}function wt(B){ut.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),ut.copy(B))}function ot(B,lt){let j=l.get(lt);j===void 0&&(j=new WeakMap,l.set(lt,j));let Wt=j.get(B);Wt===void 0&&(Wt=i.getUniformBlockIndex(lt,B.name),i.uniformBlockBinding(lt,Wt,Wt),j.set(B,Wt))}function ht(B,lt,j){let Lt=l.get(lt).get(B);c[Lt]!==j&&(i.bindBufferBase(i.UNIFORM_BUFFER,Lt,j),c[Lt]=j)}function St(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},m={},rt=null,gt={},u={},c={},g=new WeakMap,x=[],M=null,f=!1,p=null,b=null,T=null,v=null,C=null,R=null,d=null,_=new Bt(0,0,0),N=0,w=!1,F=null,G=null,$=null,O=null,Z=null,tt.set(0,0,i.canvas.width,i.canvas.height),ut.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Ht,disable:Re,bindFramebuffer:mn,drawBuffers:we,useProgram:Ye,setBlending:Hn,setMaterial:un,setFlipSided:Dn,setCullFace:an,setLineWidth:Wn,setPolygonOffset:Nn,setScissorTest:Rn,activeTexture:he,bindTexture:ln,unbindTexture:P,compressedTexImage2D:Tt,compressedTexImage3D:nn,texImage2D:S,texImage3D:q,pixelStorei:pt,getParameter:bt,updateUBOMapping:ot,uniformBlockBinding:ht,texStorage2D:xe,texStorage3D:A,texSubImage2D:$t,texSubImage3D:it,compressedTexSubImage2D:Ee,compressedTexSubImage3D:ye,scissor:Dt,viewport:wt,reset:St}}function D_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new se,h=new WeakMap,m=new Set,u,g=new WeakMap,x=new Set,M=new FinalizationRegistry(A=>x.delete(A)),f=!1;try{f=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(A,S){return f?new OffscreenCanvas(A,S):sa("canvas")}function b(A,S,q){let bt=1,pt=xe(A);if((pt.width>q||pt.height>q)&&(bt=q/Math.max(pt.width,pt.height)),bt<1)if(typeof HTMLImageElement!="undefined"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&A instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&A instanceof ImageBitmap||typeof VideoFrame!="undefined"&&A instanceof VideoFrame){let Dt=Math.floor(bt*pt.width),wt=Math.floor(bt*pt.height);u===void 0&&(u=p(Dt,wt));let ot=S?p(Dt,wt):u;return ot.width=Dt,ot.height=wt,ot.getContext("2d").drawImage(A,0,0,Dt,wt),ze("WebGLRenderer: Texture has been resized from ("+pt.width+"x"+pt.height+") to ("+Dt+"x"+wt+")."),ot}else return"data"in A&&ze("WebGLRenderer: Image in DataTexture is too big ("+pt.width+"x"+pt.height+")."),A;return A}function T(A){return A.generateMipmaps}function v(A){i.generateMipmap(A)}function C(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function R(A,S,q,bt,pt,Dt=!1){if(A!==null){if(i[A]!==void 0)return i[A];ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let wt;bt&&(wt=t.get("EXT_texture_norm16"),wt||ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ot=S;if(S===i.RED&&(q===i.FLOAT&&(ot=i.R32F),q===i.HALF_FLOAT&&(ot=i.R16F),q===i.UNSIGNED_BYTE&&(ot=i.R8),q===i.UNSIGNED_SHORT&&wt&&(ot=wt.R16_EXT),q===i.SHORT&&wt&&(ot=wt.R16_SNORM_EXT)),S===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(ot=i.R8UI),q===i.UNSIGNED_SHORT&&(ot=i.R16UI),q===i.UNSIGNED_INT&&(ot=i.R32UI),q===i.BYTE&&(ot=i.R8I),q===i.SHORT&&(ot=i.R16I),q===i.INT&&(ot=i.R32I)),S===i.RG&&(q===i.FLOAT&&(ot=i.RG32F),q===i.HALF_FLOAT&&(ot=i.RG16F),q===i.UNSIGNED_BYTE&&(ot=i.RG8),q===i.UNSIGNED_SHORT&&wt&&(ot=wt.RG16_EXT),q===i.SHORT&&wt&&(ot=wt.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(ot=i.RG8UI),q===i.UNSIGNED_SHORT&&(ot=i.RG16UI),q===i.UNSIGNED_INT&&(ot=i.RG32UI),q===i.BYTE&&(ot=i.RG8I),q===i.SHORT&&(ot=i.RG16I),q===i.INT&&(ot=i.RG32I)),S===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(ot=i.RGB8UI),q===i.UNSIGNED_SHORT&&(ot=i.RGB16UI),q===i.UNSIGNED_INT&&(ot=i.RGB32UI),q===i.BYTE&&(ot=i.RGB8I),q===i.SHORT&&(ot=i.RGB16I),q===i.INT&&(ot=i.RGB32I)),S===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(ot=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(ot=i.RGBA16UI),q===i.UNSIGNED_INT&&(ot=i.RGBA32UI),q===i.BYTE&&(ot=i.RGBA8I),q===i.SHORT&&(ot=i.RGBA16I),q===i.INT&&(ot=i.RGBA32I)),S===i.RGB&&(q===i.UNSIGNED_SHORT&&wt&&(ot=wt.RGB16_EXT),q===i.SHORT&&wt&&(ot=wt.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(ot=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(ot=i.R11F_G11F_B10F)),S===i.RGBA){let ht=Dt?ia:xn.getTransfer(pt);q===i.FLOAT&&(ot=i.RGBA32F),q===i.HALF_FLOAT&&(ot=i.RGBA16F),q===i.UNSIGNED_BYTE&&(ot=ht===Ln?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&wt&&(ot=wt.RGBA16_EXT),q===i.SHORT&&wt&&(ot=wt.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(ot=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(ot=i.RGB5_A1)}return(ot===i.R16F||ot===i.R32F||ot===i.RG16F||ot===i.RG32F||ot===i.RGBA16F||ot===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function d(A,S){let q;return A?S===null||S===Ms||S===Ks?q=i.DEPTH24_STENCIL8:S===hs?q=i.DEPTH32F_STENCIL8:S===Do&&(q=i.DEPTH24_STENCIL8,ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ms||S===Ks?q=i.DEPTH_COMPONENT24:S===hs?q=i.DEPTH_COMPONENT32F:S===Do&&(q=i.DEPTH_COMPONENT16),q}function _(A,S){return T(A)===!0||A.isFramebufferTexture&&A.minFilter!==ai&&A.minFilter!==Bi?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function N(A){let S=new WeakRef(A);n.get(A).__ref=S,x.add(S),M.register(A,S,S)}function w(A){let S=n.get(A).__ref;S!==void 0&&(x.delete(S),M.unregister(S))}function F(A){$(A.target)}function G(A){O(A.target)}function $(A){A.removeEventListener("dispose",F),w(A),st(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&m.delete(A)}function O(A){A.removeEventListener("dispose",G),w(A),xt(A)}function Z(){for(let A of x){let S=A.deref();S!==void 0&&(S.isRenderTarget===!0?O(S):$(S))}x.clear(),m.clear()}function st(A){let S=n.get(A);if(S.__webglInit===void 0)return;let q=A.source,bt=g.get(q);if(bt){let pt=bt[S.__cacheKey];pt.usedTimes--,pt.usedTimes===0&&et(A),Object.keys(bt).length===0&&g.delete(q)}n.remove(A)}function et(A){let S=n.get(A);i.deleteTexture(S.__webglTexture);let q=A.source,bt=g.get(q);delete bt[S.__cacheKey],o.memory.textures--}function xt(A){let S=n.get(A);S.__depthDisposeCallback&&S.__depthDisposeCallback();let q=A.depthTexture;if(q&&q.renderTarget===A&&$(q),A.isWebGLCubeRenderTarget)for(let pt=0;pt<6;pt++){if(Array.isArray(S.__webglFramebuffer[pt]))for(let Dt=0;Dt<S.__webglFramebuffer[pt].length;Dt++)i.deleteFramebuffer(S.__webglFramebuffer[pt][Dt]);else i.deleteFramebuffer(S.__webglFramebuffer[pt]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[pt])}else{if(Array.isArray(S.__webglFramebuffer))for(let pt=0;pt<S.__webglFramebuffer.length;pt++)i.deleteFramebuffer(S.__webglFramebuffer[pt]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let pt=0;pt<S.__webglColorRenderbuffer.length;pt++)S.__webglColorRenderbuffer[pt]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[pt]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let bt=A.textures;for(let pt=0,Dt=bt.length;pt<Dt;pt++){let wt=n.get(bt[pt]);wt.__webglTexture&&(i.deleteTexture(wt.__webglTexture),o.memory.textures--),n.remove(bt[pt])}n.remove(A)}let Q=0;function rt(){Q=0}function gt(){return Q}function le(A){Q=A}function Me(){let A=Q;return A>=s.maxTextures&&ze("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),Q+=1,A}function tt(A){let S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.mipmapsAutoUpdate),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function ut(A,S){let q=n.get(A);if(A.isVideoTexture&&Ee(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&q.__version!==A.version){let bt=A.image;if(bt===null)ze("WebGLRenderer: Texture marked for update but no image data found.");else if(bt.complete===!1)ze("WebGLRenderer: Texture marked for update but image is incomplete");else{un(q,A,S);return}}else A.isExternalTexture&&(q.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+S)}function re(A,S){let q=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&q.__version!==A.version){un(q,A,S);return}else A.isExternalTexture&&(q.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+S)}function me(A,S){let q=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&q.__version!==A.version){un(q,A,S);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+S)}function Ht(A,S){let q=n.get(A);if(A.version>0&&q.__version!==A.version){Dn(q,A,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+S)}let Re={[as]:i.REPEAT,[Ps]:i.CLAMP_TO_EDGE,[Bl]:i.MIRRORED_REPEAT},mn={[ai]:i.NEAREST,[zd]:i.NEAREST_MIPMAP_NEAREST,[La]:i.NEAREST_MIPMAP_LINEAR,[Bi]:i.LINEAR,[hc]:i.LINEAR_MIPMAP_NEAREST,[Zs]:i.LINEAR_MIPMAP_LINEAR},we={[Hd]:i.NEVER,[ru]:i.ALWAYS,[Wd]:i.LESS,[iu]:i.LEQUAL,[Xd]:i.EQUAL,[su]:i.GEQUAL,[qd]:i.GREATER,[Yd]:i.NOTEQUAL};function Ye(A,S){if(S.type===hs&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Bi||S.magFilter===hc||S.magFilter===La||S.magFilter===Zs||S.minFilter===Bi||S.minFilter===hc||S.minFilter===La||S.minFilter===Zs)&&ze("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,Re[S.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,Re[S.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,Re[S.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,mn[S.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,mn[S.minFilter]),S.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,we[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===ai||S.minFilter!==La&&S.minFilter!==Zs||S.type===hs&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Rt(A,S){let q=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",F),N(S));let bt=S.source,pt=g.get(bt);pt===void 0&&(pt={},g.set(bt,pt));let Dt=tt(S);if(Dt!==A.__cacheKey){pt[Dt]===void 0&&(pt[Dt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,q=!0),pt[Dt].usedTimes++;let wt=pt[A.__cacheKey];wt!==void 0&&(pt[A.__cacheKey].usedTimes--,wt.usedTimes===0&&et(S)),A.__cacheKey=Dt,A.__webglTexture=pt[Dt].texture}return q}function en(A,S,q){return Math.floor(Math.floor(A/q)/S)}function Hn(A,S,q,bt){let Dt=A.updateRanges;if(Dt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,q,bt,S.data);else{Dt.sort((B,lt)=>B.start-lt.start);let wt=0;for(let B=1;B<Dt.length;B++){let lt=Dt[wt],j=Dt[B],Wt=lt.start+lt.count,Lt=en(j.start,S.width,4),Gt=en(lt.start,S.width,4);j.start<=Wt+1&&Lt===Gt&&en(j.start+j.count-1,S.width,4)===Lt?lt.count=Math.max(lt.count,j.start+j.count-lt.start):(++wt,Dt[wt]=j)}Dt.length=wt+1;let ot=e.getParameter(i.UNPACK_ROW_LENGTH),ht=e.getParameter(i.UNPACK_SKIP_PIXELS),St=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let B=0,lt=Dt.length;B<lt;B++){let j=Dt[B],Wt=Math.floor(j.start/4),Lt=Math.ceil(j.count/4),Gt=Wt%S.width,Se=Math.floor(Wt/S.width),Ce=Lt,_t=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Gt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Se),e.texSubImage2D(i.TEXTURE_2D,0,Gt,Se,Ce,_t,q,bt,S.data)}A.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ot),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ht),e.pixelStorei(i.UNPACK_SKIP_ROWS,St)}}function un(A,S,q){let bt=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(bt=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(bt=i.TEXTURE_3D);let pt=Rt(A,S),Dt=S.source;e.bindTexture(bt,A.__webglTexture,i.TEXTURE0+q);let wt=n.get(Dt);if(Dt.version!==wt.__version||pt===!0){if(e.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap!="undefined"&&S.image instanceof ImageBitmap)===!1){let _t=xn.getPrimaries(xn.workingColorSpace),Ae=S.colorSpace===Js?null:xn.getPrimaries(S.colorSpace),ke=S.colorSpace===Js||_t===Ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let ht=b(S.image,!1,s.maxTextureSize);ht=ye(S,ht);let St=r.convert(S.format,S.colorSpace),B=r.convert(S.type),lt=R(S.internalFormat,St,B,S.normalized,S.colorSpace,S.isVideoTexture);Ye(bt,S);let j,Wt=S.mipmaps,Lt=S.isVideoTexture!==!0,Gt=wt.__version===void 0||pt===!0,Se=Dt.dataReady,Ce=_(S,ht);if(S.isDepthTexture)lt=d(S.format===Ss,S.type),Gt&&(Lt?e.texStorage2D(i.TEXTURE_2D,1,lt,ht.width,ht.height):e.texImage2D(i.TEXTURE_2D,0,lt,ht.width,ht.height,0,St,B,null));else if(S.isDataTexture)if(Wt.length>0){Lt&&Gt&&e.texStorage2D(i.TEXTURE_2D,Ce,lt,Wt[0].width,Wt[0].height);for(let _t=0,Ae=Wt.length;_t<Ae;_t++)j=Wt[_t],Lt?Se&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,j.width,j.height,St,B,j.data):e.texImage2D(i.TEXTURE_2D,_t,lt,j.width,j.height,0,St,B,j.data);S.generateMipmaps=!1}else Lt?(Gt&&e.texStorage2D(i.TEXTURE_2D,Ce,lt,ht.width,ht.height),Se&&Hn(S,ht,St,B)):e.texImage2D(i.TEXTURE_2D,0,lt,ht.width,ht.height,0,St,B,ht.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Lt&&Gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ce,lt,Wt[0].width,Wt[0].height,ht.depth);for(let _t=0,Ae=Wt.length;_t<Ae;_t++)if(j=Wt[_t],S.format!==ns)if(St!==null)if(Lt){if(Se)if(S.layerUpdates.size>0){let ke=mu(j.width,j.height,S.format,S.type);for(let Xt of S.layerUpdates){let Mn=j.data.subarray(Xt*ke/j.data.BYTES_PER_ELEMENT,(Xt+1)*ke/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,Xt,j.width,j.height,1,St,Mn)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,0,j.width,j.height,ht.depth,St,j.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_t,lt,j.width,j.height,ht.depth,0,j.data,0,0);else ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Lt?Se&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,0,j.width,j.height,ht.depth,St,B,j.data):e.texImage3D(i.TEXTURE_2D_ARRAY,_t,lt,j.width,j.height,ht.depth,0,St,B,j.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{Lt&&Gt&&e.texStorage2D(i.TEXTURE_2D,Ce,lt,Wt[0].width,Wt[0].height);for(let _t=0,Ae=Wt.length;_t<Ae;_t++)j=Wt[_t],S.format!==ns?St!==null?Lt?Se&&e.compressedTexSubImage2D(i.TEXTURE_2D,_t,0,0,j.width,j.height,St,j.data):e.compressedTexImage2D(i.TEXTURE_2D,_t,lt,j.width,j.height,0,j.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Lt?Se&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,j.width,j.height,St,B,j.data):e.texImage2D(i.TEXTURE_2D,_t,lt,j.width,j.height,0,St,B,j.data)}else if(S.isDataArrayTexture)if(Lt){if(Gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ce,lt,ht.width,ht.height,ht.depth),Se)if(S.layerUpdates.size>0){let _t=mu(ht.width,ht.height,S.format,S.type);for(let Ae of S.layerUpdates){let ke=ht.data.subarray(Ae*_t/ht.data.BYTES_PER_ELEMENT,(Ae+1)*_t/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ae,ht.width,ht.height,1,St,B,ke)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,St,B,ht.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,lt,ht.width,ht.height,ht.depth,0,St,B,ht.data);else if(S.isData3DTexture)Lt?(Gt&&e.texStorage3D(i.TEXTURE_3D,Ce,lt,ht.width,ht.height,ht.depth),Se&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,St,B,ht.data)):e.texImage3D(i.TEXTURE_3D,0,lt,ht.width,ht.height,ht.depth,0,St,B,ht.data);else if(S.isFramebufferTexture){if(Gt)if(Lt)e.texStorage2D(i.TEXTURE_2D,Ce,lt,ht.width,ht.height);else{let _t=ht.width,Ae=ht.height;for(let ke=0;ke<Ce;ke++)e.texImage2D(i.TEXTURE_2D,ke,lt,_t,Ae,0,St,B,null),_t>>=1,Ae>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){let _t=i.canvas;if(_t.hasAttribute("layoutsubtree")||_t.setAttribute("layoutsubtree","true"),ht.parentNode!==_t){_t.appendChild(ht),m.add(S),_t.onpaint=Ae=>{let ke=Ae.changedElements;for(let Xt of m)ke.includes(Xt.image)&&(Xt.needsUpdate=!0)},_t.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ht);else{let ke=i.RGBA,Xt=i.RGBA,Mn=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ke,Xt,Mn,ht)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Wt.length>0){if(Lt&&Gt){let _t=xe(Wt[0]);e.texStorage2D(i.TEXTURE_2D,Ce,lt,_t.width,_t.height)}for(let _t=0,Ae=Wt.length;_t<Ae;_t++)j=Wt[_t],Lt?Se&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,St,B,j):e.texImage2D(i.TEXTURE_2D,_t,lt,St,B,j);S.generateMipmaps=!1}else if(Lt){if(Gt){let _t=xe(ht);e.texStorage2D(i.TEXTURE_2D,Ce,lt,_t.width,_t.height)}Se&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,St,B,ht)}else e.texImage2D(i.TEXTURE_2D,0,lt,St,B,ht);T(S)&&S.mipmapsAutoUpdate===!0&&v(bt),wt.__version=Dt.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function Dn(A,S,q){if(S.image.length!==6)return;let bt=Rt(A,S),pt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+q);let Dt=n.get(pt);if(pt.version!==Dt.__version||bt===!0){e.activeTexture(i.TEXTURE0+q);let wt=xn.getPrimaries(xn.workingColorSpace),ot=S.colorSpace===Js?null:xn.getPrimaries(S.colorSpace),ht=S.colorSpace===Js||wt===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);let St=S.isCompressedTexture||S.image[0].isCompressedTexture,B=S.image[0]&&S.image[0].isDataTexture,lt=[];for(let Xt=0;Xt<6;Xt++)!St&&!B?lt[Xt]=b(S.image[Xt],!0,s.maxCubemapSize):lt[Xt]=B?S.image[Xt].image:S.image[Xt],lt[Xt]=ye(S,lt[Xt]);let j=lt[0],Wt=r.convert(S.format,S.colorSpace),Lt=r.convert(S.type),Gt=R(S.internalFormat,Wt,Lt,S.normalized,S.colorSpace),Se=S.isVideoTexture!==!0,Ce=Dt.__version===void 0||bt===!0,_t=pt.dataReady,Ae=_(S,j);Ye(i.TEXTURE_CUBE_MAP,S);let ke;if(S.isDepthTexture){if(Gt=d(S.format===Ss,S.type),Ce)if(Se)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Gt,j.width,j.height);else for(let Xt=0;Xt<6;Xt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,0,Gt,j.width,j.height,0,Wt,Lt,null)}else if(St){Se&&Ce&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ae,Gt,j.width,j.height);for(let Xt=0;Xt<6;Xt++){ke=lt[Xt].mipmaps;for(let Mn=0;Mn<ke.length;Mn++){let Un=ke[Mn];S.format!==ns?Wt!==null?Se?_t&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,Mn,0,0,Un.width,Un.height,Wt,Un.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,Mn,Gt,Un.width,Un.height,0,Un.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Se?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,Mn,0,0,Un.width,Un.height,Wt,Lt,Un.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,Mn,Gt,Un.width,Un.height,0,Wt,Lt,Un.data)}}}else{if(ke=S.mipmaps,Se&&Ce){ke.length>0&&Ae++;let Xt=xe(lt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ae,Gt,Xt.width,Xt.height)}for(let Xt=0;Xt<6;Xt++)if(B){Se?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,0,0,0,lt[Xt].width,lt[Xt].height,Wt,Lt,lt[Xt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,0,Gt,lt[Xt].width,lt[Xt].height,0,Wt,Lt,lt[Xt].data);for(let Mn=0;Mn<ke.length;Mn++){let ni=ke[Mn].image[Xt].image;Se?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,Mn+1,0,0,ni.width,ni.height,Wt,Lt,ni.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,Mn+1,Gt,ni.width,ni.height,0,Wt,Lt,ni.data)}}else{Se?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,0,0,0,Wt,Lt,lt[Xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,0,Gt,Wt,Lt,lt[Xt]);for(let Mn=0;Mn<ke.length;Mn++){let Un=ke[Mn];Se?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,Mn+1,0,0,Wt,Lt,Un.image[Xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,Mn+1,Gt,Wt,Lt,Un.image[Xt])}}}T(S)&&S.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),Dt.__version=pt.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function an(A,S,q,bt,pt,Dt){let wt=r.convert(q.format,q.colorSpace),ot=r.convert(q.type),ht=R(q.internalFormat,wt,ot,q.normalized,q.colorSpace),St=n.get(S),B=n.get(q);if(B.__renderTarget=S,!St.__hasExternalTextures){let lt=Math.max(1,S.width>>Dt),j=Math.max(1,S.height>>Dt);pt===i.TEXTURE_3D||pt===i.TEXTURE_2D_ARRAY?e.texImage3D(pt,Dt,ht,lt,j,S.depth,0,wt,ot,null):e.texImage2D(pt,Dt,ht,lt,j,0,wt,ot,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),it(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,bt,pt,B.__webglTexture,0,$t(S)):(pt===i.TEXTURE_2D||pt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,bt,pt,B.__webglTexture,Dt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Wn(A,S,q){if(i.bindRenderbuffer(i.RENDERBUFFER,A),S.depthBuffer){let bt=S.depthTexture,pt=bt&&bt.isDepthTexture?bt.type:null,Dt=d(S.stencilBuffer,pt),wt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;it(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$t(S),Dt,S.width,S.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,$t(S),Dt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Dt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,A)}else{let bt=S.textures;for(let pt=0;pt<bt.length;pt++){let Dt=bt[pt],wt=r.convert(Dt.format,Dt.colorSpace),ot=r.convert(Dt.type),ht=R(Dt.internalFormat,wt,ot,Dt.normalized,Dt.colorSpace);it(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$t(S),ht,S.width,S.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,$t(S),ht,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ht,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Nn(A,S,q){let bt=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let pt=n.get(S.depthTexture);pt.__renderTarget=S;let Dt=bt?S.depthTexture.image[0]:S.depthTexture.image;(!pt.__webglTexture||Dt.width!==S.width||Dt.height!==S.height)&&(Dt.width=S.width,Dt.height=S.height,S.depthTexture.needsUpdate=!0),bt?Ht(S.depthTexture,0):ut(S.depthTexture,0);let wt=pt.__webglTexture,ot=$t(S),ht=bt?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,St=S.depthTexture.format===Ss?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===Ws)it(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,ht,wt,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,St,ht,wt,0);else if(S.depthTexture.format===Ss)it(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,ht,wt,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,St,ht,wt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Rn(A){let S=n.get(A),q=A.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==A.depthTexture){let bt=A.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),bt){let pt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,bt.removeEventListener("dispose",pt)};bt.addEventListener("dispose",pt),S.__depthDisposeCallback=pt}S.__boundDepthTexture=bt}if(A.depthTexture&&!S.__autoAllocateDepthBuffer)if(q)for(let bt=0;bt<6;bt++)Nn(S.__webglFramebuffer[bt],A,bt);else A.texture.mipmaps.length>0?Nn(S.__webglFramebuffer[0],A,0):Nn(S.__webglFramebuffer,A,0);else if(q){S.__webglDepthbuffer=[];for(let bt=0;bt<6;bt++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[bt]),S.__webglDepthbuffer[bt]===void 0)S.__webglDepthbuffer[bt]=i.createRenderbuffer(),Wn(S.__webglDepthbuffer[bt],A,!1);else{let pt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Dt=S.__webglDepthbuffer[bt];i.bindRenderbuffer(i.RENDERBUFFER,Dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,Dt)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Wn(S.__webglDepthbuffer,A,!1);else{let pt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Dt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,Dt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function he(A,S,q){let bt=n.get(A);S!==void 0&&an(bt.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&Rn(A)}function ln(A){let S=A.texture,q=n.get(A),bt=n.get(S);A.addEventListener("dispose",G),N(A);let pt=A.textures,Dt=A.isWebGLCubeRenderTarget===!0,wt=pt.length>1;if(wt||(bt.__webglTexture===void 0&&(bt.__webglTexture=i.createTexture()),bt.__version=S.version,o.memory.textures++),Dt){q.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(S.mipmaps.length>0){q.__webglFramebuffer[ot]=[];for(let ht=0;ht<S.mipmaps.length;ht++)q.__webglFramebuffer[ot][ht]=i.createFramebuffer()}else q.__webglFramebuffer[ot]=i.createFramebuffer()}else{if(S.mipmaps.length>0){q.__webglFramebuffer=[];for(let ot=0;ot<S.mipmaps.length;ot++)q.__webglFramebuffer[ot]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(wt)for(let ot=0,ht=pt.length;ot<ht;ot++){let St=n.get(pt[ot]);St.__webglTexture===void 0&&(St.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&it(A)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let ot=0;ot<pt.length;ot++){let ht=pt[ot];q.__webglColorRenderbuffer[ot]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[ot]);let St=r.convert(ht.format,ht.colorSpace),B=r.convert(ht.type),lt=R(ht.internalFormat,St,B,ht.normalized,ht.colorSpace,A.isXRRenderTarget===!0),j=$t(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,lt,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,q.__webglColorRenderbuffer[ot])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),Wn(q.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Dt){e.bindTexture(i.TEXTURE_CUBE_MAP,bt.__webglTexture),Ye(i.TEXTURE_CUBE_MAP,S);for(let ot=0;ot<6;ot++)if(S.mipmaps.length>0)for(let ht=0;ht<S.mipmaps.length;ht++)an(q.__webglFramebuffer[ot][ht],A,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,ht);else an(q.__webglFramebuffer[ot],A,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);T(S)?v(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(wt){for(let ot=0,ht=pt.length;ot<ht;ot++){let St=pt[ot],B=n.get(St),lt=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(lt=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(lt,B.__webglTexture),Ye(lt,St),an(q.__webglFramebuffer,A,St,i.COLOR_ATTACHMENT0+ot,lt,0),T(St)&&v(lt)}e.unbindTexture()}else{let ot=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ot=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ot,bt.__webglTexture),Ye(ot,S),S.mipmaps.length>0)for(let ht=0;ht<S.mipmaps.length;ht++)an(q.__webglFramebuffer[ht],A,S,i.COLOR_ATTACHMENT0,ot,ht);else an(q.__webglFramebuffer,A,S,i.COLOR_ATTACHMENT0,ot,0);T(S)?v(ot):S.mipmaps.length>0&&i.texParameteri(ot,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&Rn(A)}function P(A){let S=A.textures;for(let q=0,bt=S.length;q<bt;q++){let pt=S[q];if(T(pt)&&pt.mipmapsAutoUpdate===!0){let Dt=C(A),wt=n.get(pt).__webglTexture;e.bindTexture(Dt,wt),v(Dt),e.unbindTexture()}}}let Tt=[];function nn(A){if(A.samples>0){if(it(A)===!1){let S=A.textures,q=A.width,bt=A.height,pt=i.COLOR_BUFFER_BIT,Dt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=n.get(A),ot=S.length>1;if(ot)for(let St=0;St<S.length;St++)e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let St=0;St<S.length;St++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(pt|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(pt|=i.STENCIL_BUFFER_BIT)),ot){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,wt.__webglColorRenderbuffer[St]);let B=n.get(S[St]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,B,0)}i.blitFramebuffer(0,0,q,bt,0,0,q,bt,pt,i.NEAREST),c===!0&&(Tt.length=0,Tt.push(i.COLOR_ATTACHMENT0+St),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Tt.push(Dt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Tt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ot)for(let St=0;St<S.length;St++){e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,wt.__webglColorRenderbuffer[St]);let B=n.get(S[St]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,B,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&c){let S=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function $t(A){return Math.min(s.maxSamples,A.samples)}function it(A){let S=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ee(A){let S=o.render.frame;h.get(A)!==S&&(h.set(A,S),A.update())}function ye(A,S){let q=A.colorSpace,bt=A.format,pt=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||q!==na&&q!==Js&&(xn.getTransfer(q)===Ln?(bt!==ns||pt!==Ii)&&ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xe("WebGLTextures: Unsupported texture color space:",q)),S}function xe(A){return typeof HTMLImageElement!="undefined"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame!="undefined"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=Me,this.resetTextureUnits=rt,this.getTextureUnits=gt,this.setTextureUnits=le,this.setTexture2D=ut,this.setTexture2DArray=re,this.setTexture3D=me,this.setTextureCube=Ht,this.rebindTextures=he,this.setupRenderTarget=ln,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=nn,this.setupDepthRenderbuffer=Rn,this.setupFrameBufferTexture=an,this.useMultisampledRTT=it,this.dispose=Z}function L_(i,t){function e(n,s=Js){let r,o=xn.getTransfer(s);if(n===Ii)return i.UNSIGNED_BYTE;if(n===dc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===fc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Qh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===tu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===$h)return i.BYTE;if(n===jh)return i.SHORT;if(n===Do)return i.UNSIGNED_SHORT;if(n===uc)return i.INT;if(n===Ms)return i.UNSIGNED_INT;if(n===hs)return i.FLOAT;if(n===si)return i.HALF_FLOAT;if(n===eu)return i.ALPHA;if(n===nu)return i.RGB;if(n===ns)return i.RGBA;if(n===Ws)return i.DEPTH_COMPONENT;if(n===Ss)return i.DEPTH_STENCIL;if(n===pc)return i.RED;if(n===mc)return i.RED_INTEGER;if(n===_r)return i.RG;if(n===gc)return i.RG_INTEGER;if(n===xc)return i.RGBA_INTEGER;if(n===Na||n===Ua||n===Fa||n===Oa)if(o===Ln)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Na)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Na)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ua)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Fa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Oa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_c||n===vc||n===yc||n===Mc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===_c)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Mc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Sc||n===bc||n===wc||n===Ec||n===Tc||n===Ba||n===Ac)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Sc||n===bc)return o===Ln?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===wc)return o===Ln?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ec)return r.COMPRESSED_R11_EAC;if(n===Tc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ba)return r.COMPRESSED_RG11_EAC;if(n===Ac)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Cc||n===Rc||n===Pc||n===Ic||n===Dc||n===Lc||n===Nc||n===Uc||n===Fc||n===Oc||n===Bc||n===zc||n===kc||n===Gc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Cc)return o===Ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Rc)return o===Ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Pc)return o===Ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ic)return o===Ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Dc)return o===Ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Lc)return o===Ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Nc)return o===Ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Uc)return o===Ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Fc)return o===Ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Oc)return o===Ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Bc)return o===Ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===zc)return o===Ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===kc)return o===Ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Gc)return o===Ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Vc||n===Hc||n===Wc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Vc)return o===Ln?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Hc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Xc||n===qc||n===za||n===Yc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Xc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===qc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===za)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Yc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ks?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var N_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,U_=`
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

}`,Ru=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ma(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Yn({vertexShader:N_,fragmentShader:U_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Fe(new wi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Pu=class extends vs{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,m=null,u=null,g=null,x=null,M=typeof XRWebGLBinding!="undefined",f=new Ru,p={},b=e.getContextAttributes(),T=null,v=null,C=[],R=[],d=new se,_=null,N=null,w=new Ri;w.viewport=new jn;let F=new Ri;F.viewport=new jn;let G=[w,F],$=new rc,O=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let ut=C[tt];return ut===void 0&&(ut=new xo,C[tt]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(tt){let ut=C[tt];return ut===void 0&&(ut=new xo,C[tt]=ut),ut.getGripSpace()},this.getHand=function(tt){let ut=C[tt];return ut===void 0&&(ut=new xo,C[tt]=ut),ut.getHandSpace()};function st(tt){let ut=R.indexOf(tt.inputSource);if(ut===-1)return;let re=C[ut];re!==void 0&&(re.update(tt.inputSource,tt.frame,l||o),re.dispatchEvent({type:tt.type,data:tt.inputSource}))}function et(){s.removeEventListener("select",st),s.removeEventListener("selectstart",st),s.removeEventListener("selectend",st),s.removeEventListener("squeeze",st),s.removeEventListener("squeezestart",st),s.removeEventListener("squeezeend",st),s.removeEventListener("end",et),s.removeEventListener("inputsourceschange",xt);for(let tt=0;tt<C.length;tt++){let ut=R[tt];ut!==null&&(R[tt]=null,C[tt].disconnect(ut))}O=null,Z=null,f.reset();for(let tt in p)delete p[tt];if(t.setRenderTarget(T),g=null,u=null,m=null,s=null,v=null,Me.stop(),n.isPresenting=!1,t.setPixelRatio(_),t.setSize(d.width,d.height,!1),N!==null){let tt=N.camera;tt.fov=N.fov,tt.zoom=N.zoom,tt.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,n.isPresenting===!0&&ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){a=tt,n.isPresenting===!0&&ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(tt){l=tt},this.getBaseLayer=function(){return u!==null?u:g},this.getBinding=function(){return m===null&&M&&(m=new XRWebGLBinding(s,e)),m},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",st),s.addEventListener("selectstart",st),s.addEventListener("selectend",st),s.addEventListener("squeeze",st),s.addEventListener("squeezestart",st),s.addEventListener("squeezeend",st),s.addEventListener("end",et),s.addEventListener("inputsourceschange",xt),b.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(d),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let re=null,me=null,Ht=null;b.depth&&(Ht=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,re=b.stencil?Ss:Ws,me=b.stencil?Ks:Ms);let Re={colorFormat:e.RGBA8,depthFormat:Ht,scaleFactor:r};m=this.getBinding(),u=m.createProjectionLayer(Re),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new Qn(u.textureWidth,u.textureHeight,{format:ns,type:Ii,depthTexture:new ys(u.textureWidth,u.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let re={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,re),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),v=new Qn(g.framebufferWidth,g.framebufferHeight,{format:ns,type:Ii,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Me.setContext(s),Me.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function xt(tt){for(let ut=0;ut<tt.removed.length;ut++){let re=tt.removed[ut],me=R.indexOf(re);me>=0&&(R[me]=null,C[me].disconnect(re))}for(let ut=0;ut<tt.added.length;ut++){let re=tt.added[ut],me=R.indexOf(re);if(me===-1){for(let Re=0;Re<C.length;Re++)if(Re>=R.length){R.push(re),me=Re;break}else if(R[Re]===null){R[Re]=re,me=Re;break}if(me===-1)break}let Ht=C[me];Ht&&Ht.connect(re)}}function Q(tt,ut){ut===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(ut.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;let ut=tt.near,re=tt.far;f.texture!==null&&(f.depthNear>0&&(ut=f.depthNear),f.depthFar>0&&(re=f.depthFar)),$.near=F.near=w.near=ut,$.far=F.far=w.far=re,(O!==$.near||Z!==$.far)&&(s.updateRenderState({depthNear:$.near,depthFar:$.far}),O=$.near,Z=$.far),$.layers.mask=tt.layers.mask|6,w.layers.mask=$.layers.mask&-5,F.layers.mask=$.layers.mask&-3;let me=tt.parent,Ht=$.cameras;Q($,me);for(let Re=0;Re<Ht.length;Re++)Q(Ht[Re],me);$.projectionMatrix.copy(w.projectionMatrix),$.projectionMatrixInverse.copy(w.projectionMatrixInverse),N===null&&tt.isPerspectiveCamera&&(N={camera:tt,fov:tt.fov,zoom:tt.zoom}),rt(tt,$,me)};function rt(tt,ut,re){re===null?tt.matrix.copy(ut.matrixWorld):(tt.matrix.copy(re.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(ut.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(ut.projectionMatrix),tt.projectionMatrixInverse.copy(ut.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=mo*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return $},this.getFoveation=function(){if(!(u===null&&g===null))return c},this.setFoveation=function(tt){c=tt,u!==null&&(u.fixedFoveation=tt),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=tt)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh($)},this.getCameraTexture=function(tt){return p[tt]};let gt=null;function le(tt,ut){if(h=ut.getViewerPose(l||o),x=ut,h!==null){let re=h.views;g!==null&&(t.setRenderTargetFramebuffer(v,g.framebuffer),t.setRenderTarget(v));let me=!1;re.length!==$.cameras.length&&($.cameras.length=0,me=!0);for(let we=0;we<re.length;we++){let Ye=re[we],Rt=null;if(g!==null)Rt=g.getViewport(Ye);else{let Hn=m.getViewSubImage(u,Ye);Rt=Hn.viewport,we===0&&(t.setRenderTargetTextures(v,Hn.colorTexture,Hn.depthStencilTexture),t.setRenderTarget(v))}let en=G[we];en===void 0&&(en=new Ri,en.layers.enable(we),en.viewport=new jn,G[we]=en),en.matrix.fromArray(Ye.transform.matrix),en.matrix.decompose(en.position,en.quaternion,en.scale),en.projectionMatrix.fromArray(Ye.projectionMatrix),en.projectionMatrixInverse.copy(en.projectionMatrix).invert(),en.viewport.set(Rt.x,Rt.y,Rt.width,Rt.height),we===0&&($.matrix.copy(en.matrix),$.matrix.decompose($.position,$.quaternion,$.scale)),me===!0&&$.cameras.push(en)}let Ht=s.enabledFeatures;if(Ht&&Ht.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){m=n.getBinding();let we=m.getDepthInformation(re[0]);we&&we.isValid&&we.texture&&f.init(we,s.renderState)}if(Ht&&Ht.includes("camera-access")&&M){t.state.unbindTexture(),m=n.getBinding();for(let we=0;we<re.length;we++){let Ye=re[we].camera;if(Ye){let Rt=p[Ye];Rt||(Rt=new ma,p[Ye]=Rt);let en=m.getCameraImage(Ye);Rt.sourceTexture=en}}}}for(let re=0;re<C.length;re++){let me=R[re],Ht=C[re];me!==null&&Ht!==void 0&&Ht.update(me,ut,l||o)}gt&&gt(tt,ut),ut.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ut}),x=null}let Me=new wf;Me.setAnimationLoop(le),this.setAnimationLoop=function(tt){gt=tt},this.dispose=function(){}}},F_=new cn,Nf=new rn;Nf.set(-1,0,0,0,1,0,0,0,1);function O_(i,t){function e(f,p){f.matrixAutoUpdate===!0&&f.updateMatrix(),p.value.copy(f.matrix)}function n(f,p){p.color.getRGB(f.fogColor.value,du(i)),p.isFog?(f.fogNear.value=p.near,f.fogFar.value=p.far):p.isFogExp2&&(f.fogDensity.value=p.density)}function s(f,p,b,T,v){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(f,p):p.isMeshLambertMaterial?(r(f,p),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(f,p),m(f,p)):p.isMeshPhongMaterial?(r(f,p),h(f,p),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(f,p),u(f,p),p.isMeshPhysicalMaterial&&g(f,p,v)):p.isMeshMatcapMaterial?(r(f,p),x(f,p)):p.isMeshDepthMaterial?r(f,p):p.isMeshDistanceMaterial?(r(f,p),M(f,p)):p.isMeshNormalMaterial?r(f,p):p.isLineBasicMaterial?(o(f,p),p.isLineDashedMaterial&&a(f,p)):p.isPointsMaterial?c(f,p,b,T):p.isSpriteMaterial?l(f,p):p.isShadowMaterial?(f.color.value.copy(p.color),f.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(f,p){f.opacity.value=p.opacity,p.color&&f.diffuse.value.copy(p.color),p.emissive&&f.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(f.map.value=p.map,e(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,e(p.alphaMap,f.alphaMapTransform)),p.bumpMap&&(f.bumpMap.value=p.bumpMap,e(p.bumpMap,f.bumpMapTransform),f.bumpScale.value=p.bumpScale,p.side===Ei&&(f.bumpScale.value*=-1)),p.normalMap&&(f.normalMap.value=p.normalMap,e(p.normalMap,f.normalMapTransform),f.normalScale.value.copy(p.normalScale),p.side===Ei&&f.normalScale.value.negate()),p.displacementMap&&(f.displacementMap.value=p.displacementMap,e(p.displacementMap,f.displacementMapTransform),f.displacementScale.value=p.displacementScale,f.displacementBias.value=p.displacementBias),p.emissiveMap&&(f.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,f.emissiveMapTransform)),p.specularMap&&(f.specularMap.value=p.specularMap,e(p.specularMap,f.specularMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest);let b=t.get(p),T=b.envMap,v=b.envMapRotation;T&&(f.envMap.value=T,f.envMapRotation.value.setFromMatrix4(F_.makeRotationFromEuler(v)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(Nf),f.reflectivity.value=p.reflectivity,f.ior.value=p.ior,f.refractionRatio.value=p.refractionRatio),p.lightMap&&(f.lightMap.value=p.lightMap,f.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,f.lightMapTransform)),p.aoMap&&(f.aoMap.value=p.aoMap,f.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,f.aoMapTransform))}function o(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,p.map&&(f.map.value=p.map,e(p.map,f.mapTransform))}function a(f,p){f.dashSize.value=p.dashSize,f.totalSize.value=p.dashSize+p.gapSize,f.scale.value=p.scale}function c(f,p,b,T){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.size.value=p.size*b,f.scale.value=T*.5,p.map&&(f.map.value=p.map,e(p.map,f.uvTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,e(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function l(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.rotation.value=p.rotation,p.map&&(f.map.value=p.map,e(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,e(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function h(f,p){f.specular.value.copy(p.specular),f.shininess.value=Math.max(p.shininess,1e-4)}function m(f,p){p.gradientMap&&(f.gradientMap.value=p.gradientMap)}function u(f,p){f.metalness.value=p.metalness,p.metalnessMap&&(f.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,f.metalnessMapTransform)),f.roughness.value=p.roughness,p.roughnessMap&&(f.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,f.roughnessMapTransform)),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)}function g(f,p,b){f.ior.value=p.ior,p.diffuseRoughness>0&&(f.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),p.sheen>0&&(f.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),f.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(f.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,f.sheenColorMapTransform)),p.sheenRoughnessMap&&(f.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,f.sheenRoughnessMapTransform))),p.clearcoat>0&&(f.clearcoat.value=p.clearcoat,f.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(f.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,f.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(f.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ei&&f.clearcoatNormalScale.value.negate())),p.dispersion>0&&(f.dispersion.value=p.dispersion),p.retroreflectivity>0&&(f.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(f.iridescence.value=p.iridescence,f.iridescenceIOR.value=p.iridescenceIOR,f.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(f.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,f.iridescenceMapTransform)),p.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),p.transmission>0&&(f.transmission.value=p.transmission,f.transmissionSamplerMap.value=b.texture,f.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(f.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,f.transmissionMapTransform)),f.thickness.value=p.thickness,p.thicknessMap&&(f.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=p.attenuationDistance,f.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(f.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(f.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=p.specularIntensity,f.specularColor.value.copy(p.specularColor),p.specularColorMap&&(f.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,f.specularColorMapTransform)),p.specularIntensityMap&&(f.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,f.specularIntensityMapTransform))}function x(f,p){p.matcap&&(f.matcap.value=p.matcap)}function M(f,p){let b=t.get(p).light;f.referencePosition.value.setFromMatrixPosition(b.matrixWorld),f.nearDistance.value=b.shadow.camera.near,f.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function B_(i,t,e,n){let s={},r={};function o(b,T){let v=T.program;n.uniformBlockBinding(b,v,s[b.id])}function a(b,T){let v=s[b.id];v===void 0&&(x(b),v=c(b),s[b.id]=v,b.addEventListener("dispose",f));let C=T.program;n.updateUBOMapping(b,C);let R=t.render.frame;r[b.id]!==R&&(l(b),r[b.id]=R)}function c(b){let T=i.createBuffer(),v=b.__size,C=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,v,C),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function l(b){let T=s[b.id],v=b.uniforms,C=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let R=0,d=v.length;R<d;R++){let _=v[R];if(Array.isArray(_))for(let N=0,w=_.length;N<w;N++)h(_[N],R,N,C);else h(_,R,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(b,T,v,C){if(u(b,T,v,C)===!0){let R=b.__offset,d=b.value;if(Array.isArray(d)){let _=0;for(let N=0;N<d.length;N++){let w=d[N],F=M(w,!0);m(w,b.__data,_),_+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else m(d,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,R,b.__data)}}function m(b,T,v){typeof b=="number"||typeof b=="boolean"?T[v]=b:b.isMatrix3?(T[v]=b.elements[0],T[v+1]=b.elements[1],T[v+2]=b.elements[2],T[v+3]=0,T[v+4]=b.elements[3],T[v+5]=b.elements[4],T[v+6]=b.elements[5],T[v+7]=0,T[v+8]=b.elements[6],T[v+9]=b.elements[7],T[v+10]=b.elements[8],T[v+11]=0):ArrayBuffer.isView(b)?T.set(b.subarray(0,T.length-v),v):b.toArray(T,v)}function u(b,T,v,C){let R=b.value,d=T+"_"+v;if(Array.isArray(R)){C[d]===void 0&&(C[d]=[]);let _=C[d],N=!1;for(let w=0;w<R.length;w++)g(R[w],_,w)===!0&&(N=!0);return N}return g(R,C,d)}function g(b,T,v){if(T[v]===void 0)return typeof b=="number"||typeof b=="boolean"?T[v]=b:ArrayBuffer.isView(b)?T[v]=b.slice():T[v]=b.clone(),!0;{let C=T[v];if(typeof b=="number"||typeof b=="boolean"){if(C!==b)return T[v]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(C.equals(b)===!1)return C.copy(b),!0}}return!1}function x(b){let T=b.uniforms,v=0,C=16;for(let d=0,_=T.length;d<_;d++){let N=Array.isArray(T[d])?T[d]:[T[d]];for(let w=0,F=N.length;w<F;w++){let G=N[w],$=Array.isArray(G.value)?G.value:[G.value],O=Array.isArray(T[d])||Array.isArray(G.value),Z=v;for(let et=0,xt=$.length;et<xt;et++){let Q=$[et],rt=M(Q,O),gt=v%C,le=gt%rt.boundary,Me=gt+le;v+=le,Me!==0&&C-Me<rt.storage&&(v+=C-Me),et===0&&(Z=v),v+=rt.storage}let st=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new st((v-Z)/Float32Array.BYTES_PER_ELEMENT),G.__offset=Z}}let R=v%C;return R>0&&(v+=C-R),b.__size=v,b.__cache={},this}function M(b,T){let v={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(v.boundary=4,v.storage=4):b.isVector2?(v.boundary=8,v.storage=8):b.isVector3||b.isColor?(v.boundary=16,v.storage=12):b.isVector4?(v.boundary=16,v.storage=16):b.isMatrix3?(v.boundary=16,v.storage=48):b.isMatrix4?(v.boundary=16,v.storage=64):b.isTexture?ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(v.boundary=16,v.storage=b.byteLength):ze("WebGLRenderer: Unsupported uniform value type.",b),T===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function f(b){let T=b.target;T.removeEventListener("dispose",f),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function p(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:o,update:a,dispose:p}}var z_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ls=null;function k_(){return Ls===null&&(Ls=new Xs(z_,16,16,_r,si),Ls.name="DFG_LUT",Ls.minFilter=Bi,Ls.magFilter=Bi,Ls.wrapS=Ps,Ls.wrapT=Ps,Ls.generateMipmaps=!1,Ls.needsUpdate=!0),Ls}var $c=class{constructor(t={}){let{canvas:e=Zd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:u=!1,outputBufferType:g=Ii}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=o;let M=g,f=new Set([xc,gc,mc]),p=new Set([Ii,Ms,Do,Ks,dc,fc]),b=new Uint32Array(4),T=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},C=null,R=null,d=[],_=[],N=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ds,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,F=!1,G=null,$=null,O=null,Z=null;this._outputColorSpace=Fi;let st=0,et=0,xt=null,Q=-1,rt=null,gt=new jn,le=new jn,Me=null,tt=new Bt(0),ut=0,re=e.width,me=e.height,Ht=1,Re=null,mn=null,we=new jn(0,0,re,me),Ye=new jn(0,0,re,me),Rt=!1,en=new lr,Hn=new Hl,un=!1,Dn=!1,an=new cn,Wn=new D,Nn=new jn,Rn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},he=!1;function ln(){return xt===null?Ht:1}let P=n;function Tt(y,k){return e.getContext(y,k)}let nn,$t,it,Ee,ye,xe,A,S,q,bt,pt,Dt,wt,ot,ht,St,B,lt,j,Wt,Lt,Gt,Se;try{let y={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Ae,!1),e.addEventListener("webglcontextrestored",ke,!1),e.addEventListener("webglcontextcreationerror",Xt,!1),P===null){let k="webgl2";if(P=Tt(k,y),P===null)throw Tt(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ce()}catch(y){throw e.removeEventListener("webglcontextlost",Ae,!1),e.removeEventListener("webglcontextrestored",ke,!1),e.removeEventListener("webglcontextcreationerror",Xt,!1),Xe("WebGLRenderer: "+y.message),y}function Ce(){nn=new $g(P),nn.init(),Lt=new L_(P,nn),$t=new kg(P,nn,t,Lt),it=new I_(P,nn),$t.reversedDepthBuffer&&u&&it.buffers.depth.setReversed(!0),$=P.createFramebuffer(),O=P.createFramebuffer(),Z=P.createFramebuffer(),Ee=new tx(P),ye=new x_,xe=new D_(P,nn,it,ye,$t,Lt,Ee),A=new Jg(w),S=new nm(P),Gt=new Bg(P,S),q=new jg(P,S,Ee,Gt),bt=new nx(P,q,S,Gt,Ee),lt=new ex(P,$t,xe),ht=new Gg(ye),pt=new g_(w,A,nn,$t,Gt,ht),Dt=new O_(w,ye),wt=new v_,ot=new E_(nn),B=new Og(w,A,it,bt,x,c),St=new P_(w,bt,$t),Se=new B_(P,Ee,$t,it),j=new zg(P,nn,Ee),Wt=new Qg(P,nn,Ee),Ee.programs=pt.programs,w.capabilities=$t,w.extensions=nn,w.properties=ye,w.renderLists=wt,w.shadowMap=St,w.state=it,w.info=Ee}M!==Ii&&(N=new sx(M,e.width,e.height,a,s,r));let _t=new Pu(w,P);this.xr=_t,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let y=nn.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=nn.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return Ht},this.setPixelRatio=function(y){y!==void 0&&(Ht=y,this.setSize(re,me,!1))},this.getSize=function(y){return y.set(re,me)},this.setSize=function(y,k,W=!0){if(_t.isPresenting){ze("WebGLRenderer: Can't change size while VR device is presenting.");return}re=y,me=k,e.width=Math.floor(y*Ht),e.height=Math.floor(k*Ht),W===!0&&(e.style.width=y+"px",e.style.height=k+"px"),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,y,k)},this.getDrawingBufferSize=function(y){return y.set(re*Ht,me*Ht).floor()},this.setDrawingBufferSize=function(y,k,W){re=y,me=k,Ht=W,e.width=Math.floor(y*W),e.height=Math.floor(k*W),this.setViewport(0,0,y,k)},this.setEffects=function(y){if(M===Ii){Xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let k=0;k<y.length;k++)if(y[k].isOutputPass===!0){ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(gt)},this.getViewport=function(y){return y.copy(we)},this.setViewport=function(y,k,W,Y){y.isVector4?we.set(y.x,y.y,y.z,y.w):we.set(y,k,W,Y),it.viewport(gt.copy(we).multiplyScalar(ln()).round())},this.getScissor=function(y){return y.copy(Ye)},this.setScissor=function(y,k,W,Y){y.isVector4?Ye.set(y.x,y.y,y.z,y.w):Ye.set(y,k,W,Y),it.scissor(le.copy(Ye).multiplyScalar(ln()).round())},this.getScissorTest=function(){return Rt},this.setScissorTest=function(y){it.setScissorTest(Rt=y)},this.setOpaqueSort=function(y){Re=y},this.setTransparentSort=function(y){mn=y},this.getClearColor=function(y){return y.copy(B.getClearColor())},this.setClearColor=function(){B.setClearColor(...arguments)},this.getClearAlpha=function(){return B.getClearAlpha()},this.setClearAlpha=function(){B.setClearAlpha(...arguments)},this.clear=function(y=!0,k=!0,W=!0){let Y=0;if(y){let K=!1;if(xt!==null){let vt=xt.texture.format;K=f.has(vt)}if(K){let vt=xt.texture.type,zt=p.has(vt),Ut=B.getClearColor(),Qt=B.getClearAlpha(),_e=Ut.r,Be=Ut.g,hn=Ut.b;zt?(b[0]=_e,b[1]=Be,b[2]=hn,b[3]=Qt,P.clearBufferuiv(P.COLOR,0,b)):(T[0]=_e,T[1]=Be,T[2]=hn,T[3]=Qt,P.clearBufferiv(P.COLOR,0,T))}else Y|=P.COLOR_BUFFER_BIT}k&&(Y|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(Y|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&P.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),G=y},this.dispose=function(){e.removeEventListener("webglcontextlost",Ae,!1),e.removeEventListener("webglcontextrestored",ke,!1),e.removeEventListener("webglcontextcreationerror",Xt,!1),B.dispose(),wt.dispose(),ot.dispose(),xe.dispose(),ye.dispose(),A.dispose(),bt.dispose(),q.dispose(),Gt.dispose(),Se.dispose(),pt.dispose(),_t.dispose(),_t.removeEventListener("sessionstart",Ji),_t.removeEventListener("sessionend",X),sn.stop()};function Ae(y){y.preventDefault(),ra("WebGLRenderer: Context Lost."),F=!0}function ke(){ra("WebGLRenderer: Context Restored."),F=!1;let y=Ee.autoReset,k=St.enabled,W=St.autoUpdate,Y=St.needsUpdate,K=St.type;Ce(),Ee.autoReset=y,St.enabled=k,St.autoUpdate=W,St.needsUpdate=Y,St.type=K}function Xt(y){Xe("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Mn(y){let k=y.target;k.removeEventListener("dispose",Mn),Un(k)}function Un(y){ni(y),ye.remove(y)}function ni(y){let k=ye.get(y).programs;k!==void 0&&(k.forEach(function(W){pt.releaseProgram(W)}),y.isShaderMaterial&&pt.releaseShaderCache(y))}this.renderBufferDirect=function(y,k,W,Y,K,vt){k===null&&(k=Rn);let zt=K.isMesh&&K.matrixWorld.determinantAffine()<0,Ut=Qs(y,k,W,Y,K);it.setMaterial(Y,zt);let Qt=W.index,_e=1;if(Y.wireframe===!0){if(Qt=q.getWireframeAttribute(W),Qt===void 0)return;_e=2}let Be=W.drawRange,hn=W.attributes.position,ne=Be.start*_e,yt=(Be.start+Be.count)*_e;vt!==null&&(ne=Math.max(ne,vt.start*_e),yt=Math.min(yt,(vt.start+vt.count)*_e)),Qt!==null?(ne=Math.max(ne,0),yt=Math.min(yt,Qt.count)):hn!=null&&(ne=Math.max(ne,0),yt=Math.min(yt,hn.count));let be=yt-ne;if(be<0||be===1/0)return;Gt.setup(K,Y,Ut,W,Qt);let Te,Oe=j;if(Qt!==null&&(Te=S.get(Qt),Oe=Wt,Oe.setIndex(Te)),K.isMesh)Y.wireframe===!0?(it.setLineWidth(Y.wireframeLinewidth*ln()),Oe.setMode(P.LINES)):Oe.setMode(P.TRIANGLES);else if(K.isLine){let gn=Y.linewidth;gn===void 0&&(gn=1),it.setLineWidth(gn*ln()),K.isLineSegments?Oe.setMode(P.LINES):K.isLineLoop?Oe.setMode(P.LINE_LOOP):Oe.setMode(P.LINE_STRIP)}else K.isPoints?Oe.setMode(P.POINTS):K.isSprite&&Oe.setMode(P.TRIANGLES);if(K.isBatchedMesh)if(nn.get("WEBGL_multi_draw"))Oe.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let gn=K._multiDrawStarts,Pt=K._multiDrawCounts,ii=K._multiDrawCount,wn=Qt?S.get(Qt).bytesPerElement:1,ss=ye.get(Y).currentProgram.getUniforms();for(let Zn=0;Zn<ii;Zn++)ss.setValue(P,"_gl_DrawID",Zn),Oe.render(gn[Zn]/wn,Pt[Zn])}else if(K.isInstancedMesh)Oe.renderInstances(ne,be,K.count);else if(W.isInstancedBufferGeometry){let gn=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Pt=Math.min(W.instanceCount,gn);Oe.renderInstances(ne,be,Pt)}else Oe.render(ne,be)};function ws(y,k,W,Y){G!==null&&y.isNodeMaterial&&G.setObject(Y,y),un===!0&&ht.setState(y,W,!1),y.transparent===!0&&y.side===Mi&&y.forceSinglePass===!1?(y.side=Ei,y.needsUpdate=!0,Xn(y,k,Y),y.side=gr,y.needsUpdate=!0,Xn(y,k,Y),y.side=Mi):Xn(y,k,Y)}this.compile=function(y,k,W=null){W===null&&(W=y),G!==null&&G.renderStart(y,k,W),R=ot.get(W),R.init(k),_.push(R),W.traverseVisible(function(K){K.isLight&&K.layers.test(k.layers)&&(R.pushLight(K),K.castShadow&&R.pushShadow(K))}),y!==W&&y.traverseVisible(function(K){K.isLight&&K.layers.test(k.layers)&&(R.pushLight(K),K.castShadow&&R.pushShadow(K))}),R.setupLights(),G!==null&&G.updateLights(R.state.lightsArray),Dn=this.localClippingEnabled,un=ht.init(this.clippingPlanes,Dn),un===!0&&ht.setGlobalState(this.clippingPlanes,k),G!==null&&St.render(R.state.shadowsArray,W,k);let Y=new Set;return y.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let vt=K.material;if(vt)if(Array.isArray(vt))for(let zt=0;zt<vt.length;zt++){let Ut=vt[zt];ws(Ut,W,k,K),Y.add(Ut)}else ws(vt,W,k,K),Y.add(vt)}),R=_.pop(),G!==null&&G.renderEnd(),Y},this.compileAsync=function(y,k,W=null){let Y=this.compile(y,k,W);return new Promise(K=>{function vt(){if(Y.forEach(function(zt){let Qt=ye.get(zt).currentProgram;(Qt===void 0||Qt.isReady())&&Y.delete(zt)}),Y.size===0){K(y);return}setTimeout(vt,10)}nn.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let Ki=null;function ei(y){Ki&&Ki(y)}function Ji(){sn.stop()}function X(){sn.start()}let sn=new wf;sn.setAnimationLoop(ei),typeof self!="undefined"&&sn.setContext(self),this.setAnimationLoop=function(y){Ki=y,_t.setAnimationLoop(y),y===null?sn.stop():sn.start()},_t.addEventListener("sessionstart",Ji),_t.addEventListener("sessionend",X),this.render=function(y,k){if(k!==void 0&&k.isCamera!==!0){Xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;G!==null&&G.renderStart(y,k);let W=_t.enabled===!0&&_t.isPresenting===!0,Y=N!==null&&(xt===null||W)&&N.begin(w,xt);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),_t.enabled===!0&&_t.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(_t.cameraAutoUpdate===!0&&_t.updateCamera(k),k=_t.getCamera()),y.isScene===!0&&y.onBeforeRender(w,y,k,xt),R=ot.get(y,_.length),R.init(k),R.state.textureUnits=xe.getTextureUnits(),_.push(R),an.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?Hn.setFromArrayCamera(k):en.setFromProjectionMatrix(an,os,k.reversedDepth),Dn=this.localClippingEnabled,un=ht.init(this.clippingPlanes,Dn),C=wt.get(y,d.length),C.init(),d.push(C),this.info.render.frame++,_t.enabled===!0&&_t.isPresenting===!0){let zt=w.xr.getDepthSensingMesh();zt!==null&&Ue(zt,k,-1/0,w.sortObjects)}Ue(y,k,0,w.sortObjects),C.finish(),G!==null&&G.updateLights(R.state.lightsArray),w.sortObjects===!0&&C.sort(Re,mn),he=_t.enabled===!1||_t.isPresenting===!1||_t.hasDepthSensing()===!1,he&&B.addToRenderList(C,y),this.info.autoReset===!0&&this.info.reset(),un===!0&&ht.beginShadows();let K=R.state.shadowsArray;if(St.render(K,y,k),un===!0&&ht.endShadows(),(Y&&N.hasRenderPass())===!1){let zt=C.opaque,Ut=C.transmissive;if(R.setupLights(),k.isArrayCamera){let Qt=k.cameras;if(Ut.length>0)for(let _e=0,Be=Qt.length;_e<Be;_e++){let hn=Qt[_e];_i(zt,Ut,y,hn)}he&&B.render(y);for(let _e=0,Be=Qt.length;_e<Be;_e++){let hn=Qt[_e];Pn(C,y,hn,hn.viewport)}}else Ut.length>0&&_i(zt,Ut,y,k),he&&B.render(y),Pn(C,y,k)}xt!==null&&et===0&&(xe.updateMultisampleRenderTarget(xt),xe.updateRenderTargetMipmap(xt)),Y&&N.end(w),y.isScene===!0&&y.onAfterRender(w,y,k),Gt.resetDefaultState(),Q=-1,rt=null,_.pop(),_.length>0?(R=_[_.length-1],xe.setTextureUnits(R.state.textureUnits),un===!0&&ht.setGlobalState(w.clippingPlanes,R.state.camera)):R=null,d.pop(),d.length>0?C=d[d.length-1]:C=null,G!==null&&G.renderEnd()};function Ue(y,k,W,Y){if(y.visible===!1)return;if(y.layers.test(k.layers)){if(y.isGroup)W=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(k);else if(y.isLight)R.pushLight(y),y.castShadow&&R.pushShadow(y);else if(y.isSprite){let zt=k.isArrayCamera?Hn:en;if(!y.frustumCulled||y.intersectsFrustum(zt)){Y&&Nn.setFromMatrixPosition(y.matrixWorld).applyMatrix4(an);let Ut=bt.update(y),Qt=y.material;Qt.visible&&C.push(y,Ut,Qt,W,Nn.z,null,k)}}else if(y.isMesh||y.isLine||y.isPoints){let zt=k.isArrayCamera?Hn:en;if(!y.frustumCulled||y.intersectsFrustum(zt)){let Ut=bt.update(y),Qt=y.material;if(Y&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Nn.copy(y.boundingSphere.center)):(Ut.boundingSphere===null&&Ut.computeBoundingSphere(),Nn.copy(Ut.boundingSphere.center)),Nn.applyMatrix4(y.matrixWorld).applyMatrix4(an)),Array.isArray(Qt)){let _e=Ut.groups;for(let Be=0,hn=_e.length;Be<hn;Be++){let ne=_e[Be],yt=Qt[ne.materialIndex];yt&&yt.visible&&C.push(y,Ut,yt,W,Nn.z,ne,k)}}else Qt.visible&&C.push(y,Ut,Qt,W,Nn.z,null,k)}}}let vt=y.children;for(let zt=0,Ut=vt.length;zt<Ut;zt++)Ue(vt[zt],k,W,Y)}function Pn(y,k,W,Y){let{opaque:K,transmissive:vt,transparent:zt}=y;R.setupLightsView(W),un===!0&&ht.setGlobalState(w.clippingPlanes,W),Y&&it.viewport(gt.copy(Y)),K.length>0&&Fn(K,k,W),vt.length>0&&Fn(vt,k,W),zt.length>0&&Fn(zt,k,W),it.buffers.depth.setTest(!0),it.buffers.depth.setMask(!0),it.buffers.color.setMask(!0),it.setPolygonOffset(!1)}function _i(y,k,W,Y){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[Y.id]===void 0){let ne=nn.has("EXT_color_buffer_half_float")||nn.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[Y.id]=new Qn(1,1,{generateMipmaps:!0,type:ne?si:Ii,minFilter:Zs,samples:Math.max(4,$t.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xn.workingColorSpace})}let vt=R.state.transmissionRenderTarget[Y.id],zt=Y.viewport||gt;vt.setSize(zt.z*w.transmissionResolutionScale,zt.w*w.transmissionResolutionScale);let Ut=w.getRenderTarget(),Qt=w.getActiveCubeFace(),_e=w.getActiveMipmapLevel();w.setRenderTarget(vt),w.getClearColor(tt),ut=w.getClearAlpha(),ut<1&&w.setClearColor(16777215,.5),w.clear(),he&&B.render(W);let Be=w.toneMapping;w.toneMapping=Ds;let hn=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),R.setupLightsView(Y),un===!0&&ht.setGlobalState(w.clippingPlanes,Y),Fn(y,W,Y),xe.updateMultisampleRenderTarget(vt),xe.updateRenderTargetMipmap(vt),nn.has("WEBGL_multisampled_render_to_texture")===!1){let ne=!1;for(let yt=0,be=k.length;yt<be;yt++){let Te=k[yt],{object:Oe,geometry:gn,material:Pt,group:ii}=Te;if(Pt.side===Mi&&Oe.layers.test(Y.layers)){let wn=Pt.side;Pt.side=Ei,Pt.needsUpdate=!0,Li(Oe,W,Y,gn,Pt,ii),Pt.side=wn,Pt.needsUpdate=!0,ne=!0}}ne===!0&&(xe.updateMultisampleRenderTarget(vt),xe.updateRenderTargetMipmap(vt))}w.setRenderTarget(Ut,Qt,_e),w.setClearColor(tt,ut),hn!==void 0&&(Y.viewport=hn),w.toneMapping=Be}function Fn(y,k,W){let Y=k.isScene===!0?k.overrideMaterial:null;for(let K=0,vt=y.length;K<vt;K++){let zt=y[K],{object:Ut,geometry:Qt,group:_e}=zt,Be=zt.material;Be.allowOverride===!0&&Y!==null&&(Be=Y),Ut.layers.test(W.layers)&&Li(Ut,k,W,Qt,Be,_e)}}function Li(y,k,W,Y,K,vt){G!==null&&K.isNodeMaterial&&G.setObject(y,K),y.onBeforeRender(w,k,W,Y,K,vt),y.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),K.onBeforeRender(w,k,W,Y,y,vt),K.transparent===!0&&K.side===Mi&&K.forceSinglePass===!1?(K.side=Ei,K.needsUpdate=!0,w.renderBufferDirect(W,k,Y,K,y,vt),K.side=gr,K.needsUpdate=!0,w.renderBufferDirect(W,k,Y,K,y,vt),K.side=Mi):w.renderBufferDirect(W,k,Y,K,y,vt),y.onAfterRender(w,k,W,Y,K,vt)}function bn(y){let k=0;for(let W of y)W.texture!==null&&k++;return k}function Xn(y,k,W){k.isScene!==!0&&(k=Rn);let Y=ye.get(y),K=R.state.lights,vt=R.state.shadowsArray,zt=K.state.version,Ut=pt.getParameters(y,K.state,vt,k,W,R.state.lightProbeGridArray),Qt=pt.getProgramCacheKey(Ut),_e=Y.programs;Y.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?k.environment:null,Y.fog=k.fog;let Be=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;Y.envMap=A.get(y.envMap||Y.environment,Be),Y.envMapRotation=Y.environment!==null&&y.envMap===null?k.environmentRotation:y.envMapRotation,_e===void 0&&(y.addEventListener("dispose",Mn),_e=new Map,Y.programs=_e,Y.programVariants=new Map);let hn=_e.get(Qt);if(hn!==void 0){if(Y.currentProgram===hn&&Y.lightsStateVersion===zt)return Hr(y,Ut),hn}else Ut.uniforms=pt.getUniforms(y),G!==null&&y.isNodeMaterial&&G.build(y,W,Ut),y.onBeforeCompile(Ut,w),hn=pt.acquireProgram(Ut,Qt),_e.set(Qt,hn),Y.uniforms=Ut.uniforms;let ne=Y.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(ne.clippingPlanes=ht.uniform),Hr(y,Ut),Y.needsLights=$i(y),Y.lightsStateVersion=zt,Y.needsLights&&(ne.ambientLightColor.value=K.state.ambient,ne.lightProbe.value=K.state.probe,ne.sunLights.value=K.state.sun,ne.sunLightShadows.value=K.state.sunShadow,ne.directionalLights.value=K.state.directional,ne.directionalLightShadows.value=K.state.directionalShadow,ne.spotLights.value=K.state.spot,ne.spotLightShadows.value=K.state.spotShadow,ne.rectAreaLights.value=K.state.rectArea,ne.ltc_1.value=K.state.rectAreaLTC1,ne.ltc_2.value=K.state.rectAreaLTC2,ne.pointLights.value=K.state.point,ne.pointLightShadows.value=K.state.pointShadow,ne.hemisphereLights.value=K.state.hemi,ne.sunShadowMatrix.value=K.state.sunShadowMatrix,ne.sunShadowCascade.value=K.state.sunShadowCascade,ne.directionalShadowMatrix.value=K.state.directionalShadowMatrix,ne.spotLightMatrix.value=K.state.spotLightMatrix,ne.spotLightMap.value=K.state.spotLightMap,ne.pointShadowMatrix.value=K.state.pointShadowMatrix),Y.numLightProbeGrids=bn(R.state.lightProbeGridArray),Y.currentProgram=hn,Y.uniformsList=null,hn}function is(y,k,W,Y,K){let vt=ye.get(y),zt=vt.currentProgram.id+","+Y+","+K,Ut=vt.programVariants.get(zt);return Ut===void 0?(Ut=Xn(y,k,W),vt.programVariants.set(zt,Ut)):(vt.currentProgram=Ut,vt.uniformsList=null,vt.outputColorSpace=Y,vt.toneMapping=K),Ut}function js(y){if(y.uniformsList===null){let k=y.currentProgram.getUniforms();y.uniformsList=Lo.seqWithValue(k.seq,y.uniforms)}return y.uniformsList}function Hr(y,k){let W=ye.get(y);W.outputColorSpace=k.outputColorSpace,W.batching=k.batching,W.batchingColor=k.batchingColor,W.instancing=k.instancing,W.instancingColor=k.instancingColor,W.instancingMorph=k.instancingMorph,W.skinning=k.skinning,W.morphTargets=k.morphTargets,W.morphNormals=k.morphNormals,W.morphColors=k.morphColors,W.morphTargetsCount=k.morphTargetsCount,W.numClippingPlanes=k.numClippingPlanes,W.numIntersection=k.numClipIntersection,W.vertexAlphas=k.vertexAlphas,W.vertexTangents=k.vertexTangents,W.toneMapping=k.toneMapping}function Qs(y,k,W,Y,K){k.isScene!==!0&&(k=Rn),xe.resetTextureUnits();let vt=k.fog,zt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?k.environment:null,Ut=xt===null?w.outputColorSpace:xt.isXRRenderTarget===!0?xt.texture.colorSpace:xn.workingColorSpace,Qt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,_e=A.get(Y.envMap||zt,Qt),Be=Y.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,hn=!!W.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),ne=!!W.morphAttributes.position,yt=!!W.morphAttributes.normal,be=!!W.morphAttributes.color,Te=Ds;Y.toneMapped&&(xt===null||xt.isXRRenderTarget===!0)&&(Te=w.toneMapping);let Oe=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,gn=Oe!==void 0?Oe.length:0,Pt=ye.get(Y),ii=R.state.lights;if(un===!0&&(Dn===!0||y!==rt)){let He=y===rt&&Y.id===Q;ht.setState(Y,y,He)}let wn=!1,ss=!1;Y.version===Pt.__version?Pt.needsLights&&Pt.lightsStateVersion!==ii.state.version||K.isBatchedMesh&&Pt.batching===!1||!K.isBatchedMesh&&Pt.batching===!0||K.isBatchedMesh&&Pt.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Pt.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Pt.instancing===!1||!K.isInstancedMesh&&Pt.instancing===!0||K.isSkinnedMesh&&Pt.skinning===!1||!K.isSkinnedMesh&&Pt.skinning===!0||K.isInstancedMesh&&Pt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Pt.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Pt.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Pt.instancingMorph===!1&&K.morphTexture!==null||Pt.envMap!==_e||Y.fog===!0&&Pt.fog!==vt||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==ht.numPlanes||Pt.numIntersection!==ht.numIntersection)||Pt.vertexAlphas!==Be||Pt.vertexTangents!==hn||Pt.morphTargets!==ne||Pt.morphNormals!==yt||Pt.morphColors!==be||Pt.morphTargetsCount!==gn||Pt.numLightProbeGrids!==bn(R.state.lightProbeGridArray)?wn=!0:(Pt.outputColorSpace!==Ut||Pt.toneMapping!==Te)&&(ss=!0):(wn=!0,Pt.__version=Y.version);let Zn=Pt.currentProgram;(wn===!0||ss===!0)&&(Zn=ss===!0?is(Y,k,K,Ut,Te):Xn(Y,k,K),G&&Y.isNodeMaterial&&G.onUpdateProgram(Y,Zn,Pt));let tr=!1,We=!1,Hi=!1,Jt=Zn.getUniforms(),Jn=Pt.uniforms;if(it.useProgram(Zn.program)&&(tr=!0,We=!0,Hi=!0),Y.id!==Q&&(Q=Y.id,We=!0),tr||rt!==y){it.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),Jt.setValue(P,"projectionMatrix",y.projectionMatrix),Jt.setValue(P,"viewMatrix",y.matrixWorldInverse);let En=Jt.map.cameraPosition;En!==void 0&&En.setValue(P,Wn.setFromMatrixPosition(y.matrixWorld)),$t.logarithmicDepthBuffer&&Jt.setValue(P,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Jt.setValue(P,"isOrthographic",y.isOrthographicCamera===!0),rt!==y&&(rt=y,We=!0,Hi=!0)}if(Pt.needsLights&&(ii.state.sunShadowMap.length>0&&Jt.setValue(P,"sunShadowMap",ii.state.sunShadowMap,xe),ii.state.directionalShadowMap.length>0&&Jt.setValue(P,"directionalShadowMap",ii.state.directionalShadowMap,xe),ii.state.spotShadowMap.length>0&&Jt.setValue(P,"spotShadowMap",ii.state.spotShadowMap,xe),ii.state.pointShadowMap.length>0&&Jt.setValue(P,"pointShadowMap",ii.state.pointShadowMap,xe)),K.isSkinnedMesh){Jt.setOptional(P,K,"bindMatrix"),Jt.setOptional(P,K,"bindMatrixInverse");let He=K.skeleton;He&&(He.boneTexture===null&&He.computeBoneTexture(),Jt.setValue(P,"boneTexture",He.boneTexture,xe))}K.isBatchedMesh&&(Jt.setOptional(P,K,"batchingTexture"),Jt.setValue(P,"batchingTexture",K._matricesTexture,xe),Jt.setOptional(P,K,"batchingIdTexture"),Jt.setValue(P,"batchingIdTexture",K._indirectTexture,xe),Jt.setOptional(P,K,"batchingColorTexture"),K._colorsTexture!==null&&Jt.setValue(P,"batchingColorTexture",K._colorsTexture,xe));let ci=W.morphAttributes;if((ci.position!==void 0||ci.normal!==void 0||ci.color!==void 0)&&lt.update(K,W,Zn),(We||Pt.receiveShadow!==K.receiveShadow)&&(Pt.receiveShadow=K.receiveShadow,Jt.setValue(P,"receiveShadow",K.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&k.environment!==null&&(Jn.envMapIntensity.value=k.environmentIntensity),Jn.dfgLUT!==void 0&&(Jn.dfgLUT.value=k_()),We){if(Jt.setValue(P,"toneMappingExposure",w.toneMappingExposure),Pt.needsLights&&ds(Jn,Hi),vt&&Y.fog===!0&&Dt.refreshFogUniforms(Jn,vt),Dt.refreshMaterialUniforms(Jn,Y,Ht,me,R.state.transmissionRenderTarget[y.id]),Pt.needsLights&&Pt.numLightProbeGrids>0){let He=v,En=0;for(let oi of R.state.lightProbeGridArray)oi.texture!==null&&(He.textures[En]=oi.texture,He.min[En]=oi.boundingBox.min,He.max[En]=oi.boundingBox.max,He.resolution[En]=oi.resolution,En++);for(let oi in He)He[oi].length=En;Jn.probesSH.value=He.textures,Jn.probesMin.value=He.min,Jn.probesMax.value=He.max,Jn.probesResolution.value=He.resolution}Lo.upload(P,js(Pt),Jn,xe)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Lo.upload(P,js(Pt),Jn,xe),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Jt.setValue(P,"center",K.center),Jt.setValue(P,"modelViewMatrix",K.modelViewMatrix),Jt.setValue(P,"normalMatrix",K.normalMatrix),Jt.setValue(P,"modelMatrix",K.matrixWorld),Y.uniformsGroups!==void 0){let He=Y.uniformsGroups;for(let En=0,oi=He.length;En<oi;En++){let Wi=He[En];Se.update(Wi,Zn),Se.bind(Wi,Zn)}}return Zn}function ds(y,k){y.ambientLightColor.needsUpdate=k,y.lightProbe.needsUpdate=k,y.sunLights.needsUpdate=k,y.sunLightShadows.needsUpdate=k,y.directionalLights.needsUpdate=k,y.directionalLightShadows.needsUpdate=k,y.pointLights.needsUpdate=k,y.pointLightShadows.needsUpdate=k,y.spotLights.needsUpdate=k,y.spotLightShadows.needsUpdate=k,y.rectAreaLights.needsUpdate=k,y.hemisphereLights.needsUpdate=k}function $i(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return st},this.getActiveMipmapLevel=function(){return et},this.getRenderTarget=function(){return xt},this.setRenderTargetTextures=function(y,k,W){let Y=ye.get(y);Y.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),ye.get(y.texture).__webglTexture=k,ye.get(y.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:W,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,k){let W=ye.get(y);W.__webglFramebuffer=k,W.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(y,k=0,W=0){xt=y,st=k,et=W;let Y=null,K=!1,vt=!1;if(y){let Ut=ye.get(y);if(Ut.__useDefaultFramebuffer!==void 0){it.bindFramebuffer(P.FRAMEBUFFER,Ut.__webglFramebuffer),gt.copy(y.viewport),le.copy(y.scissor),Me=y.scissorTest,it.viewport(gt),it.scissor(le),it.setScissorTest(Me),Q=-1;return}else if(Ut.__webglFramebuffer===void 0)xe.setupRenderTarget(y);else if(Ut.__hasExternalTextures)xe.rebindTextures(y,ye.get(y.texture).__webglTexture,ye.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Be=y.depthTexture;if(Ut.__boundDepthTexture!==Be){if(Be!==null&&ye.has(Be)&&(y.width!==Be.image.width||y.height!==Be.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");xe.setupDepthRenderbuffer(y)}}let Qt=y.texture;(Qt.isData3DTexture||Qt.isDataArrayTexture||Qt.isCompressedArrayTexture)&&(vt=!0);let _e=ye.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(_e[k])?Y=_e[k][W]:Y=_e[k],K=!0):y.samples>0&&xe.useMultisampledRTT(y)===!1?Y=ye.get(y).__webglMultisampledFramebuffer:Array.isArray(_e)?Y=_e[W]:Y=_e,gt.copy(y.viewport),le.copy(y.scissor),Me=y.scissorTest}else gt.copy(we).multiplyScalar(Ht).floor(),le.copy(Ye).multiplyScalar(Ht).floor(),Me=Rt;if(W!==0&&(Y=$),it.bindFramebuffer(P.FRAMEBUFFER,Y)&&it.drawBuffers(y,Y),it.viewport(gt),it.scissor(le),it.setScissorTest(Me),K){let Ut=ye.get(y.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+k,Ut.__webglTexture,W)}else if(vt){let Ut=k;for(let Qt=0;Qt<y.textures.length;Qt++){let _e=ye.get(y.textures[Qt]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Qt,_e.__webglTexture,W,Ut)}}else if(y!==null&&W!==0){let Ut=ye.get(y.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ut.__webglTexture,W)}Q=-1};function ji(y){let k=ye.get(y);return(k.__readFormat!==y.format||k.__readType!==y.type)&&(k.__readFormat=y.format,k.__readType=y.type,k.__formatReadable=$t.textureFormatReadable(y.format),k.__typeReadable=$t.textureTypeReadable(y.type)),k}this.readRenderTargetPixels=function(y,k,W,Y,K,vt,zt,Ut=0){if(!(y&&y.isWebGLRenderTarget)){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Qt=ye.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&zt!==void 0&&(Qt=Qt[zt],Array.isArray(Qt)&&(Qt=Qt[0])),Qt){it.bindFramebuffer(P.FRAMEBUFFER,Qt);try{let _e=y.textures[Ut],Be=_e.format,hn=_e.type;y.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Ut);let ne=ji(_e);if(ne.__formatReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ne.__typeReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=y.width-Y&&W>=0&&W<=y.height-K&&P.readPixels(k,W,Y,K,Lt.convert(Be),Lt.convert(hn),vt)}finally{let _e=xt!==null?ye.get(xt).__webglFramebuffer:null;it.bindFramebuffer(P.FRAMEBUFFER,_e)}}},this.readRenderTargetPixelsAsync=async function(y,k,W,Y,K,vt,zt,Ut=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Qt=ye.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&zt!==void 0&&(Qt=Qt[zt],Array.isArray(Qt)&&(Qt=Qt[0])),Qt)if(k>=0&&k<=y.width-Y&&W>=0&&W<=y.height-K){it.bindFramebuffer(P.FRAMEBUFFER,Qt);let _e=y.textures[Ut],Be=_e.format,hn=_e.type;y.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Ut);let ne=ji(_e);if(ne.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ne.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let yt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,yt),P.bufferData(P.PIXEL_PACK_BUFFER,vt.byteLength,P.STREAM_READ),P.readPixels(k,W,Y,K,Lt.convert(Be),Lt.convert(hn),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null);let be=xt!==null?ye.get(xt).__webglFramebuffer:null;it.bindFramebuffer(P.FRAMEBUFFER,be);let Te=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Jd(P,Te,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,yt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,vt),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(yt),P.deleteSync(Te),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,k=null,W=0){let Y=Math.pow(2,-W),K=Math.floor(y.image.width*Y),vt=Math.floor(y.image.height*Y),zt=k!==null?k.x:0,Ut=k!==null?k.y:0;xe.setTexture2D(y,0),P.copyTexSubImage2D(P.TEXTURE_2D,W,0,0,zt,Ut,K,vt),it.unbindTexture()},this.copyTextureToTexture=function(y,k,W=null,Y=null,K=0,vt=0){let zt,Ut,Qt,_e,Be,hn,ne,yt,be,Te=y.isCompressedTexture?y.mipmaps[vt]:y.image;if(W!==null)zt=W.max.x-W.min.x,Ut=W.max.y-W.min.y,Qt=W.isBox3?W.max.z-W.min.z:1,_e=W.min.x,Be=W.min.y,hn=W.isBox3?W.min.z:0;else{let Jt=Math.pow(2,-K);zt=Math.floor(Te.width*Jt),Ut=Math.floor(Te.height*Jt),y.isDataArrayTexture?Qt=Te.depth:y.isData3DTexture?Qt=Math.floor(Te.depth*Jt):Qt=1,_e=0,Be=0,hn=0}Y!==null?(ne=Y.x,yt=Y.y,be=Y.z):(ne=0,yt=0,be=0);let Oe=Lt.convert(k.format),gn=Lt.convert(k.type),Pt;k.isData3DTexture?(xe.setTexture3D(k,0),Pt=P.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(xe.setTexture2DArray(k,0),Pt=P.TEXTURE_2D_ARRAY):(xe.setTexture2D(k,0),Pt=P.TEXTURE_2D),it.activeTexture(P.TEXTURE0),it.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,k.flipY),it.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),it.pixelStorei(P.UNPACK_ALIGNMENT,k.unpackAlignment);let ii=it.getParameter(P.UNPACK_ROW_LENGTH),wn=it.getParameter(P.UNPACK_IMAGE_HEIGHT),ss=it.getParameter(P.UNPACK_SKIP_PIXELS),Zn=it.getParameter(P.UNPACK_SKIP_ROWS),tr=it.getParameter(P.UNPACK_SKIP_IMAGES);it.pixelStorei(P.UNPACK_ROW_LENGTH,Te.width),it.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Te.height),it.pixelStorei(P.UNPACK_SKIP_PIXELS,_e),it.pixelStorei(P.UNPACK_SKIP_ROWS,Be),it.pixelStorei(P.UNPACK_SKIP_IMAGES,hn);let We=y.isDataArrayTexture||y.isData3DTexture,Hi=k.isDataArrayTexture||k.isData3DTexture;if(y.isDepthTexture){let Jt=ye.get(y),Jn=ye.get(k),ci=ye.get(Jt.__renderTarget),He=ye.get(Jn.__renderTarget);it.bindFramebuffer(P.READ_FRAMEBUFFER,ci.__webglFramebuffer),it.bindFramebuffer(P.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let En=0;En<Qt;En++)We&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ye.get(y).__webglTexture,K,hn+En),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ye.get(k).__webglTexture,vt,be+En)),P.blitFramebuffer(_e,Be,_e+zt,Be+Ut,ne,yt,ne+zt,yt+Ut,P.DEPTH_BUFFER_BIT,P.NEAREST);it.bindFramebuffer(P.READ_FRAMEBUFFER,null),it.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(K!==0||y.isRenderTargetTexture||ye.has(y)){let Jt=ye.get(y),Jn=ye.get(k);it.bindFramebuffer(P.READ_FRAMEBUFFER,O),it.bindFramebuffer(P.DRAW_FRAMEBUFFER,Z);for(let ci=0;ci<Qt;ci++)We?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Jt.__webglTexture,K,hn+ci):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Jt.__webglTexture,K),Hi?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Jn.__webglTexture,vt,be+ci):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Jn.__webglTexture,vt),K!==0?P.blitFramebuffer(_e,Be,_e+zt,Be+Ut,ne,yt,ne+zt,yt+Ut,P.COLOR_BUFFER_BIT,P.NEAREST):Hi?P.copyTexSubImage3D(Pt,vt,ne,yt,be+ci,_e,Be,zt,Ut):P.copyTexSubImage2D(Pt,vt,ne,yt,_e,Be,zt,Ut);it.bindFramebuffer(P.READ_FRAMEBUFFER,null),it.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Hi?y.isDataTexture||y.isData3DTexture?P.texSubImage3D(Pt,vt,ne,yt,be,zt,Ut,Qt,Oe,gn,Te.data):k.isCompressedArrayTexture?P.compressedTexSubImage3D(Pt,vt,ne,yt,be,zt,Ut,Qt,Oe,Te.data):P.texSubImage3D(Pt,vt,ne,yt,be,zt,Ut,Qt,Oe,gn,Te):y.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,vt,ne,yt,zt,Ut,Oe,gn,Te.data):y.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,vt,ne,yt,Te.width,Te.height,Oe,Te.data):P.texSubImage2D(P.TEXTURE_2D,vt,ne,yt,zt,Ut,Oe,gn,Te);it.pixelStorei(P.UNPACK_ROW_LENGTH,ii),it.pixelStorei(P.UNPACK_IMAGE_HEIGHT,wn),it.pixelStorei(P.UNPACK_SKIP_PIXELS,ss),it.pixelStorei(P.UNPACK_SKIP_ROWS,Zn),it.pixelStorei(P.UNPACK_SKIP_IMAGES,tr),vt===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&P.generateMipmap(Pt),it.unbindTexture()},this.initRenderTarget=function(y){ye.get(y).__webglFramebuffer===void 0&&xe.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?xe.setTextureCube(y,0):y.isData3DTexture?xe.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?xe.setTexture2DArray(y,0):xe.setTexture2D(y,0),it.unbindTexture()},this.resetState=function(){st=0,et=0,xt=null,it.reset(),Gt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return os}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=xn._getDrawingBufferColorSpace(t),e.unpackColorSpace=xn._getUnpackColorSpace()}};var Uf={type:"change"},Du={type:"start"},Of={type:"end"},th=new ar,Ff=new Oi,G_=Math.cos(70*ti.DEG2RAD),gi=new D,Zi=2*Math.PI,Bn={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Iu=1e-6,eh=class extends wa{constructor(t,e=null){super(t,e),this.state=Bn.NONE,this.target=new D,this.cursor=new D,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:pr.ROTATE,MIDDLE:pr.DOLLY,RIGHT:pr.PAN},this.touches={ONE:mr.ROTATE,TWO:mr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new D,this._lastQuaternion=new ui,this._lastTargetPosition=new D,this._quat=new ui().setFromUnitVectors(t.up,new D(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ys,this._sphericalDelta=new Ys,this._scale=1,this._panOffset=new D,this._rotateStart=new se,this._rotateEnd=new se,this._rotateDelta=new se,this._panStart=new se,this._panEnd=new se,this._panDelta=new se,this._dollyStart=new se,this._dollyEnd=new se,this._dollyDelta=new se,this._dollyDirection=new D,this._mouse=new se,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=H_.bind(this),this._onPointerDown=V_.bind(this),this._onPointerUp=W_.bind(this),this._onContextMenu=$_.bind(this),this._onMouseWheel=Y_.bind(this),this._onKeyDown=Z_.bind(this),this._onTouchStart=K_.bind(this),this._onTouchMove=J_.bind(this),this._onMouseDown=X_.bind(this),this._onMouseMove=q_.bind(this),this._interceptControlDown=j_.bind(this),this._interceptControlUp=Q_.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Bn.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Uf),this.update(),this.state=Bn.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;gi.copy(e).sub(this.target),gi.applyQuaternion(this._quat),this._spherical.setFromVector3(gi),this.autoRotate&&this.state===Bn.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Zi:n>Math.PI&&(n-=Zi),s<-Math.PI?s+=Zi:s>Math.PI&&(s-=Zi),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(gi.setFromSpherical(this._spherical),gi.applyQuaternion(this._quatInverse),e.copy(this.target).add(gi),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=gi.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new D(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new D(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=gi.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(th.origin.copy(this.object.position),th.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(th.direction))<G_?this.object.lookAt(this.target):(Ff.setFromNormalAndCoplanarPoint(this.object.up,this.target),th.intersectPlane(Ff,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Iu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Iu||this._lastTargetPosition.distanceToSquared(this.target)>Iu?(this.dispatchEvent(Uf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Zi/60*this.autoRotateSpeed*t:Zi/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){gi.setFromMatrixColumn(e,0),gi.multiplyScalar(-t),this._panOffset.add(gi)}_panUp(t,e){this.screenSpacePanning===!0?gi.setFromMatrixColumn(e,1):(gi.setFromMatrixColumn(e,0),gi.crossVectors(this.object.up,gi)),gi.multiplyScalar(t),this._panOffset.add(gi)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;gi.copy(s).sub(this.target);let r=gi.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Zi*this._rotateDelta.x/e.clientHeight),this._rotateUp(Zi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Zi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Zi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Zi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Zi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Zi*this._rotateDelta.x/e.clientHeight),this._rotateUp(Zi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new se,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function V_(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function H_(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function W_(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Of),this.state=Bn.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function X_(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case pr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Bn.DOLLY;break;case pr.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Bn.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Bn.ROTATE}break;case pr.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Bn.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Bn.PAN}break;default:this.state=Bn.NONE}this.state!==Bn.NONE&&this.dispatchEvent(Du)}function q_(i){switch(this.state){case Bn.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Bn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Bn.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Y_(i){this.enabled===!1||this.enableZoom===!1||this.state!==Bn.NONE||(i.preventDefault(),this.dispatchEvent(Du),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Of))}function Z_(i){this.enabled!==!1&&this._handleKeyDown(i)}function K_(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case mr.ROTATE:if(this.enableRotate===!1){this.state=Bn.NONE;break}this._handleTouchStartRotate(i),this.state=Bn.TOUCH_ROTATE;break;case mr.PAN:if(this.enablePan===!1){this.state=Bn.NONE;break}this._handleTouchStartPan(i),this.state=Bn.TOUCH_PAN;break;default:this.state=Bn.NONE}break;case 2:switch(this.touches.TWO){case mr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Bn.TOUCH_DOLLY_PAN;break;case mr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Bn.TOUCH_DOLLY_ROTATE;break;default:this.state=Bn.NONE}break;default:this.state=Bn.NONE}this.state!==Bn.NONE&&this.dispatchEvent(Du)}function J_(i){switch(this._trackPointer(i),this.state){case Bn.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Bn.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Bn.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Bn.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Bn.NONE}}function $_(i){this.enabled!==!1&&i.preventDefault()}function j_(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Q_(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function qa(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new On;c.morphTargetsRelative=a;let l=0;for(let h=0;h<i.length;++h){let m=i[h],u=0,g=0;if(e!==(m.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let x in m.attributes){if(!n.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+x+'" attribute exists among all geometries, or in none of them.'),null;r[x]===void 0&&(r[x]=[]),r[x].push(m.attributes[x]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==m.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let x in m.morphAttributes){if(!s.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(m.morphAttributes[x].length!==i[0].morphAttributes[x].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+x+'" morph attribute.'),null;o[x]===void 0&&(o[x]=[]),o[x].push(m.morphAttributes[x]),g++}if(g!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let x;if(e)x=m.index.count;else if(m.attributes.position!==void 0)x=m.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,x,h),l+=x}}if(e){let h=0,m=[];for(let u=0;u<i.length;++u){let g=i[u].index;for(let x=0;x<g.count;++x)m.push(g.getX(x)+h);h+=i[u].attributes.position.count}c.setIndex(m)}for(let h in r){let m=Bf(r[h]);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,m)}for(let h in o){let m=o[h][0].length;if(m!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<m;++u){let g=[];for(let M=0;M<o[h].length;++M)g.push(o[h][M][u]);let x=Bf(g);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(x)}}}return c}function Bf(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Xi(o,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let m=c/e;for(let u=0,g=h.count;u<g;u++)for(let x=0;x<e;x++){let M=h.getComponent(u,x);a.setComponent(u+m,x,M)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function bs(i){let t=Math.sin(i*127.1+311.7)*43758.5453;return t-Math.floor(t)}function yr(i){let t=i>>>0||1;return()=>(t=t*16807%2147483647)/2147483647}function Ya(i,t,e,n){let s=i.attributes.position.count,r=new Float32Array(s*3),o=i.attributes.position;for(let a=0;a<s;a++){let c=1+(bs(a*3.1+n+o.getY(a)*7)-.5)*e;r[a*3]=t.r*c,r[a*3+1]=t.g*c,r[a*3+2]=t.b*c}return i.setAttribute("color",new Qe(r,3)),i}function Fr(i){let t=i.index?i.toNonIndexed():i;return t.attributes.uv||t.setAttribute("uv",new Qe(new Float32Array(t.attributes.position.count*2),2)),t}function Lu(i){let t=yr(i*977+13),e=[],n=new Tn(.018,.03,.22,6,1);n.translate(0,.11,0),e.push(Ya(Fr(n),new Bt("#4A3A2E"),.2,i));let s=8;for(let o=0;o<s;o++){let a=o/(s-1),c=.27*(1-a*.86)*(.9+t()*.2),l=.2*(1-a*.35),h=new Rr(c,l,11,2,!0),m=h.attributes.position;for(let g=0;g<m.count;g++){let x=m.getY(g);if(x<l/2-.001){let M=m.getX(g),f=m.getZ(g),p=Math.atan2(f,M),b=1+(bs(p*5.3+o*17+i)-.5)*.45;m.setX(g,M*b),m.setZ(g,f*b),m.setY(g,x-(x<-l/2+.001?.035*b:0))}}h.rotateY(t()*6.28),h.translate((t()-.5)*.01,.16+a*.72+l/2,(t()-.5)*.01),h.computeVertexNormals();let u=new Bt("#2E4536").lerp(new Bt("#3D5A45"),a*.6);e.push(Ya(Fr(h),u,.22,i+o))}let r=qa(e);return r.computeBoundingSphere(),r}function zf(i){let t=yr(i*31+7),e=[],n=new Tn(.022,.04,.78,7,14);n.translate(0,.39,0);let s=n.attributes.position,r=[];for(let o=0;o<s.count;o++){let a=s.getY(o),c=Math.atan2(s.getZ(o),s.getX(o)),h=bs(Math.floor(a*26)*3.7+Math.floor((c+3.2)*1.4)*11+i)>.8||a<.05?.16:.9+bs(o+i)*.06;r.push(h,h*.985,h*.96)}n.setAttribute("color",new Qe(r,3)),e.push(Fr(n));for(let o=0;o<3;o++){let a=new Tn(.006,.012,.28,5,1);a.translate(0,.14,0),a.rotateZ(.7+t()*.3),a.rotateY(o*2.1+t()),a.translate(0,.42+o*.1,0),e.push(Ya(Fr(a),new Bt("#D9D4CA"),.2,i+o))}return qa(e)}function nh(i,t,e,n,s){let r=yr(i*53+3),o=[];for(let a=0;a<t;a++){let c=new wo(n*(.7+r()*.45),1),l=c.attributes.position;for(let u=0;u<l.count;u++){let g=1+(bs(l.getX(u)*13+l.getY(u)*7+l.getZ(u)*5+a+i)-.5)*.35;l.setXYZ(u,l.getX(u)*g,l.getY(u)*g*.9,l.getZ(u)*g)}let h=r()*6.28,m=e*Math.sqrt(r());c.translate(Math.cos(h)*m,s+r()*e*1.3,Math.sin(h)*m),c.computeVertexNormals(),o.push(Ya(Fr(c),new Bt(1,1,1),.25,i+a))}return qa(o)}function kf(){let i=new wi(.075,.2,1,3),t=i.attributes.position;for(let e=0;e<t.count;e++){let n=(t.getY(e)+.1)/.2;t.setX(e,t.getX(e)*(1-n*.85)),t.setZ(e,n*n*.05),t.setY(e,n*.2)}return i.computeVertexNormals(),i}function Nu(i,t,e,n,s){let r=[],o=[],a=yr(n);for(let l=0;l<=s;l++){let h=l/s*Math.PI*2,m=Math.sin(h*3+n)*.5+Math.sin(h*7.3+n*2)*.3,u=(l%2?.35:1)*(.6+a()*.6),g=t+m*e+u*e*.9,x=Math.cos(h)*i,M=Math.sin(h)*i;r.push(x,-4,M,x,g,M)}for(let l=0;l<s;l++){let h=l*2;o.push(h,h+1,h+2,h+1,h+3,h+2)}let c=new On;return c.setAttribute("position",new Qe(r,3)),c.setIndex(o),c.computeVertexNormals(),c}function Gf(i){let t=yr(i*71+5),e=[],n=new D(0,1,0),s=new Bt("#E4E8EC"),r=new Bt("#6E655E"),o=new Bt("#F4F6F8"),a=(l,h,m,u,g)=>{let x=new D().subVectors(h,l),M=x.length(),f=new Tn(u,m,M,5,1,!0);f.translate(0,M/2,0);let p=new D().copy(x).normalize(),b=new D().crossVectors(n,p),T=Math.acos(ti.clamp(n.dot(p),-1,1));b.lengthSq()>1e-8&&f.applyMatrix4(new cn().makeRotationAxis(b.normalize(),T)),f.translate(l.x,l.y,l.z);let v=f.attributes.position,C=[];for(let R=0;R<v.count;R++){let d=ti.clamp((v.getY(R)-l.y)/Math.max(.001,h.y-l.y+.001),0,1),_=g.clone().lerp(s,.35+d*.6);C.push(_.r,_.g,_.b)}f.setAttribute("color",new Qe(C,3)),e.push(Fr(f))},c=4;for(let l=0;l<c;l++){let h=l/c*Math.PI*2+t()*.6,m=new D(0,.46+l*.05,0),u=new D(Math.cos(h)*.2,.86+t()*.1,Math.sin(h)*.2);a(m,u,.011,.004,r);for(let g=0;g<9;g++){let x=.25+g/9*.7,M=new D().lerpVectors(m,u,x),f=h+(t()-.5)*2.2,p=.09+t()*.1,b=new D(M.x+Math.cos(f)*p,M.y+.03+t()*.09,M.z+Math.sin(f)*p);a(M,b,.0045,.0015,r);let T=new D(b.x+Math.cos(f)*.03,b.y-.08-t()*.06,b.z+Math.sin(f)*.03);if(a(b,T,.0016,8e-4,r),g%3===1){let v=new wo(.018+t()*.012,0);v.scale(1.4,.6,1.4),v.translate(M.x,M.y+.012,M.z),e.push(Ya(Fr(v),o,.04,g))}}}return qa(e)}var tv=i=>i<=0?0:i>=1?1:i*i*(3-2*i),Or=(i,t,e)=>tv((i-t)/(e-t));function Vf(i,t){let e={crane:new Kt({color:new Bt("#FFC014"),roughness:.45,metalness:.25}),cab:new Kt({color:new Bt("#ECEBE6"),roughness:.35,metalness:.2}),dark:new Kt({color:new Bt("#26282C"),roughness:.6,metalness:.3}),tyre:new Kt({color:new Bt("#1C1D20"),roughness:.9}),rim:new Kt({color:new Bt("#B9BDC3"),roughness:.3,metalness:.8}),glass:new Kt({color:new Bt("#3A4A58"),roughness:.05,metalness:.7}),bed:new Kt({color:new Bt("#6F7378"),roughness:.7,metalness:.3}),light:new Kt({color:new Bt("#FFF6DC"),emissive:new Bt("#FFE7B0"),emissiveIntensity:.6}),stripe:new Kt({color:new Bt("#D9442E"),roughness:.6}),cable:new Kt({color:new Bt("#2A2A2A"),roughness:.6})},n=(d,_,N,w,F,G,$,O)=>{let Z=new Fe(new Pe(d,_,N),$);return Z.position.set(w,F,G),Z.castShadow=Z.receiveShadow=!0,(O||r).add(Z),Z},s=new je,r=new je;s.add(r),n(1,.28,8.2,0,.82,-.2,e.dark),n(2.35,1.45,1.75,0,1.75,3.25,e.cab),n(2.35,.35,1.85,0,1,3.3,e.dark),n(2.2,.62,.05,0,2.05,4.14,e.glass),n(.05,.5,1,1.18,2.1,3.35,e.glass),n(.05,.5,1,-1.18,2.1,3.35,e.glass),n(2,.32,.06,0,1.25,4.16,e.dark),n(2.45,.22,.25,0,.82,4.2,e.dark),n(.3,.14,.05,-.85,1.12,4.18,e.light),n(.3,.14,.05,.85,1.12,4.18,e.light),n(2.35,.08,1.75,0,2.5,3.25,e.crane),n(.06,.3,.2,1.3,2.2,3.9,e.dark),n(.06,.3,.2,-1.3,2.2,3.9,e.dark),n(2.4,.16,5.7,0,1.22,-1.55,e.bed);for(let d of[-1,1])n(.06,.42,5.7,d*1.17,1.5,-1.55,e.bed);n(2.4,.42,.06,0,1.5,-4.38,e.bed),n(2.4,.06,.06,0,1.72,-4.38,e.stripe);let o=[];for(let d of[3.2,-2.1,-3.45])for(let _ of[-1,1]){let N=new je;N.position.set(_*1.05,.52,d);let w=new Fe(new Tn(.52,.52,.36,18),e.tyre);w.rotation.z=Math.PI/2,w.castShadow=!0;let F=new Fe(new Tn(.28,.28,.38,10),e.rim);F.rotation.z=Math.PI/2,N.add(w,F),r.add(N),o.push(N)}let a=[];for(let d=0;d<2;d++){let _=new je;_.position.set(0,1.3,-.6-d*1.6);let N=new Fe(new Pe(1.2,.14,1),e.bed);N.position.y=.07,N.castShadow=!0;let w=new Fe(new Pe(1.15,.95,.95),i);w.position.y=.62,w.castShadow=!0;let F=new Fe(new Pe(1.2,1,1),t);F.position.y=.62,_.add(N,w,F),r.add(_),a.push(_)}let c=[];for(let d of[-1,1]){let _=new je;_.position.set(0,.9,1.95);let N=new Fe(new Pe(1.3,.2,.24),e.crane);N.position.x=d*.65,N.castShadow=!0;let w=new Fe(new Pe(.14,.9,.14),e.crane);w.position.set(d*1.25,-.45,0);let F=new Fe(new Pe(.42,.06,.42),e.dark);F.position.set(d*1.25,-.88,0);let G=new Fe(new Pe(.32,.21,.05),e.stripe);G.position.set(d*1.2,0,.13),_.add(N,w,F,G),_.userData.sx=d,_.userData.leg=w,_.userData.pad=F,r.add(_),c.push(_)}let l=new je;l.position.set(0,1.35,2.15),r.add(l),n(.9,.35,.9,0,.17,0,e.crane,l);let h=new Fe(new Tn(.2,.26,1.3,14),e.crane);h.position.y=.95,h.castShadow=!0,l.add(h);let m=new je;m.position.set(0,1.55,0),l.add(m);let u=new Fe(new Pe(.26,.3,3.6),e.crane);u.position.z=-1.8,u.castShadow=!0,m.add(u);let g=new je;g.position.z=-3.4,m.add(g);let x=new Fe(new Pe(.18,.2,1.6),e.crane);x.position.z=-.6,x.castShadow=!0,g.add(x);let M=new je;M.position.z=-1.4,g.add(M);let f=new je;M.add(f);let p=new Fe(new Pe(.025,1,.025),e.cable);f.add(p);let b=new Fe(new Pe(.16,.22,.12),e.dark);f.add(b);let T=new Fe(new Tn(.06,.06,1.2,8),e.rim);T.castShadow=!0,l.add(T);function v(d,_,N,w,F,G){s.visible=d>.001&&_<.999;let $=1-Or(d,0,.65)+Or(_,.4,1),O=F-$*(F-G);s.position.z=O,o.forEach(tt=>tt.rotation.x=-O/.52);let Z=Or(d,.65,1)*(1-Or(_,0,.4));c.forEach(tt=>{let ut=Or(Z,0,.5);tt.position.x=tt.userData.sx*.95*ut,tt.userData.leg.scale.y=.2+.8*Or(Z,.3,.6),tt.userData.leg.position.y=-.45*tt.userData.leg.scale.y,tt.userData.pad.position.y=-.9*tt.userData.leg.scale.y+.02});let st=N-Math.floor(N),et=.5-.5*Math.cos(st*Math.PI*2),xt=Or(Z,.4,1),Q=ti.degToRad(C(0,C(15,95,et),xt)),rt=ti.degToRad(C(3,34+6*Math.sin(st*Math.PI*2),xt)),gt=.45*xt*et;l.rotation.y=Q,m.rotation.x=rt,g.position.z=-3.4-gt,T.position.set(0,1.1+Math.sin(rt)*.6,-.55),T.rotation.x=-.6+rt*.7,f.rotation.x=-rt;let le=1.35+1.55+Math.sin(rt)*(3.4+gt+1.4),Me=C(.35,Math.max(.6,le-(et>.5?1.6:2.4)),xt);p.scale.y=Me,p.position.y=-Me/2,b.position.y=-Me-.08,a.forEach((tt,ut)=>tt.visible=ut<w)}let C=(d,_,N)=>d+(_-d)*N,R=new ki;return{group:s,pose:v,boxes(){return s.updateMatrixWorld(!0),{all:new ki().setFromObject(s),boom:R.setFromObject(m).clone()}}}}var Br=(i,t,e)=>i+(t-i)*e,ih=i=>i<0?0:i>1?1:i,Gn=i=>(i=ih(i),i*i*(3-2*i)),Sn=(i,t,e)=>ih((i-t)/(e-t)),fn=i=>new Bt(i),ev=new D(0,-1,0);function Hf(){let i=new je;i.name="life";let t=new bo(.5,1,4,10),e=new Pi(.5,14,10),n=new Tn(.5,.43,1,10,1),s=160,r=new Kt({color:16777215,roughness:.82}),o=new yi(t,r,s),a=new yi(e,r,s),c=new yi(n,r,s);[o,a,c].forEach(E=>{E.instanceMatrix.setUsage(Ga),E.frustumCulled=!1,E.castShadow=!0,E.receiveShadow=!0,E.count=0}),i.add(o,a,c);let l={cap:[],sph:[],cyl:[]},h=new cn,m=new cn,u=new ui,g=new cn().makeScale(0,0,0),x=null;function M(E,I,U,J,mt,kt){let Ft={node:I,off:new D(...U),scl:new D(...J),rot:kt?new qi(...kt):null,color:fn(mt),idx:l[E].length,kind:E,owner:x};return l[E].push(Ft),Ft}let f=(E,I,U,J)=>{let mt=new qn;return mt.position.set(I||0,U||0,J||0),E.add(mt),mt};function p(E,I,U,J){let mt=new qn;mt.name=E,i.add(mt),x=mt;let kt=!!U.kid,Ft=!!U.female,fe=I*U.leg,ft=I*U.head,ge=I*U.neck,Ne=I-fe-ge-1.02*ft,Ie=I*(kt?.2:Ft?.185:.205),on=I*(kt?.13:.12),pn=f(mt,0,fe,0),yn=f(pn,0,0,0);M("sph",pn,[0,.012*I,0],[Ie*.94,.13*I,on*1.04],J.bottom),M("cap",yn,[0,(Ne+.03*I)/2,0],[Ie,(Ne-.03*I)/2,on],J.top),M("cap",yn,[0,Ne+ge*.4,0],[.062*I,(ge+.05*I)/2,.062*I],J.skin);let Ze=f(yn,0,Ne+ge+ft/2,0);Ze.rotation.order="YXZ",M("sph",Ze,[0,0,0],[ft*.95,ft*1.04,ft],J.skin),J.hat?M("sph",Ze,[0,ft*.18,-ft*.02],[ft*1.08,ft*.78,ft*1.08],J.hat):(M("sph",Ze,[0,ft*.14,-ft*.07],[ft*1.02,ft*.82,ft*1.07],J.hair),Ft&&M("cap",Ze,[0,-ft*.25,-ft*.34],[ft*.8,ft*.38,ft*.4],J.hair)),M("sph",Ze,[0,-ft*.06,ft*.48],[ft*.13,ft*.16,ft*.14],J.skin);for(let Je of[-1,1])M("sph",Ze,[Je*ft*.17,ft*.06,ft*.43],[ft*.1,ft*.1,ft*.06],"#2A2220");let Ke=U.arm||1,De=.19*I*Ke,L=.155*I*Ke,z=.045*I*Ke,H=I*(kt?.064:.058),V=H*.84,Ct=[],qt=[];for(let Je of[-1,1]){let Et=f(yn,Je*(Ie*.42+H*.3),Ne*.87,0);M("sph",Et,[0,0,0],[H*1.15,H*1.15,H*1.15],J.top),M("cyl",Et,[0,-De/2,0],[H,De,H],J.top);let It=f(Et,0,-De,0);M("sph",It,[0,0,0],[V*1.12,V*1.12,V*1.12],J.top),M("cyl",It,[0,-L/2,0],[V,L,V],J.sleeve||J.top),M("sph",It,[0,-(L+z),0],[.032*I*Ke,.095*I*Ke,.052*I*Ke],J.skin),Ct.push(Et),qt.push(It)}let Vt=fe*.5,dt=.04*I,ct=fe-Vt-dt,at=I*(kt?.1:.09),te=at*.74,ie=[],nt=[],Yt=[];for(let Je of[-1,1]){let Et=f(pn,Je*I*.053,0,0);M("cyl",Et,[0,-Vt/2,0],[at,Vt,at],J.bottom);let It=f(Et,0,-Vt,0);M("sph",It,[0,0,0],[te*1.12,te*1.12,te*1.12],J.bottom),M("cyl",It,[0,-ct/2,0],[te,ct,te],J.bottom);let de=f(It,0,-ct,0),Ot=.055*I;M("sph",de,[0,-dt+Ot/2,.035*I],[.062*I,Ot,.16*I],J.shoe),ie.push(Et),nt.push(It),Yt.push(de)}return{root:mt,hips:pn,torso:yn,head:Ze,sh:Ct,el:qt,hip:ie,knee:nt,ank:Yt,H:I,legL:fe,torsoL:Ne,neckL:ge,headD:ft,tw:Ie,td:on,U:De,F:L,G:L+z,T:Vt,Sn:ct,ankleH:dt,kid:kt,name:E,homeY:fe}}function b(){let E=new qn;E.name="dog",i.add(E),x=E;let I=f(E,0,.36,0),U="#C9974F",J="#8E6532",mt=[];M("cap",I,[0,0,0],[.25,.3,.23],U,[Math.PI/2,0,0]),M("cap",I,[0,.07,.25],[.15,.12,.13],U,[.9,0,0]);let kt=f(I,0,.16,.36);M("sph",kt,[0,0,0],[.2,.19,.21],U),M("cap",kt,[0,-.01,.11],[.1,.07,.09],U,[Math.PI/2,0,0]),M("sph",kt,[0,.005,.2],[.045,.04,.04],"#1E1A17");for(let ge of[-1,1])M("sph",kt,[ge*.09,-.02,-.01],[.05,.13,.08],J,[0,0,ge*.2]),mt.push(M("sph",kt,[ge*.05,.04,.08],[.025,.025,.02],"#1E1A17"));let Ft=f(kt,0,-.045,.04);M("cap",Ft,[0,0,.07],[.08,.06,.05],U,[Math.PI/2,0,0]);let fe=[];for(let[ge,Ne]of[[-.08,.22],[.08,.22],[-.08,-.2],[.08,-.2]]){let Ie=f(I,ge,-.02,Ne);M("cap",Ie,[0,-.17,0],[.075,.17,.075],U),M("sph",Ie,[0,-.325,.02],[.08,.05,.1],U),fe.push(Ie)}let ft=f(I,0,.06,-.33);return M("cap",ft,[0,.12,-.04],[.06,.13,.06],U,[-.6,0,0]),{root:E,body:I,head:kt,jaw:Ft,legs:fe,tail:ft,eyes:mt}}let T={dad:p("dad",1.75,{leg:.48,head:.145,neck:.035},{top:"#3D5873",bottom:"#2E3137",skin:"#E2B896",hair:"#4A3528",shoe:"#2A2420"}),mom:p("mom",1.65,{leg:.48,head:.145,neck:.035,female:!0},{top:"#C66B4B",bottom:"#3A3F47",skin:"#EAC4A2",hair:"#6B4430",shoe:"#2A2420"}),kid1:p("kid1",1.3,{leg:.46,head:.17,neck:.03,kid:!0},{top:"#FFC014",bottom:"#33506B",skin:"#EBC6A5",hair:"#7A5636",shoe:"#C23C2A"}),kid2:p("kid2",1,{leg:.42,head:.2,neck:.03,kid:!0,female:!0,arm:.97},{top:"#3E8C86",bottom:"#5B4E7A",skin:"#EBC6A5",hair:"#9A6B3F",shoe:"#F2EEE6"})},v=b(),C=[T.dad,T.mom,T.kid1,T.kid2];for(let E of["cap","sph","cyl"]){let I={cap:o,sph:a,cyl:c}[E];I.count=l[E].length,l[E].forEach(U=>I.setColorAt(U.idx,U.color))}let R=[];C.forEach((E,I)=>{let U=l.sph.find(J=>J.node===E.head&&J.off.y>.1*E.headD);U&&R.push({p:U,base:U.color.clone(),hat:fn(["#B7392C","#E9E1D2","#2E6E8E","#D94E7A"][I])})});let d={wood:new Kt({color:fn("#9B7350"),roughness:.8}),cushion:new Kt({color:fn("#D8D2C6"),roughness:.95}),plaid1:new Kt({color:fn("#B6463A"),roughness:.95}),plaid2:new Kt({color:fn("#D9C39A"),roughness:.95}),mug:new Kt({color:fn("#F2EEE6"),roughness:.5}),snow:new Kt({color:fn("#F4F6F8"),roughness:.9}),carrot:new Kt({color:fn("#E2772C"),roughness:.7}),coal:new Kt({color:fn("#222222"),roughness:.8}),stick:new Kt({color:fn("#5A4232"),roughness:.9}),soil:new Kt({color:fn("#4E3B2C"),roughness:1}),pot:new Kt({color:fn("#B8653F"),roughness:.85}),green:new Kt({color:fn("#5E8F3E"),roughness:.9}),can:new Kt({color:fn("#3E8C86"),roughness:.5,metalness:.3}),kite:new Kt({color:fn("#E8473A"),roughness:.6,side:Mi}),kite2:new Kt({color:fn("#FFC014"),roughness:.6,side:Mi}),ribbon:new Kt({color:fn("#3E8CC9"),roughness:.6,side:Mi}),frame:new Kt({color:fn("#2B2D31"),roughness:.5,metalness:.4}),steel:new Kt({color:fn("#B9BDC2"),roughness:.35,metalness:.8}),lounger:new Kt({color:fn("#EDE6D8"),roughness:.9}),book:new Kt({color:fn("#2E6E8E"),roughness:.8}),page:new Kt({color:fn("#F7F3EA"),roughness:.9,side:Mi}),grill:new Kt({color:fn("#1F2124"),roughness:.45,metalness:.5}),coals:new Kt({color:fn("#3A1A10"),emissive:fn("#FF6A2A"),emissiveIntensity:.8}),sausage:new Kt({color:fn("#9E4A2C"),roughness:.55}),frisbee:new Kt({color:fn("#FF5A3C"),roughness:.5}),glass:new Kt({color:fn("#1B1D20"),roughness:.1,metalness:.6}),drink:new Kt({color:fn("#F2C25B"),roughness:.2,transparent:!0,opacity:.85})},_=(E,I,U,J,mt,kt)=>{let Ft=new Fe(E,I);return Ft.position.set(J||0,mt||0,kt||0),Ft.castShadow=Ft.receiveShadow=!0,(U||i).add(Ft),Ft},N=new Pe(1,1,1),w={winter:new je,spring:new je,summer:new je};Object.values(w).forEach(E=>{E.visible=!1,i.add(E)});let F=w.winter,G=new je;F.add(G);let $=.44;_(new Pe(1.9,.2,.8),d.wood,G,0,.2,0),_(new Pe(1.7,.14,.66),d.cushion,G,0,.37,.05),_(new Pe(1.9,.62,.14),d.wood,G,0,.51,-.33),_(new Pe(1.7,.36,.12),d.cushion,G,0,.62,-.21).rotation.x=-.12;for(let E of[-1,1])_(new Pe(.12,.5,.8),d.wood,G,E*.9,.35,0),_(new Pe(.08,.1,.08),d.wood,G,E*.85,.05,.3);let O=12,Z=9,st=[0,1].map(E=>{let I=new On;I.setAttribute("position",new Qe(new Float32Array(O*Z*3),3));let U=[];for(let mt=0;mt<O-1;mt++)for(let kt=0;kt<Z-1;kt++){let Ft=mt*Z+kt;U.push(Ft,Ft+Z,Ft+1,Ft+1,Ft+Z,Ft+Z+1)}I.setIndex(U);let J=new Fe(I,new Kt({color:fn(E?"#D9C39A":"#B6463A"),roughness:.95,side:Mi}));return J.castShadow=J.receiveShadow=!0,J.frustumCulled=!1,F.add(J),J}),et=[new D,new D,new D,new D];function xt(E,I,U,J,mt){let kt=E.geometry.attributes.position.array,Ft=I[0].distanceTo(I[1]),fe=I[1].distanceTo(I[2]),ft=Ft+fe;for(let ge=0;ge<O;ge++){let Ne=ge/(O-1)*ft,Ie=Ne<Ft?et[3].lerpVectors(I[0],I[1],Ne/Ft):et[3].lerpVectors(I[1],I[2],(Ne-Ft)/fe);for(let on=0;on<Z;on++){let pn=on/(Z-1)*2-1,yn=Math.max(0,Math.abs(pn)-.45)/.55,Ze=(ge*Z+on)*3;kt[Ze]=Ie.x+U.x*pn*J*.5*(1-yn*.25),kt[Ze+1]=Ie.y-yn*yn*mt+Math.cos(pn*3.1)*.012,kt[Ze+2]=Ie.z+U.z*pn*J*.5*(1-yn*.25)}}E.geometry.attributes.position.needsUpdate=!0,E.geometry.computeVertexNormals()}let Q=[0,1].map(()=>{let E=new je;return F.add(E),_(new Tn(.042,.038,.1,12),d.mug,E),_(new Tn(.036,.036,.005,12),d.coal,E,0,.046,0),E}),rt=new je;F.add(rt),[[.42,.42],[.31,1.06],[.22,1.52]].forEach(([E,I])=>_(new Pi(E,18,12),d.snow,rt,0,I,0)),_(new Rr(.045,.2,8),d.carrot,rt,0,1.52,.29).rotation.x=Math.PI/2;for(let E of[-1,1])_(new Pi(.028,6,5),d.coal,rt,E*.08,1.6,.19);for(let E of[-1,1]){let I=_(new Tn(.015,.02,.6,5),d.stick,rt,E*.48,1.2,0);I.rotation.z=E*1}_(new Tn(.24,.26,.07,14),d.plaid1,rt,0,1.33,0);let gt=_(new Pi(.065,10,8),d.snow,F),le=[0,1,2].map(()=>_(new Pi(.09,10,7),d.snow,F)),Me=w.spring,tt=new je;Me.add(tt),_(new Pe(2.2,.16,.6),d.soil,tt,0,.08,0),_(new Pe(2.3,.18,.08),d.wood,tt,0,.09,.34),_(new Pe(2.3,.18,.08),d.wood,tt,0,.09,-.34);for(let E of[-1,1])_(new Pe(.08,.18,.6),d.wood,tt,E*1.11,.09,0);let ut=["#F2C14E","#E85D75","#FFFFFF","#B57BD6","#F28C38"],re=new yi(new Pi(.045,8,6),new Kt({color:16777215,roughness:.7}),30),me=new yi(new Tn(.008,.01,.16,4),d.green,30);{let E=new qn;for(let I=0;I<30;I++){let U=-1+I%6*.17+I*37%7*.01,J=-.2+Math.floor(I/6)*.1;E.position.set(U,.24,J),E.scale.setScalar(.8+I*13%5*.1),E.updateMatrix(),re.setMatrixAt(I,E.matrix),re.setColorAt(I,fn(ut[I%ut.length])),E.position.set(U,.16,J),E.scale.setScalar(1),E.updateMatrix(),me.setMatrixAt(I,E.matrix)}tt.add(re,me)}let Ht=new Tn(.075,.055,.12,10),Re=[];for(let E=0;E<3;E++){let I=_(Ht,d.pot,Me);_(new Pi(.07,8,6),d.green,I,0,.09,0),Re.push(I)}let mn=new je;Me.add(mn),_(new Pi(.06,8,6),d.green,mn,0,.07,0),_(new Pi(.035,8,6),new Kt({color:fn("#E85D75"),roughness:.7}),mn,.02,.13,.01),_(new Tn(.05,.04,.05,8),d.soil,mn,0,.02,0);let we=new je;Me.add(we),_(new Tn(.1,.11,.22,12),d.can,we,0,.11,0),_(new Tn(.012,.018,.3,6),d.can,we,.17,.2,0).rotation.z=-.9;{let E=_(new Pe(.02,.03,.16),d.can,we,0,.25,0);E.rotation.z=0}let Ye=new je;Me.add(Ye),_(new Tn(.016,.018,.11,8),d.wood,Ye,0,0,0),_(new Pe(.065,.12,.012),d.steel,Ye,0,-.115,0);let Rt=new je;Me.add(Rt);{let E=new On;E.setAttribute("position",new Qe([0,.5,0,-.38,0,0,0,-.75,0,0,.5,0,0,-.75,0,.38,0,0],3)),E.computeVertexNormals(),Rt.add(new Fe(E,d.kite));let I=new On;I.setAttribute("position",new Qe([0,.5,.01,.38,0,.01,0,0,.01,0,0,.01,-.38,0,.01,0,-.75,.01],3)),I.computeVertexNormals(),Rt.add(new Fe(I,d.kite2))}let en=[];for(let E=0;E<2;E++){let I=new wi(.07,1.8,1,10);I.translate(0,-.9,0);let U=new Fe(I,E?d.kite2:d.ribbon);Me.add(U),en.push(U),I.userData.base=I.attributes.position.array.slice()}let Hn=14,un=new da(new On().setAttribute("position",new Qe(new Float32Array(Hn*3),3)),new So({color:16119285,transparent:!0,opacity:.85}));un.frustumCulled=!1,Me.add(un);let Dn=w.summer,an=new je;Dn.add(an);let Wn=.4,Nn=.86;_(new Pe(.62,.07,1.2),d.lounger,an,0,Wn-.035,.35);{let I=_(new Pe(.62,.07,.85),d.lounger,an);I.rotation.x=Nn,I.position.set(0,Wn-.035+Math.sin(Nn)*.85/2,-.25-Math.cos(Nn)*.85/2)}for(let[E,I,U]of[[-.27,.9,Wn-.07],[.27,.9,Wn-.07],[-.27,-.2,Wn-.07],[.27,-.2,Wn-.07]])_(new Pe(.05,U,.05),d.frame,an,E,U/2,I);for(let E of[-.27,.27]){let I=_(new Pe(.04,.04,.66),d.frame,an,E,.3,-.52);I.rotation.x=-.55}let Rn=new je;Dn.add(Rn),_(new Tn(.24,.24,.04,16),d.wood,Rn,0,.5,0),_(new Tn(.03,.04,.5,8),d.frame,Rn,0,.25,0),_(new Tn(.04,.035,.14,10),d.drink,Rn,.06,.59,0);let he=new je;Dn.add(he);for(let E of[-1,1])_(new Tn(.024,.024,.008,12),d.glass,he,E*.034,0,0).rotation.x=Math.PI/2;_(new Pe(.03,.006,.006),d.glass,he,0,.004,0);let ln=new je;Dn.add(ln);let P=.15,Tt=.22,nn=.22;for(let E of[-1,1]){let I=new je;ln.add(I),I.rotation.y=-E*nn,_(new Pe(P,Tt,.006),d.book,I,E*P/2,0,-.012),_(new Pe(P-.008,Tt-.01,.016),d.page,I,E*(P/2-.004),0,0)}let $t=new je;ln.add($t),_(new wi(P-.01,Tt-.012),d.page,$t,(P-.01)/2,0,0);let it=new je;Dn.add(it),_(new Pe(.75,.28,.45),d.grill,it,0,.82,0),_(new Pe(.7,.03,.4),d.coals,it,0,.95,0);{let E=_(new Pe(.75,.42,.04),d.grill,it,0,1.12,.3);E.rotation.x=.55}for(let[E,I]of[[-.32,.18],[.32,.18],[-.32,-.18],[.32,-.18]])_(new Pe(.04,.7,.04),d.grill,it,E,.35,I);_(new Pe(.75,.02,.4),d.grill,it,0,.3,0);let Ee=[0,1,2,3].map(E=>{let I=_(new bo(.018,.11,3,6),d.sausage,Dn);return I.userData.i=E,I}),ye=new je;Dn.add(ye);for(let E of[-1,1]){let I=_(new Pe(.012,.006,.34),d.steel,ye,E*.012,0,.17);I.rotation.y=-E*.035}let xe=_(new Tn(.12,.11,.028,18),d.frisbee,Dn),A=new je;A.name="car",i.add(A);let S=new Kt({color:fn("#6F8C9E"),roughness:.38,metalness:.35}),q=new Kt({color:fn("#1E2730"),roughness:.08,metalness:.6}),bt=new Kt({color:fn("#24262A"),roughness:.8}),pt=new Kt({color:fn("#FFF4D8"),emissive:fn("#FFE9B8"),emissiveIntensity:.4}),Dt=new Kt({color:fn("#B3261E"),roughness:.4});_(new Pe(1.72,.55,3.95),S,A,0,.55,0),_(new Pe(1.74,.16,3.99),bt,A,0,.32,0);{let E=_(new Pe(1.6,.06,1.05),S,A,0,.85,1.35);E.rotation.x=.12}_(new Pe(1.56,.5,2.15),q,A,0,1.06,-.45),_(new Pe(1.6,.07,2),S,A,0,1.33,-.52);for(let E of[-1,1])_(new Pe(.06,.5,.08),S,A,E*.79,1.06,.62),_(new Pe(.06,.5,.1),S,A,E*.79,1.06,-.4),_(new Pe(.06,.5,.12),S,A,E*.79,1.06,-1.48),_(new Pe(.3,.12,.04),pt,A,E*.6,.66,1.98),_(new Pe(.28,.12,.04),Dt,A,E*.62,.72,-1.98);let wt=[];for(let[E,I]of[[-.8,1.25],[.8,1.25],[-.8,-1.25],[.8,-1.25]]){let U=new je;U.position.set(E,.32,I),A.add(U),wt.push(U);let J=_(new Tn(.32,.32,.22,16),bt,U);J.rotation.z=Math.PI/2;let mt=_(new Tn(.17,.17,.23,10),d.steel,U);mt.rotation.z=Math.PI/2}A.visible=!1;let ot=(()=>{let E=document.createElement("canvas");E.width=E.height=32;let I=E.getContext("2d"),U=I.createRadialGradient(16,16,0,16,16,16);return U.addColorStop(0,"rgba(255,255,255,0.9)"),U.addColorStop(1,"rgba(255,255,255,0)"),I.fillStyle=U,I.fillRect(0,0,32,32),new hr(E)})();function ht(E,I,U,J){let mt=new On;mt.setAttribute("position",new Qe(new Float32Array(E*3),3));let kt=new cr(mt,new qs({size:I,map:ot,transparent:!0,opacity:J,depthWrite:!1,color:fn(U)}));return kt.frustumCulled=!1,kt.userData.n=E,kt}let St=ht(24,.1,"#FFFFFF",.5);F.add(St);let B=ht(28,.45,"#D9D6D0",.38);Dn.add(B);let lt=null,j={};function Wt(E){lt=E;let I=E.terr,U=I.z1-I.z0;E.roadZ=-(E.Dm/2+12)-3.4,E.famC=new D(E.Wm/2-3,0,-(E.Dm/2)-2.4),E.carP=new D(E.famC.x+2.6,0,E.roadZ+1.05),G.position.set(I.x0+1.25,I.y,I.z0+.5),rt.position.set(I.x0+.6,0,I.z1+2.6),le.forEach((J,mt)=>J.position.set(rt.position.x+.55+mt*.16,.07,rt.position.z-.35+mt%2*.13)),tt.position.set(I.x0+.9,0,I.z1+.6),Re.forEach((J,mt)=>J.position.set(tt.position.x+1.55+mt*.2,.06,tt.position.z+.75+mt%2*.12)),we.position.set(tt.position.x-1.45,0,tt.position.z+.75),we.rotation.y=2.4,an.position.set(I.x0+.9,I.y,I.z0+Math.min(.95,U/2-.2)),Rn.position.set(an.position.x+.75,I.y,an.position.z+.1),it.position.set(I.x1-.6,I.y,I.z0+Math.min(1.75,U-.45)),Ee.forEach((J,mt)=>{J.userData.home=new D(it.position.x-.18+mt*.12,it.position.y+.985,it.position.z+.02),J.rotation.set(Math.PI/2,0,0)}),j.A=new D(I.x0-.6,0,I.z1+3),j.B=new D(I.x1+2.2,0,I.z1+3.6),j.dirAB=new D().subVectors(j.B,j.A).normalize(),j.Wt=new D().lerpVectors(j.A,j.B,.5).add(new D(0,0,-.6)),j.Dc=new D().lerpVectors(j.B,j.A,.42).add(new D(0,0,.9)),j.Ad=new D().copy(j.A).addScaledVector(j.dirAB,.86)}let Lt=new ui,Gt=new qi;function Se(E){E.root.rotation.set(0,E.root.rotation.y,0),E.hips.position.set(0,E.homeY,0),E.hips.rotation.set(0,0,0),E.torso.rotation.set(0,0,0),E.head.rotation.set(0,0,0),E.sh.forEach((I,U)=>I.rotation.set(.03,0,(U?1:-1)*.09)),E.el.forEach(I=>I.rotation.set(-.16,0,0)),E.hip.forEach(I=>I.rotation.set(0,0,0)),E.knee.forEach(I=>I.rotation.set(0,0,0)),E.ank.forEach(I=>I.rotation.set(0,0,0))}function Ce(E,I,U,J,mt){E.root.position.set(I,mt||0,U),E.root.rotation.set(0,J,0)}let _t=(E,I,U,J)=>Math.atan2(U-E,J-I),Ae=new cn,ke=new cn,Xt=new ui,Mn=new D,Un=new D,ni=new D,ws=new D,Ki=new D,ei=new D,Ji=new D,X=new D;function sn(E,I,U,J,mt,kt,Ft){E.parent.updateWorldMatrix(!0,!1),Ae.copy(E.parent.matrixWorld).invert(),Mn.copy(mt).applyMatrix4(Ae);let fe=E.position;Un.subVectors(Mn,fe);let ft=Un.length();ft<1e-6?Un.set(0,-1,0):Un.divideScalar(ft),ft=Math.min(Math.max(ft,Math.abs(U-J)+.001),(U+J)*.999);let ge=(U*U-J*J+ft*ft)/(2*ft),Ne=Math.sqrt(Math.max(0,U*U-ge*ge));ni.copy(kt).transformDirection(Ae),ni.addScaledVector(Un,-ni.dot(Un)),ni.lengthSq()<1e-8&&ni.set(0,0,Ft?1:-1),ni.normalize(),ws.copy(fe).addScaledVector(Un,ge).addScaledVector(ni,Ne),Mn.copy(fe).addScaledVector(Un,ft),Ki.subVectors(fe,ws).normalize(),X.subVectors(Mn,ws),ei.copy(X).addScaledVector(Ki,-X.dot(Ki)),ei.lengthSq()<1e-8&&ei.copy(ni).negate(),ei.normalize(),Ft&&ei.negate(),Ji.crossVectors(Ki,ei),ke.makeBasis(Ji,Ki,ei),E.quaternion.setFromRotationMatrix(ke),Xt.copy(E.quaternion).invert(),X.normalize().applyQuaternion(Xt),I.quaternion.setFromUnitVectors(ev,X)}let Ue=(E,I,U,J,mt)=>mt.set(I,U,J).applyAxisAngle(Ji.set(0,1,0),E.root.rotation.y),Pn=(E,I,U,J,mt)=>(E.torso.updateWorldMatrix(!0,!1),mt.set(I,U,J).applyMatrix4(E.torso.matrixWorld)),_i=(E,I,U,J,mt)=>mt.set(I,U,J).applyAxisAngle(Ji.set(0,1,0),E.root.rotation.y).add(E.root.position),Fn=new D,Li=new D;function bn(E,I,U,J){let mt=I?1:-1;sn(E.sh[I],E.el[I],E.U,E.G,U,J||Ue(E,mt*.55,-.45,-.7,Fn),!1)}function Xn(E,I,U,J){sn(E.hip[I],E.knee[I],E.T,E.Sn,U,J||Ue(E,0,.15,1,Li),!0)}let is=new ui,js=new ui,Hr=new qi;function Qs(E,I,U){E.knee[I].getWorldQuaternion(is),is.invert(),js.setFromEuler(Hr.set(U||0,E.root.rotation.y,0,"YXZ")),E.ank[I].quaternion.copy(is).multiply(js)}let ds=new D;function $i(E,I,U,J,mt){E.hips.position.set(0,E.homeY+(I||0),U||0);for(let kt=0;kt<2;kt++)_i(E,(kt?1:-1)*(E.H*.053+(J||0)),(mt||0)+E.ankleH,0,ds),ds.y=E.root.position.y+E.ankleH,Xn(E,kt,ds),Qs(E,kt,0)}function ji(E,I,U){return E.el[I].updateWorldMatrix(!0,!1),U.set(0,-E.G,0).applyMatrix4(E.el[I].matrixWorld)}let y=new D;function k(E,I,U){E.torso.updateWorldMatrix(!0,!1),y.copy(I),E.torso.worldToLocal(y),y.sub(E.head.position);let J=Math.max(-1.1,Math.min(1.1,Math.atan2(y.x,y.z))),mt=Math.max(-.6,Math.min(.75,-Math.atan2(y.y,Math.hypot(y.x,y.z)))),kt=U==null?1:U;E.head.rotation.set(mt*kt,J*kt,0)}function W(E,I,U,J){let mt=(J?.62:.42)*U;for(let Ft=0;Ft<2;Ft++){let fe=I+(Ft?Math.PI:0);E.hip[Ft].rotation.set(-Math.sin(fe)*mt,0,0),E.knee[Ft].rotation.set((.12+(J?1.25:.75)*Math.max(0,Math.cos(fe)))*U,0,0),E.ank[Ft].rotation.set(-.15*Math.max(0,-Math.sin(fe))*U,0,0),E.sh[Ft].rotation.set(Math.sin(fe)*mt*.9,0,(Ft?1:-1)*.1),E.el[Ft].rotation.set(-(J?.95:.3)*U-.1-(J?.25*Math.max(0,Math.sin(fe)):0),0,0)}let kt=Math.cos(I*2);E.hips.position.y=E.homeY-E.legL*(J?.06:.025)*U+kt*E.H*(J?.022:.01)*U,E.torso.rotation.x=(J?.16:.04)*U,E.torso.rotation.y=Math.sin(I)*.08*U}function Y(E,I,U){E.torso.rotation.z=Math.sin(I*.9+U)*.015,E.head.rotation.y=Math.sin(I*.5+U*2)*.25,E.sh[0].rotation.z=-.09-Math.sin(I*1.1+U)*.015,E.sh[1].rotation.z=.09+Math.sin(I*1.1+U)*.015}function K(E,I,U,J){E.hips.position.set(0,I+E.H*.055,0);for(let mt=0;mt<2;mt++)_i(E,(mt?1:-1)*(E.H*.053+(J||.03)),E.ankleH,U,ds),Xn(E,mt,ds,Ue(E,0,.6,1,Li)),Qs(E,mt,0)}let vt=()=>{v.root.rotation.set(0,v.root.rotation.y,0),v.body.position.set(0,.36,0),v.body.rotation.set(0,0,0),v.head.rotation.set(0,0,0),v.jaw.rotation.set(0,0,0),v.legs.forEach(E=>E.rotation.set(0,0,0)),v.tail.rotation.set(0,0,0),v.body.scale.set(1,1,1),v.head.position.set(0,.16,.36),v.eyes.forEach(E=>E.scl.y=.025)};function zt(E,I){let U=.75*I;v.legs[0].rotation.x=Math.sin(E)*U,v.legs[1].rotation.x=Math.sin(E+.4)*U,v.legs[2].rotation.x=-Math.sin(E)*U,v.legs[3].rotation.x=-Math.sin(E+.4)*U,v.body.rotation.x=Math.sin(E)*.08*I,v.body.position.y=.36+Math.abs(Math.sin(E))*.04*I-.02*I,v.tail.rotation.x=.5+Math.sin(E*2)*.3}function Ut(){v.body.rotation.x=-.6,v.body.position.y=.3,v.body.position.z=.05,v.legs[0].rotation.x=.6,v.legs[1].rotation.x=.6,v.legs[2].rotation.x=-1,v.legs[3].rotation.x=-1,v.head.rotation.x=.5}function Qt(E){v.body.position.y=.15,v.legs[0].rotation.x=-1.45,v.legs[1].rotation.x=-1.35,v.legs[2].rotation.x=-1.4,v.legs[3].rotation.x=-1.5,v.legs[2].rotation.z=.3,v.legs[3].rotation.z=-.3,v.head.position.set(.02,0,.42),v.head.rotation.x=.2,v.head.rotation.z=.25,v.eyes.forEach(I=>I.scl.y=.004),v.body.scale.set(1+Math.sin(E*1.6)*.025,1+Math.sin(E*1.6)*.035,1),v.tail.rotation.x=-1.6+Math.sin(E*.7)*.06}function _e(E){v.body.rotation.x=-.5*E,v.legs[0].rotation.x=-1*E,v.legs[1].rotation.x=-1*E,v.legs[2].rotation.x=.8*E,v.legs[3].rotation.x=.8*E,v.head.rotation.x=-.25*E,v.tail.rotation.x=.2}let Be=E=>(v.head.updateWorldMatrix(!0,!1),E.set(0,-.055,.2).applyMatrix4(v.head.matrixWorld)),hn=E=>E.set(Math.sin(v.root.rotation.y),0,Math.cos(v.root.rotation.y)),ne=(E,I,U,J)=>{v.root.position.set(E,I,U),v.root.rotation.set(0,J,0)},yt=new D,be=new D,Te=new D,Oe=new D,gn=new D,Pt=new D,ii=new ui,wn=new qi,ss=new D(0,1,0);function Zn(E,I,U,J,mt,kt){E.position.lerpVectors(I,U,.5),E.up.copy(kt||ss),E.lookAt(U),E.scale.set(J,mt,I.distanceTo(U))}function tr(E){let I=lt.terr,U=G.position.x,J=G.position.z;[[T.dad,-.42,0],[T.mom,.43,1]].forEach(([dt,ct,at])=>{Ce(dt,U+ct,J-.04,at?-.1:.06,I.y),K(dt,$,.5,.02),dt.torso.rotation.x=-.14;let te=Gn(Math.sin(E*.55+at*2.2)*3-2),ie=dt.torsoL+dt.neckL+dt.headD/2;Pn(dt,0,Br(dt.torsoL*.7,ie-dt.headD*.48,te),Br(dt.td/2+.13,dt.td/2+dt.headD*.42+.04,te),yt);let nt=Q[at];nt.position.copy(yt),dt.torso.getWorldQuaternion(ii),nt.quaternion.copy(ii).multiply(Xt.setFromEuler(wn.set(.14+te*.55,0,0))),nt.updateMatrixWorld(),bn(dt,0,be.set(-.068,-.005,-.008).applyMatrix4(nt.matrixWorld),Ue(dt,-.3,-1,-.2,Fn)),bn(dt,1,Te.set(.068,-.005,-.008).applyMatrix4(nt.matrixWorld),Ue(dt,.3,-1,-.2,Fn)),dt.head.rotation.set(-.02-te*.18,Math.sin(E*.3+at)*.25*(1-te)+(at?-.12:.12),0),dt.root.updateMatrixWorld(!0),yt.setFromMatrixPosition(dt.hip[0].matrixWorld).add(Oe.setFromMatrixPosition(dt.hip[1].matrixWorld)).multiplyScalar(.5),be.setFromMatrixPosition(dt.knee[0].matrixWorld).add(Oe.setFromMatrixPosition(dt.knee[1].matrixWorld)).multiplyScalar(.5),Te.setFromMatrixPosition(dt.ank[0].matrixWorld).add(Oe.setFromMatrixPosition(dt.ank[1].matrixWorld)).multiplyScalar(.5);let Yt=Ue(dt,0,0,1,gn),Je=dt.H*.09;yt.y+=Je*.62,yt.addScaledVector(Yt,.02),be.y+=Je*.62,be.addScaledVector(Yt,Je*.45),Te.addScaledVector(Yt,Je*.62),Te.y=I.y+.14;let Et=Ue(dt,1,0,0,Pt);xt(st[at],[yt,be,Te],Et,dt.H*.3,.16)});let mt=rt.position,kt=T.kid2,Ft=.75,fe=mt.x+Math.sin(Ft)*.68,ft=mt.z+Math.cos(Ft)*.68;Ce(kt,fe,ft,_t(fe,ft,mt.x,mt.z)),$i(kt,-.015,0,.03),kt.torso.rotation.x=.12;for(let dt=0;dt<2;dt++){let ct=Math.max(0,Math.sin(E*5+dt*Math.PI)),at=_t(mt.x,mt.z,fe,ft)+(dt?.3:-.3),te=.6+(dt?.04:-.02),ie=Math.sqrt(.42*.42-(te-.42)*(te-.42))+.035+ct*.07;bn(kt,dt,yt.set(mt.x+Math.sin(at)*ie,te+ct*.02,mt.z+Math.cos(at)*ie),Ue(kt,(dt?1:-1)*.5,-1,-.3,Fn))}k(kt,yt.set(mt.x,.8,mt.z));let ge=T.kid1,Ne=mt.x+2.1,Ie=mt.z+.6,on=mt.x+4.3,pn=mt.z+1.7,yn=4,Ze=.36,Ke=.66,De=dt=>{Ce(ge,Ne,Ie,_t(Ne,Ie,on,pn));let ct=Math.sin(Math.PI*Sn(dt,.78,.98));$i(ge,-ge.legL*.32*ct,-.12*ct,.03),ge.torso.rotation.x=.85*ct;let at=Gn(Sn(dt,0,.3))*(1-Gn(Sn(dt,.3,.38))),te=Gn(Sn(dt,.3,.38)),ie=Gn(Sn(dt,.38,.6));ge.torso.rotation.y=-.35*at+.3*te*(1-ie);let nt=ge.torsoL;ct>.01?(_i(ge,-.14,.09,.32,yt),be.copy(yt),Pn(ge,-.16,ge.torsoL*.35,.12,Te),yt.lerpVectors(Te,be,Gn(ct*1.3))):(Pn(ge,-.17,nt*.38,.12,be),Pn(ge,-.2,nt*1.12,-.16,Te),Pn(ge,-.14,nt*.95,.38,Oe),Pn(ge,-.1,nt*.45,.3,gn),dt<.3?yt.lerpVectors(be,Te,at):dt<.38?yt.lerpVectors(Te,Oe,te):dt<.6?yt.lerpVectors(Oe,gn,Gn(Sn(dt,.38,.5))).lerp(be,Gn(Sn(dt,.5,.6))):yt.copy(be)),bn(ge,0,yt,Ue(ge,-.8,-.5,-.3,Fn)),Pn(ge,.16,nt*.42+.1*at,.14+.15*at,Pt),bn(ge,1,Pt,Ue(ge,.8,-.5,-.3,Fn)),k(ge,Pt.set(on,.6,pn),1-ct*.5)},L=dt=>{let ct=Math.sin(Math.PI*Sn(dt,Ke-.14,Ke+.14));ne(on,ct*.5,pn,_t(on,pn,Ne,Ie)),ct>0?_e(ct):(Ut(),v.tail.rotation.x=.6+Math.sin(E*7)*.35),v.jaw.rotation.x=.35*Math.sin(Math.PI*Sn(dt,Ke-.08,Ke+.06))},z=(E/yn%1+1)%1,H=E-z*yn;De(Ze),ji(ge,0,yt);let V=yt.clone();L(Ke),Be(be);let Ct=be.clone();if(De(z),L(z),gt.visible=!0,gt.scale.setScalar(1),z>=.9||z<Ze)ji(ge,0,gt.position),z>=.9&&gt.scale.setScalar(Gn(Sn(z,.9,.95)));else if(z<Ke){let dt=Sn(z,Ze,Ke);gt.position.lerpVectors(V,Ct,dt),gt.position.y+=Math.sin(dt*Math.PI)*.55}else z<.8?(Be(gt.position),gt.scale.setScalar(1-Gn(Sn(z,.72,.8)))):gt.visible=!1;let qt=St.geometry.attributes.position.array,Vt=St.userData.n;for(let dt=0;dt<Vt;dt++){let ct=Q[dt%2].position,at=(E*.45+dt/Vt)%1;qt[dt*3]=ct.x+Math.sin(E*2+dt)*.04*at,qt[dt*3+1]=ct.y+.07+at*.38,qt[dt*3+2]=ct.z+Math.cos(E*1.7+dt)*.03*at}St.geometry.attributes.position.needsUpdate=!0}function We(E){let I=lt.terr;ne(I.x1-1,I.y,I.z0+1.45,1.9),Qt(E);let U=tt.position,J=U.z+.38,mt=(V,Ct)=>{let qt=J+.1+V.T*.35;Ce(V,Ct,qt+V.T*.34,Math.PI);let Vt=V.H*.035;V.hips.position.set(0,Vt+V.T*.92,0);for(let dt=0;dt<2;dt++)_i(V,(dt?1:-1)*V.H*.06,0,-(V.Sn*.97-V.T*.36),yt),yt.y=Vt+.015,Xn(V,dt,yt,Ue(V,0,-.35,1,Li)),Qs(V,dt,Math.PI*.92);V.torso.rotation.x=.7},kt=T.dad,Ft=T.mom;mt(kt,U.x+.42);let fe=E*.8%1,ft=Math.sin(fe*Math.PI*2);yt.set(U.x+.32+ft*.03,.2+Math.max(0,ft)*.07,U.z+.06-ft*.06),be.set(0,.09+Math.max(0,-ft)*.04,.13).add(yt),Ye.position.copy(be),Ye.up.set(0,0,-1),Ye.lookAt(yt),Ye.rotateX(-Math.PI/2),Ye.updateMatrixWorld(),bn(kt,0,Te.set(0,.015,0).applyMatrix4(Ye.matrixWorld)),bn(kt,1,Oe.set(U.x+.75,.2,J-.02),Ue(kt,.9,-.3,-.3,Fn)),k(kt,yt),mt(Ft,U.x+.98-.2);let ge=(E*.35+.3)%1,Ne=Gn(Sn(ge,.1,.45))*(1-Gn(Sn(ge,.85,1)));gn.set(U.x+.75,Br(.42,.17,Ne),Br(J+.02,U.z+.08,Ne)),mn.position.copy(gn),bn(Ft,0,yt.copy(gn).add(be.set(.075,.03,.01)),Ue(Ft,-.9,-.4,-.3,Fn)),bn(Ft,1,yt.copy(gn).add(be.set(-.075,.03,.01)),Ue(Ft,.9,-.4,-.3,Fn)),k(Ft,gn);let Ie=I.x1+2,on=I.z1+3.2,pn=1.6,yn=.72,Ze=E*yn,Ke=E*yn-.6,De=T.kid1,L=T.kid2;Ce(De,Ie+Math.cos(Ze)*pn,on+Math.sin(Ze)*pn,Math.atan2(-Math.sin(Ze),Math.cos(Ze))),W(De,E*7.5,.9,!0),Ce(L,Ie+Math.cos(Ke)*(pn+.6),on+Math.sin(Ke)*(pn+.6),Math.atan2(-Math.sin(Ke),Math.cos(Ke))),W(L,E*9.5+1,1,!0),Rt.position.set(Ie+2.2+Math.sin(E*.7)*.6,5.2+Math.sin(E*1.1)*.35,on-2.2+Math.cos(E*.6)*.4),Rt.rotation.set(-.35+Math.sin(E*1.3)*.1,-.5,Math.sin(E*.9)*.22),Rt.updateMatrixWorld(),be.set(0,-.12,.02).applyMatrix4(Rt.matrixWorld),De.root.updateMatrixWorld(!0),yt.setFromMatrixPosition(De.sh[1].matrixWorld),Te.subVectors(be,yt).normalize(),Oe.copy(yt).addScaledVector(Te,De.U+De.G*.92),bn(De,1,Oe,Ue(De,.6,-.8,.1,Fn)),k(De,be,.8),k(L,Rt.position,.6),ji(De,1,yt);let z=un.geometry.attributes.position.array,H=yt.distanceTo(be);for(let V=0;V<Hn;V++){let Ct=V/(Hn-1);z[V*3]=Br(yt.x,be.x,Ct),z[V*3+1]=Br(yt.y,be.y,Ct)-Math.sin(Ct*Math.PI)*H*.05,z[V*3+2]=Br(yt.z,be.z,Ct)}un.geometry.attributes.position.needsUpdate=!0,Te.set(0,-.75,0).applyMatrix4(Rt.matrixWorld),en.forEach((V,Ct)=>{let qt=V.geometry,Vt=qt.userData.base,dt=qt.attributes.position.array;for(let ct=0;ct<dt.length;ct+=3){let at=-Vt[ct+1]/1.8;dt[ct]=Vt[ct]+Math.sin(E*6+at*6+Ct)*.18*at,dt[ct+2]=Math.cos(E*5+at*5+Ct)*.12*at}qt.attributes.position.needsUpdate=!0,V.position.copy(Te).add(gn.set(Ct?.03:-.03,0,0)),V.rotation.set(0,-.6,.35+Math.sin(E*1.5+Ct)*.12)})}function Hi(E){let I=lt.terr,U=T.mom,J=an.position;Ce(U,J.x,J.z-.1,0,I.y),U.hips.position.set(0,Wn+U.H*.05,0),U.torso.rotation.x=-(Math.PI/2-Nn)-.06;for(let Ke=0;Ke<2;Ke++){let De=Ke?1:-1,L=Ke===1;_i(U,De*U.H*.06,0,L?.5:.72,yt),yt.y=I.y+Wn+(L?U.ankleH:U.ankleH*1.6),Xn(U,Ke,yt,Ue(U,De*.15,1,.3,Li)),Qs(U,Ke,L?0:-.9)}let mt=U.torsoL+U.neckL+U.headD/2,kt=Math.sin(E*1.2)*.004;Pn(U,.02,U.torsoL*.82+kt,U.td/2+.26,yt),Pn(U,0,mt+U.headD*.06,U.headD*.43,be),ln.position.copy(yt),Te.subVectors(be,yt).normalize(),U.torso.updateWorldMatrix(!0,!1),Oe.set(0,1,0).transformDirection(U.torso.matrixWorld),Oe.addScaledVector(Te,-Oe.dot(Te)).normalize(),gn.crossVectors(Oe,Te),ke.makeBasis(gn,Oe,Te),ln.quaternion.setFromRotationMatrix(ke),ln.updateMatrixWorld();let Ft=E/6%1,fe=Gn(Sn(Ft,.82,.97));if($t.visible=fe>0&&fe<1,$t.rotation.set(0,-nn-fe*(Math.PI-2*nn),0),$t.position.set(0,0,.012+Math.sin(fe*Math.PI)*.01),bn(U,0,yt.set(P*.88,-Tt*.32,-.03).applyMatrix4(ln.matrixWorld),Ue(U,-.35,-1,-.15,Fn)),bn(U,1,yt.set(-P*.88,-Tt*.32,-.03).applyMatrix4(ln.matrixWorld),Ue(U,.35,-1,-.15,Fn)),fe>0&&fe<1){let Ke=Math.sin(Math.PI*Sn(fe,0,.7));yt.set(P*.88,-Tt*.32,-.03).applyMatrix4(ln.matrixWorld),be.set(P-.03,Tt*.18,.03).applyMatrix4($t.matrixWorld),bn(U,0,Pt.lerpVectors(yt,be,Ke),Ue(U,-.35,-1,-.15,Fn))}k(U,ln.position),U.head.updateWorldMatrix(!0,!1),he.position.set(0,U.headD*.06,U.headD*.5).applyMatrix4(U.head.matrixWorld),U.head.getWorldQuaternion(he.quaternion);let ft=T.dad,ge=it.position;Ce(ft,ge.x-.05,ge.z-.6,0,I.y),$i(ft,-.01,0,.04),ft.torso.rotation.x=.16;let Ne=E/2.2%1,Ie=(Math.floor(E/2.2)%4+4)%4,on=Math.sin(Math.PI*Sn(Ne,.25,.75));Ee.forEach((Ke,De)=>{Ke.position.copy(Ke.userData.home),Ke.rotation.set(Math.PI/2,0,De===Ie?Math.PI*Gn(Sn(Ne,.3,.7))*0:0)});let pn=Ee[Ie];yt.copy(pn.userData.home),yt.y+=on*.09,pn.position.copy(yt),pn.rotation.set(Math.PI/2+Math.PI*Gn(Sn(Ne,.3,.7)),0,0),be.copy(yt).add(Te.set(.04,.15,-.28)),ye.position.copy(be),ye.up.set(0,1,0),ye.lookAt(yt),bn(ft,0,be,Ue(ft,-.8,-.6,-.2,Fn)),Pn(ft,.2,ft.torsoL*.12,.05,Oe),bn(ft,1,Oe,Ue(ft,1,-.1,-.4,Fn)),k(ft,yt);let yn=B.geometry.attributes.position.array,Ze=B.userData.n;for(let Ke=0;Ke<Ze;Ke++){let De=(E*.3+Ke/Ze)%1;yn[Ke*3]=ge.x+Math.sin(E+Ke*1.3)*.1+De*.6,yn[Ke*3+1]=ge.y+1+De*2.4,yn[Ke*3+2]=ge.z+Math.cos(E*.8+Ke)*.1+De*.2}B.geometry.attributes.position.needsUpdate=!0,uh(E)}let Jt={CYC:9,R1:.6,C1:2,R2:3.2,C2:4.45,RUN:4.85,GIVE:6.7,TAKE:7.3,BACK:7.6},Jn=(E,I)=>Ue(E,0,0,.1,I);function ci(E,I,U,J){let mt=E.torsoL,kt=Gn(Sn(I,U-.6,U-.12)),Ft=Gn(Sn(I,U-.12,U)),fe=Gn(Sn(I,U,U+.35)),ft=Gn(Sn(I,U+.35,U+.9));return Pn(E,-.08,mt*.55,.26,Te),Pn(E,.16,mt*.62,.2,Oe),Pn(E,-.26,mt*.7,.38,gn),Pn(E,-.34,mt*.72,.18,Pt),J.copy(Te).lerp(Oe,kt).lerp(gn,Ft).lerp(Pt,fe).lerp(Te,ft),E.torso.rotation.y+=.45*kt-.75*Ft*(1-ft),J}let He=new D,En=new D,oi=new D;function Wi(E,I){let U=T.kid1,J=T.kid2,mt=j.A,kt=j.B;Ce(U,mt.x,mt.z,_t(mt.x,mt.z,kt.x,kt.z));let Ft=Math.sin(Math.PI*Sn(E,Jt.GIVE-.3,Jt.TAKE+.6));$i(U,-U.legL*.3*Ft,-.1*Ft,.04),U.torso.rotation.x=.7*Ft,Ft>.01?(Be(He),hn(En),He.addScaledVector(En,.1),Jn(U,En),oi.copy(He).sub(En),Pn(U,-.1,U.torsoL*.5,.25,En),oi.lerpVectors(En,oi,Gn(Ft*1.4)),bn(U,0,oi)):bn(U,0,ci(U,E<Jt.CYC/2?E:E-Jt.CYC,Jt.R1,He)),Pn(U,.2,U.torsoL*.08,.07,En),bn(U,1,En,Ue(U,.5,-.2,-1,Fn)),Ce(J,kt.x,kt.z,_t(kt.x,kt.z,mt.x,mt.z)),$i(J,-.006,0,.03);let fe=Gn(Sn(E,Jt.C1-.6,Jt.C1-.1))*(1-Gn(Sn(E,Jt.C1+.2,Jt.C1+.7)));E<Jt.C1+.7&&fe>.001?(Pn(J,-.08,J.torsoL*.55,.26,He),Pn(J,-.12,J.torsoL*.85,.36,En),bn(J,0,oi.lerpVectors(He,En,fe)),Pn(J,.12,J.torsoL*.8,.34,En),Pn(J,.14,J.torsoL*.4,.1,He),bn(J,1,oi.lerpVectors(He,En,fe))):(bn(J,0,ci(J,E,Jt.R2,He)),Pn(J,.19,J.torsoL*.1,.08,En),bn(J,1,En,Ue(J,.5,-.2,-1,Fn)));let ft=j.Wt,ge=j.Dc,Ne=j.Ad,Ie=I;if(Ie<Jt.R2)if(Ie<.6){let on=Gn(Ie/.6);He.lerpVectors(Ne,ft,on),ne(He.x,0,He.z,_t(Ne.x,Ne.z,ft.x,ft.z)),zt(Es*12,1-on)}else ne(ft.x,0,ft.z,_t(ft.x,ft.z,kt.x,kt.z)),Ut(),v.tail.rotation.x=.6+Math.sin(Es*6)*.35;else if(Ie<Jt.RUN){let on=Gn(Sn(Ie,Jt.R2,Jt.C2-.25));He.lerpVectors(ft,ge,on);let pn=Math.sin(Math.PI*Sn(Ie,Jt.C2-.35,Jt.C2+.35));ne(He.x,pn*.45,He.z,_t(ge.x,ge.z,kt.x,kt.z)),pn>0?_e(pn):zt(Es*12,1),v.jaw.rotation.x=.35*Math.sin(Math.PI*Sn(Ie,Jt.C2-.3,Jt.C2+.05))}else if(Ie<Jt.GIVE){let on=Gn(Sn(Ie,Jt.RUN,Jt.GIVE));He.lerpVectors(ge,Ne,on),ne(He.x,0,He.z,_t(ge.x,ge.z,Ne.x,Ne.z)*(1-Gn(Sn(on,.8,1)))+_t(Ne.x,Ne.z,mt.x,mt.z)*Gn(Sn(on,.8,1))),zt(Es*12,1-Gn(Sn(on,.85,1))),v.jaw.rotation.x=.12}else if(ne(Ne.x,0,Ne.z,_t(Ne.x,Ne.z,mt.x,mt.z)),v.body.position.y=.34,v.head.rotation.x=-.1,v.jaw.rotation.x=Ie<Jt.TAKE?.12:.3,v.tail.rotation.x=.6+Math.sin(Es*8)*.4,Ie>Jt.BACK){let on=Gn(Sn(Ie,Jt.BACK,Jt.CYC));He.lerpVectors(Ne,ft,on),ne(He.x,0,He.z,_t(Ne.x,Ne.z,ft.x,ft.z)),zt(Es*12,1)}}let Es=0;function uh(E){Es=E;let I=Jt.CYC,U=(E%I+I)%I,J=new D,mt=new D,kt=T.kid1,Ft=T.kid2,fe=(Ie,on)=>ji(Ie,0,on).add(Jn(Ie,yt)),ft=Ie=>(Be(Ie),Ie.add(hn(yt).multiplyScalar(.1))),ge=(Ie,on,pn,yn,Ze)=>{xe.position.lerpVectors(Ie,on,pn),xe.position.y+=Math.sin(pn*Math.PI)*yn,be.subVectors(on,Ie),be.set(-be.z,0,be.x).normalize(),xe.position.addScaledVector(be,Math.sin(pn*Math.PI)*Ze)};U<Jt.R1||U>=Jt.TAKE?(Wi(U,U),fe(kt,xe.position)):U<Jt.C1?(Wi(Jt.R1,Jt.R1),fe(kt,J),Wi(Jt.C1,Jt.C1),fe(Ft,mt),Wi(U,U),ge(J,mt,1-Math.pow(1-Sn(U,Jt.R1,Jt.C1),1.25),.7,.5)):U<Jt.R2?(Wi(U,U),fe(Ft,xe.position)):U<Jt.C2?(Wi(Jt.R2,Jt.R2),fe(Ft,J),Wi(Jt.C2,Jt.C2),ft(mt),Wi(U,U),ge(J,mt,1-Math.pow(1-Sn(U,Jt.R2,Jt.C2),1.25),.8,-.4)):(Wi(U,U),ft(xe.position));let Ne=U>=Jt.R1&&U<Jt.C1||U>=Jt.R2&&U<Jt.C2;xe.rotation.set(Ne?.12*Math.sin(E*3):0,Ne?E*18:0,Ne?.1:0),k(kt,xe.position,U>=Jt.R1+.1&&U<Jt.GIVE-.4?.8:1),k(Ft,xe.position,.9)}let dh=15,Ti=new D,Wr=new D;function Ts(E,I,U,J,mt,kt){Ti.lerpVectors(E,I,.5),Wr.subVectors(I,E),Ti.x+=Math.abs(Wr.z)*U,Ti.z-=Wr.x*U*.3;let Ft=1-J;return mt.set(Ft*Ft*E.x+2*Ft*J*Ti.x+J*J*I.x,0,Ft*Ft*E.z+2*Ft*J*Ti.z+J*J*I.z),kt&&kt.set(2*Ft*(Ti.x-E.x)+2*J*(I.x-Ti.x),0,2*Ft*(Ti.z-E.z)+2*J*(I.z-Ti.z)),E.distanceTo(Ti)*.5+Ti.distanceTo(I)*.5+E.distanceTo(I)*.5}let er=new D,br=(E,I,U)=>U.set(E,0,I).applyAxisAngle(Ji.set(0,1,0),A.rotation.y).add(A.position),Qa=()=>[[T.dad,-.27,-.2,.95,.35,0,1.8],[T.mom,.27,-.24,.95,-.5,.3,1.75],[T.kid1,-.28,.22,.95,-.62,.15,2.1],[T.kid2,.2,.2,.95,-.45,.5,2.05]];function zo(E,I){let U=lt.famC,J=.28,mt=Math.cos(J),kt=Math.sin(J),Ft=(De,L,z)=>z.set(U.x+De*mt+L*kt,0,U.z-De*kt+L*mt);A.visible=!0,A.position.copy(lt.carP),A.rotation.set(0,-Math.PI/2,0),wt.forEach(De=>De.rotation.set(0,0,0));let fe=I.famGo,ft=fe*dh,ge=Qa(),Ne=0,Ie=new D,on=new D;ge.forEach(([De,L,z,H,V,Ct,qt])=>{Ft(L,z,Ie),br(H+.55,V,on);let Vt=Ct+Ts(Ie,on,.22,0,Pt)/qt;Ne=Math.max(Ne,Vt),De.root.userData.hidden=fe>0&&ft>Vt+.25});let pn=Ft(.72,.36,new D),yn=br(1.4,-.55,new D),Ze=.2+Ts(pn,yn,.3,0,Pt)/2.4;Ne=Math.max(Ne,Ze+.4);let Ke=Ne+.9;if(fe<=0){ge.forEach(([De,L,z],H)=>{Ft(L,z,Pt),Ce(De,Pt.x,Pt.z,J+(H===0?.12:H===1?-.12:0)),Y(De,E,H),De.head.rotation.y*=.4}),ne(pn.x,0,pn.z,J-.35),Ut(),v.tail.rotation.x=.6+Math.sin(E*6)*.35,v.head.rotation.y=Math.sin(E*.7)*.3,v.root.userData.hidden=!1,ko(E);return}ge.forEach(([De,L,z,H,V,Ct,qt],Vt)=>{Ft(L,z,Ie),br(H+.55,V,on);let dt=Ts(Ie,on,.22,0,Pt),ct=Math.max(0,Math.min(dt,(ft-Ct)*qt));if(Ts(Ie,on,.22,dt>0?ct/dt:1,Pt,er),ft<Ct){Ce(De,Pt.x,Pt.z,J),Y(De,E,Vt);return}if(ct>=dt){Ce(De,Pt.x,Pt.z,_t(Pt.x,Pt.z,A.position.x,A.position.z));let at=ih((ft-Ct-dt/qt)/.25);$i(De,-De.legL*.35*at,-.08*at,.03),De.torso.rotation.x=.5*at;return}Ce(De,Pt.x,Pt.z,Math.atan2(er.x,er.z)),W(De,ct/(De.kid?.55:.75)*Math.PI,1,qt>1.7)});{let De=Ts(pn,yn,.3,0,Pt),L=Math.max(0,Math.min(De,(ft-.2)*2.4));if(Ts(pn,yn,.3,L/De,Pt,er),L<De)ne(Pt.x,0,Pt.z,Math.atan2(er.x,er.z)),zt(E*12,1);else{let z=ih((ft-Ze)/.4);br(1.4-.9*z,-.55,Pt),ne(Pt.x,Math.sin(z*Math.PI)*.45+z*.2,Pt.z,A.rotation.y-Math.PI/2),_e(Math.sin(z*Math.PI))}v.root.userData.hidden=ft>Ze+.4}if(ft>Ke){let De=ft-Ke,L=1.75*Math.min(De,3.4)**2+Math.max(0,De-3.4)*11.9;A.position.x=lt.carP.x-L,wt.forEach(z=>z.rotation.x=L/.32),A.visible=L<70}}function ko(E){let I=T.dad,U=T.mom,J=T.kid1,mt=T.kid2;i.updateMatrixWorld(!0);let kt=Math.sin(E*1.1)*.004;bn(I,1,Pn(U,.07,U.torsoL*.86+kt,-.08,yt),Ue(I,.3,-.6,-1,Fn)),bn(I,0,Pn(J,-.05,J.torsoL*.93,0,yt),Ue(I,-.8,-.5,-.3,Fn)),bn(U,0,Pn(I,.06,I.torsoL*.35,-.1,yt),Ue(U,-.2,-.6,-1,Fn)),bn(U,1,Pn(mt,.06,mt.torsoL*.93,0,yt),Ue(U,.8,-.5,-.3,Fn)),J.root.updateMatrixWorld(!0),mt.root.updateMatrixWorld(!0),yt.setFromMatrixPosition(J.sh[1].matrixWorld),be.setFromMatrixPosition(mt.sh[0].matrixWorld),Te.lerpVectors(yt,be,.5),Te.y=Math.min(yt.y-J.U-J.F*.6,be.y-mt.U-mt.F*.5),Te.addScaledVector(Ue(J,0,0,1,Oe),.06),bn(J,1,gn.copy(Te).add(Oe.set(-.025,0,0)),Ue(J,.6,-.6,-.4,Fn)),bn(mt,0,gn.copy(Te).add(Oe.set(.025,0,0)),Ue(mt,-.6,-.6,-.4,Fn))}let As=1;function Go(E,I){if(!lt)return;let U=I.life,J=I.fam>.001&&I.famGo<.999,mt=U>.001?"life":J?"fam":null;if(i.visible=!!mt,A.visible=!1,C.concat([v]).forEach(Ft=>Ft.root.userData.hidden=!1),Object.entries(w).forEach(([Ft,fe])=>fe.visible=mt==="life"&&I.scene===Ft),!mt)return!1;R.forEach(Ft=>{let fe=I.scene==="winter"&&mt==="life"?Ft.hat:Ft.base;Ft.p.color.equals(fe)||(Ft.p.color.copy(fe),a.setColorAt(Ft.p.idx,fe),a.instanceColor.needsUpdate=!0)}),C.forEach(Se),vt(),As=mt==="life"?Gn(U/.5):1,mt==="fam"?zo(E,I):I.scene==="winter"?tr(E):I.scene==="spring"?We(E):I.scene==="summer"&&Hi(E),i.updateMatrixWorld(!0);let kt=(Ft,fe)=>{for(let ft of Ft){if(ft.owner&&ft.owner.userData.hidden){fe.setMatrixAt(ft.idx,g);continue}h.compose(ft.off,ft.rot?u.setFromEuler(ft.rot):u.identity(),ft.scl),m.multiplyMatrices(ft.node.matrixWorld,h),fe.setMatrixAt(ft.idx,m)}fe.instanceMatrix.needsUpdate=!0};return kt(l.cap,o),kt(l.sph,a),kt(l.cyl,c),r.transparent=As<.999,r.opacity=As,!0}return{group:i,layout:Wt,update:Go,setShadows(E){o.castShadow=a.castShadow=c.castShadow=E},heights(){i.updateMatrixWorld(!0);let E={};return C.forEach(I=>{I.head.updateWorldMatrix(!0,!1);let U=yt.set(0,I.headD*.52,0).applyMatrix4(I.head.matrixWorld).y;E[I.name]=+(U-I.root.position.y).toFixed(3)}),v.body.updateWorldMatrix(!0,!1),E.dog=+(yt.set(0,.125,0).applyMatrix4(v.body.matrixWorld).y-v.root.position.y).toFixed(3),E},points(){i.updateMatrixWorld(!0);let E={},I=U=>{let J=new D;return U.getWorldPosition(J),[+J.x.toFixed(3),+J.y.toFixed(3),+J.z.toFixed(3)]};return C.forEach(U=>{E[U.name]={root:I(U.root),head:I(U.head),torso:I(U.torso),yaw:U.root.rotation.y}}),E.dog={root:I(v.root),head:I(v.head),yaw:v.root.rotation.y},E.frisbee=I(xe),E.snowball=I(gt),E.kite=I(Rt),E.book=I(ln),E.grill=I(it),E.lounger=I(an),E.sofa=I(G),E.snowman=I(rt),E.bed=I(tt),E},info(){return{visible:i.visible,opacity:As,scenes:Object.fromEntries(Object.entries(w).map(([E,I])=>[E,I.visible]))}}}}var nv=`
float h3d_hash(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float h3d_noise(vec3 x){ vec3 i = floor(x); vec3 f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(h3d_hash(i), h3d_hash(i + vec3(1,0,0)), f.x), mix(h3d_hash(i + vec3(0,1,0)), h3d_hash(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(h3d_hash(i + vec3(0,0,1)), h3d_hash(i + vec3(1,0,1)), f.x), mix(h3d_hash(i + vec3(0,1,1)), h3d_hash(i + vec3(1,1,1)), f.x), f.y), f.z); }
`;function sh(i){i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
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
`+nv)}function Wf(i){i.onBeforeCompile=t=>{sh(t),t.fragmentShader=t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec2 e = min(vH3dUv, 1.0 - vH3dUv);
      float seam = smoothstep(0.012, 0.045, min(e.x, e.y));
      float pores = h3d_noise(vH3dW * 55.0);
      float big = h3d_noise(vH3dW * 2.3);
      diffuseColor.rgb *= (0.93 + 0.07 * big) * (0.95 + 0.06 * pores);
      diffuseColor.rgb = mix(diffuseColor.rgb * vec3(0.80, 0.80, 0.81), diffuseColor.rgb, seam);`)},i.customProgramCacheKey=()=>"h3d-block"}function Xf(i){i.onBeforeCompile=t=>{sh(t),t.fragmentShader=t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float n1 = h3d_noise(vH3dW * 70.0), n2 = h3d_noise(vH3dW * 1.7);
      diffuseColor.rgb *= 0.965 + 0.045 * n1 + 0.03 * (n2 - 0.5);`)},i.customProgramCacheKey=()=>"h3d-plaster"}function qf(i){i.onBeforeCompile=t=>{sh(t),t.fragmentShader=t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float g1 = h3d_noise(vH3dW * 0.11), g2 = h3d_noise(vH3dW * 0.9), g3 = h3d_noise(vH3dW * 7.0);
      diffuseColor.rgb *= 0.86 + 0.16 * g1 + 0.07 * g2 + 0.06 * g3;
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.06, 1.0, 0.86), smoothstep(0.55, 0.8, g1) * 0.5);`)},i.customProgramCacheKey=()=>"h3d-ground"}function Yf(i){i.onBeforeCompile=t=>{sh(t),t.fragmentShader=t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      diffuseColor.rgb *= 0.94 + 0.08 * h3d_noise(vec3(vH3dW.x * 9.0, vH3dW.y * 0.5, vH3dW.z * 0.5));`)},i.customProgramCacheKey=()=>"h3d-metal"}function Zf(i,t){i.onBeforeCompile=e=>{Object.assign(e.uniforms,t),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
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
 diffuseColor.rgb *= mix(0.72, 1.04, vTip);`)},i.customProgramCacheKey=()=>"h3d-grass"}var Us={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Vi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},iv=new Pr(-1,1,1,-1,0,1),Uu=class extends On{constructor(){super(),this.setAttribute("position",new Qe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Qe([0,2,0,0,2,0],2))}},sv=new Uu,Fs=class{constructor(t){this._mesh=new Fe(sv,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,iv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Fo=class extends Vi{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Yn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Gi.clone(t.uniforms),this.material=new Yn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Fs(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Za=class extends Vi{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},rh=class extends Vi{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var oh=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new se);this._width=n.width,this._height=n.height,e=new Qn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:si}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Fo(Us),this.copyPass.material.blending=Si,this.timer=new ba}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Za!==void 0&&(o instanceof Za?n=!0:o instanceof rh&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new se);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var ah=class extends Vi{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Bt}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var Kf={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Bt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Oo=class i extends Vi{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new se(t.x,t.y):new se(256,256),this.clearColor=new Bt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Qn(r,o,{type:si,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let m=new Qn(r,o,{type:si,depthBuffer:!1});m.texture.name="UnrealBloomPass.h"+h,m.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(m);let u=new Qn(r,o,{type:si,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),o=Math.round(o/2)}let a=Kf;this.highPassUniforms=Gi.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Yn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new se(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Gi.clone(Us.uniforms),this.blendMaterial=new Yn({uniforms:this.copyUniforms,vertexShader:Us.vertexShader,fragmentShader:Us.fragmentShader,premultipliedAlpha:!0,blending:xr,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Bt,this._oldClearAlpha=1,this._basic=new Yi,this._fsQuad=new Fs(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new se(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],c=o+1<t?e[o+1]:0,l=a+c;s.push((o*a+(o+1)*c)/l),r.push(l)}return new Yn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new se(.5,.5)},direction:{value:new se(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new Yn({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Oo.BlurDirectionX=new se(1,0);Oo.BlurDirectionY=new se(0,1);var Ka={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var lh=class extends Vi{constructor(){super(),this.isOutputPass=!0,this.uniforms=Gi.clone(Ka.uniforms),this.material=new Eo({name:Ka.name,uniforms:this.uniforms,vertexShader:Ka.vertexShader,fragmentShader:Ka.fragmentShader}),this._fsQuad=new Fs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},xn.getTransfer(this._outputColorSpace)===Ln&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Aa?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ca?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ra?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Lr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ia?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Da?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Pa&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ja={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new se},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new cn},cameraProjectionMatrixInverse:{value:new cn},cameraWorldMatrix:{value:new cn},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new D(-1,-1,-1)},sceneBoxMax:{value:new D(1,1,1)}},vertexShader:`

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
		}`},$a={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},ch={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function Jf(i=5){let t=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),e=rv(t),n=e.length,s=new Uint8Array(n*4);for(let o=0;o<n;++o){let a=e[o],c=2*Math.PI*a/n,l=new D(Math.cos(c),Math.sin(c),0).normalize();s[o*4]=(l.x*.5+.5)*255,s[o*4+1]=(l.y*.5+.5)*255,s[o*4+2]=127,s[o*4+3]=255}let r=new Xs(s,t,t);return r.wrapS=as,r.wrapT=as,r.needsUpdate=!0,r}function rv(i){let t=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),e=t*t,n=Array(e).fill(0),s=Math.floor(t/2),r=t-1;for(let o=1;o<=e;){if(s===-1&&r===t?(r=t-2,s=0):(r===t&&(r=0),s<0&&(s=t-1)),n[s*t+r]!==0){r-=2,s++;continue}else n[s*t+r]=o++;r++,s--}return n}var ja={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:Fu(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new se},cameraProjectionMatrixInverse:{value:new cn},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function Fu(i,t,e){let n=ov(i,t,e),s="vec3[SAMPLES](";for(let r=0;r<i;r++){let o=n[r];s+=`vec3(${o.x}, ${o.y}, ${o.z})${r<i-1?",":")"}`}return s}function ov(i,t,e){let n=[];for(let s=0;s<i;s++){let r=2*Math.PI*t*s/i,o=Math.pow(s/(i-1),e);n.push(new D(Math.cos(r),Math.sin(r),o))}return n}var hh=class{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(t,e){let n,s,r,o=.5*(Math.sqrt(3)-1),a=(t+e)*o,c=Math.floor(t+a),l=Math.floor(e+a),h=(3-Math.sqrt(3))/6,m=(c+l)*h,u=c-m,g=l-m,x=t-u,M=e-g,f,p;x>M?(f=1,p=0):(f=0,p=1);let b=x-f+h,T=M-p+h,v=x-1+2*h,C=M-1+2*h,R=c&255,d=l&255,_=this.perm[R+this.perm[d]]%12,N=this.perm[R+f+this.perm[d+p]]%12,w=this.perm[R+1+this.perm[d+1]]%12,F=.5-x*x-M*M;F<0?n=0:(F*=F,n=F*F*this._dot(this.grad3[_],x,M));let G=.5-b*b-T*T;G<0?s=0:(G*=G,s=G*G*this._dot(this.grad3[N],b,T));let $=.5-v*v-C*C;return $<0?r=0:($*=$,r=$*$*this._dot(this.grad3[w],v,C)),70*(n+s+r)}noise3d(t,e,n){let s,r,o,a,l=(t+e+n)*.3333333333333333,h=Math.floor(t+l),m=Math.floor(e+l),u=Math.floor(n+l),g=1/6,x=(h+m+u)*g,M=h-x,f=m-x,p=u-x,b=t-M,T=e-f,v=n-p,C,R,d,_,N,w;b>=T?T>=v?(C=1,R=0,d=0,_=1,N=1,w=0):b>=v?(C=1,R=0,d=0,_=1,N=0,w=1):(C=0,R=0,d=1,_=1,N=0,w=1):T<v?(C=0,R=0,d=1,_=0,N=1,w=1):b<v?(C=0,R=1,d=0,_=0,N=1,w=1):(C=0,R=1,d=0,_=1,N=1,w=0);let F=b-C+g,G=T-R+g,$=v-d+g,O=b-_+2*g,Z=T-N+2*g,st=v-w+2*g,et=b-1+3*g,xt=T-1+3*g,Q=v-1+3*g,rt=h&255,gt=m&255,le=u&255,Me=this.perm[rt+this.perm[gt+this.perm[le]]]%12,tt=this.perm[rt+C+this.perm[gt+R+this.perm[le+d]]]%12,ut=this.perm[rt+_+this.perm[gt+N+this.perm[le+w]]]%12,re=this.perm[rt+1+this.perm[gt+1+this.perm[le+1]]]%12,me=.6-b*b-T*T-v*v;me<0?s=0:(me*=me,s=me*me*this._dot3(this.grad3[Me],b,T,v));let Ht=.6-F*F-G*G-$*$;Ht<0?r=0:(Ht*=Ht,r=Ht*Ht*this._dot3(this.grad3[tt],F,G,$));let Re=.6-O*O-Z*Z-st*st;Re<0?o=0:(Re*=Re,o=Re*Re*this._dot3(this.grad3[ut],O,Z,st));let mn=.6-et*et-xt*xt-Q*Q;return mn<0?a=0:(mn*=mn,a=mn*mn*this._dot3(this.grad3[re],et,xt,Q)),32*(s+r+o+a)}noise4d(t,e,n,s){let r=this.grad4,o=this.simplex,a=this.perm,c=(Math.sqrt(5)-1)/4,l=(5-Math.sqrt(5))/20,h,m,u,g,x,M=(t+e+n+s)*c,f=Math.floor(t+M),p=Math.floor(e+M),b=Math.floor(n+M),T=Math.floor(s+M),v=(f+p+b+T)*l,C=f-v,R=p-v,d=b-v,_=T-v,N=t-C,w=e-R,F=n-d,G=s-_,$=N>w?32:0,O=N>F?16:0,Z=w>F?8:0,st=N>G?4:0,et=w>G?2:0,xt=F>G?1:0,Q=$+O+Z+st+et+xt,rt=o[Q][0]>=3?1:0,gt=o[Q][1]>=3?1:0,le=o[Q][2]>=3?1:0,Me=o[Q][3]>=3?1:0,tt=o[Q][0]>=2?1:0,ut=o[Q][1]>=2?1:0,re=o[Q][2]>=2?1:0,me=o[Q][3]>=2?1:0,Ht=o[Q][0]>=1?1:0,Re=o[Q][1]>=1?1:0,mn=o[Q][2]>=1?1:0,we=o[Q][3]>=1?1:0,Ye=N-rt+l,Rt=w-gt+l,en=F-le+l,Hn=G-Me+l,un=N-tt+2*l,Dn=w-ut+2*l,an=F-re+2*l,Wn=G-me+2*l,Nn=N-Ht+3*l,Rn=w-Re+3*l,he=F-mn+3*l,ln=G-we+3*l,P=N-1+4*l,Tt=w-1+4*l,nn=F-1+4*l,$t=G-1+4*l,it=f&255,Ee=p&255,ye=b&255,xe=T&255,A=a[it+a[Ee+a[ye+a[xe]]]]%32,S=a[it+rt+a[Ee+gt+a[ye+le+a[xe+Me]]]]%32,q=a[it+tt+a[Ee+ut+a[ye+re+a[xe+me]]]]%32,bt=a[it+Ht+a[Ee+Re+a[ye+mn+a[xe+we]]]]%32,pt=a[it+1+a[Ee+1+a[ye+1+a[xe+1]]]]%32,Dt=.6-N*N-w*w-F*F-G*G;Dt<0?h=0:(Dt*=Dt,h=Dt*Dt*this._dot4(r[A],N,w,F,G));let wt=.6-Ye*Ye-Rt*Rt-en*en-Hn*Hn;wt<0?m=0:(wt*=wt,m=wt*wt*this._dot4(r[S],Ye,Rt,en,Hn));let ot=.6-un*un-Dn*Dn-an*an-Wn*Wn;ot<0?u=0:(ot*=ot,u=ot*ot*this._dot4(r[q],un,Dn,an,Wn));let ht=.6-Nn*Nn-Rn*Rn-he*he-ln*ln;ht<0?g=0:(ht*=ht,g=ht*ht*this._dot4(r[bt],Nn,Rn,he,ln));let St=.6-P*P-Tt*Tt-nn*nn-$t*$t;return St<0?x=0:(St*=St,x=St*St*this._dot4(r[pt],P,Tt,nn,$t)),27*(h+m+u+g+x)}_dot(t,e,n){return t[0]*e+t[1]*n}_dot3(t,e,n,s){return t[0]*e+t[1]*n+t[2]*s}_dot4(t,e,n,s,r){return t[0]*e+t[1]*n+t[2]*s+t[3]*r}};var Bo=class i extends Vi{constructor(t,e,n=512,s=512,r,o,a){super(),this.width=n,this.height=s,this.clear=!0,this.camera=e,this.scene=t,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=Jf(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new Qn(this.width,this.height,{type:si,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new Yn({defines:Object.assign({},Ja.defines),uniforms:Gi.clone(Ja.uniforms),vertexShader:Ja.vertexShader,fragmentShader:Ja.fragmentShader,blending:Si,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new xa,this.normalMaterial.blending=Si,this.pdMaterial=new Yn({defines:Object.assign({},ja.defines),uniforms:Gi.clone(ja.uniforms),vertexShader:ja.vertexShader,fragmentShader:ja.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new Yn({defines:Object.assign({},$a.defines),uniforms:Gi.clone($a.uniforms),vertexShader:$a.vertexShader,fragmentShader:$a.fragmentShader,blending:Si}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new Yn({uniforms:Gi.clone(Us.uniforms),vertexShader:Us.vertexShader,fragmentShader:Us.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Ta,blendDst:Dr,blendEquation:cs,blendSrcAlpha:Ea,blendDstAlpha:Dr,blendEquationAlpha:cs}),this.blendMaterial=new Yn({uniforms:Gi.clone(ch.uniforms),vertexShader:ch.vertexShader,fragmentShader:ch.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:ac,blendSrc:Ta,blendDst:Dr,blendEquation:cs,blendSrcAlpha:Ea,blendDstAlpha:Dr,blendEquationAlpha:cs}),this._fsQuad=new Fs(null),this._originalClearColor=new Bt,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}setSize(t,e){this.width=t,this.height=e,this.gtaoRenderTarget.setSize(t,e),this.normalRenderTarget&&this.normalRenderTarget.setSize(t,e),this.pdRenderTarget.setSize(t,e),this.gtaoMaterial.uniforms.resolution.value.set(t,e),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(t,e),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(t,e){if(t!==void 0)this.depthTexture=t,this.normalTexture=e,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){let s=new ys;s.format=Ss,s.type=Ks,this.normalRenderTarget=new Qn(this.width,this.height,{minFilter:ai,magFilter:ai,type:si,depthTexture:s})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}let n=this.normalTexture?1:0;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(t){t?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(t.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(t.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(t){t.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=t.radius),t.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=t.distanceExponent),t.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=t.thickness),t.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=t.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),t.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=t.scale),t.samples!==void 0&&t.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=t.samples,this.gtaoMaterial.needsUpdate=!0),t.screenSpaceRadius!==void 0&&(t.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=t.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(t){let e=!1;t.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=t.lumaPhi),t.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=t.depthPhi),t.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=t.normalPhi),t.radius!==void 0&&t.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=t.radius),t.radiusExponent!==void 0&&t.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=t.radiusExponent,e=!0),t.rings!==void 0&&t.rings!==this.pdRings&&(this.pdRings=t.rings,e=!0),t.samples!==void 0&&t.samples!==this.pdSamples&&(this.pdSamples=t.samples,e=!0),e&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Fu(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,e,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case i.OUTPUT.Off:break;case i.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Si,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=Si,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=Si,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=Si,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Si,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(t,this.blendMaterial,this.renderToScreen?null:e);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(t,e,n,s,r){t.getClearColor(this._originalClearColor);let o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this._fsQuad.material=e,this._fsQuad.render(t),t.autoClear=a,t.setClearColor(this._originalClearColor),t.setClearAlpha(o)}_renderOverride(t,e,n,s,r){t.getClearColor(this._originalClearColor);let o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,s=e.clearColor||s,r=e.clearAlpha||r,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this.scene.overrideMaterial=e,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=a,t.setClearColor(this._originalClearColor),t.setClearAlpha(o)}_overrideVisibility(){let t=this.scene,e=this._visibilityCache;t.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,e.push(n))})}_restoreVisibility(){let t=this._visibilityCache;for(let e=0;e<t.length;e++)t[e].visible=!0;t.length=0}_generateNoise(t=64){let e=new hh,n=t*t*4,s=new Uint8Array(n);for(let o=0;o<t;o++)for(let a=0;a<t;a++){let c=o,l=a;s[(o*t+a)*4]=(e.noise(c,l)*.5+.5)*255,s[(o*t+a)*4+1]=(e.noise(c+t,l)*.5+.5)*255,s[(o*t+a)*4+2]=(e.noise(c,l+t)*.5+.5)*255,s[(o*t+a)*4+3]=(e.noise(c+t,l+t)*.5+.5)*255}let r=new Xs(s,t,t,ns,Ii);return r.wrapS=as,r.wrapT=as,r.needsUpdate=!0,r}};Bo.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var av={uniforms:{tDiffuse:{value:null},uTime:{value:0},uVig:{value:.32},uGrain:{value:.035},uNight:{value:0},uRes:{value:new se(1,1)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
    }`};function $f(i,t,e,n,s,r){if(n==="low")return null;let o=new Qn(s,r,{type:si,samples:n==="high"?4:0}),a=new oh(i,o);a.addPass(new ah(t,e));let c=null;if(n==="high"){c=new Bo(t,e,s,r),c.output=Bo.OUTPUT.Default,c.blendIntensity=.85,c.updateGtaoMaterial({radius:.55,distanceExponent:1.4,thickness:1.2,scale:1,samples:12}),c.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:6,rings:2,samples:12});let m=c.setSize.bind(c);c.setSize=(u,g)=>m(Math.max(1,u>>1),Math.max(1,g>>1)),a.addPass(c)}let l=new Oo(new se(s/2,r/2),0,.55,1.6);l.enabled=!1,a.addPass(l),a.addPass(new lh);let h=new Fo(av);return a.addPass(h),{composer:a,bloom:l,grade:h,gtao:c,setSize(m,u,g){a.setPixelRatio(g),a.setSize(m,u),l.resolution.set(m*g/2,u*g/2),h.uniforms.uRes.value.set(m*g,u*g)},dispose(){a.dispose(),c&&c.dispose()}}}var us=window.gsap,zn=i=>i<0?0:i>1?1:i,zr=i=>1-Math.pow(1-i,3),jf=i=>1+2.4*Math.pow(i-1,3)+1.4*Math.pow(i-1,2),vn=(i,t,e)=>i+(t-i)*e,Nt=i=>new Bt(i),Ou=(i,t,e,n)=>i.copy(t).lerp(e,n),xi=12400,ri=1e4,li=400,lv=[[2400,400,2500,3300],[4e3,400,4100,2e3],[5700,400,5800,2e3],[2500,2e3,8700,2100],[400,3300,7600,3400],[6e3,3400,6100,9600],[7500,3400,7600,5900],[6100,5900,8700,6e3],[8700,400,8800,9600],[8800,3300,12e3,3400],[8800,5e3,12e3,5100]],Bu=[["N",900,1800,"wh"],["N",7300,8100,"wh"],["N",9700,11100,"w"],["N",3e3,4e3,"d"],["E",3700,4700,"w"],["E",6400,7800,"w"],["S",9700,11300,"w"],["S",6700,8100,"w"],["S",800,2400,"w"],["S",3300,5100,"d"],["W",7300,8900,"w"],["W",4300,5700,"w"]],cv=[["h",2700,800,2050],["h",4600,700,2050],["h",6100,700,2050],["v",2350,800,2450],["v",2350,800,8750],["v",3550,800,8750],["v",5150,700,8750],["v",5050,700,7550],["h",7800,800,5950],["h",2700,1600,3350]],Mr=[8800,3400,12e3,5e3],$s=[800,1e4,5800,12500],kr=[2500,-1400,4500,0],tn=.4,fi=.25,Gr=11,Vr=.25,Sr=tn+Gr*fi+Vr,di=ti.degToRad(30),bi=.5,qe={block:Nt("#DAD7D0"),concrete:Nt("#A9A7A1"),sand:Nt("#C9B28C"),earth:Nt("#5E5042"),xps:Nt("#B8C3C4"),pile:Nt("#3A3C41"),wood:Nt("#B08D66"),yellow:Nt("#FFC014"),metal:Nt("#555B64"),plaster:Nt("#E9E3D7"),plinth:Nt("#3B3C40"),frame:Nt("#26282C"),glass:Nt("#56677A"),deck:Nt("#8A684A"),picket:Nt("#7E6853"),paver:Nt("#A6A197"),spruce:Nt("#FFFFFF"),grassDry:Nt("#95A178"),grass:Nt("#6F8A4E"),snow:Nt("#F1F3F5"),autumnGrass:Nt("#B09A62"),birchLeaf:Nt("#86A05E"),autumnLeaf:Nt("#D99A35"),bush:Nt("#56714A"),warm:Nt("#FFB46A"),soffit:Nt("#D9D3C7"),sill:Nt("#A3A7AD")};function hv(i,t){t=t||{};let e=!!t.reduce;us&&us.ticker.lagSmoothing(250,50);let n=t.onEvent||function(){},s=Math.min(window.innerWidth,window.innerHeight)<600||/Mobi|Android/i.test(navigator.userAgent),r=new $c({antialias:!0,alpha:!1,powerPreference:"high-performance"}),o=r.getContext(),a=o.getExtension("WEBGL_debug_renderer_info"),c=a?String(o.getParameter(a.UNMASKED_RENDERER_WEBGL)):"",l=new URLSearchParams(location.search).get("q"),h=/SwiftShader|llvmpipe|Mali-(4|T[67])|Adreno \(TM\) [345]\d\d|PowerVR SGX|Intel\(R\) HD Graphics [2-5]\d{2,3}\b/i.test(c),m=/Radeon\(TM\) Vega \d|Vega \d Graphics|UHD Graphics|HD Graphics|Iris/i.test(c),u=l||(h?"low":s||m?"medium":"high"),g={high:1.5,medium:s?1.5:1.25,low:1},x=Math.min(window.devicePixelRatio||1,g[u]);r.setPixelRatio(x),r.outputColorSpace=Fi,r.toneMapping=Lr,r.toneMappingExposure=1,r.shadowMap.enabled=!0,r.shadowMap.type=Ir,r.shadowMap.autoUpdate=!1,r.localClippingEnabled=!0;let M=r.domElement;M.className="h3d__canvas",i.appendChild(M),i.classList.add("q-"+u);let f=new _o,p=new Ri(30,1,.5,600),b={top:{value:Nt("#9DB4C8")},hor:{value:Nt("#E8E3D8")},sunDir:{value:new D(.5,.4,.6).normalize()},sunCol:{value:Nt("#FFE2B8")},sunAmt:{value:.35}},T=new Yn({side:Ei,depthWrite:!1,fog:!1,uniforms:b,vertexShader:"varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:"uniform vec3 top; uniform vec3 hor; uniform vec3 sunDir; uniform vec3 sunCol; uniform float sunAmt; varying vec3 vP;void main(){ float h = clamp(vP.y, 0.0, 1.0); vec3 c = mix(hor, top, pow(h, 0.5));float s = max(dot(normalize(vP), sunDir), 0.0); c += sunCol * (pow(s, 6.0) * 0.4 + pow(s, 900.0) * 2.0) * sunAmt;gl_FragColor = vec4(c, 1.0); }"});f.add(new Fe(new Pi(500,32,16),T)),f.fog=new la(Nt("#E6D7C2"),75,300);let v=new va(Nt("#C9D7E4"),Nt("#857A69"),1.25);f.add(v);let C=new Sa(Nt("#FFF1DE"),2.4);C.castShadow=!0;let R=u==="high"&&!s?2048:1024;C.shadow.mapSize.set(R,R),C.shadow.bias=-4e-4,C.shadow.normalBias=.03,C.shadow.radius=4;let d=C.shadow.camera;d.left=-21,d.right=21,d.top=21,d.bottom=-21,d.near=5,d.far=100,f.add(C,C.target);let _=new Ao(Nt("#FFB46A"),0,8,1.6),N=new Ao(Nt("#FFB46A"),0,9,1.6);f.add(_,N);let w={block:new Kt({color:16777215,roughness:.95}),concrete:new Kt({color:qe.concrete,roughness:.9}),sand:new Kt({color:qe.sand,roughness:1}),earth:new Kt({color:qe.earth,roughness:1,transparent:!0,opacity:0,polygonOffset:!0,polygonOffsetFactor:-2,depthWrite:!1}),xps:new Kt({color:qe.xps,roughness:.8}),pile:new Kt({color:qe.pile,roughness:.45,metalness:.6}),wood:new Kt({color:qe.wood,roughness:.85}),yellow:new Kt({color:qe.yellow,roughness:.6,emissive:qe.yellow,emissiveIntensity:.15}),metal:new Kt({color:qe.metal,roughness:.5,metalness:.2}),rib:new Kt({color:Nt("#7E858F"),roughness:.3,metalness:.35}),plaster:new Kt({color:qe.plaster.clone(),roughness:.93,clippingPlanes:[new Oi(new D(0,-1,0),0)]}),plinth:new Kt({color:qe.plinth,roughness:.8}),frame:new Kt({color:qe.frame,roughness:.55,metalness:.25}),glass:new Kt({color:qe.glass,roughness:.04,metalness:.65,emissive:qe.warm,emissiveIntensity:0}),deck:new Kt({color:16777215,roughness:.82}),picket:new Kt({color:qe.picket,roughness:.85}),post:new Kt({color:qe.frame,roughness:.5,metalness:.4}),paver:new Kt({color:16777215,roughness:.95}),spruce:new Kt({color:16777215,roughness:1,vertexColors:!0}),trunk:new Kt({color:16777215,roughness:.9,vertexColors:!0}),leaf:new Kt({color:qe.birchLeaf.clone(),roughness:1,vertexColors:!0}),bush:new Kt({color:qe.bush.clone(),roughness:1,vertexColors:!0}),twig:new Kt({color:16777215,roughness:.85,vertexColors:!0}),haze:new Kt({color:Nt("#B9B2AA"),roughness:1,transparent:!0,opacity:.34,depthWrite:!1}),office:new Yi({color:qe.yellow,transparent:!0,opacity:0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4}),roofSnow:new Kt({color:qe.snow,roughness:.9,transparent:!0,opacity:0}),soffit:new Kt({color:qe.soffit,roughness:.9}),sill:new Kt({color:qe.sill,roughness:.4,metalness:.5}),chrome:new Kt({color:Nt("#D2D5DA"),roughness:.25,metalness:.9}),lamp:new Kt({color:Nt("#FFF0D8"),emissive:qe.warm,emissiveIntensity:0,roughness:.5}),film:new Kt({color:Nt("#DCE5EA"),roughness:.12,metalness:.1,transparent:!0,opacity:.32,depthWrite:!1}),bag:new Kt({color:Nt("#E6E2DA"),roughness:.9}),truck:new Kt({color:16777215,roughness:.5,metalness:.15,vertexColors:!0})};Wf(w.block),Xf(w.plaster),Yf(w.metal),w.plinth.clippingPlanes=w.plaster.clippingPlanes;{let L=document.createElement("canvas");L.width=64,L.height=8;let z=L.getContext("2d");z.fillStyle="#808080",z.fillRect(0,0,64,8),z.fillStyle="#9a9a9a",z.fillRect(30,0,4,8);let H=new hr(L);H.wrapS=H.wrapT=as,w.metal.bumpMap=H,w.metal.bumpScale=.6}let F=u==="low"?80:140,G=new wi(640,640,F,F);G.rotateX(-Math.PI/2);let $=(L,z)=>{let H=Math.hypot(L,z),V=ti.smoothstep(H,26,70);return(Math.sin(L*.04)*Math.cos(z*.045)*3+Math.sin(L*.09+z*.06)*1.1)*V};{let L=G.attributes.position;for(let z=0;z<L.count;z++)L.setY(z,$(L.getX(z),L.getZ(z)));G.computeVertexNormals()}let O=new Kt({color:qe.grassDry.clone(),roughness:1});qf(O);let Z=new Fe(G,O);Z.receiveShadow=!0,f.add(Z);let st=(L,z)=>{let H=document.createElement("canvas");H.width=H.height=z;let V=H.getContext("2d"),Ct=V.createRadialGradient(z/2,z/2,0,z/2,z/2,z/2);return L.forEach(([qt,Vt])=>Ct.addColorStop(qt,Vt)),V.fillStyle=Ct,V.fillRect(0,0,z,z),new hr(H)},et=st([[0,"rgba(0,0,0,0.55)"],[.15,"rgba(0,0,0,0.5)"],[1,"rgba(0,0,0,0)"]],128),xt=st([[0,"rgba(255,200,130,1)"],[.35,"rgba(255,170,90,0.35)"],[1,"rgba(255,150,70,0)"]],64),Q=st([[0,"rgba(255,255,255,1)"],[1,"rgba(255,255,255,0)"]],32),rt=new Fe(new wi(1,1),new Yi({map:et,transparent:!0,depthWrite:!1,opacity:0,polygonOffset:!0,polygonOffsetFactor:-3}));rt.rotation.x=-Math.PI/2,rt.position.y=.02,f.add(rt);let gt=[new Yi({color:Nt("#3E5548"),fog:!0}),new Yi({color:Nt("#6E8584"),fog:!0})],le=[Nt("#3E5548"),Nt("#738A88")],Me=new Fe(Nu(190,8,7,3,260),gt[0]),tt=new Fe(Nu(290,16,12,9,200),gt[1]);f.add(Me,tt);let ut=new Pe(1,1,1),re=new Tn(.5,.5,1,12),me=[Lu(1),Lu(2)],Ht=zf(5),Re=nh(7,7,.17,.13,.6),mn=nh(11,4,.35,.42,.3),we=Gf(9),Ye=nh(13,5,.15,.12,.62),Rt=new qn,en=null,Hn=[];{let L=u==="low"?80:u==="medium"?120:170,z=new yi(me[0],w.spruce,L),H=new yi(Ht,w.trunk,40),V=new yi(Re,w.leaf,40),Ct=new yi(we,w.twig,40),qt=new yi(Ye,w.haze,40),Vt=yr(17),dt=0,ct=0;for(let at=0;at<L*2&&dt<L;at++){let te=Vt()*Math.PI*2,ie=38+Math.pow(Vt(),.7)*95,nt=Math.sin(te),Yt=Math.cos(te);if(Yt>.15&&ie<110)continue;let Je=nt*ie,Et=Yt*ie,It=$(Je,Et);if(Vt()<.18&&ct<40&&ie<80){let Ot=9+Vt()*5;Rt.position.set(Je,It,Et),Rt.scale.set(Ot,Ot,Ot),Rt.rotation.set(0,Vt()*6,0),Rt.updateMatrix(),H.setMatrixAt(ct,Rt.matrix),V.setMatrixAt(ct,Rt.matrix),Ct.setMatrixAt(ct,Rt.matrix),qt.setMatrixAt(ct,Rt.matrix),ct++;continue}let de=11+Vt()*10;Rt.position.set(Je,It-.3,Et),Rt.scale.set(de*(.9+Vt()*.3),de,de*(.9+Vt()*.3)),Rt.rotation.set(0,Vt()*6,0),Rt.updateMatrix(),z.setMatrixAt(dt++,Rt.matrix)}z.count=dt,H.count=ct,V.count=ct,Ct.count=ct,qt.count=ct,Ct.visible=qt.visible=!1,f.add(z,H,V,Ct,qt),en=V,Hn=[Ct,qt]}let un={uTime:{value:0},uWind:{value:u==="low"?0:1},uZone:{value:[0,0,1,1]},uZoneK:{value:0},uHouse:{value:[0,0,1,1]},uHouseK:{value:0},uSnow:{value:0},uGrow:{value:1},uPath:{value:[0,0,.1,.1]},uPathK:{value:0}},Dn=new Kt({color:Nt("#FFFFFF"),roughness:.95,side:Mi});Zf(Dn,un);let an=s?5e3:26e3,Wn={high:an,medium:s?an:Math.round(an*.55),low:s?2200:2500},Nn=kf();{let L=Nn.attributes.normal;for(let z=0;z<L.count;z++)L.setXYZ(z,0,1,0)}let Rn=new yi(Nn,Dn,an);{let L=yr(99),z=new Bt,H=[Nt("#7C9457"),Nt("#718C4E"),Nt("#87995D"),Nt("#93A062"),Nt("#6A8449")];for(let V=0;V<an;V++){let Ct,qt,Vt=s?30:34,dt=s?-19:-21,ct=s?35:38,at=s?12:14,te=s?16:22;if(V%3)Ct=(L()-.5)*Vt,qt=dt+L()*ct;else{let nt=L()*6.283,Yt=at+L()*te;Ct=Math.cos(nt)*Yt,qt=Math.sin(nt)*Yt}let ie=.8+L()*.5;Rt.position.set(Ct,$(Ct,qt),qt),Rt.rotation.set((L()-.5)*.3,L()*6.28,0),Rt.scale.set(ie,ie*(.75+L()*.5),ie),Rt.updateMatrix(),Rn.setMatrixAt(V,Rt.matrix),Rn.setColorAt(V,z.copy(H[L()*H.length|0]).multiplyScalar(.94+L()*.14))}Rn.count=Wn[u],Rn.frustumCulled=!1,Rn.receiveShadow=!0,f.add(Rn)}class he{constructor(z,H,V,Ct,qt){qt=qt||{},this.items=V,this.mode=Ct,this.d=qt.d||.12,this.h=qt.h||1.6,this.mesh=new yi(z,H,Math.max(1,V.length)),this.mesh.count=V.length,this.mesh.instanceMatrix.setUsage(Ga),this.mesh.castShadow=qt.cast!==!1,this.mesh.receiveShadow=qt.receive!==!1,this.mesh.frustumCulled=!1,qt.colors&&V.forEach((Vt,dt)=>this.mesh.setColorAt(dt,Vt.c)),this.last=-1,this.update(0,!0)}update(z,H){if(!H&&Math.abs(z-this.last)<1e-5)return!1;this.last=z;let V=this.d,Ct=this.items,qt=this.mode,Vt=!1,dt=!1;for(let ct=0;ct<Ct.length;ct++){let at=Ct[ct],te=zn((z-at.t*(1-V))/V),ie=te<=.001?0:te>=1?2:1;if(ie!==0&&(Vt=!0),!(!H&&ie!==1&&at._s===ie)){if(at._s=ie,dt=!0,te<=.001)Rt.scale.set(0,0,0),Rt.position.set(at.x,at.y,at.z),Rt.rotation.set(0,0,0);else if(Rt.rotation.set(at.rx||0,at.ry||0,at.rz||0,"YXZ"),qt==="drop"){let nt=zr(Math.min(1,te/.8)),Yt=te>.72?Math.sin((te-.72)/.28*Math.PI)*.06:0;Rt.position.set(at.x,at.y+(1-nt)*this.h-at.sy*Yt/2,at.z),Rt.scale.set(at.sx*(1+Yt*.4),at.sy*(1-Yt),at.sz*(1+Yt*.4))}else if(qt==="grow"){let nt=zr(te);Rt.position.set(at.x,at.y-at.sy/2+at.sy*nt/2,at.z),Rt.scale.set(at.sx,Math.max(1e-4,at.sy*nt),at.sz)}else if(qt==="growBase"){let nt=jf(te);Rt.position.set(at.x,at.y,at.z),Rt.scale.set(at.sx*nt,at.sy*nt,at.sz*nt)}else if(qt==="screw"){let nt=zr(te);Rt.position.set(at.x,at.y+(1-nt)*this.h,at.z),Rt.rotation.y=(1-nt)*14,Rt.scale.set(at.sx,at.sy,at.sz)}else if(qt==="slideX"){let nt=zr(te);Rt.position.set(at.x-at.sx/2+at.sx*nt/2,at.y,at.z),Rt.scale.set(Math.max(1e-4,at.sx*nt),at.sy,at.sz)}else{let nt=jf(te);Rt.position.set(at.x,at.y,at.z),Rt.scale.set(at.sx*nt,at.sy*nt,at.sz*nt)}Rt.updateMatrix(),this.mesh.setMatrixAt(ct,Rt.matrix)}}return dt&&(this.mesh.instanceMatrix.needsUpdate=!0),this.mesh.visible=Vt,!0}}let ln=null,P={},Tt={},nn={},$t=1,it=L=>(L-xi/2)/1e3*$t,Ee=L=>(L-ri/2)/1e3*$t,ye=new Set([ut,re,Nn,Ht,Re,mn,we,Ye,...me]);function xe(L,z,H,V,Ct){let qt=[],Vt=L,dt=Ct.slice().sort((at,te)=>at[0]-te[0]);for(let at of dt)at[1]<=Vt||at[0]>=z||(at[0]>Vt&&qt.push([Vt,at[0]]),Vt=Math.max(Vt,at[1]));Vt<z&&qt.push([Vt,z]);let ct=[];for(let[at,te]of qt){let ie=at,nt=L+V+Math.ceil((ie-L-V)/H+1e-6)*H;for(nt-ie<.08*H&&(nt+=H);ie<te-1e-4;){let Yt=Math.min(nt,te);Yt-ie>.02&&ct.push([ie,Yt]),ie=Yt,nt+=H}}return ct}let A=L=>L==="d"?[0,8]:L==="wh"?[5,8]:[3,8];function S(L){ln&&(f.remove(ln),ln.traverse(Et=>{Et.geometry&&!ye.has(Et.geometry)&&Et.geometry.dispose(),Et.isInstancedMesh&&Et.dispose()})),$t=L,ln=new je,P={},Tt={},nn={};let z=xi/1e3*$t,H=ri/1e3*$t,V=li/1e3*$t,Ct={N:{fixed:"z",c:Ee(li/2)},S:{fixed:"z",c:Ee(ri-li/2)},W:{fixed:"x",c:it(li/2)},E:{fixed:"x",c:it(xi-li/2)}};{let It=[[-z/2,-H/2],[z/2,-H/2],[z/2,H/2],[-z/2,H/2]],de=[],Ot=[];It.forEach(([jt,oe],ae)=>{let Zt=Math.sign(jt),Mt=Math.sign(oe);[[jt+Zt*1.2,oe],[jt,oe+Mt*1.2]].forEach(([ue,Le],ve)=>{let pe=(ae*2+ve)/8;de.push({x:ue,y:.3,z:Le,sx:.06,sy:.6,sz:.06,t:pe}),Ot.push({x:ue,y:.62,z:Le,sx:.07,sy:.06,sz:.07,t:pe})})}),P.stake=new he(ut,w.wood,de,"grow",{d:.3}),P.stakeTip=new he(ut,w.yellow,Ot,"pop",{d:.3});let At=.5,ee=.014;P.string=new he(ut,w.yellow,[{x:0,y:At,z:-H/2,sx:z+2*1.2,sy:ee,sz:ee,t:.2},{x:z/2,y:At,z:0,sx:ee,sy:ee,sz:H+2*1.2,t:.4},{x:0,y:At,z:H/2,sx:z+2*1.2,sy:ee,sz:ee,t:.6},{x:-z/2,y:At,z:0,sx:ee,sy:ee,sz:H+2*1.2,t:.8}],"slideX",{d:.35,cast:!1}),P.lime=new he(ut,new Yi({color:15987178}),[{x:0,y:.012,z:-H/2,sx:z,sy:.01,sz:.05,t:.3},{x:z/2,y:.012,z:0,sx:.05,sy:.01,sz:H,t:.5},{x:0,y:.012,z:H/2,sx:z,sy:.01,sz:.05,t:.7},{x:-z/2,y:.012,z:0,sx:.05,sy:.01,sz:H,t:.9}],"slideX",{d:.4,cast:!1}),nn.dimW=new D(-z*.24,.5,H/2+1.2+.2),nn.dimD=new D(z/2+1.2+.2,.5,0),nn.found=new D(z/2,tn,H/2)}Tt.earth=new Fe(new wi(z+3,H+3),w.earth),Tt.earth.rotation.x=-Math.PI/2,Tt.earth.position.y=.015,Tt.earth.receiveShadow=!0,ln.add(Tt.earth),Tt.sand=new Fe(ut,w.sand),Tt.sand.receiveShadow=!0,ln.add(Tt.sand);{let Et=[],It=1.2*$t,de=.6*$t,Ot=z+.3,At=H+.3,ee=Math.ceil(Ot/It)+1,jt=Math.ceil(At/de);for(let oe=0;oe<ee;oe++)for(let ae=0;ae<jt;ae++){let Zt=ae%2*It*.5,Mt=Math.max(-Ot/2,-Ot/2+oe*It-Zt),ue=Math.min(-Ot/2+(oe+1)*It-Zt,Ot/2);if(ue-Mt<.05)continue;let Le=-At/2+ae*de,ve=Math.min(Le+de,At/2),pe=(Mt+ue)/2,Ge=(Le+ve)/2;Et.push({x:pe,y:.21,z:Ge,sx:ue-Mt-.015,sy:.1,sz:ve-Le-.015,t:zn((pe+Ot/2)/Ot*.75+(Ge+At/2)/At*.25)})}P.xps=new he(ut,w.xps,Et,"drop",{d:.12,h:1.2})}Tt.slab=new Fe(ut,w.concrete),Tt.slab.castShadow=Tt.slab.receiveShadow=!0,ln.add(Tt.slab);{let Et=[],It=[],de=(ae,Zt,Mt,ue,Le)=>{let ve=Math.hypot(Mt-ae,ue-Zt),pe=Math.max(1,Math.round(ve/Le));for(let Ge=0;Ge<=pe;Ge++)It.push([vn(ae,Mt,Ge/pe),vn(Zt,ue,Ge/pe)])},Ot=z/2-V/2,At=H/2-V/2;de(-Ot,-At,Ot,-At,2.1*$t),de(-Ot,At,Ot,At,2.1*$t),de(-Ot,-At,-Ot,At,2.1*$t),de(Ot,-At,Ot,At,2.1*$t),de(it(8750),-At,it(8750),At,2.1*$t),de(-Ot,Ee(3350),it(8750),Ee(3350),2.1*$t);let ee=new Set;It.forEach(([ae,Zt])=>{let Mt=Math.round(ae*4)+":"+Math.round(Zt*4);ee.has(Mt)||(ee.add(Mt),Et.push({x:ae,y:.15-1.4,z:Zt,sx:.12,sy:2.8,sz:.12,t:zn((ae+z/2)/z*.7+(Zt+H/2)/H*.3)}))}),P.piles=new he(re,w.pile,Et,"screw",{d:.1,h:2.6});let jt=.25,oe=.3;P.grill=new he(ut,w.concrete,[{x:0,y:jt,z:-At,sx:z,sy:oe,sz:V,t:0},{x:Ot,y:jt,z:0,sx:V,sy:oe,sz:H,t:.2},{x:0,y:jt,z:At,sx:z,sy:oe,sz:V,t:.4},{x:-Ot,y:jt,z:0,sx:V,sy:oe,sz:H,t:.6},{x:it(8750),y:jt,z:0,sx:.3*$t,sy:oe,sz:H-V,t:.8},{x:(it(8750)-Ot)/2,y:jt,z:Ee(3350),sx:it(8750)+Ot,sy:oe,sz:.3*$t,t:.9}],"slideX",{d:.35}),Tt.floor=new Fe(ut,w.concrete),Tt.floor.castShadow=Tt.floor.receiveShadow=!0,ln.add(Tt.floor)}Tt.office=new Fe(new wi(1,1),w.office),Tt.office.rotation.x=-Math.PI/2,Tt.office.position.set((it(Mr[0])+it(Mr[2]))/2,tn+.012,(Ee(Mr[1])+Ee(Mr[3]))/2),Tt.office.scale.set(it(Mr[2])-it(Mr[0]),Ee(Mr[3])-Ee(Mr[1]),1),ln.add(Tt.office),nn.office=Tt.office.position.clone().setY(tn+.3);let qt=[],Vt=[],dt=(Et,It)=>new Bt(qe.block).multiplyScalar(.93+.09*bs(Et*.013+It*7.7));for(let Et=0;Et<Gr;Et++){let It=tn+Et*fi+fi/2,de=Et%2===1;for(let Ot of["N","S","W","E"]){let At=Ct[Ot],ee,jt;Ot==="N"||Ot==="S"?(ee=de?li:0,jt=de?xi-li:xi):(ee=de?0:li,jt=de?ri:ri-li);let oe=[],ae=[];Bu.filter(Zt=>Zt[0]===Ot).forEach(Zt=>{let[Mt,ue]=A(Zt[3]);Et>=Mt&&Et<=ue&&oe.push([Zt[1],Zt[2]]),Et===ue+1&&ae.push([Zt[1]-250,Zt[2]+250])}),xe(ee,jt,600,de?300:0,oe.concat(ae)).forEach(([Zt,Mt])=>{let ue=(Zt+Mt)/2,Le=(Mt-Zt)/1e3*$t,ve=Ot==="N"?ue/xi*.25:Ot==="E"?.25+ue/ri*.25:Ot==="S"?.5+(1-ue/xi)*.25:.75+(1-ue/ri)*.25,pe=zn((Et+ve*.9)/(Gr+.2)),Ge=At.fixed==="z"?{x:it(ue),y:It,z:At.c,sx:Le-.01,sy:fi-.01,sz:V,t:pe}:{x:At.c,y:It,z:Ee(ue),sx:V,sy:fi-.01,sz:Le-.01,t:pe};Ge.c=dt(ue+Ot.charCodeAt(0)*97,Et),qt.push(Ge)}),ae.forEach(([Zt,Mt])=>{let ue=(Zt+Mt)/2,Le=(Mt-Zt)/1e3*$t,ve=At.fixed==="z"?{x:it(ue),y:It,z:At.c,sx:Le,sy:fi,sz:V*.98}:{x:At.c,y:It,z:Ee(ue),sx:V*.98,sy:fi,sz:Le};ve.t=Vt.length%13/13,Vt.push(ve)})}lv.forEach((Ot,At)=>{let ee=Ot[2]-Ot[0]>Ot[3]-Ot[1],jt=ee?Ot[0]:Ot[1],oe=ee?Ot[2]:Ot[3],ae=ee?(Ot[1]+Ot[3])/2:(Ot[0]+Ot[2])/2,Zt=[];cv.forEach(Mt=>{Mt[0]==="h"!==ee||Math.abs(Mt[3]-ae)>60||Et<=8&&Zt.push([Mt[1],Mt[1]+Mt[2]])}),xe(jt,oe,600,de?300:0,Zt).forEach(([Mt,ue])=>{let Le=(Mt+ue)/2,ve=(ue-Mt)/1e3*$t,pe=zn((Et+.95)/(Gr+.2)),Ge=ee?{x:it(Le),y:It,z:Ee(ae),sx:ve-.01,sy:fi-.01,sz:.1*$t,t:pe}:{x:it(ae),y:It,z:Ee(Le),sx:.1*$t,sy:fi-.01,sz:ve-.01,t:pe};Ge.c=dt(Le+At*31,Et).multiplyScalar(1.02),qt.push(Ge)})})}P.walls=new he(ut,w.block,qt,"drop",{d:.06,h:1.4,colors:!0}),P.lintel=new he(ut,w.concrete,Vt,"drop",{d:.25,h:.8});{let Et=tn+Gr*fi+Vr/2;P.belt=new he(ut,w.concrete,[{x:0,y:Et,z:Ee(li/2),sx:z,sy:Vr,sz:V,t:0},{x:it(xi-li/2),y:Et,z:0,sx:V,sy:Vr,sz:H-2*V,t:.25},{x:0,y:Et,z:Ee(ri-li/2),sx:z,sy:Vr,sz:V,t:.5},{x:it(li/2),y:Et,z:0,sx:V,sy:Vr,sz:H-2*V,t:.75}],"grow",{d:.3}),nn.belt=new D(it(xi-li/2),Et+.2,Ee(ri-li/2)),nn.walls=new D(it(xi*.62),tn+1.6,Ee(ri))}{let Et=[];for(let It=0;It<12;It++){let de=ri/2e3*$t-(It+1)*fi/Math.tan(di)-.05;if(de<.15)break;let Ot=Sr+It*fi+fi/2;for(let At of[it(li/2),it(xi-li/2)])xe(-de*1e3,de*1e3,600*$t,It%2?300*$t:0,[]).forEach(([ee,jt])=>{Et.push({x:At,y:Ot,z:(ee+jt)/2e3,sx:V,sy:fi-.01,sz:(jt-ee)/1e3-.01,t:zn(It/11+(At>0?.04:0)),c:dt(ee+At*7,It+20)})})}P.gable=new he(ut,w.block,Et,"drop",{d:.12,h:1,colors:!0})}let ct=ri/2e3*$t,at=(ct+bi)/Math.cos(di),te=-z/2-bi,ie=z/2+bi,nt=Sr+ct*Math.tan(di),Yt=nt-(ct+bi)*Math.tan(di),Je=(Et,It)=>{let de=Et*(ct+bi)/2;return{y:nt-(ct+bi)/2*Math.tan(di)+Math.cos(di)*It,z:de+Et*Math.sin(di)*It}};{let Et=[],It=[],de=[],Ot=[],At=[];for(let Zt of[1,-1]){let Mt=Math.round((ie-te)/.6);for(let pe=0;pe<=Mt;pe++){let Ge=vn(te+.05,ie-.05,pe/Mt),$e=Je(Zt,.1);Et.push({x:Ge,y:$e.y,z:$e.z,sx:.06,sy:.2,sz:at,rx:Zt*di,t:zn(pe/Mt*.85+(Zt<0?.1:0))})}let ue=.5,Le=Math.ceil((ie-te)/ue);for(let pe=0;pe<Le;pe++){let Ge=te+pe*ue,$e=Math.min(Ge+ue,ie),Vn=zn(pe/Le*.9+(Zt<0?.06:0)),Ve=Je(Zt,.215),An=Je(Zt,.245),Cn=Je(Zt,.27);It.push({x:(Ge+$e)/2,y:Ve.y,z:Ve.z,sx:$e-Ge-.004,sy:.02,sz:at+.06,rx:Zt*di,t:Vn}),de.push({x:$e,y:An.y,z:An.z,sx:.05,sy:.055,sz:at+.06,rx:Zt*di,t:Vn}),Ot.push({x:(Ge+$e)/2,y:Cn.y+.02,z:Cn.z,sx:$e-Ge,sy:.08,sz:at-.35,rx:Zt*di,t:0})}let ve=.9;for(let pe of[0,.1]){let Ge=Zt*(ct+bi-(ve+pe)*Math.cos(di)),$e=Yt+(ve+pe)*Math.sin(di)+.3;At.push({x:0,y:$e-.02,z:Ge,sx:z*.9,sy:.018,sz:.018,t:0})}}P.rafters=new he(ut,w.wood,Et,"drop",{d:.15,h:1.2}),P.metal=new he(ut,w.metal,It,"drop",{d:.14,h:1.6}),P.ribs=new he(ut,w.rib,de,"drop",{d:.14,h:1.6,cast:!1}),P.roofSnow=new he(ut,w.roofSnow,Ot,"pop",{d:.01,cast:!1}),P.guards=new he(ut,w.frame,At,"pop",{d:1,cast:!1});let ee=[],jt=[],oe=[],ae=[];for(let Zt of[1,-1]){ee.push({x:0,y:Yt+.08,z:Zt*(ct+bi+.02),sx:ie-te+.06,sy:.24,sz:.04,t:0}),jt.push({x:0,y:Yt-.03,z:Zt*(ct+bi/2+.03),sx:ie-te,sy:.02,sz:bi-.02,t:0}),oe.push({x:0,y:Yt+.02,z:Zt*(ct+bi+.12),sx:ie-te+.1,sy:.12,sz:.14,t:0});for(let Mt of[-1,1])ae.push({x:Mt*(z/2+.15),y:(Yt+.02)/2,z:Zt*(ct+bi+.12),sx:.09,sy:Yt+.02,sz:.09,t:0})}for(let Zt of[te-.02,ie+.02])for(let Mt of[1,-1]){let ue=Je(Mt,.1);ee.push({x:Zt,y:ue.y,z:ue.z,sx:.04,sy:.28,sz:at+.05,rx:Mt*di,t:0});let Le=Je(Mt,-.02);jt.push({x:Zt+Math.sign(Zt)*-.25,y:Le.y,z:Le.z,sx:.48,sy:.02,sz:at,rx:Mt*di,t:0})}P.fascia=new he(ut,w.frame,ee,"pop",{d:1}),P.soffit=new he(ut,w.soffit,jt,"pop",{d:1,cast:!1}),P.gutter=new he(ut,w.frame,oe,"pop",{d:1,cast:!1}),P.pipes=new he(re,w.frame,ae,"grow",{d:1}),Tt.ridge=new Fe(ut,w.metal),Tt.ridge.position.set(0,nt+.26,0),Tt.ridge.rotation.x=Math.PI/4,Tt.ridge.userData.size=[ie-te,.24,.24],Tt.ridge.castShadow=!0,ln.add(Tt.ridge),nn.roof=new D(-z*.18,nt-.6,ct*.45)}{let Et=[],It=[],de=[],Ot=[],At=[],ee=[],jt=[];Bu.forEach(([oe,ae,Zt,Mt])=>{let[ue,Le]=A(Mt),ve=tn+ue*fi,pe=tn+(Le+1)*fi,Ge=(ae+Zt)/2,$e=(Zt-ae)/1e3*$t,Vn=Ct[oe],Ve=oe==="N"||oe==="W"?-1:1,An=V*.12*Ve,Cn=.065,In=(Ni,ps,ms)=>Vn.fixed==="z"?{x:it(Ge)+Ni,y:ps,z:Vn.c+(ms===void 0?An:ms)}:{x:Vn.c+(ms===void 0?An:ms),y:ps,z:Ee(Ge)+Ni},kn=(Ni,ps,ms)=>Vn.fixed==="z"?{sx:Ni,sy:ps,sz:ms||.1}:{sx:ms||.1,sy:ps,sz:Ni},$n=zn(Et.length/80),fs=(Ni,ps,ms,tl)=>Et.push(Object.assign(In(Ni,ps),kn(ms,tl),{t:$n}));fs(0,pe-Cn/2,$e,Cn),fs(0,ve+Cn/2,$e,Cn),fs(-$e/2+Cn/2,(ve+pe)/2,Cn,pe-ve),fs($e/2-Cn/2,(ve+pe)/2,Cn,pe-ve),Mt!=="d"&&$e>1.1&&fs(0,(ve+pe)/2,Cn*.8,pe-ve),Mt==="w"&&fs(0,ve+(pe-ve)*.72,$e,Cn*.7),Mt==="d"&&$e>1.2&&fs(0,(ve+pe)/2,Cn,pe-ve);let Cs=Object.assign(In(0,(ve+pe)/2),kn($e-.06,pe-ve-.06,.03),{t:$n,door:Mt==="d"&&$e<1.2});if(Cs.door?Ot.push(Cs):(Mt==="d"&&(Cs.terraceDoor=!0),It.push(Cs)),Mt!=="d"&&de.push(Object.assign(In(0,ve-.02,Ve*(V/2+.11)),kn($e+.1,.03,.2),{t:$n})),Cs.door){At.push(Object.assign(In($e*.36,tn+1.05,An+Ve*.06),kn(.04,.45,.04),{t:$n}));for(let Ni of[-1,1])jt.push(Object.assign(In(Ni*($e/2+.35),tn+2.05,Ve*(V/2+.12)),kn(.14,.26,.14),{t:$n})),ee.push(Object.assign(In(Ni*($e/2+.35),tn+1.95,Ve*(V/2+.17)),kn(.09,.12,.05),{t:$n}))}Mt==="d"&&$e>1.2&&(jt.push(Object.assign(In($e/2+.4,tn+2.05,Ve*(V/2+.12)),kn(.14,.26,.14),{t:$n})),ee.push(Object.assign(In($e/2+.4,tn+1.95,Ve*(V/2+.17)),kn(.09,.12,.05),{t:$n})))}),P.frames=new he(ut,w.frame,Et,"pop",{d:.2}),P.glass=new he(ut,w.glass,It,"pop",{d:.2,cast:!1}),P.door=new he(ut,w.frame,Ot,"pop",{d:.5}),P.handle=new he(ut,w.chrome,At,"pop",{d:.5,cast:!1}),P.sill=new he(ut,w.sill,de,"pop",{d:.3}),P.lampBody=new he(ut,w.frame,jt,"pop",{d:.5,cast:!1}),P.lamp=new he(ut,w.lamp,ee,"pop",{d:.5,cast:!1}),Tt.glows=new je,It.concat(ee).forEach((oe,ae)=>{let Zt=ae>=It.length,Mt=new yo(new Cr({map:xt,color:16777215,transparent:!0,opacity:0,depthWrite:!1,blending:xr,fog:!1})),ue=Zt?1.4:Math.max(oe.sx,oe.sz,.8)*2.2;Mt.scale.set(ue,ue*.9,1),Mt.position.set(oe.x,oe.y,oe.z),Mt.userData.lamp=Zt,Tt.glows.add(Mt)}),ln.add(Tt.glows)}{let Et=V/2+.035,It=.07,de=[],Ot=[];for(let ee of["N","S","W","E"]){let jt=Ct[ee],oe=ee==="N"||ee==="W"?-1:1,ae=ee==="N"||ee==="S",Zt=ae?-It*1e3/$t:li,Mt=ae?xi+It*1e3/$t:ri-li,ue=Bu.filter(ve=>ve[0]===ee),Le=[0,3,5,9,Gr];for(let ve=0;ve<Le.length-1;ve++){let pe=Le[ve],Ge=Le[ve+1],$e=[];ue.forEach(Vn=>{let[Ve,An]=A(Vn[3]);Ve<Ge&&An+1>pe&&$e.push([Vn[1],Vn[2]])}),xe(Zt,Mt,1e9,0,$e).forEach(([Vn,Ve])=>{let An=(Vn+Ve)/2,Cn=(Ve-Vn)/1e3*$t,In=tn+pe*fi+(pe===0?.04:0),kn=tn+Ge*fi+(Ge===Gr?Vr:0);de.push(ae?{x:it(An),y:(In+kn)/2,z:jt.c+oe*Et,sx:Cn,sy:kn-In,sz:It}:{x:jt.c+oe*Et,y:(In+kn)/2,z:Ee(An),sx:It,sy:kn-In,sz:Cn})})}ue.forEach(([,ve,pe,Ge])=>{let[$e,Vn]=A(Ge),Ve=tn+$e*fi,An=tn+(Vn+1)*fi,Cn=V*.38,In=jt.c+oe*(V/2-Cn/2+.035);for(let fs of[ve,pe])de.push(ae?{x:it(fs),y:(Ve+An)/2,z:In,sx:.03,sy:An-Ve,sz:Cn}:{x:In,y:(Ve+An)/2,z:Ee(fs),sx:Cn,sy:An-Ve,sz:.03});let kn=(ve+pe)/2,$n=(pe-ve)/1e3*$t;de.push(ae?{x:it(kn),y:An-.015,z:In,sx:$n,sy:.03,sz:Cn}:{x:In,y:An-.015,z:Ee(kn),sx:Cn,sy:.03,sz:$n})}),Ot.push(ae?{x:0,y:tn/2+.02,z:jt.c+oe*Et,sx:z+2*It,sy:tn+.04,sz:It+.01}:{x:jt.c+oe*Et,y:tn/2+.02,z:0,sx:It+.01,sy:tn+.04,sz:H}),Ot.push(ae?{x:0,y:tn+.05,z:jt.c+oe*(Et+.05),sx:z+2*It+.1,sy:.025,sz:.12}:{x:jt.c+oe*(Et+.05),y:tn+.05,z:0,sx:.12,sy:.025,sz:H+.1})}for(let ee of[it(li/2),it(xi-li/2)]){let jt=ee<0?-1:1;for(let oe=0;oe<24;oe++){let ae=Sr+oe*.125,Zt=ri/2e3*$t-(oe+1)*.125/Math.tan(di)+.06;if(Zt<.05)break;de.push({x:ee+jt*Et,y:ae+.0625,z:0,sx:It,sy:.126,sz:Zt*2})}}let At=(ee,jt)=>{let oe=new yi(ut,jt,ee.length);return ee.forEach((ae,Zt)=>{Rt.position.set(ae.x,ae.y,ae.z),Rt.rotation.set(0,0,0),Rt.scale.set(ae.sx,ae.sy,ae.sz),Rt.updateMatrix(),oe.setMatrixAt(Zt,Rt.matrix)}),oe.castShadow=oe.receiveShadow=!0,oe.frustumCulled=!1,oe};Tt.plaster=At(de,w.plaster),Tt.plinth=At(Ot,w.plinth),ln.add(Tt.plaster,Tt.plinth),nn.plaster=new D(it(xi),tn+1.9,Ee(ri*.3))}{let Et=[],It=it($s[0]),de=it($s[2]),Ot=Ee($s[1]),At=Ee($s[3]),ee=Math.round((At-Ot)/.15);for(let Ve=0;Ve<ee;Ve++){let An=Ot+(Ve+.5)*(At-Ot)/ee;Et.push({x:(It+de)/2,y:tn-.06,z:An,sx:de-It,sy:.04,sz:(At-Ot)/ee-.012,t:Ve/ee,c:new Bt(qe.deck).multiplyScalar(.9+bs(Ve*3.3)*.2)})}for(let Ve=0;Ve<2;Ve++)Et.push({x:(It+de)/2,y:(tn-.08)*(1-Ve*.5)/2,z:At+.17+Ve*.32,sx:1.8*$t,sy:(tn-.08)*(1-Ve*.5),sz:.32,t:1,c:qe.deck.clone()});P.deck=new he(ut,w.deck,Et,"slideX",{d:.25,colors:!0});let jt=[],oe=[],ae=tn-.04,Zt=.9,Mt=(It+de)/2,ue=.95*$t,Le=(Ve,An,Cn,In,kn)=>{for(let $n=0;$n<=kn;$n++)jt.push({x:vn(Ve,Cn,$n/kn),y:ae+Zt/2,z:vn(An,In,$n/kn),sx:.07,sy:Zt,sz:.07,t:$n/kn})};Le(It+.05,At-.05,Mt-ue,At-.05,3),Le(Mt+ue,At-.05,de-.05,At-.05,2),Le(It+.05,Ot+.3,It+.05,At-.05,2);let ve=(Ve,An,Cn,In)=>{let kn=Math.hypot(Cn-Ve,In-An),$n=Math.atan2(Cn-Ve,In-An);jt.push({x:(Ve+Cn)/2,y:ae+Zt,z:(An+In)/2,sx:.06,sy:.07,sz:kn,ry:$n,t:1}),oe.push({x:(Ve+Cn)/2,y:ae+Zt+.06,z:(An+In)/2,sx:.1,sy:.05,sz:kn,ry:$n,t:0})};ve(It+.05,At-.05,Mt-ue,At-.05),ve(Mt+ue,At-.05,de-.05,At-.05),ve(It+.05,Ot+.3,It+.05,At-.05),P.rail=new he(ut,w.deck,jt.map(Ve=>Object.assign(Ve,{c:qe.deck.clone().multiplyScalar(.85)})),"grow",{d:.3,colors:!0}),P.railSnow=new he(ut,w.roofSnow,oe,"pop",{d:1,cast:!1}),Tt.deckBase=new Fe(ut,w.concrete),Tt.deckBase.position.set((It+de)/2,(tn-.08)/2,(Ot+At)/2),Tt.deckBase.userData.size=[de-It-.1,tn-.08,At-Ot-.1],Tt.deckBase.castShadow=Tt.deckBase.receiveShadow=!0,ln.add(Tt.deckBase),nn.terrace=new D((It+de)/2,tn+.1,At),N.position.set(it(5600),tn+2.2,Ee(ri)+.6);let pe=it(kr[0]),Ge=it(kr[2]),$e=Ee(kr[1]),Vn=Ee(kr[3]);P.porch=new he(ut,w.concrete,[{x:(pe+Ge)/2,y:(tn-.02)/2,z:($e+Vn)/2,sx:Ge-pe,sy:tn-.02,sz:Vn-$e,t:0},{x:(pe+Ge)/2,y:(tn-.2)/2,z:$e-.17,sx:Ge-pe-.3,sy:tn-.2,sz:.34,t:.15},{x:(pe+Ge)/2,y:(tn-.3)/2,z:$e-.47,sx:Ge-pe-.6,sy:tn-.3,sz:.3,t:.25}],"grow",{d:.4}),P.porchPost=new he(ut,w.post,[{x:pe+.1,y:tn+1.25,z:$e+.1,sx:.1,sy:2.5,sz:.1,t:.35},{x:Ge-.1,y:tn+1.25,z:$e+.1,sx:.1,sy:2.5,sz:.1,t:.45}],"grow",{d:.4}),P.canopy=new he(ut,w.metal,[{x:(pe+Ge)/2,y:tn+2.6,z:($e+Vn)/2-.15,sx:Ge-pe+.5,sy:.08,sz:Vn-$e+.6,rx:-.12,t:0}],"pop",{d:1}),_.position.set((pe+Ge)/2,tn+2.2,$e+.3),nn.porch=new D(Ge+.4,tn+2.6,$e)}{let Et=z/2,It=H/2,de=.03,Ot=Sr,At=Sr+ct*Math.tan(di),ee=[],jt=(ae,Zt)=>{let Mt=new D(Zt[0]-ae[0],Zt[1]-ae[1],Zt[2]-ae[2]),ue=Mt.length();Mt.normalize();let Le=Math.max(1,Math.floor(ue/.62));for(let ve=0;ve<Le;ve++){let pe=(ve+.3)*(ue/Le),Ge=new D(ae[0],ae[1],ae[2]).addScaledVector(Mt,pe),$e=Math.atan2(Mt.x,Mt.z),Vn=-Math.asin(ti.clamp(Mt.y,-1,1));ee.push({x:Ge.x,y:Ge.y,z:Ge.z,sx:.04,sy:.04,sz:Math.min(.36,ue/Le*.6),ry:$e,rx:Vn,t:0})}},oe=[[-Et,It],[Et,It],[Et,-It],[-Et,-It]];for(let ae=0;ae<4;ae++){let Zt=oe[ae],Mt=oe[(ae+1)%4];jt([Zt[0],de,Zt[1]],[Mt[0],de,Mt[1]]),jt([Zt[0],Ot,Zt[1]],[Mt[0],Ot,Mt[1]]),jt([Zt[0],de,Zt[1]],[Zt[0],Ot,Zt[1]])}jt([-Et,At,0],[Et,At,0]);for(let ae of[-Et,Et])jt([ae,Ot,-It],[ae,At,0]),jt([ae,Ot,It],[ae,At,0]);w.ghost=w.ghost||new Yi({color:2369066,transparent:!0,opacity:.55,depthWrite:!1}),P.ghost=new he(ut,w.ghost,ee,"pop",{d:1,cast:!1,receive:!1}),Tt.ghost=P.ghost.mesh}Object.values(P).forEach(Et=>ln.add(Et.mesh)),rt.scale.set(z*1.9,H*2.1,1),f.add(ln),bt(),ht(),typeof Y!="undefined"&&(Y.life={az:-6,pol:66,r:15.5+3*$t,ty:1,tx:it(4200),tz:Ee($s[3])+.8,abs:!0}),St.layout({Wm:z,Dm:H,terr:{x0:it($s[0]),x1:it($s[2]),z0:Ee($s[1]),z1:Ee($s[3]),y:tn-.04}}),un.uZone.value=[0,0,z/2+4,H/2+4],un.uHouse.value=[0,(-H/2-1.9+H/2+2.9)/2,z/2+.3,(H+4.8)/2],Ue=!0,ji(!0)}let q=null;function bt(){q&&f.remove(q),q=new je;let L=xi/1e3*$t,z=ri/1e3*$t,H=Math.max(14,L/2+8),V=-(z/2+12),Ct=z/2+12.5,qt=[],Vt=[],dt=[],ct=[it(3500)-1.4,it(3500)+1.4],at=(Mt,ue,Le,ve,pe,Ge)=>{let $e=Math.hypot(Le-Mt,ve-ue),Vn=Math.ceil($e/2.5),Ve=ue===ve;for(let An=0;An<=Vn;An++){let Cn=An/Vn,In=vn(Mt,Le,Cn),kn=vn(ue,ve,Cn),$n=vn(pe,Ge,Cn);if(Ve&&ue===V&&In>ct[0]&&In<ct[1]||qt.push({x:In,y:.8,z:kn,sx:.08,sy:1.6,sz:.08,t:$n}),An===Vn)continue;let Cs=vn(Mt,Le,(An+1)/Vn),Ni=vn(ue,ve,(An+1)/Vn),ps=(In+Cs)/2;if(Ve&&ue===V&&ps>ct[0]-1.25&&ps<ct[1]+1.25)continue;for(let Xr of[.35,1.2])Vt.push({x:ps,y:Xr,z:(kn+Ni)/2,sx:Ve?Math.abs(Cs-In):.04,sy:.05,sz:Ve?.04:Math.abs(Ni-kn),t:$n});let ms=Math.hypot(Cs-In,Ni-kn),tl=Math.floor(ms/.17);for(let Xr=0;Xr<tl;Xr++){let zu=(Xr+.5)/tl,Qf=vn(In,Cs,zu),tp=vn(kn,Ni,zu),ku=1.42+Xr%2*.04;dt.push({x:Qf+(Ve?0:.03),y:.12+ku/2,z:tp+(Ve?.03:0),sx:Ve?.09:.02,sy:ku,sz:Ve?.02:.09,t:zn($n+.01)})}}};at(-H,Ct,H,Ct,0,.25),at(H,Ct,H,V,.25,.5),at(H,V,-H,V,.5,.75),at(-H,V,-H,Ct,.75,1),P.fencePost=new he(ut,w.post,qt,"grow",{d:.05}),P.fenceRail=new he(ut,w.post,Vt,"grow",{d:.05,cast:!1}),P.picket=new he(ut,w.picket,dt,"grow",{d:.04});let te=[],ie=Ee(kr[1])-.75,nt=0;for(let Mt=V+.3;Mt<ie;Mt+=.54){for(let ue of[-.27,.27])te.push({x:it(3500)+ue,y:.03,z:Mt,sx:.5,sy:.06,sz:.5,t:0,c:new Bt(qe.paver).multiplyScalar(.9+bs(nt*1.7)*.18)});nt++}te.forEach((Mt,ue)=>Mt.t=ue/te.length),P.paver=new he(ut,w.paver,te,"drop",{d:.15,h:.5,cast:!1,colors:!0});let Yt=[],Je=[];for(let Mt=0;Mt<4;Mt++){let ue=vn(V+2,ie-1,Mt/3),Le=it(3500)+(Mt%2?.85:-.85);Yt.push({x:Le,y:.3,z:ue,sx:.1,sy:.6,sz:.1,t:Mt/4}),Je.push({x:Le,y:.56,z:ue,sx:.12,sy:.08,sz:.12,t:Mt/4})}P.bollard=new he(re,w.post,Yt,"grow",{d:.4,cast:!1}),P.bollardTop=new he(re,w.lamp,Je,"pop",{d:.4,cast:!1}),Tt.bolGlow=new je,Je.forEach(Mt=>{let ue=new yo(new Cr({map:xt,transparent:!0,opacity:0,depthWrite:!1,blending:xr,fog:!1}));ue.scale.set(1.2,1.2,1),ue.position.set(Mt.x,Mt.y,Mt.z),Tt.bolGlow.add(ue)}),q.add(Tt.bolGlow);let Et=[],It=[],de=[],Ot=[],At=[],ee=[[-H+2.2,-3.5,9],[-H+3.5,V+4,11],[H-2.5,V+3,10.5],[-H+1.8,V+8.5,8],[H-1.8,-6.5,7.5],[-H+6.5,V+1.8,7],[1.5,V+2.2,9],[H-5,V+1.5,8]];ee.forEach(([Mt,ue,Le],ve)=>{let pe={x:Mt,y:0,z:ue,sx:Le*.95,sy:Le,sz:Le*.95,ry:ve*1.3,t:ve/ee.length};(ve%2?It:Et).push(pe)});let jt=[[H-3.2,-1.2,9],[-H+3.2,2.8,8.5],[L/2+3.4,V+4.5,9.5],[-H+2.6,Ct-2.2,7.5],[H-2.4,4.6,8]];jt.forEach(([Mt,ue,Le],ve)=>{let pe={x:Mt,y:0,z:ue,sx:Le,sy:Le,sz:Le,ry:ve*2.1,t:zn(.25+ve/jt.length*.6)};de.push(pe),Ot.push(Object.assign({},pe))});let oe=[[-L/2-1.2,-z/2+1],[-L/2-1.3,2.5],[L/2+1.2,-2],[L/2+1.3,1.8],[it(2e3),Ee(kr[1])-.3],[it(5200),Ee(kr[1])-.2],[-H+1,Ct-1],[H-1,Ct-1.2],[H-1,0],[-H+1,-8],[it(6500),z/2+1.1],[it(9e3),z/2+1.2],[it(11500),z/2+1.1]];oe.forEach(([Mt,ue],Le)=>{let ve=.9+bs(Le*2.7)*.6;At.push({x:Mt,y:0,z:ue,sx:ve,sy:ve*.85,sz:ve,ry:Le,t:zn(.4+Le/oe.length*.55)})}),P.sprA=new he(me[0],w.spruce,Et,"growBase",{d:.3}),P.sprB=new he(me[1],w.spruce,It,"growBase",{d:.3}),P.birchT=new he(Ht,w.trunk,de,"growBase",{d:.3}),P.birchC=new he(Re,w.leaf,Ot,"growBase",{d:.3}),P.birchW=new he(we,w.twig,Ot.map(Mt=>Object.assign({},Mt)),"growBase",{d:.3,cast:!1}),P.birchH=new he(Ye,w.haze,Ot.map(Mt=>Object.assign({},Mt)),"growBase",{d:.3,cast:!1}),P.bush=new he(mn,w.bush,At,"growBase",{d:.3});let ae=new wi(H*2,Ct-V);ae.rotateX(-Math.PI/2),Tt.lawn=new Fe(ae,new Kt({color:qe.grass.clone(),roughness:1,transparent:!0,opacity:0,polygonOffset:!0,polygonOffsetFactor:-1,depthWrite:!1})),Tt.lawn.position.set(0,.01,(V+Ct)/2),Tt.lawn.receiveShadow=!0,q.add(Tt.lawn);let Zt=new Fe(new wi(400,4.2),new Kt({color:Nt("#BDB3A0"),roughness:1,polygonOffset:!0,polygonOffsetFactor:-1}));Zt.rotation.x=-Math.PI/2,Zt.position.set(0,.03,V-3.4),Zt.receiveShadow=!0,q.add(Zt),["fencePost","fenceRail","picket","paver","bollard","bollardTop","sprA","sprB","birchT","birchC","birchW","birchH","bush"].forEach(Mt=>q.add(P[Mt].mesh)),un.uPath.value=[it(3500),(V+ie)/2,.6,(ie-V)/2+.4],nn.site=new D(H,1.6,Ct),f.add(q)}let pt=null,Dt={parkZ:-1,roadZ:-20},wt=Vf(w.block,w.film);f.add(wt.group);let ot=0;function ht(){pt&&f.remove(pt),pt=new je;let L=xi/1e3*$t,z=ri/1e3*$t,H=L/2+2,V=1.7,Ct=[],qt=[],Vt=[],dt=[];for(let ct=0;ct<4;ct++){let at=H+ct%2*1.5,te=V-Math.floor(ct/2)*1.4;Ct.push({x:at,y:.07,z:te,sx:1.2,sy:.14,sz:1,t:ct/4,p:ct});for(let ie=0;ie<4;ie++)for(let nt=0;nt<2;nt++)for(let Yt=0;Yt<4;Yt++)qt.push({x:at-.3+nt*.6,y:.14+ie*.25+.125,z:te-.375+Yt*.25,sx:.59,sy:.24,sz:.24,t:ct/4,p:ct,c:new Bt(qe.block).multiplyScalar(.95+bs(ct*9+ie*3+nt+Yt)*.08)});Vt.push({x:at,y:.14+.5,z:te,sx:1.24,sy:1.02,sz:1.04,t:ct/4,p:ct})}for(let ct=0;ct<6;ct++)dt.push({x:H-1.2+ct%3*.05,y:.08+Math.floor(ct/2)*.14,z:V-3+ct%2*.5,sx:.45,sy:.13,sz:.32,ry:ct%3*.2,t:ct/6});P.pallet=new he(ut,w.wood,Ct,"drop",{d:.3,h:2}),P.palletBlk=new he(ut,w.block,qt,"drop",{d:.3,h:2,colors:!0}),P.film=new he(ut,w.film,Vt,"drop",{d:.3,h:2,cast:!1}),P.bags=new he(ut,w.bag,dt,"drop",{d:.3,h:1.5}),["pallet","palletBlk","film","bags"].forEach(ct=>pt.add(P[ct].mesh)),wt.group.position.x=L/2+6.6,Dt={parkZ:-1,roadZ:-(z/2+12)-3.4},f.add(pt)}let St=Hf();f.add(St.group),St.setShadows(!1);let B=s?380:700,lt=new On,j=new Float32Array(B*3),Wt=new Float32Array(B);for(let L=0;L<B;L++)j[L*3]=(Math.random()-.5)*50,j[L*3+1]=Math.random()*18,j[L*3+2]=(Math.random()-.5)*50,Wt[L]=.6+Math.random()*.8;lt.setAttribute("position",new Qe(j,3));let Lt=new qs({size:.16,map:Q,transparent:!0,opacity:0,depthWrite:!1,color:16777215}),Gt=new cr(lt,Lt);Gt.frustumCulled=!1,f.add(Gt);let Se=90,Ce=new On,_t=new Float32Array(Se*3),Ae=new Float32Array(Se);for(let L=0;L<Se;L++)Ae[L]=Math.random();Ce.setAttribute("position",new Qe(_t,3));let ke=new qs({size:.9,map:Q,transparent:!0,opacity:0,depthWrite:!1,color:Nt("#CFC6B6")}),Xt=new cr(Ce,ke);Xt.frustumCulled=!1,f.add(Xt);let Mn=new No(r),Un=new _o;Un.add(new Fe(new Pi(50,24,12),T));let ni=new Fe(new ga(49,24),new Yi({color:9078384}));ni.rotation.x=-Math.PI/2,ni.position.y=-1,Un.add(ni);let ws=null;function Ki(){ni.material.color.copy(O.color).multiplyScalar(.7);let L=Mn.fromScene(Un,.02);ws&&ws.dispose(),ws=L,f.environment=L.texture,f.environmentIntensity=.6,Ue=!0}let ei=[["mark",1.4],["fam",1],["famGo",15],["dig",.6],["truckIn",2.6],["yard",1.4],["sand",.8],["xps",1.4],["piles",2.2],["grill",1.2],["slab",1.4],["floor",.6],["walls",3.6],["lintel",.6],["belt",.8],["gable",1],["rafters",1.1],["metal",1.4],["truckOut",2.6],["win",.9],["plaster",1.6],["porch",.8],["deck",.9],["lawn",1],["path",.7],["fence",1.8],["trees",1.4],["season",1.4],["gold",1.6],["dusk",1.8],["light",1.2],["door",.9],["life",2.4]],Ji={mark:"area",fam:"area",famGo:"base",truckIn:"base",truckOut:"pack",gold:"final",door:"final",life:"final",dig:"base",yard:"base",sand:"base",xps:"base",piles:"base",grill:"base",slab:"base",floor:"base",walls:"pack",lintel:"pack",belt:"pack",gable:"pack",rafters:"pack",metal:"pack",win:"pack",plaster:"pack",porch:"pack",deck:"pack",lawn:"site",path:"site",fence:"site",trees:"site",season:"start",dusk:"final",light:"final"},X={};ei.forEach(([L])=>X[L]=0),X.snow=0,X.autumn=0,X.spring=0;let sn=Object.assign({},X),Ue=!0,Pn=3,_i=new Bt,Fn=new Bt,Li={day:{top:Nt("#6F90B2"),hor:Nt("#F1D9BA"),sun:Nt("#FFD7A6"),sunI:3,hemiS:Nt("#B7CBE3"),hemiG:Nt("#9C8F78"),hemiI:1.15,fog:Nt("#E9D6BE")},winter:{top:Nt("#8FA8C2"),hor:Nt("#E6EBEF"),sun:Nt("#FFF1E0"),sunI:2.3,hemiS:Nt("#CFDDEA"),hemiG:Nt("#A9AEB4"),hemiI:1.3,fog:Nt("#E4E9ED")},autumn:{top:Nt("#8EA2B6"),hor:Nt("#EED6B4"),sun:Nt("#FFD49C"),sunI:2.8,hemiS:Nt("#C9D2DA"),hemiG:Nt("#8E7656"),hemiI:1.1,fog:Nt("#E8D5BA")},spring:{top:Nt("#5E95D0"),hor:Nt("#DDE9F0"),sun:Nt("#FFF3DC"),sunI:3.4,hemiS:Nt("#BFD8F0"),hemiG:Nt("#7E9A55"),hemiI:1.15,fog:Nt("#DCE6EA")},gold:{top:Nt("#5D7FAA"),hor:Nt("#F7C487"),sun:Nt("#FFB766"),sunI:3.4,hemiS:Nt("#B4BFD6"),hemiG:Nt("#9A7A52"),hemiI:.95,fog:Nt("#EFC9A0")},duskWarm:{top:Nt("#2C416D"),hor:Nt("#F0A062"),sun:Nt("#FF9A50"),sunI:1.3,hemiS:Nt("#7F95C2"),hemiG:Nt("#4A4440"),hemiI:.8,fog:Nt("#B08A7E")},duskCold:{top:Nt("#121F3B"),hor:Nt("#4F6E9E"),sun:Nt("#8EA8DA"),sunI:.55,hemiS:Nt("#6886BC"),hemiG:Nt("#2B3448"),hemiI:.95,fog:Nt("#3E5276")}},bn={top:new Bt,hor:new Bt,sun:new Bt,hemiS:new Bt,hemiG:new Bt,fog:new Bt,sunI:0,hemiI:0},Xn={top:new Bt,hor:new Bt,sun:new Bt,hemiS:new Bt,hemiG:new Bt,fog:new Bt,sunI:0,hemiI:0};function is(L,z,H){H<=0||(L.top.lerp(z.top,H),L.hor.lerp(z.hor,H),L.sun.lerp(z.sun,H),L.hemiS.lerp(z.hemiS,H),L.hemiG.lerp(z.hemiG,H),L.fog.lerp(z.fog,H),L.sunI=vn(L.sunI,z.sunI,H),L.hemiI=vn(L.hemiI,z.hemiI,H))}function js(L,z){L.top.copy(z.top),L.hor.copy(z.hor),L.sun.copy(z.sun),L.hemiS.copy(z.hemiS),L.hemiG.copy(z.hemiG),L.fog.copy(z.fog),L.sunI=z.sunI,L.hemiI=z.hemiI}function Hr(L){js(Xn,Li.day),is(Xn,Li.spring,X.spring*X.season),is(Xn,Li.autumn,X.autumn*X.season),is(Xn,Li.winter,X.snow*X.season),js(bn,Li.duskWarm),is(bn,Li.duskCold,L),is(Xn,Li.gold,X.gold),is(Xn,bn,X.dusk)}let Qs=new ki;function ds(){let L=xi/1e3*$t,z=ri/1e3*$t,H=Sr+z/2*Math.tan(di)+.5;return Qs.set(new D(-L/2-bi-.25,0,-z/2-bi-.3),new D(L/2+bi+.25,H,z/2+bi+.3))}function $i(L,z,H,V,Ct){if(H<=.001){L.visible=!1;return}L.visible=!0;let[qt,Vt,dt]=z;Ct==="y"?(L.scale.set(qt,Vt*H,dt),L.position.y=V+Vt*H/2):(L.scale.set(qt*H,Vt,dt*H),L.position.y=V+Vt/2)}function ji(L){let z=xi/1e3*$t,H=ri/1e3*$t,V=(jt,oe)=>P[jt].update(oe,L);V("stake",X.mark),V("stakeTip",X.mark),V("string",zn(X.mark*1.1-.1)),V("lime",zn(X.mark*1.2-.2)),P.string.mesh.visible=P.string.mesh.visible&&X.walls<.25,P.stake.mesh.visible=P.stake.mesh.visible&&X.lawn<.3,P.stakeTip.mesh.visible=P.stakeTip.mesh.visible&&X.lawn<.3,P.lime.mesh.visible=P.lime.mesh.visible&&X.sand+X.piles<.6,w.earth.opacity=X.dig*(1-X.lawn),Tt.earth.visible=w.earth.opacity>.001,Tt.earth.scale.setScalar(.6+.4*zr(X.dig)),$i(Tt.sand,[z+1,.16,H+1],X.sand,0,"y"),V("xps",X.xps),$i(Tt.slab,[z+.1,tn-.26,H+.1],X.slab,.26,"y"),V("piles",X.piles),V("grill",X.grill),$i(Tt.floor,[z-.1,.12,H-.1],X.floor,tn-.12,"y"),V("walls",X.walls),V("lintel",X.lintel),V("belt",X.belt),V("gable",X.gable),V("rafters",X.rafters),V("metal",X.metal),V("ribs",X.metal);let Ct=X.metal>.9?1:0;V("fascia",Ct),V("soffit",Ct),V("gutter",Ct),V("pipes",Ct),V("guards",Ct),Tt.ridge.visible=X.metal>.9,Tt.ridge.scale.set(...Tt.ridge.userData.size),V("frames",X.win),V("glass",X.win),V("door",X.win),V("handle",X.win),V("sill",X.win),X.win>.99&&P.glass.items.forEach((jt,oe)=>{if(!jt.terraceDoor)return;let ae=zr(X.door);Rt.position.set(jt.x-jt.sx*.48*ae,jt.y,jt.z-.06*ae),Rt.rotation.set(0,0,0),Rt.scale.set(jt.sx,jt.sy,jt.sz),Rt.updateMatrix(),P.glass.mesh.setMatrixAt(oe,Rt.matrix),P.glass.mesh.instanceMatrix.needsUpdate=!0,P.glass.last=-1});let qt=X.porch>.9?1:0;V("lampBody",qt),V("lamp",qt);let Vt=X.plaster;Tt.plaster.visible=Tt.plinth.visible=Vt>.001;let dt=Sr+ri/2e3*$t*Math.tan(di)+.2;w.plaster.clippingPlanes[0].constant=vn(0,dt,zr(Vt)),Ou(w.plaster.color,_i.set("#C9C2B4"),qe.plaster,zn(Vt*1.4-.3)),V("porch",X.porch),V("porchPost",zn(X.porch*1.3-.3)),V("canopy",zn(X.porch*1.6-.6)),V("deck",X.deck),V("rail",X.deck),$i(Tt.deckBase,Tt.deckBase.userData.size,X.deck,0,"y"),w.office.opacity=.42*zn(X.walls*3)*(1-zn(X.rafters*2)),Tt.office.visible=w.office.opacity>.01,w.ghost.opacity=.6*(1-zn(X.walls*2.5))*(1-zn((X.slab+X.floor)*.5)),P.ghost.update(1,L),Tt.ghost.visible=w.ghost.opacity>.01,rt.material.opacity=.8*zn(X.walls*2);let ct=X.yard;V("pallet",ct),V("bags",ct),P.palletBlk.update(ct,!0),P.film.update(ct,!0),P.palletBlk.items.forEach((jt,oe)=>{jt.p>=4-Math.floor(X.walls*4.2)&&(Rt.scale.set(0,0,0),Rt.position.set(0,-10,0),Rt.updateMatrix(),P.palletBlk.mesh.setMatrixAt(oe,Rt.matrix))}),P.film.items.forEach((jt,oe)=>{jt.p>=4-Math.floor(X.walls*4.2)&&(Rt.scale.set(0,0,0),Rt.position.set(0,-10,0),Rt.updateMatrix(),P.film.mesh.setMatrixAt(oe,Rt.matrix))});let at=X.yard*1+X.walls*4+X.gable*.5+X.rafters*.5+X.metal*.5,te=X.yard<.999?2:X.walls<.5?1:0;if(wt.pose(X.truckIn,X.truckOut,at,te,Dt.parkZ,Dt.roadZ),wt.group.visible){let jt=ds(),oe=wt.boxes();(jt.intersectsBox(oe.all)||jt.intersectsBox(oe.boom))&&ot++}Tt.lawn.material.opacity=X.lawn,V("paver",X.path),V("bollard",X.path),V("bollardTop",X.path),V("fencePost",X.fence),V("fenceRail",zn(X.fence*1.1-.1)),V("picket",zn(X.fence*1.15-.15));let ie=X.season,nt=X.snow*ie,Yt=X.autumn*ie,Je=X.spring*ie;V("sprA",X.trees),V("sprB",X.trees),V("birchT",X.trees),V("bush",X.trees),V("birchC",X.trees*zn(1-nt*1.6)),V("birchW",X.trees*zn(nt*1.6-.2)),V("birchH",X.trees*zn(nt*1.6-.2)),en.visible=nt<.5,Hn.forEach(jt=>jt.visible=nt>=.5),w.twig.color.set(16777215).multiplyScalar(vn(1,.75,X.dusk)),un.uZoneK.value=zn(X.dig*2)*(1-X.lawn),un.uHouseK.value=zn((X.sand+X.piles+X.slab)*2),un.uPathK.value=X.path,un.uSnow.value=nt,Ou(O.color,qe.grassDry,qe.grass,zn(Je*.6+.35*X.lawn)),O.color.lerp(_i.set("#86A84A"),Je*.6).lerp(qe.autumnGrass,Yt*.6).lerp(qe.snow,nt),Dn.color.set(16777215).lerp(_i.set("#C8B070"),Yt*.55).lerp(Fn.set("#C4F07A"),Je*.55),Tt.lawn.material.color.copy(qe.grass).lerp(_i.set("#79A83E"),Je*.8).lerp(qe.autumnGrass,Yt*.5).lerp(qe.snow,nt),Ou(w.leaf.color,qe.birchLeaf,qe.autumnLeaf,Yt),w.spruce.color.set(16777215).lerp(_i.set("#DDE6EA"),nt*.55),w.bush.color.copy(qe.bush).lerp(_i.set("#A88A4A"),Yt*.6).lerp(Fn.set("#C9D2D8"),nt*.7),w.roofSnow.opacity=nt,P.railSnow.update(nt>.01&&X.deck>.95?1:0,L),P.roofSnow.update(nt>.01&&X.metal>.95?1:0,L),w.sand.color.copy(qe.sand).lerp(qe.snow,nt*.5),Lt.opacity=Math.max(nt*.9,Yt*.9),Lt.color.copy(nt>=Yt?qe.snow:qe.autumnLeaf),Lt.size=nt>=Yt?.13:.2,Gt.visible=Lt.opacity>.01;let Et=Math.sin(Math.PI*X.slab)+Math.sin(Math.PI*X.floor)*.6+Math.sin(Math.PI*X.walls)*.35+Math.sin(Math.PI*X.xps)*.3;ke.opacity=zn(Et)*.22,Xt.visible=ke.opacity>.01,Xt.userData.W=z,Xt.userData.D=H,Hr(X.snow),b.top.value.copy(Xn.top),b.hor.value.copy(Xn.hor),b.sunCol.value.copy(Xn.sun),f.fog.color.copy(Xn.fog),v.color.copy(Xn.hemiS),v.groundColor.copy(Xn.hemiG),v.intensity=Xn.hemiI,C.color.copy(Xn.sun),C.intensity=Xn.sunI;let It=ti.degToRad(vn(vn(vn(vn(-42,-38,nt),-30,Je),-72,X.gold),vn(-75,-110,X.snow),X.dusk)),de=ti.degToRad(vn(vn(vn(vn(30,22,nt),42,Je*(1-X.gold)),11,X.gold),vn(7,22,X.snow),X.dusk));C.position.set(Math.sin(It)*Math.cos(de)*50,Math.sin(de)*50,Math.cos(It)*Math.cos(de)*50),b.sunDir.value.copy(C.position).normalize(),b.sunAmt.value=vn(.35,vn(1,.25,X.snow),X.dusk),r.toneMappingExposure=vn(1,vn(1.08,1.2,X.snow),X.dusk);let Ot=vn(1,vn(.42,.5,X.snow),X.dusk);gt[0].color.copy(le[0]).lerp(_i.set("#A8B4BC"),nt*.5).multiplyScalar(Ot),gt[1].color.copy(le[1]).lerp(_i.set("#C2CCD3"),nt*.5).multiplyScalar(Ot);let At=X.light;w.glass.emissiveIntensity=At*(y?1.9:2.4),w.glass.color.copy(qe.glass).lerp(_i.set("#5A4630"),At*.6),w.lamp.emissiveIntensity=At*7;let ee=!y;Tt.glows&&Tt.glows.children.forEach((jt,oe)=>{jt.material.opacity=At*(jt.userData.lamp?qt?.9:0:(.5+.15*Math.sin(oe*2.3))*(X.win>.9?1:0)),jt.visible=ee&&jt.material.opacity>.01}),Tt.bolGlow&&Tt.bolGlow.children.forEach(jt=>{jt.material.opacity=At*.8*(X.path>.9?1:0),jt.visible=ee&&jt.material.opacity>.01}),_.intensity=At*6*qt,N.intensity=At*6*(X.deck>.9?1:0),y&&(y.bloom.enabled=X.dusk>.02,y.bloom.strength=vn(.08,.42,X.dusk),y.bloom.threshold=vn(2.6,1.25,X.dusk),y.grade.uniforms.uNight.value=X.dusk,y.grade.uniforms.uVig.value=vn(.28,.42,X.dusk)),i.classList.toggle("is-dusk",X.dusk>.5),Ue=!0,Pn=3}let y=null;function k(){y&&(y.dispose(),y=null);let L=i.clientWidth||540,z=i.clientHeight||450;y=$f(r,f,p,u,L,z),i.classList.toggle("no-post",!y),y&&y.setSize(L,z,x),i.classList.remove("q-high","q-medium","q-low"),i.classList.add("q-"+u),Rn.count=Wn[u],un.uWind.value=u==="low"?0:1}let W=new eh(p,M);W.enableDamping=!0,W.dampingFactor=.08,W.enablePan=!1,W.enableZoom=!s,W.minDistance=20,W.maxDistance=80,W.minPolarAngle=ti.degToRad(s?40:28),W.maxPolarAngle=ti.degToRad(s?76:80),W.rotateSpeed=.55,W.autoRotateSpeed=.5,M.style.touchAction="pan-y";let Y={plot:{az:28,pol:66,r:42,ty:2.2},mark:{az:16,pol:64,r:29.5,ty:1.2,tz:2.4,abs:!0},found:{az:38,pol:54,r:32,ty:.6,tx:2.6},walls:{az:26,pol:37,r:34,ty:1.4},roof:{az:36,pol:62,r:35,ty:3.4},finish:{az:22,pol:73,r:32,ty:2.5},site:{az:38,pol:64,r:50,ty:2,tz:-2},season:{az:30,pol:74,r:39,ty:2.7},final0:{az:6,pol:73,r:37,ty:2.6}},K={fam:"mark",famGo:"found",truckIn:"found",truckOut:"roof",mark:"mark",dig:"found",yard:"found",sand:"found",xps:"found",piles:"found",grill:"found",slab:"found",floor:"found",walls:"walls",lintel:"walls",belt:"walls",gable:"roof",rafters:"roof",metal:"roof",win:"roof",plaster:"finish",porch:"finish",deck:"finish",lawn:"site",path:"site",fence:"site",trees:"site",season:"season"},vt={az:28,pol:66,r:42,ty:2.2,tz:0,tx:0},zt=null,Ut=-1e9,Qt=!1,_e=Math.tan(ti.degToRad(15));function Be(){let L=p.aspect||1.2;return Math.max(.76,_e*1.2/(_e*L))}let hn={life:1.08,plot:.86,mark:1,found:1.12,walls:1.08,roof:1.12,finish:1.18,site:.9,season:1.06},ne=L=>i.clientWidth<600&&hn[L]||1;function yt(){let L=new Ys(vt.r*Be(),ti.degToRad(vt.pol),ti.degToRad(vt.az));W.target.set(vt.tx||0,vt.ty,vt.tz||0),p.position.setFromSpherical(L).add(W.target),p.lookAt(W.target)}function be(){let L=new Ys().setFromVector3(p.position.clone().sub(W.target));vt.r=L.radius/Be(),vt.pol=ti.radToDeg(L.phi),vt.az=ti.radToDeg(L.theta),vt.ty=W.target.y,vt.tz=W.target.z,vt.tx=W.target.x}function Te(L,z){let H=Y[L];if(!H||Qt||performance.now()-Ut<2500)return;be();let V=H.az;for(;V-vt.az>180;)V-=360;for(;V-vt.az<-180;)V+=360;zt&&zt.kill();let Ct=H.r*(L==="plot"||H.abs?1:$t)*ne(L);if(e||!us){Object.assign(vt,{az:V,pol:H.pol,r:Ct,ty:H.ty,tz:H.tz||0,tx:H.tx||0}),yt(),Ue=!0;return}zt=us.to(vt,{az:V,pol:H.pol,r:Ct,ty:H.ty,tz:H.tz||0,tx:H.tx||0,duration:z||2,ease:"power3.inOut",onUpdate:()=>{yt(),Ue=!0}})}W.addEventListener("start",()=>{Ut=performance.now(),zt&&zt.kill(),W.autoRotate=!1,Qt&&br(!0)}),W.addEventListener("end",()=>{Ut=performance.now()}),W.addEventListener("change",()=>{Ue=!0});let Oe=document.createElement("div");Oe.className="h3d__tags",i.appendChild(Oe);let gn={},Pt={},ii=[];function wn(L){if(!gn[L]){let z=document.createElement("span");z.className="h3d__tag"+(L==="office"?" h3d__tag--y":L.indexOf("dim")===0?" h3d__tag--dim":""),z.innerHTML="<i></i><b></b>",Oe.appendChild(z),gn[L]=z}return gn[L]}let ss={mark:["dimW","dimD"],dig:["found"],yard:["found"],sand:["found"],xps:["found"],piles:["found"],grill:["found"],slab:["found"],floor:["found"],walls:["walls","office"],lintel:["belt","office"],belt:["belt","office"],gable:["roof"],rafters:["roof"],metal:["roof"],win:["roof"],plaster:["plaster"],porch:["porch"],deck:["terrace"]},Zn=new D;function tr(){let L=null;ei.forEach(([V])=>{X[V]>.02&&ss[V]&&(L=V)}),ii=L&&X.lawn<.05?ss[L]:[];let z=i.clientWidth,H=i.clientHeight;Object.keys(gn).forEach(V=>{ii.indexOf(V)<0&&gn[V].classList.remove("is-on")}),ii.forEach(V=>{let Ct=nn[V];if(!Ct||!Pt[V])return;let qt=wn(V);qt.lastChild.textContent=Pt[V],Zn.copy(Ct).project(p);let Vt=(Zn.x*.5+.5)*z,dt=(-Zn.y*.5+.5)*H;qt.classList.toggle("is-on",Zn.z<1&&Vt>8&&Vt<z-8&&dt>8&&dt<H-8),qt.style.transform="translate3d("+Vt.toFixed(1)+"px,"+dt.toFixed(1)+"px,0)",qt.classList.toggle("is-left",Vt>z*.62)})}let We=null,Hi=null;function Jt(L){let z=null;return ei.forEach(([H])=>{L[H]>.01&&K[H]&&(z=H)}),z}function Jn(L){let z="none";return ei.forEach(([H])=>{L[H]>.01&&(z=Ji[H])}),L.season>.01&&L.dusk<.01&&(z="start"),z}let ci=[],He=0;function En(){if(!We)return 1;let L=We.time(),z=ci.filter(V=>V>L+.001),H=1;if(z.length){let V=Math.min(...z)-L;H=Math.max(z.length>=2?2.6:1.5,Math.min(6,V/1.5))}return H*(e?1.3:1)}function oi(){We&&We.timeScale(En())}function Wi(L,z){let H={};L.forEach(([Ct,qt])=>{if(Ct==="famGo")return;let Vt=Ct==="yard"&&sn.yard<z("yard")?"site":Ji[Ct];H[Vt]=(H[Vt]||0)+Math.max(.3,qt*Math.abs(sn[Ct]-z(Ct)))});let V={};return Object.keys(H).forEach(Ct=>V[Ct]=Math.min(1.8,H[Ct]>9?H[Ct]/9:1)),V}function Es(L,z,H,V){let Ct=Wi(L,H),qt=null,Vt=Math.max(He,We.time());z.final&&L.length&&We.add(()=>Te("final0",1.6),Vt);let dt=ct=>ct==="yard"&&sn.yard<H("yard")?"site":Ji[ct];L.forEach(([ct,at],te)=>{let ie=dt(ct),nt=L[te-1];(!nt||dt(nt[0])!==ie)&&(ci.push(Vt),We.add(()=>{n({type:"start",group:ie}),oi()},Vt));let Yt=K[ct];Yt&&Yt!==qt&&!z.final&&(qt=Yt,We.add(()=>Te(Yt,2),Vt)),ct==="season"&&V&&We.add(()=>{X.snow=sn.snow,X.autumn=sn.autumn,X.spring=sn.spring},Vt),ct==="dusk"&&(Vt+=.25),We.add(()=>{Hi=ct},Vt);let Je=ct==="walls"||ct==="xps"||ct==="metal"||ct==="rafters"||ct==="piles"||ct==="fence",Et=ct==="season"&&V?0:H(ct),It=Math.max(.8,at*Math.abs(sn[ct]-Et)/(ct==="famGo"?1:Ct[ie]||1))*(sn[ct]<Et?.6:1);We.to(X,{[ct]:sn[ct],duration:It,ease:ct==="famGo"?"none":Je?"sine.inOut":"power3.inOut"},Vt),Vt+=ct==="famGo"?Math.min(It,1.2):It;let de=L[te+1];(!de||dt(de[0])!==ie)&&We.add(()=>{n({type:"done",group:ie}),oi()},Vt)}),z.final&&We.add(()=>Qa(),L.length?Math.max(0,Vt-1.2):We.duration()),He=Vt}function uh(L,z){z=z||{};let H=Object.assign({},sn);Object.assign(sn,L),Qt&&(zt&&zt.kill(),Qt=!1);let V=["snow","autumn","spring"],Ct=z.final&&!e&&performance.now()-Ut>=2500;z.final&&(Ti=X.life>.999);let qt=V.some(nt=>sn[nt]!==H[nt]);if(We&&!z.instant&&us&&ei.every(([nt])=>nt==="yard"||!(sn[nt]<H[nt]-1e-4))&&(!qt||H.season<1e-4)){let nt=ei.filter(([Yt])=>sn[Yt]>H[Yt]+1e-4&&!(Ct&&Yt==="life"));if(sn.yard<H.yard-1e-4){let Yt=nt.findIndex(([Je])=>Ji[Je]==="site");nt.splice(Yt<0?nt.length:Yt,0,["yard",1.4])}Es(nt,z,Yt=>H[Yt],qt),oi(),As=1/0;return}let dt=V.some(nt=>L[nt]!==void 0&&L[nt]!==X[nt]);if(We&&We.kill(),ci=[],z.instant||!us){if(ei.forEach(([nt])=>X[nt]=sn[nt]),X.snow=sn.snow,X.autumn=sn.autumn,X.spring=sn.spring,ji(),Ki(),z.shot!==!1){let nt=z.final?"life":K[dh()]||"plot",Yt=Y[nt];Yt&&(Object.assign(vt,{az:Yt.az,pol:Yt.pol,ty:Yt.ty,r:Yt.r*(Yt===Y.plot||Yt.abs?1:$t)*ne(nt),tz:Yt.tz||0,tx:Yt.tx||0}),yt())}n({type:"done",group:Jn(sn)}),Ue=!0;return}We=us.timeline({onUpdate:()=>{let nt=performance.now();ji();let Yt=performance.now();n({type:"progress",key:Hi,p:We?We.progress():1}),ft.app+=Yt-nt,ft.ev+=performance.now()-Yt,ft.tn++},onComplete:()=>{ei.forEach(([nt])=>{Math.abs(X[nt]-sn[nt])<.001&&(X[nt]=sn[nt])}),ji(),We=null,Hi=null,ci=[],As=performance.now(),Ki(),n({type:"done",group:Jn(sn)})}});let ct=ei.filter(([nt])=>sn[nt]<X[nt]-1e-4).reverse(),at=ei.filter(([nt])=>sn[nt]>X[nt]+1e-4&&!(Ct&&nt==="life"));dt&&sn.season>0&&!at.some(([nt])=>nt==="season")&&at.push(["season",1.4]),at.sort((nt,Yt)=>ei.findIndex(Je=>Je[0]===nt[0])-ei.findIndex(Je=>Je[0]===Yt[0]));let te=0;ct.forEach(([nt,Yt])=>te+=Yt*.5*Math.abs(X[nt]-sn[nt]));let ie=Math.min(2.5,te>4?te/4:1);dt&&X.season>0&&We.to(X,{season:0,duration:.6,ease:"power2.inOut"}),dt&&!at.some(([nt])=>nt==="season")&&We.add(()=>{X.snow=sn.snow,X.autumn=sn.autumn,X.spring=sn.spring}),ct.length&&We.add(()=>Te(K[Jt(sn)]||"plot",1.6)),ct.forEach(([nt,Yt])=>{dt&&nt==="season"||(We.add(()=>{Hi="-"+nt}),We.to(X,{[nt]:sn[nt],duration:Math.max(.25,Yt*.5*Math.abs(X[nt]-sn[nt]))/ie,ease:"power2.inOut"}))}),ct.length&&We.add(()=>n({type:"start",group:Jn(sn)})),He=We.duration(),Es(at,z,nt=>X[nt],dt),oi(),As=1/0}function dh(){return Jt(X)}let Ti=!0,Wr=null;function Ts(L){Ti||sn.life<.5||(Ti=!0,L&&us?us.to(X,{life:1,duration:1.2,ease:"power2.out",onUpdate:()=>{Ue=!0}}):(X.life=1,Ue=!0),Wr={cam:p.position.toArray().map(z=>+z.toFixed(3)),at:W.target.toArray().map(z=>+z.toFixed(3)),soft:!!L,t:yn})}let er=W.maxPolarAngle;function br(L){Qt=!1,W.maxPolarAngle=er,Ti||Ts(!0),L||(As=performance.now()-2e3)}function Qa(){if(e||!us||performance.now()-Ut<2500){e&&performance.now()-Ut>=2500&&Te("life"),Ts(!0);return}be(),zt&&zt.kill(),Qt=!0;let L=Y.life,z=180;for(;z<vt.az+60;)z+=360;for(;z-vt.az>300;)z-=360;W.maxPolarAngle=ti.degToRad(88);let H=V=>V*$t*ne("season");zt=us.timeline({onUpdate:()=>{yt(),Ue=!0},onComplete:()=>br(!1)}),zt.to(vt,{az:z-90,pol:76,r:H(36),ty:2.2,tx:0,tz:0,duration:2.6,ease:"sine.in"}),zt.to(vt,{az:z-8,pol:81,r:H(21),ty:2,duration:2,ease:"none"}),zt.add(()=>Ts(!1)),zt.to(vt,{az:z+90,pol:76,r:H(36),ty:2.2,duration:2.4,ease:"none"}),zt.to(vt,{az:z+180+L.az,pol:L.pol,r:L.r*ne("life"),ty:L.ty,tx:L.tx,tz:L.tz,duration:3.4,ease:"sine.out"})}let zo=!0,ko=!1,As=performance.now(),Go=performance.now(),E=0,I=performance.now(),U=0,J=0,mt=0,kt=s?.025:.036,Ft=s?.5:.6,fe={fps:0,dpr:x,frames:0,tier:u},ft={upd:0,rnd:0,n:0,sh:0,app:0,ev:0,tn:0,tag:0},ge="IntersectionObserver"in window?new IntersectionObserver(L=>{zo=L[0].isIntersecting,zo&&Ne()},{threshold:.01}):null;ge&&ge.observe(i),document.addEventListener("visibilitychange",()=>{document.hidden||Ne()});function Ne(){ko||(ko=!0,Go=performance.now(),requestAnimationFrame(Ke))}function Ie(){let L=i.clientWidth,z=i.clientHeight;!L||!z||(r.setSize(L,z,!1),p.aspect=L/z,p.updateProjectionMatrix(),y&&y.setSize(L,z,x),be(),yt(),Ue=!0)}let on="ResizeObserver"in window?new ResizeObserver(Ie):null;on?on.observe(i):window.addEventListener("resize",Ie);function pn(){if(u==="high")u="medium";else if(u==="medium")u="low";else if(x>1)x=Math.max(1,x-.25);else return;x=Math.min(x,g[u],window.devicePixelRatio||1),r.setPixelRatio(x),k(),Ie(),ji(!0),fe.tier=u,fe.dpr=x}let yn=0,Ze={cam:null,at:null,fov:p.fov,t:null};function Ke(L){if(!zo||document.hidden){ko=!1;return}requestAnimationFrame(Ke);let z=performance.now(),H=Math.min(.05,(L-Go)/1e3);Go=L,yn+=H,Ze.t!=null&&(yn=Ze.t);let V=!We&&!Qt&&(!zt||!zt.isActive())&&L-Ut>6e3&&L-As>3500;W.autoRotate=V&&!e&&X.life<.5;let Ct=W.update(H);Ze.cam&&(p.position.set(...Ze.cam),p.lookAt(...Ze.at),p.fov!==Ze.fov&&(p.fov=Ze.fov,p.updateProjectionMatrix()),Ct=!0);let qt=!1;if(Gt.visible&&Ze.t==null){let at=lt.attributes.position.array,te=Lt.color.equals(qe.autumnLeaf);for(let ie=0;ie<B;ie++)at[ie*3+1]-=Wt[ie]*H*(te?1.1:1.4),at[ie*3]+=Math.sin(yn+ie)*H*(te?.9:.35),at[ie*3+1]<0&&(at[ie*3+1]+=18);lt.attributes.position.needsUpdate=!0,qt=!0}if(Xt.visible){let at=Ce.attributes.position.array,te=Xt.userData.W/2+.6,ie=Xt.userData.D/2+.6;for(let nt=0;nt<Se;nt++){let Yt=Ae[nt],Je=(yn*.25+Yt)%1,Et=Yt*4|0,It=Yt*7.3%1,de=Et<2?vn(-te,te,It):Et===2?-te:te,Ot=Et<2?Et?-ie:ie:vn(-ie,ie,It);at[nt*3]=de+Math.sin(Yt*40+yn)*Je*1.2,at[nt*3+1]=.2+Je*2.2,at[nt*3+2]=Ot+Math.cos(Yt*30+yn)*Je*1.2}Ce.attributes.position.needsUpdate=!0,qt=!0}St.update(yn,{fam:X.fam,famGo:X.famGo,life:X.life,scene:X.snow>.5?"winter":X.spring>.5?"spring":"summer"})&&(qt=!0),Ze.lifeOff&&(St.group.visible=!1);let dt=performance.now(),ct=Rn.count>0&&un.uWind.value>0;if(un.uTime.value=yn,Ue||Ct||W.autoRotate||Pn>0||qt){let at=Pn>0&&(!We||L-mt>(s?160:50));r.shadowMap.needsUpdate=at,at&&(Pn--,mt=L),y?(y.grade.uniforms.uTime.value=yn*7.3%100,y.composer.render(H)):r.render(f,p);let te=performance.now();tr(),ft.tag+=performance.now()-te,ft.upd+=dt-z,ft.rnd+=te-dt,ft.n++,r.shadowMap.needsUpdate&&ft.sh++,Ue=ct&&(W.autoRotate||qt),E++,fe.frames++,H>kt&&U++,L-I>1e3&&(fe.fps=Math.round(E*1e3/(L-I)),J=E>4&&U/E>Ft?J+1:0,J>=2&&!l&&(pn(),J=0),E=0,I=L,U=0)}}S(1),k(),Ie(),yt(),Ki(),Ne();function De(){let L=[];f.traverse(z=>{z.visible||(L.push(z),z.visible=!0)});try{r.compile(f,p)}catch{}L.forEach(z=>z.visible=!1),Ue=!0}return setTimeout(()=>(window.requestIdleCallback||setTimeout)(De),600),{stats:fe,busy(){return!!We||Qt||!!(zt&&zt.isActive&&zt.isActive())},setScale(L,z){Math.abs(L-$t)<.001||(S(L),!z&&us&&!e&&Te("mark",1.2))},set(L,z){uh(L,z)},tags(L){Pt=L,Ue=!0},setQuality(L){u=L,x=Math.min(window.devicePixelRatio||1,g[L]),r.setPixelRatio(x),k(),Ie(),fe.tier=u,fe.dpr=x},shot:Te,flyby:Qa,canvas:M,debug(L){if(!L){Ze.cam=null,Ze.t=null,p.fov=30,p.updateProjectionMatrix(),Ue=!0;return}L.cam&&(Ze.cam=L.cam,Ze.at=L.at,Ze.fov=L.fov||p.fov,zt&&zt.kill(),Qt=!1,W.autoRotate=!1),"t"in L&&(Ze.t=L.t),"lifeOff"in L&&(Ze.lifeOff=L.lifeOff),Ue=!0,Ne()},lifePoints(){return St.points()},revealInfo(){return Wr},state(){return Object.assign({_ts:We?+We.timeScale().toFixed(2):0,_tt:We?+We.time().toFixed(2):0,_td:We?+We.duration().toFixed(2):0,_pend:ci.map(L=>+L.toFixed(2))},X)},perfSet(L){"grass"in L&&(Rn.count=L.grass),"shadow"in L&&(r.shadowMap.enabled=L.shadow,f.traverse(z=>{z.material&&(z.material.needsUpdate=!0)})),"post"in L&&!L.post&&y&&(y.dispose(),y=null),"dpr"in L&&(x=L.dpr,r.setPixelRatio(x),Ie()),Ue=!0},perf(){let L=Math.max(1,ft.n),z={updMs:+(ft.upd/L).toFixed(2),rndMs:+(ft.rnd/L).toFixed(2),tagMs:+(ft.tag/L).toFixed(2),applyMs:+(ft.app/Math.max(1,ft.tn)).toFixed(2),eventMs:+(ft.ev/Math.max(1,ft.tn)).toFixed(2),shadowShare:+(ft.sh/L).toFixed(2),tier:u,dpr:x,grass:Rn.count,shadowMap:C.shadow.mapSize.x,post:!!y,calls:r.info.render.calls,tris:r.info.render.triangles,objs:(()=>{let H=0,V=0;return f.traverse(Ct=>{H++,Ct.visible&&V++}),H+"/"+V})(),programs:r.info.programs.length};return ft.upd=ft.rnd=ft.n=ft.sh=ft.app=ft.ev=ft.tn=ft.tag=0,z},inspect(){let L=xi/1e3*$t,z=ri/1e3*$t,H=z/2,V=Sr+H*Math.tan(di)+.3,Ct=X.walls>.02,qt=Ct?L/2+bi:L/2+.6,Vt=Ct?H+bi:H+.6,dt=Ct?V:.5,ct=i.clientWidth,at=i.clientHeight,te=1e9,ie=1e9,nt=-1e9,Yt=-1e9;for(let ee of[-1,1])for(let jt of[0,1])for(let oe of[-1,1]){Zn.set(ee*qt,jt*dt,oe*Vt).project(p);let ae=(Zn.x*.5+.5)*ct,Zt=(-Zn.y*.5+.5)*at;te=Math.min(te,ae),nt=Math.max(nt,ae),ie=Math.min(ie,Zt),Yt=Math.max(Yt,Zt)}let Je=0,Et=!1;f.traverseVisible(ee=>{(ee.isMesh||ee.isPoints||ee.isSprite)&&Je++});let It=ee=>Number.isFinite(ee),de=ei.map(ee=>ee[0]).concat(["snow","autumn","spring"]),Ot={};de.forEach(ee=>{Ot[ee]=X[ee],It(X[ee])||(Et=!0)}),[p.position.x,p.position.y,p.position.z,W.target.x,W.target.y].forEach(ee=>{It(ee)||(Et=!0)});let At=ee=>!!(ee&&ee.visible);return{P:Ot,S:$t,nan:Et,meshes:Je,tier:u,w:ct,h:at,box:{x0:te,y0:ie,x1:nt,y1:Yt},vis:{slab:At(Tt.slab),floor:At(Tt.floor),sand:At(Tt.sand),xps:At(P.xps.mesh),piles:At(P.piles.mesh),grill:At(P.grill.mesh),walls:At(P.walls.mesh),metal:At(P.metal.mesh),glass:At(P.glass.mesh),plaster:At(Tt.plaster),deck:At(P.deck.mesh),porch:At(P.porch.mesh),yard:At(P.pallet.mesh),truck:wt.group.visible,fence:At(P.picket.mesh),paver:At(P.paver.mesh),lawn:Tt.lawn.material.opacity>.5,trees:At(P.sprA.mesh),leaf:At(P.birchC.mesh),twig:At(P.birchW.mesh),roofSnow:At(P.roofSnow.mesh)&&w.roofSnow.opacity>.5,precip:At(Gt),lightOn:w.glass.emissiveIntensity>.5},groundColor:O.color.getHexString(),truckHits:ot,truckNow:wt.group.visible&&(ds().intersectsBox(wt.boxes().all)||ds().intersectsBox(wt.boxes().boom)),life:St.info(),heights:St.heights()}}}}window.BCR3D={createScene:hv};})();
