/*! three.js r187 (c) 2010-2026 three.js authors, MIT License. BC-RISE v3d scene. */
(()=>{var Zr={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Kr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Pf=0,Wu=1,If=2;var po=1,Df=2,pa=3,Jr=0,Wi=1,ki=2,Gi=0,ma=1,$r=2,Xu=3,qu=4,jc=5;var Os=100,Lf=101,Nf=102,Uf=103,Ff=104,mo=200,Of=201,Bf=202,zf=203,Yu=204,Zu=205,fl=206,kf=207,pl=208,Gf=209,Vf=210,Hf=211,Wf=212,Xf=213,qf=214,Mc=0,Sc=1,bc=2,Jo=3,wc=4,Tc=5,Ec=6,Ac=7,Ku=0,Yf=1,Zf=2,cr=0,ml=1,gl=2,xl=3,go=4,_l=5,vl=6,yl=7;var Ju=300,xo=301,ga=302,Qc=303,th=304,Us=1e3,ar=1001,Cc=1002,Ti=1003,Kf=1004;var Ml=1005;var os=1006,eh=1007;var tr=1008;var ts=1009,$u=1010,ju=1011,xa=1012,nh=1013,er=1014,Bs=1015,ui=1016,ih=1017,sh=1018,Cr=1020,Qu=35902,td=35899,ed=1021,nd=1022,ws=1023,br=1026,nr=1027,rh=1028,oh=1029,jr=1030,ah=1031;var lh=1033,Sl=33776,bl=33777,wl=33778,Tl=33779,ch=35840,hh=35841,uh=35842,dh=35843,fh=36196,ph=37492,mh=37496,gh=37488,xh=37489,El=37490,_h=37491,vh=37808,yh=37809,Mh=37810,Sh=37811,bh=37812,wh=37813,Th=37814,Eh=37815,Ah=37816,Ch=37817,Rh=37818,Ph=37819,Ih=37820,Dh=37821,Lh=36492,Nh=36494,Uh=36495,Fh=36283,Oh=36284,Al=36285,Bh=36286;var Wa=2300,Rc=2301,vc=2302,Uu=2303,Fu=2400,Ou=2401,Bu=2402;var Jf=3200;var Cl=0,$f=1,Rr="",ss="srgb",co="srgb-linear",Xa="linear",Gn="srgb";var yc=7680;var jf=519,Qf=512,tp=513,ep=514,id=515,np=516,ip=517,sd=518,rd=519,od=35044,Rl=35048;var ad="300 es",Ns=2e3,$o=2001;function mm(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function gm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function qa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function sp(){let i=qa("canvas");return i.style.display="block",i}var Zd={},jo=null;function Ya(...i){let t="THREE."+i.shift();jo?jo("log",t,...i):console.log(t,...i)}function rp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Oe(...i){i=rp(i);let t="THREE."+i.shift();if(jo)jo("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ke(...i){i=rp(i);let t="THREE."+i.shift();if(jo)jo("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ga(...i){let t=i.join(" ");t in Zd||(Zd[t]=!0,Oe(...i))}function op(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var ap={[Mc]:Mc,[bc]:Ec,[wc]:wc,[Jo]:Tc,[Sc]:Sc,[Ec]:bc,[Ac]:Ac,[Tc]:Jo},js=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Zi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Kd=1234567,Va=Math.PI/180,Qo=180/Math.PI;function Qr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Zi[i&255]+Zi[i>>8&255]+Zi[i>>16&255]+Zi[i>>24&255]+"-"+Zi[t&255]+Zi[t>>8&255]+"-"+Zi[t>>16&15|64]+Zi[t>>24&255]+"-"+Zi[e&63|128]+Zi[e>>8&255]+"-"+Zi[e>>16&255]+Zi[e>>24&255]+Zi[n&255]+Zi[n>>8&255]+Zi[n>>16&255]+Zi[n>>24&255]).toLowerCase()}function pn(i,t,e){return Math.max(t,Math.min(e,i))}function ld(i,t){return(i%t+t)%t}function xm(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function _m(i,t,e){return i!==t?(e-i)/(t-i):0}function Ha(i,t,e){return(1-e)*i+e*t}function vm(i,t,e,n){return Ha(i,t,1-Math.exp(-e*n))}function ym(i,t=1){return t-Math.abs(ld(i,t*2)-t)}function Mm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Sm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function bm(i,t){return i+Math.floor(Math.random()*(t-i+1))}function wm(i,t){return i+Math.random()*(t-i)}function Tm(i){return i*(.5-Math.random())}function Em(i){i!==void 0&&(Kd=i);let t=Kd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Am(i){return i*Va}function Cm(i){return i*Qo}function Rm(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Pm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function cd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Im(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),m=r((t-n)/2),d=o((t-n)/2),u=r((n-t)/2),_=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*m,c*d,a*l);break;case"YZY":i.set(c*d,a*h,c*m,a*l);break;case"ZXZ":i.set(c*m,c*d,a*h,a*l);break;case"XZX":i.set(a*h,c*_,c*u,a*l);break;case"YXY":i.set(c*u,a*h,c*_,a*l);break;case"ZYZ":i.set(c*_,c*u,a*h,a*l);break;default:Oe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function zh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function hd(i,t){if(t.constructor===Float32Array)return i;let e=zh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function ud(i,t){if(t.constructor===Float32Array)return i;let e=zh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var di={DEG2RAD:Va,RAD2DEG:Qo,generateUUID:Qr,clamp:pn,euclideanModulo:ld,mapLinear:xm,inverseLerp:_m,lerp:Ha,damp:vm,pingpong:ym,smoothstep:Mm,smootherstep:Sm,randInt:bm,randFloat:wm,randFloatSpread:Tm,seededRandom:Em,degToRad:Am,radToDeg:Cm,isPowerOfTwo:Rm,ceilPowerOfTwo:Pm,floorPowerOfTwo:cd,setQuaternionFromProperEuler:Im,normalize:ud,denormalize:hd},xd=class xd{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=pn(this.x,t.x,e.x),this.y=pn(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=pn(this.x,t,e),this.y=pn(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(pn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};xd.prototype.isVector2=!0;var ee=xd,Ei=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],m=n[s+3],d=r[o+0],u=r[o+1],_=r[o+2],S=r[o+3];if(m!==S||c!==d||l!==u||h!==_){let x=c*d+l*u+h*_+m*S;x<0&&(d=-d,u=-u,_=-_,S=-S,x=-x);let p=1-a;if(x<.9995){let y=Math.acos(x),E=Math.sin(y);p=Math.sin(p*y)/E,a=Math.sin(a*y)/E,c=c*p+d*a,l=l*p+u*a,h=h*p+_*a,m=m*p+S*a}else{c=c*p+d*a,l=l*p+u*a,h=h*p+_*a,m=m*p+S*a;let y=1/Math.sqrt(c*c+l*l+h*h+m*m);c*=y,l*=y,h*=y,m*=y}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=m}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],m=r[o],d=r[o+1],u=r[o+2],_=r[o+3];return t[e]=a*_+h*m+c*u-l*d,t[e+1]=c*_+h*d+l*m-a*u,t[e+2]=l*_+h*u+a*d-c*m,t[e+3]=h*_-a*m-c*d-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),m=a(r/2),d=c(n/2),u=c(s/2),_=c(r/2);switch(o){case"XYZ":this._x=d*h*m+l*u*_,this._y=l*u*m-d*h*_,this._z=l*h*_+d*u*m,this._w=l*h*m-d*u*_;break;case"YXZ":this._x=d*h*m+l*u*_,this._y=l*u*m-d*h*_,this._z=l*h*_-d*u*m,this._w=l*h*m+d*u*_;break;case"ZXY":this._x=d*h*m-l*u*_,this._y=l*u*m+d*h*_,this._z=l*h*_+d*u*m,this._w=l*h*m-d*u*_;break;case"ZYX":this._x=d*h*m-l*u*_,this._y=l*u*m+d*h*_,this._z=l*h*_-d*u*m,this._w=l*h*m+d*u*_;break;case"YZX":this._x=d*h*m+l*u*_,this._y=l*u*m+d*h*_,this._z=l*h*_-d*u*m,this._w=l*h*m-d*u*_;break;case"XZY":this._x=d*h*m-l*u*_,this._y=l*u*m-d*h*_,this._z=l*h*_+d*u*m,this._w=l*h*m+d*u*_;break;default:Oe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],m=e[10],d=n+a+m;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-c)*u,this._y=(r-l)*u,this._z=(o-s)*u}else if(n>a&&n>m){let u=2*Math.sqrt(1+n-a-m);this._w=(h-c)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+l)/u}else if(a>m){let u=2*Math.sqrt(1+a-n-m);this._w=(r-l)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(c+h)/u}else{let u=2*Math.sqrt(1+m-n-a);this._w=(o-s)/u,this._x=(r+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(pn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},_d=class _d{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Jd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Jd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),m=2*(r*n-o*e);return this.x=e+c*l+o*m-a*h,this.y=n+c*h+a*l-r*m,this.z=s+c*m+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=pn(this.x,t.x,e.x),this.y=pn(this.y,t.y,e.y),this.z=pn(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=pn(this.x,t,e),this.y=pn(this.y,t,e),this.z=pn(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return hu.copy(this).projectOnVector(t),this.sub(hu)}reflect(t){return this.sub(hu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(pn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};_d.prototype.isVector3=!0;var R=_d,hu=new R,Jd=new Ei,vd=class vd{constructor(t,e,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],m=n[7],d=n[2],u=n[5],_=n[8],S=s[0],x=s[3],p=s[6],y=s[1],E=s[4],v=s[7],I=s[2],C=s[5],g=s[8];return r[0]=o*S+a*y+c*I,r[3]=o*x+a*E+c*C,r[6]=o*p+a*v+c*g,r[1]=l*S+h*y+m*I,r[4]=l*x+h*E+m*C,r[7]=l*p+h*v+m*g,r[2]=d*S+u*y+_*I,r[5]=d*x+u*E+_*C,r[8]=d*p+u*v+_*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],m=h*o-a*l,d=a*c-h*r,u=l*r-o*c,_=e*m+n*d+s*u;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/_;return t[0]=m*S,t[1]=(s*l-h*n)*S,t[2]=(a*n-s*o)*S,t[3]=d*S,t[4]=(h*e-s*c)*S,t[5]=(s*r-a*e)*S,t[6]=u*S,t[7]=(n*c-l*e)*S,t[8]=(o*e-n*r)*S,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return Ga("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(uu.makeScale(t,e)),this}rotate(t){return Ga("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(uu.makeRotation(-t)),this}translate(t,e){return Ga("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(uu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};vd.prototype.isMatrix3=!0;var nn=vd,uu=new nn,$d=new nn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jd=new nn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Dm(){let i={enabled:!0,workingColorSpace:co,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Gn&&(s.r=Sr(s.r),s.g=Sr(s.g),s.b=Sr(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Gn&&(s.r=Ko(s.r),s.g=Ko(s.g),s.b=Ko(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Rr?Xa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[co]:{primaries:t,whitePoint:n,transfer:Xa,toXYZ:$d,fromXYZ:jd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ss},outputColorSpaceConfig:{drawingBufferColorSpace:ss}},[ss]:{primaries:t,whitePoint:n,transfer:Gn,toXYZ:$d,fromXYZ:jd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ss}}}),i}var vn=Dm();function Sr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ko(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Io,Pc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Io===void 0&&(Io=qa("canvas")),Io.width=t.width,Io.height=t.height;let s=Io.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Io}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=qa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Sr(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Sr(e[n]/255)*255):e[n]=Sr(e[n]);return{data:e,width:t.width,height:t.height}}else return Oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Lm=0,ta=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Lm++}),this.uuid=Qr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(du(s[o].image)):r.push(du(s[o]))}else r=du(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function du(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?Pc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Oe("Texture: Unable to serialize Texture."),{})}var Nm=0,fu=new R,as=class i extends js{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ar,s=ar,r=os,o=tr,a=ws,c=ts,l=i.DEFAULT_ANISOTROPY,h=Rr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Nm++}),this.uuid=Qr(),this.name="",this.source=new ta(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ee(0,0),this.repeat=new ee(1,1),this.center=new ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(fu).x}get height(){return this.source.getSize(fu).y}get depth(){return this.source.getSize(fu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Oe(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Oe(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ju)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Us:t.x=t.x-Math.floor(t.x);break;case ar:t.x=t.x<0?0:1;break;case Cc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Us:t.y=t.y-Math.floor(t.y);break;case ar:t.y=t.y<0?0:1;break;case Cc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};as.DEFAULT_IMAGE=null;as.DEFAULT_MAPPING=Ju;as.DEFAULT_ANISOTROPY=1;var yd=class yd{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],m=c[8],d=c[1],u=c[5],_=c[9],S=c[2],x=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(m-S)<.01&&Math.abs(_-x)<.01){if(Math.abs(h+d)<.1&&Math.abs(m+S)<.1&&Math.abs(_+x)<.1&&Math.abs(l+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(l+1)/2,v=(u+1)/2,I=(p+1)/2,C=(h+d)/4,g=(m+S)/4,M=(_+x)/4;return E>v&&E>I?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=C/n,r=g/n):v>I?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=C/s,r=M/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=g/r,s=M/r),this.set(n,s,r,e),this}let y=Math.sqrt((x-_)*(x-_)+(m-S)*(m-S)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(x-_)/y,this.y=(m-S)/y,this.z=(d-h)/y,this.w=Math.acos((l+u+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=pn(this.x,t.x,e.x),this.y=pn(this.y,t.y,e.y),this.z=pn(this.z,t.z,e.z),this.w=pn(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=pn(this.x,t,e),this.y=pn(this.y,t,e),this.z=pn(this.z,t,e),this.w=pn(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};yd.prototype.isVector4=!0;var gi=yd,Ic=class extends js{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:os,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new gi(0,0,t,e),this.scissorTest=!1,this.viewport=new gi(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new as({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:os,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ta(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ri=class extends Ic{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Za=class extends as{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ti,this.minFilter=Ti,this.wrapR=ar,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Dc=class extends as{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ti,this.minFilter=Ti,this.wrapR=ar,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var $c=class $c{constructor(t,e,n,s,r,o,a,c,l,h,m,d,u,_,S,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,m,d,u,_,S,x)}set(t,e,n,s,r,o,a,c,l,h,m,d,u,_,S,x){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=m,p[14]=d,p[3]=u,p[7]=_,p[11]=S,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new $c().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Do.setFromMatrixColumn(t,0).length(),r=1/Do.setFromMatrixColumn(t,1).length(),o=1/Do.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),m=Math.sin(r);if(t.order==="XYZ"){let d=o*h,u=o*m,_=a*h,S=a*m;e[0]=c*h,e[4]=-c*m,e[8]=l,e[1]=u+_*l,e[5]=d-S*l,e[9]=-a*c,e[2]=S-d*l,e[6]=_+u*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,u=c*m,_=l*h,S=l*m;e[0]=d+S*a,e[4]=_*a-u,e[8]=o*l,e[1]=o*m,e[5]=o*h,e[9]=-a,e[2]=u*a-_,e[6]=S+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,u=c*m,_=l*h,S=l*m;e[0]=d-S*a,e[4]=-o*m,e[8]=_+u*a,e[1]=u+_*a,e[5]=o*h,e[9]=S-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,u=o*m,_=a*h,S=a*m;e[0]=c*h,e[4]=_*l-u,e[8]=d*l+S,e[1]=c*m,e[5]=S*l+d,e[9]=u*l-_,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,u=o*l,_=a*c,S=a*l;e[0]=c*h,e[4]=S-d*m,e[8]=_*m+u,e[1]=m,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=u*m+_,e[10]=d-S*m}else if(t.order==="XZY"){let d=o*c,u=o*l,_=a*c,S=a*l;e[0]=c*h,e[4]=-m,e[8]=l*h,e[1]=d*m+S,e[5]=o*h,e[9]=u*m-_,e[2]=_*m-u,e[6]=a*h,e[10]=S*m+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Um,t,Fm)}lookAt(t,e,n){let s=this.elements;return ys.subVectors(t,e),ys.lengthSq()===0&&(ys.z=1),ys.normalize(),Or.crossVectors(n,ys),Or.lengthSq()===0&&(Math.abs(n.z)===1?ys.x+=1e-4:ys.z+=1e-4,ys.normalize(),Or.crossVectors(n,ys)),Or.normalize(),Xl.crossVectors(ys,Or),s[0]=Or.x,s[4]=Xl.x,s[8]=ys.x,s[1]=Or.y,s[5]=Xl.y,s[9]=ys.y,s[2]=Or.z,s[6]=Xl.z,s[10]=ys.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],m=n[5],d=n[9],u=n[13],_=n[2],S=n[6],x=n[10],p=n[14],y=n[3],E=n[7],v=n[11],I=n[15],C=s[0],g=s[4],M=s[8],B=s[12],D=s[1],G=s[5],W=s[9],et=s[13],z=s[2],nt=s[6],ut=s[10],q=s[14],ct=s[3],Y=s[7],L=s[11],ot=s[15];return r[0]=o*C+a*D+c*z+l*ct,r[4]=o*g+a*G+c*nt+l*Y,r[8]=o*M+a*W+c*ut+l*L,r[12]=o*B+a*et+c*q+l*ot,r[1]=h*C+m*D+d*z+u*ct,r[5]=h*g+m*G+d*nt+u*Y,r[9]=h*M+m*W+d*ut+u*L,r[13]=h*B+m*et+d*q+u*ot,r[2]=_*C+S*D+x*z+p*ct,r[6]=_*g+S*G+x*nt+p*Y,r[10]=_*M+S*W+x*ut+p*L,r[14]=_*B+S*et+x*q+p*ot,r[3]=y*C+E*D+v*z+I*ct,r[7]=y*g+E*G+v*nt+I*Y,r[11]=y*M+E*W+v*ut+I*L,r[15]=y*B+E*et+v*q+I*ot,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],m=t[6],d=t[10],u=t[14],_=t[3],S=t[7],x=t[11],p=t[15],y=c*u-l*d,E=a*u-l*m,v=a*d-c*m,I=o*u-l*h,C=o*d-c*h,g=o*m-a*h;return e*(S*y-x*E+p*v)-n*(_*y-x*I+p*C)+s*(_*E-S*I+p*g)-r*(_*v-S*C+x*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],h=t[10];return e*(o*h-a*l)-n*(r*h-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],m=t[9],d=t[10],u=t[11],_=t[12],S=t[13],x=t[14],p=t[15],y=e*a-n*o,E=e*c-s*o,v=e*l-r*o,I=n*c-s*a,C=n*l-r*a,g=s*l-r*c,M=h*S-m*_,B=h*x-d*_,D=h*p-u*_,G=m*x-d*S,W=m*p-u*S,et=d*p-u*x,z=y*et-E*W+v*G+I*D-C*B+g*M;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let nt=1/z;return t[0]=(a*et-c*W+l*G)*nt,t[1]=(s*W-n*et-r*G)*nt,t[2]=(S*g-x*C+p*I)*nt,t[3]=(d*C-m*g-u*I)*nt,t[4]=(c*D-o*et-l*B)*nt,t[5]=(e*et-s*D+r*B)*nt,t[6]=(x*v-_*g-p*E)*nt,t[7]=(h*g-d*v+u*E)*nt,t[8]=(o*W-a*D+l*M)*nt,t[9]=(n*D-e*W-r*M)*nt,t[10]=(_*C-S*v+p*y)*nt,t[11]=(m*v-h*C-u*y)*nt,t[12]=(a*B-o*G-c*M)*nt,t[13]=(e*G-n*B+s*M)*nt,t[14]=(S*E-_*I-x*y)*nt,t[15]=(h*I-m*E+d*y)*nt,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,m=a+a,d=r*l,u=r*h,_=r*m,S=o*h,x=o*m,p=a*m,y=c*l,E=c*h,v=c*m,I=n.x,C=n.y,g=n.z;return s[0]=(1-(S+p))*I,s[1]=(u+v)*I,s[2]=(_-E)*I,s[3]=0,s[4]=(u-v)*C,s[5]=(1-(d+p))*C,s[6]=(x+y)*C,s[7]=0,s[8]=(_+E)*g,s[9]=(x-y)*g,s[10]=(1-(d+S))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Do.set(s[0],s[1],s[2]).length(),a=Do.set(s[4],s[5],s[6]).length(),c=Do.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ks.copy(this);let l=1/o,h=1/a,m=1/c;return Ks.elements[0]*=l,Ks.elements[1]*=l,Ks.elements[2]*=l,Ks.elements[4]*=h,Ks.elements[5]*=h,Ks.elements[6]*=h,Ks.elements[8]*=m,Ks.elements[9]*=m,Ks.elements[10]*=m,e.setFromRotationMatrix(Ks),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,s,r,o,a=Ns,c=!1){let l=this.elements,h=2*r/(e-t),m=2*r/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s),_,S;if(c)_=r/(o-r),S=o*r/(o-r);else if(a===Ns)_=-(o+r)/(o-r),S=-2*o*r/(o-r);else if(a===$o)_=-o/(o-r),S=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=m,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=S,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Ns,c=!1){let l=this.elements,h=2/(e-t),m=2/(n-s),d=-(e+t)/(e-t),u=-(n+s)/(n-s),_,S;if(c)_=1/(o-r),S=o/(o-r);else if(a===Ns)_=-2/(o-r),S=-(o+r)/(o-r);else if(a===$o)_=-1/(o-r),S=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=m,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=_,l[14]=S,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};$c.prototype.isMatrix4=!0;var Je=$c,Do=new R,Ks=new Je,Um=new R(0,0,0),Fm=new R(1,1,1),Or=new R,Xl=new R,ys=new R,Qd=new Je,tf=new Ei,$i=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],m=s[2],d=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(pn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-pn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(pn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-m,u),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-pn(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(pn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-pn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:Oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Qd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Qd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return tf.setFromEuler(this),this.setFromQuaternion(tf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$i.DEFAULT_ORDER="XYZ";var Ka=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Om=0,ef=new R,Lo=new Ei,gr=new Je,ql=new R,Ia=new R,Bm=new R,zm=new Ei,nf=new R(1,0,0),sf=new R(0,1,0),rf=new R(0,0,1),of={type:"added"},km={type:"removed"},No={type:"childadded",child:null},pu={type:"childremoved",child:null},oi=class i extends js{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Om++}),this.uuid=Qr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new R,e=new $i,n=new Ei,s=new R(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Je},normalMatrix:{value:new nn}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ka,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Lo.setFromAxisAngle(t,e),this.quaternion.multiply(Lo),this}rotateOnWorldAxis(t,e){return Lo.setFromAxisAngle(t,e),this.quaternion.premultiply(Lo),this}rotateX(t){return this.rotateOnAxis(nf,t)}rotateY(t){return this.rotateOnAxis(sf,t)}rotateZ(t){return this.rotateOnAxis(rf,t)}translateOnAxis(t,e){return ef.copy(t).applyQuaternion(this.quaternion),this.position.add(ef.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(nf,t)}translateY(t){return this.translateOnAxis(sf,t)}translateZ(t){return this.translateOnAxis(rf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(gr.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ql.copy(t):ql.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ia.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gr.lookAt(Ia,ql,this.up):gr.lookAt(ql,Ia,this.up),this.quaternion.setFromRotationMatrix(gr),s&&(gr.extractRotation(s.matrixWorld),Lo.setFromRotationMatrix(gr),this.quaternion.premultiply(Lo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ke("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(of),No.child=t,this.dispatchEvent(No),No.child=null):Ke("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(km),pu.child=t,this.dispatchEvent(pu),pu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),gr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),gr.multiply(t.parent.matrixWorld)),t.applyMatrix4(gr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(of),No.child=t,this.dispatchEvent(No),No.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ia,t,Bm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ia,zm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let m=c[l];r(t.shapes,m)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),m=o(t.shapes),d=o(t.skeletons),u=o(t.animations),_=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),m.length>0&&(n.shapes=m),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),_.length>0&&(n.nodes=_)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};oi.DEFAULT_UP=new R(0,1,0);oi.DEFAULT_MATRIX_AUTO_UPDATE=!0;oi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Xe=class extends oi{constructor(){super(),this.isGroup=!0,this.type="Group"}},Gm={type:"move"},ea=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let S of t.hand.values()){let x=e.getJointPose(S,n),p=this._getHandJoint(l,S);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}let h=l.joints["index-finger-tip"],m=l.joints["thumb-tip"],d=h.position.distanceTo(m.position),u=.02,_=.005;l.inputState.pinching&&d>u+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=u-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Gm)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Xe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},lp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Br={h:0,s:0,l:0},Yl={h:0,s:0,l:0};function mu(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Nt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ss){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,vn.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=vn.workingColorSpace){return this.r=t,this.g=e,this.b=n,vn.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=vn.workingColorSpace){if(t=ld(t,1),e=pn(e,0,1),n=pn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=mu(o,r,t+1/3),this.g=mu(o,r,t),this.b=mu(o,r,t-1/3)}return vn.colorSpaceToWorking(this,s),this}setStyle(t,e=ss){function n(r){r!==void 0&&parseFloat(r)<1&&Oe("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Oe("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Oe("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ss){let n=lp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Oe("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Sr(t.r),this.g=Sr(t.g),this.b=Sr(t.b),this}copyLinearToSRGB(t){return this.r=Ko(t.r),this.g=Ko(t.g),this.b=Ko(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ss){return vn.workingToColorSpace(Ki.copy(this),t),Math.round(pn(Ki.r*255,0,255))*65536+Math.round(pn(Ki.g*255,0,255))*256+Math.round(pn(Ki.b*255,0,255))}getHexString(t=ss){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=vn.workingColorSpace){vn.workingToColorSpace(Ki.copy(this),e);let n=Ki.r,s=Ki.g,r=Ki.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let m=o-a;switch(l=h<=.5?m/(o+a):m/(2-o-a),o){case n:c=(s-r)/m+(s<r?6:0);break;case s:c=(r-n)/m+2;break;case r:c=(n-s)/m+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=vn.workingColorSpace){return vn.workingToColorSpace(Ki.copy(this),e),t.r=Ki.r,t.g=Ki.g,t.b=Ki.b,t}getStyle(t=ss){vn.workingToColorSpace(Ki.copy(this),t);let e=Ki.r,n=Ki.g,s=Ki.b;return t!==ss?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Br),this.setHSL(Br.h+t,Br.s+e,Br.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Br),t.getHSL(Yl);let n=Ha(Br.h,Yl.h,e),s=Ha(Br.s,Yl.s,e),r=Ha(Br.l,Yl.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ki=new Nt;Nt.NAMES=lp;var Ja=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Nt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},na=class extends oi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $i,this.environmentIntensity=1,this.environmentRotation=new $i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Js=new R,xr=new R,gu=new R,_r=new R,Uo=new R,Fo=new R,af=new R,xu=new R,_u=new R,vu=new R,yu=new gi,Mu=new gi,Su=new gi,Mr=class i{constructor(t=new R,e=new R,n=new R){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Js.subVectors(t,e),s.cross(Js);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Js.subVectors(s,e),xr.subVectors(n,e),gu.subVectors(t,e);let o=Js.dot(Js),a=Js.dot(xr),c=Js.dot(gu),l=xr.dot(xr),h=xr.dot(gu),m=o*l-a*a;if(m===0)return r.set(0,0,0),null;let d=1/m,u=(l*c-a*h)*d,_=(o*h-a*c)*d;return r.set(1-u-_,_,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,_r)===null?!1:_r.x>=0&&_r.y>=0&&_r.x+_r.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,_r)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,_r.x),c.addScaledVector(o,_r.y),c.addScaledVector(a,_r.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return yu.setScalar(0),Mu.setScalar(0),Su.setScalar(0),yu.fromBufferAttribute(t,e),Mu.fromBufferAttribute(t,n),Su.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(yu,r.x),o.addScaledVector(Mu,r.y),o.addScaledVector(Su,r.z),o}static isFrontFacing(t,e,n,s){return Js.subVectors(n,e),xr.subVectors(t,e),Js.cross(xr).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Js.subVectors(this.c,this.b),xr.subVectors(this.a,this.b),Js.cross(xr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Uo.subVectors(s,n),Fo.subVectors(r,n),xu.subVectors(t,n);let c=Uo.dot(xu),l=Fo.dot(xu);if(c<=0&&l<=0)return e.copy(n);_u.subVectors(t,s);let h=Uo.dot(_u),m=Fo.dot(_u);if(h>=0&&m<=h)return e.copy(s);let d=c*m-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),e.copy(n).addScaledVector(Uo,o);vu.subVectors(t,r);let u=Uo.dot(vu),_=Fo.dot(vu);if(_>=0&&u<=_)return e.copy(r);let S=u*l-c*_;if(S<=0&&l>=0&&_<=0)return a=l/(l-_),e.copy(n).addScaledVector(Fo,a);let x=h*_-u*m;if(x<=0&&m-h>=0&&u-_>=0)return af.subVectors(r,s),a=(m-h)/(m-h+(u-_)),e.copy(s).addScaledVector(af,a);let p=1/(x+S+d);return o=S*p,a=d*p,e.copy(n).addScaledVector(Uo,o).addScaledVector(Fo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ss=class{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint($s.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint($s.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=$s.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,$s):$s.fromBufferAttribute(r,o),$s.applyMatrix4(t.matrixWorld),this.expandByPoint($s);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Zl.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Zl.copy(n.boundingBox)),Zl.applyMatrix4(t.matrixWorld),this.union(Zl)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,$s),$s.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Da),Kl.subVectors(this.max,Da),Oo.subVectors(t.a,Da),Bo.subVectors(t.b,Da),zo.subVectors(t.c,Da),zr.subVectors(Bo,Oo),kr.subVectors(zo,Bo),ro.subVectors(Oo,zo);let e=[0,-zr.z,zr.y,0,-kr.z,kr.y,0,-ro.z,ro.y,zr.z,0,-zr.x,kr.z,0,-kr.x,ro.z,0,-ro.x,-zr.y,zr.x,0,-kr.y,kr.x,0,-ro.y,ro.x,0];return!bu(e,Oo,Bo,zo,Kl)||(e=[1,0,0,0,1,0,0,0,1],!bu(e,Oo,Bo,zo,Kl))?!1:(Jl.crossVectors(zr,kr),e=[Jl.x,Jl.y,Jl.z],bu(e,Oo,Bo,zo,Kl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,$s).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize($s).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(vr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),vr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),vr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),vr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),vr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),vr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),vr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),vr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(vr),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},vr=[new R,new R,new R,new R,new R,new R,new R,new R],$s=new R,Zl=new Ss,Oo=new R,Bo=new R,zo=new R,zr=new R,kr=new R,ro=new R,Da=new R,Kl=new R,Jl=new R,oo=new R;function bu(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){oo.fromArray(i,r);let a=s.x*Math.abs(oo.x)+s.y*Math.abs(oo.y)+s.z*Math.abs(oo.z),c=t.dot(oo),l=e.dot(oo),h=n.dot(oo);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Pi=new R,$l=new ee,Vm=0,fs=class extends js{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=od,this.updateRanges=[],this.gpuType=Bs,this.version=0,this._normalizationScale=t!==void 0?zh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)$l.fromBufferAttribute(this,e),$l.applyMatrix3(t),this.setXY(e,$l.x,$l.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Pi.fromBufferAttribute(this,e),Pi.applyMatrix3(t),this.setXYZ(e,Pi.x,Pi.y,Pi.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Pi.fromBufferAttribute(this,e),Pi.applyMatrix4(t),this.setXYZ(e,Pi.x,Pi.y,Pi.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Pi.fromBufferAttribute(this,e),Pi.applyNormalMatrix(t),this.setXYZ(e,Pi.x,Pi.y,Pi.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Pi.fromBufferAttribute(this,e),Pi.transformDirection(t),this.setXYZ(e,Pi.x,Pi.y,Pi.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):hd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ud(t,this.array)}};var $a=class extends fs{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ja=class extends fs{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var je=class extends fs{constructor(t,e,n){super(new Float32Array(t),e,n)}},Hm=new Ss,La=new R,wu=new R,lr=class{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Hm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;La.subVectors(t,this.center);let e=La.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(La,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(wu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(La.copy(t.center).add(wu)),this.expandByPoint(La.copy(t.center).sub(wu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Wm=0,Ls=new Je,Tu=new oi,ko=new R,Ms=new Ss,Na=new Ss,Bi=new R,Vn=class i extends js{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wm++}),this.uuid=Qr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(mm(t)?ja:$a)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new nn().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ls.makeRotationFromQuaternion(t),this.applyMatrix4(Ls),this}rotateX(t){return Ls.makeRotationX(t),this.applyMatrix4(Ls),this}rotateY(t){return Ls.makeRotationY(t),this.applyMatrix4(Ls),this}rotateZ(t){return Ls.makeRotationZ(t),this.applyMatrix4(Ls),this}translate(t,e,n){return Ls.makeTranslation(t,e,n),this.applyMatrix4(Ls),this}scale(t,e,n){return Ls.makeScale(t,e,n),this.applyMatrix4(Ls),this}lookAt(t){return Tu.lookAt(t),Tu.updateMatrix(),this.applyMatrix4(Tu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ko).negate(),this.translate(ko.x,ko.y,ko.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new je(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ss);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ms.setFromBufferAttribute(r),this.morphTargetsRelative?(Bi.addVectors(this.boundingBox.min,Ms.min),this.boundingBox.expandByPoint(Bi),Bi.addVectors(this.boundingBox.max,Ms.max),this.boundingBox.expandByPoint(Bi)):(this.boundingBox.expandByPoint(Ms.min),this.boundingBox.expandByPoint(Ms.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new lr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){let n=this.boundingSphere.center;if(Ms.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Na.setFromBufferAttribute(a),this.morphTargetsRelative?(Bi.addVectors(Ms.min,Na.min),Ms.expandByPoint(Bi),Bi.addVectors(Ms.max,Na.max),Ms.expandByPoint(Bi)):(Ms.expandByPoint(Na.min),Ms.expandByPoint(Na.max))}Ms.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Bi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Bi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Bi.fromBufferAttribute(a,l),c&&(ko.fromBufferAttribute(t,l),Bi.add(ko)),s=Math.max(s,n.distanceToSquared(Bi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new fs(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let B=0;B<n.count;B++)a[B]=new R,c[B]=new R;let h=new R,m=new R,d=new R,u=new ee,_=new ee,S=new ee,x=new R,p=new R;function y(B,D,G){l[B]=l[D]=l[G]=1,h.fromBufferAttribute(n,B),m.fromBufferAttribute(n,D),d.fromBufferAttribute(n,G),u.fromBufferAttribute(r,B),_.fromBufferAttribute(r,D),S.fromBufferAttribute(r,G),m.sub(h),d.sub(h),_.sub(u),S.sub(u);let W=1/(_.x*S.y-S.x*_.y);isFinite(W)&&(x.copy(m).multiplyScalar(S.y).addScaledVector(d,-_.y).multiplyScalar(W),p.copy(d).multiplyScalar(_.x).addScaledVector(m,-S.x).multiplyScalar(W),a[B].add(x),a[D].add(x),a[G].add(x),c[B].add(p),c[D].add(p),c[G].add(p))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let B=0,D=E.length;B<D;++B){let G=E[B],W=G.start,et=G.count;for(let z=W,nt=W+et;z<nt;z+=3)y(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let v=new R,I=new R,C=new R,g=new R;function M(B){C.fromBufferAttribute(s,B),g.copy(C);let D=a[B];v.copy(D),v.sub(C.multiplyScalar(C.dot(D))).normalize(),I.crossVectors(g,D);let W=I.dot(c[B])<0?-1:1;o.setXYZW(B,v.x,v.y,v.z,W)}for(let B=0,D=n.count;B<D;++B)l[B]&&M(B);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new fs(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let s=new R,r=new R,o=new R,a=new R,c=new R,l=new R,h=new R,m=new R;if(t)for(let d=0,u=t.count;d<u;d+=3){let _=t.getX(d+0),S=t.getX(d+1),x=t.getX(d+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,S),o.fromBufferAttribute(e,x),h.subVectors(o,r),m.subVectors(s,r),h.cross(m),a.fromBufferAttribute(n,_),c.fromBufferAttribute(n,S),l.fromBufferAttribute(n,x),a.add(h),c.add(h),l.add(h),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(S,c.x,c.y,c.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let d=0,u=e.count;d<u;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),m.subVectors(s,r),h.cross(m),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Bi.fromBufferAttribute(t,e),Bi.normalize(),t.setXYZ(e,Bi.x,Bi.y,Bi.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,m=a.normalized,d=new l.constructor(c.length*h),u=0,_=0;for(let S=0,x=c.length;S<x;S++){a.isInterleavedBufferAttribute?u=c[S]*a.data.stride+a.offset:u=c[S]*h;for(let p=0;p<h;p++)d[_++]=l[u++]}return new fs(d,h,m)}if(this.index===null)return Oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,m=l.length;h<m;h++){let d=l[h],u=t(d,n);c.push(u)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let m=0,d=l.length;m<d;m++){let u=l[m];h.push(u.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],m=r[l];for(let d=0,u=m.length;d<u;d++)h.push(m[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let m=o[l];this.addGroup(m.start,m.count,m.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qa=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=od,this.updateRanges=[],this.version=0,this.uuid=Qr()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=lf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=lf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function lf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Qr()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var is=new R,ia=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?zh(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)is.fromBufferAttribute(this,e),is.applyMatrix4(t),this.setXYZ(e,is.x,is.y,is.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)is.fromBufferAttribute(this,e),is.applyNormalMatrix(t),this.setXYZ(e,is.x,is.y,is.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)is.fromBufferAttribute(this,e),is.transformDirection(t),this.setXYZ(e,is.x,is.y,is.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Ya("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new fs(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ya("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):hd(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ud(t,this.data.array)}},Eu=new R,Xm=new R,qm=new nn,rs=class{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Eu.subVectors(n,e).cross(Xm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Eu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||qm.getNormalMatrix(t),s=this.coplanarPoint(Eu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Ym=0,Fs=class extends js{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ym++}),this.uuid=Qr(),this.name="",this.type="Material",this.blending=ma,this.side=Jr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yu,this.blendDst=Zu,this.blendEquation=Os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=Jo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yc,this.stencilZFail=yc,this.stencilZPass=yc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Oe(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Oe(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Nt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new rs().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ee().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ee().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ho=class extends Fs{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Go,Ua=new R,Vo=new R,Ho=new R,Wo=new ee,Fa=new ee,cp=new Je,jl=new R,Oa=new R,Ql=new R,cf=new ee,Au=new ee,hf=new ee,sa=class extends oi{constructor(t=new ho){if(super(),this.isSprite=!0,this.type="Sprite",Go===void 0){Go=new Vn;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Qa(e,5);Go.setIndex([0,1,2,0,2,3]),Go.setAttribute("position",new ia(n,3,0,!1)),Go.setAttribute("uv",new ia(n,2,3,!1))}this.geometry=Go,this.material=t,this.center=new ee(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Ke('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Vo.setFromMatrixScale(this.matrixWorld),cp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ho.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Vo.multiplyScalar(-Ho.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;tc(jl.set(-.5,-.5,0),Ho,o,Vo,s,r),tc(Oa.set(.5,-.5,0),Ho,o,Vo,s,r),tc(Ql.set(.5,.5,0),Ho,o,Vo,s,r),cf.set(0,0),Au.set(1,0),hf.set(1,1);let a=t.ray.intersectTriangle(jl,Oa,Ql,!1,Ua);if(a===null&&(tc(Oa.set(-.5,.5,0),Ho,o,Vo,s,r),Au.set(0,1),a=t.ray.intersectTriangle(jl,Ql,Oa,!1,Ua),a===null))return;let c=t.ray.origin.distanceTo(Ua);c<t.near||c>t.far||e.push({distance:c,point:Ua.clone(),uv:Mr.getInterpolation(Ua,jl,Oa,Ql,cf,Au,hf,new ee),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function tc(i,t,e,n,s,r){Wo.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Fa.x=r*Wo.x-s*Wo.y,Fa.y=s*Wo.x+r*Wo.y):Fa.copy(Wo),i.copy(t),i.x+=Fa.x,i.y+=Fa.y,i.applyMatrix4(cp)}var yr=new R,Cu=new R,ec=new R,nc=new R,Vr=class{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,yr)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=yr.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(yr.copy(this.origin).addScaledVector(this.direction,e),yr.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Cu.copy(t).add(e).multiplyScalar(.5),ec.copy(e).sub(t).normalize(),nc.copy(this.origin).sub(Cu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ec),a=nc.dot(this.direction),c=-nc.dot(ec),l=nc.lengthSq(),h=Math.abs(1-o*o),m,d,u,_;if(h>0)if(m=o*c-a,d=o*a-c,_=r*h,m>=0)if(d>=-_)if(d<=_){let S=1/h;m*=S,d*=S,u=m*(m+o*d+2*a)+d*(o*m+d+2*c)+l}else d=r,m=Math.max(0,-(o*d+a)),u=-m*m+d*(d+2*c)+l;else d=-r,m=Math.max(0,-(o*d+a)),u=-m*m+d*(d+2*c)+l;else d<=-_?(m=Math.max(0,-(-o*r+a)),d=m>0?-r:Math.min(Math.max(-r,-c),r),u=-m*m+d*(d+2*c)+l):d<=_?(m=0,d=Math.min(Math.max(-r,-c),r),u=d*(d+2*c)+l):(m=Math.max(0,-(o*r+a)),d=m>0?r:Math.min(Math.max(-r,-c),r),u=-m*m+d*(d+2*c)+l);else d=o>0?-r:r,m=Math.max(0,-(o*d+a)),u=-m*m+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(Cu).addScaledVector(ec,d),u}intersectSphere(t,e){if(t.radius<0)return null;yr.subVectors(t.center,this.origin);let n=yr.dot(this.direction),s=yr.dot(yr)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,m=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),m>=0?(a=(t.min.z-d.z)*m,c=(t.max.z-d.z)*m):(a=(t.max.z-d.z)*m,c=(t.min.z-d.z)*m),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,yr)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,m=t.x-o.x,d=t.y-o.y,u=t.z-o.z,_=e.x-o.x,S=e.y-o.y,x=e.z-o.z,p=n.x-o.x,y=n.y-o.y,E=n.z-o.z,v=Math.abs(c),I=Math.abs(l),C=Math.abs(h),g,M,B,D,G,W,et,z,nt,ut,q,ct;if(v>=I&&v>=C?(B=c,W=m,nt=_,ct=p,c>=0?(g=l,M=h,D=d,G=u,et=S,z=x,ut=y,q=E):(g=h,M=l,D=u,G=d,et=x,z=S,ut=E,q=y)):I>=C?(B=l,W=d,nt=S,ct=y,l>=0?(g=h,M=c,D=u,G=m,et=x,z=_,ut=E,q=p):(g=c,M=h,D=m,G=u,et=_,z=x,ut=p,q=E)):(B=h,W=u,nt=x,ct=E,h>=0?(g=c,M=l,D=m,G=d,et=_,z=S,ut=p,q=y):(g=l,M=c,D=d,G=m,et=S,z=_,ut=y,q=p)),B===0)return null;let Y=g/B,L=M/B,ot=1/B,St=D-Y*W,jt=G-L*W,Q=et-Y*nt,Tt=z-L*nt,$t=ut-Y*ct,ue=q-L*ct,bt=$t*Tt-ue*Q,ve=St*ue-jt*$t,Fe=Q*jt-Tt*St;if(s){if(bt<0||ve<0||Fe<0)return null}else if((bt<0||ve<0||Fe<0)&&(bt>0||ve>0||Fe>0))return null;let ce=bt+ve+Fe;if(ce===0)return null;let Ve=ot*(bt*W+ve*nt+Fe*ct);return(ce>0?Ve<0:Ve>0)?null:this.at(Ve/ce,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ji=class extends Fs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.combine=Ku,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},uf=new Je,ao=new Vr,ic=new lr,df=new R,sc=new R,rc=new R,oc=new R,Ru=new R,ac=new R,ff=new R,lc=new R,Ne=class extends oi{constructor(t=new Vn,e=new ji){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ac.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],m=r[c];h!==0&&(Ru.fromBufferAttribute(m,t),o?ac.addScaledVector(Ru,h):ac.addScaledVector(Ru.sub(e),h))}e.add(ac)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ic.copy(n.boundingSphere),ic.applyMatrix4(r),ao.copy(t.ray).recast(t.near),!(ic.containsPoint(ao.origin)===!1&&(ao.intersectSphere(ic,df)===null||ao.origin.distanceToSquared(df)>(t.far-t.near)**2))&&(uf.copy(r).invert(),ao.copy(t.ray).applyMatrix4(uf),!(n.boundingBox!==null&&ao.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ao)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,m=r.attributes.normal,d=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,S=d.length;_<S;_++){let x=d[_],p=o[x.materialIndex],y=Math.max(x.start,u.start),E=Math.min(a.count,Math.min(x.start+x.count,u.start+u.count));for(let v=y,I=E;v<I;v+=3){let C=a.getX(v),g=a.getX(v+1),M=a.getX(v+2);s=cc(this,p,t,n,l,h,m,C,g,M),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let _=Math.max(0,u.start),S=Math.min(a.count,u.start+u.count);for(let x=_,p=S;x<p;x+=3){let y=a.getX(x),E=a.getX(x+1),v=a.getX(x+2);s=cc(this,o,t,n,l,h,m,y,E,v),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let _=0,S=d.length;_<S;_++){let x=d[_],p=o[x.materialIndex],y=Math.max(x.start,u.start),E=Math.min(c.count,Math.min(x.start+x.count,u.start+u.count));for(let v=y,I=E;v<I;v+=3){let C=v,g=v+1,M=v+2;s=cc(this,p,t,n,l,h,m,C,g,M),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let _=Math.max(0,u.start),S=Math.min(c.count,u.start+u.count);for(let x=_,p=S;x<p;x+=3){let y=x,E=x+1,v=x+2;s=cc(this,o,t,n,l,h,m,y,E,v),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function Zm(i,t,e,n,s,r,o,a){let c;if(t.side===Wi?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Jr,a),c===null)return null;lc.copy(a),lc.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(lc);return l<e.near||l>e.far?null:{distance:l,point:lc.clone(),object:i}}function cc(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,sc),i.getVertexPosition(c,rc),i.getVertexPosition(l,oc);let h=Zm(i,t,e,n,sc,rc,oc,ff);if(h){let m=new R;Mr.getBarycoord(ff,sc,rc,oc,m),s&&(h.uv=Mr.getInterpolatedAttribute(s,a,c,l,m,new ee)),r&&(h.uv1=Mr.getInterpolatedAttribute(r,a,c,l,m,new ee)),o&&(h.normal=Mr.getInterpolatedAttribute(o,a,c,l,m,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new R,materialIndex:0};Mr.getNormal(sc,rc,oc,d.normal),h.face=d,h.barycoord=m}return h}var wr=class extends as{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Ti,h=Ti,m,d){super(null,o,a,c,l,h,s,r,m,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ra=class extends fs{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Xo=new Je,pf=new Je,hc=[],mf=new Ss,Km=new Je,Ba=new Ne,za=new lr,Ii=class extends Ne{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ra(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Km)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ss),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Xo),mf.copy(t.boundingBox).applyMatrix4(Xo),this.boundingBox.union(mf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new lr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Xo),za.copy(t.boundingSphere).applyMatrix4(Xo),this.boundingSphere.union(za)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ba.geometry=this.geometry,Ba.material=this.material,Ba.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),za.copy(this.boundingSphere),za.applyMatrix4(n),t.ray.intersectsSphere(za)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Xo),pf.multiplyMatrices(n,Xo),Ba.matrixWorld=pf,Ba.raycast(t,hc);for(let o=0,a=hc.length;o<a;o++){let c=hc[o];c.instanceId=r,c.object=this,e.push(c)}hc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ra(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new wr(new Float32Array(s*this.count),s,this.count,rh,Bs));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},lo=new lr,Jm=new ee(.5,.5),uc=new R,Hr=class{constructor(t=new rs,e=new rs,n=new rs,s=new rs,r=new rs,o=new rs){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ns,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],m=r[5],d=r[6],u=r[7],_=r[8],S=r[9],x=r[10],p=r[11],y=r[12],E=r[13],v=r[14],I=r[15];if(s[0].setComponents(l-o,u-h,p-_,I-y).normalize(),s[1].setComponents(l+o,u+h,p+_,I+y).normalize(),s[2].setComponents(l+a,u+m,p+S,I+E).normalize(),s[3].setComponents(l-a,u-m,p-S,I-E).normalize(),n)s[4].setComponents(c,d,x,v).normalize(),s[5].setComponents(l-c,u-d,p-x,I-v).normalize();else if(s[4].setComponents(l-c,u-d,p-x,I-v).normalize(),e===Ns)s[5].setComponents(l+c,u+d,p+x,I+v).normalize();else if(e===$o)s[5].setComponents(c,d,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),lo.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),lo.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(lo)}intersectsSprite(t){lo.center.set(0,0,0);let e=Jm.distanceTo(t.center);return lo.radius=.7071067811865476+e,lo.applyMatrix4(t.matrixWorld),this.intersectsSphere(lo)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(uc.x=s.normal.x>0?t.max.x:t.min.x,uc.y=s.normal.y>0?t.max.y:t.min.y,uc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(uc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},gf=new Je,Lc=class i{constructor(){this.coordinateSystem=Ns,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];gf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Hr),n[s].setFromProjectionMatrix(gf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Hr),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var oa=class extends Fs{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Nt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Nc=new R,Uc=new R,xf=new Je,ka=new Vr,dc=new lr,Pu=new R,_f=new R,tl=class extends oi{constructor(t=new Vn,e=new oa){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Nc.fromBufferAttribute(e,s-1),Uc.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Nc.distanceTo(Uc);t.setAttribute("lineDistance",new je(n,1))}else Oe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),dc.copy(n.boundingSphere),dc.applyMatrix4(s),dc.radius+=r,t.ray.intersectsSphere(dc)===!1)return;xf.copy(s).invert(),ka.copy(t.ray).applyMatrix4(xf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let u=Math.max(0,o.start),_=Math.min(h.count,o.start+o.count);for(let S=u,x=_-1;S<x;S+=l){let p=h.getX(S),y=h.getX(S+1),E=fc(this,t,ka,c,p,y,S);E&&e.push(E)}if(this.isLineLoop){let S=h.getX(_-1),x=h.getX(u),p=fc(this,t,ka,c,S,x,_-1);p&&e.push(p)}}else{let u=Math.max(0,o.start),_=Math.min(d.count,o.start+o.count);for(let S=u,x=_-1;S<x;S+=l){let p=fc(this,t,ka,c,S,S+1,S);p&&e.push(p)}if(this.isLineLoop){let S=fc(this,t,ka,c,_-1,u,_-1);S&&e.push(S)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function fc(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(Nc.fromBufferAttribute(a,s),Uc.fromBufferAttribute(a,r),e.distanceSqToSegment(Nc,Uc,Pu,_f)>n)return;Pu.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Pu);if(!(l<t.near||l>t.far))return{distance:l,point:_f.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Tr=class extends Fs{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},vf=new Je,zu=new Vr,pc=new lr,mc=new R,Wr=class extends oi{constructor(t=new Vn,e=new Tr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pc.copy(n.boundingSphere),pc.applyMatrix4(s),pc.radius+=r,t.ray.intersectsSphere(pc)===!1)return;vf.copy(s).invert(),zu.copy(t.ray).applyMatrix4(vf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,m=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),u=Math.min(l.count,o.start+o.count);for(let _=d,S=u;_<S;_++){let x=l.getX(_);mc.fromBufferAttribute(m,x),yf(mc,x,c,s,t,e,this)}}else{let d=Math.max(0,o.start),u=Math.min(m.count,o.start+o.count);for(let _=d,S=u;_<S;_++)mc.fromBufferAttribute(m,_),yf(mc,_,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function yf(i,t,e,n,s,r,o){let a=zu.distanceSqToPoint(i);if(a<e){let c=new R;zu.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var el=class extends as{constructor(t=[],e=xo,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Er=class extends as{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Qs=class extends as{constructor(t,e,n=er,s,r,o,a=Ti,c=Ti,l,h=br,m=1){if(h!==br&&h!==nr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:m};super(d,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ta(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},nl=class extends Qs{constructor(t,e=er,n=xo,s,r,o=Ti,a=Ti,c,l=br){let h={width:t,height:t,depth:1},m=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,c,l),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},il=class extends as{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ie=class i extends Vn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],m=[],d=0,u=0;_("z","y","x",-1,-1,n,e,t,o,r,0),_("z","y","x",1,-1,n,e,-t,o,r,1),_("x","z","y",1,1,t,n,e,s,o,2),_("x","z","y",1,-1,t,n,-e,s,o,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new je(l,3)),this.setAttribute("normal",new je(h,3)),this.setAttribute("uv",new je(m,2));function _(S,x,p,y,E,v,I,C,g,M,B){let D=v/g,G=I/M,W=v/2,et=I/2,z=C/2,nt=g+1,ut=M+1,q=0,ct=0,Y=new R;for(let L=0;L<ut;L++){let ot=L*G-et;for(let St=0;St<nt;St++){let jt=St*D-W;Y[S]=jt*y,Y[x]=ot*E,Y[p]=z,l.push(Y.x,Y.y,Y.z),Y[S]=0,Y[x]=0,Y[p]=C>0?1:-1,h.push(Y.x,Y.y,Y.z),m.push(St/g),m.push(1-L/M),q+=1}}for(let L=0;L<M;L++)for(let ot=0;ot<g;ot++){let St=d+ot+nt*L,jt=d+ot+nt*(L+1),Q=d+(ot+1)+nt*(L+1),Tt=d+(ot+1)+nt*L;c.push(St,jt,Tt),c.push(jt,Q,Tt),ct+=6}a.addGroup(u,ct,B),u+=ct,d+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},aa=class i extends Vn{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],h=e/2,m=Math.PI/2*t,d=e,u=2*m+d,_=n*2+r,S=s+1,x=new R,p=new R;for(let y=0;y<=_;y++){let E=0,v=0,I=0,C=0;if(y<=n){let B=y/n,D=B*Math.PI/2;v=-h-t*Math.cos(D),I=t*Math.sin(D),C=-t*Math.cos(D),E=B*m}else if(y<=n+r){let B=(y-n)/r;v=-h+B*e,I=t,C=0,E=m+B*d}else{let B=(y-n-r)/n,D=B*Math.PI/2;v=h+t*Math.sin(D),I=t*Math.cos(D),C=t*Math.sin(D),E=m+d+B*m}let g=Math.max(0,Math.min(1,E/u)),M=0;y===0?M=.5/s:y===_&&(M=-.5/s);for(let B=0;B<=s;B++){let D=B/s,G=D*Math.PI*2,W=Math.sin(G),et=Math.cos(G);p.x=-I*et,p.y=v,p.z=I*W,a.push(p.x,p.y,p.z),x.set(-I*et,C,I*W),x.normalize(),c.push(x.x,x.y,x.z),l.push(D+M,g)}if(y>0){let B=(y-1)*S;for(let D=0;D<s;D++){let G=B+D,W=B+D+1,et=y*S+D,z=y*S+D+1;o.push(G,W,et),o.push(W,z,et)}}}this.setIndex(o),this.setAttribute("position",new je(a,3)),this.setAttribute("normal",new je(c,3)),this.setAttribute("uv",new je(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},sl=class i extends Vn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new R,h=new ee;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let m=0,d=3;m<=e;m++,d+=3){let u=n+m/e*s;l.x=t*Math.cos(u),l.y=t*Math.sin(u),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let m=1;m<=e;m++)r.push(m,m+1,0);this.setIndex(r),this.setAttribute("position",new je(o,3)),this.setAttribute("normal",new je(a,3)),this.setAttribute("uv",new je(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Pn=class i extends Vn{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],m=[],d=[],u=[],_=0,S=[],x=n/2,p=0;y(),o===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new je(m,3)),this.setAttribute("normal",new je(d,3)),this.setAttribute("uv",new je(u,2));function y(){let v=new R,I=new R,C=0,g=(e-t)/n;for(let M=0;M<=r;M++){let B=[],D=M/r,G=D*(e-t)+t;for(let W=0;W<=s;W++){let et=W/s,z=et*c+a,nt=Math.sin(z),ut=Math.cos(z);I.x=G*nt,I.y=-D*n+x,I.z=G*ut,m.push(I.x,I.y,I.z),v.set(nt,g,ut).normalize(),d.push(v.x,v.y,v.z),u.push(et,1-D),B.push(_++)}S.push(B)}for(let M=0;M<s;M++)for(let B=0;B<r;B++){let D=S[B][M],G=S[B+1][M],W=S[B+1][M+1],et=S[B][M+1];(t>0||B!==0)&&(h.push(D,G,et),C+=3),(e>0||B!==r-1)&&(h.push(G,W,et),C+=3)}l.addGroup(p,C,0),p+=C}function E(v){let I=_,C=new ee,g=new R,M=0,B=v===!0?t:e,D=v===!0?1:-1;for(let W=1;W<=s;W++)m.push(0,x*D,0),d.push(0,D,0),u.push(.5,.5),_++;let G=_;for(let W=0;W<=s;W++){let z=W/s*c+a,nt=Math.cos(z),ut=Math.sin(z);g.x=B*ut,g.y=x*D,g.z=B*nt,m.push(g.x,g.y,g.z),d.push(0,D,0),C.x=nt*.5+.5,C.y=ut*.5*D+.5,u.push(C.x,C.y),_++}for(let W=0;W<s;W++){let et=I+W,z=G+W;v===!0?h.push(z,z+1,et):h.push(z+1,z,et),M+=3}l.addGroup(p,M,v===!0?1:2),p+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},uo=class i extends Pn{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Fc=class i extends Vn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new je(r,3)),this.setAttribute("normal",new je(r.slice(),3)),this.setAttribute("uv",new je(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let E=new R,v=new R,I=new R;for(let C=0;C<e.length;C+=3)u(e[C+0],E),u(e[C+1],v),u(e[C+2],I),c(E,v,I,y)}function c(y,E,v,I){let C=I+1,g=[];for(let M=0;M<=C;M++){g[M]=[];let B=y.clone().lerp(v,M/C),D=E.clone().lerp(v,M/C),G=C-M;for(let W=0;W<=G;W++)W===0&&M===C?g[M][W]=B:g[M][W]=B.clone().lerp(D,W/G)}for(let M=0;M<C;M++)for(let B=0;B<2*(C-M)-1;B++){let D=Math.floor(B/2);B%2===0?(d(g[M][D+1]),d(g[M+1][D]),d(g[M][D])):(d(g[M][D+1]),d(g[M+1][D+1]),d(g[M+1][D]))}}function l(y){let E=new R;for(let v=0;v<r.length;v+=3)E.x=r[v+0],E.y=r[v+1],E.z=r[v+2],E.normalize().multiplyScalar(y),r[v+0]=E.x,r[v+1]=E.y,r[v+2]=E.z}function h(){let y=new R;for(let E=0;E<r.length;E+=3){y.x=r[E+0],y.y=r[E+1],y.z=r[E+2];let v=x(y)/2/Math.PI+.5,I=p(y)/Math.PI+.5;o.push(v,1-I)}_(),m()}function m(){for(let y=0;y<o.length;y+=6){let E=o[y+0],v=o[y+2],I=o[y+4],C=Math.max(E,v,I),g=Math.min(E,v,I);C>.9&&g<.1&&(E<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),I<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function u(y,E){let v=y*3;E.x=t[v+0],E.y=t[v+1],E.z=t[v+2]}function _(){let y=new R,E=new R,v=new R,I=new R,C=new ee,g=new ee,M=new ee;for(let B=0,D=0;B<r.length;B+=9,D+=6){y.set(r[B+0],r[B+1],r[B+2]),E.set(r[B+3],r[B+4],r[B+5]),v.set(r[B+6],r[B+7],r[B+8]),C.set(o[D+0],o[D+1]),g.set(o[D+2],o[D+3]),M.set(o[D+4],o[D+5]),I.copy(y).add(E).add(v).divideScalar(3);let G=x(I);S(C,D+0,y,G),S(g,D+2,E,G),S(M,D+4,v,G)}}function S(y,E,v,I){I<0&&y.x===1&&(o[E]=y.x-1),v.x===0&&v.z===0&&(o[E]=I/2/Math.PI+.5)}function x(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Oc=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Oe("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,u=(o-h)/d;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new ee:new R);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new R,s=[],r=[],o=[],a=new R,c=new Je;for(let u=0;u<=t;u++){let _=u/t;s[u]=this.getTangentAt(_,new R)}r[0]=new R,o[0]=new R;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),m=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),m<=l&&(l=m,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let _=Math.acos(pn(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(c.makeRotationAxis(a,_))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(pn(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let _=1;_<=t;_++)r[_].applyMatrix4(c.makeRotationAxis(s[_],u*_)),o[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}};function dd(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,m){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,u=(a-o)/h-(c-o)/(h+m)+(c-a)/m;d*=h,u*=h,s(o,a,d,u)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Mf=new R,Sf=new R,Iu=new dd,Du=new dd,Lu=new dd,la=class extends Oc{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new R){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Sf.subVectors(s[0],s[1]).add(s[0]),l=Sf);let m=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Mf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Mf),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,_=Math.pow(l.distanceToSquared(m),u),S=Math.pow(m.distanceToSquared(d),u),x=Math.pow(d.distanceToSquared(h),u);S<1e-4&&(S=1),_<1e-4&&(_=S),x<1e-4&&(x=S),Iu.initNonuniformCatmullRom(l.x,m.x,d.x,h.x,_,S,x),Du.initNonuniformCatmullRom(l.y,m.y,d.y,h.y,_,S,x),Lu.initNonuniformCatmullRom(l.z,m.z,d.z,h.z,_,S,x)}else this.curveType==="catmullrom"&&(Iu.initCatmullRom(l.x,m.x,d.x,h.x,this.tension),Du.initCatmullRom(l.y,m.y,d.y,h.y,this.tension),Lu.initCatmullRom(l.z,m.z,d.z,h.z,this.tension));return n.set(Iu.calc(c),Du.calc(c),Lu.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new R().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var ca=class i extends Fc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var zi=class i extends Vn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,m=t/a,d=e/c,u=[],_=[],S=[],x=[];for(let p=0;p<h;p++){let y=p*d-o;for(let E=0;E<l;E++){let v=E*m-r;_.push(v,-y,0),S.push(0,0,1),x.push(E/a),x.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){let E=y+l*p,v=y+l*(p+1),I=y+1+l*(p+1),C=y+1+l*p;u.push(E,v,C),u.push(v,I,C)}this.setIndex(u),this.setAttribute("position",new je(_,3)),this.setAttribute("normal",new je(S,3)),this.setAttribute("uv",new je(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Qi=class i extends Vn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],m=new R,d=new R,u=[],_=[],S=[],x=[];for(let p=0;p<=n;p++){let y=[],E=p/n,v=o+E*a,I=t*Math.cos(v),C=Math.sqrt(t*t-I*I),g=0;p===0&&o===0?g=.5/e:p===n&&c===Math.PI&&(g=-.5/e);for(let M=0;M<=e;M++){let B=M/e,D=s+B*r;m.x=-C*Math.cos(D),m.y=I,m.z=C*Math.sin(D),_.push(m.x,m.y,m.z),d.copy(m).normalize(),S.push(d.x,d.y,d.z),x.push(B+g,1-E),y.push(l++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){let E=h[p][y+1],v=h[p][y],I=h[p+1][y],C=h[p+1][y+1];(p!==0||o>0)&&u.push(E,v,C),(p!==n-1||c<Math.PI)&&u.push(v,I,C)}this.setIndex(u),this.setAttribute("position",new je(_,3)),this.setAttribute("normal",new je(S,3)),this.setAttribute("uv",new je(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function _o(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(bf(s))s.isRenderTargetTexture?(Oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(bf(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function es(i){let t={};for(let e=0;e<i.length;e++){let n=_o(i[e]);for(let s in n)t[s]=n[s]}return t}function bf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function $m(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function fd(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:vn.workingColorSpace}var ls={clone:_o,merge:es},jm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ai=class extends Fs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jm,this.fragmentShader=Qm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=_o(t.uniforms),this.uniformsGroups=$m(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Nt().setHex(s.value);break;case"v2":this.uniforms[n].value=new ee().fromArray(s.value);break;case"v3":this.uniforms[n].value=new R().fromArray(s.value);break;case"v4":this.uniforms[n].value=new gi().fromArray(s.value);break;case"m3":this.uniforms[n].value=new nn().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Je().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ha=class extends ai{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Xt=class extends Fs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cl,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var rl=class extends Fs{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cl,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}};var Bc=class extends Fs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Jf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},zc=class extends Fs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function qo(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function gc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Xr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},kc=class extends Xr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fu,endingEnd:Fu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ou:r=t,a=2*e-n;break;case Bu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ou:o=t,c=2*n-e;break;case Bu:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,m=this._offsetNext,d=this._weightPrev,u=this._weightNext,_=(n-e)/(s-e),S=_*_,x=S*_,p=-d*x+2*d*S-d*_,y=(1+d)*x+(-1.5-2*d)*S+(-.5+d)*_+1,E=(-1-u)*x+(1.5+u)*S+.5*_,v=u*x-u*S;for(let I=0;I!==a;++I)r[I]=p*o[h+I]+y*o[l+I]+E*o[c+I]+v*o[m+I];return r}},Gc=class extends Xr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),m=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*m+o[c+d]*h;return r}},Vc=class extends Xr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Hc=class extends Xr{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this.inTangents,m=this.outTangents;if(!h||!m){let _=(n-e)/(s-e),S=1-_;for(let x=0;x!==a;++x)r[x]=o[l+x]*S+o[c+x]*_;return r}let d=a*2,u=t-1;for(let _=0;_!==a;++_){let S=o[l+_],x=o[c+_],p=u*d+_*2,y=m[p],E=m[p+1],v=t*d+_*2,I=h[v],C=h[v+1],g=e0(n,e,y,I,s);r[_]=hp(g,S,E,C,x)}return r}};function hp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function t0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function e0(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=hp(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let c=t0(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var bs=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=qo(e,this.TimeBufferType),this.values=qo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:qo(t.times,Array),values:qo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),gc(t.settings)&&(n.settings={inTangents:qo(t.settings.inTangents,Array),outTangents:qo(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Vc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Gc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new kc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Hc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Wa:e=this.InterpolantFactoryMethodDiscrete;break;case Rc:e=this.InterpolantFactoryMethodLinear;break;case vc:e=this.InterpolantFactoryMethodSmooth;break;case Uu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Oe("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Wa;case this.InterpolantFactoryMethodLinear:return Rc;case this.InterpolantFactoryMethodSmooth:return vc;case this.InterpolantFactoryMethodBezier:return Uu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;gc(this.settings)&&(wf(this.settings.inTangents,t),wf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;gc(this.settings)&&(Tf(this.settings.inTangents,t),Tf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ke("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ke("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){Ke("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){Ke("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&gm(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Ke("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===vc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let m=a*n,d=m-n,u=m+n;for(let _=0;_!==n;++_){let S=e[m+_];if(S!==e[d+_]||S!==e[u+_]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let m=a*n,d=o*n;for(let u=0;u!==n;++u)e[d+u]=e[m+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,gc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function wf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Tf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}bs.prototype.ValueTypeName="";bs.prototype.TimeBufferType=Float32Array;bs.prototype.ValueBufferType=Float32Array;bs.prototype.DefaultInterpolation=Rc;var qr=class extends bs{constructor(t,e,n){super(t,e,n)}};qr.prototype.ValueTypeName="bool";qr.prototype.ValueBufferType=Array;qr.prototype.DefaultInterpolation=Wa;qr.prototype.InterpolantFactoryMethodLinear=void 0;qr.prototype.InterpolantFactoryMethodSmooth=void 0;var Wc=class extends bs{constructor(t,e,n,s){super(t,e,n,s)}};Wc.prototype.ValueTypeName="color";var Xc=class extends bs{constructor(t,e,n,s){super(t,e,n,s)}};Xc.prototype.ValueTypeName="number";var qc=class extends Xr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Ei.slerpFlat(r,0,o,l-a,o,l,c);return r}},ol=class extends bs{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new qc(this.times,this.values,this.getValueSize(),t)}};ol.prototype.ValueTypeName="quaternion";ol.prototype.InterpolantFactoryMethodSmooth=void 0;var Yr=class extends bs{constructor(t,e,n){super(t,e,n)}};Yr.prototype.ValueTypeName="string";Yr.prototype.ValueBufferType=Array;Yr.prototype.DefaultInterpolation=Wa;Yr.prototype.InterpolantFactoryMethodLinear=void 0;Yr.prototype.InterpolantFactoryMethodSmooth=void 0;var Yc=class extends bs{constructor(t,e,n,s){super(t,e,n,s)}};Yc.prototype.ValueTypeName="vector";var Zc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,m){return l.push(h,m),this},this.removeHandler=function(h){let m=l.indexOf(h);return m!==-1&&l.splice(m,2),this},this.getHandler=function(h){for(let m=0,d=l.length;m<d;m+=2){let u=l[m],_=l[m+1];if(u.global&&(u.lastIndex=0),u.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},up=new Zc,Kc=class{constructor(t){this.manager=t!==void 0?t:up,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Kc.DEFAULT_MATERIAL_NAME="__DEFAULT";var ua=class extends oi{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Nt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},al=class extends ua{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(oi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Nt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Nu=new Je,Ef=new R,Af=new R,ll=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ee(512,512),this.mapType=ts,this.map=null,this.mapPass=null,this.matrix=new Je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hr,this._frameExtents=new ee(1,1),this._viewportCount=1,this._viewports=[new gi(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Ef.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ef),Af.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Af),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Nu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Nu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===$o||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(Nu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},xc=new R,_c=new Ei,or=new R,cl=class extends oi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=Ns,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(xc,_c,or),or.x===1&&or.y===1&&or.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xc,_c,or.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(xc,_c,or),or.x===1&&or.y===1&&or.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xc,_c,or.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Gr=new R,Cf=new ee,Rf=new ee,Ji=class extends cl{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Qo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Va*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Qo*2*Math.atan(Math.tan(Va*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Gr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Gr.x,Gr.y).multiplyScalar(-t/Gr.z),Gr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gr.x,Gr.y).multiplyScalar(-t/Gr.z)}getViewSize(t,e){return this.getViewBounds(t,Cf,Rf),e.subVectors(Rf,Cf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Va*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ku=class extends ll{constructor(){super(new Ji(90,1,.5,500)),this.isPointLightShadow=!0}},da=class extends ua{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ku}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},fo=class extends cl{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Gu=class extends ll{constructor(){super(new fo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},hl=class extends ua{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(oi.DEFAULT_UP),this.updateMatrix(),this.target=new oi,this.shadow=new Gu}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Yo=-90,Zo=1,fa=class extends oi{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ji(Yo,Zo,t,e);s.layers=this.layers,this.add(s);let r=new Ji(Yo,Zo,t,e);r.layers=this.layers,this.add(r);let o=new Ji(Yo,Zo,t,e);o.layers=this.layers,this.add(o);let a=new Ji(Yo,Zo,t,e);a.layers=this.layers,this.add(a);let c=new Ji(Yo,Zo,t,e);c.layers=this.layers,this.add(c);let l=new Ji(Yo,Zo,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Ns)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===$o)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,m=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=S,t.setRenderTarget(n,5,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(m,d,u),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Jc=class extends Ji{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},ul=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=n0.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function n0(){this._document.hidden===!1&&this.reset()}var pd="\\[\\]\\.:\\/",i0=new RegExp("["+pd+"]","g"),md="[^"+pd+"]",s0="[^"+pd.replace("\\.","")+"]",r0=/((?:WC+[\/:])*)/.source.replace("WC",md),o0=/(WCOD+)?/.source.replace("WCOD",s0),a0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",md),l0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",md),c0=new RegExp("^"+r0+o0+a0+l0+"$"),h0=["material","materials","bones","map"],Vu=class{constructor(t,e,n){let s=n||hi.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},hi=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(i0,"")}static parseTrackName(t){let e=c0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);h0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Oe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;Ke("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};hi.Composite=Vu;hi.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};hi.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};hi.prototype.GetterByBindingType=[hi.prototype._getValue_direct,hi.prototype._getValue_array,hi.prototype._getValue_arrayElement,hi.prototype._getValue_toArray];hi.prototype.SetterByBindingTypeAndVersioning=[[hi.prototype._setValue_direct,hi.prototype._setValue_direct_setNeedsUpdate,hi.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[hi.prototype._setValue_array,hi.prototype._setValue_array_setNeedsUpdate,hi.prototype._setValue_array_setMatrixWorldNeedsUpdate],[hi.prototype._setValue_arrayElement,hi.prototype._setValue_arrayElement_setNeedsUpdate,hi.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[hi.prototype._setValue_fromArray,hi.prototype._setValue_fromArray_setNeedsUpdate,hi.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var wy=new Float32Array(1);var Ar=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=pn(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(pn(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Md=class Md{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Md.prototype.isMatrix2=!0;var Hu=Md;var dl=class extends js{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function gd(i,t,e,n){let s=u0(n);switch(e){case ed:return i*t;case rh:return i*t/s.components*s.byteLength;case oh:return i*t/s.components*s.byteLength;case jr:return i*t*2/s.components*s.byteLength;case ah:return i*t*2/s.components*s.byteLength;case nd:return i*t*3/s.components*s.byteLength;case ws:return i*t*4/s.components*s.byteLength;case lh:return i*t*4/s.components*s.byteLength;case Sl:case bl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wl:case Tl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case hh:case dh:return Math.max(i,16)*Math.max(t,8)/4;case ch:case uh:return Math.max(i,8)*Math.max(t,8)/2;case fh:case ph:case gh:case xh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case mh:case El:case _h:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case yh:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Mh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Sh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case bh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case wh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Th:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Eh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ah:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ch:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Rh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ph:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ih:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Dh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Lh:case Nh:case Uh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Fh:case Oh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Al:case Bh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function u0(i){switch(i){case ts:case $u:return{byteLength:1,components:1};case xa:case ju:case ui:return{byteLength:2,components:1};case ih:case sh:return{byteLength:2,components:4};case er:case nh:case Bs:return{byteLength:4,components:1};case Qu:case td:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?Oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Lp(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function g0(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,m=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let u;if(l instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array!="undefined"&&l instanceof Float16Array)u=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=i.SHORT;else if(l instanceof Uint32Array)u=i.UNSIGNED_INT;else if(l instanceof Int32Array)u=i.INT;else if(l instanceof Int8Array)u=i.BYTE;else if(l instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:m}}function n(a,c,l){let h=c.array,m=c.updateRanges;if(i.bindBuffer(l,a),m.length===0)i.bufferSubData(l,0,h);else{m.sort((u,_)=>u.start-_.start);let d=0;for(let u=1;u<m.length;u++){let _=m[d],S=m[u];S.start<=_.start+_.count+1?_.count=Math.max(_.count,S.start+S.count-_.start):(++d,m[d]=S)}m.length=d+1;for(let u=0,_=m.length;u<_;u++){let S=m[u];i.bufferSubData(l,S.start*h.BYTES_PER_ELEMENT,h,S.start,S.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var x0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_0=`#ifdef USE_ALPHAHASH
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
#endif`,v0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,y0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,M0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,S0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,b0=`#ifdef USE_AOMAP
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
#endif`,w0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,T0=`#ifdef USE_BATCHING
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
#endif`,E0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,A0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,C0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,R0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,P0=`#ifdef USE_IRIDESCENCE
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
#endif`,I0=`#ifdef USE_BUMPMAP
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
#endif`,D0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,L0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,N0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,U0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,F0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,O0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,B0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,z0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,k0=`#define PI 3.141592653589793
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
} // validated`,G0=`vec3 transformedNormal = objectNormal;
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
#endif`,V0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,H0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,W0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,X0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,q0="gl_FragColor = linearToOutputTexel( gl_FragColor );",Y0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Z0=`#ifdef USE_ENVMAP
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
#endif`,K0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,J0=`#ifdef USE_ENVMAP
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
#endif`,$0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,j0=`#ifdef USE_ENVMAP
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
#endif`,Q0=`#ifdef USE_FOG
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
}`,mn={alphahash_fragment:x0,alphahash_pars_fragment:_0,alphamap_fragment:v0,alphamap_pars_fragment:y0,alphatest_fragment:M0,alphatest_pars_fragment:S0,aomap_fragment:b0,aomap_pars_fragment:w0,batching_pars_vertex:T0,batching_vertex:E0,begin_vertex:A0,beginnormal_vertex:C0,bsdfs:R0,iridescence_fragment:P0,bumpmap_pars_fragment:I0,clipping_planes_fragment:D0,clipping_planes_pars_fragment:L0,clipping_planes_pars_vertex:N0,clipping_planes_vertex:U0,color_fragment:F0,color_pars_fragment:O0,color_pars_vertex:B0,color_vertex:z0,common:k0,defaultnormal_vertex:G0,displacementmap_pars_vertex:V0,displacementmap_vertex:H0,emissivemap_fragment:W0,emissivemap_pars_fragment:X0,colorspace_fragment:q0,colorspace_pars_fragment:Y0,envmap_fragment:Z0,envmap_common_pars_fragment:K0,envmap_pars_fragment:J0,envmap_pars_vertex:$0,envmap_physical_pars_fragment:lg,envmap_vertex:j0,fog_vertex:Q0,fog_pars_vertex:tg,fog_fragment:eg,fog_pars_fragment:ng,gradientmap_pars_fragment:ig,lightmap_pars_fragment:sg,lights_lambert_fragment:rg,lights_lambert_pars_fragment:og,lights_pars_begin:ag,lights_toon_fragment:cg,lights_toon_pars_fragment:hg,lights_phong_fragment:ug,lights_phong_pars_fragment:dg,lights_physical_fragment:fg,lights_physical_pars_fragment:pg,lights_fragment_begin:mg,lights_fragment_maps:gg,lights_fragment_end:xg,lightprobes_pars_fragment:_g,logdepthbuf_fragment:vg,logdepthbuf_pars_fragment:yg,logdepthbuf_pars_vertex:Mg,logdepthbuf_vertex:Sg,map_fragment:bg,map_pars_fragment:wg,map_particle_fragment:Tg,map_particle_pars_fragment:Eg,metalnessmap_fragment:Ag,metalnessmap_pars_fragment:Cg,morphinstance_vertex:Rg,morphcolor_vertex:Pg,morphnormal_vertex:Ig,morphtarget_pars_vertex:Dg,morphtarget_vertex:Lg,normal_fragment_begin:Ng,normal_fragment_maps:Ug,normal_pars_fragment:Fg,normal_pars_vertex:Og,normal_vertex:Bg,normalmap_pars_fragment:zg,clearcoat_normal_fragment_begin:kg,clearcoat_normal_fragment_maps:Gg,clearcoat_pars_fragment:Vg,iridescence_pars_fragment:Hg,opaque_fragment:Wg,packing:Xg,premultiplied_alpha_fragment:qg,project_vertex:Yg,dithering_fragment:Zg,dithering_pars_fragment:Kg,roughnessmap_fragment:Jg,roughnessmap_pars_fragment:$g,shadowmap_pars_fragment:jg,shadowmap_pars_vertex:Qg,shadowmap_vertex:tx,shadowmask_pars_fragment:ex,skinbase_vertex:nx,skinning_pars_vertex:ix,skinning_vertex:sx,skinnormal_vertex:rx,specularmap_fragment:ox,specularmap_pars_fragment:ax,tonemapping_fragment:lx,tonemapping_pars_fragment:cx,transmission_fragment:hx,transmission_pars_fragment:ux,uv_pars_fragment:dx,uv_pars_vertex:fx,uv_vertex:px,worldpos_vertex:mx,background_vert:gx,background_frag:xx,backgroundCube_vert:_x,backgroundCube_frag:vx,cube_vert:yx,cube_frag:Mx,depth_vert:Sx,depth_frag:bx,distance_vert:wx,distance_frag:Tx,equirect_vert:Ex,equirect_frag:Ax,linedashed_vert:Cx,linedashed_frag:Rx,meshbasic_vert:Px,meshbasic_frag:Ix,meshlambert_vert:Dx,meshlambert_frag:Lx,meshmatcap_vert:Nx,meshmatcap_frag:Ux,meshnormal_vert:Fx,meshnormal_frag:Ox,meshphong_vert:Bx,meshphong_frag:zx,meshphysical_vert:kx,meshphysical_frag:Gx,meshtoon_vert:Vx,meshtoon_frag:Hx,points_vert:Wx,points_frag:Xx,shadow_vert:qx,shadow_frag:Yx,sprite_vert:Zx,sprite_frag:Kx},se={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nn},alphaMap:{value:null},alphaMapTransform:{value:new nn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nn}},envmap:{envMap:{value:null},envMapRotation:{value:new nn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nn},normalScale:{value:new ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nn},alphaTest:{value:0},uvTransform:{value:new nn}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nn},alphaMap:{value:null},alphaMapTransform:{value:new nn},alphaTest:{value:0}}},ur={basic:{uniforms:es([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.fog]),vertexShader:mn.meshbasic_vert,fragmentShader:mn.meshbasic_frag},lambert:{uniforms:es([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.fog,se.lights,{emissive:{value:new Nt(0)},envMapIntensity:{value:1}}]),vertexShader:mn.meshlambert_vert,fragmentShader:mn.meshlambert_frag},phong:{uniforms:es([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.fog,se.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:mn.meshphong_vert,fragmentShader:mn.meshphong_frag},standard:{uniforms:es([se.common,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.roughnessmap,se.metalnessmap,se.fog,se.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mn.meshphysical_vert,fragmentShader:mn.meshphysical_frag},toon:{uniforms:es([se.common,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.gradientmap,se.fog,se.lights,{emissive:{value:new Nt(0)}}]),vertexShader:mn.meshtoon_vert,fragmentShader:mn.meshtoon_frag},matcap:{uniforms:es([se.common,se.bumpmap,se.normalmap,se.displacementmap,se.fog,{matcap:{value:null}}]),vertexShader:mn.meshmatcap_vert,fragmentShader:mn.meshmatcap_frag},points:{uniforms:es([se.points,se.fog]),vertexShader:mn.points_vert,fragmentShader:mn.points_frag},dashed:{uniforms:es([se.common,se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mn.linedashed_vert,fragmentShader:mn.linedashed_frag},depth:{uniforms:es([se.common,se.displacementmap]),vertexShader:mn.depth_vert,fragmentShader:mn.depth_frag},normal:{uniforms:es([se.common,se.bumpmap,se.normalmap,se.displacementmap,{opacity:{value:1}}]),vertexShader:mn.meshnormal_vert,fragmentShader:mn.meshnormal_frag},sprite:{uniforms:es([se.sprite,se.fog]),vertexShader:mn.sprite_vert,fragmentShader:mn.sprite_frag},background:{uniforms:{uvTransform:{value:new nn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mn.background_vert,fragmentShader:mn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nn}},vertexShader:mn.backgroundCube_vert,fragmentShader:mn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mn.cube_vert,fragmentShader:mn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mn.equirect_vert,fragmentShader:mn.equirect_frag},distance:{uniforms:es([se.common,se.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mn.distance_vert,fragmentShader:mn.distance_frag},shadow:{uniforms:es([se.lights,se.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:mn.shadow_vert,fragmentShader:mn.shadow_frag}};ur.physical={uniforms:es([ur.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nn},clearcoatNormalScale:{value:new ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new nn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nn},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nn},transmissionSamplerSize:{value:new ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nn},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nn},anisotropyVector:{value:new ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nn}}]),vertexShader:mn.meshphysical_vert,fragmentShader:mn.meshphysical_frag};var kh={r:0,b:0,g:0},Jx=new Je,Np=new nn;Np.set(-1,0,0,0,1,0,0,0,1);function $x(i,t,e,n,s,r){let o=new Nt(0),a=s===!0?0:1,c,l,h=null,m=0,d=null;function u(y){let E=y.isScene===!0?y.background:null;if(E&&E.isTexture){let v=y.backgroundBlurriness>0;E=t.get(E,v)}return E}function _(y){let E=!1,v=u(y);v===null?x(o,a):v&&v.isColor&&(x(v,1),E=!0);let I=i.xr.getEnvironmentBlendMode();I==="additive"?e.buffers.color.setClear(0,0,0,1,r):I==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(y,E){let v=u(E);v&&v.isCubeTexture?(l===void 0&&(l=new Ne(new Ie(1,1,1),new ai({name:"BackgroundCubeMaterial",uniforms:_o(ur.backgroundCube.uniforms),vertexShader:ur.backgroundCube.vertexShader,fragmentShader:ur.backgroundCube.fragmentShader,side:Wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(I,C,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Jx.makeRotationFromEuler(E.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Np),l.material.toneMapped=vn.getTransfer(v.colorSpace)!==Gn,(h!==v||m!==v.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,m=v.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Ne(new zi(2,2),new ai({name:"BackgroundMaterial",uniforms:_o(ur.background.uniforms),vertexShader:ur.background.vertexShader,fragmentShader:ur.background.fragmentShader,side:Jr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=vn.getTransfer(v.colorSpace)!==Gn,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||m!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,m=v.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function x(y,E){y.getRGB(kh,fd(i)),e.buffers.color.setClear(kh.r,kh.g,kh.b,E,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,E=1){o.set(y),a=E,x(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,x(o,a)},render:_,addToRenderList:S,dispose:p}}function jx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(G,W,et,z,nt){let ut=!1,q=m(G,z,et,W);r!==q&&(r=q,l(r.object)),ut=u(G,z,et,nt),ut&&_(G,z,et,nt),nt!==null&&t.update(nt,i.ELEMENT_ARRAY_BUFFER),(ut||o)&&(o=!1,v(G,W,et,z),nt!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(nt).buffer))}function c(){return i.createVertexArray()}function l(G){return i.bindVertexArray(G)}function h(G){return i.deleteVertexArray(G)}function m(G,W,et,z){let nt=z.wireframe===!0,ut=n[W.id];ut===void 0&&(ut={},n[W.id]=ut);let q=G.isInstancedMesh===!0?G.id:0,ct=ut[q];ct===void 0&&(ct={},ut[q]=ct);let Y=ct[et.id];Y===void 0&&(Y={},ct[et.id]=Y);let L=Y[nt];return L===void 0&&(L=d(c()),Y[nt]=L),L}function d(G){let W=[],et=[],z=[];for(let nt=0;nt<e;nt++)W[nt]=0,et[nt]=0,z[nt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:W,enabledAttributes:et,attributeDivisors:z,object:G,attributes:{},index:null}}function u(G,W,et,z){let nt=r.attributes,ut=W.attributes,q=0,ct=et.getAttributes();for(let Y in ct)if(ct[Y].location>=0){let ot=nt[Y],St=ut[Y];if(St===void 0&&(Y==="instanceMatrix"&&G.instanceMatrix&&(St=G.instanceMatrix),Y==="instanceColor"&&G.instanceColor&&(St=G.instanceColor)),ot===void 0||ot.attribute!==St||St&&ot.data!==St.data)return!0;q++}return r.attributesNum!==q||r.index!==z}function _(G,W,et,z){let nt={},ut=W.attributes,q=0,ct=et.getAttributes();for(let Y in ct)if(ct[Y].location>=0){let ot=ut[Y];ot===void 0&&(Y==="instanceMatrix"&&G.instanceMatrix&&(ot=G.instanceMatrix),Y==="instanceColor"&&G.instanceColor&&(ot=G.instanceColor));let St={};St.attribute=ot,ot&&ot.data&&(St.data=ot.data),nt[Y]=St,q++}r.attributes=nt,r.attributesNum=q,r.index=z}function S(){let G=r.newAttributes;for(let W=0,et=G.length;W<et;W++)G[W]=0}function x(G){p(G,0)}function p(G,W){let et=r.newAttributes,z=r.enabledAttributes,nt=r.attributeDivisors;et[G]=1,z[G]===0&&(i.enableVertexAttribArray(G),z[G]=1),nt[G]!==W&&(i.vertexAttribDivisor(G,W),nt[G]=W)}function y(){let G=r.newAttributes,W=r.enabledAttributes;for(let et=0,z=W.length;et<z;et++)W[et]!==G[et]&&(i.disableVertexAttribArray(et),W[et]=0)}function E(G,W,et,z,nt,ut,q){q===!0?i.vertexAttribIPointer(G,W,et,nt,ut):i.vertexAttribPointer(G,W,et,z,nt,ut)}function v(G,W,et,z){S();let nt=z.attributes,ut=et.getAttributes(),q=W.defaultAttributeValues;for(let ct in ut){let Y=ut[ct];if(Y.location>=0){let L=nt[ct];if(L===void 0&&(ct==="instanceMatrix"&&G.instanceMatrix&&(L=G.instanceMatrix),ct==="instanceColor"&&G.instanceColor&&(L=G.instanceColor)),L!==void 0){let ot=L.normalized,St=L.itemSize,jt=t.get(L);if(jt===void 0)continue;let Q=jt.buffer,Tt=jt.type,$t=jt.bytesPerElement,ue=Tt===i.INT||Tt===i.UNSIGNED_INT||L.gpuType===nh;if(L.isInterleavedBufferAttribute){let bt=L.data,ve=bt.isInterleavedBuffer===!0?bt.stride:bt.itemSize,Fe=L.offset;if(bt.isInstancedInterleavedBuffer||bt.isInstancedBufferAttribute){for(let ce=0;ce<Y.locationSize;ce++)p(Y.location+ce,bt.meshPerAttribute);G.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=bt.meshPerAttribute*bt.count)}else for(let ce=0;ce<Y.locationSize;ce++)x(Y.location+ce);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let ce=0;ce<Y.locationSize;ce++)E(Y.location+ce,St/Y.locationSize,Tt,ot,ve*$t,(Fe+St/Y.locationSize*ce)*$t,ue)}else{if(L.isInstancedBufferAttribute){for(let bt=0;bt<Y.locationSize;bt++)p(Y.location+bt,L.meshPerAttribute);G.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=L.meshPerAttribute*L.count)}else for(let bt=0;bt<Y.locationSize;bt++)x(Y.location+bt);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let bt=0;bt<Y.locationSize;bt++)E(Y.location+bt,St/Y.locationSize,Tt,ot,St*$t,St/Y.locationSize*bt*$t,ue)}}else if(q!==void 0){let ot=q[ct];if(ot!==void 0)switch(ot.length){case 2:i.vertexAttrib2fv(Y.location,ot);break;case 3:i.vertexAttrib3fv(Y.location,ot);break;case 4:i.vertexAttrib4fv(Y.location,ot);break;default:i.vertexAttrib1fv(Y.location,ot)}}}}y()}function I(){B();for(let G in n){let W=n[G];for(let et in W){let z=W[et];for(let nt in z){let ut=z[nt];for(let q in ut)h(ut[q].object),delete ut[q];delete z[nt]}}delete n[G]}}function C(G){if(n[G.id]===void 0)return;let W=n[G.id];for(let et in W){let z=W[et];for(let nt in z){let ut=z[nt];for(let q in ut)h(ut[q].object),delete ut[q];delete z[nt]}}delete n[G.id]}function g(G){for(let W in n){let et=n[W];for(let z in et){let nt=et[z];if(nt[G.id]===void 0)continue;let ut=nt[G.id];for(let q in ut)h(ut[q].object),delete ut[q];delete nt[G.id]}}}function M(G){for(let W in n){let et=n[W],z=G.isInstancedMesh===!0?G.id:0,nt=et[z];if(nt!==void 0){for(let ut in nt){let q=nt[ut];for(let ct in q)h(q[ct].object),delete q[ct];delete nt[ut]}delete et[z],Object.keys(et).length===0&&delete n[W]}}}function B(){D(),o=!0,r!==s&&(r=s,l(r.object))}function D(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:B,resetDefaultState:D,dispose:I,releaseStatesOfGeometry:C,releaseStatesOfObject:M,releaseStatesOfProgram:g,initAttributes:S,enableAttribute:x,disableUnusedAttributes:y}}function Qx(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function o(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function a(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let d=0;for(let u=0;u<h;u++)d+=l[u];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function t_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==ws&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let M=g===ui&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==ts&&g!==Bs&&!M&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Oe("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&m===!1;e.reversedDepthBuffer===!0&&m===!1&&Oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&m===!0&&Oe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=i.getParameter(i.MAX_SAMPLES),C=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:m,maxTextures:u,maxVertexTextures:_,maxTextureSize:S,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:y,maxVaryings:E,maxFragmentUniforms:v,maxSamples:I,samples:C}}function e_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new rs,a=new nn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(m,d){let u=m.length!==0||d||n!==0||s;return s=d,n=m.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,d){e=h(m,d,0)},this.setState=function(m,d,u){let _=m.clippingPlanes,S=m.clipIntersection,x=m.clipShadows,p=i.get(m);if(!s||_===null||_.length===0||r&&!x)r?h(null):l();else{let y=r?0:n,E=y*4,v=p.clippingState||null;c.value=v,v=h(_,d,E,u);for(let I=0;I!==E;++I)v[I]=e[I];p.clippingState=v,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(m,d,u,_){let S=m!==null?m.length:0,x=null;if(S!==0){if(x=c.value,_!==!0||x===null){let p=u+S*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(x===null||x.length<p)&&(x=new Float32Array(p));for(let E=0,v=u;E!==S;++E,v+=4)o.copy(m[E]).applyMatrix4(y,a),o.normal.toArray(x,v),x[v+3]=o.constant}c.value=x,c.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,x}}var vo=class extends ri{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new el(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ie(5,5,5),r=new ai({name:"CubemapFromEquirect",uniforms:_o(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Wi,blending:Gi});r.uniforms.tEquirect.value=e;let o=new Ne(s,r),a=e.minFilter;return e.minFilter===tr&&(e.minFilter=os),new fa(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},dp=256,n_=3,i_=20,Up=256,Fp=16,s_=3,r_=new R,o_=new Nt,va=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new fa(1,10,null),this._boxMesh=new Ne(new Ie(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=r_}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let m=c.autoClear,d=c.autoClearColor,u=c.autoClearDepth,_=c.autoClearStencil,S=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,S===null&&(t.background=c.getClearColor(o_));let x=new fa(n,s,h);return x.position.copy(a),x.update(c,t),c.autoClear=m,c.autoClearColor=d,c.autoClearDepth=u,c.autoClearStencil=_,t.background=S,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(dp,cd(t))}_fromTexture(t,e){t.mapping===xo||t.mapping===ga?this._setSize(t.image.length===0?dp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=fp(t,!1,!1),n=Math.log2(t)-n_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=fp(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===xo||t.mapping===ga?(this._cubemapMaterial===null&&(this._cubemapMaterial=mp()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=pp()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=a_(),this._integrationMaterial=l_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Fp);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-s_)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(Up*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=c_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function fp(i,t,e){return new vo(i,{minFilter:tr,generateMipmaps:t,type:ui,colorSpace:co,depthBuffer:e})}function Dl(i,t,e){return new ai({name:i,uniforms:t,vertexShader:mn.cube_vert,fragmentShader:e,side:Wi,blending:Gi,depthTest:!1,depthWrite:!1})}function a_(){return Dl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Up}u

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
	`)}function l_(){return Dl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Fp}},`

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
	`)}function c_(){return Dl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function pp(){return Dl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function mp(){return Dl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function h_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,u=!1){return d==null?null:u?o(d):r(d)}function r(d){if(d&&d.isTexture){let u=d.mapping;if(u===Qc||u===th)if(t.has(d)){let _=t.get(d).texture;return a(_,d.mapping)}else{let _=d.image;if(_&&_.height>0){let S=new vo(_.height);return S.fromEquirectangularTexture(i,d),t.set(d,S),d.addEventListener("dispose",l),a(S.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let u=d.mapping,_=u===Qc||u===th,S=u===xo||u===ga;if(_||S){let x=e.get(d),p=x!==void 0?x.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new va(i)),x=_?n.fromEquirectangular(d,x):n.fromCubemap(d,x),x.texture.pmremVersion=d.pmremVersion,e.set(d,x),x.texture;if(x!==void 0)return x.texture;{let y=d.image;return _&&y&&y.height>0||S&&y&&c(y)?(n===null&&(n=new va(i)),x=_?n.fromEquirectangular(d):n.fromCubemap(d),x.texture.pmremVersion=d.pmremVersion,e.set(d,x),d.addEventListener("dispose",h),x.texture):null}}}return d}function a(d,u){return u===Qc?d.mapping=xo:u===th&&(d.mapping=ga),d}function c(d){let u=0,_=6;for(let S=0;S<_;S++)d[S]!==void 0&&u++;return u===_}function l(d){let u=d.target;u.removeEventListener("dispose",l);let _=t.get(u);_!==void 0&&(t.delete(u),_.dispose())}function h(d){let u=d.target;u.removeEventListener("dispose",h);let _=e.get(u);_!==void 0&&(e.delete(u),_.dispose())}function m(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:m}}function u_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ga("WebGLRenderer: "+n+" extension not supported."),s}}}function d_(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(_=>delete s[_]);function a(_){c(_.target)}function c(_){_.index!==null&&t.remove(_.index);for(let x in _.attributes)t.remove(_.attributes[x]);_.removeEventListener("dispose",a),delete s[_.id],o.unregister(_);let S=r.get(_);S&&(t.remove(S),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function l(_,S){return s[S.id]!==void 0||(S.addEventListener("dispose",a),s[S.id]=new WeakRef(S),o.register(S,S.id,S),e.memory.geometries++),S}function h(_){let S=_.attributes;for(let x in S)t.update(S[x],i.ARRAY_BUFFER)}function m(_){let S=_.index,x=_.attributes.position,p=0;if(x===void 0)return;let y=S!==null?S.array.length:x.array.length/3-1,E=x.count>=65535?ja:$a,v=new E(Math.ceil(y/3)*6,1),I=v.array;if(S!==null){let g=S.array;p=S.version;for(let M=0,B=0;M<y;M+=3){let D=g[M+0],G=g[M+1],W=g[M+2];I[B++]=D,I[B++]=G,I[B++]=G,I[B++]=W,I[B++]=W,I[B++]=D}}else{p=x.version;for(let g=0,M=0;g<y;g+=3){let B=g+0,D=g+1,G=g+2;I[M++]=B,I[M++]=D,I[M++]=D,I[M++]=G,I[M++]=G,I[M++]=B}}v.version=p;let C=r.get(_);C&&t.remove(C),r.set(_,v)}function d(_){let S=r.get(_);if(S){let x=_.index;x!==null&&S.version<x.version&&m(_)}else m(_);return r.get(_)}function u(){for(let _ in s){let S=s[_].deref();S!==void 0&&c(S)}}return{get:l,update:h,getWireframeAttribute:d,dispose:u}}function f_(i,t,e){let n;function s(m){n=m}let r,o;function a(m){r=m.type,o=m.bytesPerElement}function c(m,d){i.drawElements(n,d,r,m*o),e.update(d,n,1)}function l(m,d,u){u!==0&&(i.drawElementsInstanced(n,d,r,m*o,u),e.update(d,n,u))}function h(m,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,m,0,u);let S=0;for(let x=0;x<u;x++)S+=d[x];e.update(S,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function p_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Ke("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function m_(i,t,e){let n=new WeakMap,s=new gi;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,m=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==m){let B=function(){g.dispose(),n.delete(a),a.removeEventListener("dispose",B)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,S=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],E=0;u===!0&&(E=1),_===!0&&(E=2),S===!0&&(E=3);let v=a.attributes.position.count*E,I=1;v>t.maxTextureSize&&(I=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let C=new Float32Array(v*I*4*m),g=new Za(C,v,I,m);g.type=Bs,g.needsUpdate=!0;let M=E*4;for(let D=0;D<m;D++){let G=x[D],W=p[D],et=y[D],z=v*I*4*D;for(let nt=0;nt<G.count;nt++){let ut=nt*M;u===!0&&(s.fromBufferAttribute(G,nt),C[z+ut+0]=s.x,C[z+ut+1]=s.y,C[z+ut+2]=s.z,C[z+ut+3]=0),_===!0&&(s.fromBufferAttribute(W,nt),C[z+ut+4]=s.x,C[z+ut+5]=s.y,C[z+ut+6]=s.z,C[z+ut+7]=0),S===!0&&(s.fromBufferAttribute(et,nt),C[z+ut+8]=s.x,C[z+ut+9]=s.y,C[z+ut+10]=s.z,C[z+ut+11]=et.itemSize===4?s.w:1)}}d={count:m,texture:g,size:new ee(v,I)},n.set(a,d),a.addEventListener("dispose",B)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let u=0;for(let S=0;S<l.length;S++)u+=l[S];let _=a.morphTargetsRelative?1:1-u;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function g_(i,t,e,n,s){let r=new WeakMap;function o(l){let h=s.render.frame,m=l.geometry,d=t.get(l,m);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let u=l.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return d}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var x_={[ml]:"LINEAR_TONE_MAPPING",[gl]:"REINHARD_TONE_MAPPING",[xl]:"CINEON_TONE_MAPPING",[go]:"ACES_FILMIC_TONE_MAPPING",[vl]:"AGX_TONE_MAPPING",[yl]:"NEUTRAL_TONE_MAPPING",[_l]:"CUSTOM_TONE_MAPPING"};function __(i,t,e,n,s,r){let o=new ri(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new Vn;h.setAttribute("position",new je([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new je([0,2,0,0,2,0],2));let m=new ha({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ne(h,m),u=new fo(-1,1,1,-1,0,1),_=null,S=null,x=!1,p,y=null,E=[],v=!1;this.setSize=function(I,C){o.setSize(I,C),a!==null&&a.setSize(I,C),c!==null&&c.setSize(I,C);for(let g=0;g<E.length;g++){let M=E[g];M.setSize&&M.setSize(I,C)}},this.setEffects=function(I){E=I,v=E.length>0&&E[0].isRenderPass===!0;let C=o.width,g=o.height;E.length>0&&a===null&&(a=new ri(C,g,{type:ui,depthBuffer:!1,stencilBuffer:!1}),c=new ri(C,g,{type:ui,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&E.some(B=>B.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&l===null&&(l=new Qs(C,g),r===!0&&(l.format=nr,l.type=Cr)),o.dispose(),o.depthTexture=M?l:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let B=0;B<E.length;B++){let D=E[B];D.setSize&&D.setSize(C,g),M&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(l)}},this.begin=function(I,C){if(x||I.toneMapping===cr&&E.length===0)return!1;if(y=C,C!==null){let g=C.width,M=C.height;(o.width!==g||o.height!==M)&&this.setSize(g,M)}return v===!1&&I.setRenderTarget(o),p=I.toneMapping,I.toneMapping=cr,!0},this.hasRenderPass=function(){return v},this.end=function(I,C){I.toneMapping=p,x=!0;let g=o,M=a;for(let B=0;B<E.length;B++){let D=E[B];D.enabled!==!1&&(D.render(I,M,g,C),D.needsSwap!==!1&&(g=M,M=M===a?c:a))}if(_!==I.outputColorSpace||S!==I.toneMapping){_=I.outputColorSpace,S=I.toneMapping,m.defines={},vn.getTransfer(_)===Gn&&(m.defines.SRGB_TRANSFER="");let B=x_[S];B&&(m.defines[B]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=g.texture,I.setRenderTarget(y),I.render(d,u),y=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),m.dispose()}}var Op=new as,Bp=new Qs(1,1),zp=new nl(1),kp=new Za,Gp=new Dc,Vp=new el,gp=[],xp=[],_p=new Float32Array(16),vp=new Float32Array(9),yp=new Float32Array(4);function ya(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=gp[s];if(r===void 0&&(r=new Float32Array(s),gp[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Li(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ni(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Hh(i,t){let e=xp[t];e===void 0&&(e=new Int32Array(t),xp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function v_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function y_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Li(e,t))return;i.uniform2fv(this.addr,t),Ni(e,t)}}function M_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Li(e,t))return;i.uniform3fv(this.addr,t),Ni(e,t)}}function S_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Li(e,t))return;i.uniform4fv(this.addr,t),Ni(e,t)}}function b_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Li(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ni(e,t)}else{if(Li(e,n))return;yp.set(n),i.uniformMatrix2fv(this.addr,!1,yp),Ni(e,n)}}function w_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Li(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ni(e,t)}else{if(Li(e,n))return;vp.set(n),i.uniformMatrix3fv(this.addr,!1,vp),Ni(e,n)}}function T_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Li(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ni(e,t)}else{if(Li(e,n))return;_p.set(n),i.uniformMatrix4fv(this.addr,!1,_p),Ni(e,n)}}function E_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function A_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Li(e,t))return;i.uniform2iv(this.addr,t),Ni(e,t)}}function C_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Li(e,t))return;i.uniform3iv(this.addr,t),Ni(e,t)}}function R_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Li(e,t))return;i.uniform4iv(this.addr,t),Ni(e,t)}}function P_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function I_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Li(e,t))return;i.uniform2uiv(this.addr,t),Ni(e,t)}}function D_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Li(e,t))return;i.uniform3uiv(this.addr,t),Ni(e,t)}}function L_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Li(e,t))return;i.uniform4uiv(this.addr,t),Ni(e,t)}}function Wh(i){return i.version===0&&(i.compareFunction=rd,i.needsUpdate=!0),i}function N_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Wh(Bp):r=Op,e.setTexture2D(t||r,s)}function U_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Gp,s)}function F_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Wh(zp):r=Vp,e.setTextureCube(t||r,s)}function O_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||kp,s)}function B_(i){switch(i){case 5126:return v_;case 35664:return y_;case 35665:return M_;case 35666:return S_;case 35674:return b_;case 35675:return w_;case 35676:return T_;case 5124:case 35670:return E_;case 35667:case 35671:return A_;case 35668:case 35672:return C_;case 35669:case 35673:return R_;case 5125:return P_;case 36294:return I_;case 36295:return D_;case 36296:return L_;case 35678:case 36198:case 36298:case 36306:case 35682:return N_;case 35679:case 36299:case 36307:return U_;case 35680:case 36300:case 36308:case 36293:return F_;case 36289:case 36303:case 36311:case 36292:return O_}}function z_(i,t){i.uniform1fv(this.addr,t)}function k_(i,t){let e=ya(t,this.size,2);i.uniform2fv(this.addr,e)}function G_(i,t){let e=ya(t,this.size,3);i.uniform3fv(this.addr,e)}function V_(i,t){let e=ya(t,this.size,4);i.uniform4fv(this.addr,e)}function H_(i,t){let e=ya(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function W_(i,t){let e=ya(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function X_(i,t){let e=ya(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function q_(i,t){i.uniform1iv(this.addr,t)}function Y_(i,t){i.uniform2iv(this.addr,t)}function Z_(i,t){i.uniform3iv(this.addr,t)}function K_(i,t){i.uniform4iv(this.addr,t)}function J_(i,t){i.uniform1uiv(this.addr,t)}function $_(i,t){i.uniform2uiv(this.addr,t)}function j_(i,t){i.uniform3uiv(this.addr,t)}function Q_(i,t){i.uniform4uiv(this.addr,t)}function tv(i,t,e){let n=this.cache,s=t.length,r=Hh(e,s);Li(n,r)||(i.uniform1iv(this.addr,r),Ni(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Wh(Bp):o=Op;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function ev(i,t,e){let n=this.cache,s=t.length,r=Hh(e,s);Li(n,r)||(i.uniform1iv(this.addr,r),Ni(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Gp,r[o])}function nv(i,t,e){let n=this.cache,s=t.length,r=Hh(e,s);Li(n,r)||(i.uniform1iv(this.addr,r),Ni(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Wh(zp):o=Vp;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function iv(i,t,e){let n=this.cache,s=t.length,r=Hh(e,s);Li(n,r)||(i.uniform1iv(this.addr,r),Ni(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||kp,r[o])}function sv(i){switch(i){case 5126:return z_;case 35664:return k_;case 35665:return G_;case 35666:return V_;case 35674:return H_;case 35675:return W_;case 35676:return X_;case 5124:case 35670:return q_;case 35667:case 35671:return Y_;case 35668:case 35672:return Z_;case 35669:case 35673:return K_;case 5125:return J_;case 36294:return $_;case 36295:return j_;case 36296:return Q_;case 35678:case 36198:case 36298:case 36306:case 35682:return tv;case 35679:case 36299:case 36307:return ev;case 35680:case 36300:case 36308:case 36293:return nv;case 36289:case 36303:case 36311:case 36292:return iv}}var wd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=B_(e.type)}},Td=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=sv(e.type)}},Ed=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Sd=/(\w+)(\])?(\[|\.)?/g;function Mp(i,t){i.seq.push(t),i.map[t.id]=t}function rv(i,t,e){let n=i.name,s=n.length;for(Sd.lastIndex=0;;){let r=Sd.exec(n),o=Sd.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Mp(e,l===void 0?new wd(a,i,t):new Td(a,i,t));break}else{let m=e.map[a];m===void 0&&(m=new Ed(a),Mp(e,m)),e=m}}}var _a=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);rv(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Sp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var ov=37297,av=0;function lv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var bp=new nn;function cv(i){vn._getMatrix(bp,vn.workingColorSpace,i);let t=`mat3( ${bp.elements.map(e=>e.toFixed(4))} )`;switch(vn.getTransfer(i)){case Xa:return[t,"LinearTransferOETF"];case Gn:return[t,"sRGBTransferOETF"];default:return Oe("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function wp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+lv(i.getShaderSource(t),a)}else return r}function hv(i,t){let e=cv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var uv={[ml]:"Linear",[gl]:"Reinhard",[xl]:"Cineon",[go]:"ACESFilmic",[vl]:"AgX",[yl]:"Neutral",[_l]:"Custom"};function dv(i,t){let e=uv[t];return e===void 0?(Oe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Gh=new R;function fv(){vn.getLuminanceCoefficients(Gh);let i=Gh.x.toFixed(4),t=Gh.y.toFixed(4),e=Gh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function pv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Il).join(`
`)}function mv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function gv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Il(i){return i!==""}function Tp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ep(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var xv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ad(i){return i.replace(xv,_v)}function _v(i,t){let e=mn[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ad(e)}var vv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ap(i){return i.replace(vv,yv)}function yv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Cp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Mv={[po]:"SHADOWMAP_TYPE_PCF",[pa]:"SHADOWMAP_TYPE_VSM"};function Sv(i){return Mv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var bv={[ga]:"ENVMAP_MODE_REFRACTION"};function wv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":bv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Tv={[Ku]:"ENVMAP_BLENDING_MULTIPLY",[Yf]:"ENVMAP_BLENDING_MIX",[Zf]:"ENVMAP_BLENDING_ADD"};function Ev(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Tv[i.combine]||"ENVMAP_BLENDING_NONE"}function Av(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Sv(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=wv(e),m=Ev(e),d=pv(e),u=mv(r),_=s.createProgram(),S,x,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(S=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Il).join(`
`),S.length>0&&(S+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Il).join(`
`),x.length>0&&(x+=`
`)):(S=[Cp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Il).join(`
`),x=[Cp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+m:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==cr?"#define TONE_MAPPING":"",e.toneMapping!==cr?mn.tonemapping_pars_fragment:"",e.toneMapping!==cr?dv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",mn.colorspace_pars_fragment,hv("linearToOutputTexel",e.outputColorSpace),fv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Il).join(`
`)),o=Ad(o),o=Tp(o,e),o=Ep(o,e),a=Ad(a),a=Tp(a,e),a=Ep(a,e),o=Ap(o),a=Ap(a),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,S=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,x=["#define varying in",e.glslVersion===ad?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ad?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let y=p+S+o,E=p+x+a,v=Sp(s,s.VERTEX_SHADER,y),I=Sp(s,s.FRAGMENT_SHADER,E);s.attachShader(_,v),s.attachShader(_,I),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function C(D){if(i.debug.checkShaderErrors){let G=s.getProgramInfoLog(_)||"",W=s.getShaderInfoLog(v)||"",et=s.getShaderInfoLog(I)||"",z=G.trim(),nt=W.trim(),ut=et.trim(),q=!0,ct=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,v,I);else{let Y=wp(s,v,"vertex"),L=wp(s,I,"fragment");Ke("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+z+`
`+Y+`
`+L)}else z!==""?Oe("WebGLProgram: Program Info Log:",z):(nt===""||ut==="")&&(ct=!1);ct&&(D.diagnostics={runnable:q,programLog:z,vertexShader:{log:nt,prefix:S},fragmentShader:{log:ut,prefix:x}})}s.deleteShader(v),s.deleteShader(I),g=new _a(s,_),M=gv(s,_)}let g;this.getUniforms=function(){return g===void 0&&C(this),g};let M;this.getAttributes=function(){return M===void 0&&C(this),M};let B=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=s.getProgramParameter(_,ov)),B},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=av++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=v,this.fragmentShader=I,this}var Cv=0,Cd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Rd(t),e.set(t,n)),n}},Rd=class{constructor(t){this.id=Cv++,this.code=t,this.usedTimes=0}};function Rv(i){return i===jr||i===El||i===Al}function Pv(i,t,e,n,s,r){let o=new Ka,a=new Cd,c=new Set,l=[],h=new Map,m=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(g){return c.add(g),g===0?"uv":`uv${g}`}function _(g,M,B,D,G,W){let et=D.fog,z=G.geometry,nt=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?D.environment:null,ut=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,q=t.get(g.envMap||nt,ut),ct=d[g.type],Y=n.precision;g.precision!==null&&(Y=n.getMaxPrecision(g.precision),Y!==g.precision&&Oe("WebGLProgram.getParameters:",g.precision,"not supported, using",Y,"instead."));let L=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ot=L!==void 0?L.length:0,St=0;z.morphAttributes.position!==void 0&&(St=1),z.morphAttributes.normal!==void 0&&(St=2),z.morphAttributes.color!==void 0&&(St=3);let jt,Q,Tt,$t;if(ct){let Gt=ur[ct];jt=Gt.vertexShader,Q=Gt.fragmentShader}else{jt=g.vertexShader,Q=g.fragmentShader;let Gt=a.getVertexShaderStage(g),cn=a.getFragmentShaderStage(g);a.update(g,Gt,cn),Tt=Gt.id,$t=cn.id}let ue=i.getRenderTarget(),bt=i.state.buffers.depth.getReversed(),ve=G.isInstancedMesh===!0,Fe=G.isBatchedMesh===!0,ce=!!g.map,Ve=!!g.matcap,tn=!!q,sn=tn&&q.isPMREMTexture===!0,pe=!!g.aoMap,In=!!g.lightMap,Un=!!g.bumpMap&&g.wireframe===!1,hn=!!g.normalMap,ti=!!g.displacementMap,Xn=!!g.emissiveMap,ni=!!g.metalnessMap,ii=!!g.roughnessMap,Ut=g.anisotropy>0,X=g.clearcoat>0,ei=g.diffuseRoughness>0,an=g.dispersion>0,xn=g.retroreflectivity>0,Et=g.iridescence>0,zn=g.sheen>0,Me=g.transmission>0,re=Ut&&!!g.anisotropyMap,T=X&&!!g.clearcoatMap,b=X&&!!g.clearcoatNormalMap,F=X&&!!g.clearcoatRoughnessMap,Z=ei&&!!g.diffuseRoughnessMap,pt=Et&&!!g.iridescenceMap,at=Et&&!!g.iridescenceThicknessMap,dt=zn&&!!g.sheenColorMap,tt=zn&&!!g.sheenRoughnessMap,ht=!!g.specularMap,Rt=!!g.specularColorMap,O=!!g.specularIntensityMap,mt=Me&&!!g.transmissionMap,lt=Me&&!!g.thicknessMap,Kt=!!g.gradientMap,It=!!g.alphaMap,Ft=g.alphaTest>0,ne=!!g.alphaHash,De=!!g.extensions,vt=cr;g.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(vt=i.toneMapping);let Ee=sn?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,rn={shaderID:ct,shaderType:g.type,shaderName:g.name,vertexShader:jt,fragmentShader:Q,defines:g.defines,customVertexShaderID:Tt,customFragmentShaderID:$t,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:Y,batching:Fe,batchingColor:Fe&&G._colorsTexture!==null,instancing:ve,instancingColor:ve&&G.instanceColor!==null,instancingMorph:ve&&G.morphTexture!==null,outputColorSpace:ue===null?i.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:vn.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:ce,matcap:Ve,envMap:tn,envMapMode:tn&&q.mapping,envMapPMREM:sn,envMapMaxLod:sn?Ee.length-1:null,envMapSize:sn?Ee[0].width:null,aoMap:pe,lightMap:In,bumpMap:Un,normalMap:hn,displacementMap:ti,emissiveMap:Xn,normalMapObjectSpace:hn&&g.normalMapType===$f,normalMapTangentSpace:hn&&g.normalMapType===Cl,packedNormalMap:hn&&g.normalMapType===Cl&&Rv(g.normalMap.format),metalnessMap:ni,roughnessMap:ii,anisotropy:Ut,anisotropyMap:re,clearcoat:X,clearcoatMap:T,clearcoatNormalMap:b,clearcoatRoughnessMap:F,diffuseRoughness:ei,diffuseRoughnessMap:Z,dispersion:an,retroreflection:xn,iridescence:Et,iridescenceMap:pt,iridescenceThicknessMap:at,sheen:zn,sheenColorMap:dt,sheenRoughnessMap:tt,specularMap:ht,specularColorMap:Rt,specularIntensityMap:O,transmission:Me,transmissionMap:mt,thicknessMap:lt,gradientMap:Kt,opaque:g.transparent===!1&&g.blending===ma&&g.alphaToCoverage===!1,alphaMap:It,alphaTest:Ft,alphaHash:ne,combine:g.combine,mapUv:ce&&u(g.map.channel),aoMapUv:pe&&u(g.aoMap.channel),lightMapUv:In&&u(g.lightMap.channel),bumpMapUv:Un&&u(g.bumpMap.channel),normalMapUv:hn&&u(g.normalMap.channel),displacementMapUv:ti&&u(g.displacementMap.channel),emissiveMapUv:Xn&&u(g.emissiveMap.channel),metalnessMapUv:ni&&u(g.metalnessMap.channel),roughnessMapUv:ii&&u(g.roughnessMap.channel),anisotropyMapUv:re&&u(g.anisotropyMap.channel),clearcoatMapUv:T&&u(g.clearcoatMap.channel),clearcoatNormalMapUv:b&&u(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&u(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Z&&u(g.diffuseRoughnessMap.channel),iridescenceMapUv:pt&&u(g.iridescenceMap.channel),iridescenceThicknessMapUv:at&&u(g.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&u(g.sheenColorMap.channel),sheenRoughnessMapUv:tt&&u(g.sheenRoughnessMap.channel),specularMapUv:ht&&u(g.specularMap.channel),specularColorMapUv:Rt&&u(g.specularColorMap.channel),specularIntensityMapUv:O&&u(g.specularIntensityMap.channel),transmissionMapUv:mt&&u(g.transmissionMap.channel),thicknessMapUv:lt&&u(g.thicknessMap.channel),alphaMapUv:It&&u(g.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(hn||Ut),vertexNormals:!!z.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!z.attributes.uv&&(ce||It),fog:!!et,useFog:g.fog===!0,fogExp2:!!et&&et.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||z.attributes.normal===void 0&&hn===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:bt,skinning:G.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:St,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:W.filter(Gt=>Gt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&B.length>0,shadowMapType:i.shadowMap.type,toneMapping:vt,decodeVideoTexture:ce&&g.map.isVideoTexture===!0&&vn.getTransfer(g.map.colorSpace)===Gn,decodeVideoTextureEmissive:Xn&&g.emissiveMap.isVideoTexture===!0&&vn.getTransfer(g.emissiveMap.colorSpace)===Gn,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===ki,flipSided:g.side===Wi,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:De&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(De&&g.extensions.multiDraw===!0||Fe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return rn.vertexUv1s=c.has(1),rn.vertexUv2s=c.has(2),rn.vertexUv3s=c.has(3),c.clear(),rn}function S(g){let M=[];if(g.shaderID?M.push(g.shaderID):(M.push(g.customVertexShaderID),M.push(g.customFragmentShaderID)),g.defines!==void 0)for(let B in g.defines)M.push(B),M.push(g.defines[B]);return g.isRawShaderMaterial===!1&&(x(M,g),p(M,g),M.push(i.outputColorSpace)),M.push(g.customProgramCacheKey),M.join()}function x(g,M){g.push(M.precision),g.push(M.outputColorSpace),g.push(M.envMapMode),g.push(M.envMapPMREM),g.push(M.envMapMaxLod),g.push(M.envMapSize),g.push(M.mapUv),g.push(M.alphaMapUv),g.push(M.lightMapUv),g.push(M.aoMapUv),g.push(M.bumpMapUv),g.push(M.normalMapUv),g.push(M.displacementMapUv),g.push(M.emissiveMapUv),g.push(M.metalnessMapUv),g.push(M.roughnessMapUv),g.push(M.anisotropyMapUv),g.push(M.clearcoatMapUv),g.push(M.clearcoatNormalMapUv),g.push(M.clearcoatRoughnessMapUv),g.push(M.diffuseRoughnessMapUv),g.push(M.iridescenceMapUv),g.push(M.iridescenceThicknessMapUv),g.push(M.sheenColorMapUv),g.push(M.sheenRoughnessMapUv),g.push(M.specularMapUv),g.push(M.specularColorMapUv),g.push(M.specularIntensityMapUv),g.push(M.transmissionMapUv),g.push(M.thicknessMapUv),g.push(M.combine),g.push(M.fogExp2),g.push(M.sizeAttenuation),g.push(M.morphTargetsCount),g.push(M.numSunLights),g.push(M.numDirLights),g.push(M.numPointLights),g.push(M.numSpotLights),g.push(M.numSpotLightMaps),g.push(M.numHemiLights),g.push(M.numRectAreaLights),g.push(M.numSunLightShadows),g.push(M.numDirLightShadows),g.push(M.numPointLightShadows),g.push(M.numSpotLightShadows),g.push(M.numSpotLightShadowsWithMaps),g.push(M.numLightProbes),g.push(M.numLightProbeGrids),g.push(M.shadowMapType),g.push(M.toneMapping),g.push(M.numClippingPlanes),g.push(M.numClipIntersection),g.push(M.depthPacking)}function p(g,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function y(g){let M=d[g.type],B;if(M){let D=ur[M];B=ls.clone(D.uniforms)}else B=g.uniforms;return B}function E(g,M){let B=h.get(M);return B!==void 0?++B.usedTimes:(B=new Av(i,M,g,s),l.push(B),h.set(M,B)),B}function v(g){if(--g.usedTimes===0){let M=l.indexOf(g);l[M]=l[l.length-1],l.pop(),h.delete(g.cacheKey),g.destroy()}}function I(g){a.remove(g)}function C(){a.dispose()}return{getParameters:_,getProgramCacheKey:S,getUniforms:y,acquireProgram:E,releaseProgram:v,releaseShaderCache:I,programs:l,dispose:C}}function Iv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Dv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Rp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Pp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function a(d,u,_,S,x,p){let y=i[t];return y===void 0?(y={id:d.id,object:d,geometry:u,material:_,materialVariant:o(d),groupOrder:S,renderOrder:d.renderOrder,z:x,group:p},i[t]=y):(y.id=d.id,y.object=d,y.geometry=u,y.material=_,y.materialVariant=o(d),y.groupOrder=S,y.renderOrder=d.renderOrder,y.z=x,y.group=p),t++,y}function c(d,u,_,S,x,p,y){y.reversedDepth===!0&&(x=-x);let E=a(d,u,_,S,x,p);_.transmission>0?n.push(E):_.transparent===!0?s.push(E):e.push(E)}function l(d,u,_,S,x,p){let y=a(d,u,_,S,x,p);_.transmission>0?n.unshift(y):_.transparent===!0?s.unshift(y):e.unshift(y)}function h(d,u){e.length>1&&e.sort(d||Dv),n.length>1&&n.sort(u||Rp),s.length>1&&s.sort(u||Rp)}function m(){for(let d=t,u=i.length;d<u;d++){let _=i[d];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:m,sort:h}}function Lv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Pp,i.set(n,[o])):s>=r.length?(o=new Pp,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Nv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new R,color:new Nt};break;case"SpotLight":e={position:new R,direction:new R,color:new Nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new Nt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new Nt,groundColor:new Nt};break;case"RectAreaLight":e={color:new Nt,position:new R,halfWidth:new R,halfHeight:new R};break}return i[t.id]=e,e}}}function Uv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Fv=0;function Ov(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Bv(i){let t=new Nv,e=Uv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new R);let s=new R,r=new Je,o=new Je;function a(l){let h=0,m=0,d=0;for(let W=0;W<9;W++)n.probe[W].set(0,0,0);let u=0,_=0,S=0,x=0,p=0,y=0,E=0,v=0,I=0,C=0,g=0,M=0,B=0,D=0;l.sort(Ov);for(let W=0,et=l.length;W<et;W++){let z=l[W],nt=z.color,ut=z.intensity,q=z.distance,ct=null;if(z.shadow&&z.shadow.map&&(z.shadow.map.texture.format===jr?ct=z.shadow.map.texture:ct=z.shadow.map.depthTexture||z.shadow.map.texture),z.isAmbientLight)h+=nt.r*ut,m+=nt.g*ut,d+=nt.b*ut;else if(z.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(z.sh.coefficients[Y],ut);D++}else if(z.isSunLight){let Y=t.get(z);if(Y.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let L=z.shadow,ot=e.get(z);ot.shadowIntensity=L.intensity,ot.shadowBias=L.bias,ot.shadowNormalBias=L.normalBias,ot.shadowRadius=L.radius,ot.shadowMapSize.copy(L.mapSize).multiply(L.getFrameExtents()),n.sunShadow[_]=ot,n.sunShadowMap[_]=ct;let St=L.getViewportCount();for(let jt=0;jt<St;jt++)n.sunShadowMatrix[S+jt]=L.getMatrix(jt),n.sunShadowCascade[S+jt]=L._cascadeData[jt];S+=St,_++}n.sun[u]=Y,u++}else if(z.isDirectionalLight){let Y=t.get(z);if(Y.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let L=z.shadow,ot=e.get(z);ot.shadowIntensity=L.intensity,ot.shadowBias=L.bias,ot.shadowNormalBias=L.normalBias,ot.shadowRadius=L.radius,ot.shadowMapSize=L.mapSize,n.directionalShadow[x]=ot,n.directionalShadowMap[x]=ct,n.directionalShadowMatrix[x]=z.shadow.matrix,I++}n.directional[x]=Y,x++}else if(z.isSpotLight){let Y=t.get(z);Y.position.setFromMatrixPosition(z.matrixWorld),Y.color.copy(nt).multiplyScalar(ut),Y.distance=q,Y.coneCos=Math.cos(z.angle),Y.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),Y.decay=z.decay,n.spot[y]=Y;let L=z.shadow;if(z.map&&(n.spotLightMap[M]=z.map,M++,L.updateMatrices(z),z.castShadow&&B++),n.spotLightMatrix[y]=L.matrix,z.castShadow){let ot=e.get(z);ot.shadowIntensity=L.intensity,ot.shadowBias=L.bias,ot.shadowNormalBias=L.normalBias,ot.shadowRadius=L.radius,ot.shadowMapSize=L.mapSize,n.spotShadow[y]=ot,n.spotShadowMap[y]=ct,g++}y++}else if(z.isRectAreaLight){let Y=t.get(z);Y.color.copy(nt).multiplyScalar(ut),Y.halfWidth.set(z.width*.5,0,0),Y.halfHeight.set(0,z.height*.5,0),n.rectArea[E]=Y,E++}else if(z.isPointLight){let Y=t.get(z);if(Y.color.copy(z.color).multiplyScalar(z.intensity),Y.distance=z.distance,Y.decay=z.decay,z.castShadow){let L=z.shadow,ot=e.get(z);ot.shadowIntensity=L.intensity,ot.shadowBias=L.bias,ot.shadowNormalBias=L.normalBias,ot.shadowRadius=L.radius,ot.shadowMapSize=L.mapSize,ot.shadowCameraNear=L.camera.near,ot.shadowCameraFar=L.camera.far,n.pointShadow[p]=ot,n.pointShadowMap[p]=ct,n.pointShadowMatrix[p]=z.shadow.matrix,C++}n.point[p]=Y,p++}else if(z.isHemisphereLight){let Y=t.get(z);Y.skyColor.copy(z.color).multiplyScalar(ut),Y.groundColor.copy(z.groundColor).multiplyScalar(ut),n.hemi[v]=Y,v++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=se.LTC_FLOAT_1,n.rectAreaLTC2=se.LTC_FLOAT_2):(n.rectAreaLTC1=se.LTC_HALF_1,n.rectAreaLTC2=se.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=m,n.ambient[2]=d;let G=n.hash;(G.sunLength!==u||G.directionalLength!==x||G.pointLength!==p||G.spotLength!==y||G.rectAreaLength!==E||G.hemiLength!==v||G.numSunShadows!==_||G.numDirectionalShadows!==I||G.numPointShadows!==C||G.numSpotShadows!==g||G.numSpotMaps!==M||G.numLightProbes!==D)&&(n.sun.length=u,n.directional.length=x,n.spot.length=y,n.rectArea.length=E,n.point.length=p,n.hemi.length=v,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=I,n.directionalShadowMap.length=I,n.directionalShadowMatrix.length=I,n.pointShadow.length=C,n.pointShadowMap.length=C,n.pointShadowMatrix.length=C,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+M-B,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=B,n.numLightProbes=D,G.sunLength=u,G.directionalLength=x,G.pointLength=p,G.spotLength=y,G.rectAreaLength=E,G.hemiLength=v,G.numSunShadows=_,G.numDirectionalShadows=I,G.numPointShadows=C,G.numSpotShadows=g,G.numSpotMaps=M,G.numLightProbes=D,n.version=Fv++)}function c(l,h){let m=0,d=0,u=0,_=0,S=0,x=0,p=h.matrixWorldInverse;for(let y=0,E=l.length;y<E;y++){let v=l[y];if(v.isSunLight){let I=n.sun[m];I.direction.setFromMatrixPosition(v.matrixWorld),I.direction.transformDirection(p),m++}else if(v.isDirectionalLight){let I=n.directional[d];I.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(p),d++}else if(v.isSpotLight){let I=n.spot[_];I.position.setFromMatrixPosition(v.matrixWorld),I.position.applyMatrix4(p),I.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(p),_++}else if(v.isRectAreaLight){let I=n.rectArea[S];I.position.setFromMatrixPosition(v.matrixWorld),I.position.applyMatrix4(p),o.identity(),r.copy(v.matrixWorld),r.premultiply(p),o.extractRotation(r),I.halfWidth.set(v.width*.5,0,0),I.halfHeight.set(0,v.height*.5,0),I.halfWidth.applyMatrix4(o),I.halfHeight.applyMatrix4(o),S++}else if(v.isPointLight){let I=n.point[u];I.position.setFromMatrixPosition(v.matrixWorld),I.position.applyMatrix4(p),u++}else if(v.isHemisphereLight){let I=n.hemi[x];I.direction.setFromMatrixPosition(v.matrixWorld),I.direction.transformDirection(p),x++}}}return{setup:a,setupView:c,state:n}}function Ip(i){let t=new Bv(i),e=[],n=[],s=[];function r(m){h.camera=m,e.length=0,n.length=0,s.length=0}function o(m){m.isLightProbeGrid?s.push(m):e.push(m)}function a(m){n.push(m)}function c(){t.setup(e),s.sort((m,d)=>m.priority-d.priority||m.id-d.id)}function l(m){t.setupView(e,m)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function zv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Ip(i),t.set(s,[a])):r>=o.length?(a=new Ip(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var kv=`void main() {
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
}`,Vv=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],Hv=[new R(0,-1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1),new R(0,-1,0),new R(0,-1,0)],Dp=new Je,Pl=new R,bd=new R;function Wv(i,t,e){let n=new Hr,s=new ee,r=new ee,o=new gi,a=new Bc,c=new zc,l={},h=e.maxTextureSize,m={[Jr]:Wi,[Wi]:Jr,[ki]:ki},d=new ai({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ee},radius:{value:4}},vertexShader:kv,fragmentShader:Gv}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let _=new Vn;_.setAttribute("position",new fs(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new Ne(_,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=po;let p=this.type;this.render=function(C,g,M){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||C.length===0)return;this.type===Df&&(Oe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=po);let B=i.getRenderTarget(),D=i.getActiveCubeFace(),G=i.getActiveMipmapLevel(),W=i.state;W.setBlending(Gi),W.buffers.depth.getReversed()===!0?W.buffers.color.setClear(0,0,0,0):W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let et=p!==this.type;et&&g.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(nt=>nt.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,nt=C.length;z<nt;z++){let ut=C[z],q=ut.shadow;if(q===void 0){Oe("WebGLShadowMap:",ut,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let ct=q.getFrameExtents();s.multiply(ct),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ct.x),s.x=r.x*ct.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ct.y),s.y=r.y*ct.y,q.mapSize.y=r.y));let Y=i.state.buffers.depth.getReversed();if(q.camera._reversedDepth=Y,q.map===null||et===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===pa){if(ut.isPointLight){Oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new ri(s.x,s.y,{format:jr,type:ui,minFilter:os,magFilter:os,generateMipmaps:!1}),q.map.texture.name=ut.name+".shadowMap",q.map.depthTexture=new Qs(s.x,s.y,Bs),q.map.depthTexture.name=ut.name+".shadowMapDepth",q.map.depthTexture.format=br,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Ti,q.map.depthTexture.magFilter=Ti}else ut.isPointLight?(q.map=new vo(s.x),q.map.depthTexture=new nl(s.x,er)):(q.map=new ri(s.x,s.y),q.map.depthTexture=new Qs(s.x,s.y,er)),q.map.depthTexture.name=ut.name+".shadowMap",q.map.depthTexture.format=br,this.type===po?(q.map.depthTexture.compareFunction=Y?sd:id,q.map.depthTexture.minFilter=os,q.map.depthTexture.magFilter=os):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Ti,q.map.depthTexture.magFilter=Ti);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==s.x||q.map.height!==s.y)&&q.map.setSize(s.x,s.y);let L=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();ut.isPointLight!==!0&&q.updateMatrices(ut,M);let ot=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:M.layers;for(let St=0;St<L;St++){let jt=q.getCamera(St);if(ut.isPointLight){let Q=q.camera,Tt=q.matrix,$t=ut.distance||Q.far;$t!==Q.far&&(Q.far=$t,Q.updateProjectionMatrix()),Pl.setFromMatrixPosition(ut.matrixWorld),Q.position.copy(Pl),bd.copy(Q.position),bd.add(Vv[St]),Q.up.copy(Hv[St]),Q.lookAt(bd),Q.updateMatrixWorld(),Tt.makeTranslation(-Pl.x,-Pl.y,-Pl.z),Dp.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),q._frustum.setFromProjectionMatrix(Dp,Q.coordinateSystem,Q.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)i.setRenderTarget(q.map,St),i.clear();else{St===0&&(i.setRenderTarget(q.map),i.clear());let Q=q.getViewport(St);o.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),W.viewport(o)}n=q.getFrustum(St),v(g,M,jt,ut,ot,this.type)}q.isPointLightShadow!==!0&&this.type===pa&&y(q,M),q.needsUpdate=!1}p=this.type,x.needsUpdate=!1,i.setRenderTarget(B,D,G)};function y(C,g){let M=t.update(S);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,u.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),C.mapPass===null?C.mapPass=new ri(s.x,s.y,{format:jr,type:ui}):(C.mapPass.width!==C.map.width||C.mapPass.height!==C.map.height)&&C.mapPass.setSize(C.map.width,C.map.height),d.uniforms.shadow_pass.value=C.map.depthTexture,d.uniforms.resolution.value.set(C.map.width,C.map.height),d.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(g,null,M,d,S,null),u.uniforms.shadow_pass.value=C.mapPass.texture,u.uniforms.resolution.value.set(C.map.width,C.map.height),u.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(g,null,M,u,S,null)}function E(C,g,M,B){let D=null,G=M.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(G!==void 0)D=G;else if(D=M.isPointLight===!0?c:a,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let W=D.uuid,et=g.uuid,z=l[W];z===void 0&&(z={},l[W]=z);let nt=z[et];nt===void 0&&(nt=D.clone(),z[et]=nt,g.addEventListener("dispose",I)),D=nt}if(D.visible=g.visible,D.wireframe=g.wireframe,B===pa?D.side=g.shadowSide!==null?g.shadowSide:g.side:D.side=g.shadowSide!==null?g.shadowSide:m[g.side],D.alphaMap=g.alphaMap,D.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,D.map=g.map,D.clipShadows=g.clipShadows,D.clippingPlanes=g.clippingPlanes,D.clipIntersection=g.clipIntersection,D.displacementMap=g.displacementMap,D.displacementScale=g.displacementScale,D.displacementBias=g.displacementBias,D.wireframeLinewidth=g.wireframeLinewidth,D.linewidth=g.linewidth,M.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let W=i.properties.get(D);W.light=M}return D}function v(C,g,M,B,D,G){if(C.visible===!1)return;if(C.layers.test(D)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&G===pa)&&(!C.frustumCulled||C.intersectsFrustum(n))){C.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,C.matrixWorld);let z=t.update(C),nt=C.material;if(Array.isArray(nt)){let ut=z.groups;for(let q=0,ct=ut.length;q<ct;q++){let Y=ut[q],L=nt[Y.materialIndex];if(L&&L.visible){let ot=E(C,L,B,G);C.onBeforeShadow(i,C,g,M,z,ot,Y),i.renderBufferDirect(M,null,z,ot,C,Y),C.onAfterShadow(i,C,g,M,z,ot,Y)}}}else if(nt.visible){let ut=E(C,nt,B,G);C.onBeforeShadow(i,C,g,M,z,ut,null),i.renderBufferDirect(M,null,z,ut,C,null),C.onAfterShadow(i,C,g,M,z,ut,null)}}let et=C.children;for(let z=0,nt=et.length;z<nt;z++)v(et[z],g,M,B,D,G)}function I(C){C.target.removeEventListener("dispose",I);for(let M in l){let B=l[M],D=C.target.uuid;D in B&&(B[D].dispose(),delete B[D])}}}function Xv(i,t){function e(){let O=!1,mt=new gi,lt=null,Kt=new gi(0,0,0,0);return{setMask:function(It){lt!==It&&!O&&(i.colorMask(It,It,It,It),lt=It)},setLocked:function(It){O=It},setClear:function(It,Ft,ne,De,vt){vt===!0&&(It*=De,Ft*=De,ne*=De),mt.set(It,Ft,ne,De),Kt.equals(mt)===!1&&(i.clearColor(It,Ft,ne,De),Kt.copy(mt))},reset:function(){O=!1,lt=null,Kt.set(-1,0,0,0)}}}function n(){let O=!1,mt=!1,lt=null,Kt=null,It=null;return{setReversed:function(Ft){if(mt!==Ft){let ne=t.get("EXT_clip_control");Ft?ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.ZERO_TO_ONE_EXT):ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.NEGATIVE_ONE_TO_ONE_EXT),mt=Ft;let De=It;It=null,this.setClear(De)}},getReversed:function(){return mt},setTest:function(Ft){Ft?bt(i.DEPTH_TEST):ve(i.DEPTH_TEST)},setMask:function(Ft){lt!==Ft&&!O&&(i.depthMask(Ft),lt=Ft)},setFunc:function(Ft){if(mt&&(Ft=ap[Ft]),Kt!==Ft){switch(Ft){case Mc:i.depthFunc(i.NEVER);break;case Sc:i.depthFunc(i.ALWAYS);break;case bc:i.depthFunc(i.LESS);break;case Jo:i.depthFunc(i.LEQUAL);break;case wc:i.depthFunc(i.EQUAL);break;case Tc:i.depthFunc(i.GEQUAL);break;case Ec:i.depthFunc(i.GREATER);break;case Ac:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Kt=Ft}},setLocked:function(Ft){O=Ft},setClear:function(Ft){It!==Ft&&(It=Ft,mt&&(Ft=1-Ft),i.clearDepth(Ft))},reset:function(){O=!1,lt=null,Kt=null,It=null,mt=!1}}}function s(){let O=!1,mt=null,lt=null,Kt=null,It=null,Ft=null,ne=null,De=null,vt=null;return{setTest:function(Ee){O||(Ee?bt(i.STENCIL_TEST):ve(i.STENCIL_TEST))},setMask:function(Ee){mt!==Ee&&!O&&(i.stencilMask(Ee),mt=Ee)},setFunc:function(Ee,rn,Gt){(lt!==Ee||Kt!==rn||It!==Gt)&&(i.stencilFunc(Ee,rn,Gt),lt=Ee,Kt=rn,It=Gt)},setOp:function(Ee,rn,Gt){(Ft!==Ee||ne!==rn||De!==Gt)&&(i.stencilOp(Ee,rn,Gt),Ft=Ee,ne=rn,De=Gt)},setLocked:function(Ee){O=Ee},setClear:function(Ee){vt!==Ee&&(i.clearStencil(Ee),vt=Ee)},reset:function(){O=!1,mt=null,lt=null,Kt=null,It=null,Ft=null,ne=null,De=null,vt=null}}}let r=new e,o=new n,a=new s,c={},l=new WeakMap,h={},m={},d={},u=new WeakMap,_=[],S=null,x=!1,p=null,y=null,E=null,v=null,I=null,C=null,g=null,M=new Nt(0,0,0),B=0,D=!1,G=null,W=null,et=null,z=null,nt=null,ut=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,ct=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(ct=parseFloat(/^WebGL (\d)/.exec(Y)[1]),q=ct>=1):Y.indexOf("OpenGL ES")!==-1&&(ct=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),q=ct>=2);let L=null,ot={},St=i.getParameter(i.SCISSOR_BOX),jt=i.getParameter(i.VIEWPORT),Q=new gi().fromArray(St),Tt=new gi().fromArray(jt);function $t(O,mt,lt,Kt){let It=new Uint8Array(4),Ft=i.createTexture();i.bindTexture(O,Ft),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ne=0;ne<lt;ne++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(mt,0,i.RGBA,1,1,Kt,0,i.RGBA,i.UNSIGNED_BYTE,It):i.texImage2D(mt+ne,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,It);return Ft}let ue={};ue[i.TEXTURE_2D]=$t(i.TEXTURE_2D,i.TEXTURE_2D,1),ue[i.TEXTURE_CUBE_MAP]=$t(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[i.TEXTURE_2D_ARRAY]=$t(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ue[i.TEXTURE_3D]=$t(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),bt(i.DEPTH_TEST),o.setFunc(Jo),Un(!1),hn(Wu),bt(i.CULL_FACE),pe(Gi);function bt(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function ve(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function Fe(O,mt){return d[O]!==mt?(i.bindFramebuffer(O,mt),d[O]=mt,O===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=mt),O===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=mt),!0):!1}function ce(O,mt){let lt=_,Kt=!1;if(O){lt=u.get(mt),lt===void 0&&(lt=[],u.set(mt,lt));let It=O.textures;if(lt.length!==It.length||lt[0]!==i.COLOR_ATTACHMENT0){for(let Ft=0,ne=It.length;Ft<ne;Ft++)lt[Ft]=i.COLOR_ATTACHMENT0+Ft;lt.length=It.length,Kt=!0}}else lt[0]!==i.BACK&&(lt[0]=i.BACK,Kt=!0);Kt&&i.drawBuffers(lt)}function Ve(O){return S!==O?(i.useProgram(O),S=O,!0):!1}let tn={[Os]:i.FUNC_ADD,[Lf]:i.FUNC_SUBTRACT,[Nf]:i.FUNC_REVERSE_SUBTRACT};tn[Uf]=i.MIN,tn[Ff]=i.MAX;let sn={[mo]:i.ZERO,[Of]:i.ONE,[Bf]:i.SRC_COLOR,[Yu]:i.SRC_ALPHA,[Vf]:i.SRC_ALPHA_SATURATE,[pl]:i.DST_COLOR,[fl]:i.DST_ALPHA,[zf]:i.ONE_MINUS_SRC_COLOR,[Zu]:i.ONE_MINUS_SRC_ALPHA,[Gf]:i.ONE_MINUS_DST_COLOR,[kf]:i.ONE_MINUS_DST_ALPHA,[Hf]:i.CONSTANT_COLOR,[Wf]:i.ONE_MINUS_CONSTANT_COLOR,[Xf]:i.CONSTANT_ALPHA,[qf]:i.ONE_MINUS_CONSTANT_ALPHA};function pe(O,mt,lt,Kt,It,Ft,ne,De,vt,Ee){if(O===Gi){x===!0&&(ve(i.BLEND),x=!1);return}if(x===!1&&(bt(i.BLEND),x=!0),O!==jc){if(O!==p||Ee!==D){if((y!==Os||I!==Os)&&(i.blendEquation(i.FUNC_ADD),y=Os,I=Os),Ee)switch(O){case ma:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $r:i.blendFunc(i.ONE,i.ONE);break;case Xu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case qu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ke("WebGLState: Invalid blending: ",O);break}else switch(O){case ma:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $r:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Xu:Ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qu:Ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ke("WebGLState: Invalid blending: ",O);break}E=null,v=null,C=null,g=null,M.set(0,0,0),B=0,p=O,D=Ee}return}It=It||mt,Ft=Ft||lt,ne=ne||Kt,(mt!==y||It!==I)&&(i.blendEquationSeparate(tn[mt],tn[It]),y=mt,I=It),(lt!==E||Kt!==v||Ft!==C||ne!==g)&&(i.blendFuncSeparate(sn[lt],sn[Kt],sn[Ft],sn[ne]),E=lt,v=Kt,C=Ft,g=ne),(De.equals(M)===!1||vt!==B)&&(i.blendColor(De.r,De.g,De.b,vt),M.copy(De),B=vt),p=O,D=!1}function In(O,mt){O.side===ki?ve(i.CULL_FACE):bt(i.CULL_FACE);let lt=O.side===Wi;mt&&(lt=!lt),Un(lt),O.blending===ma&&O.transparent===!1?pe(Gi):pe(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let Kt=O.stencilWrite;a.setTest(Kt),Kt&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Xn(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?bt(i.SAMPLE_ALPHA_TO_COVERAGE):ve(i.SAMPLE_ALPHA_TO_COVERAGE)}function Un(O){G!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),G=O)}function hn(O){O!==Pf?(bt(i.CULL_FACE),O!==W&&(O===Wu?i.cullFace(i.BACK):O===If?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ve(i.CULL_FACE),W=O}function ti(O){O!==et&&(q&&i.lineWidth(O),et=O)}function Xn(O,mt,lt){O?(bt(i.POLYGON_OFFSET_FILL),(z!==mt||nt!==lt)&&(z=mt,nt=lt,o.getReversed()&&(mt=-mt,lt=-lt),i.polygonOffset(mt,lt))):ve(i.POLYGON_OFFSET_FILL)}function ni(O){O?bt(i.SCISSOR_TEST):ve(i.SCISSOR_TEST)}function ii(O){O===void 0&&(O=i.TEXTURE0+ut-1),L!==O&&(i.activeTexture(O),L=O)}function Ut(O,mt,lt){lt===void 0&&(L===null?lt=i.TEXTURE0+ut-1:lt=L);let Kt=ot[lt];Kt===void 0&&(Kt={type:void 0,texture:void 0},ot[lt]=Kt),(Kt.type!==O||Kt.texture!==mt)&&(L!==lt&&(i.activeTexture(lt),L=lt),i.bindTexture(O,mt||ue[O]),Kt.type=O,Kt.texture=mt)}function X(){let O=ot[L];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function ei(){try{i.compressedTexImage2D(...arguments)}catch(O){Ke("WebGLState:",O)}}function an(){try{i.compressedTexImage3D(...arguments)}catch(O){Ke("WebGLState:",O)}}function xn(){try{i.texSubImage2D(...arguments)}catch(O){Ke("WebGLState:",O)}}function Et(){try{i.texSubImage3D(...arguments)}catch(O){Ke("WebGLState:",O)}}function zn(){try{i.compressedTexSubImage2D(...arguments)}catch(O){Ke("WebGLState:",O)}}function Me(){try{i.compressedTexSubImage3D(...arguments)}catch(O){Ke("WebGLState:",O)}}function re(){try{i.texStorage2D(...arguments)}catch(O){Ke("WebGLState:",O)}}function T(){try{i.texStorage3D(...arguments)}catch(O){Ke("WebGLState:",O)}}function b(){try{i.texImage2D(...arguments)}catch(O){Ke("WebGLState:",O)}}function F(){try{i.texImage3D(...arguments)}catch(O){Ke("WebGLState:",O)}}function Z(O){return m[O]!==void 0?m[O]:i.getParameter(O)}function pt(O,mt){m[O]!==mt&&(i.pixelStorei(O,mt),m[O]=mt)}function at(O){Q.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),Q.copy(O))}function dt(O){Tt.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),Tt.copy(O))}function tt(O,mt){let lt=l.get(mt);lt===void 0&&(lt=new WeakMap,l.set(mt,lt));let Kt=lt.get(O);Kt===void 0&&(Kt=i.getUniformBlockIndex(mt,O.name),i.uniformBlockBinding(mt,Kt,Kt),lt.set(O,Kt))}function ht(O,mt,lt){let It=l.get(mt).get(O);c[It]!==lt&&(i.bindBufferBase(i.UNIFORM_BUFFER,It,lt),c[It]=lt)}function Rt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},m={},L=null,ot={},d={},c={},u=new WeakMap,_=[],S=null,x=!1,p=null,y=null,E=null,v=null,I=null,C=null,g=null,M=new Nt(0,0,0),B=0,D=!1,G=null,W=null,et=null,z=null,nt=null,Q.set(0,0,i.canvas.width,i.canvas.height),Tt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:bt,disable:ve,bindFramebuffer:Fe,drawBuffers:ce,useProgram:Ve,setBlending:pe,setMaterial:In,setFlipSided:Un,setCullFace:hn,setLineWidth:ti,setPolygonOffset:Xn,setScissorTest:ni,activeTexture:ii,bindTexture:Ut,unbindTexture:X,compressedTexImage2D:ei,compressedTexImage3D:an,texImage2D:b,texImage3D:F,pixelStorei:pt,getParameter:Z,updateUBOMapping:tt,uniformBlockBinding:ht,texStorage2D:re,texStorage3D:T,texSubImage2D:xn,texSubImage3D:Et,compressedTexSubImage2D:zn,compressedTexSubImage3D:Me,scissor:at,viewport:dt,reset:Rt}}function qv(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ee,h=new WeakMap,m=new Set,d,u=new WeakMap,_=new Set,S=new FinalizationRegistry(T=>_.delete(T)),x=!1;try{x=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(T,b){return x?new OffscreenCanvas(T,b):qa("canvas")}function y(T,b,F){let Z=1,pt=re(T);if((pt.width>F||pt.height>F)&&(Z=F/Math.max(pt.width,pt.height)),Z<1)if(typeof HTMLImageElement!="undefined"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&T instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&T instanceof ImageBitmap||typeof VideoFrame!="undefined"&&T instanceof VideoFrame){let at=Math.floor(Z*pt.width),dt=Math.floor(Z*pt.height);d===void 0&&(d=p(at,dt));let tt=b?p(at,dt):d;return tt.width=at,tt.height=dt,tt.getContext("2d").drawImage(T,0,0,at,dt),Oe("WebGLRenderer: Texture has been resized from ("+pt.width+"x"+pt.height+") to ("+at+"x"+dt+")."),tt}else return"data"in T&&Oe("WebGLRenderer: Image in DataTexture is too big ("+pt.width+"x"+pt.height+")."),T;return T}function E(T){return T.generateMipmaps}function v(T){i.generateMipmap(T)}function I(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function C(T,b,F,Z,pt,at=!1){if(T!==null){if(i[T]!==void 0)return i[T];Oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let dt;Z&&(dt=t.get("EXT_texture_norm16"),dt||Oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let tt=b;if(b===i.RED&&(F===i.FLOAT&&(tt=i.R32F),F===i.HALF_FLOAT&&(tt=i.R16F),F===i.UNSIGNED_BYTE&&(tt=i.R8),F===i.UNSIGNED_SHORT&&dt&&(tt=dt.R16_EXT),F===i.SHORT&&dt&&(tt=dt.R16_SNORM_EXT)),b===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(tt=i.R8UI),F===i.UNSIGNED_SHORT&&(tt=i.R16UI),F===i.UNSIGNED_INT&&(tt=i.R32UI),F===i.BYTE&&(tt=i.R8I),F===i.SHORT&&(tt=i.R16I),F===i.INT&&(tt=i.R32I)),b===i.RG&&(F===i.FLOAT&&(tt=i.RG32F),F===i.HALF_FLOAT&&(tt=i.RG16F),F===i.UNSIGNED_BYTE&&(tt=i.RG8),F===i.UNSIGNED_SHORT&&dt&&(tt=dt.RG16_EXT),F===i.SHORT&&dt&&(tt=dt.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(tt=i.RG8UI),F===i.UNSIGNED_SHORT&&(tt=i.RG16UI),F===i.UNSIGNED_INT&&(tt=i.RG32UI),F===i.BYTE&&(tt=i.RG8I),F===i.SHORT&&(tt=i.RG16I),F===i.INT&&(tt=i.RG32I)),b===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(tt=i.RGB8UI),F===i.UNSIGNED_SHORT&&(tt=i.RGB16UI),F===i.UNSIGNED_INT&&(tt=i.RGB32UI),F===i.BYTE&&(tt=i.RGB8I),F===i.SHORT&&(tt=i.RGB16I),F===i.INT&&(tt=i.RGB32I)),b===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(tt=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(tt=i.RGBA16UI),F===i.UNSIGNED_INT&&(tt=i.RGBA32UI),F===i.BYTE&&(tt=i.RGBA8I),F===i.SHORT&&(tt=i.RGBA16I),F===i.INT&&(tt=i.RGBA32I)),b===i.RGB&&(F===i.UNSIGNED_SHORT&&dt&&(tt=dt.RGB16_EXT),F===i.SHORT&&dt&&(tt=dt.RGB16_SNORM_EXT),F===i.UNSIGNED_INT_5_9_9_9_REV&&(tt=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(tt=i.R11F_G11F_B10F)),b===i.RGBA){let ht=at?Xa:vn.getTransfer(pt);F===i.FLOAT&&(tt=i.RGBA32F),F===i.HALF_FLOAT&&(tt=i.RGBA16F),F===i.UNSIGNED_BYTE&&(tt=ht===Gn?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT&&dt&&(tt=dt.RGBA16_EXT),F===i.SHORT&&dt&&(tt=dt.RGBA16_SNORM_EXT),F===i.UNSIGNED_SHORT_4_4_4_4&&(tt=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(tt=i.RGB5_A1)}return(tt===i.R16F||tt===i.R32F||tt===i.RG16F||tt===i.RG32F||tt===i.RGBA16F||tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function g(T,b){let F;return T?b===null||b===er||b===Cr?F=i.DEPTH24_STENCIL8:b===Bs?F=i.DEPTH32F_STENCIL8:b===xa&&(F=i.DEPTH24_STENCIL8,Oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===er||b===Cr?F=i.DEPTH_COMPONENT24:b===Bs?F=i.DEPTH_COMPONENT32F:b===xa&&(F=i.DEPTH_COMPONENT16),F}function M(T,b){return E(T)===!0||T.isFramebufferTexture&&T.minFilter!==Ti&&T.minFilter!==os?Math.log2(Math.max(b.width,b.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?b.mipmaps.length:1}function B(T){let b=new WeakRef(T);n.get(T).__ref=b,_.add(b),S.register(T,b,b)}function D(T){let b=n.get(T).__ref;b!==void 0&&(_.delete(b),S.unregister(b))}function G(T){et(T.target)}function W(T){z(T.target)}function et(T){T.removeEventListener("dispose",G),D(T),ut(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&m.delete(T)}function z(T){T.removeEventListener("dispose",W),D(T),ct(T)}function nt(){for(let T of _){let b=T.deref();b!==void 0&&(b.isRenderTarget===!0?z(b):et(b))}_.clear(),m.clear()}function ut(T){let b=n.get(T);if(b.__webglInit===void 0)return;let F=T.source,Z=u.get(F);if(Z){let pt=Z[b.__cacheKey];pt.usedTimes--,pt.usedTimes===0&&q(T),Object.keys(Z).length===0&&u.delete(F)}n.remove(T)}function q(T){let b=n.get(T);i.deleteTexture(b.__webglTexture);let F=T.source,Z=u.get(F);delete Z[b.__cacheKey],o.memory.textures--}function ct(T){let b=n.get(T);b.__depthDisposeCallback&&b.__depthDisposeCallback();let F=T.depthTexture;if(F&&F.renderTarget===T&&et(F),T.isWebGLCubeRenderTarget)for(let pt=0;pt<6;pt++){if(Array.isArray(b.__webglFramebuffer[pt]))for(let at=0;at<b.__webglFramebuffer[pt].length;at++)i.deleteFramebuffer(b.__webglFramebuffer[pt][at]);else i.deleteFramebuffer(b.__webglFramebuffer[pt]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[pt])}else{if(Array.isArray(b.__webglFramebuffer))for(let pt=0;pt<b.__webglFramebuffer.length;pt++)i.deleteFramebuffer(b.__webglFramebuffer[pt]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let pt=0;pt<b.__webglColorRenderbuffer.length;pt++)b.__webglColorRenderbuffer[pt]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[pt]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let Z=T.textures;for(let pt=0,at=Z.length;pt<at;pt++){let dt=n.get(Z[pt]);dt.__webglTexture&&(i.deleteTexture(dt.__webglTexture),o.memory.textures--),n.remove(Z[pt])}n.remove(T)}let Y=0;function L(){Y=0}function ot(){return Y}function St(T){Y=T}function jt(){let T=Y;return T>=s.maxTextures&&Oe("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,T}function Q(T){let b=[];return b.push(T.wrapS),b.push(T.wrapT),b.push(T.wrapR||0),b.push(T.magFilter),b.push(T.minFilter),b.push(T.anisotropy),b.push(T.internalFormat),b.push(T.format),b.push(T.type),b.push(T.generateMipmaps),b.push(T.mipmapsAutoUpdate),b.push(T.premultiplyAlpha),b.push(T.flipY),b.push(T.unpackAlignment),b.push(T.colorSpace),b.join()}function Tt(T,b){let F=n.get(T);if(T.isVideoTexture&&zn(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&F.__version!==T.version){let Z=T.image;if(Z===null)Oe("WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)Oe("WebGLRenderer: Texture marked for update but image is incomplete");else{In(F,T,b);return}}else T.isExternalTexture&&(F.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+b)}function $t(T,b){let F=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&F.__version!==T.version){In(F,T,b);return}else T.isExternalTexture&&(F.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+b)}function ue(T,b){let F=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&F.__version!==T.version){In(F,T,b);return}e.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+b)}function bt(T,b){let F=n.get(T);if(T.version>0&&F.__version!==T.version){Un(F,T,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+b)}let ve={[Us]:i.REPEAT,[ar]:i.CLAMP_TO_EDGE,[Cc]:i.MIRRORED_REPEAT},Fe={[Ti]:i.NEAREST,[Kf]:i.NEAREST_MIPMAP_NEAREST,[Ml]:i.NEAREST_MIPMAP_LINEAR,[os]:i.LINEAR,[eh]:i.LINEAR_MIPMAP_NEAREST,[tr]:i.LINEAR_MIPMAP_LINEAR},ce={[Qf]:i.NEVER,[rd]:i.ALWAYS,[tp]:i.LESS,[id]:i.LEQUAL,[ep]:i.EQUAL,[sd]:i.GEQUAL,[np]:i.GREATER,[ip]:i.NOTEQUAL};function Ve(T,b){if(b.type===Bs&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===os||b.magFilter===eh||b.magFilter===Ml||b.magFilter===tr||b.minFilter===os||b.minFilter===eh||b.minFilter===Ml||b.minFilter===tr)&&Oe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,ve[b.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,ve[b.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,ve[b.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,Fe[b.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,Fe[b.minFilter]),b.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,ce[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Ti||b.minFilter!==Ml&&b.minFilter!==tr||b.type===Bs&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let F=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function tn(T,b){let F=!1;T.__webglInit===void 0&&(T.__webglInit=!0,b.addEventListener("dispose",G),B(b));let Z=b.source,pt=u.get(Z);pt===void 0&&(pt={},u.set(Z,pt));let at=Q(b);if(at!==T.__cacheKey){pt[at]===void 0&&(pt[at]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,F=!0),pt[at].usedTimes++;let dt=pt[T.__cacheKey];dt!==void 0&&(pt[T.__cacheKey].usedTimes--,dt.usedTimes===0&&q(b)),T.__cacheKey=at,T.__webglTexture=pt[at].texture}return F}function sn(T,b,F){return Math.floor(Math.floor(T/F)/b)}function pe(T,b,F,Z){let at=T.updateRanges;if(at.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,F,Z,b.data);else{at.sort((O,mt)=>O.start-mt.start);let dt=0;for(let O=1;O<at.length;O++){let mt=at[dt],lt=at[O],Kt=mt.start+mt.count,It=sn(lt.start,b.width,4),Ft=sn(mt.start,b.width,4);lt.start<=Kt+1&&It===Ft&&sn(lt.start+lt.count-1,b.width,4)===It?mt.count=Math.max(mt.count,lt.start+lt.count-mt.start):(++dt,at[dt]=lt)}at.length=dt+1;let tt=e.getParameter(i.UNPACK_ROW_LENGTH),ht=e.getParameter(i.UNPACK_SKIP_PIXELS),Rt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let O=0,mt=at.length;O<mt;O++){let lt=at[O],Kt=Math.floor(lt.start/4),It=Math.ceil(lt.count/4),Ft=Kt%b.width,ne=Math.floor(Kt/b.width),De=It,vt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Ft),e.pixelStorei(i.UNPACK_SKIP_ROWS,ne),e.texSubImage2D(i.TEXTURE_2D,0,Ft,ne,De,vt,F,Z,b.data)}T.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,tt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ht),e.pixelStorei(i.UNPACK_SKIP_ROWS,Rt)}}function In(T,b,F){let Z=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Z=i.TEXTURE_3D);let pt=tn(T,b),at=b.source;e.bindTexture(Z,T.__webglTexture,i.TEXTURE0+F);let dt=n.get(at);if(at.version!==dt.__version||pt===!0){if(e.activeTexture(i.TEXTURE0+F),(typeof ImageBitmap!="undefined"&&b.image instanceof ImageBitmap)===!1){let vt=vn.getPrimaries(vn.workingColorSpace),Ee=b.colorSpace===Rr?null:vn.getPrimaries(b.colorSpace),rn=b.colorSpace===Rr||vt===Ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,rn)}e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let ht=y(b.image,!1,s.maxTextureSize);ht=Me(b,ht);let Rt=r.convert(b.format,b.colorSpace),O=r.convert(b.type),mt=C(b.internalFormat,Rt,O,b.normalized,b.colorSpace,b.isVideoTexture);Ve(Z,b);let lt,Kt=b.mipmaps,It=b.isVideoTexture!==!0,Ft=dt.__version===void 0||pt===!0,ne=at.dataReady,De=M(b,ht);if(b.isDepthTexture)mt=g(b.format===nr,b.type),Ft&&(It?e.texStorage2D(i.TEXTURE_2D,1,mt,ht.width,ht.height):e.texImage2D(i.TEXTURE_2D,0,mt,ht.width,ht.height,0,Rt,O,null));else if(b.isDataTexture)if(Kt.length>0){It&&Ft&&e.texStorage2D(i.TEXTURE_2D,De,mt,Kt[0].width,Kt[0].height);for(let vt=0,Ee=Kt.length;vt<Ee;vt++)lt=Kt[vt],It?ne&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,lt.width,lt.height,Rt,O,lt.data):e.texImage2D(i.TEXTURE_2D,vt,mt,lt.width,lt.height,0,Rt,O,lt.data);b.generateMipmaps=!1}else It?(Ft&&e.texStorage2D(i.TEXTURE_2D,De,mt,ht.width,ht.height),ne&&pe(b,ht,Rt,O)):e.texImage2D(i.TEXTURE_2D,0,mt,ht.width,ht.height,0,Rt,O,ht.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){It&&Ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,De,mt,Kt[0].width,Kt[0].height,ht.depth);for(let vt=0,Ee=Kt.length;vt<Ee;vt++)if(lt=Kt[vt],b.format!==ws)if(Rt!==null)if(It){if(ne)if(b.layerUpdates.size>0){let rn=gd(lt.width,lt.height,b.format,b.type);for(let Gt of b.layerUpdates){let cn=lt.data.subarray(Gt*rn/lt.data.BYTES_PER_ELEMENT,(Gt+1)*rn/lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,Gt,lt.width,lt.height,1,Rt,cn)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,0,lt.width,lt.height,ht.depth,Rt,lt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,vt,mt,lt.width,lt.height,ht.depth,0,lt.data,0,0);else Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else It?ne&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,0,lt.width,lt.height,ht.depth,Rt,O,lt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,vt,mt,lt.width,lt.height,ht.depth,0,Rt,O,lt.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{It&&Ft&&e.texStorage2D(i.TEXTURE_2D,De,mt,Kt[0].width,Kt[0].height);for(let vt=0,Ee=Kt.length;vt<Ee;vt++)lt=Kt[vt],b.format!==ws?Rt!==null?It?ne&&e.compressedTexSubImage2D(i.TEXTURE_2D,vt,0,0,lt.width,lt.height,Rt,lt.data):e.compressedTexImage2D(i.TEXTURE_2D,vt,mt,lt.width,lt.height,0,lt.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):It?ne&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,lt.width,lt.height,Rt,O,lt.data):e.texImage2D(i.TEXTURE_2D,vt,mt,lt.width,lt.height,0,Rt,O,lt.data)}else if(b.isDataArrayTexture)if(It){if(Ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,De,mt,ht.width,ht.height,ht.depth),ne)if(b.layerUpdates.size>0){let vt=gd(ht.width,ht.height,b.format,b.type);for(let Ee of b.layerUpdates){let rn=ht.data.subarray(Ee*vt/ht.data.BYTES_PER_ELEMENT,(Ee+1)*vt/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ee,ht.width,ht.height,1,Rt,O,rn)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,Rt,O,ht.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,mt,ht.width,ht.height,ht.depth,0,Rt,O,ht.data);else if(b.isData3DTexture)It?(Ft&&e.texStorage3D(i.TEXTURE_3D,De,mt,ht.width,ht.height,ht.depth),ne&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,Rt,O,ht.data)):e.texImage3D(i.TEXTURE_3D,0,mt,ht.width,ht.height,ht.depth,0,Rt,O,ht.data);else if(b.isFramebufferTexture){if(Ft)if(It)e.texStorage2D(i.TEXTURE_2D,De,mt,ht.width,ht.height);else{let vt=ht.width,Ee=ht.height;for(let rn=0;rn<De;rn++)e.texImage2D(i.TEXTURE_2D,rn,mt,vt,Ee,0,Rt,O,null),vt>>=1,Ee>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){let vt=i.canvas;if(vt.hasAttribute("layoutsubtree")||vt.setAttribute("layoutsubtree","true"),ht.parentNode!==vt){vt.appendChild(ht),m.add(b),vt.onpaint=Ee=>{let rn=Ee.changedElements;for(let Gt of m)rn.includes(Gt.image)&&(Gt.needsUpdate=!0)},vt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ht);else{let rn=i.RGBA,Gt=i.RGBA,cn=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,rn,Gt,cn,ht)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Kt.length>0){if(It&&Ft){let vt=re(Kt[0]);e.texStorage2D(i.TEXTURE_2D,De,mt,vt.width,vt.height)}for(let vt=0,Ee=Kt.length;vt<Ee;vt++)lt=Kt[vt],It?ne&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,Rt,O,lt):e.texImage2D(i.TEXTURE_2D,vt,mt,Rt,O,lt);b.generateMipmaps=!1}else if(It){if(Ft){let vt=re(ht);e.texStorage2D(i.TEXTURE_2D,De,mt,vt.width,vt.height)}ne&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Rt,O,ht)}else e.texImage2D(i.TEXTURE_2D,0,mt,Rt,O,ht);E(b)&&b.mipmapsAutoUpdate===!0&&v(Z),dt.__version=at.version,b.onUpdate&&b.onUpdate(b)}T.__version=b.version}function Un(T,b,F){if(b.image.length!==6)return;let Z=tn(T,b),pt=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+F);let at=n.get(pt);if(pt.version!==at.__version||Z===!0){e.activeTexture(i.TEXTURE0+F);let dt=vn.getPrimaries(vn.workingColorSpace),tt=b.colorSpace===Rr?null:vn.getPrimaries(b.colorSpace),ht=b.colorSpace===Rr||dt===tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);let Rt=b.isCompressedTexture||b.image[0].isCompressedTexture,O=b.image[0]&&b.image[0].isDataTexture,mt=[];for(let Gt=0;Gt<6;Gt++)!Rt&&!O?mt[Gt]=y(b.image[Gt],!0,s.maxCubemapSize):mt[Gt]=O?b.image[Gt].image:b.image[Gt],mt[Gt]=Me(b,mt[Gt]);let lt=mt[0],Kt=r.convert(b.format,b.colorSpace),It=r.convert(b.type),Ft=C(b.internalFormat,Kt,It,b.normalized,b.colorSpace),ne=b.isVideoTexture!==!0,De=at.__version===void 0||Z===!0,vt=pt.dataReady,Ee=M(b,lt);Ve(i.TEXTURE_CUBE_MAP,b);let rn;if(b.isDepthTexture){if(Ft=g(b.format===nr,b.type),De)if(ne)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ft,lt.width,lt.height);else for(let Gt=0;Gt<6;Gt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,Ft,lt.width,lt.height,0,Kt,It,null)}else if(Rt){ne&&De&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ee,Ft,lt.width,lt.height);for(let Gt=0;Gt<6;Gt++){rn=mt[Gt].mipmaps;for(let cn=0;cn<rn.length;cn++){let En=rn[cn];b.format!==ws?Kt!==null?ne?vt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,cn,0,0,En.width,En.height,Kt,En.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,cn,Ft,En.width,En.height,0,En.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ne?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,cn,0,0,En.width,En.height,Kt,It,En.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,cn,Ft,En.width,En.height,0,Kt,It,En.data)}}}else{if(rn=b.mipmaps,ne&&De){rn.length>0&&Ee++;let Gt=re(mt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ee,Ft,Gt.width,Gt.height)}for(let Gt=0;Gt<6;Gt++)if(O){ne?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,0,0,mt[Gt].width,mt[Gt].height,Kt,It,mt[Gt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,Ft,mt[Gt].width,mt[Gt].height,0,Kt,It,mt[Gt].data);for(let cn=0;cn<rn.length;cn++){let fn=rn[cn].image[Gt].image;ne?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,cn+1,0,0,fn.width,fn.height,Kt,It,fn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,cn+1,Ft,fn.width,fn.height,0,Kt,It,fn.data)}}else{ne?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,0,0,Kt,It,mt[Gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,Ft,Kt,It,mt[Gt]);for(let cn=0;cn<rn.length;cn++){let En=rn[cn];ne?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,cn+1,0,0,Kt,It,En.image[Gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,cn+1,Ft,Kt,It,En.image[Gt])}}}E(b)&&b.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),at.__version=pt.version,b.onUpdate&&b.onUpdate(b)}T.__version=b.version}function hn(T,b,F,Z,pt,at){let dt=r.convert(F.format,F.colorSpace),tt=r.convert(F.type),ht=C(F.internalFormat,dt,tt,F.normalized,F.colorSpace),Rt=n.get(b),O=n.get(F);if(O.__renderTarget=b,!Rt.__hasExternalTextures){let mt=Math.max(1,b.width>>at),lt=Math.max(1,b.height>>at);pt===i.TEXTURE_3D||pt===i.TEXTURE_2D_ARRAY?e.texImage3D(pt,at,ht,mt,lt,b.depth,0,dt,tt,null):e.texImage2D(pt,at,ht,mt,lt,0,dt,tt,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),Et(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,pt,O.__webglTexture,0,xn(b)):(pt===i.TEXTURE_2D||pt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,pt,O.__webglTexture,at),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ti(T,b,F){if(i.bindRenderbuffer(i.RENDERBUFFER,T),b.depthBuffer){let Z=b.depthTexture,pt=Z&&Z.isDepthTexture?Z.type:null,at=g(b.stencilBuffer,pt),dt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Et(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xn(b),at,b.width,b.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,xn(b),at,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,at,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,T)}else{let Z=b.textures;for(let pt=0;pt<Z.length;pt++){let at=Z[pt],dt=r.convert(at.format,at.colorSpace),tt=r.convert(at.type),ht=C(at.internalFormat,dt,tt,at.normalized,at.colorSpace);Et(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xn(b),ht,b.width,b.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,xn(b),ht,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ht,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Xn(T,b,F){let Z=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let pt=n.get(b.depthTexture);pt.__renderTarget=b;let at=Z?b.depthTexture.image[0]:b.depthTexture.image;(!pt.__webglTexture||at.width!==b.width||at.height!==b.height)&&(at.width=b.width,at.height=b.height,b.depthTexture.needsUpdate=!0),Z?bt(b.depthTexture,0):Tt(b.depthTexture,0);let dt=pt.__webglTexture,tt=xn(b),ht=Z?i.TEXTURE_CUBE_MAP_POSITIVE_X+F:i.TEXTURE_2D,Rt=b.depthTexture.format===nr?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===br)Et(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Rt,ht,dt,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,Rt,ht,dt,0);else if(b.depthTexture.format===nr)Et(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Rt,ht,dt,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,Rt,ht,dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ni(T){let b=n.get(T),F=T.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==T.depthTexture){let Z=T.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Z){let pt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Z.removeEventListener("dispose",pt)};Z.addEventListener("dispose",pt),b.__depthDisposeCallback=pt}b.__boundDepthTexture=Z}if(T.depthTexture&&!b.__autoAllocateDepthBuffer)if(F)for(let Z=0;Z<6;Z++)Xn(b.__webglFramebuffer[Z],T,Z);else T.texture.mipmaps.length>0?Xn(b.__webglFramebuffer[0],T,0):Xn(b.__webglFramebuffer,T,0);else if(F){b.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[Z]),b.__webglDepthbuffer[Z]===void 0)b.__webglDepthbuffer[Z]=i.createRenderbuffer(),ti(b.__webglDepthbuffer[Z],T,!1);else{let pt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=b.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,at)}}else if(T.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),ti(b.__webglDepthbuffer,T,!1);else{let pt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,at)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ii(T,b,F){let Z=n.get(T);b!==void 0&&hn(Z.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&ni(T)}function Ut(T){let b=T.texture,F=n.get(T),Z=n.get(b);T.addEventListener("dispose",W),B(T);let pt=T.textures,at=T.isWebGLCubeRenderTarget===!0,dt=pt.length>1;if(dt||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=b.version,o.memory.textures++),at){F.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(b.mipmaps.length>0){F.__webglFramebuffer[tt]=[];for(let ht=0;ht<b.mipmaps.length;ht++)F.__webglFramebuffer[tt][ht]=i.createFramebuffer()}else F.__webglFramebuffer[tt]=i.createFramebuffer()}else{if(b.mipmaps.length>0){F.__webglFramebuffer=[];for(let tt=0;tt<b.mipmaps.length;tt++)F.__webglFramebuffer[tt]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(dt)for(let tt=0,ht=pt.length;tt<ht;tt++){let Rt=n.get(pt[tt]);Rt.__webglTexture===void 0&&(Rt.__webglTexture=i.createTexture(),o.memory.textures++)}if(T.samples>0&&Et(T)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let tt=0;tt<pt.length;tt++){let ht=pt[tt];F.__webglColorRenderbuffer[tt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[tt]);let Rt=r.convert(ht.format,ht.colorSpace),O=r.convert(ht.type),mt=C(ht.internalFormat,Rt,O,ht.normalized,ht.colorSpace,T.isXRRenderTarget===!0),lt=xn(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,lt,mt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.RENDERBUFFER,F.__webglColorRenderbuffer[tt])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),ti(F.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(at){e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),Ve(i.TEXTURE_CUBE_MAP,b);for(let tt=0;tt<6;tt++)if(b.mipmaps.length>0)for(let ht=0;ht<b.mipmaps.length;ht++)hn(F.__webglFramebuffer[tt][ht],T,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,ht);else hn(F.__webglFramebuffer[tt],T,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);E(b)?v(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(dt){for(let tt=0,ht=pt.length;tt<ht;tt++){let Rt=pt[tt],O=n.get(Rt),mt=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(mt=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(mt,O.__webglTexture),Ve(mt,Rt),hn(F.__webglFramebuffer,T,Rt,i.COLOR_ATTACHMENT0+tt,mt,0),E(Rt)&&v(mt)}e.unbindTexture()}else{let tt=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(tt=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(tt,Z.__webglTexture),Ve(tt,b),b.mipmaps.length>0)for(let ht=0;ht<b.mipmaps.length;ht++)hn(F.__webglFramebuffer[ht],T,b,i.COLOR_ATTACHMENT0,tt,ht);else hn(F.__webglFramebuffer,T,b,i.COLOR_ATTACHMENT0,tt,0);E(b)?v(tt):b.mipmaps.length>0&&i.texParameteri(tt,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}T.depthBuffer&&ni(T)}function X(T){let b=T.textures;for(let F=0,Z=b.length;F<Z;F++){let pt=b[F];if(E(pt)&&pt.mipmapsAutoUpdate===!0){let at=I(T),dt=n.get(pt).__webglTexture;e.bindTexture(at,dt),v(at),e.unbindTexture()}}}let ei=[];function an(T){if(T.samples>0){if(Et(T)===!1){let b=T.textures,F=T.width,Z=T.height,pt=i.COLOR_BUFFER_BIT,at=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=n.get(T),tt=b.length>1;if(tt)for(let Rt=0;Rt<b.length;Rt++)e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let Rt=0;Rt<b.length;Rt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(pt|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(pt|=i.STENCIL_BUFFER_BIT)),tt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,dt.__webglColorRenderbuffer[Rt]);let O=n.get(b[Rt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,O,0)}i.blitFramebuffer(0,0,F,Z,0,0,F,Z,pt,i.NEAREST),c===!0&&(ei.length=0,ei.push(i.COLOR_ATTACHMENT0+Rt),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&ei.push(at),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ei))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),tt)for(let Rt=0;Rt<b.length;Rt++){e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,dt.__webglColorRenderbuffer[Rt]);let O=n.get(b[Rt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,O,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&c){let b=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function xn(T){return Math.min(s.maxSamples,T.samples)}function Et(T){let b=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function zn(T){let b=o.render.frame;h.get(T)!==b&&(h.set(T,b),T.update())}function Me(T,b){let F=T.colorSpace,Z=T.format,pt=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||F!==co&&F!==Rr&&(vn.getTransfer(F)===Gn?(Z!==ws||pt!==ts)&&Oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ke("WebGLTextures: Unsupported texture color space:",F)),b}function re(T){return typeof HTMLImageElement!="undefined"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame!="undefined"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=jt,this.resetTextureUnits=L,this.getTextureUnits=ot,this.setTextureUnits=St,this.setTexture2D=Tt,this.setTexture2DArray=$t,this.setTexture3D=ue,this.setTextureCube=bt,this.rebindTextures=ii,this.setupRenderTarget=Ut,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=an,this.setupDepthRenderbuffer=ni,this.setupFrameBufferTexture=hn,this.useMultisampledRTT=Et,this.dispose=nt}function Yv(i,t){function e(n,s=Rr){let r,o=vn.getTransfer(s);if(n===ts)return i.UNSIGNED_BYTE;if(n===ih)return i.UNSIGNED_SHORT_4_4_4_4;if(n===sh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Qu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===td)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===$u)return i.BYTE;if(n===ju)return i.SHORT;if(n===xa)return i.UNSIGNED_SHORT;if(n===nh)return i.INT;if(n===er)return i.UNSIGNED_INT;if(n===Bs)return i.FLOAT;if(n===ui)return i.HALF_FLOAT;if(n===ed)return i.ALPHA;if(n===nd)return i.RGB;if(n===ws)return i.RGBA;if(n===br)return i.DEPTH_COMPONENT;if(n===nr)return i.DEPTH_STENCIL;if(n===rh)return i.RED;if(n===oh)return i.RED_INTEGER;if(n===jr)return i.RG;if(n===ah)return i.RG_INTEGER;if(n===lh)return i.RGBA_INTEGER;if(n===Sl||n===bl||n===wl||n===Tl)if(o===Gn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Sl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===bl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===wl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Tl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Sl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===bl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===wl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Tl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ch||n===hh||n===uh||n===dh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ch)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===hh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===uh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===dh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===fh||n===ph||n===mh||n===gh||n===xh||n===El||n===_h)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===fh||n===ph)return o===Gn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===mh)return o===Gn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===gh)return r.COMPRESSED_R11_EAC;if(n===xh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===El)return r.COMPRESSED_RG11_EAC;if(n===_h)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===vh||n===yh||n===Mh||n===Sh||n===bh||n===wh||n===Th||n===Eh||n===Ah||n===Ch||n===Rh||n===Ph||n===Ih||n===Dh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===vh)return o===Gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===yh)return o===Gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Mh)return o===Gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Sh)return o===Gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===bh)return o===Gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===wh)return o===Gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Th)return o===Gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Eh)return o===Gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ah)return o===Gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ch)return o===Gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Rh)return o===Gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ph)return o===Gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ih)return o===Gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Dh)return o===Gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Lh||n===Nh||n===Uh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Lh)return o===Gn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Nh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Uh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fh||n===Oh||n===Al||n===Bh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Fh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Oh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Al)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Bh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Cr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Zv=`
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

}`,Pd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new il(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ai({vertexShader:Zv,fragmentShader:Kv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ne(new zi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Id=class extends js{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,m=null,d=null,u=null,_=null,S=typeof XRWebGLBinding!="undefined",x=new Pd,p={},y=e.getContextAttributes(),E=null,v=null,I=[],C=[],g=new ee,M=null,B=null,D=new Ji;D.viewport=new gi;let G=new Ji;G.viewport=new gi;let W=[D,G],et=new Jc,z=null,nt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let Tt=I[Q];return Tt===void 0&&(Tt=new ea,I[Q]=Tt),Tt.getTargetRaySpace()},this.getControllerGrip=function(Q){let Tt=I[Q];return Tt===void 0&&(Tt=new ea,I[Q]=Tt),Tt.getGripSpace()},this.getHand=function(Q){let Tt=I[Q];return Tt===void 0&&(Tt=new ea,I[Q]=Tt),Tt.getHandSpace()};function ut(Q){let Tt=C.indexOf(Q.inputSource);if(Tt===-1)return;let $t=I[Tt];$t!==void 0&&($t.update(Q.inputSource,Q.frame,l||o),$t.dispatchEvent({type:Q.type,data:Q.inputSource}))}function q(){s.removeEventListener("select",ut),s.removeEventListener("selectstart",ut),s.removeEventListener("selectend",ut),s.removeEventListener("squeeze",ut),s.removeEventListener("squeezestart",ut),s.removeEventListener("squeezeend",ut),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",ct);for(let Q=0;Q<I.length;Q++){let Tt=C[Q];Tt!==null&&(C[Q]=null,I[Q].disconnect(Tt))}z=null,nt=null,x.reset();for(let Q in p)delete p[Q];if(t.setRenderTarget(E),u=null,d=null,m=null,s=null,v=null,jt.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(g.width,g.height,!1),B!==null){let Q=B.camera;Q.fov=B.fov,Q.zoom=B.zoom,Q.updateProjectionMatrix(),B=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&Oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,n.isPresenting===!0&&Oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return m===null&&S&&(m=new XRWebGLBinding(s,e)),m},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",ut),s.addEventListener("selectstart",ut),s.addEventListener("selectend",ut),s.addEventListener("squeeze",ut),s.addEventListener("squeezestart",ut),s.addEventListener("squeezeend",ut),s.addEventListener("end",q),s.addEventListener("inputsourceschange",ct),y.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(g),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let $t=null,ue=null,bt=null;y.depth&&(bt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,$t=y.stencil?nr:br,ue=y.stencil?Cr:er);let ve={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:r};m=this.getBinding(),d=m.createProjectionLayer(ve),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new ri(d.textureWidth,d.textureHeight,{format:ws,type:ts,depthTexture:new Qs(d.textureWidth,d.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,$t),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let $t={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,$t),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),v=new ri(u.framebufferWidth,u.framebufferHeight,{format:ws,type:ts,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),jt.setContext(s),jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function ct(Q){for(let Tt=0;Tt<Q.removed.length;Tt++){let $t=Q.removed[Tt],ue=C.indexOf($t);ue>=0&&(C[ue]=null,I[ue].disconnect($t))}for(let Tt=0;Tt<Q.added.length;Tt++){let $t=Q.added[Tt],ue=C.indexOf($t);if(ue===-1){for(let ve=0;ve<I.length;ve++)if(ve>=C.length){C.push($t),ue=ve;break}else if(C[ve]===null){C[ve]=$t,ue=ve;break}if(ue===-1)break}let bt=I[ue];bt&&bt.connect($t)}}function Y(Q,Tt){Tt===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(Tt.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let Tt=Q.near,$t=Q.far;x.texture!==null&&(x.depthNear>0&&(Tt=x.depthNear),x.depthFar>0&&($t=x.depthFar)),et.near=G.near=D.near=Tt,et.far=G.far=D.far=$t,(z!==et.near||nt!==et.far)&&(s.updateRenderState({depthNear:et.near,depthFar:et.far}),z=et.near,nt=et.far),et.layers.mask=Q.layers.mask|6,D.layers.mask=et.layers.mask&-5,G.layers.mask=et.layers.mask&-3;let ue=Q.parent,bt=et.cameras;Y(et,ue);for(let ve=0;ve<bt.length;ve++)Y(bt[ve],ue);et.projectionMatrix.copy(D.projectionMatrix),et.projectionMatrixInverse.copy(D.projectionMatrixInverse),B===null&&Q.isPerspectiveCamera&&(B={camera:Q,fov:Q.fov,zoom:Q.zoom}),L(Q,et,ue)};function L(Q,Tt,$t){$t===null?Q.matrix.copy(Tt.matrixWorld):(Q.matrix.copy($t.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(Tt.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(Tt.projectionMatrix),Q.projectionMatrixInverse.copy(Tt.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Qo*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return et},this.getFoveation=function(){if(!(d===null&&u===null))return c},this.setFoveation=function(Q){c=Q,d!==null&&(d.fixedFoveation=Q),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Q)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(et)},this.getCameraTexture=function(Q){return p[Q]};let ot=null;function St(Q,Tt){if(h=Tt.getViewerPose(l||o),_=Tt,h!==null){let $t=h.views;u!==null&&(t.setRenderTargetFramebuffer(v,u.framebuffer),t.setRenderTarget(v));let ue=!1;$t.length!==et.cameras.length&&(et.cameras.length=0,ue=!0);for(let ce=0;ce<$t.length;ce++){let Ve=$t[ce],tn=null;if(u!==null)tn=u.getViewport(Ve);else{let pe=m.getViewSubImage(d,Ve);tn=pe.viewport,ce===0&&(t.setRenderTargetTextures(v,pe.colorTexture,pe.depthStencilTexture),t.setRenderTarget(v))}let sn=W[ce];sn===void 0&&(sn=new Ji,sn.layers.enable(ce),sn.viewport=new gi,W[ce]=sn),sn.matrix.fromArray(Ve.transform.matrix),sn.matrix.decompose(sn.position,sn.quaternion,sn.scale),sn.projectionMatrix.fromArray(Ve.projectionMatrix),sn.projectionMatrixInverse.copy(sn.projectionMatrix).invert(),sn.viewport.set(tn.x,tn.y,tn.width,tn.height),ce===0&&(et.matrix.copy(sn.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale)),ue===!0&&et.cameras.push(sn)}let bt=s.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){m=n.getBinding();let ce=m.getDepthInformation($t[0]);ce&&ce.isValid&&ce.texture&&x.init(ce,s.renderState)}if(bt&&bt.includes("camera-access")&&S){t.state.unbindTexture(),m=n.getBinding();for(let ce=0;ce<$t.length;ce++){let Ve=$t[ce].camera;if(Ve){let tn=p[Ve];tn||(tn=new il,p[Ve]=tn);let sn=m.getCameraImage(Ve);tn.sourceTexture=sn}}}}for(let $t=0;$t<I.length;$t++){let ue=C[$t],bt=I[$t];ue!==null&&bt!==void 0&&bt.update(ue,Tt,l||o)}ot&&ot(Q,Tt),Tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Tt}),_=null}let jt=new Lp;jt.setAnimationLoop(St),this.setAnimationLoop=function(Q){ot=Q},this.dispose=function(){}}},Jv=new Je,Hp=new nn;Hp.set(-1,0,0,0,1,0,0,0,1);function $v(i,t){function e(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function n(x,p){p.color.getRGB(x.fogColor.value,fd(i)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function s(x,p,y,E,v){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(x,p):p.isMeshLambertMaterial?(r(x,p),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(x,p),m(x,p)):p.isMeshPhongMaterial?(r(x,p),h(x,p),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(x,p),d(x,p),p.isMeshPhysicalMaterial&&u(x,p,v)):p.isMeshMatcapMaterial?(r(x,p),_(x,p)):p.isMeshDepthMaterial?r(x,p):p.isMeshDistanceMaterial?(r(x,p),S(x,p)):p.isMeshNormalMaterial?r(x,p):p.isLineBasicMaterial?(o(x,p),p.isLineDashedMaterial&&a(x,p)):p.isPointsMaterial?c(x,p,y,E):p.isSpriteMaterial?l(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,e(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===Wi&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,e(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===Wi&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,e(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,e(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);let y=t.get(p),E=y.envMap,v=y.envMapRotation;E&&(x.envMap.value=E,x.envMapRotation.value.setFromMatrix4(Jv.makeRotationFromEuler(v)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(Hp),x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,x.aoMapTransform))}function o(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform))}function a(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function c(x,p,y,E){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*y,x.scale.value=E*.5,p.map&&(x.map.value=p.map,e(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function l(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function h(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function m(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function d(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function u(x,p,y){x.ior.value=p.ior,p.diffuseRoughness>0&&(x.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Wi&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.retroreflectivity>0&&(x.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=y.texture,x.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,x.specularIntensityMapTransform))}function _(x,p){p.matcap&&(x.matcap.value=p.matcap)}function S(x,p){let y=t.get(p).light;x.referencePosition.value.setFromMatrixPosition(y.matrixWorld),x.nearDistance.value=y.shadow.camera.near,x.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function jv(i,t,e,n){let s={},r={};function o(y,E){let v=E.program;n.uniformBlockBinding(y,v,s[y.id])}function a(y,E){let v=s[y.id];v===void 0&&(_(y),v=c(y),s[y.id]=v,y.addEventListener("dispose",x));let I=E.program;n.updateUBOMapping(y,I);let C=t.render.frame;r[y.id]!==C&&(l(y),r[y.id]=C)}function c(y){let E=i.createBuffer(),v=y.__size,I=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,v,I),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function l(y){let E=s[y.id],v=y.uniforms,I=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let C=0,g=v.length;C<g;C++){let M=v[C];if(Array.isArray(M))for(let B=0,D=M.length;B<D;B++)h(M[B],C,B,I);else h(M,C,0,I)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,E,v,I){if(d(y,E,v,I)===!0){let C=y.__offset,g=y.value;if(Array.isArray(g)){let M=0;for(let B=0;B<g.length;B++){let D=g[B],G=S(D,!0);m(D,y.__data,M),M+=G.storage/Float32Array.BYTES_PER_ELEMENT}}else m(g,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,C,y.__data)}}function m(y,E,v){typeof y=="number"||typeof y=="boolean"?E[v]=y:y.isMatrix3?(E[v]=y.elements[0],E[v+1]=y.elements[1],E[v+2]=y.elements[2],E[v+3]=0,E[v+4]=y.elements[3],E[v+5]=y.elements[4],E[v+6]=y.elements[5],E[v+7]=0,E[v+8]=y.elements[6],E[v+9]=y.elements[7],E[v+10]=y.elements[8],E[v+11]=0):ArrayBuffer.isView(y)?E.set(y.subarray(0,E.length-v),v):y.toArray(E,v)}function d(y,E,v,I){let C=y.value,g=E+"_"+v;if(Array.isArray(C)){I[g]===void 0&&(I[g]=[]);let M=I[g],B=!1;for(let D=0;D<C.length;D++)u(C[D],M,D)===!0&&(B=!0);return B}return u(C,I,g)}function u(y,E,v){if(E[v]===void 0)return typeof y=="number"||typeof y=="boolean"?E[v]=y:ArrayBuffer.isView(y)?E[v]=y.slice():E[v]=y.clone(),!0;{let I=E[v];if(typeof y=="number"||typeof y=="boolean"){if(I!==y)return E[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(I.equals(y)===!1)return I.copy(y),!0}}return!1}function _(y){let E=y.uniforms,v=0,I=16;for(let g=0,M=E.length;g<M;g++){let B=Array.isArray(E[g])?E[g]:[E[g]];for(let D=0,G=B.length;D<G;D++){let W=B[D],et=Array.isArray(W.value)?W.value:[W.value],z=Array.isArray(E[g])||Array.isArray(W.value),nt=v;for(let q=0,ct=et.length;q<ct;q++){let Y=et[q],L=S(Y,z),ot=v%I,St=ot%L.boundary,jt=ot+St;v+=St,jt!==0&&I-jt<L.storage&&(v+=I-jt),q===0&&(nt=v),v+=L.storage}let ut=W.type==="int"?Int32Array:W.type==="uint"?Uint32Array:Float32Array;W.__data=new ut((v-nt)/Float32Array.BYTES_PER_ELEMENT),W.__offset=nt}}let C=v%I;return C>0&&(v+=I-C),y.__size=v,y.__cache={},this}function S(y,E){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?Oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):Oe("WebGLRenderer: Unsupported uniform value type.",y),E===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function x(y){let E=y.target;E.removeEventListener("dispose",x),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:p}}var Qv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),hr=null;function ty(){return hr===null&&(hr=new wr(Qv,16,16,jr,ui),hr.name="DFG_LUT",hr.minFilter=os,hr.magFilter=os,hr.wrapS=ar,hr.wrapT=ar,hr.generateMipmaps=!1,hr.needsUpdate=!0),hr}var Vh=class{constructor(t={}){let{canvas:e=sp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:d=!1,outputBufferType:u=ts}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=o;let S=u,x=new Set([lh,ah,oh]),p=new Set([ts,er,xa,Cr,ih,sh]),y=new Uint32Array(4),E=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},I=null,C=null,g=[],M=[],B=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=cr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,G=!1,W=null,et=null,z=null,nt=null;this._outputColorSpace=ss;let ut=0,q=0,ct=null,Y=-1,L=null,ot=new gi,St=new gi,jt=null,Q=new Nt(0),Tt=0,$t=e.width,ue=e.height,bt=1,ve=null,Fe=null,ce=new gi(0,0,$t,ue),Ve=new gi(0,0,$t,ue),tn=!1,sn=new Hr,pe=new Lc,In=!1,Un=!1,hn=new Je,ti=new R,Xn=new gi,ni={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ii=!1;function Ut(){return ct===null?bt:1}let X=n;function ei(f,N){return e.getContext(f,N)}let an,xn,Et,zn,Me,re,T,b,F,Z,pt,at,dt,tt,ht,Rt,O,mt,lt,Kt,It,Ft,ne;try{let f={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Ee,!1),e.addEventListener("webglcontextrestored",rn,!1),e.addEventListener("webglcontextcreationerror",Gt,!1),X===null){let N="webgl2";if(X=ei(N,f),X===null)throw ei(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}De()}catch(f){throw e.removeEventListener("webglcontextlost",Ee,!1),e.removeEventListener("webglcontextrestored",rn,!1),e.removeEventListener("webglcontextcreationerror",Gt,!1),Ke("WebGLRenderer: "+f.message),f}function De(){an=new u_(X),an.init(),It=new Yv(X,an),xn=new t_(X,an,t,It),Et=new Xv(X,an),xn.reversedDepthBuffer&&d&&Et.buffers.depth.setReversed(!0),et=X.createFramebuffer(),z=X.createFramebuffer(),nt=X.createFramebuffer(),zn=new p_(X),Me=new Iv,re=new qv(X,an,Et,Me,xn,It,zn),T=new h_(D),b=new g0(X),Ft=new jx(X,b),F=new d_(X,b,zn,Ft),Z=new g_(X,F,b,Ft,zn),mt=new m_(X,xn,re),ht=new e_(Me),pt=new Pv(D,T,an,xn,Ft,ht),at=new $v(D,Me),dt=new Lv,tt=new zv(an),O=new $x(D,T,Et,Z,_,c),Rt=new Wv(D,Z,xn),ne=new jv(X,zn,xn,Et),lt=new Qx(X,an,zn),Kt=new f_(X,an,zn),zn.programs=pt.programs,D.capabilities=xn,D.extensions=an,D.properties=Me,D.renderLists=dt,D.shadowMap=Rt,D.state=Et,D.info=zn}S!==ts&&(B=new __(S,e.width,e.height,a,s,r));let vt=new Id(D,X);this.xr=vt,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let f=an.get("WEBGL_lose_context");f&&f.loseContext()},this.forceContextRestore=function(){let f=an.get("WEBGL_lose_context");f&&f.restoreContext()},this.getPixelRatio=function(){return bt},this.setPixelRatio=function(f){f!==void 0&&(bt=f,this.setSize($t,ue,!1))},this.getSize=function(f){return f.set($t,ue)},this.setSize=function(f,N,J=!0){if(vt.isPresenting){Oe("WebGLRenderer: Can't change size while VR device is presenting.");return}$t=f,ue=N,e.width=Math.floor(f*bt),e.height=Math.floor(N*bt),J===!0&&(e.style.width=f+"px",e.style.height=N+"px"),B!==null&&B.setSize(e.width,e.height),this.setViewport(0,0,f,N)},this.getDrawingBufferSize=function(f){return f.set($t*bt,ue*bt).floor()},this.setDrawingBufferSize=function(f,N,J){$t=f,ue=N,bt=J,e.width=Math.floor(f*J),e.height=Math.floor(N*J),this.setViewport(0,0,f,N)},this.setEffects=function(f){if(S===ts){Ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(f){for(let N=0;N<f.length;N++)if(f[N].isOutputPass===!0){Oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(f||[])},this.getCurrentViewport=function(f){return f.copy(ot)},this.getViewport=function(f){return f.copy(ce)},this.setViewport=function(f,N,J,$){f.isVector4?ce.set(f.x,f.y,f.z,f.w):ce.set(f,N,J,$),Et.viewport(ot.copy(ce).multiplyScalar(Ut()).round())},this.getScissor=function(f){return f.copy(Ve)},this.setScissor=function(f,N,J,$){f.isVector4?Ve.set(f.x,f.y,f.z,f.w):Ve.set(f,N,J,$),Et.scissor(St.copy(Ve).multiplyScalar(Ut()).round())},this.getScissorTest=function(){return tn},this.setScissorTest=function(f){Et.setScissorTest(tn=f)},this.setOpaqueSort=function(f){ve=f},this.setTransparentSort=function(f){Fe=f},this.getClearColor=function(f){return f.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(f=!0,N=!0,J=!0){let $=0;if(f){let K=!1;if(ct!==null){let Ht=ct.texture.format;K=x.has(Ht)}if(K){let Ht=ct.texture.type,Qt=p.has(Ht),Dt=O.getClearColor(),Ot=O.getClearAlpha(),me=Dt.r,He=Dt.g,dn=Dt.b;Qt?(y[0]=me,y[1]=He,y[2]=dn,y[3]=Ot,X.clearBufferuiv(X.COLOR,0,y)):(E[0]=me,E[1]=He,E[2]=dn,E[3]=Ot,X.clearBufferiv(X.COLOR,0,E))}else $|=X.COLOR_BUFFER_BIT}N&&($|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&($|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&X.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(f){f.setRenderer(this),W=f},this.dispose=function(){e.removeEventListener("webglcontextlost",Ee,!1),e.removeEventListener("webglcontextrestored",rn,!1),e.removeEventListener("webglcontextcreationerror",Gt,!1),O.dispose(),dt.dispose(),tt.dispose(),re.dispose(),Me.dispose(),T.dispose(),Z.dispose(),F.dispose(),Ft.dispose(),ne.dispose(),pt.dispose(),vt.dispose(),vt.removeEventListener("sessionstart",rr),vt.removeEventListener("sessionend",Oi),_i.stop()};function Ee(f){f.preventDefault(),Ya("WebGLRenderer: Context Lost."),G=!0}function rn(){Ya("WebGLRenderer: Context Restored."),G=!1;let f=zn.autoReset,N=Rt.enabled,J=Rt.autoUpdate,$=Rt.needsUpdate,K=Rt.type;De(),zn.autoReset=f,Rt.enabled=N,Rt.autoUpdate=J,Rt.needsUpdate=$,Rt.type=K}function Gt(f){Ke("WebGLRenderer: A WebGL context could not be created. Reason: ",f.statusMessage)}function cn(f){let N=f.target;N.removeEventListener("dispose",cn),En(N)}function En(f){fn(f),Me.remove(f)}function fn(f){let N=Me.get(f).programs;N!==void 0&&(N.forEach(function(J){pt.releaseProgram(J)}),f.isShaderMaterial&&pt.releaseShaderCache(f))}this.renderBufferDirect=function(f,N,J,$,K,Ht){N===null&&(N=ni);let Qt=K.isMesh&&K.matrixWorld.determinantAffine()<0,Dt=Dr(f,N,J,$,K);Et.setMaterial($,Qt);let Ot=J.index,me=1;if($.wireframe===!0){if(Ot=F.getWireframeAttribute(J),Ot===void 0)return;me=2}let He=J.drawRange,dn=J.attributes.position,ge=He.start*me,qe=(He.start+He.count)*me;Ht!==null&&(ge=Math.max(ge,Ht.start*me),qe=Math.min(qe,(Ht.start+Ht.count)*me)),Ot!==null?(ge=Math.max(ge,0),qe=Math.min(qe,Ot.count)):dn!=null&&(ge=Math.max(ge,0),qe=Math.min(qe,dn.count));let $n=qe-ge;if($n<0||$n===1/0)return;Ft.setup(K,$,Dt,J,Ot);let An,bn=lt;if(Ot!==null&&(An=b.get(Ot),bn=Kt,bn.setIndex(An)),K.isMesh)$.wireframe===!0?(Et.setLineWidth($.wireframeLinewidth*Ut()),bn.setMode(X.LINES)):bn.setMode(X.TRIANGLES);else if(K.isLine){let Si=$.linewidth;Si===void 0&&(Si=1),Et.setLineWidth(Si*Ut()),K.isLineSegments?bn.setMode(X.LINES):K.isLineLoop?bn.setMode(X.LINE_LOOP):bn.setMode(X.LINE_STRIP)}else K.isPoints?bn.setMode(X.POINTS):K.isSprite&&bn.setMode(X.TRIANGLES);if(K.isBatchedMesh)if(an.get("WEBGL_multi_draw"))bn.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let Si=K._multiDrawStarts,ie=K._multiDrawCounts,fi=K._multiDrawCount,ln=Ot?b.get(Ot).bytesPerElement:1,oe=Me.get($).currentProgram.getUniforms();for(let Ce=0;Ce<fi;Ce++)oe.setValue(X,"_gl_DrawID",Ce),bn.render(Si[Ce]/ln,ie[Ce])}else if(K.isInstancedMesh)bn.renderInstances(ge,$n,K.count);else if(J.isInstancedBufferGeometry){let Si=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,ie=Math.min(J.instanceCount,Si);bn.renderInstances(ge,$n,ie)}else bn.render(ge,$n)};function zs(f,N,J,$){W!==null&&f.isNodeMaterial&&W.setObject($,f),In===!0&&ht.setState(f,J,!1),f.transparent===!0&&f.side===ki&&f.forceSinglePass===!1?(f.side=Wi,f.needsUpdate=!0,un(f,N,$),f.side=Jr,f.needsUpdate=!0,un(f,N,$),f.side=ki):un(f,N,$)}this.compile=function(f,N,J=null){J===null&&(J=f),W!==null&&W.renderStart(f,N,J),C=tt.get(J),C.init(N),M.push(C),J.traverseVisible(function(K){K.isLight&&K.layers.test(N.layers)&&(C.pushLight(K),K.castShadow&&C.pushShadow(K))}),f!==J&&f.traverseVisible(function(K){K.isLight&&K.layers.test(N.layers)&&(C.pushLight(K),K.castShadow&&C.pushShadow(K))}),C.setupLights(),W!==null&&W.updateLights(C.state.lightsArray),Un=this.localClippingEnabled,In=ht.init(this.clippingPlanes,Un),In===!0&&ht.setGlobalState(this.clippingPlanes,N),W!==null&&Rt.render(C.state.shadowsArray,J,N);let $=new Set;return f.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Ht=K.material;if(Ht)if(Array.isArray(Ht))for(let Qt=0;Qt<Ht.length;Qt++){let Dt=Ht[Qt];zs(Dt,J,N,K),$.add(Dt)}else zs(Ht,J,N,K),$.add(Ht)}),C=M.pop(),W!==null&&W.renderEnd(),$},this.compileAsync=function(f,N,J=null){let $=this.compile(f,N,J);return new Promise(K=>{function Ht(){if($.forEach(function(Qt){let Ot=Me.get(Qt).currentProgram;(Ot===void 0||Ot.isReady())&&$.delete(Qt)}),$.size===0){K(f);return}setTimeout(Ht,10)}an.get("KHR_parallel_shader_compile")!==null?Ht():setTimeout(Ht,10)})};let ms=null;function sr(f){ms&&ms(f)}function rr(){_i.stop()}function Oi(){_i.start()}let _i=new Lp;_i.setAnimationLoop(sr),typeof self!="undefined"&&_i.setContext(self),this.setAnimationLoop=function(f){ms=f,vt.setAnimationLoop(f),f===null?_i.stop():_i.start()},vt.addEventListener("sessionstart",rr),vt.addEventListener("sessionend",Oi),this.render=function(f,N){if(N!==void 0&&N.isCamera!==!0){Ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;W!==null&&W.renderStart(f,N);let J=vt.enabled===!0&&vt.isPresenting===!0,$=B!==null&&(ct===null||J)&&B.begin(D,ct);if(f.matrixWorldAutoUpdate===!0&&f.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),vt.enabled===!0&&vt.isPresenting===!0&&(B===null||B.isCompositing()===!1)&&(vt.cameraAutoUpdate===!0&&vt.updateCamera(N),N=vt.getCamera()),f.isScene===!0&&f.onBeforeRender(D,f,N,ct),C=tt.get(f,M.length),C.init(N),C.state.textureUnits=re.getTextureUnits(),M.push(C),hn.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?pe.setFromArrayCamera(N):sn.setFromProjectionMatrix(hn,Ns,N.reversedDepth),Un=this.localClippingEnabled,In=ht.init(this.clippingPlanes,Un),I=dt.get(f,g.length),I.init(),g.push(I),this.info.render.frame++,vt.enabled===!0&&vt.isPresenting===!0){let Qt=D.xr.getDepthSensingMesh();Qt!==null&&Es(Qt,N,-1/0,D.sortObjects)}Es(f,N,0,D.sortObjects),I.finish(),W!==null&&W.updateLights(C.state.lightsArray),D.sortObjects===!0&&I.sort(ve,Fe),ii=vt.enabled===!1||vt.isPresenting===!1||vt.hasDepthSensing()===!1,ii&&O.addToRenderList(I,f),this.info.autoReset===!0&&this.info.reset(),In===!0&&ht.beginShadows();let K=C.state.shadowsArray;if(Rt.render(K,f,N),In===!0&&ht.endShadows(),($&&B.hasRenderPass())===!1){let Qt=I.opaque,Dt=I.transmissive;if(C.setupLights(),N.isArrayCamera){let Ot=N.cameras;if(Dt.length>0)for(let me=0,He=Ot.length;me<He;me++){let dn=Ot[me];As(Qt,Dt,f,dn)}ii&&O.render(f);for(let me=0,He=Ot.length;me<He;me++){let dn=Ot[me];gs(I,f,dn,dn.viewport)}}else Dt.length>0&&As(Qt,Dt,f,N),ii&&O.render(f),gs(I,f,N)}ct!==null&&q===0&&(re.updateMultisampleRenderTarget(ct),re.updateRenderTargetMipmap(ct)),$&&B.end(D),f.isScene===!0&&f.onAfterRender(D,f,N),Ft.resetDefaultState(),Y=-1,L=null,M.pop(),M.length>0?(C=M[M.length-1],re.setTextureUnits(C.state.textureUnits),In===!0&&ht.setGlobalState(D.clippingPlanes,C.state.camera)):C=null,g.pop(),g.length>0?I=g[g.length-1]:I=null,W!==null&&W.renderEnd()};function Es(f,N,J,$){if(f.visible===!1)return;if(f.layers.test(N.layers)){if(f.isGroup)J=f.renderOrder;else if(f.isLOD)f.autoUpdate===!0&&f.update(N);else if(f.isLight)C.pushLight(f),f.castShadow&&C.pushShadow(f);else if(f.isSprite){let Qt=N.isArrayCamera?pe:sn;if(!f.frustumCulled||f.intersectsFrustum(Qt)){$&&Xn.setFromMatrixPosition(f.matrixWorld).applyMatrix4(hn);let Dt=Z.update(f),Ot=f.material;Ot.visible&&I.push(f,Dt,Ot,J,Xn.z,null,N)}}else if(f.isMesh||f.isLine||f.isPoints){let Qt=N.isArrayCamera?pe:sn;if(!f.frustumCulled||f.intersectsFrustum(Qt)){let Dt=Z.update(f),Ot=f.material;if($&&(f.boundingSphere!==void 0?(f.boundingSphere===null&&f.computeBoundingSphere(),Xn.copy(f.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),Xn.copy(Dt.boundingSphere.center)),Xn.applyMatrix4(f.matrixWorld).applyMatrix4(hn)),Array.isArray(Ot)){let me=Dt.groups;for(let He=0,dn=me.length;He<dn;He++){let ge=me[He],qe=Ot[ge.materialIndex];qe&&qe.visible&&I.push(f,Dt,qe,J,Xn.z,ge,N)}}else Ot.visible&&I.push(f,Dt,Ot,J,Xn.z,null,N)}}}let Ht=f.children;for(let Qt=0,Dt=Ht.length;Qt<Dt;Qt++)Es(Ht[Qt],N,J,$)}function gs(f,N,J,$){let{opaque:K,transmissive:Ht,transparent:Qt}=f;C.setupLightsView(J),In===!0&&ht.setGlobalState(D.clippingPlanes,J),$&&Et.viewport(ot.copy($)),K.length>0&&xs(K,N,J),Ht.length>0&&xs(Ht,N,J),Qt.length>0&&xs(Qt,N,J),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function As(f,N,J,$){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[$.id]===void 0){let ge=an.has("EXT_color_buffer_half_float")||an.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[$.id]=new ri(1,1,{generateMipmaps:!0,type:ge?ui:ts,minFilter:tr,samples:Math.max(4,xn.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:vn.workingColorSpace})}let Ht=C.state.transmissionRenderTarget[$.id],Qt=$.viewport||ot;Ht.setSize(Qt.z*D.transmissionResolutionScale,Qt.w*D.transmissionResolutionScale);let Dt=D.getRenderTarget(),Ot=D.getActiveCubeFace(),me=D.getActiveMipmapLevel();D.setRenderTarget(Ht),D.getClearColor(Q),Tt=D.getClearAlpha(),Tt<1&&D.setClearColor(16777215,.5),D.clear(),ii&&O.render(J);let He=D.toneMapping;D.toneMapping=cr;let dn=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),C.setupLightsView($),In===!0&&ht.setGlobalState(D.clippingPlanes,$),xs(f,J,$),re.updateMultisampleRenderTarget(Ht),re.updateRenderTargetMipmap(Ht),an.has("WEBGL_multisampled_render_to_texture")===!1){let ge=!1;for(let qe=0,$n=N.length;qe<$n;qe++){let An=N[qe],{object:bn,geometry:Si,material:ie,group:fi}=An;if(ie.side===ki&&bn.layers.test($.layers)){let ln=ie.side;ie.side=Wi,ie.needsUpdate=!0,Cs(bn,J,$,Si,ie,fi),ie.side=ln,ie.needsUpdate=!0,ge=!0}}ge===!0&&(re.updateMultisampleRenderTarget(Ht),re.updateRenderTargetMipmap(Ht))}D.setRenderTarget(Dt,Ot,me),D.setClearColor(Q,Tt),dn!==void 0&&($.viewport=dn),D.toneMapping=He}function xs(f,N,J){let $=N.isScene===!0?N.overrideMaterial:null;for(let K=0,Ht=f.length;K<Ht;K++){let Qt=f[K],{object:Dt,geometry:Ot,group:me}=Qt,He=Qt.material;He.allowOverride===!0&&$!==null&&(He=$),Dt.layers.test(J.layers)&&Cs(Dt,N,J,Ot,He,me)}}function Cs(f,N,J,$,K,Ht){W!==null&&K.isNodeMaterial&&W.setObject(f,K),f.onBeforeRender(D,N,J,$,K,Ht),f.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,f.matrixWorld),f.normalMatrix.getNormalMatrix(f.modelViewMatrix),K.onBeforeRender(D,N,J,$,f,Ht),K.transparent===!0&&K.side===ki&&K.forceSinglePass===!1?(K.side=Wi,K.needsUpdate=!0,D.renderBufferDirect(J,N,$,K,f,Ht),K.side=Jr,K.needsUpdate=!0,D.renderBufferDirect(J,N,$,K,f,Ht),K.side=ki):D.renderBufferDirect(J,N,$,K,f,Ht),f.onAfterRender(D,N,J,$,K,Ht)}function us(f){let N=0;for(let J of f)J.texture!==null&&N++;return N}function un(f,N,J){N.isScene!==!0&&(N=ni);let $=Me.get(f),K=C.state.lights,Ht=C.state.shadowsArray,Qt=K.state.version,Dt=pt.getParameters(f,K.state,Ht,N,J,C.state.lightProbeGridArray),Ot=pt.getProgramCacheKey(Dt),me=$.programs;$.environment=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?N.environment:null,$.fog=N.fog;let He=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap;$.envMap=T.get(f.envMap||$.environment,He),$.envMapRotation=$.environment!==null&&f.envMap===null?N.environmentRotation:f.envMapRotation,me===void 0&&(f.addEventListener("dispose",cn),me=new Map,$.programs=me,$.programVariants=new Map);let dn=me.get(Ot);if(dn!==void 0){if($.currentProgram===dn&&$.lightsStateVersion===Qt)return Yn(f,Dt),dn}else Dt.uniforms=pt.getUniforms(f),W!==null&&f.isNodeMaterial&&W.build(f,J,Dt),f.onBeforeCompile(Dt,D),dn=pt.acquireProgram(Dt,Ot),me.set(Ot,dn),$.uniforms=Dt.uniforms;let ge=$.uniforms;return(!f.isShaderMaterial&&!f.isRawShaderMaterial||f.clipping===!0)&&(ge.clippingPlanes=ht.uniform),Yn(f,Dt),$.needsLights=Lr(f),$.lightsStateVersion=Qt,$.needsLights&&(ge.ambientLightColor.value=K.state.ambient,ge.lightProbe.value=K.state.probe,ge.sunLights.value=K.state.sun,ge.sunLightShadows.value=K.state.sunShadow,ge.directionalLights.value=K.state.directional,ge.directionalLightShadows.value=K.state.directionalShadow,ge.spotLights.value=K.state.spot,ge.spotLightShadows.value=K.state.spotShadow,ge.rectAreaLights.value=K.state.rectArea,ge.ltc_1.value=K.state.rectAreaLTC1,ge.ltc_2.value=K.state.rectAreaLTC2,ge.pointLights.value=K.state.point,ge.pointLightShadows.value=K.state.pointShadow,ge.hemisphereLights.value=K.state.hemi,ge.sunShadowMatrix.value=K.state.sunShadowMatrix,ge.sunShadowCascade.value=K.state.sunShadowCascade,ge.directionalShadowMatrix.value=K.state.directionalShadowMatrix,ge.spotLightMatrix.value=K.state.spotLightMatrix,ge.spotLightMap.value=K.state.spotLightMap,ge.pointShadowMatrix.value=K.state.pointShadowMatrix),$.numLightProbeGrids=us(C.state.lightProbeGridArray),$.currentProgram=dn,$.uniformsList=null,dn}function Fn(f,N,J,$,K){let Ht=Me.get(f),Qt=Ht.currentProgram.id+","+$+","+K,Dt=Ht.programVariants.get(Qt);return Dt===void 0?(Dt=un(f,N,J),Ht.programVariants.set(Qt,Dt)):(Ht.currentProgram=Dt,Ht.uniformsList=null,Ht.outputColorSpace=$,Ht.toneMapping=K),Dt}function _s(f){if(f.uniformsList===null){let N=f.currentProgram.getUniforms();f.uniformsList=_a.seqWithValue(N.seq,f.uniforms)}return f.uniformsList}function Yn(f,N){let J=Me.get(f);J.outputColorSpace=N.outputColorSpace,J.batching=N.batching,J.batchingColor=N.batchingColor,J.instancing=N.instancing,J.instancingColor=N.instancingColor,J.instancingMorph=N.instancingMorph,J.skinning=N.skinning,J.morphTargets=N.morphTargets,J.morphNormals=N.morphNormals,J.morphColors=N.morphColors,J.morphTargetsCount=N.morphTargetsCount,J.numClippingPlanes=N.numClippingPlanes,J.numIntersection=N.numClipIntersection,J.vertexAlphas=N.vertexAlphas,J.vertexTangents=N.vertexTangents,J.toneMapping=N.toneMapping}function Dr(f,N,J,$,K){N.isScene!==!0&&(N=ni),re.resetTextureUnits();let Ht=N.fog,Qt=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?N.environment:null,Dt=ct===null?D.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:vn.workingColorSpace,Ot=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,me=T.get($.envMap||Qt,Ot),He=$.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,dn=!!J.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),ge=!!J.morphAttributes.position,qe=!!J.morphAttributes.normal,$n=!!J.morphAttributes.color,An=cr;$.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(An=D.toneMapping);let bn=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Si=bn!==void 0?bn.length:0,ie=Me.get($),fi=C.state.lights;if(In===!0&&(Un===!0||f!==L)){let Zn=f===L&&$.id===Y;ht.setState($,f,Zn)}let ln=!1,oe=!1;$.version===ie.__version?ie.needsLights&&ie.lightsStateVersion!==fi.state.version||K.isBatchedMesh&&ie.batching===!1||!K.isBatchedMesh&&ie.batching===!0||K.isBatchedMesh&&ie.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&ie.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&ie.instancing===!1||!K.isInstancedMesh&&ie.instancing===!0||K.isSkinnedMesh&&ie.skinning===!1||!K.isSkinnedMesh&&ie.skinning===!0||K.isInstancedMesh&&ie.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&ie.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&ie.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&ie.instancingMorph===!1&&K.morphTexture!==null||ie.envMap!==me||$.fog===!0&&ie.fog!==Ht||ie.numClippingPlanes!==void 0&&(ie.numClippingPlanes!==ht.numPlanes||ie.numIntersection!==ht.numIntersection)||ie.vertexAlphas!==He||ie.vertexTangents!==dn||ie.morphTargets!==ge||ie.morphNormals!==qe||ie.morphColors!==$n||ie.morphTargetsCount!==Si||ie.numLightProbeGrids!==us(C.state.lightProbeGridArray)?ln=!0:(ie.outputColorSpace!==Dt||ie.toneMapping!==An)&&(oe=!0):(ln=!0,ie.__version=$.version);let Ce=ie.currentProgram;(ln===!0||oe===!0)&&(Ce=oe===!0?Fn($,N,K,Dt,An):un($,N,K),W&&$.isNodeMaterial&&W.onUpdateProgram($,Ce,ie));let ze=!1,kn=!1,jn=!1,ye=Ce.getUniforms(),li=ie.uniforms;if(Et.useProgram(Ce.program)&&(ze=!0,kn=!0,jn=!0),$.id!==Y&&(Y=$.id,kn=!0),ze||L!==f){Et.buffers.depth.getReversed()&&f.reversedDepth!==!0&&(f._reversedDepth=!0,f.updateProjectionMatrix()),ye.setValue(X,"projectionMatrix",f.projectionMatrix),ye.setValue(X,"viewMatrix",f.matrixWorldInverse);let vi=ye.map.cameraPosition;vi!==void 0&&vi.setValue(X,ti.setFromMatrixPosition(f.matrixWorld)),xn.logarithmicDepthBuffer&&ye.setValue(X,"logDepthBufFC",2/(Math.log(f.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&ye.setValue(X,"isOrthographic",f.isOrthographicCamera===!0),L!==f&&(L=f,kn=!0,jn=!0)}if(ie.needsLights&&(fi.state.sunShadowMap.length>0&&ye.setValue(X,"sunShadowMap",fi.state.sunShadowMap,re),fi.state.directionalShadowMap.length>0&&ye.setValue(X,"directionalShadowMap",fi.state.directionalShadowMap,re),fi.state.spotShadowMap.length>0&&ye.setValue(X,"spotShadowMap",fi.state.spotShadowMap,re),fi.state.pointShadowMap.length>0&&ye.setValue(X,"pointShadowMap",fi.state.pointShadowMap,re)),K.isSkinnedMesh){ye.setOptional(X,K,"bindMatrix"),ye.setOptional(X,K,"bindMatrixInverse");let Zn=K.skeleton;Zn&&(Zn.boneTexture===null&&Zn.computeBoneTexture(),ye.setValue(X,"boneTexture",Zn.boneTexture,re))}K.isBatchedMesh&&(ye.setOptional(X,K,"batchingTexture"),ye.setValue(X,"batchingTexture",K._matricesTexture,re),ye.setOptional(X,K,"batchingIdTexture"),ye.setValue(X,"batchingIdTexture",K._indirectTexture,re),ye.setOptional(X,K,"batchingColorTexture"),K._colorsTexture!==null&&ye.setValue(X,"batchingColorTexture",K._colorsTexture,re));let Xi=J.morphAttributes;if((Xi.position!==void 0||Xi.normal!==void 0||Xi.color!==void 0)&&mt.update(K,J,Ce),(kn||ie.receiveShadow!==K.receiveShadow)&&(ie.receiveShadow=K.receiveShadow,ye.setValue(X,"receiveShadow",K.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&N.environment!==null&&(li.envMapIntensity.value=N.environmentIntensity),li.dfgLUT!==void 0&&(li.dfgLUT.value=ty()),kn){if(ye.setValue(X,"toneMappingExposure",D.toneMappingExposure),ie.needsLights&&$e(li,jn),Ht&&$.fog===!0&&at.refreshFogUniforms(li,Ht),at.refreshMaterialUniforms(li,$,bt,ue,C.state.transmissionRenderTarget[f.id]),ie.needsLights&&ie.numLightProbeGrids>0){let Zn=v,vi=0;for(let vs of C.state.lightProbeGridArray)vs.texture!==null&&(Zn.textures[vi]=vs.texture,Zn.min[vi]=vs.boundingBox.min,Zn.max[vi]=vs.boundingBox.max,Zn.resolution[vi]=vs.resolution,vi++);for(let vs in Zn)Zn[vs].length=vi;li.probesSH.value=Zn.textures,li.probesMin.value=Zn.min,li.probesMax.value=Zn.max,li.probesResolution.value=Zn.resolution}_a.upload(X,_s(ie),li,re)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(_a.upload(X,_s(ie),li,re),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&ye.setValue(X,"center",K.center),ye.setValue(X,"modelViewMatrix",K.modelViewMatrix),ye.setValue(X,"normalMatrix",K.normalMatrix),ye.setValue(X,"modelMatrix",K.matrixWorld),$.uniformsGroups!==void 0){let Zn=$.uniformsGroups;for(let vi=0,vs=Zn.length;vi<vs;vi++){let wa=Zn[vi];ne.update(wa,Ce),ne.bind(wa,Ce)}}return Ce}function $e(f,N){f.ambientLightColor.needsUpdate=N,f.lightProbe.needsUpdate=N,f.sunLights.needsUpdate=N,f.sunLightShadows.needsUpdate=N,f.directionalLights.needsUpdate=N,f.directionalLightShadows.needsUpdate=N,f.pointLights.needsUpdate=N,f.pointLightShadows.needsUpdate=N,f.spotLights.needsUpdate=N,f.spotLightShadows.needsUpdate=N,f.rectAreaLights.needsUpdate=N,f.hemisphereLights.needsUpdate=N}function Lr(f){return f.isMeshLambertMaterial||f.isMeshToonMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isShadowMaterial||f.isShaderMaterial&&f.lights===!0}this.getActiveCubeFace=function(){return ut},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return ct},this.setRenderTargetTextures=function(f,N,J){let $=Me.get(f);$.__autoAllocateDepthBuffer=f.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Me.get(f.texture).__webglTexture=N,Me.get(f.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:J,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(f,N){let J=Me.get(f);J.__webglFramebuffer=N,J.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(f,N=0,J=0){ct=f,ut=N,q=J;let $=null,K=!1,Ht=!1;if(f){let Dt=Me.get(f);if(Dt.__useDefaultFramebuffer!==void 0){Et.bindFramebuffer(X.FRAMEBUFFER,Dt.__webglFramebuffer),ot.copy(f.viewport),St.copy(f.scissor),jt=f.scissorTest,Et.viewport(ot),Et.scissor(St),Et.setScissorTest(jt),Y=-1;return}else if(Dt.__webglFramebuffer===void 0)re.setupRenderTarget(f);else if(Dt.__hasExternalTextures)re.rebindTextures(f,Me.get(f.texture).__webglTexture,Me.get(f.depthTexture).__webglTexture);else if(f.depthBuffer){let He=f.depthTexture;if(Dt.__boundDepthTexture!==He){if(He!==null&&Me.has(He)&&(f.width!==He.image.width||f.height!==He.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");re.setupDepthRenderbuffer(f)}}let Ot=f.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(Ht=!0);let me=Me.get(f).__webglFramebuffer;f.isWebGLCubeRenderTarget?(Array.isArray(me[N])?$=me[N][J]:$=me[N],K=!0):f.samples>0&&re.useMultisampledRTT(f)===!1?$=Me.get(f).__webglMultisampledFramebuffer:Array.isArray(me)?$=me[J]:$=me,ot.copy(f.viewport),St.copy(f.scissor),jt=f.scissorTest}else ot.copy(ce).multiplyScalar(bt).floor(),St.copy(Ve).multiplyScalar(bt).floor(),jt=tn;if(J!==0&&($=et),Et.bindFramebuffer(X.FRAMEBUFFER,$)&&Et.drawBuffers(f,$),Et.viewport(ot),Et.scissor(St),Et.setScissorTest(jt),K){let Dt=Me.get(f.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+N,Dt.__webglTexture,J)}else if(Ht){let Dt=N;for(let Ot=0;Ot<f.textures.length;Ot++){let me=Me.get(f.textures[Ot]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+Ot,me.__webglTexture,J,Dt)}}else if(f!==null&&J!==0){let Dt=Me.get(f.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Dt.__webglTexture,J)}Y=-1};function Rs(f){let N=Me.get(f);return(N.__readFormat!==f.format||N.__readType!==f.type)&&(N.__readFormat=f.format,N.__readType=f.type,N.__formatReadable=xn.textureFormatReadable(f.format),N.__typeReadable=xn.textureTypeReadable(f.type)),N}this.readRenderTargetPixels=function(f,N,J,$,K,Ht,Qt,Dt=0){if(!(f&&f.isWebGLRenderTarget)){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=Me.get(f).__webglFramebuffer;if(f.isWebGLCubeRenderTarget&&Qt!==void 0&&(Ot=Ot[Qt],Array.isArray(Ot)&&(Ot=Ot[0])),Ot){Et.bindFramebuffer(X.FRAMEBUFFER,Ot);try{let me=f.textures[Dt],He=me.format,dn=me.type;f.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Dt);let ge=Rs(me);if(ge.__formatReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ge.__typeReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=f.width-$&&J>=0&&J<=f.height-K&&X.readPixels(N,J,$,K,It.convert(He),It.convert(dn),Ht)}finally{let me=ct!==null?Me.get(ct).__webglFramebuffer:null;Et.bindFramebuffer(X.FRAMEBUFFER,me)}}},this.readRenderTargetPixelsAsync=async function(f,N,J,$,K,Ht,Qt,Dt=0){if(!(f&&f.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=Me.get(f).__webglFramebuffer;if(f.isWebGLCubeRenderTarget&&Qt!==void 0&&(Ot=Ot[Qt],Array.isArray(Ot)&&(Ot=Ot[0])),Ot)if(N>=0&&N<=f.width-$&&J>=0&&J<=f.height-K){Et.bindFramebuffer(X.FRAMEBUFFER,Ot);let me=f.textures[Dt],He=me.format,dn=me.type;f.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Dt);let ge=Rs(me);if(ge.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ge.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qe=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,qe),X.bufferData(X.PIXEL_PACK_BUFFER,Ht.byteLength,X.STREAM_READ),X.readPixels(N,J,$,K,It.convert(He),It.convert(dn),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null);let $n=ct!==null?Me.get(ct).__webglFramebuffer:null;Et.bindFramebuffer(X.FRAMEBUFFER,$n);let An=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await op(X,An,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,qe),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Ht),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(qe),X.deleteSync(An),Ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(f,N=null,J=0){let $=Math.pow(2,-J),K=Math.floor(f.image.width*$),Ht=Math.floor(f.image.height*$),Qt=N!==null?N.x:0,Dt=N!==null?N.y:0;re.setTexture2D(f,0),X.copyTexSubImage2D(X.TEXTURE_2D,J,0,0,Qt,Dt,K,Ht),Et.unbindTexture()},this.copyTextureToTexture=function(f,N,J=null,$=null,K=0,Ht=0){let Qt,Dt,Ot,me,He,dn,ge,qe,$n,An=f.isCompressedTexture?f.mipmaps[Ht]:f.image;if(J!==null)Qt=J.max.x-J.min.x,Dt=J.max.y-J.min.y,Ot=J.isBox3?J.max.z-J.min.z:1,me=J.min.x,He=J.min.y,dn=J.isBox3?J.min.z:0;else{let ye=Math.pow(2,-K);Qt=Math.floor(An.width*ye),Dt=Math.floor(An.height*ye),f.isDataArrayTexture?Ot=An.depth:f.isData3DTexture?Ot=Math.floor(An.depth*ye):Ot=1,me=0,He=0,dn=0}$!==null?(ge=$.x,qe=$.y,$n=$.z):(ge=0,qe=0,$n=0);let bn=It.convert(N.format),Si=It.convert(N.type),ie;N.isData3DTexture?(re.setTexture3D(N,0),ie=X.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(re.setTexture2DArray(N,0),ie=X.TEXTURE_2D_ARRAY):(re.setTexture2D(N,0),ie=X.TEXTURE_2D),Et.activeTexture(X.TEXTURE0),Et.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,N.flipY),Et.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),Et.pixelStorei(X.UNPACK_ALIGNMENT,N.unpackAlignment);let fi=Et.getParameter(X.UNPACK_ROW_LENGTH),ln=Et.getParameter(X.UNPACK_IMAGE_HEIGHT),oe=Et.getParameter(X.UNPACK_SKIP_PIXELS),Ce=Et.getParameter(X.UNPACK_SKIP_ROWS),ze=Et.getParameter(X.UNPACK_SKIP_IMAGES);Et.pixelStorei(X.UNPACK_ROW_LENGTH,An.width),Et.pixelStorei(X.UNPACK_IMAGE_HEIGHT,An.height),Et.pixelStorei(X.UNPACK_SKIP_PIXELS,me),Et.pixelStorei(X.UNPACK_SKIP_ROWS,He),Et.pixelStorei(X.UNPACK_SKIP_IMAGES,dn);let kn=f.isDataArrayTexture||f.isData3DTexture,jn=N.isDataArrayTexture||N.isData3DTexture;if(f.isDepthTexture){let ye=Me.get(f),li=Me.get(N),Xi=Me.get(ye.__renderTarget),Zn=Me.get(li.__renderTarget);Et.bindFramebuffer(X.READ_FRAMEBUFFER,Xi.__webglFramebuffer),Et.bindFramebuffer(X.DRAW_FRAMEBUFFER,Zn.__webglFramebuffer);for(let vi=0;vi<Ot;vi++)kn&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Me.get(f).__webglTexture,K,dn+vi),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Me.get(N).__webglTexture,Ht,$n+vi)),X.blitFramebuffer(me,He,me+Qt,He+Dt,ge,qe,ge+Qt,qe+Dt,X.DEPTH_BUFFER_BIT,X.NEAREST);Et.bindFramebuffer(X.READ_FRAMEBUFFER,null),Et.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(K!==0||f.isRenderTargetTexture||Me.has(f)){let ye=Me.get(f),li=Me.get(N);Et.bindFramebuffer(X.READ_FRAMEBUFFER,z),Et.bindFramebuffer(X.DRAW_FRAMEBUFFER,nt);for(let Xi=0;Xi<Ot;Xi++)kn?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,ye.__webglTexture,K,dn+Xi):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,ye.__webglTexture,K),jn?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,li.__webglTexture,Ht,$n+Xi):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,li.__webglTexture,Ht),K!==0?X.blitFramebuffer(me,He,me+Qt,He+Dt,ge,qe,ge+Qt,qe+Dt,X.COLOR_BUFFER_BIT,X.NEAREST):jn?X.copyTexSubImage3D(ie,Ht,ge,qe,$n+Xi,me,He,Qt,Dt):X.copyTexSubImage2D(ie,Ht,ge,qe,me,He,Qt,Dt);Et.bindFramebuffer(X.READ_FRAMEBUFFER,null),Et.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else jn?f.isDataTexture||f.isData3DTexture?X.texSubImage3D(ie,Ht,ge,qe,$n,Qt,Dt,Ot,bn,Si,An.data):N.isCompressedArrayTexture?X.compressedTexSubImage3D(ie,Ht,ge,qe,$n,Qt,Dt,Ot,bn,An.data):X.texSubImage3D(ie,Ht,ge,qe,$n,Qt,Dt,Ot,bn,Si,An):f.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,Ht,ge,qe,Qt,Dt,bn,Si,An.data):f.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,Ht,ge,qe,An.width,An.height,bn,An.data):X.texSubImage2D(X.TEXTURE_2D,Ht,ge,qe,Qt,Dt,bn,Si,An);Et.pixelStorei(X.UNPACK_ROW_LENGTH,fi),Et.pixelStorei(X.UNPACK_IMAGE_HEIGHT,ln),Et.pixelStorei(X.UNPACK_SKIP_PIXELS,oe),Et.pixelStorei(X.UNPACK_SKIP_ROWS,Ce),Et.pixelStorei(X.UNPACK_SKIP_IMAGES,ze),Ht===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&X.generateMipmap(ie),Et.unbindTexture()},this.initRenderTarget=function(f){Me.get(f).__webglFramebuffer===void 0&&re.setupRenderTarget(f)},this.initTexture=function(f){f.isCubeTexture?re.setTextureCube(f,0):f.isData3DTexture?re.setTexture3D(f,0):f.isDataArrayTexture||f.isCompressedArrayTexture?re.setTexture2DArray(f,0):re.setTexture2D(f,0),Et.unbindTexture()},this.resetState=function(){ut=0,q=0,ct=null,Et.reset(),Ft.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ns}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=vn._getDrawingBufferColorSpace(t),e.unpackColorSpace=vn._getUnpackColorSpace()}};var Wp={type:"change"},Ld={type:"start"},qp={type:"end"},Xh=new Vr,Xp=new rs,ey=Math.cos(70*di.DEG2RAD),Ui=new R,ps=2*Math.PI,Hn={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Dd=1e-6,qh=class extends dl{constructor(t,e=null){super(t,e),this.state=Hn.NONE,this.target=new R,this.cursor=new R,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Zr.ROTATE,MIDDLE:Zr.DOLLY,RIGHT:Zr.PAN},this.touches={ONE:Kr.ROTATE,TWO:Kr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new R,this._lastQuaternion=new Ei,this._lastTargetPosition=new R,this._quat=new Ei().setFromUnitVectors(t.up,new R(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ar,this._sphericalDelta=new Ar,this._scale=1,this._panOffset=new R,this._rotateStart=new ee,this._rotateEnd=new ee,this._rotateDelta=new ee,this._panStart=new ee,this._panEnd=new ee,this._panDelta=new ee,this._dollyStart=new ee,this._dollyEnd=new ee,this._dollyDelta=new ee,this._dollyDirection=new R,this._mouse=new ee,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=iy.bind(this),this._onPointerDown=ny.bind(this),this._onPointerUp=sy.bind(this),this._onContextMenu=uy.bind(this),this._onMouseWheel=ay.bind(this),this._onKeyDown=ly.bind(this),this._onTouchStart=cy.bind(this),this._onTouchMove=hy.bind(this),this._onMouseDown=ry.bind(this),this._onMouseMove=oy.bind(this),this._interceptControlDown=dy.bind(this),this._interceptControlUp=fy.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Hn.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Wp),this.update(),this.state=Hn.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Ui.copy(e).sub(this.target),Ui.applyQuaternion(this._quat),this._spherical.setFromVector3(Ui),this.autoRotate&&this.state===Hn.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=ps:n>Math.PI&&(n-=ps),s<-Math.PI?s+=ps:s>Math.PI&&(s-=ps),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Ui.setFromSpherical(this._spherical),Ui.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ui),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Ui.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new R(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new R(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=Ui.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Xh.origin.copy(this.object.position),Xh.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Xh.direction))<ey?this.object.lookAt(this.target):(Xp.setFromNormalAndCoplanarPoint(this.object.up,this.target),Xh.intersectPlane(Xp,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Dd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Dd||this._lastTargetPosition.distanceToSquared(this.target)>Dd?(this.dispatchEvent(Wp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?ps/60*this.autoRotateSpeed*t:ps/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ui.setFromMatrixColumn(e,0),Ui.multiplyScalar(-t),this._panOffset.add(Ui)}_panUp(t,e){this.screenSpacePanning===!0?Ui.setFromMatrixColumn(e,1):(Ui.setFromMatrixColumn(e,0),Ui.crossVectors(this.object.up,Ui)),Ui.multiplyScalar(t),this._panOffset.add(Ui)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Ui.copy(s).sub(this.target);let r=Ui.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(ps*this._rotateDelta.x/e.clientHeight),this._rotateUp(ps*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(ps*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-ps*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(ps*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-ps*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(ps*this._rotateDelta.x/e.clientHeight),this._rotateUp(ps*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new ee,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function ny(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function iy(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function sy(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(qp),this.state=Hn.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function ry(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Zr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Hn.DOLLY;break;case Zr.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Hn.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Hn.ROTATE}break;case Zr.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Hn.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Hn.PAN}break;default:this.state=Hn.NONE}this.state!==Hn.NONE&&this.dispatchEvent(Ld)}function oy(i){switch(this.state){case Hn.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Hn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Hn.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function ay(i){this.enabled===!1||this.enableZoom===!1||this.state!==Hn.NONE||(i.preventDefault(),this.dispatchEvent(Ld),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(qp))}function ly(i){this.enabled!==!1&&this._handleKeyDown(i)}function cy(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Kr.ROTATE:if(this.enableRotate===!1){this.state=Hn.NONE;break}this._handleTouchStartRotate(i),this.state=Hn.TOUCH_ROTATE;break;case Kr.PAN:if(this.enablePan===!1){this.state=Hn.NONE;break}this._handleTouchStartPan(i),this.state=Hn.TOUCH_PAN;break;default:this.state=Hn.NONE}break;case 2:switch(this.touches.TWO){case Kr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Hn.TOUCH_DOLLY_PAN;break;case Kr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Hn.TOUCH_DOLLY_ROTATE;break;default:this.state=Hn.NONE}break;default:this.state=Hn.NONE}this.state!==Hn.NONE&&this.dispatchEvent(Ld)}function hy(i){switch(this._trackPointer(i),this.state){case Hn.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Hn.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Hn.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Hn.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Hn.NONE}}function uy(i){this.enabled!==!1&&i.preventDefault()}function dy(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function fy(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ll(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Vn;c.morphTargetsRelative=a;let l=0;for(let h=0;h<i.length;++h){let m=i[h],d=0,u=0;if(e!==(m.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let _ in m.attributes){if(!n.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+_+'" attribute exists among all geometries, or in none of them.'),null;r[_]===void 0&&(r[_]=[]),r[_].push(m.attributes[_]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==m.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let _ in m.morphAttributes){if(!s.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(m.morphAttributes[_].length!==i[0].morphAttributes[_].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+_+'" morph attribute.'),null;o[_]===void 0&&(o[_]=[]),o[_].push(m.morphAttributes[_]),u++}if(u!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let _;if(e)_=m.index.count;else if(m.attributes.position!==void 0)_=m.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,_,h),l+=_}}if(e){let h=0,m=[];for(let d=0;d<i.length;++d){let u=i[d].index;for(let _=0;_<u.count;++_)m.push(u.getX(_)+h);h+=i[d].attributes.position.count}c.setIndex(m)}for(let h in r){let m=Yp(r[h]);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,m)}for(let h in o){let m=o[h][0].length;if(m!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<m;++d){let u=[];for(let S=0;S<o[h].length;++S)u.push(o[h][S][d]);let _=Yp(u);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(_)}}}return c}function Yp(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new fs(o,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let m=c/e;for(let d=0,u=h.count;d<u;d++)for(let _=0;_<e;_++){let S=h.getComponent(d,_);a.setComponent(d+m,_,S)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function dr(i){let t=Math.sin(i*127.1+311.7)*43758.5453;return t-Math.floor(t)}function to(i){let t=i>>>0||1;return()=>(t=t*16807%2147483647)/2147483647}function Nl(i,t,e,n){let s=i.attributes.position.count,r=new Float32Array(s*3),o=i.attributes.position;for(let a=0;a<s;a++){let c=1+(dr(a*3.1+n+o.getY(a)*7)-.5)*e;r[a*3]=t.r*c,r[a*3+1]=t.g*c,r[a*3+2]=t.b*c}return i.setAttribute("color",new je(r,3)),i}function yo(i){let t=i.index?i.toNonIndexed():i;return t.attributes.uv||t.setAttribute("uv",new je(new Float32Array(t.attributes.position.count*2),2)),t}function Nd(i){let t=to(i*977+13),e=[],n=new Pn(.018,.03,.22,6,1);n.translate(0,.11,0),e.push(Nl(yo(n),new Nt("#4A3A2E"),.2,i));let s=8;for(let o=0;o<s;o++){let a=o/(s-1),c=.27*(1-a*.86)*(.9+t()*.2),l=.2*(1-a*.35),h=new uo(c,l,11,2,!0),m=h.attributes.position;for(let u=0;u<m.count;u++){let _=m.getY(u);if(_<l/2-.001){let S=m.getX(u),x=m.getZ(u),p=Math.atan2(x,S),y=1+(dr(p*5.3+o*17+i)-.5)*.45;m.setX(u,S*y),m.setZ(u,x*y),m.setY(u,_-(_<-l/2+.001?.035*y:0))}}h.rotateY(t()*6.28),h.translate((t()-.5)*.01,.16+a*.72+l/2,(t()-.5)*.01),h.computeVertexNormals();let d=new Nt("#2E4536").lerp(new Nt("#3D5A45"),a*.6);e.push(Nl(yo(h),d,.22,i+o))}let r=Ll(e);return r.computeBoundingSphere(),r}function Zp(i){let t=to(i*31+7),e=[],n=new Pn(.022,.04,.78,7,14);n.translate(0,.39,0);let s=n.attributes.position,r=[];for(let o=0;o<s.count;o++){let a=s.getY(o),c=Math.atan2(s.getZ(o),s.getX(o)),h=dr(Math.floor(a*26)*3.7+Math.floor((c+3.2)*1.4)*11+i)>.8||a<.05?.16:.9+dr(o+i)*.06;r.push(h,h*.985,h*.96)}n.setAttribute("color",new je(r,3)),e.push(yo(n));for(let o=0;o<3;o++){let a=new Pn(.006,.012,.28,5,1);a.translate(0,.14,0),a.rotateZ(.7+t()*.3),a.rotateY(o*2.1+t()),a.translate(0,.42+o*.1,0),e.push(Nl(yo(a),new Nt("#D9D4CA"),.2,i+o))}return Ll(e)}function Yh(i,t,e,n,s){let r=to(i*53+3),o=[];for(let a=0;a<t;a++){let c=new ca(n*(.7+r()*.45),1),l=c.attributes.position;for(let d=0;d<l.count;d++){let u=1+(dr(l.getX(d)*13+l.getY(d)*7+l.getZ(d)*5+a+i)-.5)*.35;l.setXYZ(d,l.getX(d)*u,l.getY(d)*u*.9,l.getZ(d)*u)}let h=r()*6.28,m=e*Math.sqrt(r());c.translate(Math.cos(h)*m,s+r()*e*1.3,Math.sin(h)*m),c.computeVertexNormals(),o.push(Nl(yo(c),new Nt(1,1,1),.25,i+a))}return Ll(o)}function Kp(){let i=new zi(.075,.2,1,3),t=i.attributes.position;for(let e=0;e<t.count;e++){let n=(t.getY(e)+.1)/.2;t.setX(e,t.getX(e)*(1-n*.85)),t.setZ(e,n*n*.05),t.setY(e,n*.2)}return i.computeVertexNormals(),i}function Ud(i,t,e,n,s){let r=[],o=[],a=to(n);for(let l=0;l<=s;l++){let h=l/s*Math.PI*2,m=Math.sin(h*3+n)*.5+Math.sin(h*7.3+n*2)*.3,d=(l%2?.35:1)*(.6+a()*.6),u=t+m*e+d*e*.9,_=Math.cos(h)*i,S=Math.sin(h)*i;r.push(_,-4,S,_,u,S)}for(let l=0;l<s;l++){let h=l*2;o.push(h,h+1,h+2,h+1,h+3,h+2)}let c=new Vn;return c.setAttribute("position",new je(r,3)),c.setIndex(o),c.computeVertexNormals(),c}function Jp(i){let t=to(i*71+5),e=[],n=new R(0,1,0),s=new Nt("#E4E8EC"),r=new Nt("#6E655E"),o=new Nt("#F4F6F8"),a=(l,h,m,d,u)=>{let _=new R().subVectors(h,l),S=_.length(),x=new Pn(d,m,S,5,1,!0);x.translate(0,S/2,0);let p=new R().copy(_).normalize(),y=new R().crossVectors(n,p),E=Math.acos(di.clamp(n.dot(p),-1,1));y.lengthSq()>1e-8&&x.applyMatrix4(new Je().makeRotationAxis(y.normalize(),E)),x.translate(l.x,l.y,l.z);let v=x.attributes.position,I=[];for(let C=0;C<v.count;C++){let g=di.clamp((v.getY(C)-l.y)/Math.max(.001,h.y-l.y+.001),0,1),M=u.clone().lerp(s,.35+g*.6);I.push(M.r,M.g,M.b)}x.setAttribute("color",new je(I,3)),e.push(yo(x))},c=4;for(let l=0;l<c;l++){let h=l/c*Math.PI*2+t()*.6,m=new R(0,.46+l*.05,0),d=new R(Math.cos(h)*.2,.86+t()*.1,Math.sin(h)*.2);a(m,d,.011,.004,r);for(let u=0;u<9;u++){let _=.25+u/9*.7,S=new R().lerpVectors(m,d,_),x=h+(t()-.5)*2.2,p=.09+t()*.1,y=new R(S.x+Math.cos(x)*p,S.y+.03+t()*.09,S.z+Math.sin(x)*p);a(S,y,.0045,.0015,r);let E=new R(y.x+Math.cos(x)*.03,y.y-.08-t()*.06,y.z+Math.sin(x)*.03);if(a(y,E,.0016,8e-4,r),u%3===1){let v=new ca(.018+t()*.012,0);v.scale(1.4,.6,1.4),v.translate(S.x,S.y+.012,S.z),e.push(Nl(yo(v),o,.04,u))}}}return Ll(e)}var Pr=i=>i<=0?0:i>=1?1:i*i*(3-2*i),Mo=(i,t,e)=>Pr((i-t)/(e-t)),Zh=(i,t,e)=>i+(t-i)*e,$p=[.55,-.75,-2.05,-3.35];function jp(i,t){let e={crane:new Xt({color:new Nt("#FFC014"),roughness:.45,metalness:.25}),cab:new Xt({color:new Nt("#ECEBE6"),roughness:.35,metalness:.2}),dark:new Xt({color:new Nt("#26282C"),roughness:.6,metalness:.3}),tyre:new Xt({color:new Nt("#1C1D20"),roughness:.9}),rim:new Xt({color:new Nt("#B9BDC3"),roughness:.3,metalness:.8}),glass:new Xt({color:new Nt("#3A4A58"),roughness:.05,metalness:.7}),bed:new Xt({color:new Nt("#6F7378"),roughness:.7,metalness:.3}),wood:new Xt({color:new Nt("#9B7350"),roughness:.85}),light:new Xt({color:new Nt("#FFF6DC"),emissive:new Nt("#FFE7B0"),emissiveIntensity:.6}),stripe:new Xt({color:new Nt("#D9442E"),roughness:.6}),cable:new Xt({color:new Nt("#2A2A2A"),roughness:.6})},n=(q,ct,Y,L,ot,St,jt,Q)=>{let Tt=new Ne(new Ie(q,ct,Y),jt);return Tt.position.set(L,ot,St),Tt.castShadow=Tt.receiveShadow=!0,(Q||r).add(Tt),Tt},s=new Xe,r=new Xe;s.add(r),n(1,.28,8.2,0,.82,-.2,e.dark),n(2.35,1.45,1.75,0,1.75,3.25,e.cab),n(2.35,.35,1.85,0,1,3.3,e.dark),n(2.2,.62,.05,0,2.05,4.14,e.glass),n(.05,.5,1,1.18,2.1,3.35,e.glass),n(.05,.5,1,-1.18,2.1,3.35,e.glass),n(2,.32,.06,0,1.25,4.16,e.dark),n(2.45,.22,.25,0,.82,4.2,e.dark),n(.3,.14,.05,-.85,1.12,4.18,e.light),n(.3,.14,.05,.85,1.12,4.18,e.light),n(2.35,.08,1.75,0,2.5,3.25,e.crane),n(.06,.3,.2,1.3,2.2,3.9,e.dark),n(.06,.3,.2,-1.3,2.2,3.9,e.dark),n(2.4,.16,5.7,0,1.22,-1.55,e.bed);for(let q of[-1,1])n(.06,.42,5.7,q*1.17,1.5,-1.55,e.bed);n(2.4,.42,.06,0,1.5,-4.38,e.bed),n(2.4,.06,.06,0,1.72,-4.38,e.stripe);let o=[];for(let q of[3.2,-2.1,-3.45])for(let ct of[-1,1]){let Y=new Xe;Y.position.set(ct*1.05,.52,q);let L=new Ne(new Pn(.52,.52,.36,18),e.tyre);L.rotation.z=Math.PI/2,L.castShadow=!0;let ot=new Ne(new Pn(.28,.28,.38,10),e.rim);ot.rotation.z=Math.PI/2,Y.add(L,ot),r.add(Y),o.push(Y)}let a=$p.map(q=>{let ct=Ul(e.wood,i,t);return ct.position.set(0,1.3,q),r.add(ct),ct}),c=[];for(let q of[-1,1]){let ct=new Xe;ct.position.set(0,.9,1.95);let Y=new Ne(new Ie(1.3,.2,.24),e.crane);Y.position.x=q*.65,Y.castShadow=!0;let L=new Ne(new Ie(.14,.9,.14),e.crane);L.position.set(q*1.25,-.45,0);let ot=new Ne(new Ie(.42,.06,.42),e.dark);ot.position.set(q*1.25,-.88,0);let St=new Ne(new Ie(.32,.21,.05),e.stripe);St.position.set(q*1.2,0,.13),ct.add(Y,L,ot,St),ct.userData.sx=q,ct.userData.leg=L,ct.userData.pad=ot,r.add(ct),c.push(ct)}let l=new Xe;l.position.set(0,1.35,2.15),r.add(l),n(.9,.35,.9,0,.17,0,e.crane,l);let h=new Ne(new Pn(.2,.26,1.3,14),e.crane);h.position.y=.95,h.castShadow=!0,l.add(h);let m=1.55,d=new Xe;d.position.set(0,m,0),l.add(d);let u=new Ne(new Ie(.26,.3,3.6),e.crane);u.position.z=-1.8,u.castShadow=!0,d.add(u);let _=new Xe;_.position.z=-3.4,d.add(_);let S=new Ne(new Ie(.18,.2,4.4),e.crane);S.position.z=-.2,S.castShadow=!0,_.add(S);let x=2.4,p=new Xe;p.position.z=-x,_.add(p);let y=new Xe;p.add(y);let E=new Ne(new Ie(.025,1,.025),e.cable);y.add(E);let v=new Ne(new Ie(.16,.22,.12),e.dark);y.add(v);let I=new Xe;y.add(I);let C=new Ne(new Pn(.06,.06,1.2,8),e.rim);C.castShadow=!0,l.add(C);let g=0,M=null,B=0;function D(q,ct){let Y=0,L=[];for(let St=1;St<q.length;St++){let jt=Math.hypot(q[St][0]-q[St-1][0],q[St][1]-q[St-1][1]);L.push(jt),Y+=jt}let ot=ct*Y;for(let St=0;St<L.length;St++){if(ot<=L[St]||St===L.length-1){let jt=L[St]?Math.min(1,ot/L[St]):0,Q=q[St],Tt=q[St+1];return[Q[0]+(Tt[0]-Q[0])*jt,Q[1]+(Tt[1]-Q[1])*jt,St,jt,ct*Y]}ot-=L[St]}}let G=(q,ct,Y)=>{let L=ct-q;for(;L>Math.PI;)L-=2*Math.PI;for(;L<-Math.PI;)L+=2*Math.PI;return q+L*Y};function W(q,ct,Y,L){M===null&&(M=s.position.x);let ot=L+1.05,St=M;s.visible=q>.001&&ct<.999;let jt=St,Q=Y,Tt=0,$t=0;if(ct>.4){let bt=Mo(ct,.4,1),ve=Math.min(1,bt/.45),Fe=Math.min(1,Math.max(0,(bt-.45)/.15)),ce=Math.max(0,(bt-.6)/.4);Q=Y+(ot-2.5-Y)*Pr(ve),Fe>0&&(Tt=G(0,-Math.PI/2+Math.PI,Pr(Fe)),jt=St+2.5*Pr(Fe),Q=ot-2.5+2.5*Math.sin(Pr(Fe)*Math.PI/2)),ce>0&&(Tt=Math.PI/2,jt=St+2.5+70*ce*ce,Q=ot),$t=Math.abs(Q-Y)+Math.abs(jt-St)}else if(q<.65){let bt=Mo(q,0,.65),ve=Math.min(1,bt/.45),Fe=Math.min(1,Math.max(0,(bt-.45)/.15)),ce=Math.max(0,(bt-.6)/.4);Tt=-Math.PI/2,jt=St+2.5+70*(1-ve)*(1-ve),Q=ot,Fe>0&&(Tt=G(-Math.PI/2,0,Pr(Fe)),jt=St+2.5*(1-Math.sin(Pr(Fe)*Math.PI/2)),Q=ot+2.5*(1-Math.cos(Pr(Fe)*Math.PI/2))),ce>0&&(Tt=0,jt=St,Q=ot+2.5+(Y-ot-2.5)*Pr(ce)),$t=100-(Math.abs(jt-St)+Math.abs(Q-Y))}s.position.x=jt,s.position.z=Q,s.rotation.y=Tt,o.forEach(bt=>bt.rotation.x=$t/.52);let ue=Mo(q,.65,1)*(1-Mo(ct,0,.4));return c.forEach(bt=>{let ve=Mo(ue,0,.5);bt.position.x=bt.userData.sx*.95*ve,bt.userData.leg.scale.y=.2+.8*Mo(ue,.3,.6),bt.userData.leg.position.y=-.45*bt.userData.leg.scale.y,bt.userData.pad.position.y=-.9*bt.userData.leg.scale.y+.02}),g=Mo(ue,.4,1),g}let et=new R,z=new R;function nt(q,ct,Y){s.updateMatrixWorld(!0),l.updateMatrixWorld(!0);let L=0,ot=di.degToRad(3),St=0,jt=.35;if(q){et.copy(q),r.worldToLocal(et),z.set(l.position.x,l.position.y+m,l.position.z);let ue=et.x-z.x,bt=et.z-z.z;L=Math.atan2(-ue,-bt);let ve=Math.max(.5,Math.hypot(ue,bt)),Fe=et.y+ct-z.y,ce=Math.hypot(ve,Math.max(.3,Fe));St=di.clamp(ce-(3.4+x),0,2);let Ve=3.4+x+St;ot=Math.acos(Math.min(1,ve/Ve));let tn=z.y+Math.sin(ot)*Ve;jt=Math.max(.3,tn-et.y-.2)}let Q=Y;l.rotation.y=Zh(0,L,Q),d.rotation.x=Zh(di.degToRad(3),ot,Q);let Tt=Zh(0,St,Q);_.position.z=-3.4-Tt;let $t=Zh(.35,jt,Q);y.rotation.x=-d.rotation.x,E.scale.y=$t,E.position.y=-$t/2,v.position.y=-$t-.08,I.position.y=-$t-.2,C.position.set(0,1.1+Math.sin(d.rotation.x)*.6,-.55),C.rotation.x=-.6+d.rotation.x*.7}let ut=new R;return{group:s,pose:W,aim:nt,sling:I,setBase(q){M=q,s.position.x=q},setCargo(q){a.forEach((ct,Y)=>ct.visible=Y<q)},cargoVis(q){a.forEach((ct,Y)=>ct.visible=q(Y))},bedSlot(q,ct){return(ct||ut).set(0,1.3,$p[q]).applyMatrix4((s.updateMatrixWorld(!0),r.matrixWorld))},hookPoint(q){return I.updateWorldMatrix(!0,!1),(q||ut).setFromMatrixPosition(I.matrixWorld)},boomPoints(){s.updateMatrixWorld(!0);let q=[];for(let ct=0;ct<=12;ct++){let Y=ct/12,L=3.4+x+(-3.4-_.position.z);q.push(new R(0,0,-L*Y).applyMatrix4(d.matrixWorld))}return q}}}function Ul(i,t,e){let n=new Xe,s=new Ne(new Ie(1.2,.14,1),i);s.position.y=.07,s.castShadow=s.receiveShadow=!0;let r=new Xe;r.position.y=.14,n.add(s,r);let o=new Ne(new Ie(1.15,.95,.95),t);o.position.y=.475,o.castShadow=o.receiveShadow=!0;let a=new Ne(new Ie(1.2,1,1),e);return a.position.y=.5,r.add(o,a),n.userData.stack=r,n.userData.film=a,n}var cs=(i,t,e)=>i+(t-i)*e,Kh=(i,t,e)=>{let n=t-i;for(;n>Math.PI;)n-=2*Math.PI;for(;n<-Math.PI;)n+=2*Math.PI;return i+n*e},Jh=i=>i<0?0:i>1?1:i,Tn=i=>(i=Jh(i),i*i*(3-2*i)),on=(i,t,e)=>Jh((i-t)/(e-t)),gn=i=>new Nt(i),py=new R(0,-1,0);function Qp(){let i=new Xe;i.name="life";let t=new aa(.5,1,4,10),e=new Qi(.5,14,10),n=new Pn(.5,.43,1,10,1),s=160,r=new Xt({color:16777215,roughness:.82}),o=new Ii(t,r,s),a=new Ii(e,r,s),c=new Ii(n,r,s);[o,a,c].forEach(w=>{w.instanceMatrix.setUsage(Rl),w.frustumCulled=!1,w.castShadow=!0,w.receiveShadow=!0,w.count=0}),i.add(o,a,c);let l={cap:[],sph:[],cyl:[]},h=new Je,m=new Je,d=new Ei,u=new Je().makeScale(0,0,0),_=null;function S(w,P,U,j,ft,st){let Vt={node:P,off:new R(...U),scl:new R(...j),rot:st?new $i(...st):null,color:gn(ft),idx:l[w].length,kind:w,owner:_};return l[w].push(Vt),Vt}let x=(w,P,U,j)=>{let ft=new oi;return ft.position.set(P||0,U||0,j||0),w.add(ft),ft};function p(w,P,U,j){let ft=new oi;ft.name=w,i.add(ft),_=ft;let st=!!U.kid,Vt=!!U.female,qt=P*U.leg,xt=P*U.head,kt=P*U.neck,Te=P-qt-kt-1.02*xt,Re=P*(st?.2:Vt?.185:.205),en=P*(st?.13:.12),Pe=x(ft,0,qt,0),Cn=x(Pe,0,0,0);S("sph",Pe,[0,.012*P,0],[Re*.94,.13*P,en*1.04],j.bottom),S("cap",Cn,[0,(Te+.03*P)/2,0],[Re,(Te-.03*P)/2,en],j.top),S("cap",Cn,[0,Te+kt*.4,0],[.062*P,(kt+.05*P)/2,.062*P],j.skin);let wn=x(Cn,0,Te+kt+xt/2,0);wn.rotation.order="YXZ",S("sph",wn,[0,0,0],[xt*.95,xt*1.04,xt],j.skin),j.hat?S("sph",wn,[0,xt*.18,-xt*.02],[xt*1.08,xt*.78,xt*1.08],j.hat):(S("sph",wn,[0,xt*.14,-xt*.07],[xt*1.02,xt*.82,xt*1.07],j.hair),Vt&&S("cap",wn,[0,-xt*.25,-xt*.34],[xt*.8,xt*.38,xt*.4],j.hair)),S("sph",wn,[0,-xt*.06,xt*.48],[xt*.13,xt*.16,xt*.14],j.skin);for(let ds of[-1,1])S("sph",wn,[ds*xt*.17,xt*.06,xt*.43],[xt*.1,xt*.1,xt*.06],"#2A2220");let We=U.arm||1,Ae=.19*P*We,Rn=.155*P*We,Mn=.045*P*We,Kn=P*(st?.064:.058),Ye=Kn*.84,pi=[],si=[];for(let ds of[-1,1]){let Ps=x(Cn,ds*(Re*.42+Kn*.3),Te*.87,0);S("sph",Ps,[0,0,0],[Kn*1.15,Kn*1.15,Kn*1.15],j.top),S("cyl",Ps,[0,-Ae/2,0],[Kn,Ae,Kn],j.top);let Is=x(Ps,0,-Ae,0);S("sph",Is,[0,0,0],[Ye*1.12,Ye*1.12,Ye*1.12],j.top),S("cyl",Is,[0,-Rn/2,0],[Ye,Rn,Ye],j.sleeve||j.top),S("sph",Is,[0,-(Rn+Mn),0],[.032*P*We,.095*P*We,.052*P*We],j.skin),pi.push(Ps),si.push(Is)}let yi=qt*.5,Jt=.04*P,_n=qt-yi-Jt,Sn=P*(st?.1:.09),wi=Sn*.74,Yi=[],Hi=[],mr=[];for(let ds of[-1,1]){let Ps=x(Pe,ds*P*.053,0,0);S("cyl",Ps,[0,-yi/2,0],[Sn,yi,Sn],j.bottom);let Is=x(Ps,0,-yi,0);S("sph",Is,[0,0,0],[wi*1.12,wi*1.12,wi*1.12],j.bottom),S("cyl",Is,[0,-_n/2,0],[wi,_n,wi],j.bottom);let Aa=x(Is,0,-_n,0),Co=.055*P;S("sph",Aa,[0,-Jt+Co/2,.035*P],[.062*P,Co,.16*P],j.shoe),Yi.push(Ps),Hi.push(Is),mr.push(Aa)}return{root:ft,hips:Pe,torso:Cn,head:wn,sh:pi,el:si,hip:Yi,knee:Hi,ank:mr,H:P,legL:qt,torsoL:Te,neckL:kt,headD:xt,tw:Re,td:en,U:Ae,F:Rn,G:Rn+Mn,T:yi,Sn:_n,ankleH:Jt,kid:st,name:w,homeY:qt}}function y(){let w=new oi;w.name="dog",i.add(w),_=w;let P=x(w,0,.36,0),U="#C9974F",j="#8E6532",ft=[];S("cap",P,[0,0,0],[.25,.3,.23],U,[Math.PI/2,0,0]),S("cap",P,[0,.07,.25],[.15,.12,.13],U,[.9,0,0]);let st=x(P,0,.16,.36);S("sph",st,[0,0,0],[.2,.19,.21],U),S("cap",st,[0,-.01,.11],[.1,.07,.09],U,[Math.PI/2,0,0]),S("sph",st,[0,.005,.2],[.045,.04,.04],"#1E1A17");for(let kt of[-1,1])S("sph",st,[kt*.09,-.02,-.01],[.05,.13,.08],j,[0,0,kt*.2]),ft.push(S("sph",st,[kt*.05,.04,.08],[.025,.025,.02],"#1E1A17"));let Vt=x(st,0,-.045,.04);S("cap",Vt,[0,0,.07],[.08,.06,.05],U,[Math.PI/2,0,0]);let qt=[];for(let[kt,Te]of[[-.08,.22],[.08,.22],[-.08,-.2],[.08,-.2]]){let Re=x(P,kt,-.02,Te);S("cap",Re,[0,-.17,0],[.075,.17,.075],U),S("sph",Re,[0,-.325,.02],[.08,.05,.1],U),qt.push(Re)}let xt=x(P,0,.06,-.33);return S("cap",xt,[0,.12,-.04],[.06,.13,.06],U,[-.6,0,0]),{root:w,body:P,head:st,jaw:Vt,legs:qt,tail:xt,eyes:ft}}let E={dad:p("dad",1.75,{leg:.48,head:.145,neck:.035},{top:"#3D5873",bottom:"#2E3137",skin:"#E2B896",hair:"#4A3528",shoe:"#2A2420"}),mom:p("mom",1.65,{leg:.48,head:.145,neck:.035,female:!0},{top:"#C66B4B",bottom:"#3A3F47",skin:"#EAC4A2",hair:"#6B4430",shoe:"#2A2420"}),kid1:p("kid1",1.3,{leg:.46,head:.17,neck:.03,kid:!0},{top:"#FFC014",bottom:"#33506B",skin:"#EBC6A5",hair:"#7A5636",shoe:"#C23C2A"}),kid2:p("kid2",1,{leg:.42,head:.2,neck:.03,kid:!0,female:!0,arm:.97},{top:"#3E8C86",bottom:"#5B4E7A",skin:"#EBC6A5",hair:"#9A6B3F",shoe:"#F2EEE6"})},v=y(),I=[E.dad,E.mom,E.kid1,E.kid2];for(let w of["cap","sph","cyl"]){let P={cap:o,sph:a,cyl:c}[w];P.count=l[w].length,l[w].forEach(U=>P.setColorAt(U.idx,U.color))}let C=[];I.forEach((w,P)=>{let U=l.sph.find(j=>j.node===w.head&&j.off.y>.1*w.headD);U&&C.push({p:U,base:U.color.clone(),hat:gn(["#B7392C","#E9E1D2","#2E6E8E","#D94E7A"][P])})});let g={wood:new Xt({color:gn("#9B7350"),roughness:.8}),cushion:new Xt({color:gn("#D8D2C6"),roughness:.95}),plaid1:new Xt({color:gn("#B6463A"),roughness:.95}),plaid2:new Xt({color:gn("#D9C39A"),roughness:.95}),mug:new Xt({color:gn("#F2EEE6"),roughness:.5}),snow:new Xt({color:gn("#F4F6F8"),roughness:.9}),carrot:new Xt({color:gn("#E2772C"),roughness:.7}),coal:new Xt({color:gn("#222222"),roughness:.8}),stick:new Xt({color:gn("#5A4232"),roughness:.9}),soil:new Xt({color:gn("#4E3B2C"),roughness:1}),pot:new Xt({color:gn("#B8653F"),roughness:.85}),green:new Xt({color:gn("#5E8F3E"),roughness:.9}),can:new Xt({color:gn("#3E8C86"),roughness:.5,metalness:.3}),kite:new Xt({color:gn("#E8473A"),roughness:.6,side:ki}),kite2:new Xt({color:gn("#FFC014"),roughness:.6,side:ki}),ribbon:new Xt({color:gn("#3E8CC9"),roughness:.6,side:ki}),frame:new Xt({color:gn("#2B2D31"),roughness:.5,metalness:.4}),steel:new Xt({color:gn("#B9BDC2"),roughness:.35,metalness:.8}),lounger:new Xt({color:gn("#EDE6D8"),roughness:.9}),book:new Xt({color:gn("#2E6E8E"),roughness:.8}),page:new Xt({color:gn("#F7F3EA"),roughness:.9,side:ki}),grill:new Xt({color:gn("#1F2124"),roughness:.45,metalness:.5}),coals:new Xt({color:gn("#3A1A10"),emissive:gn("#FF6A2A"),emissiveIntensity:.8}),sausage:new Xt({color:gn("#9E4A2C"),roughness:.55}),frisbee:new Xt({color:gn("#FF5A3C"),roughness:.5}),glass:new Xt({color:gn("#1B1D20"),roughness:.1,metalness:.6}),drink:new Xt({color:gn("#F2C25B"),roughness:.2,transparent:!0,opacity:.85})},M=(w,P,U,j,ft,st)=>{let Vt=new Ne(w,P);return Vt.position.set(j||0,ft||0,st||0),Vt.castShadow=Vt.receiveShadow=!0,(U||i).add(Vt),Vt},B=new Ie(1,1,1),D={winter:new Xe,spring:new Xe,summer:new Xe};Object.values(D).forEach(w=>{w.visible=!1,i.add(w)});let G=D.winter,W=new Xe;G.add(W);let et=.44;M(new Ie(1.9,.2,.8),g.wood,W,0,.2,0),M(new Ie(1.7,.14,.66),g.cushion,W,0,.37,.05),M(new Ie(1.9,.62,.14),g.wood,W,0,.51,-.33),M(new Ie(1.7,.36,.12),g.cushion,W,0,.62,-.21).rotation.x=-.12;for(let w of[-1,1])M(new Ie(.12,.5,.8),g.wood,W,w*.9,.35,0),M(new Ie(.08,.1,.08),g.wood,W,w*.85,.05,.3);let z=12,nt=9,ut=[0,1].map(w=>{let P=new Vn;P.setAttribute("position",new je(new Float32Array(z*nt*3),3));let U=[];for(let ft=0;ft<z-1;ft++)for(let st=0;st<nt-1;st++){let Vt=ft*nt+st;U.push(Vt,Vt+nt,Vt+1,Vt+1,Vt+nt,Vt+nt+1)}P.setIndex(U);let j=new Ne(P,new Xt({color:gn(w?"#D9C39A":"#B6463A"),roughness:.95,side:ki}));return j.castShadow=j.receiveShadow=!0,j.frustumCulled=!1,G.add(j),j}),q=[new R,new R,new R,new R];function ct(w,P,U,j,ft){let st=w.geometry.attributes.position.array,Vt=P[0].distanceTo(P[1]),qt=P[1].distanceTo(P[2]),xt=Vt+qt;for(let kt=0;kt<z;kt++){let Te=kt/(z-1)*xt,Re=Te<Vt?q[3].lerpVectors(P[0],P[1],Te/Vt):q[3].lerpVectors(P[1],P[2],(Te-Vt)/qt);for(let en=0;en<nt;en++){let Pe=en/(nt-1)*2-1,Cn=Math.max(0,Math.abs(Pe)-.45)/.55,wn=(kt*nt+en)*3;st[wn]=Re.x+U.x*Pe*j*.5*(1-Cn*.25),st[wn+1]=Re.y-Cn*Cn*ft+Math.cos(Pe*3.1)*.012,st[wn+2]=Re.z+U.z*Pe*j*.5*(1-Cn*.25)}}w.geometry.attributes.position.needsUpdate=!0,w.geometry.computeVertexNormals()}let Y=[0,1].map(()=>{let w=new Xe;return G.add(w),M(new Pn(.042,.038,.1,12),g.mug,w),M(new Pn(.036,.036,.005,12),g.coal,w,0,.046,0),w}),L=new Xe;G.add(L),[[.42,.42],[.31,1.06],[.22,1.52]].forEach(([w,P])=>M(new Qi(w,18,12),g.snow,L,0,P,0)),M(new uo(.045,.2,8),g.carrot,L,0,1.52,.29).rotation.x=Math.PI/2;for(let w of[-1,1])M(new Qi(.028,6,5),g.coal,L,w*.08,1.6,.19);for(let w of[-1,1]){let P=M(new Pn(.015,.02,.6,5),g.stick,L,w*.48,1.2,0);P.rotation.z=w*1}M(new Pn(.24,.26,.07,14),g.plaid1,L,0,1.33,0);let ot=M(new Qi(.065,10,8),g.snow,G),St=[0,1,2].map(()=>M(new Qi(.09,10,7),g.snow,G)),jt=D.spring,Q=new Xe;jt.add(Q),M(new Ie(2.2,.16,.6),g.soil,Q,0,.08,0),M(new Ie(2.3,.18,.08),g.wood,Q,0,.09,.34),M(new Ie(2.3,.18,.08),g.wood,Q,0,.09,-.34);for(let w of[-1,1])M(new Ie(.08,.18,.6),g.wood,Q,w*1.11,.09,0);let Tt=["#F2C14E","#E85D75","#FFFFFF","#B57BD6","#F28C38"],$t=new Ii(new Qi(.045,8,6),new Xt({color:16777215,roughness:.7}),30),ue=new Ii(new Pn(.008,.01,.16,4),g.green,30);{let w=new oi;for(let P=0;P<30;P++){let U=-1+P%6*.17+P*37%7*.01,j=-.2+Math.floor(P/6)*.1;w.position.set(U,.24,j),w.scale.setScalar(.8+P*13%5*.1),w.updateMatrix(),$t.setMatrixAt(P,w.matrix),$t.setColorAt(P,gn(Tt[P%Tt.length])),w.position.set(U,.16,j),w.scale.setScalar(1),w.updateMatrix(),ue.setMatrixAt(P,w.matrix)}Q.add($t,ue)}let bt=new Pn(.075,.055,.12,10),ve=[];for(let w=0;w<3;w++){let P=M(bt,g.pot,jt);M(new Qi(.07,8,6),g.green,P,0,.09,0),ve.push(P)}let Fe=new Xe;jt.add(Fe),M(new Qi(.06,8,6),g.green,Fe,0,.07,0),M(new Qi(.035,8,6),new Xt({color:gn("#E85D75"),roughness:.7}),Fe,.02,.13,.01),M(new Pn(.05,.04,.05,8),g.soil,Fe,0,.02,0);let ce=new Xe;jt.add(ce),M(new Pn(.1,.11,.22,12),g.can,ce,0,.11,0),M(new Pn(.012,.018,.3,6),g.can,ce,.17,.2,0).rotation.z=-.9;{let w=M(new Ie(.02,.03,.16),g.can,ce,0,.25,0);w.rotation.z=0}let Ve=new Xe;jt.add(Ve),M(new Pn(.016,.018,.11,8),g.wood,Ve,0,0,0),M(new Ie(.065,.12,.012),g.steel,Ve,0,-.115,0);let tn=new Xe;jt.add(tn);{let w=new Vn;w.setAttribute("position",new je([0,.5,0,-.38,0,0,0,-.75,0,0,.5,0,0,-.75,0,.38,0,0],3)),w.computeVertexNormals(),tn.add(new Ne(w,g.kite));let P=new Vn;P.setAttribute("position",new je([0,.5,.01,.38,0,.01,0,0,.01,0,0,.01,-.38,0,.01,0,-.75,.01],3)),P.computeVertexNormals(),tn.add(new Ne(P,g.kite2))}let sn=[];for(let w=0;w<2;w++){let P=new zi(.07,1.8,1,10);P.translate(0,-.9,0);let U=new Ne(P,w?g.kite2:g.ribbon);jt.add(U),sn.push(U),P.userData.base=P.attributes.position.array.slice()}let pe=14,In=new tl(new Vn().setAttribute("position",new je(new Float32Array(pe*3),3)),new oa({color:16119285,transparent:!0,opacity:.85}));In.frustumCulled=!1,jt.add(In);let Un=D.summer,hn=new Xe;Un.add(hn);let ti=.4,Xn=.86;M(new Ie(.62,.07,1.2),g.lounger,hn,0,ti-.035,.35);{let P=M(new Ie(.62,.07,.85),g.lounger,hn);P.rotation.x=Xn,P.position.set(0,ti-.035+Math.sin(Xn)*.85/2,-.25-Math.cos(Xn)*.85/2)}for(let[w,P,U]of[[-.27,.9,ti-.07],[.27,.9,ti-.07],[-.27,-.2,ti-.07],[.27,-.2,ti-.07]])M(new Ie(.05,U,.05),g.frame,hn,w,U/2,P);for(let w of[-.27,.27]){let P=M(new Ie(.04,.04,.66),g.frame,hn,w,.3,-.52);P.rotation.x=-.55}let ni=new Xe;Un.add(ni),M(new Pn(.24,.24,.04,16),g.wood,ni,0,.5,0),M(new Pn(.03,.04,.5,8),g.frame,ni,0,.25,0),M(new Pn(.04,.035,.14,10),g.drink,ni,.06,.59,0);let ii=new Xe;Un.add(ii);for(let w of[-1,1])M(new Pn(.024,.024,.008,12),g.glass,ii,w*.034,0,0).rotation.x=Math.PI/2;M(new Ie(.03,.006,.006),g.glass,ii,0,.004,0);let Ut=new Xe;Un.add(Ut);let X=.15,ei=.22,an=.22;for(let w of[-1,1]){let P=new Xe;Ut.add(P),P.rotation.y=-w*an,M(new Ie(X,ei,.006),g.book,P,w*X/2,0,-.012),M(new Ie(X-.008,ei-.01,.016),g.page,P,w*(X/2-.004),0,0)}let xn=new Xe;Ut.add(xn),M(new zi(X-.01,ei-.012),g.page,xn,(X-.01)/2,0,0);let Et=new Xe;Un.add(Et),M(new Ie(.75,.28,.45),g.grill,Et,0,.82,0),M(new Ie(.7,.03,.4),g.coals,Et,0,.95,0);{let w=M(new Ie(.75,.42,.04),g.grill,Et,0,1.12,.3);w.rotation.x=.55}for(let[w,P]of[[-.32,.18],[.32,.18],[-.32,-.18],[.32,-.18]])M(new Ie(.04,.7,.04),g.grill,Et,w,.35,P);M(new Ie(.75,.02,.4),g.grill,Et,0,.3,0);let zn=[0,1,2,3].map(w=>{let P=M(new aa(.018,.11,3,6),g.sausage,Un);return P.userData.i=w,P}),Me=new Xe;Un.add(Me);for(let w of[-1,1]){let P=M(new Ie(.012,.006,.34),g.steel,Me,w*.012,0,.17);P.rotation.y=-w*.035}let re=M(new Pn(.12,.11,.028,18),g.frisbee,Un),T=new Xe;T.name="car",i.add(T);let b=new Xt({color:gn("#6F8C9E"),roughness:.38,metalness:.35}),F=new Xt({color:gn("#1E2730"),roughness:.08,metalness:.6}),Z=new Xt({color:gn("#24262A"),roughness:.8}),pt=new Xt({color:gn("#FFF4D8"),emissive:gn("#FFE9B8"),emissiveIntensity:.4}),at=new Xt({color:gn("#B3261E"),roughness:.4});M(new Ie(1.72,.55,3.95),b,T,0,.55,0),M(new Ie(1.74,.16,3.99),Z,T,0,.32,0);{let w=M(new Ie(1.6,.06,1.05),b,T,0,.85,1.35);w.rotation.x=.12}M(new Ie(1.56,.5,2.15),F,T,0,1.06,-.45),M(new Ie(1.6,.07,2),b,T,0,1.33,-.52);for(let w of[-1,1])M(new Ie(.06,.5,.08),b,T,w*.79,1.06,.62),M(new Ie(.06,.5,.1),b,T,w*.79,1.06,-.4),M(new Ie(.06,.5,.12),b,T,w*.79,1.06,-1.48),M(new Ie(.3,.12,.04),pt,T,w*.6,.66,1.98),M(new Ie(.28,.12,.04),at,T,w*.62,.72,-1.98);let dt=[];for(let[w,P]of[[-.8,1.25],[.8,1.25],[-.8,-1.25],[.8,-1.25]]){let U=new Xe;U.position.set(w,.32,P),T.add(U),dt.push(U);let j=M(new Pn(.32,.32,.22,16),Z,U);j.rotation.z=Math.PI/2;let ft=M(new Pn(.17,.17,.23,10),g.steel,U);ft.rotation.z=Math.PI/2}T.visible=!1;let tt=(()=>{let w=document.createElement("canvas");w.width=w.height=64;let P=w.getContext("2d"),U=P.createRadialGradient(32,32,0,32,32,32);return U.addColorStop(0,"rgba(0,0,0,0.55)"),U.addColorStop(.5,"rgba(0,0,0,0.3)"),U.addColorStop(1,"rgba(0,0,0,0)"),P.fillStyle=U,P.fillRect(0,0,64,64),new Er(w)})(),ht=new Ii(new zi(1,1).rotateX(-Math.PI/2),new ji({map:tt,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),6);ht.frustumCulled=!1,ht.renderOrder=1,i.add(ht);let Rt=new Je,O=new R,mt=new Ei;function lt(){I.map(P=>[P.root,P.hips,P.H*.34,P.H*.3]).concat([[v.root,v.body,.55,.75]]).forEach(([P,U,j,ft],st)=>{if(P.userData.hidden){ht.setMatrixAt(st,u);return}U.getWorldPosition(O);let Vt=Math.max(0,O.y-P.position.y-.6),qt=1/(1+Vt*1.5);mt.setFromEuler(new $i(0,P.rotation.y,0)),Rt.compose(new R(O.x,P.position.y+.012,O.z),mt,new R(j*qt,1,ft*qt)),ht.setMatrixAt(st,Rt)}),T.visible?(Rt.compose(new R(T.position.x,T.position.y+.012,T.position.z),mt.setFromEuler(new $i(0,T.rotation.y,0)),new R(2.3,1,4.6)),ht.setMatrixAt(5,Rt)):ht.setMatrixAt(5,u),ht.instanceMatrix.needsUpdate=!0,ht.material.opacity=Ws}let Kt=(()=>{let w=document.createElement("canvas");w.width=w.height=32;let P=w.getContext("2d"),U=P.createRadialGradient(16,16,0,16,16,16);return U.addColorStop(0,"rgba(255,255,255,0.9)"),U.addColorStop(1,"rgba(255,255,255,0)"),P.fillStyle=U,P.fillRect(0,0,32,32),new Er(w)})();function It(w,P,U,j){let ft=new Vn;ft.setAttribute("position",new je(new Float32Array(w*3),3));let st=new Wr(ft,new Tr({size:P,map:Kt,transparent:!0,opacity:j,depthWrite:!1,color:gn(U)}));return st.frustumCulled=!1,st.userData.n=w,st}let Ft=It(24,.1,"#FFFFFF",.5);G.add(Ft);let ne=It(28,.45,"#D9D6D0",.38);Un.add(ne);let De=null,vt={};function Ee(w){De=w;let P=w.terr,U=P.z1-P.z0;w.roadZ=-(w.Dm/2+12)-3.4,w.famC=new R(w.Wm/2-2.5,0,w.Dm/2+2.2),w.carP=new R(w.Wm/2+3.3,0,-(w.Dm/2)-3.6),w.carF=new R(-w.Wm/2-2.6,0,-w.Dm/2-6),io.clear(),Gs=null,W.position.set(P.x0+1.25,P.y,P.z0+.5),L.position.set(P.x0+.6,0,P.z1+2.6),St.forEach((j,ft)=>j.position.set(L.position.x+.55+ft*.16,.07,L.position.z-.35+ft%2*.13)),Q.position.set(P.x0+.9,0,P.z1+.6),ve.forEach((j,ft)=>j.position.set(Q.position.x+1.55+ft*.2,.06,Q.position.z+.75+ft%2*.12)),ce.position.set(Q.position.x-1.45,0,Q.position.z+.75),ce.rotation.y=2.4,hn.position.set(P.x0+.9,P.y,P.z0+Math.min(.95,U/2-.2)),ni.position.set(hn.position.x+.75,P.y,hn.position.z+.1),Et.position.set(P.x1-.6,P.y,P.z0+Math.min(1.75,U-.45)),zn.forEach((j,ft)=>{j.userData.home=new R(Et.position.x-.18+ft*.12,Et.position.y+.985,Et.position.z+.02),j.rotation.set(Math.PI/2,0,0)}),vt.A=new R(P.x0-.6,0,P.z1+3),vt.B=new R(P.x1+2.2,0,P.z1+3.6),vt.dirAB=new R().subVectors(vt.B,vt.A).normalize(),vt.Wt=new R().lerpVectors(vt.A,vt.B,.5).add(new R(0,0,-.6)),vt.Dc=new R().lerpVectors(vt.B,vt.A,.42).add(new R(0,0,.9)),vt.Ad=new R().copy(vt.A).addScaledVector(vt.dirAB,.86)}let rn=new Ei,Gt=new $i;function cn(w){w.root.rotation.set(0,w.root.rotation.y,0),w.hips.position.set(0,w.homeY,0),w.hips.rotation.set(0,0,0),w.torso.rotation.set(0,0,0),w.head.rotation.set(0,0,0),w.sh.forEach((P,U)=>P.rotation.set(.03,0,(U?1:-1)*.09)),w.el.forEach(P=>P.rotation.set(-.16,0,0)),w.hip.forEach(P=>P.rotation.set(0,0,0)),w.knee.forEach(P=>P.rotation.set(0,0,0)),w.ank.forEach(P=>P.rotation.set(0,0,0))}function En(w,P,U,j,ft){w.root.position.set(P,ft||0,U),w.root.rotation.set(0,j,0)}let fn=(w,P,U,j)=>Math.atan2(U-w,j-P),zs=new Je,ms=new Je,sr=new Ei,rr=new R,Oi=new R,_i=new R,Es=new R,gs=new R,As=new R,xs=new R,Cs=new R;function us(w,P,U,j,ft,st,Vt){w.parent.updateWorldMatrix(!0,!1),zs.copy(w.parent.matrixWorld).invert(),rr.copy(ft).applyMatrix4(zs);let qt=w.position;Oi.subVectors(rr,qt);let xt=Oi.length();xt<1e-6?Oi.set(0,-1,0):Oi.divideScalar(xt),xt=Math.min(Math.max(xt,Math.abs(U-j)+.001),(U+j)*.999);let kt=(U*U-j*j+xt*xt)/(2*xt),Te=Math.sqrt(Math.max(0,U*U-kt*kt));_i.copy(st).transformDirection(zs),_i.addScaledVector(Oi,-_i.dot(Oi)),_i.lengthSq()<1e-8&&_i.set(0,0,Vt?1:-1),_i.normalize(),Es.copy(qt).addScaledVector(Oi,kt).addScaledVector(_i,Te),rr.copy(qt).addScaledVector(Oi,xt),gs.subVectors(qt,Es).normalize(),Cs.subVectors(rr,Es),As.copy(Cs).addScaledVector(gs,-Cs.dot(gs)),As.lengthSq()<1e-8&&As.copy(_i).negate(),As.normalize(),Vt&&As.negate(),xs.crossVectors(gs,As),ms.makeBasis(xs,gs,As),w.quaternion.setFromRotationMatrix(ms),sr.copy(w.quaternion).invert(),Cs.normalize().applyQuaternion(sr),P.quaternion.setFromUnitVectors(py,Cs)}let un=(w,P,U,j,ft)=>ft.set(P,U,j).applyAxisAngle(xs.set(0,1,0),w.root.rotation.y),Fn=(w,P,U,j,ft)=>(w.torso.updateWorldMatrix(!0,!1),ft.set(P,U,j).applyMatrix4(w.torso.matrixWorld)),_s=(w,P,U,j,ft)=>ft.set(P,U,j).applyAxisAngle(xs.set(0,1,0),w.root.rotation.y).add(w.root.position),Yn=new R,Dr=new R;function $e(w,P,U,j){let ft=P?1:-1;us(w.sh[P],w.el[P],w.U,w.G,U,j||un(w,ft*.55,-.45,-.7,Yn),!1)}function Lr(w,P,U,j){us(w.hip[P],w.knee[P],w.T,w.Sn,U,j||un(w,0,.15,1,Dr),!0)}let Rs=new Ei,f=new Ei,N=new $i;function J(w,P,U){w.knee[P].getWorldQuaternion(Rs),Rs.invert(),f.setFromEuler(N.set(U||0,w.root.rotation.y,0,"YXZ")),w.ank[P].quaternion.copy(Rs).multiply(f)}let $=new R;function K(w,P,U,j,ft){w.hips.position.set(0,w.homeY+(P||0),U||0);for(let st=0;st<2;st++)_s(w,(st?1:-1)*(w.H*.053+(j||0)),(ft||0)+w.ankleH,0,$),$.y=w.root.position.y+w.ankleH,Lr(w,st,$),J(w,st,0)}function Ht(w,P,U){return w.el[P].updateWorldMatrix(!0,!1),U.set(0,-w.G,0).applyMatrix4(w.el[P].matrixWorld)}let Qt=new R;function Dt(w,P,U){w.torso.updateWorldMatrix(!0,!1),Qt.copy(P),w.torso.worldToLocal(Qt),Qt.sub(w.head.position);let j=Math.max(-1.1,Math.min(1.1,Math.atan2(Qt.x,Qt.z))),ft=Math.max(-.6,Math.min(.75,-Math.atan2(Qt.y,Math.hypot(Qt.x,Qt.z)))),st=U==null?1:U;w.head.rotation.set(ft*st,j*st,0)}function Ot(w,P,U,j){let ft=(j?.62:.42)*U;for(let Vt=0;Vt<2;Vt++){let qt=P+(Vt?Math.PI:0);w.hip[Vt].rotation.set(-Math.sin(qt)*ft,0,0),w.knee[Vt].rotation.set((.12+(j?1.25:.75)*Math.max(0,Math.cos(qt)))*U,0,0),w.ank[Vt].rotation.set(-.15*Math.max(0,-Math.sin(qt))*U,0,0),w.sh[Vt].rotation.set(Math.sin(qt)*ft*.9,0,(Vt?1:-1)*.1),w.el[Vt].rotation.set(-(j?.95:.3)*U-.1-(j?.25*Math.max(0,Math.sin(qt)):0),0,0)}let st=Math.cos(P*2);w.hips.position.y=w.homeY-w.legL*(j?.015:.008)*U+(st*.5+.5)*w.H*(j?.03:.012)*U,w.torso.rotation.x=(j?.16:.04)*U,w.torso.rotation.y=Math.sin(P)*.08*U}function me(w,P,U){w.torso.rotation.z=Math.sin(P*.9+U)*.015,w.head.rotation.y=Math.sin(P*.5+U*2)*.25,w.sh[0].rotation.z=-.09-Math.sin(P*1.1+U)*.015,w.sh[1].rotation.z=.09+Math.sin(P*1.1+U)*.015}function He(w,P,U,j){w.hips.position.set(0,P+w.H*.055,0);for(let ft=0;ft<2;ft++)_s(w,(ft?1:-1)*(w.H*.053+(j||.03)),w.ankleH,U,$),Lr(w,ft,$,un(w,0,.6,1,Dr)),J(w,ft,0)}let dn=()=>{v.root.rotation.set(0,v.root.rotation.y,0),v.body.position.set(0,.36,0),v.body.rotation.set(0,0,0),v.head.rotation.set(0,0,0),v.jaw.rotation.set(0,0,0),v.legs.forEach(w=>{w.rotation.set(0,0,0),w.scale.set(1,1,1)}),v.tail.rotation.set(0,0,0),v.body.scale.set(1,1,1),v.head.position.set(0,.16,.36),v.eyes.forEach(w=>w.scl.y=.025)};function ge(w,P){let U=.75*P;v.legs[0].rotation.x=Math.sin(w)*U,v.legs[1].rotation.x=Math.sin(w+.4)*U,v.legs[2].rotation.x=-Math.sin(w)*U,v.legs[3].rotation.x=-Math.sin(w+.4)*U,v.body.rotation.x=Math.sin(w)*.08*P,v.body.position.y=.36+Math.abs(Math.sin(w))*.03*P;let j=[Math.cos(w),Math.cos(w+.4),-Math.cos(w),-Math.cos(w+.4)];v.legs.forEach((ft,st)=>ft.scale.set(1,1-.32*P*Math.max(0,-j[st]),1)),v.tail.rotation.x=.5+Math.sin(w*2)*.3}function qe(){v.body.rotation.x=-.6,v.body.position.y=.3,v.body.position.z=.05,v.legs[0].rotation.x=.6,v.legs[1].rotation.x=.6,v.legs[2].rotation.x=-1,v.legs[3].rotation.x=-1,v.head.rotation.x=.5}function $n(w){let P=(w%9+9)%9,U=Tn(on(P,5,5.8)),j=Tn(on(P,7,7.8)),ft=Math.PI*(U+j),st=Math.sin(ft*.5)**2;v.body.rotation.z=ft,v.body.position.y=.15+.08*st;let Vt=P>5.8&&P<7?Math.sin((P-5.8)*9)*.35*Math.sin(Math.PI*on(P,5.8,7)):0,qt=[-1.45,-1.35,-1.4,-1.5];v.legs.forEach((kt,Te)=>{kt.rotation.x=cs(qt[Te],Te<2?-.5:.6,st)+(Te%2?Vt:-Vt),kt.rotation.z=Te<2?0:(Te===2?.3:-.3)*(1-st)}),v.head.position.set(.02,0+.06*st,.42),v.head.rotation.x=cs(.2,-.3,st),v.head.rotation.z=.25;let xt=Math.max(0,Math.sin(Math.PI*on(P,2.5,2.8)))*.4;v.head.rotation.y=xt*.15,v.eyes.forEach(kt=>kt.scl.y=.004),v.body.scale.set(1+Math.sin(w*1.6)*.025,1+Math.sin(w*1.6)*.035,1),v.tail.rotation.x=-1.6+Math.sin(w*.7)*.06+Math.max(0,Math.sin(Math.PI*on(P,3.6,4)))*.5}function An(w){v.body.rotation.x=-.5*w,v.legs[0].rotation.x=-1*w,v.legs[1].rotation.x=-1*w,v.legs[2].rotation.x=.8*w,v.legs[3].rotation.x=.8*w,v.head.rotation.x=-.25*w,v.tail.rotation.x=.2}let bn=4*.34*Math.sin(.75);function Si(w){if(w<=0)return;let P=[.6,.6,-1,-1];v.body.rotation.x=cs(v.body.rotation.x,-.6,w),v.body.position.y=cs(v.body.position.y,.3,w),v.body.position.z=cs(v.body.position.z,.05,w),v.legs.forEach((U,j)=>U.rotation.x=cs(U.rotation.x,P[j],w)),v.head.rotation.x=cs(v.head.rotation.x,.5,w)}let ie=w=>(v.head.updateWorldMatrix(!0,!1),w.set(0,-.055,.2).applyMatrix4(v.head.matrixWorld)),fi=w=>w.set(Math.sin(v.root.rotation.y),0,Math.cos(v.root.rotation.y)),ln=(w,P,U,j)=>{v.root.position.set(w,P,U),v.root.rotation.set(0,j,0)},oe=new R,Ce=new R,ze=new R,kn=new R,jn=new R,ye=new R,li=new Ei,Xi=new $i,Zn=new R(0,1,0);function vi(w,P,U,j,ft,st){w.position.lerpVectors(P,U,.5),w.up.copy(st||Zn),w.lookAt(U),w.scale.set(j,ft,P.distanceTo(U))}function vs(w){let P=De.terr,U=W.position.x,j=W.position.z;[[E.dad,-.42,0],[E.mom,.43,1]].forEach(([Jt,_n,Sn])=>{En(Jt,U+_n,j-.04,Sn?-.1:.06,P.y),He(Jt,et,.5,.02),Jt.torso.rotation.x=-.14;let wi=Tn(Math.sin(w*.55+Sn*2.2)*3-2),Yi=Jt.torsoL+Jt.neckL+Jt.headD/2;Fn(Jt,0,cs(Jt.torsoL*.7,Yi-Jt.headD*.48,wi),cs(Jt.td/2+.13,Jt.td/2+Jt.headD*.42+.04,wi),oe);let Hi=Y[Sn];Hi.position.copy(oe),Jt.torso.getWorldQuaternion(li),Hi.quaternion.copy(li).multiply(sr.setFromEuler(Xi.set(.14+wi*.55,0,0))),Hi.updateMatrixWorld(),$e(Jt,0,Ce.set(-.068,-.005,-.008).applyMatrix4(Hi.matrixWorld),un(Jt,-.3,-1,-.2,Yn)),$e(Jt,1,ze.set(.068,-.005,-.008).applyMatrix4(Hi.matrixWorld),un(Jt,.3,-1,-.2,Yn)),Jt.head.rotation.set(-.02-wi*.18,Math.sin(w*.3+Sn)*.25*(1-wi)+(Sn?-.12:.12),0),Jt.root.updateMatrixWorld(!0),oe.setFromMatrixPosition(Jt.hip[0].matrixWorld).add(kn.setFromMatrixPosition(Jt.hip[1].matrixWorld)).multiplyScalar(.5),Ce.setFromMatrixPosition(Jt.knee[0].matrixWorld).add(kn.setFromMatrixPosition(Jt.knee[1].matrixWorld)).multiplyScalar(.5),ze.setFromMatrixPosition(Jt.ank[0].matrixWorld).add(kn.setFromMatrixPosition(Jt.ank[1].matrixWorld)).multiplyScalar(.5);let mr=un(Jt,0,0,1,jn),ds=Jt.H*.09;oe.y+=ds*.62,oe.addScaledVector(mr,.02),Ce.y+=ds*.62,Ce.addScaledVector(mr,ds*.45),ze.addScaledVector(mr,ds*.62),ze.y=P.y+.14;let Ps=un(Jt,1,0,0,ye);ct(ut[Sn],[oe,Ce,ze],Ps,Jt.H*.3,.16)});let ft=L.position,st=E.kid2,Vt=.75,qt=ft.x+Math.sin(Vt)*.68,xt=ft.z+Math.cos(Vt)*.68;En(st,qt,xt,fn(qt,xt,ft.x,ft.z)),K(st,-.015,0,.03),st.torso.rotation.x=.12;for(let Jt=0;Jt<2;Jt++){let _n=Math.max(0,Math.sin(w*5+Jt*Math.PI)),Sn=fn(ft.x,ft.z,qt,xt)+(Jt?.3:-.3),wi=.6+(Jt?.04:-.02),Yi=Math.sqrt(.42*.42-(wi-.42)*(wi-.42))+.035+_n*.07;$e(st,Jt,oe.set(ft.x+Math.sin(Sn)*Yi,wi+_n*.02,ft.z+Math.cos(Sn)*Yi),un(st,(Jt?1:-1)*.5,-1,-.3,Yn))}Dt(st,oe.set(ft.x,.8,ft.z));let kt=E.kid1,Te=ft.x+2.1,Re=ft.z+.6,en=ft.x+4.3,Pe=ft.z+1.7,Cn=4,wn=.36,We=.66,Ae=Jt=>{En(kt,Te,Re,fn(Te,Re,en,Pe));let _n=Math.sin(Math.PI*on(Jt,.78,.98));K(kt,-kt.legL*.32*_n,-.12*_n,.03),kt.torso.rotation.x=.85*_n;let Sn=Tn(on(Jt,0,.3))*(1-Tn(on(Jt,.3,.38))),wi=Tn(on(Jt,.3,.38)),Yi=Tn(on(Jt,.38,.6));kt.torso.rotation.y=-.35*Sn+.3*wi*(1-Yi);let Hi=kt.torsoL;_n>.01?(_s(kt,-.14,.09,.32,oe),Ce.copy(oe),Fn(kt,-.16,kt.torsoL*.35,.12,ze),oe.lerpVectors(ze,Ce,Tn(_n*1.3))):(Fn(kt,-.17,Hi*.38,.12,Ce),Fn(kt,-.2,Hi*1.12,-.16,ze),Fn(kt,-.14,Hi*.95,.38,kn),Fn(kt,-.1,Hi*.45,.3,jn),Jt<.3?oe.lerpVectors(Ce,ze,Sn):Jt<.38?oe.lerpVectors(ze,kn,wi):Jt<.6?oe.lerpVectors(kn,jn,Tn(on(Jt,.38,.5))).lerp(Ce,Tn(on(Jt,.5,.6))):oe.copy(Ce)),$e(kt,0,oe,un(kt,-.8,-.5,-.3,Yn)),Fn(kt,.16,Hi*.42+.1*Sn,.14+.15*Sn,ye),$e(kt,1,ye,un(kt,.8,-.5,-.3,Yn)),Dt(kt,ye.set(en,.6,Pe),1-_n*.5)},Rn=Jt=>{let _n=Math.sin(Math.PI*on(Jt,We-.14,We+.14));ln(en,_n*.5,Pe,fn(en,Pe,Te,Re)),_n>0?An(_n):(qe(),v.tail.rotation.x=.6+Math.sin(w*7)*.35),v.jaw.rotation.x=.35*Math.sin(Math.PI*on(Jt,We-.08,We+.06))},Mn=(w/Cn%1+1)%1,Kn=w-Mn*Cn;Ae(wn),Ht(kt,0,oe);let Ye=oe.clone();Rn(We),ie(Ce);let pi=Ce.clone();if(Ae(Mn),Rn(Mn),ot.visible=!0,ot.scale.setScalar(1),Mn>=.9||Mn<wn)Ht(kt,0,ot.position),Mn>=.9&&ot.scale.setScalar(Tn(on(Mn,.9,.95)));else if(Mn<We){let Jt=on(Mn,wn,We);ot.position.lerpVectors(Ye,pi,Jt),ot.position.y+=Math.sin(Jt*Math.PI)*.55}else Mn<.8?(ie(ot.position),ot.scale.setScalar(1-Tn(on(Mn,.72,.8)))):ot.visible=!1;let si=Ft.geometry.attributes.position.array,yi=Ft.userData.n;for(let Jt=0;Jt<yi;Jt++){let _n=Y[Jt%2].position,Sn=(w*.45+Jt/yi)%1;si[Jt*3]=_n.x+Math.sin(w*2+Jt)*.04*Sn,si[Jt*3+1]=_n.y+.07+Sn*.38,si[Jt*3+2]=_n.z+Math.cos(w*1.7+Jt)*.03*Sn}Ft.geometry.attributes.position.needsUpdate=!0}function wa(w){let P=De.terr;ln(P.x1-1,P.y,P.z0+1.45,1.9),$n(w);let U=Q.position,j=U.z+.38,ft=(Ye,pi)=>{let si=j+.1+Ye.T*.35;En(Ye,pi,si+Ye.T*.34,Math.PI);let yi=Ye.H*.035;Ye.hips.position.set(0,yi+Ye.T*.92,0);for(let Jt=0;Jt<2;Jt++)_s(Ye,(Jt?1:-1)*Ye.H*.06,0,-(Ye.Sn*.97-Ye.T*.36),oe),oe.y=yi+.015,Lr(Ye,Jt,oe,un(Ye,0,-.35,1,Dr)),J(Ye,Jt,Math.PI*.92);Ye.torso.rotation.x=.7},st=E.dad,Vt=E.mom;ft(st,U.x+.42);let qt=w*.8%1,xt=Math.sin(qt*Math.PI*2);oe.set(U.x+.32+xt*.03,.2+Math.max(0,xt)*.07,U.z+.06-xt*.06),Ce.set(0,.09+Math.max(0,-xt)*.04,.13).add(oe),Ve.position.copy(Ce),Ve.up.set(0,0,-1),Ve.lookAt(oe),Ve.rotateX(-Math.PI/2),Ve.updateMatrixWorld(),$e(st,0,ze.set(0,.015,0).applyMatrix4(Ve.matrixWorld)),$e(st,1,kn.set(U.x+.75,.2,j-.02),un(st,.9,-.3,-.3,Yn)),Dt(st,oe),ft(Vt,U.x+.98-.2);let kt=(w*.35+.3)%1,Te=Tn(on(kt,.1,.45))*(1-Tn(on(kt,.85,1)));jn.set(U.x+.75,cs(.42,.17,Te),cs(j+.02,U.z+.08,Te)),Fe.position.copy(jn),$e(Vt,0,oe.copy(jn).add(Ce.set(.075,.03,.01)),un(Vt,-.9,-.4,-.3,Yn)),$e(Vt,1,oe.copy(jn).add(Ce.set(-.075,.03,.01)),un(Vt,.9,-.4,-.3,Yn)),Dt(Vt,jn);let Re=P.x1+2,en=P.z1+3.2,Pe=1.6,Cn=.72,wn=w*Cn,We=w*Cn-.6,Ae=E.kid1,Rn=E.kid2;En(Ae,Re+Math.cos(wn)*Pe,en+Math.sin(wn)*Pe,Math.atan2(-Math.sin(wn),Math.cos(wn))),Ot(Ae,wn*Pe/(4*Ae.legL*Math.sin(.62*.9))*2*Math.PI,.9,!0),En(Rn,Re+Math.cos(We)*(Pe+.6),en+Math.sin(We)*(Pe+.6),Math.atan2(-Math.sin(We),Math.cos(We))),Ot(Rn,We*(Pe+.6)/(4*Rn.legL*Math.sin(.62))*2*Math.PI+1,1,!0),tn.position.set(Re+2.2+Math.sin(w*.7)*.6,5.2+Math.sin(w*1.1)*.35,en-2.2+Math.cos(w*.6)*.4),tn.rotation.set(-.35+Math.sin(w*1.3)*.1,-.5,Math.sin(w*.9)*.22),tn.updateMatrixWorld(),Ce.set(0,-.12,.02).applyMatrix4(tn.matrixWorld),Ae.root.updateMatrixWorld(!0),oe.setFromMatrixPosition(Ae.sh[1].matrixWorld),ze.subVectors(Ce,oe).normalize(),kn.copy(oe).addScaledVector(ze,Ae.U+Ae.G*.92),$e(Ae,1,kn,un(Ae,.6,-.8,.1,Yn)),Dt(Ae,Ce,.8),Dt(Rn,tn.position,.6),Ht(Ae,1,oe);let Mn=In.geometry.attributes.position.array,Kn=oe.distanceTo(Ce);for(let Ye=0;Ye<pe;Ye++){let pi=Ye/(pe-1);Mn[Ye*3]=cs(oe.x,Ce.x,pi),Mn[Ye*3+1]=cs(oe.y,Ce.y,pi)-Math.sin(pi*Math.PI)*Kn*.05,Mn[Ye*3+2]=cs(oe.z,Ce.z,pi)}In.geometry.attributes.position.needsUpdate=!0,ze.set(0,-.75,0).applyMatrix4(tn.matrixWorld),sn.forEach((Ye,pi)=>{let si=Ye.geometry,yi=si.userData.base,Jt=si.attributes.position.array;for(let _n=0;_n<Jt.length;_n+=3){let Sn=-yi[_n+1]/1.8;Jt[_n]=yi[_n]+Math.sin(w*6+Sn*6+pi)*.18*Sn,Jt[_n+2]=Math.cos(w*5+Sn*5+pi)*.12*Sn}si.attributes.position.needsUpdate=!0,Ye.position.copy(ze).add(jn.set(pi?.03:-.03,0,0)),Ye.rotation.set(0,-.6,.35+Math.sin(w*1.5+pi)*.12)})}function To(w){let P=De.terr,U=E.mom,j=hn.position;En(U,j.x,j.z-.1,0,P.y),U.hips.position.set(0,ti+U.H*.05,0),U.torso.rotation.x=-(Math.PI/2-Xn)-.06;for(let We=0;We<2;We++){let Ae=We?1:-1,Rn=We===1;_s(U,Ae*U.H*.06,0,Rn?.5:.72,oe),oe.y=P.y+ti+(Rn?U.ankleH:U.ankleH*1.6),Lr(U,We,oe,un(U,Ae*.15,1,.3,Dr)),J(U,We,Rn?0:-.9)}let ft=U.torsoL+U.neckL+U.headD/2,st=Math.sin(w*1.2)*.004;Fn(U,.02,U.torsoL*.82+st,U.td/2+.26,oe),Fn(U,0,ft+U.headD*.06,U.headD*.43,Ce),Ut.position.copy(oe),ze.subVectors(Ce,oe).normalize(),U.torso.updateWorldMatrix(!0,!1),kn.set(0,1,0).transformDirection(U.torso.matrixWorld),kn.addScaledVector(ze,-kn.dot(ze)).normalize(),jn.crossVectors(kn,ze),ms.makeBasis(jn,kn,ze),Ut.quaternion.setFromRotationMatrix(ms),Ut.updateMatrixWorld();let Vt=w/6%1,qt=Tn(on(Vt,.82,.97));if(xn.visible=qt>0&&qt<1,xn.rotation.set(0,-an-qt*(Math.PI-2*an),0),xn.position.set(0,0,.012+Math.sin(qt*Math.PI)*.01),$e(U,0,oe.set(X*.88,-ei*.32,-.03).applyMatrix4(Ut.matrixWorld),un(U,-.35,-1,-.15,Yn)),$e(U,1,oe.set(-X*.88,-ei*.32,-.03).applyMatrix4(Ut.matrixWorld),un(U,.35,-1,-.15,Yn)),qt>0&&qt<1){let We=Math.sin(Math.PI*on(qt,0,.7));oe.set(X*.88,-ei*.32,-.03).applyMatrix4(Ut.matrixWorld),Ce.set(X-.03,ei*.18,.03).applyMatrix4(xn.matrixWorld),$e(U,0,ye.lerpVectors(oe,Ce,We),un(U,-.35,-1,-.15,Yn))}Dt(U,Ut.position),U.head.updateWorldMatrix(!0,!1),ii.position.set(0,U.headD*.06,U.headD*.5).applyMatrix4(U.head.matrixWorld),U.head.getWorldQuaternion(ii.quaternion);let xt=E.dad,kt=Et.position;En(xt,kt.x-.05,kt.z-.6,0,P.y),K(xt,-.01,0,.04),xt.torso.rotation.x=.16;let Te=w/2.2%1,Re=(Math.floor(w/2.2)%4+4)%4,en=Math.sin(Math.PI*on(Te,.25,.75));zn.forEach((We,Ae)=>{We.position.copy(We.userData.home),We.rotation.set(Math.PI/2,0,Ae===Re?Math.PI*Tn(on(Te,.3,.7))*0:0)});let Pe=zn[Re];oe.copy(Pe.userData.home),oe.y+=en*.09,Pe.position.copy(oe),Pe.rotation.set(Math.PI/2+Math.PI*Tn(on(Te,.3,.7)),0,0),Ce.copy(oe).add(ze.set(.04,.15,-.28)),Me.position.copy(Ce),Me.up.set(0,1,0),Me.lookAt(oe),$e(xt,0,Ce,un(xt,-.8,-.6,-.2,Yn)),Fn(xt,.2,xt.torsoL*.12,.05,kn),$e(xt,1,kn,un(xt,1,-.1,-.4,Yn)),Dt(xt,oe);let Cn=ne.geometry.attributes.position.array,wn=ne.userData.n;for(let We=0;We<wn;We++){let Ae=(w*.3+We/wn)%1;Cn[We*3]=kt.x+Math.sin(w+We*1.3)*.1+Ae*.6,Cn[We*3+1]=kt.y+1+Ae*2.4,Cn[We*3+2]=kt.z+Math.cos(w*.8+We)*.1+Ae*.2}ne.geometry.attributes.position.needsUpdate=!0,Nr(w)}let Se={CYC:9,R1:.6,C1:2,R2:3.2,C2:4.45,RUN:4.85,GIVE:6.7,TAKE:7.3,BACK:7.6},On=(w,P)=>un(w,0,0,.1,P);function Eo(w,P,U,j){let ft=w.torsoL,st=Tn(on(P,U-.6,U-.12)),Vt=Tn(on(P,U-.12,U)),qt=Tn(on(P,U,U+.35)),xt=Tn(on(P,U+.35,U+.9));return Fn(w,-.08,ft*.55,.26,ze),Fn(w,.16,ft*.62,.2,kn),Fn(w,-.26,ft*.7,.38,jn),Fn(w,-.34,ft*.72,.18,ye),j.copy(ze).lerp(kn,st).lerp(jn,Vt).lerp(ye,qt).lerp(ze,xt),w.torso.rotation.y+=.45*st-.75*Vt*(1-xt),j}let Ue=new R,bi=new R,ks=new R;function Dn(w,P){let U=E.kid1,j=E.kid2,ft=vt.A,st=vt.B;En(U,ft.x,ft.z,fn(ft.x,ft.z,st.x,st.z));let Vt=Math.sin(Math.PI*on(w,Se.GIVE-.3,Se.TAKE+.6));K(U,-U.legL*.3*Vt,-.1*Vt,.04),U.torso.rotation.x=.7*Vt,Vt>.01?(ie(Ue),fi(bi),Ue.addScaledVector(bi,.1),On(U,bi),ks.copy(Ue).sub(bi),Fn(U,-.1,U.torsoL*.5,.25,bi),ks.lerpVectors(bi,ks,Tn(Vt*1.4)),$e(U,0,ks)):$e(U,0,Eo(U,w<Se.CYC/2?w:w-Se.CYC,Se.R1,Ue)),Fn(U,.2,U.torsoL*.08,.07,bi),$e(U,1,bi,un(U,.5,-.2,-1,Yn)),En(j,st.x,st.z,fn(st.x,st.z,ft.x,ft.z)),K(j,-.006,0,.03);let qt=Tn(on(w,Se.C1-.6,Se.C1-.1))*(1-Tn(on(w,Se.C1+.2,Se.C1+.7)));w<Se.C1+.7&&qt>.001?(Fn(j,-.08,j.torsoL*.55,.26,Ue),Fn(j,-.12,j.torsoL*.85,.36,bi),$e(j,0,ks.lerpVectors(Ue,bi,qt)),Fn(j,.12,j.torsoL*.8,.34,bi),Fn(j,.14,j.torsoL*.4,.1,Ue),$e(j,1,ks.lerpVectors(Ue,bi,qt))):($e(j,0,Eo(j,w,Se.R2,Ue)),Fn(j,.19,j.torsoL*.1,.08,bi),$e(j,1,bi,un(j,.5,-.2,-1,Yn)));let xt=vt.Wt,kt=vt.Dc,Te=vt.Ad,Re=P;if(Re<Se.R2){let en=Tn(Re/.8);ln(xt.x,0,xt.z,Kh(fn(Te.x,Te.z,xt.x,xt.z),fn(xt.x,xt.z,st.x,st.z),en)),qe(),v.tail.rotation.x=.6+Math.sin(Qn*6)*.35}else if(Re<Se.RUN){let en=Tn(on(Re,Se.R2,Se.C2-.25));Ue.lerpVectors(xt,kt,en);let Pe=Math.sin(Math.PI*on(Re,Se.C2-.35,Se.C2+.35)),Cn=Kh(fn(xt.x,xt.z,st.x,st.z),fn(xt.x,xt.z,kt.x,kt.z),Tn(on(Re,Se.R2,Se.R2+.35)));ln(Ue.x,Pe*.45,Ue.z,Kh(Cn,fn(kt.x,kt.z,st.x,st.z),Tn(on(Re,Se.C2-.6,Se.C2-.3)))),Pe>0?An(Pe):(ge(en*xt.distanceTo(kt)/bn*2*Math.PI,1),Si(1-Tn(on(Re,Se.R2,Se.R2+.35)))),v.jaw.rotation.x=.35*Math.sin(Math.PI*on(Re,Se.C2-.3,Se.C2+.05))}else if(Re<Se.GIVE){let en=Tn(on(Re,Se.RUN,Se.GIVE));Ue.lerpVectors(kt,Te,en),ln(Ue.x,0,Ue.z,Kh(fn(kt.x,kt.z,Te.x,Te.z),fn(Te.x,Te.z,ft.x,ft.z),Tn(on(en,.8,1)))),ge(en*kt.distanceTo(Te)/bn*2*Math.PI,1-Tn(on(en,.85,1))),v.jaw.rotation.x=.12}else if(ln(Te.x,0,Te.z,fn(Te.x,Te.z,ft.x,ft.z)),v.body.position.y=.34,v.head.rotation.x=-.1,v.jaw.rotation.x=Re<Se.TAKE?.12:.3,v.tail.rotation.x=.6+Math.sin(Qn*8)*.4,Re>Se.BACK){let en=Tn(on(Re,Se.BACK,Se.CYC-.35)),Pe=Tn(on(Re,Se.CYC-.45,Se.CYC));Ue.lerpVectors(Te,xt,en),dn(),ln(Ue.x,0,Ue.z,fn(Te.x,Te.z,xt.x,xt.z)),Pe>0?(qe(),v.body.rotation.x*=Pe,v.body.position.y=cs(.36,.3,Pe),v.body.position.z=.05*Pe,v.legs.forEach(Cn=>Cn.rotation.x*=Pe),v.head.rotation.x*=Pe):ge(en*Te.distanceTo(xt)/bn*2*Math.PI,1-Tn(on(Re,Se.CYC-.7,Se.CYC-.35))*.5),v.jaw.rotation.x=0,v.tail.rotation.x=.6+Math.sin(Qn*6)*.35}}let Qn=0;function Nr(w){Qn=w;let P=Se.CYC,U=(w%P+P)%P,j=new R,ft=new R,st=E.kid1,Vt=E.kid2,qt=(Re,en)=>Ht(Re,0,en).add(On(Re,oe)),xt=Re=>(ie(Re),Re.add(fi(oe).multiplyScalar(.1))),kt=(Re,en,Pe,Cn,wn)=>{re.position.lerpVectors(Re,en,Pe),re.position.y+=Math.sin(Pe*Math.PI)*Cn,Ce.subVectors(en,Re),Ce.set(-Ce.z,0,Ce.x).normalize(),re.position.addScaledVector(Ce,Math.sin(Pe*Math.PI)*wn)};U<Se.R1||U>=Se.TAKE?(Dn(U,U),qt(st,re.position)):U<Se.C1?(Dn(Se.R1,Se.R1),qt(st,j),Dn(Se.C1,Se.C1),qt(Vt,ft),Dn(U,U),kt(j,ft,1-Math.pow(1-on(U,Se.R1,Se.C1),1.25),.7,.5)):U<Se.R2?(Dn(U,U),qt(Vt,re.position)):U<Se.C2?(Dn(Se.R2,Se.R2),qt(Vt,j),Dn(Se.C2,Se.C2),xt(ft),Dn(U,U),kt(j,ft,1-Math.pow(1-on(U,Se.R2,Se.C2),1.25),.8,-.4)):(Dn(U,U),xt(re.position));let Te=U>=Se.R1&&U<Se.C1||U>=Se.R2&&U<Se.C2;re.rotation.set(Te?.12*Math.sin(w*3):0,Te?w*18:0,Te?.1:0),Dt(st,re.position,U>=Se.R1+.1&&U<Se.GIVE-.4?.8:1),Dt(Vt,re.position,.9)}let Vi=14,Ao=null,io=new Map,Gs=null;function Vs(w,P,U,j,ft,st){let Vt=w.x.toFixed(2)+w.z.toFixed(2)+P.x.toFixed(2)+P.z.toFixed(2)+U,qt=io.get(Vt);if(!qt){let xt=De.Wm/2+2+U*.3,kt=De.Dm/2+2.3+U*.3;qt=new la([w.clone(),new R((w.x+xt)/2,0,kt),new R(xt-.3,0,kt-.15),new R(xt,0,De.Dm/2+.9),new R(xt,0,-De.Dm/2-.8),P.clone()],!1,"centripetal"),qt.arcLengthDivisions=80,qt.userData={len:qt.getLength()},io.set(Vt,qt)}return j>0?(qt.getPointAt(Math.min(1,j),ft),st&&qt.getTangentAt(Math.min(1,j),st)):(ft.copy(w),st&&qt.getTangentAt(0,st)),ft.y=0,qt.userData.len}let qi=new R,Hs={dad:.15,mom:.75,kid1:.45,kid2:1.05},Ur=(w,P,U)=>U.set(w,0,P).applyAxisAngle(xs.set(0,1,0),T.rotation.y).add(T.position),Gl=()=>[[E.dad,-.27,-.2,.95,.35,0,2.4],[E.mom,.27,-.24,.95,-.5,.15,2.35],[E.kid1,-.28,.22,.95,-.62,.3,2.6],[E.kid2,.2,.2,.95,-.45,.4,2.55]];function Fr(w,P){let U=De.famC,j=.28,ft=Math.cos(j),st=Math.sin(j),Vt=(Ae,Rn,Mn)=>Mn.set(U.x+Ae*ft+Rn*st,0,U.z-Ae*st+Rn*ft);T.visible=!0,T.position.copy(De.carP),T.rotation.set(0,Math.PI,0),dt.forEach(Ae=>Ae.rotation.set(0,0,0));let qt=P.famGo,xt=qt*Vi,kt=Gl(),Te=0,Re=new R,en=new R;kt.forEach(([Ae,Rn,Mn,Kn,Ye,pi,si])=>{Vt(Rn,Mn,Re),Ur(Kn+.55,Ye,en);let yi=pi+Vs(Re,en,Hs[Ae.name],0,ye)/si;Te=Math.max(Te,yi),Ae.root.userData.hidden=qt>0&&xt>yi+.25});let Pe=Vt(.72,.36,new R),Cn=Ur(1.4,-.55,new R),wn=.3+Vs(Pe,Cn,1.3,0,ye)/3;Te=Math.max(Te,wn+.4);let We=Te+.9;if(Ao=We,qt<=0){kt.forEach(([Ae,Rn,Mn],Kn)=>{Vt(Rn,Mn,ye),En(Ae,ye.x,ye.z,j+(Kn===0?.12:Kn===1?-.12:0)),me(Ae,w,Kn),Ae.head.rotation.y*=.4}),ln(Pe.x,0,Pe.z,j-.35),qe(),v.tail.rotation.x=.6+Math.sin(w*6)*.35,v.head.rotation.y=Math.sin(w*.7)*.3,v.root.userData.hidden=!1,Ta(w);return}kt.forEach(([Ae,Rn,Mn,Kn,Ye,pi,si],yi)=>{Vt(Rn,Mn,Re),Ur(Kn+.55,Ye,en);let Jt=Vs(Re,en,Hs[Ae.name],0,ye),_n=Math.max(0,Math.min(Jt,(xt-pi)*si));if(Vs(Re,en,Hs[Ae.name],Jt>0?_n/Jt:1,ye,qi),xt<pi){En(Ae,ye.x,ye.z,j),me(Ae,w,yi);return}if(_n>=Jt){En(Ae,ye.x,ye.z,fn(ye.x,ye.z,T.position.x,T.position.z));let Sn=Jh((xt-pi-Jt/si)/.25);K(Ae,-Ae.legL*.35*Sn,-.08*Sn,.03),Ae.torso.rotation.x=.5*Sn;return}En(Ae,ye.x,ye.z,Math.atan2(qi.x,qi.z)),Ot(Ae,_n/(4*Ae.legL*Math.sin(si>2?.62:.42))*2*Math.PI,1,si>2)});{let Ae=Vs(Pe,Cn,1.3,0,ye),Rn=Math.max(0,Math.min(Ae,(xt-.3)*3));if(Vs(Pe,Cn,1.3,Rn/Ae,ye,qi),Rn<Ae)ln(ye.x,0,ye.z,Math.atan2(qi.x,qi.z)),ge(w*12,1);else{let Mn=Jh((xt-wn)/.4);Ur(1.4-.9*Mn,-.55,ye),ln(ye.x,Math.sin(Mn*Math.PI)*.45+Mn*.2,ye.z,T.rotation.y-Math.PI/2),An(Math.sin(Mn*Math.PI))}v.root.userData.hidden=xt>wn+.4}if(xt>We){let Ae=xt-We,Rn=1.5*Math.min(Ae,3.7)**2+Math.max(0,Ae-3.7)*11.1;if(!Gs){let Kn=De.carP,Ye=De.roadZ+1.05;Gs=new la([Kn.clone(),new R(Kn.x,0,Ye+4.5),new R(Kn.x-1.2,0,Ye+1.6),new R(Kn.x-4.5,0,Ye),new R(Kn.x-90,0,Ye)],!1,"centripetal"),Gs.arcLengthDivisions=120,Gs.userData={len:Gs.getLength()}}let Mn=Math.min(1,Rn/Gs.userData.len);Gs.getPointAt(Mn,T.position),Gs.getTangentAt(Mn,qi),T.rotation.set(0,Math.atan2(qi.x,qi.z),0),dt.forEach(Kn=>Kn.rotation.x=Rn/.32),T.visible=Rn<75}}function Ta(w){let P=E.dad,U=E.mom,j=E.kid1,ft=E.kid2;i.updateMatrixWorld(!0);let st=Math.sin(w*1.1)*.004;$e(P,1,Fn(U,.07,U.torsoL*.86+st,-.08,oe),un(P,.3,-.6,-1,Yn)),$e(P,0,Fn(j,-.05,j.torsoL*.93,0,oe),un(P,-.8,-.5,-.3,Yn)),$e(U,0,Fn(P,.06,P.torsoL*.35,-.1,oe),un(U,-.2,-.6,-1,Yn)),$e(U,1,Fn(ft,.06,ft.torsoL*.93,0,oe),un(U,.8,-.5,-.3,Yn)),j.root.updateMatrixWorld(!0),ft.root.updateMatrixWorld(!0),oe.setFromMatrixPosition(j.sh[1].matrixWorld),Ce.setFromMatrixPosition(ft.sh[0].matrixWorld),ze.lerpVectors(oe,Ce,.5),ze.y=Math.min(oe.y-j.U-j.F*.6,Ce.y-ft.U-ft.F*.5),ze.addScaledVector(un(j,0,0,1,kn),.06),$e(j,1,jn.copy(ze).add(kn.set(-.025,0,0)),un(j,.6,-.6,-.4,Yn)),$e(ft,0,jn.copy(ze).add(kn.set(.025,0,0)),un(ft,-.6,-.6,-.4,Yn))}let Ws=1;function Ea(w,P){if(!De)return;let U=P.life,j=P.fam>.001&&P.famGo<.999,ft=U>.001?"life":j?"fam":null,st=!!P.car&&ft!=="fam";if(i.visible=!!ft||st,T.visible=st&&!P.carOff,T.visible&&(T.position.copy(De.carF),T.rotation.set(0,Math.PI,0),dt.forEach(qt=>qt.rotation.set(0,0,0))),I.concat([v]).forEach(qt=>qt.root.userData.hidden=!ft||!!(P.peopleOff&&ft==="life")),Object.entries(D).forEach(([qt,xt])=>xt.visible=ft==="life"&&P.scene===qt&&!P.peopleOff),!ft&&!st)return!1;if(!ft)return i.updateMatrixWorld(!0),[[l.cap,o],[l.sph,a],[l.cyl,c]].forEach(([qt,xt])=>{qt.forEach(kt=>xt.setMatrixAt(kt.idx,u)),xt.instanceMatrix.needsUpdate=!0}),lt(),!0;C.forEach(qt=>{let xt=P.scene==="winter"&&ft==="life"?qt.hat:qt.base;qt.p.color.equals(xt)||(qt.p.color.copy(xt),a.setColorAt(qt.p.idx,xt),a.instanceColor.needsUpdate=!0)}),I.forEach(cn),dn(),Ws=ft==="life"?Tn(U/.5):1,ft==="fam"?Fr(w,P):P.scene==="winter"?vs(w):P.scene==="spring"?wa(w):P.scene==="summer"&&To(w),i.updateMatrixWorld(!0);let Vt=(qt,xt)=>{for(let kt of qt){if(kt.owner&&kt.owner.userData.hidden){xt.setMatrixAt(kt.idx,u);continue}h.compose(kt.off,kt.rot?d.setFromEuler(kt.rot):d.identity(),kt.scl),m.multiplyMatrices(kt.node.matrixWorld,h),xt.setMatrixAt(kt.idx,m)}xt.instanceMatrix.needsUpdate=!0};return Vt(l.cap,o),Vt(l.sph,a),Vt(l.cyl,c),lt(),r.transparent=Ws<.999,r.opacity=Ws,!0}return{group:i,layout:Ee,update:Ea,setShadows(w){o.castShadow=a.castShadow=c.castShadow=w},heights(){i.updateMatrixWorld(!0);let w={};return I.forEach(P=>{P.head.updateWorldMatrix(!0,!1);let U=oe.set(0,P.headD*.52,0).applyMatrix4(P.head.matrixWorld).y;w[P.name]=+(U-P.root.position.y).toFixed(3)}),v.body.updateWorldMatrix(!0,!1),w.dog=+(oe.set(0,.125,0).applyMatrix4(v.body.matrixWorld).y-v.root.position.y).toFixed(3),w},points(){i.updateMatrixWorld(!0);let w={},P=U=>{let j=new R;return U.getWorldPosition(j),[+j.x.toFixed(3),+j.y.toFixed(3),+j.z.toFixed(3)]};return I.forEach(U=>{w[U.name]={root:P(U.root),head:P(U.head),torso:P(U.torso),yaw:U.root.rotation.y}}),I.forEach(U=>{w[U.name].feet=U.ank.map(P),w[U.name].hidden=!!U.root.userData.hidden}),w.dog={root:P(v.root),head:P(v.head),yaw:v.root.rotation.y,feet:v.legs.map(U=>{let j=new R(0,-.34,.02);return U.localToWorld(j),[+j.x.toFixed(3),+j.y.toFixed(3),+j.z.toFixed(3)]})},w.frisbee=P(re),w.snowball=P(ot),w.kite=P(tn),w.book=P(Ut),w.grill=P(Et),w.lounger=P(hn),w.sofa=P(W),w.snowman=P(L),w.bed=P(Q),w},famGoneAt(){return Ao==null?.6:Math.min(1,(Ao+3)/Vi)},info(){return{visible:i.visible,car:T.visible&&i.visible,people:i.visible&&!E.dad.root.userData.hidden,opacity:Ws,scenes:Object.fromEntries(Object.entries(D).map(([w,P])=>[w,P.visible]))}}}}var my=`
float h3d_hash(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float h3d_noise(vec3 x){ vec3 i = floor(x); vec3 f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(h3d_hash(i), h3d_hash(i + vec3(1,0,0)), f.x), mix(h3d_hash(i + vec3(0,1,0)), h3d_hash(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(h3d_hash(i + vec3(0,0,1)), h3d_hash(i + vec3(1,0,1)), f.x), mix(h3d_hash(i + vec3(0,1,1)), h3d_hash(i + vec3(1,1,1)), f.x), f.y), f.z); }
`;function $h(i){i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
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
`+my)}function tm(i){i.onBeforeCompile=t=>{$h(t),t.fragmentShader=t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec2 e = min(vH3dUv, 1.0 - vH3dUv);
      float seam = smoothstep(0.012, 0.045, min(e.x, e.y));
      float pores = h3d_noise(vH3dW * 55.0);
      float big = h3d_noise(vH3dW * 2.3);
      diffuseColor.rgb *= (0.93 + 0.07 * big) * (0.95 + 0.06 * pores);
      diffuseColor.rgb = mix(diffuseColor.rgb * vec3(0.80, 0.80, 0.81), diffuseColor.rgb, seam);`)},i.customProgramCacheKey=()=>"h3d-block"}function em(i){i.onBeforeCompile=t=>{$h(t),t.fragmentShader=t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float n1 = h3d_noise(vH3dW * 70.0), n2 = h3d_noise(vH3dW * 1.7);
      diffuseColor.rgb *= 0.965 + 0.045 * n1 + 0.03 * (n2 - 0.5);`)},i.customProgramCacheKey=()=>"h3d-plaster"}function nm(i){i.onBeforeCompile=t=>{$h(t),t.fragmentShader=t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float g1 = h3d_noise(vH3dW * 0.11), g2 = h3d_noise(vH3dW * 0.9), g3 = h3d_noise(vH3dW * 7.0);
      diffuseColor.rgb *= 0.86 + 0.16 * g1 + 0.07 * g2 + 0.06 * g3;
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.06, 1.0, 0.86), smoothstep(0.55, 0.8, g1) * 0.5);`)},i.customProgramCacheKey=()=>"h3d-ground"}function im(i){i.onBeforeCompile=t=>{$h(t),t.fragmentShader=t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      diffuseColor.rgb *= 0.94 + 0.08 * h3d_noise(vec3(vH3dW.x * 9.0, vH3dW.y * 0.5, vH3dW.z * 0.5));`)},i.customProgramCacheKey=()=>"h3d-metal"}function sm(i,t){i.onBeforeCompile=e=>{Object.assign(e.uniforms,t),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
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
 diffuseColor.rgb *= mix(0.72, 1.04, vTip);`)},i.customProgramCacheKey=()=>"h3d-grass"}var fr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var hs=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},gy=new fo(-1,1,1,-1,0,1),Fd=class extends Vn{constructor(){super(),this.setAttribute("position",new je([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new je([0,2,0,0,2,0],2))}},xy=new Fd,pr=class{constructor(t){this._mesh=new Ne(xy,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,gy)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Ma=class extends hs{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof ai?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=ls.clone(t.uniforms),this.material=new ai({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new pr(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Fl=class extends hs{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},jh=class extends hs{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Qh=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new ee);this._width=n.width,this._height=n.height,e=new ri(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ui}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ma(fr),this.copyPass.material.blending=Gi,this.timer=new ul}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Fl!==void 0&&(o instanceof Fl?n=!0:o instanceof jh&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new ee);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var tu=class extends hs{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Nt}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var rm={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Nt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Sa=class i extends hs{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new ee(t.x,t.y):new ee(256,256),this.clearColor=new Nt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new ri(r,o,{type:ui,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let m=new ri(r,o,{type:ui,depthBuffer:!1});m.texture.name="UnrealBloomPass.h"+h,m.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(m);let d=new ri(r,o,{type:ui,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=rm;this.highPassUniforms=ls.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ai({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ee(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ls.clone(fr.uniforms),this.blendMaterial=new ai({uniforms:this.copyUniforms,vertexShader:fr.vertexShader,fragmentShader:fr.fragmentShader,premultipliedAlpha:!0,blending:$r,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Nt,this._oldClearAlpha=1,this._basic=new ji,this._fsQuad=new pr(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ee(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],c=o+1<t?e[o+1]:0,l=a+c;s.push((o*a+(o+1)*c)/l),r.push(l)}return new ai({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new ee(.5,.5)},direction:{value:new ee(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}};Sa.BlurDirectionX=new ee(1,0);Sa.BlurDirectionY=new ee(0,1);var Ol={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var eu=class extends hs{constructor(){super(),this.isOutputPass=!0,this.uniforms=ls.clone(Ol.uniforms),this.material=new ha({name:Ol.name,uniforms:this.uniforms,vertexShader:Ol.vertexShader,fragmentShader:Ol.fragmentShader}),this._fsQuad=new pr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},vn.getTransfer(this._outputColorSpace)===Gn&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ml?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===gl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===xl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===go?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===vl?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===yl?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===_l&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Bl={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new ee},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new Je},cameraProjectionMatrixInverse:{value:new Je},cameraWorldMatrix:{value:new Je},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new R(-1,-1,-1)},sceneBoxMax:{value:new R(1,1,1)}},vertexShader:`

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
		}`},zl={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},nu={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function om(i=5){let t=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),e=_y(t),n=e.length,s=new Uint8Array(n*4);for(let o=0;o<n;++o){let a=e[o],c=2*Math.PI*a/n,l=new R(Math.cos(c),Math.sin(c),0).normalize();s[o*4]=(l.x*.5+.5)*255,s[o*4+1]=(l.y*.5+.5)*255,s[o*4+2]=127,s[o*4+3]=255}let r=new wr(s,t,t);return r.wrapS=Us,r.wrapT=Us,r.needsUpdate=!0,r}function _y(i){let t=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),e=t*t,n=Array(e).fill(0),s=Math.floor(t/2),r=t-1;for(let o=1;o<=e;){if(s===-1&&r===t?(r=t-2,s=0):(r===t&&(r=0),s<0&&(s=t-1)),n[s*t+r]!==0){r-=2,s++;continue}else n[s*t+r]=o++;r++,s--}return n}var kl={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:Od(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new ee},cameraProjectionMatrixInverse:{value:new Je},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function Od(i,t,e){let n=vy(i,t,e),s="vec3[SAMPLES](";for(let r=0;r<i;r++){let o=n[r];s+=`vec3(${o.x}, ${o.y}, ${o.z})${r<i-1?",":")"}`}return s}function vy(i,t,e){let n=[];for(let s=0;s<i;s++){let r=2*Math.PI*t*s/i,o=Math.pow(s/(i-1),e);n.push(new R(Math.cos(r),Math.sin(r),o))}return n}var iu=class{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(t,e){let n,s,r,o=.5*(Math.sqrt(3)-1),a=(t+e)*o,c=Math.floor(t+a),l=Math.floor(e+a),h=(3-Math.sqrt(3))/6,m=(c+l)*h,d=c-m,u=l-m,_=t-d,S=e-u,x,p;_>S?(x=1,p=0):(x=0,p=1);let y=_-x+h,E=S-p+h,v=_-1+2*h,I=S-1+2*h,C=c&255,g=l&255,M=this.perm[C+this.perm[g]]%12,B=this.perm[C+x+this.perm[g+p]]%12,D=this.perm[C+1+this.perm[g+1]]%12,G=.5-_*_-S*S;G<0?n=0:(G*=G,n=G*G*this._dot(this.grad3[M],_,S));let W=.5-y*y-E*E;W<0?s=0:(W*=W,s=W*W*this._dot(this.grad3[B],y,E));let et=.5-v*v-I*I;return et<0?r=0:(et*=et,r=et*et*this._dot(this.grad3[D],v,I)),70*(n+s+r)}noise3d(t,e,n){let s,r,o,a,l=(t+e+n)*.3333333333333333,h=Math.floor(t+l),m=Math.floor(e+l),d=Math.floor(n+l),u=1/6,_=(h+m+d)*u,S=h-_,x=m-_,p=d-_,y=t-S,E=e-x,v=n-p,I,C,g,M,B,D;y>=E?E>=v?(I=1,C=0,g=0,M=1,B=1,D=0):y>=v?(I=1,C=0,g=0,M=1,B=0,D=1):(I=0,C=0,g=1,M=1,B=0,D=1):E<v?(I=0,C=0,g=1,M=0,B=1,D=1):y<v?(I=0,C=1,g=0,M=0,B=1,D=1):(I=0,C=1,g=0,M=1,B=1,D=0);let G=y-I+u,W=E-C+u,et=v-g+u,z=y-M+2*u,nt=E-B+2*u,ut=v-D+2*u,q=y-1+3*u,ct=E-1+3*u,Y=v-1+3*u,L=h&255,ot=m&255,St=d&255,jt=this.perm[L+this.perm[ot+this.perm[St]]]%12,Q=this.perm[L+I+this.perm[ot+C+this.perm[St+g]]]%12,Tt=this.perm[L+M+this.perm[ot+B+this.perm[St+D]]]%12,$t=this.perm[L+1+this.perm[ot+1+this.perm[St+1]]]%12,ue=.6-y*y-E*E-v*v;ue<0?s=0:(ue*=ue,s=ue*ue*this._dot3(this.grad3[jt],y,E,v));let bt=.6-G*G-W*W-et*et;bt<0?r=0:(bt*=bt,r=bt*bt*this._dot3(this.grad3[Q],G,W,et));let ve=.6-z*z-nt*nt-ut*ut;ve<0?o=0:(ve*=ve,o=ve*ve*this._dot3(this.grad3[Tt],z,nt,ut));let Fe=.6-q*q-ct*ct-Y*Y;return Fe<0?a=0:(Fe*=Fe,a=Fe*Fe*this._dot3(this.grad3[$t],q,ct,Y)),32*(s+r+o+a)}noise4d(t,e,n,s){let r=this.grad4,o=this.simplex,a=this.perm,c=(Math.sqrt(5)-1)/4,l=(5-Math.sqrt(5))/20,h,m,d,u,_,S=(t+e+n+s)*c,x=Math.floor(t+S),p=Math.floor(e+S),y=Math.floor(n+S),E=Math.floor(s+S),v=(x+p+y+E)*l,I=x-v,C=p-v,g=y-v,M=E-v,B=t-I,D=e-C,G=n-g,W=s-M,et=B>D?32:0,z=B>G?16:0,nt=D>G?8:0,ut=B>W?4:0,q=D>W?2:0,ct=G>W?1:0,Y=et+z+nt+ut+q+ct,L=o[Y][0]>=3?1:0,ot=o[Y][1]>=3?1:0,St=o[Y][2]>=3?1:0,jt=o[Y][3]>=3?1:0,Q=o[Y][0]>=2?1:0,Tt=o[Y][1]>=2?1:0,$t=o[Y][2]>=2?1:0,ue=o[Y][3]>=2?1:0,bt=o[Y][0]>=1?1:0,ve=o[Y][1]>=1?1:0,Fe=o[Y][2]>=1?1:0,ce=o[Y][3]>=1?1:0,Ve=B-L+l,tn=D-ot+l,sn=G-St+l,pe=W-jt+l,In=B-Q+2*l,Un=D-Tt+2*l,hn=G-$t+2*l,ti=W-ue+2*l,Xn=B-bt+3*l,ni=D-ve+3*l,ii=G-Fe+3*l,Ut=W-ce+3*l,X=B-1+4*l,ei=D-1+4*l,an=G-1+4*l,xn=W-1+4*l,Et=x&255,zn=p&255,Me=y&255,re=E&255,T=a[Et+a[zn+a[Me+a[re]]]]%32,b=a[Et+L+a[zn+ot+a[Me+St+a[re+jt]]]]%32,F=a[Et+Q+a[zn+Tt+a[Me+$t+a[re+ue]]]]%32,Z=a[Et+bt+a[zn+ve+a[Me+Fe+a[re+ce]]]]%32,pt=a[Et+1+a[zn+1+a[Me+1+a[re+1]]]]%32,at=.6-B*B-D*D-G*G-W*W;at<0?h=0:(at*=at,h=at*at*this._dot4(r[T],B,D,G,W));let dt=.6-Ve*Ve-tn*tn-sn*sn-pe*pe;dt<0?m=0:(dt*=dt,m=dt*dt*this._dot4(r[b],Ve,tn,sn,pe));let tt=.6-In*In-Un*Un-hn*hn-ti*ti;tt<0?d=0:(tt*=tt,d=tt*tt*this._dot4(r[F],In,Un,hn,ti));let ht=.6-Xn*Xn-ni*ni-ii*ii-Ut*Ut;ht<0?u=0:(ht*=ht,u=ht*ht*this._dot4(r[Z],Xn,ni,ii,Ut));let Rt=.6-X*X-ei*ei-an*an-xn*xn;return Rt<0?_=0:(Rt*=Rt,_=Rt*Rt*this._dot4(r[pt],X,ei,an,xn)),27*(h+m+d+u+_)}_dot(t,e,n){return t[0]*e+t[1]*n}_dot3(t,e,n,s){return t[0]*e+t[1]*n+t[2]*s}_dot4(t,e,n,s,r){return t[0]*e+t[1]*n+t[2]*s+t[3]*r}};var ba=class i extends hs{constructor(t,e,n=512,s=512,r,o,a){super(),this.width=n,this.height=s,this.clear=!0,this.camera=e,this.scene=t,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=om(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new ri(this.width,this.height,{type:ui,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new ai({defines:Object.assign({},Bl.defines),uniforms:ls.clone(Bl.uniforms),vertexShader:Bl.vertexShader,fragmentShader:Bl.fragmentShader,blending:Gi,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new rl,this.normalMaterial.blending=Gi,this.pdMaterial=new ai({defines:Object.assign({},kl.defines),uniforms:ls.clone(kl.uniforms),vertexShader:kl.vertexShader,fragmentShader:kl.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new ai({defines:Object.assign({},zl.defines),uniforms:ls.clone(zl.uniforms),vertexShader:zl.vertexShader,fragmentShader:zl.fragmentShader,blending:Gi}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new ai({uniforms:ls.clone(fr.uniforms),vertexShader:fr.vertexShader,fragmentShader:fr.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:pl,blendDst:mo,blendEquation:Os,blendSrcAlpha:fl,blendDstAlpha:mo,blendEquationAlpha:Os}),this.blendMaterial=new ai({uniforms:ls.clone(nu.uniforms),vertexShader:nu.vertexShader,fragmentShader:nu.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:jc,blendSrc:pl,blendDst:mo,blendEquation:Os,blendSrcAlpha:fl,blendDstAlpha:mo,blendEquationAlpha:Os}),this._fsQuad=new pr(null),this._originalClearColor=new Nt,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}setSize(t,e){this.width=t,this.height=e,this.gtaoRenderTarget.setSize(t,e),this.normalRenderTarget&&this.normalRenderTarget.setSize(t,e),this.pdRenderTarget.setSize(t,e),this.gtaoMaterial.uniforms.resolution.value.set(t,e),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(t,e),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(t,e){if(t!==void 0)this.depthTexture=t,this.normalTexture=e,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){let s=new Qs;s.format=nr,s.type=Cr,this.normalRenderTarget=new ri(this.width,this.height,{minFilter:Ti,magFilter:Ti,type:ui,depthTexture:s})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}let n=this.normalTexture?1:0;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(t){t?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(t.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(t.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(t){t.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=t.radius),t.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=t.distanceExponent),t.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=t.thickness),t.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=t.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),t.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=t.scale),t.samples!==void 0&&t.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=t.samples,this.gtaoMaterial.needsUpdate=!0),t.screenSpaceRadius!==void 0&&(t.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=t.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(t){let e=!1;t.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=t.lumaPhi),t.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=t.depthPhi),t.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=t.normalPhi),t.radius!==void 0&&t.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=t.radius),t.radiusExponent!==void 0&&t.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=t.radiusExponent,e=!0),t.rings!==void 0&&t.rings!==this.pdRings&&(this.pdRings=t.rings,e=!0),t.samples!==void 0&&t.samples!==this.pdSamples&&(this.pdSamples=t.samples,e=!0),e&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Od(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,e,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case i.OUTPUT.Off:break;case i.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Gi,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=Gi,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=Gi,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=Gi,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Gi,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(t,this.blendMaterial,this.renderToScreen?null:e);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(t,e,n,s,r){t.getClearColor(this._originalClearColor);let o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this._fsQuad.material=e,this._fsQuad.render(t),t.autoClear=a,t.setClearColor(this._originalClearColor),t.setClearAlpha(o)}_renderOverride(t,e,n,s,r){t.getClearColor(this._originalClearColor);let o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,s=e.clearColor||s,r=e.clearAlpha||r,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this.scene.overrideMaterial=e,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=a,t.setClearColor(this._originalClearColor),t.setClearAlpha(o)}_overrideVisibility(){let t=this.scene,e=this._visibilityCache;t.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,e.push(n))})}_restoreVisibility(){let t=this._visibilityCache;for(let e=0;e<t.length;e++)t[e].visible=!0;t.length=0}_generateNoise(t=64){let e=new iu,n=t*t*4,s=new Uint8Array(n);for(let o=0;o<t;o++)for(let a=0;a<t;a++){let c=o,l=a;s[(o*t+a)*4]=(e.noise(c,l)*.5+.5)*255,s[(o*t+a)*4+1]=(e.noise(c+t,l)*.5+.5)*255,s[(o*t+a)*4+2]=(e.noise(c,l+t)*.5+.5)*255,s[(o*t+a)*4+3]=(e.noise(c+t,l+t)*.5+.5)*255}let r=new wr(s,t,t,ws,ts);return r.wrapS=Us,r.wrapT=Us,r.needsUpdate=!0,r}};ba.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var yy={uniforms:{tDiffuse:{value:null},uTime:{value:0},uVig:{value:.32},uGrain:{value:.035},uNight:{value:0},uRes:{value:new ee(1,1)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
    }`};function am(i,t,e,n,s,r){if(n==="low")return null;let o=new ri(s,r,{type:ui,samples:n==="high"?4:0}),a=new Qh(i,o);a.addPass(new tu(t,e));let c=null;if(n==="high"){c=new ba(t,e,s,r),c.output=ba.OUTPUT.Default,c.blendIntensity=.85,c.updateGtaoMaterial({radius:.55,distanceExponent:1.4,thickness:1.2,scale:1,samples:12}),c.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:6,rings:2,samples:12});let m=c.setSize.bind(c);c.setSize=(d,u)=>m(Math.max(1,d>>1),Math.max(1,u>>1)),a.addPass(c)}let l=new Sa(new ee(s/2,r/2),0,.55,1.6);l.enabled=!1,a.addPass(l),a.addPass(new eu);let h=new Ma(yy);return a.addPass(h),{composer:a,bloom:l,grade:h,gtao:c,setSize(m,d,u){a.setPixelRatio(u),a.setSize(m,d),l.resolution.set(m*u/2,d*u/2),h.uniforms.uRes.value.set(m*u,d*u)},dispose(){a.dispose(),c&&c.dispose()}}}var Ts=window.gsap,Wn=i=>i<0?0:i>1?1:i,eo=i=>1-Math.pow(1-i,3),lm=i=>1+2.4*Math.pow(i-1,3)+1.4*Math.pow(i-1,2),yn=(i,t,e)=>i+(t-i)*e,Pt=i=>new Nt(i),Bd=(i,t,e,n)=>i.copy(t).lerp(e,n),Ai=12400,xi=1e4,Mi=400,My=[[2400,400,2500,3300],[4e3,400,4100,2e3],[5700,400,5800,2e3],[2500,2e3,8700,2100],[400,3300,7600,3400],[6e3,3400,6100,9600],[7500,3400,7600,5900],[6100,5900,8700,6e3],[8700,400,8800,9600],[8800,3300,12e3,3400],[8800,5e3,12e3,5100]],zd=[["N",900,1800,"wh"],["N",7300,8100,"wh"],["N",9700,11100,"w"],["N",3e3,4e3,"d"],["E",3700,4700,"w"],["E",6400,7800,"w"],["S",9700,11300,"w"],["S",6700,8100,"w"],["S",800,2400,"w"],["S",3300,5100,"d"],["W",7300,8900,"w"],["W",4300,5700,"w"]],Sy=[["h",2700,800,2050],["h",4600,700,2050],["h",6100,700,2050],["v",2350,800,2450],["v",2350,800,8750],["v",3550,800,8750],["v",5150,700,8750],["v",5050,700,7550],["h",7800,800,5950],["h",2700,1600,3350]],no=[8800,3400,12e3,5e3],Ir=[800,1e4,5800,12500],So=[2500,-1400,4500,0],Be=.4,Di=.25,bo=11,wo=.25,ir=Be+bo*Di+wo,Ci=di.degToRad(30),Fi=.5,Qe={block:Pt("#DAD7D0"),concrete:Pt("#A9A7A1"),sand:Pt("#C9B28C"),earth:Pt("#5E5042"),xps:Pt("#B8C3C4"),pile:Pt("#3A3C41"),wood:Pt("#B08D66"),yellow:Pt("#FFC014"),metal:Pt("#555B64"),plaster:Pt("#E9E3D7"),plinth:Pt("#3B3C40"),frame:Pt("#26282C"),glass:Pt("#56677A"),deck:Pt("#8A684A"),picket:Pt("#7E6853"),paver:Pt("#A6A197"),spruce:Pt("#FFFFFF"),grassDry:Pt("#95A178"),grass:Pt("#6F8A4E"),snow:Pt("#F1F3F5"),autumnGrass:Pt("#B09A62"),birchLeaf:Pt("#86A05E"),autumnLeaf:Pt("#D99A35"),bush:Pt("#56714A"),warm:Pt("#FFB46A"),soffit:Pt("#D9D3C7"),sill:Pt("#A3A7AD")};function by(i,t){t=t||{};let e=!!t.reduce;Ts&&Ts.ticker.lagSmoothing(250,50);let n=t.onEvent||function(){},s=Math.min(window.innerWidth,window.innerHeight)<600||/Mobi|Android/i.test(navigator.userAgent),r=t.gl&&t.gl.context&&!t.gl.context.isContextLost()?{canvas:t.gl.canvas,context:t.gl.context}:{},o=new Vh(Object.assign({antialias:!0,alpha:!1,powerPreference:"high-performance"},r)),a=o.getContext(),c=a.getExtension("WEBGL_debug_renderer_info"),l=c?String(a.getParameter(c.UNMASKED_RENDERER_WEBGL)):"",h=new URLSearchParams(location.search).get("q"),m=/SwiftShader|llvmpipe|Mali-(4|T[67])|Adreno \(TM\) [345]\d\d|PowerVR SGX|Intel\(R\) HD Graphics [2-5]\d{2,3}\b/i.test(l),d=/Radeon\(TM\) Vega \d|Vega \d Graphics|UHD Graphics|HD Graphics|Iris/i.test(l),u=h||(m?"low":s||d?"medium":"high"),_={high:1.5,medium:s?1.5:1.25,low:1},S=Math.min(window.devicePixelRatio||1,_[u]);o.setPixelRatio(S),i.clientWidth&&i.clientHeight&&o.setSize(i.clientWidth,i.clientHeight,!1),o.outputColorSpace=ss,o.toneMapping=go,o.toneMappingExposure=1,o.shadowMap.enabled=!0,o.shadowMap.type=po,o.shadowMap.autoUpdate=!1,o.localClippingEnabled=!0;let x=o.domElement;x.className="h3d__canvas",i.appendChild(x),i.classList.add("q-"+u);let p=new na,y=new Ji(30,1,.5,600),E={top:{value:Pt("#9DB4C8")},hor:{value:Pt("#E8E3D8")},sunDir:{value:new R(.5,.4,.6).normalize()},sunCol:{value:Pt("#FFE2B8")},sunAmt:{value:.35}},v=new ai({side:Wi,depthWrite:!1,fog:!1,uniforms:E,vertexShader:"varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:"uniform vec3 top; uniform vec3 hor; uniform vec3 sunDir; uniform vec3 sunCol; uniform float sunAmt; varying vec3 vP;void main(){ float h = clamp(vP.y, 0.0, 1.0); vec3 c = mix(hor, top, pow(h, 0.5));float s = max(dot(normalize(vP), sunDir), 0.0); c += sunCol * (pow(s, 6.0) * 0.4 + pow(s, 900.0) * 2.0) * sunAmt;gl_FragColor = vec4(c, 1.0); }"});p.add(new Ne(new Qi(500,32,16),v)),p.fog=new Ja(Pt("#E6D7C2"),75,300);let I=new al(Pt("#C9D7E4"),Pt("#857A69"),1.25);p.add(I);let C=new hl(Pt("#FFF1DE"),2.4);C.castShadow=!0;let g=u==="high"&&!s?2048:1024;C.shadow.mapSize.set(g,g),C.shadow.bias=-4e-4,C.shadow.normalBias=.03,C.shadow.radius=4;let M=C.shadow.camera;M.left=-21,M.right=21,M.top=21,M.bottom=-21,M.near=5,M.far=100,p.add(C,C.target);let B=new da(Pt("#FFB46A"),0,8,1.6),D=new da(Pt("#FFB46A"),0,9,1.6);p.add(B,D);let G=new vo(256,{type:ui,colorSpace:co,minFilter:tr,generateMipmaps:!1,depthBuffer:!1}),W=G.texture;W.isPMREMTexture=!0;for(let A=0;A<=5;A++)W.mipmaps.push({width:256>>A,height:256>>A});{let A=Pt("#9DA6B0"),k=Pt("#B3AFA6"),V=Pt("#5E604E"),H=[k,k,A,V,k,k],yt=o.getRenderTarget(),Lt=o.getClearColor(new Nt),Bt=o.getClearAlpha();try{for(let fe=0;fe<6;fe++)for(let te=0;te<=5;te++)o.setRenderTarget(G,fe,te),o.setClearColor(H[fe],1),o.clear(!0,!1,!1)}catch{}o.setRenderTarget(yt),o.setClearColor(Lt,Bt)}p.environment=W,p.environmentIntensity=.6;let et=u!=="low"?new ri(1,1,{type:ui}):null,z=[];function nt(A){let k=o.getRenderTarget();try{o.setRenderTarget(et),z.push(o.compileAsync(A,y,p))}catch{}o.setRenderTarget(k)}function ut(A,k){let V=o.render,H=[];o.render=(yt,Lt)=>{yt!==k&&H.push(o.compileAsync(yt,Lt))};try{A()}catch{}return o.render=V,o.setRenderTarget(null),H}let q=new va(o),ct=new na;ct.add(new Ne(new Qi(50,24,12),v));let Y=new Ne(new sl(49,24),new ji({color:9078384}));Y.rotation.x=-Math.PI/2,Y.position.y=-1,ct.add(Y);let L={block:new Xt({color:16777215,roughness:.95}),concrete:new Xt({color:Qe.concrete,roughness:.9}),sand:new Xt({color:Qe.sand,roughness:1}),earth:new Xt({color:Qe.earth,roughness:1,transparent:!0,opacity:0,polygonOffset:!0,polygonOffsetFactor:-2,depthWrite:!1}),xps:new Xt({color:Qe.xps,roughness:.8}),pile:new Xt({color:Qe.pile,roughness:.45,metalness:.6}),wood:new Xt({color:Qe.wood,roughness:.85}),yellow:new Xt({color:Qe.yellow,roughness:.6,emissive:Qe.yellow,emissiveIntensity:.15}),metal:new Xt({color:Qe.metal,roughness:.5,metalness:.2}),rib:new Xt({color:Pt("#7E858F"),roughness:.3,metalness:.35}),plaster:new Xt({color:Qe.plaster.clone(),roughness:.93,clippingPlanes:[new rs(new R(0,-1,0),0)]}),plinth:new Xt({color:Qe.plinth,roughness:.8}),frame:new Xt({color:Qe.frame,roughness:.55,metalness:.25}),glass:new Xt({color:Qe.glass,roughness:.04,metalness:.65,emissive:Qe.warm,emissiveIntensity:0}),deck:new Xt({color:16777215,roughness:.82}),picket:new Xt({color:Qe.picket,roughness:.85}),post:new Xt({color:Qe.frame,roughness:.5,metalness:.4}),paver:new Xt({color:16777215,roughness:.95}),spruce:new Xt({color:16777215,roughness:1,vertexColors:!0}),trunk:new Xt({color:16777215,roughness:.9,vertexColors:!0}),leaf:new Xt({color:Qe.birchLeaf.clone(),roughness:1,vertexColors:!0}),bush:new Xt({color:Qe.bush.clone(),roughness:1,vertexColors:!0}),twig:new Xt({color:16777215,roughness:.85,vertexColors:!0}),haze:new Xt({color:Pt("#B9B2AA"),roughness:1,transparent:!0,opacity:.34,depthWrite:!1}),office:new ji({color:Qe.yellow,transparent:!0,opacity:0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4}),roofSnow:new Xt({color:Qe.snow,roughness:.9,transparent:!0,opacity:0}),soffit:new Xt({color:Qe.soffit,roughness:.9}),sill:new Xt({color:Qe.sill,roughness:.4,metalness:.5}),chrome:new Xt({color:Pt("#D2D5DA"),roughness:.25,metalness:.9}),lamp:new Xt({color:Pt("#FFF0D8"),emissive:Qe.warm,emissiveIntensity:0,roughness:.5}),film:new Xt({color:Pt("#DCE5EA"),roughness:.12,metalness:.1,transparent:!0,opacity:.32,depthWrite:!1}),bag:new Xt({color:Pt("#E6E2DA"),roughness:.9}),truck:new Xt({color:16777215,roughness:.5,metalness:.15,vertexColors:!0})};tm(L.block),em(L.plaster),im(L.metal),L.plinth.clippingPlanes=L.plaster.clippingPlanes;{let A=document.createElement("canvas");A.width=64,A.height=8;let k=A.getContext("2d");k.fillStyle="#808080",k.fillRect(0,0,64,8),k.fillStyle="#9a9a9a",k.fillRect(30,0,4,8);let V=new Er(A);V.wrapS=V.wrapT=Us,L.metal.bumpMap=V,L.metal.bumpScale=.6}let ot=u==="low"?80:140,St=new zi(640,640,ot,ot),jt=(A,k)=>{let V=Math.hypot(A,k),H=di.smoothstep(V,26,70);return(Math.sin(A*.04)*Math.cos(k*.045)*3+Math.sin(A*.09+k*.06)*1.1)*H};{let A=St.attributes.position.array,k=St.attributes.normal.array,V=ot+1;for(let H=0;H<A.length;H+=3){let yt=A[H],Lt=-A[H+1];A[H+1]=jt(yt,Lt),A[H+2]=Lt}for(let H=0;H<V;H++)for(let yt=0;yt<V;yt++){let Lt=H*V+yt,Bt=yt>0?Lt-1:Lt,fe=yt<ot?Lt+1:Lt,te=H>0?Lt-V:Lt,rt=H<ot?Lt+V:Lt,zt=(A[fe*3+1]-A[Bt*3+1])/(A[fe*3]-A[Bt*3]),Yt=(A[rt*3+1]-A[te*3+1])/(A[rt*3+2]-A[te*3+2]),it=1/Math.sqrt(zt*zt+1+Yt*Yt);k[Lt*3]=-zt*it,k[Lt*3+1]=it,k[Lt*3+2]=-Yt*it}}let Q=new Xt({color:Qe.grassDry.clone(),roughness:1});nm(Q);let Tt=new Ne(St,Q);Tt.receiveShadow=!0,p.add(Tt);let $t=(A,k)=>{let V=document.createElement("canvas");V.width=V.height=k;let H=V.getContext("2d"),yt=H.createRadialGradient(k/2,k/2,0,k/2,k/2,k/2);return A.forEach(([Lt,Bt])=>yt.addColorStop(Lt,Bt)),H.fillStyle=yt,H.fillRect(0,0,k,k),new Er(V)},ue=$t([[0,"rgba(0,0,0,0.55)"],[.15,"rgba(0,0,0,0.5)"],[1,"rgba(0,0,0,0)"]],128),bt=$t([[0,"rgba(255,200,130,1)"],[.35,"rgba(255,170,90,0.35)"],[1,"rgba(255,150,70,0)"]],64),ve=$t([[0,"rgba(255,255,255,1)"],[1,"rgba(255,255,255,0)"]],32),Fe=new Ne(new zi(1,1),new ji({map:ue,transparent:!0,depthWrite:!1,opacity:0,polygonOffset:!0,polygonOffsetFactor:-3}));Fe.rotation.x=-Math.PI/2,Fe.position.y=.02,p.add(Fe);let ce=[new ji({color:Pt("#3E5548"),fog:!0}),new ji({color:Pt("#6E8584"),fog:!0})],Ve=[Pt("#3E5548"),Pt("#738A88")],tn=new Ne(Ud(190,8,7,3,260),ce[0]),sn=new Ne(Ud(290,16,12,9,200),ce[1]);p.add(tn,sn),p.children.forEach(A=>{A.isMesh&&nt(A)});let pe=new Ie(1,1,1),In=new Pn(.5,.5,1,12),Un=[Nd(1),Nd(2)],hn=Zp(5),ti=Yh(7,7,.17,.13,.6),Xn=Yh(11,4,.35,.42,.3),ni=Jp(9),ii=Yh(13,5,.15,.12,.62),Ut=new oi,X=null,ei=[];{let A=u==="low"?80:u==="medium"?120:170,k=new Ii(Un[0],L.spruce,A),V=new Ii(hn,L.trunk,40),H=new Ii(ti,L.leaf,40),yt=new Ii(ni,L.twig,40),Lt=new Ii(ii,L.haze,40),Bt=to(17),fe=0,te=0;for(let rt=0;rt<A*2&&fe<A;rt++){let zt=Bt()*Math.PI*2,Yt=38+Math.pow(Bt(),.7)*95,it=Math.sin(zt),_t=Math.cos(zt);if(_t>.15&&Yt<110)continue;let ae=it*Yt,gt=_t*Yt,At=jt(ae,gt);if(Bt()<.18&&te<40&&Yt<80){let Mt=9+Bt()*5;Ut.position.set(ae,At,gt),Ut.scale.set(Mt,Mt,Mt),Ut.rotation.set(0,Bt()*6,0),Ut.updateMatrix(),V.setMatrixAt(te,Ut.matrix),H.setMatrixAt(te,Ut.matrix),yt.setMatrixAt(te,Ut.matrix),Lt.setMatrixAt(te,Ut.matrix),te++;continue}let de=11+Bt()*10;Ut.position.set(ae,At-.3,gt),Ut.scale.set(de*(.9+Bt()*.3),de,de*(.9+Bt()*.3)),Ut.rotation.set(0,Bt()*6,0),Ut.updateMatrix(),k.setMatrixAt(fe++,Ut.matrix)}k.count=fe,V.count=te,H.count=te,yt.count=te,Lt.count=te,yt.visible=Lt.visible=!1,p.add(k,V,H,yt,Lt),X=H,ei=[yt,Lt],[k,V,H].forEach(nt)}let an={uTime:{value:0},uWind:{value:u==="low"?0:1},uZone:{value:[0,0,1,1]},uZoneK:{value:0},uHouse:{value:[0,0,1,1]},uHouseK:{value:0},uSnow:{value:0},uGrow:{value:1},uPath:{value:[0,0,.1,.1]},uPathK:{value:0}},xn=new Xt({color:Pt("#FFFFFF"),roughness:.95,side:ki});sm(xn,an);let Et=s?5e3:26e3,zn={high:Et,medium:s?Et:Math.round(Et*.55),low:s?2200:2500},Me=Kp();{let A=Me.attributes.normal;for(let k=0;k<A.count;k++)A.setXYZ(k,0,1,0)}let re=new Ii(Me,xn,Et);{let A=to(99),k=new Nt,V=[Pt("#7C9457"),Pt("#718C4E"),Pt("#87995D"),Pt("#93A062"),Pt("#6A8449")];for(let H=0;H<Et;H++){let yt,Lt,Bt=s?30:34,fe=s?-19:-21,te=s?35:38,rt=s?12:14,zt=s?16:22;if(H%3)yt=(A()-.5)*Bt,Lt=fe+A()*te;else{let it=A()*6.283,_t=rt+A()*zt;yt=Math.cos(it)*_t,Lt=Math.sin(it)*_t}let Yt=.8+A()*.5;Ut.position.set(yt,jt(yt,Lt),Lt),Ut.rotation.set((A()-.5)*.3,A()*6.28,0),Ut.scale.set(Yt,Yt*(.75+A()*.5),Yt),Ut.updateMatrix(),re.setMatrixAt(H,Ut.matrix),re.setColorAt(H,k.copy(V[A()*V.length|0]).multiplyScalar(.94+A()*.14))}re.count=zn[u],re.frustumCulled=!1,re.receiveShadow=!0,p.add(re),nt(re)}class T{constructor(k,V,H,yt,Lt){Lt=Lt||{},this.items=H,this.mode=yt,this.d=Lt.d||.12,this.h=Lt.h||1.6,this.mesh=new Ii(k,V,Math.max(1,H.length)),this.mesh.count=H.length,this.mesh.instanceMatrix.setUsage(Rl),this.mesh.castShadow=Lt.cast!==!1,this.mesh.receiveShadow=Lt.receive!==!1,this.mesh.frustumCulled=!1,Lt.colors&&H.forEach((Bt,fe)=>this.mesh.setColorAt(fe,Bt.c)),this.last=-1,this.update(0,!0)}update(k,V){if(!V&&Math.abs(k-this.last)<1e-5)return!1;this.last=k;let H=this.d,yt=this.items,Lt=this.mode,Bt=!1,fe=!1;for(let te=0;te<yt.length;te++){let rt=yt[te],zt=Wn((k-rt.t*(1-H))/H),Yt=zt<=.001?0:zt>=1?2:1;if(Yt!==0&&(Bt=!0),!(!V&&Yt!==1&&rt._s===Yt)){if(rt._s=Yt,fe=!0,zt<=.001)Ut.scale.set(0,0,0),Ut.position.set(rt.x,rt.y,rt.z),Ut.rotation.set(0,0,0);else if(Ut.rotation.set(rt.rx||0,rt.ry||0,rt.rz||0,"YXZ"),Lt==="drop"){let it=eo(Math.min(1,zt/.8)),_t=zt>.72?Math.sin((zt-.72)/.28*Math.PI)*.06:0;Ut.position.set(rt.x,rt.y+(1-it)*this.h-rt.sy*_t/2,rt.z),Ut.scale.set(rt.sx*(1+_t*.4),rt.sy*(1-_t),rt.sz*(1+_t*.4))}else if(Lt==="grow"){let it=eo(zt);Ut.position.set(rt.x,rt.y-rt.sy/2+rt.sy*it/2,rt.z),Ut.scale.set(rt.sx,Math.max(1e-4,rt.sy*it),rt.sz)}else if(Lt==="growBase"){let it=lm(zt);Ut.position.set(rt.x,rt.y,rt.z),Ut.scale.set(rt.sx*it,rt.sy*it,rt.sz*it)}else if(Lt==="screw"){let it=eo(zt);Ut.position.set(rt.x,rt.y+(1-it)*this.h,rt.z),Ut.rotation.y=(1-it)*14,Ut.scale.set(rt.sx,rt.sy,rt.sz)}else if(Lt==="slideX"){let it=eo(zt);Ut.position.set(rt.x-rt.sx/2+rt.sx*it/2,rt.y,rt.z),Ut.scale.set(Math.max(1e-4,rt.sx*it),rt.sy,rt.sz)}else{let it=lm(zt);Ut.position.set(rt.x,rt.y,rt.z),Ut.scale.set(rt.sx*it,rt.sy*it,rt.sz*it)}Ut.updateMatrix(),this.mesh.setMatrixAt(te,Ut.matrix)}}return fe&&(this.mesh.instanceMatrix.needsUpdate=!0),this.mesh.visible=Bt,!0}}let b=null,F={},Z={},pt={},at=1,dt=A=>(A-Ai/2)/1e3*at,tt=A=>(A-xi/2)/1e3*at,ht=new Set([pe,In,Me,hn,ti,Xn,ni,ii,...Un]);function Rt(A,k,V,H,yt){let Lt=[],Bt=A,fe=yt.slice().sort((rt,zt)=>rt[0]-zt[0]);for(let rt of fe)rt[1]<=Bt||rt[0]>=k||(rt[0]>Bt&&Lt.push([Bt,rt[0]]),Bt=Math.max(Bt,rt[1]));Bt<k&&Lt.push([Bt,k]);let te=[];for(let[rt,zt]of Lt){let Yt=rt,it=A+H+Math.ceil((Yt-A-H)/V+1e-6)*V;for(it-Yt<.08*V&&(it+=V);Yt<zt-1e-4;){let _t=Math.min(it,zt);_t-Yt>.02&&te.push([Yt,_t]),Yt=_t,it+=V}}return te}let O=A=>A==="d"?[0,8]:A==="wh"?[5,8]:[3,8];function mt(A){b&&(p.remove(b),b.traverse(gt=>{gt.geometry&&!ht.has(gt.geometry)&&gt.geometry.dispose(),gt.isInstancedMesh&&gt.dispose()})),at=A,b=new Xe,F={},Z={},pt={};let k=Ai/1e3*at,V=xi/1e3*at,H=Mi/1e3*at,yt={N:{fixed:"z",c:tt(Mi/2)},S:{fixed:"z",c:tt(xi-Mi/2)},W:{fixed:"x",c:dt(Mi/2)},E:{fixed:"x",c:dt(Ai-Mi/2)}};{let At=[[-k/2,-V/2],[k/2,-V/2],[k/2,V/2],[-k/2,V/2]],de=[],Mt=[];At.forEach(([we,xe],he)=>{let Zt=Math.sign(we),wt=Math.sign(xe);[[we+Zt*1.2,xe],[we,xe+wt*1.2]].forEach(([le,Le],be)=>{let _e=(he*2+be)/8;de.push({x:le,y:.3,z:Le,sx:.06,sy:.6,sz:.06,t:_e}),Mt.push({x:le,y:.62,z:Le,sx:.07,sy:.06,sz:.07,t:_e})})}),F.stake=new T(pe,L.wood,de,"grow",{d:.3}),F.stakeTip=new T(pe,L.yellow,Mt,"pop",{d:.3});let Ct=.5,Wt=.014;F.string=new T(pe,L.yellow,[{x:0,y:Ct,z:-V/2,sx:k+2*1.2,sy:Wt,sz:Wt,t:.2},{x:k/2,y:Ct,z:0,sx:Wt,sy:Wt,sz:V+2*1.2,t:.4},{x:0,y:Ct,z:V/2,sx:k+2*1.2,sy:Wt,sz:Wt,t:.6},{x:-k/2,y:Ct,z:0,sx:Wt,sy:Wt,sz:V+2*1.2,t:.8}],"slideX",{d:.35,cast:!1}),F.lime=new T(pe,new ji({color:15987178}),[{x:0,y:.012,z:-V/2,sx:k,sy:.01,sz:.05,t:.3},{x:k/2,y:.012,z:0,sx:.05,sy:.01,sz:V,t:.5},{x:0,y:.012,z:V/2,sx:k,sy:.01,sz:.05,t:.7},{x:-k/2,y:.012,z:0,sx:.05,sy:.01,sz:V,t:.9}],"slideX",{d:.4,cast:!1}),pt.dimW=new R(-k*.3,.5,V/2+1.2+.2),pt.dimD=new R(k/2+1.2+.2,.5,0),pt.found=new R(k/2,Be,V/2)}Z.earth=new Ne(new zi(k+3,V+3),L.earth),Z.earth.rotation.x=-Math.PI/2,Z.earth.position.y=.015,Z.earth.receiveShadow=!0,b.add(Z.earth),Z.sand=new Ne(pe,L.sand),Z.sand.receiveShadow=!0,b.add(Z.sand);{let gt=[],At=1.2*at,de=.6*at,Mt=k+.3,Ct=V+.3,Wt=Math.ceil(Mt/At)+1,we=Math.ceil(Ct/de);for(let xe=0;xe<Wt;xe++)for(let he=0;he<we;he++){let Zt=he%2*At*.5,wt=Math.max(-Mt/2,-Mt/2+xe*At-Zt),le=Math.min(-Mt/2+(xe+1)*At-Zt,Mt/2);if(le-wt<.05)continue;let Le=-Ct/2+he*de,be=Math.min(Le+de,Ct/2),_e=(wt+le)/2,ke=(Le+be)/2;gt.push({x:_e,y:.21,z:ke,sx:le-wt-.015,sy:.1,sz:be-Le-.015,t:Wn((_e+Mt/2)/Mt*.75+(ke+Ct/2)/Ct*.25)})}F.xps=new T(pe,L.xps,gt,"drop",{d:.12,h:1.2})}Z.slab=new Ne(pe,L.concrete),Z.slab.castShadow=Z.slab.receiveShadow=!0,b.add(Z.slab);{let gt=[],At=[],de=(he,Zt,wt,le,Le)=>{let be=Math.hypot(wt-he,le-Zt),_e=Math.max(1,Math.round(be/Le));for(let ke=0;ke<=_e;ke++)At.push([yn(he,wt,ke/_e),yn(Zt,le,ke/_e)])},Mt=k/2-H/2,Ct=V/2-H/2;de(-Mt,-Ct,Mt,-Ct,2.1*at),de(-Mt,Ct,Mt,Ct,2.1*at),de(-Mt,-Ct,-Mt,Ct,2.1*at),de(Mt,-Ct,Mt,Ct,2.1*at),de(dt(8750),-Ct,dt(8750),Ct,2.1*at),de(-Mt,tt(3350),dt(8750),tt(3350),2.1*at);let Wt=new Set;At.forEach(([he,Zt])=>{let wt=Math.round(he*4)+":"+Math.round(Zt*4);Wt.has(wt)||(Wt.add(wt),gt.push({x:he,y:.15-1.4,z:Zt,sx:.12,sy:2.8,sz:.12,t:Wn((he+k/2)/k*.7+(Zt+V/2)/V*.3)}))}),F.piles=new T(In,L.pile,gt,"screw",{d:.1,h:2.6});let we=.25,xe=.3;F.grill=new T(pe,L.concrete,[{x:0,y:we,z:-Ct,sx:k,sy:xe,sz:H,t:0},{x:Mt,y:we,z:0,sx:H,sy:xe,sz:V,t:.2},{x:0,y:we,z:Ct,sx:k,sy:xe,sz:H,t:.4},{x:-Mt,y:we,z:0,sx:H,sy:xe,sz:V,t:.6},{x:dt(8750),y:we,z:0,sx:.3*at,sy:xe,sz:V-H,t:.8},{x:(dt(8750)-Mt)/2,y:we,z:tt(3350),sx:dt(8750)+Mt,sy:xe,sz:.3*at,t:.9}],"slideX",{d:.35}),Z.floor=new Ne(pe,L.concrete),Z.floor.castShadow=Z.floor.receiveShadow=!0,b.add(Z.floor)}Z.office=new Ne(new zi(1,1),L.office),Z.office.rotation.x=-Math.PI/2,Z.office.position.set((dt(no[0])+dt(no[2]))/2,Be+.012,(tt(no[1])+tt(no[3]))/2),Z.office.scale.set(dt(no[2])-dt(no[0]),tt(no[3])-tt(no[1]),1),b.add(Z.office),pt.office=Z.office.position.clone().setY(Be+.3);let Lt=[],Bt=[],fe=(gt,At)=>new Nt(Qe.block).multiplyScalar(.93+.09*dr(gt*.013+At*7.7));for(let gt=0;gt<bo;gt++){let At=Be+gt*Di+Di/2,de=gt%2===1;for(let Mt of["N","S","W","E"]){let Ct=yt[Mt],Wt,we;Mt==="N"||Mt==="S"?(Wt=de?Mi:0,we=de?Ai-Mi:Ai):(Wt=de?0:Mi,we=de?xi:xi-Mi);let xe=[],he=[];zd.filter(Zt=>Zt[0]===Mt).forEach(Zt=>{let[wt,le]=O(Zt[3]);gt>=wt&&gt<=le&&xe.push([Zt[1],Zt[2]]),gt===le+1&&he.push([Zt[1]-250,Zt[2]+250])}),Rt(Wt,we,600,de?300:0,xe.concat(he)).forEach(([Zt,wt])=>{let le=(Zt+wt)/2,Le=(wt-Zt)/1e3*at,be=Mt==="N"?le/Ai*.25:Mt==="E"?.25+le/xi*.25:Mt==="S"?.5+(1-le/Ai)*.25:.75+(1-le/xi)*.25,_e=Wn((gt+be*.9)/(bo+.2)),ke=Ct.fixed==="z"?{x:dt(le),y:At,z:Ct.c,sx:Le-.01,sy:Di-.01,sz:H,t:_e}:{x:Ct.c,y:At,z:tt(le),sx:H,sy:Di-.01,sz:Le-.01,t:_e};ke.c=fe(le+Mt.charCodeAt(0)*97,gt),Lt.push(ke)}),he.forEach(([Zt,wt])=>{let le=(Zt+wt)/2,Le=(wt-Zt)/1e3*at,be=Ct.fixed==="z"?{x:dt(le),y:At,z:Ct.c,sx:Le,sy:Di,sz:H*.98}:{x:Ct.c,y:At,z:tt(le),sx:H*.98,sy:Di,sz:Le};be.t=Bt.length%13/13,Bt.push(be)})}My.forEach((Mt,Ct)=>{let Wt=Mt[2]-Mt[0]>Mt[3]-Mt[1],we=Wt?Mt[0]:Mt[1],xe=Wt?Mt[2]:Mt[3],he=Wt?(Mt[1]+Mt[3])/2:(Mt[0]+Mt[2])/2,Zt=[];Sy.forEach(wt=>{wt[0]==="h"!==Wt||Math.abs(wt[3]-he)>60||gt<=8&&Zt.push([wt[1],wt[1]+wt[2]])}),Rt(we,xe,600,de?300:0,Zt).forEach(([wt,le])=>{let Le=(wt+le)/2,be=(le-wt)/1e3*at,_e=Wn((gt+.95)/(bo+.2)),ke=Wt?{x:dt(Le),y:At,z:tt(he),sx:be-.01,sy:Di-.01,sz:.1*at,t:_e}:{x:dt(he),y:At,z:tt(Le),sx:.1*at,sy:Di-.01,sz:be-.01,t:_e};ke.c=fe(Le+Ct*31,gt).multiplyScalar(1.02),Lt.push(ke)})})}F.walls=new T(pe,L.block,Lt,"drop",{d:.06,h:1.4,colors:!0}),F.lintel=new T(pe,L.concrete,Bt,"drop",{d:.25,h:.8});{let gt=Be+bo*Di+wo/2;F.belt=new T(pe,L.concrete,[{x:0,y:gt,z:tt(Mi/2),sx:k,sy:wo,sz:H,t:0},{x:dt(Ai-Mi/2),y:gt,z:0,sx:H,sy:wo,sz:V-2*H,t:.25},{x:0,y:gt,z:tt(xi-Mi/2),sx:k,sy:wo,sz:H,t:.5},{x:dt(Mi/2),y:gt,z:0,sx:H,sy:wo,sz:V-2*H,t:.75}],"grow",{d:.3}),pt.belt=new R(dt(Ai-Mi/2),gt+.2,tt(xi-Mi/2)),pt.walls=new R(dt(Ai*.62),Be+1.6,tt(xi))}{let gt=[];for(let At=0;At<12;At++){let de=xi/2e3*at-(At+1)*Di/Math.tan(Ci)-.05;if(de<.15)break;let Mt=ir+At*Di+Di/2;for(let Ct of[dt(Mi/2),dt(Ai-Mi/2)])Rt(-de*1e3,de*1e3,600*at,At%2?300*at:0,[]).forEach(([Wt,we])=>{gt.push({x:Ct,y:Mt,z:(Wt+we)/2e3,sx:H,sy:Di-.01,sz:(we-Wt)/1e3-.01,t:Wn(At/11+(Ct>0?.04:0)),c:fe(Wt+Ct*7,At+20)})})}F.gable=new T(pe,L.block,gt,"drop",{d:.12,h:1,colors:!0})}let te=xi/2e3*at,rt=(te+Fi)/Math.cos(Ci),zt=-k/2-Fi,Yt=k/2+Fi,it=ir+te*Math.tan(Ci),_t=it-(te+Fi)*Math.tan(Ci),ae=(gt,At)=>{let de=gt*(te+Fi)/2;return{y:it-(te+Fi)/2*Math.tan(Ci)+Math.cos(Ci)*At,z:de+gt*Math.sin(Ci)*At}};{let gt=[],At=[],de=[],Mt=[],Ct=[];for(let Zt of[1,-1]){let wt=Math.round((Yt-zt)/.6);for(let _e=0;_e<=wt;_e++){let ke=yn(zt+.05,Yt-.05,_e/wt),Ze=ae(Zt,.1);gt.push({x:ke,y:Ze.y,z:Ze.z,sx:.06,sy:.2,sz:rt,rx:Zt*Ci,t:Wn(_e/wt*.85+(Zt<0?.1:0))})}let le=.5,Le=Math.ceil((Yt-zt)/le);for(let _e=0;_e<Le;_e++){let ke=zt+_e*le,Ze=Math.min(ke+le,Yt),Jn=Wn(_e/Le*.9+(Zt<0?.06:0)),Ge=ae(Zt,.215),Ln=ae(Zt,.245),Nn=ae(Zt,.27);At.push({x:(ke+Ze)/2,y:Ge.y,z:Ge.z,sx:Ze-ke-.004,sy:.02,sz:rt+.06,rx:Zt*Ci,t:Jn}),de.push({x:Ze,y:Ln.y,z:Ln.z,sx:.05,sy:.055,sz:rt+.06,rx:Zt*Ci,t:Jn}),Mt.push({x:(ke+Ze)/2,y:Nn.y+.02,z:Nn.z,sx:Ze-ke,sy:.08,sz:rt-.35,rx:Zt*Ci,t:0})}let be=.9;for(let _e of[0,.1]){let ke=Zt*(te+Fi-(be+_e)*Math.cos(Ci)),Ze=_t+(be+_e)*Math.sin(Ci)+.3;Ct.push({x:0,y:Ze-.02,z:ke,sx:k*.9,sy:.018,sz:.018,t:0})}}F.rafters=new T(pe,L.wood,gt,"drop",{d:.15,h:1.2}),F.metal=new T(pe,L.metal,At,"drop",{d:.14,h:1.6}),F.ribs=new T(pe,L.rib,de,"drop",{d:.14,h:1.6,cast:!1}),F.roofSnow=new T(pe,L.roofSnow,Mt,"pop",{d:.01,cast:!1}),F.guards=new T(pe,L.frame,Ct,"pop",{d:1,cast:!1});let Wt=[],we=[],xe=[],he=[];for(let Zt of[1,-1]){Wt.push({x:0,y:_t+.08,z:Zt*(te+Fi+.02),sx:Yt-zt+.06,sy:.24,sz:.04,t:0}),we.push({x:0,y:_t-.03,z:Zt*(te+Fi/2+.03),sx:Yt-zt,sy:.02,sz:Fi-.02,t:0}),xe.push({x:0,y:_t+.02,z:Zt*(te+Fi+.12),sx:Yt-zt+.1,sy:.12,sz:.14,t:0});for(let wt of[-1,1])he.push({x:wt*(k/2+.15),y:(_t+.02)/2,z:Zt*(te+Fi+.12),sx:.09,sy:_t+.02,sz:.09,t:0})}for(let Zt of[zt-.02,Yt+.02])for(let wt of[1,-1]){let le=ae(wt,.1);Wt.push({x:Zt,y:le.y,z:le.z,sx:.04,sy:.28,sz:rt+.05,rx:wt*Ci,t:0});let Le=ae(wt,-.02);we.push({x:Zt+Math.sign(Zt)*-.25,y:Le.y,z:Le.z,sx:.48,sy:.02,sz:rt,rx:wt*Ci,t:0})}F.fascia=new T(pe,L.frame,Wt,"pop",{d:1}),F.soffit=new T(pe,L.soffit,we,"pop",{d:1,cast:!1}),F.gutter=new T(pe,L.frame,xe,"pop",{d:1,cast:!1}),F.pipes=new T(In,L.frame,he,"grow",{d:1}),Z.ridge=new Ne(pe,L.metal),Z.ridge.position.set(0,it+.26,0),Z.ridge.rotation.x=Math.PI/4,Z.ridge.userData.size=[Yt-zt,.24,.24],Z.ridge.castShadow=!0,b.add(Z.ridge),pt.roof=new R(-k*.18,it-.6,te*.45)}{let gt=[],At=[],de=[],Mt=[],Ct=[],Wt=[],we=[];zd.forEach(([xe,he,Zt,wt])=>{let[le,Le]=O(wt),be=Be+le*Di,_e=Be+(Le+1)*Di,ke=(he+Zt)/2,Ze=(Zt-he)/1e3*at,Jn=yt[xe],Ge=xe==="N"||xe==="W"?-1:1,Ln=H*.12*Ge,Nn=.065,Bn=(ns,Ys,Zs)=>Jn.fixed==="z"?{x:dt(ke)+ns,y:Ys,z:Jn.c+(Zs===void 0?Ln:Zs)}:{x:Jn.c+(Zs===void 0?Ln:Zs),y:Ys,z:tt(ke)+ns},qn=(ns,Ys,Zs)=>Jn.fixed==="z"?{sx:ns,sy:Ys,sz:Zs||.1}:{sx:Zs||.1,sy:Ys,sz:ns},mi=Wn(gt.length/80),Xs=(ns,Ys,Zs,Wl)=>gt.push(Object.assign(Bn(ns,Ys),qn(Zs,Wl),{t:mi}));Xs(0,_e-Nn/2,Ze,Nn),Xs(0,be+Nn/2,Ze,Nn),Xs(-Ze/2+Nn/2,(be+_e)/2,Nn,_e-be),Xs(Ze/2-Nn/2,(be+_e)/2,Nn,_e-be),wt!=="d"&&Ze>1.1&&Xs(0,(be+_e)/2,Nn*.8,_e-be),wt==="w"&&Xs(0,be+(_e-be)*.72,Ze,Nn*.7),wt==="d"&&Ze>1.2&&Xs(0,(be+_e)/2,Nn,_e-be);let qs=Object.assign(Bn(0,(be+_e)/2),qn(Ze-.06,_e-be-.06,.03),{t:mi,door:wt==="d"&&Ze<1.2});if(qs.door?Mt.push(qs):(wt==="d"&&(qs.terraceDoor=!0),xe==="S"&&wt==="w"&&(qs.southWin=Ze),At.push(qs)),wt!=="d"&&de.push(Object.assign(Bn(0,be-.02,Ge*(H/2+.11)),qn(Ze+.1,.03,.2),{t:mi})),qs.door){Ct.push(Object.assign(Bn(Ze*.36,Be+1.05,Ln+Ge*.06),qn(.04,.45,.04),{t:mi}));for(let ns of[-1,1])we.push(Object.assign(Bn(ns*(Ze/2+.35),Be+2.05,Ge*(H/2+.12)),qn(.14,.26,.14),{t:mi})),Wt.push(Object.assign(Bn(ns*(Ze/2+.35),Be+1.95,Ge*(H/2+.17)),qn(.09,.12,.05),{t:mi}))}wt==="d"&&Ze>1.2&&(we.push(Object.assign(Bn(Ze/2+.4,Be+2.05,Ge*(H/2+.12)),qn(.14,.26,.14),{t:mi})),Wt.push(Object.assign(Bn(Ze/2+.4,Be+1.95,Ge*(H/2+.17)),qn(.09,.12,.05),{t:mi})))}),F.frames=new T(pe,L.frame,gt,"pop",{d:.2}),F.glass=new T(pe,L.glass,At,"pop",{d:.2,cast:!1}),F.door=new T(pe,L.frame,Mt,"pop",{d:.5}),F.handle=new T(pe,L.chrome,Ct,"pop",{d:.5,cast:!1}),F.sill=new T(pe,L.sill,de,"pop",{d:.3}),F.lampBody=new T(pe,L.frame,we,"pop",{d:.5,cast:!1}),F.lamp=new T(pe,L.lamp,Wt,"pop",{d:.5,cast:!1}),Z.glows=new Xe,At.concat(Wt).forEach((xe,he)=>{let Zt=he>=At.length,wt=new sa(new ho({map:bt,color:16777215,transparent:!0,opacity:0,depthWrite:!1,blending:$r,fog:!1})),le=Zt?1.4:Math.max(xe.sx,xe.sz,.8)*2.2;wt.scale.set(le,le*.9,1),wt.position.set(xe.x,xe.y,xe.z),wt.userData.lamp=Zt,Z.glows.add(wt)}),b.add(Z.glows)}{let gt=H/2+.035,At=.07,de=[],Mt=[];for(let Wt of["N","S","W","E"]){let we=yt[Wt],xe=Wt==="N"||Wt==="W"?-1:1,he=Wt==="N"||Wt==="S",Zt=he?-At*1e3/at:Mi,wt=he?Ai+At*1e3/at:xi-Mi,le=zd.filter(be=>be[0]===Wt),Le=[0,3,5,9,bo];for(let be=0;be<Le.length-1;be++){let _e=Le[be],ke=Le[be+1],Ze=[];le.forEach(Jn=>{let[Ge,Ln]=O(Jn[3]);Ge<ke&&Ln+1>_e&&Ze.push([Jn[1],Jn[2]])}),Rt(Zt,wt,1e9,0,Ze).forEach(([Jn,Ge])=>{let Ln=(Jn+Ge)/2,Nn=(Ge-Jn)/1e3*at,Bn=Be+_e*Di+(_e===0?.04:0),qn=Be+ke*Di+(ke===bo?wo:0);de.push(he?{x:dt(Ln),y:(Bn+qn)/2,z:we.c+xe*gt,sx:Nn,sy:qn-Bn,sz:At}:{x:we.c+xe*gt,y:(Bn+qn)/2,z:tt(Ln),sx:At,sy:qn-Bn,sz:Nn})})}le.forEach(([,be,_e,ke])=>{let[Ze,Jn]=O(ke),Ge=Be+Ze*Di,Ln=Be+(Jn+1)*Di,Nn=H*.38,Bn=we.c+xe*(H/2-Nn/2+.035);for(let Xs of[be,_e])de.push(he?{x:dt(Xs),y:(Ge+Ln)/2,z:Bn,sx:.03,sy:Ln-Ge,sz:Nn}:{x:Bn,y:(Ge+Ln)/2,z:tt(Xs),sx:Nn,sy:Ln-Ge,sz:.03});let qn=(be+_e)/2,mi=(_e-be)/1e3*at;de.push(he?{x:dt(qn),y:Ln-.015,z:Bn,sx:mi,sy:.03,sz:Nn}:{x:Bn,y:Ln-.015,z:tt(qn),sx:Nn,sy:.03,sz:mi})}),Mt.push(he?{x:0,y:Be/2+.02,z:we.c+xe*gt,sx:k+2*At,sy:Be+.04,sz:At+.01}:{x:we.c+xe*gt,y:Be/2+.02,z:0,sx:At+.01,sy:Be+.04,sz:V}),Mt.push(he?{x:0,y:Be+.05,z:we.c+xe*(gt+.05),sx:k+2*At+.1,sy:.025,sz:.12}:{x:we.c+xe*(gt+.05),y:Be+.05,z:0,sx:.12,sy:.025,sz:V+.1})}for(let Wt of[dt(Mi/2),dt(Ai-Mi/2)]){let we=Wt<0?-1:1;for(let xe=0;xe<24;xe++){let he=ir+xe*.125,Zt=xi/2e3*at-(xe+1)*.125/Math.tan(Ci)+.06;if(Zt<.05)break;de.push({x:Wt+we*gt,y:he+.0625,z:0,sx:At,sy:.126,sz:Zt*2})}}let Ct=(Wt,we)=>{let xe=new Ii(pe,we,Wt.length);return Wt.forEach((he,Zt)=>{Ut.position.set(he.x,he.y,he.z),Ut.rotation.set(0,0,0),Ut.scale.set(he.sx,he.sy,he.sz),Ut.updateMatrix(),xe.setMatrixAt(Zt,Ut.matrix)}),xe.castShadow=xe.receiveShadow=!0,xe.frustumCulled=!1,xe};Z.plaster=Ct(de,L.plaster),Z.plinth=Ct(Mt,L.plinth),b.add(Z.plaster,Z.plinth),pt.plaster=new R(dt(Ai),Be+1.9,tt(xi*.3))}{let gt=[],At=dt(Ir[0]),de=dt(Ir[2]),Mt=tt(Ir[1]),Ct=tt(Ir[3]),Wt=Math.round((Ct-Mt)/.15);for(let Ge=0;Ge<Wt;Ge++){let Ln=Mt+(Ge+.5)*(Ct-Mt)/Wt;gt.push({x:(At+de)/2,y:Be-.06,z:Ln,sx:de-At,sy:.04,sz:(Ct-Mt)/Wt-.012,t:Ge/Wt,c:new Nt(Qe.deck).multiplyScalar(.9+dr(Ge*3.3)*.2)})}for(let Ge=0;Ge<2;Ge++)gt.push({x:(At+de)/2,y:(Be-.08)*(1-Ge*.5)/2,z:Ct+.17+Ge*.32,sx:1.8*at,sy:(Be-.08)*(1-Ge*.5),sz:.32,t:1,c:Qe.deck.clone()});F.deck=new T(pe,L.deck,gt,"slideX",{d:.25,colors:!0});let we=[],xe=[],he=Be-.04,Zt=.9,wt=(At+de)/2,le=.95*at,Le=(Ge,Ln,Nn,Bn,qn)=>{for(let mi=0;mi<=qn;mi++)we.push({x:yn(Ge,Nn,mi/qn),y:he+Zt/2,z:yn(Ln,Bn,mi/qn),sx:.07,sy:Zt,sz:.07,t:mi/qn})};Le(At+.05,Ct-.05,wt-le,Ct-.05,3),Le(wt+le,Ct-.05,de-.05,Ct-.05,2),Le(At+.05,Mt+.3,At+.05,Ct-.05,2);let be=(Ge,Ln,Nn,Bn)=>{let qn=Math.hypot(Nn-Ge,Bn-Ln),mi=Math.atan2(Nn-Ge,Bn-Ln);we.push({x:(Ge+Nn)/2,y:he+Zt,z:(Ln+Bn)/2,sx:.06,sy:.07,sz:qn,ry:mi,t:1}),xe.push({x:(Ge+Nn)/2,y:he+Zt+.06,z:(Ln+Bn)/2,sx:.1,sy:.05,sz:qn,ry:mi,t:0})};be(At+.05,Ct-.05,wt-le,Ct-.05),be(wt+le,Ct-.05,de-.05,Ct-.05),be(At+.05,Mt+.3,At+.05,Ct-.05),F.rail=new T(pe,L.deck,we.map(Ge=>Object.assign(Ge,{c:Qe.deck.clone().multiplyScalar(.85)})),"grow",{d:.3,colors:!0}),F.railSnow=new T(pe,L.roofSnow,xe,"pop",{d:1,cast:!1}),Z.deckBase=new Ne(pe,L.concrete),Z.deckBase.position.set((At+de)/2,(Be-.08)/2,(Mt+Ct)/2),Z.deckBase.userData.size=[de-At-.1,Be-.08,Ct-Mt-.1],Z.deckBase.castShadow=Z.deckBase.receiveShadow=!0,b.add(Z.deckBase),pt.terrace=new R((At+de)/2,Be+.1,Ct),D.position.set(dt(5600),Be+2.2,tt(xi)+.6);let _e=dt(So[0]),ke=dt(So[2]),Ze=tt(So[1]),Jn=tt(So[3]);F.porch=new T(pe,L.concrete,[{x:(_e+ke)/2,y:(Be-.02)/2,z:(Ze+Jn)/2,sx:ke-_e,sy:Be-.02,sz:Jn-Ze,t:0},{x:(_e+ke)/2,y:(Be-.2)/2,z:Ze-.17,sx:ke-_e-.3,sy:Be-.2,sz:.34,t:.15},{x:(_e+ke)/2,y:(Be-.3)/2,z:Ze-.47,sx:ke-_e-.6,sy:Be-.3,sz:.3,t:.25}],"grow",{d:.4}),F.porchPost=new T(pe,L.post,[{x:_e+.1,y:Be+1.25,z:Ze+.1,sx:.1,sy:2.5,sz:.1,t:.35},{x:ke-.1,y:Be+1.25,z:Ze+.1,sx:.1,sy:2.5,sz:.1,t:.45}],"grow",{d:.4}),F.canopy=new T(pe,L.metal,[{x:(_e+ke)/2,y:Be+2.6,z:(Ze+Jn)/2-.15,sx:ke-_e+.5,sy:.08,sz:Jn-Ze+.6,rx:-.12,t:0}],"pop",{d:1}),B.position.set((_e+ke)/2,Be+2.2,Ze+.3),pt.porch=new R(ke+.4,Be+2.6,Ze)}{let gt=k/2,At=V/2,de=.03,Mt=ir,Ct=ir+te*Math.tan(Ci),Wt=[],we=(he,Zt)=>{let wt=new R(Zt[0]-he[0],Zt[1]-he[1],Zt[2]-he[2]),le=wt.length();wt.normalize();let Le=Math.max(1,Math.floor(le/.62));for(let be=0;be<Le;be++){let _e=(be+.3)*(le/Le),ke=new R(he[0],he[1],he[2]).addScaledVector(wt,_e),Ze=Math.atan2(wt.x,wt.z),Jn=-Math.asin(di.clamp(wt.y,-1,1));Wt.push({x:ke.x,y:ke.y,z:ke.z,sx:.04,sy:.04,sz:Math.min(.36,le/Le*.6),ry:Ze,rx:Jn,t:0})}},xe=[[-gt,At],[gt,At],[gt,-At],[-gt,-At]];for(let he=0;he<4;he++){let Zt=xe[he],wt=xe[(he+1)%4];we([Zt[0],de,Zt[1]],[wt[0],de,wt[1]]),we([Zt[0],Mt,Zt[1]],[wt[0],Mt,wt[1]]),we([Zt[0],de,Zt[1]],[Zt[0],Mt,Zt[1]])}we([-gt,Ct,0],[gt,Ct,0]);for(let he of[-gt,gt])we([he,Mt,-At],[he,Ct,0]),we([he,Mt,At],[he,Ct,0]);L.ghost=L.ghost||new ji({color:2369066,transparent:!0,opacity:.55,depthWrite:!1}),F.ghost=new T(pe,L.ghost,Wt,"pop",{d:1,cast:!1,receive:!1}),Z.ghost=F.ghost.mesh}Object.values(F).forEach(gt=>b.add(gt.mesh)),Fe.scale.set(k*1.9,V*2.1,1),p.add(b),Kt(),En(),typeof bi!="undefined"&&(bi.life={az:-6,pol:69,r:17.5+5*at,ty:1.9,tx:dt(5300),tz:tt(Ir[3])-.6,abs:!0}),fn.layout({Wm:k,Dm:V,terr:{x0:dt(Ir[0]),x1:dt(Ir[2]),z0:tt(Ir[1]),z1:tt(Ir[3]),y:Be-.04}}),an.uZone.value=[0,0,k/2+4,V/2+4],an.uHouse.value=[0,(-V/2-1.9+V/2+2.9)/2,k/2+.3,(V+4.8)/2],J=!0,Se(!0)}let lt=null;function Kt(){lt&&p.remove(lt),lt=new Xe;let A=Ai/1e3*at,k=xi/1e3*at,V=Math.max(14,A/2+8),H=-(k/2+12),yt=k/2+12.5,Lt=[],Bt=[],fe=[],te=[dt(3500)-1.4,dt(3500)+1.4],rt=(wt,le,Le,be,_e,ke)=>{let Ze=Math.hypot(Le-wt,be-le),Jn=Math.ceil(Ze/2.5),Ge=le===be;for(let Ln=0;Ln<=Jn;Ln++){let Nn=Ln/Jn,Bn=yn(wt,Le,Nn),qn=yn(le,be,Nn),mi=yn(_e,ke,Nn);if(Ge&&le===H&&Bn>te[0]&&Bn<te[1]||Lt.push({x:Bn,y:.8,z:qn,sx:.08,sy:1.6,sz:.08,t:mi}),Ln===Jn)continue;let qs=yn(wt,Le,(Ln+1)/Jn),ns=yn(le,be,(Ln+1)/Jn),Ys=(Bn+qs)/2;if(Ge&&le===H&&Ys>te[0]-1.25&&Ys<te[1]+1.25)continue;for(let Po of[.35,1.2])Bt.push({x:Ys,y:Po,z:(qn+ns)/2,sx:Ge?Math.abs(qs-Bn):.04,sy:.05,sz:Ge?.04:Math.abs(ns-qn),t:mi});let Zs=Math.hypot(qs-Bn,ns-qn),Wl=Math.floor(Zs/.17);for(let Po=0;Po<Wl;Po++){let qd=(Po+.5)/Wl,fm=yn(Bn,qs,qd),pm=yn(qn,ns,qd),Yd=1.42+Po%2*.04;fe.push({x:fm+(Ge?0:.03),y:.12+Yd/2,z:pm+(Ge?.03:0),sx:Ge?.09:.02,sy:Yd,sz:Ge?.02:.09,t:Wn(mi+.01)})}}};rt(-V,yt,V,yt,0,.25),rt(V,yt,V,H,.25,.5),rt(V,H,-V,H,.5,.75),rt(-V,H,-V,yt,.75,1),F.fencePost=new T(pe,L.post,Lt,"grow",{d:.05}),F.fenceRail=new T(pe,L.post,Bt,"grow",{d:.05,cast:!1}),F.picket=new T(pe,L.picket,fe,"grow",{d:.04});let zt=[],Yt=tt(So[1])-.75,it=0;for(let wt=H+.3;wt<Yt;wt+=.54){for(let le of[-.27,.27])zt.push({x:dt(3500)+le,y:.03,z:wt,sx:.5,sy:.06,sz:.5,t:0,c:new Nt(Qe.paver).multiplyScalar(.9+dr(it*1.7)*.18)});it++}zt.forEach((wt,le)=>wt.t=le/zt.length),F.paver=new T(pe,L.paver,zt,"drop",{d:.15,h:.5,cast:!1,colors:!0});let _t=[],ae=[];for(let wt=0;wt<4;wt++){let le=yn(H+2,Yt-1,wt/3),Le=dt(3500)+(wt%2?.85:-.85);_t.push({x:Le,y:.3,z:le,sx:.1,sy:.6,sz:.1,t:wt/4}),ae.push({x:Le,y:.56,z:le,sx:.12,sy:.08,sz:.12,t:wt/4})}F.bollard=new T(In,L.post,_t,"grow",{d:.4,cast:!1}),F.bollardTop=new T(In,L.lamp,ae,"pop",{d:.4,cast:!1}),Z.bolGlow=new Xe,ae.forEach(wt=>{let le=new sa(new ho({map:bt,transparent:!0,opacity:0,depthWrite:!1,blending:$r,fog:!1}));le.scale.set(1.2,1.2,1),le.position.set(wt.x,wt.y,wt.z),Z.bolGlow.add(le)}),lt.add(Z.bolGlow);let gt=[],At=[],de=[],Mt=[],Ct=[],Wt=[[-V+2.2,-3.5,9],[-V+3.5,H+4,11],[V-2.5,H+3,10.5],[-V+1.8,H+8.5,8],[V-1.8,-6.5,7.5],[-V+6.5,H+1.8,7],[1.5,H+2.2,9],[V-5,H+1.5,8]],we=[[V-3.2,-1.2,9],[-V+3.2,2.8,8.5],[A/2+3.4,H+4.5,9.5],[-V+2.6,yt-2.2,7.5],[V-2.4,4.6,8]];jn={SP:Wt.slice(),BT:we.slice()},Wt.forEach(([wt,le,Le],be)=>{let _e={x:wt,y:0,z:le,sx:Le*.95,sy:Le,sz:Le*.95,ry:be*1.3,t:be/Wt.length};(be%2?At:gt).push(_e)}),we.forEach(([wt,le,Le],be)=>{let _e={x:wt,y:0,z:le,sx:Le,sy:Le,sz:Le,ry:be*2.1,t:Wn(.25+be/we.length*.6)};de.push(_e),Mt.push(Object.assign({},_e))});let xe=[[-A/2-1.2,-k/2+1],[-A/2-1.3,2.5],[A/2+1.2,-2],[A/2+1.3,1.8],[dt(2e3),tt(So[1])-.3],[dt(5200),tt(So[1])-.2],[-V+1,yt-1],[V-1,yt-1.2],[V-1,0],[-V+1,-8],[dt(6500),k/2+1.1],[dt(9e3),k/2+1.2],[dt(11500),k/2+1.1]];xe.forEach(([wt,le],Le)=>{let be=.9+dr(Le*2.7)*.6;Ct.push({x:wt,y:0,z:le,sx:be,sy:be*.85,sz:be,ry:Le,t:Wn(.4+Le/xe.length*.55)})}),F.sprA=new T(Un[0],L.spruce,gt,"growBase",{d:.3}),F.sprB=new T(Un[1],L.spruce,At,"growBase",{d:.3}),F.birchT=new T(hn,L.trunk,de,"growBase",{d:.3}),F.birchC=new T(ti,L.leaf,Mt,"growBase",{d:.3}),F.birchW=new T(ni,L.twig,Mt.map(wt=>Object.assign({},wt)),"growBase",{d:.3,cast:!1}),F.birchH=new T(ii,L.haze,Mt.map(wt=>Object.assign({},wt)),"growBase",{d:.3,cast:!1}),F.bush=new T(Xn,L.bush,Ct,"growBase",{d:.3});let he=new zi(V*2,yt-H);he.rotateX(-Math.PI/2),Z.lawn=new Ne(he,new Xt({color:Qe.grass.clone(),roughness:1,transparent:!0,opacity:0,polygonOffset:!0,polygonOffsetFactor:-1,depthWrite:!1})),Z.lawn.position.set(0,.01,(H+yt)/2),Z.lawn.receiveShadow=!0,lt.add(Z.lawn);let Zt=new Ne(new zi(400,4.2),new Xt({color:Pt("#BDB3A0"),roughness:1,polygonOffset:!0,polygonOffsetFactor:-1}));Zt.rotation.x=-Math.PI/2,Zt.position.set(0,.03,H-3.4),Zt.receiveShadow=!0,lt.add(Zt),["fencePost","fenceRail","picket","paver","bollard","bollardTop","sprA","sprB","birchT","birchC","birchW","birchH","bush"].forEach(wt=>lt.add(F[wt].mesh)),an.uPath.value=[dt(3500),(H+Yt)/2,.6,(Yt-H)/2+.4],pt.site=new R(V,1.6,yt),p.add(lt)}let It=null,Ft={parkZ:-1,roadZ:-20},ne=jp(L.block,L.film);p.add(ne.group);let De=0,vt=[],Ee=[],rn=[],Gt=null,cn=null;function En(){It&&p.remove(It),It=new Xe;let A=Ai/1e3*at,k=xi/1e3*at,V=A/2+2,H=1.7;Ee=[0,1,2,3].map(yt=>new R(V+yt%2*1.5,0,H-Math.floor(yt/2)*1.4)),vt=Ee.map(yt=>{let Lt=Ul(L.wood,L.block,L.film);return Lt.position.copy(yt),Lt.visible=!1,It.add(Lt),Lt}),rn=[2.4,.8,-.8,-2.4].map(yt=>new R(A/2-Mi/2e3*1,0,yt*Math.min(1,k/10))),Gt||(Gt=Ul(L.wood,L.block,L.film),Gt.visible=!1,p.add(Gt)),cn||(cn=Ul(L.wood,L.block,L.film).userData.stack,cn.visible=!1,p.add(cn)),ne.setBase(A/2+6.6),Ft={parkZ:-1,roadZ:-(k/2+12)-3.4},p.add(It)}let fn=Qp();p.add(fn.group),fn.setShadows(!1);{let A=fn.group.getObjectByName("car");A&&(A.visible=!0),nt(fn.group),A&&(A.visible=!1)}let zs=s?380:700,ms=new Vn,sr=new Float32Array(zs*3),rr=new Float32Array(zs);for(let A=0;A<zs;A++)sr[A*3]=(Math.random()-.5)*50,sr[A*3+1]=Math.random()*18,sr[A*3+2]=(Math.random()-.5)*50,rr[A]=.6+Math.random()*.8;ms.setAttribute("position",new je(sr,3));let Oi=new Tr({size:.16,map:ve,transparent:!0,opacity:0,depthWrite:!1,color:16777215}),_i=new Wr(ms,Oi);_i.frustumCulled=!1,p.add(_i);let Es=90,gs=new Vn,As=new Float32Array(Es*3),xs=new Float32Array(Es);for(let A=0;A<Es;A++)xs[A]=Math.random();gs.setAttribute("position",new je(As,3));let Cs=new Tr({size:.9,map:ve,transparent:!0,opacity:0,depthWrite:!1,color:Pt("#CFC6B6")}),us=new Wr(gs,Cs);us.frustumCulled=!1,p.add(us);let un=null,Fn=0;function _s(){if(Fn<2)return;Y.material.color.copy(Q.color).multiplyScalar(.7);let A=q.fromScene(ct,.02);un&&un.dispose(),un=A,p.environment=A.texture,p.environmentIntensity=.6,J=!0}let Yn=(A,k)=>window.requestIdleCallback?window.requestIdleCallback(A,{timeout:k||1200}):setTimeout(A,60);function Dr(){if(Fn||/[?&]envstub/.test(location.search))return;Fn=1;let A=[];try{A=ut(()=>q.fromScene(ct,.02).dispose())}catch{}let k=()=>{Fn=2;try{_s(),G.dispose()}catch{}};Promise.all(A).then(()=>Yn(k),()=>Yn(k))}let $e=[["mark",1.4],["fam",1],["famGo",14],["dig",.6],["truckIn",2.6],["yard",6],["sand",.8],["xps",1.4],["piles",2.2],["grill",1.2],["slab",1.4],["floor",.6],["walls",8],["truckOut",2.6],["lintel",.6],["belt",.8],["gable",1],["rafters",1.1],["metal",1.4],["win",.9],["plaster",1.6],["porch",.8],["deck",.9],["lawn",1],["path",.7],["fence",1.8],["trees",1.4],["season",1.4],["gold",1.6],["dusk",1.8],["light",1.2],["door",.9],["wopen",1.2],["life",2.4]],Lr=Object.fromEntries($e),Rs={mark:"area",fam:"area",famGo:"base",truckIn:"base",truckOut:"pack",gold:"final",door:"final",wopen:"final",life:"final",dig:"base",yard:"base",sand:"base",xps:"base",piles:"base",grill:"base",slab:"base",floor:"base",walls:"pack",lintel:"pack",belt:"pack",gable:"pack",rafters:"pack",metal:"pack",win:"pack",plaster:"pack",porch:"pack",deck:"pack",lawn:"site",path:"site",fence:"site",trees:"site",season:"start",dusk:"final",light:"final"},f={};$e.forEach(([A])=>f[A]=0),f.snow=0,f.autumn=0,f.spring=0;let N=Object.assign({},f),J=!0,$=3,K=new Nt,Ht=new Nt,Qt={day:{top:Pt("#6F90B2"),hor:Pt("#F1D9BA"),sun:Pt("#FFD7A6"),sunI:3,hemiS:Pt("#B7CBE3"),hemiG:Pt("#9C8F78"),hemiI:1.15,fog:Pt("#E9D6BE")},winter:{top:Pt("#8FA8C2"),hor:Pt("#E6EBEF"),sun:Pt("#FFF1E0"),sunI:2.3,hemiS:Pt("#CFDDEA"),hemiG:Pt("#A9AEB4"),hemiI:1.3,fog:Pt("#E4E9ED")},autumn:{top:Pt("#8EA2B6"),hor:Pt("#EED6B4"),sun:Pt("#FFD49C"),sunI:2.8,hemiS:Pt("#C9D2DA"),hemiG:Pt("#8E7656"),hemiI:1.1,fog:Pt("#E8D5BA")},spring:{top:Pt("#5E95D0"),hor:Pt("#DDE9F0"),sun:Pt("#FFF3DC"),sunI:3.4,hemiS:Pt("#BFD8F0"),hemiG:Pt("#7E9A55"),hemiI:1.15,fog:Pt("#DCE6EA")},gold:{top:Pt("#5D7FAA"),hor:Pt("#F7C487"),sun:Pt("#FFB766"),sunI:3.4,hemiS:Pt("#B4BFD6"),hemiG:Pt("#9A7A52"),hemiI:.95,fog:Pt("#EFC9A0")},duskWarm:{top:Pt("#2C416D"),hor:Pt("#F0A062"),sun:Pt("#FF9A50"),sunI:1.3,hemiS:Pt("#7F95C2"),hemiG:Pt("#4A4440"),hemiI:.8,fog:Pt("#B08A7E")},duskCold:{top:Pt("#121F3B"),hor:Pt("#4F6E9E"),sun:Pt("#8EA8DA"),sunI:.55,hemiS:Pt("#6886BC"),hemiG:Pt("#2B3448"),hemiI:.95,fog:Pt("#3E5276")}},Dt={top:new Nt,hor:new Nt,sun:new Nt,hemiS:new Nt,hemiG:new Nt,fog:new Nt,sunI:0,hemiI:0},Ot={top:new Nt,hor:new Nt,sun:new Nt,hemiS:new Nt,hemiG:new Nt,fog:new Nt,sunI:0,hemiI:0};function me(A,k,V){V<=0||(A.top.lerp(k.top,V),A.hor.lerp(k.hor,V),A.sun.lerp(k.sun,V),A.hemiS.lerp(k.hemiS,V),A.hemiG.lerp(k.hemiG,V),A.fog.lerp(k.fog,V),A.sunI=yn(A.sunI,k.sunI,V),A.hemiI=yn(A.hemiI,k.hemiI,V))}function He(A,k){A.top.copy(k.top),A.hor.copy(k.hor),A.sun.copy(k.sun),A.hemiS.copy(k.hemiS),A.hemiG.copy(k.hemiG),A.fog.copy(k.fog),A.sunI=k.sunI,A.hemiI=k.hemiI}function dn(A){He(Ot,Qt.day),me(Ot,Qt.spring,f.spring*f.season),me(Ot,Qt.autumn,f.autumn*f.season),me(Ot,Qt.winter,f.snow*f.season),He(Dt,Qt.duskWarm),me(Dt,Qt.duskCold,A),me(Ot,Qt.gold,f.gold),me(Ot,Dt,f.dusk)}let ge=new Ss,qe=new R,$n=new R,An=new R,bn=new R,Si=null,ie=A=>A<=0?0:A>=1?1:A*A*(3-2*A),fi=1.19;function ln(){let A=f.yard,k=f.walls,V=k>=.999&&A<.98||f.lawn>.5,H=it=>A>=(it+.86)/4,yt=it=>A>=(it+.27)/4,Lt=it=>k>=(it+.3)/4,Bt=it=>k>=(it+.9)/4;vt.forEach((it,_t)=>{it.visible=H(_t)&&!V,it.userData.stack.visible=!Lt(_t),it.userData.film.visible=!Lt(_t)});let fe=ne.pose(f.truckIn,f.truckOut,Ft.parkZ,Ft.roadZ);ne.cargoVis(it=>!yt(it));let te=Be+(ir-Be)*k;bn.set(Ee[0].x+.75,4.2,Ee[0].z-.7);let rt=bn,zt=1.8;Gt.visible=!1,cn.visible=!1;let Yt=(it,_t,ae,gt)=>{let At=(de,Mt)=>Mt.set(de.x,Math.max(gt,de.y+1),de.z);return it<.18?qe.lerpVectors(bn,At(_t,$n),ie(it/.18)):it<.3?qe.lerpVectors(At(_t,$n),_t,ie((it-.18)/.12)):it<.4?qe.lerpVectors(_t,At(_t,$n),ie((it-.3)/.1)):it<.75?qe.lerpVectors(At(_t,$n),At(ae,An),ie((it-.4)/.35)):it<.88?qe.lerpVectors(At(ae,An),ae,ie((it-.75)/.13)):qe.lerpVectors(ae,At(ae,An),ie((it-.88)/.12)).lerp(bn,ie((it-.94)/.06))};if(A>.001&&A<.999&&k<.001){let it=Math.min(3,Math.floor(A*4)),_t=A*4-it,ae=ne.bedSlot(it,new R);ae.y+=fi;let gt=Ee[it].clone();gt.y+=fi,rt=Yt(_t,ae,gt,ae.y+.9),_t>=.27&&_t<.86&&(Gt.visible=!0,Gt.userData.film.visible=!0,Gt.userData.stack.visible=!0)}else if(k>.001&&k<.999){let it=Math.min(3,Math.floor(k*4)),_t=k*4-it,ae=Ee[it].clone();ae.y+=fi;let gt=rn[it].clone();gt.y=te+1.05,rt=Yt(_t,ae,gt,te+1.05+.7),_t>=.3&&_t<.9&&(cn.visible=!0),zt=Math.max(1.8,te+2.6-rt.y)}if(ne.aim(rt,zt,fe),Si={target:rt.toArray().map(it=>+it.toFixed(3)),hook:ne.hookPoint($n).toArray().map(it=>+it.toFixed(3))},Gt.visible||cn.visible){let it=ne.hookPoint(An);Gt.visible&&Gt.position.set(it.x,it.y-fi,it.z),cn.visible&&cn.position.set(it.x,it.y-fi+.14,it.z)}ne.group.visible&&Ce()&&De++}let oe=new Ss;function Ce(){if(!ne.group.visible)return!1;let A=Ai/1e3*at,k=xi/1e3*at,V=f.rafters>.01?ir+k/2*Math.tan(Ci)+.5:Be+(ir-Be)*f.walls+.15,H=f.rafters>.01?Fi+.2:.1;return oe.min.set(-A/2-H,0,-k/2-H),oe.max.set(A/2+H,V,k/2+H),ne.boomPoints().some(yt=>oe.containsPoint(yt))}let ze=null;function kn(){let A=f.win>.99?eo(f.wopen):0,k=F.glass?F.glass.items.filter(H=>H.southWin):[];if((!ze||ze.userData.n!==k.length*2||ze.parent!==b)&&(ze&&b.remove(ze),ze=new Ii(pe,L.glass,Math.max(1,k.length*2)),ze.userData.n=k.length*2,ze.frustumCulled=!1,b.add(ze)),ze.visible=A>.001,!ze.visible)return;let V=0;for(F.glass.items.forEach((H,yt)=>{if(!H.southWin)return;Ut.position.set(0,-10,0),Ut.scale.set(0,0,0),Ut.rotation.set(0,0,0),Ut.updateMatrix(),F.glass.mesh.setMatrixAt(yt,Ut.matrix),F.glass.mesh.instanceMatrix.needsUpdate=!0,F.glass.last=-1;let Lt=H.southWin>1.1,Bt=Lt?H.sx/2:H.sx,fe=1.15*A;for(let te of Lt?[-1,1]:[-1]){let rt=H.x+te*H.sx/2;Ut.position.set(rt-te*Math.cos(fe)*Bt/2,H.y,H.z+Math.sin(fe)*Bt/2+.02),Ut.rotation.set(0,te*fe,0),Ut.scale.set(Bt-.02,H.sy,H.sz),Ut.updateMatrix(),ze.setMatrixAt(V++,Ut.matrix)}});V<ze.userData.n;V++)Ut.scale.set(0,0,0),Ut.updateMatrix(),ze.setMatrixAt(V,Ut.matrix);ze.instanceMatrix.needsUpdate=!0}let jn=null,ye=new Map,li=new R,Xi=new R,Zn=new R,vi=new Je;function vs(A){if(!jn||!F.sprA||!(Vi||ye.size>0))return;let V=Ai/1e3*at,H=xi/1e3*at,yt=[[0,2.2,0],[V*.35,2,0],[-V*.35,2,0],[0,4.5,0],[0,1.2,H*.35],[0,1.2,-H*.35]],Lt=(fe,te,rt)=>{Zn.set(fe,rt*.55,te);let zt=rt*.34;for(let Yt of yt){li.copy(y.position),Xi.set(Yt[0],Yt[1],Yt[2]);let it=Xi.sub(li),_t=it.lengthSq(),ae=Math.max(0,Math.min(1,Zn.clone().sub(li).dot(it)/_t));if(li.addScaledVector(it,ae).distanceTo(Zn)<zt)return!0}return!1},Bt=[];jn.SP.forEach(([fe,te,rt],zt)=>Bt.push({key:"s"+zt,x:fe,z:te,h:rt,parts:[[zt%2?F.sprB:F.sprA,Math.floor(zt/2)]]})),jn.BT.forEach(([fe,te,rt],zt)=>Bt.push({key:"b"+zt,x:fe,z:te,h:rt,parts:["birchT","birchC","birchW","birchH"].map(Yt=>[F[Yt],zt])}));for(let fe of Bt){let te=Vi&&Lt(fe.x,fe.z,fe.h)?1:0,rt=ye.get(fe.key),zt=rt?rt.f:0,Yt=zt+(te-zt)*Math.min(1,A*3.5);!rt&&Yt<.01||(rt||(rt={f:0,ghosts:[]},ye.set(fe.key,rt)),rt.f=Yt,fe.parts.forEach(([it,_t],ae)=>{if(!it||_t>=it.items.length)return;let gt=rt.ghosts[ae];if(!gt){let At=it.mesh.material.clone();At.transparent=!0,At.depthWrite=!1,gt=new Ne(it.mesh.geometry,At),gt.matrixAutoUpdate=!1,gt.castShadow=!1,gt.receiveShadow=!0,p.add(gt),rt.ghosts[ae]=gt,it.mesh.getMatrixAt(_t,vi),gt.userData.m=vi.clone(),gt.userData.vis=it.mesh.visible}gt.matrix.copy(gt.userData.m),gt.visible=it.mesh.visible&&Yt>.01,gt.material.opacity=1-.8*Yt,Yt>.01?(Ut.position.set(0,-50,0),Ut.scale.set(0,0,0),Ut.rotation.set(0,0,0),Ut.updateMatrix(),it.mesh.setMatrixAt(_t,Ut.matrix)):it.mesh.setMatrixAt(_t,gt.userData.m),it.mesh.instanceMatrix.needsUpdate=!0}),Yt<=.01&&(rt.ghosts.forEach(it=>{it&&(p.remove(it),it.material.dispose())}),ye.delete(fe.key)))}J=!0}function wa(){let A=Ai/1e3*at,k=xi/1e3*at,V=ir+k/2*Math.tan(Ci)+.5;return ge.set(new R(-A/2-Fi-.25,0,-k/2-Fi-.3),new R(A/2+Fi+.25,V,k/2+Fi+.3))}function To(A,k,V,H,yt){if(V<=.001){A.visible=!1;return}A.visible=!0;let[Lt,Bt,fe]=k;yt==="y"?(A.scale.set(Lt,Bt*V,fe),A.position.y=H+Bt*V/2):(A.scale.set(Lt*V,Bt,fe*V),A.position.y=H+Bt/2)}function Se(A){let k=Ai/1e3*at,V=xi/1e3*at,H=(Mt,Ct)=>F[Mt].update(Ct,A);H("stake",f.mark),H("stakeTip",f.mark),H("string",Wn(f.mark*1.1-.1)),H("lime",Wn(f.mark*1.2-.2)),F.string.mesh.visible=F.string.mesh.visible&&f.walls<.25,F.stake.mesh.visible=F.stake.mesh.visible&&f.lawn<.3,F.stakeTip.mesh.visible=F.stakeTip.mesh.visible&&f.lawn<.3,F.lime.mesh.visible=F.lime.mesh.visible&&f.sand+f.piles<.6,L.earth.opacity=f.dig*(1-f.lawn),Z.earth.visible=L.earth.opacity>.001,Z.earth.scale.setScalar(.6+.4*eo(f.dig)),To(Z.sand,[k+1,.16,V+1],f.sand,0,"y"),H("xps",f.xps),To(Z.slab,[k+.1,Be-.26,V+.1],f.slab,.26,"y"),H("piles",f.piles),H("grill",f.grill),To(Z.floor,[k-.1,.12,V-.1],f.floor,Be-.12,"y"),H("walls",f.walls),H("lintel",f.lintel),H("belt",f.belt),H("gable",f.gable),H("rafters",f.rafters),H("metal",f.metal),H("ribs",f.metal);let yt=f.metal>.9?1:0;H("fascia",yt),H("soffit",yt),H("gutter",yt),H("pipes",yt),H("guards",yt),Z.ridge.visible=f.metal>.9,Z.ridge.scale.set(...Z.ridge.userData.size),H("frames",f.win),H("glass",f.win),H("door",f.win),H("handle",f.win),H("sill",f.win),f.win>.99&&F.glass.items.forEach((Mt,Ct)=>{if(!Mt.terraceDoor)return;let Wt=eo(f.door);Ut.position.set(Mt.x-Mt.sx*.48*Wt,Mt.y,Mt.z-.06*Wt),Ut.rotation.set(0,0,0),Ut.scale.set(Mt.sx,Mt.sy,Mt.sz),Ut.updateMatrix(),F.glass.mesh.setMatrixAt(Ct,Ut.matrix),F.glass.mesh.instanceMatrix.needsUpdate=!0,F.glass.last=-1}),kn();let Lt=f.porch>.9?1:0;H("lampBody",Lt),H("lamp",Lt);let Bt=f.plaster;Z.plaster.visible=Z.plinth.visible=Bt>.001;let fe=ir+xi/2e3*at*Math.tan(Ci)+.2;L.plaster.clippingPlanes[0].constant=yn(0,fe,eo(Bt)),Bd(L.plaster.color,K.set("#C9C2B4"),Qe.plaster,Wn(Bt*1.4-.3)),H("porch",f.porch),H("porchPost",Wn(f.porch*1.3-.3)),H("canopy",Wn(f.porch*1.6-.6)),H("deck",f.deck),H("rail",f.deck),To(Z.deckBase,Z.deckBase.userData.size,f.deck,0,"y"),L.office.opacity=.42*Wn(f.walls*3)*(1-Wn(f.rafters*2)),Z.office.visible=L.office.opacity>.01,L.ghost.opacity=.6*(1-Wn(f.walls*2.5))*(1-Wn((f.slab+f.floor)*.5)),F.ghost.update(1,A),Z.ghost.visible=L.ghost.opacity>.01,Fe.material.opacity=.8*Wn(f.walls*2),ln(),Z.lawn.material.opacity=f.lawn,H("paver",f.path),H("bollard",f.path),H("bollardTop",f.path),H("fencePost",f.fence),H("fenceRail",Wn(f.fence*1.1-.1)),H("picket",Wn(f.fence*1.15-.15));let te=f.season,rt=f.snow*te,zt=f.autumn*te,Yt=f.spring*te;H("sprA",f.trees),H("sprB",f.trees),H("birchT",f.trees),H("bush",f.trees),H("birchC",f.trees*Wn(1-rt*1.6)),H("birchW",f.trees*Wn(rt*1.6-.2)),H("birchH",f.trees*Wn(rt*1.6-.2)),X.visible=rt<.5,ei.forEach(Mt=>Mt.visible=rt>=.5),L.twig.color.set(16777215).multiplyScalar(yn(1,.75,f.dusk)),an.uZoneK.value=Wn(f.dig*2)*(1-f.lawn),an.uHouseK.value=Wn((f.sand+f.piles+f.slab)*2),an.uPathK.value=f.path,an.uSnow.value=rt,Bd(Q.color,Qe.grassDry,Qe.grass,Wn(Yt*.6+.35*f.lawn)),Q.color.lerp(K.set("#86A84A"),Yt*.6).lerp(Qe.autumnGrass,zt*.6).lerp(Qe.snow,rt),xn.color.set(16777215).lerp(K.set("#C8B070"),zt*.55).lerp(Ht.set("#C4F07A"),Yt*.55),Z.lawn.material.color.copy(Qe.grass).lerp(K.set("#79A83E"),Yt*.8).lerp(Qe.autumnGrass,zt*.5).lerp(Qe.snow,rt),Bd(L.leaf.color,Qe.birchLeaf,Qe.autumnLeaf,zt),L.spruce.color.set(16777215).lerp(K.set("#DDE6EA"),rt*.55),L.bush.color.copy(Qe.bush).lerp(K.set("#A88A4A"),zt*.6).lerp(Ht.set("#C9D2D8"),rt*.7),L.roofSnow.opacity=rt,F.railSnow.update(rt>.01&&f.deck>.95?1:0,A),F.roofSnow.update(rt>.01&&f.metal>.95?1:0,A),L.sand.color.copy(Qe.sand).lerp(Qe.snow,rt*.5),Oi.opacity=Math.max(rt*.9,zt*.9),Oi.color.copy(rt>=zt?Qe.snow:Qe.autumnLeaf),Oi.size=rt>=zt?.13:.2,_i.visible=Oi.opacity>.01;let it=Math.sin(Math.PI*f.slab)+Math.sin(Math.PI*f.floor)*.6+Math.sin(Math.PI*f.walls)*.35+Math.sin(Math.PI*f.xps)*.3;Cs.opacity=Wn(it)*.22,us.visible=Cs.opacity>.01,us.userData.W=k,us.userData.D=V,dn(f.snow),E.top.value.copy(Ot.top),E.hor.value.copy(Ot.hor),E.sunCol.value.copy(Ot.sun),p.fog.color.copy(Ot.fog),I.color.copy(Ot.hemiS),I.groundColor.copy(Ot.hemiG),I.intensity=Ot.hemiI,C.color.copy(Ot.sun),C.intensity=Ot.sunI;let _t=di.degToRad(yn(yn(yn(yn(-42,-38,rt),-30,Yt),-72,f.gold),yn(-75,-110,f.snow),f.dusk)),ae=di.degToRad(yn(yn(yn(yn(30,22,rt),42,Yt*(1-f.gold)),11,f.gold),yn(7,22,f.snow),f.dusk));C.position.set(Math.sin(_t)*Math.cos(ae)*50,Math.sin(ae)*50,Math.cos(_t)*Math.cos(ae)*50),E.sunDir.value.copy(C.position).normalize(),E.sunAmt.value=yn(.35,yn(1,.25,f.snow),f.dusk),o.toneMappingExposure=yn(1,yn(1.08,1.2,f.snow),f.dusk);let gt=yn(1,yn(.42,.5,f.snow),f.dusk);ce[0].color.copy(Ve[0]).lerp(K.set("#A8B4BC"),rt*.5).multiplyScalar(gt),ce[1].color.copy(Ve[1]).lerp(K.set("#C2CCD3"),rt*.5).multiplyScalar(gt);let At=f.light;L.glass.emissiveIntensity=At*(On?1.9:2.4),L.glass.color.copy(Qe.glass).lerp(K.set("#5A4630"),At*.6),L.lamp.emissiveIntensity=At*7;let de=!On;Z.glows&&Z.glows.children.forEach((Mt,Ct)=>{Mt.material.opacity=At*(Mt.userData.lamp?Lt?.9:0:(.5+.15*Math.sin(Ct*2.3))*(f.win>.9?1:0)),Mt.visible=de&&Mt.material.opacity>.01}),Z.bolGlow&&Z.bolGlow.children.forEach(Mt=>{Mt.material.opacity=At*.8*(f.path>.9?1:0),Mt.visible=de&&Mt.material.opacity>.01}),B.intensity=At*6*Lt,D.intensity=At*6*(f.deck>.9?1:0),On&&(On.bloom.enabled=f.dusk>.02,On.bloom.strength=yn(.08,.42,f.dusk),On.bloom.threshold=yn(2.6,1.25,f.dusk),On.grade.uniforms.uNight.value=f.dusk,On.grade.uniforms.uVig.value=yn(.28,.42,f.dusk)),i.classList.toggle("is-dusk",f.dusk>.5),J=!0,$=3}let On=null;function Eo(){On&&(On.dispose(),On=null);let A=i.clientWidth||540,k=i.clientHeight||450;On=am(o,p,y,u,A,k),i.classList.toggle("no-post",!On),On&&On.setSize(A,k,S),i.classList.remove("q-high","q-medium","q-low"),i.classList.add("q-"+u),re.count=zn[u],an.uWind.value=u==="low"?0:1}let Ue=new qh(y,x);Ue.enableDamping=!0,Ue.dampingFactor=.08,Ue.enablePan=!1,Ue.enableZoom=!s,Ue.minDistance=20,Ue.maxDistance=80,Ue.minPolarAngle=di.degToRad(s?40:28),Ue.maxPolarAngle=di.degToRad(s?76:80),Ue.rotateSpeed=.55,Ue.autoRotateSpeed=.5,x.style.touchAction="pan-y";let bi={plot:{az:28,pol:66,r:42,ty:2.2},mark:{az:16,pol:64,r:29.5,ty:1.2,tz:2.4,abs:!0},found:{az:38,pol:54,r:32,ty:.6,tx:2.6},walls:{az:26,pol:37,r:34,ty:1.4},roof:{az:36,pol:62,r:35,ty:3.4},finish:{az:22,pol:73,r:32,ty:2.5},site:{az:38,pol:64,r:50,ty:2,tz:-2},season:{az:30,pol:74,r:39,ty:2.7},final0:{az:6,pol:73,r:37,ty:2.6},fam:{az:8,pol:69,r:14.5,ty:1,tx:4.6,tz:4,abs:!0}},ks={fam:"fam",famGo:"found",truckIn:"found",truckOut:"roof",mark:"mark",dig:"found",yard:"found",sand:"found",xps:"found",piles:"found",grill:"found",slab:"found",floor:"found",walls:"walls",lintel:"walls",belt:"walls",gable:"roof",rafters:"roof",metal:"roof",win:"roof",plaster:"finish",porch:"finish",deck:"finish",lawn:"site",path:"site",fence:"site",trees:"site",season:"season"},Dn={az:28,pol:66,r:42,ty:2.2,tz:0,tx:0},Qn=null,Nr=-1e9,Vi=!1,Ao=Math.tan(di.degToRad(15));function io(){let A=y.aspect||1.2;return Math.max(.76,Ao*1.2/(Ao*A))}let Gs={life:1.24,plot:.86,mark:1,found:1.12,walls:1.08,roof:1.12,finish:1.18,site:.9,season:1.06},Vs=A=>i.clientWidth<600&&Gs[A]||1,qi=!1;function Hs(){Ue.minDistance=qi?Math.min(20,Dn.r*io()):20;let A=new Ar(Dn.r*io(),di.degToRad(Dn.pol),di.degToRad(Dn.az));Ue.target.set(Dn.tx||0,Dn.ty,Dn.tz||0),y.position.setFromSpherical(A).add(Ue.target),y.lookAt(Ue.target)}function Ur(){let A=new Ar().setFromVector3(y.position.clone().sub(Ue.target));Dn.r=A.radius/io(),Dn.pol=di.radToDeg(A.phi),Dn.az=di.radToDeg(A.theta),Dn.ty=Ue.target.y,Dn.tz=Ue.target.z,Dn.tx=Ue.target.x}let Gl=A=>A==="fam"&&window.innerWidth>768?"mark":A;function Fr(A,k){A=Gl(A);let V=bi[A];if(!V||Vi||performance.now()-Nr<2500||Pe&&A!=="final0")return;Ur();let H=V.az;for(;H-Dn.az>180;)H-=360;for(;H-Dn.az<-180;)H+=360;Qn&&Qn.kill();let yt=V.r*(A==="plot"||V.abs?1:at)*Vs(A);if(qi=qi||A==="fam",!Ts){qi=A==="fam",Object.assign(Dn,{az:H,pol:V.pol,r:yt,ty:V.ty,tz:V.tz||0,tx:V.tx||0}),Hs(),J=!0;return}Qn=Ts.to(Dn,{az:H,pol:V.pol,r:yt,ty:V.ty,tz:V.tz||0,tx:V.tx||0,duration:k||2,ease:"power3.inOut",onUpdate:()=>{Hs(),J=!0},onComplete:()=>{qi=A==="fam",Hs()}})}Ue.addEventListener("start",()=>{Nr=performance.now(),Qn&&Qn.kill(),Ue.autoRotate=!1,Vi&&Is(!0)}),Ue.addEventListener("end",()=>{Nr=performance.now()}),Ue.addEventListener("change",()=>{J=!0});let Ta=document.createElement("div");Ta.className="h3d__tags",i.appendChild(Ta);let Ws={},Ea={},w=[];function P(A){if(!Ws[A]){let k=document.createElement("span");k.className="h3d__tag"+(A==="office"?" h3d__tag--y":A.indexOf("dim")===0?" h3d__tag--dim":""),k.innerHTML="<i></i><b></b>",Ta.appendChild(k),Ws[A]=k}return Ws[A]}let U={mark:["dimW","dimD"],dig:["found"],yard:["found"],sand:["found"],xps:["found"],piles:["found"],grill:["found"],slab:["found"],floor:["found"],walls:["walls","office"],lintel:["belt","office"],belt:["belt","office"],gable:["roof"],rafters:["roof"],metal:["roof"],win:["roof"],plaster:["plaster"],porch:["porch"],deck:["terrace"]},j=new R;function ft(){let A=null;$e.forEach(([yt])=>{f[yt]>.02&&U[yt]&&(A=yt)});let k=i.clientWidth<600&&window.innerWidth<960;w=!Pe&&A&&f.lawn<.05?U[A]:[],k&&(w=w.filter(yt=>yt!=="office"));let V=i.clientWidth,H=i.clientHeight;Object.keys(Ws).forEach(yt=>{w.indexOf(yt)<0&&Ws[yt].classList.remove("is-on")}),w.forEach(yt=>{let Lt=pt[yt];if(!Lt||!Ea[yt])return;let Bt=P(yt);Bt.lastChild.textContent=Ea[yt],j.copy(Lt).project(y);let fe=(j.x*.5+.5)*V,te=(-j.y*.5+.5)*H;Bt.classList.toggle("is-on",j.z<1&&fe>8&&fe<V-8&&te>8&&te<H-8),Bt.style.transform="translate3d("+fe.toFixed(1)+"px,"+te.toFixed(1)+"px,0)",Bt.classList.toggle("is-left",fe>V*.62)})}let st=null,Vt=null;function qt(A){let k=null;return $e.forEach(([V])=>{A[V]>.01&&ks[V]&&(k=V)}),k}function xt(A){let k="none";return $e.forEach(([V])=>{A[V]>.01&&(k=Rs[V])}),A.season>.01&&A.dusk<.01&&(k="start"),k}let kt=2.4,Te=[],Re=0,en=2.6,Pe=null,Cn=[],wn=0;function We(){let A=st.time(),k=wn-A;return Cn.forEach(([V,H])=>{k-=Math.max(0,Math.min(H,wn)-Math.max(V,A))*2/3}),k}function Ae(){Pe={k:Math.max(1,We()/en),end:performance.now()+en*1e3},Fr("final0",1.6),n({type:"rush"})}function Rn(){return Math.max(Pe.k,Math.min(40,We()/Math.max(.15,(Pe.end-performance.now())/1e3)))}let Mn=()=>$e.some(([A])=>["area","base","pack","site"].indexOf(Rs[A])>=0&&Math.abs(f[A]-N[A])>.001);function Kn(){if(st&&Pe){let V=st.time();return Rn()*(Cn.some(([H,yt])=>V>=H&&V<yt)?3:1)}if(!st)return 1;let A=st.time();return Te.filter(V=>V>A+.001).length>=2?1.4:1}function Ye(){st&&st.timeScale(Kn())}function pi(A,k){let V={};A.forEach(([yt,Lt])=>{if(yt==="famGo"||yt==="yard"||yt==="truckIn")return;let Bt=yt==="yard"&&N.yard<k("yard")?"site":Rs[yt];V[Bt]=(V[Bt]||0)+Math.max(.3,Lt*Math.abs(N[yt]-k(yt)))});let H={};return Object.keys(V).forEach(yt=>H[yt]=Math.min(1.25,V[yt]>12?V[yt]/12:1)),H}let si=0;function yi(A,k,V,H){let yt=pi(A,V),Lt=null,Bt=Math.max(Re,st.time()),fe=Bt,te=null,rt=!1,zt=null;k.final&&A.length&&st.add(()=>{Pe||Fr("final0",1.6)},Bt);let Yt=it=>it==="yard"&&N.yard<V("yard")?"site":Rs[it];A.forEach(([it,_t],ae)=>{let gt=Yt(it),At=A[ae-1],de=it==="truckIn"||it==="yard"&&N.yard>V("yard");(!At||Yt(At[0])!==gt)&&(rt=!1,gt!=="area"&&gt!=="base"&&(Bt=Math.max(Bt,si)),Te.push(Bt),st.add(()=>{n({type:"start",group:gt}),Ye()},Bt));let Mt=ks[it];if(de){let Wt=te!=null?te+Math.max(0,fn.famGoneAt()-V("famGo"))*Lr.famGo:0,we=Math.max(fe,si,it==="truckIn"?Wt:0),xe=Math.max(.8,_t*Math.abs(N[it]-V(it)));st.to(f,{[it]:N[it],duration:xe,ease:it==="yard"?"sine.inOut":"power3.inOut"},we),(it==="truckIn"||zt==null)&&(zt=we),si=we+xe}else{rt=!0,Mt&&Mt!==Lt&&!k.final&&(Lt=Mt,st.add(()=>Fr(Mt,2),Bt)),it==="season"&&H&&st.add(()=>{f.snow=N.snow,f.autumn=N.autumn,f.spring=N.spring},Bt),it==="dusk"&&(Bt+=.25),it==="famGo"&&(te=Bt),st.add(()=>{Vt=it},Bt);let Wt=it==="walls"||it==="yard"||it==="xps"||it==="metal"||it==="rafters"||it==="piles"||it==="fence",we=it==="season"&&H?0:V(it),xe=Math.max(.8,_t*Math.abs(N[it]-we)/(it==="famGo"||it==="walls"||it==="yard"?1:yt[gt]||1))*(N[it]<we?.6:1);st.to(f,{[it]:N[it],duration:xe,ease:it==="famGo"?"none":Wt?"sine.inOut":"power3.inOut"},Bt),Bt+=it==="famGo"?0:xe}let Ct=A[ae+1];(!Ct||Yt(Ct[0])!==gt)&&(rt?gt==="base"&&si>Bt+.05&&(st.add(()=>{Vt=null},Bt+.01),st.add(()=>{Vt="yard"},Math.max(Bt+.02,zt))):Bt=Math.max(Bt,si),st.add(()=>{n({type:"done",group:gt}),Ye()},Bt),gt!=="final"&&(Cn.push([Bt,Bt+kt]),Bt+=kt))}),wn=A.length?Math.max(0,Bt-1.2):st.duration(),k.final&&st.add(()=>Aa(),wn),Re=Bt}function Jt(A,k){k=k||{};let V=Object.assign({},N);Object.assign(N,A),Pe=null,Vi&&(Qn&&Qn.kill(),Vi=!1);let H=["snow","autumn","spring"],yt=k.final&&performance.now()-Nr>=2500;k.final&&(Sn=f.life>.999);let Lt=H.some(_t=>N[_t]!==V[_t]);if(st&&!k.instant&&Ts&&$e.every(([_t])=>_t==="yard"||!(N[_t]<V[_t]-1e-4))&&(!Lt||V.season<1e-4)){let _t=$e.filter(([ae])=>N[ae]>V[ae]+1e-4&&!(yt&&ae==="life"));if(N.yard<V.yard-1e-4){let ae=_t.findIndex(([gt])=>Rs[gt]==="site");_t.splice(ae<0?_t.length:ae,0,["yard",1.4])}yi(_t,k,ae=>V[ae],Lt),k.final&&Mn()&&Ae(),Ye(),Ca=1/0;return}let fe=H.some(_t=>A[_t]!==void 0&&A[_t]!==f[_t]);if(st&&st.kill(),Te=[],si=0,Cn=[],k.instant||!Ts){if($e.forEach(([_t])=>f[_t]=N[_t]),Yi=N.life>.5,f.snow=N.snow,f.autumn=N.autumn,f.spring=N.spring,Se(),_s(),k.shot!==!1){let _t=k.final?"life":Gl(ks[_n()]||"plot"),ae=bi[_t];ae&&(qi=_t==="fam",Object.assign(Dn,{az:ae.az,pol:ae.pol,ty:ae.ty,r:ae.r*(ae===bi.plot||ae.abs?1:at)*Vs(_t),tz:ae.tz||0,tx:ae.tx||0}),Hs())}n({type:"done",group:xt(N)}),J=!0;return}st=Ts.timeline({onUpdate:()=>{let _t=performance.now();Pe&&Ye(),Se();let ae=performance.now();n({type:"progress",key:Pe?"rush":Vt,p:st?st.progress():1}),ci.app+=ae-_t,ci.ev+=performance.now()-ae,ci.tn++},onComplete:()=>{$e.forEach(([_t])=>{(_t!=="life"||Sn)&&(f[_t]=N[_t])}),f.snow=N.snow,f.autumn=N.autumn,f.spring=N.spring,Se(!0),st=null,Vt=null,Pe=null,Te=[],Ca=performance.now(),_s(),n({type:"done",group:xt(N)})}});let te=f.life>.001&&N.life<f.life-1e-4;te?st.to(f,{life:N.life,duration:.45,ease:"power2.in",onComplete:()=>{Yi=!1,J=!0}}):N.life<.5&&(Yi=!1);let rt=$e.filter(([_t])=>N[_t]<f[_t]-1e-4&&!(te&&_t==="life")).reverse(),zt=$e.filter(([_t])=>N[_t]>f[_t]+1e-4&&!(yt&&_t==="life"));fe&&N.season>0&&!zt.some(([_t])=>_t==="season")&&zt.push(["season",1.4]),zt.sort((_t,ae)=>$e.findIndex(gt=>gt[0]===_t[0])-$e.findIndex(gt=>gt[0]===ae[0]));let Yt=0;rt.forEach(([_t,ae])=>Yt+=ae*.5*Math.abs(f[_t]-N[_t]));let it=Math.min(2.5,Yt>4?Yt/4:1);fe&&f.season>0&&st.to(f,{season:0,duration:.6,ease:"power2.inOut"}),fe&&!zt.some(([_t])=>_t==="season")&&st.add(()=>{f.snow=N.snow,f.autumn=N.autumn,f.spring=N.spring}),rt.length&&st.add(()=>Fr(ks[qt(N)]||"plot",1.6)),rt.forEach(([_t,ae])=>{fe&&_t==="season"||(st.add(()=>{Vt="-"+_t}),st.to(f,{[_t]:N[_t],duration:Math.max(.25,ae*.5*Math.abs(f[_t]-N[_t]))/it,ease:"power2.inOut"}))}),rt.length&&st.add(()=>n({type:"start",group:xt(N)})),Re=st.duration(),yi(zt,k,_t=>f[_t],fe),k.final&&!rt.length&&Mn()&&Ae(),Ye(),Ca=1/0}function _n(){return qt(f)}let Sn=!0,wi=null,Yi=!1,Hi=null;function mr(){Yi||N.life<.5||(Yi=!0,J=!0,Hi={cam:y.position.toArray().map(A=>+A.toFixed(3)),at:Ue.target.toArray().map(A=>+A.toFixed(3)),t:Ds})}function ds(A){Sn||N.life<.5||(Sn=!0,mr(),A&&Ts?Ts.to(f,{life:1,duration:1.2,ease:"power2.out",onUpdate:()=>{J=!0}}):(f.life=1,J=!0),wi={cam:y.position.toArray().map(k=>+k.toFixed(3)),at:Ue.target.toArray().map(k=>+k.toFixed(3)),soft:!!A,t:Ds})}let Ps=Ue.maxPolarAngle;function Is(A){Vi=!1,Ue.maxPolarAngle=Ps,Sn||ds(!0),A||(Ca=performance.now()-2e3)}function Aa(){if(!Ts||performance.now()-Nr<2500){ds(!0);return}Ur(),Qn&&Qn.kill(),Vi=!0;let A=bi.life,k=180;for(;k<Dn.az+60;)k+=360;for(;k-Dn.az>300;)k-=360;Ue.maxPolarAngle=di.degToRad(88);let V=H=>H*at*Vs("season");Qn=Ts.timeline({onUpdate:()=>{Hs(),J=!0},onComplete:()=>Is(!1)}),Qn.add(()=>mr(),.15),Qn.to(Dn,{az:k-90,pol:76,r:V(36),ty:2.2,tx:0,tz:0,duration:2.6,ease:"sine.in"}),Qn.to(Dn,{az:k-8,pol:81,r:V(21),ty:2,duration:2,ease:"none"}),Qn.add(()=>ds(!1)),Qn.to(Dn,{az:k+90,pol:76,r:V(36),ty:2.2,duration:2.4,ease:"none"}),Qn.to(Dn,{az:k+180+A.az,pol:A.pol,r:A.r*Vs("life"),ty:A.ty,tx:A.tx,tz:A.tz,duration:3.4,ease:"sine.out"})}let Co=!0,su=!1,Ca=performance.now(),ru=performance.now(),Ra=0,ou=performance.now(),au=0,Vl=0,kd=0,cm=s?.025:.036,hm=s?.5:.6,so={fps:0,dpr:S,frames:0,tier:u},ci={upd:0,rnd:0,n:0,sh:0,app:0,ev:0,tn:0,tag:0},Gd="IntersectionObserver"in window?new IntersectionObserver(A=>{Co=A[0].isIntersecting,Co&&Pa()},{threshold:.01}):null;Gd&&Gd.observe(i),document.addEventListener("visibilitychange",()=>{document.hidden||Pa()});let lu=!1,cu=!1,Vd=null;function Pa(){lu&&!su&&(su=!0,ru=performance.now(),requestAnimationFrame(Xd))}function Ro(){let A=i.clientWidth,k=i.clientHeight;!A||!k||(o.setSize(A,k,!1),y.aspect=A/k,y.updateProjectionMatrix(),On&&On.setSize(A,k,S),Ur(),Hs(),J=!0)}let Hd="ResizeObserver"in window?new ResizeObserver(Ro):null;Hd?Hd.observe(i):window.addEventListener("resize",Ro);function um(){if(u==="high")u="medium";else if(u==="medium")u="low";else if(S>1)S=Math.max(1,S-.25);else return;S=Math.min(S,_[u],window.devicePixelRatio||1),o.setPixelRatio(S),Eo(),Ro(),Se(!0),so.tier=u,so.dpr=S}let Ds=0,Wd=0,Ri={cam:null,at:null,fov:y.fov,t:null};function Xd(A){if(!Co||document.hidden){su=!1;return}requestAnimationFrame(Xd);let k=performance.now(),V=Math.min(.05,(A-ru)/1e3);ru=A,Ds+=V,Ri.t!=null&&(Ds=Ri.t);let H=!st&&!Vi&&(!Qn||!Qn.isActive())&&A-Nr>6e3&&A-Ca>3500;Ue.autoRotate=H&&!e&&f.life<.5;let yt=Ue.update(V);Ri.cam&&(y.position.set(...Ri.cam),y.lookAt(...Ri.at),y.fov!==Ri.fov&&(y.fov=Ri.fov,y.updateProjectionMatrix()),yt=!0);let Lt=!1;if(_i.visible&&Ri.t==null){let rt=ms.attributes.position.array,zt=Oi.color.equals(Qe.autumnLeaf);for(let Yt=0;Yt<zs;Yt++)rt[Yt*3+1]-=rr[Yt]*V*(zt?1.1:1.4),rt[Yt*3]+=Math.sin(Ds+Yt)*V*(zt?.9:.35),rt[Yt*3+1]<0&&(rt[Yt*3+1]+=18);ms.attributes.position.needsUpdate=!0,Lt=!0}if(us.visible){let rt=gs.attributes.position.array,zt=us.userData.W/2+.6,Yt=us.userData.D/2+.6;for(let it=0;it<Es;it++){let _t=xs[it],ae=(Ds*.25+_t)%1,gt=_t*4|0,At=_t*7.3%1,de=gt<2?yn(-zt,zt,At):gt===2?-zt:zt,Mt=gt<2?gt?-Yt:Yt:yn(-Yt,Yt,At);rt[it*3]=de+Math.sin(_t*40+Ds)*ae*1.2,rt[it*3+1]=.2+ae*2.2,rt[it*3+2]=Mt+Math.cos(_t*30+Ds)*ae*1.2}gs.attributes.position.needsUpdate=!0,Lt=!0}vs(V),!st&&!Vi&&Ts&&A-Wd>800&&(Wd=A,($e.some(([zt])=>zt!=="life"&&Math.abs(f[zt]-N[zt])>.001)||N.life>.5&&f.life<.5)&&Jt(Object.assign({},N),{final:N.life>.5})),fn.update(Ds,{car:Yi,carOff:Ri.carOff,peopleOff:Ri.peopleOff,fam:f.fam,famGo:f.famGo,life:f.life,scene:f.snow>.5?"winter":f.spring>.5?"spring":"summer"})&&(Lt=!0),Ri.lifeOff&&(fn.group.visible=!1);let fe=performance.now(),te=re.count>0&&an.uWind.value>0;if(an.uTime.value=Ds,J||yt||Ue.autoRotate||$>0||Lt){let rt=$>0&&(!st||A-kd>(s?160:50));o.shadowMap.needsUpdate=rt,rt&&($--,kd=A),On?(On.grade.uniforms.uTime.value=Ds*7.3%100,On.composer.render(V)):o.render(p,y),cu||(Vd={cam:y.position.toArray(),at:Ue.target.toArray(),fov:y.fov,t:Ds,w:i.clientWidth,h:i.clientHeight,dpr:S,tier:u,env:Fn}),cu||(cu=!0,requestAnimationFrame(()=>{n({type:"ready"}),setTimeout(Dr,0)}));let zt=performance.now();ft(),ci.tag+=performance.now()-zt,ci.upd+=fe-k,ci.rnd+=zt-fe,ci.n++,o.shadowMap.needsUpdate&&ci.sh++,J=te&&(Ue.autoRotate||Lt),Ra++,so.frames++,V>cm&&au++,A-ou>1e3&&(so.fps=Math.round(Ra*1e3/(A-ou)),Vl=Ra>4&&au/Ra>hm?Vl+1:0,Vl>=2&&!h&&(um(),Vl=0),Ra=0,ou=A,au=0)}}mt(1),Eo(),Ro(),Hs(),_s();function Hl(){lu||(lu=!0,Pa(),setTimeout(()=>(window.requestIdleCallback||setTimeout)(dm),300))}Promise.resolve().then(()=>{try{let A=[];p.traverseVisible(H=>{(H.isMesh||H.isPoints||H.isLine||H.isSprite)&&A.push(H)});let k=o.getRenderTarget();On&&o.setRenderTarget(On.composer.readBuffer);let V=A.map(H=>o.compileAsync(H,y,p));o.setRenderTarget(k),On&&V.push(...ut(()=>On.composer.render(0),p)),V.push(...z),Promise.all(V).then(Hl,Hl)}catch{Hl()}}),setTimeout(Hl,6e3);function dm(){let A=[];p.traverse(H=>{H.visible||(A.push(H),H.visible=!0)});let k=null,V=o.getRenderTarget();try{On&&o.setRenderTarget(On.composer.readBuffer),k=o.compileAsync(p,y)}catch{}o.setRenderTarget(V),A.forEach(H=>H.visible=!1),J=!0,k&&k.then(()=>{J=!0},()=>{})}return{stats:so,rushing(){return!!Pe},busy(){return!!st||Vi||!!(Qn&&Qn.isActive&&Qn.isActive())},setScale(A,k){Math.abs(A-at)<.001||(mt(A),!k&&Ts&&Fr("mark",1.2))},set(A,k){Jt(A,k)},tags(A){Ea=A,J=!0},setQuality(A){u=A,S=Math.min(window.devicePixelRatio||1,_[A]),o.setPixelRatio(S),Eo(),Ro(),so.tier=u,so.dpr=S},shot:Fr,flyby:Aa,canvas:x,debug(A){if(!A){Ri.cam=null,Ri.t=null,y.fov=30,y.updateProjectionMatrix(),J=!0;return}A.cam&&(Ri.cam=A.cam,Ri.at=A.at,Ri.fov=A.fov||y.fov,Qn&&Qn.kill(),Vi=!1,Ue.autoRotate=!1),"t"in A&&(Ri.t=A.t),"lifeOff"in A&&(Ri.lifeOff=A.lifeOff),"carOff"in A&&(Ri.carOff=A.carOff),"peopleOff"in A&&(Ri.peopleOff=A.peopleOff),J=!0,Pa()},lifePoints(){return fn.points()},craneInfo(){return Si},targets(){return Object.assign({},N)},sceneObjs(){return{life:fn.info(),yard:vt.some(A=>A.visible),carry:!!(Gt&&Gt.visible)||!!(cn&&cn.visible),truck:ne.group.visible,flying:Vi,busy:!!st||Vi}},debugP(A){st&&(st.kill(),st=null),Object.assign(f,A),Object.assign(N,A),Se(!0),J=!0,$=3,Pa()},lifeSample(A){let k={fam:f.fam,famGo:f.famGo,life:f.life,scene:f.snow>.5?"winter":f.spring>.5?"spring":"summer"},V=A.map(H=>(fn.update(H,k),fn.points()));return J=!0,V},revealInfo(){return wi},firstFrame(){return Vd},revealCarInfo(){return Hi},state(){return Object.assign({_ts:st?+st.timeScale().toFixed(2):0,_tt:st?+st.time().toFixed(2):0,_td:st?+st.duration().toFixed(2):0,_pend:Te.map(A=>+A.toFixed(2))},f)},perfSet(A){"grass"in A&&(re.count=A.grass),"shadow"in A&&(o.shadowMap.enabled=A.shadow,p.traverse(k=>{k.material&&(k.material.needsUpdate=!0)})),"post"in A&&!A.post&&On&&(On.dispose(),On=null),"dpr"in A&&(S=A.dpr,o.setPixelRatio(S),Ro()),J=!0},perf(){let A=Math.max(1,ci.n),k={updMs:+(ci.upd/A).toFixed(2),rndMs:+(ci.rnd/A).toFixed(2),tagMs:+(ci.tag/A).toFixed(2),applyMs:+(ci.app/Math.max(1,ci.tn)).toFixed(2),eventMs:+(ci.ev/Math.max(1,ci.tn)).toFixed(2),shadowShare:+(ci.sh/A).toFixed(2),tier:u,dpr:S,grass:re.count,shadowMap:C.shadow.mapSize.x,post:!!On,calls:o.info.render.calls,tris:o.info.render.triangles,objs:(()=>{let V=0,H=0;return p.traverse(yt=>{V++,yt.visible&&H++}),V+"/"+H})(),programs:o.info.programs.length};return ci.upd=ci.rnd=ci.n=ci.sh=ci.app=ci.ev=ci.tn=ci.tag=0,k},inspect(){let A=Ai/1e3*at,k=xi/1e3*at,V=k/2,H=ir+V*Math.tan(Ci)+.3,yt=f.walls>.02,Lt=yt?A/2+Fi:A/2+.6,Bt=yt?V+Fi:V+.6,fe=yt?H:.5,te=i.clientWidth,rt=i.clientHeight,zt=1e9,Yt=1e9,it=-1e9,_t=-1e9;for(let Wt of[-1,1])for(let we of[0,1])for(let xe of[-1,1]){j.set(Wt*Lt,we*fe,xe*Bt).project(y);let he=(j.x*.5+.5)*te,Zt=(-j.y*.5+.5)*rt;zt=Math.min(zt,he),it=Math.max(it,he),Yt=Math.min(Yt,Zt),_t=Math.max(_t,Zt)}let ae=0,gt=!1;p.traverseVisible(Wt=>{(Wt.isMesh||Wt.isPoints||Wt.isSprite)&&ae++});let At=Wt=>Number.isFinite(Wt),de=$e.map(Wt=>Wt[0]).concat(["snow","autumn","spring"]),Mt={};de.forEach(Wt=>{Mt[Wt]=f[Wt],At(f[Wt])||(gt=!0)}),[y.position.x,y.position.y,y.position.z,Ue.target.x,Ue.target.y].forEach(Wt=>{At(Wt)||(gt=!0)});let Ct=Wt=>!!(Wt&&Wt.visible);return{P:Mt,S:at,nan:gt,meshes:ae,tier:u,w:te,h:rt,box:{x0:zt,y0:Yt,x1:it,y1:_t},vis:{slab:Ct(Z.slab),floor:Ct(Z.floor),sand:Ct(Z.sand),xps:Ct(F.xps.mesh),piles:Ct(F.piles.mesh),grill:Ct(F.grill.mesh),walls:Ct(F.walls.mesh),metal:Ct(F.metal.mesh),glass:Ct(F.glass.mesh),plaster:Ct(Z.plaster),deck:Ct(F.deck.mesh),porch:Ct(F.porch.mesh),yard:vt.some(Wt=>Wt.visible),truck:ne.group.visible,fence:Ct(F.picket.mesh),paver:Ct(F.paver.mesh),lawn:Z.lawn.material.opacity>.5,trees:Ct(F.sprA.mesh),leaf:Ct(F.birchC.mesh),twig:Ct(F.birchW.mesh),roofSnow:Ct(F.roofSnow.mesh)&&L.roofSnow.opacity>.5,precip:Ct(_i),lightOn:L.glass.emissiveIntensity>.5},groundColor:Q.color.getHexString(),truckHits:De,truckNow:Ce(),life:fn.info(),heights:fn.heights()}}}}window.BCR3D={createScene:by};})();
